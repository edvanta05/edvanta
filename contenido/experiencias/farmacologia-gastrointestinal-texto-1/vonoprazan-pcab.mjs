/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: Scarpignato 2024 (farmacología de los P-CAB), Haruma 2023
 *     (VISION, tres años), Shinozaki 2024 (cambios de la mucosa) y Strand
 *     2017 (IBP);
 *   resumen: AGA 2024 sobre P-CAB, Laine 2023 y Xiao 2020 (vonoprazán contra
 *     lansoprazol en esofagitis erosiva).
 *
 * Donde las fuentes difieren, se dice: a las ocho semanas, el estudio de Laine
 * favoreció a vonoprazán (92,9 contra 84,6 %) y el de Xiao, en Asia, los dejó
 * casi iguales (92,4 contra 91,3 %). Haruma: el seguimiento es de tres años.
 *
 * No se comprobó en fuente abierta qué P-CAB tiene registro sanitario vigente
 * en Colombia ni para qué indicación: la clase manda a consultarlo.
 *
 * Cálculo propio: 92,9 menos 84,6 son 8,3 puntos; uno de más por cada 12
 * personas tratadas. De 24 horas, 63,3 % son 15 y 83,4 % son 20.
 */
import {
  ACG, AGA_PCAB, HARUMA, LAINE, SCARPIGNATO, SHINOZAKI, STRAND,
  XIAO,
} from './fuentes.mjs';

export default {
  titulo: 'Vonoprazán y los P-CAB: un nuevo paradigma antisecretor',
  estiloCitas: 'vancouver',
  duracion: 23,

  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Cada cierto tiempo llega un medicamento nuevo que promete jubilar al anterior. A veces es verdad y a veces es una presentación bonita. Hoy te vas a sentar en un comité de farmacia, con café y con poco presupuesto, a decidir cuál de las dos es.',
  },
  objetivo: 'Vas a entender qué hace distinto a un P-CAB, en quién vale la pena esa diferencia y cómo se defiende una decisión así sin dejarse llevar por la novedad.',
  gancho: {
    titulo: 'Diapositiva número doce',
    texto: 'El salón de juntas de una clínica de Manizales huele a tinto recalentado. En la pantalla dice, en letras enormes: «más rápido, más potente, a cualquier hora». Rocío, la química farmacéutica del comité, toma nota y no dice nada. Tiene dos solicitudes en la carpeta. La primera es de Otoniel, que maneja una mula entre Buenaventura y Bogotá y tiene el esófago en carne viva después de dos meses de tratamiento. La segunda es de una mujer a la que le arde los domingos, después del asado, y que leyó que esto es «lo último». Las dos piden lo mismo. El gerente mira a Rocío: «¿Lo compramos, sí o no?».',
  },

  ilustraciones: [
    {
      tipo: 'foto',
      despuesDe: 0,
      src: '/img/publicos/instituciones.webp',
      ancho: 1000,
      alto: 667,
      alt: 'Varias personas reunidas alrededor de una mesa revisan gráficas en papel y en un computador.',
      pie: 'En un comité de farmacia, la pregunta no es si algo es nuevo. Es para quién.',
    },
    {
      tipo: 'revista',
      despuesDe: 4,
      src: '/img/clases/celulas-de-histamina-antes-y-despues.webp',
      ancho: 708,
      alto: 278,
      alt: 'Dos cortes de mucosa del estómago al microscopio; en el primero hay pocos puntos marrones dispersos y en el segundo hay muchos y agrupados.',
      pie: 'Los puntos marrones son las células que sueltan histamina. A la izquierda, un estómago normal. A la derecha, el de una persona que tomó vonoprazán: hay más. En tres años no se vio que se volvieran malignas [4].',
      credito: {
        fuente: 'Haruma K, Kinoshita Y, Yao T, et al. BMC Gastroenterol. 2023;23:139, figura 3',
        url: 'https://doi.org/10.1186/s12876-023-02772-w',
        licencia: 'CC BY 4.0',
        cambios: 'Sin cambios en la figura; se convirtió a formato web.',
      },
    },
    {
      tipo: 'revista',
      despuesDe: 4,
      src: '/img/clases/cambios-del-estomago-con-antisecretores.webp',
      ancho: 560,
      alto: 321,
      alt: 'Seis fotos de endoscopia del estómago con lesiones distintas: un pólipo pequeño y liso, un pólipo rojo más grande, manchas claras planas, mucosa con aspecto de empedrado, puntos negros y puntos blancos finos.',
      pie: 'Seis cambios que un endoscopista puede encontrar en quien lleva años con un P-CAB o con un IBP. El primero es un pólipo pequeño, el más conocido. Con los datos de hoy, verlos no obliga por sí solo a suspender un tratamiento que hace falta [8].',
      credito: {
        fuente: 'Shinozaki S, Osawa H, Miura Y, et al. DEN Open. 2024;5(1):e400, figura 1',
        url: 'https://doi.org/10.1002/deo2.400',
        licencia: 'CC BY 4.0',
        cambios: 'Sin cambios en la figura; se convirtió a formato web.',
      },
    },
  ],

  activacion: [
    { pregunta: 'De la clase de los IBP: ¿por qué había que comer después de tomarlos?', respuesta: 'Porque solo traban las bombas que están trabajando, y la comida las despierta. Guarda esa idea: el medicamento de hoy no tiene esa exigencia.' },
    { pregunta: '¿Qué le pedirías a un medicamento nuevo para pagar varias veces más por él?', respuesta: 'Escribe tu respuesta en una frase. Al final la comparas con la que dio el comité.' },
  ],

  objetivos: [
    'Explicar en qué se diferencia la unión de un P-CAB de la de un IBP.',
    'Comparar los resultados de vonoprazán y lansoprazol en esofagitis erosiva.',
    'Reconocer los límites actuales: costo, interacciones y años de seguimiento.',
    'Decidir en qué personas se justifica proponer un P-CAB.',
  ],

  conceptos: [
    { icono: 'Puzzle', termino: 'P-CAB', definicion: 'Bloqueador de ácido que compite con el potasio. Ocupa en la bomba el puesto donde el potasio debería entrar [1].' },
    { icono: 'Pill', termino: 'Vonoprazán', definicion: 'El P-CAB con más estudios. Llegó a Japón en 2015 [1]. Tegoprazán y fexuprazán son de la misma familia.' },
    { icono: 'RefreshCw', termino: 'Unión reversible', definicion: 'El medicamento se sienta en la bomba y se puede levantar. Mientras haya suficiente cantidad alrededor, el puesto sigue ocupado [1].' },
    { icono: 'Scale', termino: 'No inferior', definicion: 'Resultado de un estudio que demuestra que lo nuevo no es peor que lo conocido, dentro de un margen fijado de antemano. No quiere decir mejor.' },
    { icono: 'Users', termino: 'Comité de farmacia', definicion: 'Grupo que decide qué medicamentos usa una institución y con qué condiciones. Ahí el químico farmacéutico lleva la evidencia y también las cuentas.' },
  ],

  mapa: {
    centro: 'P-CAB: ¿sí o no?',
    ramas: [
      { titulo: 'Qué lo hace distinto', icono: 'Puzzle', nodos: ['Ocupa el puesto del potasio', 'No necesita activarse', 'Aguanta el ácido'] },
      { titulo: 'Qué gana la persona', icono: 'Clock', nodos: ['A cualquier hora', 'Efecto desde el primer día', 'No depende de CYP2C19'] },
      { titulo: 'Dónde aporta', icono: 'Target', nodos: ['Esofagitis grave', 'Erradicar H. pylori', 'Falla real con IBP'] },
      { titulo: 'Qué falta', icono: 'Search', nodos: ['Años de seguimiento', 'Precio', 'Comparación con dosis doble'] },
      { titulo: 'Qué vigilar', icono: 'AlertTriangle', nodos: ['Clopidogrel', 'Rifampicina', 'Tacrolimus'] },
    ],
  },

  secciones: [
    {
      titulo: 'La misma puerta, otra cerradura',
      parrafos: [
        'La bomba de protones hace un trueque. Saca un hidrógeno y mete un potasio. Si no entra el potasio, no sale el hidrógeno. El IBP daña el mecanismo y lo deja inservible. El **P-CAB** hace algo más sencillo: se sienta en la silla del potasio [1].',
        'Imagina un ascensor. El IBP le corta el cable. Alguien tendrá que instalar otro ascensor. El P-CAB se para en la puerta y no deja que cierre. Mientras siga ahí parado, el ascensor no se mueve. Si se va, vuelve a subir.',
        'Suena más débil, y no lo es. Es terco. En el canal ácido, el vonoprazán se acumula muchísimo más que en la sangre: en teoría, unas cien mil veces. Un IBP, unas mil [1]. Cada vez que uno se levanta de la silla, hay otro esperando turno.',
        'De ese detalle químico sale todo lo demás. No es un profármaco, así que no necesita ácido para despertar. No se daña en el estómago, así que no necesita abrigo. Y le da igual si la bomba está trabajando o descansando.',
      ],
    },
    {
      titulo: 'Lo que cambia para el que lo toma',
      parrafos: [
        'Ahora baja del ascensor y súbete a la mula de Otoniel. Sale a las dos de la mañana. Desayuna donde lo coja el derrumbe. Pedirle que tome algo media hora antes del desayuno es pedirle que adivine el futuro.',
        'Con vonoprazán, la comida no cambió la cantidad que llegó a la sangre [1]. Puede ir antes, después o con el plato en las piernas. Esa es la primera ventaja, y es de la vida real.',
        'La segunda es la velocidad. Un IBP va trabando bombas día tras día, y su efecto crece durante casi una semana. El vonoprazán actúa a fondo desde la primera dosis. En voluntarios sanos de Asia, 20 miligramos mantuvieron el estómago poco ácido unas quince horas del primer día. Al séptimo, ya eran veinte [1].',
        'La tercera la heredamos de la clase de los IBP. El que tiene la enzima CYP2C19 acelerada bota el omeprazol antes de que trabaje. Al vonoprazán esa enzima no le hace diferencia [1]. Entonces Rocío ya tiene una frase cierta en la libreta: es más cómodo, más rápido y más parejo. Le falta la frase importante. ¿Cura más?',
      ],
    },
    {
      titulo: '¿Cura más?',
      parrafos: [
        'Rocío pasó la diapositiva doce y pidió los estudios. Encontró dos que preguntaban lo mismo. Personas con el esófago lesionado, repartidas al azar entre vonoprazán y lansoprazol, y una endoscopia a las ocho semanas.',
        'En el más reciente, con 1.024 personas, sanó casi el 93 % con vonoprazán y casi el 85 % con lansoprazol [5]. Son ocho personas más de cada cien. El otro se hizo en Asia y terminó en empate: 92 contra 91 [6].',
        '¿Cómo se entienden los dos a la vez? Mirando quién ganaba. En el primer estudio, la diferencia estuvo sobre todo en las esofagitis **graves**, las que los endoscopistas llaman C y D [5]. Tiene sentido. Una herida pequeña se cierra con un poco menos de ácido. Una herida grande necesita que el ácido se calle casi todo el día y también de noche.',
        'Después vino la segunda parte del mismo estudio. A los que sanaron los volvieron a repartir y los siguieron veinticuatro semanas más. El vonoprazán mantuvo sanas a unas siete u ocho personas más de cada cien [5]. Para alguien que recae cada vez que suspende, eso cuenta.',
        'Hay otro detalle que no venía en las letras enormes. La comparación fue con la dosis normal del lansoprazol. Faltan estudios que lo comparen con un IBP dos veces al día, que es lo que se hace cuando alguien está grave [7]. Puede que gane. Todavía no se sabe por cuánto.',
      ],
    },
    {
      titulo: 'La letra pequeña',
      parrafos: [
        'Si apagas más el ácido, el cuerpo grita más fuerte para prenderlo. Ese grito es la gastrina, y con vonoprazán sube más que con un IBP. Un grupo japonés siguió durante tres años a 208 personas y les revisó el estómago. Encontró más células agrandadas y multiplicadas, y ningún cambio canceroso [4].',
        'Tranquiliza, y tiene límite: son tres años y pocas personas. Del omeprazol tenemos décadas. Tampoco es un problema exclusivo del nuevo. En los que tomaron lansoprazol también se agrandaron las células, solo que en menos personas [4]. Cuando alguien te pregunte si se puede tomar diez años, la respuesta honesta es que **nadie lo ha seguido diez años en un buen estudio**.',
        'También trae sus propias mezclas incómodas. La rifampicina y otros medicamentos que aceleran el hígado pueden bajar mucho su cantidad en la sangre. El tacrolimus puede subir. Y al clopidogrel le quitó parte de su efecto, así que cambiar un omeprazol por un vonoprazán no resuelve ese problema [1].',
        'Queda el precio. La Asociación Americana de Gastroenterología fue muy directa. No lo aconseja de entrada para el ardor sin estudiar, ni para el reflujo sin lesiones, ni para la esofagitis leve. Lo ve como opción en la esofagitis grave y en quien falla de verdad con un IBP dos veces al día. Y sí lo prefiere en la mayoría de los tratamientos para erradicar Helicobacter pylori [7]. De esa bacteria se ocupa la unidad siguiente.',
      ],
    },
    {
      titulo: 'Lo que Rocío escribió en el acta',
      parrafos: [
        'El gerente seguía esperando un sí o un no. Rocío le dio una tercera respuesta: «Sí, con nombre propio».',
        'Empezó por la mujer de los domingos. Le arde una vez por semana, después de comer mucho, y no tiene señales de alarma. Para eso hay medidas más sencillas, más baratas y con más historia. Negarlo no fue tacañería. Fue no usar un camión para llevar una carta.',
        'Después abrió la carpeta de Otoniel. Esofagitis grado C. Dos meses con un IBP dos veces al día. Rocío no se quedó con el papel. Lo llamó una tarde que estaba esperando cargue en el puerto, y le preguntó a qué horas lo tomaba. Ella ya se sabía el final de esa historia: seguro lo tomaba en cualquier momento, y bastaba con corregir la hora.',
        'Se equivocó. Él le mandó fotos de las alarmas del celular. Dos meses enteros organizando paradas alrededor de una cápsula. Comía cuando le tocaba a la cápsula, no cuando tenía hambre. Se lo tomaba bien, y la endoscopia seguía mostrando heridas. Es justo el caso donde la guía abre la puerta [7].',
        'Ese es el valor de una llamada de cinco minutos. Si Otoniel lo hubiera tomado mal, el medicamento nuevo habría sido una forma cara de no corregir una hora. Como lo tomaba bien, dejó de ser un lujo.',
        'En el acta quedaron cuatro condiciones. Que haya una endoscopia. Que se haya revisado cómo tomaba el IBP. Que alguien mire sus otros medicamentos. Y que tenga una fecha para decidir si sigue. Antes de comprar, Rocío consultó en la página del INVIMA el registro sanitario y la indicación aprobada, que es lo primero que hay que hacer con cualquier recién llegado.',
        'Tres meses más tarde llegó un mensaje de voz desde un parqueadero en La Línea. Se oían los frenos de aire. «Doctora, me comí una trucha y no me acordé de usted». Rocío lo guardó. No sirve como evidencia, y por eso tampoco lo anotó en el acta. Pero lo guardó.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'tabla',
      despuesDe: 2,
      titulo: 'IBP y P-CAB, lado a lado',
      alt: 'Tabla que compara los inhibidores de la bomba de protones con los P-CAB en unión, activación, hora de toma, inicio, metabolismo y experiencia.',
      columnas: ['Pregunta', 'IBP', 'P-CAB'],
      filas: [
        ['¿Cómo se une?', 'Se pega y no se suelta', 'Ocupa el puesto del potasio y se puede soltar [1]'],
        ['¿Necesita activarse?', 'Sí, en medio ácido', 'No'],
        ['¿A qué hora se toma?', 'De 30 a 60 minutos antes de comer [2]', 'Vonoprazán, a cualquier hora [1]'],
        ['¿Cuándo rinde del todo?', 'Tras varios días [3]', 'Desde la primera dosis [1]'],
        ['¿Depende de CYP2C19?', 'Sí, sobre todo el omeprazol', 'No'],
        ['¿Cuánta experiencia hay?', 'Más de 25 años [3]', 'Desde 2015; estudios de tres años [4]'],
      ],
    },
    {
      tipo: 'grafico',
      despuesDe: 3,
      titulo: 'Esófago sano a las ocho semanas: dos estudios, dos respuestas',
      alt: 'Gráfico de barras con la proporción de personas curadas: en el primer estudio 92,9 por ciento con vonoprazán y 84,6 con lansoprazol; en el segundo, 92,4 y 91,3.',
      eje: 'Personas con el esófago curado, en porcentaje',
      barras: [
        { etiqueta: 'Laine: vonoprazán', valor: 92.9, rotulo: '92,9 %', tono: 'bien' },
        { etiqueta: 'Laine: lansoprazol', valor: 84.6, rotulo: '84,6 %', tono: 'normal' },
        { etiqueta: 'Xiao: vonoprazán', valor: 92.4, rotulo: '92,4 %', tono: 'bien' },
        { etiqueta: 'Xiao: lansoprazol', valor: 91.3, rotulo: '91,3 %', tono: 'normal' },
      ],
      nota: 'Vonoprazán de 20 mg contra lansoprazol de 30 mg, una vez al día. Los dos estudios demostraron que no es inferior. Son poblaciones distintas y no se deben sumar.',
      fuente: 'Laine y colaboradores, 2023 [5]; Xiao y colaboradores, 2020 [6].',
    },
    {
      tipo: 'flujo',
      despuesDe: 4,
      titulo: 'Llegó una solicitud de P-CAB: qué revisa el químico farmacéutico',
      alt: 'Flujo de tres preguntas: si hay un diagnóstico que lo justifique, si el IBP se tomó bien y si hay interacciones, con la conducta en cada respuesta.',
      preguntas: [
        { pregunta: '¿Hay esofagitis grave en la endoscopia, Helicobacter pylori por erradicar o una falla documentada con IBP?', respuestas: [
          { cuando: 'No', hacer: 'Propón las opciones de siempre. La novedad no es una indicación [7].', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: 'Si es por falla: ¿tomaba bien el IBP?', respuestas: [
          { cuando: 'No, o no se sabe', hacer: 'Corrige la hora y la constancia. Evalúa otra vez antes de cambiar.', tono: 'alerta' },
          { cuando: 'Sí, o no aplica', hacer: 'Pasa a la última pregunta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Toma clopidogrel, tacrolimus, rifampicina u otro inductor?', respuestas: [
          { cuando: 'Sí', hacer: 'Habla con quien formula antes de empezar [1].', tono: 'alto' },
          { cuando: 'No', hacer: 'Verifica el registro sanitario y la indicación. Deja escrita la fecha de revisión.', tono: 'bien' },
        ] },
      ],
    },
    {
      tipo: 'clave',
      variante: 'idea',
      despuesDe: 3,
      titulo: 'Más potente no siempre es más sano',
      texto: 'Bajar más el ácido solo ayuda si el ácido que quedaba era el problema. En una esofagitis grave suele serlo. En un ardor de domingo, casi nunca.',
    },
  ],

  pausas: [
    {
      despuesDe: 2,
      objetivo: 1,
      pregunta: '¿Por qué el vonoprazán no necesita que la persona coma después?',
      opciones: [
        { texto: 'Porque se absorbe en el estómago y no en el intestino.', correcta: false, retro: 'No es por el lugar de absorción. La clave está en qué necesita para unirse a la bomba.' },
        { texto: 'Porque ocupa el puesto del potasio, esté o no activa la bomba.', correcta: true, retro: 'No depende de que la bomba esté trabajando ni de que el ácido lo despierte. Por eso la hora deja de ser un problema.' },
        { texto: 'Porque dura tanto en la sangre que la comida ya no importa.', correcta: false, retro: 'Dura más que un IBP, es cierto. Pero la razón de fondo es la forma de unirse.' },
      ],
    },
    {
      despuesDe: 4,
      objetivo: 3,
      pregunta: 'Un cardiólogo quiere cambiar omeprazol por vonoprazán para «evitar el lío con el clopidogrel». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que el vonoprazán también puede restarle efecto al clopidogrel.', correcta: true, retro: 'Se observó en los estudios. Si hay que cambiar por esa razón, hay otras opciones con mejor respaldo, como viste en la clase de los IBP.' },
        { texto: 'Que es buena idea, porque el vonoprazán no depende de CYP2C19.', correcta: false, retro: 'Es una trampa razonable. Que esa enzima no elimine al vonoprazán no impide que él afecte al clopidogrel.' },
        { texto: 'Que sirve, siempre que separe las dos tomas unas doce horas.', correcta: false, retro: 'Separar las tomas no resuelve una interacción que ocurre en el hígado.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 3, titulo: 'Repasa al contendiente', texto: 'La ficha del lansoprazol, que fue el rival en los dos estudios de esta clase.', boton: 'Ver lansoprazol', ruta: '/vademecum/lansoprazol' },
    { titulo: 'Lleva la decisión a un paciente', texto: 'Un caso de reflujo para decidir qué se intenta primero y qué se deja para después.', boton: 'Resolver el caso', ruta: '/casos-clinicos/reflujo-gastroesofagico' },
  ],

  ejemploResuelto: {
    titulo: 'Traducir un porcentaje a personas',
    enunciado: 'En el comité, un colega dice: «Vonoprazán cura el 93 % y lansoprazol el 85. Cambiemos a todo el mundo». La clínica atiende a 60 personas al año con esofagitis, y 48 son leves.',
    pasos: [
      { titulo: 'Resta', accion: '92,9 menos 84,6 da 8,3 personas más por cada cien [5].', porque: 'La diferencia absoluta es la que se convierte en personas de verdad.' },
      { titulo: 'Da la vuelta', accion: 'Cien dividido entre 8,3 da 12. Hay que tratar a doce para que sane una más.', porque: 'Ese número permite hablar de costos: es el precio de doce tratamientos por una curación adicional.' },
      { titulo: 'Pregunta en quiénes', accion: 'La ventaja estuvo sobre todo en las esofagitis graves [5].', porque: 'El promedio esconde a los que ganan mucho y a los que no ganan casi nada.' },
      { titulo: 'Aplica a tu casa', accion: 'De las 60 personas, 12 tienen esofagitis grave. Ahí se concentra la discusión.', porque: 'Pasar a las otras 48 costaría mucho y cambiaría poco.' },
    ],
    conclusion: 'El dato era correcto. La conclusión no. Tu aporte fue preguntar en quiénes.',
  },

  practica: {
    titulo: 'Dos correos sin responder',
    objetivo: [3, 4],
    enunciado: 'El lunes te llegan dos correos. En el primero, un médico pide vonoprazán para Edilma, de 44 años, con esofagitis grado A y dos semanas de omeprazol, que toma antes de acostarse. En el segundo, otra médica lo pide para Néstor, de 61, con esofagitis grado D que no sanó con ocho semanas de IBP dos veces al día. Néstor toma rifampicina por una tuberculosis.',
    preguntas: ['¿Qué le respondes al médico de Edilma?', '¿Qué le respondes a la médica de Néstor?', '¿Qué dato te falta en los dos casos?'],
    pistas: ['En Edilma, mira el grado, el tiempo y la hora.', 'En Néstor, mira la lista de medicamentos. La rifampicina también pudo afectar al IBP.'],
    solucion: [
      'Que la esofagitis es leve, que lleva dos semanas y que lo toma a una hora en la que casi no actúa. Propones pasarlo a antes de comer y completar el tratamiento.',
      'Que por el grado y la falla sería candidato, y que la rifampicina puede dejar muy poco vonoprazán en la sangre. Esa misma interacción puede explicar por qué falló el IBP. Hay que decidir en conjunto, y la rifampicina no se toca por el reflujo.',
      'El registro sanitario y la indicación aprobada en el país. Y la lista completa de lo que toma cada uno, incluido lo que compra sin fórmula.',
    ],
  },

  caso: {
    titulo: 'El influencer del reflujo',
    objetivo: [2, 4],
    contexto: 'Un hombre de 33 años llega con un video en el celular. Quiere cambiar su esomeprazol por un P-CAB porque «cura más rápido y no hace daño». Tiene una esofagitis grado B, lleva cinco semanas de tratamiento y ya no siente nada.',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que el nuevo es peligroso porque sube la gastrina y puede dar cáncer.', correcta: false, retro: 'En tres años no se vieron cambios cancerosos. Asustar con un dato a medias es lo mismo que hizo el video.' },
      { texto: 'Que lo pida, porque en los estudios curó a más personas que un IBP.', correcta: false, retro: 'En uno sí y en el otro empataron. La ventaja estuvo sobre todo en las esofagitis graves, y la de él no lo es.' },
      { texto: 'Que lo suyo está funcionando, y que termine lo que le formularon.', correcta: true, retro: 'Va bien, es una esofagitis leve y le faltan pocas semanas. Lo que sigue es completar y revisar si después lo necesita.' },
    ],
  },

  errores: [
    { error: 'Decir que un P-CAB es «un omeprazol más fuerte».', correccion: 'Es otra familia. Ocupa el puesto del potasio, no necesita ácido para activarse y no exige ayuno.' },
    { error: 'Pasarse al nuevo cuando falla el IBP, sin preguntar cómo lo tomaba.', correccion: 'Primero la hora y la constancia. Muchas fallas no son del medicamento.' },
    { error: 'Usarlo para evitar la interacción con clopidogrel.', correccion: 'El vonoprazán también le resta efecto [1].' },
    { error: 'Leer «no inferior» como «mejor».', correccion: 'Quiere decir que no es peor por más de un margen acordado. Para decir mejor hace falta otra prueba.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Qué puesto ocupa un P-CAB en la bomba de protones?', respuesta: 'El del potasio. Sin potasio que entre, no sale hidrógeno.' },
    { objetivo: 1, pregunta: '¿Por qué no necesita cubierta ni ayuno?', respuesta: 'Porque el ácido no lo daña y no depende de que la bomba esté activa.' },
    { objetivo: 2, pregunta: '¿En qué esofagitis se vio más ventaja del vonoprazán?', respuesta: 'En las graves, grados C y D.' },
    { objetivo: 3, pregunta: '¿Cuánto tiempo de seguimiento de seguridad se ha publicado aquí?', respuesta: 'Tres años, en unas doscientas personas. No permite hablar de diez.' },
    { objetivo: 4, pregunta: '¿Por qué el comité aprobó a Otoniel y no a la mujer de los domingos?', respuesta: 'Él tenía esofagitis grave que no sanó con un IBP bien tomado. Ella, un ardor ocasional sin señales de alarma.' },
  ],

  resumen: [
    'Un P-CAB **se sienta en el puesto del potasio**. Actúa desde el primer día, a cualquier hora, y no depende de CYP2C19 [1].',
    'En esofagitis no es inferior al lansoprazol. La ventaja se vio sobre todo en las **formas graves** [5].',
    'Cuesta más y tiene menos años de seguimiento. No es la primera opción para el ardor común [7].',
    'Antes de cambiar, revisa la endoscopia, cómo tomaba el IBP y qué más toma.',
  ],

  referencias: [
    SCARPIGNATO, ACG, STRAND, HARUMA, LAINE, XIAO, AGA_PCAB,
    SHINOZAKI,
  ],

  keywords: [
    'vonoprazán', 'P-CAB', 'tegoprazán', 'fexuprazán', 'bloqueador competitivo de potasio', 'vonoprazán o lansoprazol', 'esofagitis grave',
    'comité de farmacia y terapéutica', 'antisecretores nuevos', 'gastrina', 'vonoprazán y clopidogrel',
  ],
};
