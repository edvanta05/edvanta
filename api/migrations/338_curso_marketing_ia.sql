-- ============================================================
--  338_curso_marketing_ia.sql — Curso de Marketing Farmacéutico con Inteligencia Artificial
--
--  Generado por scripts/generar-curso-marketing-ia.mjs a partir de
--  scripts/datos/marketing-ia.mjs. No editar a mano.
--
--  4 unidades, 8 clases y 280 minutos. Área: Marketing Farmacéutico.
--  Se crea en BORRADOR, con certificado de COP 80.000 (nivel
--  intermedio, docs/PRECIOS.md). Cada clase lleva su objetivo como
--  adelanto; el texto con la plantilla llega en otra migración.
--  Idempotente: si el curso ya existe, no lo toca.
-- ============================================================

DO $mkia$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $mkiat$Curso de Marketing Farmacéutico con Inteligencia Artificial$mkiat$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $mkiat$Curso de Marketing Farmacéutico con Inteligencia Artificial$mkiat$, $mkiat$Aprende a usar la inteligencia artificial en marketing farmacéutico con un caso completo: preparas Claude con los textos aprobados de un producto, escuchas a los clientes, lees la evidencia, produces cuatro piezas, las revisas con la norma colombiana y las lanzas en diez días. Con videos paso a paso, prompts listos para copiar y plantillas en Excel.$mkiat$,
          $mkiat$<p>Aprende a usar la inteligencia artificial en marketing farmacéutico con un caso completo: preparas Claude con los textos aprobados de un producto, escuchas a los clientes, lees la evidencia, produces cuatro piezas, las revisas con la norma colombiana y las lanzas en diez días. Con videos paso a paso, prompts listos para copiar y plantillas en Excel.</p><h2>Objetivo</h2><p>Que el participante planee, produzca, revise y mida una campaña farmacéutica con ayuda de la inteligencia artificial, usando solo información aprobada, comprobando cada dato y dejando la decisión final en manos de una persona responsable.</p><h2>Para quién es</h2><p>Gerentes y asistentes de producto, visitadores médicos, químicos farmacéuticos, regentes de farmacia, equipos de comunicación y mercadeo de laboratorios, droguerías y distribuidoras, y estudiantes de últimos semestres. No hace falta saber programar ni haber usado antes una inteligencia artificial.</p><h2>Cómo está organizado</h2><p>Cuatro unidades de dos clases. Todo el curso sigue un solo caso: la campaña de un antialérgico de venta libre, de un laboratorio ficticio. Cada clase trae lectura citada en estilo Vancouver, láminas con audio, video, un procedimiento de seis pasos, una plantilla en Excel y un caso para decidir.</p><h2>Qué te llevas</h2><p>Las instrucciones de tu proyecto en Claude, una biblioteca de prompts, una matriz de comentarios, una ficha de evidencia, cuatro piezas, una lista de revisión y el tablero de tu campaña.</p><h2>Temario</h2><ul><li><strong>Unidad 1. Preparar la inteligencia artificial</strong>: qué puede hacer la inteligencia artificial en marketing farmacéutico y qué no; Claude paso a paso: tu primer proyecto de marketing farmacéutico.</li><li><strong>Unidad 2. Preguntar bien y escuchar al cliente</strong>: El prompt que sirve: contexto, fuente, formato y límites; Escuchar al cliente con inteligencia artificial: de cuarenta comentarios a un hallazgo.</li><li><strong>Unidad 3. De la evidencia a la pieza</strong>: Del artículo al mensaje: ficha de evidencia y referencias que existen; Una idea, cuatro piezas: visita, correo, redes y mostrador.</li><li><strong>Unidad 4. Revisar, lanzar y medir</strong>: Revisar antes de publicar: la Resolución 1896 con ayuda de inteligencia artificial; Proyecto final: una campaña con inteligencia artificial en diez días.</li></ul><h2>Parte de una ruta</h2><p>Es el sexto curso de la Escuela de Marketing y Comunicación Farmacéutica de Edvanta. Se puede tomar por separado. Si vas a trabajar con publicidad de medicamentos, te conviene acompañarlo con Publicidad y Promoción Ética de Medicamentos.</p>$mkiat$,
          $mkiat$Marketing farmacéutico$mkiat$, $mkiat$Marketing Farmacéutico$mkiat$, 'intermedio', ARRAY[$mkiat$Marketing farmacéutico$mkiat$, $mkiat$Inteligencia artificial$mkiat$, $mkiat$Claude$mkiat$, $mkiat$Prompts$mkiat$, $mkiat$Evidencia científica$mkiat$, $mkiat$Publicidad de medicamentos$mkiat$, $mkiat$Colombia$mkiat$]::text[],
          $mkiat$Que el participante planee, produzca, revise y mida una campaña farmacéutica con ayuda de la inteligencia artificial, usando solo información aprobada, comprobando cada dato y dejando la decisión final en manos de una persona responsable.$mkiat$,
          ARRAY[$mkiat$Decidir qué tareas de marketing farmacéutico puede hacer la inteligencia artificial, cuáles necesitan revisión y cuáles no se le entregan.$mkiat$, $mkiat$Preparar un proyecto en Claude con instrucciones y textos aprobados, sin subir datos personales ni información reservada.$mkiat$, $mkiat$Escribir prompts con contexto, fuente, formato y límites, y guardarlos en una biblioteca del equipo.$mkiat$, $mkiat$Convertir comentarios de clientes en un hallazgo comprobable y separar los posibles eventos adversos.$mkiat$, $mkiat$Pasar de un artículo científico a un mensaje que la evidencia sostiene, con referencias que existen.$mkiat$, $mkiat$Revisar una pieza con la Resolución 1896 de 2023 antes de enviarla a aprobación, y medir su resultado.$mkiat$]::text[],
          $mkiat$Gerentes y asistentes de producto, visitadores médicos, químicos farmacéuticos, regentes de farmacia, equipos de comunicación y mercadeo de laboratorios, droguerías y distribuidoras, y estudiantes de últimos semestres. No hace falta saber programar ni haber usado antes una inteligencia artificial.$mkiat$,
          280, 'Edvanta', 'borrador', 'asincronica', NULL, 'profesionales', 80000)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkiat$Unidad 1. Preparar la inteligencia artificial$mkiat$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkiat$Introducción al curso: qué puede hacer la inteligencia artificial en marketing farmacéutico y qué no$mkiat$, 'Unidad 1 · Clase 1.1', 0, 'manual', 35, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkiaj${"tone":"info","title":"En esta clase","html":"<p>Clasificar las tareas de tu semana según lo que puede hacer la inteligencia artificial y elegir la herramienta para cada una.</p>"}$mkiaj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkiaj${"html":"<p><strong>Al terminar podrás:</strong> clasificar las tareas de tu semana según lo que puede hacer la inteligencia artificial y elegir la herramienta para cada una.</p>"}$mkiaj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkiat$Claude paso a paso: tu primer proyecto de marketing farmacéutico$mkiat$, 'Unidad 1 · Clase 1.2', 1, 'manual', 35, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkiaj${"tone":"info","title":"En esta clase","html":"<p>Crear un proyecto en Claude con instrucciones y textos aprobados, y decidir qué información no debe entrar.</p>"}$mkiaj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkiaj${"html":"<p><strong>Al terminar podrás:</strong> crear un proyecto en Claude con instrucciones y textos aprobados, y decidir qué información no debe entrar.</p>"}$mkiaj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkiat$Unidad 2. Preguntar bien y escuchar al cliente$mkiat$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkiat$El prompt que sirve: contexto, fuente, formato y límites$mkiat$, 'Unidad 2 · Clase 2.1', 0, 'manual', 35, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkiaj${"tone":"info","title":"En esta clase","html":"<p>Escribir un prompt completo para una tarea de marketing farmacéutico y mejorarlo a partir de la primera respuesta.</p>"}$mkiaj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkiaj${"html":"<p><strong>Al terminar podrás:</strong> escribir un prompt completo para una tarea de marketing farmacéutico y mejorarlo a partir de la primera respuesta.</p>"}$mkiaj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkiat$Escuchar al cliente con inteligencia artificial: de cuarenta comentarios a un hallazgo$mkiat$, 'Unidad 2 · Clase 2.2', 1, 'manual', 35, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkiaj${"tone":"info","title":"En esta clase","html":"<p>Clasificar comentarios de clientes con inteligencia artificial, medir cuánto acierta y redactar un hallazgo comprobable.</p>"}$mkiaj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkiaj${"html":"<p><strong>Al terminar podrás:</strong> clasificar comentarios de clientes con inteligencia artificial, medir cuánto acierta y redactar un hallazgo comprobable.</p>"}$mkiaj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkiat$Unidad 3. De la evidencia a la pieza$mkiat$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkiat$Del artículo al mensaje: ficha de evidencia y referencias que existen$mkiat$, 'Unidad 3 · Clase 3.1', 0, 'manual', 35, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkiaj${"tone":"info","title":"En esta clase","html":"<p>Llenar una ficha de evidencia con ayuda de la inteligencia artificial y comprobar que cada cifra y cada referencia existan.</p>"}$mkiaj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkiaj${"html":"<p><strong>Al terminar podrás:</strong> llenar una ficha de evidencia con ayuda de la inteligencia artificial y comprobar que cada cifra y cada referencia existan.</p>"}$mkiaj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkiat$Una idea, cuatro piezas: visita, correo, redes y mostrador$mkiat$, 'Unidad 3 · Clase 3.2', 1, 'manual', 35, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkiaj${"tone":"info","title":"En esta clase","html":"<p>Adaptar un mismo mensaje a cuatro canales sin cambiar lo que dice la ficha aprobada.</p>"}$mkiaj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkiaj${"html":"<p><strong>Al terminar podrás:</strong> adaptar un mismo mensaje a cuatro canales sin cambiar lo que dice la ficha aprobada.</p>"}$mkiaj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkiat$Unidad 4. Revisar, lanzar y medir$mkiat$, 3)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkiat$Revisar antes de publicar: la Resolución 1896 con ayuda de inteligencia artificial$mkiat$, 'Unidad 4 · Clase 4.1', 0, 'manual', 35, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkiaj${"tone":"info","title":"En esta clase","html":"<p>Pasar una pieza por un filtro de tres miradas y dejar registro de quién la aprobó.</p>"}$mkiaj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkiaj${"html":"<p><strong>Al terminar podrás:</strong> pasar una pieza por un filtro de tres miradas y dejar registro de quién la aprobó.</p>"}$mkiaj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkiat$Proyecto final: una campaña con inteligencia artificial en diez días$mkiat$, 'Unidad 4 · Clase 4.2', 1, 'manual', 35, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkiaj${"tone":"info","title":"En esta clase","html":"<p>Planear, producir y medir una campaña de diez días con responsables, revisión humana e indicadores.</p>"}$mkiaj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkiaj${"html":"<p><strong>Al terminar podrás:</strong> planear, producir y medir una campaña de diez días con responsables, revisión humana e indicadores.</p>"}$mkiaj$::jsonb);
END $mkia$;
