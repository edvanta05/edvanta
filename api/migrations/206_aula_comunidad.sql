-- ============================================================
--  206_aula_comunidad.sql — Perfil, semana, muro, salas y proyectos
--
--  Todo vive dentro del aula: solo lo ve quien tiene sesión, salvo el
--  proyecto que llega a «publicado», que tiene página abierta.
--
--  Aquí no se siembra ninguna persona, mensaje ni publicación: las salas
--  y las convocatorias nacen vacías y se llenan con gente de verdad.
--
--  Idempotente: se puede volver a ejecutar.
-- ============================================================

-- ─── Perfil del estudiante ─────────────────────────────────
CREATE TABLE IF NOT EXISTS aula_perfiles (
  user_id          BIGINT PRIMARY KEY REFERENCES aula_users(id) ON DELETE CASCADE,
  titular          TEXT CHECK (titular IS NULL OR length(titular) <= 120),
  ciudad           TEXT CHECK (ciudad IS NULL OR length(ciudad) <= 80),
  sobre_mi         TEXT CHECK (sobre_mi IS NULL OR length(sobre_mi) <= 600),
  carrera_objetivo TEXT CHECK (carrera_objetivo IS NULL OR carrera_objetivo IN
                     ('farmacia-clinica', 'calidad', 'asuntos-regulatorios', 'farmacovigilancia')),
  -- Apagado por defecto: nadie aparece ante la comunidad sin decidirlo.
  visible          BOOLEAN NOT NULL DEFAULT FALSE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS aula_cursos_guardados (
  user_id    BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  course_id  BIGINT NOT NULL REFERENCES aula_courses(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, course_id)
);

-- Metas propias de la semana (la semana empieza el lunes, hora de Colombia).
CREATE TABLE IF NOT EXISTS aula_metas (
  id         BIGSERIAL PRIMARY KEY,
  user_id    BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  semana     DATE NOT NULL,
  texto      TEXT NOT NULL CHECK (length(btrim(texto)) BETWEEN 1 AND 120),
  hecha_at   TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_metas_semana_idx ON aula_metas (user_id, semana);

-- Repaso espaciado: cuándo vuelve cada pregunta. La pregunta se identifica
-- por su examen y su id (src/data/examenes); aquí no se guarda su texto.
CREATE TABLE IF NOT EXISTS aula_repasos (
  user_id       BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  pregunta      TEXT NOT NULL CHECK (length(pregunta) <= 160),
  racha         INTEGER NOT NULL DEFAULT 0 CHECK (racha >= 0),
  aciertos      INTEGER NOT NULL DEFAULT 0,
  respuestas    INTEGER NOT NULL DEFAULT 0,
  proxima       DATE NOT NULL,
  respondida_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, pregunta)
);
CREATE INDEX IF NOT EXISTS aula_repasos_proxima_idx ON aula_repasos (user_id, proxima);

-- ─── Muro ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS aula_muro (
  id           BIGSERIAL PRIMARY KEY,
  user_id      BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  tipo         TEXT NOT NULL CHECK (tipo IN ('pregunta', 'caso', 'recurso', 'encuesta')),
  area         TEXT NOT NULL CHECK (area IN
                 ('farmacia-clinica', 'calidad', 'regulatorio', 'empleabilidad', 'habilidades-blandas')),
  cuerpo       TEXT NOT NULL CHECK (length(btrim(cuerpo)) BETWEEN 3 AND 2000),
  enlace       TEXT CHECK (enlace IS NULL OR length(enlace) <= 500),
  course_id    BIGINT REFERENCES aula_courses(id) ON DELETE SET NULL,
  opciones     TEXT[] NOT NULL DEFAULT '{}',
  retirada_at  TIMESTAMPTZ,
  retirada_por BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT aula_muro_encuesta CHECK (
    (tipo = 'encuesta' AND cardinality(opciones) BETWEEN 2 AND 5)
    OR (tipo <> 'encuesta' AND cardinality(opciones) = 0)
  )
);
CREATE INDEX IF NOT EXISTS aula_muro_recientes_idx ON aula_muro (id DESC) WHERE retirada_at IS NULL;
CREATE INDEX IF NOT EXISTS aula_muro_area_idx ON aula_muro (area, id DESC) WHERE retirada_at IS NULL;
CREATE INDEX IF NOT EXISTS aula_muro_autor_idx ON aula_muro (user_id, id DESC);

CREATE TABLE IF NOT EXISTS aula_muro_respuestas (
  id           BIGSERIAL PRIMARY KEY,
  muro_id      BIGINT NOT NULL REFERENCES aula_muro(id) ON DELETE CASCADE,
  user_id      BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  cuerpo       TEXT NOT NULL CHECK (length(btrim(cuerpo)) BETWEEN 1 AND 1000),
  retirada_at  TIMESTAMPTZ,
  retirada_por BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_muro_respuestas_idx ON aula_muro_respuestas (muro_id, id);
CREATE INDEX IF NOT EXISTS aula_muro_respuestas_autor_idx ON aula_muro_respuestas (user_id, created_at);

CREATE TABLE IF NOT EXISTS aula_muro_reacciones (
  muro_id    BIGINT NOT NULL REFERENCES aula_muro(id) ON DELETE CASCADE,
  user_id    BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  tipo       TEXT NOT NULL CHECK (tipo IN ('sirve', 'guardado')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (muro_id, user_id, tipo)
);
CREATE INDEX IF NOT EXISTS aula_muro_guardados_idx ON aula_muro_reacciones (user_id, tipo);

CREATE TABLE IF NOT EXISTS aula_muro_votos (
  muro_id    BIGINT NOT NULL REFERENCES aula_muro(id) ON DELETE CASCADE,
  user_id    BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  opcion     SMALLINT NOT NULL CHECK (opcion BETWEEN 0 AND 4),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (muro_id, user_id)
);

-- ─── Salas de estudio ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS aula_salas (
  id           BIGSERIAL PRIMARY KEY,
  clave        TEXT UNIQUE,  -- solo las que siembra Edvanta
  nombre       TEXT NOT NULL CHECK (length(btrim(nombre)) BETWEEN 3 AND 80),
  descripcion  TEXT CHECK (descripcion IS NULL OR length(descripcion) <= 240),
  area         TEXT NOT NULL CHECK (area IN
                 ('farmacia-clinica', 'calidad', 'regulatorio', 'habilidades-blandas')),
  imagen       TEXT,
  meta         TEXT CHECK (meta IS NULL OR length(meta) <= 160),
  creada_por   BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  archivada_at TIMESTAMPTZ,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS aula_sala_miembros (
  sala_id    BIGINT NOT NULL REFERENCES aula_salas(id) ON DELETE CASCADE,
  user_id    BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  rol        TEXT NOT NULL DEFAULT 'miembro' CHECK (rol IN ('anfitrion', 'miembro')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (sala_id, user_id)
);
CREATE INDEX IF NOT EXISTS aula_sala_miembros_user_idx ON aula_sala_miembros (user_id);

CREATE TABLE IF NOT EXISTS aula_sala_mensajes (
  id           BIGSERIAL PRIMARY KEY,
  sala_id      BIGINT NOT NULL REFERENCES aula_salas(id) ON DELETE CASCADE,
  canal        TEXT NOT NULL CHECK (canal IN ('general', 'casos', 'dudas')),
  user_id      BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  cuerpo       TEXT NOT NULL CHECK (length(btrim(cuerpo)) BETWEEN 1 AND 1500),
  -- Pregunta lanzada a la sala: opciones y la correcta (no se entrega
  -- la correcta a quien todavía no ha respondido).
  opciones     TEXT[] NOT NULL DEFAULT '{}' CHECK (cardinality(opciones) IN (0, 2, 3, 4)),
  correcta     SMALLINT,
  retirado_at  TIMESTAMPTZ,
  retirado_por BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT aula_sala_mensajes_correcta CHECK (
    (cardinality(opciones) = 0 AND correcta IS NULL)
    OR (correcta >= 0 AND correcta < cardinality(opciones))
  )
);
CREATE INDEX IF NOT EXISTS aula_sala_mensajes_idx ON aula_sala_mensajes (sala_id, canal, id DESC);
CREATE INDEX IF NOT EXISTS aula_sala_mensajes_autor_idx ON aula_sala_mensajes (user_id, created_at);

CREATE TABLE IF NOT EXISTS aula_sala_respuestas (
  mensaje_id BIGINT NOT NULL REFERENCES aula_sala_mensajes(id) ON DELETE CASCADE,
  user_id    BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  opcion     SMALLINT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (mensaje_id, user_id)
);

CREATE TABLE IF NOT EXISTS aula_sala_sesiones (
  id           BIGSERIAL PRIMARY KEY,
  sala_id      BIGINT NOT NULL REFERENCES aula_salas(id) ON DELETE CASCADE,
  titulo       TEXT NOT NULL CHECK (length(btrim(titulo)) BETWEEN 3 AND 120),
  inicia_at    TIMESTAMPTZ NOT NULL,
  minutos      INTEGER NOT NULL DEFAULT 60 CHECK (minutos BETWEEN 15 AND 240),
  enlace       TEXT CHECK (enlace IS NULL OR length(enlace) <= 500),
  creada_por   BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  cancelada_at TIMESTAMPTZ,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_sala_sesiones_idx ON aula_sala_sesiones (sala_id, inicia_at);

CREATE TABLE IF NOT EXISTS aula_sala_asistentes (
  sesion_id  BIGINT NOT NULL REFERENCES aula_sala_sesiones(id) ON DELETE CASCADE,
  user_id    BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (sesion_id, user_id)
);

CREATE TABLE IF NOT EXISTS aula_sala_archivos (
  id          BIGSERIAL PRIMARY KEY,
  sala_id     BIGINT NOT NULL REFERENCES aula_salas(id) ON DELETE CASCADE,
  file_id     BIGINT NOT NULL UNIQUE REFERENCES aula_files(id) ON DELETE CASCADE,
  user_id     BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  retirado_at TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_sala_archivos_idx ON aula_sala_archivos (sala_id, id DESC);

-- Los archivos de una sala son un uso más de aula_files.
ALTER TABLE aula_files DROP CONSTRAINT IF EXISTS aula_files_purpose_check;
ALTER TABLE aula_files ADD CONSTRAINT aula_files_purpose_check
  CHECK (purpose IN ('contenido', 'recurso', 'entrega', 'foro', 'logo', 'portada', 'sala'));

-- ─── Salas de proyectos ────────────────────────────────────
CREATE TABLE IF NOT EXISTS aula_proyectos (
  id            BIGSERIAL PRIMARY KEY,
  slug          TEXT NOT NULL UNIQUE,
  tipo          TEXT NOT NULL CHECK (tipo IN
                  ('revision-cientifica', 'casos-y-preguntas', 'monografias', 'guias',
                   'emprendimientos', 'empleo', 'hojas-de-vida')),
  titulo        TEXT NOT NULL CHECK (length(btrim(titulo)) BETWEEN 5 AND 140),
  objetivo      TEXT NOT NULL CHECK (length(btrim(objetivo)) BETWEEN 10 AND 800),
  producto      TEXT,
  convoca       TEXT,
  imagen        TEXT,
  -- propuesto → proxima → convocatoria → borrador → revision_pares →
  -- revision_clinica → publicado. «rechazado» y «archivado» lo sacan.
  estado        TEXT NOT NULL DEFAULT 'propuesto' CHECK (estado IN
                  ('propuesto', 'proxima', 'convocatoria', 'borrador', 'revision_pares',
                   'revision_clinica', 'publicado', 'rechazado', 'archivado')),
  -- Quién pidió cambios: vuelve a la misma revisión al reenviarse.
  cambios_de    TEXT CHECK (cambios_de IS NULL OR cambios_de IN ('par', 'clinica')),
  ronda         INTEGER NOT NULL DEFAULT 1,
  min_autores   INTEGER NOT NULL DEFAULT 3,
  max_autores   INTEGER NOT NULL DEFAULT 6,
  cierre        DATE,
  uso_ia        TEXT CHECK (uso_ia IS NULL OR length(uso_ia) <= 500),
  sin_pacientes_at TIMESTAMPTZ,
  propuesto_por BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  publicado_at  TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT aula_proyectos_autores CHECK (min_autores >= 1 AND max_autores >= min_autores)
);
CREATE INDEX IF NOT EXISTS aula_proyectos_estado_idx ON aula_proyectos (estado, id);

CREATE TABLE IF NOT EXISTS aula_proyecto_avisos (
  proyecto_id BIGINT NOT NULL REFERENCES aula_proyectos(id) ON DELETE CASCADE,
  user_id     BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (proyecto_id, user_id)
);

CREATE TABLE IF NOT EXISTS aula_proyecto_inscripciones (
  id          BIGSERIAL PRIMARY KEY,
  proyecto_id BIGINT NOT NULL REFERENCES aula_proyectos(id) ON DELETE CASCADE,
  user_id     BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  interes     TEXT NOT NULL CHECK (interes IN ('autoria', 'revision', 'lider')),
  area        TEXT NOT NULL CHECK (length(btrim(area)) BETWEEN 2 AND 120),
  orcid       TEXT CHECK (orcid IS NULL OR orcid ~ '^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$'),
  autoriza_at TIMESTAMPTZ NOT NULL,
  estado      TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'aceptada', 'rechazada')),
  resuelta_at TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (proyecto_id, user_id)
);

CREATE TABLE IF NOT EXISTS aula_proyecto_equipo (
  proyecto_id     BIGINT NOT NULL REFERENCES aula_proyectos(id) ON DELETE CASCADE,
  user_id         BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  rol             TEXT NOT NULL CHECK (rol IN ('lider', 'autor', 'par', 'clinica')),
  orcid           TEXT,
  -- Los cuatro criterios de autoría del ICMJE, en orden.
  aportes         BOOLEAN[] NOT NULL DEFAULT '{f,f,f,f}' CHECK (cardinality(aportes) = 4),
  acuerdo_at      TIMESTAMPTZ,
  acuerdo_version TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (proyecto_id, user_id)
);
CREATE INDEX IF NOT EXISTS aula_proyecto_equipo_user_idx ON aula_proyecto_equipo (user_id);

CREATE TABLE IF NOT EXISTS aula_proyecto_tareas (
  id             BIGSERIAL PRIMARY KEY,
  proyecto_id    BIGINT NOT NULL REFERENCES aula_proyectos(id) ON DELETE CASCADE,
  texto          TEXT NOT NULL CHECK (length(btrim(texto)) BETWEEN 2 AND 600),
  responsable_id BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  fecha          DATE,
  estado         SMALLINT NOT NULL DEFAULT 0 CHECK (estado BETWEEN 0 AND 2),
  es_cambio      BOOLEAN NOT NULL DEFAULT FALSE,
  terminada_at   TIMESTAMPTZ,
  creada_por     BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_proyecto_tareas_idx ON aula_proyecto_tareas (proyecto_id, id);

CREATE TABLE IF NOT EXISTS aula_proyecto_secciones (
  proyecto_id BIGINT NOT NULL REFERENCES aula_proyectos(id) ON DELETE CASCADE,
  clave       TEXT NOT NULL CHECK (clave IN
                ('pregunta', 'metodo', 'hallazgos', 'significado', 'limites', 'conclusiones')),
  texto       TEXT NOT NULL DEFAULT '' CHECK (length(texto) <= 40000),
  estado      SMALLINT NOT NULL DEFAULT 0 CHECK (estado BETWEEN 0 AND 2),
  -- Sube con cada guardado: dos personas a la vez no se pisan el texto.
  version     INTEGER NOT NULL DEFAULT 0,
  updated_by  BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (proyecto_id, clave)
);

CREATE TABLE IF NOT EXISTS aula_proyecto_comentarios (
  id          BIGSERIAL PRIMARY KEY,
  proyecto_id BIGINT NOT NULL REFERENCES aula_proyectos(id) ON DELETE CASCADE,
  clave       TEXT NOT NULL,
  user_id     BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  cuerpo      TEXT NOT NULL CHECK (length(btrim(cuerpo)) BETWEEN 1 AND 1000),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_proyecto_comentarios_idx ON aula_proyecto_comentarios (proyecto_id, clave, id);

CREATE TABLE IF NOT EXISTS aula_proyecto_fuentes (
  id             BIGSERIAL PRIMARY KEY,
  proyecto_id    BIGINT NOT NULL REFERENCES aula_proyectos(id) ON DELETE CASCADE,
  titulo         TEXT NOT NULL CHECK (length(btrim(titulo)) BETWEEN 3 AND 400),
  doi            TEXT NOT NULL CHECK (doi ~ '^10\.\d{4,9}/\S+$'),
  agregada_por   BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  verificada_por BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  verificada_at  TIMESTAMPTZ,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE UNIQUE INDEX IF NOT EXISTS aula_proyecto_fuentes_doi_uq ON aula_proyecto_fuentes (proyecto_id, lower(doi));

CREATE TABLE IF NOT EXISTS aula_proyecto_revisiones (
  id          BIGSERIAL PRIMARY KEY,
  proyecto_id BIGINT NOT NULL REFERENCES aula_proyectos(id) ON DELETE CASCADE,
  ronda       INTEGER NOT NULL,
  tipo        TEXT NOT NULL CHECK (tipo IN ('par', 'clinica')),
  user_id     BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE RESTRICT,
  decision    TEXT NOT NULL CHECK (decision IN ('aprobar', 'cambios')),
  comentarios TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (proyecto_id, ronda, user_id)
);

CREATE TABLE IF NOT EXISTS aula_proyecto_actividad (
  id          BIGSERIAL PRIMARY KEY,
  proyecto_id BIGINT NOT NULL REFERENCES aula_proyectos(id) ON DELETE CASCADE,
  user_id     BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  texto       TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_proyecto_actividad_idx ON aula_proyecto_actividad (proyecto_id, id DESC);

CREATE TABLE IF NOT EXISTS aula_constancias (
  id          BIGSERIAL PRIMARY KEY,
  codigo      TEXT NOT NULL UNIQUE,
  proyecto_id BIGINT NOT NULL REFERENCES aula_proyectos(id) ON DELETE RESTRICT,
  user_id     BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  tipo        TEXT NOT NULL CHECK (tipo IN ('autoria', 'participacion', 'revision')),
  titular     TEXT NOT NULL,
  en_perfil   BOOLEAN NOT NULL DEFAULT FALSE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (proyecto_id, user_id)
);

-- ─── Reportes: los mismos de siempre, con más orígenes ─────
ALTER TABLE reportes_de_contenido DROP CONSTRAINT IF EXISTS reportes_de_contenido_tipo_check;
ALTER TABLE reportes_de_contenido ADD CONSTRAINT reportes_de_contenido_tipo_check
  CHECK (tipo IN ('comentario_curso', 'comentario_clase', 'opinion_curso',
                  'muro', 'muro_respuesta', 'sala_mensaje'));

-- ─── Salas y convocatorias con las que abre la comunidad ───
INSERT INTO aula_salas (clave, nombre, descripcion, area, imagen) VALUES
  ('hipertension-arterial', 'Hipertensión arterial', 'Casos, medición de la presión y seguimiento farmacoterapéutico.', 'farmacia-clinica', '/img/comunidades/hipertension-arterial.webp'),
  ('diabetes-caso-a-caso', 'Diabetes, caso a caso', 'Un caso por semana, de la entrevista al plan de seguimiento.', 'farmacia-clinica', '/img/comunidades/diabetes-tipo-2.webp'),
  ('bpm-en-planta', 'BPM en planta', 'Buenas prácticas de manufactura aplicadas al turno de cada día.', 'calidad', '/img/rutas/produccion-farmaceutica-640.webp'),
  ('requerimientos-invima', 'Requerimientos del INVIMA', 'Cómo leer un requerimiento y preparar una respuesta ordenada.', 'regulatorio', '/img/rutas/regulatory-affairs-640.webp'),
  ('dossiers-paso-a-paso', 'Dossiers paso a paso', 'Armar el expediente de un medicamento, módulo por módulo.', 'regulatorio', '/img/rutas/asuntos-regulatorios-640.webp'),
  ('oratoria', 'Oratoria para farmacéuticos', 'Practicar presentaciones y recibir comentarios de colegas.', 'habilidades-blandas', '/img/escuelas/habilidades-blandas.webp')
ON CONFLICT (clave) DO NOTHING;

INSERT INTO aula_proyectos (slug, tipo, titulo, objetivo, producto, convoca, imagen, estado) VALUES
  ('cyp2c19-y-clopidogrel', 'revision-cientifica', 'CYP2C19 y clopidogrel',
   'Una revisión sobre el genotipo de CYP2C19 y la respuesta a clopidogrel, útil para el químico farmacéutico en Colombia.',
   'Preprint y artículo para revista', 'QF Proyectos y Oportunidades', '/img/rutas/investigacion-y-desarrollo-960.webp', 'convocatoria'),
  ('banco-de-casos-clinicos', 'casos-y-preguntas', 'Banco de casos clínicos y preguntas',
   'Escribir y revisar casos clínicos y preguntas de examen para que otros colegas practiquen.',
   'Casos y exámenes nuevos', 'QF Proyectos y Oportunidades', '/img/fotos/farmacia-clinica-quimica-farmaceutica-800.webp', 'proxima'),
  ('monografias-del-vademecum', 'monografias', 'Monografías del vademécum',
   'Redactar monografías de medicamentos con fuentes verificadas y revisión clínica.',
   'Monografías revisadas', 'QF Proyectos y Oportunidades', '/img/rutas/farmacovigilancia-640.webp', 'proxima'),
  ('guias-de-la-comunidad', 'guias', 'Guías de la comunidad',
   'Convertir las preguntas que más se repiten entre colegas en guías cortas y prácticas.',
   'Artículo de blog', 'Todos los grupos', '/img/fotos/profesionales-estudiando-con-laptop-800.webp', 'proxima'),
  ('mapa-de-emprendimientos-qf', 'emprendimientos', 'Mapa de emprendimientos QF',
   'Reunir en un directorio los emprendimientos de químicos farmacéuticos.',
   'Directorio de emprendimientos', 'QF Emprendimiento', '/img/carrera/equipo-emprendimiento-farmaceutico.webp', 'proxima'),
  ('informe-de-empleo-qf', 'empleo', 'Informe de empleo QF',
   'Analizar las vacantes compartidas en la comunidad para entender qué pide el mercado.',
   'Informe con las vacantes compartidas', 'QF Ofertas de Empleo', '/img/fotos/empleo-farmaceutico-800.webp', 'proxima'),
  ('revision-de-hojas-de-vida', 'hojas-de-vida', 'Revisión de hojas de vida entre pares',
   'Revisar hojas de vida entre colegas con una misma lista de criterios.',
   'Perfiles mejorados en la vitrina', 'QF Feedback CV y LinkedIn', '/img/carrera/perfil-linkedin-farmaceutico.webp', 'proxima')
ON CONFLICT (slug) DO NOTHING;
