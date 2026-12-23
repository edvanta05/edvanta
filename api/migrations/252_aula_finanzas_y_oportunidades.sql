-- ============================================================
-- 252_aula_finanzas_y_oportunidades.sql — Finanzas y embudo de ventas
--
-- Pedido de Karla (23-dic-2026): contabilidad, finanzas, estadística y un
-- sistema de ventas dentro del panel de administración.
--
--  · finanzas_movimientos  gastos y otros ingresos, escritos a mano. Las
--                          ventas NO se escriben aquí: se leen de sus
--                          tablas (certificados, guías, servicios, tienda).
--                          Nada se borra: un error se anula con motivo.
--  · finanzas_metas        la meta de ingresos y el tope de gastos del mes.
--  · ventas_oportunidades  cada venta en conversación, con su etapa, su
--                          valor esperado y qué sigue. Al ganarla se crea
--                          la venta en ventas_servicios (una sola vez).
--
-- Aditiva e idempotente.
-- ============================================================

CREATE TABLE IF NOT EXISTS finanzas_movimientos (
  id              BIGSERIAL PRIMARY KEY,
  tipo            TEXT NOT NULL CHECK (tipo IN ('gasto', 'ingreso')),
  fecha           DATE NOT NULL,
  categoria       TEXT NOT NULL CHECK (length(categoria) BETWEEN 2 AND 40),
  concepto        TEXT NOT NULL CHECK (length(btrim(concepto)) BETWEEN 2 AND 200),
  tercero         TEXT CHECK (tercero IS NULL OR length(tercero) <= 160),
  valor           NUMERIC(14,2) NOT NULL CHECK (valor > 0),
  moneda          TEXT NOT NULL DEFAULT 'COP' CHECK (moneda ~ '^[A-Z]{3}$'),
  medio_pago      TEXT CHECK (medio_pago IS NULL OR length(medio_pago) <= 60),
  comprobante     TEXT CHECK (comprobante IS NULL OR length(comprobante) <= 120),
  nota            TEXT CHECK (nota IS NULL OR length(nota) <= 1000),
  registrado_por  BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  anulado_el      TIMESTAMPTZ,
  anulado_por     BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  motivo_anulacion TEXT CHECK (motivo_anulacion IS NULL OR length(motivo_anulacion) <= 300)
);
CREATE INDEX IF NOT EXISTS finanzas_movimientos_fecha_idx ON finanzas_movimientos (fecha DESC, id DESC);

CREATE TABLE IF NOT EXISTS finanzas_metas (
  mes            DATE PRIMARY KEY CHECK (extract(day FROM mes) = 1),
  ingresos_meta  NUMERIC(14,2) CHECK (ingresos_meta IS NULL OR ingresos_meta >= 0),
  gastos_tope    NUMERIC(14,2) CHECK (gastos_tope IS NULL OR gastos_tope >= 0),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_by     BIGINT REFERENCES aula_users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS ventas_oportunidades (
  id               BIGSERIAL PRIMARY KEY,
  nombre           TEXT NOT NULL CHECK (length(btrim(nombre)) BETWEEN 2 AND 160),
  correo           TEXT NOT NULL CHECK (correo = lower(btrim(correo)) AND position('@' IN correo) > 1),
  telefono         TEXT CHECK (telefono IS NULL OR length(telefono) <= 40),
  institucion      TEXT CHECK (institucion IS NULL OR length(institucion) <= 200),
  servicio         TEXT NOT NULL CHECK (length(btrim(servicio)) BETWEEN 2 AND 160),
  valor            NUMERIC(14,2) CHECK (valor IS NULL OR valor >= 0),
  etapa            TEXT NOT NULL DEFAULT 'nueva'
                   CHECK (etapa IN ('nueva', 'contactada', 'propuesta', 'negociacion', 'ganada', 'perdida')),
  siguiente_accion TEXT CHECK (siguiente_accion IS NULL OR length(siguiente_accion) <= 200),
  siguiente_fecha  DATE,
  nota             TEXT CHECK (nota IS NULL OR length(nota) <= 2000),
  motivo_perdida   TEXT CHECK (motivo_perdida IS NULL OR length(motivo_perdida) <= 300),
  solicitud_id     BIGINT UNIQUE REFERENCES solicitudes(id) ON DELETE SET NULL,
  venta_id         BIGINT UNIQUE REFERENCES ventas_servicios(id) ON DELETE SET NULL,
  creada_por       BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  etapa_desde      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  cerrada_el       TIMESTAMPTZ,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS ventas_oportunidades_etapa_idx ON ventas_oportunidades (etapa, siguiente_fecha);
