-- ============================================================
--  261_aula_red_social.sql — El muro como red social profesional
--
--  Lo que suma a 206_aula_comunidad.sql:
--    · Publicaciones con texto, fotos (hasta seis) o un PDF, y texto
--      corto sobre un fondo de color.
--    · Cinco reacciones profesionales (una por persona) y el «Guardar»
--      de siempre.
--    · Respuestas a una respuesta (un nivel), «me sirve» en respuestas
--      y la respuesta que resolvió una pregunta.
--    · Compartir una publicación con un comentario propio.
--    · Seguir a una persona.
--    · Vistas y aperturas: con ellas salen las estadísticas de quien
--      publica y el orden del muro «Para ti».
--    · Ocultar una publicación (señal negativa para el orden).
--    · Un día de actividad por persona: la retención se mide con eso.
--
--  No se siembra ninguna persona, publicación, vista ni reacción.
--  Idempotente: se puede volver a ejecutar.
-- ============================================================

-- ─── Publicaciones: tipo general, fondo, compartir, editar ──
ALTER TABLE aula_muro DROP CONSTRAINT IF EXISTS aula_muro_tipo_check;
ALTER TABLE aula_muro ADD CONSTRAINT aula_muro_tipo_check
  CHECK (tipo IN ('publicacion', 'pregunta', 'caso', 'recurso', 'encuesta'));

-- «general»: lo que no es de un área (un logro, una reflexión, una foto del congreso).
ALTER TABLE aula_muro DROP CONSTRAINT IF EXISTS aula_muro_area_check;
ALTER TABLE aula_muro ADD CONSTRAINT aula_muro_area_check
  CHECK (area IN ('general', 'farmacia-clinica', 'calidad', 'regulatorio', 'empleabilidad', 'habilidades-blandas'));

-- Una foto o un PDF pueden ir sin texto; el mínimo lo cuida el servidor.
ALTER TABLE aula_muro DROP CONSTRAINT IF EXISTS aula_muro_cuerpo_check;
ALTER TABLE aula_muro ADD CONSTRAINT aula_muro_cuerpo_check CHECK (length(cuerpo) <= 3000);

ALTER TABLE aula_muro ADD COLUMN IF NOT EXISTS fondo TEXT;
ALTER TABLE aula_muro DROP CONSTRAINT IF EXISTS aula_muro_fondo_check;
ALTER TABLE aula_muro ADD CONSTRAINT aula_muro_fondo_check
  CHECK (fondo IS NULL OR fondo IN ('menta', 'lavanda', 'noche', 'arena', 'coral'));

ALTER TABLE aula_muro ADD COLUMN IF NOT EXISTS compartida_de BIGINT REFERENCES aula_muro(id) ON DELETE SET NULL;
ALTER TABLE aula_muro ADD COLUMN IF NOT EXISTS editada_at TIMESTAMPTZ;
CREATE INDEX IF NOT EXISTS aula_muro_compartida_idx ON aula_muro (compartida_de) WHERE compartida_de IS NOT NULL;
CREATE INDEX IF NOT EXISTS aula_muro_fecha_idx ON aula_muro (created_at DESC) WHERE retirada_at IS NULL;

-- ─── Fotos y PDF de una publicación ────────────────────────
CREATE TABLE IF NOT EXISTS aula_muro_adjuntos (
  id         BIGSERIAL PRIMARY KEY,
  muro_id    BIGINT NOT NULL REFERENCES aula_muro(id) ON DELETE CASCADE,
  file_id    BIGINT NOT NULL UNIQUE REFERENCES aula_files(id) ON DELETE CASCADE,
  clase      TEXT NOT NULL CHECK (clase IN ('imagen', 'pdf')),
  orden      SMALLINT NOT NULL DEFAULT 0 CHECK (orden BETWEEN 0 AND 9),
  -- Texto alternativo: lo que dice la foto para quien no la ve.
  alt        TEXT CHECK (alt IS NULL OR length(alt) <= 300),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_muro_adjuntos_idx ON aula_muro_adjuntos (muro_id, orden);

ALTER TABLE aula_files DROP CONSTRAINT IF EXISTS aula_files_purpose_check;
ALTER TABLE aula_files ADD CONSTRAINT aula_files_purpose_check
  CHECK (purpose IN ('contenido', 'recurso', 'entrega', 'foro', 'logo', 'portada', 'sala', 'muro'));

-- ─── Reacciones: cinco profesionales, una por persona ──────
ALTER TABLE aula_muro_reacciones DROP CONSTRAINT IF EXISTS aula_muro_reacciones_tipo_check;
ALTER TABLE aula_muro_reacciones ADD CONSTRAINT aula_muro_reacciones_tipo_check
  CHECK (tipo IN ('sirve', 'celebro', 'apoyo', 'interesante', 'aprendi', 'guardado'));
-- Una sola reacción por persona (el «guardado» va aparte).
CREATE UNIQUE INDEX IF NOT EXISTS aula_muro_una_reaccion_uq
  ON aula_muro_reacciones (muro_id, user_id) WHERE tipo <> 'guardado';
CREATE INDEX IF NOT EXISTS aula_muro_reacciones_fecha_idx ON aula_muro_reacciones (muro_id, created_at);
CREATE INDEX IF NOT EXISTS aula_muro_reacciones_autor_idx ON aula_muro_reacciones (user_id, created_at);

-- ─── Respuestas: un nivel de hilo, «me sirve» y la que resolvió ──
ALTER TABLE aula_muro_respuestas ADD COLUMN IF NOT EXISTS respuesta_a BIGINT REFERENCES aula_muro_respuestas(id) ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS aula_muro_respuestas_hilo_idx ON aula_muro_respuestas (respuesta_a) WHERE respuesta_a IS NOT NULL;
CREATE INDEX IF NOT EXISTS aula_muro_respuestas_fecha_idx ON aula_muro_respuestas (muro_id, created_at);

CREATE TABLE IF NOT EXISTS aula_muro_respuesta_reacciones (
  respuesta_id BIGINT NOT NULL REFERENCES aula_muro_respuestas(id) ON DELETE CASCADE,
  user_id      BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (respuesta_id, user_id)
);

ALTER TABLE aula_muro ADD COLUMN IF NOT EXISTS resuelta_por BIGINT REFERENCES aula_muro_respuestas(id) ON DELETE SET NULL;

-- ─── Seguir a una persona ──────────────────────────────────
CREATE TABLE IF NOT EXISTS aula_seguimientos (
  seguidor_id BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  seguido_id  BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (seguidor_id, seguido_id),
  CONSTRAINT aula_seguimientos_no_a_si_mismo CHECK (seguidor_id <> seguido_id)
);
CREATE INDEX IF NOT EXISTS aula_seguimientos_seguido_idx ON aula_seguimientos (seguido_id, created_at);

-- ─── Vistas: quién vio qué, cuántas veces y si lo abrió ────
-- Una fila por persona y publicación. Lo que ve quien escribió no cuenta.
CREATE TABLE IF NOT EXISTS aula_muro_vistas (
  muro_id    BIGINT NOT NULL REFERENCES aula_muro(id) ON DELETE CASCADE,
  user_id    BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  primera_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ultima_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  veces      INTEGER NOT NULL DEFAULT 1 CHECK (veces >= 1),
  aperturas  INTEGER NOT NULL DEFAULT 0 CHECK (aperturas >= 0),
  origen     TEXT CHECK (origen IS NULL OR origen IN ('para-ti', 'siguiendo', 'recientes', 'perfil', 'enlace')),
  PRIMARY KEY (muro_id, user_id)
);
CREATE INDEX IF NOT EXISTS aula_muro_vistas_user_idx ON aula_muro_vistas (user_id, primera_at DESC);
CREATE INDEX IF NOT EXISTS aula_muro_vistas_fecha_idx ON aula_muro_vistas (muro_id, primera_at);

-- ─── «No me interesa» ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS aula_muro_ocultas (
  user_id    BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  muro_id    BIGINT NOT NULL REFERENCES aula_muro(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, muro_id)
);

-- ─── Días con actividad en la comunidad ────────────────────
-- Un día de Colombia por persona. Con esto se cuentan activos y
-- retención; no guarda qué hizo, solo que vino.
CREATE TABLE IF NOT EXISTS aula_comunidad_actividad (
  user_id BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  dia     DATE NOT NULL,
  PRIMARY KEY (user_id, dia)
);
CREATE INDEX IF NOT EXISTS aula_comunidad_actividad_dia_idx ON aula_comunidad_actividad (dia);
