-- ============================================================================
--  274_aula_muro_lectura.sql — Cuánto tiempo pasó cada publicación en pantalla
-- ----------------------------------------------------------------------------
--  El navegador mide el tiempo que una publicación estuvo a la vista de cada
--  persona y lo manda junto con las vistas. Sirve al orden del muro: lo que
--  la gente se detiene a leer vale más que lo que pasa de largo, aunque nadie
--  reaccione. Se guarda el total por persona y publicación, con un tope para
--  que una pestaña olvidada abierta no cuente como lectura infinita.
-- ============================================================================

ALTER TABLE aula_muro_vistas ADD COLUMN IF NOT EXISTS lectura_ms INTEGER NOT NULL DEFAULT 0;
ALTER TABLE aula_muro_vistas DROP CONSTRAINT IF EXISTS aula_muro_vistas_lectura_ms_check;
ALTER TABLE aula_muro_vistas ADD CONSTRAINT aula_muro_vistas_lectura_ms_check CHECK (lectura_ms BETWEEN 0 AND 600000);
