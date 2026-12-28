-- ============================================================
--  315_aula_docs_estudio.sql — Edvanta Docs (docs.edvanta.co)
--
--  El estudio donde el equipo de asistentes escribe los cursos del Aula.
--  Contrato: docs/docs-edvanta/CONTRATO.md (punto 5).
--
--  - Rol «redactor»: escribe las clases de los cursos que tiene asignados.
--    No publica, no borra cursos y no entra a la administración del Aula.
--  - Bloques nuevos «html» (HTML propio, aislado en un iframe sandbox) y
--    «embed» (página de un servicio conocido: Genially, Canva, H5P…).
--  - Tablas del estudio: producción de cada curso, asignaciones, estado y
--    borrador de cada clase, historial, comentarios, presencia, lotes de
--    importación, plantillas, trabajo por día y actividad.
--
--  Los bloques (aula_lesson_blocks) siguen siendo la fuente de verdad:
--  el reproductor, la vista previa, las versiones publicadas y las páginas
--  públicas no leen nada de aquí.
--
--  Aditiva e idempotente: no cambia ni borra datos existentes.
--  Si una migración posterior vuelve a crear aula_lesson_blocks_type_check,
--  debe conservar 'html' y 'embed'.
-- ============================================================

-- ── Rol redactor ────────────────────────────────────────────
ALTER TABLE aula_users DROP CONSTRAINT IF EXISTS aula_users_role_check;
ALTER TABLE aula_users
  ADD CONSTRAINT aula_users_role_check
  CHECK (role IN ('admin', 'participant', 'docente', 'empresa', 'redactor'));

CREATE INDEX IF NOT EXISTS aula_users_redactor_idx
  ON aula_users (status, lower(last_name), lower(first_name))
  WHERE role = 'redactor' AND deleted_at IS NULL;

-- ── Tipos de bloque html y embed ────────────────────────────
DO $$
DECLARE
  c RECORD;
BEGIN
  -- Igual que 119: el CHECK se busca por su definición.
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
      'actividad', 'quiz', 'foro', 'experiencia', 'html', 'embed'
    ));
END $$;

-- Buscar archivos por bloque (lectura de archivos del redactor) y bloques
-- cambiados desde la última ficha de la clase (incluye los borrados).
CREATE INDEX IF NOT EXISTS aula_block_files_file_idx ON aula_block_files (file_id);
CREATE INDEX IF NOT EXISTS aula_lesson_blocks_cambios_idx ON aula_lesson_blocks (lesson_id, updated_at);

-- ── Lotes de importación ────────────────────────────────────
CREATE TABLE IF NOT EXISTS aula_docs_lotes (
  id          BIGSERIAL PRIMARY KEY,
  nombre      TEXT NOT NULL CHECK (length(btrim(nombre)) > 0),
  creado_por  BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  creado_en   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_docs_lotes_creado_idx ON aula_docs_lotes (creado_en DESC);

-- ── Producción de cada curso ────────────────────────────────
-- prioridad: 1 alta, 2 media, 3 baja. fecha_limite: día en Colombia.
CREATE TABLE IF NOT EXISTS aula_docs_cursos (
  course_id       BIGINT PRIMARY KEY REFERENCES aula_courses(id) ON DELETE CASCADE,
  prioridad       SMALLINT NOT NULL DEFAULT 2 CHECK (prioridad BETWEEN 1 AND 3),
  fecha_limite    DATE,
  notas           TEXT,
  lote_id         BIGINT REFERENCES aula_docs_lotes(id) ON DELETE SET NULL,
  -- Último cambio de unidades o clases hecho desde Docs (cambios sin publicar).
  estructura_en   TIMESTAMPTZ,
  creado_en       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  actualizado_en  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_docs_cursos_lote_idx ON aula_docs_cursos (lote_id) WHERE lote_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS aula_docs_cursos_fecha_idx ON aula_docs_cursos (fecha_limite) WHERE fecha_limite IS NOT NULL;

-- ── Quién escribe y quién revisa cada curso ─────────────────
CREATE TABLE IF NOT EXISTS aula_docs_asignaciones (
  course_id     BIGINT NOT NULL REFERENCES aula_courses(id) ON DELETE CASCADE,
  user_id       BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  rol           TEXT NOT NULL CHECK (rol IN ('redactor', 'revisor')),
  asignado_por  BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  asignado_en   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (course_id, user_id, rol)
);
CREATE INDEX IF NOT EXISTS aula_docs_asignaciones_user_idx ON aula_docs_asignaciones (user_id, rol, course_id);

-- ── Estado y borrador de cada clase ─────────────────────────
-- «pendiente» no se guarda: es una clase sin contenido propio (sin bloques,
-- o con los bloques de la plantilla tal como se crearon: huella_plantilla).
-- huella_bloques: huella de los bloques tras el último guardado de Docs
-- (si difiere de la actual, los bloques cambiaron fuera de Docs).
-- bloques, con_contenido, palabras y busqueda se recalculan cuando cambian
-- los bloques (calculado_en): sirven al tablero, a las listas y a la búsqueda.
CREATE TABLE IF NOT EXISTS aula_docs_clases (
  lesson_id        BIGINT PRIMARY KEY REFERENCES aula_lessons(id) ON DELETE CASCADE,
  estado           TEXT NOT NULL DEFAULT 'borrador'
                   CHECK (estado IN ('borrador', 'en_revision', 'cambios', 'aprobada')),
  revision         INTEGER NOT NULL DEFAULT 0 CHECK (revision >= 0),
  documento        JSONB,
  sincronizado     BOOLEAN NOT NULL DEFAULT TRUE,
  huella_bloques   TEXT,
  huella_plantilla TEXT,
  bloques          INTEGER NOT NULL DEFAULT 0 CHECK (bloques >= 0),
  con_contenido    BOOLEAN NOT NULL DEFAULT FALSE,
  palabras         INTEGER NOT NULL DEFAULT 0 CHECK (palabras >= 0),
  busqueda         TEXT NOT NULL DEFAULT '',
  calculado_en     TIMESTAMPTZ,
  actualizado_por  BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  actualizado_en   TIMESTAMPTZ,
  enviada_por      BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  enviada_en       TIMESTAMPTZ,
  aprobada_por     BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  aprobada_en      TIMESTAMPTZ,
  estado_por       BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  estado_en        TIMESTAMPTZ,
  nota_estado      TEXT,
  creado_en        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_docs_clases_estado_idx ON aula_docs_clases (estado) WHERE estado <> 'borrador';
CREATE INDEX IF NOT EXISTS aula_docs_clases_actualizado_idx ON aula_docs_clases (actualizado_en DESC) WHERE actualizado_en IS NOT NULL;
CREATE INDEX IF NOT EXISTS aula_docs_clases_calculado_idx ON aula_docs_clases (calculado_en);

-- Búsqueda por fragmentos (pg_trgm ya lo usa el Aula desde 164).
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE INDEX IF NOT EXISTS aula_docs_clases_busqueda_idx ON aula_docs_clases USING gin (busqueda gin_trgm_ops);

-- ── Historial de versiones de una clase ─────────────────────
CREATE TABLE IF NOT EXISTS aula_docs_historial (
  id         BIGSERIAL PRIMARY KEY,
  lesson_id  BIGINT NOT NULL REFERENCES aula_lessons(id) ON DELETE CASCADE,
  revision   INTEGER NOT NULL DEFAULT 0,
  autor_id   BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  documento  JSONB,
  bloques    JSONB NOT NULL DEFAULT '[]'::jsonb,
  palabras   INTEGER NOT NULL DEFAULT 0,
  etiqueta   TEXT,
  motivo     TEXT NOT NULL DEFAULT 'automatico'
             CHECK (motivo IN ('automatico', 'manual', 'estado', 'antes_de_restaurar', 'restauracion')),
  creado_en  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_docs_historial_clase_idx ON aula_docs_historial (lesson_id, creado_en DESC);
CREATE INDEX IF NOT EXISTS aula_docs_historial_autor_idx ON aula_docs_historial (lesson_id, autor_id, creado_en DESC);

-- ── Comentarios y notas de revisión ─────────────────────────
CREATE TABLE IF NOT EXISTS aula_docs_comentarios (
  id            BIGSERIAL PRIMARY KEY,
  lesson_id     BIGINT NOT NULL REFERENCES aula_lessons(id) ON DELETE CASCADE,
  autor_id      BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  padre_id      BIGINT REFERENCES aula_docs_comentarios(id) ON DELETE CASCADE,
  tipo          TEXT NOT NULL DEFAULT 'comentario' CHECK (tipo IN ('comentario', 'revision')),
  texto         TEXT NOT NULL CHECK (length(btrim(texto)) > 0),
  cita          TEXT,
  ancla         JSONB,
  resuelto      BOOLEAN NOT NULL DEFAULT FALSE,
  resuelto_por  BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  resuelto_en   TIMESTAMPTZ,
  creado_en     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  editado_en    TIMESTAMPTZ,
  borrado_en    TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS aula_docs_comentarios_clase_idx
  ON aula_docs_comentarios (lesson_id, creado_en) WHERE borrado_en IS NULL;

-- ── Quién tiene abierta una clase ───────────────────────────
CREATE TABLE IF NOT EXISTS aula_docs_presencia (
  lesson_id  BIGINT NOT NULL REFERENCES aula_lessons(id) ON DELETE CASCADE,
  user_id    BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  editando   BOOLEAN NOT NULL DEFAULT FALSE,
  desde      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  visto_en   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (lesson_id, user_id)
);
CREATE INDEX IF NOT EXISTS aula_docs_presencia_visto_idx ON aula_docs_presencia (visto_en);

-- ── Plantillas de clase propias (las integradas viven en el código) ──
CREATE TABLE IF NOT EXISTS aula_docs_plantillas (
  id              BIGSERIAL PRIMARY KEY,
  nombre          TEXT NOT NULL CHECK (length(btrim(nombre)) > 0),
  descripcion     TEXT,
  bloques         JSONB NOT NULL DEFAULT '[]'::jsonb,
  creado_por      BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  creado_en       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  actualizado_en  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  borrado_en      TIMESTAMPTZ
);

-- ── Trabajo por persona, clase y día (tablero y equipo) ─────
-- palabras: palabras nuevas que dejó ese día en esa clase.
CREATE TABLE IF NOT EXISTS aula_docs_trabajo (
  user_id    BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  lesson_id  BIGINT NOT NULL REFERENCES aula_lessons(id) ON DELETE CASCADE,
  dia        DATE NOT NULL,
  palabras   INTEGER NOT NULL DEFAULT 0 CHECK (palabras >= 0),
  guardados  INTEGER NOT NULL DEFAULT 0 CHECK (guardados >= 0),
  ultimo_en  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, lesson_id, dia)
);
CREATE INDEX IF NOT EXISTS aula_docs_trabajo_dia_idx ON aula_docs_trabajo (dia, user_id);
CREATE INDEX IF NOT EXISTS aula_docs_trabajo_reciente_idx ON aula_docs_trabajo (user_id, ultimo_en DESC);

-- ── Actividad del estudio (envíos, revisiones, comentarios…) ─
CREATE TABLE IF NOT EXISTS aula_docs_eventos (
  id         BIGSERIAL PRIMARY KEY,
  tipo       TEXT NOT NULL,
  user_id    BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  course_id  BIGINT REFERENCES aula_courses(id) ON DELETE CASCADE,
  lesson_id  BIGINT REFERENCES aula_lessons(id) ON DELETE SET NULL,
  datos      JSONB,
  creado_en  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_docs_eventos_creado_idx ON aula_docs_eventos (creado_en DESC);
CREATE INDEX IF NOT EXISTS aula_docs_eventos_curso_idx ON aula_docs_eventos (course_id, creado_en DESC);
