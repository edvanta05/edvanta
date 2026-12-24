-- 272_portadas_editoriales_sobre_archivos_perdidos.sql
--
-- Seis cursos propios anunciaban como imagen /api/cursos-edvanta/<id>/portada
-- (og:image, Course.image y las tarjetas del catálogo), y esa dirección da 404:
-- el archivo subido al aula no llegó al almacenamiento después de la mudanza
-- del 14-dic. Search Console lo reporta como «No encontrada (404)» y las fichas
-- de esos cursos y sus clases abiertas (23 páginas) quedan sin imagen.
--
-- Cinco de ellos tienen además la portada editorial que entregó la propietaria
-- (migración 118, /img/cursos/portadas-2026/…), pero no se veía: cuando hay un
-- archivo subido (cover_file_id), el sitio usa el archivo y no el enlace
-- (migración 032). Aquí la portada editorial pasa a ser la vigente.
--
-- El sexto, «Buenas Prácticas de Manufactura (BPM) en la Industria
-- Farmacéutica», no tiene portada editorial: queda sin portada (la imagen
-- general del sitio, que no da 404) hasta que se haga la suya.
--
-- No se borra nada: el archivo sigue en aula_files y su id queda guardado en
-- aula_portadas_retiradas para poder devolverlo. Si se vuelve a subir una
-- portada desde el panel, esa vuelve a ganar, como siempre.

CREATE TABLE IF NOT EXISTS aula_portadas_retiradas (
  course_id     BIGINT NOT NULL,
  cover_file_id BIGINT NOT NULL,
  motivo        TEXT NOT NULL,
  retirada_en   TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (course_id, cover_file_id)
);

WITH afectados AS (
  SELECT c.id, c.cover_file_id
    FROM aula_courses c
   WHERE c.kind = 'edvanta'
     AND c.deleted_at IS NULL
     AND c.cover_file_id IS NOT NULL
     AND ((c.cover_url LIKE '/img/cursos/portadas-2026/%'
           AND c.title IN (
             'Autocuidado de la tiroides',
             'Buenas Prácticas de Elaboración (BPE) y Preparaciones Magistrales',
             'Central de Mezclas: Preparaciones Estériles, BPE y Gestión de la Calidad',
             'Asuntos Regulatorios Sanitarios ante INVIMA',
             'Validaciones y Calificaciones en la Industria Farmacéutica'
           ))
          OR (c.cover_url IS NULL
              AND c.title = 'Buenas Prácticas de Manufactura (BPM) en la Industria Farmacéutica'))
), guardados AS (
  INSERT INTO aula_portadas_retiradas (course_id, cover_file_id, motivo)
  SELECT id, cover_file_id,
         'El archivo subido daba 404 tras la mudanza del 14-dic-2026 (migración 272).'
    FROM afectados
  ON CONFLICT DO NOTHING
  RETURNING course_id
)
UPDATE aula_courses c
   SET cover_file_id = NULL,
       updated_at = now()
  FROM afectados a
 WHERE c.id = a.id;
