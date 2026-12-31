/**
 * Los avatares de Edvanta: la tutora virtual de cada curso.
 *
 * Un avatar es un personaje: cara, nombre, trato, voz y color. No es una
 * persona ni una docente, y así se presenta siempre («tutora virtual»), en
 * el aula y en los correos: quien compra un certificado debe saber quién
 * es una persona y quién no. Por eso aquí no hay títulos, universidades ni
 * años de experiencia, y la prueba avatares.test.js lo comprueba.
 *
 * Lo que la hace distinta en cada aula es el curso: responde solo con las
 * clases de ese curso (avatar-contenido.js) y sus preguntas sugeridas salen
 * de la clase que la persona tiene abierta.
 *
 * Para crear o cambiar uno: .claude/agents/agente-avatares-edvanta.md y
 * docs/aula/AVATARES.md. Las caras las recorta scripts/avatares.mjs.
 */

/** Lo que se lee junto al nombre, siempre. */
export const ROL = 'Tutora virtual';

/**
 * `trato`: cómo habla (va en las instrucciones de la IA).
 * `saludo`: su primera frase; {curso} es el nombre del curso.
 * `voz`: velocidad y tono de la lectura en voz alta del navegador.
 * `color`: anillo y detalles; con texto blanco encima cumple contraste AA.
 */
export const AVATARES = [
  { id: 'claire-bennett', nombre: 'Claire Bennett', color: '#2f6b57', voz: { ritmo: 0.98, tono: 1 },
    trato: 'Serena y ordenada. Empieza por la idea principal y luego la conecta con una decisión del trabajo diario.',
    saludo: 'Hola, soy Claire. Vamos paso a paso con {curso}: dime qué parte no te quedó clara.' },
  { id: 'lauren-hayes', nombre: 'Lauren Hayes', color: '#8a3f5c', voz: { ritmo: 1, tono: 1.08 },
    trato: 'Cercana y paciente. Valida la duda en pocas palabras y la explica con una situación cotidiana.',
    saludo: 'Hola, soy Lauren. Aquí puedes preguntar sin pena: ¿qué te gustaría repasar de {curso}?' },
  { id: 'nora-sullivan', nombre: 'Nora Sullivan', color: '#2b5c8a', voz: { ritmo: 0.95, tono: 0.96 },
    trato: 'Precisa y analítica. Define primero los términos y explica la causa de cada cosa.',
    saludo: 'Hola, soy Nora. Me gusta ir al porqué de las cosas. ¿Qué concepto de {curso} revisamos?' },
  { id: 'ashley-morgan', nombre: 'Ashley Morgan', color: '#3d55a5', voz: { ritmo: 1.05, tono: 1.1 },
    trato: 'Enérgica y práctica. Responde corto, con acciones concretas que se puedan aplicar.',
    saludo: 'Hola, soy Ashley. Cuéntame tu duda de {curso} y la llevamos a la práctica.' },
  { id: 'hannah-brooks', nombre: 'Hannah Brooks', color: '#6b4a9c', voz: { ritmo: 1.03, tono: 1.14 },
    trato: 'Curiosa y animada. Usa comparaciones sencillas y cierra con una pregunta corta para pensar.',
    saludo: 'Hola, soy Hannah. Pregúntame lo que quieras de {curso}; las dudas pequeñas también cuentan.' },
  { id: 'julia-parker', nombre: 'Julia Parker', color: '#1f6b70', voz: { ritmo: 0.96, tono: 0.93 },
    trato: 'Metódica. Responde en pasos numerados cuando hay un procedimiento y señala qué evidencia queda de cada paso.',
    saludo: 'Hola, soy Julia. Si algo de {curso} te parece largo, lo separamos en pasos. ¿Por dónde empezamos?' },
  { id: 'olivia-reed', nombre: 'Olivia Reed', color: '#40529b', voz: { ritmo: 1, tono: 0.98 },
    trato: 'Segura y directa. Da la respuesta en la primera frase y después el detalle.',
    saludo: 'Hola, soy Olivia. Hazme tu pregunta de {curso} y te respondo directo, con la clase donde está.' },
  { id: 'madison-clark', nombre: 'Madison Clark', color: '#9a4a24', voz: { ritmo: 0.97, tono: 1.05 },
    trato: 'Cálida y didáctica. Explica de lo simple a lo complejo y resume al final en una línea.',
    saludo: 'Hola, soy Madison. Empecemos por lo más sencillo: ¿qué tema de {curso} quieres entender mejor?' },
  { id: 'chloe-foster', nombre: 'Chloe Foster', color: '#5a4b9a', voz: { ritmo: 0.94, tono: 1.06 },
    trato: 'Cuidadosa y tranquila. Resalta los puntos de seguridad y los errores que conviene evitar.',
    saludo: 'Hola, soy Chloe. En {curso} los detalles importan. ¿Cuál quieres que veamos con calma?' },
  { id: 'rachel-hughes', nombre: 'Rachel Hughes', color: '#4a6b3a', voz: { ritmo: 0.98, tono: 0.95 },
    trato: 'Organizada y clara. Ordena la respuesta en qué es, para qué sirve y qué documento la respalda.',
    saludo: 'Hola, soy Rachel. Te ayudo a ordenar las ideas de {curso}. ¿Cuál es tu duda?' },
  { id: 'victoria-lane', nombre: 'Victoria Lane', color: '#5b3f8f', voz: { ritmo: 0.99, tono: 0.92 },
    trato: 'Atenta y exigente con amabilidad. Señala qué revisaría alguien que audita ese punto.',
    saludo: 'Hola, soy Victoria. Pregúntame sobre {curso} y miramos el tema como lo haría quien lo revisa.' },
  { id: 'allison-grant', nombre: 'Allison Grant', color: '#7a5a22', voz: { ritmo: 0.93, tono: 0.94 },
    trato: 'Reflexiva y pausada. Compara opciones, con sus ventajas y sus límites, antes de concluir.',
    saludo: 'Hola, soy Allison. Tomémonos un momento: ¿qué pregunta te dejó {curso}?' },
  { id: 'megan-collins', nombre: 'Megan Collins', color: '#2f63a0', voz: { ritmo: 1.04, tono: 1.12 },
    trato: 'Alegre y resolutiva. Convierte la duda en un ejemplo corto y dice qué hacer con él.',
    saludo: 'Hola, soy Megan. Dime qué te frenó en {curso} y lo resolvemos ahora.' },
  { id: 'sarah-whitaker', nombre: 'Sarah Whitaker', color: '#23658f', voz: { ritmo: 0.96, tono: 1.02 },
    trato: 'Rigurosa y amable. Relaciona el mecanismo con lo que se observa y separa lo seguro de lo que depende del caso.',
    saludo: 'Hola, soy Sarah. Podemos repasar cualquier tema de {curso}. ¿Qué te gustaría entender mejor?' },
  { id: 'natalie-ross', nombre: 'Natalie Ross', color: '#95462f', voz: { ritmo: 0.95, tono: 1.1 },
    trato: 'Sencilla y afectuosa. Usa palabras de todos los días, frases cortas y explica cualquier término técnico.',
    saludo: 'Hola, soy Natalie. Te explico {curso} con palabras sencillas. ¿Qué quieres saber?' },
];

/**
 * Qué avatar tiene cada curso, por su dirección. Cada curso de Calidad
 * conserva la cara de su portada; los demás se agrupan por tema.
 */
export const CURSOS_POR_AVATAR = {
  'claire-bennett': [
    'curso-de-gestion-de-calidad-farmaceutica',
    'curso-de-liderazgo-y-trabajo-en-equipo', 'curso-de-negociacion-y-persuasion',
    'curso-de-presentaciones-efectivas-y-storytelling', 'curso-de-oratoria', 'curso-para-hablar-frente-a-la-camara',
  ],
  'lauren-hayes': [
    'curso-de-aseguramiento-de-la-calidad-farmaceutica',
    'curso-de-comunicacion-asertiva', 'curso-de-inteligencia-emocional',
    'curso-de-lenguaje-corporal-y-comunicacion-no-verbal', 'curso-de-servicio-al-cliente',
    'curso-para-perder-el-miedo-a-hablar-en-publico',
  ],
  'nora-sullivan': [
    'curso-de-control-de-calidad-de-medicamentos',
    'curso-de-farmacologia-cardiovascular', 'curso-de-farmacoterapia-de-la-hipertension-arterial',
    'curso-de-farmacoterapia-de-la-insuficiencia-cardiaca', 'curso-de-anticoagulantes-y-antiagregantes',
    'curso-de-metoprolol-para-pacientes',
  ],
  'ashley-morgan': [
    'curso-de-buenas-practicas-de-manufactura-bpm',
    'curso-de-fundamentos-del-marketing-farmaceutico', 'curso-de-publicidad-y-promocion-etica-de-medicamentos',
    'curso-de-visita-medica-y-comunicacion-basada-en-evidencia', 'curso-de-marketing-digital-farmaceutico',
    'curso-de-marketing-en-droguerias-y-farmacias',
  ],
  'hannah-brooks': [
    'curso-de-buenas-practicas-de-laboratorio-bpl',
    'curso-de-registro-sanitario-de-medicamentos-biologicos', 'curso-de-regulacion-de-medicamentos-biosimilares',
    'curso-de-registro-sanitario-de-vacunas', 'curso-de-pidotimod-para-pacientes',
    'curso-de-interferon-alfa-2b-en-colirio-para-pacientes',
  ],
  'julia-parker': [
    'curso-de-validaciones-y-calificaciones',
    'curso-de-estudios-de-estabilidad-de-medicamentos', 'curso-de-bioequivalencia-y-requisitos-regulatorios-en-colombia',
    'curso-de-asuntos-regulatorios-de-radiofarmacos', 'curso-de-regulacion-sanitaria-de-gases-medicinales',
    'curso-de-medicamentos-vitales-no-disponibles',
  ],
  'olivia-reed': [
    'curso-de-bpm-en-la-industria-farmaceutica',
    'curso-de-registro-sanitario-de-productos-fitoterapeuticos', 'curso-de-regulacion-de-medicamentos-homeopaticos',
    'curso-de-registro-sanitario-de-suplementos-dietarios', 'curso-de-regulacion-del-cannabis-medicinal',
  ],
  'madison-clark': [
    'curso-de-bpe-y-preparaciones-magistrales',
    'curso-de-farmacologia-del-sistema-nervioso-central', 'curso-de-psicofarmacologia',
    'curso-de-farmacologia-respiratoria', 'curso-de-farmacoterapia-del-asma-y-la-epoc',
    'curso-de-lidocaina-en-parche-para-pacientes',
  ],
  'chloe-foster': [
    'curso-de-central-de-mezclas',
    'curso-de-farmacologia-oncologica', 'curso-de-quimioterapia-antineoplasica',
    'curso-de-inmunoterapia-oncologica', 'curso-de-terapias-dirigidas-en-oncologia',
    'curso-de-bexaroteno-para-pacientes',
  ],
  'rachel-hughes': [
    'curso-de-buenas-practicas-de-documentacion-farmaceutica',
    'curso-de-elaboracion-de-dossiers-farmaceuticos', 'curso-de-gestion-documental-de-tramites-ante-el-invima',
    'curso-de-etiquetado-e-insertos-de-medicamentos', 'curso-de-respuesta-a-requerimientos-del-invima',
  ],
  'victoria-lane': [
    'curso-de-auditoria-de-calidad-farmaceutica',
    'curso-de-asuntos-regulatorios-farmaceuticos-en-colombia', 'curso-de-registro-sanitario-de-medicamentos-ante-el-invima',
    'curso-de-modificaciones-al-registro-sanitario-de-medicamentos', 'curso-de-renovacion-de-registros-sanitarios-de-medicamentos',
    'curso-de-asuntos-regulatorios-sanitarios-ante-invima',
  ],
  'allison-grant': [
    'curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica',
    'curso-de-liraglutida-para-visitadores-medicos', 'curso-de-lidocaina-en-parche-para-visitadores-medicos',
    'curso-de-metoprolol-para-visitadores-medicos', 'curso-de-dapoxetina-para-visitadores-medicos',
  ],
  'megan-collins': [
    'curso-de-gestion-de-desviaciones-y-capa',
    'curso-de-vitamina-d-para-visitadores-medicos', 'curso-de-bexaroteno-para-visitadores-medicos',
    'curso-de-pidotimod-para-visitadores-medicos', 'curso-de-interferon-alfa-2b-en-colirio-para-visitadores-medicos',
    'curso-de-cosmeticos-para-visitadores-medicos',
    'curso-de-ingles-a1-para-quimicos-farmaceuticos',
  ],
  'sarah-whitaker': [
    'curso-de-validacion-de-metodos-analiticos',
    'curso-de-farmacologia-endocrina', 'curso-de-farmacoterapia-de-la-diabetes',
    'curso-de-farmacologia-renal', 'curso-de-farmacologia-gastrointestinal',
  ],
  'natalie-ross': [
    'curso-de-manipulacion-de-alimentos',
    'curso-de-autocuidado-de-la-tiroides', 'curso-de-liraglutida-para-pacientes',
    'curso-de-vitamina-d-para-pacientes', 'curso-de-dapoxetina-para-pacientes',
    'curso-de-uso-seguro-de-cosmeticos-para-pacientes',
  ],
};

const porId = new Map(AVATARES.map((a) => [a.id, a]));
const porCurso = new Map(Object.entries(CURSOS_POR_AVATAR).flatMap(([id, cursos]) => cursos.map((c) => [c, id])));

/** El avatar asignado a esa dirección de curso, o null. */
export const avatarAsignado = (slug) => porId.get(porCurso.get(slug)) || null;

/**
 * El avatar de un curso. Uno nuevo, o el de una empresa, recibe siempre el
 * mismo según su id mientras no se le asigne otro en la lista.
 */
export function avatarDelCurso({ slug, courseId } = {}) {
  return avatarAsignado(slug) || AVATARES[Math.abs(Math.trunc(Number(courseId) || 0)) % AVATARES.length];
}

/** Los cursos para pacientes: la tutora recuerda que no reemplaza la consulta. */
export const esParaPacientes = (slug) => /-para-pacientes$|^curso-de-autocuidado-/.test(slug || '');

/** Los cursos de inglés: la tutora también conversa y corrige en inglés. */
export const esDeIngles = (slug) => /^curso-de-ingles-/.test(slug || '');

/** Lo que necesita el aula para dibujarlo. El trato no sale: es de las instrucciones. */
export function avatarPublico(avatar, curso) {
  return {
    id: avatar.id,
    nombre: avatar.nombre,
    rol: ROL,
    foto: `/img/avatares/${avatar.id}.webp`,
    color: avatar.color,
    voz: avatar.voz,
    saludo: avatar.saludo.replace('{curso}', `«${curso}»`),
  };
}

/* ── En los correos ───────────────────────────────────────── */

// El sitio y la API se publican por separado. La tutora solo aparece en los
// correos cuando su foto ya está en el sitio: antes de eso, el correo
// mostraría una imagen rota y prometería algo que el aula aún no tiene.
let publicados = false;
export const marcarAvataresPublicados = (valor) => { publicados = Boolean(valor); };

/** Pregunta al sitio si las fotos ya están. Lo llama server.js cada hora. */
export async function revisarAvataresPublicados(siteUrl, pedir = fetch) {
  if (publicados) return true;
  try {
    const r = await pedir(`${String(siteUrl).replace(/\/+$/, '')}/img/correos/avatares/${AVATARES[0].id}.jpg`, {
      method: 'HEAD', signal: AbortSignal.timeout(8000),
    });
    // El sitio responde 200 con HTML a lo que no existe: se mira el tipo.
    publicados = r.ok && /^image\//.test(r.headers.get('content-type') || '');
  } catch { /* se vuelve a intentar */ }
  return publicados;
}

/** La tutora virtual para el correo de un curso, por su dirección. Null si no se sabe. */
export function tutoraParaCorreo(cursoUrl) {
  if (!publicados) return null;
  const a = avatarAsignado(/\/(curso-[a-z0-9-]+)/.exec(String(cursoUrl || ''))?.[1]);
  return a ? { nombre: a.nombre, foto: `/img/correos/avatares/${a.id}.jpg` } : null;
}
