-- ============================================================
--  317_aula_studio.sql — Edvanta Studio: el motor editorial
--
--  Un solo motor para cuatro formatos de contenido:
--    clase       la clase del aula (aula_lessons + aula_lesson_blocks)
--    documento   artículos, guías, landings (bloques del editor universal)
--    monografia  el vademécum (misma forma que src/data/vademecum)
--    ficha       textos de páginas con diseño propio (comunidades,
--                herramientas, rutas, Edvanta Contigo, instituciones…)
--
--  Todo es ADITIVO: no borra ni reescribe filas del aula. La única tabla
--  existente que cambia es aula_lesson_blocks, para ADMITIR un tipo más
--  de bloque («documento»); los que ya están siguen igual.
--
--  Un borrador de Studio nunca toca lo publicado: vive aquí hasta que
--  alguien con permiso lo publica. Reversa: docs/studio/RECUPERACION.md.
-- ============================================================

-- ── 1. Permisos editoriales ─────────────────────────────────
-- Un administrador del aula es superadministrador de Studio. A las demás
-- personas se les da uno o varios roles; sin fila aquí, no entran.
CREATE TABLE IF NOT EXISTS aula_studio_permisos (
  user_id      BIGINT PRIMARY KEY REFERENCES aula_users(id) ON DELETE CASCADE,
  roles        TEXT[] NOT NULL CHECK (cardinality(roles) > 0 AND roles <@ ARRAY[
                 'administrador', 'editor', 'docente', 'investigador', 'revisor_cientifico',
                 'revisor_regulatorio', 'disenador', 'especialista_seo', 'colaborador_institucional'
               ]::text[]),
  -- NULL: todos los cursos. Con lista: solo las clases de esos cursos.
  cursos       BIGINT[],
  otorgado_por BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── 2. Contenidos ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS aula_studio_contenidos (
  id                   BIGSERIAL PRIMARY KEY,
  tipo                 TEXT NOT NULL CHECK (tipo IN (
                         'clase', 'articulo', 'guia', 'landing', 'recurso', 'monografia', 'caso_clinico',
                         'comunidad', 'ruta', 'herramienta', 'contigo', 'institucion', 'escuela', 'marketing', 'programa'
                       )),
  formato              TEXT NOT NULL CHECK (formato IN ('clase', 'documento', 'monografia', 'ficha')),
  slug                 TEXT NOT NULL CHECK (slug ~ '^[a-z0-9]+(?:[-/][a-z0-9]+)*$' AND length(slug) <= 200),
  titulo               TEXT NOT NULL CHECK (length(btrim(titulo)) > 0),
  -- Dirección pública (/articulos/…). Las clases la calculan de su curso.
  ruta                 TEXT CHECK (ruta IS NULL OR ruta ~ '^/[^[:space:]]*$'),
  -- Solo las clases: la clase del aula conserva su id (el avance apunta a él).
  lesson_id            BIGINT UNIQUE REFERENCES aula_lessons(id) ON DELETE CASCADE,
  course_id            BIGINT REFERENCES aula_courses(id) ON DELETE CASCADE,
  estado               TEXT NOT NULL DEFAULT 'borrador' CHECK (estado IN (
                         'borrador', 'en_investigacion', 'pendiente_revision', 'en_revision_cientifica',
                         'en_revision_regulatoria', 'aprobado', 'programado', 'publicado', 'archivado',
                         'requiere_actualizacion'
                       )),
  datos                JSONB NOT NULL,
  -- Solo las fichas y lo importado: el original del repositorio, para saber
  -- qué se puede cambiar y para comparar.
  datos_base           JSONB,
  seo                  JSONB NOT NULL DEFAULT '{}'::jsonb,
  categoria            TEXT,
  etiquetas            TEXT[] NOT NULL DEFAULT '{}',
  audiencia            TEXT NOT NULL DEFAULT 'profesional' CHECK (audiencia IN ('profesional', 'paciente', 'general')),
  origen               TEXT NOT NULL DEFAULT 'studio' CHECK (origen IN ('studio', 'importado', 'aula')),
  huella_base          TEXT,
  -- Sube con cada guardado: quien guarda sobre una revisión vieja recibe 409.
  revision             INTEGER NOT NULL DEFAULT 1,
  huella               TEXT NOT NULL,
  -- La versión vigente en el sitio (NULL: nunca publicado desde Studio).
  version_publicada_id BIGINT,
  publicado_en         TIMESTAMPTZ,
  programado_para      TIMESTAMPTZ,
  error_publicacion    TEXT,
  autor_id             BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  editado_por          BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  aprobado_por         BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  aprobado_en          TIMESTAMPTZ,
  aprobado_huella      TEXT,
  revisor_cientifico_id  BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  revisado_cientifico_en TIMESTAMPTZ,
  revisor_regulatorio_id  BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  revisado_regulatorio_en TIMESTAMPTZ,
  proxima_revision     DATE,
  created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK ((tipo = 'clase') = (lesson_id IS NOT NULL)),
  CHECK (estado <> 'programado' OR programado_para IS NOT NULL)
);
CREATE UNIQUE INDEX IF NOT EXISTS aula_studio_contenidos_slug_idx ON aula_studio_contenidos (tipo, slug);
CREATE INDEX IF NOT EXISTS aula_studio_contenidos_lista_idx ON aula_studio_contenidos (tipo, estado, updated_at DESC);
CREATE INDEX IF NOT EXISTS aula_studio_contenidos_curso_idx ON aula_studio_contenidos (course_id) WHERE course_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS aula_studio_contenidos_programa_idx ON aula_studio_contenidos (programado_para) WHERE estado = 'programado';

-- ── 3. Versiones: no se reescriben ──────────────────────────
CREATE TABLE IF NOT EXISTS aula_studio_versiones (
  id            BIGSERIAL PRIMARY KEY,
  contenido_id  BIGINT NOT NULL REFERENCES aula_studio_contenidos(id) ON DELETE CASCADE,
  numero        INTEGER NOT NULL CHECK (numero > 0),
  clase         TEXT NOT NULL CHECK (clase IN ('inicial', 'guardado', 'automatica', 'publicacion', 'restauracion', 'ia', 'aula')),
  titulo        TEXT NOT NULL,
  datos         JSONB NOT NULL,
  seo           JSONB NOT NULL DEFAULT '{}'::jsonb,
  -- Lo que lee el sitio: citas numeradas y referencias ya escritas en
  -- Vancouver. Solo en las publicaciones.
  publico       JSONB,
  huella        TEXT NOT NULL,
  motivo        TEXT,
  autor_id      BIGINT,
  autor_email   TEXT,
  aprobado_por  BIGINT,
  course_version_id BIGINT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (contenido_id, numero)
);

-- ── 4. Flujo editorial ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS aula_studio_eventos (
  id            BIGSERIAL PRIMARY KEY,
  contenido_id  BIGINT NOT NULL REFERENCES aula_studio_contenidos(id) ON DELETE CASCADE,
  tipo          TEXT NOT NULL CHECK (tipo IN ('estado', 'comentario', 'restaurar', 'ia', 'sincronizar')),
  de_estado     TEXT,
  a_estado      TEXT,
  comentario    TEXT,
  version_id    BIGINT REFERENCES aula_studio_versiones(id) ON DELETE SET NULL,
  actor_id      BIGINT,
  actor_email   TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_studio_eventos_idx ON aula_studio_eventos (contenido_id, id DESC);

-- ── 5. Biblioteca de referencias ────────────────────────────
CREATE TABLE IF NOT EXISTS aula_studio_referencias (
  id             BIGSERIAL PRIMARY KEY,
  tipo           TEXT NOT NULL CHECK (tipo IN ('articulo', 'libro', 'capitulo', 'norma', 'guia', 'ensayo', 'web', 'informe')),
  titulo         TEXT NOT NULL CHECK (length(btrim(titulo)) > 0),
  -- [{ "apellido": "", "iniciales": "" }] o [{ "grupo": "" }]
  autores        JSONB NOT NULL DEFAULT '[]'::jsonb,
  anio           INTEGER CHECK (anio BETWEEN 1500 AND 2200),
  fecha_publicacion TEXT,
  revista        TEXT,
  volumen        TEXT,
  numero         TEXT,
  paginas        TEXT,
  editorial      TEXT,
  ciudad         TEXT,
  edicion        TEXT,
  organismo      TEXT,
  jurisdiccion   TEXT,
  doi            TEXT,
  pmid           TEXT,
  pmcid          TEXT,
  nct            TEXT,
  isbn           TEXT,
  url            TEXT,
  resumen        TEXT,
  licencia       TEXT,
  acceso_abierto BOOLEAN,
  fecha_consulta DATE,
  -- 'verificada': una fuente externa confirmó que existe y coincide, o una
  -- persona la abrió y lo declaró (verificada_por). Lo demás, pendiente.
  estado         TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'verificada', 'no_encontrada', 'retractada')),
  fuente         TEXT NOT NULL DEFAULT 'manual' CHECK (fuente IN ('manual', 'pubmed', 'europepmc', 'crossref', 'clinicaltrials')),
  verificacion   JSONB,
  verificada_por BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  verificada_en  TIMESTAMPTZ,
  notas          TEXT,
  -- Cita tal como estaba escrita al importar un artículo. Se muestra así
  -- hasta que la referencia se verifique con sus datos.
  cita_libre     TEXT,
  creada_por     BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  archivada_en   TIMESTAMPTZ,
  -- Repetida y unida a otra: sus citas [@id] siguen valiendo y muestran la
  -- que quedó, también al restaurar una versión vieja.
  fusionada_en   BIGINT REFERENCES aula_studio_referencias(id) ON DELETE RESTRICT,
  CHECK (fusionada_en IS NULL OR (fusionada_en <> id AND archivada_en IS NOT NULL))
);
CREATE UNIQUE INDEX IF NOT EXISTS aula_studio_ref_doi_idx  ON aula_studio_referencias (lower(doi)) WHERE doi IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS aula_studio_ref_pmid_idx ON aula_studio_referencias (pmid) WHERE pmid IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS aula_studio_ref_nct_idx  ON aula_studio_referencias (nct) WHERE nct IS NOT NULL;

CREATE TABLE IF NOT EXISTS aula_studio_contenido_referencias (
  contenido_id  BIGINT NOT NULL REFERENCES aula_studio_contenidos(id) ON DELETE CASCADE,
  referencia_id BIGINT NOT NULL REFERENCES aula_studio_referencias(id) ON DELETE RESTRICT,
  orden         INTEGER NOT NULL,
  PRIMARY KEY (contenido_id, referencia_id)
);
CREATE INDEX IF NOT EXISTS aula_studio_cr_ref_idx ON aula_studio_contenido_referencias (referencia_id);

-- ── 6. Relaciones entre contenidos ──────────────────────────
CREATE TABLE IF NOT EXISTS aula_studio_relaciones (
  id            BIGSERIAL PRIMARY KEY,
  contenido_id  BIGINT NOT NULL REFERENCES aula_studio_contenidos(id) ON DELETE CASCADE,
  relacion      TEXT NOT NULL CHECK (relacion IN (
                  'articulo', 'curso', 'clase', 'medicamento', 'patologia', 'comunidad', 'caso_clinico', 'grupo_terapeutico', 'herramienta', 'guia'
                )),
  etiqueta      TEXT NOT NULL,
  destino       TEXT NOT NULL,
  orden         INTEGER NOT NULL DEFAULT 0,
  UNIQUE (contenido_id, relacion, destino)
);

-- ── 7. Plantillas y componentes reutilizables ───────────────
CREATE TABLE IF NOT EXISTS aula_studio_plantillas (
  id          BIGSERIAL PRIMARY KEY,
  clase       TEXT NOT NULL CHECK (clase IN ('plantilla', 'componente')),
  tipo        TEXT NOT NULL,
  nombre      TEXT NOT NULL CHECK (length(btrim(nombre)) > 0),
  descripcion TEXT,
  datos       JSONB NOT NULL,
  creada_por  BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  archivada_en TIMESTAMPTZ
);

-- ── 8. Biblioteca multimedia (con dirección pública) ────────
-- El archivo vive en aula_files (almacenamiento privado). Solo lo marcado
-- como público se sirve sin sesión, por su clave y nunca por su número.
CREATE TABLE IF NOT EXISTS aula_studio_medios (
  id           BIGSERIAL PRIMARY KEY,
  clave        UUID NOT NULL UNIQUE DEFAULT gen_random_uuid(),
  file_id      BIGINT NOT NULL UNIQUE REFERENCES aula_files(id) ON DELETE RESTRICT,
  titulo       TEXT NOT NULL,
  alt          TEXT,
  creditos     TEXT,
  licencia     TEXT,
  etiquetas    TEXT[] NOT NULL DEFAULT '{}',
  publico      BOOLEAN NOT NULL DEFAULT FALSE,
  creado_por   BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  archivado_en TIMESTAMPTZ
);

-- ── 9. Trabajos de los agentes de IA ────────────────────────
CREATE TABLE IF NOT EXISTS aula_studio_trabajos (
  id            BIGSERIAL PRIMARY KEY,
  agente        TEXT NOT NULL,
  instruccion   TEXT NOT NULL DEFAULT '',
  alcance       JSONB NOT NULL,
  estado        TEXT NOT NULL DEFAULT 'en_cola' CHECK (estado IN ('en_cola', 'en_proceso', 'completado', 'cancelado', 'detenido_presupuesto')),
  modelo        TEXT,
  tope_usd      NUMERIC(10,4) NOT NULL CHECK (tope_usd > 0),
  estimado_usd  NUMERIC(10,4) NOT NULL DEFAULT 0,
  -- El supervisor revisa cada propuesta antes de mostrarla.
  supervisar    BOOLEAN NOT NULL DEFAULT FALSE,
  aviso         TEXT,
  creado_por    BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  terminado_en  TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS aula_studio_trabajos_estado_idx ON aula_studio_trabajos (estado, id);

CREATE TABLE IF NOT EXISTS aula_studio_trabajo_items (
  id             BIGSERIAL PRIMARY KEY,
  trabajo_id     BIGINT NOT NULL REFERENCES aula_studio_trabajos(id) ON DELETE CASCADE,
  -- Una clase que nadie ha abierto en Studio entra por lesson_id y recibe
  -- su contenido_id al procesarse.
  contenido_id   BIGINT REFERENCES aula_studio_contenidos(id) ON DELETE CASCADE,
  lesson_id      BIGINT REFERENCES aula_lessons(id) ON DELETE CASCADE,
  estado         TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado IN (
                   'pendiente', 'en_proceso', 'propuesto', 'sin_cambios', 'aplicado', 'rechazado', 'error', 'cancelado'
                 )),
  intentos       INTEGER NOT NULL DEFAULT 0,
  tomado_en      TIMESTAMPTZ,
  -- Reintento con espera: no se toma antes de esta hora.
  no_antes       TIMESTAMPTZ,
  error          TEXT,
  -- Sobre qué revisión se hizo la propuesta: si el borrador cambió después,
  -- no se aplica a ciegas.
  base_revision  INTEGER,
  propuesta      JSONB,
  tokens_entrada BIGINT NOT NULL DEFAULT 0,
  tokens_salida  BIGINT NOT NULL DEFAULT 0,
  costo_usd      NUMERIC(10,6) NOT NULL DEFAULT 0,
  resuelto_por   BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  resuelto_en    TIMESTAMPTZ,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (trabajo_id, contenido_id),
  UNIQUE (trabajo_id, lesson_id),
  CHECK (contenido_id IS NOT NULL OR lesson_id IS NOT NULL)
);
CREATE INDEX IF NOT EXISTS aula_studio_items_cola_idx ON aula_studio_trabajo_items (estado, id);
CREATE INDEX IF NOT EXISTS aula_studio_items_contenido_idx ON aula_studio_trabajo_items (contenido_id, id DESC);

-- Cada llamada al modelo, también las que fallaron o se cancelaron: es lo
-- que se cobra. De aquí salen el gasto del mes y el de cada trabajo.
CREATE TABLE IF NOT EXISTS aula_studio_ia_consumo (
  id             BIGSERIAL PRIMARY KEY,
  trabajo_id     BIGINT REFERENCES aula_studio_trabajos(id) ON DELETE SET NULL,
  item_id        BIGINT REFERENCES aula_studio_trabajo_items(id) ON DELETE SET NULL,
  agente         TEXT NOT NULL,
  modelo         TEXT NOT NULL,
  tokens_entrada BIGINT NOT NULL DEFAULT 0,
  tokens_salida  BIGINT NOT NULL DEFAULT 0,
  costo_usd      NUMERIC(10,6) NOT NULL DEFAULT 0,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_studio_ia_consumo_fecha_idx ON aula_studio_ia_consumo (created_at);
CREATE INDEX IF NOT EXISTS aula_studio_ia_consumo_trabajo_idx ON aula_studio_ia_consumo (trabajo_id);

CREATE TABLE IF NOT EXISTS aula_studio_ajustes (
  clave       TEXT PRIMARY KEY,
  valor       JSONB NOT NULL,
  updated_by  BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── 10. Enlaces revisados y direcciones movidas ─────────────
CREATE TABLE IF NOT EXISTS aula_studio_enlaces (
  contenido_id BIGINT NOT NULL REFERENCES aula_studio_contenidos(id) ON DELETE CASCADE,
  url          TEXT NOT NULL,
  estado       TEXT NOT NULL DEFAULT 'sin_revisar' CHECK (estado IN ('sin_revisar', 'bien', 'roto', 'no_comprobable')),
  codigo       INTEGER,
  detalle      TEXT,
  revisado_en  TIMESTAMPTZ,
  PRIMARY KEY (contenido_id, url)
);
CREATE INDEX IF NOT EXISTS aula_studio_enlaces_estado_idx ON aula_studio_enlaces (estado);

CREATE TABLE IF NOT EXISTS aula_studio_redirecciones (
  desde       TEXT PRIMARY KEY CHECK (desde ~ '^/[^[:space:]]*$'),
  hacia       TEXT NOT NULL CHECK (hacia ~ '^/[^[:space:]]*$' AND hacia <> desde),
  creada_por  BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── 11. Banco de preguntas: clasificación ───────────────────
-- Las preguntas siguen en aula_questions; aquí solo su clasificación.
CREATE TABLE IF NOT EXISTS aula_studio_preguntas (
  question_id  BIGINT PRIMARY KEY REFERENCES aula_questions(id) ON DELETE CASCADE,
  dificultad   TEXT CHECK (dificultad IN ('basica', 'media', 'alta')),
  tema         TEXT,
  competencia  TEXT,
  bloom        TEXT CHECK (bloom IN ('recordar', 'comprender', 'aplicar', 'analizar', 'evaluar', 'crear')),
  referencias  BIGINT[] NOT NULL DEFAULT '{}',
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── 12. Reglas de las tablas nuevas ─────────────────────────
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'aula_studio_version_publicada_fk') THEN
    ALTER TABLE aula_studio_contenidos
      ADD CONSTRAINT aula_studio_version_publicada_fk
      FOREIGN KEY (version_publicada_id) REFERENCES aula_studio_versiones(id) ON DELETE SET NULL;
  END IF;
END $$;

DROP TRIGGER IF EXISTS aula_studio_versiones_immutable ON aula_studio_versiones;
CREATE TRIGGER aula_studio_versiones_immutable
  BEFORE UPDATE ON aula_studio_versiones FOR EACH ROW EXECUTE FUNCTION aula_forbid_update();

-- ── 13. Bloque «documento» dentro de una clase ──────────────
-- El editor universal (diagramas, matrices, ecuaciones…) también en clases.
-- Se amplía la lista permitida; mismo procedimiento que la migración 119.
DO $$
DECLARE
  c RECORD;
BEGIN
  FOR c IN
    SELECT con.conname
      FROM pg_constraint con
      JOIN pg_class rel ON rel.oid = con.conrelid
     WHERE rel.relname = 'aula_lesson_blocks'
       AND con.contype = 'c'
       AND pg_get_constraintdef(con.oid) LIKE '%encabezado%'
  LOOP
    EXECUTE format('ALTER TABLE aula_lesson_blocks DROP CONSTRAINT %I', c.conname);
  END LOOP;

  ALTER TABLE aula_lesson_blocks
    ADD CONSTRAINT aula_lesson_blocks_type_check CHECK (type IN (
      'encabezado', 'texto', 'imagen', 'galeria', 'video', 'audio', 'pdf',
      'presentacion', 'archivos', 'infografia', 'enlace', 'destacado',
      'actividad', 'quiz', 'foro', 'experiencia', 'documento'
    ));
END $$;
