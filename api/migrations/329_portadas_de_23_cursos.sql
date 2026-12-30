-- ============================================================
-- 329_portadas_de_23_cursos.sql
-- Portadas de 23 cursos propios que seguían sin una (30-dic-2026)
--
-- Karla las pidió para Calidad, Asuntos regulatorios, Marketing farmacéutico
-- y los nueve cursos para visitadores médicos. Mismo estilo que las 53 de la
-- migración 118. Las fotos son
-- de personas inventadas (generadas con IA), no de docentes ni alumnas.
--
-- Aditiva: solo llena la portada de un curso que no tiene ninguna. Si
-- alguien ya subió un archivo o puso otra dirección, no la toca.
-- ============================================================

UPDATE aula_courses AS c
   SET cover_url = v.url,
       updated_at = now()
  FROM (VALUES
    ('Buenas Prácticas de Manufactura (BPM) en la Industria Farmacéutica',            '/img/cursos/portadas-2026/bpm-industria-farmaceutica.webp'),
    ('Curso de Buenas Prácticas de Documentación Farmacéutica',                       '/img/cursos/portadas-2026/buenas-practicas-documentacion.webp'),
    ('Curso de Auditoría de Calidad Farmacéutica',                                    '/img/cursos/portadas-2026/auditoria-calidad-farmaceutica.webp'),
    ('Curso de Gestión de Riesgos en la Calidad Farmacéutica',                        '/img/cursos/portadas-2026/gestion-riesgos-calidad.webp'),
    ('Curso de Gestión de Desviaciones y Acciones Correctivas y Preventivas — CAPA',  '/img/cursos/portadas-2026/gestion-desviaciones-capa.webp'),
    ('Curso de Validación de Métodos Analíticos',                                     '/img/cursos/portadas-2026/validacion-metodos-analiticos.webp'),
    ('Curso de Manipulación de Alimentos',                                            '/img/cursos/portadas-2026/manipulacion-alimentos.webp'),
    ('Curso de Asuntos Regulatorios Farmacéuticos en Colombia',                       '/img/cursos/portadas-2026/asuntos-regulatorios-colombia.webp'),
    ('Curso de Registro Sanitario de Medicamentos ante el INVIMA',                    '/img/cursos/portadas-2026/registro-sanitario-medicamentos-invima.webp'),
    ('Curso de Fundamentos del Marketing Farmacéutico',                               '/img/cursos/portadas-2026/fundamentos-marketing-farmaceutico.webp'),
    ('Curso de Publicidad y Promoción Ética de Medicamentos',                         '/img/cursos/portadas-2026/publicidad-promocion-etica.webp'),
    ('Curso de Visita Médica y Comunicación Basada en Evidencia',                     '/img/cursos/portadas-2026/visita-medica-evidencia.webp'),
    ('Curso de Marketing Digital Farmacéutico',                                       '/img/cursos/portadas-2026/marketing-digital-farmaceutico.webp'),
    ('Curso de Marketing en Droguerías y Farmacias',                                  '/img/cursos/portadas-2026/marketing-droguerias-farmacias.webp'),
    ('Curso de liraglutida para visitadores médicos',                                   '/img/cursos/portadas-2026/visita-liraglutida.webp'),
    ('Curso de lidocaína en parche para visitadores médicos',                           '/img/cursos/portadas-2026/visita-lidocaina-parche.webp'),
    ('Curso de metoprolol para visitadores médicos',                                    '/img/cursos/portadas-2026/visita-metoprolol.webp'),
    ('Curso de vitamina D para visitadores médicos',                                    '/img/cursos/portadas-2026/visita-vitamina-d.webp'),
    ('Curso de dapoxetina para visitadores médicos',                                    '/img/cursos/portadas-2026/visita-dapoxetina.webp'),
    ('Curso de bexaroteno para visitadores médicos',                                    '/img/cursos/portadas-2026/visita-bexaroteno.webp'),
    ('Curso de pidotimod para visitadores médicos',                                     '/img/cursos/portadas-2026/visita-pidotimod.webp'),
    ('Curso de interferón alfa-2b en colirio para visitadores médicos',                 '/img/cursos/portadas-2026/visita-interferon-colirio.webp'),
    ('Curso de cosméticos para visitadores médicos',                                    '/img/cursos/portadas-2026/visita-cosmeticos.webp')
  ) AS v(title, url)
 WHERE c.kind = 'edvanta'
   AND c.deleted_at IS NULL
   AND c.title = v.title
   AND c.cover_file_id IS NULL
   AND COALESCE(c.cover_url, '') = '';
