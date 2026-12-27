-- ============================================================
--  296_aula_materiales_de_campo.sql
--  Materiales de campo del visitador (/aula/materiales):
--
--   1. aula_field_materials — piezas de una empresa (láminas, fichas,
--      trípticos, formatos) con los canales en los que se pueden usar.
--      Sin canal marcado, no se puede: por eso todos nacen en FALSE.
--   2. aula_material_requests — pedidos de material a la medida que hace
--      el equipo y responde Edvanta.
--   3. «material» como un uso más de aula_files.
--
--  No siembra datos. Idempotente: se puede volver a ejecutar.
-- ============================================================

ALTER TABLE aula_files DROP CONSTRAINT IF EXISTS aula_files_purpose_check;
ALTER TABLE aula_files ADD CONSTRAINT aula_files_purpose_check
  CHECK (purpose IN ('contenido', 'recurso', 'entrega', 'foro', 'logo', 'portada', 'sala', 'muro', 'perfil', 'material'));

CREATE TABLE IF NOT EXISTS aula_field_materials (
  id              BIGSERIAL PRIMARY KEY,
  company_id      BIGINT NOT NULL REFERENCES aula_companies(id) ON DELETE CASCADE,
  product         TEXT,
  kind            TEXT NOT NULL CHECK (kind IN ('lamina', 'ficha', 'triptico', 'guia', 'video', 'formato', 'otro')),
  audience        TEXT NOT NULL CHECK (audience IN ('medico', 'farmaceutico', 'paciente', 'interno')),
  title           TEXT NOT NULL,
  summary         TEXT,
  code            TEXT,
  version         TEXT,
  valid_until     DATE,
  file_id         BIGINT REFERENCES aula_files(id) ON DELETE SET NULL,
  external_url    TEXT,
  allow_download  BOOLEAN NOT NULL DEFAULT TRUE,
  can_mostrar     BOOLEAN NOT NULL DEFAULT FALSE,
  can_imprimir    BOOLEAN NOT NULL DEFAULT FALSE,
  can_correo      BOOLEAN NOT NULL DEFAULT FALSE,
  can_mensajeria  BOOLEAN NOT NULL DEFAULT FALSE,
  can_redes       BOOLEAN NOT NULL DEFAULT FALSE,
  channel_note    TEXT,
  status          TEXT NOT NULL DEFAULT 'borrador' CHECK (status IN ('borrador', 'publicado', 'retirado')),
  created_by      BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at      TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS aula_field_materials_company_idx
  ON aula_field_materials (company_id, status) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS aula_field_materials_file_idx
  ON aula_field_materials (file_id) WHERE file_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS aula_material_requests (
  id           BIGSERIAL PRIMARY KEY,
  company_id   BIGINT NOT NULL REFERENCES aula_companies(id) ON DELETE CASCADE,
  user_id      BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  product      TEXT,
  audience     TEXT NOT NULL CHECK (audience IN ('medico', 'farmaceutico', 'paciente', 'interno')),
  format       TEXT NOT NULL CHECK (format IN ('impreso', 'digital', 'tableta', 'otro')),
  quantity     INTEGER CHECK (quantity > 0),
  needed_by    DATE,
  details      TEXT NOT NULL,
  status       TEXT NOT NULL DEFAULT 'nueva' CHECK (status IN ('nueva', 'en_proceso', 'entregada', 'rechazada')),
  response     TEXT,
  answered_by  BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_material_requests_user_idx ON aula_material_requests (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS aula_material_requests_status_idx ON aula_material_requests (status, created_at DESC);
