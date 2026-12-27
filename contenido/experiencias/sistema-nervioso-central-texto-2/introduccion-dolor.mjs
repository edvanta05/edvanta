/**
 * Fuentes abiertas el 27-dic-2026.
 *
 * Texto en PubMed Central: Mestdagh 2023 (revisión narrativa del manejo del dolor oncológico,
 * de donde salen la escalera de la OMS, su versión adaptada y el dato de dolor mal controlado)
 * y Sampaio-Cunha 2022 (revisión de hiperalgesia inducida por opioides). Fichas técnicas en
 * CIMA: Sevredol 10 mg comprimidos y Tramadol Normon 50 mg cápsulas.
 *
 * NO se abrieron: la clasificación original de la OMS ni la CIE-11; la escalera se cita a
 * través de la revisión que la reproduce.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Introducción a la unidad: fisiopatología del dolor y analgesia',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Empieza la unidad del dolor, que es la más larga y la que más vas a usar. Hoy vas a ver cómo se produce el dolor, por qué no todos los dolores responden a los mismos medicamentos y de dónde viene la famosa escalera analgésica. Con eso entenderás por qué a veces subir la dosis no sirve y hay que cambiar de estrategia.' },
  objetivo: 'El objetivo de esta clase es que distingas los tipos de dolor y relaciones cada uno con el tratamiento que le corresponde.',
  gancho: {
    titulo: 'Dos dolores que no se parecen',
    texto: 'Doña Soledad tiene 58 años y un dolor de rodilla que empeora al caminar. Con acetaminofén y reposo mejora bastante. En la misma sala está don Evaristo, con diabetes de veinte años: le arden los pies por la noche, siente corrientazos y dice que hasta la sábana le duele. Lleva un mes tomando el mismo acetaminofén, en dosis cada vez mayores, sin ningún alivio. Los dos dicen «me duele». Pero no es el mismo dolor, y por eso el mismo medicamento sirve en uno y falla en el otro.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/escalera-analgesica-de-la-oms.webp', ancho: 729, alto: 360,
      alt: 'Esquema de tres peldaños en verde, amarillo y rojo, con una flecha que indica avanzar si el dolor persiste o empeora.',
      pie: 'La escalera analgésica clásica, en inglés. El primer peldaño es un analgésico no opioide, el segundo suma un opioide débil y el tercero uno fuerte. La flecha de abajo dice: si el dolor persiste o empeora. Se diseñó para el dolor del cáncer y durante años se aplicó a todo.',
      credito: { fuente: 'Mestdagh F, Steyaert A, Lavand’homme P. Curr Oncol. 2023;30(7):6838–58, figura 1', url: 'https://doi.org/10.3390/curroncol30070500', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/escalera-analgesica-adaptada.webp', ancho: 728, alto: 357,
      alt: 'Esquema de cuatro peldaños con flechas en dos sentidos: una baja desde el dolor agudo y otra sube desde el dolor crónico.',
      pie: 'La versión actualizada que propone la misma revisión. Tiene un cuarto peldaño con tratamientos intervencionistas y, sobre todo, flechas en dos sentidos: en el dolor agudo intenso se empieza por lo más potente y se desciende; en el dolor crónico se asciende despacio. Ya no es una escalera de un solo sentido.',
      credito: { fuente: 'Mestdagh F, Steyaert A, Lavand’homme P. Curr Oncol. 2023;30(7):6838–58, figura 2', url: 'https://doi.org/10.3390/curroncol30070500', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Si el dolor es una señal de daño, ¿por qué hay dolores que siguen cuando la herida ya sanó?', respuesta: 'Porque el sistema que transmite el dolor puede quedar alterado. Entonces el dolor deja de ser un aviso y se vuelve la enfermedad.' },
    { pregunta: '¿Por qué un antiinflamatorio alivia un esguince y no una neuralgia?', respuesta: 'Porque actúan en puntos distintos. Si el problema es el nervio dañado, quitar la inflamación no cambia nada.' },
  ],
  objetivos: [
    'Describir cómo viaja la señal del dolor y dónde actúa cada grupo de analgésicos.',
    'Diferenciar el dolor nociceptivo, el neuropático y el nociplástico.',
    'Explicar para qué sirve la escalera analgésica y cuáles son sus límites.',
    'Reconocer cuándo subir la dosis no es la respuesta.',
  ],
  conceptos: [
    { icono: 'Zap', termino: 'Nocicepción', definicion: 'El proceso por el que un estímulo dañino se convierte en señal eléctrica y viaja al cerebro.' },
    { icono: 'Flame', termino: 'Dolor nociceptivo', definicion: 'El que nace de un daño en tejidos: un golpe, una herida, una artrosis.' },
    { icono: 'Activity', termino: 'Dolor neuropático', definicion: 'El que nace de una lesión o enfermedad del propio nervio. Arde, da corrientazos y no responde bien a los analgésicos comunes [1].' },
    { icono: 'Brain', termino: 'Dolor nociplástico', definicion: 'El que aparece sin daño claro, por un cambio en cómo el sistema nervioso procesa la señal [1].' },
    { icono: 'Layers', termino: 'Escalera analgésica', definicion: 'Esquema de la OMS que ordena los analgésicos por potencia, hoy usado en los dos sentidos [1].' },
  ],
  mapa: {
    centro: 'El dolor',
    ramas: [
      { titulo: 'Cómo viaja', icono: 'ArrowUpRight', nodos: ['Receptor en el tejido', 'Nervio periférico', 'Médula espinal', 'Cerebro'] },
      { titulo: 'Qué tipo es', icono: 'Tags', nodos: ['Nociceptivo', 'Neuropático', 'Nociplástico', 'Mixto'] },
      { titulo: 'Dónde actúan', icono: 'Target', nodos: ['AINE: en el tejido', 'Opioides: médula y cerebro', 'Antiepilépticos: el nervio', 'Antidepresivos: vías que frenan'] },
      { titulo: 'Qué decide', icono: 'Lightbulb', nodos: ['El tipo de dolor', 'Su intensidad', 'Cuánto lleva', 'Qué más tiene la persona'] },
    ],
  },
  secciones: [
    {
      titulo: 'El camino de una señal',
      parrafos: [
        'Imagina que te quemas un dedo. En la piel hay terminaciones nerviosas que responden al calor, a la presión fuerte y a las sustancias que libera un tejido dañado. Son los **nociceptores**.',
        'Esa señal sube por el nervio hasta la **médula espinal**, donde hay una primera estación. Allí la señal puede amplificarse o frenarse antes de seguir.',
        'Desde la médula viaja al **cerebro**, que hace tres cosas a la vez: la ubica, le pone intensidad y le pone emoción. Por eso el mismo estímulo duele distinto según el miedo, el cansancio o el ánimo.',
        'Conviene recordar que el dolor no se mide con un examen. No hay una cifra en sangre que diga cuánto duele. Lo único que tenemos es lo que la persona cuenta, y por eso la forma de preguntar importa tanto como el medicamento que se elija.',
        'Y hay un camino de regreso: el cerebro manda señales que apagan parcialmente la transmisión en la médula. Ese freno propio usa opioides que el cuerpo fabrica, y también serotonina y noradrenalina.',
        'Ese dibujo también explica los horarios. Un opioide de acción corta como la morfina en comprimidos se administra cada cuatro horas cuando el dolor es intenso, porque su efecto dura más o menos eso [2]. No es un capricho de la fórmula: es la farmacología del medicamento.',
        'Todo el curso cabe en ese dibujo. Los antiinflamatorios actúan sobre todo al principio, en el tejido. Los anestésicos locales cortan el cable. Los opioides trabajan en la médula y en el cerebro. Y los antidepresivos usados para el dolor refuerzan ese freno.',
      ],
    },
    {
      titulo: 'Tres dolores distintos',
      parrafos: [
        'No todos los dolores vienen del mismo sitio, y esa es la distinción más útil de toda la unidad.',
        'El **nociceptivo** es el clásico: hay un daño en el tejido y el sistema funciona bien. Una fractura, una quemadura, una artrosis. Duele donde está el problema, cede con reposo y responde a antiinflamatorios y a opioides.',
        'El **neuropático** nace de un nervio enfermo o lesionado. Arde, da corrientazos, hormiguea; puede doler el roce de la ropa. Aparece en la diabetes, tras un herpes zóster, por una hernia discal o tras una cirugía. Responde mal a los analgésicos comunes, y el tratamiento se apoya en antiepilépticos y antidepresivos.',
        'El **nociplástico** es el más difícil de aceptar para la gente: hay dolor real y no hay daño que lo explique. El sistema nervioso quedó procesando mal la señal. La fibromialgia es el ejemplo típico [1].',
        'Muchos dolores son **mixtos**. En el cáncer, por ejemplo, hay daño de tejidos, compresión de nervios y a veces un componente nociplástico, y la revisión del tema insiste en que el componente neuropático se pasa por alto con frecuencia [1].',
        'Aquí está la respuesta a don Evaristo: su dolor es neuropático. Subir el acetaminofén no funciona porque ese medicamento no actúa donde está su problema.',
      ],
    },
    {
      titulo: 'La escalera y lo que le pasó',
      parrafos: [
        'La **escalera analgésica** de la OMS nació en los años ochenta para el dolor del cáncer, y es la imagen que abre esta clase.',
        'Son tres peldaños. El primero, analgésicos no opioides. El segundo, un opioide débil sumado al anterior. El tercero, un opioide fuerte. En cada peldaño caben **adyuvantes**, que son medicamentos no analgésicos que ayudan en ciertos dolores, como los antiepilépticos o los antidepresivos [1].',
        'Hizo un bien enorme: ordenó el tratamiento y, sobre todo, legitimó el uso de morfina en el dolor del cáncer cuando eso era casi tabú.',
        'Pero tiene límites. Se aplicó a dolores para los que no fue diseñada, como el dolor crónico no oncológico. Y su lógica de un solo sentido, subir peldaños, empuja a escalar dosis incluso cuando el problema no es la potencia.',
        'Por eso hoy se propone la versión de la segunda imagen: un cuarto peldaño con procedimientos y **flechas en dos sentidos** [1]. En un dolor agudo intenso se empieza por el escalón más alto y se desciende. En el dolor crónico se sube con cuidado. Y en todo momento se trabaja también con lo no farmacológico.',
      ],
    },
    {
      titulo: 'Cuando subir la dosis no es la respuesta',
      parrafos: [
        'Esta es la idea que cambia conductas. Si el dolor no cede, el reflejo es aumentar. A veces es correcto. Muchas veces no.',
        'Si el dolor es **neuropático** y se está tratando con un analgésico común, subir la dosis solo suma efectos adversos [1].',
        'Si hay un componente **nociplástico**, el tratamiento pasa por otras cosas: ejercicio, sueño, abordaje psicológico. Más medicamento no mejora el procesamiento alterado.',
        'Hay otra trampa frecuente: el **tramadol**. Se usa como si fuera un analgésico suave, y su ficha advierte que puede provocar convulsiones incluso a dosis recomendadas, y más si se superan los 400 miligramos al día [3]. No es un acetaminofén con más fuerza.',
        'Y hay una posibilidad incómoda: que el dolor empeore **por el propio opioide**. Se llama hiperalgesia inducida por opioides y hoy se entiende como un efecto paradójico real, en el que la misma señalización del receptor mu puede volverse pronociceptiva [4]. Es difícil de distinguir de la tolerancia, y de eso trata una clase entera de esta unidad.',
        'En el dolor oncológico, además, entre el 10 y el 20 por ciento de las personas tienen dolor que no responde bien pese a tratamiento estándar [1]. Para ellos existe la rotación de opioides y los procedimientos del cuarto peldaño.',
        'Así que ante un dolor que no cede, la primera pregunta no es cuánto subo. Es **qué tipo de dolor es y si estoy usando el medicamento correcto**.',
      ],
    },
    {
      titulo: 'Qué haces tú con esto',
      parrafos: [
        'Cuatro cosas concretas, que se repetirán durante toda la unidad.',
        'Antes de la lista, una advertencia sobre el lenguaje. Mucha gente llega pidiendo «algo más fuerte», y esa palabra orienta mal la conversación. Más fuerte no significa mejor: significa otro grupo de medicamentos, con otros riesgos. Lo que hace falta casi siempre es precisión, no potencia.',
        '**Preguntar cómo duele, no solo cuánto.** Si arde, da corrientazos, hormiguea o duele el roce de la ropa, hay un componente neuropático. Esa sola pregunta cambia el tratamiento.',
        '**Revisar si el medicamento corresponde.** Un acetaminofén para una neuralgia es un tratamiento mal dirigido, por más que la dosis sea correcta.',
        '**Vigilar la escalada silenciosa.** Cuando alguien lleva meses subiendo dosis de cualquier analgésico, hay que decirlo. Vale tanto para los opioides como para los antiinflamatorios, que tienen su propio techo de daño.',
        '**Explicar las expectativas.** Un dolor crónico rara vez desaparece del todo. La meta realista es dolor tolerable y vida funcional, y decirlo desde el comienzo evita escaladas inútiles [1].',
        'Volvamos a la sala. A doña Soledad le confirmas que su tratamiento apunta bien y le sumas lo que no es medicamento: fortalecer el músculo, bajar la carga de la rodilla. A don Evaristo le haces las preguntas que nadie le ha hecho, y al oír «arde» y «corrientazos» le explicas que su dolor es de otro tipo. No le ofreces otra tableta: le dices que hay tratamientos que sí actúan sobre el nervio y que eso lo decide su médico, con esa información en la mano.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Tres tipos de dolor',
      alt: 'El nociceptivo viene de un daño en el tejido, el neuropático de un nervio enfermo y el nociplástico de un procesamiento alterado.',
      columnas: ['Tipo', 'De dónde viene', 'Cómo lo describe la persona', 'Qué suele funcionar'],
      filas: [
        ['**Nociceptivo**', 'Daño en tejidos', 'Punzante, sordo, localizado; empeora al mover', 'Antiinflamatorios, acetaminofén, opioides'],
        ['**Neuropático**', 'Nervio lesionado o enfermo', '**Arde, da corrientazos, hormiguea**; duele el roce', 'Antiepilépticos y antidepresivos; opioides, con límites [1]'],
        ['**Nociplástico**', 'Procesamiento alterado, sin daño claro', 'Difuso, cambiante, con cansancio y mal sueño', 'Ejercicio, sueño, abordaje psicológico; pocos medicamentos [1]'],
        ['Mixto', 'Varias cosas a la vez', 'Mezcla de las anteriores', 'Combinación; es lo habitual en el cáncer [1]'],
      ],
      fuente: 'revisión del manejo del dolor oncológico, 2023 [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Si arde o da corrientazos, pregunta más',
      texto: 'Esas dos palabras apuntan a dolor neuropático. Un analgésico común no va a resolverlo, y subir la dosis solo agrega efectos adversos. Vale la pena que llegue a la consulta con esa descripción.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Dónde actúa cada grupo',
      alt: 'Los antiinflamatorios actúan en el tejido, los anestésicos locales en el nervio, los opioides en médula y cerebro y los antidepresivos en el freno descendente.',
      columnas: ['Grupo', 'Dónde actúa', 'En qué dolor encaja mejor'],
      filas: [
        ['Antiinflamatorios', 'En el tejido inflamado', 'Nociceptivo con inflamación'],
        ['Acetaminofén', 'Sobre todo central; el mecanismo no está del todo claro', 'Nociceptivo leve a moderado'],
        ['Anestésicos locales', 'En el nervio, bloqueando el paso de la señal', 'Dolor localizado y procedimientos'],
        ['**Opioides**', 'Médula espinal y cerebro', 'Nociceptivo moderado a intenso; dolor oncológico'],
        ['Antiepilépticos', 'Canales del nervio hiperexcitable', '**Neuropático**'],
        ['Antidepresivos duales', 'Refuerzan el freno que viene del cerebro', '**Neuropático** y algunos crónicos'],
      ],
      fuente: 'elaborado para la clase, con el marco de la revisión de 2023 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Un dolor que no cede',
      alt: 'Se pregunta cómo duele, se revisa si el medicamento corresponde al tipo de dolor y solo después se habla de dosis.',
      preguntas: [
        { pregunta: '¿Arde, da corrientazos, hormiguea o duele el roce de la ropa?', respuestas: [
          { cuando: 'Sí', hacer: 'Hay componente neuropático: avisarlo, porque cambia el tratamiento [1].', tono: 'alerta' },
          { cuando: 'No', hacer: 'Revisar si el analgésico y la dosis corresponden.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Lleva meses subiendo la dosis sin mejorar?', respuestas: [
          { cuando: 'Sí', hacer: 'Plantear al médico que el problema puede no ser la potencia.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Verificar cómo lo está tomando y si hay horarios fijos.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Tiene expectativas realistas y algo más allá del medicamento?', respuestas: [
          { cuando: 'No', hacer: 'Hablar de metas y de lo no farmacológico.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Entregar y acordar cuándo se revisa el resultado.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con la revisión de 2023 [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un hombre con diabetes dice que le arden los pies de noche y que le duele hasta la sábana. ¿Qué tipo de dolor es?',
      opciones: [
        { texto: 'Nociceptivo, por el daño en la piel de los pies.', correcta: false, retro: 'No hay un daño de tejido que lo explique; lo que está alterado es el nervio.' },
        { texto: 'Neuropático, por daño en los nervios.', correcta: true, retro: 'El ardor, los corrientazos y el dolor al roce son típicos del dolor neuropático [1].' },
        { texto: 'Nociplástico, porque no hay causa visible.', correcta: false, retro: 'Sí hay causa: la neuropatía diabética. El nociplástico es el que no tiene daño identificable.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Alguien con dolor crónico lleva seis meses subiendo la dosis de su analgésico sin mejorar. ¿Cuál es la mejor conducta?',
      opciones: [
        { texto: 'Subir una vez más y evaluar en un mes.', correcta: false, retro: 'Seis meses de escalada sin respuesta indican que el problema no es la dosis.' },
        { texto: 'Replantear el tipo de dolor y el tratamiento con su médico.', correcta: true, retro: 'La escalada sin respuesta obliga a revisar el diagnóstico del dolor [1].' },
        { texto: 'Suspender todo de inmediato para «limpiar» el organismo.', correcta: false, retro: 'Suspender de golpe, sobre todo un opioide, causa síntomas de retirada y deja el dolor sin control.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Mira un opioide por dentro', texto: 'Cómo actúa el tramadol, qué vigilar y qué explicar al entregarlo.', boton: 'Consultar la ficha', ruta: '/vademecum/tramadol' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de farmacología general, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'Tres preguntas en el mostrador',
    enunciado: 'Una mujer de 64 años pide «algo más fuerte» para un dolor de espalda que lleva cuatro meses. Ya toma ibuprofeno casi a diario y a veces acetaminofén. Tienes cinco minutos.',
    pasos: [
      { titulo: 'Pregunta cómo duele', accion: 'Le preguntas si arde, si da corrientazos o si baja por la pierna.', porque: 'Separa el dolor nociceptivo del neuropático y cambia el tratamiento [1].' },
      { titulo: 'Pregunta desde cuándo y qué ha cambiado', accion: 'Cuatro meses ya es dolor persistente, no agudo.', porque: 'El enfoque y las metas son distintos en el dolor crónico [1].' },
      { titulo: 'Revisa lo que ya toma', accion: 'Anotas ibuprofeno casi a diario y acetaminofén sin horario fijo.', porque: 'El antiinflamatorio diario tiene su propio techo de riesgo digestivo y renal.' },
      { titulo: 'No ofrezcas potencia, ofrece dirección', accion: 'Le explicas que «más fuerte» no siempre es mejor y que hay que precisar qué tipo de dolor tiene.', porque: 'Subir peldaños sin diagnóstico es el error que la escalera clásica facilitó [1].' },
      { titulo: 'Deja una tarea concreta', accion: 'Le pides que anote dos días cómo es el dolor y cuándo aparece, y que lo lleve a la consulta.', porque: 'Esa hoja vale más que una descripción improvisada en cinco minutos de cita.' },
    ],
    conclusion: 'No se llevó un medicamento nuevo. Se llevó la información que puede cambiar su tratamiento en la próxima consulta.',
  },
  practica: {
    titulo: 'Dolor después del herpes', objetivo: [4,2],
    enunciado: 'Don Rigoberto, de 71 años, tuvo un herpes zóster en el tórax hace tres meses. Las lesiones ya sanaron, pero sigue con ardor y punzadas en esa zona, y no tolera que la camisa le roce. Toma acetaminofén cada ocho horas sin alivio.',
    preguntas: ['¿Qué tipo de dolor tiene?', '¿Por qué el acetaminofén no le sirve?', '¿Qué haces?'],
    pistas: ['La piel ya sanó.', 'Piensa dónde actúa cada grupo.', 'Hay un dato que debe llegar a la consulta.'],
    solucion: [
      '**Neuropático.** Es una neuralgia posherpética: el virus dañó el nervio y el dolor persiste aunque la piel haya sanado [1].',
      '**Porque actúa en otro punto.** El acetaminofén no modifica la hiperexcitabilidad del nervio dañado, así que subir la dosis solo agrega riesgo [1].',
      '**Lo remites con la descripción escrita**: ardor, punzadas y dolor al roce de la ropa desde hace tres meses. Le explicas que hay tratamientos dirigidos al nervio y que esa decisión es del médico. No le vendes otro analgésico.',
    ],
  },
  caso: {
    titulo: 'Dolor oncológico mal controlado', objetivo: [2,3],
    contexto: 'Una mujer con cáncer de mama y metástasis en huesos toma un opioide fuerte a dosis altas. Su dolor sigue en 7 de 10 y describe, además, corrientazos que bajan por el brazo. El familiar pide que «le suban la dosis otra vez».',
    pregunta: '¿Qué planteas?',
    opciones: [
      { texto: 'Subir otra vez la dosis del opioide, dado que el dolor sigue estando alto.', correcta: false, retro: 'Los corrientazos apuntan a un componente neuropático, que responde mal al aumento de opioide [1].' },
      { texto: 'Señalar el componente neuropático y plantear un adyuvante.', correcta: true, retro: 'El componente neuropático se pasa por alto con frecuencia, y existen la rotación y los adyuvantes [1].' },
      { texto: 'Suspender el opioide y empezar de cero con antiinflamatorios.', correcta: false, retro: 'Dejaría el dolor sin control y provocaría síntomas de retirada.' },
      { texto: 'Explicar que ese nivel de dolor es inevitable en el cáncer.', correcta: false, retro: 'No lo es. Entre el 10 y el 20 por ciento tiene dolor refractario, y para eso hay estrategias [1].' },
    ],
  },
  errores: [
    { error: 'Preguntar solo cuánto duele, del uno al diez.', correccion: 'Cómo duele define el tipo de dolor y el tratamiento [1].' },
    { error: 'Aplicar la escalera a cualquier dolor y siempre en ascenso.', correccion: 'Hoy se usa en los dos sentidos y con un cuarto peldaño [1].' },
    { error: 'Tratar un dolor neuropático con analgésicos comunes.', correccion: 'Responden mal; el tratamiento son antiepilépticos y antidepresivos [1].' },
    { error: 'Ignorar la escalada lenta de antiinflamatorios.', correccion: 'También tienen techo: riesgo digestivo, renal y cardiovascular.' },
    { error: 'Prometer que el dolor crónico va a desaparecer.', correccion: 'La meta realista es dolor tolerable y vida funcional.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Dónde actúan los antiinflamatorios y dónde los opioides?', respuesta: 'Los antiinflamatorios sobre todo en el tejido; los opioides en la médula espinal y el cerebro.' },
    { objetivo: 1, pregunta: '¿Qué es el freno descendente?', respuesta: 'Señales que bajan del cerebro y reducen la transmisión del dolor en la médula.' },
    { objetivo: 2, pregunta: '¿Cómo se describe el dolor neuropático?', respuesta: 'Arde, da corrientazos, hormiguea y puede doler el roce de la ropa.' },
    { objetivo: 2, pregunta: '¿Qué caracteriza al dolor nociplástico?', respuesta: 'Dolor real sin daño que lo explique, por un procesamiento alterado de la señal.' },
    { objetivo: 3, pregunta: '¿Qué cambió en la versión actualizada de la escalera?', respuesta: 'Un cuarto peldaño con procedimientos y el uso en los dos sentidos, según el tipo de dolor.' },
    { objetivo: 4, pregunta: 'Menciona dos situaciones en que subir la dosis no es la respuesta.', respuesta: 'Dolor neuropático tratado con analgésicos comunes y dolor con componente nociplástico.' },
  ],
  resumen: [
    'La señal del dolor va del tejido al nervio, a la médula y al cerebro, y hay un **freno que baja**.',
    'Hay **tres tipos**: nociceptivo, neuropático y nociplástico; y muchos dolores son mixtos.',
    'La **escalera** ordenó el tratamiento, pero hoy se usa en los dos sentidos y con un cuarto peldaño [1].',
    'Si el dolor no cede, la pregunta no es cuánto subir, sino **qué tipo de dolor es**.',
    'Tu aporte empieza por una pregunta: **cómo duele**, no solo cuánto.',
  ],
  referencias: [
{ cita: 'Mestdagh F, Steyaert A, Lavand’homme P. Cancer Pain Management: A Narrative Review of Current Concepts, Strategies, and Techniques. Curr Oncol. 2023;30(7):6838-58.', url: 'https://doi.org/10.3390/curroncol30070500' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Sevredol 10 mg comprimidos recubiertos con película [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/59656/FT_59656.html', url: 'https://cima.aemps.es/cima/dochtml/ft/59656/FT_59656.html' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Tramadol Normon 50 mg cápsulas duras EFG [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/63910/FT_63910.html', url: 'https://cima.aemps.es/cima/dochtml/ft/63910/FT_63910.html' },
    { cita: 'Sampaio-Cunha TJ, Martins I. Knowing the Enemy Is Halfway towards Victory: A Scoping Review on Opioid-Induced Hyperalgesia. J Clin Med. 2022;11(20):6161.', url: 'https://doi.org/10.3390/jcm11206161' },
  ],
  keywords: ['fisiopatología del dolor', 'dolor neuropático', 'dolor nociceptivo', 'dolor nociplástico', 'escalera analgésica de la OMS', 'analgesia', 'dolor crónico', 'dolor oncológico'],
};
