-- ============================================================
--  277_cursos_de_producto.sql — Cursos por producto: visitadores médicos y pacientes
--
--  Generado por scripts/generar-cursos-de-producto.mjs a partir de
--  scripts/datos/cursos-de-producto.mjs. No editar a mano.
--
--  Dos cursos por cada producto de la carpeta «Lanzamiento de productos»
--  (docs/cursos-de-producto/DISENO.md):
--    · Liraglutida: «Curso de liraglutida para visitadores médicos» y «Curso de liraglutida para pacientes»
--    · Lidocaína en parche al 5 %: «Curso de lidocaína en parche para visitadores médicos» y «Curso de lidocaína en parche para pacientes»
--    · Metoprolol succinato de liberación prolongada: «Curso de metoprolol para visitadores médicos» y «Curso de metoprolol para pacientes»
--    · Vitamina D3 (colecalciferol): «Curso de vitamina D para visitadores médicos» y «Curso de vitamina D para pacientes»
--    · Dapoxetina: «Curso de dapoxetina para visitadores médicos» y «Curso de dapoxetina para pacientes»
--    · Bexaroteno: «Curso de bexaroteno para visitadores médicos» y «Curso de bexaroteno para pacientes»
--    · Pidotimod: «Curso de pidotimod para visitadores médicos» y «Curso de pidotimod para pacientes»
--    · Interferón alfa-2b en solución oftálmica: «Curso de interferón alfa-2b en colirio para visitadores médicos» y «Curso de interferón alfa-2b en colirio para pacientes»
--    · Cosméticos: «Curso de cosméticos para visitadores médicos» y «Curso de uso seguro de cosméticos para pacientes»
--
--  Visitadores médicos: 4 unidades, 12 clases, 360 minutos; público
--  profesionales, área «Visita Médica por Producto», certificado de COP 60.000.
--  Pacientes: 3 unidades, 9 clases, 180 minutos; público pacientes,
--  área «Mi Tratamiento», gratis.
--
--  Todos en BORRADOR y sin portada. Cada clase lleva por ahora su objetivo
--  como adelanto; las clases escritas con la plantilla
--  (docs/PLANTILLA-CLASE.md) llegan en sus propias migraciones y
--  reemplazan ese adelanto. Idempotente: si un curso ya existe, no lo toca.
-- ============================================================

-- ─── Curso de liraglutida para visitadores médicos ───
DO $pr01$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $prt$Curso de liraglutida para visitadores médicos$prt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $prt$Curso de liraglutida para visitadores médicos$prt$, $prt$Formación científica para presentar la liraglutida con rigor: diabetes tipo 2 y obesidad, el sistema de las incretinas, la farmacología de la molécula, sus dos esquemas de dosis, la evidencia cardiovascular y de peso, la seguridad y la comunicación responsable con el médico.$prt$,
          $prt$<p>Formación científica para presentar la liraglutida con rigor: diabetes tipo 2 y obesidad, el sistema de las incretinas, la farmacología de la molécula, sus dos esquemas de dosis, la evidencia cardiovascular y de peso, la seguridad y la comunicación responsable con el médico.</p><h2>Objetivo</h2><p>Que el visitador médico explique la liraglutida con evidencia actual: para qué está indicada, cómo actúa, cómo se dosifica en diabetes tipo 2 y en manejo del peso, qué muestran sus estudios y qué riesgos vigilar, sin salir de la indicación aprobada.</p><h2>Para quién es</h2><p>Visitadores médicos y representantes de ventas farmacéuticas que presentan la liraglutida a endocrinólogos, internistas, médicos generales y químicos farmacéuticos, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.</p><h2>Cómo está organizado</h2><p>Cuatro unidades de tres clases (6 horas). Cada clase abre con un caso, enseña con lectura citada en norma Vancouver con fuentes de los últimos cinco años, figuras de artículos científicos, diagramas y tablas, y cierra con un ejemplo resuelto, una práctica con pistas, un caso para decidir y un repaso. La última clase es un proyecto final: un plan de visita revisado contra la norma.</p><h2>Temario</h2><ul><li><strong>Unidad 1. Diabetes tipo 2, obesidad y riesgo cardiovascular</strong>: por qué la liraglutida exige un visitador bien formado; Diabetes tipo 2 y obesidad: la carga que ve el médico; El efecto incretina y el receptor de GLP-1.</li><li><strong>Unidad 2. La molécula y su uso</strong>: Farmacología de la liraglutida: de la molécula al efecto; Dos indicaciones, dos esquemas: posología y titulación; La pluma, la cadena de frío y la técnica de inyección.</li><li><strong>Unidad 3. Evidencia y seguridad</strong>: La evidencia cardiovascular de la liraglutida; La evidencia en el manejo del peso; Seguridad, contraindicaciones y farmacovigilancia.</li><li><strong>Unidad 4. Comunicación responsable con el profesional de la salud</strong>: Biosimilares y comparabilidad: qué significa para la liraglutida; Lo que se puede decir: indicaciones aprobadas, preguntas frecuentes y límites; Proyecto final: plan de visita basado en evidencia para la liraglutida.</li></ul><h2>Para instituciones</h2><p>Laboratorios, distribuidoras y operadores logísticos pueden asignar este curso a toda su fuerza de visita desde el aula de Edvanta y seguir el avance de cada persona. El curso trata la molécula con su denominación común; el material de marca de cada laboratorio se dicta en un curso de empresa dentro del aula.</p><h2>Curso hermano para pacientes</h2><p>Curso de liraglutida para pacientes: la misma molécula explicada a quien la usa, en lenguaje sencillo, dentro de Edvanta Contigo.</p>$prt$,
          $prt$Visita médica por producto$prt$, $prt$Visita Médica por Producto$prt$, 'intermedio', ARRAY[$prt$Liraglutida$prt$, $prt$Agonistas del receptor de GLP-1$prt$, $prt$Diabetes tipo 2$prt$, $prt$Obesidad$prt$, $prt$Visita médica$prt$]::text[],
          $prt$Que el visitador médico explique la liraglutida con evidencia actual: para qué está indicada, cómo actúa, cómo se dosifica en diabetes tipo 2 y en manejo del peso, qué muestran sus estudios y qué riesgos vigilar, sin salir de la indicación aprobada.$prt$,
          ARRAY[$prt$Describir la carga de la diabetes tipo 2 y de la obesidad y el papel del receptor de GLP-1.$prt$, $prt$Explicar la farmacología de la liraglutida y sus dos esquemas de dosis sin confundirlos.$prt$, $prt$Interpretar la evidencia cardiovascular y de peso con sus alcances y límites.$prt$, $prt$Reconocer contraindicaciones, advertencias y cómo se reporta un evento adverso.$prt$, $prt$Preparar una visita médica con mensajes sostenidos en evidencia y dentro de la norma.$prt$]::text[],
          $prt$Visitadores médicos y representantes de ventas farmacéuticas que presentan la liraglutida a endocrinólogos, internistas, médicos generales y químicos farmacéuticos, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.$prt$,
          360, 'Edvanta', 'borrador', 'asincronica', NULL, 'profesionales', 60000)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 1. Diabetes tipo 2, obesidad y riesgo cardiovascular$prt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Introducción al curso: por qué la liraglutida exige un visitador bien formado$prt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar qué problemas de salud trata la liraglutida y qué responsabilidad tiene quien la presenta a un profesional.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar qué problemas de salud trata la liraglutida y qué responsabilidad tiene quien la presenta a un profesional.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Diabetes tipo 2 y obesidad: la carga que ve el médico$prt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Describir con cifras recientes la carga de la diabetes tipo 2 y de la obesidad en Colombia y en las Américas.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> describir con cifras recientes la carga de la diabetes tipo 2 y de la obesidad en Colombia y en las Américas.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$El efecto incretina y el receptor de GLP-1$prt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar el efecto incretina, por qué está disminuido en la diabetes tipo 2 y qué hace el GLP-1 en cada órgano.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar el efecto incretina, por qué está disminuido en la diabetes tipo 2 y qué hace el GLP-1 en cada órgano.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 2. La molécula y su uso$prt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Farmacología de la liraglutida: de la molécula al efecto$prt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar la estructura, el mecanismo y la farmacocinética que permiten una sola inyección al día.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar la estructura, el mecanismo y la farmacocinética que permiten una sola inyección al día.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Dos indicaciones, dos esquemas: posología y titulación$prt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Diferenciar los esquemas de dosis para diabetes tipo 2 y para manejo del peso y prevenir errores de medicación.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> diferenciar los esquemas de dosis para diabetes tipo 2 y para manejo del peso y prevenir errores de medicación.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La pluma, la cadena de frío y la técnica de inyección$prt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar la conservación, la técnica de inyección y la rotación de sitios que el paciente debe seguir.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar la conservación, la técnica de inyección y la rotación de sitios que el paciente debe seguir.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 3. Evidencia y seguridad$prt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La evidencia cardiovascular de la liraglutida$prt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Interpretar los resultados cardiovasculares de la liraglutida y lo que permiten afirmar sobre la muerte cardiovascular.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> interpretar los resultados cardiovasculares de la liraglutida y lo que permiten afirmar sobre la muerte cardiovascular.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La evidencia en el manejo del peso$prt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Interpretar los resultados de pérdida de peso y el criterio para continuar o suspender el tratamiento.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> interpretar los resultados de pérdida de peso y el criterio para continuar o suspender el tratamiento.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Seguridad, contraindicaciones y farmacovigilancia$prt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer contraindicaciones y advertencias y explicar cómo se reporta un evento adverso en Colombia.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer contraindicaciones y advertencias y explicar cómo se reporta un evento adverso en Colombia.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 4. Comunicación responsable con el profesional de la salud$prt$, 3)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Biosimilares y comparabilidad: qué significa para la liraglutida$prt$, 'Unidad 4 · Clase 4.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar qué es un biosimilar, cómo se evalúa en Colombia y por qué importa la trazabilidad del lote.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar qué es un biosimilar, cómo se evalúa en Colombia y por qué importa la trazabilidad del lote.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Lo que se puede decir: indicaciones aprobadas, preguntas frecuentes y límites$prt$, 'Unidad 4 · Clase 4.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Responder las preguntas frecuentes de un médico sin salir de la indicación aprobada ni prometer de más.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> responder las preguntas frecuentes de un médico sin salir de la indicación aprobada ni prometer de más.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Proyecto final: plan de visita basado en evidencia para la liraglutida$prt$, 'Unidad 4 · Clase 4.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
END $pr01$;

-- ─── Curso de liraglutida para pacientes ───
DO $pr02$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $prt$Curso de liraglutida para pacientes$prt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $prt$Curso de liraglutida para pacientes$prt$, $prt$Para quienes empiezan o ya usan liraglutida: qué hace en el cuerpo, cómo inyectarla bien, cómo guardar la pluma, qué efectos pueden aparecer, cuándo consultar por urgencias y cómo acompañar el tratamiento con hábitos y controles.$prt$,
          $prt$<p>Para quienes empiezan o ya usan liraglutida: qué hace en el cuerpo, cómo inyectarla bien, cómo guardar la pluma, qué efectos pueden aparecer, cuándo consultar por urgencias y cómo acompañar el tratamiento con hábitos y controles.</p><h2>Qué vas a lograr</h2><p>Que la persona use la liraglutida con seguridad: entienda para qué se la formularon, aplique la dosis correcta, reconozca los efectos esperados y las señales de alarma y llegue preparada a sus controles.</p><h2>Para quién es</h2><p>Personas a quienes su médico les formuló liraglutida para la diabetes tipo 2 o para el manejo del peso, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.</p><h2>Cómo está organizado</h2><p>Tres unidades de tres clases cortas (3 horas), escritas en lenguaje sencillo, con imágenes, preguntas de repaso y un plan personal al final. Todo lo que dice está respaldado por fuentes científicas recientes.</p><h2>Temario</h2><ul><li><strong>Unidad 1. Entender tu tratamiento</strong>: para qué te formularon liraglutida; Azúcar, apetito y peso: qué pasa en tu cuerpo; Cómo actúa la liraglutida.</li><li><strong>Unidad 2. Usar bien la pluma</strong>: Tu pluma paso a paso: dosis, aguja e inyección; Guardar y viajar con la pluma; Efectos que puedes sentir y señales de alarma.</li><li><strong>Unidad 3. Vivir con el tratamiento</strong>: Alimentación, actividad física e hidratación; Tus controles: qué medir y qué preguntar en la consulta; Mi plan personal con la liraglutida.</li></ul><h2>Importante</h2><p>Este curso es educativo. No diagnostica, no reemplaza la consulta y no cambia tu tratamiento: cualquier cambio de dosis lo decide tu médico. Si tienes un síntoma de alarma, acude a urgencias.</p>$prt$,
          $prt$Mi tratamiento$prt$, $prt$Mi Tratamiento$prt$, 'basico', ARRAY[$prt$Liraglutida$prt$, $prt$Diabetes tipo 2$prt$, $prt$Control del peso$prt$, $prt$Educación para pacientes$prt$]::text[],
          $prt$Que la persona use la liraglutida con seguridad: entienda para qué se la formularon, aplique la dosis correcta, reconozca los efectos esperados y las señales de alarma y llegue preparada a sus controles.$prt$,
          ARRAY[$prt$Explicar con palabras sencillas para qué sirve la liraglutida.$prt$, $prt$Aplicar la inyección con la técnica correcta y rotar los sitios.$prt$, $prt$Guardar la pluma en casa y de viaje.$prt$, $prt$Reconocer los efectos frecuentes y las señales de alarma.$prt$, $prt$Preparar la consulta de control con mediciones y preguntas.$prt$]::text[],
          $prt$Personas a quienes su médico les formuló liraglutida para la diabetes tipo 2 o para el manejo del peso, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.$prt$,
          180, 'Edvanta', 'borrador', 'asincronica', NULL, 'pacientes', NULL)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 1. Entender tu tratamiento$prt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Introducción al curso: para qué te formularon liraglutida$prt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Entender qué hace la liraglutida y qué espera lograr tu médico con ella.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> entender qué hace la liraglutida y qué espera lograr tu médico con ella.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Azúcar, apetito y peso: qué pasa en tu cuerpo$prt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar con palabras sencillas cómo se relacionan el azúcar en la sangre, el apetito y el peso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar con palabras sencillas cómo se relacionan el azúcar en la sangre, el apetito y el peso.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cómo actúa la liraglutida$prt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Entender cómo la liraglutida ayuda a controlar el azúcar y el apetito.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> entender cómo la liraglutida ayuda a controlar el azúcar y el apetito.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 2. Usar bien la pluma$prt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Tu pluma paso a paso: dosis, aguja e inyección$prt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Aplicar la dosis que te formularon con la técnica de inyección correcta y rotando los sitios.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> aplicar la dosis que te formularon con la técnica de inyección correcta y rotando los sitios.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Guardar y viajar con la pluma$prt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Conservar la pluma en la nevera y en uso, y llevarla de viaje sin dañarla.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> conservar la pluma en la nevera y en uso, y llevarla de viaje sin dañarla.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Efectos que puedes sentir y señales de alarma$prt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer los efectos frecuentes, cómo aliviarlos y cuándo consultar por urgencias.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer los efectos frecuentes, cómo aliviarlos y cuándo consultar por urgencias.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 3. Vivir con el tratamiento$prt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Alimentación, actividad física e hidratación$prt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Acompañar el tratamiento con hábitos que lo hacen funcionar mejor y evitan la deshidratación.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> acompañar el tratamiento con hábitos que lo hacen funcionar mejor y evitan la deshidratación.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Tus controles: qué medir y qué preguntar en la consulta$prt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Preparar la consulta de control con tus mediciones y tus preguntas.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> preparar la consulta de control con tus mediciones y tus preguntas.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Mi plan personal con la liraglutida$prt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Armar tu plan de tratamiento y seguimiento para los próximos meses.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> armar tu plan de tratamiento y seguimiento para los próximos meses.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
END $pr02$;

-- ─── Curso de lidocaína en parche para visitadores médicos ───
DO $pr03$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $prt$Curso de lidocaína en parche para visitadores médicos$prt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $prt$Curso de lidocaína en parche para visitadores médicos$prt$, $prt$Formación científica sobre el parche de lidocaína al 5 % para el dolor neuropático localizado: cómo se produce ese dolor, cómo actúa la lidocaína tópica, cómo se aplica el parche, qué muestra la evidencia, qué riesgos vigilar y cómo comunicarlo con rigor.$prt$,
          $prt$<p>Formación científica sobre el parche de lidocaína al 5 % para el dolor neuropático localizado: cómo se produce ese dolor, cómo actúa la lidocaína tópica, cómo se aplica el parche, qué muestra la evidencia, qué riesgos vigilar y cómo comunicarlo con rigor.</p><h2>Objetivo</h2><p>Que el visitador médico explique el parche de lidocaína al 5 % con evidencia actual: en qué dolor está indicado, cómo actúa, cómo se usa, qué muestran los estudios y qué precauciones tiene, sin salir de la indicación aprobada.</p><h2>Para quién es</h2><p>Visitadores médicos y representantes de ventas farmacéuticas que presentan el parche de lidocaína al 5 % a médicos del dolor, neurólogos, médicos generales, geriatras y químicos farmacéuticos, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.</p><h2>Cómo está organizado</h2><p>Cuatro unidades de tres clases (6 horas). Cada clase abre con un caso, enseña con lectura citada en norma Vancouver con fuentes de los últimos cinco años, figuras de artículos científicos, diagramas y tablas, y cierra con un ejemplo resuelto, una práctica con pistas, un caso para decidir y un repaso. La última clase es un proyecto final: un plan de visita revisado contra la norma.</p><h2>Temario</h2><ul><li><strong>Unidad 1. El dolor neuropático localizado</strong>: el dolor neuropático localizado y su tratamiento tópico; Cómo se produce el dolor neuropático periférico; Diagnóstico y guías de tratamiento del dolor neuropático.</li><li><strong>Unidad 2. El parche de lidocaína al 5 %</strong>: Farmacología de la lidocaína tópica; Cómo se usa el parche: aplicación, tiempos y número de parches; Absorción sistémica, interacciones y poblaciones especiales.</li><li><strong>Unidad 3. Evidencia y seguridad</strong>: La evidencia en neuralgia posherpética; La evidencia en otros dolores neuropáticos localizados; Seguridad local y sistémica, contraindicaciones y farmacovigilancia.</li><li><strong>Unidad 4. Comunicación responsable con el profesional de la salud</strong>: El lugar del parche frente a otros tratamientos del dolor neuropático; Preguntas frecuentes del médico y límites de la indicación; Proyecto final: plan de visita para el parche de lidocaína.</li></ul><h2>Para instituciones</h2><p>Laboratorios, distribuidoras y operadores logísticos pueden asignar este curso a toda su fuerza de visita desde el aula de Edvanta y seguir el avance de cada persona. El curso trata la molécula con su denominación común; el material de marca de cada laboratorio se dicta en un curso de empresa dentro del aula.</p><h2>Curso hermano para pacientes</h2><p>Curso de lidocaína en parche para pacientes: la misma molécula explicada a quien la usa, en lenguaje sencillo, dentro de Edvanta Contigo.</p>$prt$,
          $prt$Visita médica por producto$prt$, $prt$Visita Médica por Producto$prt$, 'intermedio', ARRAY[$prt$Lidocaína$prt$, $prt$Dolor neuropático$prt$, $prt$Neuralgia posherpética$prt$, $prt$Analgesia tópica$prt$, $prt$Visita médica$prt$]::text[],
          $prt$Que el visitador médico explique el parche de lidocaína al 5 % con evidencia actual: en qué dolor está indicado, cómo actúa, cómo se usa, qué muestran los estudios y qué precauciones tiene, sin salir de la indicación aprobada.$prt$,
          ARRAY[$prt$Explicar qué es el dolor neuropático localizado y cómo se diagnostica.$prt$, $prt$Describir el mecanismo de la lidocaína tópica y su baja absorción sistémica.$prt$, $prt$Explicar la forma correcta de aplicación, los tiempos y el número de parches.$prt$, $prt$Interpretar la evidencia en neuralgia posherpética y en otros dolores neuropáticos.$prt$, $prt$Preparar una visita médica con mensajes sostenidos en evidencia y dentro de la norma.$prt$]::text[],
          $prt$Visitadores médicos y representantes de ventas farmacéuticas que presentan el parche de lidocaína al 5 % a médicos del dolor, neurólogos, médicos generales, geriatras y químicos farmacéuticos, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.$prt$,
          360, 'Edvanta', 'borrador', 'asincronica', NULL, 'profesionales', 60000)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 1. El dolor neuropático localizado$prt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Introducción al curso: el dolor neuropático localizado y su tratamiento tópico$prt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar qué distingue al dolor neuropático localizado y por qué tiene sentido tratarlo en la piel.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar qué distingue al dolor neuropático localizado y por qué tiene sentido tratarlo en la piel.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cómo se produce el dolor neuropático periférico$prt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Describir los mecanismos de sensibilización periférica y el papel de los canales de sodio.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> describir los mecanismos de sensibilización periférica y el papel de los canales de sodio.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Diagnóstico y guías de tratamiento del dolor neuropático$prt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Ubicar el tratamiento tópico dentro de las guías actuales de dolor neuropático.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> ubicar el tratamiento tópico dentro de las guías actuales de dolor neuropático.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 2. El parche de lidocaína al 5 %$prt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Farmacología de la lidocaína tópica$prt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar cómo la lidocaína bloquea los canales de sodio y por qué su efecto queda en la zona tratada.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar cómo la lidocaína bloquea los canales de sodio y por qué su efecto queda en la zona tratada.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cómo se usa el parche: aplicación, tiempos y número de parches$prt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar la aplicación, el tiempo de uso, el intervalo sin parche y la reevaluación a las dos a cuatro semanas.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar la aplicación, el tiempo de uso, el intervalo sin parche y la reevaluación a las dos a cuatro semanas.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Absorción sistémica, interacciones y poblaciones especiales$prt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar qué tan poca lidocaína llega a la sangre y en qué pacientes hay que tener precaución.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar qué tan poca lidocaína llega a la sangre y en qué pacientes hay que tener precaución.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 3. Evidencia y seguridad$prt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La evidencia en neuralgia posherpética$prt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Interpretar los estudios del parche de lidocaína en neuralgia posherpética y la calidad de esa evidencia.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> interpretar los estudios del parche de lidocaína en neuralgia posherpética y la calidad de esa evidencia.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La evidencia en otros dolores neuropáticos localizados$prt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Distinguir lo que está demostrado de lo que aún es incierto fuera de la neuralgia posherpética.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> distinguir lo que está demostrado de lo que aún es incierto fuera de la neuralgia posherpética.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Seguridad local y sistémica, contraindicaciones y farmacovigilancia$prt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer las reacciones en el sitio de aplicación, las contraindicaciones y cómo se reporta un evento adverso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer las reacciones en el sitio de aplicación, las contraindicaciones y cómo se reporta un evento adverso.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 4. Comunicación responsable con el profesional de la salud$prt$, 3)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$El lugar del parche frente a otros tratamientos del dolor neuropático$prt$, 'Unidad 4 · Clase 4.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Comparar el parche con los tratamientos orales sin denigrar alternativas y con datos verificables.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> comparar el parche con los tratamientos orales sin denigrar alternativas y con datos verificables.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Preguntas frecuentes del médico y límites de la indicación$prt$, 'Unidad 4 · Clase 4.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Responder las preguntas frecuentes de un médico sin salir de la indicación aprobada.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> responder las preguntas frecuentes de un médico sin salir de la indicación aprobada.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Proyecto final: plan de visita para el parche de lidocaína$prt$, 'Unidad 4 · Clase 4.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
END $pr03$;

-- ─── Curso de lidocaína en parche para pacientes ───
DO $pr04$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $prt$Curso de lidocaína en parche para pacientes$prt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $prt$Curso de lidocaína en parche para pacientes$prt$, $prt$Para quienes usan el parche de lidocaína al 5 %: qué es el dolor neuropático, cómo actúa el parche, cómo aplicarlo y retirarlo, cuántos usar, cómo desecharlo, qué reacciones vigilar en la piel y qué otras medidas ayudan con el dolor.$prt$,
          $prt$<p>Para quienes usan el parche de lidocaína al 5 %: qué es el dolor neuropático, cómo actúa el parche, cómo aplicarlo y retirarlo, cuántos usar, cómo desecharlo, qué reacciones vigilar en la piel y qué otras medidas ayudan con el dolor.</p><h2>Qué vas a lograr</h2><p>Que la persona use el parche de lidocaína con seguridad: lo aplique y lo retire a tiempo, no exceda el número indicado, cuide su piel y lleve a la consulta un registro de su dolor.</p><h2>Para quién es</h2><p>Personas a quienes su médico les formuló el parche de lidocaína al 5 % para un dolor neuropático localizado, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.</p><h2>Cómo está organizado</h2><p>Tres unidades de tres clases cortas (3 horas), escritas en lenguaje sencillo, con imágenes, preguntas de repaso y un plan personal al final. Todo lo que dice está respaldado por fuentes científicas recientes.</p><h2>Temario</h2><ul><li><strong>Unidad 1. Entender tu dolor y tu parche</strong>: para qué sirve tu parche de lidocaína; Por qué duele un nervio; Cómo actúa la lidocaína en la piel.</li><li><strong>Unidad 2. Usar bien el parche</strong>: Aplicar el parche paso a paso; Cuántos parches, cuánto tiempo y cómo desecharlos; Reacciones en la piel y señales de alarma.</li><li><strong>Unidad 3. Vivir con el tratamiento</strong>: Otras medidas que ayudan con el dolor; Tu diario de dolor y la consulta de control; Mi plan personal con el parche de lidocaína.</li></ul><h2>Importante</h2><p>Este curso es educativo. No diagnostica, no reemplaza la consulta y no cambia tu tratamiento: cualquier cambio de dosis lo decide tu médico. Si tienes un síntoma de alarma, acude a urgencias.</p>$prt$,
          $prt$Mi tratamiento$prt$, $prt$Mi Tratamiento$prt$, 'basico', ARRAY[$prt$Lidocaína$prt$, $prt$Dolor neuropático$prt$, $prt$Parche$prt$, $prt$Educación para pacientes$prt$]::text[],
          $prt$Que la persona use el parche de lidocaína con seguridad: lo aplique y lo retire a tiempo, no exceda el número indicado, cuide su piel y lleve a la consulta un registro de su dolor.$prt$,
          ARRAY[$prt$Explicar con palabras sencillas qué es el dolor neuropático.$prt$, $prt$Aplicar, retirar y desechar el parche de forma correcta.$prt$, $prt$Reconocer las reacciones en la piel y las señales de alarma.$prt$, $prt$Llevar un diario de dolor para la consulta de control.$prt$]::text[],
          $prt$Personas a quienes su médico les formuló el parche de lidocaína al 5 % para un dolor neuropático localizado, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.$prt$,
          180, 'Edvanta', 'borrador', 'asincronica', NULL, 'pacientes', NULL)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 1. Entender tu dolor y tu parche$prt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Introducción al curso: para qué sirve tu parche de lidocaína$prt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Entender qué tipo de dolor trata el parche y qué puedes esperar de él.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> entender qué tipo de dolor trata el parche y qué puedes esperar de él.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Por qué duele un nervio$prt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar con palabras sencillas qué pasa cuando un nervio lastimado produce dolor.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar con palabras sencillas qué pasa cuando un nervio lastimado produce dolor.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cómo actúa la lidocaína en la piel$prt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Entender cómo el parche alivia el dolor en la zona donde se pone.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> entender cómo el parche alivia el dolor en la zona donde se pone.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 2. Usar bien el parche$prt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Aplicar el parche paso a paso$prt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Preparar la piel, aplicar el parche y retirarlo en el tiempo indicado.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> preparar la piel, aplicar el parche y retirarlo en el tiempo indicado.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cuántos parches, cuánto tiempo y cómo desecharlos$prt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Respetar el número de parches y el tiempo de uso, y desecharlos doblados por la mitad, fuera del alcance de los niños.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> respetar el número de parches y el tiempo de uso, y desecharlos doblados por la mitad, fuera del alcance de los niños.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Reacciones en la piel y señales de alarma$prt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer la irritación esperada y los signos que obligan a retirar el parche y consultar.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer la irritación esperada y los signos que obligan a retirar el parche y consultar.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 3. Vivir con el tratamiento$prt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Otras medidas que ayudan con el dolor$prt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Acompañar el parche con medidas que ayudan a manejar el dolor en el día a día.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> acompañar el parche con medidas que ayudan a manejar el dolor en el día a día.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Tu diario de dolor y la consulta de control$prt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Registrar tu dolor para que el médico decida si el parche te está sirviendo.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> registrar tu dolor para que el médico decida si el parche te está sirviendo.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Mi plan personal con el parche de lidocaína$prt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Armar tu plan de uso y de seguimiento del parche.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> armar tu plan de uso y de seguimiento del parche.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
END $pr04$;

-- ─── Curso de metoprolol para visitadores médicos ───
DO $pr05$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $prt$Curso de metoprolol para visitadores médicos$prt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $prt$Curso de metoprolol para visitadores médicos$prt$, $prt$Formación científica sobre el metoprolol succinato de liberación prolongada: las enfermedades cardiovasculares que trata, la farmacología de los betabloqueadores, la titulación en falla cardiaca, la evidencia por indicación, la seguridad y la comunicación responsable con el médico.$prt$,
          $prt$<p>Formación científica sobre el metoprolol succinato de liberación prolongada: las enfermedades cardiovasculares que trata, la farmacología de los betabloqueadores, la titulación en falla cardiaca, la evidencia por indicación, la seguridad y la comunicación responsable con el médico.</p><h2>Objetivo</h2><p>Que el visitador médico explique el metoprolol succinato de liberación prolongada con evidencia actual: indicaciones, mecanismo, diferencias con el tartrato, titulación por indicación, evidencia y seguridad, sin salir de la indicación aprobada.</p><h2>Para quién es</h2><p>Visitadores médicos y representantes de ventas farmacéuticas que presentan el metoprolol a cardiólogos, internistas, médicos generales y químicos farmacéuticos, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.</p><h2>Cómo está organizado</h2><p>Cuatro unidades de tres clases (6 horas). Cada clase abre con un caso, enseña con lectura citada en norma Vancouver con fuentes de los últimos cinco años, figuras de artículos científicos, diagramas y tablas, y cierra con un ejemplo resuelto, una práctica con pistas, un caso para decidir y un repaso. La última clase es un proyecto final: un plan de visita revisado contra la norma.</p><h2>Temario</h2><ul><li><strong>Unidad 1. Las enfermedades cardiovasculares que trata</strong>: el metoprolol y la carga cardiovascular; Hipertensión, cardiopatía isquémica y arritmias: lo esencial; Falla cardiaca con fracción de eyección reducida.</li><li><strong>Unidad 2. La molécula</strong>: Farmacología de los betabloqueadores y selectividad beta-1; Succinato de liberación prolongada frente a tartrato; Posología y titulación por indicación.</li><li><strong>Unidad 3. Evidencia y seguridad</strong>: La evidencia en falla cardiaca; La evidencia en hipertensión, cardiopatía isquémica, arritmias y migraña; Seguridad, contraindicaciones e interacciones.</li><li><strong>Unidad 4. Comunicación responsable con el profesional de la salud</strong>: Medicamentos genéricos y equivalencia terapéutica; Preguntas frecuentes del médico y límites de la indicación; Proyecto final: plan de visita para el metoprolol.</li></ul><h2>Para instituciones</h2><p>Laboratorios, distribuidoras y operadores logísticos pueden asignar este curso a toda su fuerza de visita desde el aula de Edvanta y seguir el avance de cada persona. El curso trata la molécula con su denominación común; el material de marca de cada laboratorio se dicta en un curso de empresa dentro del aula.</p><h2>Curso hermano para pacientes</h2><p>Curso de metoprolol para pacientes: la misma molécula explicada a quien la usa, en lenguaje sencillo, dentro de Edvanta Contigo.</p>$prt$,
          $prt$Visita médica por producto$prt$, $prt$Visita Médica por Producto$prt$, 'intermedio', ARRAY[$prt$Metoprolol$prt$, $prt$Betabloqueadores$prt$, $prt$Falla cardiaca$prt$, $prt$Hipertensión arterial$prt$, $prt$Visita médica$prt$]::text[],
          $prt$Que el visitador médico explique el metoprolol succinato de liberación prolongada con evidencia actual: indicaciones, mecanismo, diferencias con el tartrato, titulación por indicación, evidencia y seguridad, sin salir de la indicación aprobada.$prt$,
          ARRAY[$prt$Describir las enfermedades cardiovasculares en las que se indica el metoprolol.$prt$, $prt$Explicar la selectividad beta-1 y la farmacocinética de la liberación prolongada.$prt$, $prt$Explicar la titulación en falla cardiaca y la dosis en hipertensión.$prt$, $prt$Interpretar la evidencia por indicación y reconocer contraindicaciones e interacciones.$prt$, $prt$Preparar una visita médica con mensajes sostenidos en evidencia y dentro de la norma.$prt$]::text[],
          $prt$Visitadores médicos y representantes de ventas farmacéuticas que presentan el metoprolol a cardiólogos, internistas, médicos generales y químicos farmacéuticos, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.$prt$,
          360, 'Edvanta', 'borrador', 'asincronica', NULL, 'profesionales', 60000)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 1. Las enfermedades cardiovasculares que trata$prt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Introducción al curso: el metoprolol y la carga cardiovascular$prt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar en qué enfermedades se usa el metoprolol y por qué la enfermedad cardiovascular es la primera causa de muerte.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar en qué enfermedades se usa el metoprolol y por qué la enfermedad cardiovascular es la primera causa de muerte.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Hipertensión, cardiopatía isquémica y arritmias: lo esencial$prt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Describir lo que el visitador necesita saber de cada una de estas enfermedades.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> describir lo que el visitador necesita saber de cada una de estas enfermedades.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Falla cardiaca con fracción de eyección reducida$prt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar la fisiopatología de la falla cardiaca y el lugar de los betabloqueadores en su tratamiento.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar la fisiopatología de la falla cardiaca y el lugar de los betabloqueadores en su tratamiento.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 2. La molécula$prt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Farmacología de los betabloqueadores y selectividad beta-1$prt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar cómo actúa un betabloqueador y qué significa que sea selectivo beta-1.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar cómo actúa un betabloqueador y qué significa que sea selectivo beta-1.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Succinato de liberación prolongada frente a tartrato$prt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar por qué la liberación prolongada permite una toma al día y en qué se diferencia del tartrato.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar por qué la liberación prolongada permite una toma al día y en qué se diferencia del tartrato.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Posología y titulación por indicación$prt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar la dosis por indicación y la titulación paso a paso en falla cardiaca.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar la dosis por indicación y la titulación paso a paso en falla cardiaca.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 3. Evidencia y seguridad$prt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La evidencia en falla cardiaca$prt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Interpretar la evidencia de mortalidad del metoprolol succinato en falla cardiaca.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> interpretar la evidencia de mortalidad del metoprolol succinato en falla cardiaca.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La evidencia en hipertensión, cardiopatía isquémica, arritmias y migraña$prt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Distinguir el peso de la evidencia en cada una de las demás indicaciones.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> distinguir el peso de la evidencia en cada una de las demás indicaciones.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Seguridad, contraindicaciones e interacciones$prt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer contraindicaciones, interacciones y el riesgo de suspender el medicamento de golpe.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer contraindicaciones, interacciones y el riesgo de suspender el medicamento de golpe.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 4. Comunicación responsable con el profesional de la salud$prt$, 3)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Medicamentos genéricos y equivalencia terapéutica$prt$, 'Unidad 4 · Clase 4.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar qué garantiza la bioequivalencia y cómo hablar de ella sin confundir.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar qué garantiza la bioequivalencia y cómo hablar de ella sin confundir.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Preguntas frecuentes del médico y límites de la indicación$prt$, 'Unidad 4 · Clase 4.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Responder las preguntas frecuentes de un médico sin salir de la indicación aprobada.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> responder las preguntas frecuentes de un médico sin salir de la indicación aprobada.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Proyecto final: plan de visita para el metoprolol$prt$, 'Unidad 4 · Clase 4.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
END $pr05$;

-- ─── Curso de metoprolol para pacientes ───
DO $pr06$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $prt$Curso de metoprolol para pacientes$prt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $prt$Curso de metoprolol para pacientes$prt$, $prt$Para quienes toman metoprolol: qué hace en el corazón y en la presión, cómo tomar la tableta de liberación prolongada, por qué no se suspende de golpe, qué efectos pueden aparecer, cuándo consultar por urgencias y cómo controlar el pulso y la presión en casa.$prt$,
          $prt$<p>Para quienes toman metoprolol: qué hace en el corazón y en la presión, cómo tomar la tableta de liberación prolongada, por qué no se suspende de golpe, qué efectos pueden aparecer, cuándo consultar por urgencias y cómo controlar el pulso y la presión en casa.</p><h2>Qué vas a lograr</h2><p>Que la persona tome el metoprolol con seguridad: entienda para qué se lo formularon, lo tome entero y a diario, nunca lo suspenda de golpe, reconozca las señales de alarma y controle su pulso y su presión.</p><h2>Para quién es</h2><p>Personas a quienes su médico les formuló metoprolol para la presión alta, el corazón o la prevención de la migraña, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.</p><h2>Cómo está organizado</h2><p>Tres unidades de tres clases cortas (3 horas), escritas en lenguaje sencillo, con imágenes, preguntas de repaso y un plan personal al final. Todo lo que dice está respaldado por fuentes científicas recientes.</p><h2>Temario</h2><ul><li><strong>Unidad 1. Entender tu tratamiento</strong>: para qué te formularon metoprolol; Presión, corazón y ritmo: lo que trata el metoprolol; Cómo actúa el metoprolol.</li><li><strong>Unidad 2. Tomar bien el medicamento</strong>: La tableta de cada día: horario y forma de tomarla; Por qué no se suspende de golpe; Efectos que puedes sentir y señales de alarma.</li><li><strong>Unidad 3. Vivir con el tratamiento</strong>: Tu pulso y tu presión en casa; Otros medicamentos, alcohol y cirugías; Mi plan personal con el metoprolol.</li></ul><h2>Importante</h2><p>Este curso es educativo. No diagnostica, no reemplaza la consulta y no cambia tu tratamiento: cualquier cambio de dosis lo decide tu médico. Si tienes un síntoma de alarma, acude a urgencias.</p>$prt$,
          $prt$Mi tratamiento$prt$, $prt$Mi Tratamiento$prt$, 'basico', ARRAY[$prt$Metoprolol$prt$, $prt$Corazón$prt$, $prt$Presión arterial$prt$, $prt$Educación para pacientes$prt$]::text[],
          $prt$Que la persona tome el metoprolol con seguridad: entienda para qué se lo formularon, lo tome entero y a diario, nunca lo suspenda de golpe, reconozca las señales de alarma y controle su pulso y su presión.$prt$,
          ARRAY[$prt$Explicar con palabras sencillas para qué sirve el metoprolol.$prt$, $prt$Tomar la tableta de forma correcta todos los días.$prt$, $prt$Explicar por qué no se suspende de golpe.$prt$, $prt$Reconocer los efectos frecuentes y las señales de alarma.$prt$, $prt$Tomarse el pulso y la presión en casa y llevar el registro a la consulta.$prt$]::text[],
          $prt$Personas a quienes su médico les formuló metoprolol para la presión alta, el corazón o la prevención de la migraña, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.$prt$,
          180, 'Edvanta', 'borrador', 'asincronica', NULL, 'pacientes', NULL)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 1. Entender tu tratamiento$prt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Introducción al curso: para qué te formularon metoprolol$prt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Entender en qué enfermedades ayuda el metoprolol y qué espera lograr tu médico.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> entender en qué enfermedades ayuda el metoprolol y qué espera lograr tu médico.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Presión, corazón y ritmo: lo que trata el metoprolol$prt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar con palabras sencillas qué pasa en el corazón en cada una de esas enfermedades.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar con palabras sencillas qué pasa en el corazón en cada una de esas enfermedades.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cómo actúa el metoprolol$prt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Entender cómo el metoprolol baja el trabajo del corazón.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> entender cómo el metoprolol baja el trabajo del corazón.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 2. Tomar bien el medicamento$prt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La tableta de cada día: horario y forma de tomarla$prt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Tomar la tableta de liberación prolongada todos los días como te la formularon, sin olvidos.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> tomar la tableta de liberación prolongada todos los días como te la formularon, sin olvidos.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Por qué no se suspende de golpe$prt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Entender el riesgo de suspender el metoprolol sin indicación y qué hacer si se acaba.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> entender el riesgo de suspender el metoprolol sin indicación y qué hacer si se acaba.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Efectos que puedes sentir y señales de alarma$prt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer los efectos frecuentes y los signos que obligan a consultar por urgencias.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer los efectos frecuentes y los signos que obligan a consultar por urgencias.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 3. Vivir con el tratamiento$prt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Tu pulso y tu presión en casa$prt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Medir el pulso y la presión en casa y anotarlos para la consulta.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> medir el pulso y la presión en casa y anotarlos para la consulta.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Otros medicamentos, alcohol y cirugías$prt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Saber qué avisar antes de tomar otro medicamento o de una cirugía.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> saber qué avisar antes de tomar otro medicamento o de una cirugía.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Mi plan personal con el metoprolol$prt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Armar tu plan de tratamiento y seguimiento.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> armar tu plan de tratamiento y seguimiento.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
END $pr06$;

-- ─── Curso de vitamina D para visitadores médicos ───
DO $pr07$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $prt$Curso de vitamina D para visitadores médicos$prt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $prt$Curso de vitamina D para visitadores médicos$prt$, $prt$Formación científica sobre la vitamina D3: su metabolismo, la deficiencia y quién está en riesgo, cómo se diagnostica, cómo se trata según las guías actuales, qué muestran los grandes ensayos, la toxicidad y la comunicación responsable con el médico.$prt$,
          $prt$<p>Formación científica sobre la vitamina D3: su metabolismo, la deficiencia y quién está en riesgo, cómo se diagnostica, cómo se trata según las guías actuales, qué muestran los grandes ensayos, la toxicidad y la comunicación responsable con el médico.</p><h2>Objetivo</h2><p>Que el visitador médico explique la vitamina D3 con evidencia actual: metabolismo, diagnóstico de la deficiencia, tratamiento, lo que muestran los ensayos y lo que no, y los riesgos del exceso, sin afirmar beneficios que la evidencia no sostiene.</p><h2>Para quién es</h2><p>Visitadores médicos y representantes de ventas farmacéuticas que presentan la vitamina D3 a endocrinólogos, internistas, ginecólogos, médicos generales y químicos farmacéuticos, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.</p><h2>Cómo está organizado</h2><p>Cuatro unidades de tres clases (6 horas). Cada clase abre con un caso, enseña con lectura citada en norma Vancouver con fuentes de los últimos cinco años, figuras de artículos científicos, diagramas y tablas, y cierra con un ejemplo resuelto, una práctica con pistas, un caso para decidir y un repaso. La última clase es un proyecto final: un plan de visita revisado contra la norma.</p><h2>Temario</h2><ul><li><strong>Unidad 1. La vitamina D y su deficiencia</strong>: la vitamina D y su deficiencia; Metabolismo de la vitamina D: de la piel al riñón; La deficiencia de vitamina D en Colombia: quién está en riesgo.</li><li><strong>Unidad 2. Diagnóstico y tratamiento</strong>: La 25-hidroxivitamina D y sus puntos de corte; El colecalciferol: farmacología, dosis y presentaciones; El tratamiento de la deficiencia según las guías actuales.</li><li><strong>Unidad 3. Evidencia y seguridad</strong>: Lo que muestran los grandes ensayos de suplementación; Toxicidad, hipercalcemia y contraindicaciones; Interacciones y poblaciones especiales.</li><li><strong>Unidad 4. Comunicación responsable con el profesional de la salud</strong>: Medicamento o suplemento: lo que dice la regulación colombiana; Preguntas frecuentes del médico y límites de lo que se puede afirmar; Proyecto final: plan de visita para la vitamina D3.</li></ul><h2>Para instituciones</h2><p>Laboratorios, distribuidoras y operadores logísticos pueden asignar este curso a toda su fuerza de visita desde el aula de Edvanta y seguir el avance de cada persona. El curso trata la molécula con su denominación común; el material de marca de cada laboratorio se dicta en un curso de empresa dentro del aula.</p><h2>Curso hermano para pacientes</h2><p>Curso de vitamina D para pacientes: la misma molécula explicada a quien la usa, en lenguaje sencillo, dentro de Edvanta Contigo.</p>$prt$,
          $prt$Visita médica por producto$prt$, $prt$Visita Médica por Producto$prt$, 'basico', ARRAY[$prt$Vitamina D$prt$, $prt$Colecalciferol$prt$, $prt$Deficiencia de vitamina D$prt$, $prt$Metabolismo óseo$prt$, $prt$Visita médica$prt$]::text[],
          $prt$Que el visitador médico explique la vitamina D3 con evidencia actual: metabolismo, diagnóstico de la deficiencia, tratamiento, lo que muestran los ensayos y lo que no, y los riesgos del exceso, sin afirmar beneficios que la evidencia no sostiene.$prt$,
          ARRAY[$prt$Explicar el metabolismo de la vitamina D y los factores de riesgo de deficiencia.$prt$, $prt$Interpretar la 25-hidroxivitamina D y sus puntos de corte.$prt$, $prt$Explicar el tratamiento de la deficiencia según las guías actuales.$prt$, $prt$Distinguir lo que muestran los grandes ensayos de suplementación de lo que no muestran.$prt$, $prt$Preparar una visita médica con mensajes sostenidos en evidencia y dentro de la norma.$prt$]::text[],
          $prt$Visitadores médicos y representantes de ventas farmacéuticas que presentan la vitamina D3 a endocrinólogos, internistas, ginecólogos, médicos generales y químicos farmacéuticos, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.$prt$,
          360, 'Edvanta', 'borrador', 'asincronica', NULL, 'profesionales', 60000)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 1. La vitamina D y su deficiencia$prt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Introducción al curso: la vitamina D y su deficiencia$prt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar qué es la vitamina D, para qué la necesita el cuerpo y por qué su deficiencia es frecuente.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar qué es la vitamina D, para qué la necesita el cuerpo y por qué su deficiencia es frecuente.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Metabolismo de la vitamina D: de la piel al riñón$prt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Describir la síntesis, las dos hidroxilaciones y la acción de la vitamina D en el hueso y otros tejidos.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> describir la síntesis, las dos hidroxilaciones y la acción de la vitamina D en el hueso y otros tejidos.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La deficiencia de vitamina D en Colombia: quién está en riesgo$prt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Identificar con cifras recientes a los grupos con más riesgo de deficiencia.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> identificar con cifras recientes a los grupos con más riesgo de deficiencia.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 2. Diagnóstico y tratamiento$prt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La 25-hidroxivitamina D y sus puntos de corte$prt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Interpretar el resultado de la 25-hidroxivitamina D y explicar por qué no hay un solo punto de corte.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> interpretar el resultado de la 25-hidroxivitamina D y explicar por qué no hay un solo punto de corte.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$El colecalciferol: farmacología, dosis y presentaciones$prt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar la farmacocinética del colecalciferol y cómo se expresan sus dosis.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar la farmacocinética del colecalciferol y cómo se expresan sus dosis.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$El tratamiento de la deficiencia según las guías actuales$prt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar a quién tratar, cuándo medir la vitamina D y cómo controlar el tratamiento según las guías.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar a quién tratar, cuándo medir la vitamina D y cómo controlar el tratamiento según las guías.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 3. Evidencia y seguridad$prt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Lo que muestran los grandes ensayos de suplementación$prt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Interpretar los grandes ensayos de vitamina D y lo que permiten y no permiten afirmar.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> interpretar los grandes ensayos de vitamina D y lo que permiten y no permiten afirmar.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Toxicidad, hipercalcemia y contraindicaciones$prt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer los signos de exceso de vitamina D y las situaciones en que no debe usarse.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer los signos de exceso de vitamina D y las situaciones en que no debe usarse.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Interacciones y poblaciones especiales$prt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer interacciones y poblaciones que necesitan dosis o controles distintos.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer interacciones y poblaciones que necesitan dosis o controles distintos.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 4. Comunicación responsable con el profesional de la salud$prt$, 3)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Medicamento o suplemento: lo que dice la regulación colombiana$prt$, 'Unidad 4 · Clase 4.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Diferenciar un medicamento de un suplemento dietario y lo que cada uno puede afirmar.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> diferenciar un medicamento de un suplemento dietario y lo que cada uno puede afirmar.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Preguntas frecuentes del médico y límites de lo que se puede afirmar$prt$, 'Unidad 4 · Clase 4.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Responder las preguntas frecuentes de un médico sin prometer beneficios que la evidencia no sostiene.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> responder las preguntas frecuentes de un médico sin prometer beneficios que la evidencia no sostiene.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Proyecto final: plan de visita para la vitamina D3$prt$, 'Unidad 4 · Clase 4.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
END $pr07$;

-- ─── Curso de vitamina D para pacientes ───
DO $pr08$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $prt$Curso de vitamina D para pacientes$prt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $prt$Curso de vitamina D para pacientes$prt$, $prt$Para quienes toman vitamina D formulada por su médico: para qué sirve, por qué puede faltar, cómo leer el examen, cómo tomarla, qué señales indican exceso, qué hábitos ayudan y qué controles hacer.$prt$,
          $prt$<p>Para quienes toman vitamina D formulada por su médico: para qué sirve, por qué puede faltar, cómo leer el examen, cómo tomarla, qué señales indican exceso, qué hábitos ayudan y qué controles hacer.</p><h2>Qué vas a lograr</h2><p>Que la persona tome la vitamina D como se la formularon, entienda su examen, reconozca las señales de exceso y sepa qué controles necesita.</p><h2>Para quién es</h2><p>Personas a quienes su médico les formuló vitamina D para tratar una deficiencia, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.</p><h2>Cómo está organizado</h2><p>Tres unidades de tres clases cortas (3 horas), escritas en lenguaje sencillo, con imágenes, preguntas de repaso y un plan personal al final. Todo lo que dice está respaldado por fuentes científicas recientes.</p><h2>Temario</h2><ul><li><strong>Unidad 1. Entender la vitamina D</strong>: para qué sirve la vitamina D; Por qué te puede faltar vitamina D; Qué dice tu examen de vitamina D.</li><li><strong>Unidad 2. Tomarla bien</strong>: Tomar la vitamina D como te la formularon; Cuando sobra: señales de exceso; Otros medicamentos y suplementos.</li><li><strong>Unidad 3. Vivir con el tratamiento</strong>: Sol, alimentación y movimiento; Tus controles de laboratorio; Mi plan personal con la vitamina D.</li></ul><h2>Importante</h2><p>Este curso es educativo. No diagnostica, no reemplaza la consulta y no cambia tu tratamiento: cualquier cambio de dosis lo decide tu médico. Si tienes un síntoma de alarma, acude a urgencias.</p>$prt$,
          $prt$Mi tratamiento$prt$, $prt$Mi Tratamiento$prt$, 'basico', ARRAY[$prt$Vitamina D$prt$, $prt$Huesos$prt$, $prt$Exámenes de laboratorio$prt$, $prt$Educación para pacientes$prt$]::text[],
          $prt$Que la persona tome la vitamina D como se la formularon, entienda su examen, reconozca las señales de exceso y sepa qué controles necesita.$prt$,
          ARRAY[$prt$Explicar con palabras sencillas para qué sirve la vitamina D.$prt$, $prt$Entender el resultado del examen de vitamina D.$prt$, $prt$Tomar la dosis formulada sin duplicarla con otros productos.$prt$, $prt$Reconocer las señales de exceso y cuándo consultar.$prt$]::text[],
          $prt$Personas a quienes su médico les formuló vitamina D para tratar una deficiencia, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.$prt$,
          180, 'Edvanta', 'borrador', 'asincronica', NULL, 'pacientes', NULL)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 1. Entender la vitamina D$prt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Introducción al curso: para qué sirve la vitamina D$prt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Entender qué hace la vitamina D en tus huesos y en tu cuerpo.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> entender qué hace la vitamina D en tus huesos y en tu cuerpo.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Por qué te puede faltar vitamina D$prt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer las situaciones que bajan la vitamina D.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer las situaciones que bajan la vitamina D.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Qué dice tu examen de vitamina D$prt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Leer el resultado de tu examen y entender qué decidió tu médico con él.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> leer el resultado de tu examen y entender qué decidió tu médico con él.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 2. Tomarla bien$prt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Tomar la vitamina D como te la formularon$prt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Seguir la dosis y la duración que te indicaron, sin duplicarla con otros productos.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> seguir la dosis y la duración que te indicaron, sin duplicarla con otros productos.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cuando sobra: señales de exceso$prt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer los síntomas de exceso de vitamina D y de calcio y cuándo consultar.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer los síntomas de exceso de vitamina D y de calcio y cuándo consultar.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Otros medicamentos y suplementos$prt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Saber qué avisar al médico si tomas otros medicamentos o suplementos.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> saber qué avisar al médico si tomas otros medicamentos o suplementos.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 3. Vivir con el tratamiento$prt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Sol, alimentación y movimiento$prt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Conocer qué aportan el sol, la comida y la actividad física, y sus límites.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> conocer qué aportan el sol, la comida y la actividad física, y sus límites.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Tus controles de laboratorio$prt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Saber cuándo repetir el examen y qué preguntar en la consulta.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> saber cuándo repetir el examen y qué preguntar en la consulta.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Mi plan personal con la vitamina D$prt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Armar tu plan de tratamiento y de controles.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> armar tu plan de tratamiento y de controles.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
END $pr08$;

-- ─── Curso de dapoxetina para visitadores médicos ───
DO $pr09$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $prt$Curso de dapoxetina para visitadores médicos$prt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $prt$Curso de dapoxetina para visitadores médicos$prt$, $prt$Formación científica sobre la dapoxetina para la eyaculación precoz: definición, prevalencia y diagnóstico, farmacología de un inhibidor selectivo de la recaptación de serotonina de acción corta, uso a demanda, evidencia, seguridad y cómo hablar de salud sexual con rigor y respeto.$prt$,
          $prt$<p>Formación científica sobre la dapoxetina para la eyaculación precoz: definición, prevalencia y diagnóstico, farmacología de un inhibidor selectivo de la recaptación de serotonina de acción corta, uso a demanda, evidencia, seguridad y cómo hablar de salud sexual con rigor y respeto.</p><h2>Objetivo</h2><p>Que el visitador médico explique la dapoxetina con evidencia actual: a quién está indicada, cómo actúa, cómo se usa a demanda, qué muestran los estudios, qué riesgos vigilar y cómo hablar de salud sexual con un profesional, sin salir de la indicación aprobada.</p><h2>Para quién es</h2><p>Visitadores médicos y representantes de ventas farmacéuticas que presentan la dapoxetina a urólogos, andrólogos, sexólogos, médicos generales y químicos farmacéuticos, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.</p><h2>Cómo está organizado</h2><p>Cuatro unidades de tres clases (6 horas). Cada clase abre con un caso, enseña con lectura citada en norma Vancouver con fuentes de los últimos cinco años, figuras de artículos científicos, diagramas y tablas, y cierra con un ejemplo resuelto, una práctica con pistas, un caso para decidir y un repaso. La última clase es un proyecto final: un plan de visita revisado contra la norma.</p><h2>Temario</h2><ul><li><strong>Unidad 1. La eyaculación precoz</strong>: la eyaculación precoz como problema de salud; Definiciones, prevalencia y fisiopatología; Diagnóstico y guías de tratamiento.</li><li><strong>Unidad 2. La molécula</strong>: Farmacología de la dapoxetina; Tratamiento a demanda: posología y ajuste; Contraindicaciones, interacciones y prueba ortostática.</li><li><strong>Unidad 3. Evidencia y seguridad</strong>: La evidencia clínica de la dapoxetina; Seguridad: síncope, efectos adversos y abandono; La dapoxetina frente a otras opciones de tratamiento.</li><li><strong>Unidad 4. Comunicación responsable con el profesional de la salud</strong>: Hablar de salud sexual con el médico: lenguaje y confidencialidad; Preguntas frecuentes del médico y límites de la indicación; Proyecto final: plan de visita para la dapoxetina.</li></ul><h2>Para instituciones</h2><p>Laboratorios, distribuidoras y operadores logísticos pueden asignar este curso a toda su fuerza de visita desde el aula de Edvanta y seguir el avance de cada persona. El curso trata la molécula con su denominación común; el material de marca de cada laboratorio se dicta en un curso de empresa dentro del aula.</p><h2>Curso hermano para pacientes</h2><p>Curso de dapoxetina para pacientes: la misma molécula explicada a quien la usa, en lenguaje sencillo, dentro de Edvanta Contigo.</p>$prt$,
          $prt$Visita médica por producto$prt$, $prt$Visita Médica por Producto$prt$, 'intermedio', ARRAY[$prt$Dapoxetina$prt$, $prt$Eyaculación precoz$prt$, $prt$Salud sexual masculina$prt$, $prt$Urología$prt$, $prt$Visita médica$prt$]::text[],
          $prt$Que el visitador médico explique la dapoxetina con evidencia actual: a quién está indicada, cómo actúa, cómo se usa a demanda, qué muestran los estudios, qué riesgos vigilar y cómo hablar de salud sexual con un profesional, sin salir de la indicación aprobada.$prt$,
          ARRAY[$prt$Explicar la definición, la prevalencia y el diagnóstico de la eyaculación precoz.$prt$, $prt$Describir la farmacología de la dapoxetina y su uso a demanda.$prt$, $prt$Reconocer contraindicaciones, interacciones y la prueba ortostática previa.$prt$, $prt$Interpretar la evidencia clínica y compararla con otras opciones.$prt$, $prt$Preparar una visita médica con mensajes sostenidos en evidencia y dentro de la norma.$prt$]::text[],
          $prt$Visitadores médicos y representantes de ventas farmacéuticas que presentan la dapoxetina a urólogos, andrólogos, sexólogos, médicos generales y químicos farmacéuticos, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.$prt$,
          360, 'Edvanta', 'borrador', 'asincronica', NULL, 'profesionales', 60000)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 1. La eyaculación precoz$prt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Introducción al curso: la eyaculación precoz como problema de salud$prt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar por qué la eyaculación precoz es un problema de salud que se consulta poco.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar por qué la eyaculación precoz es un problema de salud que se consulta poco.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Definiciones, prevalencia y fisiopatología$prt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Describir las definiciones actuales, cuántos hombres la tienen y qué se sabe de sus causas.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> describir las definiciones actuales, cuántos hombres la tienen y qué se sabe de sus causas.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Diagnóstico y guías de tratamiento$prt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar los criterios diagnósticos y el orden de tratamiento de las guías actuales.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar los criterios diagnósticos y el orden de tratamiento de las guías actuales.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 2. La molécula$prt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Farmacología de la dapoxetina$prt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar por qué la dapoxetina, un inhibidor de la recaptación de serotonina de acción corta, sirve a demanda.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar por qué la dapoxetina, un inhibidor de la recaptación de serotonina de acción corta, sirve a demanda.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Tratamiento a demanda: posología y ajuste$prt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar la dosis de inicio, el ajuste, el máximo diario y la reevaluación.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar la dosis de inicio, el ajuste, el máximo diario y la reevaluación.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Contraindicaciones, interacciones y prueba ortostática$prt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer a quién no se le debe formular y por qué se hace una prueba ortostática antes de empezar.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer a quién no se le debe formular y por qué se hace una prueba ortostática antes de empezar.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 3. Evidencia y seguridad$prt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La evidencia clínica de la dapoxetina$prt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Interpretar los estudios de la dapoxetina y lo que significan sus resultados para el paciente.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> interpretar los estudios de la dapoxetina y lo que significan sus resultados para el paciente.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Seguridad: síncope, efectos adversos y abandono$prt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer los efectos adversos, el riesgo de síncope y las razones de abandono.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer los efectos adversos, el riesgo de síncope y las razones de abandono.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La dapoxetina frente a otras opciones de tratamiento$prt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Comparar la dapoxetina con otras opciones sin denigrar alternativas y con datos verificables.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> comparar la dapoxetina con otras opciones sin denigrar alternativas y con datos verificables.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 4. Comunicación responsable con el profesional de la salud$prt$, 3)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Hablar de salud sexual con el médico: lenguaje y confidencialidad$prt$, 'Unidad 4 · Clase 4.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Usar un lenguaje clínico y respetuoso al hablar de salud sexual masculina.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> usar un lenguaje clínico y respetuoso al hablar de salud sexual masculina.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Preguntas frecuentes del médico y límites de la indicación$prt$, 'Unidad 4 · Clase 4.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Responder las preguntas frecuentes de un médico sin salir de la indicación aprobada.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> responder las preguntas frecuentes de un médico sin salir de la indicación aprobada.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Proyecto final: plan de visita para la dapoxetina$prt$, 'Unidad 4 · Clase 4.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
END $pr09$;

-- ─── Curso de dapoxetina para pacientes ───
DO $pr10$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $prt$Curso de dapoxetina para pacientes$prt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $prt$Curso de dapoxetina para pacientes$prt$, $prt$Para hombres a quienes les formularon dapoxetina: qué es la eyaculación precoz y por qué ocurre, cómo actúa el medicamento, cómo y cuándo tomarlo, cómo prevenir el mareo y el desmayo, qué no se mezcla y qué otras estrategias ayudan.$prt$,
          $prt$<p>Para hombres a quienes les formularon dapoxetina: qué es la eyaculación precoz y por qué ocurre, cómo actúa el medicamento, cómo y cuándo tomarlo, cómo prevenir el mareo y el desmayo, qué no se mezcla y qué otras estrategias ayudan.</p><h2>Qué vas a lograr</h2><p>Que la persona use la dapoxetina con seguridad: la tome solo cuando la necesita y en la dosis indicada, prevenga el mareo, evite el alcohol y las mezclas peligrosas y converse con su médico en el control.</p><h2>Para quién es</h2><p>Hombres a quienes su médico les formuló dapoxetina para la eyaculación precoz, y sus parejas, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.</p><h2>Cómo está organizado</h2><p>Tres unidades de tres clases cortas (3 horas), escritas en lenguaje sencillo, con imágenes, preguntas de repaso y un plan personal al final. Todo lo que dice está respaldado por fuentes científicas recientes.</p><h2>Temario</h2><ul><li><strong>Unidad 1. Entender lo que pasa</strong>: hablar de la eyaculación precoz sin vergüenza; Qué es la eyaculación precoz y por qué ocurre; Cómo actúa la dapoxetina.</li><li><strong>Unidad 2. Usar bien el medicamento</strong>: Cómo y cuándo tomar la tableta; Mareo y desmayo: cómo prevenirlos; Alcohol, otros medicamentos y lo que no se mezcla.</li><li><strong>Unidad 3. Vivir con el tratamiento</strong>: La pareja y otras estrategias que ayudan; La consulta de control: qué contarle al médico; Mi plan personal con la dapoxetina.</li></ul><h2>Importante</h2><p>Este curso es educativo. No diagnostica, no reemplaza la consulta y no cambia tu tratamiento: cualquier cambio de dosis lo decide tu médico. Si tienes un síntoma de alarma, acude a urgencias.</p>$prt$,
          $prt$Mi tratamiento$prt$, $prt$Mi Tratamiento$prt$, 'basico', ARRAY[$prt$Dapoxetina$prt$, $prt$Eyaculación precoz$prt$, $prt$Salud sexual$prt$, $prt$Educación para pacientes$prt$]::text[],
          $prt$Que la persona use la dapoxetina con seguridad: la tome solo cuando la necesita y en la dosis indicada, prevenga el mareo, evite el alcohol y las mezclas peligrosas y converse con su médico en el control.$prt$,
          ARRAY[$prt$Explicar con palabras sencillas qué es la eyaculación precoz.$prt$, $prt$Tomar la tableta a demanda, sin pasar de una al día.$prt$, $prt$Prevenir el mareo y saber qué hacer si aparece.$prt$, $prt$Reconocer lo que no se mezcla con la dapoxetina.$prt$]::text[],
          $prt$Hombres a quienes su médico les formuló dapoxetina para la eyaculación precoz, y sus parejas, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.$prt$,
          180, 'Edvanta', 'borrador', 'asincronica', NULL, 'pacientes', NULL)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 1. Entender lo que pasa$prt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Introducción al curso: hablar de la eyaculación precoz sin vergüenza$prt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Entender que la eyaculación precoz es frecuente, se trata y se puede hablar con el médico.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> entender que la eyaculación precoz es frecuente, se trata y se puede hablar con el médico.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Qué es la eyaculación precoz y por qué ocurre$prt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar con palabras sencillas qué es y qué se sabe de sus causas.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar con palabras sencillas qué es y qué se sabe de sus causas.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cómo actúa la dapoxetina$prt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Entender cómo la dapoxetina ayuda a retrasar la eyaculación.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> entender cómo la dapoxetina ayuda a retrasar la eyaculación.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 2. Usar bien el medicamento$prt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cómo y cuándo tomar la tableta$prt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Tomar la dosis indicada entre una y tres horas antes, sin pasar de una al día.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> tomar la dosis indicada entre una y tres horas antes, sin pasar de una al día.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Mareo y desmayo: cómo prevenirlos$prt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer los síntomas de aviso y qué hacer para no caerse.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer los síntomas de aviso y qué hacer para no caerse.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Alcohol, otros medicamentos y lo que no se mezcla$prt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Saber qué sustancias y medicamentos no se deben combinar con la dapoxetina.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> saber qué sustancias y medicamentos no se deben combinar con la dapoxetina.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 3. Vivir con el tratamiento$prt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La pareja y otras estrategias que ayudan$prt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Conocer las estrategias que acompañan al medicamento, incluida la conversación en pareja.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> conocer las estrategias que acompañan al medicamento, incluida la conversación en pareja.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La consulta de control: qué contarle al médico$prt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Preparar la consulta de control con lo que notaste en las primeras semanas.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> preparar la consulta de control con lo que notaste en las primeras semanas.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Mi plan personal con la dapoxetina$prt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Armar tu plan de uso seguro y de seguimiento.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> armar tu plan de uso seguro y de seguimiento.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
END $pr10$;

-- ─── Curso de bexaroteno para visitadores médicos ───
DO $pr11$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $prt$Curso de bexaroteno para visitadores médicos$prt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $prt$Curso de bexaroteno para visitadores médicos$prt$, $prt$Formación científica sobre el bexaroteno oral para el linfoma cutáneo de células T: la enfermedad y sus estadios, el tratamiento según las guías, la farmacología de los retinoides, la dosis por superficie corporal, los controles de laboratorio, la evidencia, la seguridad y el acceso como medicamento vital no disponible.$prt$,
          $prt$<p>Formación científica sobre el bexaroteno oral para el linfoma cutáneo de células T: la enfermedad y sus estadios, el tratamiento según las guías, la farmacología de los retinoides, la dosis por superficie corporal, los controles de laboratorio, la evidencia, la seguridad y el acceso como medicamento vital no disponible.</p><h2>Objetivo</h2><p>Que el visitador médico explique el bexaroteno con evidencia actual: en qué estadio del linfoma cutáneo de células T está indicado, cómo actúa, cómo se dosifica y se vigila, qué muestran los estudios y qué riesgos tiene, dentro de las reglas de acceso de un medicamento vital no disponible.</p><h2>Para quién es</h2><p>Visitadores médicos y representantes de ventas farmacéuticas que presentan el bexaroteno a dermatólogos, hematooncólogos, oncólogos y químicos farmacéuticos de servicios oncológicos, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.</p><h2>Cómo está organizado</h2><p>Cuatro unidades de tres clases (6 horas). Cada clase abre con un caso, enseña con lectura citada en norma Vancouver con fuentes de los últimos cinco años, figuras de artículos científicos, diagramas y tablas, y cierra con un ejemplo resuelto, una práctica con pistas, un caso para decidir y un repaso. La última clase es un proyecto final: un plan de visita revisado contra la norma.</p><h2>Temario</h2><ul><li><strong>Unidad 1. El linfoma cutáneo de células T</strong>: el linfoma cutáneo de células T; Micosis fungoide y síndrome de Sézary: clasificación y estadios; El tratamiento por estadios según las guías.</li><li><strong>Unidad 2. La molécula</strong>: Farmacología de los retinoides y del bexaroteno; Dosis por superficie corporal y ajustes; Controles de laboratorio antes y durante el tratamiento.</li><li><strong>Unidad 3. Evidencia y seguridad</strong>: La evidencia clínica del bexaroteno oral; Hiperlipidemia, hipotiroidismo y otros efectos adversos; Embarazo, anticoncepción e interacciones.</li><li><strong>Unidad 4. Comunicación responsable con el profesional de la salud</strong>: Medicamentos vitales no disponibles: acceso y reglas en Colombia; Preguntas frecuentes del dermatólogo y del hematooncólogo; Proyecto final: plan de visita para el bexaroteno.</li></ul><h2>Para instituciones</h2><p>Laboratorios, distribuidoras y operadores logísticos pueden asignar este curso a toda su fuerza de visita desde el aula de Edvanta y seguir el avance de cada persona. El curso trata la molécula con su denominación común; el material de marca de cada laboratorio se dicta en un curso de empresa dentro del aula.</p><h2>Curso hermano para pacientes</h2><p>Curso de bexaroteno para pacientes: la misma molécula explicada a quien la usa, en lenguaje sencillo, dentro de Edvanta Contigo.</p>$prt$,
          $prt$Visita médica por producto$prt$, $prt$Visita Médica por Producto$prt$, 'avanzado', ARRAY[$prt$Bexaroteno$prt$, $prt$Linfoma cutáneo de células T$prt$, $prt$Micosis fungoide$prt$, $prt$Oncología$prt$, $prt$Visita médica$prt$]::text[],
          $prt$Que el visitador médico explique el bexaroteno con evidencia actual: en qué estadio del linfoma cutáneo de células T está indicado, cómo actúa, cómo se dosifica y se vigila, qué muestran los estudios y qué riesgos tiene, dentro de las reglas de acceso de un medicamento vital no disponible.$prt$,
          ARRAY[$prt$Describir el linfoma cutáneo de células T, sus estadios y su tratamiento por etapas.$prt$, $prt$Explicar la farmacología del bexaroteno y su dosis por superficie corporal.$prt$, $prt$Explicar los controles de lípidos, tiroides, hemograma y función hepática.$prt$, $prt$Interpretar la evidencia clínica y reconocer los efectos adversos y las contraindicaciones.$prt$, $prt$Explicar las reglas de acceso de un medicamento vital no disponible en Colombia.$prt$]::text[],
          $prt$Visitadores médicos y representantes de ventas farmacéuticas que presentan el bexaroteno a dermatólogos, hematooncólogos, oncólogos y químicos farmacéuticos de servicios oncológicos, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.$prt$,
          360, 'Edvanta', 'borrador', 'asincronica', NULL, 'profesionales', 60000)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 1. El linfoma cutáneo de células T$prt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Introducción al curso: el linfoma cutáneo de células T$prt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar qué es el linfoma cutáneo de células T y por qué su tratamiento es de largo plazo.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar qué es el linfoma cutáneo de células T y por qué su tratamiento es de largo plazo.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Micosis fungoide y síndrome de Sézary: clasificación y estadios$prt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Describir la clasificación y la estadificación que usa el especialista.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> describir la clasificación y la estadificación que usa el especialista.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$El tratamiento por estadios según las guías$prt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Ubicar los tratamientos dirigidos a la piel y los sistémicos según el estadio.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> ubicar los tratamientos dirigidos a la piel y los sistémicos según el estadio.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 2. La molécula$prt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Farmacología de los retinoides y del bexaroteno$prt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar cómo actúa un rexinoide sobre los receptores X de retinoides.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar cómo actúa un rexinoide sobre los receptores X de retinoides.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Dosis por superficie corporal y ajustes$prt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Calcular la dosis por superficie corporal y explicar cuándo se reduce o se suspende.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> calcular la dosis por superficie corporal y explicar cuándo se reduce o se suspende.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Controles de laboratorio antes y durante el tratamiento$prt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar qué exámenes se piden antes de empezar y con qué frecuencia durante el tratamiento.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar qué exámenes se piden antes de empezar y con qué frecuencia durante el tratamiento.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 3. Evidencia y seguridad$prt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La evidencia clínica del bexaroteno oral$prt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Interpretar los estudios del bexaroteno oral y la respuesta según el estadio.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> interpretar los estudios del bexaroteno oral y la respuesta según el estadio.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Hiperlipidemia, hipotiroidismo y otros efectos adversos$prt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer los efectos adversos más frecuentes y cómo se previenen y manejan.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer los efectos adversos más frecuentes y cómo se previenen y manejan.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Embarazo, anticoncepción e interacciones$prt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar las exigencias de anticoncepción y las interacciones que hay que evitar.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar las exigencias de anticoncepción y las interacciones que hay que evitar.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 4. Comunicación responsable con el profesional de la salud$prt$, 3)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Medicamentos vitales no disponibles: acceso y reglas en Colombia$prt$, 'Unidad 4 · Clase 4.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar cómo se accede a un medicamento vital no disponible y qué reglas tiene su comunicación.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar cómo se accede a un medicamento vital no disponible y qué reglas tiene su comunicación.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Preguntas frecuentes del dermatólogo y del hematooncólogo$prt$, 'Unidad 4 · Clase 4.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Responder las preguntas frecuentes de los especialistas sin salir de la indicación.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> responder las preguntas frecuentes de los especialistas sin salir de la indicación.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Proyecto final: plan de visita para el bexaroteno$prt$, 'Unidad 4 · Clase 4.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
END $pr11$;

-- ─── Curso de bexaroteno para pacientes ───
DO $pr12$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $prt$Curso de bexaroteno para pacientes$prt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $prt$Curso de bexaroteno para pacientes$prt$, $prt$Para quienes reciben bexaroteno por un linfoma cutáneo de células T: qué es la enfermedad, cómo actúa el medicamento, cómo tomar las cápsulas, por qué importan los exámenes de sangre, qué efectos vigilar, cómo prevenir el embarazo y cómo cuidar la piel.$prt$,
          $prt$<p>Para quienes reciben bexaroteno por un linfoma cutáneo de células T: qué es la enfermedad, cómo actúa el medicamento, cómo tomar las cápsulas, por qué importan los exámenes de sangre, qué efectos vigilar, cómo prevenir el embarazo y cómo cuidar la piel.</p><h2>Qué vas a lograr</h2><p>Que la persona tome el bexaroteno con seguridad: siga la dosis con comida, asista a sus exámenes, reconozca los efectos que debe reportar, use anticoncepción eficaz cuando corresponda y cuide su piel.</p><h2>Para quién es</h2><p>Personas a quienes su especialista les formuló bexaroteno para un linfoma cutáneo de células T, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.</p><h2>Cómo está organizado</h2><p>Tres unidades de tres clases cortas (3 horas), escritas en lenguaje sencillo, con imágenes, preguntas de repaso y un plan personal al final. Todo lo que dice está respaldado por fuentes científicas recientes.</p><h2>Temario</h2><ul><li><strong>Unidad 1. Entender tu enfermedad y tu tratamiento</strong>: qué es el linfoma cutáneo y para qué es tu tratamiento; Cómo se mide la respuesta en la piel; Cómo actúa el bexaroteno.</li><li><strong>Unidad 2. Tomarlo con seguridad</strong>: Tomar las cápsulas: cuántas, cuándo y con comida; Tus exámenes de sangre y por qué importan; Efectos que puedes sentir y señales de alarma.</li><li><strong>Unidad 3. Vivir con el tratamiento</strong>: Embarazo y anticoncepción durante el tratamiento; Cuidar la piel durante el tratamiento; Mi plan personal con el bexaroteno.</li></ul><h2>Importante</h2><p>Este curso es educativo. No diagnostica, no reemplaza la consulta y no cambia tu tratamiento: cualquier cambio de dosis lo decide tu médico. Si tienes un síntoma de alarma, acude a urgencias.</p>$prt$,
          $prt$Mi tratamiento$prt$, $prt$Mi Tratamiento$prt$, 'basico', ARRAY[$prt$Bexaroteno$prt$, $prt$Linfoma cutáneo$prt$, $prt$Exámenes de sangre$prt$, $prt$Educación para pacientes$prt$]::text[],
          $prt$Que la persona tome el bexaroteno con seguridad: siga la dosis con comida, asista a sus exámenes, reconozca los efectos que debe reportar, use anticoncepción eficaz cuando corresponda y cuide su piel.$prt$,
          ARRAY[$prt$Explicar con palabras sencillas qué es el linfoma cutáneo de células T.$prt$, $prt$Tomar las cápsulas de forma correcta.$prt$, $prt$Entender para qué sirven los exámenes de sangre del tratamiento.$prt$, $prt$Reconocer los efectos que hay que reportar y las señales de alarma.$prt$, $prt$Aplicar las medidas de anticoncepción y de cuidado de la piel.$prt$]::text[],
          $prt$Personas a quienes su especialista les formuló bexaroteno para un linfoma cutáneo de células T, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.$prt$,
          180, 'Edvanta', 'borrador', 'asincronica', NULL, 'pacientes', NULL)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 1. Entender tu enfermedad y tu tratamiento$prt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Introducción al curso: qué es el linfoma cutáneo y para qué es tu tratamiento$prt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Entender qué es la enfermedad y qué busca tu especialista con el bexaroteno.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> entender qué es la enfermedad y qué busca tu especialista con el bexaroteno.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cómo se mide la respuesta en la piel$prt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Saber cómo se evalúa si el tratamiento está funcionando y por qué toma tiempo.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> saber cómo se evalúa si el tratamiento está funcionando y por qué toma tiempo.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cómo actúa el bexaroteno$prt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Entender cómo el bexaroteno actúa sobre las células del linfoma.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> entender cómo el bexaroteno actúa sobre las células del linfoma.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 2. Tomarlo con seguridad$prt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Tomar las cápsulas: cuántas, cuándo y con comida$prt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Tomar la dosis indicada una vez al día con una comida.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> tomar la dosis indicada una vez al día con una comida.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Tus exámenes de sangre y por qué importan$prt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Entender qué miden los exámenes y por qué no se deben saltar.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> entender qué miden los exámenes y por qué no se deben saltar.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Efectos que puedes sentir y señales de alarma$prt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer los efectos frecuentes y los signos que obligan a consultar por urgencias.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer los efectos frecuentes y los signos que obligan a consultar por urgencias.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 3. Vivir con el tratamiento$prt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Embarazo y anticoncepción durante el tratamiento$prt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Aplicar las medidas de anticoncepción que exige el tratamiento, en mujeres y en hombres.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> aplicar las medidas de anticoncepción que exige el tratamiento, en mujeres y en hombres.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cuidar la piel durante el tratamiento$prt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Cuidar la piel durante el tratamiento siguiendo las indicaciones de tu especialista.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> cuidar la piel durante el tratamiento siguiendo las indicaciones de tu especialista.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Mi plan personal con el bexaroteno$prt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Armar tu plan de tratamiento, exámenes y controles.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> armar tu plan de tratamiento, exámenes y controles.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
END $pr12$;

-- ─── Curso de pidotimod para visitadores médicos ───
DO $pr13$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $prt$Curso de pidotimod para visitadores médicos$prt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $prt$Curso de pidotimod para visitadores médicos$prt$, $prt$Formación científica sobre el pidotimod: las infecciones respiratorias y urinarias recurrentes, cómo se defiende el sistema inmune, la farmacología de un inmunomodulador, la fase aguda y la profilaxis, la evidencia y su calidad, la seguridad y el acceso como medicamento vital no disponible.$prt$,
          $prt$<p>Formación científica sobre el pidotimod: las infecciones respiratorias y urinarias recurrentes, cómo se defiende el sistema inmune, la farmacología de un inmunomodulador, la fase aguda y la profilaxis, la evidencia y su calidad, la seguridad y el acceso como medicamento vital no disponible.</p><h2>Objetivo</h2><p>Que el visitador médico explique el pidotimod con evidencia actual: a quién está indicado, cómo actúa, cómo se dosifica en la fase aguda y en la profilaxis, qué muestran los estudios y con qué calidad, y qué precauciones tiene, sin salir de la indicación aprobada.</p><h2>Para quién es</h2><p>Visitadores médicos y representantes de ventas farmacéuticas que presentan el pidotimod a pediatras, neumólogos, otorrinolaringólogos, médicos generales y químicos farmacéuticos, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.</p><h2>Cómo está organizado</h2><p>Cuatro unidades de tres clases (6 horas). Cada clase abre con un caso, enseña con lectura citada en norma Vancouver con fuentes de los últimos cinco años, figuras de artículos científicos, diagramas y tablas, y cierra con un ejemplo resuelto, una práctica con pistas, un caso para decidir y un repaso. La última clase es un proyecto final: un plan de visita revisado contra la norma.</p><h2>Temario</h2><ul><li><strong>Unidad 1. Las infecciones que se repiten</strong>: las infecciones respiratorias recurrentes; Infecciones recurrentes en niños y adultos mayores: definición y carga; El sistema inmune y por qué se repiten las infecciones.</li><li><strong>Unidad 2. La molécula</strong>: Farmacología del pidotimod: un inmunomodulador; Posología: fase aguda y profilaxis; Contraindicaciones, embarazo e interacciones.</li><li><strong>Unidad 3. Evidencia y seguridad</strong>: La evidencia en infecciones respiratorias recurrentes pediátricas; La evidencia en otras poblaciones y en infección urinaria recidivante; Calidad de la evidencia y análisis económico en Colombia.</li><li><strong>Unidad 4. Comunicación responsable con el profesional de la salud</strong>: Medicamentos vitales no disponibles: acceso y reglas en Colombia; Preguntas frecuentes del pediatra y límites de la indicación; Proyecto final: plan de visita para el pidotimod.</li></ul><h2>Para instituciones</h2><p>Laboratorios, distribuidoras y operadores logísticos pueden asignar este curso a toda su fuerza de visita desde el aula de Edvanta y seguir el avance de cada persona. El curso trata la molécula con su denominación común; el material de marca de cada laboratorio se dicta en un curso de empresa dentro del aula.</p><h2>Curso hermano para pacientes</h2><p>Curso de pidotimod para pacientes: la misma molécula explicada a quien la usa, en lenguaje sencillo, dentro de Edvanta Contigo.</p>$prt$,
          $prt$Visita médica por producto$prt$, $prt$Visita Médica por Producto$prt$, 'intermedio', ARRAY[$prt$Pidotimod$prt$, $prt$Infecciones respiratorias recurrentes$prt$, $prt$Inmunomoduladores$prt$, $prt$Pediatría$prt$, $prt$Visita médica$prt$]::text[],
          $prt$Que el visitador médico explique el pidotimod con evidencia actual: a quién está indicado, cómo actúa, cómo se dosifica en la fase aguda y en la profilaxis, qué muestran los estudios y con qué calidad, y qué precauciones tiene, sin salir de la indicación aprobada.$prt$,
          ARRAY[$prt$Describir las infecciones respiratorias recurrentes y su carga en niños y adultos mayores.$prt$, $prt$Explicar la farmacología del pidotimod como inmunomodulador.$prt$, $prt$Explicar la posología de la fase aguda y de la profilaxis.$prt$, $prt$Interpretar la evidencia y su calidad, incluido el análisis económico colombiano.$prt$, $prt$Preparar una visita médica con mensajes sostenidos en evidencia y dentro de la norma.$prt$]::text[],
          $prt$Visitadores médicos y representantes de ventas farmacéuticas que presentan el pidotimod a pediatras, neumólogos, otorrinolaringólogos, médicos generales y químicos farmacéuticos, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.$prt$,
          360, 'Edvanta', 'borrador', 'asincronica', NULL, 'profesionales', 60000)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 1. Las infecciones que se repiten$prt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Introducción al curso: las infecciones respiratorias recurrentes$prt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar qué son las infecciones respiratorias recurrentes y por qué preocupan a padres y médicos.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar qué son las infecciones respiratorias recurrentes y por qué preocupan a padres y médicos.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Infecciones recurrentes en niños y adultos mayores: definición y carga$prt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Describir las definiciones y la carga de las infecciones recurrentes con cifras recientes.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> describir las definiciones y la carga de las infecciones recurrentes con cifras recientes.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$El sistema inmune y por qué se repiten las infecciones$prt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar la inmunidad innata y adaptativa y por qué algunas personas se infectan más.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar la inmunidad innata y adaptativa y por qué algunas personas se infectan más.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 2. La molécula$prt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Farmacología del pidotimod: un inmunomodulador$prt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar cómo el pidotimod estimula y regula la inmunidad sin acción antibacteriana directa.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar cómo el pidotimod estimula y regula la inmunidad sin acción antibacteriana directa.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Posología: fase aguda y profilaxis$prt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar la dosis, la fase aguda de 15 días y la profilaxis de 60 días.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar la dosis, la fase aguda de 15 días y la profilaxis de 60 días.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Contraindicaciones, embarazo e interacciones$prt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer a quién no se le debe formular y las precauciones en embarazo y lactancia.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer a quién no se le debe formular y las precauciones en embarazo y lactancia.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 3. Evidencia y seguridad$prt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La evidencia en infecciones respiratorias recurrentes pediátricas$prt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Interpretar los metaanálisis del pidotimod en niños y la certeza de sus resultados.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> interpretar los metaanálisis del pidotimod en niños y la certeza de sus resultados.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La evidencia en otras poblaciones y en infección urinaria recidivante$prt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Distinguir lo demostrado de lo incierto fuera de la población pediátrica.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> distinguir lo demostrado de lo incierto fuera de la población pediátrica.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Calidad de la evidencia y análisis económico en Colombia$prt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Leer con espíritu crítico la calidad de los estudios y un análisis de costo-efectividad.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> leer con espíritu crítico la calidad de los estudios y un análisis de costo-efectividad.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 4. Comunicación responsable con el profesional de la salud$prt$, 3)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Medicamentos vitales no disponibles: acceso y reglas en Colombia$prt$, 'Unidad 4 · Clase 4.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar cómo se accede a un medicamento vital no disponible y qué reglas tiene su comunicación.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar cómo se accede a un medicamento vital no disponible y qué reglas tiene su comunicación.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Preguntas frecuentes del pediatra y límites de la indicación$prt$, 'Unidad 4 · Clase 4.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Responder las preguntas frecuentes de un pediatra sin salir de la indicación aprobada.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> responder las preguntas frecuentes de un pediatra sin salir de la indicación aprobada.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Proyecto final: plan de visita para el pidotimod$prt$, 'Unidad 4 · Clase 4.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
END $pr13$;

-- ─── Curso de pidotimod para pacientes ───
DO $pr14$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $prt$Curso de pidotimod para pacientes$prt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $prt$Curso de pidotimod para pacientes$prt$, $prt$Para familias y personas a quienes les formularon pidotimod: por qué se repiten las infecciones, cómo se defiende el cuerpo, cómo dar el frasco lejos de las comidas, por qué completar los 60 días, qué efectos vigilar y qué medidas previenen las infecciones.$prt$,
          $prt$<p>Para familias y personas a quienes les formularon pidotimod: por qué se repiten las infecciones, cómo se defiende el cuerpo, cómo dar el frasco lejos de las comidas, por qué completar los 60 días, qué efectos vigilar y qué medidas previenen las infecciones.</p><h2>Qué vas a lograr</h2><p>Que la persona o la familia use el pidotimod como se lo formularon: en la dosis y el horario correctos, lejos de las comidas, hasta completar el ciclo, junto con las medidas que previenen las infecciones y atenta a las señales de alarma.</p><h2>Para quién es</h2><p>Padres y cuidadores de niños, y adultos, a quienes el médico les formuló pidotimod por infecciones que se repiten, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.</p><h2>Cómo está organizado</h2><p>Tres unidades de tres clases cortas (3 horas), escritas en lenguaje sencillo, con imágenes, preguntas de repaso y un plan personal al final. Todo lo que dice está respaldado por fuentes científicas recientes.</p><h2>Temario</h2><ul><li><strong>Unidad 1. Entender las infecciones que se repiten</strong>: cuando las infecciones se repiten; Cómo se defiende el cuerpo de las infecciones; Cómo actúa el pidotimod.</li><li><strong>Unidad 2. Darlo bien</strong>: El frasco de cada día: dosis y horario lejos de las comidas; Completar el ciclo de tratamiento; Efectos que puedes notar y cuándo consultar.</li><li><strong>Unidad 3. Prevenir y estar atentos</strong>: Vacunas, lavado de manos y otras medidas que previenen; Señales de alarma de una infección respiratoria; Mi plan personal con el pidotimod.</li></ul><h2>Importante</h2><p>Este curso es educativo. No diagnostica, no reemplaza la consulta y no cambia tu tratamiento: cualquier cambio de dosis lo decide tu médico. Si tienes un síntoma de alarma, acude a urgencias.</p>$prt$,
          $prt$Mi tratamiento$prt$, $prt$Mi Tratamiento$prt$, 'basico', ARRAY[$prt$Pidotimod$prt$, $prt$Infecciones respiratorias$prt$, $prt$Defensas$prt$, $prt$Educación para pacientes$prt$]::text[],
          $prt$Que la persona o la familia use el pidotimod como se lo formularon: en la dosis y el horario correctos, lejos de las comidas, hasta completar el ciclo, junto con las medidas que previenen las infecciones y atenta a las señales de alarma.$prt$,
          ARRAY[$prt$Explicar con palabras sencillas por qué se repiten las infecciones.$prt$, $prt$Dar el medicamento en la dosis y el horario correctos.$prt$, $prt$Completar el ciclo de tratamiento indicado.$prt$, $prt$Reconocer las señales de alarma de una infección respiratoria.$prt$]::text[],
          $prt$Padres y cuidadores de niños, y adultos, a quienes el médico les formuló pidotimod por infecciones que se repiten, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.$prt$,
          180, 'Edvanta', 'borrador', 'asincronica', NULL, 'pacientes', NULL)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 1. Entender las infecciones que se repiten$prt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Introducción al curso: cuando las infecciones se repiten$prt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Entender por qué el médico formuló pidotimod y qué se espera de él.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> entender por qué el médico formuló pidotimod y qué se espera de él.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cómo se defiende el cuerpo de las infecciones$prt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar con palabras sencillas cómo funcionan las defensas.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar con palabras sencillas cómo funcionan las defensas.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cómo actúa el pidotimod$prt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Entender cómo el pidotimod ayuda a las defensas y por qué no es un antibiótico.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> entender cómo el pidotimod ayuda a las defensas y por qué no es un antibiótico.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 2. Darlo bien$prt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$El frasco de cada día: dosis y horario lejos de las comidas$prt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Dar la dosis indicada dos horas antes o dos horas después de comer.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> dar la dosis indicada dos horas antes o dos horas después de comer.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Completar el ciclo de tratamiento$prt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Seguir la fase aguda y la profilaxis hasta el final, sin suspender antes.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> seguir la fase aguda y la profilaxis hasta el final, sin suspender antes.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Efectos que puedes notar y cuándo consultar$prt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer los efectos poco frecuentes y cuándo hablar con el médico.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer los efectos poco frecuentes y cuándo hablar con el médico.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 3. Prevenir y estar atentos$prt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Vacunas, lavado de manos y otras medidas que previenen$prt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Aplicar las medidas que previenen las infecciones respiratorias en casa y en el colegio.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> aplicar las medidas que previenen las infecciones respiratorias en casa y en el colegio.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Señales de alarma de una infección respiratoria$prt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer los signos que obligan a consultar por urgencias.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer los signos que obligan a consultar por urgencias.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Mi plan personal con el pidotimod$prt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Armar tu plan de tratamiento y de prevención.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> armar tu plan de tratamiento y de prevención.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
END $pr14$;

-- ─── Curso de interferón alfa-2b en colirio para visitadores médicos ───
DO $pr15$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $prt$Curso de interferón alfa-2b en colirio para visitadores médicos$prt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $prt$Curso de interferón alfa-2b en colirio para visitadores médicos$prt$, $prt$Formación científica sobre el interferón alfa-2b en colirio, una preparación magistral: la neoplasia escamosa de la superficie ocular, su diagnóstico y sus tratamientos, la farmacología del interferón, la elaboración y conservación de un magistral oftálmico, la evidencia, la seguridad y lo que permite la norma colombiana.$prt$,
          $prt$<p>Formación científica sobre el interferón alfa-2b en colirio, una preparación magistral: la neoplasia escamosa de la superficie ocular, su diagnóstico y sus tratamientos, la farmacología del interferón, la elaboración y conservación de un magistral oftálmico, la evidencia, la seguridad y lo que permite la norma colombiana.</p><h2>Objetivo</h2><p>Que el visitador médico explique el interferón alfa-2b en colirio con evidencia actual: la enfermedad en que se usa según la literatura, cómo actúa, cómo se elabora y conserva una preparación magistral, qué muestran los estudios y qué reglas aplican a su comunicación.</p><h2>Para quién es</h2><p>Visitadores médicos y representantes de ventas farmacéuticas que presentan el interferón alfa-2b en colirio a oftalmólogos, especialistas en córnea y superficie ocular y químicos farmacéuticos de centrales de mezclas, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.</p><h2>Cómo está organizado</h2><p>Cuatro unidades de tres clases (6 horas). Cada clase abre con un caso, enseña con lectura citada en norma Vancouver con fuentes de los últimos cinco años, figuras de artículos científicos, diagramas y tablas, y cierra con un ejemplo resuelto, una práctica con pistas, un caso para decidir y un repaso. La última clase es un proyecto final: un plan de visita revisado contra la norma.</p><h2>Temario</h2><ul><li><strong>Unidad 1. La neoplasia escamosa de la superficie ocular</strong>: la neoplasia escamosa de la superficie ocular; Diagnóstico: clínica, citología y tomografía de coherencia óptica; Opciones de tratamiento: cirugía y quimioterapia tópica.</li><li><strong>Unidad 2. El interferón alfa-2b en colirio</strong>: Farmacología del interferón alfa-2b; La preparación magistral oftálmica: elaboración, estabilidad y conservación; Esquemas de uso descritos en la literatura.</li><li><strong>Unidad 3. Evidencia y seguridad</strong>: La evidencia clínica del interferón tópico; Interferón frente a mitomicina C y 5-fluorouracilo; Seguridad, tolerancia y farmacovigilancia.</li><li><strong>Unidad 4. Comunicación responsable con el profesional de la salud</strong>: Preparaciones magistrales: qué permite y qué prohíbe la norma colombiana; Preguntas frecuentes del oftalmólogo; Proyecto final: plan de visita científica para el interferón en colirio.</li></ul><h2>Para instituciones</h2><p>Laboratorios, distribuidoras y operadores logísticos pueden asignar este curso a toda su fuerza de visita desde el aula de Edvanta y seguir el avance de cada persona. El curso trata la molécula con su denominación común; el material de marca de cada laboratorio se dicta en un curso de empresa dentro del aula.</p><h2>Curso hermano para pacientes</h2><p>Curso de interferón alfa-2b en colirio para pacientes: la misma molécula explicada a quien la usa, en lenguaje sencillo, dentro de Edvanta Contigo.</p>$prt$,
          $prt$Visita médica por producto$prt$, $prt$Visita Médica por Producto$prt$, 'avanzado', ARRAY[$prt$Interferón alfa-2b$prt$, $prt$Neoplasia escamosa de la superficie ocular$prt$, $prt$Oftalmología$prt$, $prt$Preparaciones magistrales$prt$, $prt$Visita médica$prt$]::text[],
          $prt$Que el visitador médico explique el interferón alfa-2b en colirio con evidencia actual: la enfermedad en que se usa según la literatura, cómo actúa, cómo se elabora y conserva una preparación magistral, qué muestran los estudios y qué reglas aplican a su comunicación.$prt$,
          ARRAY[$prt$Describir la neoplasia escamosa de la superficie ocular, su diagnóstico y sus tratamientos.$prt$, $prt$Explicar la farmacología del interferón alfa-2b tópico.$prt$, $prt$Explicar la elaboración, la estabilidad y la conservación de un magistral oftálmico.$prt$, $prt$Interpretar la evidencia frente a la mitomicina C y el 5-fluorouracilo.$prt$, $prt$Explicar lo que la norma colombiana permite y prohíbe con las preparaciones magistrales.$prt$]::text[],
          $prt$Visitadores médicos y representantes de ventas farmacéuticas que presentan el interferón alfa-2b en colirio a oftalmólogos, especialistas en córnea y superficie ocular y químicos farmacéuticos de centrales de mezclas, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.$prt$,
          360, 'Edvanta', 'borrador', 'asincronica', NULL, 'profesionales', 60000)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 1. La neoplasia escamosa de la superficie ocular$prt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Introducción al curso: la neoplasia escamosa de la superficie ocular$prt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar qué es la neoplasia escamosa de la superficie ocular y por qué se trata con medicamentos tópicos.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar qué es la neoplasia escamosa de la superficie ocular y por qué se trata con medicamentos tópicos.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Diagnóstico: clínica, citología y tomografía de coherencia óptica$prt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Describir cómo confirma el oftalmólogo el diagnóstico y cómo sigue la respuesta.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> describir cómo confirma el oftalmólogo el diagnóstico y cómo sigue la respuesta.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Opciones de tratamiento: cirugía y quimioterapia tópica$prt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Comparar la cirugía con la quimioterapia e inmunoterapia tópicas.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> comparar la cirugía con la quimioterapia e inmunoterapia tópicas.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 2. El interferón alfa-2b en colirio$prt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Farmacología del interferón alfa-2b$prt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar los efectos antiproliferativos, antivirales e inmunomoduladores del interferón alfa-2b.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar los efectos antiproliferativos, antivirales e inmunomoduladores del interferón alfa-2b.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La preparación magistral oftálmica: elaboración, estabilidad y conservación$prt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar cómo se elabora un colirio magistral estéril y por qué tiene una fecha límite de uso corta.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar cómo se elabora un colirio magistral estéril y por qué tiene una fecha límite de uso corta.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Esquemas de uso descritos en la literatura$prt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Describir los esquemas de instilación y duración publicados.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> describir los esquemas de instilación y duración publicados.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 3. Evidencia y seguridad$prt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La evidencia clínica del interferón tópico$prt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Interpretar los estudios de resolución y recurrencia con interferón tópico.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> interpretar los estudios de resolución y recurrencia con interferón tópico.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Interferón frente a mitomicina C y 5-fluorouracilo$prt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Comparar eficacia, tolerancia y costo de las tres opciones tópicas.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> comparar eficacia, tolerancia y costo de las tres opciones tópicas.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Seguridad, tolerancia y farmacovigilancia$prt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer las reacciones adversas oculares y cómo se reporta un evento adverso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer las reacciones adversas oculares y cómo se reporta un evento adverso.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 4. Comunicación responsable con el profesional de la salud$prt$, 3)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Preparaciones magistrales: qué permite y qué prohíbe la norma colombiana$prt$, 'Unidad 4 · Clase 4.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar las reglas de prescripción, elaboración y comunicación de las preparaciones magistrales.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar las reglas de prescripción, elaboración y comunicación de las preparaciones magistrales.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Preguntas frecuentes del oftalmólogo$prt$, 'Unidad 4 · Clase 4.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Responder las preguntas frecuentes de un oftalmólogo con evidencia y sin promesas.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> responder las preguntas frecuentes de un oftalmólogo con evidencia y sin promesas.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Proyecto final: plan de visita científica para el interferón en colirio$prt$, 'Unidad 4 · Clase 4.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Preparar una visita de información científica sostenida en evidencia y su revisión regulatoria.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> preparar una visita de información científica sostenida en evidencia y su revisión regulatoria.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
END $pr15$;

-- ─── Curso de interferón alfa-2b en colirio para pacientes ───
DO $pr16$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $prt$Curso de interferón alfa-2b en colirio para pacientes$prt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $prt$Curso de interferón alfa-2b en colirio para pacientes$prt$, $prt$Para quienes usan gotas de interferón alfa-2b preparadas por una central de mezclas: qué es la lesión en la superficie del ojo, cómo actúan las gotas, cómo aplicarlas, cómo guardarlas en la nevera y hasta cuándo usarlas, qué molestias son esperables y cómo seguir los controles.$prt$,
          $prt$<p>Para quienes usan gotas de interferón alfa-2b preparadas por una central de mezclas: qué es la lesión en la superficie del ojo, cómo actúan las gotas, cómo aplicarlas, cómo guardarlas en la nevera y hasta cuándo usarlas, qué molestias son esperables y cómo seguir los controles.</p><h2>Qué vas a lograr</h2><p>Que la persona use sus gotas de interferón con seguridad: las aplique con buena técnica, las guarde en la nevera, respete la fecha límite de uso, reconozca las molestias esperables y las señales de alarma y asista a sus controles.</p><h2>Para quién es</h2><p>Personas a quienes su oftalmólogo les formuló gotas de interferón alfa-2b preparadas en una central de mezclas, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.</p><h2>Cómo está organizado</h2><p>Tres unidades de tres clases cortas (3 horas), escritas en lenguaje sencillo, con imágenes, preguntas de repaso y un plan personal al final. Todo lo que dice está respaldado por fuentes científicas recientes.</p><h2>Temario</h2><ul><li><strong>Unidad 1. Entender tu tratamiento</strong>: para qué son tus gotas de interferón; Cómo se confirma el diagnóstico y cómo se sigue; Cómo actúa el interferón.</li><li><strong>Unidad 2. Usar bien las gotas</strong>: Aplicar las gotas paso a paso; Nevera y fecha límite de uso; Molestias frecuentes y señales de alarma.</li><li><strong>Unidad 3. Vivir con el tratamiento</strong>: Proteger los ojos del sol; Tus controles con el oftalmólogo; Mi plan personal con las gotas de interferón.</li></ul><h2>Importante</h2><p>Este curso es educativo. No diagnostica, no reemplaza la consulta y no cambia tu tratamiento: cualquier cambio de dosis lo decide tu médico. Si tienes un síntoma de alarma, acude a urgencias.</p>$prt$,
          $prt$Mi tratamiento$prt$, $prt$Mi Tratamiento$prt$, 'basico', ARRAY[$prt$Interferón alfa-2b$prt$, $prt$Gotas para los ojos$prt$, $prt$Superficie ocular$prt$, $prt$Educación para pacientes$prt$]::text[],
          $prt$Que la persona use sus gotas de interferón con seguridad: las aplique con buena técnica, las guarde en la nevera, respete la fecha límite de uso, reconozca las molestias esperables y las señales de alarma y asista a sus controles.$prt$,
          ARRAY[$prt$Explicar con palabras sencillas para qué son las gotas de interferón.$prt$, $prt$Aplicar las gotas con la técnica correcta.$prt$, $prt$Guardar el frasco en la nevera y respetar la fecha límite de uso.$prt$, $prt$Reconocer las molestias esperables y las señales de alarma.$prt$]::text[],
          $prt$Personas a quienes su oftalmólogo les formuló gotas de interferón alfa-2b preparadas en una central de mezclas, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.$prt$,
          180, 'Edvanta', 'borrador', 'asincronica', NULL, 'pacientes', NULL)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 1. Entender tu tratamiento$prt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Introducción al curso: para qué son tus gotas de interferón$prt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Entender qué lesión trata tu oftalmólogo y qué busca con las gotas.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> entender qué lesión trata tu oftalmólogo y qué busca con las gotas.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cómo se confirma el diagnóstico y cómo se sigue$prt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Saber qué exámenes te hacen y cómo se mide la respuesta.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> saber qué exámenes te hacen y cómo se mide la respuesta.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cómo actúa el interferón$prt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Entender cómo las gotas de interferón actúan sobre la lesión.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> entender cómo las gotas de interferón actúan sobre la lesión.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 2. Usar bien las gotas$prt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Aplicar las gotas paso a paso$prt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Aplicar las gotas con las manos limpias, sin tocar el ojo con el gotero.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> aplicar las gotas con las manos limpias, sin tocar el ojo con el gotero.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Nevera y fecha límite de uso$prt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Guardar el frasco entre 2 y 8 °C y no usarlo después de su fecha límite de uso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> guardar el frasco entre 2 y 8 °C y no usarlo después de su fecha límite de uso.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Molestias frecuentes y señales de alarma$prt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer las molestias esperables y los signos que obligan a consultar.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer las molestias esperables y los signos que obligan a consultar.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 3. Vivir con el tratamiento$prt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Proteger los ojos del sol$prt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Proteger los ojos de la radiación ultravioleta durante y después del tratamiento.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> proteger los ojos de la radiación ultravioleta durante y después del tratamiento.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Tus controles con el oftalmólogo$prt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Preparar los controles y saber qué contarle al oftalmólogo.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> preparar los controles y saber qué contarle al oftalmólogo.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Mi plan personal con las gotas de interferón$prt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Armar tu plan de aplicación, conservación y controles.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> armar tu plan de aplicación, conservación y controles.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
END $pr16$;

-- ─── Curso de cosméticos para visitadores médicos ───
DO $pr17$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $prt$Curso de cosméticos para visitadores médicos$prt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $prt$Curso de cosméticos para visitadores médicos$prt$, $prt$Formación científica y regulatoria para presentar productos cosméticos: qué es un cosmético y qué no, la piel como barrera, los ingredientes y la nomenclatura INCI, la notificación sanitaria obligatoria andina, la seguridad de ingredientes como el mentol, el alcanfor y el salicilato de metilo, la cosmetovigilancia y la frontera entre un claim cosmético y uno terapéutico.$prt$,
          $prt$<p>Formación científica y regulatoria para presentar productos cosméticos: qué es un cosmético y qué no, la piel como barrera, los ingredientes y la nomenclatura INCI, la notificación sanitaria obligatoria andina, la seguridad de ingredientes como el mentol, el alcanfor y el salicilato de metilo, la cosmetovigilancia y la frontera entre un claim cosmético y uno terapéutico.</p><h2>Objetivo</h2><p>Que el visitador médico presente un cosmético con rigor: lo distinga de un medicamento, explique sus ingredientes y su seguridad, conozca la notificación sanitaria obligatoria andina y nunca le atribuya beneficios terapéuticos.</p><h2>Para quién es</h2><p>Visitadores médicos y representantes de ventas farmacéuticas que presentan productos cosméticos a dermatólogos, médicos generales, químicos farmacéuticos y equipos de droguerías, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.</p><h2>Cómo está organizado</h2><p>Cuatro unidades de tres clases (6 horas). Cada clase abre con un caso, enseña con lectura citada en norma Vancouver con fuentes de los últimos cinco años, figuras de artículos científicos, diagramas y tablas, y cierra con un ejemplo resuelto, una práctica con pistas, un caso para decidir y un repaso. La última clase es un proyecto final: un plan de visita revisado contra la norma.</p><h2>Temario</h2><ul><li><strong>Unidad 1. Qué es un cosmético</strong>: qué es un cosmético y qué no; La piel como barrera: absorción y sensibilidad; Ingredientes y nomenclatura INCI.</li><li><strong>Unidad 2. Las reglas de los cosméticos</strong>: La notificación sanitaria obligatoria en la Comunidad Andina; Buenas prácticas de manufactura y calidad cosmética; Etiquetado y declaraciones permitidas.</li><li><strong>Unidad 3. Seguridad cosmética</strong>: Irritación, alergia y fotosensibilidad; Mentol, alcanfor y salicilato de metilo: lo que hay que saber; Cosmetovigilancia: reportar un efecto indeseado.</li><li><strong>Unidad 4. Comunicación responsable</strong>: Cosmético o medicamento: la frontera de los claims; Preguntas frecuentes del médico, del químico farmacéutico y del consumidor; Proyecto final: plan de visita para un cosmético.</li></ul><h2>Para instituciones</h2><p>Laboratorios, distribuidoras y operadores logísticos pueden asignar este curso a toda su fuerza de visita desde el aula de Edvanta y seguir el avance de cada persona. El curso trata la molécula con su denominación común; el material de marca de cada laboratorio se dicta en un curso de empresa dentro del aula.</p><h2>Curso hermano para pacientes</h2><p>Curso de uso seguro de cosméticos para pacientes: la misma molécula explicada a quien la usa, en lenguaje sencillo, dentro de Edvanta Contigo.</p>$prt$,
          $prt$Visita médica por producto$prt$, $prt$Visita Médica por Producto$prt$, 'basico', ARRAY[$prt$Cosméticos$prt$, $prt$Notificación sanitaria obligatoria$prt$, $prt$Decisión 516$prt$, $prt$Cosmetovigilancia$prt$, $prt$Visita médica$prt$]::text[],
          $prt$Que el visitador médico presente un cosmético con rigor: lo distinga de un medicamento, explique sus ingredientes y su seguridad, conozca la notificación sanitaria obligatoria andina y nunca le atribuya beneficios terapéuticos.$prt$,
          ARRAY[$prt$Distinguir un cosmético de un medicamento según la norma andina.$prt$, $prt$Leer una fórmula en nomenclatura INCI y explicar la función de cada ingrediente.$prt$, $prt$Explicar la notificación sanitaria obligatoria y el etiquetado cosmético.$prt$, $prt$Reconocer los riesgos de ingredientes como el mentol, el alcanfor y el salicilato de metilo.$prt$, $prt$Redactar mensajes cosméticos sin claims terapéuticos.$prt$]::text[],
          $prt$Visitadores médicos y representantes de ventas farmacéuticas que presentan productos cosméticos a dermatólogos, médicos generales, químicos farmacéuticos y equipos de droguerías, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.$prt$,
          360, 'Edvanta', 'borrador', 'asincronica', NULL, 'profesionales', 60000)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 1. Qué es un cosmético$prt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Introducción al curso: qué es un cosmético y qué no$prt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Distinguir un cosmético de un medicamento y de un producto fitoterapéutico según la norma.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> distinguir un cosmético de un medicamento y de un producto fitoterapéutico según la norma.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La piel como barrera: absorción y sensibilidad$prt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar cómo la barrera de la piel limita la absorción y qué la vuelve sensible.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar cómo la barrera de la piel limita la absorción y qué la vuelve sensible.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Ingredientes y nomenclatura INCI$prt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Leer una fórmula en nomenclatura INCI y explicar la función de cada ingrediente.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> leer una fórmula en nomenclatura INCI y explicar la función de cada ingrediente.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 2. Las reglas de los cosméticos$prt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La notificación sanitaria obligatoria en la Comunidad Andina$prt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar qué es la notificación sanitaria obligatoria, quién la tiene y cuánto dura.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar qué es la notificación sanitaria obligatoria, quién la tiene y cuánto dura.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Buenas prácticas de manufactura y calidad cosmética$prt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar qué garantizan las buenas prácticas de manufactura cosmética y los controles microbiológicos.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar qué garantizan las buenas prácticas de manufactura cosmética y los controles microbiológicos.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Etiquetado y declaraciones permitidas$prt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Revisar una etiqueta cosmética y reconocer lo que debe y lo que no puede decir.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> revisar una etiqueta cosmética y reconocer lo que debe y lo que no puede decir.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 3. Seguridad cosmética$prt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Irritación, alergia y fotosensibilidad$prt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer las reacciones adversas cutáneas más frecuentes y cómo se previenen.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer las reacciones adversas cutáneas más frecuentes y cómo se previenen.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Mentol, alcanfor y salicilato de metilo: lo que hay que saber$prt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar el efecto y los riesgos de estos ingredientes, en especial en niños.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar el efecto y los riesgos de estos ingredientes, en especial en niños.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cosmetovigilancia: reportar un efecto indeseado$prt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Explicar cómo se reporta un efecto indeseado por un cosmético en Colombia.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> explicar cómo se reporta un efecto indeseado por un cosmético en Colombia.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 4. Comunicación responsable$prt$, 3)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cosmético o medicamento: la frontera de los claims$prt$, 'Unidad 4 · Clase 4.1', 0, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Diferenciar un claim cosmético de uno terapéutico y reescribir los que cruzan la frontera.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> diferenciar un claim cosmético de uno terapéutico y reescribir los que cruzan la frontera.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Preguntas frecuentes del médico, del químico farmacéutico y del consumidor$prt$, 'Unidad 4 · Clase 4.2', 1, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Responder las preguntas frecuentes sin atribuir al cosmético efectos que no tiene.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> responder las preguntas frecuentes sin atribuir al cosmético efectos que no tiene.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Proyecto final: plan de visita para un cosmético$prt$, 'Unidad 4 · Clase 4.3', 2, 'manual', 30, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Preparar una visita completa con mensajes cosméticos y su revisión regulatoria.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> preparar una visita completa con mensajes cosméticos y su revisión regulatoria.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
END $pr17$;

-- ─── Curso de uso seguro de cosméticos para pacientes ───
DO $pr18$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = $prt$Curso de uso seguro de cosméticos para pacientes$prt$ AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', $prt$Curso de uso seguro de cosméticos para pacientes$prt$, $prt$Para quienes usan cosméticos en casa, como los aceites relajantes con mentol y alcanfor: qué puede y qué no puede hacer un cosmético, cómo leer la etiqueta, cómo hacer una prueba en la piel, cómo usarlos con seguridad cerca de los niños, cuándo un síntoma necesita un médico y cómo reportar una reacción.$prt$,
          $prt$<p>Para quienes usan cosméticos en casa, como los aceites relajantes con mentol y alcanfor: qué puede y qué no puede hacer un cosmético, cómo leer la etiqueta, cómo hacer una prueba en la piel, cómo usarlos con seguridad cerca de los niños, cuándo un síntoma necesita un médico y cómo reportar una reacción.</p><h2>Qué vas a lograr</h2><p>Que la persona use los cosméticos con seguridad: lea su etiqueta, haga una prueba en la piel, los mantenga lejos de los niños y de la piel lesionada, sepa cuándo consultar y cómo reportar una reacción.</p><h2>Para quién es</h2><p>Personas que usan cosméticos en casa, en especial aceites y productos con mentol, alcanfor o salicilato de metilo, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.</p><h2>Cómo está organizado</h2><p>Tres unidades de tres clases cortas (3 horas), escritas en lenguaje sencillo, con imágenes, preguntas de repaso y un plan personal al final. Todo lo que dice está respaldado por fuentes científicas recientes.</p><h2>Temario</h2><ul><li><strong>Unidad 1. Conocer lo que usas</strong>: qué puede y qué no puede hacer un cosmético; Leer la etiqueta y la lista de ingredientes; La prueba en la piel y las alergias.</li><li><strong>Unidad 2. Usarlos con seguridad</strong>: Aceites con mentol y alcanfor: uso seguro; Niños, embarazo y piel lesionada; Guardar y desechar los cosméticos.</li><li><strong>Unidad 3. Cuándo consultar</strong>: Cuándo un síntoma necesita un médico y no un cosmético; Cómo reportar una reacción a un cosmético; Mi rutina segura de cuidado.</li></ul><h2>Importante</h2><p>Este curso es educativo. No diagnostica, no reemplaza la consulta y no cambia tu tratamiento: cualquier cambio de dosis lo decide tu médico. Si tienes un síntoma de alarma, acude a urgencias.</p>$prt$,
          $prt$Mi tratamiento$prt$, $prt$Mi Tratamiento$prt$, 'basico', ARRAY[$prt$Cosméticos$prt$, $prt$Cuidado de la piel$prt$, $prt$Seguridad en casa$prt$, $prt$Educación para pacientes$prt$]::text[],
          $prt$Que la persona use los cosméticos con seguridad: lea su etiqueta, haga una prueba en la piel, los mantenga lejos de los niños y de la piel lesionada, sepa cuándo consultar y cómo reportar una reacción.$prt$,
          ARRAY[$prt$Explicar con palabras sencillas qué puede y qué no puede hacer un cosmético.$prt$, $prt$Leer la etiqueta y la lista de ingredientes.$prt$, $prt$Usar aceites con mentol y alcanfor con seguridad, lejos de los niños.$prt$, $prt$Reconocer cuándo un síntoma necesita un médico.$prt$, $prt$Reportar una reacción a un cosmético.$prt$]::text[],
          $prt$Personas que usan cosméticos en casa, en especial aceites y productos con mentol, alcanfor o salicilato de metilo, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.$prt$,
          180, 'Edvanta', 'borrador', 'asincronica', NULL, 'pacientes', NULL)
  RETURNING id INTO v_curso;

  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 1. Conocer lo que usas$prt$, 0)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Introducción al curso: qué puede y qué no puede hacer un cosmético$prt$, 'Unidad 1 · Clase 1.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Entender la diferencia entre un cosmético y un medicamento.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> entender la diferencia entre un cosmético y un medicamento.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Leer la etiqueta y la lista de ingredientes$prt$, 'Unidad 1 · Clase 1.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Encontrar en la etiqueta los ingredientes, las advertencias y el número de notificación sanitaria.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> encontrar en la etiqueta los ingredientes, las advertencias y el número de notificación sanitaria.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$La prueba en la piel y las alergias$prt$, 'Unidad 1 · Clase 1.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Hacer una prueba en una zona pequeña de la piel antes de usar un producto nuevo.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> hacer una prueba en una zona pequeña de la piel antes de usar un producto nuevo.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 2. Usarlos con seguridad$prt$, 1)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Aceites con mentol y alcanfor: uso seguro$prt$, 'Unidad 2 · Clase 2.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Usar estos aceites solo sobre la piel sana y en la cantidad indicada.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> usar estos aceites solo sobre la piel sana y en la cantidad indicada.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Niños, embarazo y piel lesionada$prt$, 'Unidad 2 · Clase 2.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Mantener estos productos lejos de los niños y saber cuándo no usarlos.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> mantener estos productos lejos de los niños y saber cuándo no usarlos.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Guardar y desechar los cosméticos$prt$, 'Unidad 2 · Clase 2.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Guardar los cosméticos en buenas condiciones y reconocer cuándo ya no sirven.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> guardar los cosméticos en buenas condiciones y reconocer cuándo ya no sirven.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, $prt$Unidad 3. Cuándo consultar$prt$, 2)
  RETURNING id INTO v_unidad;
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cuándo un síntoma necesita un médico y no un cosmético$prt$, 'Unidad 3 · Clase 3.1', 0, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reconocer los dolores y síntomas que hay que consultar en lugar de tratarlos con un cosmético.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reconocer los dolores y síntomas que hay que consultar en lugar de tratarlos con un cosmético.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Cómo reportar una reacción a un cosmético$prt$, 'Unidad 3 · Clase 3.2', 1, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Reportar una reacción al fabricante y a la autoridad sanitaria.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> reportar una reacción al fabricante y a la autoridad sanitaria.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, $prt$Mi rutina segura de cuidado$prt$, 'Unidad 3 · Clase 3.3', 2, 'manual', 20, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, $prj${"tone":"info","title":"En esta clase","html":"<p>Armar una rutina de cuidado segura para ti y tu familia.</p>"}$prj$::jsonb);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, $prj${"html":"<p><strong>Al terminar podrás:</strong> armar una rutina de cuidado segura para ti y tu familia.</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>"}$prj$::jsonb);
END $pr18$;
