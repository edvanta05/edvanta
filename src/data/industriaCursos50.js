import { ACADEMY_SECTIONS } from './academyCourses.js';

const HOY = '2026-11-07';
const BASE = '/articulos/articulos_edvanta/industria-cursos';

const AREAS = {
  'quality-assurance': {
    nombre: 'Aseguramiento de Calidad',
    slug: 'aseguramiento-de-calidad',
    imagen: '/img/escuelas/calidad.webp',
    skills: ['Sistemas de gestión de calidad', 'ISO 9001', 'BPM/GMP', 'CAPA y no conformidades', 'Auditorías internas'],
    roles: ['Analista de calidad', 'Auditor interno', 'Coordinador de SGC', 'Especialista en BPM'],
    fuentes: [['ISO', 'https://www.iso.org'], ['FDA', 'https://www.fda.gov'], ['INVIMA', 'https://www.invima.gov.co']],
  },
  'quality-control': {
    nombre: 'Control de Calidad Farmacéutico',
    slug: 'control-de-calidad-farmaceutico',
    imagen: '/img/escuelas/calidad.webp',
    skills: ['Control de calidad', 'HPLC', 'Validación de métodos', 'Estudios de estabilidad', 'Microbiología'],
    roles: ['Analista de control de calidad', 'Analista de HPLC', 'Especialista en estabilidad', 'Microbiólogo farmacéutico'],
    fuentes: [['FDA', 'https://www.fda.gov'], ['EMA', 'https://www.ema.europa.eu'], ['INVIMA', 'https://www.invima.gov.co']],
  },
  validations: {
    nombre: 'Validaciones y Calificaciones',
    slug: 'validaciones-y-calificaciones',
    imagen: '/img/escuelas/calidad.webp',
    skills: ['Validación de procesos', 'Validación de limpieza', 'CSV y GAMP 5', 'Calificación de equipos', 'Gestión de cambios'],
    roles: ['Especialista en validaciones', 'Ingeniero de calidad', 'Analista CSV', 'Coordinador de calificación'],
    fuentes: [['FDA', 'https://www.fda.gov'], ['EMA', 'https://www.ema.europa.eu'], ['PIC/S', 'https://picscheme.org']],
  },
  'regulatory-affairs': {
    nombre: 'Asuntos Regulatorios',
    slug: 'asuntos-regulatorios',
    imagen: '/img/escuelas/regulatorios.webp',
    skills: ['Registro sanitario', 'Expediente CTD', 'Regulación FDA y EMA', 'Etiquetado', 'Variaciones'],
    roles: ['Asistente regulatorio', 'Especialista en asuntos regulatorios', 'Analista de etiquetado', 'Coordinador de registros'],
    fuentes: [['INVIMA', 'https://www.invima.gov.co'], ['FDA', 'https://www.fda.gov'], ['ICH', 'https://www.ich.org']],
  },
  pharmacovigilance: {
    nombre: 'Farmacovigilancia',
    slug: 'farmacovigilancia',
    imagen: '/img/escuelas/salud.webp',
    skills: ['Farmacovigilancia', 'Reporte de eventos adversos', 'Detección de señales', 'Gestión de riesgos', 'Seguridad en ensayos clínicos'],
    roles: ['Analista de farmacovigilancia', 'Especialista en seguridad de medicamentos', 'Coordinador de PV', 'Analista de señales'],
    fuentes: [['OMS', 'https://www.who.int'], ['EMA', 'https://www.ema.europa.eu'], ['INVIMA', 'https://www.invima.gov.co']],
  },
  production: {
    nombre: 'Producción Farmacéutica',
    slug: 'produccion-farmaceutica',
    imagen: '/img/escuelas/calidad.webp',
    skills: ['Manufactura estéril', 'Formas sólidas', 'Empaque', 'Serialización', 'Transferencia de tecnología'],
    roles: ['Supervisor de producción', 'Operador de manufactura', 'Especialista en empaque', 'Coordinador de transferencia'],
    fuentes: [['FDA', 'https://www.fda.gov'], ['EMA', 'https://www.ema.europa.eu'], ['PIC/S', 'https://picscheme.org']],
  },
  'rnd-innovation': {
    nombre: 'Investigación y Desarrollo Farmacéutico',
    slug: 'investigacion-y-desarrollo-farmaceutico',
    imagen: '/img/escuelas/salud.webp',
    skills: ['Descubrimiento de fármacos', 'Formulación', 'Estudios preclínicos', 'Desarrollo analítico', 'Ensayos clínicos'],
    roles: ['Investigador de formulación', 'Analista de desarrollo', 'Asistente de I+D', 'Especialista en estudios preclínicos'],
    fuentes: [['PubMed', 'https://pubmed.ncbi.nlm.nih.gov'], ['FDA', 'https://www.fda.gov'], ['ICH', 'https://www.ich.org']],
  },
  'data-ai': {
    nombre: 'Datos e Inteligencia Artificial en Farmacia',
    slug: 'datos-e-inteligencia-artificial',
    imagen: '/img/clinico-digital.jpg',
    skills: ['Power BI', 'Python', 'SQL', 'IA aplicada', 'Evidencia del mundo real'],
    roles: ['Analista de datos', 'Especialista en BI', 'Consultor de IA farmacéutica', 'Analista de evidencia del mundo real'],
    fuentes: [['Microsoft Learn', 'https://learn.microsoft.com'], ['Python', 'https://www.python.org'], ['FDA', 'https://www.fda.gov']],
  },
};

const TOPICOS = [
  ['quality-assurance', 'ISO 9001', 'iso-9001', ['iso 9001']],
  ['quality-assurance', 'BPM y GMP', 'bpm-gmp', ['gmp', 'bpm', 'manufactura']],
  ['quality-assurance', 'GDP y documentación', 'gdp-documentacion', ['document', 'gdp']],
  ['quality-assurance', 'CAPA y desviaciones', 'capa-desviaciones', ['investig', 'capa', 'desviaci']],
  ['quality-assurance', 'Gestión de riesgos', 'gestion-de-riesgos', ['riesgo', 'risk']],
  ['quality-assurance', 'Auditoría farmacéutica', 'auditoria-farmaceutica', ['audit']],
  ['quality-assurance', 'Integridad de datos', 'integridad-de-datos', ['data', 'integridad']],
  ['quality-assurance', 'Lean Six Sigma', 'lean-six-sigma', ['lean', 'six sigma']],
  ['quality-control', 'HPLC', 'hplc', ['hplc']],
  ['quality-control', 'Validación de métodos analíticos', 'validacion-metodos-analiticos', ['method', 'validaci']],
  ['quality-control', 'Estudios de estabilidad', 'estudios-de-estabilidad', ['estabilidad', 'stability']],
  ['quality-control', 'Microbiología farmacéutica', 'microbiologia-farmaceutica', ['microbio']],
  ['quality-control', 'Investigaciones de laboratorio', 'investigaciones-de-laboratorio', ['investig']],
  ['quality-control', 'Análisis farmacéutico', 'analisis-farmaceutico', ['analysis', 'analisis']],
  ['validations', 'Validación de procesos', 'validacion-de-procesos', ['process', 'proceso']],
  ['validations', 'Validación de limpieza', 'validacion-de-limpieza', ['cleaning', 'limpieza']],
  ['validations', 'CSV y GAMP 5', 'csv-gamp5', ['csv', 'gamp']],
  ['validations', 'Calificación de HVAC', 'calificacion-hvac', ['hvac', 'cleanroom']],
  ['validations', 'Validación de equipos', 'validacion-de-equipos', ['equipment', 'equipo']],
  ['regulatory-affairs', 'Desarrollo de medicamentos', 'desarrollo-de-medicamentos', ['drug development', 'desarrollo']],
  ['regulatory-affairs', 'Regulación FDA', 'regulacion-fda', ['fda']],
  ['regulatory-affairs', 'Regulación EMA', 'regulacion-ema', ['ema', 'europe']],
  ['regulatory-affairs', 'Expediente CTD', 'expediente-ctd', ['ctd', 'regulatory']],
  ['regulatory-affairs', 'Dispositivos médicos', 'dispositivos-medicos', ['medical device', 'dispositivo']],
  ['regulatory-affairs', 'Etiquetado y publicidad', 'etiquetado-y-publicidad', ['label', 'etiquet']],
  ['pharmacovigilance', 'Seguridad de medicamentos', 'seguridad-de-medicamentos', ['safety', 'seguridad']],
  ['pharmacovigilance', 'Reporte de eventos adversos', 'reporte-de-eventos-adversos', ['pharmacovigilance', 'drug safety']],
  ['pharmacovigilance', 'Detección de señales', 'deteccion-de-senales', ['signal', 'señal']],
  ['pharmacovigilance', 'Plan de gestión de riesgos', 'plan-de-gestion-de-riesgos', ['risk management', 'riesgo']],
  ['pharmacovigilance', 'Farmacovigilancia en ensayos clínicos', 'farmacovigilancia-en-ensayos-clinicos', ['clinical', 'ensayo']],
  ['production', 'Manufactura estéril', 'manufactura-esteril', ['sterile', 'estéril']],
  ['production', 'Formas sólidas', 'formas-solidas', ['solid', 'tablet']],
  ['production', 'Empaque y serialización', 'empaque-y-serializacion', ['packag', 'serial']],
  ['production', 'Transferencia de tecnología', 'transferencia-de-tecnologia', ['transfer', 'technology']],
  ['rnd-innovation', 'Descubrimiento de fármacos', 'descubrimiento-de-farmacos', ['drug discovery', 'discovery']],
  ['rnd-innovation', 'Formulación farmacéutica', 'formulacion-farmaceutica', ['formulation', 'formulaci']],
  ['rnd-innovation', 'Estudios preclínicos', 'estudios-preclinicos', ['preclinical', 'precl']],
  ['rnd-innovation', 'Desarrollo analítico', 'desarrollo-analitico', ['analytical', 'analit']],
  ['data-ai', 'Power BI para farmacia', 'power-bi-farmacia', ['power bi']],
  ['data-ai', 'Python para farmacia', 'python-para-farmacia', ['python']],
  ['data-ai', 'IA en la industria farmacéutica', 'ia-industria-farmaceutica', ['ia', 'inteligencia artificial', 'ai']],
  ['data-ai', 'Evidencia del mundo real', 'evidencia-del-mundo-real', ['real world', 'evidencia']],
];

const PROVEEDOR = { coursera: 'Coursera', udemy: 'Udemy', edutin: 'Edutin' };
const norm = (texto) => String(texto).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const seccionDe = (areaId) => ACADEMY_SECTIONS.find((s) => s.areaId === areaId);
const cursosDe = (areaId, filtros = []) => {
  const seccion = seccionDe(areaId);
  if (!seccion) return [];
  const encontrados = seccion.courses.filter((c) => filtros.some((f) => norm(c.title).includes(norm(f))));
  return (encontrados.length >= 3 ? encontrados : seccion.courses).slice(0, 8).map((c) => ({
    title: c.title,
    provider: PROVEEDOR[c.provider] || c.provider,
    url: c.affiliateUrl,
  }));
};

const palabras = (tema) => [
  `cursos gratis de ${tema}`,
  `curso de ${tema} online`,
  `certificado de ${tema}`,
  `aprender ${tema}`,
  `${tema} para químicos farmacéuticos`,
  `formación en ${tema}`,
  `curso ${tema} Colombia`,
  `capacitación en ${tema}`,
  `${tema} farmacéutica`,
  `curso gratis ${tema} con certificado`,
];

const preguntas = (tema) => [
  {
    q: `¿Los cursos de ${tema} son gratis?`,
    a: 'El acceso y el certificado dependen de cada plataforma. Algunas ofrecen contenido gratuito y certificado opcional de pago; otras cobran desde el inicio. Verifica el precio y las condiciones antes de inscribirte.',
  },
  {
    q: `¿Necesito experiencia previa en ${tema}?`,
    a: 'No siempre. Hay cursos introductorios para estudiantes y profesionales que quieren actualizarse. Revisa el nivel y los requisitos en la ficha del curso.',
  },
  {
    q: `¿Estos cursos sirven para trabajar en la industria farmacéutica?`,
    a: 'Pueden ayudarte a construir competencias, pero no reemplazan la formación de base ni la experiencia. Úsalos como parte de una ruta y verifica que el temario se ajuste al rol que buscas.',
  },
];

const articulo = ({ areaId, tema, slug, filtros = [], tipo = 'tema' }) => {
  const area = AREAS[areaId];
  const esArea = tipo === 'area';
  const title = esArea
    ? `Cursos de ${area.nombre} para químicos farmacéuticos`
    : `Cursos de ${tema}: guía para químicos farmacéuticos`;
  const seoTitle = esArea
    ? `Cursos de ${area.nombre} para QF`
    : `Cursos de ${tema} para QF`;
  const description = `Guía de cursos de ${esArea ? area.nombre : tema} para químicos farmacéuticos: qué aprender, cómo elegir y qué salidas laborales existen.`;
  return {
    slug,
    marca: 'edvanta',
    category: 'Cursos gratis',
    title,
    description,
    seoTitle,
    seoDescription: description,
    readingTime: '8 min',
    date: HOY,
    updated: HOY,
    autor: 'Equipo editorial de Edvanta',
    publico: 'profesionales',
    image: area.imagen,
    imageAlt: `Cursos de ${esArea ? area.nombre : tema} para químicos farmacéuticos`,
    mdPath: `${BASE}/${slug}.md`,
    keywords: palabras(esArea ? area.nombre.toLowerCase() : tema.toLowerCase()),
    areaId,
    areaNombre: area.nombre,
    tema: esArea ? area.nombre : tema,
    esArea,
    intro: `La industria farmacéutica necesita profesionales que entiendan ${esArea ? area.nombre : tema} y sepan aplicarlo en entornos regulados. Esta guía reúne cursos reales de ${area.nombre} para que compares opciones, revises el temario y elijas con criterio.`,
    why: `En Colombia y Latinoamérica, los laboratorios, las IPS, las empresas de dispositivos médicos y las autoridades sanitarias trabajan con estándares que cambian con frecuencia. Formarte en ${esArea ? area.nombre : tema} te ayuda a leer esos requisitos, documentar decisiones y aportar en equipos multidisciplinarios.`,
    skills: [...new Set([...(esArea ? area.skills : [tema, ...area.skills])])].slice(0, 6),
    roles: area.roles,
    fuentes: area.fuentes,
    cursos: cursosDe(areaId, filtros),
    faqs: preguntas(esArea ? area.nombre : tema),
  };
};

const areas = Object.entries(AREAS).map(([areaId, area]) => articulo({
  areaId,
  tema: area.nombre,
  slug: `cursos-de-${area.slug}`,
  tipo: 'area',
}));

const temas = TOPICOS.map(([areaId, tema, slug, filtros]) => articulo({
  areaId,
  tema,
  slug: `cursos-gratis-${slug}`,
  filtros,
}));

const todos = [...areas, ...temas];

for (const a of todos) {
  const mismos = todos.filter((x) => x.areaId === a.areaId && x.slug !== a.slug);
  a.related = mismos.slice(0, 3).map((x) => x.slug);
}

/**
 * Guías por área reescritas con contenido propio (11-nov-2026).
 *
 * Las 50 guías salieron de una sola plantilla y se parecían entre sí en
 * promedio 0,45 (máximo 0,84, con tejas de 5 palabras). Indexadas así
 * parecen contenido repetido a escala, como las noticias del paquete del
 * 31-oct. Cada guía reescrita trae funciones reales del cargo, normas
 * verificadas en el normograma del INVIMA, los cursos propios (primera unidad gratis) de
 * Edvanta del área, una ruta de 90 días y preguntas propias, y lleva
 * `contenidoPropio: true`. Las demás quedan en noindex,follow
 * (src/lib/seo/indexabilidad.js) hasta que se reescriban.
 */
const REESCRITOS = {
  'cursos-de-aseguramiento-de-calidad': {
    title: 'Cursos de aseguramiento de calidad para químicos farmacéuticos: online y con certificado',
    seoTitle: 'Cursos de aseguramiento de calidad online y con certificado',
    description: 'Curso de aseguramiento de la calidad para químicos farmacéuticos: qué aprendes, 20 horas, precio, normas del área y una ruta de 90 días.',
  },
  'cursos-de-control-de-calidad-farmaceutico': {
    title: 'Cursos de control de calidad farmacéutico: online y con certificado',
    seoTitle: 'Cursos de control de calidad farmacéutico',
    description: 'Compara cursos de control de calidad farmacéutico y prepara tu primer cargo: qué exige Colombia al analista y tres cálculos de laboratorio resueltos.',
  },
  'cursos-de-validaciones-y-calificaciones': {
    title: 'Cursos de validaciones y calificaciones farmacéuticas: online y con certificado',
    seoTitle: 'Cursos de validaciones y calificaciones farmacéuticas',
    description: 'Curso de validaciones y calificaciones para químicos farmacéuticos: precio, etapas DQ, IQ, OQ y PQ según el Anexo 15 y una ruta de 90 días.',
  },
  'cursos-de-asuntos-regulatorios': {
    title: 'Cursos de asuntos regulatorios farmacéuticos: online y con certificado',
    seoTitle: 'Cursos de asuntos regulatorios farmacéuticos',
    description: 'Cursos de asuntos regulatorios farmacéuticos en Colombia: precios, horas y certificado, más un caso resuelto con los plazos del INVIMA.',
  },
  'cursos-de-farmacovigilancia': {
    title: 'Cursos de farmacovigilancia: online y con certificado',
    seoTitle: 'Cursos de farmacovigilancia online y con certificado',
    description: 'Compara cursos de farmacovigilancia gratis y pagos para hospital, industria o ensayos clínicos, con los plazos de Colombia y un ejercicio con cinco casos.',
  },
  'cursos-de-produccion-farmaceutica': {
    title: 'Cursos de producción farmacéutica: online y con certificado',
    seoTitle: 'Cursos de producción farmacéutica y BPM',
    description: 'Compara cursos de producción farmacéutica y aprende a cerrar un lote: despeje de línea, controles en proceso, rendimiento y conciliación de materiales.',
  },
  'cursos-de-investigacion-y-desarrollo-farmaceutico': {
    title: 'Cursos de investigación y desarrollo farmacéutico: online y con certificado',
    seoTitle: 'Cursos de investigación y desarrollo farmacéutico',
    description: 'Elige tu curso de I+D farmacéutico según tu camino: descubrimiento, desarrollo de producto o investigación clínica. Con un diseño de experimentos resuelto.',
  },
  'cursos-de-datos-e-inteligencia-artificial': {
    title: 'Cursos de datos e inteligencia artificial para químicos farmacéuticos',
    seoTitle: 'Cursos de datos e IA para químicos farmacéuticos',
    description: 'Cursos de análisis de datos e inteligencia artificial para químicos farmacéuticos: ocho certificados comparados y un ejercicio con lotes que cumplen.',
  },
  // Lote 2 (11-nov-2026): los ocho temas de calidad.
  'cursos-gratis-iso-9001': {
    title: 'Cursos de ISO 9001: guía para químicos farmacéuticos',
    seoTitle: 'Cursos de ISO 9001 online y con certificado',
    description: 'Compara cursos de ISO 9001 para químicos farmacéuticos: cuáles enseñan la edición 2026, precio, horas y un ejercicio aplicado a una droguería.',
    readingTime: '6 min',
  },
  'cursos-gratis-bpm-gmp': {
    title: 'Cursos de BPM y GMP: guía para químicos farmacéuticos',
    seoTitle: 'Cursos de BPM y GMP con certificado',
    description: 'Curso BPM para químicos farmacéuticos: 20 horas, primera unidad gratis y COP 120.000 en tus primeros 7 días. Compara opciones y prepara la visita INVIMA.',
    readingTime: '6 min',
  },
  'cursos-gratis-gdp-documentacion': {
    title: 'Cursos de buenas prácticas de documentación (GDP)',
    seoTitle: 'Curso de buenas prácticas de documentación',
    description: 'Compara cursos de buenas prácticas de documentación y aprende a registrar y corregir sin perder el dato original, con un registro de lote de ejemplo.',
    readingTime: '6 min',
  },
  'cursos-gratis-capa-desviaciones': {
    title: 'Cursos de CAPA y desviaciones: guía para químicos farmacéuticos',
    seoTitle: 'Cursos de CAPA y desviaciones online y con certificado',
    description: 'Compara cursos de CAPA y desviaciones con precio y certificado, y practica con un caso completo: descripción, causa raíz, acciones y prueba de eficacia.',
    readingTime: '6 min',
  },
  'cursos-gratis-gestion-de-riesgos': {
    title: 'Cursos de gestión de riesgos en calidad farmacéutica',
    seoTitle: 'Cursos de gestión de riesgos ICH Q9',
    description: 'Curso de gestión de riesgos para químicos farmacéuticos: qué aprendes de la ICH Q9(R1), 20 horas, precio y un FMEA resuelto con números.',
    readingTime: '6 min',
  },
  'cursos-gratis-auditoria-farmaceutica': {
    title: 'Cursos de auditoría farmacéutica: cómo formarte como auditor',
    seoTitle: 'Cursos de auditoría farmacéutica online y con certificado',
    description: 'Compara cursos de auditoría farmacéutica, conoce la escala de hallazgos de la norma colombiana y practica corrigiendo tres hallazgos mal escritos.',
    readingTime: '6 min',
  },
  'cursos-gratis-integridad-de-datos': {
    title: 'Cursos de integridad de datos farmacéutica: ALCOA+ y sistemas',
    seoTitle: 'Cursos de integridad de datos y ALCOA+',
    description: 'Cursos de integridad de datos para químicos farmacéuticos: compara precios y resuelve un caso de cromatografía donde el informe cumple, pero los datos no.',
    readingTime: '6 min',
  },
  'cursos-gratis-lean-six-sigma': {
    title: 'Cursos de Lean Six Sigma para químicos farmacéuticos',
    seoTitle: 'Cursos de Lean Six Sigma para químicos farmacéuticos',
    description: 'Compara cursos de Lean Six Sigma por idioma, nivel y lo que se paga, y aprende DMAIC y DPMO con un proyecto de liberación de lotes en planta.',
    readingTime: '6 min',
  },
  // Lote 3 (11-nov-2026): control de calidad y validaciones.
  'cursos-gratis-hplc': {
    title: 'Cursos de HPLC para químicos farmacéuticos: de la teoría al laboratorio',
    seoTitle: 'Cursos de HPLC para químicos farmacéuticos',
    description: 'Compara cursos de HPLC para químicos farmacéuticos: precio, idioma y un cálculo de valoración resuelto, con aptitud del sistema y fallas frecuentes.',
    readingTime: '6 min',
  },
  'cursos-gratis-validacion-metodos-analiticos': {
    title: 'Cursos de validación de métodos analíticos: ICH Q2(R2) y Q14',
    seoTitle: 'Curso de validación de métodos analíticos',
    description: 'Compara cursos de validación de métodos analíticos, incluidos los módulos gratis de la ICH, y aprende a leer linealidad y exactitud con ejemplos.',
    readingTime: '6 min',
  },
  'cursos-gratis-estudios-de-estabilidad': {
    title: 'Cursos de estudios de estabilidad de medicamentos: guía para Colombia',
    seoTitle: 'Curso de estudios de estabilidad de medicamentos',
    description: 'Cursos de estabilidad de medicamentos para químicos farmacéuticos: precios, la Resolución 3157 con su cambio de 2025 y una vida útil calculada.',
    readingTime: '6 min',
  },
  'cursos-gratis-microbiologia-farmaceutica': {
    title: 'Cursos de microbiología farmacéutica: control microbiológico y áreas limpias',
    seoTitle: 'Cursos de microbiología farmacéutica',
    description: 'Cursos de microbiología farmacéutica para químicos farmacéuticos y microbiólogos: precio, certificado, áreas limpias y tres ejercicios resueltos.',
    readingTime: '6 min',
  },
  'cursos-gratis-investigaciones-de-laboratorio': {
    title: 'Cursos de investigaciones de laboratorio: resultados OOS y OOT',
    seoTitle: 'Cursos de investigaciones OOS y OOT de laboratorio',
    description: 'Aprende qué cursos enseñan a investigar resultados OOS y OOT, las siete revisiones de la norma colombiana y tres casos resueltos con números.',
    readingTime: '6 min',
  },
  'cursos-gratis-analisis-farmaceutico': {
    title: 'Cursos de análisis farmacéutico: técnicas, farmacopeas y carrera',
    seoTitle: 'Cursos de análisis farmacéutico online y con certificado',
    description: 'Compara cursos de análisis farmacéutico y practica una valoración y un f2 resueltos. Conoce las seis farmacopeas que acepta la norma colombiana.',
    readingTime: '6 min',
  },
  'cursos-gratis-validacion-de-procesos': {
    title: 'Cursos de validación de procesos farmacéuticos: las tres etapas',
    seoTitle: 'Cursos de validación de procesos farmacéuticos',
    description: 'Curso de validación de procesos para químicos farmacéuticos: precio, las tres etapas de la FDA, cuántos lotes se necesitan y qué pide el INVIMA.',
    readingTime: '6 min',
  },
  'cursos-gratis-validacion-de-limpieza': {
    title: 'Cursos de validación de limpieza: límites, muestreo y peor caso',
    seoTitle: 'Curso de validación de limpieza farmacéutica',
    description: 'Compara cursos de validación de limpieza y aprende a calcular un límite por hisopo desde la PDE, escoger el peor caso y responder a un inspector.',
    readingTime: '6 min',
  },
  'cursos-gratis-csv-gamp5': {
    title: 'Cursos de CSV y GAMP 5: validación de sistemas computarizados',
    seoTitle: 'Cursos de CSV y GAMP 5: validación de sistemas',
    description: 'Cursos de CSV y GAMP 5 para químicos farmacéuticos: precio, qué cambió en la FDA y el Anexo 11, y cómo escribir un requisito que se pueda probar.',
    readingTime: '6 min',
  },
  'cursos-gratis-calificacion-hvac': {
    title: 'Cursos de calificación de HVAC y áreas limpias',
    seoTitle: 'Cursos de calificación de HVAC y áreas limpias',
    description: 'Cursos de calificación HVAC para químicos farmacéuticos: precios, presiones y cambios de aire que pide Colombia y un informe de sala revisado paso a paso.',
    readingTime: '6 min',
  },
  'cursos-gratis-validacion-de-equipos': {
    title: 'Cursos de calificación y validación de equipos: DQ, IQ, OQ y PQ',
    seoTitle: 'Validación de equipos: cursos de DQ, IQ, OQ y PQ',
    description: 'Cursos de calificación y validación de equipos para químicos farmacéuticos: precios, qué exige la norma en Colombia y una estufa calificada paso a paso.',
    readingTime: '6 min',
  },
  // Lote 4a (12-nov-2026): farmacovigilancia. Normas verificadas en el normograma
  // del INVIMA: Resolución 2024015321 de 2024 y Resolución 213 de 2022.
  'cursos-gratis-seguridad-de-medicamentos': {
    title: 'Cursos de seguridad de medicamentos: errores de medicación, medicamentos de alto riesgo y uso seguro',
    seoTitle: 'Seguridad de medicamentos: cursos y errores',
    description: 'Cursos de seguridad de medicamentos para químicos farmacéuticos: precios, evidencia de Colombia y un caso para decidir qué error atender primero.',
    readingTime: '7 min',
  },
  'cursos-gratis-reporte-de-eventos-adversos': {
    title: 'Cursos de reporte de eventos adversos: casos individuales (ICSR), gravedad, causalidad y plazos en Colombia',
    seoTitle: 'Reporte de eventos adversos: ICSR, plazos y cursos',
    description: 'Cursos de reporte de eventos adversos para químicos farmacéuticos, plazos del INVIMA y un caso resuelto desde la llamada hasta la narrativa final.',
    readingTime: '7 min',
  },
  'cursos-gratis-deteccion-de-senales': {
    title: 'Cursos de detección de señales en farmacovigilancia: de los casos a la decisión regulatoria',
    seoTitle: 'Detección de señales en farmacovigilancia: cursos',
    description: 'Cursos de detección de señales para químicos farmacéuticos y un ejemplo resuelto: cómo calcular el PRR y por qué la señal cambia al quitar duplicados.',
    readingTime: '7 min',
  },
  'cursos-gratis-plan-de-gestion-de-riesgos': {
    title: 'Cursos de planes de gestión de riesgo (PGR) de medicamentos: qué son y cómo se elaboran en Colombia',
    seoTitle: 'Plan de gestión de riesgo (PGR): guía y cursos',
    description: 'Qué pide la Resolución 213 de 2022 en un plan de gestión de riesgo (PGR) y qué cursos le sirven al químico farmacéutico, con horas y precio.',
    readingTime: '7 min',
  },
  'cursos-gratis-farmacovigilancia-en-ensayos-clinicos': {
    title: 'Cursos de farmacovigilancia en ensayos clínicos: eventos adversos serios, SUSAR y DSUR',
    seoTitle: 'Farmacovigilancia en ensayos clínicos: SUSAR y DSUR',
    description: 'Compara cursos de seguridad en ensayos clínicos, incluido uno gratis de la OPS, y aprende los plazos del INVIMA para eventos adversos serios y SUSAR.',
    readingTime: '7 min',
  },
  // Lote 4b (12-nov-2026): asuntos regulatorios. Normas verificadas: Decreto 4725
  // de 2005, Resolución 4816 de 2008, Resolución 1896 de 2023 y Decreto 677 de 1995.
  'cursos-gratis-regulacion-fda': {
    title: 'Cursos de regulación FDA: IND, NDA, ANDA, BLA y buenas prácticas de manufactura de Estados Unidos',
    seoTitle: 'Regulación FDA: IND, NDA, ANDA y cursos',
    description: 'Cursos de regulación FDA comparados para químicos farmacéuticos: idioma, duración, precio, qué solicitud usar en cada caso y cómo responder un 483.',
    readingTime: '7 min',
  },
  'cursos-gratis-regulacion-ema': {
    title: 'Cursos de regulación EMA: procedimiento centralizado, CHMP, EPAR y GMP europeas',
    seoTitle: 'Regulación EMA: procedimiento centralizado y cursos',
    description: 'Cursos para entender la regulación EMA desde Colombia: precio, idioma, CHMP, EPAR y lo que cambia con la reforma farmacéutica europea.',
    readingTime: '7 min',
  },
  'cursos-gratis-expediente-ctd': {
    title: 'Cursos de expediente CTD y eCTD: los cinco módulos del dossier de un medicamento',
    seoTitle: 'Expediente CTD y eCTD: los 5 módulos y cursos',
    description: 'Cursos de CTD y dossiers con precio y certificado, qué pide el INVIMA desde agosto de 2026, qué secciones no aplican y un ejercicio con cinco errores.',
    readingTime: '7 min',
  },
  'cursos-gratis-dispositivos-medicos': {
    title: 'Cursos de dispositivos médicos: clasificación por riesgo, registro sanitario y tecnovigilancia en Colombia',
    seoTitle: 'Dispositivos médicos en Colombia: clases y cursos',
    description: 'Compara cursos de dispositivos médicos, aprende a clasificarlos por riesgo con las reglas del Decreto 4725 y a reportar eventos en tecnovigilancia.',
    readingTime: '7 min',
  },
  'cursos-gratis-etiquetado-y-publicidad': {
    title: 'Cursos de etiquetado y publicidad de medicamentos: etiquetas, insertos y la Resolución 1896 de 2023',
    seoTitle: 'Etiquetado y publicidad de medicamentos: cursos',
    description: 'Curso de etiquetado de medicamentos o de publicidad ética: qué aprende el químico farmacéutico, horas, precio y un ejercicio con la Resolución 1896.',
    readingTime: '7 min',
  },
  // Lote 4c (12-nov-2026): producción y desarrollo. Normas verificadas: Resolución
  // 1160 de 2016, Decreto 335 de 2022, Reglamento Delegado (UE) 2016/161 y OMS TRS 1044.
  'cursos-gratis-manufactura-esteril': {
    title: 'Cursos de manufactura estéril: áreas limpias, llenado aséptico y la estrategia de control de la contaminación',
    seoTitle: 'Manufactura estéril: áreas limpias y cursos',
    description: 'Curso de manufactura estéril: opciones para químicos farmacéuticos, precio, límites del Anexo 1 por grado y criterios de la simulación de llenado.',
    readingTime: '7 min',
  },
  'cursos-gratis-formas-solidas': {
    title: 'Cursos de formas farmacéuticas sólidas: tabletas, cápsulas, granulación y controles en proceso',
    seoTitle: 'Formas sólidas: tabletas, granulación y cursos',
    description: 'Curso de formas farmacéuticas sólidas: opciones para químicos farmacéuticos, precio, vías de fabricación y cómo investigar un defecto de compresión.',
    readingTime: '7 min',
  },
  'cursos-gratis-empaque-y-serializacion': {
    title: 'Cursos de empaque y serialización de medicamentos: acondicionamiento, despeje de línea y trazabilidad',
    seoTitle: 'Empaque y serialización de medicamentos: cursos',
    description: 'Cursos de empaque para químicos farmacéuticos, con precio, y tres ejercicios: despeje de línea, conciliación de cajas y lectura de Data Matrix.',
    readingTime: '7 min',
  },
  'cursos-gratis-transferencia-de-tecnologia': {
    title: 'Cursos de transferencia de tecnología farmacéutica: cómo llevar un producto o un método de un sitio a otro',
    seoTitle: 'Transferencia de tecnología farmacéutica: cursos',
    description: 'Qué cursos cubren una transferencia de tecnología farmacéutica, las cuatro fases de la OMS, un análisis de brechas resuelto y errores que la frenan.',
    readingTime: '7 min',
  },
  'cursos-gratis-desarrollo-de-medicamentos': {
    title: 'Cursos de desarrollo de medicamentos: del descubrimiento a la autorización y la vigilancia',
    seoTitle: 'Desarrollo de medicamentos: etapas y cursos',
    description: 'Cursos de desarrollo de medicamentos para químicos farmacéuticos, con duración y precio, y el camino en cifras: cuántas moléculas llegan y cuánto tardan.',
    readingTime: '7 min',
  },
  // Lote 5 (12-nov-2026): I+D y datos. Fuentes verificadas: ICH (M3, S, Q8, Q14, Q2),
  // FDA (integridad de datos, IA, RWE), EUR-Lex 2024/1689 y Res. INVIMA 2024015321.
  'cursos-gratis-descubrimiento-de-farmacos': {
    title: 'Cursos de descubrimiento de fármacos: blancos terapéuticos, cribado, optimización de líderes y herramientas computacionales',
    seoTitle: 'Descubrimiento de fármacos: etapas y cursos',
    description: 'Compara cursos de descubrimiento de fármacos: blancos, cribado y química medicinal, con horas, idioma y precio para químicos farmacéuticos.',
    readingTime: '7 min',
  },
  'cursos-gratis-formulacion-farmaceutica': {
    title: 'Cursos de formulación farmacéutica: preformulación, excipientes, clasificación biofarmacéutica y calidad por diseño',
    seoTitle: 'Formulación farmacéutica: preformulación y cursos',
    description: 'Compara cursos de formulación farmacéutica y aprende preformulación, clasificación biofarmacéutica con una cuenta sencilla y calidad por diseño.',
    readingTime: '7 min',
  },
  'cursos-gratis-estudios-preclinicos': {
    title: 'Cursos de estudios preclínicos: farmacología de seguridad, toxicología y el paso a los ensayos en humanos',
    seoTitle: 'Estudios preclínicos: toxicología, ICH M3 y cursos',
    description: 'Cursos de estudios preclínicos y toxicología para químicos farmacéuticos: qué cubre cada uno, idioma, precio y el cálculo de la primera dosis en humanos.',
    readingTime: '7 min',
  },
  'cursos-gratis-desarrollo-analitico': {
    title: 'Cursos de desarrollo analítico: perfil analítico objetivo, ICH Q14, ICH Q2(R2) y ciclo de vida del método',
    seoTitle: 'Desarrollo analítico: ICH Q14, Q2(R2) y cursos',
    description: 'Compara cursos de desarrollo analítico: qué aprendes de ICH Q14 y Q2(R2), un perfil analítico resuelto, horas y precio en pesos desde COP 100.000.',
    readingTime: '7 min',
  },
  'cursos-gratis-power-bi-farmacia': {
    title: 'Cursos de Power BI para la industria farmacéutica: indicadores de calidad, producción y farmacovigilancia',
    seoTitle: 'Power BI en la industria farmacéutica: cursos',
    description: 'Cursos de Power BI para químicos farmacéuticos de calidad: comparación, un caso donde la misma CAPA da 72 % u 87 % y la fórmula correcta para calcularla.',
    readingTime: '7 min',
  },
  'cursos-gratis-python-para-farmacia': {
    title: 'Cursos de Python para farmacia: análisis de datos, automatización y quimioinformática',
    seoTitle: 'Python para farmacia: usos, librerías y cursos',
    description: 'Compara cursos de Python en español e inglés, y practica con datos de neveras y estabilidad. Incluye código probado y una ruta de ocho semanas.',
    readingTime: '7 min',
  },
  'cursos-gratis-ia-industria-farmaceutica': {
    title: 'Cursos de inteligencia artificial en la industria farmacéutica: usos reales, regulación y riesgos',
    seoTitle: 'IA en la industria farmacéutica: usos y cursos',
    description: 'Cursos de IA para químicos farmacéuticos de la industria: qué enseña cada uno, cuánto cuesta y cómo evaluar un modelo antes de usarlo en GMP.',
    readingTime: '7 min',
  },
  'cursos-gratis-evidencia-del-mundo-real': {
    title: 'Cursos de evidencia del mundo real: datos de la práctica clínica, farmacoepidemiología y decisiones regulatorias',
    seoTitle: 'Evidencia del mundo real: fuentes, sesgos y cursos',
    description: 'Compara cursos de evidencia del mundo real en Coursera, entiende el sesgo con un ejemplo en números y sigue un plan de estudio de seis semanas.',
    readingTime: '7 min',
  },
};
for (const a of todos) {
  const r = REESCRITOS[a.slug];
  if (!r) continue;
  Object.assign(a, r, { seoDescription: r.description, readingTime: r.readingTime || '12 min', updated: '2026-11-11', contenidoPropio: true });
}

export const INDUSTRIA_CURSOS_50 = todos;
