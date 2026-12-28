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
  // Vademécum: verde inglés y dorado, el color de las obras de consulta.
  vademecum: { nombre: 'Edvanta', sello: 'Vademécum Edvanta', color: '#1f6b4f', hondo: '#10382a', acento: '#b8912a', suave: '#e6f1eb', luz: '#e2c56d', duo: '#9fc7b0' },
  // Feliz Sin Tiroides: azul marino y turquesa de la marca (tailwind: fst.navy, fst.teal).
  fst: { nombre: 'Feliz Sin Tiroides', sello: 'Feliz Sin Tiroides · Pacientes', color: '#1b8a7e', hondo: '#0a2540', acento: '#9274c9', suave: '#e6f5f3', luz: '#7fd8cc', duo: '#8fd3c9' },
  // Casos clínicos: vino tinto y dorado.
  casos: { nombre: 'Edvanta', sello: 'Edvanta · Casos clínicos', color: '#8a2f4c', hondo: '#3f1424', acento: '#c99a3e', suave: '#f7ebef', luz: '#efc983', duo: '#d9a3b4' },
  // Exámenes de práctica: azul tinta y dorado.
  examenes: { nombre: 'Edvanta', sello: 'Edvanta · Exámenes de práctica', color: '#2b4a8b', hondo: '#121f3d', acento: '#c4973b', suave: '#e9eef8', luz: '#e8c47a', duo: '#a9bbe0' },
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
  // Las rutas de Edvanta Contigo: cada una con su colección, para que
  // quien busca su condición encuentre su guía y no un cajón de sastre.
  metabolica: { slug: 'vivir-con-diabetes', nombre: 'Vivir con diabetes', area: 'Crónicas' },
  renal: { slug: 'cuidar-mis-rinones', nombre: 'Cuidar mis riñones', area: 'Crónicas' },
  cardio: { slug: 'cuidar-mi-corazon', nombre: 'Cuidar mi corazón', area: 'Crónicas' },
  respiratoria: { slug: 'respirar-mejor', nombre: 'Respirar mejor', area: 'Crónicas' },
  huesos: { slug: 'huesos-fuertes', nombre: 'Huesos fuertes', area: 'Crónicas' },
  neuro: { slug: 'cabeza-y-sistema-nervioso', nombre: 'Cabeza y sistema nervioso', area: 'Crónicas' },
};

/**
 * Precio por ebook (COP). Karla fijó 100.000 COP para cada ebook el
 * 26-dic-2026 (PRECIO_EBOOK). Un precio distinto para un ebook va en
 * PRECIOS (slug → COP). El servidor cobra lo que sale de aquí: la fábrica
 * escribe api/lib/ebooks-a-la-venta.js.
 *
 * Flashcards de farmacología: 50.000 COP, fijado por Karla el 27-dic-2026.
 */
export const PRECIO_EBOOK = 100000;
export const PRECIOS = {
  'flashcards-de-farmacologia-para-profesionales': 50000,
};

/**
 * Aprobación editorial de Karla para publicar y vender los ebooks. El
 * 26-dic-2026 aprobó todos («aprobados todos»). Es la aprobación de las
 * ediciones: no cambia el registro de revisión de las clases ni de los
 * artículos del sitio (REVISION_POR_CURSO, REVISION_CLINICA), que sigue
 * aparte. `alcance`: 'todos' o una lista de slugs.
 */
/**
 * Guías para pacientes que todavía no tienen sus imágenes de revista
 * curadas. Se imprimen igual, para que se puedan leer y revisar, pero no
 * se venden: están también en APROBACION_EBOOKS.excepto. Un slug sale de
 * aquí cuando sus imágenes entren en imagenes-pacientes.mjs.
 */
export const SIN_ILUSTRAR = [
  'colesterol-alto-guia-para-pacientes',
  'enfermedad-coronaria-guia-para-pacientes',
  'accidente-cerebrovascular-guia-para-pacientes',
  'fibrilacion-auricular-guia-para-pacientes',
  'lupus-guia-para-pacientes',
  'psoriasis-guia-para-pacientes',
  'osteoporosis-guia-para-pacientes',
  'migrana-guia-para-pacientes',
  'rinitis-alergica-guia-para-pacientes',
  'apnea-del-sueno-guia-para-pacientes',
  'calculos-renales-guia-para-pacientes',
  'infeccion-urinaria-guia-para-pacientes',
  'diabetes-tipo-1-guia-para-pacientes',
  'prediabetes-guia-para-pacientes',
  'obesidad-guia-para-pacientes',
  'higado-graso-guia-para-pacientes',
];

export const APROBACION_EBOOKS = {
  nombre: 'Karla Hernández',
  profesion: 'Química farmacéutica',
  fecha: '2026-12-26',
  alcance: 'todos',
  /**
   * Lo que llegó después de esa fecha y todavía nadie ha revisado. No se
   * vende, se genera igual para poder leerlo. Sale de aquí cuando Karla
   * lo apruebe.
   */
  excepto: [
    'diabetes-tipo-2-guia-para-pacientes',
    'enfermedad-renal-cronica-guia-para-pacientes',
    'hipertension-arterial-guia-para-pacientes',
    'insuficiencia-cardiaca-guia-para-pacientes',
    'asma-guia-para-pacientes',
    'epoc-guia-para-pacientes',
    'colesterol-alto-guia-para-pacientes',
    'enfermedad-coronaria-guia-para-pacientes',
    'accidente-cerebrovascular-guia-para-pacientes',
    'fibrilacion-auricular-guia-para-pacientes',
    'lupus-guia-para-pacientes',
    'psoriasis-guia-para-pacientes',
    'osteoporosis-guia-para-pacientes',
    'migrana-guia-para-pacientes',
    'rinitis-alergica-guia-para-pacientes',
    'apnea-del-sueno-guia-para-pacientes',
    'calculos-renales-guia-para-pacientes',
    'infeccion-urinaria-guia-para-pacientes',
    'diabetes-tipo-1-guia-para-pacientes',
    'prediabetes-guia-para-pacientes',
    'obesidad-guia-para-pacientes',
    'higado-graso-guia-para-pacientes',
  ],
};

/**
 * PDF propios: productos que Karla diseña fuera de la fábrica y entrega por
 * el mismo sistema (tienda, página de venta, Mercado Pago, correo con
 * enlace firmado). La fábrica no los arma: solo los suma al catálogo, saca
 * la portada de la tienda de su primera página y cuenta sus páginas.
 *
 * Para agregar uno: copia el PDF a salida/ebooks/pdf/<coleccion>/<slug>.pdf,
 * añade su ficha aquí y corre `npm run ebooks:catalogo`, luego
 * `npm run ebooks:muestras -- --ebook <slug>` y `npm run ebooks:subir`.
 * El slug es el id del producto: no se cambia después de publicarlo.
 *
 * `aprobacion`: Karla los envió para publicar (26-dic-2026). `muestras`:
 * páginas del PDF que se ven en la página de venta (1 = cubierta).
 */
export const EBOOKS_PROPIOS = [
  {
    slug: 'flashcards-de-farmacologia-para-profesionales',
    titulo: 'Flashcards de farmacología para profesionales',
    subtitulo: '10 medicamentos con mecanismo, molécula, uso crítico, interacciones y evidencia',
    publico: 'profesionales',
    edicion: 'Flashcards para profesionales',
    marca: 'edvanta',
    coleccion: { slug: 'flashcards-de-farmacologia', nombre: 'Flashcards de farmacología', area: 'Farmacología clínica' },
    descripcion: 'Diez medicamentos de uso diario en 30 tarjetas de doble cara: losartán, levotiroxina, salbutamol, semaglutida, metformina, amlodipino, atorvastatina, omeprazol, acetaminofén y amoxicilina. Cada uno con su mecanismo ilustrado, la molécula y su farmacocinética, qué vigilar y cuándo no usarlo, qué hacer con cada interacción y lo que mostraron sus ensayos clave, con referencias Vancouver.',
    indice: [{
      unidad: null,
      capitulos: [
        'Losartán: antagonista del receptor AT1 (ARA-II)',
        'Levotiroxina: hormona tiroidea (T4)',
        'Salbutamol: agonista beta-2 de acción corta',
        'Semaglutida: agonista del receptor de GLP-1',
        'Metformina: biguanida',
        'Amlodipino: antagonista del calcio, dihidropiridina',
        'Atorvastatina: inhibidor de la HMG-CoA reductasa',
        'Omeprazol: inhibidor de la bomba de protones',
        'Acetaminofén: analgésico y antipirético',
        'Amoxicilina: penicilina de amplio espectro',
        'Abreviaturas y notas antes de llevarlas a la práctica',
      ],
    }],
    cifras: [[10, 'medicamentos'], [30, 'tarjetas de doble cara'], [10, 'gráficos de ensayos clínicos'], [33, 'referencias']],
    paraQuien: 'Químicos farmacéuticos y profesionales de la salud. Para repasar antes de un turno, una consulta o un examen: mira la escena, di el grupo y el mecanismo, y voltea para comprobar.',
    creditos: 'Contenido de Karla Hernández, química farmacéutica clínica de la Universidad del Atlántico y cofundadora de Edvanta. Los datos vienen de las fichas técnicas de la AEMPS y de ensayos localizados en PubMed, cada uno con su referencia; las ilustraciones están creadas con inteligencia artificial.',
    formato: { muestras: 'Así se ven por dentro: formato de bolsillo de 10,8 × 14 cm, pensado para estudiar en el celular.', imprimir: 'Sí, para tu uso personal. Su formato de bolsillo (10,8 × 14 cm) se lee cómodo en el celular y se puede imprimir como tarjetas. No se permite revenderlo ni compartir el archivo.' },
    muestras: [2, 4, 8],
  },
  {
    slug: 'fichas-de-medicamentos-para-pacientes',
    titulo: '10 medicamentos explicados fácil',
    subtitulo: 'Fichas para pacientes y familias: para qué sirve cada uno, cómo tomarlo, con qué tener cuidado y cuándo buscar atención',
    publico: 'pacientes',
    edicion: 'Fichas para pacientes y familias',
    marca: 'contigo',
    coleccion: { slug: 'medicamentos-explicados-facil', nombre: 'Medicamentos explicados fácil', area: 'Salud para pacientes y cuidadores' },
    descripcion: 'Diez fichas de doble cara, en lenguaje claro, sobre losartán, levotiroxina, salbutamol, semaglutida, metformina, amlodipino, atorvastatina, omeprazol, acetaminofén y amoxicilina: para qué sirve cada uno, cómo tomarlo, con qué tener cuidado y cuándo buscar atención. Para llevar a la consulta o a la farmacia.',
    indice: [{
      unidad: null,
      capitulos: [
        'Losartán: baja la presión arterial',
        'Levotiroxina: reemplaza la hormona tiroidea',
        'Salbutamol: abre los bronquios en el asma',
        'Semaglutida: controla el azúcar en la diabetes tipo 2',
        'Metformina: controla el azúcar en la diabetes tipo 2',
        'Amlodipino: baja la presión arterial',
        'Atorvastatina: baja el colesterol',
        'Omeprazol: reduce el ácido del estómago',
        'Acetaminofén: alivia el dolor y baja la fiebre',
        'Amoxicilina: trata infecciones por bacterias',
        'Antes de cambiar algo, pregunta',
      ],
    }],
    cifras: [[10, 'medicamentos'], [10, 'fichas de doble cara'], [10, 'prospectos oficiales citados']],
    paraQuien: 'Pacientes, familias y cuidadores. Cada ficha dice de frente para qué sirve el medicamento y, al reverso, cómo tomarlo, con qué tener cuidado y cuándo buscar atención.',
    nota: 'Es información educativa: no reemplaza la consulta. No empieces, suspendas ni cambies la dosis por tu cuenta; cualquier ajuste lo decide tu médico.',
    creditos: 'Contenido de Karla Hernández, química farmacéutica clínica de la Universidad del Atlántico y cofundadora de Edvanta. Se basa en los prospectos oficiales de la AEMPS, citados uno por uno; las ilustraciones están creadas con inteligencia artificial.',
    formato: { muestras: 'Así se ven por dentro: formato de bolsillo de 10,8 × 14 cm, pensado para leer en el celular.', imprimir: 'Sí, para tu uso personal. Su formato de bolsillo (10,8 × 14 cm) se lee cómodo en el celular y se puede imprimir para llevar a la consulta. No se permite revenderlo ni compartir el archivo.' },
    muestras: [2, 3, 4],
  },
];

/**
 * Vademécum Edvanta: un volumen por grupo terapéutico del vademécum del
 * sitio (src/data/vademecum/), con sus monografías tal como Karla las
 * revisó (REVISION_VADEMECUM). Los grupos pequeños se juntan con uno
 * afín y la oncología de alto costo se divide por tipo de terapia.
 * `familias` filtra las monografías oncológicas por el archivo de
 * src/data/vademecum/altoCosto/ del que salen; `incluir` suma
 * monografías sueltas del grupo. El slug de cada volumen no cambia.
 */
export const VADEMECUM = {
  coleccion: { slug: 'vademecum-edvanta', nombre: 'Vademécum Edvanta', area: 'Farmacología clínica' },
  volumenes: [
    { slug: 'vademecum-diabetes-tipo-2-y-enfermedad-renal-cronica', titulo: 'Diabetes tipo 2 y enfermedad renal crónica', grupos: ['medicamentos-para-la-diabetes-tipo-2', 'medicamentos-para-la-enfermedad-renal-cronica'] },
    { slug: 'vademecum-obesidad', titulo: 'Medicamentos para la obesidad', grupos: ['medicamentos-para-la-obesidad'] },
    { slug: 'vademecum-hipertension-arterial', titulo: 'Medicamentos para la hipertensión arterial', grupos: ['medicamentos-para-la-hipertension-arterial'] },
    { slug: 'vademecum-dislipidemia-y-anticoagulacion', titulo: 'Dislipidemia y anticoagulación', grupos: ['medicamentos-para-la-dislipidemia', 'medicamentos-anticoagulantes'] },
    { slug: 'vademecum-antibioticos-de-uso-ambulatorio', titulo: 'Antibióticos de uso ambulatorio', grupos: ['antibioticos-de-uso-ambulatorio'] },
    { slug: 'vademecum-antimicoticos-antivirales-y-antiparasitarios', titulo: 'Antimicóticos, antivirales y antiparasitarios', grupos: ['antimicoticos-antivirales-y-antiparasitarios'] },
    { slug: 'vademecum-dolor-e-inflamacion', titulo: 'Medicamentos para el dolor y la inflamación', grupos: ['medicamentos-para-el-dolor-y-la-inflamacion'] },
    { slug: 'vademecum-aparato-digestivo', titulo: 'Medicamentos para el aparato digestivo', grupos: ['medicamentos-para-el-aparato-digestivo'] },
    { slug: 'vademecum-alergia-y-vias-respiratorias', titulo: 'Alergia y vías respiratorias', grupos: ['alergia-y-vias-respiratorias'] },
    { slug: 'vademecum-corticoides-sistemicos-y-tiroides', titulo: 'Corticoides sistémicos y tiroides', grupos: ['corticoides-sistemicos', 'medicamentos-para-la-tiroides'] },
    { slug: 'vademecum-salud-mental-y-sistema-nervioso', titulo: 'Salud mental y sistema nervioso', grupos: ['salud-mental-y-sistema-nervioso'] },
    { slug: 'vademecum-oncologia-inmunoterapia-y-terapia-dirigida-parenteral', titulo: 'Oncología de alto costo: inmunoterapia y terapia dirigida parenteral', grupos: ['medicamentos-oncologicos-de-alto-costo'], familias: ['inmunoterapia', 'dirigidaParenteral'], incluir: ['pembrolizumab', 'trastuzumab'] },
    { slug: 'vademecum-oncologia-terapia-dirigida-oral-y-hormonoterapia', titulo: 'Oncología de alto costo: terapia dirigida oral y hormonoterapia', grupos: ['medicamentos-oncologicos-de-alto-costo'], familias: ['dirigidaOral', 'hormonoterapia'], incluir: ['imatinib'] },
    { slug: 'vademecum-oncologia-quimioterapia-y-soporte', titulo: 'Oncología de alto costo: quimioterapia y soporte', grupos: ['medicamentos-oncologicos-de-alto-costo'], familias: ['quimioterapia', 'soporte'] },
  ],
};

/** Guía de la tiroides de Feliz Sin Tiroides (páginas de src/data/enfermedades.js). */
export const TIROIDES = {
  coleccion: { slug: 'feliz-sin-tiroides', nombre: 'Feliz Sin Tiroides', area: 'Tiroides' },
  slug: 'guia-de-la-tiroides-para-pacientes',
  titulo: 'Guía de la tiroides',
  subtitulo: 'Hipotiroidismo, Hashimoto, levotiroxina, hipertiroidismo, nódulos, cáncer de tiroides, vida sin tiroides, metabolismo y nutrición',
};

/**
 * Casos clínicos de farmacoterapia (src/data/casosClinicos/): un volumen
 * por área, con los casos que Karla aprobó. El slug de cada volumen sale
 * del slug del área y no cambia.
 */
export const CASOS = {
  coleccion: { slug: 'casos-clinicos-de-farmacoterapia', nombre: 'Casos clínicos de farmacoterapia', area: 'Farmacoterapia' },
  prefijo: 'casos-clinicos-',
};

/**
 * Exámenes de práctica (src/data/examenes/): un cuaderno por nivel, con
 * los exámenes que Karla revisó. Los de revisión editorial (calidad y
 * asuntos regulatorios) no entran: el volumen tendría dos revisiones.
 */
export const EXAMENES = {
  coleccion: { slug: 'examenes-de-practica', nombre: 'Exámenes de práctica', area: 'Farmacología y farmacoterapia' },
  volumenes: [
    { slug: 'examenes-de-practica-nivel-intermedio', nivel: 'Intermedio', titulo: 'Exámenes de práctica: nivel intermedio' },
    { slug: 'examenes-de-practica-nivel-avanzado', nivel: 'Avanzado', titulo: 'Exámenes de práctica: nivel avanzado' },
  ],
};

/**
 * Biblioteca Feliz Sin Tiroides: los artículos de Feliz Sin Tiroides que
 * Karla revisó (REVISION_CLINICA), leídos de su Markdown, en volúmenes por
 * tema. Va en la misma colección que la Guía de la tiroides. `fuera`: los
 * artículos que no entran porque presentan o venden las guías de pago.
 */
export const BIBLIOTECA_FST = {
  fuera: ['feliz-sin-tiroides-programa-edvanta', 'como-comprar-guias-feliz-sin-tiroides', 'que-guia-de-feliz-sin-tiroides-elegir'],
  volumenes: [
    {
      slug: 'hipotiroidismo-y-hashimoto-para-pacientes', titulo: 'Hipotiroidismo y Hashimoto',
      subtitulo: 'El diagnóstico, los análisis, los síntomas del día a día y cómo preparar cada control',
      partes: [
        { titulo: 'El diagnóstico', articulos: ['recien-diagnosticado-con-hipotiroidismo', 'guia-para-recien-diagnosticados-con-hipotiroidismo', 'diferencia-hipotiroidismo-e-hipertiroidismo', 'tsh-y-t4-libre', 'hipotiroidismo-subclinico', 'hashimoto-e-hipotiroidismo', 'preguntas-control-hipotiroidismo'] },
        { titulo: 'Los síntomas del día a día', articulos: ['cambios-de-peso-e-hipotiroidismo', 'piel-seca-e-hipotiroidismo', 'caida-del-cabello-y-tiroides', 'estrenimiento-e-hipotiroidismo', 'niebla-mental-e-hipotiroidismo', 'cansancio-emocional-hipotiroidismo', 'cambios-de-animo-hipotiroidismo-consulta', 'insomnio-y-tiroides', 'despertares-nocturnos-tiroides', 'diario-de-sueno-hipotiroidismo', 'diario-emocional-hipotiroidismo', 'diario-de-sintomas-o-emocional'] },
      ],
    },
    {
      slug: 'levotiroxina-en-la-vida-diaria', titulo: 'Levotiroxina en la vida diaria',
      subtitulo: 'Horario, café, comidas, suplementos, antiácidos, olvidos, viajes, turnos y cambio de marca',
      partes: [{ titulo: null, articulos: ['como-tomar-levotiroxina-correctamente', 'levotiroxina-y-cafe', 'levotiroxina-con-comida', 'desayunos-compatibles-levotiroxina', 'alimentos-suplementos-levotiroxina', 'levotiroxina-hierro-calcio', 'levotiroxina-y-antiacidos', 'olvide-tomar-levotiroxina', 'cambio-de-marca-levotiroxina', 'como-guardar-levotiroxina', 'viajar-con-levotiroxina', 'levotiroxina-trabajo-por-turnos'] }],
    },
    {
      slug: 'despues-de-la-tiroidectomia', titulo: 'Después de la tiroidectomía',
      subtitulo: 'El regreso a casa, el calcio, los controles, el cansancio, el cabello, el cáncer de tiroides y cómo acompañar',
      partes: [{ titulo: null, articulos: ['vivir-sin-tiroides', 'regreso-a-casa-despues-de-tiroidectomia', 'primera-consulta-despues-de-tiroidectomia', 'organizar-controles-despues-de-tiroidectomia', 'cansancio-despues-de-tiroidectomia', 'caida-del-cabello-despues-de-tiroidectomia', 'preguntas-control-cancer-de-tiroides', 'como-acompanar-a-alguien-sin-tiroides'] }],
    },
    {
      slug: 'comer-bien-con-hipotiroidismo', titulo: 'Comer bien con hipotiroidismo',
      subtitulo: 'Qué dice la evidencia sobre gluten, yodo y selenio, y un recetario para organizar la semana',
      partes: [
        { titulo: 'Lo que dice la evidencia', articulos: ['alimentacion-e-hipotiroidismo', 'como-evaluar-consejos-de-alimentacion-para-hashimoto', 'dieta-antiinflamatoria-hashimoto', 'hashimoto-y-gluten', 'hashimoto-y-yodo', 'selenio-y-hashimoto', 'leer-etiqueta-suplemento-hashimoto', 'fibra-y-estrenimiento-hipotiroidismo'] },
        { titulo: 'La cocina de la semana', articulos: ['menu-semanal-hipotiroidismo', 'lista-de-compras-hipotiroidismo', 'batch-cooking-tiroides', 'almuerzos-antiinflamatorios-hipotiroidismo', 'cenas-ligeras-hipotiroidismo', 'sopas-y-cremas-tiroides', 'ensaladas-completas-tiroides', 'proteinas-saludables-tiroides', 'snacks-saludables-tiroides', 'postres-saludables-tiroides'] },
      ],
    },
    {
      slug: 'remedios-naturales-y-tiroides', titulo: 'Remedios naturales y tiroides',
      subtitulo: 'Té verde, jengibre, cúrcuma, lino, aloe, magnesio, adaptógenos, aceites esenciales y vinagre: qué dice la evidencia',
      partes: [{ titulo: null, articulos: ['te-verde-tiroides-beneficios-precauciones', 'infusion-jengibre-curcuma-tiroides', 'batido-antiinflamatorio-tiroides', 'caldo-de-huesos-tiroides', 'semillas-de-lino-tiroides', 'aloe-vera-tiroides-digestion', 'magnesio-relajacion-muscular-tiroides', 'adaptogenos-tiroides-ashwagandha', 'aceites-esenciales-tiroides-mitos', 'vinagre-de-manzana-tiroides'] }],
    },
  ],
};

/**
 * Biblioteca AtenFarmaClinic: los artículos de Atención Farmacéutica que
 * Karla revisó (REVISION_CLINICA), para químicos farmacéuticos, leídos de su
 * Markdown. `fuera`: los que presentan o venden cursos.
 */
export const BIBLIOTECA_ATENFARMA = {
  coleccion: { slug: 'biblioteca-atenfarmaclinic', nombre: 'Biblioteca AtenFarmaClinic', area: 'Atención farmacéutica' },
  categoria: 'Atención Farmacéutica',
  fuera: ['5-razones-especializarte-atencion-farmaceutica-fibrosis-quistica', 'curso-atencion-farmaceutica-hipertension-arterial', 'curso-entrevista-farmaceutica-avanzada-comunicacion-clinica', 'curso-gestion-integral-farmacoterapia', 'curso-pharmacotherapy-workup-cipolle-strand-morley', 'curso-plan-cuidados-farmacoterapeutico', 'curso-problemas-farmacoterapeuticos', 'curso-seguridad-medicamento-problemas-farmacoterapeuticos', 'curso-stewardship-farmaceutico-proa', 'curso-terapia-reemplazo-enzimatico-enfermedades-lisosomales'],
  volumenes: [
    {
      slug: 'fundamentos-de-la-atencion-farmaceutica', titulo: 'Fundamentos de la atención farmacéutica',
      subtitulo: 'Modelos de práctica, PRM y RNM, seguimiento farmacoterapéutico, plan de cuidados, entrevista y ética',
      partes: [
        { titulo: 'Modelos de práctica', articulos: ['que-es-atencion-farmaceutica', 'atencion-farmaceutica-modelo-minnesota', 'pharmacotherapy-workup-cipolle-strand-morley', 'gestion-integral-farmacoterapia-fundamentos', 'metodo-dader-seguimiento-farmacoterapeutico', 'plan-cuidados-farmacoterapeutico-diseno-seguimiento'] },
        { titulo: 'Problemas de la farmacoterapia', articulos: ['diferencia-prm-rnm', 'clasificacion-prm-rnm-ejemplos-clinicos', 'problemas-farmacoterapeuticos-identificacion-clasificacion'] },
        { titulo: 'Comunicación, ética y evidencia', articulos: ['entrevista-farmaceutica-tecnicas-comunicacion', 'entrevista-farmaceutica-claves-comunicacion-clinica', 'etica-farmaceutica-toma-decisiones-clinicas', 'evidencia-cientifica-farmacia-practica-basada'] },
      ],
    },
    {
      slug: 'seguridad-del-paciente-y-del-medicamento', titulo: 'Seguridad del paciente y del medicamento',
      subtitulo: 'Conciliación, farmacovigilancia, medicamentos de alto riesgo, errores de medicación, interacciones, polifarmacia y adherencia',
      partes: [
        { titulo: 'Seguridad del medicamento', articulos: ['conciliacion-medicamentosa', 'conciliacion-medicamentosa-guia-practica', 'farmacovigilancia-reporte-ram-paso-a-paso', 'medicamentos-alto-riesgo-estrategias-seguridad', 'errores-medicacion-prevencion-sistemas', 'seguridad-medicamento-prevencion-errores-gestion-riesgos', 'interacciones-medicamentosas-deteccion-manejo'] },
        { titulo: 'El paciente y el servicio', articulos: ['paciente-polidrogado-manejo-integral', 'adherencia-terapeutica-intervenciones-efectivas', 'farmacia-comunitaria-servicios-profesionales', 'indicadores-servicio-farmaceutico', 'tecnologia-farmacia-clinica-herramientas-digitales'] },
      ],
    },
    {
      slug: 'poblaciones-especiales-y-antimicrobianos', titulo: 'Poblaciones especiales y antimicrobianos',
      subtitulo: 'Ajuste de dosis en insuficiencia renal y hepática, embarazo, pediatría y geriatría, uso racional de antibióticos, PROA y terapias de alta complejidad',
      partes: [
        { titulo: 'Ajuste de dosis y poblaciones especiales', articulos: ['farmacocinetica-clinica-ajuste-de-dosis', 'insuficiencia-renal-ajuste-farmacos', 'insuficiencia-hepatica-ajuste-farmacos', 'farmacos-embarazo-lactancia-seguridad', 'farmacos-pediatricos-dosificacion-segura', 'farmacos-geriatricos-criterios-beers'] },
        { titulo: 'Antimicrobianos', articulos: ['antibioticos-uso-racional-resistencia', 'stewardship-farmaceutico-proa-optimizacion-antimicrobianos', 'farmacocinetica-pkpd-antibioticos', 'dispensacion-de-antibioticos-en-drogueria'] },
        { titulo: 'Alta complejidad', articulos: ['rol-farmaceutico-fibrosis-quistica', 'terapia-reemplazo-enzimatico-guia-farmaceutica-lisosomal'] },
      ],
    },
    {
      slug: 'atencion-farmaceutica-en-enfermedades-cronicas', titulo: 'Atención farmacéutica en enfermedades crónicas',
      subtitulo: 'Diabetes, hipertensión, dislipidemias, anticoagulación, dolor crónico y salud mental',
      partes: [{ titulo: null, articulos: ['atencion-farmaceutica-pacientes-cronico', 'diabetes-mellitus-seguimiento-farmaceutico', 'hipertension-arterial-intervencion-farmaceutica', 'estrategias-farmaceuticas-hipertension-arterial', 'dislipidemias-manejo-farmacologico', 'anticoagulacion-manejo-farmaceutico', 'dolor-cronico-manejo-farmacologico-seguro', 'salud-mental-psicofarmacos-rol-farmaceutico'] }],
    },
  ],
};

/**
 * Biblioteca Edvanta Contigo: los artículos para pacientes que Karla revisó
 * (REVISION_CLINICA), de las categorías de `categorias`. «Medicamentos» no
 * entra: casi todos dan dosis y la edición para pacientes no las lleva.
 * `fuera`: artículos que dan dosis de un medicamento en el texto.
 */
export const BIBLIOTECA_CONTIGO = {
  coleccion: { slug: 'biblioteca-edvanta-contigo', nombre: 'Biblioteca Edvanta Contigo', area: 'Salud para pacientes y cuidadores' },
  categorias: ['Enfermedades y síntomas', 'Nutrición y recetas', 'Bajar de peso', 'Plantas medicinales', 'Asuntos regulatorios', 'Homeopatía'],
  fuera: ['presion-alta-preguntas-frecuentes', 'calcio-y-vitamina-d-osteoporosis', 'orlistat-para-bajar-de-peso'],
  volumenes: [
    {
      slug: 'diabetes-presion-alta-y-corazon', titulo: 'Diabetes, presión alta y corazón',
      subtitulo: 'Diabetes tipo 2, resistencia a la insulina, colesterol, triglicéridos, hígado graso, presión arterial, insuficiencia cardíaca y fibrilación auricular',
      partes: [
        { titulo: 'Diabetes y metabolismo', articulos: ['sintomas-de-diabetes-tipo-2', 'resistencia-a-la-insulina-sintomas', 'diabetes-tipo-2-tratamiento', 'colesterol-alto-sintomas-y-causas', 'trigliceridos-altos-que-hacer', 'higado-graso-sintomas-y-tratamiento'] },
        { titulo: 'La presión arterial', articulos: ['presion-alta-sintomas-y-como-bajarla', 'presion-arterial-normal-por-edad', 'como-tomar-la-presion-arterial-en-casa', 'crisis-hipertensiva-que-hacer', 'presion-alta-en-el-embarazo'] },
        { titulo: 'El corazón', articulos: ['insuficiencia-cardiaca-sintomas-y-tratamiento', 'fibrilacion-auricular-sintomas-y-tratamiento'] },
      ],
    },
    {
      slug: 'digestion-rinones-y-respiracion', titulo: 'Digestión, riñones y respiración',
      subtitulo: 'Gastritis, reflujo, colon irritable, estreñimiento, infección urinaria, enfermedad renal, cálculos, asma, EPOC, infecciones respiratorias, dengue y anemia',
      partes: [
        { titulo: 'La digestión', articulos: ['gastritis-sintomas-causas-tratamiento', 'reflujo-gastroesofagico-sintomas', 'colon-irritable-sintomas-y-dieta', 'estrenimiento-cronico-que-hacer'] },
        { titulo: 'Riñones y vías urinarias', articulos: ['infeccion-urinaria-sintomas-tratamiento', 'enfermedad-renal-cronica-sintomas-y-etapas', 'creatinina-alta-que-significa', 'calculos-renales-sintomas-y-tratamiento'] },
        { titulo: 'Respiración, infecciones y sangre', articulos: ['asma-bronquial-sintomas-y-tratamiento', 'epoc-que-es-sintomas-y-tratamiento', 'gripa-resfriado-o-covid-diferencias', 'dengue-sintomas-de-alarma', 'anemia-sintomas-y-alimentos-con-hierro'] },
      ],
    },
    {
      slug: 'dolor-huesos-piel-y-salud-mental', titulo: 'Dolor, huesos, piel y salud mental',
      subtitulo: 'Migraña, artrosis, rodilla, fibromialgia, gota, osteoporosis, menopausia, acné, dermatitis, hongos, ansiedad, pánico, depresión e insomnio',
      partes: [
        { titulo: 'Dolor, huesos y articulaciones', articulos: ['migrana-sintomas-y-tratamiento', 'artrosis-sintomas-y-tratamiento', 'dolor-de-rodilla-causas-y-cuidados', 'fibromialgia-sintomas-y-tratamiento', 'gota-sintomas-y-tratamiento', 'osteoporosis-sintomas-y-tratamiento', 'menopausia-sintomas-y-cuidados'] },
        { titulo: 'La piel', articulos: ['acne-sintomas-y-tratamiento', 'dermatitis-atopica-sintomas-y-cuidados', 'hongos-en-la-piel-sintomas-y-tratamiento'] },
        { titulo: 'Salud mental y sueño', articulos: ['ansiedad-sintomas-fisicos', 'ataque-de-panico-sintomas', 'depresion-sintomas-y-tratamiento', 'insomnio-que-hacer'] },
      ],
    },
    {
      slug: 'alimentacion-peso-y-plantas-medicinales', titulo: 'Alimentación, peso y plantas medicinales',
      subtitulo: 'La alimentación en cada condición, bajar de peso con seguridad, plantas medicinales y cómo reconocer un medicamento seguro',
      partes: [
        { titulo: 'Comer según la condición', articulos: ['menu-semanal-saludable-para-bajar-de-peso', 'desayunos-para-diabeticos', 'alimentos-para-bajar-el-colesterol', 'alimentos-para-bajar-la-presion-alta', 'dieta-para-el-acido-urico', 'dieta-para-la-gastritis', 'dieta-para-enfermedad-renal-cronica', 'dieta-para-calculos-renales'] },
        { titulo: 'Bajar de peso con seguridad', articulos: ['como-bajar-de-peso-de-forma-saludable', 'deficit-calorico-como-calcularlo', 'ayuno-intermitente-funciona', 'ozempic-para-bajar-de-peso', 'pastillas-para-adelgazar-riesgos'] },
        { titulo: 'Plantas medicinales y homeopatía', articulos: ['plantas-medicinales-interacciones-medicamentos', 'valeriana-para-dormir', 'curcuma-beneficios-y-contraindicaciones', 'moringa-beneficios-y-riesgos', 'manzanilla-para-que-sirve', 'homeopatia-funciona-evidencia'] },
        { titulo: 'Medicamentos seguros', articulos: ['como-consultar-registro-sanitario-invima', 'medicamentos-genericos-vs-de-marca', 'como-reportar-efecto-adverso-medicamento'] },
      ],
    },
  ],
};

/**
 * Plantillas por área (diseño juvenil, inspirado en las piezas de redes de
 * Edvanta): titulares en Manrope muy gruesa y apretada, resaltador detrás de
 * las palabras clave, notas en letra manuscrita, etiquetas redondeadas y
 * tarjetas de papel con cinta. El texto corrido sigue en serif.
 *  · fondo: color de la cubierta y de los titulares; hondo: más oscuro.
 *  · resaltado: el marcador (y las etiquetas); tinta: el texto sobre él.
 *  · suave: fondos claros de tarjetas; mano: la letra manuscrita.
 *  · patron: dibujo de la cubierta (rayos, puntos o liso).
 */
export const PLANTILLAS = {
  clinica: { nombre: 'Farmacología clínica', fondo: '#1f3a8a', hondo: '#14245c', resaltado: '#ffe15a', tinta: '#14245c', suave: '#eef2fc', mano: '#c2410c', cinta: '#8fd3d4', patron: 'puntos' },
  calidad: { nombre: 'Calidad', fondo: '#3d3a5e', hondo: '#26243e', resaltado: '#8fd3d4', tinta: '#1c2a5c', suave: '#e8f6f6', mano: '#c0392b', cinta: '#8fd3d4', patron: 'liso' },
  marketing: { nombre: 'Marketing farmacéutico', fondo: '#6e62a8', hondo: '#3f3672', resaltado: '#ffe15a', tinta: '#1c2a5c', suave: '#f0edfa', mano: '#1c2a5c', cinta: '#ffe15a', patron: 'rayos' },
  pacientes: { nombre: 'Pacientes', fondo: '#f59a8b', hondo: '#1c2a5c', resaltado: '#fbc2b5', tinta: '#1c2a5c', suave: '#ece7fb', mano: '#b3261e', cinta: '#c9bff3', patron: 'puntos' },
};
/** Área de cada colección (campo `area`) → plantilla. */
export const PLANTILLA_DEL_AREA = {
  'Farmacología clínica': 'clinica', Farmacoterapia: 'clinica', 'Farmacología y farmacoterapia': 'clinica', 'Atención farmacéutica': 'clinica',
  Calidad: 'calidad',
  'Marketing farmacéutico': 'marketing',
  Oncología: 'pacientes', Crónicas: 'pacientes', Tiroides: 'pacientes', 'Salud para pacientes y cuidadores': 'pacientes',
};

