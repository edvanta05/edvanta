-- 292_videos_y_enlaces_caidos.sql
--
-- Barrido de enlaces externos del 24-dic-2026: tres videos de YouTube ya no
-- existen (404) y cuatro DOI no están registrados en doi.org.
--
-- Videos: se cambian por otro del mismo tema, verificado con el oEmbed oficial
-- de YouTube, en el bloque de video y en las referencias de la clase.
-- DOI: el estudio citado es el correcto (se comprobó en PubMed); cambia solo el
-- enlace, a la ficha de PubMed o al texto completo en PubMed Central.
--
-- Cada curso publicado que cambia deja aprobada una versión nueva (077).

CREATE TEMP TABLE enlaces_292 (viejo TEXT, nuevo TEXT) ON COMMIT DROP;
INSERT INTO enlaces_292 VALUES
  ('Curso ICH – Clase 06: Guía ICH Q1D: Diseños de Bracketing y Matrixing para Pruebas de Estabilidad',
   'Bracketing and Matrixing Design in Stability Studies ICHQ1D | ICH Guidelines. ProfTalks (video)'),
  ('Curso ICH – Clase 03: Guía ICH Q1A(R2): Pruebas de Estabilidad para Nuevos Fármacos y Productos',
   'Webinar Memmert: Pruebas de estabilidad según la ICH Q1A (R2) (Español). MemmertTV (video)'),
  ('Pharmacology of Olaparib: mechanism of action, pharmacokinetics, uses, effects',
   'What is a PARP Inhibitor? Dana-Farber Cancer Institute (video)'),
  ('https://www.youtube.com/watch?v=jsJtInFEU1M', 'https://www.youtube.com/watch?v=vJVL4aME2Gc'),
  ('https://www.youtube.com/watch?v=GMuRFKpWDXE', 'https://www.youtube.com/watch?v=In2RyYOBgn4'),
  ('https://www.youtube.com/watch?v=sPEFrjmK38I', 'https://www.youtube.com/watch?v=vwZ07CX7ZKU'),
  ('https://doi.org/10.1590/S0120-41572012000100005', 'https://pubmed.ncbi.nlm.nih.gov/23235785/'),
  ('https://doi.org/10.1590/S0120-41572014000500018', 'https://pubmed.ncbi.nlm.nih.gov/24968047/'),
  ('https://doi.org/10.1590/S0120-41572014000400011', 'https://pubmed.ncbi.nlm.nih.gov/25504247/'),
  ('https://doi.org/10.2196/25868', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8386376/');

DO $m$
DECLARE
  v_bloque RECORD;
  v_par    RECORD;
  v_texto  TEXT;
  v_cursos BIGINT[] := '{}';
BEGIN
  -- Bloques de video
  FOR v_par IN SELECT * FROM (VALUES
    ('jsJtInFEU1M', '{"source":"enlace","url":"https://www.youtube.com/watch?v=vJVL4aME2Gc","provider":"youtube","videoId":"vJVL4aME2Gc","title":"Bracketing and Matrixing Design in Stability Studies ICHQ1D | ICH Guidelines","transcriptHtml":""}'),
    ('GMuRFKpWDXE', '{"source":"enlace","url":"https://www.youtube.com/watch?v=In2RyYOBgn4","provider":"youtube","videoId":"In2RyYOBgn4","title":"Webinar Memmert | Pruebas de estabilidad según la ICH Q1A (R2) (Español)","transcriptHtml":""}'),
    ('sPEFrjmK38I', '{"source":"enlace","url":"https://www.youtube.com/watch?v=vwZ07CX7ZKU","provider":"youtube","videoId":"vwZ07CX7ZKU","title":"What is a PARP Inhibitor? | Dana-Farber Cancer Institute | Science Illustrated","transcriptHtml":""}')
  ) AS t(viejo, datos)
  LOOP
    FOR v_bloque IN
      UPDATE aula_lesson_blocks b SET data = b.data || v_par.datos::jsonb, updated_at = NOW()
        FROM aula_lessons l
       WHERE l.id = b.lesson_id AND b.type = 'video' AND b.deleted_at IS NULL AND b.data->>'videoId' = v_par.viejo
      RETURNING l.course_id
    LOOP
      v_cursos := v_cursos || v_bloque.course_id;
    END LOOP;
  END LOOP;

  -- Referencias y créditos dentro de las clases
  FOR v_bloque IN
    SELECT b.id, b.data, l.course_id
      FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id
     WHERE b.deleted_at IS NULL AND b.type <> 'video'
       AND EXISTS (SELECT 1 FROM enlaces_292 e WHERE e.viejo LIKE 'https://%' AND position('"' || e.viejo || '"' IN b.data::text) > 0)
  LOOP
    v_texto := v_bloque.data::text;
    FOR v_par IN SELECT viejo, nuevo FROM enlaces_292 LOOP
      v_texto := replace(v_texto, '"' || v_par.viejo || '"', '"' || v_par.nuevo || '"');
    END LOOP;
    UPDATE aula_lesson_blocks SET data = v_texto::jsonb, updated_at = NOW() WHERE id = v_bloque.id;
    v_cursos := v_cursos || v_bloque.course_id;
  END LOOP;

  INSERT INTO aula_republicaciones_aprobadas (course_id, aprobado_por, nota)
  SELECT c.id, 'Dirección académica de Edvanta',
         'Videos retirados y enlaces de referencias corregidos (292_videos_y_enlaces_caidos.sql).'
    FROM aula_courses c
   WHERE c.id = ANY (v_cursos) AND c.current_version_id IS NOT NULL AND c.deleted_at IS NULL;

  RAISE NOTICE 'Enlaces caídos: % cambios.', coalesce(array_length(v_cursos, 1), 0);
END $m$;
