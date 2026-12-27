-- ============================================================
--  302 · Edvanta en territorio: iniciativas de la comunidad y correos
--  de las salas y los grupos
--
--  aula_iniciativas            las salidas de campo de atención
--                              farmacéutica, jornadas de revisión de
--                              medicamentos, apoyo a instituciones de
--                              difícil acceso, educación en salud y
--                              encuentros que abre administración. Nacen
--                              «en preparación»: nadie las ve ni recibe su
--                              convocatoria hasta tener fecha, cupos,
--                              responsable y lugar reales.
--  aula_iniciativas_interes    quién levantó la mano para una línea, con la
--                              evidencia de lo que aceptó (Ley 1581 de 2012,
--                              art. 9). Solo esas personas reciben las
--                              convocatorias de esa línea.
--
--  Sin datos de pacientes: lo que deja una jornada se guarda en cifras
--  agregadas (participantes y personas beneficiadas).
--  Idempotente y sin datos de ejemplo.
-- ============================================================

CREATE TABLE IF NOT EXISTS aula_iniciativas (
  id            BIGSERIAL PRIMARY KEY,
  linea         TEXT NOT NULL CHECK (linea IN
                  ('salidas-de-campo', 'revision-de-medicamentos', 'instituciones-de-dificil-acceso',
                   'educacion-en-salud', 'encuentros')),
  titulo        TEXT NOT NULL CHECK (length(btrim(titulo)) BETWEEN 5 AND 140),
  descripcion   TEXT NOT NULL CHECK (length(btrim(descripcion)) BETWEEN 20 AND 1200),
  modalidad     TEXT NOT NULL DEFAULT 'presencial' CHECK (modalidad IN ('presencial', 'virtual')),
  lugar         TEXT CHECK (lugar IS NULL OR length(lugar) <= 160),
  municipio     TEXT CHECK (municipio IS NULL OR length(municipio) <= 80),
  departamento  TEXT CHECK (departamento IS NULL OR length(departamento) <= 80),
  inicia_at     TIMESTAMPTZ,
  horas         NUMERIC(4, 1) CHECK (horas IS NULL OR (horas > 0 AND horas <= 72)),
  cupos         INTEGER CHECK (cupos IS NULL OR cupos BETWEEN 1 AND 500),
  requisitos    TEXT CHECK (requisitos IS NULL OR length(requisitos) <= 600),
  aliado        TEXT CHECK (aliado IS NULL OR length(aliado) <= 160),
  -- El químico farmacéutico que responde por la jornada.
  responsable   TEXT CHECK (responsable IS NULL OR length(responsable) <= 120),
  -- preparacion → convocatoria → cerrada → realizada. «cancelada» la saca.
  estado        TEXT NOT NULL DEFAULT 'preparacion' CHECK (estado IN
                  ('preparacion', 'convocatoria', 'cerrada', 'realizada', 'cancelada')),
  convocada_at  TIMESTAMPTZ,
  participantes INTEGER CHECK (participantes IS NULL OR participantes >= 0),
  beneficiados  INTEGER CHECK (beneficiados IS NULL OR beneficiados >= 0),
  created_by    BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  -- No se convoca sin lo que la gente necesita para decidir.
  CONSTRAINT aula_iniciativas_completa CHECK (
    estado IN ('preparacion', 'cancelada')
    OR (inicia_at IS NOT NULL AND cupos IS NOT NULL AND responsable IS NOT NULL
        AND (modalidad = 'virtual' OR municipio IS NOT NULL))
  )
);
CREATE INDEX IF NOT EXISTS aula_iniciativas_estado_idx ON aula_iniciativas (estado, inicia_at);

CREATE TABLE IF NOT EXISTS aula_iniciativas_interes (
  id          BIGSERIAL PRIMARY KEY,
  correo      TEXT NOT NULL CHECK (correo = lower(btrim(correo))),
  linea       TEXT NOT NULL CHECK (linea IN
                ('salidas-de-campo', 'revision-de-medicamentos', 'instituciones-de-dificil-acceso',
                 'educacion-en-salud', 'encuentros')),
  origen      TEXT NOT NULL CHECK (origen IN ('correo', 'aula')),
  -- El envío (embudo_correos) cuyo botón usó, si llegó desde un correo.
  envio_id    BIGINT,
  user_id     BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  -- Texto aceptado y su versión, IP y navegador: la prueba del permiso.
  evidencia   JSONB NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  retirado_at TIMESTAMPTZ,
  UNIQUE (correo, linea)
);
CREATE INDEX IF NOT EXISTS aula_iniciativas_interes_linea_idx ON aula_iniciativas_interes (linea) WHERE retirado_at IS NULL;

-- Los dos envíos nuevos tienen su interruptor en el panel (nacen apagados).
ALTER TABLE correos_automaticos DROP CONSTRAINT IF EXISTS correos_automaticos_clave_check;
ALTER TABLE correos_automaticos ADD CONSTRAINT correos_automaticos_clave_check
  CHECK (clave IN ('opinion-curso', 'clase-semana', 'campana-instituciones', 'ciclo-salas', 'convocatorias-iniciativas'));
