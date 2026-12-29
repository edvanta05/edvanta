-- ============================================================
--  321 · «Gestión de calidad III» pasa a ser «Gestión de calidad»
--
--  El enlace de este curso curado (edutin.com/sh-9949) ya no lleva a un
--  tercer nivel: Edutin lo redirige a su «Curso de gestión de calidad»
--  (curso 12938), comprobado el 29-dic-2026, igual que sh-9060, sh-9948 y
--  sh-15597. La ficha seguía diciendo «III» y sin portada; la usuaria
--  pidió quitar el «III», la portada real de Edutin y un botón directo a
--  estudiar gratis.
--
--  Aditiva: una columna nueva (provider_details) y una sola fila. La
--  dirección pública (/curso-de-gestion-de-calidad-iii, en public_slugs)
--  no cambia: está indexada y el slug no se recalcula con el título.
--
--  provider_details guarda lo que el proveedor publica de su curso y
--  Edvanta revisó en su página (temario, requisitos, certificado), con la
--  fuente y la fecha. La ficha solo lo enseña si está: el resto de los
--  curados siguen sin temario.
-- ============================================================

ALTER TABLE courses ADD COLUMN IF NOT EXISTS provider_details JSONB;

UPDATE courses
   SET title = 'Gestión de calidad',
       short_description = 'Aprende a diseñar, implementar y mejorar un sistema de gestión de calidad con la ISO 9001:2015: procesos, riesgos, control documental, auditoría interna y mejora continua, con un proyecto práctico.',
       skills = ARRAY[
         'Definir los fundamentos del sistema de gestión de calidad y su enfoque en la organización.',
         'Analizar el contexto y las partes interesadas, y estructurar el mapa de procesos.',
         'Diseñar estrategias de liderazgo, planificación y gestión de riesgos.',
         'Establecer los recursos, la comunicación y el control documental del sistema.',
         'Implementar controles operacionales y asegurar la calidad de los procesos.',
         'Evaluar el desempeño, hacer auditorías internas y proponer mejoras continuas.'
       ],
       duration = '6 semanas',
       instructor = 'Karina Ortiz',
       image_url = '/img/cursos/edutin/12938.jpg',
       provider_details = '{
         "fuente": "https://edutin.com/curso-de-gestion-de-calidad",
         "revisado": "2026-12-29",
         "requisitos": "No se requieren conocimientos previos: el curso empieza por los fundamentos y avanza paso a paso.",
         "certificado": {
           "nota": "Edutin Academy certifica el «Diplomado en Gestión de Calidad ISO 9001:2015», de 120 horas certificables, con un código para verificarlo.",
           "condiciones": "Es opcional: el curso se estudia gratis y el certificado se paga aparte, con un precio que Edutin ajusta a cada país."
         },
         "temario": [
           { "title": "Unidad 1. Fundamentos de gestión de calidad e ISO 9001", "lessons": [
             { "title": "Introducción al curso de gestión de calidad", "hasVideo": true },
             { "title": "Sistema de gestión de calidad", "hasVideo": true },
             { "title": "Introducción a la ISO 9000:2015, la ISO 9001:2015 y el ciclo PHVA", "hasVideo": true }
           ] },
           { "title": "Unidad 2. Planificación del sistema de gestión de calidad", "lessons": [
             { "title": "Introducción a la unidad 2", "hasVideo": true },
             { "title": "La organización en el sistema de gestión de calidad", "hasVideo": true },
             { "title": "Análisis del contexto interno y externo", "hasVideo": true },
             { "title": "Necesidades y expectativas de las partes interesadas", "hasVideo": true },
             { "title": "Caracterización de procesos", "hasVideo": true }
           ] },
           { "title": "Unidad 3. Gestión de riesgos y liderazgo", "lessons": [
             { "title": "Introducción a la unidad 3", "hasVideo": true },
             { "title": "Capítulo 5 de la norma: liderazgo", "hasVideo": true },
             { "title": "Capítulo 6 de la norma: planificación", "hasVideo": true },
             { "title": "Acciones para abordar riesgos y oportunidades", "hasVideo": true }
           ] },
           { "title": "Unidad 4. Recursos, comunicación y gestión documental", "lessons": [
             { "title": "Introducción a la unidad 4", "hasVideo": true },
             { "title": "Capítulo 7 de la norma: apoyo", "hasVideo": true },
             { "title": "Toma de conciencia y comunicación", "hasVideo": true },
             { "title": "Gestión documental en el sistema de calidad", "hasVideo": true }
           ] },
           { "title": "Unidad 5. Control operacional y aseguramiento de la calidad", "lessons": [
             { "title": "Introducción a la unidad 5", "hasVideo": true },
             { "title": "Capítulo 8 de la norma: operación", "hasVideo": true },
             { "title": "Aseguramiento del producto conforme", "hasVideo": true },
             { "title": "Diseño, proveedores y control de errores", "hasVideo": true }
           ] },
           { "title": "Unidad 6. Auditoría, evaluación y mejora continua", "lessons": [
             { "title": "Introducción a la unidad 6", "hasVideo": true },
             { "title": "Evaluación del desempeño del sistema", "hasVideo": true },
             { "title": "Análisis del desempeño", "hasVideo": true },
             { "title": "Revisión de la calidad", "hasVideo": true },
             { "title": "Mejora continua", "hasVideo": true },
             { "title": "No conformidades", "hasVideo": true },
             { "title": "Conclusión del curso", "hasVideo": true }
           ] }
         ]
       }'::jsonb
 WHERE slug = 'gestion-de-calidad-iii-9949';
