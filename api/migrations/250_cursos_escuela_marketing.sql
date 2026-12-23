-- ============================================================
--  250_cursos_escuela_marketing.sql — Escuela de Marketing y Comunicación Farmacéutica
--
--  Generado por scripts/generar-escuela-marketing.mjs a partir de
--  scripts/datos/escuela-marketing.mjs. No editar a mano.
--
--  Los cinco primeros cursos de la escuela (docs/escuela-marketing/DISENO.md):
--    · Curso de Fundamentos del Marketing Farmacéutico
--    · Curso de Publicidad y Promoción Ética de Medicamentos
--    · Curso de Visita Médica y Comunicación Basada en Evidencia
--    · Curso de Marketing Digital Farmacéutico
--    · Curso de Marketing en Droguerías y Farmacias
--  Cada uno: 4 unidades, 12 clases y 360 minutos.
--
--  Área: Marketing Farmacéutico; categoría: Marketing farmacéutico. Se crean en BORRADOR, con
--  certificado de COP 60.000 (la primera unidad queda abierta). Cada clase
--  lleva su objetivo como adelanto; las clases escritas con la plantilla
--  (docs/PLANTILLA-CLASE.md) llegan en las migraciones 251 en adelante y
--  reemplazan ese adelanto. Idempotente: si un curso ya existe, no lo toca.
-- ============================================================

-- ─── Curso de Fundamentos del Marketing Farmacéutico ───
DO $mk01$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $mkt$Curso de Fundamentos del Marketing Farmacéutico$mkt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $mkt$Curso de Fundamentos del Marketing Farmacéutico$mkt$, $mkt$La puerta de entrada a la escuela: cómo funciona el mercado de medicamentos, quién decide, quién paga y quién usa, cómo se construye una propuesta de valor con evidencia y cómo se arma y se mide un plan de marketing dentro de las reglas colombianas.$mkt$,
          $mkt$<p>La puerta de entrada a la escuela: cómo funciona el mercado de medicamentos, quién decide, quién paga y quién usa, cómo se construye una propuesta de valor con evidencia y cómo se arma y se mide un plan de marketing dentro de las reglas colombianas.</p><h2>Objetivo</h2><p>Que el participante explique cómo funciona el mercado farmacéutico colombiano, identifique a los actores que intervienen en cada decisión y formule un plan de marketing con una propuesta de valor sostenida en evidencia y respetuosa de las reglas sanitarias.</p><h2>Para quién es</h2><p>Químicos farmacéuticos, regentes de farmacia, visitadores médicos, gerentes y asistentes de producto, equipos de trade marketing y de comunicación de laboratorios, droguerías y distribuidoras, y estudiantes de últimos semestres que quieren trabajar en el área comercial del sector farmacéutico.</p><h2>Cómo está organizado</h2><p>Cuatro unidades de tres clases (6 horas). Cada clase abre con un caso, enseña con lectura citada, imágenes de artículos científicos, diagramas y tablas, y cierra con un ejemplo resuelto, una práctica con pistas, un caso para decidir y tarjetas de repaso. La última clase es el proyecto final.</p><h2>Temario</h2><ul><li><strong>Unidad 1. El mercado farmacéutico y quién decide</strong>: qué hace distinto al marketing de medicamentos; El mapa de actores: quién prescribe, quién dispensa, quién paga y quién usa; Tres mercados con reglas propias: prescripción, venta libre y genéricos.</li><li><strong>Unidad 2. Del paciente a la propuesta de valor</strong>: Insight del paciente y del profesional: investigar antes de comunicar; Segmentación y público objetivo en salud; Posicionamiento y propuesta de valor sostenida en evidencia.</li><li><strong>Unidad 3. El producto a lo largo de su vida</strong>: Ciclo de vida del medicamento: lanzamiento, madurez y pérdida de exclusividad; Genéricos, biosimilares y marcas: competir sin confundir; Precio y acceso: regulación de precios y decisión de compra en Colombia.</li><li><strong>Unidad 4. El plan de marketing y su medición</strong>: El plan de marketing farmacéutico paso a paso; Indicadores que miden resultados y no solo actividad; Proyecto final: plan de marketing para un producto de venta libre.</li></ul><h2>Parte de una ruta</h2><p>Es uno de los cinco cursos con los que abre la Escuela de Marketing y Comunicación Farmacéutica de Edvanta: Fundamentos, Publicidad y Promoción Ética, Visita Médica, Marketing Digital y Marketing en Droguerías. Se pueden tomar por separado; el orden sugerido empieza por Fundamentos.</p>$mkt$,
          $mkt$Marketing farmacéutico$mkt$, $mkt$Marketing Farmacéutico$mkt$, 'basico', ARRAY[$mkt$Marketing farmacéutico$mkt$, $mkt$Mercado farmacéutico$mkt$, $mkt$Propuesta de valor$mkt$, $mkt$Plan de marketing$mkt$, $mkt$Colombia$mkt$]::text[],
          $mkt$Que el participante explique cómo funciona el mercado farmacéutico colombiano, identifique a los actores que intervienen en cada decisión y formule un plan de marketing con una propuesta de valor sostenida en evidencia y respetuosa de las reglas sanitarias.$mkt$,
          ARRAY[$mkt$Explicar qué hace distinto al marketing de medicamentos frente al de otros productos de consumo.$mkt$, $mkt$Identificar quién prescribe, quién dispensa, quién paga y quién usa en una decisión concreta.$mkt$, $mkt$Diferenciar las reglas de los mercados de prescripción, de venta libre y de genéricos.$mkt$, $mkt$Formular una propuesta de valor y un posicionamiento que la evidencia pueda sostener.$mkt$, $mkt$Armar un plan de marketing con indicadores de resultado y no solo de actividad.$mkt$]::text[],
          $mkt$Químicos farmacéuticos, regentes de farmacia, visitadores médicos, gerentes y asistentes de producto, equipos de trade marketing y de comunicación de laboratorios, droguerías y distribuidoras, y estudiantes de últimos semestres que quieren trabajar en el área comercial del sector farmacéutico.$mkt$,
          360, 'Edvanta', 'borrador', 'asincronica', NULL, 'profesionales', 60000)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 1. El mercado farmacéutico y quién decide$mkt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Introducción al curso: qué hace distinto al marketing de medicamentos$mkt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Explicar por qué un medicamento no se comunica como cualquier producto: asimetría de información, riesgo para la salud y regulación.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> explicar por qué un medicamento no se comunica como cualquier producto: asimetría de información, riesgo para la salud y regulación.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$El mapa de actores: quién prescribe, quién dispensa, quién paga y quién usa$mkt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Dibujar el mapa de decisión de un medicamento en Colombia y reconocer qué necesita cada actor.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> dibujar el mapa de decisión de un medicamento en Colombia y reconocer qué necesita cada actor.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Tres mercados con reglas propias: prescripción, venta libre y genéricos$mkt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Clasificar un producto según su condición de venta y decidir qué tipo de comunicación le corresponde.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> clasificar un producto según su condición de venta y decidir qué tipo de comunicación le corresponde.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 2. Del paciente a la propuesta de valor$mkt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Insight del paciente y del profesional: investigar antes de comunicar$mkt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Diseñar una pregunta de investigación y elegir la fuente adecuada para entender a un público.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> diseñar una pregunta de investigación y elegir la fuente adecuada para entender a un público.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Segmentación y público objetivo en salud$mkt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Segmentar profesionales y pacientes con criterios que cambien la forma de comunicar.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> segmentar profesionales y pacientes con criterios que cambien la forma de comunicar.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Posicionamiento y propuesta de valor sostenida en evidencia$mkt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Redactar una propuesta de valor que se pueda respaldar con datos y que no prometa de más.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> redactar una propuesta de valor que se pueda respaldar con datos y que no prometa de más.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 3. El producto a lo largo de su vida$mkt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Ciclo de vida del medicamento: lanzamiento, madurez y pérdida de exclusividad$mkt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Ubicar un producto en su ciclo de vida y anticipar qué cambia en su comunicación.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> ubicar un producto en su ciclo de vida y anticipar qué cambia en su comunicación.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Genéricos, biosimilares y marcas: competir sin confundir$mkt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Comunicar la diferencia entre marca, genérico y biosimilar sin sembrar desconfianza injustificada.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> comunicar la diferencia entre marca, genérico y biosimilar sin sembrar desconfianza injustificada.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Precio y acceso: regulación de precios y decisión de compra en Colombia$mkt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Explicar cómo influyen la regulación de precios y el pagador en la decisión de compra.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> explicar cómo influyen la regulación de precios y el pagador en la decisión de compra.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 4. El plan de marketing y su medición$mkt$, 3)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$El plan de marketing farmacéutico paso a paso$mkt$, 'Unidad 4 · Clase 4.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Ordenar diagnóstico, objetivos, estrategia, táctica y presupuesto en un plan coherente.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> ordenar diagnóstico, objetivos, estrategia, táctica y presupuesto en un plan coherente.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Indicadores que miden resultados y no solo actividad$mkt$, 'Unidad 4 · Clase 4.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Elegir indicadores que muestren si el plan cambió algo y no solo cuánto se hizo.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> elegir indicadores que muestren si el plan cambió algo y no solo cuánto se hizo.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Proyecto final: plan de marketing para un producto de venta libre$mkt$, 'Unidad 4 · Clase 4.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Presentar un plan completo para un producto de venta libre, con su revisión regulatoria.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> presentar un plan completo para un producto de venta libre, con su revisión regulatoria.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
END $mk01$;

-- ─── Curso de Publicidad y Promoción Ética de Medicamentos ───
DO $mk02$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $mkt$Curso de Publicidad y Promoción Ética de Medicamentos$mkt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $mkt$Curso de Publicidad y Promoción Ética de Medicamentos$mkt$, $mkt$Las reglas de juego antes de producir una sola pieza: qué se puede anunciar al público, qué exige la promoción a profesionales, cómo se manejan muestras, eventos y transferencias de valor, y cómo se revisa una campaña digital con los criterios de la OMS y la norma colombiana.$mkt$,
          $mkt$<p>Las reglas de juego antes de producir una sola pieza: qué se puede anunciar al público, qué exige la promoción a profesionales, cómo se manejan muestras, eventos y transferencias de valor, y cómo se revisa una campaña digital con los criterios de la OMS y la norma colombiana.</p><h2>Objetivo</h2><p>Que el participante revise una pieza o una campaña de promoción de medicamentos con los criterios éticos de la OMS, los códigos de la industria y la norma sanitaria colombiana, y decida qué se puede publicar, qué se corrige y qué no se hace.</p><h2>Para quién es</h2><p>Químicos farmacéuticos, regentes de farmacia, visitadores médicos, gerentes y asistentes de producto, equipos de trade marketing y de comunicación de laboratorios, droguerías y distribuidoras, y estudiantes de últimos semestres que quieren trabajar en el área comercial del sector farmacéutico.</p><h2>Cómo está organizado</h2><p>Cuatro unidades de tres clases (6 horas). Cada clase abre con un caso, enseña con lectura citada, imágenes de artículos científicos, diagramas y tablas, y cierra con un ejemplo resuelto, una práctica con pistas, un caso para decidir y tarjetas de repaso. La última clase es el proyecto final.</p><h2>Temario</h2><ul><li><strong>Unidad 1. Promoción, publicidad e información: las reglas de juego</strong>: por qué se regula la promoción de medicamentos; Los criterios éticos de la OMS y los códigos de la industria; Qué medicamentos se pueden anunciar al público en Colombia.</li><li><strong>Unidad 2. Publicidad de venta libre al público</strong>: Qué debe decir y qué no puede decir un anuncio de venta libre; Revisión de piezas: afirmaciones, advertencias y evidencia; Productos frontera: suplementos, fitoterapéuticos y cosméticos.</li><li><strong>Unidad 3. Promoción dirigida a profesionales</strong>: Material promocional para profesionales: exactitud y referencias; Muestras médicas, obsequios, eventos y patrocinio; Transferencias de valor y conflictos de interés.</li><li><strong>Unidad 4. Canales digitales, vigilancia y cumplimiento</strong>: Redes sociales, influenciadores y publicidad digital de medicamentos; Vigilancia, quejas y sanciones: cómo actúa la autoridad; Proyecto final: auditoría de cumplimiento de una campaña.</li></ul><h2>Parte de una ruta</h2><p>Es uno de los cinco cursos con los que abre la Escuela de Marketing y Comunicación Farmacéutica de Edvanta: Fundamentos, Publicidad y Promoción Ética, Visita Médica, Marketing Digital y Marketing en Droguerías. Se pueden tomar por separado; el orden sugerido empieza por Fundamentos.</p>$mkt$,
          $mkt$Marketing farmacéutico$mkt$, $mkt$Marketing Farmacéutico$mkt$, 'intermedio', ARRAY[$mkt$Publicidad de medicamentos$mkt$, $mkt$Promoción ética$mkt$, $mkt$INVIMA$mkt$, $mkt$Criterios éticos de la OMS$mkt$, $mkt$Cumplimiento$mkt$]::text[],
          $mkt$Que el participante revise una pieza o una campaña de promoción de medicamentos con los criterios éticos de la OMS, los códigos de la industria y la norma sanitaria colombiana, y decida qué se puede publicar, qué se corrige y qué no se hace.$mkt$,
          ARRAY[$mkt$Distinguir información científica, promoción a profesionales y publicidad al público.$mkt$, $mkt$Aplicar los criterios éticos de la OMS y los códigos de la industria a un caso real.$mkt$, $mkt$Decidir si un medicamento se puede anunciar al público y con qué condiciones.$mkt$, $mkt$Revisar afirmaciones, advertencias y referencias de una pieza promocional.$mkt$, $mkt$Reconocer los riesgos de cumplimiento de muestras, eventos, redes sociales e influenciadores.$mkt$]::text[],
          $mkt$Químicos farmacéuticos, regentes de farmacia, visitadores médicos, gerentes y asistentes de producto, equipos de trade marketing y de comunicación de laboratorios, droguerías y distribuidoras, y estudiantes de últimos semestres que quieren trabajar en el área comercial del sector farmacéutico.$mkt$,
          360, 'Edvanta', 'borrador', 'asincronica', NULL, 'profesionales', 60000)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 1. Promoción, publicidad e información: las reglas de juego$mkt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Introducción al curso: por qué se regula la promoción de medicamentos$mkt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Explicar con ejemplos documentados qué daño puede causar una promoción engañosa y por qué existe la regulación.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> explicar con ejemplos documentados qué daño puede causar una promoción engañosa y por qué existe la regulación.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Los criterios éticos de la OMS y los códigos de la industria$mkt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Aplicar los criterios éticos de la OMS y un código de la industria a una práctica promocional concreta.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> aplicar los criterios éticos de la OMS y un código de la industria a una práctica promocional concreta.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Qué medicamentos se pueden anunciar al público en Colombia$mkt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Decidir, con la norma colombiana, si un producto puede anunciarse al público y qué requisitos debe cumplir el anuncio.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> decidir, con la norma colombiana, si un producto puede anunciarse al público y qué requisitos debe cumplir el anuncio.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 2. Publicidad de venta libre al público$mkt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Qué debe decir y qué no puede decir un anuncio de venta libre$mkt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Identificar las afirmaciones prohibidas y las advertencias obligatorias de un anuncio al público.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> identificar las afirmaciones prohibidas y las advertencias obligatorias de un anuncio al público.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Revisión de piezas: afirmaciones, advertencias y evidencia$mkt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Revisar una pieza con una lista de verificación y documentar cada corrección.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> revisar una pieza con una lista de verificación y documentar cada corrección.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Productos frontera: suplementos, fitoterapéuticos y cosméticos$mkt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Reconocer cuándo una pieza de un producto que no es medicamento hace afirmaciones de medicamento.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> reconocer cuándo una pieza de un producto que no es medicamento hace afirmaciones de medicamento.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 3. Promoción dirigida a profesionales$mkt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Material promocional para profesionales: exactitud y referencias$mkt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Comprobar que cada afirmación de un material para profesionales coincide con su fuente.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> comprobar que cada afirmación de un material para profesionales coincide con su fuente.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Muestras médicas, obsequios, eventos y patrocinio$mkt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Decidir qué obsequios, muestras y patrocinios son aceptables y cómo se documentan.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> decidir qué obsequios, muestras y patrocinios son aceptables y cómo se documentan.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Transferencias de valor y conflictos de interés$mkt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Explicar qué es una transferencia de valor, por qué se reporta y cómo se maneja un conflicto de interés.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> explicar qué es una transferencia de valor, por qué se reporta y cómo se maneja un conflicto de interés.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 4. Canales digitales, vigilancia y cumplimiento$mkt$, 3)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Redes sociales, influenciadores y publicidad digital de medicamentos$mkt$, 'Unidad 4 · Clase 4.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Evaluar el riesgo regulatorio de una publicación en redes sociales o de un acuerdo con un influenciador.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> evaluar el riesgo regulatorio de una publicación en redes sociales o de un acuerdo con un influenciador.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Vigilancia, quejas y sanciones: cómo actúa la autoridad$mkt$, 'Unidad 4 · Clase 4.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Describir cómo se vigila la publicidad y qué hacer ante un requerimiento de la autoridad.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> describir cómo se vigila la publicidad y qué hacer ante un requerimiento de la autoridad.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Proyecto final: auditoría de cumplimiento de una campaña$mkt$, 'Unidad 4 · Clase 4.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Auditar una campaña completa y entregar un informe con hallazgos y correcciones.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> auditar una campaña completa y entregar un informe con hallazgos y correcciones.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
END $mk02$;

-- ─── Curso de Visita Médica y Comunicación Basada en Evidencia ───
DO $mk03$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $mkt$Curso de Visita Médica y Comunicación Basada en Evidencia$mkt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $mkt$Curso de Visita Médica y Comunicación Basada en Evidencia$mkt$, $mkt$El canal cara a cara con el profesional de la salud: qué espera el médico de una visita, qué muestra la investigación sobre su influencia, cómo leer y explicar un ensayo clínico sin exagerar, y cómo preparar, conducir y dar seguimiento a una conversación profesional.$mkt$,
          $mkt$<p>El canal cara a cara con el profesional de la salud: qué espera el médico de una visita, qué muestra la investigación sobre su influencia, cómo leer y explicar un ensayo clínico sin exagerar, y cómo preparar, conducir y dar seguimiento a una conversación profesional.</p><h2>Objetivo</h2><p>Que el participante prepare y conduzca una visita médica centrada en las necesidades del profesional, explique la evidencia de un producto con cifras absolutas y límites claros, y registre un seguimiento útil y ético.</p><h2>Para quién es</h2><p>Químicos farmacéuticos, regentes de farmacia, visitadores médicos, gerentes y asistentes de producto, equipos de trade marketing y de comunicación de laboratorios, droguerías y distribuidoras, y estudiantes de últimos semestres que quieren trabajar en el área comercial del sector farmacéutico.</p><h2>Cómo está organizado</h2><p>Cuatro unidades de tres clases (6 horas). Cada clase abre con un caso, enseña con lectura citada, imágenes de artículos científicos, diagramas y tablas, y cierra con un ejemplo resuelto, una práctica con pistas, un caso para decidir y tarjetas de repaso. La última clase es el proyecto final.</p><h2>Temario</h2><ul><li><strong>Unidad 1. La visita médica y su influencia</strong>: qué es la visita médica y cómo ha cambiado; Cómo influye la visita médica en la prescripción: lo que muestra la investigación; Qué valora el médico de una visita: información, tiempo y confianza.</li><li><strong>Unidad 2. Entender la evidencia que se comunica</strong>: Leer un ensayo clínico para explicarlo: población, comparador y resultado; Riesgo relativo, riesgo absoluto y número necesario a tratar; Seguridad y farmacovigilancia en la conversación con el médico.</li><li><strong>Unidad 3. La conversación profesional</strong>: Preparar la visita: objetivo, perfil y mensaje clave; Preguntar, escuchar y responder objeciones con evidencia; Visual aids y materiales: cómo apoyan sin reemplazar la conversación.</li><li><strong>Unidad 4. Seguimiento, territorio y omnicanalidad</strong>: Planificación del territorio y frecuencia de visita; Visita remota y omnicanalidad; Proyecto final: preparar y simular una visita completa.</li></ul><h2>Parte de una ruta</h2><p>Es uno de los cinco cursos con los que abre la Escuela de Marketing y Comunicación Farmacéutica de Edvanta: Fundamentos, Publicidad y Promoción Ética, Visita Médica, Marketing Digital y Marketing en Droguerías. Se pueden tomar por separado; el orden sugerido empieza por Fundamentos.</p>$mkt$,
          $mkt$Marketing farmacéutico$mkt$, $mkt$Marketing Farmacéutico$mkt$, 'intermedio', ARRAY[$mkt$Visita médica$mkt$, $mkt$Visitador médico$mkt$, $mkt$Comunicación basada en evidencia$mkt$, $mkt$Lectura de ensayos clínicos$mkt$, $mkt$Ventas farmacéuticas$mkt$]::text[],
          $mkt$Que el participante prepare y conduzca una visita médica centrada en las necesidades del profesional, explique la evidencia de un producto con cifras absolutas y límites claros, y registre un seguimiento útil y ético.$mkt$,
          ARRAY[$mkt$Describir qué es hoy la visita médica y qué espera de ella el profesional de la salud.$mkt$, $mkt$Interpretar lo que muestra la investigación sobre la influencia de la visita en la prescripción.$mkt$, $mkt$Explicar un ensayo clínico con riesgo absoluto, número necesario a tratar y límites.$mkt$, $mkt$Preparar una visita con objetivo, perfil del profesional y mensaje clave.$mkt$, $mkt$Responder objeciones con evidencia y registrar compromisos de seguimiento.$mkt$]::text[],
          $mkt$Químicos farmacéuticos, regentes de farmacia, visitadores médicos, gerentes y asistentes de producto, equipos de trade marketing y de comunicación de laboratorios, droguerías y distribuidoras, y estudiantes de últimos semestres que quieren trabajar en el área comercial del sector farmacéutico.$mkt$,
          360, 'Edvanta', 'borrador', 'asincronica', NULL, 'profesionales', 60000)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 1. La visita médica y su influencia$mkt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Introducción al curso: qué es la visita médica y cómo ha cambiado$mkt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Describir la función de la visita médica, sus formatos actuales y lo que ha cambiado en su relación con el profesional.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> describir la función de la visita médica, sus formatos actuales y lo que ha cambiado en su relación con el profesional.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Cómo influye la visita médica en la prescripción: lo que muestra la investigación$mkt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Interpretar los estudios sobre la influencia de la visita en la cantidad, la calidad y el costo de la prescripción.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> interpretar los estudios sobre la influencia de la visita en la cantidad, la calidad y el costo de la prescripción.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Qué valora el médico de una visita: información, tiempo y confianza$mkt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Planear una visita a partir de lo que el profesional dice valorar y de lo que le hace perder la confianza.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> planear una visita a partir de lo que el profesional dice valorar y de lo que le hace perder la confianza.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 2. Entender la evidencia que se comunica$mkt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Leer un ensayo clínico para explicarlo: población, comparador y resultado$mkt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Extraer de un ensayo la población, el comparador, el resultado principal y sus límites.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> extraer de un ensayo la población, el comparador, el resultado principal y sus límites.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Riesgo relativo, riesgo absoluto y número necesario a tratar$mkt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Calcular y explicar riesgo absoluto y número necesario a tratar a partir de un ensayo.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> calcular y explicar riesgo absoluto y número necesario a tratar a partir de un ensayo.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Seguridad y farmacovigilancia en la conversación con el médico$mkt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Presentar el perfil de seguridad de un producto y recibir un reporte de evento adverso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> presentar el perfil de seguridad de un producto y recibir un reporte de evento adverso.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 3. La conversación profesional$mkt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Preparar la visita: objetivo, perfil y mensaje clave$mkt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Preparar una visita con un objetivo medible, el perfil del profesional y un mensaje clave respaldado.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> preparar una visita con un objetivo medible, el perfil del profesional y un mensaje clave respaldado.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Preguntar, escuchar y responder objeciones con evidencia$mkt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Responder una objeción frecuente con una pregunta, un dato y una fuente.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> responder una objeción frecuente con una pregunta, un dato y una fuente.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Visual aids y materiales: cómo apoyan sin reemplazar la conversación$mkt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Usar un material de apoyo para aclarar una idea sin leerlo ni exagerarlo.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> usar un material de apoyo para aclarar una idea sin leerlo ni exagerarlo.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 4. Seguimiento, territorio y omnicanalidad$mkt$, 3)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Planificación del territorio y frecuencia de visita$mkt$, 'Unidad 4 · Clase 4.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Priorizar un territorio con criterios explícitos y planear una frecuencia razonable.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> priorizar un territorio con criterios explícitos y planear una frecuencia razonable.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Visita remota y omnicanalidad$mkt$, 'Unidad 4 · Clase 4.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Combinar visita presencial, remota y canales digitales sin saturar al profesional.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> combinar visita presencial, remota y canales digitales sin saturar al profesional.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Proyecto final: preparar y simular una visita completa$mkt$, 'Unidad 4 · Clase 4.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Preparar, simular y autoevaluar una visita completa con su registro de seguimiento.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> preparar, simular y autoevaluar una visita completa con su registro de seguimiento.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
END $mk03$;

-- ─── Curso de Marketing Digital Farmacéutico ───
DO $mk04$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $mkt$Curso de Marketing Digital Farmacéutico$mkt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $mkt$Curso de Marketing Digital Farmacéutico$mkt$, $mkt$El canal donde hoy se informan pacientes y profesionales: cómo buscan información de salud, cómo se reconoce y se combate la desinformación, qué exige la ley colombiana sobre datos de salud, y cómo se planean contenidos, redes, comunidades e inteligencia artificial con medición honesta.$mkt$,
          $mkt$<p>El canal donde hoy se informan pacientes y profesionales: cómo buscan información de salud, cómo se reconoce y se combate la desinformación, qué exige la ley colombiana sobre datos de salud, y cómo se planean contenidos, redes, comunidades e inteligencia artificial con medición honesta.</p><h2>Objetivo</h2><p>Que el participante planee una estrategia digital para un producto o servicio de salud que eduque con información confiable, proteja los datos de las personas y se mida con indicadores que reflejen resultados reales.</p><h2>Para quién es</h2><p>Químicos farmacéuticos, regentes de farmacia, visitadores médicos, gerentes y asistentes de producto, equipos de trade marketing y de comunicación de laboratorios, droguerías y distribuidoras, y estudiantes de últimos semestres que quieren trabajar en el área comercial del sector farmacéutico.</p><h2>Cómo está organizado</h2><p>Cuatro unidades de tres clases (6 horas). Cada clase abre con un caso, enseña con lectura citada, imágenes de artículos científicos, diagramas y tablas, y cierra con un ejemplo resuelto, una práctica con pistas, un caso para decidir y tarjetas de repaso. La última clase es el proyecto final.</p><h2>Temario</h2><ul><li><strong>Unidad 1. Salud en internet: cómo buscan y qué encuentran</strong>: cómo buscan información de salud pacientes y profesionales; Calidad de la información de salud en internet y desinformación; Datos de salud y privacidad: lo que exige la ley colombiana.</li><li><strong>Unidad 2. Contenido y posicionamiento</strong>: Estrategia de contenidos educativos en salud; SEO para salud: responder bien lo que la gente pregunta; Lenguaje claro y accesibilidad en contenidos de salud.</li><li><strong>Unidad 3. Redes sociales y comunidad</strong>: Redes sociales en salud: qué funciona y qué riesgos trae; Influenciadores de salud y medicamentos: límites y transparencia; Comunidades de pacientes y programas de apoyo.</li><li><strong>Unidad 4. Inteligencia artificial, medición y proyecto</strong>: Inteligencia artificial en contenidos de salud: usos, riesgos y verificación; Analítica digital y canales propios: métricas que importan; Proyecto final: plan digital para un programa de educación en salud.</li></ul><h2>Parte de una ruta</h2><p>Es uno de los cinco cursos con los que abre la Escuela de Marketing y Comunicación Farmacéutica de Edvanta: Fundamentos, Publicidad y Promoción Ética, Visita Médica, Marketing Digital y Marketing en Droguerías. Se pueden tomar por separado; el orden sugerido empieza por Fundamentos.</p>$mkt$,
          $mkt$Marketing farmacéutico$mkt$, $mkt$Marketing Farmacéutico$mkt$, 'intermedio', ARRAY[$mkt$Marketing digital farmacéutico$mkt$, $mkt$Contenidos de salud$mkt$, $mkt$Redes sociales$mkt$, $mkt$Datos personales$mkt$, $mkt$Ley 1581 de 2012$mkt$]::text[],
          $mkt$Que el participante planee una estrategia digital para un producto o servicio de salud que eduque con información confiable, proteja los datos de las personas y se mida con indicadores que reflejen resultados reales.$mkt$,
          ARRAY[$mkt$Describir cómo buscan y evalúan información de salud pacientes y profesionales.$mkt$, $mkt$Reconocer la desinformación en salud y aplicar criterios de calidad a un contenido.$mkt$, $mkt$Aplicar las reglas colombianas de protección de datos a un proyecto digital de salud.$mkt$, $mkt$Planear contenidos, redes y comunidades con límites claros frente a la publicidad.$mkt$, $mkt$Elegir métricas digitales que muestren resultados y no solo alcance.$mkt$]::text[],
          $mkt$Químicos farmacéuticos, regentes de farmacia, visitadores médicos, gerentes y asistentes de producto, equipos de trade marketing y de comunicación de laboratorios, droguerías y distribuidoras, y estudiantes de últimos semestres que quieren trabajar en el área comercial del sector farmacéutico.$mkt$,
          360, 'Edvanta', 'borrador', 'asincronica', NULL, 'profesionales', 60000)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 1. Salud en internet: cómo buscan y qué encuentran$mkt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Introducción al curso: cómo buscan información de salud pacientes y profesionales$mkt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Describir con datos cómo buscan información de salud pacientes y profesionales, y qué hacen con lo que encuentran.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> describir con datos cómo buscan información de salud pacientes y profesionales, y qué hacen con lo que encuentran.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Calidad de la información de salud en internet y desinformación$mkt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Evaluar la calidad de un contenido de salud con criterios explícitos y reconocer señales de desinformación.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> evaluar la calidad de un contenido de salud con criterios explícitos y reconocer señales de desinformación.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Datos de salud y privacidad: lo que exige la ley colombiana$mkt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Aplicar la Ley 1581 de 2012 a un formulario, una aplicación o una base de datos con información de salud.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> aplicar la Ley 1581 de 2012 a un formulario, una aplicación o una base de datos con información de salud.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 2. Contenido y posicionamiento$mkt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Estrategia de contenidos educativos en salud$mkt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Definir objetivo, público y secuencia de una serie de contenidos educativos.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> definir objetivo, público y secuencia de una serie de contenidos educativos.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$SEO para salud: responder bien lo que la gente pregunta$mkt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Planear una página que responda una búsqueda de salud con exactitud y autoridad.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> planear una página que responda una búsqueda de salud con exactitud y autoridad.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Lenguaje claro y accesibilidad en contenidos de salud$mkt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Reescribir un contenido de salud en lenguaje claro y con criterios de accesibilidad.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> reescribir un contenido de salud en lenguaje claro y con criterios de accesibilidad.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 3. Redes sociales y comunidad$mkt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Redes sociales en salud: qué funciona y qué riesgos trae$mkt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Elegir red, formato y tono para un objetivo de salud y anticipar sus riesgos.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> elegir red, formato y tono para un objetivo de salud y anticipar sus riesgos.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Influenciadores de salud y medicamentos: límites y transparencia$mkt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Evaluar un acuerdo con un influenciador con criterios de transparencia y norma sanitaria.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> evaluar un acuerdo con un influenciador con criterios de transparencia y norma sanitaria.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Comunidades de pacientes y programas de apoyo$mkt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Diseñar un programa de apoyo a pacientes que eduque sin promocionar.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> diseñar un programa de apoyo a pacientes que eduque sin promocionar.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 4. Inteligencia artificial, medición y proyecto$mkt$, 3)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Inteligencia artificial en contenidos de salud: usos, riesgos y verificación$mkt$, 'Unidad 4 · Clase 4.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Diseñar un flujo de trabajo con inteligencia artificial que incluya verificación y aprobación humana.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> diseñar un flujo de trabajo con inteligencia artificial que incluya verificación y aprobación humana.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Analítica digital y canales propios: métricas que importan$mkt$, 'Unidad 4 · Clase 4.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Construir un tablero con métricas de resultado para un canal propio.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> construir un tablero con métricas de resultado para un canal propio.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Proyecto final: plan digital para un programa de educación en salud$mkt$, 'Unidad 4 · Clase 4.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Presentar un plan digital completo, con revisión de datos personales y de norma sanitaria.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> presentar un plan digital completo, con revisión de datos personales y de norma sanitaria.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
END $mk04$;

-- ─── Curso de Marketing en Droguerías y Farmacias ───
DO $mk05$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $mkt$Curso de Marketing en Droguerías y Farmacias$mkt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $mkt$Curso de Marketing en Droguerías y Farmacias$mkt$, $mkt$El mostrador, donde se decide la compra: cómo elige el comprador en la farmacia, qué papel tiene el consejo farmacéutico frente a la automedicación, cómo se gestionan categorías, surtido, precio y exhibición, y cómo crecer con servicios, domicilios y alianzas sin perder la confianza del paciente.$mkt$,
          $mkt$<p>El mostrador, donde se decide la compra: cómo elige el comprador en la farmacia, qué papel tiene el consejo farmacéutico frente a la automedicación, cómo se gestionan categorías, surtido, precio y exhibición, y cómo crecer con servicios, domicilios y alianzas sin perder la confianza del paciente.</p><h2>Objetivo</h2><p>Que el participante analice cómo se decide la compra en una droguería y proponga un plan de categoría, exhibición y servicio que aumente las ventas sin poner en riesgo la seguridad del paciente ni las reglas del servicio farmacéutico.</p><h2>Para quién es</h2><p>Químicos farmacéuticos, regentes de farmacia, visitadores médicos, gerentes y asistentes de producto, equipos de trade marketing y de comunicación de laboratorios, droguerías y distribuidoras, y estudiantes de últimos semestres que quieren trabajar en el área comercial del sector farmacéutico.</p><h2>Cómo está organizado</h2><p>Cuatro unidades de tres clases (6 horas). Cada clase abre con un caso, enseña con lectura citada, imágenes de artículos científicos, diagramas y tablas, y cierra con un ejemplo resuelto, una práctica con pistas, un caso para decidir y tarjetas de repaso. La última clase es el proyecto final.</p><h2>Temario</h2><ul><li><strong>Unidad 1. La droguería como lugar de decisión</strong>: la droguería, el consejo y la venta en Colombia; Cómo decide el comprador en la farmacia; Automedicación responsable: el papel del consejo farmacéutico.</li><li><strong>Unidad 2. Categorías y surtido</strong>: Gestión por categorías en la droguería; Surtido, rotación e inventario; Precio, promociones y percepción de valor.</li><li><strong>Unidad 3. Exhibición y experiencia en el punto de venta</strong>: Exhibición y merchandising: lo que se ve y lo que se elige; Empaques, marcas paraguas y riesgo de confusión; Servicio, fidelización y servicios farmacéuticos.</li><li><strong>Unidad 4. Canales, alianzas y resultados</strong>: Domicilios, venta en línea y droguerías digitales; Alianzas con laboratorios y cadenas: negociación y transparencia; Proyecto final: plan de categoría para una droguería de barrio.</li></ul><h2>Parte de una ruta</h2><p>Es uno de los cinco cursos con los que abre la Escuela de Marketing y Comunicación Farmacéutica de Edvanta: Fundamentos, Publicidad y Promoción Ética, Visita Médica, Marketing Digital y Marketing en Droguerías. Se pueden tomar por separado; el orden sugerido empieza por Fundamentos.</p>$mkt$,
          $mkt$Marketing farmacéutico$mkt$, $mkt$Marketing Farmacéutico$mkt$, 'basico', ARRAY[$mkt$Droguerías$mkt$, $mkt$Trade marketing$mkt$, $mkt$Gestión por categorías$mkt$, $mkt$Automedicación responsable$mkt$, $mkt$Servicio farmacéutico$mkt$]::text[],
          $mkt$Que el participante analice cómo se decide la compra en una droguería y proponga un plan de categoría, exhibición y servicio que aumente las ventas sin poner en riesgo la seguridad del paciente ni las reglas del servicio farmacéutico.$mkt$,
          ARRAY[$mkt$Explicar cómo decide el comprador en la farmacia y qué influye en esa decisión.$mkt$, $mkt$Aplicar el consejo farmacéutico a una consulta de automedicación.$mkt$, $mkt$Gestionar una categoría con criterios de surtido, rotación y precio.$mkt$, $mkt$Diseñar una exhibición que ayude a elegir sin inducir errores de medicación.$mkt$, $mkt$Proponer servicios y canales que fidelicen con transparencia.$mkt$]::text[],
          $mkt$Químicos farmacéuticos, regentes de farmacia, visitadores médicos, gerentes y asistentes de producto, equipos de trade marketing y de comunicación de laboratorios, droguerías y distribuidoras, y estudiantes de últimos semestres que quieren trabajar en el área comercial del sector farmacéutico.$mkt$,
          360, 'Edvanta', 'borrador', 'asincronica', NULL, 'profesionales', 60000)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 1. La droguería como lugar de decisión$mkt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Introducción al curso: la droguería, el consejo y la venta en Colombia$mkt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Describir la droguería colombiana como establecimiento de salud y como negocio, y las tensiones entre ambos papeles.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> describir la droguería colombiana como establecimiento de salud y como negocio, y las tensiones entre ambos papeles.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Cómo decide el comprador en la farmacia$mkt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Explicar qué influye en la elección de un producto en la farmacia: recomendación, marca, precio y exhibición.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> explicar qué influye en la elección de un producto en la farmacia: recomendación, marca, precio y exhibición.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Automedicación responsable: el papel del consejo farmacéutico$mkt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Atender una consulta de automedicación con preguntas, criterios de remisión y consejo.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> atender una consulta de automedicación con preguntas, criterios de remisión y consejo.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 2. Categorías y surtido$mkt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Gestión por categorías en la droguería$mkt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Definir una categoría, su papel y su estrategia dentro de la droguería.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> definir una categoría, su papel y su estrategia dentro de la droguería.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Surtido, rotación e inventario$mkt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Decidir qué referencias conservar con datos de rotación y de necesidad de los pacientes.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> decidir qué referencias conservar con datos de rotación y de necesidad de los pacientes.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Precio, promociones y percepción de valor$mkt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Evaluar una promoción por su efecto en las ventas, el margen y el uso de medicamentos.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> evaluar una promoción por su efecto en las ventas, el margen y el uso de medicamentos.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 3. Exhibición y experiencia en el punto de venta$mkt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Exhibición y merchandising: lo que se ve y lo que se elige$mkt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Ordenar una góndola con criterios de visibilidad, seguridad y facilidad de elección.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> ordenar una góndola con criterios de visibilidad, seguridad y facilidad de elección.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Empaques, marcas paraguas y riesgo de confusión$mkt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Detectar empaques y marcas que pueden llevar a un error de medicación.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> detectar empaques y marcas que pueden llevar a un error de medicación.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Servicio, fidelización y servicios farmacéuticos$mkt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Diseñar un servicio que fidelice al paciente y aporte valor sanitario.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> diseñar un servicio que fidelice al paciente y aporte valor sanitario.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $mkt$Unidad 4. Canales, alianzas y resultados$mkt$, 3)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Domicilios, venta en línea y droguerías digitales$mkt$, 'Unidad 4 · Clase 4.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Evaluar los requisitos y riesgos de vender medicamentos a domicilio y en línea.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> evaluar los requisitos y riesgos de vender medicamentos a domicilio y en línea.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Alianzas con laboratorios y cadenas: negociación y transparencia$mkt$, 'Unidad 4 · Clase 4.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Negociar una alianza comercial con condiciones claras y sin conflictos de interés.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> negociar una alianza comercial con condiciones claras y sin conflictos de interés.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $mkt$Proyecto final: plan de categoría para una droguería de barrio$mkt$, 'Unidad 4 · Clase 4.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $mkj${"tone":"info","title":"En esta clase","html":"<p>Presentar un plan de categoría con surtido, exhibición, precio y servicio para una droguería real.</p>"}$mkj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $mkj${"html":"<p><strong>Al terminar podrás:</strong> presentar un plan de categoría con surtido, exhibición, precio y servicio para una droguería real.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$mkj$::jsonb);
END $mk05$;
