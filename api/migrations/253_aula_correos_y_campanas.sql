-- ============================================================
--  253 · Correos que se encienden desde el panel y campañas propias
--
--  correos_automaticos: un interruptor por envío. Todos nacen apagados;
--  los enciende administración y queda en la bitácora.
--  correos_campanas: correos escritos en el panel, para quien autorizó
--  novedades. Un borrador no sale hasta que alguien lo confirma.
--  Cada envío sigue quedando en embudo_correos (uno por persona).
-- ============================================================
CREATE TABLE IF NOT EXISTS correos_automaticos (
  clave       TEXT PRIMARY KEY CHECK (clave IN ('opinion-curso', 'clase-semana', 'campana-instituciones')),
  encendido   BOOLEAN NOT NULL DEFAULT FALSE,
  updated_by  BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS correos_campanas (
  id            BIGSERIAL PRIMARY KEY,
  asunto        TEXT NOT NULL CHECK (length(btrim(asunto)) BETWEEN 5 AND 120),
  resumen       TEXT CHECK (resumen IS NULL OR length(resumen) <= 160),
  titulo        TEXT NOT NULL CHECK (length(btrim(titulo)) BETWEEN 5 AND 120),
  texto         TEXT NOT NULL CHECK (length(btrim(texto)) BETWEEN 20 AND 5000),
  boton_texto   TEXT NOT NULL CHECK (length(btrim(boton_texto)) BETWEEN 2 AND 40),
  boton_url     TEXT NOT NULL CHECK (boton_url ~ '^https://'),
  imagen        TEXT CHECK (imagen IS NULL OR imagen ~ '^/img/correos/'),
  publicos      TEXT[] NOT NULL DEFAULT '{}'
                CHECK (publicos <@ ARRAY['profesional', 'estudiante', 'institucion', 'paciente', 'cuidador', 'sin_clasificar']::text[]),
  estado        TEXT NOT NULL DEFAULT 'borrador' CHECK (estado IN ('borrador', 'enviando', 'pausada', 'terminada')),
  confirmada_por BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  confirmada_el TIMESTAMPTZ,
  terminada_el  TIMESTAMPTZ,
  creada_por    BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT correos_campanas_confirmada CHECK (estado = 'borrador' OR confirmada_el IS NOT NULL)
);
CREATE INDEX IF NOT EXISTS correos_campanas_enviando_idx ON correos_campanas (id) WHERE estado = 'enviando';
