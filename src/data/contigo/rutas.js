/**
 * Las aulas de herramientas de Edvanta Contigo, una por ruta de
 * condición. La estructura y las reglas están en
 * aulas-de-herramientas.js; aquí vive el contenido de cada ruta.
 *
 * Salud tiroidea es la ruta abierta. Sus herramientas salen de las
 * barreras que la literatura describe para la adherencia a la hormona
 * tiroidea —el horario de la toma, el apoyo de la familia, lo que la
 * persona sabe y lo que teme— y no de lo que sería bonito tener. Las
 * que ya existen viven en Feliz Sin Tiroides (/fst-app) y aquí se
 * enlazan: no se duplica ninguna.
 *
 * Lo que dice cada herramienta sobre el medicamento viene de la ficha
 * técnica de la levotiroxina (CIMA/AEMPS) y de MedlinePlus. Ninguna
 * calcula una dosis ni interpreta un examen.
 *
 * TODO lo de esta ruta está en borrador hasta la revisión clínica de
 * Karla, y la página va en noindex.
 */

/** Las herramientas de salud tiroidea, por dimensión. */
const TIROIDES = [
  // ── El medicamento y el cuerpo ───────────────────────────
  {
    id: 'levotiroxina',
    dimension: 'bio',
    titulo: 'Mi toma diaria de levotiroxina',
    paraQue: 'Que la dosis que ya te formularon se tome todos los días a la misma hora.',
    comoSeUsa: 'Eliges tu hora y marcas la toma del día. La ficha del medicamento dice tomarla en ayunas, media hora antes del desayuno y con un poco de agua.',
    frecuencia: 'Diaria',
    senal: 'Tomas marcadas en la semana y cuántas cayeron en la hora que elegiste',
    estado: 'disponible',
    to: '/fst-app/levotiroxina',
  },
  {
    id: 'separaciones',
    dimension: 'bio',
    titulo: 'Reloj de hierro, calcio y café',
    paraQue: 'Que otro producto del mismo día no le quite efecto a tu dosis.',
    comoSeUsa: 'Registras tus suplementos y tus otros medicamentos, y ves cuáles conviene separar de la levotiroxina y por cuánto tiempo, según su ficha técnica.',
    frecuencia: 'Cuando empieces algo nuevo',
    senal: 'Separaciones en riesgo detectadas y reorganizadas',
    estado: 'parcial',
    to: '/fst-app/suplementos',
    falta: 'La línea de tiempo del día, con cada producto en su hora.',
  },
  {
    id: 'laboratorios',
    dimension: 'bio',
    titulo: 'Mi curva de TSH y T4',
    paraQue: 'Llegar a la consulta con tu historia completa, no con un papel suelto.',
    comoSeUsa: 'Registras fecha, valor y el rango que reportó tu laboratorio, y ves la tendencia. No te decimos si está bien o mal: eso lo lee tu médico.',
    frecuencia: 'Por examen',
    senal: 'Personas con al menos un control de TSH en el último año',
    estado: 'disponible',
    to: '/fst-app/laboratorios',
  },
  {
    id: 'sintomas',
    dimension: 'bio',
    titulo: 'Señales de que algo cambió',
    paraQue: 'Ponerle nombre a lo que el cuerpo avisa, para llevarlo a consulta a tiempo.',
    comoSeUsa: 'Una vez por semana marcas lo que sentiste. Si aparecen señales que conviene consultar pronto, te lo decimos y te mostramos qué hacer.',
    frecuencia: 'Semanal',
    senal: 'Semanas con registro, y avisos que terminaron en una cita',
    estado: 'parcial',
    to: '/fst-app/sintomas',
    falta: 'La lista específica de señales y el aviso de consultar.',
  },

  // ── Lo que la persona piensa y siente ────────────────────
  {
    id: 'preocupaciones',
    dimension: 'psico',
    titulo: 'Lo que me preocupa del medicamento',
    paraQue: 'Nombrar el miedo concreto para resolverlo con información verificada, no con rumores.',
    comoSeUsa: 'Eliges lo que te preocupa y recibes lo que dice la información oficial del medicamento sobre eso, más la pregunta que conviene llevar a tu consulta.',
    frecuencia: 'Al empezar y cuando aparezca una nueva',
    senal: 'Preocupaciones declaradas y cuántas quedaron resueltas',
    estado: 'en-preparacion',
  },
  {
    id: 'preguntas',
    dimension: 'psico',
    titulo: 'Mis preguntas sin miedo',
    paraQue: 'Escribir la duda cuando aparece, para no olvidarla ni quedarte con ella.',
    comoSeUsa: 'Anotas la pregunta apenas te surge y la llevas a la consulta o la dejas para el equipo de Edvanta.',
    frecuencia: 'Cuando aparezca',
    senal: 'Preguntas escritas y respondidas',
    estado: 'disponible',
    to: '/fst-app/preguntas',
  },
  {
    id: 'consulta',
    dimension: 'psico',
    titulo: 'Preparar mi consulta',
    paraQue: 'Llegar con lo que quieres lograr y salir sin sensación de que faltó algo.',
    comoSeUsa: 'Escribes tu objetivo, tus preguntas y lo que has notado. Lo llevas impreso o en el celular.',
    frecuencia: 'Antes de cada cita',
    senal: 'Consultas preparadas',
    estado: 'disponible',
    to: '/fst-app/consulta',
  },
  {
    id: 'olvidos',
    dimension: 'psico',
    titulo: 'Mapa de mis olvidos',
    paraQue: 'Descubrir cuándo y por qué se queda sin tomar la dosis, sin que nadie te califique.',
    comoSeUsa: 'Cuando pasa un día sin marcar, eliges en un toque qué pasó. Al mes ves tu patrón y una sola acción para intentar, la más fácil.',
    frecuencia: 'Cuando falte una toma',
    senal: 'Por qué no se tomó: olvido, no había medicamento, costo, efectos o decisión propia',
    estado: 'en-preparacion',
  },

  // ── Lo que rodea a la persona ────────────────────────────
  {
    id: 'citas',
    dimension: 'social',
    titulo: 'Mis citas y mis controles',
    paraQue: 'No perder una cita por no saber cuándo era.',
    comoSeUsa: 'Guardas la fecha, con quién es y qué quieres revisar ese día.',
    frecuencia: 'Cuando te la asignen',
    senal: 'Citas registradas y asistidas',
    estado: 'disponible',
    to: '/fst-app/citas',
  },
  {
    id: 'historia',
    dimension: 'social',
    titulo: 'Mi historia en una línea',
    paraQue: 'Contar tu caso completo cuando cambias de médico o de EPS.',
    comoSeUsa: 'Lo que vas registrando arma una línea de tiempo que puedes mostrar.',
    frecuencia: 'Se arma sola',
    senal: 'Historias con más de seis meses de registro',
    estado: 'disponible',
    to: '/fst-app/historia',
  },
  {
    id: 'entrega',
    dimension: 'social',
    titulo: 'Mi ruta de autorización y entrega',
    paraQue: 'Que el tratamiento no se interrumpa por un trámite.',
    comoSeUsa: 'Registras cuándo te formularon, cuándo autorizaron y cuándo te entregaron, y dejas constancia si la entrega llegó incompleta.',
    frecuencia: 'Por cada entrega',
    senal: 'Días entre la fórmula y la entrega, y entregas incompletas',
    estado: 'en-preparacion',
    // Lo que se le diga a la persona sobre trámites ante su EPS debe
    // verificarse con la norma colombiana vigente antes de publicarse.
    falta: 'Qué pedir y ante quién: pendiente de revisión normativa.',
  },
  {
    id: 'apoyo',
    dimension: 'social',
    titulo: 'Quién me acompaña y cómo',
    paraQue: 'Convertir el apoyo de la familia en dos tareas concretas, en vez de reclamos o silencio.',
    comoSeUsa: 'Eliges a alguien de confianza y acuerdan qué hace cada uno. Nada tuyo se comparte solo: eres tú quien se lo muestra.',
    frecuencia: 'Al inicio, y cada tres meses',
    senal: 'Personas con un acompañante declarado',
    estado: 'en-preparacion',
  },
];

/**
 * Cuándo consultar sin esperar, en salud tiroidea. Cada una con su
 * fuente: son de MedlinePlus y de la ficha técnica del medicamento.
 */
const ALARMAS_TIROIDES = [
  {
    texto: 'Dolor o molestia en el pecho, o el corazón acelerado. Llama a tu médico el mismo día.',
    fuente: 'MedlinePlus, Hipotiroidismo (rev. 19-ago-2026)',
    url: 'https://medlineplus.gov/spanish/ency/article/000353.htm',
  },
  {
    texto: 'Temblor en las manos, sudoración, ansiedad, palpitaciones o pérdida de peso que no te explicas. Cuéntaselo a tu médico antes de cambiar nada por tu cuenta.',
    fuente: 'MedlinePlus, Hipotiroidismo, sección Tratamiento',
    url: 'https://medlineplus.gov/spanish/ency/article/000353.htm',
  },
  {
    texto: 'Somnolencia muy marcada, confusión, sensación de frío extremo o respiración lenta: es una urgencia, ve al hospital.',
    fuente: 'MedlinePlus, Hipotiroidismo, complicaciones',
    url: 'https://medlineplus.gov/spanish/ency/article/000353.htm',
  },
  {
    texto: 'Si te operaron de la tiroides: hormigueo o adormecimiento en la cara, los labios o las manos. Llama a tu cirujano.',
    fuente: 'MedlinePlus, Alta tras extirpación de la tiroides (rev. 21-ene-2025)',
    url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000293.htm',
  },
  {
    texto: 'Si te operaron: sangrado por la herida, dolor que no cede, enrojecimiento, fiebre de 38 °C o más, o voz muy débil. Llama a tu cirujano.',
    fuente: 'MedlinePlus, Alta tras extirpación de la tiroides',
    url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000293.htm',
  },
  {
    texto: 'Si estás embarazada o crees que puedes estarlo, pide cita sin esperar: lo que necesitas puede cambiar desde las primeras semanas y el ajuste lo hace tu médico.',
    fuente: 'Ficha técnica de levotiroxina sódica, sección 4.6 (CIMA/AEMPS)',
    url: 'https://cima.aemps.es/cima/dochtml/ft/84754/FT_84754.html',
  },
  {
    texto: 'Si los síntomas empeoran, no mejoran con el tratamiento o aparecen síntomas nuevos.',
    fuente: 'MedlinePlus, Hipotiroidismo, cuándo contactar al médico',
    url: 'https://medlineplus.gov/spanish/ency/article/000353.htm',
  },
];

/** Una ruta sin aula propia todavía: se declara para no prometer de más. */
const enPreparacion = (slug, nombre, promesa) => ({
  slug,
  nombre,
  titulo: `Herramientas para ${nombre.toLowerCase()}`,
  promesa,
  estado: 'en-preparacion',
  herramientas: [],
  alarmas: [],
});

export const AULAS_DE_CUIDADO = [
  {
    slug: 'tiroides',
    nombre: 'Salud tiroidea',
    titulo: 'Tus herramientas para la tiroides',
    promesa: 'Hipotiroidismo, Hashimoto o vivir sin tiroides: lo que necesitas para sostener tu tratamiento, en un solo lugar.',
    estado: 'disponible',
    herramientas: TIROIDES,
    alarmas: ALARMAS_TIROIDES,
  },
  enPreparacion('diabetes', 'Diabetes', 'Para la insulina y los antidiabéticos orales, con el control que tu equipo te indique.'),
  enPreparacion('renal', 'Salud renal', 'Para quienes viven con enfermedad renal y para quienes los cuidan.'),
  enPreparacion('cardiovascular', 'Salud cardiovascular', 'Presión arterial, colesterol y los medicamentos del corazón.'),
  enPreparacion('respiratoria', 'Salud respiratoria', 'Asma y EPOC, con el uso correcto del inhalador.'),
  enPreparacion('oncologica', 'Apoyo oncológico', 'Para el tratamiento oncológico y para la familia que acompaña.'),
];

export const aulaPorSlug = (slug) => AULAS_DE_CUIDADO.find((a) => a.slug === slug) || null;
export const AULAS_ABIERTAS = AULAS_DE_CUIDADO.filter((a) => a.estado === 'disponible');
