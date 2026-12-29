/**
 * Genera api/migrations/318_aula_studio_plantillas.sql: las plantillas de
 * clase de las 16 áreas para Edvanta Studio.
 *
 *   node scripts/generar-plantillas-studio.mjs
 *
 * Son andamiajes: cada texto empieza por «Escribe aquí» y dice qué poner y
 * de dónde sacarlo. No afirman nada. Mientras quede uno sin reemplazar, la
 * clase no se puede aprobar (formatos.js).
 */
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FORMATOS } from '../api/lib/aula/studio/formatos.js';

const E = 'Escribe aquí';
const p = (t) => `<p>${E} ${t}</p>`;
const flujo = (titulo, pasos, vuelve) => ({
  tipo: 'flujo', datos: {
    titulo, fuente: `${E} de qué norma o procedimiento sale este flujo`,
    nodos: pasos.map(([texto, tipo = 'proceso'], i) => ({ id: 'ABCDEFGHIJ'[i], texto: `${E} ${texto}`, tipo })),
    conexiones: [...pasos.slice(1).map((_, i) => ({ de: 'ABCDEFGHIJ'[i], a: 'ABCDEFGHIJ'[i + 1], texto: pasos[i][1] === 'decision' ? 'Sí' : '' })), ...(vuelve ? [{ de: vuelve[0], a: vuelve[1], texto: 'No' }] : [])],
  },
});
const tabla = (titulo, columnas, filas) => ({ tipo: 'tabla', datos: { titulo, columnas, filas: filas.map((f) => columnas.map((c, i) => (i === 0 && f ? f : `${E} ${c.toLowerCase()}`))), fuente: `${E} de dónde salen estos datos` } });

/**
 * Cada área: a quién le sirve, qué conceptos pedir, cómo se desarrolla, qué
 * caso conviene, su figura propia, qué práctica y dónde buscar las fuentes.
 */
const AREAS = [
  ['Gestión de calidad', 'Procesos, indicadores y mejora continua.', ['el concepto de calidad que usa tu norma', 'el proceso que se va a gestionar', 'el indicador con el que se mide'],
    ['El proceso y su dueño', 'Cómo se mide', 'Cómo se mejora'], 'un proceso con un resultado fuera de meta: qué se midió, cuánto dio y quién lo notó',
    { tipo: 'ishikawa', datos: { problema: `${E} el problema de calidad que se analiza`, categorias: ['Método', 'Personal', 'Materiales', 'Equipos', 'Medición', 'Entorno'].map((nombre) => ({ nombre, causas: [`${E} una causa posible`] })), fuente: `${E} de dónde salen las causas` } },
    'redactar un indicador con su fórmula, su meta y su frecuencia para un proceso propio', 'la norma de gestión de calidad aplicable en su edición vigente y los documentos de tu autoridad sanitaria'],
  ['Aseguramiento de la calidad', 'Desviaciones, controles de cambio y acciones correctivas.', ['la desviación', 'la acción correctiva y la acción preventiva', 'el control de cambios'],
    ['Detectar y registrar', 'Investigar la causa', 'Corregir y comprobar'], 'una desviación detectada en el proceso: cuándo, en qué lote o servicio y qué se hizo primero',
    flujo('Del hallazgo al cierre', [['cómo se detecta la desviación', 'inicio'], ['quién la registra y dónde'], ['cómo se investiga la causa'], ['qué acción se toma'], ['cómo se sabe si funcionó', 'decision'], ['cómo se cierra', 'fin']], ['E', 'C']),
    'escribir el registro de una desviación y proponer una acción correctiva y una preventiva', 'la norma de buenas prácticas aplicable y las guías oficiales sobre desviaciones y control de cambios'],
  ['Auditoría', 'Planear, ejecutar e informar una auditoría.', ['el criterio de auditoría', 'la evidencia objetiva', 'el hallazgo y su clasificación'],
    ['Preparar la auditoría', 'Reunir evidencia', 'Redactar el informe'], 'una auditoría interna con un hallazgo que admite dos interpretaciones',
    tabla('Del criterio al hallazgo', ['Criterio', 'Evidencia', 'Hallazgo', 'Clasificación'], [null, null, null]),
    'redactar un hallazgo con su criterio, su evidencia y su clasificación, sin opiniones', 'la norma de auditoría de sistemas de gestión vigente y el criterio normativo que se audita'],
  ['Buenas Prácticas de Manufactura (BPM)', 'Requisitos de fabricación y cómo se cumplen.', ['el requisito de BPM que trata la clase', 'el riesgo que ese requisito controla', 'el registro que lo demuestra'],
    ['Qué pide la norma', 'Cómo se hace en planta', 'Cómo se demuestra'], 'un incumplimiento observado en planta: área, etapa y qué producto pudo afectarse',
    tabla('Del requisito al registro', ['Etapa', 'Requisito de la norma', 'Cómo se cumple', 'Registro'], [null, null, null]),
    'recorrer una etapa del proceso y señalar qué registro prueba cada requisito', 'el informe técnico de BPM que adopta tu autoridad sanitaria, con su año, y la resolución que lo adopta'],
  ['Buenas Prácticas de Elaboración (BPE)', 'Preparaciones magistrales y adecuación de medicamentos.', ['la preparación magistral', 'el área y los controles que exige', 'la fecha límite de uso y de dónde sale'],
    ['Evaluar la prescripción', 'Preparar y controlar', 'Etiquetar y liberar'], 'una prescripción que exige una preparación individual y una duda de estabilidad o compatibilidad',
    flujo('De la prescripción a la entrega', [['cómo se recibe la prescripción', 'inicio'], ['qué se verifica antes de preparar', 'decision'], ['cómo se prepara'], ['qué controles se hacen'], ['quién libera y entrega', 'fin']], ['B', 'A']),
    'completar una orden de preparación con sus cálculos y sus controles', 'la norma de buenas prácticas de elaboración de tu país, la farmacopea vigente y los estudios de estabilidad publicados'],
  ['Validaciones', 'Demostrar que un proceso, un equipo o un método cumple.', ['la validación o calificación que trata la clase', 'el protocolo', 'el criterio de aceptación'],
    ['Definir qué se demuestra', 'Ejecutar el protocolo', 'Interpretar los resultados'], 'un protocolo con un resultado fuera del criterio de aceptación',
    tabla('Qué demuestra cada etapa', ['Etapa', 'Qué se demuestra', 'Criterio de aceptación', 'Evidencia'], [null, null, null]),
    'proponer los criterios de aceptación de un protocolo y justificar cada uno con su fuente', 'las guías oficiales de validación aplicables al proceso o al método, y la farmacopea vigente'],
  ['Asuntos regulatorios', 'Trámites, requisitos y ciclo de vida del registro.', ['el trámite que trata la clase', 'el expediente y sus partes', 'la autoridad que decide y sus plazos'],
    ['Qué exige la norma', 'Cómo se arma el expediente', 'Qué pasa después de radicar'], 'un requerimiento de la autoridad con un plazo de respuesta',
    { tipo: 'linea_tiempo', datos: { titulo: 'El trámite en el tiempo', fuente: `${E} la norma que fija estos plazos`, hitos: ['la preparación del expediente', 'la radicación', 'la evaluación y los requerimientos', 'la decisión'].map((t) => ({ cuando: `${E} el plazo`, titulo: `${E} ${t}`, texto: `${E} qué se entrega y quién responde` })) } },
    'revisar un expediente de ejemplo y marcar qué falta, con el artículo que lo exige', 'los decretos y resoluciones vigentes, con su número y su año, tomados de la página oficial de la autoridad'],
  ['Farmacología', 'Mecanismo, cinética, uso y seguridad de un grupo de fármacos.', ['el blanco farmacológico', 'el mecanismo de acción', 'el parámetro farmacocinético que más importa en la práctica'],
    ['Cómo actúa', 'Qué le pasa en el cuerpo', 'Qué hay que vigilar'], 'una persona que recibe el fármaco y presenta un efecto que el mecanismo ayuda a explicar',
    tabla('El grupo de un vistazo', ['Fármaco', 'Mecanismo', 'Indicación autorizada', 'Precauciones'], [null, null, null]),
    'explicar una interacción a partir del mecanismo, con la fuente que la documenta', 'la ficha técnica autorizada, las guías de práctica clínica y las revisiones sistemáticas'],
  ['Farmacoterapia', 'Elegir, iniciar, ajustar y vigilar un tratamiento.', ['el objetivo terapéutico', 'el criterio para elegir el tratamiento', 'el parámetro con el que se sigue la respuesta'],
    ['Definir el objetivo', 'Elegir el tratamiento', 'Vigilar y ajustar'], 'una persona con el diagnóstico, sus otros problemas de salud y lo que ya toma',
    flujo('La decisión terapéutica', [['cómo llega la persona', 'inicio'], ['qué criterio separa las opciones', 'decision'], ['qué se inicia y con qué justificación'], ['cuándo y con qué se evalúa la respuesta', 'fin']], ['B', 'A']),
    'escribir el plan de tratamiento del caso, con el objetivo, el seguimiento y su fuente', 'las guías de práctica clínica vigentes y la ficha técnica autorizada de cada medicamento'],
  ['Farmacia clínica', 'Seguimiento y resultados de la farmacoterapia.', ['el problema relacionado con medicamentos', 'la intervención farmacéutica', 'el resultado que se quiere cambiar'],
    ['Revisar la medicación', 'Intervenir', 'Hacer seguimiento'], 'una persona con varios medicamentos y un resultado que no mejora',
    tabla('Plan de seguimiento', ['Problema', 'Evaluación', 'Intervención', 'Seguimiento'], [null, null, null]),
    'priorizar los problemas del caso y redactar una intervención para el equipo de salud', 'los consensos y métodos de seguimiento farmacoterapéutico publicados y las guías clínicas del problema'],
  ['Farmacovigilancia', 'Detectar, notificar, evaluar y prevenir reacciones adversas.', ['la reacción adversa', 'la causalidad y el método con que se evalúa', 'la señal'],
    ['Detectar', 'Notificar', 'Evaluar y actuar'], 'una sospecha de reacción adversa con fechas de inicio, suspensión y evolución',
    flujo('De la sospecha a la acción', [['qué hace sospechar', 'inicio'], ['qué datos se reúnen'], ['a quién se notifica y en qué plazo'], ['cómo se evalúa la causalidad'], ['qué decisión se toma', 'fin']]),
    'llenar un reporte con los datos del caso y evaluar la causalidad con un método publicado', 'la norma de farmacovigilancia vigente en tu país y las definiciones oficiales de la autoridad'],
  ['Marketing farmacéutico', 'Estrategia y mensajes con sustento y dentro de la norma.', ['el público y su necesidad', 'la propuesta de valor', 'el límite que pone la norma de publicidad'],
    ['Entender al público', 'Construir el mensaje', 'Medir el resultado'], 'un equipo que prepara el lanzamiento de un producto y duda de un mensaje',
    tabla('Del dato al mensaje', ['Mensaje', 'Evidencia que lo respalda', 'Límite de la norma', 'Dónde se usa'], [null, null, null]),
    'escribir un mensaje, señalar su evidencia y explicar por qué la norma lo permite', 'la norma de publicidad de medicamentos de tu país, el código de ética del gremio y la ficha técnica autorizada'],
  ['Visita médica', 'Preparar y conducir una visita con información equilibrada.', ['el objetivo de la visita', 'el argumento con evidencia', 'la objeción'],
    ['Preparar la visita', 'Conversar', 'Cerrar y registrar'], 'una visita con un profesional que hace una objeción sobre seguridad o costo',
    tabla('Guion de la visita', ['Paso', 'Objetivo', 'Qué decir', 'Evidencia'], ['Preparación', 'Apertura', 'Argumento', 'Objeción', 'Cierre']),
    'ensayar la respuesta a una objeción con un dato, su fuente y su límite', 'la ficha técnica autorizada, los estudios que sostienen cada argumento y el código de ética del gremio'],
  ['Educación de pacientes', 'Explicar con palabras sencillas y comprobar que se entendió.', ['la decisión o el cuidado que se quiere enseñar', 'la palabra técnica y cómo decirla en lenguaje sencillo', 'la señal de alarma'],
    ['Qué necesita saber', 'Cómo decirlo', 'Cómo comprobar que se entendió'], 'una persona que recibe un tratamiento nuevo y tiene una duda o un temor',
    { tipo: 'mapa', datos: { centro: `${E} el cuidado central`, ramas: ['Qué hacer', 'Qué evitar', 'Qué vigilar', 'Cuándo consultar'].map((titulo) => ({ titulo, nodos: [`${E} una idea en palabras sencillas`] })) } },
    'explicarle el cuidado a otra persona y pedirle que lo repita con sus palabras', 'las guías para pacientes de sociedades científicas y autoridades sanitarias, y la información autorizada del medicamento'],
  ['Inteligencia artificial y datos', 'Usar datos y modelos con criterio y control humano.', ['la pregunta que se quiere responder', 'el dato y su calidad', 'el sesgo y cómo se busca'],
    ['Definir la pregunta', 'Preparar y revisar los datos', 'Interpretar y decidir'], 'un equipo que recibe una respuesta de un modelo y tiene que decidir si confía en ella',
    flujo('Del dato a la decisión', [['qué se quiere saber', 'inicio'], ['de dónde salen los datos y con qué permiso'], ['qué hace el modelo'], ['quién revisa y con qué criterio', 'decision'], ['qué se decide y cómo se documenta', 'fin']], ['D', 'B']),
    'revisar una respuesta generada con IA y marcar qué se puede comprobar y qué no', 'las guías de uso responsable de IA en salud, la ley de protección de datos de tu país y los estudios de validación del modelo'],
  ['Gestión ambiental', 'Aspectos ambientales, residuos y cumplimiento.', ['el aspecto y el impacto ambiental', 'la clase de residuo', 'el requisito legal que aplica'],
    ['Identificar los aspectos', 'Controlar', 'Medir y mejorar'], 'un área que genera un residuo y tiene dudas de cómo separarlo',
    { tipo: 'matriz_riesgo', datos: { titulo: 'Riesgos ambientales del área', fuente: `${E} con qué método se valoraron`, riesgos: Array.from({ length: 3 }, () => ({ riesgo: `${E} el riesgo`, probabilidad: null, impacto: null, control: `${E} el control` })) } },
    'levantar la matriz de aspectos e impactos de un área propia', 'la norma ambiental y de residuos vigente en tu país y la norma de gestión ambiental en su edición vigente'],
];

const h = (texto) => ({ tipo: 'encabezado', datos: { texto, nivel: '2' } });
const texto = (html) => ({ tipo: 'texto', datos: { html } });

export function plantillaDe([area, descripcion, conceptos, desarrollo, caso, figura, actividad, fuentes]) {
  const bloques = [
    h('Introducción'), texto(p('de qué trata la clase y por qué le importa a quien la toma. Dos párrafos, en segunda persona.')),
    h('Objetivos'), texto(`<p>Al terminar podrás:</p><ul>${['un verbo que se pueda evaluar (explicar, calcular, elegir) y sobre qué', 'el segundo objetivo', 'el tercer objetivo'].map((t) => `<li>${E} ${t}</li>`).join('')}</ul>`),
    h('Conceptos clave'), { tipo: 'acordeon', datos: { titulo: '', items: conceptos.map((c) => ({ titulo: `${E} ${c}`, html: p('su definición en una o dos frases, con su cita') })) } },
    h('Desarrollo'), ...desarrollo.flatMap((t) => [{ tipo: 'encabezado', datos: { texto: t, nivel: '3' } }, texto(p('una idea por párrafo. Cada dato, dosis, plazo o requisito lleva su cita.'))]),
    h('Figura'), figura,
    h('Caso'), { tipo: 'caso', datos: { titulo: `${E} un título para el caso`, html: p(`${caso}. Que no identifique a nadie real.`), preguntas: [{ pregunta: `${E} qué decidirías y por qué`, html: p('la respuesta razonada, con su cita') }] } },
    h('Errores frecuentes'), tabla('', ['Error', 'Por qué pasa', 'Qué hacer'], [null, null, null]),
    h('Actividad'), texto(p(`las instrucciones para ${actividad}. Di cuánto tiempo toma y qué se entrega.`)),
    h('Evaluación'), { tipo: 'pregunta', datos: { pregunta: `${E} una pregunta que se responda con lo visto en la clase`, opciones: [{ texto: `${E} la opción correcta`, correcta: true, retro: `${E} por qué es la correcta` }, ...[1, 2, 3].map(() => ({ texto: `${E} una opción que alguien elegiría por error`, correcta: false, retro: `${E} por qué no` }))], explicacion: `${E} la explicación, con su cita` } },
    h('Resumen'), texto(`<ul>${['la idea principal', 'la segunda idea', 'la tercera idea'].map((t) => `<li>${E} ${t}</li>`).join('')}</ul>`),
    h('Glosario'), { tipo: 'glosario', datos: { titulo: '', items: Array.from({ length: 3 }, () => ({ termino: `${E} el término`, definicion: `${E} su definición` })) } },
    h('Referencias por buscar'), texto(`<p>${E} qué fuentes faltan. Empieza por ${fuentes}. La lista de referencias se arma sola al final con lo que cites; borra esta sección cuando termines.</p>`),
    h('Material complementario'), { tipo: 'tarjetas', datos: { titulo: '', items: Array.from({ length: 2 }, () => ({ titulo: `${E} el recurso`, texto: `${E} para qué sirve y cuánto toma`, url: '' })) } },
  ];
  return {
    nombre: `Clase de ${area.charAt(0).toLowerCase()}${area.slice(1)}`.replace('buenas Prácticas', 'Buenas Prácticas'), descripcion,
    datos: {
      title: `Clase de ${area}`, subtitle: '', isRequired: true, completionRule: 'manual', minSeconds: null, durationMinutes: null,
      // Los ids son fijos: así el archivo generado no cambia de una vez a otra.
      bloques: [{ id: null, type: 'documento', allowDownload: false, data: { v: 1, bloques: bloques.map((b, i) => ({ id: `p${i + 1}`, ...b })) } }],
    },
  };
}
export const PLANTILLAS = AREAS.map(plantillaDe).map((x) => ({ ...x, datos: FORMATOS.clase.leer(x.datos) }));

const sql = (t) => `'${t.replace(/'/g, "''")}'`;
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const destino = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'api', 'migrations', '318_aula_studio_plantillas.sql');
  writeFileSync(destino, `-- ============================================================
--  318_aula_studio_plantillas.sql — Plantillas de clase de Studio
--
--  GENERADO por scripts/generar-plantillas-studio.mjs. No se edita a mano.
--  Son andamiajes con indicaciones («Escribe aquí…»), sin contenido
--  científico. Se siembran una vez: si alguien las edita o las archiva en
--  Studio, volver a correr la migración no las toca.
-- ============================================================
${PLANTILLAS.map((x) => `INSERT INTO aula_studio_plantillas (clase, tipo, nombre, descripcion, datos)
SELECT 'plantilla', 'clase', ${sql(x.nombre)}, ${sql(x.descripcion)}, ${sql(JSON.stringify(x.datos))}::jsonb
 WHERE NOT EXISTS (SELECT 1 FROM aula_studio_plantillas WHERE clase = 'plantilla' AND tipo = 'clase' AND nombre = ${sql(x.nombre)});`).join('\n\n')}
`);
  console.log(`${PLANTILLAS.length} plantillas en ${destino}`);
}
