-- Materiales de campo del aula empresarial.
--
-- Un visitador médico no solo estudia: sale a visitar con material en la
-- mano. Esta migración guarda ese material por empresa, con la clasificación
-- de canal que dice qué se puede imprimir, mostrar, enviar por correo o
-- compartir por mensajería, y las solicitudes de piezas nuevas.
--
-- La clasificación de canal no es una preferencia: en Colombia la publicidad
-- de un medicamento de venta con fórmula solo va en publicaciones de
-- distribución restringida a profesionales facultados para prescribir, y
-- está prohibida en medios masivos, plataformas digitales, mensajería
-- instantánea y redes sociales (Decreto 334 de 2022, art. 11). Por eso el
-- valor por defecto de mensajería y redes es «no».

CREATE TABLE IF NOT EXISTS aula_field_materials (
  id              BIGSERIAL PRIMARY KEY,
  company_id      BIGINT NOT NULL REFERENCES aula_companies(id) ON DELETE CASCADE,
  course_id       BIGINT REFERENCES aula_courses(id) ON DELETE SET NULL,
  title           TEXT NOT NULL CHECK (length(btrim(title)) > 0),
  summary         TEXT,
  product         TEXT,
  kind            TEXT NOT NULL DEFAULT 'lamina'
                  CHECK (kind IN ('lamina', 'ficha', 'triptico', 'guia', 'video', 'formato', 'otro')),
  audience        TEXT NOT NULL DEFAULT 'medico'
                  CHECK (audience IN ('medico', 'farmaceutico', 'paciente', 'interno')),
  file_id         BIGINT REFERENCES aula_files(id) ON DELETE SET NULL,
  external_url    TEXT,
  code            TEXT,
  version         TEXT,
  valid_until     DATE,
  -- Número de registro sanitario, o por qué no aplica. Sin este dato la
  -- pieza no se publica, salvo que sea de uso interno.
  sanitary_record TEXT,
  -- Clasificación de canal: qué puede hacer el visitador con la pieza.
  can_print       BOOLEAN NOT NULL DEFAULT FALSE,
  can_show        BOOLEAN NOT NULL DEFAULT TRUE,
  can_email       BOOLEAN NOT NULL DEFAULT FALSE,
  can_message     BOOLEAN NOT NULL DEFAULT FALSE,
  can_social      BOOLEAN NOT NULL DEFAULT FALSE,
  channel_note    TEXT,
  status          TEXT NOT NULL DEFAULT 'borrador'
                  CHECK (status IN ('borrador', 'publicado', 'retirado')),
  created_by      BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at      TIMESTAMPTZ,
  CONSTRAINT aula_field_materials_origen CHECK (file_id IS NOT NULL OR external_url IS NOT NULL)
);

CREATE INDEX IF NOT EXISTS aula_field_materials_company_idx
  ON aula_field_materials (company_id, status) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS aula_field_materials_file_idx ON aula_field_materials (file_id);

CREATE TABLE IF NOT EXISTS aula_material_requests (
  id            BIGSERIAL PRIMARY KEY,
  company_id    BIGINT NOT NULL REFERENCES aula_companies(id) ON DELETE CASCADE,
  user_id       BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  product       TEXT,
  audience      TEXT NOT NULL DEFAULT 'medico'
                CHECK (audience IN ('medico', 'farmaceutico', 'paciente', 'interno')),
  format        TEXT NOT NULL DEFAULT 'impreso'
                CHECK (format IN ('impreso', 'digital', 'tableta', 'otro')),
  quantity      INTEGER CHECK (quantity IS NULL OR quantity BETWEEN 1 AND 100000),
  needed_by     DATE,
  details       TEXT NOT NULL CHECK (length(btrim(details)) > 0),
  status        TEXT NOT NULL DEFAULT 'nueva'
                CHECK (status IN ('nueva', 'en_proceso', 'entregada', 'rechazada')),
  response      TEXT,
  handled_by    BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  handled_at    TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS aula_material_requests_company_idx
  ON aula_material_requests (company_id, status, created_at DESC);

-- Los archivos de material de campo tienen su propio propósito: así el
-- control de acceso no los confunde con el contenido de una clase.
ALTER TABLE aula_files DROP CONSTRAINT IF EXISTS aula_files_purpose_check;
ALTER TABLE aula_files ADD CONSTRAINT aula_files_purpose_check
  CHECK (purpose IN ('contenido', 'recurso', 'entrega', 'foro', 'logo', 'portada', 'sala', 'muro', 'perfil', 'material'));
