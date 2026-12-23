-- ============================================================
--  254 — Cuestionarios y actividades de Auditoría de Calidad:
--  de ISO 19011:2018 (retirada) a ISO 19011:2026.
--
--  La 187 actualizó la ficha y los enlaces del curso; las fuentes de
--  las preguntas y las lecturas de apoyo de las actividades (081)
--  seguían en la edición de 2018. De la edición 2026 solo conocemos
--  lo público, así que se quitan los numerales y queda el tema.
--  No cambia ninguna pregunta, respuesta ni puntaje. Idempotente.
-- ============================================================
DO $iso$
DECLARE
  v_curso BIGINT;
  v_n     INTEGER := 0;
  v_k     INTEGER;
BEGIN
  SELECT id INTO v_curso FROM aula_courses
   WHERE kind = 'edvanta' AND title = $t$Curso de Auditoría de Calidad Farmacéutica$t$ AND deleted_at IS NULL
   ORDER BY id LIMIT 1;
  IF v_curso IS NULL THEN
    RAISE NOTICE 'ISO 19011:2026 en cuestionarios: no existe el curso de auditoría. Se salta.';
    RETURN;
  END IF;

  UPDATE aula_questions q
     SET config = jsonb_set(q.config, '{source}', to_jsonb(
           replace(
             regexp_replace(q.config->>'source',
               'ISO 19011:2018, (cláusulas?|capítulo|anexo) [A-Z]?\.?[0-9.]*[0-9]( a [0-9.]*[0-9])?', 'ISO 19011:2026'),
             'ISO 19011:2018', 'ISO 19011:2026'))),
         updated_at = NOW()
    FROM aula_question_banks b
   WHERE q.bank_id = b.id AND b.course_id = v_curso AND q.deleted_at IS NULL
     AND q.config->>'source' LIKE '%ISO 19011:2018%';
  GET DIAGNOSTICS v_k = ROW_COUNT; v_n := v_n + v_k;

  UPDATE aula_activities
     SET support_html = replace(support_html, 'ISO 19011:2018', 'ISO 19011:2026'), updated_at = NOW()
   WHERE course_id = v_curso AND deleted_at IS NULL AND support_html LIKE '%ISO 19011:2018%';
  GET DIAGNOSTICS v_k = ROW_COUNT; v_n := v_n + v_k;

  IF v_n > 0 THEN
    INSERT INTO aula_republicaciones_aprobadas (course_id, aprobado_por, nota)
    SELECT v_curso, 'Dirección académica de Edvanta', 'Cuestionarios con ISO 19011:2026 (254).'
     WHERE EXISTS (SELECT 1 FROM aula_courses WHERE id = v_curso AND current_version_id IS NOT NULL);
  END IF;
  RAISE NOTICE 'ISO 19011:2026 en cuestionarios y actividades: % cambios.', v_n;
END $iso$;
