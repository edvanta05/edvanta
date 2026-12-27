/**
 * ============================================================
 *  redDeQuimicos.js — Textos de /red, «La red de los químicos
 *  farmacéuticos»
 *
 *  Diseño «Edvanta, rediseño de landings - Red de Químicos
 *  Farmacéuticos» (dic-2026). La conversación es un ejemplo y la página
 *  lo dice: las personas son ilustrativas, no usuarias reales.
 *  La ficha de losartán sale de la monografía del vademécum
 *  (src/data/vademecum/monografias/losartan.js); si la monografía cambia,
 *  revisar estas páginas.
 * ============================================================
 */

export const RUTA_RED = '/red';

/** «Soy …» y «y trabajo en …» de la tarjeta del héroe. */
export const PROFESIONES = ['química farmacéutica', 'químico farmacéutico', 'estudiante de Química Farmacéutica', 'regente de farmacia'];

export const AREAS_DE_LA_RED = [
  {
    clave: 'farmacia-clinica', nombre: 'Farmacia clínica', firma: 'farmacia clínica',
    pregunta: '¿Qué preguntan primero para saber si la persona se toma el medicamento todos los días?',
  },
  {
    clave: 'calidad', nombre: 'Calidad', firma: 'aseguramiento de la calidad',
    pregunta: '¿Qué guardan ustedes como evidencia de una limpieza de área? Tenemos el registro firmado y la etiqueta de estado.',
  },
  {
    clave: 'asuntos-regulatorios', nombre: 'Asuntos regulatorios', firma: 'asuntos regulatorios',
    pregunta: 'Antes de responder un requerimiento, ¿cómo reparten los puntos entre el equipo para que no quede ninguno sin contestar?',
  },
  {
    clave: 'farmacovigilancia', nombre: 'Farmacovigilancia', firma: 'farmacovigilancia',
    pregunta: '¿Cómo le explican a una persona la diferencia entre un efecto esperado y uno que hay que reportar?',
  },
  {
    clave: 'produccion', nombre: 'Producción', firma: 'producción',
    pregunta: 'Primer día de alguien nuevo en la línea de envasado. ¿Qué es lo primero que le enseñan ustedes?',
  },
  {
    clave: 'investigacion', nombre: 'Investigación', firma: 'investigación',
    pregunta: 'En un tamizaje con muchos compuestos, ¿con qué criterio descartan los primeros?',
  },
];

const foto = (clave) => `/img/red/personas/${clave}.webp`;

/** La pregunta de ejemplo, con sus dos respuestas. */
export const PREGUNTA_DE_EJEMPLO = {
  autor: { nombre: 'Andrés L.', titular: 'Químico farmacéutico, aseguramiento de la calidad', foto: foto('andres') },
  hace: '5 h',
  area: 'Calidad',
  texto: '¿Qué guardan ustedes como evidencia de una limpieza de área? Tenemos el registro firmado y la etiqueta de estado, pero en la última autoinspección nos pidieron algo más.',
  sirve: 9,
  respuestas: [
    {
      id: 'sebastian',
      autor: { nombre: 'Sebastián G.', titular: 'Químico farmacéutico, producción de estériles', foto: foto('sebastian') },
      texto: 'Nosotros sumamos la verificación visual firmada por otra persona. Así el registro no depende solo de quien limpió.',
      sirve: 6,
    },
    {
      id: 'valentina',
      autor: { nombre: 'Valentina R.', titular: 'Química farmacéutica, asuntos regulatorios', foto: foto('valentina') },
      texto: 'Mira qué dice tu procedimiento. Si no nombra la evidencia, cada turno guarda algo distinto.',
      sirve: 4,
    },
  ],
};

/** La publicación de ejemplo con la ficha de repaso. */
export const PUBLICACION_DE_EJEMPLO = {
  autor: { nombre: 'Mariana T.', titular: 'Química farmacéutica, farmacia clínica', foto: foto('mariana') },
  hace: '2 h',
  area: 'Farmacia clínica',
  texto: 'Mi repaso de losartán antes del turno. La página que más consulto es la 5: qué hacer cuando la persona también toma un antiinflamatorio.',
  sirve: 14,
  respuestas: 1,
};

const FUENTE_FT = 'Ficha técnica europea del losartán';

/**
 * Las seis páginas de la ficha. La primera es la portada (imagen); las
 * demás, texto tomado de la monografía del vademécum.
 */
export const FICHA_LOSARTAN = {
  titulo: 'Ficha de repaso: losartán',
  monografia: '/vademecum/losartan',
  portada: { src: '/img/red/ficha-losartan.webp', alt: 'Portada de la ficha: Losartán, antagonista del receptor AT1 (ARA-II), código ATC C09CA01' },
  paginas: [
    {
      titulo: 'Cómo actúa',
      puntos: [
        'Bloquea el receptor AT1 de la angiotensina II: baja la resistencia vascular periférica y la aldosterona.',
        'No inhibe la ECA, por eso produce mucha menos tos seca que los IECA.',
        'Su metabolito activo, el E-3174, es de 10 a 40 veces más potente que el losartán.',
      ],
      fuente: FUENTE_FT,
    },
    {
      titulo: 'Dosis habitual',
      puntos: [
        'Hipertensión: 50 mg una vez al día; máximo 100 mg al día.',
        'Con o sin alimentos; el comprimido se traga entero con agua.',
        'El efecto máximo llega a las 3 a 6 semanas: no se cambia la dosis antes sin una razón clínica.',
        'Mayores de 75 años o con depleción de volumen: se puede iniciar con 25 mg.',
      ],
      fuente: FUENTE_FT,
    },
    {
      titulo: 'Qué vigilar',
      puntos: [
        'Potasio, sobre todo con insuficiencia renal, diabetes o insuficiencia cardíaca.',
        'Función renal, en especial con estenosis de la arteria renal o deshidratación.',
        'Mareo e hipotensión, más probables con depleción de volumen.',
        'Angioedema: se suspende de inmediato y no se reintroduce.',
      ],
      fuente: FUENTE_FT,
    },
    {
      titulo: 'Si también toma un antiinflamatorio',
      puntos: [
        'Los AINE, incluidos los COX-2, reducen el efecto antihipertensivo.',
        'Suman riesgo de daño renal y de hiperpotasemia.',
        'Si se usan juntos: con precaución, buena hidratación y control de la función renal.',
        'Pregunta por los antiinflamatorios que toma sin fórmula.',
      ],
      fuente: FUENTE_FT,
    },
    {
      titulo: 'Embarazo',
      puntos: [
        'No se usa en ningún momento del embarazo, tampoco cuando se está buscando.',
        'Quien planea un embarazo cambia de antihipertensivo antes de la concepción.',
        'Si el embarazo ya ocurrió, no se deja sin tratamiento: se comunica ese mismo día con su médico para cambiarlo.',
      ],
      fuente: 'Guía AHA/ACC 2025 y ficha técnica europea',
    },
  ],
};

/** «Un perfil que se lee de un vistazo»: qué resalta cada punto. */
export const PARTES_DEL_PERFIL = [
  { clave: 'portada', titulo: 'Portada y foto', texto: 'Seis portadas hechas para la profesión, o la tuya.' },
  { clave: 'titular', titulo: 'Titular y áreas', texto: 'Qué haces y dónde, en una línea, y el área en la que quieres crecer.' },
  { clave: 'certificados', titulo: 'Certificados que se verifican', texto: 'Los certificados de Edvanta aparecen en tu perfil y cualquiera puede verificarlos en edvanta.co.' },
  { clave: 'trabajo', titulo: 'Trabajo que se puede abrir', texto: 'Tus publicaciones con PDF y tus proyectos con constancia se abren desde tu perfil.' },
];

export const PERFIL_DE_EJEMPLO = {
  nombre: 'Mariana T.',
  titular: 'Química farmacéutica, farmacia clínica',
  foto: '/img/red/personas/mariana-320.webp',
  areas: ['Farmacia clínica', 'Farmacovigilancia'],
  documento: { tipo: 'Documento, 6 páginas', titulo: 'Ficha de repaso: losartán', miniatura: '/img/red/ficha-losartan-190.webp' },
  certificado: { curso: 'Farmacoterapia de la Hipertensión Arterial', detalle: 'Edvanta, 20 horas' },
};

export const VALORES_DE_LA_RED = ['Sin datos de pacientes.', 'Sin ventas agresivas.', 'Sin consejos que reemplacen al equipo de salud.'];

/** A dónde llevan los botones. La portada elegida viaja hasta el perfil. */
export const crearPerfil = (portada) => {
  const destino = portada ? `/aula/perfil?portada=${portada}` : '/aula/perfil';
  return `/cuenta?next=${encodeURIComponent(destino)}`;
};
export const MIRAR_EL_MURO = '/aula/muro';
