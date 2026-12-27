-- ============================================================
--  292_aula_pagos_paypal_tienda.sql — PayPal para toda la tienda
--
--  27-dic-2026. PayPal cobraba solo cursos y no guardaba el ciclo del
--  pago. Desde aquí cobra cursos, ebooks y guías (lib/paypal-tienda.js):
--
--   · paypal_ordenes      una fila por orden de PayPal: quién compra, qué,
--                         cuánto en COP y en USD, la tasa usada, el estado
--                         y las fechas de aprobación, entrega y reembolso.
--   · paypal_eventos      cada aviso del webhook, una sola vez por id de
--                         evento (los duplicados no se procesan dos veces).
--   · paypal_precios_usd  precios internacionales que fija la dueña. Vacía:
--                         nadie inventa precios. Sin precio aquí, el
--                         servidor convierte con la TRM oficial del día.
--   · aula_certificate_payments admite 'reembolsado' (el reembolso cierra
--     el acceso al curso pagado con esa orden).
--
--  Aditiva e idempotente: no borra datos ni cambia pagos anteriores.
--  Las tablas nuevas solo las lee y escribe la API (dueña de las tablas);
--  RLS queda activa sin políticas para que ningún otro rol las lea.
-- ============================================================

CREATE TABLE IF NOT EXISTS paypal_ordenes (
  id                    BIGSERIAL PRIMARY KEY,
  -- Va a PayPal como custom_id e invoice_id: une la orden con la entrega.
  referencia            TEXT NOT NULL UNIQUE,
  paypal_order_id       TEXT UNIQUE,
  captura_id            TEXT UNIQUE,
  ambiente              TEXT NOT NULL CHECK (ambiente IN ('sandbox', 'live')),
  user_id               BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  correo                TEXT,
  -- Compra sin cuenta: huella de la clave que solo tiene ese navegador.
  clave_cliente_hash    TEXT,
  -- Mismo intento de pago (doble clic, reintento): misma orden.
  idempotencia          TEXT NOT NULL UNIQUE,
  items                 JSONB NOT NULL DEFAULT '[]'::jsonb,
  total_cop             NUMERIC(12,2) NOT NULL CHECK (total_cop >= 0),
  total_usd             NUMERIC(12,2) NOT NULL CHECK (total_usd > 0),
  moneda                TEXT NOT NULL DEFAULT 'USD' CHECK (moneda = 'USD'),
  -- COP por 1 USD usada en la conversión (TRM), o NULL si todo tenía
  -- precio fijo en dólares. fuente_tasa dice de dónde salió el precio.
  tasa_cop_usd          NUMERIC(12,4),
  tasa_fecha            DATE,
  fuente_tasa           TEXT NOT NULL,
  estado                TEXT NOT NULL DEFAULT 'creada' CHECK (estado IN (
                          'creada', 'aprobada', 'pendiente', 'completada', 'rechazada',
                          'cancelada', 'reembolso_parcial', 'reembolsada', 'revertida', 'error'
                        )),
  estado_detalle        TEXT,
  comercio_id           TEXT,
  monto_capturado       NUMERIC(12,2),
  moneda_capturada      TEXT,
  comision_paypal       NUMERIC(12,2),  -- lo que PayPal cobró por la captura (contabilidad)
  neto_recibido         NUMERIC(12,2),  -- lo que llegó a la cuenta: cobrado - comisión
  monto_reembolsado     NUMERIC(12,2) NOT NULL DEFAULT 0,
  pais                  TEXT,
  terminos_version      TEXT,
  acepta_terminos_el    TIMESTAMPTZ,
  creada_el             TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  aprobada_el           TIMESTAMPTZ,
  completada_el         TIMESTAMPTZ,
  entregada_el          TIMESTAMPTZ,
  correo_enviado_el     TIMESTAMPTZ,
  reembolsada_el        TIMESTAMPTZ,
  actualizada_el        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS paypal_ordenes_usuario_idx ON paypal_ordenes (user_id, creada_el DESC);
CREATE INDEX IF NOT EXISTS paypal_ordenes_estado_idx ON paypal_ordenes (estado, creada_el);
CREATE INDEX IF NOT EXISTS paypal_ordenes_correo_idx ON paypal_ordenes (lower(correo));

COMMENT ON TABLE paypal_ordenes IS
  'Órdenes de PayPal (Orders API v2) de la tienda y del aula. Solo el servidor cambia el estado; la entrega ocurre una vez (entregada_el).';

CREATE TABLE IF NOT EXISTS paypal_eventos (
  id                BIGSERIAL PRIMARY KEY,
  evento_id         TEXT NOT NULL UNIQUE,
  tipo              TEXT NOT NULL,
  recurso_id        TEXT,
  paypal_order_id   TEXT,
  -- Hora del evento según PayPal (create_time): ordena avisos que llegan desordenados.
  evento_creado_el  TIMESTAMPTZ,
  recibido_el       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  procesado_el      TIMESTAMPTZ,
  intentos          INTEGER NOT NULL DEFAULT 1,
  resultado         TEXT,
  -- Mensaje corto del error, sin datos del comprador.
  error             TEXT
);
CREATE INDEX IF NOT EXISTS paypal_eventos_orden_idx ON paypal_eventos (paypal_order_id);
CREATE INDEX IF NOT EXISTS paypal_eventos_sin_procesar_idx ON paypal_eventos (recibido_el) WHERE procesado_el IS NULL;

CREATE TABLE IF NOT EXISTS paypal_precios_usd (
  producto_id      TEXT PRIMARY KEY,
  usd              NUMERIC(10,2) NOT NULL CHECK (usd > 0),
  activo           BOOLEAN NOT NULL DEFAULT TRUE,
  nota             TEXT CHECK (nota IS NULL OR length(nota) <= 500),
  actualizado_por  BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  actualizado_el   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE paypal_ordenes ENABLE ROW LEVEL SECURITY;
ALTER TABLE paypal_eventos ENABLE ROW LEVEL SECURITY;
ALTER TABLE paypal_precios_usd ENABLE ROW LEVEL SECURITY;

-- El reembolso de una orden cierra el acceso del curso que pagó.
ALTER TABLE aula_certificate_payments DROP CONSTRAINT IF EXISTS aula_certificate_payments_status_check;
ALTER TABLE aula_certificate_payments
  ADD CONSTRAINT aula_certificate_payments_status_check
  CHECK (status IN ('pendiente', 'aprobado', 'rechazado', 'anulado', 'reembolsado'));
