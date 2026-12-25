/**
 * ============================================================
 *  Plan editorial de la fábrica de ebooks de Edvanta
 *
 *  Aquí se decide QUÉ se publica y PARA QUIÉN. El texto de cada
 *  ebook no se escribe aquí: sale de contenido ya escrito y citado.
 *
 *    · Clases del Aula en el formato de diciembre de 2026 (citas
 *      Vancouver, figuras e imágenes de revistas científicas), leídas
 *      de contenido/experiencias/ en el orden de docs/temarios/.
 *    · Guías de condición para pacientes y cuidadores, verificadas en
 *      MedlinePlus (scripts/data/guias-condiciones/), con imágenes de
 *      revistas curadas como las de las clases (imagenes-ebooks.mjs).
 *
 *  Un mismo contenido sale en ediciones distintas según el público:
 *  cambian las piezas, el orden, el tono de los rótulos y los anexos.
 *  La fábrica (scripts/ebooks/fabricar-ebooks.mjs) arma los volúmenes
 *  y las colecciones solas: al reescribir una unidad completa de un
 *  curso, su volumen aparece en la siguiente corrida.
 *
 *  No se inventan precios. `precio` queda en null hasta que Karla lo
 *  decida; con precio y archivo, el producto se activa en
 *  api/lib/catalog.js, api/lib/descargas.js y src/data/entregaInmediata.js.
 * ============================================================
 */

export const PUBLICOS = {
  pacientes: {
    nombre: 'Pacientes y cuidadores',
    edicion: 'Guía para pacientes y cuidadores',
    corto: 'Pacientes',
    descripcion: 'Lenguaje claro, sin dosis ni cambios de tratamiento: qué es, cómo se trata, señales de alarma y preguntas para la consulta.',
  },
  profesionales: {
    nombre: 'Químicos farmacéuticos',
    edicion: 'Guía profesional',
    corto: 'Profesionales',
    descripcion: 'Para el químico farmacéutico en ejercicio: lectura completa, figuras para decidir, ejemplo resuelto, caso razonado, errores frecuentes y referencias Vancouver.',
  },
  universitarios: {
    nombre: 'Estudiantes de Química Farmacéutica',
    edicion: 'Guía de estudio universitaria',
    corto: 'Universitarios',
    descripcion: 'Para la carrera: objetivos, conceptos, lectura citada, pausas de comprobación, práctica con pistas, glosario y solucionario al final.',
  },
  estudiantes: {
    nombre: 'Estudiantes técnicos y tecnólogos',
    edicion: 'Cuaderno de repaso',
    corto: 'Estudiantes',
    descripcion: 'Para técnicos y tecnólogos en regencia de farmacia y servicios farmacéuticos, y para quien empieza: conceptos, mapas, figuras clave, errores frecuentes y tarjetas de repaso.',
  },
};

/** Las marcas de guiasVenta.js, más Edvanta Contigo para pacientes. */
export const MARCAS = {
  edvanta: { nombre: 'Edvanta', sello: 'Biblioteca Profesional Edvanta', color: '#082e86', hondo: '#031d5c', acento: '#25a7b0', suave: '#e8eefb', luz: '#86d3d8' },
  atenfarma: { nombre: 'AtenFarmaClinic', sello: 'AtenFarmaClinic · Farmacia clínica', color: '#0f6b75', hondo: '#073f47', acento: '#25a7b0', suave: '#ddf3f2', luz: '#9fe3dc' },
  contigo: { nombre: 'Edvanta Contigo', sello: 'Edvanta Contigo · Pacientes y cuidadores', color: '#5a4fb0', hondo: '#2f2774', acento: '#25a7b0', suave: '#eee8fc', luz: '#cfc4ff' },
  estudio: { nombre: 'Edvanta', sello: 'Edvanta · Estudiantes', color: '#1d4fb8', hondo: '#1e2530', acento: '#f2a33a', suave: '#e8eefb', luz: '#f5b95a', duo: '#c9a063' },
  // Cuadernos de repaso: otro color de lomo para distinguirlos en el estante.
  repaso: { nombre: 'Edvanta', sello: 'Edvanta · Estudiantes', color: '#a2421f', hondo: '#5e2412', acento: '#e0892f', suave: '#fbeee6', luz: '#f6c47a' },
};

/**
 * Imprenta: papel y encuadernación para calcular el lomo de la cubierta.
 * Bond de 75 g ≈ 0,1 mm por hoja; cubierta en propalcote de 240 g.
 * Revisa el grosor con la imprenta antes de mandar a imprimir.
 */
export const IMPRENTA = {
  papel: 'bond de 75 g',
  grosorHojaMm: 0.1,
  cartulinaMm: 0.5,
  sangrado: 3,
  paginasParaRustica: 60,
};

/**
 * Qué ediciones salen de las clases del Aula y cómo se agrupan:
 *  - 'unidad': un volumen por unidad completa del temario.
 *  - 'curso': un solo volumen con todas las unidades completas.
 * Una unidad entra solo si TODAS sus clases están en el formato nuevo:
 * un volumen nunca sale con capítulos salteados.
 */
export const EDICIONES_DE_AULA = {
  profesionales: { agrupar: 'unidad' },
  universitarios: { agrupar: 'unidad' },
  estudiantes: { agrupar: 'curso' },
};

/** Cursos de pocas clases por unidad: un solo volumen por curso en todas las ediciones. */
export const AGRUPAR_POR_CURSO = new Set([
  'curso-de-fundamentos-del-marketing-farmaceutico',
  'curso-de-publicidad-y-promocion-etica-de-medicamentos',
  'curso-de-visita-medica-y-comunicacion-basada-en-evidencia',
  'curso-de-marketing-digital-farmaceutico',
  'curso-de-marketing-en-droguerias-y-farmacias',
]);

/**
 * Colección y marca de cada curso. `nombre` es el de la colección en la
 * tienda; el título de cada volumen sale de su unidad en el temario.
 */
export const COLECCIONES_DE_AULA = {
  'curso-de-farmacoterapia-de-la-diabetes': { nombre: 'Farmacoterapia de la diabetes', area: 'Farmacología clínica', marca: 'atenfarma' },
  'curso-de-farmacologia-endocrina': { nombre: 'Farmacología endocrina', area: 'Farmacología clínica', marca: 'atenfarma' },
  'curso-de-farmacologia-gastrointestinal': { nombre: 'Farmacología gastrointestinal', area: 'Farmacología clínica', marca: 'atenfarma' },
  'curso-de-farmacoterapia-de-la-hipertension-arterial': { nombre: 'Farmacoterapia de la hipertensión arterial', area: 'Farmacología clínica', marca: 'atenfarma' },
  'curso-de-farmacoterapia-de-la-insuficiencia-cardiaca': { nombre: 'Farmacoterapia de la insuficiencia cardíaca', area: 'Farmacología clínica', marca: 'atenfarma' },
  'curso-de-farmacoterapia-del-asma-y-la-epoc': { nombre: 'Farmacoterapia del asma y la EPOC', area: 'Farmacología clínica', marca: 'atenfarma' },
  'curso-de-gestion-de-calidad-farmaceutica': { nombre: 'Gestión de calidad farmacéutica', area: 'Calidad', marca: 'edvanta' },
  'curso-de-auditoria-de-calidad-farmaceutica': { nombre: 'Auditoría de calidad farmacéutica', area: 'Calidad', marca: 'edvanta' },
  'curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica': { nombre: 'Gestión de riesgos en la calidad farmacéutica', area: 'Calidad', marca: 'edvanta' },
  'curso-de-fundamentos-del-marketing-farmaceutico': { nombre: 'Fundamentos del marketing farmacéutico', area: 'Marketing farmacéutico', marca: 'edvanta' },
  'curso-de-publicidad-y-promocion-etica-de-medicamentos': { nombre: 'Publicidad y promoción ética de medicamentos', area: 'Marketing farmacéutico', marca: 'edvanta' },
  'curso-de-visita-medica-y-comunicacion-basada-en-evidencia': { nombre: 'Visita médica y comunicación basada en evidencia', area: 'Marketing farmacéutico', marca: 'edvanta' },
  'curso-de-marketing-digital-farmaceutico': { nombre: 'Marketing digital farmacéutico', area: 'Marketing farmacéutico', marca: 'edvanta' },
  'curso-de-marketing-en-droguerias-y-farmacias': { nombre: 'Marketing en droguerías y farmacias', area: 'Marketing farmacéutico', marca: 'edvanta' },
};

/** Colecciones de pacientes: agrupan las guías de condición por su `tipo`. */
export const COLECCIONES_DE_PACIENTES = {
  cancer: { slug: 'vivir-con-cancer', nombre: 'Vivir con cáncer', area: 'Oncología' },
  autoinmune: { slug: 'enfermedades-cronicas-y-alto-costo', nombre: 'Enfermedades crónicas y de alto costo', area: 'Crónicas' },
  vih: { slug: 'enfermedades-cronicas-y-alto-costo', nombre: 'Enfermedades crónicas y de alto costo', area: 'Crónicas' },
  infeccion: { slug: 'enfermedades-cronicas-y-alto-costo', nombre: 'Enfermedades crónicas y de alto costo', area: 'Crónicas' },
  hemato: { slug: 'enfermedades-cronicas-y-alto-costo', nombre: 'Enfermedades crónicas y de alto costo', area: 'Crónicas' },
};

/** Precio por ebook (COP). Ninguno decidido: Karla los fija. */
export const PRECIOS = {};
