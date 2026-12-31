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
    comoSeUsa: 'Escribes tu objetivo, tus preguntas y lo que has notado. Lo llevas impreso o en el celular. Lo que escribes se queda en tu dispositivo.',
    frecuencia: 'Antes de cada cita',
    senal: 'Consultas preparadas',
    estado: 'disponible',
    to: '/mi-cuidado/ruta/tiroides/consulta',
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
    texto: 'Dolor o presión en el pecho, sobre todo si se extiende al brazo, la mandíbula o la espalda, o viene con falta de aire, mareo o sudor: llama a la línea 123 o ve a urgencias.',
    fuente: 'MedlinePlus, Dolor torácico',
    url: 'https://medlineplus.gov/spanish/ency/article/003079.htm',
  },
  {
    texto: 'El corazón acelerado, o una molestia en el pecho que ya pasó. Llama a tu médico el mismo día.',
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


/**
 * Las herramientas de diabetes tipo 2 en adultos. Casi todas están en
 * preparación, y se dice: el espacio privado que existe hoy (/fst-app)
 * es de Feliz Sin Tiroides y no le sirve a una persona con diabetes.
 * La única que ya funciona es la de preparar la consulta, que vive en
 * el aula y sirve a cualquier ruta.
 */
const DIABETES = [
  // ── El medicamento y el cuerpo ───────────────────────────
  {
    id: 'tomas',
    dimension: 'bio',
    titulo: 'Mis tomas del día, una por una',
    paraQue: 'Que cada medicamento que ya te formularon quede tomado a su hora, incluida la inyección semanal si usas una.',
    comoSeUsa: 'Registras lo que te formularon y marcas cada toma del día. Si tomas metformina, su ficha técnica dice tomarla con las comidas o después de ellas; no cambiamos nada de lo que te indicaron.',
    frecuencia: 'Diaria, y semanal si tienes una inyección de ese ritmo',
    senal: 'Tomas marcadas sobre tomas programadas en la semana',
    estado: 'en-preparacion',
  },
  {
    id: 'glucometrias',
    dimension: 'bio',
    titulo: 'Mi registro de glucometrías, si te las indicaron',
    paraQue: 'Llevar a la consulta el registro ordenado de lo que tu médico te pidió medir, y no un papel suelto.',
    comoSeUsa: 'Solo se activa si tu médico te indicó medirte. Anotas fecha, hora, valor y si fue antes o después de comer. No te decimos si está alto o bajo: ese dato lo lee tu equipo de salud.',
    frecuencia: 'La que te haya indicado tu médico',
    senal: 'Personas con indicación de automonitoreo que llegan con su registro completo',
    estado: 'en-preparacion',
    falta: 'La pregunta que confirma que hay indicación médica, y el bloqueo cuando no la hay.',
  },
  {
    id: 'pies',
    dimension: 'bio',
    titulo: 'Mis pies, una mirada cada semana',
    paraQue: 'Darte cuenta a tiempo de una herida que no duele, porque el pie puede perder sensibilidad.',
    comoSeUsa: 'Una vez por semana te miras los pies, también entre los dedos y en la planta, y marcas lo que veas. Si aparece algo de la lista de consultar, te mostramos a quién llamar y qué contarle.',
    frecuencia: 'Semanal',
    senal: 'Semanas con revisión registrada, y avisos que terminaron en consulta',
    estado: 'en-preparacion',
  },
  {
    id: 'controles',
    dimension: 'bio',
    titulo: 'Mis controles del año, al día',
    paraQue: 'No dejar pasar los exámenes y las revisiones que tu equipo ya te programó.',
    comoSeUsa: 'Registras qué control te corresponde, cuándo fue el último y cuándo toca el siguiente, con el intervalo que te indicó tu médico. No ponemos periodicidades nuestras.',
    frecuencia: 'Cada vez que te hagan uno',
    senal: 'Personas con al menos un control registrado en el último año',
    estado: 'en-preparacion',
  },

  // ── Lo que la persona piensa y siente ────────────────────
  {
    id: 'insulina',
    dimension: 'psico',
    titulo: 'Lo que me preocupa de la insulina',
    paraQue: 'Ponerle nombre al miedo concreto —la aguja, el bajón de azúcar, sentir que fracasaste— para resolverlo con información verificada.',
    comoSeUsa: 'Eliges lo que te preocupa y recibes lo que dice la información oficial de tu medicamento, más la pregunta que conviene llevar a tu consulta. No te decimos si la insulina te conviene: esa decisión es de tu médico.',
    frecuencia: 'Cuando te la propongan, y cuando vuelva la duda',
    senal: 'Preocupaciones declaradas y cuántas se conversaron con el equipo',
    estado: 'en-preparacion',
  },
  {
    id: 'peso',
    dimension: 'psico',
    titulo: 'Mi peso, sin culpa ni castigo',
    paraQue: 'Separar el tratamiento de la vergüenza: tu peso es un dato de salud, no una nota de conducta.',
    comoSeUsa: 'Registras tu peso solo si quieres, y puedes pedir que no se muestre en gráficas. Aquí no hay metas de peso puestas por nosotros.',
    frecuencia: 'La que tú elijas, o nunca',
    senal: 'Personas que reportan sentirse juzgadas por su diabetes o su peso',
    estado: 'en-preparacion',
  },
  {
    id: 'olvidos',
    dimension: 'psico',
    titulo: 'Mapa de mis olvidos',
    paraQue: 'Descubrir cuándo y por qué se queda sin tomar una dosis, sin que nadie te califique.',
    comoSeUsa: 'Cuando pasa un día sin marcar, eliges en un toque qué pasó. Al mes ves tu patrón y una sola acción para intentar, la más fácil.',
    frecuencia: 'Cuando falte una toma',
    senal: 'Por qué no se tomó: olvido, no había medicamento, costo, malestar, viaje o decisión propia',
    estado: 'en-preparacion',
  },
  {
    id: 'consulta',
    dimension: 'psico',
    titulo: 'Preparar mi consulta de diabetes',
    paraQue: 'Llegar con lo que quieres lograr y salir sin la sensación de que faltó preguntar.',
    comoSeUsa: 'Escribes tu objetivo, tus preguntas y lo que has notado. Se queda en tu navegador y lo imprimes o lo muestras en el celular.',
    frecuencia: 'Antes de cada cita',
    senal: 'Consultas preparadas en la ruta',
    estado: 'disponible',
    to: '/mi-cuidado/ruta/diabetes/consulta',
  },

  // ── Lo que rodea a la persona ────────────────────────────
  {
    id: 'entrega',
    dimension: 'social',
    titulo: 'Mi ruta de autorización y entrega',
    paraQue: 'Que el tratamiento no se interrumpa por un trámite, y que quede constancia cuando la entrega llega incompleta.',
    comoSeUsa: 'Registras, por cada medicamento, cuándo te formularon, cuándo autorizaron y cuándo te entregaron, y marcas si te dieron menos de lo formulado.',
    frecuencia: 'Por cada entrega',
    senal: 'Días entre la fórmula y la entrega, y qué medicamentos se demoran más',
    estado: 'en-preparacion',
    falta: 'Qué pedir y ante quién: pendiente de revisión normativa.',
  },
  {
    id: 'costo',
    dimension: 'social',
    titulo: 'Lo que me cuesta el mes',
    paraQue: 'Ver si el costo es lo que está tumbando el tratamiento, y poder decirlo con datos en la consulta.',
    comoSeUsa: 'Marcas, sin escribir cifras si no quieres, cuándo dejaste de comprar o de reclamar algo por plata y qué fue. No publicamos precios ni te decimos dónde comprar.',
    frecuencia: 'Mensual',
    senal: 'Personas que dejaron de tomar algo por costo, y en qué momento del mes pasa',
    estado: 'en-preparacion',
  },
  {
    id: 'mesa',
    dimension: 'social',
    titulo: 'Comer en familia, sin dos menús',
    paraQue: 'Que tu alimentación no te deje comiendo aparte ni convierta cada comida en una discusión en la casa.',
    comoSeUsa: 'Acuerdas con quien cocina dos o tres cambios que ya hablaron con su nutricionista o su médico, y registras cuáles sostuvieron. Aquí no hay dietas ni listas de alimentos prohibidos.',
    frecuencia: 'Al inicio, y cada mes',
    senal: 'Hogares con acuerdos sostenidos a los 30 días',
    estado: 'en-preparacion',
  },
  {
    id: 'apoyo',
    dimension: 'social',
    titulo: 'Quién me acompaña y cómo',
    paraQue: 'Convertir el apoyo de la familia en dos tareas concretas, y dejar escrito qué hacer si te baja el azúcar.',
    comoSeUsa: 'Eliges a alguien de confianza y acuerdan qué hace cada uno. Si usas insulina o pastillas que pueden bajarte el azúcar, guardan ahí lo que tu médico les indicó hacer y a quién llamar.',
    frecuencia: 'Al inicio, y cada tres meses',
    senal: 'Personas con acompañante y con su plan escrito para una bajada de azúcar',
    estado: 'en-preparacion',
  },
];

/** Cuándo consultar sin esperar, en diabetes. Cada una con su fuente. */
const ALARMAS_DIABETES = [
  {
    texto: 'Temblor, sudor frío, mucha hambre, el corazón acelerado o pensamiento confuso, y no mejoras después de comer algo con azúcar: pide que alguien te lleve a urgencias, no manejes tú, o llama a la línea de emergencias.',
    fuente: 'MedlinePlus, Bajo nivel de azúcar en la sangre (rev. 25-ene-2026)',
    url: 'https://medlineplus.gov/spanish/ency/article/000386.htm',
  },
  {
    texto: 'Si una persona con diabetes pierde la lucidez o no se puede despertar, consigue ayuda médica inmediata: es una urgencia.',
    fuente: 'MedlinePlus, Bajo nivel de azúcar en la sangre',
    url: 'https://medlineplus.gov/spanish/ency/article/000386.htm',
  },
  {
    texto: 'Aliento con olor a frutas, náuseas y vómito, dificultad para respirar o que te cueste mantenerte despierto: ve a urgencias o llama a la línea de emergencias.',
    fuente: 'MedlinePlus, Cetoacidosis diabética (rev. 10-ene-2025)',
    url: 'https://medlineplus.gov/spanish/ency/article/000320.htm',
  },
  {
    texto: 'Sed y ganas de orinar que no paran, debilidad, boca y lengua muy secas, fiebre o confusión que empeora durante días: acude a urgencias.',
    fuente: 'MedlinePlus, Síndrome diabético hiperosmolar hiperglucémico (rev. 25-ene-2026)',
    url: 'https://medlineplus.gov/spanish/ency/article/000304.htm',
  },
  {
    texto: 'Si estás enfermo y tienes azúcar por encima de 240 mg/dL más de un día, vómito o diarrea por más de cuatro horas o fiebre de 37,7 °C o más: llama a tu médico, y si no te responde pronto ve a urgencias. Con dolor fuerte en el pecho o confusión, no esperes: llama a la línea 123 o ve a urgencias.',
    fuente: 'MedlinePlus, Cuando usted se enferma a causa de la diabetes (rev. 18-may-2026)',
    url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000079.htm',
  },
  {
    texto: 'En una herida del pie: enrojecimiento, calor o hinchazón alrededor, pus, mal olor, fiebre o escalofríos, o más dolor. Llama a tu médico, y también si la llaga se ve muy blanca, azul o negra.',
    fuente: 'MedlinePlus, Úlceras en los pies por diabetes (rev. 18-may-2026)',
    url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000077.htm',
  },
  {
    texto: 'Si tomas metformina y aparecen respiración agitada, dolor en el abdomen, calambres musculares, mucho cansancio o sensación de frío: busca atención médica inmediata. Su ficha técnica indica además interrumpirla; que esa decisión te la confirme tu médico o tu químico farmacéutico.',
    fuente: 'Ficha técnica de metformina, sección 4.4 (CIMA/AEMPS)',
    url: 'https://cima.aemps.es/cima/dochtml/ft/72222/FichaTecnica_72222.html',
  },
];

/** Lo que en esta ruta, además, ninguna herramienta puede hacer. */
const LIMITES_DIABETES = [
  'Aquí nunca vas a ver una dosis de insulina calculada. Ninguna herramienta suma, resta ni sugiere unidades, ni te dice cuánto ponerte según lo que comiste o lo que marcó el glucómetro.',
  'No interpretamos una glucometría. Te mostramos el número que anotaste y la hora, para que lo lleves a la consulta.',
  'No te damos una dieta. Aquí no hay planes de alimentación, conteo de carbohidratos ni listas de alimentos prohibidos: eso lo define tu nutricionista o tu médico.',
];

/** Dos indicadores que solo tienen sentido en esta ruta. */
const INDICADORES_DIABETES = [
  {
    id: 'continuidad-de-entrega',
    titulo: 'Continuidad de la entrega del tratamiento',
    texto: 'De las personas que registraron al menos una fórmula en el periodo, cuántas reportaron una interrupción de siete días o más por un trámite o por desabastecimiento. Es lo que informa la persona, no el registro de dispensación de la institución.',
    para: 'Mostrar cuántas interrupciones reales produce la cadena de entrega, no cuántas fórmulas se emitieron.',
  },
  {
    id: 'revision-de-pies',
    titulo: 'Revisión de pies sostenida',
    texto: 'De las personas que activaron la herramienta de pies, cuántas registraron al menos una revisión al mes durante tres meses seguidos. Es uso de la herramienta, no un examen del pie.',
    para: 'Ver si el hábito que más previene una complicación costosa se sostiene, y en qué mes se cae.',
  },
];

/** Lo que respalda lo específico de esta ruta. */
const EVIDENCIA_DIABETES = [
  {
    cita: 'Zoukh I, Abbara D, Allouch S, Owusu Y, Awaisu A. Impact of pharmacist interventions in reducing therapeutic inertia among people with diabetes in ambulatory and primary care settings: a systematic review and meta-analysis. Prim Care Diabetes. 2026;20(3):250-63.',
    url: 'https://doi.org/10.1016/j.pcd.2026.04.001',
    dice: 'Con acompañamiento del químico farmacéutico, el tratamiento se intensificó antes y la meta de control se alcanzó antes que con la atención habitual. Los autores califican la certeza de la evidencia de baja a moderada.',
  },
  {
    cita: 'Jiang H, Wang Z, Liu K, Yang D, Meng M, Li X, et al. Influencing factors of psychological insulin resistance among patients with type 2 diabetes: a systematic review and meta-analysis. J Diabetes Metab Disord. 2025;24(2):201.',
    url: 'https://doi.org/10.1007/s40200-025-01714-5',
    dice: 'El rechazo a empezar insulina es frecuente y pesa más donde faltó educación en diabetes. Por eso hay una herramienta dedicada a esa conversación.',
  },
  {
    cita: 'Akyirem S, Ekpor E, Namumbejja Abwoye D, Batten J, Nelson LE. Type 2 diabetes stigma and its association with clinical, psychological, and behavioral outcomes: a systematic review and meta-analysis. Diabetes Res Clin Pract. 2023;202:110774.',
    url: 'https://doi.org/10.1016/j.diabres.2023.110774',
    dice: 'El estigma acompaña peores desenlaces, aunque su relación con el autocuidado es débil. Sostiene el diseño sin culpa, sin prometer que quitarlo mejore la adherencia.',
  },
  {
    cita: 'Zou Y, Zhao S, Li G, Zhang C. The efficacy and frequency of self-monitoring of blood glucose in non-insulin-treated T2D patients: a systematic review and meta-analysis. J Gen Intern Med. 2023;38(3):755-64.',
    url: 'https://doi.org/10.1007/s11606-022-07864-z',
    dice: 'En quien no usa insulina, medirse la glucemia rinde poco y solo cuando es estructurado. Por eso esa herramienta se activa únicamente con indicación médica.',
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
  {
    slug: 'diabetes',
    nombre: 'Diabetes',
    titulo: 'Tus herramientas para la diabetes',
    promesa: 'Diabetes tipo 2 en adultos: metformina, otros antidiabéticos orales, inyecciones semanales e insulina cuando tu médico la indique.',
    estado: 'disponible',
    herramientas: DIABETES,
    alarmas: ALARMAS_DIABETES,
    limites: LIMITES_DIABETES,
    indicadores: INDICADORES_DIABETES,
    evidencia: EVIDENCIA_DIABETES,
  },
  enPreparacion('renal', 'Salud renal', 'Para quienes viven con enfermedad renal y para quienes los cuidan.'),
  enPreparacion('cardiovascular', 'Salud cardiovascular', 'Presión arterial, colesterol y los medicamentos del corazón.'),
  enPreparacion('respiratoria', 'Salud respiratoria', 'Asma y EPOC, con el uso correcto del inhalador.'),
  enPreparacion('oncologica', 'Apoyo oncológico', 'Para el tratamiento oncológico y para la familia que acompaña.'),
];

export const aulaPorSlug = (slug) => AULAS_DE_CUIDADO.find((a) => a.slug === slug) || null;
export const AULAS_ABIERTAS = AULAS_DE_CUIDADO.filter((a) => a.estado === 'disponible');
