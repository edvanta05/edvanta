/**
 * Imagen de cabecera de cada artículo (15-dic-2026).
 *
 * Casi 3.000 artículos compartían una docena de fotos genéricas (una sola
 * estaba en 1.175). Aquí se decide, artículo por artículo, si le corresponde
 * una cabecera propia de su tema (public/img/temas), de su comunidad de
 * pacientes (public/img/comunidades/<slug>-cabecera.webp) o una de las
 * fotos de las páginas principales (public/img/fotos).
 *
 * Reglas de la casa:
 *  - Solo se cambia una imagen GENÉRICA. La imagen propia de un artículo
 *    (noticias, portadas de Feliz Sin Tiroides, blog «Conoce Edvanta»,
 *    /images/articulos) no se toca.
 *  - Solo se cambia cuando el tema se reconoce con seguridad: por el curso
 *    al que apunta, por su comunidad, por su materia o por el nombre del
 *    medicamento o de la enfermedad en el slug. Sin coincidencia clara, el
 *    artículo conserva su imagen.
 *  - Un artículo de un medicamento no recibe la imagen de una enfermedad
 *    por parentesco: recibe la de su grupo farmacológico o la general.
 *  - El texto alternativo que nombra el artículo se conserva. El que
 *    describía la escena de la foto anterior («Profesional revisando…»)
 *    se cambia por lo que muestra la foto nueva.
 *
 * Se aplica en un único punto: el índice de src/data/articulos.js. La
 * página, las tarjetas, og:image y el HTML prerenderizado leen de ahí.
 */
import { comunidadDeArticulo, comunidadDeSlug } from './comunidadesSalud.js';

/** Fotos genéricas que se pueden reemplazar. Se compara sin el sufijo ?v=. */
export const IMAGENES_GENERICAS = new Set([
  '/img/escuelas/salud.webp',
  '/img/escuelas/calidad.webp',
  '/img/escuelas/regulatorios.webp',
  '/img/escuelas/habilidades-blandas.webp',
  '/img/escuelas/marketing.webp',
  '/img/publicos/pacientes.webp',
  '/img/publicos/profesionales.webp',
  '/img/contigo/ruta-oncologica.webp',
  '/img/nutricion.jpg',
  '/img/clinico-digital.jpg',
  '/img/og-edvanta.png',
  '/img/herramienta-empleabilidad.jpg',
  '/img/herramienta-datos.jpg',
  '/img/feliz-sin-tiroides-hero-v2.webp',
]);

/** Cabeceras por tema: archivo en public/img/temas y lo que se ve en la foto. */
export const TEMAS = {
  'analisis-de-datos': 'Portátil con un gráfico de barras y una línea de tendencia',
  antibioticos: 'Cápsulas en un plato junto a un vaso de agua',
  'anticoagulantes-y-hemostasia': 'Pastillero semanal y calendario de mesa',
  'aseguramiento-de-calidad-y-auditoria': 'Lista de verificación en un portapapeles con un bolígrafo',
  'asma-y-epoc': 'Inhalador con cámara espaciadora y mascarilla',
  automatizacion: 'Brazo robótico sosteniendo un blíster de tabletas',
  'buenas-practicas-de-manufactura': 'Gorro, gafas de seguridad y guantes de protección',
  colesterol: 'Aguacate, avena, arándanos y nueces sobre una tabla de madera',
  'control-de-calidad': 'Tubos de ensayo en una gradilla y una micropipeta',
  'cosmetica-y-magistrales': 'Envases de crema y tubos cosméticos sin marca',
  diabetes: 'Glucómetro, lancetero y una manzana verde',
  digestivo: 'Taza de infusión de manzanilla con jengibre',
  'dossier-regulatorio': 'Carpeta de anillos con separadores y una lupa',
  empleabilidad: 'Carpeta portapapeles con bolígrafo y una taza de café',
  'endocrino-y-tiroides': 'Frasco ámbar con tabletas y un gotero',
  'etiquetado-e-insertos': 'Cajas de medicamento sin marca y un inserto desplegado',
  'farmacia-asistencial': 'Bolsa de papel de farmacia, pastillero y portapapeles',
  'farmacia-hospitalaria': 'Bandeja metálica con viales, jeringas y una bolsa de infusión',
  'farmacologia-cardiovascular': 'Estetoscopio alrededor de un corazón de cerámica',
  'farmacologia-general': 'Mortero de porcelana con tabletas y cápsulas',
  farmacovigilancia: 'Portapapeles con una lupa y una tableta',
  'glp-1-semaglutida-y-tirzepatida': 'Pluma inyectable y cinta métrica',
  'hipertension-arterial': 'Tensiómetro digital con brazalete',
  'ingles-e-idiomas': 'Audífonos, cuaderno abierto y un globo terráqueo',
  inmunoterapia: 'Microscopio y placa de Petri',
  'insuficiencia-cardiaca': 'Modelo anatómico de corazón y estetoscopio',
  'inteligencia-artificial': 'Portátil con una red de nodos en pantalla y un microchip',
  'investigacion-y-desarrollo': 'Micropipeta, tubos de ensayo y matraz',
  'liderazgo-y-gestion-de-proyectos': 'Tablero blanco con notas adhesivas de colores',
  'marketing-en-salud': 'Teléfono en un trípode con aro de luz',
  'medical-affairs': 'Cuaderno, tableta, gafas y bolígrafo',
  oncologia: 'Viales de medicamento en una gradilla',
  oratoria: 'Micrófono de estudio con brazo articulado',
  'produccion-farmaceutica': 'Blísteres de tabletas y una bandeja metálica',
  psicofarmacologia: 'Modelo de cerebro junto a un blíster de cápsulas',
  quimioterapia: 'Bolsa de infusión con equipo de venoclisis y guantes',
  'registro-sanitario-invima': 'Carpeta de documentos y un sello de madera',
  'renal-y-urinario': 'Modelo anatómico de riñón y un vaso de agua',
  'servicio-al-cliente': 'Bolsa de papel y timbre de mostrador',
  'sistema-nervioso-central': 'Modelo anatómico de cerebro sobre una base de madera',
  'terapias-dirigidas-en-oncologia': 'Modelo molecular y placa de Petri',
  'trigliceridos-y-perfil-lipidico': 'Tubos de muestra de sangre y una jarra de aceite',
  'vacunas-y-biologicos': 'Nevera portátil con viales para cadena de frío',
  validaciones: 'Balanza analítica de laboratorio',
};

/** Fotos de las páginas principales que también sirven de cabecera, y lo que se ve en ellas. */
export const FOTOS = {
  'empleo-farmaceutico': 'Joven profesional revisando un documento frente a su portátil',
  'estudio-en-linea': 'Estudiante tomando apuntes con libros y una tableta',
  'profesionales-estudiando-con-laptop': 'Dos profesionales estudiando juntos frente a un portátil',
  'farmacia-clinica-quimica-farmaceutica': 'Química farmacéutica explicando un pastillero a un paciente',
  'capacitacion-de-equipo-de-farmacia': 'Equipo de farmacia en una capacitación con un químico farmacéutico',
  'taller-educativo-con-pacientes': 'Profesional de salud mostrando un pastillero a un grupo de pacientes',
  'presion-arterial-en-casa': 'Hombre midiéndose la presión arterial en casa mientras su acompañante anota el resultado',
};

const tema = (t) => ({ src: `/img/temas/${t}.webp`, alt: TEMAS[t] });
const foto = (f) => ({ src: `/img/fotos/${f}.webp`, alt: FOTOS[f] });
const comunidad = (c) => ({ src: c.cabecera || `/img/comunidades/${c.slug}-cabecera.webp`, alt: `Ilustración de la comunidad de ${c.nombre}` });

/** Curso al que apunta el artículo (su URL sin «/curso-de-» ni «/curso-para-») → tema. */
const TEMA_DE_CURSO = {
  'anticoagulantes-y-antiagregantes': 'anticoagulantes-y-hemostasia',
  'aseguramiento-de-la-calidad-farmaceutica': 'aseguramiento-de-calidad-y-auditoria',
  'asuntos-regulatorios-de-radiofarmacos': 'dossier-regulatorio',
  'asuntos-regulatorios-farmaceuticos-en-colombia': 'registro-sanitario-invima',
  'asuntos-regulatorios-sanitarios-ante-invima': 'registro-sanitario-invima',
  'auditoria-de-calidad-farmaceutica': 'aseguramiento-de-calidad-y-auditoria',
  'autocuidado-de-la-tiroides': 'endocrino-y-tiroides',
  'bioequivalencia-y-requisitos-regulatorios-en-colombia': 'dossier-regulatorio',
  'bpe-y-preparaciones-magistrales': 'cosmetica-y-magistrales',
  'bpm-en-la-industria-farmaceutica': 'buenas-practicas-de-manufactura',
  'buenas-practicas-de-documentacion-farmaceutica': 'aseguramiento-de-calidad-y-auditoria',
  'buenas-practicas-de-laboratorio-bpl': 'control-de-calidad',
  'buenas-practicas-de-manufactura-bpm': 'buenas-practicas-de-manufactura',
  'central-de-mezclas': 'farmacia-hospitalaria',
  'comunicacion-asertiva': 'oratoria',
  'control-de-calidad-de-medicamentos': 'control-de-calidad',
  'elaboracion-de-dossiers-farmaceuticos': 'dossier-regulatorio',
  'estudios-de-estabilidad-de-medicamentos': 'control-de-calidad',
  'etiquetado-e-insertos-de-medicamentos': 'etiquetado-e-insertos',
  'farmacologia-cardiovascular': 'farmacologia-cardiovascular',
  'farmacologia-del-sistema-nervioso-central': 'sistema-nervioso-central',
  'farmacologia-endocrina': 'endocrino-y-tiroides',
  'farmacologia-gastrointestinal': 'digestivo',
  'farmacologia-oncologica': 'oncologia',
  'farmacologia-renal': 'renal-y-urinario',
  'farmacologia-respiratoria': 'asma-y-epoc',
  'farmacoterapia-de-la-diabetes': 'diabetes',
  'farmacoterapia-de-la-hipertension-arterial': 'hipertension-arterial',
  'farmacoterapia-de-la-insuficiencia-cardiaca': 'insuficiencia-cardiaca',
  'farmacoterapia-del-asma-y-la-epoc': 'asma-y-epoc',
  'gestion-de-calidad-farmaceutica': 'aseguramiento-de-calidad-y-auditoria',
  'gestion-de-desviaciones-y-capa': 'aseguramiento-de-calidad-y-auditoria',
  'gestion-de-riesgos-en-la-calidad-farmaceutica': 'aseguramiento-de-calidad-y-auditoria',
  'gestion-documental-de-tramites-ante-el-invima': 'dossier-regulatorio',
  'hablar-frente-a-la-camara': 'marketing-en-salud',
  'inmunoterapia-oncologica': 'inmunoterapia',
  'inteligencia-emocional': 'liderazgo-y-gestion-de-proyectos',
  'lenguaje-corporal-y-comunicacion-no-verbal': 'oratoria',
  'liderazgo-y-trabajo-en-equipo': 'liderazgo-y-gestion-de-proyectos',
  'manipulacion-de-alimentos': 'buenas-practicas-de-manufactura',
  'medicamentos-vitales-no-disponibles': 'registro-sanitario-invima',
  'modificaciones-al-registro-sanitario-de-medicamentos': 'dossier-regulatorio',
  'negociacion-y-persuasion': 'liderazgo-y-gestion-de-proyectos',
  oratoria: 'oratoria',
  'perder-el-miedo-a-hablar-en-publico': 'oratoria',
  'presentaciones-efectivas-y-storytelling': 'oratoria',
  psicofarmacologia: 'psicofarmacologia',
  'quimioterapia-antineoplasica': 'quimioterapia',
  'registro-sanitario-de-medicamentos-ante-el-invima': 'registro-sanitario-invima',
  'registro-sanitario-de-medicamentos-biologicos': 'vacunas-y-biologicos',
  'registro-sanitario-de-productos-fitoterapeuticos': 'registro-sanitario-invima',
  'registro-sanitario-de-suplementos-dietarios': 'registro-sanitario-invima',
  'registro-sanitario-de-vacunas': 'vacunas-y-biologicos',
  'regulacion-de-medicamentos-biosimilares': 'vacunas-y-biologicos',
  'regulacion-de-medicamentos-homeopaticos': 'registro-sanitario-invima',
  'regulacion-del-cannabis-medicinal': 'registro-sanitario-invima',
  'regulacion-sanitaria-de-gases-medicinales': 'registro-sanitario-invima',
  'renovacion-de-registros-sanitarios-de-medicamentos': 'dossier-regulatorio',
  'respuesta-a-requerimientos-del-invima': 'dossier-regulatorio',
  'servicio-al-cliente': 'servicio-al-cliente',
  'terapias-dirigidas-en-oncologia': 'terapias-dirigidas-en-oncologia',
  'validacion-de-metodos-analiticos': 'validaciones',
  'validaciones-y-calificaciones': 'validaciones',
};

/** Materia de la carrera (slug «materia-<materia>-<tipo>») → tema. Las que no están llevan la foto de estudio en línea. */
const TEMA_DE_MATERIA = {
  'analisis-instrumental': 'control-de-calidad',
  'asuntos-regulatorios': 'registro-sanitario-invima',
  'atencion-farmaceutica': 'farmacia-asistencial',
  'atencion-paciente': 'farmacia-asistencial',
  biofarmacia: 'farmacologia-general',
  'biologia-molecular': 'investigacion-y-desarrollo',
  bioquimica: 'investigacion-y-desarrollo',
  biotecnologia: 'vacunas-y-biologicos',
  'calidad-inocuidad': 'buenas-practicas-de-manufactura',
  'comunicacion-cientifica': 'oratoria',
  'control-calidad': 'control-de-calidad',
  cosmetologia: 'cosmetica-y-magistrales',
  'farmacia-comunitaria': 'farmacia-asistencial',
  'farmacia-digital': 'inteligencia-artificial',
  'farmacia-hospitalaria': 'farmacia-hospitalaria',
  'farmacia-magistral': 'cosmetica-y-magistrales',
  farmacocinetica: 'farmacologia-general',
  farmacoeconomia: 'analisis-de-datos',
  farmacognosia: 'farmacologia-general',
  'farmacologia-cardiovascular': 'farmacologia-cardiovascular',
  'farmacologia-endocrina': 'endocrino-y-tiroides',
  'farmacologia-gastro-renal': 'farmacologia-general',
  'farmacologia-general': 'farmacologia-general',
  'farmacologia-oncologica': 'oncologia',
  'farmacologia-respiratoria': 'asma-y-epoc',
  'farmacologia-snc': 'sistema-nervioso-central',
  farmacoterapia: 'farmacologia-general',
  farmacovigilancia: 'farmacovigilancia',
  fisicoquimica: 'investigacion-y-desarrollo',
  'gestion-proyectos': 'liderazgo-y-gestion-de-proyectos',
  'habilidades-blandas': 'liderazgo-y-gestion-de-proyectos',
  'informatica-farmacia': 'analisis-de-datos',
  'ingles-farmaceutico': 'ingles-e-idiomas',
  inmunologia: 'vacunas-y-biologicos',
  innovacion: 'investigacion-y-desarrollo',
  investigacion: 'investigacion-y-desarrollo',
  microbiologia: 'investigacion-y-desarrollo',
  'microbiologia-industrial': 'control-de-calidad',
  'practicas-empleo': 'empleabilidad',
  'quimica-analitica': 'control-de-calidad',
  'quimica-general': 'investigacion-y-desarrollo',
  'quimica-medicinal': 'investigacion-y-desarrollo',
  'quimica-organica': 'investigacion-y-desarrollo',
  'tecnologia-farmaceutica': 'produccion-farmaceutica',
  toxicologia: 'farmacologia-general',
};
const TIPO_DE_MATERIA = /-(como-estudiar|errores|examen|glosario|plan-30-dias|preguntas-frecuentes|que-es|recursos|salidas|temario|guia-de-estudio)$/;

/* ── Medicamentos por grupo (nombre en el slug) ─────────────── */

const ANTIBIOTICOS = /(^|-)(amoxicilina|azitromicina|cefalexina|ceftriaxona|ciprofloxacino|claritromicina|clindamicina|dicloxacilina|doxiciclina|levofloxacino|metronidazol|secnidazol|penicilinas?|nitrofurantoina|fosfomicina|trimetoprim|antibioticos|antimicrobianos|betalactamicos|cefalosporinas|carbapenemicos|macrolidos|quinolonas|sulfonamidas|tetraciclinas|aminoglucosidos|nitroimidazoles|stewardship)(-|$)/;
const GLP1 = /(^|-)(semaglutida|tirzepatida|liraglutida|ozempic|wegovy|mounjaro|glp-1)(-|$)/;
const QUIMIOTERAPIA = /(^|-)(azacitidina|capecitabina|carboplatino|ciclofosfamida|cisplatino|docetaxel|doxorrubicina|fluorouracilo|gemcitabina|hidroxicarbamida|irinotecan|oxaliplatino|paclitaxel|pemetrexed|temozolomida)(-|$)/;
const INMUNOTERAPIA = /(^|-)(atezolizumab|durvalumab|ipilimumab|nivolumab|pembrolizumab)(-|$)/;
const TERAPIA_DIRIGIDA = /(^|-)(abemaciclib|bevacizumab|bortezomib|cabozantinib|carfilzomib|cetuximab|daratumumab|dasatinib|everolimus|ibrutinib|imatinib|lenvatinib|nilotinib|olaparib|osimertinib|palbociclib|pertuzumab|ribociclib|rituximab|ruxolitinib|sorafenib|sunitinib|trastuzumab|venetoclax)(-|$)/;
const ONCOLOGIA = /(^|-)(cancer|leucemia|linfoma|mieloma|abiraterona|anastrozol|enzalutamida|letrozol|tamoxifeno|lenalidomida|pomalidomida|filgrastim|pegfilgrastim)(-|$)/;
const BIOLOGICOS = /(^|-)(adalimumab|etanercept|infliximab|golimumab|certolizumab|tocilizumab|abatacept|belimumab|vedolizumab|natalizumab|ocrelizumab|ofatumumab|eculizumab|emicizumab|agalsidasa|alglucosidasa|idursulfasa|imiglucerasa|laronidasa|factor-viii|factor-ix|interferon-beta|nusinersen)(-|$)/;

const ANTICOAGULANTES = /(^|-)(apixaban|rivaroxaban|warfarina|anticoagulantes|anticoagulacion)(-|$)/;
const ANTIACIDOS = /(^|-)(omeprazol|esomeprazol|lansoprazol)(-|$)/;
// Analgésicos, antiinflamatorios, antihistamínicos y mucolíticos: el curso que los
// estudia es de un sistema (nervioso, respiratorio), pero su foto no los representa.
const SIN_ORGANO = /(^|-)(acetaminofen|celecoxib|diclofenaco|dipirona|etoricoxib|ibuprofeno|ketorolaco|meloxicam|metocarbamol|naproxeno|cetirizina|clorfeniramina|desloratadina|hidroxizina|loratadina|acetilcisteina)(-|$)/;

/** Monografías del vademécum: el grupo del medicamento manda sobre el curso que lo estudia. */
function temaDeMonografia(slug) {
  if (GLP1.test(slug)) return 'glp-1-semaglutida-y-tirzepatida';
  if (ANTIBIOTICOS.test(slug)) return 'antibioticos';
  if (ANTICOAGULANTES.test(slug)) return 'anticoagulantes-y-hemostasia';
  if (ANTIACIDOS.test(slug)) return 'digestivo';
  if (SIN_ORGANO.test(slug)) return 'farmacologia-general';
  return temaOncologico(slug);
}

/** Grupo oncológico del medicamento, si el slug lo nombra. */
function temaOncologico(slug) {
  if (QUIMIOTERAPIA.test(slug)) return 'quimioterapia';
  if (INMUNOTERAPIA.test(slug)) return 'inmunoterapia';
  if (TERAPIA_DIRIGIDA.test(slug)) return 'terapias-dirigidas-en-oncologia';
  if (ONCOLOGIA.test(slug)) return 'oncologia';
  return null;
}

/** Artículos de un medicamento para pacientes: grupo farmacológico por nombre. */
const MEDICAMENTOS_PACIENTES = [
  [GLP1, 'glp-1-semaglutida-y-tirzepatida'],
  [ANTIBIOTICOS, 'antibioticos'],
  [/(^|-)(amlodipino|losartan|enalapril|hidroclorotiazida|valsartan|medicamentos-para-la-presion)(-|$)/, 'hipertension-arterial'],
  [/(^|-)(atorvastatina|rosuvastatina|estatinas|ezetimiba)(-|$)/, 'colesterol'],
  [/(^|-)(metformina|dapagliflozina|empagliflozina|sitagliptina|gliclazida|medicamentos-diabetes)(-|$)/, 'diabetes'],
  [ANTICOAGULANTES, 'anticoagulantes-y-hemostasia'],
  [/(^|-)(salbutamol|inhaladores|montelukast)(-|$)/, 'asma-y-epoc'],
  [/(^|-)(omeprazol|esomeprazol|lansoprazol|buscapina|butilescopolamina|loperamida)(-|$)/, 'digestivo'],
  [/(^|-)(sertralina|fluoxetina|quetiapina|trazodona|clonazepam)(-|$)/, 'psicofarmacologia'],
  [/(^|-)levotiroxina(-|$)/, 'endocrino-y-tiroides'],
  [/(^|-)(furosemida)(-|$)/, 'farmacologia-cardiovascular'],
  [/(^|-)insuficiencia-cardiaca-medicamentos(-|$)/, 'insuficiencia-cardiaca'],
];

/** Artículos para profesionales escritos a mano: palabras del slug, de lo específico a lo general. */
const PALABRAS_PROFESIONALES = [
  [GLP1, 'glp-1-semaglutida-y-tirzepatida'],
  [ANTIBIOTICOS, 'antibioticos'],
  [ANTICOAGULANTES, 'anticoagulantes-y-hemostasia'],
  [/(^|-)(insuficiencia-cardiaca|falla-cardiaca)(-|$)/, 'insuficiencia-cardiaca'],
  [/(^|-)hipertension(-|$)/, 'hipertension-arterial'],
  [/(^|-)(diabetes|diabeticos)(-|$)/, 'diabetes'],
  [/(^|-)dislipidemias(-|$)/, 'trigliceridos-y-perfil-lipidico'],
  [/(^|-)(budesonida|asma|epoc)(-|$)/, 'asma-y-epoc'],
  [/(^|-)(psicofarmacos|psicofarmacologia)(-|$)/, 'psicofarmacologia'],
  [/(^|-)insuficiencia-renal(-|$)/, 'renal-y-urinario'],
  [/(^|-)microbiota(-|$)/, 'digestivo'],
  // Farmacovigilancia antes que calidad: «plan de gestión de riesgos» es de seguridad del medicamento.
  [/(^|-)(farmacovigilancia|pharmacovigilance|ram|eventos-adversos|efecto-adverso|deteccion-de-senales|seguridad-de-medicamentos|plan-de-gestion-de-riesgos)(-|$)/, 'farmacovigilancia'],
  [/(^|-)(validacion|validaciones|calificacion|csv|q2r2)(-|$)/, 'validaciones'],
  [/(^|-)(bpm|gmp|buenas-practicas-manufactura)(-|$)/, 'buenas-practicas-de-manufactura'],
  [/(^|-)(manufactura-esteril|formas-solidas|empaque|transferencia-de-tecnologia|produccion-farmaceutica)(-|$)/, 'produccion-farmaceutica'],
  [/(^|-)(control-de-calidad|hplc|analisis-farmaceutico|microbiologia-farmaceutica|investigaciones-de-laboratorio|estudios-de-estabilidad)(-|$)/, 'control-de-calidad'],
  [/(^|-)(etiquetado)(-|$)/, 'etiquetado-e-insertos'],
  [/(^|-)(registro-sanitario)(-|$)/, 'registro-sanitario-invima'],
  [/(^|-)(asuntos-regulatorios|regulacion-fda|regulacion-ema|expediente-ctd|dispositivos-medicos)(-|$)/, 'dossier-regulatorio'],
  [/(^|-)(investigacion-y-desarrollo|desarrollo-de-medicamentos|descubrimiento-de-farmacos|formulacion-farmaceutica|estudios-preclinicos|desarrollo-analitico)(-|$)/, 'investigacion-y-desarrollo'],
  // Calidad antes que datos: «integridad de datos» es un tema de calidad.
  [/(^|-)(aseguramiento-de-calidad|auditoria|auditor|iso-9001|capa|no-conformidad|gestion-de-riesgos|gestion-de-calidad|integridad-de-datos|integridad-datos|gdp|lean|dmaic|phva|sgc|sistema-de-gestion-de-calidad)(-|$)/, 'aseguramiento-de-calidad-y-auditoria'],
  [/(^|-)(inteligencia-artificial|ia|claude)(-|$)/, 'inteligencia-artificial'],
  [/(^|-)(power-bi|python|excel|datos|evidencia-del-mundo-real|indicadores|kpi)(-|$)/, 'analisis-de-datos'],
  [/(^|-)(marketing|facebook-ads)(-|$)/, 'marketing-en-salud'],
  [/(^|-)ingles(-|$)/, 'ingles-e-idiomas'],
  [/(^|-)(gestion-de-proyectos|gestor-de-proyectos)(-|$)/, 'liderazgo-y-gestion-de-proyectos'],
  [/(^|-)(farmacologia-gratis|farmacocinetica)(-|$)/, 'farmacologia-general'],
  [/(^|-)(errores-medicacion|medicamentos-alto-riesgo|conciliacion-medicamentosa)(-|$)/, 'farmacia-hospitalaria'],
  [/(^|-)(regentes-y-auxiliares|dispensacion)(-|$)/, 'farmacia-asistencial'],
  [/(^|-)(perfil-profesional)(-|$)/, 'empleabilidad'],
];

/** Lo que una categoría entera tiene en común, cuando el slug no dijo más. */
const TEMA_DE_CATEGORIA = {
  'Gestión de calidad': 'aseguramiento-de-calidad-y-auditoria',
  'Gestión de Calidad': 'aseguramiento-de-calidad-y-auditoria',
  Auditoría: 'aseguramiento-de-calidad-y-auditoria',
  Lean: 'aseguramiento-de-calidad-y-auditoria',
  'Lean Six Sigma': 'aseguramiento-de-calidad-y-auditoria',
  'Power BI': 'analisis-de-datos',
};

/** Categorías que se ilustran mejor con una foto de personas que con un objeto. */
const FOTO_DE_CATEGORIA = {
  'Atención Farmacéutica': 'farmacia-clinica-quimica-farmaceutica',
  'Farmacoterapia': 'farmacia-clinica-quimica-farmaceutica',
  'Técnicas de estudio': 'estudio-en-linea',
  'Materias de Química Farmacéutica': 'estudio-en-linea',
  Profesiones: 'empleo-farmaceutico',
  Emprendimiento: 'empleo-farmaceutico',
  Instituciones: 'capacitacion-de-equipo-de-farmacia',
  'Webinars y formación': 'profesionales-estudiando-con-laptop',
  'Mejores cursos': 'profesionales-estudiando-con-laptop',
  'Cursos gratis': 'profesionales-estudiando-con-laptop',
  'Cursos recomendados': 'profesionales-estudiando-con-laptop',
};

/** Casos puntuales donde la foto del tema encaja mejor que cualquier regla general. */
const POR_SLUG = {
  'alimentos-para-bajar-el-colesterol': 'colesterol',
  'manzanilla-para-que-sirve': 'digestivo',
  'como-consultar-registro-sanitario-invima': 'registro-sanitario-invima',
  'como-reportar-efecto-adverso-medicamento': 'farmacovigilancia',
};

const CATEGORIAS_DE_MEDICAMENTO = new Set(['Medicamentos', 'Medicamentos de alto costo']);
const sinVersion = (src) => String(src || '').split('?')[0];
const primero = (reglas, slug) => reglas.find(([patron]) => patron.test(slug))?.[1] || null;
const esDePacientes = (a) => a.marca === 'contigo' || a.publico === 'pacientes';

/** Tema o comunidad que le corresponde al artículo, o null si no hay coincidencia segura. */
function destinoDe(a) {
  const slug = a.slug || '';
  if (POR_SLUG[slug]) return tema(POR_SLUG[slug]);

  // Artículos sobre una comunidad de pacientes: la cabecera de esa comunidad.
  if (a.category === 'Comunidades de pacientes') {
    const c = comunidadDeSlug(String(a.comunidad?.url || '').replace('/comunidades/', ''));
    return c ? comunidad(c) : null;
  }

  if (esDePacientes(a)) {
    if (GLP1.test(slug)) return tema('glp-1-semaglutida-y-tirzepatida');
    const onco = temaOncologico(slug);
    if (CATEGORIAS_DE_MEDICAMENTO.has(a.category)) {
      if (onco) return tema(onco);
      if (BIOLOGICOS.test(slug)) return tema('vacunas-y-biologicos');
      return tema(primero(MEDICAMENTOS_PACIENTES, slug) || 'farmacologia-general');
    }
    if (onco) return tema(onco);
    // Enfermedades, alimentación y hábitos: la comunidad que el sitio ya le asigna.
    const c = comunidadDeArticulo(slug);
    if (c?.slug === 'hipertension-arterial') return foto('presion-arterial-en-casa');
    return c ? comunidad(c) : null;
  }

  // Profesionales y estudiantes.
  if (a.vademecum && a.category === 'Vademécum y farmacología') {
    const grupo = temaDeMonografia(slug);
    if (grupo) return tema(grupo);
  }
  const curso = String(a.curso?.url || '').replace(/^\/curso-(de|para)-/, '');
  if (curso && TEMA_DE_CURSO[curso]) {
    return tema(TEMA_DE_CURSO[curso]);
  }
  if (a.category === 'Materias de Química Farmacéutica') {
    const materia = slug.replace(/^materia-/, '').replace(TIPO_DE_MATERIA, '');
    return TEMA_DE_MATERIA[materia] ? tema(TEMA_DE_MATERIA[materia]) : foto('estudio-en-linea');
  }
  if (a.category === 'Vademécum y farmacología') return tema('farmacologia-general');
  const porPalabra = primero(PALABRAS_PROFESIONALES, slug);
  if (porPalabra) return tema(porPalabra);
  if (/(^|-)(comunidades-pacientes|taller-educativo)(-|$)/.test(slug)) return foto('taller-educativo-con-pacientes');
  if (TEMA_DE_CATEGORIA[a.category]) return tema(TEMA_DE_CATEGORIA[a.category]);
  return FOTO_DE_CATEGORIA[a.category] ? foto(FOTO_DE_CATEGORIA[a.category]) : null;
}

/**
 * Textos alternativos que nombran el artículo («Monografía de Losartán…») y por eso
 * siguen valiendo con otra foto. Los demás describían una escena («Profesional
 * revisando un expediente») que la foto nueva ya no muestra: se reemplazan.
 */
const ALT_DEL_ARTICULO = /^(Monografía de|Formación profesional:|Imagen editorial sobre|Ficha para|Cursos de|Comunidad de pacientes:|Guía para pacientes:|Recursos de Edvanta:|Guía de estudio)/;

/**
 * Lo que se ve en las imágenes propias de Feliz Sin Tiroides, que sus artículos
 * conservan como cabecera (24-dic-2026). 70 de esos artículos traían un alt de
 * otra foto que nunca se hizo («Botella de vinagre de manzana…», «Dos cajas de
 * levotiroxina…») o atribuían a Karla la foto de otra persona. El alt tiene que
 * describir la imagen que se ve: lo leen Google Imágenes y los lectores de pantalla.
 */
export const ALT_DE_IMAGEN_PROPIA = {
  '/img/feliz-sin-tiroides-hero-v2.webp': 'Mujer anota en su agenda junto a un pastillero semanal, un vaso de agua y un desayuno con fruta',
  '/img/port-hipotiroidismo.jpg': 'Portada de la guía «Aprende a comer en hipotiroidismo», de Karla Hernández, química farmacéutica',
  '/img/port-nutricional.jpg': 'Portada de la guía nutricional antiinflamatoria de Feliz Sin Tiroides, de Karla Hernández, química farmacéutica',
  '/img/port-vivirsintiroides.jpg': 'Portada de la «Guía completa para vivir sin tiroides», volumen 1, de Karla Hernández, química farmacéutica',
};

const conservaAltDe = (a) => a.imageAlt && (ALT_DEL_ARTICULO.test(a.imageAlt) || a.imageAlt === a.title);

/**
 * Imagen que debe mostrar el artículo: { image, imageAlt }.
 * Devuelve las mismas que trae cuando no hay nada que cambiar.
 */
/**
 * Imágenes que ningún artículo debe mostrar como cabecera, con la que va en
 * su lugar. La portada de la guía nutricional dice «antinflamatoria» y
 * promete «curar problemas de la tiroides»: como cabecera de 11 artículos de
 * salud (y su imagen para compartir) repetía una promesa que el texto no
 * hace (24-dic-2026). La guía conserva su portada en su propia página.
 */
export const IMAGEN_EN_LUGAR_DE = {
  '/img/port-nutricional.jpg': '/img/feliz-sin-tiroides-hero-v2.webp',
};

export function imagenDeArticulo(a) {
  const reemplazo = IMAGEN_EN_LUGAR_DE[sinVersion(a.image)];
  if (reemplazo) return { image: reemplazo, imageAlt: ALT_DE_IMAGEN_PROPIA[reemplazo] };
  const actual = { image: a.image, imageAlt: a.imageAlt };
  const propia = ALT_DE_IMAGEN_PROPIA[sinVersion(a.image)];
  const conAltPropio = propia && !conservaAltDe(a) ? { ...actual, imageAlt: propia } : actual;
  if (!a.image || !IMAGENES_GENERICAS.has(sinVersion(a.image))) return conAltPropio;
  // Marca propia y blog institucional: su imagen es parte de su identidad.
  if (a.marca === 'fst' || a.category === 'Conoce Edvanta' || Array.isArray(a.imagenes)) return conAltPropio;
  const destino = destinoDe(a);
  if (!destino) return conAltPropio;
  return { image: destino.src, imageAlt: conservaAltDe(a) ? a.imageAlt : destino.alt };
}

/** El artículo con su imagen de cabecera definitiva. */
export const conImagenDeArticulo = (a) => {
  const { image, imageAlt } = imagenDeArticulo(a);
  return image === a.image && imageAlt === a.imageAlt ? a : { ...a, image, imageAlt };
};
