/**
 * ============================================================
 *  escuelaMarketing.js — Las seis páginas de la Escuela de Marketing
 *  (diseño de diciembre de 2026)
 *
 *  Una sola fuente para lo que pinta la aplicación (MarketingEscuela.jsx
 *  y src/pages/edvanta/marketing/*) y para el HTML que escribe el
 *  prerender (scripts/lib/contenido-escuela-marketing.mjs). Las
 *  direcciones salen de aquí: ninguna se escribe a mano en las páginas.
 *
 *  Un título con dos partes, ['texto', 'resaltado'], pinta la segunda en
 *  el color de la página. Los números entre corchetes, [1], son citas de
 *  REFERENCIAS_POR_PAGINA: la página los muestra como superíndice.
 *
 *  Sin precios ni plazos: cada servicio se cotiza en una propuesta.
 * ============================================================
 */

export const RUTA_ESCUELA_MARKETING = '/escuelas/marketing-y-comunicacion-farmaceutica';
const SITIO = 'https://edvanta.co';
const FOTOS = '/img/escuelas/marketing';

/* ── Direcciones ─────────────────────────────────────────── */

const pagina = (id, slug, datos) => ({
  id, slug, ruta: slug ? `${RUTA_ESCUELA_MARKETING}/${slug}` : RUTA_ESCUELA_MARKETING, ...datos,
});

/** `necesidad`: lo que viene marcado en el formulario de esa página. */
export const PAGINAS_ESCUELA_MARKETING = [
  pagina('escuela', '', {
    menu: 'Escuela de Marketing',
    seoTitulo: 'Cursos y capacitaciones de marketing farmacéutico | Edvanta',
    descripcion: 'Lanzamientos, materiales con fuente, visita médica, LinkedIn y automatización para la industria farmacéutica, y los cursos para que tu equipo sepa hacerlo.',
    titulo: ['Marketing farmacéutico que se sostiene', 'frente al médico'],
    lead: 'Planeamos tu lanzamiento, escribimos cada pieza con su fuente en normas Vancouver y preparamos a quienes la van a presentar.',
    foto: 'lanzamiento-en-pantalla-gigante',
    necesidad: null,
    referencias: ['villanueva', 'sprint'],
  }),
  pagina('lanzamientos', 'lanzamientos-y-eventos', {
    menu: 'Lanzamientos y eventos',
    servicio: 'Lanzamientos y eventos farmacéuticos',
    seoTitulo: 'Lanzamiento de medicamentos y eventos médicos | Edvanta',
    descripcion: 'Planeamos el lanzamiento de tu producto, el stand del congreso, el networking con médicos, el consejo asesor y los concursos para el gremio farmacéutico.',
    titulo: ['El día que tu producto sale', 'al escenario'],
    lead: 'Planeamos el lanzamiento, montamos el stand del congreso, reunimos a los médicos que deben estar y organizamos concursos para el gremio.',
    foto: 'stand-de-congreso-medico',
    necesidad: 0,
    referencias: [],
  }),
  pagina('materiales', 'materiales-con-evidencia', {
    menu: 'Materiales',
    servicio: 'Materiales promocionales y educativos con evidencia',
    seoTitulo: 'Materiales de visita médica con evidencia | Edvanta',
    descripcion: 'Ficha comercial, revista, guía rápida, tríptico y guías para pacientes con tu marca. Cada pieza para su lector y con referencias en normas Vancouver.',
    titulo: ['Las mismas fuentes, una pieza', 'para cada lector'],
    lead: 'El especialista busca el ensayo. La gerente de la EPS, el acceso. El paciente, qué hacer mañana. Escribimos para cada uno con tu marca y con referencias en normas Vancouver.',
    foto: 'piezas-impresas-con-tu-marca',
    necesidad: 1,
    referencias: ['villanueva'],
  }),
  pagina('visitadores', 'visitadores-medicos', {
    menu: 'Visitadores médicos',
    servicio: 'Cursos y capacitación para visitadores médicos',
    seoTitulo: 'Cursos y capacitación para visitadores médicos | Edvanta',
    descripcion: 'Nueve cursos por molécula para visitadores médicos y un aula privada para laboratorios: enfermedad, medicamento, evidencia y lo que se puede decir.',
    titulo: ['Llega a la visita con', 'la respuesta lista'],
    lead: 'Cursos por molécula para visitadores médicos: la enfermedad, el medicamento, la evidencia y lo que se puede decir en la consulta.',
    foto: 'visita-medica-en-el-consultorio',
    necesidad: 2,
    referencias: ['mintzes', 'sprint'],
  }),
  pagina('linkedin', 'linkedin-para-empresas', {
    menu: 'LinkedIn',
    servicio: 'LinkedIn para empresas farmacéuticas',
    seoTitulo: 'LinkedIn para empresas farmacéuticas | Edvanta',
    descripcion: 'Ordenamos el LinkedIn de tu empresa y de quienes la dirigen, creamos series con fuente que el sector reconoce y publicamos con tu aprobación.',
    titulo: ['Que la industria te conozca', 'antes de la reunión'],
    lead: 'Ordenamos el LinkedIn de tu empresa y de quienes la dirigen, creamos series que el sector reconoce y publicamos con tu aprobación.',
    foto: 'directiva-farmaceutica-en-su-oficina',
    necesidad: 3,
    referencias: [],
  }),
  pagina('automatizacion', 'automatizacion-de-contenido', {
    menu: 'Automatización',
    servicio: 'Automatización de contenido y sitios web de producto',
    seoTitulo: 'Automatización de contenido farmacéutico | Edvanta',
    descripcion: 'Automatizamos la búsqueda, la redacción y el diseño de tu contenido farmacéutico, y creamos el sitio web de tu producto. Tú revisas y apruebas.',
    titulo: ['De la fuente a la publicación, con', 'un solo clic tuyo'],
    lead: 'Automatizamos la búsqueda, la redacción y el diseño de tu contenido. Tú revisas y apruebas.',
    foto: 'pieza-por-aprobar-en-monitor',
    necesidad: 4,
    referencias: [],
  }),
];

export const paginaMarketing = (id) => PAGINAS_ESCUELA_MARKETING.find((p) => p.id === id);
/** La dirección de una página de la escuela, por su clave. */
export const rutaMarketing = (id) => paginaMarketing(id).ruta;

/* ── Fotos: [ancho, alto, ...anchos menores] ─────────────── */

const MEDIDAS = {
  'lanzamiento-en-pantalla-gigante': [2400, 1350, 1280, 800],
  'stand-de-congreso-medico': [2000, 1125, 1280, 800],
  'piezas-impresas-con-tu-marca': [2400, 1350, 1280, 800],
  'pieza-impresa-en-las-manos': [1000, 1250],
  'portatil-con-muestra': [1400, 933, 640],
  'pieza-por-aprobar-en-monitor': [1900, 1069, 1280, 800],
  'visita-medica-en-el-consultorio': [1900, 1069, 1280, 800],
  'directiva-farmaceutica-en-su-oficina': [1900, 1069, 1280, 800],
  'ensayo-de-visita-medica': [1800, 1012, 1280, 800],
  'infografia-glp1-cinco-companias': [900, 991],
  'infografia-laboratorios-que-producen-en-colombia': [900, 810],
  'infografia-empresas-farmaceuticas-en-colombia': [900, 900],
};

/** Lo que necesita un <img>. Las fotos de escena son 1200 × 800 y las de molécula, 360 × 360. */
export function fotoMarketing(nombre) {
  const [ancho, alto, ...menores] = MEDIDAS[nombre] || (nombre.startsWith('curso-') ? [360, 360] : [1200, 800, 640]);
  const src = `${FOTOS}/${nombre}.webp`;
  return {
    src,
    width: ancho,
    height: alto,
    ...(menores.length ? { srcSet: [...menores.map((m) => `${FOTOS}/${nombre}-${m}.webp ${m}w`), `${src} ${ancho}w`].join(', ') } : {}),
  };
}

/* ── Referencias en normas Vancouver ─────────────────────── */

export const REFERENCIAS_MARKETING = {
  villanueva: {
    texto: 'Villanueva P, Peiró S, Librero J, Pereiró I. Accuracy of pharmaceutical advertisements in medical journals. Lancet. 2003;361(9351):27-32.',
    doi: '10.1016/S0140-6736(03)12118-6',
  },
  sprint: {
    texto: 'SPRINT Research Group; Wright JT Jr, Williamson JD, Whelton PK, Snyder JK, Sink KM, et al. A randomized trial of intensive versus standard blood-pressure control. N Engl J Med. 2015;373(22):2103-16.',
    doi: '10.1056/NEJMoa1511939',
  },
  mintzes: {
    texto: 'Mintzes B, Lexchin J, Sutherland JM, Beaulieu MD, Wilkes MS, Durrieu G, et al. Pharmaceutical sales representatives and patient safety: a comparative prospective study of information quality in Canada, France and the United States. J Gen Intern Med. 2013;28(10):1368-75.',
    doi: '10.1007/s11606-013-2411-7',
  },
};
export const referenciasDe = (p) => p.referencias.map((k) => ({ ...REFERENCIAS_MARKETING[k], url: `https://doi.org/${REFERENCIAS_MARKETING[k].doi}` }));

/* ── Formulario de propuesta ─────────────────────────────── */

export const PROPUESTA = {
  titulo: 'Cuéntanos qué vas a lanzar',
  texto: 'Te respondemos con una propuesta escrita: alcance, entregables, cronograma y valor. No hay compromiso hasta que la revises.',
  necesidades: ['Lanzamiento o evento', 'Materiales', 'Curso para visitadores', 'LinkedIn', 'Landing y automatización', 'Concurso'],
  fechas: ['Aún no tengo fecha', 'En menos de un mes', 'En uno a tres meses', 'En más de tres meses'],
};

/** El mensaje de WhatsApp que arma el formulario. */
export function mensajeDePropuesta({ producto = '', empresa = '', necesidades = [], fecha = PROPUESTA.fechas[0] } = {}) {
  const de = empresa.trim() ? ` Escribo de ${empresa.trim()}.` : '';
  const que = necesidades.length
    ? `: ${necesidades.map((i) => PROPUESTA.necesidades[i].toLowerCase().replace('linkedin', 'LinkedIn')).join(', ')}`
    : '';
  const cuando = fecha === PROPUESTA.fechas[0] ? `${fecha}.` : `Lo necesito ${fecha.toLowerCase()}.`;
  return `Hola, Edvanta.${de} Quiero una propuesta para ${producto.trim() || 'mi producto'}${que}. ${cuando}`;
}

/* ── Escuela (portada) ───────────────────────────────────── */

export const SIN_RESPALDO = {
  total: 102,
  sin: 45,
  titulo: ['Casi la mitad de las afirmaciones citaba un estudio que', 'no decía eso'],
  texto: 'Un grupo de investigadores abrió las referencias de los anuncios de medicamentos en seis revistas médicas españolas. De 102 afirmaciones con fuente disponible, 45 no estaban respaldadas por el estudio que citaban.[1]',
  clave: 'La falla más frecuente: recomendar el medicamento a pacientes distintos de los que se estudiaron.',
};

export const FRASE_ANOTADA = {
  titulo: 'Primero leemos el estudio. Después escribimos la frase.',
  texto: 'Toca cada parte y mira qué la sostiene.',
  partes: [
    { t: 'En personas con riesgo cardiovascular alto y sin diabetes,', nota: 'A quién se estudió', dato: '9.361 personas con presión sistólica de 130 mm Hg o más y riesgo cardiovascular alto. Ninguna tenía diabetes.', regla: 'La frase nombra a la población y no se extiende a otros pacientes.' },
    { t: 'buscar una presión sistólica menor de 120 mm Hg, frente a menor de 140,', nota: 'Frente a qué', dato: 'Dos metas de tratamiento asignadas al azar. No se comparó un medicamento contra otro.', regla: 'Siempre decimos cuál fue el comparador.' },
    { t: 'redujo los eventos cardiovasculares de 2,19 % a 1,65 % por año.', nota: 'Cuánto cambió', dato: 'Hazard ratio de 0,75, con intervalo de confianza del 95 % entre 0,64 y 0,89.', regla: 'Damos primero el dato absoluto y después el relativo.' },
    { t: 'Hubo más hipotensión, síncope y lesión renal aguda.', nota: 'Qué riesgo trae', dato: 'Esos eventos adversos graves fueron más frecuentes con la meta menor de 120.', regla: 'El riesgo va en la misma pieza que el beneficio, con el mismo tamaño.' },
  ],
  mala: '«Baja la presión y salva vidas.»',
  porque: 'Esta es la frase que no publicamos. No dice a quién se estudió, frente a qué, cuánto cambió ni qué riesgo trae.',
};

export const RECORRIDO = {
  titulo: 'Un lanzamiento tiene un antes, un día y un después',
  pasos: [
    { pagina: 'lanzamientos', cuando: 'Antes', titulo: 'Planeación', texto: 'Público, permisos, mensajes con fuente y calendario.', ver: 'Ver lanzamientos', foto: 'equipo-planea-un-lanzamiento', alt: 'Equipo de marketing planea un lanzamiento frente a un calendario' },
    { pagina: 'materiales', cuando: 'Antes', titulo: 'Materiales', texto: 'Ficha, tríptico, revista, guía rápida y diálogo de visita.', ver: 'Ver materiales', foto: 'revision-de-pruebas-impresas', alt: 'Dos químicos farmacéuticos revisan pruebas impresas' },
    { pagina: 'visitadores', cuando: 'Antes', titulo: 'Visitadores médicos', texto: 'Un curso de tu producto y ensayo de la visita.', ver: 'Ver capacitación', foto: 'ensayo-de-visita-medica', alt: 'Dos visitadores ensayan una visita ante sus compañeros' },
    { pagina: 'lanzamientos', ancla: 'agenda', cuando: 'El día', titulo: 'El evento', texto: 'Lanzamiento, congreso, networking o concurso.', ver: 'Ver eventos', foto: 'registro-de-invitados', alt: 'Registro de invitados en la entrada de un lanzamiento' },
    { pagina: 'linkedin', cuando: 'Después', titulo: 'LinkedIn', texto: 'La conversación sigue con autoridad de marca.', ver: 'Ver LinkedIn', foto: 'encuentro-de-la-industria', alt: 'Profesionales de la industria conversan en un encuentro' },
    { pagina: 'automatizacion', cuando: 'Después', titulo: 'Contenido y automatización', texto: 'Video, landing y publicaciones que salen con tu aprobación.', ver: 'Ver automatización', foto: 'entrevista-en-video-a-un-medico', alt: 'Grabación de una entrevista a un médico' },
  ],
};

export const INSERTO = {
  titulo: 'Lee el inserto antes de contratarnos',
  texto: 'Un medicamento trae todo por escrito. Este servicio también.',
  marca: 'Edvanta Marketing',
  bajada: 'Servicio de comunicación farmacéutica basada en evidencia',
  partes: [
    { t: 'Composición', d: 'Una química farmacéutica que dirige y aprueba. Redacción científica, diseño, video, eventos e inteligencia artificial de primer nivel.' },
    { t: 'Indicaciones', d: 'Lanzamiento de medicamentos, cosméticos y suplementos. Congresos, visita médica, capacitación, LinkedIn de la empresa y educación a pacientes.' },
    { t: 'Mecanismo de acción', d: 'Buscamos la evidencia y damos prioridad a revisiones sistemáticas y ensayos clínicos de revistas de alto impacto. Cada hallazgo se convierte en una frase que dice a quién se estudió, frente a qué y con qué resultado.' },
    { t: 'Posología', d: 'Tres versiones por pieza. La primera trae estructura y fuentes. La segunda, diseño y revisión técnica. La tercera, los ajustes de tu equipo comercial.' },
    { t: 'Presentaciones', d: 'Impreso, digital, video, evento, curso y sitio web. Cada una con tu marca y para un lector definido.' },
    { t: 'Trazabilidad', d: 'Cada referencia lleva su DOI para abrirla. Cada uso de inteligencia artificial queda registrado: qué se pidió, qué respondió y quién lo revisó.' },
    { t: 'Contraindicaciones', d: 'No escribimos «el mejor», «el único» ni «sin efectos secundarios» si el estudio no lo demuestra.' },
    { t: 'Interacciones', d: 'Funciona mejor junto con tu dirección médica, tu área regulatoria y tu equipo comercial.' },
    { t: 'Advertencia', d: 'La aprobación final y el cumplimiento de la norma de publicidad son del titular del producto. Lo que se vende con fórmula médica se comunica solo a profesionales de la salud.', aviso: true },
  ],
  pie: 'Titular: Edvanta S.A.S., Colombia. Dirección académica: Karla Hernández, química farmacéutica.',
};

/** Los cinco cursos abiertos. La dirección es la de su página en el sitio. */
export const CURSOS_ESCUELA = {
  titulo: 'Una escuela, para que tu equipo también sepa hacerlo',
  texto: 'Cinco cursos abiertos, con doce clases cada uno.',
  items: [
    { ruta: '/curso-de-fundamentos-del-marketing-farmaceutico', titulo: 'Fundamentos del marketing farmacéutico', texto: 'Quién decide, quién paga, quién usa y cómo se arma un plan.', foto: 'estudio-de-mercado-de-droguerias', alt: 'Dos profesionales analizan un estudio de mercado de droguerías' },
    { ruta: '/curso-de-visita-medica-y-comunicacion-basada-en-evidencia', titulo: 'Visita médica y comunicación basada en evidencia', texto: 'Leer un ensayo, preparar la visita y responder objeciones.', foto: 'visitadora-conversa-con-una-doctora', alt: 'Una visitadora médica conversa con una doctora' },
    { ruta: '/curso-de-publicidad-y-promocion-etica-de-medicamentos', titulo: 'Publicidad y promoción ética de medicamentos', texto: 'Qué se puede anunciar, a quién y cómo se revisa una pieza.', foto: 'revision-regulatoria-de-un-anuncio', alt: 'Revisión regulatoria de un anuncio' },
    { ruta: '/curso-de-marketing-digital-farmaceutico', titulo: 'Marketing digital farmacéutico', texto: 'Contenido, redes, comunidades e inteligencia artificial.', foto: 'video-en-el-laboratorio', alt: 'Una química farmacéutica graba un video en el laboratorio' },
    { ruta: '/curso-de-marketing-en-droguerias-y-farmacias', titulo: 'Marketing en droguerías y farmacias', texto: 'Surtido, exhibición, precio y servicio en el mostrador.', foto: 'farmaceutica-organiza-un-estante', alt: 'Una farmacéutica organiza un estante' },
  ],
  moleculas: {
    titulo: 'Y nueve cursos por molécula para visitadores médicos',
    texto: 'Cuatro unidades: la enfermedad, la molécula, la evidencia y lo que se puede decir en la visita.',
    ver: 'Ver los cursos para visitadores',
  },
};

const molecula = (slug, nombre, para) => ({
  slug, nombre, para, ruta: `/curso-de-${slug}-para-visitadores-medicos`, foto: `curso-${slug}`,
});
/** Los nueve cursos por molécula, publicados en el aula. */
export const CURSOS_POR_MOLECULA = [
  molecula('liraglutida', 'Liraglutida', 'Diabetes tipo 2 y obesidad'),
  molecula('metoprolol', 'Metoprolol', 'Enfermedad cardiovascular'),
  molecula('vitamina-d', 'Vitamina D', 'Deficiencia de vitamina D'),
  molecula('dapoxetina', 'Dapoxetina', 'Eyaculación precoz'),
  molecula('lidocaina-en-parche', 'Lidocaína en parche', 'Dolor neuropático localizado'),
  molecula('bexaroteno', 'Bexaroteno', 'Linfoma cutáneo de células T'),
  molecula('pidotimod', 'Pidotimod', 'Infecciones respiratorias que se repiten'),
  molecula('interferon-alfa-2b-en-colirio', 'Interferón alfa-2b en colirio', 'Neoplasia de la superficie ocular'),
  molecula('cosmeticos', 'Cosméticos', 'Notificación sanitaria y claims'),
];

/* ── Lanzamientos y eventos ──────────────────────────────── */

/** Puntos del stand: x, y en porcentaje de la foto. */
export const STAND = [
  { t: 'Pared retroiluminada', d: 'Una sola idea que se lee desde el pasillo: tu marca y una pregunta clínica.', x: 30, y: 21.5 },
  { t: 'Anfitriones con guion', d: 'Saben qué responder, qué consultar y a quién remitir una pregunta médica.', x: 43.5, y: 47.5 },
  { t: 'Material con código', d: 'Cada impreso con su versión vigente y sus referencias.', x: 35.5, y: 67.5 },
  { t: 'Café y un minuto más', d: 'Un motivo sencillo para que la conversación no dure veinte segundos.', x: 31.5, y: 59 },
  { t: 'Registro con autorización', d: 'Escarapela y consentimiento de datos, para poder volver a hablar.', x: 70.5, y: 60.5 },
];

export const DECISIONES = {
  titulo: 'Antes del escenario hay seis decisiones',
  items: [
    { t: 'Quién puede estar en la sala', d: 'Si el producto se vende con fórmula médica, el evento es solo para profesionales de la salud.' },
    { t: 'Qué se puede mostrar', d: 'Registro sanitario, indicaciones aprobadas y empaque vigente, confirmados por tu área regulatoria.' },
    { t: 'Cuánto se invierte en cada frente', d: 'Lugar, montaje, piezas, personal, ponentes y transmisión.' },
    { t: 'Qué permisos pide el lugar', d: 'Espacio, sonido, grabación y tratamiento de datos personales.' },
    { t: 'Quién dice qué', d: 'Guion para ponentes, anfitriones y equipo comercial, con respuestas para las preguntas difíciles.' },
    { t: 'Qué cuenta como éxito', d: 'Asistentes, contactos con autorización, preguntas recibidas y visitas acordadas.' },
  ],
};

export const AGENDA = {
  titulo: 'Así corre la noche',
  texto: 'Agenda de ejemplo. Toca una hora.',
  items: [
    { hora: '5:30', t: 'Registro', foto: 'registro-de-invitados', alt: 'Registro de invitados en el hotel', d: 'Escarapela, autorización de datos y kit científico con las referencias completas.' },
    { hora: '6:15', t: 'Apertura', foto: 'agenda-apertura', alt: 'Presentación en el escenario ante el público', d: 'La gerencia de producto cuenta la necesidad médica que da origen al lanzamiento.' },
    { hora: '6:35', t: 'La evidencia', foto: 'agenda-evidencia', alt: 'Una expositora presenta junto a la pantalla', d: 'Un especialista explica el estudio principal: a quién incluyó, qué encontró y qué límites tiene.' },
    { hora: '7:15', t: 'Preguntas al panel', foto: 'consejo-asesor-de-medicos', alt: 'Panel de especialistas alrededor de una mesa', d: 'El panel responde. Lo que nadie sabe se anota y se contesta por escrito.' },
    { hora: '8:00', t: 'Networking', foto: 'encuentro-de-la-industria', alt: 'Invitados conversan en la terraza', d: 'Mesas por especialidad para que las conversaciones sigan sin tarima.' },
    { hora: '9:00', t: 'Cierre', foto: 'equipo-planea-un-lanzamiento', alt: 'El equipo revisa los resultados', d: 'Conteo de asistentes, contactos y preguntas. Con eso se escribe el informe y se reparten las visitas.' },
  ],
};

export const ENCUENTROS = [
  { t: 'Networking con un motivo para seguir hablando', d: 'Mesas por especialidad, invitados que se complementan y una pregunta clínica en cada mesa. Los contactos se guardan con autorización de datos y cada uno queda con un siguiente paso.', foto: 'encuentro-de-la-industria', alt: 'Tres profesionales intercambian tarjetas en un encuentro nocturno' },
  { t: 'Consejo asesor: escuchar antes de lanzar', d: 'Reunimos a especialistas para que discutan el producto, la evidencia y las dudas que van a tener sus colegas. Sales con un acta y con mensajes corregidos por quienes van a leerlos.', foto: 'consejo-asesor-de-medicos', alt: 'Consejo asesor de médicos alrededor de una mesa' },
];

/** El puntaje es el de src/data/edvanta/concurso.js. */
export const CONCURSOS = {
  titulo: 'Concursos farmacéuticos donde gana el mejor trabajo',
  texto: 'Un concurso de artículos o de proyectos pone a tu marca al lado de la investigación joven. Escribimos las bases, abrimos la convocatoria, armamos el jurado y llevamos a los finalistas al escenario.',
  reglas: ['El jurado lee con un código, sin ver los nombres.', 'Gana el puntaje más alto, nunca un sorteo.', 'Quien patrocina tiene presencia, pero no elige al ganador.'],
  ruta: '/concurso-de-articulos-cientificos',
  ver: 'Ver las bases del concurso de Edvanta',
  puntajeTitulo: 'Cómo se reparten los 100 puntos en el concurso de artículos de Edvanta',
  puntaje: [
    [20, 'Pregunta clara y útil para la práctica'],
    [25, 'Búsqueda y método que otro puede repetir'],
    [25, 'Análisis de la evidencia y sus límites'],
    [15, 'Aplicación al trabajo farmacéutico en Colombia'],
    [15, 'Redacción y citas en norma Vancouver'],
  ],
};

/* ── Materiales ──────────────────────────────────────────── */

export const LECTORES = {
  titulo: '¿Quién la va a leer?',
  encabezado: 'Qué debe encontrar',
  items: [
    { t: 'Médico especialista', pieza: 'Ficha comercial', busca: ['Diseño y población del estudio', 'Resultado con intervalo de confianza', 'Lugar frente a otros tratamientos', 'Seguridad y contraindicaciones'], extension: 'Portada y 4 páginas', d: 'Quiere ver el ensayo sin adornos: a quién incluyó, contra qué se comparó y qué tan grande fue el efecto en su especialidad.', color: '#1f666c' },
    { t: 'Médico general', pieza: 'Guía rápida', busca: ['Cuándo sospechar la enfermedad', 'Cuándo usar y cuándo remitir', 'Dosis y ajustes en una tabla', 'Señales de alarma'], extension: '2 páginas', d: 'Tiene pocos minutos por consulta. Necesita el contexto de la enfermedad y una decisión clara.', color: '#152d60' },
    { t: 'Químico farmacéutico', pieza: 'Ficha de manejo', busca: ['Presentación y conservación', 'Dispensación y técnica de uso', 'Interacciones', 'Cómo reportar un evento adverso'], extension: '1 página', d: 'Recibe, almacena y entrega el producto. Le sirve el dato técnico exacto y a la mano.', color: '#5d5491' },
    { t: 'Gerente de EPS o IPS', pieza: 'Presentación de acceso', busca: ['Carga de la enfermedad', 'A qué pacientes les sirve', 'Condiciones de uso en la red', 'Información para el comité'], extension: 'A la medida', d: 'Evalúa para muchos pacientes a la vez. Busca información para decidir y para gestionar.', color: '#24506f' },
    { t: 'Paciente', pieza: 'Guía en lenguaje claro', busca: ['Qué es su enfermedad', 'Cómo usar bien el tratamiento', 'Qué hacer si olvida una dosis', 'Cuándo pedir ayuda'], extension: 'Por enfermedad', d: 'Necesita entender y cumplir. Si el producto es de fórmula médica, la pieza educa y no promociona la marca.', color: '#a34a5e' },
    { t: 'Tu equipo comercial', pieza: 'Diálogo de visita', busca: ['Apertura y sondeo', 'Argumentos con su fuente', 'Objeciones y respuestas', 'Lo que no se puede decir'], extension: '11 páginas, uso interno', d: 'Lo estudia antes de salir y lo practica con un compañero. Nunca se deja en el consultorio.', color: '#7a5a1e' },
  ],
};

export const PESO_DE_LA_FUENTE = {
  titulo: 'El peso de la fuente decide el tamaño de la frase',
  texto: 'En un estudio sobre publicidad de medicamentos, el error más común fue extender el resultado a pacientes que nadie estudió.[1]',
  niveles: [
    { t: 'Revisión sistemática o metaanálisis', d: 'Sostiene una conclusión general, con su incertidumbre.' },
    { t: 'Ensayo clínico aleatorizado', d: 'Sostiene un efecto en la población que se estudió.' },
    { t: 'Cohorte, casos y controles', d: 'Sostiene una asociación. Nunca una causa.' },
    { t: 'Serie de casos', d: 'Sostiene una experiencia inicial, contada así.' },
    { t: 'Opinión o dato en archivo', d: 'No sostiene por sí sola una afirmación promocional.' },
  ],
};

export const VERSIONES = {
  titulo: 'Tres versiones antes de imprimir',
  items: [
    { v: 'V1', t: 'Estructura y fuentes', d: 'Textos, referencias y lista de imágenes. Lo que falta queda señalado como pendiente, no se rellena.' },
    { v: 'V2', t: 'Diseño y revisión técnica', d: 'La pieza diagramada pasa por quien valida la ciencia: cifras, imágenes y mecanismo de acción.' },
    { v: 'V3', t: 'Ajustes de tu equipo comercial', d: 'Un solo registro de cambios. Si un cambio toca una afirmación, vuelve a revisión técnica.' },
  ],
};

export const CATALOGO_DE_PIEZAS = {
  titulo: 'Todo lo que podemos producir',
  grupos: [
    { t: 'Para el médico', piezas: [['Ficha comercial', 'Portada y 4 páginas'], ['Revista de marca', '6 páginas'], ['Guía rápida para medicina general', '2 páginas'], ['Tríptico', '6 caras']] },
    { t: 'Para la farmacia y la institución', piezas: [['Ficha de manejo para químicos farmacéuticos', '1 página'], ['Presentación de acceso para EPS e IPS', 'A la medida'], ['Exhibidor, afiche y material de mostrador', 'Por punto de venta']] },
    { t: 'Para tu equipo', piezas: [['Diálogo de visita médica', '11 páginas'], ['Cartillas de capacitación', 'Por tema'], ['Monografía y presentación', 'Por producto']] },
    { t: 'Para el paciente', piezas: [['Infografías y guías en lenguaje claro', 'Por enfermedad'], ['Video animado', 'Con guion y voz']] },
  ],
  nota: 'Las extensiones son una referencia de piezas que ya hicimos. El alcance se define en la propuesta.',
};

/* ── Visitadores médicos ─────────────────────────────────── */

/** `v`: no (mal), me (a medias), si (bien). */
export const SIMULADOR = {
  titulo: 'Practica una visita',
  preguntas: [
    { q: '«Convénzame. ¿Por qué debería formularlo?»', r: [
      { t: '«Porque es el mejor del mercado y todos lo usan.»', v: 'no', titulo: 'Pierdes la conversación', d: '«El mejor» exige un estudio que lo demuestre. Sin él, el médico deja de escuchar.' },
      { t: '«Le comparto lo que dicen los estudios, también lo que no favorece al producto, y usted decide.»', v: 'si', titulo: 'Bien', d: 'Reconoces su criterio y abres con evidencia. Ahora sí puedes hablar del estudio.' },
      { t: '«¿Cuántas fórmulas me puede hacer este mes?»', v: 'no', titulo: 'Se acaba la visita', d: 'Pedir fórmulas rompe la confianza y te puede sacar de la norma.' },
    ] },
    { q: '«Me dicen que baja el riesgo 25 %. ¿Eso es mucho?»', r: [
      { t: '«Muchísimo, doctor. Los pacientes lo notan.»', v: 'no', titulo: 'No responde la pregunta', d: 'Una impresión no reemplaza un dato, y el médico te está pidiendo el dato.' },
      { t: '«25 %, tal como dice el estudio.»', v: 'me', titulo: 'Va por la mitad', d: 'Ese es el dato relativo. Falta decir a quién se estudió y cuánto es en términos absolutos.' },
      { t: '«En ese ensayo pasó de 2,19 % a 1,65 % por año, en personas de riesgo alto sin diabetes. Le dejo la referencia.»', v: 'si', titulo: 'Bien', d: 'Población, dato absoluto y fuente en una sola frase. La cifra es del ensayo SPRINT, referencia 2.' },
    ] },
    { q: '«A una paciente le dio una reacción y suspendió el tratamiento.»', r: [
      { t: '«Qué raro, a nadie más le ha pasado.»', v: 'no', titulo: 'Pierdes un reporte', d: 'Minimizar un evento adverso pone en riesgo a otros pacientes.' },
      { t: '«Seguro lo estaba tomando mal.»', v: 'no', titulo: 'Culpas a la paciente', d: 'No tienes la historia clínica, y opinar sobre ella no te corresponde.' },
      { t: '«Gracias por contármelo. ¿Me ayuda con los datos para reportarlo hoy a farmacovigilancia?»', v: 'si', titulo: 'Bien', d: 'Escuchas, registras y reportas el mismo día. Es lo primero que enseñamos.' },
    ] },
  ],
};

export const SEGURIDAD_MINIMA = {
  cifra: '1,7 %',
  titulo: 'de las presentaciones dio la información mínima de seguridad',
  texto: '255 médicos de Canadá, Francia y Estados Unidos registraron 1.692 presentaciones de medicamentos hechas por visitadores. Casi ninguna nombró al menos una indicación, un efecto grave, uno común y una contraindicación.[1]',
  clave: 'Ahí es donde un equipo bien formado se distingue.',
};

/** `{producto}` se cambia por el nombre que escribe la persona. */
export const CURSO_DE_PRODUCTO = {
  unidades: [
    { t: 'La enfermedad', clases: ['Por qué {producto} exige un visitador bien formado', 'La carga que ve el médico', 'Qué pasa en el cuerpo y dónde actúa el tratamiento'] },
    { t: 'La molécula', clases: ['Farmacología, de la molécula al efecto', 'Dosis y uso según la ficha técnica', 'Cómo se aplica y cómo se conserva'] },
    { t: 'Evidencia y seguridad', clases: ['El estudio principal, con sus límites', 'Los demás estudios, también los desfavorables', 'Contraindicaciones y farmacovigilancia'] },
    { t: 'Lo que se puede decir', clases: ['La norma y las indicaciones aprobadas', 'Preguntas frecuentes del médico', 'Proyecto final: tu plan de visita'] },
  ],
  nota: '12 clases, 6 horas y certificado con código de verificación, como los cursos que ya están abiertos.',
};

export const FORMATOS = {
  titulo: 'Una idea, cuatro formas de estudiarla',
  texto: 'El mismo tema cambia de formato según el momento: en casa, en la reunión, en el carro o en la sala de espera.',
  items: ['Clase', 'Diapositiva', 'Infografía', 'Cartilla'],
};

export const NUEVE_CURSOS = {
  titulo: 'Nueve cursos abiertos, uno por molécula',
  texto: 'La primera unidad es gratis con tu cuenta.',
};

export const PASOS_DE_LA_VISITA = {
  titulo: 'La visita en seis pasos',
  items: [
    { t: 'Prepararse', d: 'Un objetivo y la fuente que lo respalda.' },
    { t: 'Abrir', d: 'El motivo, y si es un buen momento.' },
    { t: 'Sondear', d: 'Escuchar la necesidad antes de elegir un argumento.' },
    { t: 'Presentar', d: 'Un dato pertinente, con su fuente y su alcance.' },
    { t: 'Resolver', d: 'Aclarar la objeción y reconocer los límites.' },
    { t: 'Cerrar', d: 'Resumir lo entendido y acordar qué sigue.' },
  ],
};

export const AULA_PRIVADA = {
  titulo: 'Para laboratorios: un aula privada con tu marca',
  texto: 'Tus cursos y tu material solo los ven las personas que inscribes. No aparecen en el catálogo ni en buscadores.',
  ruta: '/instituciones/visitadores-medicos',
  ver: 'Ver cómo funciona',
  items: [
    { t: 'Un curso por producto', d: 'Se escribe con tu ficha técnica y literatura reciente. Lo aprueba el titular antes de publicarse.' },
    { t: 'Material de visita en el celular', d: 'Cada pieza con su código y su versión vigente. Cuando cambia la ficha técnica, la anterior se retira.' },
    { t: 'Cada pieza dice por dónde puede circular', d: 'Mostrar en consulta, imprimir y dejar, o enviar por correo. Lo que la norma no permite aparece tachado.' },
    { t: 'Avance por persona y por curso', d: 'Quién terminó, quién va atrasado y qué certificados salieron, descargable para la dirección médica.' },
  ],
};

/* ── LinkedIn ────────────────────────────────────────────── */

export const CIFRAS_LINKEDIN = {
  items: [
    ['127.689', 'impresiones en una sola publicación'],
    ['97 a 99 %', 'de ese alcance vino de gente que no seguía el perfil'],
    ['92 a 162', 'seguidores nuevos por cada publicación destacada'],
  ],
  fuente: 'Perfil de un director general farmacéutico en Colombia. Estadísticas de LinkedIn, 8 de diciembre de 2026.',
};

export const CUAL_VIAJO_MAS = {
  titulo: '¿Cuál viajó más?',
  texto: 'Son resultados reales del mismo perfil. Elige antes de mirar.',
  preguntas: [
    { q: '¿Qué publicación llegó a más personas?', gana: 0, r: 'La comparación. La gente se detiene en lo que reconoce y le sirve; lo institucional se queda en casa.', o: [
      { t: 'Una comparación de cinco farmacéuticas', d: 'Con sus logos y la fase de cada molécula', n: '127.689 impresiones' },
      { t: 'Una publicación institucional', d: 'Sobre la operación y el servicio de la empresa', n: '814, la mediana' },
    ] },
    { q: '¿Texto con hashtags y pregunta final, o sin ellos?', gana: 1, r: 'Sin ellos. En este perfil, la fuente al final funcionó mejor que la pregunta de cierre.', o: [
      { t: 'Con hashtags o pregunta al final', d: 'Como suele recomendarse', n: '789, la mediana' },
      { t: 'Sin hashtags y sin pregunta', d: 'Termina con la fuente', n: '1.287, la mediana' },
    ] },
    { q: '¿Texto largo o texto corto?', gana: 0, r: 'El largo, cuando trae datos. La industria sí lee si hay algo que aprender.', o: [
      { t: '300 palabras o más', d: 'Análisis con datos', n: '3.702, la mediana' },
      { t: 'Todas las publicaciones', d: 'Sin importar su extensión', n: '955, la mediana' },
    ] },
  ],
};

export const ALCANCE_POR_FORMATO = {
  titulo: 'El formato cambia el alcance',
  texto: 'Mediana de impresiones por tipo de publicación, en tres semanas del mismo perfil. Hay dos o tres piezas por formato, así que sirve de guía y no de regla.',
  barras: [['Ranking con logos', '45.600', 100], ['Todas', '955', 2.1], ['Institucional', '814', 1.8], ['Documento PDF', '363', 0.8], ['Video', '345', 0.76]],
};

export const PIEZAS_LINKEDIN = {
  titulo: 'Así se ve el contenido',
  items: [
    { foto: 'infografia-glp1-cinco-companias', alt: 'Infografía GLP-1: 5 gigantes y sus próximas apuestas en obesidad', t: '127.689 impresiones', d: 'Comparativo de cinco compañías, con la fase de cada molécula y su fuente.' },
    { foto: 'infografia-laboratorios-que-producen-en-colombia', alt: 'Infografía: Top 5 laboratorios que producen en Colombia', t: '60.709 impresiones', d: 'Selección editorial de laboratorios con planta en el país.' },
    { foto: 'infografia-empresas-farmaceuticas-en-colombia', alt: 'Infografía: Top 10 empresas farmacéuticas en Colombia', t: 'Serie Colombia', d: 'El tema con más alcance del año: 27 % de las impresiones de sus 50 publicaciones más vistas.' },
  ],
  logosTitulo: 'Compañías que han sido tema de este contenido',
  logos: [
    ['lilly', 'Lilly', 191, 110], ['pfizer', 'Pfizer', 261, 110], ['roche', 'Roche', 209, 110], ['amgen', 'Amgen', 330, 86],
    ['sanofi', 'Sanofi', 330, 90], ['astrazeneca', 'AstraZeneca', 330, 83], ['abbvie', 'AbbVie', 330, 62], ['johnson-y-johnson', 'Johnson & Johnson', 330, 35],
    ['boehringer-ingelheim', 'Boehringer Ingelheim', 330, 101], ['tecnoquimicas', 'Tecnoquímicas', 122, 110], ['la-sante', 'La Santé', 330, 74], ['baxter', 'Baxter', 330, 60],
  ],
  aviso: 'Los logos pertenecen a sus dueños. Aparecen porque son tema de las publicaciones. No son clientes de Edvanta ni la avalan.',
};

export const PERFIL_LINKEDIN = {
  titulo: 'Primero, un perfil que se entiende en cinco segundos',
  ejemplo: 'Traemos tratamientos con registro sanitario a hospitales y clínicas de Colombia',
  items: [
    { t: 'Titular', d: 'Qué haces, para quién y dónde. Sin cargos en fila ni frases de misión.' },
    { t: 'Un botón que lleva a algún lado', d: 'Tu sitio, tu formulario o la landing de tu producto.' },
    { t: 'Acerca de', d: 'Escrito para quien compra, licencia o regula, con las palabras que busca.' },
    { t: 'Destacados', d: 'Las tres piezas que prueban tu autoridad.' },
  ],
};

export const CONSTANCIA = {
  titulo: 'Después, constancia',
  items: [
    { t: 'Líneas de contenido', d: 'Tres o cuatro temas que tu empresa puede defender con datos.' },
    { t: 'Series con nombre', d: 'El mismo formato cada semana, para que el lector lo espere.' },
    { t: 'Producción con fuente', d: 'Infografías, carruseles y textos con el origen de cada cifra.' },
    { t: 'Tu aprobación', d: 'Llega un correo con la pieza y un botón. Sin tu visto bueno, nada sale.' },
    { t: 'El equipo también publica', d: 'Perfiles de tus expertos, cada uno en su especialidad.' },
    { t: 'Medición', d: 'Alcance fuera de la red, seguidores y contactos. Lo que no funciona se cambia.' },
  ],
};

/* ── Automatización ──────────────────────────────────────── */

export const DEMOSTRACION = {
  titulo: 'Pruébalo',
  texto: 'Elige una fuente y aprueba la pieza. Es una demostración del recorrido.',
  fuentes: [
    { fuente: 'INVIMA', t: 'Una alerta sanitaria, explicada en una lámina', d: 'Qué lote, qué producto y qué debe hacer la farmacia hoy.', cita: 'alerta publicada por el INVIMA' },
    { fuente: 'FDA', t: 'Una aprobación nueva y para quién es', d: 'Molécula, indicación y población, sin adelantar su llegada a Colombia.', cita: 'comunicado de aprobación de la FDA' },
    { fuente: 'ClinicalTrials.gov', t: 'El ensayo que empieza a reclutar', d: 'Fase, enfermedad, países y desenlace principal en un solo vistazo.', cita: 'ficha del ensayo en ClinicalTrials.gov' },
    { fuente: 'PubMed', t: 'Un estudio en cinco datos', d: 'Pregunta, pacientes, comparador, resultado y límite.', cita: 'artículo original, con DOI' },
    { fuente: 'Orphanet', t: 'Una enfermedad rara que casi nadie nombra', d: 'Qué es, cómo se sospecha y dónde se confirma.', cita: 'ficha de la enfermedad en Orphanet' },
  ],
  revision: ['Cifras iguales a la fuente', 'Público según la condición de venta', 'Sin promesas ni superlativos'],
  publicada: 'Sale mañana a las 7:30 en LinkedIn e Instagram y queda anotada en tu registro.',
  enEspera: 'Espera tu aprobación.',
};

export const QUE_TRABAJA_POR_TI = {
  titulo: 'Lo que ponemos a trabajar por ti',
  items: [
    { t: 'Radar del sector', d: 'Alertas y registros del INVIMA, aprobaciones de la FDA, ensayos de ClinicalTrials.gov y enfermedades raras de Orphanet.' },
    { t: 'Contenido diario', d: 'Infografías y textos para LinkedIn e Instagram, con su fuente y revisión regulatoria.' },
    { t: 'Fechas de salud', d: 'El calendario de días mundiales y congresos, con la pieza lista antes de la fecha.' },
    { t: 'Captación de contactos', d: 'Formulario, entrega del recurso y correos de seguimiento, con baja incluida.' },
    { t: 'Videos de cursos', d: 'Guion, voz, imagen y montaje para capacitar a visitadores y educar a pacientes.' },
    { t: 'Registro e indicadores', d: 'Cada pieza queda en una hoja con su estado, su enlace y su resultado.' },
  ],
};

export const SITIO_DE_PRODUCTO = {
  texto: 'Ya hicimos sitios para ocho medicamentos. Cada uno parte de la ficha técnica y separa lo que ve un profesional de lo que ve el público.',
  items: ['Entrada para profesionales de la salud', 'Evidencia con referencias que se abren', 'Materiales con código y versión', 'Solicitud de información directa a tu equipo'],
};

export const IA_RESPONSABLE = {
  titulo: 'Inteligencia artificial con firma responsable',
  texto: 'Usamos modelos de primer nivel para buscar, ordenar y diseñar. Una persona del equipo abre cada fuente, corrige y firma. De cada uso queda un registro que puedes pedir en una auditoría.',
  tablaTitulo: 'Registro de uso, ejemplo',
  tabla: [
    ['Pieza', 'Ficha comercial, versión 2'],
    ['Qué se pidió', 'Resumir los resultados del estudio principal'],
    ['Con qué fuente', 'Artículo original, con DOI'],
    ['Qué se corrigió', 'Faltaba el intervalo de confianza'],
    ['Quién aprobó', 'Química farmacéutica a cargo'],
  ],
};

/* ── Datos estructurados: los mismos en la aplicación y en el HTML ── */

export function jsonLdDePagina(p, { escuela: ficha = {}, fecha } = {}) {
  const url = `${SITIO}${p.ruta}`;
  const escuela = paginaMarketing('escuela');
  const editor = { '@type': 'Organization', name: 'Edvanta', url: SITIO };
  const comun = { '@context': 'https://schema.org', description: p.descripcion, url, ...(fecha ? { dateModified: fecha } : {}) };
  const migas = [['Inicio', `${SITIO}/`], ['Escuelas', `${SITIO}/escuelas`], [ficha.corto || 'Marketing y Comunicación', `${SITIO}${escuela.ruta}`]];
  if (p !== escuela) migas.push([p.menu, url]);
  return [
    p === escuela
      ? { ...comun, '@type': 'CollectionPage', name: ficha.nombre || 'Escuela de Marketing y Comunicación Farmacéutica', publisher: editor }
      : { ...comun, '@type': 'Service', name: p.servicio, serviceType: p.servicio, provider: editor },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: migas.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
    },
  ];
}
