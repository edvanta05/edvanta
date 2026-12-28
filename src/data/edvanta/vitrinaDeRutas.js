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
 *   · Solo cursos de Edvanta (28-dic-2026). Los de Edutin siguen en /cursos.
 *   · `plan`: los 3 a 5 cursos que se venden juntos, en el orden en que
 *     conviene estudiarlos. El primero abre la unidad gratis.
 *   · Las tarjetas usan fotos sin título pintado (FOTO_DE_CURSO): las
 *     portadas anteriores a la serie 2026 y las escenas del sitio.
 *   · Un tema sin curso propio exacto lleva los que cubren sus bases; no
 *     se inventa un curso que no existe.
 *   · Una ruta nueva en la base, sin entrada aquí, usa «general».
 *
 *  Las guías y los servicios (datos pesados) están en
 *  vitrinaGuiasYServicios.js, que se pide aparte.
 * ============================================================
 */

import { AREAS_DEL_INICIO, areaDeCursoPropio, tituloCorto } from './catalogoInicio.js';

const c = (...slugs) => slugs.map((s) => `/curso-${s}`);

const CALIDAD = c(
  'de-aseguramiento-de-la-calidad-farmaceutica', 'de-gestion-de-calidad-farmaceutica', 'de-buenas-practicas-de-manufactura-bpm',
  'de-gestion-de-desviaciones-y-capa', 'de-gestion-de-riesgos-en-la-calidad-farmaceutica', 'de-auditoria-de-calidad-farmaceutica',
  'de-buenas-practicas-de-documentacion-farmaceutica', 'de-validaciones-y-calificaciones', 'de-control-de-calidad-de-medicamentos',
);
const LABORATORIO = c(
  'de-control-de-calidad-de-medicamentos', 'de-validacion-de-metodos-analiticos', 'de-buenas-practicas-de-laboratorio-bpl',
  'de-estudios-de-estabilidad-de-medicamentos', 'de-gestion-de-desviaciones-y-capa', 'de-buenas-practicas-de-documentacion-farmaceutica',
  'de-gestion-de-riesgos-en-la-calidad-farmaceutica', 'de-auditoria-de-calidad-farmaceutica',
);
const VALIDACIONES = c(
  'de-validaciones-y-calificaciones', 'de-validacion-de-metodos-analiticos', 'de-buenas-practicas-de-manufactura-bpm',
  'de-gestion-de-riesgos-en-la-calidad-farmaceutica', 'de-buenas-practicas-de-documentacion-farmaceutica', 'de-gestion-de-desviaciones-y-capa',
  'de-aseguramiento-de-la-calidad-farmaceutica',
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
);
const PRODUCCION = c(
  'de-buenas-practicas-de-manufactura-bpm', 'de-bpm-en-la-industria-farmaceutica', 'de-validaciones-y-calificaciones',
  'de-bpe-y-preparaciones-magistrales', 'de-central-de-mezclas', 'de-control-de-calidad-de-medicamentos', 'de-gestion-de-desviaciones-y-capa',
  'de-buenas-practicas-de-documentacion-farmaceutica',
);
const DESARROLLO = c(
  'de-estudios-de-estabilidad-de-medicamentos', 'de-validacion-de-metodos-analiticos', 'de-bioequivalencia-y-requisitos-regulatorios-en-colombia',
  'de-bpe-y-preparaciones-magistrales', 'de-buenas-practicas-de-laboratorio-bpl', 'de-elaboracion-de-dossiers-farmaceuticos',
  'de-registro-sanitario-de-medicamentos-biologicos', 'de-control-de-calidad-de-medicamentos', 'de-validaciones-y-calificaciones',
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
// Edvanta no tiene todavía cursos de herramientas de datos ni de IA: estos
// son la base de registros confiables y control de riesgos.
const DATOS = c(
  'de-buenas-practicas-de-documentacion-farmaceutica', 'de-gestion-de-riesgos-en-la-calidad-farmaceutica', 'de-gestion-de-calidad-farmaceutica',
  'de-presentaciones-efectivas-y-storytelling',
);
const IA = c(
  'de-buenas-practicas-de-documentacion-farmaceutica',
  'de-gestion-de-riesgos-en-la-calidad-farmaceutica', 'de-marketing-digital-farmaceutico',
);
const PERSONAS = c(
  'de-liderazgo-y-trabajo-en-equipo', 'de-comunicacion-asertiva', 'de-presentaciones-efectivas-y-storytelling', 'de-negociacion-y-persuasion',
  'de-inteligencia-emocional', 'de-oratoria', 'para-perder-el-miedo-a-hablar-en-publico', 'de-lenguaje-corporal-y-comunicacion-no-verbal',
  'de-servicio-al-cliente', 'para-hablar-frente-a-la-camara',
);
const AMBIENTE = c(
  'de-buenas-practicas-de-manufactura-bpm',
  'de-gestion-de-riesgos-en-la-calidad-farmaceutica',
  'de-buenas-practicas-de-laboratorio-bpl',
);

const CLAUDE_CALIDAD = ['claude-aseguramiento-de-calidad-farmaceutica', 'claude-control-de-calidad-farmaceutica', 'claude-automatizacion-de-tareas-farmaceuticas'];
const EBOOKS_CALIDAD = ['gestion-de-calidad-farmaceutica', 'auditoria-de-calidad-farmaceutica', 'gestion-de-riesgos-en-la-calidad-farmaceutica'];
const EBOOKS_MARKETING = [
  'visita-medica-y-comunicacion-basada-en-evidencia', 'publicidad-y-promocion-etica-de-medicamentos', 'fundamentos-del-marketing-farmaceutico',
  'marketing-digital-farmaceutico', 'marketing-en-droguerias-y-farmacias',
];

/**
 * plan        los 3 a 5 cursos de la ruta, en orden.
 * foto        la escena del héroe: [archivo, texto alternativo].
 * cursos      los demás que le sirven, por dirección pública.
 * guias       slugs de guiasVenta.js.
 * kits        ids de products.js.
 * ebooks      comienzo del slug de la colección (src/data/ebooks).
 * empresas    áreas de capacitación (/empresas/<slug>).
 * marketing   servicios de /empresas/marketing/<slug>.
 * consultoria en qué puede pedir apoyo una empresa.
 */
export const TEMAS = {
  calidad: {
    plan: c('de-aseguramiento-de-la-calidad-farmaceutica', 'de-buenas-practicas-de-manufactura-bpm', 'de-buenas-practicas-de-documentacion-farmaceutica', 'de-gestion-de-desviaciones-y-capa', 'de-auditoria-de-calidad-farmaceutica'),
    foto: ['empresas/quimica-farmaceutica-en-planta', 'Química farmacéutica con bata y tableta en una planta de medicamentos'],
    cursos: CALIDAD, guias: CLAUDE_CALIDAD, kits: ['calidad-farmaceutica', 'calidad-auditoria', 'indicadores-dashboards'], ebooks: EBOOKS_CALIDAD,
    empresas: ['aseguramiento-de-la-calidad', 'produccion-y-bpm', 'validaciones-y-calificaciones'],
    consultoria: 'preparación de auditorías, desviaciones y CAPA, control de cambios o documentación de tu sistema de calidad',
  },
  laboratorio: {
    plan: c('de-control-de-calidad-de-medicamentos', 'de-buenas-practicas-de-laboratorio-bpl', 'de-validacion-de-metodos-analiticos', 'de-estudios-de-estabilidad-de-medicamentos'),
    foto: ['carrera/practicas-laboratorio-acompanamiento', 'Dos profesionales con bata revisan resultados en el laboratorio'],
    cursos: LABORATORIO, guias: ['claude-control-de-calidad-farmaceutica', 'claude-aseguramiento-de-calidad-farmaceutica', 'claude-automatizacion-de-tareas-farmaceuticas'],
    kits: ['calidad-farmaceutica', 'indicadores-dashboards'], ebooks: EBOOKS_CALIDAD,
    empresas: ['control-de-calidad', 'validaciones-y-calificaciones', 'aseguramiento-de-la-calidad'],
    consultoria: 'métodos analíticos, resultados fuera de especificación, estabilidad o documentación del laboratorio',
  },
  validaciones: {
    plan: c('de-validaciones-y-calificaciones', 'de-validacion-de-metodos-analiticos', 'de-gestion-de-riesgos-en-la-calidad-farmaceutica', 'de-buenas-practicas-de-documentacion-farmaceutica'),
    foto: ['recursos/area-calidad', 'Profesional con gafas y guantes revisa un frasco a contraluz'],
    cursos: VALIDACIONES, guias: CLAUDE_CALIDAD, kits: ['calidad-farmaceutica', 'calidad-auditoria'],
    ebooks: ['gestion-de-riesgos-en-la-calidad-farmaceutica', 'gestion-de-calidad-farmaceutica', 'auditoria-de-calidad-farmaceutica'],
    empresas: ['validaciones-y-calificaciones', 'ingenieria-y-metrologia', 'produccion-y-bpm'],
    consultoria: 'plan maestro de validación, protocolos, calificación de equipos o análisis de riesgos',
  },
  regulatorios: {
    plan: c('de-asuntos-regulatorios-farmaceuticos-en-colombia', 'de-registro-sanitario-de-medicamentos-ante-el-invima', 'de-elaboracion-de-dossiers-farmaceuticos', 'de-etiquetado-e-insertos-de-medicamentos', 'de-respuesta-a-requerimientos-del-invima'),
    foto: ['escuelas/regulatorios', 'Tres profesionales revisan con lupa el empaque de un medicamento y su expediente'],
    cursos: REGULATORIOS, guias: ['claude-automatizacion-de-tareas-farmaceuticas', 'claude-aseguramiento-de-calidad-farmaceutica'],
    kits: ['calidad-farmaceutica'], ebooks: ['publicidad-y-promocion-etica-de-medicamentos', ...EBOOKS_CALIDAD],
    empresas: ['asuntos-regulatorios', 'aseguramiento-de-la-calidad'],
    consultoria: 'registros sanitarios, armado de expedientes, etiquetado o respuesta a requerimientos',
  },
  seguridad: {
    plan: c('de-anticoagulantes-y-antiagregantes', 'de-farmacologia-cardiovascular', 'de-psicofarmacologia', 'de-farmacologia-oncologica'),
    foto: ['recursos/area-farmacologia', 'Química farmacéutica explica un medicamento a un paciente'],
    cursos: SEGURIDAD, guias: ['seguridad-del-medicamento', 'problemas-farmacoterapeuticos-iesa', 'problemas-farmacoterapeuticos', 'claude-farmacia-asistencial', 'entrevista-farmaceutica-avanzada'],
    kits: ['calidad-clinica', 'atencion-farmaceutica'], ebooks: ['biblioteca-atenfarmaclinic', 'vademecum-edvanta', 'casos-clinicos', 'flashcards'],
    empresas: ['farmacovigilancia', 'farmacia-hospitalaria', 'farmacia-clinica'],
    consultoria: 'programa de farmacovigilancia, gestión de reportes o cultura de seguridad del medicamento',
  },
  produccion: {
    plan: c('de-buenas-practicas-de-manufactura-bpm', 'de-buenas-practicas-de-documentacion-farmaceutica', 'de-control-de-calidad-de-medicamentos', 'de-validaciones-y-calificaciones', 'de-gestion-de-desviaciones-y-capa'),
    foto: ['escuelas/calidad', 'Equipo con cofia, tapabocas y guantes revisa una tableta en la planta'],
    cursos: PRODUCCION, guias: CLAUDE_CALIDAD, kits: ['calidad-farmaceutica', 'indicadores-dashboards', 'calidad-auditoria'], ebooks: EBOOKS_CALIDAD,
    empresas: ['produccion-y-bpm', 'ingenieria-y-metrologia', 'almacenamiento-y-distribucion', 'farmacia-magistral'],
    consultoria: 'buenas prácticas de manufactura, documentación de lotes, controles en proceso o mejora de una línea',
  },
  desarrollo: {
    plan: c('de-estudios-de-estabilidad-de-medicamentos', 'de-validacion-de-metodos-analiticos', 'de-bioequivalencia-y-requisitos-regulatorios-en-colombia', 'de-elaboracion-de-dossiers-farmaceuticos'),
    foto: ['empleo/areas-quimico-farmaceutico', 'Profesional con bata y tableta en una sala junto al laboratorio'],
    cursos: DESARROLLO, guias: ['farmacocinetica-clinica-aplicada', 'claude-control-de-calidad-farmaceutica', 'claude-automatizacion-de-tareas-farmaceuticas'],
    kits: ['calidad-farmaceutica'], ebooks: ['gestion-de-riesgos-en-la-calidad-farmaceutica', 'gestion-de-calidad-farmaceutica'],
    empresas: ['investigacion-y-desarrollo', 'investigacion-clinica', 'farmacia-magistral'],
    consultoria: 'desarrollo de una formulación, estudios de estabilidad, escalamiento o transferencia de tecnología',
  },
  cosmetica: {
    plan: c('de-bpe-y-preparaciones-magistrales', 'de-estudios-de-estabilidad-de-medicamentos', 'de-buenas-practicas-de-manufactura-bpm'),
    foto: ['temas/cosmetica-y-magistrales', 'Frascos, tubos y crema de una formulación cosmética'],
    cursos: COSMETICA, guias: ['claude-control-de-calidad-farmaceutica', 'claude-automatizacion-de-tareas-farmaceuticas'],
    kits: ['calidad-farmaceutica'], ebooks: ['gestion-de-calidad-farmaceutica', 'fundamentos-del-marketing-farmaceutico', 'marketing-digital-farmaceutico'],
    empresas: ['farmacia-magistral', 'investigacion-y-desarrollo', 'produccion-y-bpm'], marketing: ['estrategia-y-posicionamiento'],
    consultoria: 'desarrollo de un cosmético, documentación del producto, controles o buenas prácticas',
  },
  medical: {
    plan: c('de-visita-medica-y-comunicacion-basada-en-evidencia', 'de-publicidad-y-promocion-etica-de-medicamentos', 'de-presentaciones-efectivas-y-storytelling', 'de-fundamentos-del-marketing-farmaceutico'),
    foto: ['instituciones/comunicacion-y-estrategia', 'Dos profesionales conversan sobre materiales científicos en una mesa'],
    cursos: MEDICAL, guias: ['claude-automatizacion-de-tareas-farmaceuticas', 'metodo-linkedin-edutin', 'farmacocinetica-clinica-aplicada'],
    kits: ['empleabilidad-farmasalud'], ebooks: [...EBOOKS_MARKETING, 'vademecum-edvanta'],
    empresas: ['marketing-farmaceutico', 'investigacion-clinica'], marketing: ['comunicacion-cientifica', 'materiales-comerciales', 'estrategia-y-posicionamiento'],
    consultoria: 'materiales científicos, entrenamiento de producto o comunicación basada en evidencia',
  },
  datos: {
    plan: c('de-buenas-practicas-de-documentacion-farmaceutica', 'de-gestion-de-riesgos-en-la-calidad-farmaceutica', 'de-gestion-de-calidad-farmaceutica'),
    foto: ['temas/analisis-de-datos', 'Portátil con una gráfica de barras y una línea de tendencia'],
    cursos: DATOS, guias: ['claude-automatizacion-de-tareas-farmaceuticas', 'claude-control-de-calidad-farmaceutica', 'claude-aseguramiento-de-calidad-farmaceutica'],
    kits: ['indicadores-dashboards', 'calidad-farmaceutica'], ebooks: ['gestion-de-calidad-farmaceutica', 'gestion-de-riesgos-en-la-calidad-farmaceutica'],
    empresas: ['datos-e-inteligencia-artificial', 'aseguramiento-de-la-calidad'],
    consultoria: 'indicadores, tableros en Power BI, automatización de reportes o integridad de datos',
  },
  ia: {
    plan: c('de-buenas-practicas-de-documentacion-farmaceutica', 'de-gestion-de-riesgos-en-la-calidad-farmaceutica', 'de-validaciones-y-calificaciones'),
    foto: ['temas/inteligencia-artificial', 'Portátil con una red de datos en la pantalla'],
    cursos: IA, guias: ['claude-automatizacion-de-tareas-farmaceuticas', 'claude-farmacia-asistencial', 'claude-control-de-calidad-farmaceutica', 'claude-aseguramiento-de-calidad-farmaceutica'],
    kits: ['indicadores-dashboards'], ebooks: ['marketing-digital-farmaceutico', 'gestion-de-riesgos-en-la-calidad-farmaceutica'],
    empresas: ['datos-e-inteligencia-artificial', 'liderazgo-y-gestion'],
    consultoria: 'uso responsable de inteligencia artificial, automatización de tareas o revisión de un proceso con IA',
  },
  personas: {
    plan: c('de-liderazgo-y-trabajo-en-equipo', 'de-comunicacion-asertiva', 'de-presentaciones-efectivas-y-storytelling', 'de-inteligencia-emocional'),
    foto: ['comunidad/encuentro-comunidad-farmaceutica', 'Equipo de profesionales de la salud conversa alrededor de una mesa'],
    cursos: PERSONAS, guias: ['metodo-linkedin-edutin', 'claude-automatizacion-de-tareas-farmaceuticas'],
    kits: ['empleabilidad-farmasalud'], ebooks: ['visita-medica-y-comunicacion-basada-en-evidencia', 'fundamentos-del-marketing-farmaceutico'],
    empresas: ['liderazgo-y-gestion', 'marketing-farmaceutico'],
    consultoria: 'liderazgo, comunicación entre áreas o formación de formadores en tu equipo',
  },
  ambiente: {
    plan: c('de-buenas-practicas-de-manufactura-bpm', 'de-gestion-de-riesgos-en-la-calidad-farmaceutica', 'de-buenas-practicas-de-laboratorio-bpl'),
    foto: ['escuelas/calidad', 'Equipo con cofia, tapabocas y guantes revisa una tableta en la planta'],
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
  'mejora-continua': ['calidad', c('de-gestion-de-calidad-farmaceutica')],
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
  'six-sigma': ['calidad', c('de-gestion-de-calidad-farmaceutica')],
  'busqueda-de-empleo': ['personas', c('de-comunicacion-asertiva')],
  'calidad-de-proveedores': ['calidad', c('de-auditoria-de-calidad-farmaceutica')],
  'entrevista-profesional': ['personas', c('de-comunicacion-asertiva', 'de-lenguaje-corporal-y-comunicacion-no-verbal')],
  'hoja-de-vida-profesional': ['personas', c('de-comunicacion-asertiva')],
  'industria-farmaceutica': ['calidad', c('de-buenas-practicas-de-manufactura-bpm')],
};

export const RUTAS_CON_VITRINA = Object.keys(TEMA_DE_RUTA);
export const COMPETENCIAS_CON_VITRINA = Object.keys(TEMA_DE_COMPETENCIA);

// Páginas cuyo tema exacto aún no tiene curso propio: la página lo dice y
// ofrece los que cubren la base. Al publicar el curso, se quita de aquí.
const SIN_CURSO_EXACTO = new Set([
  'ruta/farmacovigilancia', 'ruta/datos-para-la-industria-farmaceutica', 'ruta/ia-para-profesionales-farmaceuticos', 'ruta/formulacion-cosmetica',
  ...['power-bi', 'analisis-de-datos', 'gobernanza-de-datos', 'visualizacion-de-datos', 'excel', 'python-para-datos', 'sql', 'inteligencia-artificial-aplicada',
    'evaluacion-de-causalidad', 'farmacovigilancia', 'gestion-de-casos-de-seguridad', 'formulacion-cosmetica', 'lean', 'six-sigma', 'gestion-de-proyectos',
    'pensamiento-critico', 'gestion-ambiental', 'seguridad-y-salud-en-el-trabajo', 'busqueda-de-empleo', 'entrevista-profesional', 'hoja-de-vida-profesional',
    'diseno-de-experimentos'].map((s) => `competencia/${s}`),
]);

const unicos = (lista) => [...new Set(lista.filter(Boolean))];
export const MAXIMO_DEL_PLAN = 5;

/** La vitrina de una página: el tema, con su plan y los demás cursos. */
export function vitrinaDe(tipo, slug, direccionesDeLaApi = []) {
  const [clave, primero = []] = tipo === 'ruta' ? [TEMA_DE_RUTA[slug]] : (TEMA_DE_COMPETENCIA[slug] || []);
  const tema = TEMAS[clave] || TEMAS.general;
  // En una competencia, el curso que la enseña abre el plan.
  const plan = unicos([...primero, ...tema.plan]).slice(0, tipo === 'ruta' ? MAXIMO_DEL_PLAN : 4);
  return {
    ...tema,
    plan,
    cursos: unicos([...plan, ...direccionesDeLaApi, ...tema.cursos]),
    sinCursoExacto: SIN_CURSO_EXACTO.has(`${tipo}/${slug}`),
  };
}

/* ── Cursos como tarjetas ──────────────────────────────────── */

/** Clasificaciones del catálogo, en el orden en que se ven. */
export const CLASIFICACIONES = [
  ...AREAS_DEL_INICIO.map((a) => ({ id: a.id, nombre: a.corto })),
  { id: 'visita-medica', nombre: 'Visita médica' },
];
export const nombreDeClasificacion = (id) => CLASIFICACIONES.find((k) => k.id === id)?.nombre || null;

const clasificacionDe = (curso) => (/^visita m[eé]dica/i.test(curso.area || '') ? 'visita-medica' : areaDeCursoPropio(curso));

// La foto de cada curso, sin título pintado. Primero las portadas que se
// usaban antes de la serie 2026 (public/img/cursos); luego escenas y
// objetos del sitio. Clave: la dirección sin «/curso-».
const FOTO_DE_CURSO = {
  'de-anticoagulantes-y-antiagregantes': 'cursos/farmacologia-anticoagulantes',
  'de-farmacologia-cardiovascular': 'cursos/farmacologia-cardiovascular',
  'de-farmacologia-endocrina': 'cursos/farmacologia-endocrina',
  'de-farmacologia-gastrointestinal': 'cursos/farmacologia-gastrointestinal',
  'de-farmacologia-oncologica': 'cursos/farmacologia-oncologica',
  'de-farmacologia-renal': 'cursos/farmacologia-renal',
  'de-farmacologia-respiratoria': 'cursos/farmacologia-respiratoria',
  'de-farmacologia-del-sistema-nervioso-central': 'cursos/farmacologia-sistema-nervioso-central',
  'de-psicofarmacologia': 'cursos/psicofarmacologia',
  'de-quimioterapia-antineoplasica': 'cursos/quimioterapia-antineoplasica',
  'de-inmunoterapia-oncologica': 'cursos/inmunoterapia-oncologica',
  'de-terapias-dirigidas-en-oncologia': 'cursos/terapias-dirigidas-oncologia',
  'de-regulacion-del-cannabis-medicinal': 'cursos/cannabis-medicinal',
  'de-registro-sanitario-de-productos-fitoterapeuticos': 'cursos/fitoterapeuticos',
  'de-regulacion-sanitaria-de-gases-medicinales': 'cursos/gases-medicinales',
  'de-regulacion-de-medicamentos-homeopaticos': 'cursos/homeopaticos',
  'de-asuntos-regulatorios-de-radiofarmacos': 'cursos/radiofarmacos',
  'de-registro-sanitario-de-suplementos-dietarios': 'cursos/suplementos-dietarios',
  'de-medicamentos-vitales-no-disponibles': 'cursos/vitales-no-disponibles',
  'de-farmacoterapia-de-la-hipertension-arterial': 'recursos/caso-presion',
  'de-farmacoterapia-de-la-diabetes': 'temas/diabetes',
  'de-farmacoterapia-del-asma-y-la-epoc': 'temas/asma-y-epoc',
  'de-farmacoterapia-de-la-insuficiencia-cardiaca': 'temas/insuficiencia-cardiaca',
  'de-aseguramiento-de-la-calidad-farmaceutica': 'instituciones/equipo-revisando-materiales',
  'de-gestion-de-calidad-farmaceutica': 'recursos/hoja-de-vida',
  'de-buenas-practicas-de-manufactura-bpm': 'temas/buenas-practicas-de-manufactura',
  'de-bpm-en-la-industria-farmaceutica': 'temas/produccion-farmaceutica',
  'de-buenas-practicas-de-documentacion-farmaceutica': 'recursos/tipo-plantillas',
  'de-gestion-de-desviaciones-y-capa': 'escuelas/salud',
  'de-auditoria-de-calidad-farmaceutica': 'temas/aseguramiento-de-calidad-y-auditoria',
  'de-gestion-de-riesgos-en-la-calidad-farmaceutica': 'temas/farmacovigilancia',
  'de-control-de-calidad-de-medicamentos': 'recursos/area-calidad',
  'de-buenas-practicas-de-laboratorio-bpl': 'temas/inmunoterapia',
  'de-validacion-de-metodos-analiticos': 'temas/validaciones',
  'de-validaciones-y-calificaciones': 'temas/automatizacion',
  'de-central-de-mezclas': 'temas/farmacia-hospitalaria',
  'de-bpe-y-preparaciones-magistrales': 'temas/farmacologia-general',
  'de-estudios-de-estabilidad-de-medicamentos': 'temas/investigacion-y-desarrollo',
  'de-bioequivalencia-y-requisitos-regulatorios-en-colombia': 'temas/trigliceridos-y-perfil-lipidico',
  'de-asuntos-regulatorios-farmaceuticos-en-colombia': 'recursos/regulacion',
  'de-asuntos-regulatorios-sanitarios-ante-invima': 'instituciones/biblioteca-institucional',
  'de-registro-sanitario-de-medicamentos-ante-el-invima': 'temas/registro-sanitario-invima',
  'de-elaboracion-de-dossiers-farmaceuticos': 'temas/dossier-regulatorio',
  'de-etiquetado-e-insertos-de-medicamentos': 'temas/etiquetado-e-insertos',
  'de-respuesta-a-requerimientos-del-invima': 'compra/estudia-en-portatil',
  'de-renovacion-de-registros-sanitarios-de-medicamentos': 'empleo/escribiendo-correo-postulacion',
  'de-modificaciones-al-registro-sanitario-de-medicamentos': 'recursos/investigacion',
  'de-gestion-documental-de-tramites-ante-el-invima': 'recursos/tipo-articulos',
  'de-registro-sanitario-de-medicamentos-biologicos': 'temas/oncologia',
  'de-regulacion-de-medicamentos-biosimilares': 'temas/terapias-dirigidas-en-oncologia',
  'de-registro-sanitario-de-vacunas': 'temas/vacunas-y-biologicos',
  'de-visita-medica-y-comunicacion-basada-en-evidencia': 'empleo/entrevista-quimica-farmaceutica',
  'de-publicidad-y-promocion-etica-de-medicamentos': 'inicio/escuela-marketing',
  'de-fundamentos-del-marketing-farmaceutico': 'escuelas/marketing',
  'de-marketing-digital-farmaceutico': 'temas/marketing-en-salud',
  'de-marketing-en-droguerias-y-farmacias': 'fotos/servicio-farmaceutico-recepcion',
  'de-liderazgo-y-trabajo-en-equipo': 'carrera/equipo-emprendimiento-farmaceutico',
  'de-comunicacion-asertiva': 'recursos/area-habilidades',
  'de-presentaciones-efectivas-y-storytelling': 'empresas/capacitacion-equipo-farmaceutico',
  'de-inteligencia-emocional': 'inicio/mundo-instituciones',
  'de-negociacion-y-persuasion': 'instituciones/reclutamiento-farmaceutico',
  'de-servicio-al-cliente': 'recursos/area-farmacologia',
  'de-oratoria': 'temas/oratoria',
};

// Los demás, con la foto de su tema (public/img/temas): de lo más
// específico a lo más general.
const FOTO_DEL_TEMA = [
  [/liraglutida/, 'glp-1-semaglutida-y-tirzepatida'], [/metoprolol/, 'farmacologia-cardiovascular'], [/cosmetic/, 'cosmetica-y-magistrales'],
  [/bexaroteno/, 'oncologia'], [/pidotimod/, 'inmunoterapia'], [/interferon/, 'endocrino-y-tiroides'], [/vitamina-d/, 'renal-y-urinario'], [/lidocaina/, 'farmacia-asistencial'], [/para-visitadores/, 'medical-affairs'],
  [/visita-medica|publicidad/, 'medical-affairs'], [/droguerias/, 'farmacia-asistencial'], [/marketing/, 'marketing-en-salud'],
  [/alimentos/, 'buenas-practicas-de-manufactura'], [/metodos-analiticos/, 'validaciones'], [/riesgos/, 'farmacovigilancia'],
  [/desviaciones/, 'liderazgo-y-gestion-de-proyectos'], [/auditoria/, 'aseguramiento-de-calidad-y-auditoria'], [/documentacion/, 'dossier-regulatorio'],
  [/bpm|manufactura/, 'produccion-farmaceutica'], [/registro-sanitario/, 'registro-sanitario-invima'], [/regulatori|invima/, 'dossier-regulatorio'],
  [/oratoria|publico|camara/, 'oratoria'], [/calidad/, 'control-de-calidad'], [/insuficiencia/, 'insuficiencia-cardiaca'],
];
const fotoDelTema = (to) => `/img/temas/${(FOTO_DEL_TEMA.find(([re]) => re.test(to)) || [null, 'farmacologia-general'])[1]}.webp`;
const fotoDeCurso = (to) => {
  const propia = FOTO_DE_CURSO[to.replace('/curso-', '')];
  return propia ? `/img/${propia}.webp` : fotoDelTema(to);
};

/** Los cursos de Edvanta como tarjetas, del más reciente al más antiguo. */
export function catalogoDeCursos(deLaApi) {
  return deLaApi.filter((x) => x.to).map((x) => ({
    id: `propio-${x.id}`,
    numero: Number(x.id) || 0,
    titulo: tituloCorto(x.title),
    nombre: x.title,
    resumen: x.shortDescription || '',
    to: x.to,
    area: clasificacionDe(x),
    portada: fotoDeCurso(x.to),
    minutos: x.durationMinutes || 0,
    clases: x.lessons || 0,
  })).sort((a, b) => b.numero - a.numero);
}

/** Las direcciones como cursos, en su orden. Lo que no esté publicado no sale. */
export const cursosDe = (catalogo, direcciones) => direcciones.map((to) => catalogo.find((x) => x.to === to)).filter(Boolean);

/** Las horas juntas, o 0 si a alguno le falta la duración: no se anuncia un total incompleto. */
export const minutosTotales = (cursos) => (cursos.every((c) => c.minutos > 0) ? cursos.reduce((t, c) => t + c.minutos, 0) : 0);

/** Inscribe en la primera unidad, que es gratis. */
export const enlaceGratis = (curso) => `${curso.to}/inscripcion?camino=gratis`;
/** Deja el curso en el carrito. */
export const enlaceDeCompra = (curso) => `${curso.to}/inscripcion?camino=certificado`;
