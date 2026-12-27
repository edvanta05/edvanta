/**
 * Unidad 3, clase 2. Preguntar, escuchar y responder objeciones con evidencia.
 *
 * Fuentes leídas en esta tarea: Hermes-DeSantis y otros, 2021, encuesta a 511
 * profesionales de salud sobre qué información buscan, con su figura 2; Heck y
 * otros, 2022, consultas a un centro de información de medicamentos; Brassil y
 * otros, 2017, preguntas clínicas sin responder, con su figura 2; Domlyn y
 * otros, 2025, fases de la visita académica; Weiner y otros, 2024, cómo actúa
 * la visita educativa; Anthierens y otros, 2017, visitas académicas en
 * Bélgica; Tijdink y otros, 2019, y Buffel du Vaure y otros, 2014, efecto de
 * declarar el financiamiento en la lectura de un ensayo.
 *
 * Aguilar y el internista son personajes ficticios.
 */
import { HERMES, WEINER, DOMLYN, HECK, BRASSIL, ANTHIERENS, TIJDINK, BUFFEL } from './fuentes.mjs';

export default {
  titulo: 'Preguntar, escuchar y responder objeciones con evidencia',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase de la unidad 3 del Curso de Visita Médica y Comunicación Basada en Evidencia. Una objeción no es un ataque: es la pista más valiosa que te da un profesional. En esta clase vas a aprender a preguntar antes de responder, a escuchar la objeción completa y a contestarla con un dato y su fuente.',
  },
  objetivo: 'Al terminar vas a poder responder una objeción frecuente con una pregunta, un dato y una fuente.',
  gancho: {
    titulo: '«Ese estudio lo pagó su laboratorio»',
    texto: 'Aguilar es visitador médico en Montería. Le muestra a un internista el ensayo principal de su producto. El internista lo interrumpe: «Ese estudio lo pagó su laboratorio. Y además, ¿qué hago con mis pacientes que toman warfarina?». Aguilar tiene dos objeciones al frente y pocos minutos.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/preguntas-de-los-profesionales-sobre-medicamentos.webp', ancho: 678, alto: 332,
      credito: { fuente: 'Hermes-DeSantis ER, Hunter RT, Welch J, et al. J Med Internet Res. 2021;23(6):e25868, figura 2', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8386376/', licencia: 'CC BY 4.0' },
      alt: 'Barras agrupadas en inglés con el porcentaje de profesionales de salud de Estados Unidos que suele buscar cada tipo de información sobre medicamentos, por profesión.',
      pie: 'Cada grupo de barras es un tipo de pregunta: dosis y administración, dosing; interacciones, drug-drug interactions; eventos adversos, adverse events; guías clínicas, guidelines; la enfermedad y la clase de medicamento. Cada color es una profesión; la primera barra, médicos, MD/DO [1].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/autoridad-de-los-articulos-que-leen-los-medicos.webp', ancho: 760, alto: 410,
      credito: { fuente: 'Brassil E, Gunn B, Shenoy AM, et al. J Med Libr Assoc. 2017;105(1):4–11, figura 2', url: 'https://doi.org/10.5195/jmla.2017.101', licencia: 'CC BY 4.0' },
      alt: 'Barras en inglés con el número de clínicos que estuvo de acuerdo con la frase «considero la autoridad de los artículos que leo», de muy de acuerdo a muy en desacuerdo.',
      pie: 'Respuestas a la frase «considero la autoridad de los artículos que leo». De izquierda a derecha: muy de acuerdo, strongly agree; de acuerdo, agree; neutral; en desacuerdo, disagree; muy en desacuerdo. 194 de 259 clínicos dijeron estar de acuerdo o muy de acuerdo [5].',
    },
  ],
  activacion: [
    { pregunta: 'Cuando un médico te pone una objeción, ¿qué haces primero: responder o preguntar?', respuesta: 'En la visita académica, la fase de manejo de objeciones viene después de evaluar las necesidades: primero se entiende qué hay detrás de la duda y luego se responde.' },
  ],
  objetivos: [
    'Anticipar las preguntas más frecuentes de los profesionales sobre un medicamento.',
    'Usar preguntas para descubrir si una objeción es de conocimiento, de actitud o de hábito.',
    'Responder la objeción sobre el financiamiento de un estudio sin descalificarla.',
    'Construir una respuesta con una pregunta, un dato y una fuente.',
  ],
  conceptos: [
    { icono: 'Search', termino: 'Objeción', definicion: 'Duda o desacuerdo del profesional que revela una barrera de conocimiento, de actitud o de conducta frente a la evidencia [2].' },
    { icono: 'Hand', termino: 'Pregunta abierta', definicion: 'Pregunta que invita al profesional a explicar su práctica y sus razones, como parte de la evaluación de necesidades [3].' },
    { icono: 'Scale', termino: 'Incertidumbre', definicion: 'Lo que la evidencia aún no resuelve; hablar de ella promueve el pensamiento crítico y la reflexión [2].' },
    { icono: 'BookOpen', termino: 'Fuente', definicion: 'Origen verificable del dato: el estudio, la guía o la ficha técnica, con su autoría y su año.' },
  ],
  mapa: {
    centro: 'Objeciones con evidencia',
    ramas: [
      { titulo: 'Anticipar', icono: 'ClipboardList', nodos: ['Dosis', 'Interacciones', 'Seguridad'] },
      { titulo: 'Preguntar', icono: 'Hand', nodos: ['Conocimiento', 'Actitud', 'Hábito'] },
      { titulo: 'Escuchar', icono: 'Eye', nodos: ['Objeción completa', 'Experiencia del médico', 'Incertidumbre'] },
      { titulo: 'Responder', icono: 'CheckCircle2', nodos: ['Un dato', 'Una fuente', 'Un compromiso'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que preguntan los profesionales',
      parrafos: [
        'Muchas objeciones se pueden anticipar. Una encuesta a 511 profesionales de salud de Estados Unidos preguntó qué información buscan sobre los medicamentos [1]. Entre ellos había 202 médicos y 105 farmacéuticos [1]. El 88,5 % buscaba información a diario o varias veces por semana [1].',
        'Las preguntas más comunes fueron sobre dosis y administración, en el 83,8 %, e interacciones entre medicamentos, en el 76,1 % [1]. Siguieron los eventos adversos y la seguridad, con el 70,6 %, y las guías de práctica clínica, con el 66,9 % [1].',
        'La figura de portada muestra que el patrón se repite en médicos, farmacéuticos y enfermeras; no hubo diferencias significativas entre profesiones [1]. Quien prepara una visita sin respuestas sobre dosis, interacciones y seguridad llega desarmado.',
        'El mismo estudio encontró poco uso de los recursos de las empresas farmacéuticas [1]. Una barrera era el tiempo que tarda la empresa en responder una pregunta que el profesional hace por su cuenta [1]. Responder bien y a tiempo es una forma de ganar confianza. Entre quienes sí consultaban con frecuencia a un representante de ventas, la razón más mencionada fue que era fácil de contactar [1]. El chat del departamento de información médica casi no se usaba: solo el 3,7 % lo hacía con frecuencia [1].',
      ],
    },
    {
      titulo: 'Las dudas llegan como casos concretos',
      parrafos: [
        'Un centro de información de medicamentos en Alemania analizó 594 consultas de profesionales entre 2018 y 2022 [4]. El 82,8 % se refería a un paciente concreto [4]. Casi una de cada tres consultas, el 31,1 %, venía de internistas [4].',
        'Los temas más consultados fueron las reacciones adversas, en el 44,8 % de las consultas, y las indicaciones y contraindicaciones, en el 43,3 % [4]. Las interacciones farmacodinámicas aparecieron en el 34,3 % [4]. Las consultas sobre un paciente concreto se referían más a reacciones adversas e interacciones que las generales [4].',
        'Las preguntas clínicas son frecuentes. En otra encuesta, el 84 % de los clínicos encontraba preguntas al menos algunas veces por semana [5]. El 53 % decía que muchas preguntas surgían de los propios pacientes, y el tiempo era la principal barrera para no buscar la respuesta [5]. El 61 % decía que sus preguntas nacían de casos inusuales, y el 73 % de sus lecturas habituales [5]. La mayoría no tenía formación en búsqueda en bases de datos [5].',
        'Por eso la objeción del internista sobre la warfarina no es un obstáculo. Es una pregunta sobre pacientes reales que espera una respuesta precisa.',
      ],
    },
    {
      titulo: 'Preguntar antes de responder',
      parrafos: [
        'En la visita académica, el manejo de objeciones llega después de la evaluación de necesidades [3]. Antes de defender el producto, quien visita averigua qué hay detrás de la duda.',
        'Un análisis de cómo funciona la visita educativa describe tres tipos de barrera: de conocimiento, de actitud y de conducta [2]. La visita actúa sobre ellas al promover el pensamiento crítico y la reflexión sobre la evidencia y la práctica [2]. El mismo análisis recuerda la definición de la visita educativa: una persona entrenada, de fuera del lugar de trabajo, que se reúne con los profesionales donde trabajan para darles información [2].',
        'Cada barrera pide una respuesta distinta. Si falta un dato, se ofrece el dato. Si hay una actitud desfavorable, se exploran sus razones. Si el problema es la costumbre, se busca un paso pequeño y concreto.',
        'Según ese análisis, la discusión interactiva, incluido el diálogo sobre incertidumbres o controversias de la evidencia, lleva al profesional a pensar y reflexionar sobre su práctica [2]. Esa reflexión antecede a la intención de cambiar [2].',
      ],
    },
    {
      titulo: 'Escuchar la objeción completa',
      parrafos: [
        'En Bélgica, quienes hacían visitas académicas reconocían que la experiencia del médico es parte del proceso y no debe ignorarse ni contradecirse [6]. También le informaban de las incertidumbres y controversias en la interpretación de la evidencia [6]. Y respetaban como principio la libertad del médico para manejar a sus pacientes [6]. Pero sentían que les faltaba motivación, confianza y habilidad para animar al médico a cambiar [6].',
        'Los médicos generales veían esas visitas como una discusión significativa con alguien que les daba información objetiva e independiente [6]. En cambio, no veían la visita de la industria como una discusión entre pares, aunque valoraban que los mantuviera al día sobre medicamentos nuevos [6].',
        'Con la visita académica, los médicos aprendían a reflexionar de forma crítica sobre los mensajes de la industria [6]. Para un visitador comercial, eso significa que el médico ya llega con preguntas. Escucharlas completas es la única forma de responder lo que de verdad preguntó.',
      ],
    },
    {
      titulo: 'La objeción del financiamiento',
      parrafos: [
        '«Lo pagó su laboratorio» es una objeción legítima. Dos ensayos aleatorizados midieron cómo pesa el financiamiento en la lectura de un estudio.',
        'En Países Bajos, 395 psiquiatras evaluaron el resumen de un ensayo ficticio de un antipsicótico [7]. Declarar el financiamiento de la industria no cambió la credibilidad ni la relevancia clínica que le dieron [7]. En cambio, un resultado negativo les pareció más creíble que uno positivo [7]. Los autores creen que los psiquiatras podrían subestimar el peso del financiamiento [7]. También sugieren que la mayor credibilidad del resultado negativo refleja conciencia del sesgo de publicación [7].',
        'En Francia, 354 médicos generales leyeron resúmenes de ensayos financiados por la industria, con o sin la declaración del financiamiento y de los conflictos de interés [8]. Se usaron 75 resúmenes de ensayos publicados en 2010 [8]. No se encontró un efecto grande sobre su confianza en las conclusiones, aunque no se puede descartar uno menor [8].',
        'La lección para Aguilar no es ignorar la objeción. Es reconocerla y llevar la conversación al diseño del estudio: con qué se comparó, qué resultado se midió y en quiénes. Así se responde con datos y no con defensas. Esos temas ya los trabajaste al aprender a leer un ensayo clínico.',
      ],
    },
    {
      titulo: 'Una pregunta, un dato y una fuente',
      parrafos: [
        'La fuente importa. En la encuesta a clínicos, la mayoría dijo que considera la autoridad de los artículos que lee [5]. Por eso un dato sin fuente vale poco en la visita. En cambio, las opiniones se dividieron sobre si el artículo más reciente reemplaza a los anteriores [5]. Un estudio no convence solo por ser nuevo: convence por su diseño y por quién lo respalda.',
        'Una respuesta completa tiene tres partes. Primero, una pregunta que aclara la objeción. Luego, un dato preciso que la responde. Por último, la fuente de ese dato, con su tipo de estudio y su año.',
        'Si no tienes el dato, dilo. Ofrece buscarlo y vuelve con él pronto. Una respuesta tardía es una de las razones por las que los profesionales usan poco los recursos de las empresas [1]. Los farmacéuticos de hospital y de farmacia comunitaria eran quienes más los usaban, con un 26 % y un 25 % [1]. En hospitales universitarios, solo el 15,6 % los usaba con frecuencia [1].',
        'Aguilar lo intenta así. Pregunta qué le preocupa del estudio. Responde con el comparador y el resultado principal. Y sobre la warfarina, como no tiene el dato exacto, se compromete a traer la información de interacciones de la ficha técnica.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Tres barreras detrás de una objeción',
      alt: 'Tabla con tres tipos de barrera detrás de una objeción, un ejemplo de cómo suena y una pregunta para explorarla.',
      columnas: ['Barrera', 'Cómo puede sonar', 'Pregunta para explorarla'],
      filas: [
        ['De conocimiento', '«No sabía que tenía esa indicación»', '¿Qué información le sería útil para decidir?'],
        ['De actitud', '«No confío en ese tipo de estudios»', '¿Qué le hace dudar del estudio?'],
        ['De conducta', '«Siempre he usado otro»', '¿En qué pacientes estaría dispuesto a probarlo?'],
      ],
      fuente: 'Tipos de barrera según Weiner y otros, 2024 [2].',
    },
    {
      tipo: 'grafico', despuesDe: 1, titulo: 'Qué buscan los profesionales sobre los medicamentos',
      alt: 'Barras con el porcentaje de 511 profesionales de salud que suele buscar cada tipo de información: dosis 83,8 %, interacciones 76,1 %, eventos adversos 70,6 %, guías 66,9 % y enfermedad 55,4 %.',
      eje: 'Profesionales, en %',
      barras: [
        { etiqueta: 'Dosis y administración', valor: 83.8, rotulo: '83,8 %', tono: 'normal' },
        { etiqueta: 'Interacciones', valor: 76.1, rotulo: '76,1 %', tono: 'normal' },
        { etiqueta: 'Eventos adversos', valor: 70.6, rotulo: '70,6 %', tono: 'normal' },
        { etiqueta: 'Guías clínicas', valor: 66.9, rotulo: '66,9 %', tono: 'normal' },
        { etiqueta: 'La enfermedad', valor: 55.4, rotulo: '55,4 %', tono: 'normal' },
      ],
      nota: 'Profesionales de salud de Estados Unidos; cada uno podía marcar varios tipos.',
      fuente: 'Hermes-DeSantis y otros, 2021 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Cómo responder una objeción',
      alt: 'Flujo de dos preguntas para responder una objeción: si ya se entendió y si se tiene el dato con su fuente.',
      preguntas: [
        {
          pregunta: '¿Entendiste qué hay detrás de la objeción?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Haz una pregunta abierta antes de responder [3].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Tienes un dato preciso y su fuente?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Responde con el dato y di de dónde sale.', tono: 'bien' },
            { cuando: 'No', hacer: 'Dilo, comprométete a buscarlo y vuelve pronto.', tono: 'alerta' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'info',
      titulo: 'La objeción es información',
      texto: 'Detrás de cada objeción hay una barrera de conocimiento, de actitud o de conducta. Pregunta para saber cuál es, escucha completo y responde con un dato y su fuente.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Cuál fue el tipo de información sobre medicamentos que más buscaban los profesionales encuestados?',
      opciones: [
        { texto: 'Las guías de práctica clínica sobre la enfermedad tratada.', correcta: false, retro: 'Fue la cuarta, con el 66,9 %.' },
        { texto: 'La dosis y la forma de administración del medicamento.', correcta: true, retro: 'Correcto: el 83,8 % [1].' },
        { texto: 'Los precios y la cobertura del medicamento en el sistema.', correcta: false, retro: 'No estuvo entre las más frecuentes.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un médico dice: «Siempre he usado otro y me funciona». ¿Qué tipo de barrera parece ser?',
      opciones: [
        { texto: 'De conocimiento, porque le falta un dato del estudio.', correcta: false, retro: 'No dice que le falte información.' },
        { texto: 'De conducta, porque describe una costumbre de prescripción.', correcta: true, retro: 'Exacto: es un hábito; ayuda buscar un paso pequeño y concreto [2].' },
        { texto: 'De actitud, porque desconfía abiertamente de la industria.', correcta: false, retro: 'No expresa desconfianza, sino costumbre.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'En el ensayo con psiquiatras, ¿qué cambió la credibilidad que le dieron al resumen?',
      opciones: [
        { texto: 'Declarar que la industria había financiado el estudio.', correcta: false, retro: 'Declarar el financiamiento no la cambió.' },
        { texto: 'Que el resultado del ensayo fuera negativo en vez de positivo.', correcta: true, retro: 'Correcto: el resultado negativo pareció más creíble [7].' },
        { texto: 'El nombre de la revista donde se publicó el resumen.', correcta: false, retro: 'Eso no se evaluó en el ensayo.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Anticipa una pregunta', texto: 'Abre la ficha del ibuprofeno y busca qué dice sobre interacciones. Es una de las preguntas más frecuentes de los profesionales.', boton: 'Ver el ibuprofeno', ruta: '/vademecum/ibuprofeno' },
    { titulo: 'Repasa la seguridad', texto: 'Las preguntas de seguridad son de las más comunes en la visita. El examen de farmacovigilancia te ayuda a prepararlas.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'Aguilar responde al internista',
    enunciado: 'El internista dice que el estudio lo pagó el laboratorio y pregunta qué hacer con sus pacientes que toman warfarina.',
    pasos: [
      { titulo: 'Reconocer', accion: 'Dice que la pregunta sobre el financiamiento es razonable.', porque: 'La experiencia y el criterio del médico no deben ignorarse ni contradecirse [6].' },
      { titulo: 'Preguntar', accion: 'Pregunta qué le preocupa más del estudio: el comparador, los pacientes o el resultado.', porque: 'Primero se entiende la objeción y luego se responde [3].' },
      { titulo: 'Dato y fuente', accion: 'Responde con el comparador y el resultado principal del ensayo, y nombra la publicación.', porque: 'Los clínicos consideran la autoridad de lo que leen [5].' },
      { titulo: 'Compromiso', accion: 'Sobre la warfarina, ofrece traer la información de interacciones de la ficha técnica.', porque: 'Las interacciones están entre las preguntas más frecuentes [1].' },
    ],
    conclusion: 'Aguilar no ganó la discusión, pero dejó una respuesta con dato y fuente y una razón para volver.',
  },
  practica: {
    titulo: 'Tres objeciones de una semana',
    objetivo: [2, 4],
    enunciado: 'En una semana, Aguilar escuchó tres objeciones: «no conocía esa presentación», «esos estudios siempre salen a favor» y «mis pacientes ya están estables con otro».',
    preguntas: [
      '¿Qué tipo de barrera hay detrás de cada una?',
      '¿Qué pregunta haría primero en cada caso?',
      '¿Qué necesita llevar para responder la segunda?',
    ],
    pistas: [
      'Piensa en conocimiento, actitud y conducta.',
      'La pregunta debe abrir la conversación, no cerrarla.',
      'Recuerda las tres partes de una respuesta.',
    ],
    solucion: [
      'Conocimiento, actitud y conducta, en ese orden [2].',
      '¿Qué le sería útil saber?, ¿qué le hace dudar de esos estudios? y ¿en qué pacientes nuevos lo consideraría?',
      'El diseño del estudio con su comparador y resultado, y la fuente publicada [5].',
    ],
  },
  caso: {
    titulo: 'La respuesta que no existía',
    objetivo: [4],
    contexto: 'Una médica pregunta por el uso del producto en el embarazo. Aguilar no recuerda qué dice la ficha técnica.',
    pregunta: '¿Qué debe hacer?',
    opciones: [
      { texto: 'Decir que es seguro, porque no ha oído de problemas.', correcta: false, retro: 'Una respuesta sin dato ni fuente puede dañar a una paciente.' },
      { texto: 'Reconocer que no lo sabe y volver pronto con la ficha técnica.', correcta: true, retro: 'Correcto: el dato debe tener fuente, y responder a tiempo genera confianza [1].' },
      { texto: 'Cambiar de tema y hablar de la eficacia del producto.', correcta: false, retro: 'Evadir la pregunta deja la duda abierta y resta confianza.' },
    ],
  },
  errores: [
    { error: 'Responder antes de entender la objeción.', correccion: 'Primero se evalúan las necesidades y luego se manejan las objeciones [3].' },
    { error: 'Descalificar la objeción del financiamiento.', correccion: 'Se reconoce y se responde con el diseño del estudio [7,8].' },
    { error: 'Ocultar las incertidumbres de la evidencia.', correccion: 'Hablar de ellas promueve la reflexión del profesional [2].' },
    { error: 'Dar un dato sin fuente.', correccion: 'Los clínicos consideran la autoridad de lo que leen [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tres tipos de pregunta sobre medicamentos fueron los más frecuentes en la encuesta a profesionales?', respuesta: 'Dosis y administración, interacciones, y eventos adversos y seguridad.' },
    { objetivo: 2, pregunta: '¿Qué tres tipos de barrera describe el análisis de la visita educativa?', respuesta: 'De conocimiento, de actitud y de conducta.' },
    { objetivo: 3, pregunta: '¿Cambió la confianza de los médicos generales franceses al ver declarado el financiamiento?', respuesta: 'No se encontró un efecto grande, aunque no se descarta uno menor.' },
    { objetivo: 4, pregunta: '¿Cuáles son las tres partes de una respuesta completa a una objeción?', respuesta: 'Una pregunta que la aclara, un dato preciso y la fuente de ese dato.' },
  ],
  resumen: [
    'Las preguntas más comunes son sobre dosis, interacciones y seguridad, y suelen llegar como casos concretos [1,4].',
    'Antes de responder, se pregunta para saber si la barrera es de conocimiento, de actitud o de conducta [2].',
    'La objeción del financiamiento se reconoce y se responde con el diseño del estudio [7,8].',
    'Una respuesta completa lleva una pregunta, un dato y una fuente [5].',
  ],
  referencias: [HERMES, WEINER, DOMLYN, HECK, BRASSIL, ANTHIERENS, TIJDINK, BUFFEL],
  keywords: ['objeciones en la visita médica', 'preguntas del médico', 'comunicación basada en evidencia', 'visitador médico', 'conflictos de interés', 'visita académica'],
};
