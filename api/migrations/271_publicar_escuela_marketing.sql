-- ============================================================
--  271_publicar_escuela_marketing.sql — Publicar los cinco cursos de la
--  Escuela de Marketing y Comunicación Farmacéutica
--
--  Los cinco cursos se sembraron en borrador (250) y sus 60 clases se
--  escribieron con la plantilla vigente en 251 a 270. Karla Hernández
--  pidió publicarlos el 23-dic-2026.
--
--  Como en 055 y 183, la publicación se registra en
--  aula_publicaciones_aprobadas y la hace el servidor al arrancar con el
--  mismo publishCourse del botón «Publicar» (snapshot, validación,
--  versión y bitácora). Si un curso no pasa la validación, queda el
--  error escrito y sigue en borrador.
--
--  Publicar no es revisar: Karla no ha leído estos textos. Los cinco
--  siguen en REESCRITOS_SIN_REVISAR (api/lib/revision-de-clases.js), así
--  que sus clases no dicen «Verificada por Karla» ni llevan reviewedBy.
--
--  Solo los que siguen en borrador y sin versión: si alguien ya los
--  publicó a mano o los borró, no se toca nada.
-- ============================================================

INSERT INTO aula_publicaciones_aprobadas (course_id, aprobado_por, nota)
SELECT c.id, 'Dirección académica de Edvanta',
       'Publicación pedida por Karla Hernández el 23-dic-2026. Los textos siguen sin su revisión editorial.'
  FROM aula_courses c
 WHERE c.kind = 'edvanta' AND c.deleted_at IS NULL
   AND c.status = 'borrador' AND c.current_version_id IS NULL
   AND c.area = 'Marketing Farmacéutico'
   AND c.title IN (
     'Curso de Fundamentos del Marketing Farmacéutico',
     'Curso de Publicidad y Promoción Ética de Medicamentos',
     'Curso de Visita Médica y Comunicación Basada en Evidencia',
     'Curso de Marketing Digital Farmacéutico',
     'Curso de Marketing en Droguerías y Farmacias'
   )
ON CONFLICT (course_id) DO NOTHING;
