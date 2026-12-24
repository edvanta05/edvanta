-- ============================================================
--  274_aula_perfil_profesional.sql — El perfil como una hoja de vida viva
--
--  Lo que suma al perfil de 206_aula_comunidad.sql:
--  - Foto de perfil y foto de portada (archivos con propósito «perfil»).
--  - «Disponible para oportunidades».
--  - Titular y «Acerca de» más largos.
--  - Experiencia, educación, aptitudes (con validaciones de colegas)
--    e idiomas.
--
--  Lo de otra persona solo se ve si activó su perfil (aula_perfiles.visible).
--  Idempotente y sin datos de ejemplo: las listas nacen vacías.
-- ============================================================

ALTER TABLE aula_files DROP CONSTRAINT IF EXISTS aula_files_purpose_check;
ALTER TABLE aula_files ADD CONSTRAINT aula_files_purpose_check
  CHECK (purpose IN ('contenido', 'recurso', 'entrega', 'foro', 'logo', 'portada', 'sala', 'muro', 'perfil'));

ALTER TABLE aula_perfiles ADD COLUMN IF NOT EXISTS foto_id BIGINT REFERENCES aula_files(id) ON DELETE SET NULL;
ALTER TABLE aula_perfiles ADD COLUMN IF NOT EXISTS portada_id BIGINT REFERENCES aula_files(id) ON DELETE SET NULL;
ALTER TABLE aula_perfiles ADD COLUMN IF NOT EXISTS disponible BOOLEAN NOT NULL DEFAULT FALSE;
-- [{ "idioma": "Inglés", "nivel": "intermedio" }, …], hasta 8. Lo valida la API.
ALTER TABLE aula_perfiles ADD COLUMN IF NOT EXISTS idiomas JSONB NOT NULL DEFAULT '[]'::jsonb;

-- Solo se amplían: lo que ya está guardado sigue cabiendo.
ALTER TABLE aula_perfiles DROP CONSTRAINT IF EXISTS aula_perfiles_titular_check;
ALTER TABLE aula_perfiles ADD CONSTRAINT aula_perfiles_titular_check
  CHECK (titular IS NULL OR length(titular) <= 220);
ALTER TABLE aula_perfiles DROP CONSTRAINT IF EXISTS aula_perfiles_sobre_mi_check;
ALTER TABLE aula_perfiles ADD CONSTRAINT aula_perfiles_sobre_mi_check
  CHECK (sobre_mi IS NULL OR length(sobre_mi) <= 2600);

-- Para dar acceso a una foto hay que saber de quién es sin recorrer la tabla.
CREATE INDEX IF NOT EXISTS aula_perfiles_foto_idx ON aula_perfiles (foto_id) WHERE foto_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS aula_perfiles_portada_idx ON aula_perfiles (portada_id) WHERE portada_id IS NOT NULL;

-- ─── Experiencia ───────────────────────────────────────────
-- Las fechas son el primer día del mes: el perfil habla de meses, no de días.
CREATE TABLE IF NOT EXISTS aula_perfil_experiencia (
  id           BIGSERIAL PRIMARY KEY,
  user_id      BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  cargo        TEXT NOT NULL CHECK (length(btrim(cargo)) BETWEEN 2 AND 100),
  organizacion TEXT NOT NULL CHECK (length(btrim(organizacion)) BETWEEN 2 AND 100),
  tipo         TEXT NOT NULL DEFAULT 'tiempo-completo' CHECK (tipo IN
                 ('tiempo-completo', 'medio-tiempo', 'practicas', 'servicio-social', 'independiente', 'voluntariado')),
  ciudad       TEXT CHECK (ciudad IS NULL OR length(ciudad) <= 80),
  desde        DATE NOT NULL,
  hasta        DATE,
  descripcion  TEXT CHECK (descripcion IS NULL OR length(descripcion) <= 2000),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT aula_perfil_experiencia_fechas CHECK (hasta IS NULL OR hasta >= desde)
);
CREATE INDEX IF NOT EXISTS aula_perfil_experiencia_user_idx ON aula_perfil_experiencia (user_id, desde DESC);

-- ─── Educación ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS aula_perfil_educacion (
  id          BIGSERIAL PRIMARY KEY,
  user_id     BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  institucion TEXT NOT NULL CHECK (length(btrim(institucion)) BETWEEN 2 AND 120),
  titulo      TEXT CHECK (titulo IS NULL OR length(titulo) <= 120),
  desde       SMALLINT CHECK (desde IS NULL OR desde BETWEEN 1950 AND 2100),
  hasta       SMALLINT CHECK (hasta IS NULL OR hasta BETWEEN 1950 AND 2100),
  descripcion TEXT CHECK (descripcion IS NULL OR length(descripcion) <= 1000),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT aula_perfil_educacion_anios CHECK (desde IS NULL OR hasta IS NULL OR hasta >= desde)
);
CREATE INDEX IF NOT EXISTS aula_perfil_educacion_user_idx ON aula_perfil_educacion (user_id);

-- ─── Aptitudes y sus validaciones ──────────────────────────
CREATE TABLE IF NOT EXISTS aula_perfil_aptitudes (
  id         BIGSERIAL PRIMARY KEY,
  user_id    BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  nombre     TEXT NOT NULL CHECK (length(btrim(nombre)) BETWEEN 2 AND 60),
  orden      SMALLINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE UNIQUE INDEX IF NOT EXISTS aula_perfil_aptitudes_uq ON aula_perfil_aptitudes (user_id, lower(nombre));

-- Un colega da fe de una aptitud. Se muestra cuántos, nunca quiénes.
CREATE TABLE IF NOT EXISTS aula_perfil_validaciones (
  aptitud_id BIGINT NOT NULL REFERENCES aula_perfil_aptitudes(id) ON DELETE CASCADE,
  user_id    BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (aptitud_id, user_id)
);
CREATE INDEX IF NOT EXISTS aula_perfil_validaciones_user_idx ON aula_perfil_validaciones (user_id, created_at);
