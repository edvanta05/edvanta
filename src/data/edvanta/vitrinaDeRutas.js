/**
 * ============================================================
 *  vitrinaDeRutas.js — Qué se ofrece en cada ruta y competencia
 *
 *  Las páginas /rutas/<slug> y /competencias/<slug> muestran cursos,
 *  guías y servicios que le sirven a ese camino. Aquí está la relación,
 *  por tema: qué cursos van primero, qué guías los acompañan y qué
 *  servicio puede pedir una empresa.
 *
 *  Reglas:
 *   · Los cursos se nombran por su dirección pública. El primero es el
 *     que recomienda el héroe, así que debe ser propio.
 *   · Lo que la API ya relacionó con la ruta o la competencia se suma.
 *   · Un tema sin curso propio exacto lleva los que cubren sus bases; no
 *     se inventa un curso que no existe.
 *   · Una ruta nueva en la base, sin entrada aquí, usa «general».
 *
 *  Las guías y los servicios (datos pesados) están en
 *  vitrinaGuiasYServicios.js, que se pide aparte.
 * ============================================================
 */

import { AREAS_DEL_INICIO, CURSOS_EDUTIN, areaDeCursoPropio, tituloCorto } from './catalogoInicio.js';

const c = (...slugs) => slugs.map((s) => `/curso-${s}`);

const CALIDAD = c(
  'de-aseguramiento-de-la-calidad-farmaceutica', 'de-gestion-de-calidad-farmaceutica', 'de-buenas-practicas-de-manufactura-bpm',
  'de-gestion-de-desviaciones-y-capa', 'de-gestion-de-riesgos-en-la-calidad-farmaceutica', 'de-auditoria-de-calidad-farmaceutica',
  'de-buenas-practicas-de-documentacion-farmaceutica', 'de-validaciones-y-calificaciones', 'de-control-de-calidad-de-medicamentos',
  'de-gestion-de-calidad', 'de-auditoria', 'de-gestion-del-riesgo', 'de-lean-six-sigma',
);
const LABORATORIO = c(
  'de-control-de-calidad-de-medicamentos', 'de-validacion-de-metodos-analiticos', 'de-buenas-practicas-de-laboratorio-bpl',
  'de-estudios-de-estabilidad-de-medicamentos', 'de-gestion-de-desviaciones-y-capa', 'de-buenas-practicas-de-documentacion-farmaceutica',
  'de-gestion-de-riesgos-en-la-calidad-farmaceutica', 'de-auditoria-de-calidad-farmaceutica', 'de-manejo-de-sustancias-quimicas-peligrosas',
);
const VALIDACIONES = c(
  'de-validaciones-y-calificaciones', 'de-validacion-de-metodos-analiticos', 'de-buenas-practicas-de-manufactura-bpm',
  'de-gestion-de-riesgos-en-la-calidad-farmaceutica', 'de-buenas-practicas-de-documentacion-farmaceutica', 'de-gestion-de-desviaciones-y-capa',
  'de-aseguramiento-de-la-calidad-farmaceutica', 'de-lean-six-sigma', 'de-gestion-de-proyectos',
);
const REGULATORIOS = c(
  'de-asuntos-regulatorios-sanitarios-ante-invima', 'de-asuntos-regulatorios-farmaceuticos-en-colombia', 'de-registro-sanitario-de-medicamentos-ante-el-invima',
  'de-elaboracion-de-dossiers-farmaceuticos', 'de-respuesta-a-requerimientos-del-invima', 'de-renovacion-de-registros-sanitarios-de-medicamentos',
  'de-modificaciones-al-registro-sanitario-de-medicamentos', 'de-etiquetado-e-insertos-de-medicamentos', 'de-estudios-de-estabilidad-de-medicamentos',
  'de-bioequivalencia-y-requisitos-regulatorios-en-colombia', 'de-gestion-documental-de-tramites-ante-el-invima',
  'de-registro-sanitario-de-medicamentos-biologicos', 'de-regulacion-de-medicamentos-biosimilares', 'de-registro-sanitario-de-vacunas',
  'de-registro-sanitario-de-suplementos-dietarios', 'de-registro-sanitario-de-productos-fitoterapeuticos', 'de-regulacion-del-cannabis-medicinal',
  'de-asuntos-regulatorios-de-radiofarmacos', 'de-regulacion-de-medicamentos-homeopaticos', 'de-regulacion-sanitaria-de-gases-medicinales',
  'de-medicamentos-vitales-no-disponibles',
);
const SEGURIDAD = c(
  'de-anticoagulantes-y-antiagregantes', 'de-farmacologia-cardiovascular', 'de-psicofarmacologia', 'de-farmacologia-oncologica',
  'de-inmunoterapia-oncologica', 'de-farmacologia-renal', 'de-etiquetado-e-insertos-de-medicamentos', 'de-registro-sanitario-de-medicamentos-biologicos',
  'de-regulacion-de-medicamentos-biosimilares', 'de-gestion-de-riesgos-en-la-calidad-farmaceutica', 'de-buenas-practicas-de-documentacion-farmaceutica',
  'de-farmacologia-clinica',
);
const PRODUCCION = c(
  'de-buenas-practicas-de-manufactura-bpm', 'de-bpm-en-la-industria-farmaceutica', 'de-validaciones-y-calificaciones',
  'de-bpe-y-preparaciones-magistrales', 'de-central-de-mezclas', 'de-control-de-calidad-de-medicamentos', 'de-gestion-de-desviaciones-y-capa',
  'de-buenas-practicas-de-documentacion-farmaceutica', 'de-lean', 'de-lean-six-sigma', 'de-seguridad-y-salud-en-el-trabajo',
  'de-manejo-de-sustancias-quimicas-peligrosas',
);
const DESARROLLO = c(
  'de-estudios-de-estabilidad-de-medicamentos', 'de-validacion-de-metodos-analiticos', 'de-bioequivalencia-y-requisitos-regulatorios-en-colombia',
  'de-bpe-y-preparaciones-magistrales', 'de-buenas-practicas-de-laboratorio-bpl', 'de-elaboracion-de-dossiers-farmaceuticos',
  'de-registro-sanitario-de-medicamentos-biologicos', 'de-control-de-calidad-de-medicamentos', 'de-validaciones-y-calificaciones', 'de-gestion-de-proyectos',
);
const COSMETICA = c(
  'de-bpe-y-preparaciones-magistrales', 'de-cosmeticos-para-visitadores-medicos', 'de-estudios-de-estabilidad-de-medicamentos',
  'de-buenas-practicas-de-manufactura-bpm', 'de-control-de-calidad-de-medicamentos', 'de-registro-sanitario-de-productos-fitoterapeuticos',
  'de-buenas-practicas-de-documentacion-farmaceutica', 'de-fundamentos-del-marketing-farmaceutico',
);
const MEDICAL = c(
  'de-visita-medica-y-comunicacion-basada-en-evidencia', 'de-publicidad-y-promocion-etica-de-medicamentos', 'de-presentaciones-efectivas-y-storytelling',
  'de-fundamentos-del-marketing-farmaceutico', 'de-inmunoterapia-oncologica', 'de-terapias-dirigidas-en-oncologia', 'de-negociacion-y-persuasion',
  'de-marketing-digital-farmaceutico', 'de-liraglutida-para-visitadores-medicos', 'de-interferon-alfa-2b-en-colirio-para-visitadores-medicos',
  'de-metoprolol-para-visitadores-medicos', 'de-vitamina-d-para-visitadores-medicos', 'de-cosmeticos-para-visitadores-medicos',
);
// Edvanta no tiene todavía un curso propio de datos: el primero es la base
// de registros confiables y los de herramientas son de Edutin.
const DATOS = c(
  'de-buenas-practicas-de-documentacion-farmaceutica', 'de-power-bi', 'de-gestion-de-riesgos-en-la-calidad-farmaceutica', 'de-gestion-de-calidad-farmaceutica',
  'de-lean-six-sigma', 'de-ia-para-control-de-inventarios-y-almacen', 'de-ia-para-abastecimiento-y-compras', 'de-gestion-de-proyectos',
  'de-presentaciones-efectivas-y-storytelling',
);
const IA = c(
  'de-buenas-practicas-de-documentacion-farmaceutica', 'de-ia-para-abastecimiento-y-compras', 'de-ia-para-control-de-inventarios-y-almacen',
  'de-ia-para-impuestos-y-cumplimiento-fiscal', 'de-power-bi', 'de-gestion-de-riesgos-en-la-calidad-farmaceutica', 'de-marketing-digital-farmaceutico',
  'de-gestion-de-proyectos',
);
const PERSONAS = c(
  'de-liderazgo-y-trabajo-en-equipo', 'de-comunicacion-asertiva', 'de-presentaciones-efectivas-y-storytelling', 'de-negociacion-y-persuasion',
  'de-inteligencia-emocional', 'de-oratoria', 'para-perder-el-miedo-a-hablar-en-publico', 'de-lenguaje-corporal-y-comunicacion-no-verbal',
  'de-servicio-al-cliente', 'para-hablar-frente-a-la-camara', 'de-gestion-de-proyectos', 'de-asistente-administrativo',
);
const AMBIENTE = c(
  'de-buenas-practicas-de-manufactura-bpm', 'de-seguridad-y-salud-en-el-trabajo', 'de-prevencion-de-riesgos-laborales-prl',
  'de-manejo-de-sustancias-quimicas-peligrosas', 'de-gestion-ambiental', 'de-derecho-ambiental', 'de-gestion-de-riesgos-en-la-calidad-farmaceutica',
  'de-buenas-practicas-de-laboratorio-bpl',
);

const CLAUDE_CALIDAD = ['claude-aseguramiento-de-calidad-farmaceutica', 'claude-control-de-calidad-farmaceutica', 'claude-automatizacion-de-tareas-farmaceuticas'];
const EBOOKS_CALIDAD = ['gestion-de-calidad-farmaceutica', 'auditoria-de-calidad-farmaceutica', 'gestion-de-riesgos-en-la-calidad-farmaceutica'];
const EBOOKS_MARKETING = [
  'visita-medica-y-comunicacion-basada-en-evidencia', 'publicidad-y-promocion-etica-de-medicamentos', 'fundamentos-del-marketing-farmaceutico',
  'marketing-digital-farmaceutico', 'marketing-en-droguerias-y-farmacias',
];

/**
 * cursos      direcciones públicas, el recomendado primero.
 * guias       slugs de guiasVenta.js.
 * kits        ids de products.js.
 * ebooks      comienzo del slug de la colección (src/data/ebooks).
 * empresas    áreas de capacitación (/empresas/<slug>).
 * marketing   servicios de /empresas/marketing/<slug>.
 * consultoria en qué puede pedir apoyo una empresa.
 */
export const TEMAS = {
  calidad: {
    cursos: CALIDAD, guias: CLAUDE_CALIDAD, kits: ['calidad-farmaceutica', 'calidad-auditoria', 'indicadores-dashboards'], ebooks: EBOOKS_CALIDAD,
    empresas: ['aseguramiento-de-la-calidad', 'produccion-y-bpm', 'validaciones-y-calificaciones'],
    consultoria: 'preparación de auditorías, desviaciones y CAPA, control de cambios o documentación de tu sistema de calidad',
  },
  laboratorio: {
    cursos: LABORATORIO, guias: ['claude-control-de-calidad-farmaceutica', 'claude-aseguramiento-de-calidad-farmaceutica', 'claude-automatizacion-de-tareas-farmaceuticas'],
    kits: ['calidad-farmaceutica', 'indicadores-dashboards'], ebooks: EBOOKS_CALIDAD,
    empresas: ['control-de-calidad', 'validaciones-y-calificaciones', 'aseguramiento-de-la-calidad'],
    consultoria: 'métodos analíticos, resultados fuera de especificación, estabilidad o documentación del laboratorio',
  },
  validaciones: {
    cursos: VALIDACIONES, guias: CLAUDE_CALIDAD, kits: ['calidad-farmaceutica', 'calidad-auditoria'],
    ebooks: ['gestion-de-riesgos-en-la-calidad-farmaceutica', 'gestion-de-calidad-farmaceutica', 'auditoria-de-calidad-farmaceutica'],
    empresas: ['validaciones-y-calificaciones', 'ingenieria-y-metrologia', 'produccion-y-bpm'],
    consultoria: 'plan maestro de validación, protocolos, calificación de equipos o análisis de riesgos',
  },
  regulatorios: {
    cursos: REGULATORIOS, guias: ['claude-automatizacion-de-tareas-farmaceuticas', 'claude-aseguramiento-de-calidad-farmaceutica'],
    kits: ['calidad-farmaceutica'], ebooks: ['publicidad-y-promocion-etica-de-medicamentos', ...EBOOKS_CALIDAD],
    empresas: ['asuntos-regulatorios', 'aseguramiento-de-la-calidad'],
    consultoria: 'registros sanitarios, armado de expedientes, etiquetado o respuesta a requerimientos',
  },
  seguridad: {
    cursos: SEGURIDAD, guias: ['seguridad-del-medicamento', 'problemas-farmacoterapeuticos-iesa', 'problemas-farmacoterapeuticos', 'claude-farmacia-asistencial', 'entrevista-farmaceutica-avanzada'],
    kits: ['calidad-clinica', 'atencion-farmaceutica'], ebooks: ['biblioteca-atenfarmaclinic', 'vademecum-edvanta', 'casos-clinicos', 'flashcards'],
    empresas: ['farmacovigilancia', 'farmacia-hospitalaria', 'farmacia-clinica'],
    consultoria: 'programa de farmacovigilancia, gestión de reportes o cultura de seguridad del medicamento',
  },
  produccion: {
    cursos: PRODUCCION, guias: CLAUDE_CALIDAD, kits: ['calidad-farmaceutica', 'indicadores-dashboards', 'calidad-auditoria'], ebooks: EBOOKS_CALIDAD,
    empresas: ['produccion-y-bpm', 'ingenieria-y-metrologia', 'almacenamiento-y-distribucion', 'farmacia-magistral'],
    consultoria: 'buenas prácticas de manufactura, documentación de lotes, controles en proceso o mejora de una línea',
  },
  desarrollo: {
    cursos: DESARROLLO, guias: ['farmacocinetica-clinica-aplicada', 'claude-control-de-calidad-farmaceutica', 'claude-automatizacion-de-tareas-farmaceuticas'],
    kits: ['calidad-farmaceutica'], ebooks: ['gestion-de-riesgos-en-la-calidad-farmaceutica', 'gestion-de-calidad-farmaceutica'],
    empresas: ['investigacion-y-desarrollo', 'investigacion-clinica', 'farmacia-magistral'],
    consultoria: 'desarrollo de una formulación, estudios de estabilidad, escalamiento o transferencia de tecnología',
  },
  cosmetica: {
    cursos: COSMETICA, guias: ['claude-control-de-calidad-farmaceutica', 'claude-automatizacion-de-tareas-farmaceuticas'],
    kits: ['calidad-farmaceutica'], ebooks: ['gestion-de-calidad-farmaceutica', 'fundamentos-del-marketing-farmaceutico', 'marketing-digital-farmaceutico'],
    empresas: ['farmacia-magistral', 'investigacion-y-desarrollo', 'produccion-y-bpm'], marketing: ['estrategia-y-posicionamiento'],
    consultoria: 'desarrollo de un cosmético, documentación del producto, controles o buenas prácticas',
  },
  medical: {
    cursos: MEDICAL, guias: ['claude-automatizacion-de-tareas-farmaceuticas', 'metodo-linkedin-edutin', 'farmacocinetica-clinica-aplicada'],
    kits: ['empleabilidad-farmasalud'], ebooks: [...EBOOKS_MARKETING, 'vademecum-edvanta'],
    empresas: ['marketing-farmaceutico', 'investigacion-clinica'], marketing: ['comunicacion-cientifica', 'materiales-comerciales', 'estrategia-y-posicionamiento'],
    consultoria: 'materiales científicos, entrenamiento de producto o comunicación basada en evidencia',
  },
  datos: {
    cursos: DATOS, guias: ['claude-automatizacion-de-tareas-farmaceuticas', 'claude-control-de-calidad-farmaceutica', 'claude-aseguramiento-de-calidad-farmaceutica'],
    kits: ['indicadores-dashboards', 'calidad-farmaceutica'], ebooks: ['gestion-de-calidad-farmaceutica', 'gestion-de-riesgos-en-la-calidad-farmaceutica'],
    empresas: ['datos-e-inteligencia-artificial', 'aseguramiento-de-la-calidad'],
    consultoria: 'indicadores, tableros en Power BI, automatización de reportes o integridad de datos',
  },
  ia: {
    cursos: IA, guias: ['claude-automatizacion-de-tareas-farmaceuticas', 'claude-farmacia-asistencial', 'claude-control-de-calidad-farmaceutica', 'claude-aseguramiento-de-calidad-farmaceutica'],
    kits: ['indicadores-dashboards'], ebooks: ['marketing-digital-farmaceutico', 'gestion-de-riesgos-en-la-calidad-farmaceutica'],
    empresas: ['datos-e-inteligencia-artificial', 'liderazgo-y-gestion'],
    consultoria: 'uso responsable de inteligencia artificial, automatización de tareas o revisión de un proceso con IA',
  },
  personas: {
    cursos: PERSONAS, guias: ['metodo-linkedin-edutin', 'claude-automatizacion-de-tareas-farmaceuticas'],
    kits: ['empleabilidad-farmasalud'], ebooks: ['visita-medica-y-comunicacion-basada-en-evidencia', 'fundamentos-del-marketing-farmaceutico'],
    empresas: ['liderazgo-y-gestion', 'marketing-farmaceutico'],
    consultoria: 'liderazgo, comunicación entre áreas o formación de formadores en tu equipo',
  },
  ambiente: {
    cursos: AMBIENTE, guias: ['claude-aseguramiento-de-calidad-farmaceutica'], kits: ['calidad-auditoria', 'calidad-farmaceutica'],
    ebooks: ['gestion-de-riesgos-en-la-calidad-farmaceutica', 'auditoria-de-calidad-farmaceutica'],
    empresas: ['produccion-y-bpm', 'ingenieria-y-metrologia', 'almacenamiento-y-distribucion'],
    consultoria: 'gestión de riesgos, documentación o preparación de una auditoría',
  },
};
TEMAS.general = TEMAS.calidad;

const TEMA_DE_RUTA = {
  'aseguramiento-de-calidad-desde-cero': 'calidad',
  'control-de-calidad': 'laboratorio',
  'validaciones-farmaceuticas': 'validaciones',
  'asuntos-regulatorios': 'regulatorios',
  farmacovigilancia: 'seguridad',
  'produccion-farmaceutica': 'produccion',
  'datos-para-la-industria-farmaceutica': 'datos',
  'ia-para-profesionales-farmaceuticos': 'ia',
  'investigacion-y-desarrollo': 'desarrollo',
  'formulacion-cosmetica': 'cosmetica',
  'medical-affairs': 'medical',
};

/** Competencia → [tema, cursos que van antes que los del tema]. */
const TEMA_DE_COMPETENCIA = {
  'integridad-de-datos': ['datos', c('de-buenas-practicas-de-documentacion-farmaceutica')],
  'power-bi': ['datos'],
  'buenas-practicas-de-manufactura': ['produccion'],
  'gestion-documental': ['calidad', c('de-buenas-practicas-de-documentacion-farmaceutica', 'de-gestion-documental-de-tramites-ante-el-invima')],
  'gestion-de-riesgos-de-calidad': ['calidad', c('de-gestion-de-riesgos-en-la-calidad-farmaceutica')],
  'gestion-de-proyectos': ['personas'],
  'comunicacion-cientifica': ['medical'],
  'lectura-critica-de-evidencia': ['medical'],
  'pensamiento-critico': ['personas', c('de-gestion-de-riesgos-en-la-calidad-farmaceutica')],
  'sistemas-de-gestion-de-calidad': ['calidad', c('de-gestion-de-calidad-farmaceutica')],
  'analisis-de-datos': ['datos'],
  'desviaciones-y-capa': ['calidad', c('de-gestion-de-desviaciones-y-capa')],
  'control-de-cambios': ['calidad'],
  'diseno-de-experimentos': ['desarrollo', c('de-validacion-de-metodos-analiticos')],
  'estudios-de-estabilidad': ['desarrollo'],
  'gobernanza-de-datos': ['datos'],
  microbiologia: ['laboratorio'],
  'regulacion-sanitaria': ['regulatorios'],
  'mejora-continua': ['calidad', c('de-gestion-de-calidad-farmaceutica', 'de-lean-six-sigma', 'de-lean')],
  'visualizacion-de-datos': ['datos'],
  auditorias: ['calidad', c('de-auditoria-de-calidad-farmaceutica')],
  lean: ['produccion'],
  'inteligencia-artificial-aplicada': ['ia'],
  'asuntos-regulatorios': ['regulatorios'],
  'dossiers-regulatorios': ['regulatorios', c('de-elaboracion-de-dossiers-farmaceuticos')],
  'evaluacion-de-causalidad': ['seguridad'],
  excel: ['datos'],
  farmacovigilancia: ['seguridad'],
  formulacion: ['desarrollo', c('de-bpe-y-preparaciones-magistrales')],
  'formulacion-cosmetica': ['cosmetica'],
  'gestion-de-casos-de-seguridad': ['seguridad'],
  'investigacion-y-desarrollo': ['desarrollo'],
  'liderazgo-operativo': ['personas'],
  'medical-affairs': ['medical'],
  'produccion-farmaceutica': ['produccion'],
  'python-para-datos': ['datos'],
  'quimica-analitica': ['laboratorio', c('de-validacion-de-metodos-analiticos')],
  'resultados-fuera-de-especificacion-oos-y-oot': ['laboratorio'],
  sql: ['datos'],
  'tecnologia-farmaceutica': ['produccion'],
  'validacion-de-metodos-analiticos': ['laboratorio', c('de-validacion-de-metodos-analiticos')],
  'validacion-de-procesos': ['validaciones'],
  'gestion-ambiental': ['ambiente'],
  'seguridad-y-salud-en-el-trabajo': ['ambiente'],
  'six-sigma': ['calidad', c('de-gestion-de-calidad-farmaceutica', 'de-lean-six-sigma')],
  'busqueda-de-empleo': ['personas', c('de-comunicacion-asertiva')],
  'calidad-de-proveedores': ['calidad', c('de-auditoria-de-calidad-farmaceutica')],
  'entrevista-profesional': ['personas', c('de-comunicacion-asertiva', 'de-lenguaje-corporal-y-comunicacion-no-verbal')],
  'hoja-de-vida-profesional': ['personas', c('de-comunicacion-asertiva')],
  'industria-farmaceutica': ['calidad', c('de-buenas-practicas-de-manufactura-bpm')],
};

export const RUTAS_CON_VITRINA = Object.keys(TEMA_DE_RUTA);
export const COMPETENCIAS_CON_VITRINA = Object.keys(TEMA_DE_COMPETENCIA);

const unicos = (lista) => [...new Set(lista.filter(Boolean))];

/** La vitrina de una página: el tema, con sus cursos en orden. */
export function vitrinaDe(tipo, slug, direccionesDeLaApi = []) {
  const [clave, primero = []] = tipo === 'ruta' ? [TEMA_DE_RUTA[slug]] : (TEMA_DE_COMPETENCIA[slug] || []);
  const tema = TEMAS[clave] || TEMAS.general;
  // El recomendado, luego lo que la API relacionó, luego el resto del tema.
  const base = unicos([...primero, ...tema.cursos]);
  const apoyo = primero.length || 1;
  return { ...tema, cursos: unicos([...base.slice(0, apoyo), ...direccionesDeLaApi, ...base.slice(apoyo)]) };
}

/* ── Cursos como tarjetas ──────────────────────────────────── */

/** Clasificaciones del catálogo, en el orden en que se ven. */
export const CLASIFICACIONES = [
  ...AREAS_DEL_INICIO.map((a) => ({ id: a.id, nombre: a.corto })),
  { id: 'visita-medica', nombre: 'Visita médica' },
];
export const nombreDeClasificacion = (id) => CLASIFICACIONES.find((k) => k.id === id)?.nombre || null;

const clasificacionDe = (curso) => (/^visita m[eé]dica/i.test(curso.area || '') ? 'visita-medica' : areaDeCursoPropio(curso));

// Foto del tema para los cursos que aún no tienen portada publicada
// (public/img/temas). De lo más específico a lo más general.
const FOTO_DEL_TEMA = [
  [/liraglutida/, 'glp-1-semaglutida-y-tirzepatida'], [/metoprolol/, 'farmacologia-cardiovascular'], [/cosmetic/, 'cosmetica-y-magistrales'],
  [/bexaroteno/, 'oncologia'], [/pidotimod|interferon/, 'inmunoterapia'], [/vitamina-d/, 'endocrino-y-tiroides'], [/para-visitadores/, 'medical-affairs'],
  [/visita-medica|publicidad/, 'medical-affairs'], [/droguerias/, 'farmacia-asistencial'], [/marketing/, 'marketing-en-salud'],
  [/alimentos/, 'buenas-practicas-de-manufactura'], [/metodos-analiticos/, 'validaciones'], [/riesgos/, 'farmacovigilancia'],
  [/desviaciones/, 'liderazgo-y-gestion-de-proyectos'], [/auditoria/, 'aseguramiento-de-calidad-y-auditoria'], [/documentacion/, 'dossier-regulatorio'],
  [/bpm|manufactura/, 'produccion-farmaceutica'], [/registro-sanitario/, 'registro-sanitario-invima'], [/regulatori|invima/, 'dossier-regulatorio'],
  [/oratoria|publico|camara/, 'oratoria'], [/calidad/, 'control-de-calidad'], [/insuficiencia/, 'insuficiencia-cardiaca'],
];
const fotoDelTema = (to) => `/img/temas/${(FOTO_DEL_TEMA.find(([re]) => re.test(to)) || [null, 'farmacologia-general'])[1]}.webp`;

/** Todos los cursos: los propios de la API y los de Edutin, señalados. */
export function catalogoDeCursos(deLaApi) {
  const propios = deLaApi.filter((x) => x.to).map((x) => ({
    id: `propio-${x.id}`,
    numero: Number(x.id) || 0,
    origen: 'edvanta',
    titulo: tituloCorto(x.title),
    to: x.to,
    area: clasificacionDe(x),
    portada: x.coverUrl || fotoDelTema(x.to),
    respaldo: fotoDelTema(x.to),
    minutos: x.durationMinutes || 0,
    clases: x.lessons || 0,
  })).sort((a, b) => b.numero - a.numero);
  return [...propios, ...CURSOS_EDUTIN];
}

/**
 * Los de la vitrina, en su orden: primero los de Edvanta y después los de
 * Edutin. Lo que no esté publicado no sale.
 */
export function cursosDeVitrina(catalogo, direcciones) {
  const lista = direcciones.map((to) => catalogo.find((x) => x.to === to)).filter(Boolean);
  return [...lista.filter((x) => x.origen === 'edvanta'), ...lista.filter((x) => x.origen !== 'edvanta')];
}

/** Los más recientes de Edvanta para la ruta. El número sube con cada publicación. */
export const cursosNuevos = (cursos, n = 8) => cursos.filter((x) => x.origen === 'edvanta').sort((a, b) => b.numero - a.numero).slice(0, n);

/** Enlaces que ya abren la acción: inscribir gratis o llevar al carrito. */
export const enlaceGratis = (curso) => (curso.origen === 'edvanta' ? `${curso.to}/inscripcion?camino=gratis` : curso.to);
export const enlaceDeCompra = (curso) => (curso.origen === 'edvanta' ? `${curso.to}/inscripcion?camino=certificado` : null);
