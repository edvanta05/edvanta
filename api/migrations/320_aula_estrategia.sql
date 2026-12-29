-- ============================================================
-- 320_aula_estrategia.sql — Estrategia comercial (/aula/admin/estrategia)
--
-- Pedido de Karla (29-dic-2026): un sistema estadístico más completo y
-- herramientas para las estrategias de marketing y ventas.
--
--  · marketing_campanas      el plan de cada campaña y su clave utm_campaign.
--  · marketing_enlaces       enlaces con UTM creados desde el panel.
--  · marketing_experimentos  pruebas A/B entre enlaces (utm_content).
--  · marketing_acciones      qué se hizo con cada recomendación.
--  · finanzas_movimientos.campana_id  la inversión de una campaña es un
--    gasto de Finanzas (categoría publicidad): se escribe una sola vez.
--
-- Los resultados no se guardan: se leen de la analítica y de las ventas.
-- Aditiva e idempotente. Para revertir: borrar las cuatro tablas y la columna.
-- ============================================================

CREATE TABLE IF NOT EXISTS marketing_campanas (
  id            BIGSERIAL PRIMARY KEY,
  nombre        TEXT NOT NULL CHECK (length(btrim(nombre)) BETWEEN 3 AND 120),
  -- Lo que va en utm_campaign. No cambia después de crearla: ya hay enlaces por ahí.
  clave         TEXT NOT NULL UNIQUE CHECK (clave ~ '^[a-z0-9]+(-[a-z0-9]+)*$' AND length(clave) BETWEEN 3 AND 80),
  canal         TEXT NOT NULL CHECK (canal IN ('social', 'pagado', 'email', 'organico', 'referido', 'afiliado', 'whatsapp', 'varios')),
  objetivo      TEXT NOT NULL CHECK (objetivo IN ('ventas', 'contactos', 'inscripciones', 'visitas')),
  publico       TEXT CHECK (publico IS NULL OR length(publico) <= 300),
  oferta        TEXT CHECK (oferta IS NULL OR length(oferta) <= 300),
  segmento_id   BIGINT REFERENCES analitica_segmentos(id) ON DELETE SET NULL,
  inicio        DATE NOT NULL,
  fin           DATE,
  presupuesto   NUMERIC(14,2) CHECK (presupuesto IS NULL OR presupuesto >= 0),
  meta          INTEGER CHECK (meta IS NULL OR meta > 0),
  estado        TEXT NOT NULL DEFAULT 'planeada' CHECK (estado IN ('planeada', 'activa', 'pausada', 'terminada')),
  notas         TEXT CHECK (notas IS NULL OR length(notas) <= 2000),
  creada_por    BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT marketing_campanas_fechas CHECK (fin IS NULL OR fin >= inicio)
);

CREATE TABLE IF NOT EXISTS marketing_enlaces (
  id            BIGSERIAL PRIMARY KEY,
  campana_id    BIGINT NOT NULL REFERENCES marketing_campanas(id) ON DELETE CASCADE,
  destino       TEXT NOT NULL CHECK (destino ~ '^/' AND length(destino) <= 300),
  fuente        TEXT NOT NULL CHECK (fuente ~ '^[a-z0-9]+([._-][a-z0-9]+)*$' AND length(fuente) <= 60),
  medio         TEXT NOT NULL CHECK (medio ~ '^[a-z0-9]+([._-][a-z0-9]+)*$' AND length(medio) <= 60),
  contenido     TEXT CHECK (contenido IS NULL OR (contenido ~ '^[a-z0-9]+([._-][a-z0-9]+)*$' AND length(contenido) <= 80)),
  creado_por    BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE UNIQUE INDEX IF NOT EXISTS marketing_enlaces_unico
  ON marketing_enlaces (campana_id, destino, fuente, medio, COALESCE(contenido, ''));

CREATE TABLE IF NOT EXISTS marketing_experimentos (
  id            BIGSERIAL PRIMARY KEY,
  campana_id    BIGINT NOT NULL REFERENCES marketing_campanas(id) ON DELETE CASCADE,
  nombre        TEXT NOT NULL CHECK (length(btrim(nombre)) BETWEEN 3 AND 120),
  hipotesis     TEXT CHECK (hipotesis IS NULL OR length(hipotesis) <= 600),
  -- 'accion' (cualquier acción clave), 'compra' o 'evento:<nombre>'.
  meta          TEXT NOT NULL CHECK (meta IN ('accion', 'compra') OR meta ~ '^evento:[a-z0-9_.:-]{1,60}$'),
  -- [{ "clave": utm_content, "nombre": texto }]; la primera es la actual (control).
  versiones     JSONB NOT NULL CHECK (jsonb_typeof(versiones) = 'array' AND jsonb_array_length(versiones) BETWEEN 2 AND 4),
  -- Lo mínimo que vale la pena detectar (0,20 = 20 % mejor). Se fija antes de mirar.
  mejora_minima NUMERIC(5,3) NOT NULL DEFAULT 0.20 CHECK (mejora_minima BETWEEN 0.02 AND 5),
  estado        TEXT NOT NULL DEFAULT 'activo' CHECK (estado IN ('activo', 'terminado')),
  inicio_el     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  fin_el        TIMESTAMPTZ,
  conclusion    TEXT CHECK (conclusion IS NULL OR length(conclusion) <= 1000),
  creado_por    BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS marketing_acciones (
  clave         TEXT PRIMARY KEY CHECK (length(clave) BETWEEN 3 AND 120),
  estado        TEXT NOT NULL CHECK (estado IN ('hecha', 'pospuesta', 'descartada')),
  hasta         TIMESTAMPTZ NOT NULL,
  por           BIGINT REFERENCES aula_users(id) ON DELETE SET NULL,
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE finanzas_movimientos ADD COLUMN IF NOT EXISTS campana_id BIGINT REFERENCES marketing_campanas(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS finanzas_movimientos_campana_idx ON finanzas_movimientos (campana_id) WHERE campana_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS analitica_sesiones_campana_idx ON analitica_sesiones (lower(campana), inicio_el) WHERE campana IS NOT NULL;
