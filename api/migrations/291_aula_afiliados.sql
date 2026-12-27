-- ============================================================
-- 291_aula_afiliados.sql — Programa de afiliados de Edvanta
--
-- Pedido de Karla (26-dic-2026): quien se inscribe en el programa crea
-- enlaces a edvanta.co, ve cuántas personas les dan clic y gana el 20 %
-- de cada venta propia que llega por ellos (lib/afiliados.js).
--
--  · afiliados                cada persona inscrita, con su cuenta del aula.
--  · afiliados_enlaces        sus enlaces: ?ref=<codigo>.
--  · afiliados_clics          cada visita por un enlace. Sin IP ni datos
--                             de la persona: solo un identificador al azar.
--  · afiliados_inscripciones  inscripciones a cursos que llegaron por un enlace.
--  · afiliados_comisiones     una por compra. «iniciada» hasta que la
--                             pasarela confirma el pago.
--  · afiliados_pagos          lo que Edvanta ya le pagó a cada afiliado.
--
-- Aditiva e idempotente.
-- ============================================================

CREATE TABLE IF NOT EXISTS afiliados (
  id               BIGSERIAL PRIMARY KEY,
  user_id          BIGINT NOT NULL UNIQUE REFERENCES aula_users(id),
  estado           TEXT NOT NULL DEFAULT 'activo' CHECK (estado IN ('activo', 'suspendido')),
  motivo_estado    TEXT CHECK (motivo_estado IS NULL OR length(motivo_estado) <= 300),
  terminos_version TEXT NOT NULL,
  terminos_el      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  pago_medio       TEXT CHECK (pago_medio IS NULL OR pago_medio IN ('nequi', 'daviplata', 'cuenta', 'paypal')),
  pago_titular     TEXT CHECK (pago_titular IS NULL OR length(pago_titular) <= 160),
  pago_documento   TEXT CHECK (pago_documento IS NULL OR length(pago_documento) <= 40),
  pago_banco       TEXT CHECK (pago_banco IS NULL OR length(pago_banco) <= 80),
  pago_cuenta      TEXT CHECK (pago_cuenta IS NULL OR length(pago_cuenta) <= 120),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS afiliados_enlaces (
  id           BIGSERIAL PRIMARY KEY,
  afiliado_id  BIGINT NOT NULL REFERENCES afiliados(id),
  codigo       TEXT NOT NULL UNIQUE CHECK (codigo ~ '^[a-z0-9]{6,16}$'),
  nombre       TEXT NOT NULL CHECK (length(btrim(nombre)) BETWEEN 1 AND 160),
  canal        TEXT CHECK (canal IS NULL OR length(canal) <= 40),
  destino      TEXT NOT NULL CHECK (destino LIKE '/%' AND length(destino) <= 500),
  -- Archivar solo lo quita de la lista: el enlace ya compartido sigue contando.
  archivado_el TIMESTAMPTZ,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS afiliados_enlaces_afiliado_idx ON afiliados_enlaces (afiliado_id, created_at DESC);

CREATE TABLE IF NOT EXISTS afiliados_clics (
  id           BIGSERIAL PRIMARY KEY,
  enlace_id    BIGINT NOT NULL REFERENCES afiliados_enlaces(id),
  visitante    UUID NOT NULL,
  origen       TEXT CHECK (origen IS NULL OR length(origen) <= 120),
  dispositivo  TEXT CHECK (dispositivo IS NULL OR dispositivo IN ('celular', 'computador')),
  pais         TEXT CHECK (pais IS NULL OR pais ~ '^[A-Z]{2}$'),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  -- La última vez que volvió por el enlace: decide a quién se le atribuye.
  visto_el     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS afiliados_clics_enlace_idx ON afiliados_clics (enlace_id, created_at DESC);
CREATE INDEX IF NOT EXISTS afiliados_clics_visitante_idx ON afiliados_clics (visitante, visto_el DESC);

CREATE TABLE IF NOT EXISTS afiliados_inscripciones (
  user_id     BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  course_id   BIGINT NOT NULL REFERENCES aula_courses(id) ON DELETE CASCADE,
  enlace_id   BIGINT NOT NULL REFERENCES afiliados_enlaces(id),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, course_id)
);
CREATE INDEX IF NOT EXISTS afiliados_inscripciones_enlace_idx ON afiliados_inscripciones (enlace_id, created_at DESC);

CREATE TABLE IF NOT EXISTS afiliados_pagos (
  id              BIGSERIAL PRIMARY KEY,
  afiliado_id     BIGINT NOT NULL REFERENCES afiliados(id),
  moneda          TEXT NOT NULL CHECK (moneda ~ '^[A-Z]{3}$'),
  valor           NUMERIC(14,2) NOT NULL CHECK (valor > 0),
  medio           TEXT CHECK (medio IS NULL OR length(medio) <= 60),
  comprobante     TEXT NOT NULL CHECK (length(btrim(comprobante)) BETWEEN 2 AND 120),
  registrado_por  BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  movimiento_id   BIGINT REFERENCES finanzas_movimientos(id) ON DELETE SET NULL,
  pagado_el       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS afiliados_pagos_afiliado_idx ON afiliados_pagos (afiliado_id, pagado_el DESC);

CREATE TABLE IF NOT EXISTS afiliados_comisiones (
  id             BIGSERIAL PRIMARY KEY,
  afiliado_id    BIGINT NOT NULL REFERENCES afiliados(id),
  enlace_id      BIGINT NOT NULL REFERENCES afiliados_enlaces(id),
  -- «ajuste»: descuento por una devolución que llegó después de pagar la comisión.
  tipo           TEXT NOT NULL DEFAULT 'venta' CHECK (tipo IN ('venta', 'ajuste')),
  referencia     TEXT NOT NULL,
  pago_externo   TEXT,
  estado         TEXT NOT NULL DEFAULT 'iniciada' CHECK (estado IN ('iniciada', 'aprobada', 'pagada', 'anulada')),
  productos      JSONB NOT NULL DEFAULT '[]'::jsonb,
  cobrado        NUMERIC(14,2) NOT NULL,
  base           NUMERIC(14,2) NOT NULL,
  moneda         TEXT NOT NULL DEFAULT 'COP' CHECK (moneda ~ '^[A-Z]{3}$'),
  porcentaje     NUMERIC(5,2) NOT NULL CHECK (porcentaje > 0 AND porcentaje <= 100),
  comision       NUMERIC(14,2) NOT NULL,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  aprobada_el    TIMESTAMPTZ,
  disponible_el  TIMESTAMPTZ,
  anulada_el     TIMESTAMPTZ,
  motivo         TEXT CHECK (motivo IS NULL OR length(motivo) <= 300),
  pago_id        BIGINT REFERENCES afiliados_pagos(id),
  UNIQUE (referencia, tipo)
);
CREATE INDEX IF NOT EXISTS afiliados_comisiones_afiliado_idx ON afiliados_comisiones (afiliado_id, aprobada_el DESC);
CREATE INDEX IF NOT EXISTS afiliados_comisiones_enlace_idx ON afiliados_comisiones (enlace_id);
