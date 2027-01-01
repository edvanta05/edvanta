-- ============================================================
--  353_practica_con_megan.sql — Curso de Inglés A1: la práctica con Megan
--
--  Megan ya pregunta con su voz y se le responde hablando o por escrito
--  (src/aula/avatar/PracticaConMegan.jsx). La clase y la presentación
--  del curso decían que se le escribía y que siempre corregía.
--  Cambia solo esas frases: lo demás que se haya editado en el panel queda
--  igual. Se puede repetir sin efecto. No publica el curso.
-- ============================================================

DO $m$
DECLARE
  v_curso BIGINT;
  v_antes TEXT := $v$Abre a Megan, tu tutora virtual, y escríbele: «Practiquemos esta conversación». Ella te pregunta en inglés, tú respondes con tus datos y corrige un error a la vez.$v$;
  v_ahora TEXT := $v$Toca «Practicar la conversación», al comienzo de la clase, y conversa con Megan, tu tutora virtual. Ella te pregunta en inglés con su voz y tú respondes hablando o por escrito, con tus datos o inventados. Repite la conversación hasta que te salga sin leer.$v$;
BEGIN
  SELECT id INTO v_curso FROM aula_courses
   WHERE kind = 'edvanta' AND title = $v$Curso de Inglés A1 para Químicos Farmacéuticos$v$ AND deleted_at IS NULL
   ORDER BY id LIMIT 1;
  IF v_curso IS NULL THEN RETURN; END IF;

  UPDATE aula_lesson_blocks b SET data = jsonb_set(b.data, '{html}', to_jsonb(replace(b.data->>'html', v_antes, v_ahora)))
    FROM aula_lessons l
   WHERE l.id = b.lesson_id AND l.course_id = v_curso AND b.type = 'texto' AND position(v_antes IN b.data->>'html') > 0;

  UPDATE aula_courses SET description_html = replace(description_html,
         $v$Te pregunta por escrito, corrige un error a la vez y explica por qué.$v$,
         $v$Te pregunta en inglés con su voz y tú respondes hablando o por escrito. Te recuerda la forma que enseña la clase. No califica tu pronunciación.$v$), updated_at = now()
   WHERE id = v_curso AND position($v$Te pregunta por escrito, corrige un error a la vez y explica por qué.$v$ IN description_html) > 0;
END $m$;
