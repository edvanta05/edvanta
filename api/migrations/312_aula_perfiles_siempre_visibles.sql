-- ============================================================
--  En el aula no hay perfiles ocultos (decisión de Edvanta, dic-2026).
--
--  Se quita la opción «Oculto» del perfil: todos los participantes y
--  docentes se ven completos en Colegas, en el muro y en su perfil (foto,
--  portada, titular, ciudad y trayectoria). La API ya no lee esta columna
--  ni deja apagarla; queda en TRUE por compatibilidad.
-- ============================================================

UPDATE aula_perfiles SET visible = TRUE WHERE visible IS DISTINCT FROM TRUE;
ALTER TABLE aula_perfiles ALTER COLUMN visible SET DEFAULT TRUE;
