-- ============================================================
--  studio-revertir.sql — Quita las tablas de Edvanta Studio
--
--  Casi nunca hace falta: para volver atrás basta con desplegar el código
--  anterior, porque 317, 318 y 319 solo agregan. Lee antes
--  docs/studio/RECUPERACION.md y saca un respaldo.
--
--  Borra borradores, versiones, biblioteca de referencias y permisos de
--  Studio. No toca cursos, clases, inscripciones, avance, notas ni pagos.
--  Se detiene sin cambiar nada si el aula ya usa bloques o preguntas que
--  solo existen con Studio.
-- ============================================================
BEGIN;

DO $$
DECLARE n INT;
BEGIN
  SELECT count(*) INTO n FROM aula_lesson_blocks WHERE type = 'documento';
  IF n > 0 THEN RAISE EXCEPTION 'Hay % bloques de Studio en clases del aula. Restaura esas clases a su versión anterior desde Studio antes de revertir.', n; END IF;
  SELECT count(*) INTO n FROM aula_questions WHERE type IN ('abierta', 'numerica', 'caso_ramificado');
  IF n > 0 THEN RAISE EXCEPTION 'Hay % preguntas de los tipos nuevos. Cámbialas de tipo o retíralas antes de revertir.', n; END IF;
END $$;

DO $$
DECLARE t TEXT;
BEGIN
  FOR t IN SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename LIKE 'aula\_studio\_%' LOOP
    EXECUTE format('DROP TABLE IF EXISTS %I CASCADE', t);
  END LOOP;
END $$;

ALTER TABLE aula_lesson_blocks DROP CONSTRAINT IF EXISTS aula_lesson_blocks_type_check;
ALTER TABLE aula_lesson_blocks ADD CONSTRAINT aula_lesson_blocks_type_check CHECK (type IN (
  'encabezado', 'texto', 'imagen', 'galeria', 'video', 'audio', 'pdf', 'presentacion', 'archivos',
  'infografia', 'enlace', 'destacado', 'actividad', 'quiz', 'foro', 'experiencia'));

ALTER TABLE aula_questions DROP CONSTRAINT IF EXISTS aula_questions_type_check;
ALTER TABLE aula_questions ADD CONSTRAINT aula_questions_type_check CHECK (type IN (
  'unica', 'multiple', 'verdadero_falso', 'relacionar', 'ordenar', 'completar', 'respuesta_corta', 'caso_practico'));
DROP INDEX IF EXISTS aula_attempts_por_revisar_idx;
ALTER TABLE IF EXISTS courses DROP COLUMN IF EXISTS editado_en_studio;

-- Para que un despliegue posterior de Studio vuelva a crear sus tablas.
DO $$ BEGIN
  IF to_regclass('public._migrations') IS NOT NULL THEN
    DELETE FROM _migrations WHERE name IN ('317_aula_studio.sql', '318_aula_studio_plantillas.sql', '319_aula_studio_preguntas.sql');
  END IF;
END $$;

COMMIT;
