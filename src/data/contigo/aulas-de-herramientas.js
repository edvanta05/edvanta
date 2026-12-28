/**
 * ============================================================
 *  aulas-de-herramientas.js — El aula de herramientas de cada ruta
 *
 *  Edvanta Contigo deja de ser una lista de herramientas sueltas: cada
 *  ruta de condición tiene su aula, con las herramientas que esa persona
 *  necesita para su tratamiento, organizadas con el enfoque
 *  biopsicosocial de la atención farmacéutica:
 *
 *    · bio     el medicamento y el cuerpo: tomas, horarios, exámenes,
 *              efectos que hay que vigilar.
 *    · psico   lo que la persona piensa y siente: miedo a los efectos,
 *              creencias sobre tomar algo de por vida, olvidos, ánimo.
 *    · social  lo que la rodea: la entrega en la EPS, el costo, el
 *              trabajo por turnos, los viajes, el apoyo de la familia.
 *
 *  La adherencia no se pierde solo por olvido. La OMS describe cinco
 *  dimensiones que la explican, y tres de ellas no son del medicamento
 *  sino de la persona y su entorno: por eso el aula las trata juntas.
 *
 *  Cada herramienta deja una SEÑAL: un dato de uso, nunca clínico y
 *  nunca individual, que sumado al de otras personas le dice a una
 *  institución si su población está sosteniendo el tratamiento. Eso es
 *  lo que se le vende a una EPS, una IPS o un laboratorio: no los datos
 *  de nadie, sino si el acompañamiento funciona.
 *
 *  LÍMITES, que son del producto y no se negocian (docs/CLINICAL_SAFETY.md):
 *  ninguna herramienta diagnostica, cambia una dosis, interpreta un
 *  examen ni reemplaza a nadie del equipo de salud. Organizan lo que ya
 *  indicó un profesional y ayudan a sostenerlo.
 * ============================================================
 */

export const DIMENSIONES = {
  bio: {
    id: 'bio',
    nombre: 'Tu tratamiento y tu cuerpo',
    corto: 'Bio',
    texto: 'Lo que tomas, cuándo lo tomas y qué conviene vigilar.',
    icono: 'Pill',
    tono: 'menta',
  },
  psico: {
    id: 'psico',
    nombre: 'Lo que piensas y sientes',
    corto: 'Psico',
    texto: 'Las dudas, los miedos y el ánimo también sostienen o tumban un tratamiento.',
    icono: 'HeartPulse',
    tono: 'lavanda',
  },
  social: {
    id: 'social',
    nombre: 'Lo que te rodea',
    corto: 'Social',
    texto: 'La entrega en la EPS, el costo, el trabajo y quién te acompaña.',
    icono: 'Users',
    tono: 'crema',
  },
};

export const ORDEN_DIMENSIONES = ['bio', 'psico', 'social'];

/**
 * Lo que se le puede mostrar a una institución: siempre sumado, nunca de
 * una persona, y solo cuando hay suficientes personas para que nadie
 * quede identificado (el mismo mínimo del programa Alto Costo).
 */
export const MINIMO_PARA_MOSTRAR = 5;

export const INDICADORES = [
  {
    id: 'tomas-marcadas',
    titulo: 'Tomas marcadas en la semana',
    texto: 'De las tomas que cada persona registró, cuántas marcó como hechas. Es autoinforme, no una medición clínica.',
    para: 'Ver si el tratamiento se sostiene entre consulta y consulta.',
  },
  {
    id: 'consultas-preparadas',
    titulo: 'Consultas preparadas',
    texto: 'Cuántas personas llegaron a su cita con preguntas escritas y resultados a la mano.',
    para: 'Consultas más cortas y mejor aprovechadas.',
  },
  {
    id: 'barreras-reportadas',
    titulo: 'Barreras de acceso reportadas',
    texto: 'Cuántas personas registraron que no recibieron el medicamento, cuánto tardó la autorización o cuánto les costó.',
    para: 'Mostrarle a la institución dónde se está rompiendo la entrega.',
  },
  {
    id: 'dudas-resueltas',
    titulo: 'Dudas resueltas por el equipo',
    texto: 'Cuántas preguntas sobre el medicamento recibieron respuesta de un químico farmacéutico.',
    para: 'Medir el acompañamiento, no solo el consumo.',
  },
  {
    id: 'permanencia',
    titulo: 'Permanencia en el programa',
    texto: 'Cuántas personas siguen usando sus herramientas a los 30, 60 y 90 días.',
    para: 'Saber si el acompañamiento aguanta en el tiempo.',
  },
];

/**
 * El aula de una ruta. `herramientas` llega en el archivo de cada ruta;
 * aquí solo vive lo común.
 */
export const LIMITES = [
  'Esta aula organiza la información que tú registras. No reemplaza la evaluación de tu médico ni de tu químico farmacéutico.',
  'Aquí nunca vas a encontrar una dosis sugerida: ninguna herramienta calcula, sube, baja ni suspende tu medicamento. Esa decisión es solo de tu equipo de salud.',
  'No interpretamos tus exámenes. Te mostramos tu resultado junto al rango que reportó tu laboratorio y te ayudamos a llevarlo a la consulta.',
  'No decimos que un alimento, un suplemento o un laboratorio sea bueno, malo o peligroso. Te mostramos lo que dice la información oficial del medicamento y qué conviene preguntar.',
  'Lo que registras no te califica. Aquí no hay pacientes cumplidos ni incumplidos: registrar sirve para observar tu tratamiento, no para juzgarte.',
];

/** Una herramienta bien formada: lo que toda aula debe traer. */
export const CAMPOS_DE_HERRAMIENTA = ['id', 'dimension', 'titulo', 'paraQue', 'comoSeUsa', 'frecuencia', 'senal', 'estado'];

export const ESTADOS = {
  disponible: 'Listo para usar',
  parcial: 'Ya puedes usar una parte',
  'en-preparacion': 'En preparación',
};

export const esHerramientaValida = (h) => CAMPOS_DE_HERRAMIENTA.every((c) => h[c])
  && ORDEN_DIMENSIONES.includes(h.dimension)
  && Object.keys(ESTADOS).includes(h.estado);

/**
 * Cuándo consultar sin esperar. Cada una con su fuente: son las que
 * MedlinePlus y la ficha técnica del medicamento señalan, no una lista
 * nuestra. La urgencia no se atiende aquí.
 */
export const AVISO_DE_URGENCIA = 'Si crees que es una urgencia, no uses esta aula: acude a un servicio de salud o llama a la línea de emergencias de tu ciudad.';

/**
 * Lo que sostiene el enfoque. Son referencias verificadas una a una; si
 * una se retracta o cambia de estado, sale de aquí.
 */
export const EVIDENCIA = [
  {
    cita: 'Farhana L, Rahayu FP, Sholihah S, Sweileh W, Abdulah R, Alfian SD. Effectiveness of pharmacist-led intervention on medication adherence in chronic diseases: a systematic review of randomized controlled trials. Patient Prefer Adherence. 2025;19:2161-78.',
    url: 'https://doi.org/10.2147/PPA.S530503',
    dice: 'De 26 ensayos clínicos, 18 mostraron que la intervención del químico farmacéutico mejora la adherencia. Lo que más rinde son las intervenciones ajustadas a la barrera de cada persona.',
  },
  {
    cita: 'Wang L, Zhang Y, Wei Q, Liang X, Zhou J, Ma A, et al. The effect of pharmacist intervention on medication adherence measured with proportion of days covered: a systematic review and meta-analysis. Int J Clin Pharm. 2025;47(6):1590-608.',
    url: 'https://doi.org/10.1007/s11096-025-01974-4',
    dice: 'Respalda medir la adherencia como proporción de días cubiertos, que es el primer indicador del programa.',
  },
  {
    cita: 'Willems JIA, van Twist DJL, Helmich F, Sluiter T, Medici M, Peeters RP, et al. Fasting vs nonfasting, dose-adjusted levothyroxine ingestion in hypothyroidism: a randomized clinical trial. J Clin Endocrinol Metab. 2026;111(4):938-44.',
    url: 'https://doi.org/10.1210/clinem/dgaf686',
    dice: 'La rutina de la persona importa: con el ajuste que hizo el médico, tomarla con el desayuno mantuvo la TSH estable y mejoró el bienestar. El ajuste lo decide el médico, nunca una herramienta.',
  },
  {
    cita: 'da Rocha BS, Silveira VB, Rados DV, Zanella AB, Scheffel RS, Maia AL, et al. Effects of timing and scheduling in levothyroxine adherence to hypothyroidism control: meta-analysis with trial sequential analysis of randomized clinical trials. Endocrine. 2025;89(1):52-61.',
    url: 'https://doi.org/10.1007/s12020-025-04229-4',
    dice: 'El horario y la forma de organizar la toma influyen en el control del hipotiroidismo.',
  },
];

/**
 * Lo que NO se le promete a una institución. Está escrito aquí para que
 * nadie lo prometa en una propuesta: el efecto de este programa todavía
 * no está medido.
 */
export const LO_QUE_NO_PROMETEMOS = [
  'Un porcentaje de mejora de la adherencia: el efecto de estas herramientas hay que medirlo, y aún no está medido.',
  'Datos de una persona: lo que se entrega siempre es del grupo, con su denominador y su periodo.',
  'Desenlaces clínicos individuales: el programa reporta uso y barreras, no resultados de salud de nadie.',
];
