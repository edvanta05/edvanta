-- ============================================================
--  303 · Edvanta en territorio: línea «Reducción de riesgos y daños»
--
--  El proyecto EET-06 (api/lib/aula/territorio/proyectos.js) es una
--  línea más: sus jornadas y su lista de interés viven en las mismas
--  tablas de la migración 302. Solo se amplía la lista de líneas
--  permitidas. Idempotente y sin datos.
-- ============================================================

ALTER TABLE aula_iniciativas DROP CONSTRAINT IF EXISTS aula_iniciativas_linea_check;
ALTER TABLE aula_iniciativas ADD CONSTRAINT aula_iniciativas_linea_check CHECK (linea IN
  ('salidas-de-campo', 'revision-de-medicamentos', 'instituciones-de-dificil-acceso',
   'educacion-en-salud', 'reduccion-de-danos', 'encuentros'));

ALTER TABLE aula_iniciativas_interes DROP CONSTRAINT IF EXISTS aula_iniciativas_interes_linea_check;
ALTER TABLE aula_iniciativas_interes ADD CONSTRAINT aula_iniciativas_interes_linea_check CHECK (linea IN
  ('salidas-de-campo', 'revision-de-medicamentos', 'instituciones-de-dificil-acceso',
   'educacion-en-salud', 'reduccion-de-danos', 'encuentros'));
