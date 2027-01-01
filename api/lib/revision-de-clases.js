/**
 * ============================================================
 *  revision-de-clases.js — Quién verificó las clases de los cursos
 *
 *  17-nov-2026: Karla Hernández, química farmacéutica, pidió por escrito
 *  indicar en todas las clases que están verificadas por ella:
 *  «vas a decir que son verificadas por Karla Hernández química
 *  farmacéutica».
 *
 *  La página pública de cada clase lo muestra junto al título, con enlace
 *  a su perfil de autora, y lo declara en los datos estructurados
 *  (WebPage.reviewedBy y lastReviewed). El aula lo muestra en cada clase.
 *
 *  Sin dependencias del frontend: lo importan la API y la aplicación.
 * ============================================================
 */
export const REVISION_DE_CLASES = {
  nombre: 'Karla Hernández',
  nombreCompleto: 'Karla Melissa Hernández Salcedo',
  profesion: 'Química farmacéutica',
  perfil: '/autores/karla-hernandez',
  // El mismo @id de la Person en /autores/karla-hernandez (scripts/seo-rutas-fijas.mjs).
  personaId: 'https://edvanta.co/autores/karla-hernandez#person',
  linkedin: 'https://www.linkedin.com/in/karla-hernandez-720ab11a9',
  fecha: '2026-11-17',
};

/**
 * Cursos cuyo texto se escribió o se reescribió DESPUÉS de esa revisión
 * (2-dic-2026: lo notó la revisión de contenido). Karla no los ha leído, así
 * que sus clases no dicen «Verificada por Karla» ni llevan reviewedBy. Cuando
 * Karla revise un curso, se borra su línea de aquí y se anota su fecha real
 * en REVISION_POR_CURSO.
 */
export const REESCRITOS_SIN_REVISAR = new Map([
  ['curso-de-auditoria-de-calidad-farmaceutica', '2026-11-19'],
  ['curso-de-gestion-de-calidad-farmaceutica', '2026-11-19'],
  ['curso-de-manipulacion-de-alimentos', '2026-12-01'],
  ['curso-de-gestion-documental-de-tramites-ante-el-invima', '2026-12-02'],
  ['curso-de-asuntos-regulatorios-farmaceuticos-en-colombia', '2026-12-02'],
  ['curso-de-gestion-de-desviaciones-y-capa', '2026-12-02'],
  ['curso-de-buenas-practicas-de-laboratorio-bpl', '2026-12-03'],
  ['curso-de-farmacoterapia-de-la-diabetes', '2026-12-21'], // clases en texto con citas Vancouver
  // Se reescriben por unidades desde el 22-dic-2026: ninguna clase nueva la ha leído Karla.
  ['curso-de-farmacologia-gastrointestinal', '2026-12-22'],
  ['curso-de-farmacoterapia-de-la-insuficiencia-cardiaca', '2026-12-22'],
  ['curso-de-farmacoterapia-del-asma-y-la-epoc', '2026-12-22'],
  ['curso-de-farmacoterapia-de-la-hipertension-arterial', '2026-12-22'],
  ['curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica', '2026-12-22'],
  ['curso-de-farmacologia-endocrina', '2026-12-23'],
  ['curso-de-farmacologia-cardiovascular', '2026-12-31'], // unidades 4 y 5, y tres clases de la 1 reescritas, sin lectura clínica dato por dato
  // Escuela de Marketing y Comunicación Farmacéutica: unidades 1 a 4 de cada curso, 23-dic-2026.
  ['curso-de-fundamentos-del-marketing-farmaceutico', '2026-12-23'],
  ['curso-de-publicidad-y-promocion-etica-de-medicamentos', '2026-12-23'],
  ['curso-de-visita-medica-y-comunicacion-basada-en-evidencia', '2026-12-23'],
  ['curso-de-marketing-digital-farmaceutico', '2026-12-23'],
  ['curso-de-marketing-en-droguerias-y-farmacias', '2026-12-23'],
  // Texto, láminas, audio y actividades del 30-dic-2026: Karla todavía no lo ha leído.
  ['curso-de-servicio-al-cliente', '2026-12-30'],
]);

/** Revisiones de Karla posteriores: slug del curso → fecha (AAAA-MM-DD). */
export const REVISION_POR_CURSO = {};

/**
 * Clases reescritas y leídas una por una, cuando el resto del curso conserva
 * su revisión anterior: slug del curso → { títulos, revisión }.
 * 31-dic-2026: la dirección confirmó por escrito que Karla Hernández y Juan
 * Guillermo Jaramillo leyeron estas 19 clases («Sí, publicar ambas»).
 */
const REVISION_POR_CLASE = {
  'curso-de-farmacologia-del-sistema-nervioso-central': {
    revision: {
      ...REVISION_DE_CLASES,
      fecha: '2026-12-31',
      segundo: { nombre: 'Juan Guillermo Jaramillo', profesion: 'Químico farmacéutico con maestría en Mercadeo' },
    },
    titulos: new Set([
      'Introducción al curso: el químico farmacéutico frente a la farmacología del SNC',
      'Neurotransmisores y receptores: dianas de los fármacos del SNC',
      'Barrera hematoencefálica y farmacocinética en el SNC',
      'Anestésicos generales inhalados e intravenosos',
      'Anestésicos locales: mecanismo, tipos y toxicidad',
      'Caso clínico: toxicidad sistémica por anestésicos locales e hipertermia maligna',
      'Introducción a la unidad: fisiopatología del dolor y analgesia',
      'Receptores opioides, agonistas y agonistas parciales',
      'Farmacocinética de los opioides y particularidades por molécula',
      'Antagonistas opioides: naloxona, naltrexona y antagonistas periféricos',
      'Tolerancia, dependencia, hiperalgesia y rotación de opioides',
      'Fondo Nacional de Estupefacientes y medicamentos de control especial en Colombia',
      'AINE y paracetamol en el manejo del dolor: visión desde el SNC',
      'Caso clínico: dolor oncológico, rotación de opioides y dispensación de control especial',
      'Introducción a la unidad: epilepsia y principios del tratamiento antiepiléptico',
      'Mecanismos de acción y clasificación de los antiepilépticos',
      'Antiepilépticos clásicos y monitorización de niveles plasmáticos',
      'Nuevos antiepilépticos: levetiracetam, lamotrigina y otros',
      'Inducción e inhibición enzimática con antiepilépticos',
    ]),
  },
};

/** La revisión de una clase: la suya si la tiene; si no, la de su curso. */
export function revisionDeClase(slugCurso, titulo) {
  const propia = REVISION_POR_CLASE[slugCurso];
  return propia?.titulos.has(titulo) ? propia.revision : revisionDeCurso(slugCurso);
}

/** Cuándo cambió el texto de una clase (dateModified). */
export function fechaDeLaClase(slugCurso, titulo) {
  const propia = REVISION_POR_CLASE[slugCurso];
  return propia?.titulos.has(titulo) ? propia.revision.fecha : fechaDelTexto(slugCurso);
}

/** Quién y cuándo revisó este curso, o null si su texto todavía no se revisó. */
export function revisionDeCurso(slug) {
  if (REVISION_POR_CURSO[slug]) return { ...REVISION_DE_CLASES, fecha: REVISION_POR_CURSO[slug] };
  return REESCRITOS_SIN_REVISAR.has(slug) ? null : REVISION_DE_CLASES;
}

/** Cuándo cambió por última vez el texto del curso (dateModified). */
export function fechaDelTexto(slug) {
  return REESCRITOS_SIN_REVISAR.get(slug) || REVISION_POR_CURSO[slug] || REVISION_DE_CLASES.fecha;
}

/** «17 de noviembre de 2026» */
export function fechaLarga(iso) {
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const [a, m, d] = String(iso).split('-').map(Number);
  return `${d} de ${meses[m - 1]} de ${a}`;
}

/** La Person de la revisora para los datos estructurados. */
export function personaRevisora(sitio = 'https://edvanta.co') {
  const r = REVISION_DE_CLASES;
  return {
    '@type': 'Person',
    '@id': r.personaId,
    name: r.nombreCompleto,
    jobTitle: r.profesion,
    url: `${sitio}${r.perfil}`,
    sameAs: [r.linkedin],
  };
}
