-- 273_enlace_a_articulo_inexistente.sql
--
-- Cinco clases de Gestión de Calidad, Auditoría de Calidad y Gestión de Riesgos
-- enlazaban a /articulos/manejo-de-desviaciones, un artículo que nunca existió
-- (es el nombre de un tema de la comunidad). La dirección responde 200 con la
-- aplicación vacía, así que un barrido por código de estado no lo ve.
--
-- El artículo publicado que explica cómo registrar, clasificar e investigar es
-- /articulos/gestionar-no-conformidad. Solo cambia ese enlace: el resto de la
-- clase queda igual. Si el curso está publicado, deja aprobada una versión
-- nueva (077), porque el aula muestra la foto de la versión publicada.

WITH corregidos AS (
  UPDATE aula_lesson_blocks
     SET data = replace(data::text, '"/articulos/manejo-de-desviaciones"', '"/articulos/gestionar-no-conformidad"')::jsonb,
         updated_at = NOW()
   WHERE deleted_at IS NULL
     AND data::text LIKE '%"/articulos/manejo-de-desviaciones"%'
  RETURNING lesson_id
)
INSERT INTO aula_republicaciones_aprobadas (course_id, aprobado_por, nota)
SELECT DISTINCT c.id, 'Dirección académica de Edvanta',
       'Enlace a un artículo inexistente corregido (273_enlace_a_articulo_inexistente.sql).'
  FROM corregidos x
  JOIN aula_lessons l ON l.id = x.lesson_id
  JOIN aula_courses c ON c.id = l.course_id
 WHERE c.current_version_id IS NOT NULL
   AND c.deleted_at IS NULL;
