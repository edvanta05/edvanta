-- ============================================================
--  260_tildes_rutas.sql
--
--  Las 11 rutas de /rutas se sembraron sin tildes: «Quimicos
--  farmaceuticos», «Reconocer senales», «criterios de aceptacion». Se
--  leen en la página de cada ruta, en su descripción para buscadores y
--  en lo que copian los asistentes de IA. Se corrige solo la
--  ortografía, sin cambiar una sola palabra ni el sentido.
--
--  Igual que la 074 (tildes de competencias): cada UPDATE exige el
--  texto anterior exacto, así que si alguien ya lo editó desde la
--  administración, no se toca. updated_at cambia para que el mapa del
--  sitio avise a los buscadores.
--
--  49 textos: 8 de la ruta, 6 listas de logros y 35 de los pasos.
-- ============================================================

UPDATE learning_paths SET outcomes = ARRAY['Comprender el sistema de calidad', 'Investigar desviaciones y CAPA', 'Evaluar riesgos y cambios', 'Preparar una postulación a QA']::TEXT[], updated_at = NOW()
 WHERE slug = 'aseguramiento-de-calidad-desde-cero' AND outcomes = ARRAY['Comprender el sistema de calidad', 'Investigar desviaciones y CAPA', 'Evaluar riesgos y cambios', 'Preparar una postulacion a QA']::TEXT[];

UPDATE learning_path_steps SET title = 'Industria farmacéutica'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'aseguramiento-de-calidad-desde-cero')
   AND step_order = 1 AND title = 'Industria farmaceutica';

UPDATE learning_path_steps SET description = 'Relaciona procesos, responsabilidades, indicadores y revisión del sistema de calidad.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'aseguramiento-de-calidad-desde-cero')
   AND step_order = 3 AND description = 'Relaciona procesos, responsabilidades, indicadores y revision del sistema de calidad.';

UPDATE learning_path_steps SET title = 'Documentación'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'aseguramiento-de-calidad-desde-cero')
   AND step_order = 4 AND title = 'Documentacion';

UPDATE learning_path_steps SET description = 'Practica la escritura, revisión y control trazable de procedimientos y registros.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'aseguramiento-de-calidad-desde-cero')
   AND step_order = 4 AND description = 'Practica la escritura, revision y control trazable de procedimientos y registros.';

UPDATE learning_path_steps SET description = 'Conecta causa raíz, acciones, responsables, plazos y verificación de efectividad.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'aseguramiento-de-calidad-desde-cero')
   AND step_order = 6 AND description = 'Conecta causa raiz, acciones, responsables, plazos y verificacion de efectividad.';

UPDATE learning_path_steps SET description = 'Prioriza decisiones y controles mediante una evaluación estructurada de riesgos.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'aseguramiento-de-calidad-desde-cero')
   AND step_order = 8 AND description = 'Prioriza decisiones y controles mediante una evaluacion estructurada de riesgos.';

UPDATE learning_path_steps SET description = 'Comprende protocolos, criterios de aceptación, ejecución y mantenimiento del estado validado.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'aseguramiento-de-calidad-desde-cero')
   AND step_order = 10 AND description = 'Comprende protocolos, criterios de aceptacion, ejecucion y mantenimiento del estado validado.';

UPDATE learning_path_steps SET description = 'Convierte proyectos, prácticas y resultados verificables en evidencia profesional relevante.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'aseguramiento-de-calidad-desde-cero')
   AND step_order = 13 AND description = 'Convierte proyectos, practicas y resultados verificables en evidencia profesional relevante.';

UPDATE learning_path_steps SET description = 'Prepara ejemplos concretos sobre documentación, riesgo, desviaciones y trabajo en equipo.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'aseguramiento-de-calidad-desde-cero')
   AND step_order = 14 AND description = 'Prepara ejemplos concretos sobre documentacion, riesgo, desviaciones y trabajo en equipo.';

UPDATE learning_paths SET outcomes = ARRAY['Interpretar requisitos', 'Organizar expedientes', 'Evaluar cambios', 'Comunicar evidencia técnica']::TEXT[], updated_at = NOW()
 WHERE slug = 'asuntos-regulatorios' AND outcomes = ARRAY['Interpretar requisitos', 'Organizar expedientes', 'Evaluar cambios', 'Comunicar evidencia tecnica']::TEXT[];

UPDATE learning_path_steps SET title = 'Expediente técnico'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'asuntos-regulatorios')
   AND step_order = 2 AND title = 'Expediente tecnico';

UPDATE learning_path_steps SET description = 'Organiza evidencia científica, de calidad y administrativa.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'asuntos-regulatorios')
   AND step_order = 2 AND description = 'Organiza evidencia cientifica, de calidad y administrativa.';

UPDATE learning_paths SET audience = 'Personas interesadas en análisis, laboratorio y decisiones basadas en especificaciones.', updated_at = NOW()
 WHERE slug = 'control-de-calidad' AND audience = 'Personas interesadas en analisis, laboratorio y decisiones basadas en especificaciones.';

UPDATE learning_paths SET outcomes = ARRAY['Aplicar buenas prácticas de laboratorio', 'Interpretar resultados', 'Gestionar OOS y OOT', 'Documentar con integridad de datos']::TEXT[], updated_at = NOW()
 WHERE slug = 'control-de-calidad' AND outcomes = ARRAY['Aplicar buenas practicas de laboratorio', 'Interpretar resultados', 'Gestionar OOS y OOT', 'Documentar con integridad de datos']::TEXT[];

UPDATE learning_path_steps SET description = 'Comprende especificaciones, muestreo, ensayos y decisiones de liberación.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'control-de-calidad')
   AND step_order = 1 AND description = 'Comprende especificaciones, muestreo, ensayos y decisiones de liberacion.';

UPDATE learning_path_steps SET title = 'Buenas prácticas e integridad de datos'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'control-de-calidad')
   AND step_order = 2 AND title = 'Buenas practicas e integridad de datos';

UPDATE learning_path_steps SET title = 'Datos en el sector farmacéutico'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'datos-para-la-industria-farmaceutica')
   AND step_order = 1 AND title = 'Datos en el sector farmaceutico';

UPDATE learning_path_steps SET title = 'Excel y preparación de datos'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'datos-para-la-industria-farmaceutica')
   AND step_order = 2 AND title = 'Excel y preparacion de datos';

UPDATE learning_paths SET summary = 'Desarrolla criterio para gestionar casos, evaluar causalidad y comunicar información de seguridad.', updated_at = NOW()
 WHERE slug = 'farmacovigilancia' AND summary = 'Desarrolla criterio para gestionar casos, evaluar causalidad y comunicar informacion de seguridad.';

UPDATE learning_paths SET audience = 'Químicos farmacéuticos y profesionales de salud interesados en Drug Safety.', updated_at = NOW()
 WHERE slug = 'farmacovigilancia' AND audience = 'Quimicos farmaceuticos y profesionales de salud interesados en Drug Safety.';

UPDATE learning_paths SET outcomes = ARRAY['Gestionar casos de seguridad', 'Evaluar causalidad', 'Reconocer señales', 'Proteger datos sensibles']::TEXT[], updated_at = NOW()
 WHERE slug = 'farmacovigilancia' AND outcomes = ARRAY['Gestionar casos de seguridad', 'Evaluar causalidad', 'Reconocer senales', 'Proteger datos sensibles']::TEXT[];

UPDATE learning_path_steps SET description = 'Comprende responsabilidades, flujos y protección de datos.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'farmacovigilancia')
   AND step_order = 1 AND description = 'Comprende responsabilidades, flujos y proteccion de datos.';

UPDATE learning_path_steps SET description = 'Practica recepción, validación y seguimiento de información.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'farmacovigilancia')
   AND step_order = 2 AND description = 'Practica recepcion, validacion y seguimiento de informacion.';

UPDATE learning_path_steps SET title = 'Causalidad y señales'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'farmacovigilancia')
   AND step_order = 3 AND title = 'Causalidad y senales';

UPDATE learning_path_steps SET description = 'Diferencia evaluación individual de casos y análisis agregado.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'farmacovigilancia')
   AND step_order = 3 AND description = 'Diferencia evaluacion individual de casos y analisis agregado.';

UPDATE learning_path_steps SET description = 'Comprende producto, usuario, función y seguridad.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'formulacion-cosmetica')
   AND step_order = 1 AND description = 'Comprende producto, usuario, funcion y seguridad.';

UPDATE learning_path_steps SET title = 'Formulación y materias primas'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'formulacion-cosmetica')
   AND step_order = 2 AND title = 'Formulacion y materias primas';

UPDATE learning_paths SET audience = 'Profesionales farmacéuticos que quieren incorporar IA de manera responsable.', updated_at = NOW()
 WHERE slug = 'ia-para-profesionales-farmaceuticos' AND audience = 'Profesionales farmaceuticos que quieren incorporar IA de manera responsable.';

UPDATE learning_paths SET outcomes = ARRAY['Evaluar casos de uso', 'Preparar datos confiables', 'Usar IA con supervisión', 'Documentar riesgos y límites']::TEXT[], updated_at = NOW()
 WHERE slug = 'ia-para-profesionales-farmaceuticos' AND outcomes = ARRAY['Evaluar casos de uso', 'Preparar datos confiables', 'Usar IA con supervision', 'Documentar riesgos y limites']::TEXT[];

UPDATE learning_path_steps SET description = 'Diferencia automatización, predicción y apoyo a decisiones.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'ia-para-profesionales-farmaceuticos')
   AND step_order = 1 AND description = 'Diferencia automatizacion, prediccion y apoyo a decisiones.';

UPDATE learning_path_steps SET description = 'Diseña verificaciones humanas y criterios de aceptación.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'ia-para-profesionales-farmaceuticos')
   AND step_order = 3 AND description = 'Disena verificaciones humanas y criterios de aceptacion.';

UPDATE learning_path_steps SET description = 'Documenta valor, riesgos, evidencia y límites de una solución.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'ia-para-profesionales-farmaceuticos')
   AND step_order = 4 AND description = 'Documenta valor, riesgos, evidencia y limites de una solucion.';

UPDATE learning_paths SET audience = 'Profesionales curiosos que buscan trabajar en formulación, desarrollo o innovación.', updated_at = NOW()
 WHERE slug = 'investigacion-y-desarrollo' AND audience = 'Profesionales curiosos que buscan trabajar en formulacion, desarrollo o innovacion.';

UPDATE learning_path_steps SET description = 'Define variables, controles, criterios y análisis.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'investigacion-y-desarrollo')
   AND step_order = 2 AND description = 'Define variables, controles, criterios y analisis.';

UPDATE learning_path_steps SET title = 'Formulación y estabilidad'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'investigacion-y-desarrollo')
   AND step_order = 3 AND title = 'Formulacion y estabilidad';

UPDATE learning_path_steps SET description = 'Relaciona composición, proceso, empaque y desempeño.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'investigacion-y-desarrollo')
   AND step_order = 3 AND description = 'Relaciona composicion, proceso, empaque y desempeno.';

UPDATE learning_paths SET summary = 'Fortalece lectura crítica, comunicación científica y gestión de proyectos para intercambio médico responsable.', updated_at = NOW()
 WHERE slug = 'medical-affairs' AND summary = 'Fortalece lectura critica, comunicacion cientifica y gestion de proyectos para intercambio medico responsable.';

UPDATE learning_paths SET audience = 'Profesionales con base científica interesados en asuntos médicos y evidencia.', updated_at = NOW()
 WHERE slug = 'medical-affairs' AND audience = 'Profesionales con base cientifica interesados en asuntos medicos y evidencia.';

UPDATE learning_path_steps SET description = 'Comprende intercambio científico, evidencia y límites promocionales.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'medical-affairs')
   AND step_order = 1 AND description = 'Comprende intercambio cientifico, evidencia y limites promocionales.';

UPDATE learning_path_steps SET title = 'Lectura crítica'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'medical-affairs')
   AND step_order = 2 AND title = 'Lectura critica';

UPDATE learning_path_steps SET description = 'Evalúa diseño, resultados, relevancia y limitaciones de estudios.'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'medical-affairs')
   AND step_order = 2 AND description = 'Evalua diseno, resultados, relevancia y limitaciones de estudios.';

UPDATE learning_path_steps SET title = 'Comunicación científica'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'medical-affairs')
   AND step_order = 3 AND title = 'Comunicacion cientifica';

UPDATE learning_path_steps SET title = 'BPM en producción'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'produccion-farmaceutica')
   AND step_order = 1 AND title = 'BPM en produccion';

UPDATE learning_paths SET audience = 'Profesionales de calidad, laboratorio, ingeniería o producción que quieren avanzar hacia validaciones.', updated_at = NOW()
 WHERE slug = 'validaciones-farmaceuticas' AND audience = 'Profesionales de calidad, laboratorio, ingenieria o produccion que quieren avanzar hacia validaciones.';

UPDATE learning_paths SET outcomes = ARRAY['Preparar protocolos', 'Definir criterios de aceptación', 'Gestionar desviaciones', 'Mantener el estado validado']::TEXT[], updated_at = NOW()
 WHERE slug = 'validaciones-farmaceuticas' AND outcomes = ARRAY['Preparar protocolos', 'Definir criterios de aceptacion', 'Gestionar desviaciones', 'Mantener el estado validado']::TEXT[];

UPDATE learning_path_steps SET title = 'Ciclo de vida de validación'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'validaciones-farmaceuticas')
   AND step_order = 1 AND title = 'Ciclo de vida de validacion';

UPDATE learning_path_steps SET title = 'Protocolos y criterios de aceptación'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'validaciones-farmaceuticas')
   AND step_order = 2 AND title = 'Protocolos y criterios de aceptacion';

UPDATE learning_path_steps SET title = 'Ejecución y desviaciones'
 WHERE learning_path_id = (SELECT id FROM learning_paths WHERE slug = 'validaciones-farmaceuticas')
   AND step_order = 3 AND title = 'Ejecucion y desviaciones';
