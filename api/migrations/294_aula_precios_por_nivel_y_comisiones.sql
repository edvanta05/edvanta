-- ============================================================
--  294_aula_precios_por_nivel_y_comisiones.sql
--
--  1. Precio de cada curso por nivel (decisión de la propietaria,
--     27-dic-2026). certificate_price = lo que paga en Colombia quien
--     compra con la oferta de bienvenida (lib/precio-certificado.js):
--       Especializado 120.000  Calidad farmacéutica (gestión de calidad,
--                              BPM, BPL, BPE, auditoría, validaciones,
--                              central de mezclas) y los dos cursos
--                              regulatorios de 24 horas (registro ante el
--                              INVIMA y dossiers).
--       Avanzado      100.000  Asuntos regulatorios y farmacología.
--       Profesional    80.000  Habilidades blandas, marketing y visita
--                              médica de nivel intermedio o avanzado.
--       Esencial       60.000  Los mismos de nivel básico y los cursos
--                              básicos de calidad (manipulación de alimentos).
--     Solo cambia cursos que ya cobran (certificate_price > 0): los
--     gratuitos siguen gratuitos. No toca pagos: cada pago guarda su monto.
--     Cada cambio queda en aula_cambios_de_precio (antes, después, por qué).
--
--  2. Contabilidad de Mercado Pago: orders.comision_medio (lo que Mercado
--     Pago se quedó) y orders.neto_recibido (lo que llegó a la cuenta),
--     tal como los informa su API (lib/mp-comision.js).
--
--  Aditiva: no borra datos ni cambia compras anteriores.
-- ============================================================

CREATE TABLE IF NOT EXISTS aula_cambios_de_precio (
  id              BIGSERIAL PRIMARY KEY,
  course_id       BIGINT NOT NULL REFERENCES aula_courses(id),
  precio_anterior INTEGER,
  precio_nuevo    INTEGER NOT NULL CHECK (precio_nuevo >= 0),
  nivel           TEXT,
  motivo          TEXT NOT NULL,
  cambiado_el     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_cambios_de_precio_curso ON aula_cambios_de_precio (course_id, cambiado_el DESC);

COMMENT ON TABLE aula_cambios_de_precio IS
  'Historial de precios de los cursos (certificate_price): quién paga qué y desde cuándo. Solo se agregan filas.';

WITH nivel AS (
  SELECT c.id, c.certificate_price AS antes,
         CASE
           WHEN c.area = 'Calidad' AND lower(COALESCE(c.level, '')) NOT IN ('basico', 'básico') THEN 'especializado'
           WHEN c.area = 'Asuntos Regulatorios' AND COALESCE(c.duration_minutes, 0) >= 1440 THEN 'especializado'
           WHEN c.area IN ('Asuntos Regulatorios', 'Farmacología') THEN 'avanzado'
           WHEN c.area IN ('Habilidades Blandas', 'Marketing Farmacéutico', 'Visita Médica por Producto')
                AND lower(COALESCE(c.level, '')) IN ('intermedio', 'avanzado') THEN 'profesional'
           WHEN c.area IN ('Habilidades Blandas', 'Marketing Farmacéutico', 'Visita Médica por Producto', 'Calidad') THEN 'esencial'
           ELSE NULL
         END AS nivel
    FROM aula_courses c
   WHERE c.certificate_price > 0 AND c.deleted_at IS NULL
),
precio AS (
  SELECT id, antes, nivel,
         CASE nivel WHEN 'especializado' THEN 120000 WHEN 'avanzado' THEN 100000
                    WHEN 'profesional' THEN 80000 WHEN 'esencial' THEN 60000 END AS nuevo
    FROM nivel
   WHERE nivel IS NOT NULL
),
cambiados AS (
  UPDATE aula_courses c
     SET certificate_price = p.nuevo
    FROM precio p
   WHERE c.id = p.id AND c.certificate_price IS DISTINCT FROM p.nuevo
  RETURNING c.id, p.antes, p.nuevo, p.nivel
)
INSERT INTO aula_cambios_de_precio (course_id, precio_anterior, precio_nuevo, nivel, motivo)
SELECT id, antes, nuevo, nivel, 'Precios por nivel (migración 294): complejidad, duración y área del curso.'
  FROM cambiados;

-- La tienda (orders, migración 001) puede no existir en una base solo del aula.
DO $$
BEGIN
  IF to_regclass('public.orders') IS NOT NULL THEN
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS comision_medio NUMERIC(14,2);
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS neto_recibido  NUMERIC(14,2);
    COMMENT ON COLUMN orders.comision_medio IS
      'Lo que Mercado Pago se quedó del pago (suma de fee_details del vendedor). Null si no lo informó.';
    COMMENT ON COLUMN orders.neto_recibido IS
      'Lo que llegó a la cuenta (transaction_details.net_received_amount). Bruto − comisión − neto = retenciones.';
  END IF;
END $$;
