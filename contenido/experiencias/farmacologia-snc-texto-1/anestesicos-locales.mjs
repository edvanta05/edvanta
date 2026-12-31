/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): El-Boghdadly 2018, Lee 2025, Wu 2023,
 *     Nappe 2015, Ueshima 2017, las fichas de lidocaína, bupivacaína, crema de
 *     lidocaína con prilocaína y lidocaína viscosa (DailyMed, Estados Unidos),
 *     y dos páginas de la FDA (2024).
 *   Solo resumen: Gitman 2018, Berkun 2003, Hascoët 2022, Ilicki 2015, Ueno
 *     2008, Lerner 2019, Walters 2020, Hoffmann 2024 y Oni 2010.
 *
 * Puntos discutibles:
 *   - Las dosis máximas por kilo son una guía heredada; varían entre países y
 *     textos (El-Boghdadly 2018). Se usan las de la ficha de Estados Unidos.
 *   - Adrenalina en los dedos: una revisión no encontró necrosis, pero la
 *     mayoría de los estudios excluyó a personas con mala circulación.
 *   - La acidez como causa de que falle en tejido inflamado está en discusión.
 *   - Límites de venta libre (4 %) y de edad: son de la FDA. No se comprobó qué
 *     concentraciones están registradas hoy en Colombia y se dice en la clase.
 * Los pacientes son ficticios. Cuentas propias: 50 kg por 4,5 mg son 225 mg;
 * 20 mL al 2 % son 400 mg; 225 entre 20 da 11 mL.
 */
import {
  BERKUN, ELBOG, EMLAULC, FBUPI, FDACREMA, FDADIENTE, FEMLA, FLIDO, GITMAN, HASCOET, ILICKI,
  LEELAST, LERNER, NAPPE, NAV17, ONI, UENO, UESHIMA, WALTERS,
} from './fuentes.mjs';

export default {
  titulo: 'Anestésicos locales: mecanismo, tipos y toxicidad',
  estiloCitas: 'vancouver',
  duracion: 24,

  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Puede que te parezca raro ver aquí a los anestésicos locales, si duermen un diente y no la cabeza. Ese es el punto de la clase. Son locales solo mientras se quedan en su sitio. Cuando pasan a la sangre, llegan al cerebro y al corazón. Y a veces salen de tu mostrador.',
  },
  objetivo: 'Al final de esta clase vas a saber cómo callan un nervio, cómo se calcula cuánto es demasiado y qué señales avisan que el fármaco ya no está donde debía.',
  gancho: {
    titulo: 'Un rollo de plástico para envolver',
    texto: 'Daniela tiene 24 años y vive en Cúcuta. Mañana le hacen depilación láser en las dos piernas y le contaron que duele. Consiguió por internet una crema anestésica, y solo viene a tu farmacia por el plástico. «Es para envolverme bien y dejármela toda la mañana, que así coge más». Te muestra el tarro. La etiqueta está en inglés y dice que trae mucha más lidocaína de la que conoces. ¿Le vendes el plástico?',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/ecografia-bloqueo-anestesico-local.webp', ancho: 676, alto: 276,
      alt: 'Dos ecografías en gris de los músculos de la espalda. En la segunda, una flecha blanca marca el recorrido de la aguja y una línea punteada rodea una zona oscura.',
      pie: 'Un bloqueo de nervios guiado por ecografía, antes (a) y después (b) de inyectar. La flecha es el camino de la aguja. La línea punteada rodea el anestésico recién puesto entre dos músculos, marcados como «QL» y «PM» [1]. Ver dónde cae el líquido ayuda a que no caiga dentro de un vaso.',
      credito: { fuente: 'Ueshima H, Otake H, Lin JA. Biomed Res Int. 2017;2017:2752876, figura 4', url: 'https://doi.org/10.1155/2017/2752876', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/sangre-color-chocolate-metahemoglobinemia.webp', ancho: 407, alto: 826,
      alt: 'Una jeringa con sangre muy oscura, casi marrón, sobre una toalla de papel. Debajo, una mancha de sangre color vino oscuro.',
      pie: 'Sangre color chocolate de un hombre que se puso gel de benzocaína en una muela tres veces al día, durante tres días. Llegó pálido, gris y sin aire. Tenía metahemoglobinemia: su sangre no llevaba bien el oxígeno. Con azul de metileno mejoró en minutos [13].',
      credito: { fuente: 'Nappe TM, Pacelli AM, Katz K. Case Rep Emerg Med. 2015;2015:670979, figura 2', url: 'https://doi.org/10.1155/2015/670979', licencia: 'CC BY 3.0', cambios: 'Recorte: se quitó el borde blanco.' },
    },
  ],

  activacion: [
    { pregunta: 'Cuando el odontólogo te pone anestesia, dejas de sentir dolor pero todavía notas que te empujan. ¿Por qué?', respuesta: 'Porque el dolor se apaga primero y el tacto después. En la primera parte verás el orden completo.' },
    { pregunta: 'Una solución de lidocaína al 2 %, ¿cuántos miligramos trae en cada mililitro?', respuesta: 'Veinte. El truco es correr un cero: 2 % son 20 mg por mililitro. Con ese número calculas si una dosis se pasa.' },
  ],

  objetivos: [
    'Explicar cómo un anestésico local detiene la señal de un nervio.',
    'Diferenciar ésteres y amidas, y saber qué problema trae cada grupo.',
    'Calcular la dosis máxima de lidocaína según el peso.',
    'Reconocer las primeras señales de toxicidad en el cerebro y la metahemoglobinemia.',
    'Aconsejar a quien pide cremas y geles anestésicos, y saber cuándo decir que no.',
  ],

  conceptos: [
    { icono: 'Zap', termino: 'Canal de sodio', definicion: 'Una compuerta en la membrana del nervio. Cuando se abre, entra sodio y la señal avanza. El anestésico local la traba.' },
    { icono: 'FlaskConical', termino: 'Éster y amida', definicion: 'Las dos familias de anestésicos locales. Se distinguen por la unión química que llevan en la mitad, y por quién los destruye.' },
    { icono: 'Percent', termino: 'Concentración en porcentaje', definicion: 'Los gramos que hay en 100 mililitros. Para pasarla a miligramos por mililitro, multiplica por diez.' },
    { icono: 'AlertTriangle', termino: 'Toxicidad sistémica', definicion: 'Lo que pasa cuando demasiado anestésico llega a la sangre y de allí al cerebro y al corazón. En inglés la llaman LAST.' },
    { icono: 'Droplets', termino: 'Metahemoglobinemia', definicion: 'La hemoglobina cambia y deja de llevar bien el oxígeno. La sangre se oscurece y la piel se pone gris o azulada [2].' },
  ],

  mapa: {
    centro: 'Anestésico local',
    ramas: [
      { titulo: 'Cómo actúa', icono: 'Zap', nodos: ['Traba el sodio', 'Primero el dolor', 'Al final la fuerza'] },
      { titulo: 'Quiénes son', icono: 'FlaskConical', nodos: ['Amidas: lidocaína', 'Ésteres: benzocaína'] },
      { titulo: 'Cuánto', icono: 'Calculator', nodos: ['Peso', 'Porcentaje', 'Zona', 'Adrenalina'] },
      { titulo: 'Señal de alarma', icono: 'AlertTriangle', nodos: ['Boca dormida', 'Pito en el oído', 'Convulsión', 'Piel gris'] },
    ],
  },

  secciones: [
    {
      titulo: 'Trabar la compuerta',
      parrafos: [
        'Un nervio transmite como una fila de fichas de dominó. Cada ficha que cae empuja a la siguiente. En el nervio, lo que cae es una compuerta de sodio que se abre y despierta a la de al lado.',
        'El anestésico local se mete en esa compuerta y la traba. No duerme la herida. Corta el mensaje en el camino. La bupivacaína se ha visto sentada dentro del canal, en el mismo sitio donde se sienta la carbamazepina [3]. Es la que tomaba Rubiela, la modista de la primera clase. Uno calma una muela y la otra frena una convulsión, y los dos hacen lo mismo.',
        'No todo se apaga a la vez. Primero se va el dolor, después la temperatura, el tacto, la posición y por último la fuerza [4]. Por eso en la silla del odontólogo sientes que te empujan y no te duele.',
        'A veces no funciona. En una muela infectada, la anestesia suele agarrar mal. Siempre se ha dicho que es culpa de la acidez del pus. Un estudio de laboratorio puso eso en duda y propuso otras causas [5]. Todavía no está resuelto. Lo que sí sabemos es que repetir y repetir la inyección tiene un límite.',
      ],
    },
    {
      titulo: 'Dos familias y un truco para distinguirlas',
      parrafos: [
        'Hay dos familias: los ésteres y las amidas. Para recordarlas, cuenta las íes del nombre. Lidocaína y bupivacaína tienen más de una: son amidas. Benzocaína y procaína tienen una sola: son ésteres.',
        'La diferencia importa por dos razones. Las amidas las destruye el hígado, y tardan más. A los ésteres los deshace la sangre misma, muy rápido [6]. Y además, quien es alérgico a los ésteres no suele reaccionar a la lidocaína [2].',
        'Hablando de alergia: mucha gente dice que es «alérgica a la anestesia». Casi nunca lo es. Una clínica estudió a 236 personas que llegaron con esa historia, y ninguna tuvo una alergia confirmada [7]. Suele haber sido un desmayo del susto o el corazón acelerado por la adrenalina.',
        'Pero «casi nunca» no es «nunca». En Francia se registraron reacciones graves, y algunas personas murieron [8]. Si hubo ronchas, hinchazón o ahogo, no lo discutas en el mostrador. Mándala al alergólogo.',
      ],
    },
    {
      titulo: 'Cuánto es demasiado',
      parrafos: [
        'Aquí la farmacia puede salvar un día. La ficha de la lidocaína pone un techo para un adulto sano: 4,5 mg por kilo, sin pasar de 300 mg. Si lleva adrenalina, 7 mg por kilo, sin pasar de 500 [2].',
        '¿Por qué cambia con la adrenalina? Porque cierra los vasos de la zona. El anestésico se queda más tiempo donde lo pusieron y entra más despacio a la sangre [6]. Es como cerrar un poco la llave.',
        'Muchos errores nacen en el porcentaje. La fórmula dice «lidocaína al 2 %, 20 mililitros», y suena a poquito. Pero al 2 % cada mililitro lleva 20 mg, así que son 400 en total. Para casi cualquier adulto, sin adrenalina, ya es demasiado. Nadie en la sala ve ese número. Tú sí, porque puedes hacer la cuenta mientras alistas el frasco.',
        'Seguro oíste que la adrenalina nunca va en los dedos. Una revisión reunió casi 2.800 bloqueos de dedo con adrenalina, sin un solo dedo perdido por su culpa [11]. Eso sí, la mayoría de los estudios dejó por fuera a las personas con mala circulación. La regla se está aflojando, no desapareció.',
        'El techo tampoco es una pared. Hay quien se intoxica con menos: los bebés, los mayores con poco músculo y quienes tienen el corazón débil [6]. El peso es el comienzo de la cuenta, no el final. Por eso quien inyecta lo hace de a poco, jala el émbolo para ver si sale sangre y conversa con la persona mientras tanto. Si deja de contestar bien, para.',
        'Y hay fármacos menos perdonadores que otros. La bupivacaína dura más, pero si llega al corazón cuesta mucho sacarla de ahí. Su ficha abre con una advertencia por paros cardíacos en partos, la mayoría con la concentración más alta [4].',
      ],
    },
    {
      titulo: 'Las primeras señales',
      parrafos: [
        'La sangre reparte primero a los órganos que más riego tienen. Son el cerebro y el corazón. Por eso los avisos llegan casi siempre por la cabeza.',
        'La persona siente la boca dormida, un sabor raro, un pito en los oídos. Se marea, se pone inquieta o confundida. Puede venir una convulsión. Y si el nivel sigue subiendo, se apaga: pierde la conciencia, deja de respirar, el corazón falla [6].',
        'Parece contradictorio que algo que apaga nervios cause una convulsión. La razón es que lo primero que calla son los frenos. Un cerebro sin frenos se dispara. Después se callan también los aceleradores, y viene el silencio.',
        'No siempre avisa en orden. En casos publicados y en registros, la convulsión fue lo más frecuente, en más de la mitad de las personas [12]. A veces es la primera señal. En la próxima clase vas a ver qué se hace en esos minutos.',
        'La otra complicación tiene que ver con el color. La benzocaína y la prilocaína pueden dañar la hemoglobina. La piel se pone gris, falta el aire, y el oxígeno por mascarilla no lo arregla. Puede empezar enseguida o varias horas después [2].',
        'Si algo de esto pasa delante de ti, no hay nada que tomar en la farmacia. Quita la crema o el gel, pide una ambulancia y no dejes sola a la persona. Anota la hora, el producto y cuánto se puso. Ese papel vale oro en urgencias.',
      ],
    },
    {
      titulo: 'De vuelta al rollo de plástico',
      parrafos: [
        'Uno imagina estos accidentes en un quirófano. Una revisión de 59 intoxicaciones causadas fuera del equipo de anestesia muestra otra cosa. El lugar más frecuente fue el consultorio, y algunas pasaron en la casa. Una de cada tres fue por algo que se puso en la piel o en una mucosa [14].',
        'La piel sana deja pasar poco. Pero Daniela iba a hacer todo lo que la abre: mucha concentración, dos piernas enteras, plástico y toda la mañana. En un ensayo con voluntarios, tapar la crema en la cara dio los niveles más altos de lidocaína [15]. Y una mujer de 23 años terminó en urgencias, con los labios azules, por la crema que se puso antes del láser [16].',
        'La autoridad de Estados Unidos recomienda no usar sin fórmula cremas con más de 4 % de lidocaína, no cubrirlas y no ponerlas en zonas grandes [17]. En Colombia, revisa el registro sanitario del producto. Si no lo tiene, no hay nada que calcular: nadie sabe qué trae el tarro.',
        'El químico farmacéutico no le vendió el plástico. Tampoco la regañó. Le preguntó si había comprado la crema por miedo, y ella dijo que sí. Llamaron juntas al centro de depilación. Tenían una crema registrada, un área pequeña por sesión y frío para el resto. Las dos piernas quedaron para citas distintas.',
        'Daniela dejó el tarro para desechar. Y se llevó una frase para sus amigas: si después de una crema se te duerme la boca, quítatela y corre a urgencias.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Los que más vas a ver',
      alt: 'Tabla con cuatro anestésicos locales, su familia, dónde se usan y qué hay que cuidar.',
      columnas: ['Fármaco', 'Familia', 'Dónde aparece', 'Qué cuidas'],
      filas: [
        ['Lidocaína [2]', 'Amida', 'Suturas, odontología, cremas, jaleas', 'Sumar todas las presentaciones que recibe'],
        ['Bupivacaína [4]', 'Amida', 'Epidural, bloqueos largos', 'El corazón; en obstetricia no se usa al 0,75 %'],
        ['Lidocaína con prilocaína [9]', 'Amidas', 'Crema antes de una punción', 'Área, tiempo y piel sana; metahemoglobinemia'],
        ['Benzocaína [10]', 'Éster', 'Geles para la boca, aerosoles', 'No en bebés; metahemoglobinemia'],
      ],
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'Cómo sube la intoxicación',
      alt: 'Cuatro momentos de la toxicidad: avisos leves, excitación, apagón y daño del corazón.',
      hitos: [
        { cuando: 'Primeros avisos', titulo: 'La boca y los oídos', texto: 'Labios dormidos, sabor raro, pito en los oídos, mareo. Se para todo y se pide ayuda.', tono: 'alerta' },
        { cuando: 'Si sube', titulo: 'El cerebro se dispara', texto: 'Inquietud, temblor, convulsión. Los frenos se callaron primero [6].', tono: 'alto' },
        { cuando: 'Si sigue subiendo', titulo: 'El cerebro se apaga', texto: 'Pierde la conciencia y deja de respirar.', tono: 'alto' },
        { cuando: 'En cualquier momento', titulo: 'El corazón', texto: 'Arritmia, presión baja, paro. Puede aparecer sin avisos previos.', tono: 'alto' },
      ],
    },
    {
      tipo: 'grafico', despuesDe: 5,
      titulo: 'Dónde ocurrieron 59 intoxicaciones',
      alt: 'El 35,6 % ocurrió en consultorios, el 28,8 % en quirófanos, el 17 % en salas de procedimientos, el 8,5 % en la casa y el 5,1 % en urgencias.',
      eje: 'Porcentaje de los casos publicados',
      barras: [
        { etiqueta: 'Consultorio', valor: 35.6, rotulo: '35,6 %', tono: 'alto' },
        { etiqueta: 'Quirófano', valor: 28.8, rotulo: '28,8 %', tono: 'normal' },
        { etiqueta: 'Sala de procedimientos', valor: 17, rotulo: '17,0 %', tono: 'normal' },
        { etiqueta: 'La casa', valor: 8.5, rotulo: '8,5 %', tono: 'alerta' },
        { etiqueta: 'Urgencias', valor: 5.1, rotulo: '5,1 %', tono: 'normal' },
      ],
      nota: 'Son casos que alguien decidió publicar, causados por personal que no era de anestesia. No sirven para calcular el riesgo de cada lugar.',
      fuente: 'Lee 2025 [14].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Alguien pide una crema o un gel anestésico',
      alt: 'Preguntas para decidir si se vende una crema o un gel anestésico y con qué consejo.',
      preguntas: [
        { pregunta: '¿Para quién es?', respuestas: [
          { cuando: 'Para un bebé al que le salen los dientes', hacer: 'No se vende. Dedo limpio o mordedor de caucho [10].', tono: 'alto' },
          { cuando: 'Para un niño o un adulto', hacer: 'Pregunta para qué.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Dónde se la va a poner?', respuestas: [
          { cuando: 'En una herida, una úlcera o una zona muy grande', hacer: 'No sin el médico. La piel rota deja pasar mucho más [18].', tono: 'alto' },
          { cuando: 'En una zona pequeña y sana', hacer: 'Revisa el producto.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿El producto tiene registro y concentración clara?', respuestas: [
          { cuando: 'No', hacer: 'No se usa. Nadie sabe cuánto trae.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Explica cantidad, tiempo máximo y señales de alarma.', tono: 'bien' },
        ] },
      ],
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'La cuenta en una línea',
      texto: 'Peso por 4,5 da los miligramos máximos sin adrenalina, con tope de 300. Divide entre los miligramos de cada mililitro y tienes el volumen. Al 1 % son 10; al 2 % son 20. Y suma todo: la jalea, la crema y la inyección cuentan juntas.',
    },
  ],

  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un paciente trae un carné que dice «alergia a la procaína, con ronchas». Le van a coger puntos. ¿Qué comentas?',
      opciones: [
        { texto: 'Que cualquier anestésico local está prohibido, porque todos pertenecen a la misma familia.', correcta: false, retro: 'Son dos familias. Prohibirlos todos lo deja sin opción para una sutura.' },
        { texto: 'Que la procaína es un éster, y la lidocaína es de la otra familia y no suele cruzarse.', correcta: true, retro: 'La ficha de la lidocaína lo confirma. Igual se lo cuentas al médico, para que decida y vigile.' },
        { texto: 'Que la benzocaína en aerosol es más segura para él, porque no hay que inyectarla.', correcta: false, retro: 'La benzocaína es un éster, como la procaína. Es justo la que hay que evitar.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Una mujer se puso aerosol de benzocaína para el dolor de garganta. Está gris y con ahogo. Le dan oxígeno y no mejora. ¿Qué sospechas?',
      opciones: [
        { texto: 'Una crisis de ansiedad, porque el susto por el ahogo cierra los vasos de la piel.', correcta: false, retro: 'La ansiedad no vuelve gris la piel de esa manera, y no explica que el oxígeno falle.' },
        { texto: 'Una reacción alérgica, que se resuelve con un antihistamínico y observación en la casa.', correcta: false, retro: 'No hay ronchas ni hinchazón. Mandarla a la casa sin aire puede costarle la vida.' },
        { texto: 'Metahemoglobinemia: su sangre no está llevando bien el oxígeno. Va a urgencias ya.', correcta: true, retro: 'Piel gris, ahogo y oxígeno que no sirve, después de benzocaína, apuntan allí. En el hospital hay un antídoto.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 4, titulo: 'Distingue la alergia de verdad', texto: 'Un caso para reconocer una anafilaxia y no confundirla con un desmayo.', boton: 'Resolver el caso', ruta: '/casos-clinicos/anafilaxia' },
    { titulo: 'Pon a prueba tu consejo', texto: 'Preguntas de atención farmacéutica para practicar cómo decir que no sin perder al paciente.', boton: 'Presentar el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],

  ejemploResuelto: {
    titulo: 'Don Evelio, «alérgico a la anestesia»',
    enunciado: 'Don Evelio tiene 61 años y vive en Armenia. Necesita sacarse una muela y lleva meses aplazándolo. Pide antibiótico y algo fuerte para el dolor, porque «yo soy alérgico a la anestesia». Le pasó hace veinte años: a los pocos segundos de la inyección se le aceleró el corazón, sudó y casi se cae.',
    pasos: [
      { titulo: 'Pide la historia, no el diagnóstico', accion: 'Preguntas qué sintió, a los cuántos minutos, si tuvo ronchas, hinchazón o ahogo. No tuvo nada de eso.', porque: 'La palabra «alergia» puede guardar tres cosas distintas. Los detalles las separan.' },
      { titulo: 'Busca la explicación más simple', accion: 'Le cuentas que el corazón acelerado a los segundos encaja con la adrenalina de la mezcla, y el sudor con un desmayo del susto.', porque: 'En una clínica que estudió a 236 personas así, ninguna tuvo alergia confirmada [7].' },
      { titulo: 'No lo declares sano', accion: 'Le pides que le cuente esto mismo al odontólogo antes de la cita. Si hay duda, puede verlo un alergólogo.', porque: 'La alergia verdadera existe, aunque es muy rara. Descartarla no te toca a ti solo.' },
      { titulo: 'Revisa lo que sí importa', accion: 'Preguntas por el corazón, el hígado y sus medicamentos. Toma uno para la presión.', porque: 'El odontólogo necesita ese dato para escoger el anestésico y la cantidad de adrenalina.' },
      { titulo: 'Atiende la muela', accion: 'No le vendes el antibiótico. Le ofreces un analgésico y le ayudas a pedir la cita para esta semana.', porque: 'Una muela infectada no se cura aplazándola, y el antibiótico sin revisión solo compra tiempo.' },
    ],
    conclusion: 'Don Evelio llevaba veinte años huyendo de una alergia que quizá nunca tuvo.',
  },

  practica: {
    titulo: 'Veinte mililitros para un pie', objetivo: 3,
    enunciado: 'En un puesto de salud de Sincelejo, una médica va a suturar una herida larga en el pie de una mujer de 50 kilos. Pide 20 mililitros de lidocaína al 2 %, sin adrenalina, «para que no le duela nada». Tú entregas el medicamento. La ficha permite 4,5 mg por kilo sin adrenalina y 7 mg por kilo con ella [2].',
    preguntas: ['¿Cuántos miligramos hay en los 20 mililitros?', '¿Cuál es el máximo para esta mujer, sin adrenalina?', '¿Cuántos mililitros serían, y qué le propones a la médica?'],
    pistas: ['Al 2 %, cada mililitro trae 20 mg.', 'Multiplica el peso por 4,5. Después divide entre 20.'],
    solucion: [
      '**Lo pedido:** 20 mililitros por 20 mg son 400 mg.',
      '**El máximo:** 50 kilos por 4,5 mg son 225 mg. Lo pedido es casi el doble.',
      '**En volumen:** 225 entre 20 da unos 11 mililitros.',
      '**Lo que propones:** usarla al 1 %. Con los mismos 225 mg tendría 22 mililitros, suficiente para una herida larga. Si la médica prefiere con adrenalina, el máximo sube a 350 mg. Ella decide; tú llevas la cuenta hecha.',
    ],
  },

  caso: {
    titulo: 'El gel para las encías', objetivo: [4, 5],
    contexto: 'Una abuela pide «el gel que duerme» para su nieto de 7 meses, que está babeando y no la deja dormir. Dice que con sus hijos lo usó siempre y nunca pasó nada. El niño está en el coche, rosado y tranquilo, mordiendo una cobija. En la casa tiene además una botella de lidocaína viscosa que le sobró a un tío.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le vendo el gel y le enseño a poner poquito, solo una vez, antes de acostarlo.', correcta: false, retro: 'En un bebé, poquito también cuenta. Y se lo traga con la baba, así que dura muy poco en la encía.' },
      { texto: 'No se lo vendo, le explico por qué, le ofrezco un mordedor y le pido botar la viscosa.', correcta: true, retro: 'Ni la benzocaína ni la lidocaína viscosa son para los dientes de un bebé. Un dedo limpio o un mordedor alivian sin riesgo.' },
      { texto: 'Le digo que use la lidocaína viscosa que ya tiene, porque la benzocaína es la peligrosa.', correcta: false, retro: 'La viscosa tiene una advertencia de las más serias: convulsiones y muertes en menores de 3 años.' },
      { texto: 'Le digo que lo lleve a urgencias, porque babear tanto a esa edad no es algo normal.', correcta: false, retro: 'Está rosado, tranquilo y mordiendo. Es la edad de los dientes. Asustarla no ayuda.' },
    ],
  },

  errores: [
    { error: 'Pensar que una crema no puede intoxicar porque «es solo en la piel».', correccion: 'Hay casos por piel, incluida una bebé que convulsionó con crema de lidocaína en la ingle [19]. Cuentan el área, el tiempo y la piel rota.' },
    { error: 'Recomendar plástico encima para que la crema haga más efecto.', correccion: 'Tapar aumenta lo que pasa a la sangre. Solo se cubre si el producto lo indica, con su cantidad y su tiempo [9].' },
    { error: 'Anotar «alérgico a la anestesia» sin preguntar qué pasó.', correccion: 'Casi siempre fue un desmayo o la adrenalina. Escribe los síntomas, no la conclusión.' },
    { error: 'Calcular la dosis de la inyección y olvidar la jalea y la crema.', correccion: 'Todas suman en la misma sangre. La cuenta se hace con el total.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Qué hace un anestésico local en el nervio?', respuesta: 'Traba el canal de sodio, y la señal no avanza. Se pierde primero el dolor y al final la fuerza.' },
    { objetivo: 2, pregunta: '¿Cómo distingues una amida de un éster por el nombre?', respuesta: 'Contando las íes. Lidocaína y bupivacaína tienen más de una y son amidas. Benzocaína y procaína tienen una y son ésteres.' },
    { objetivo: 3, pregunta: '¿Cuál es el máximo de lidocaína sin adrenalina para un adulto de 60 kilos?', respuesta: '60 por 4,5 son 270 mg. Al 1 % serían 27 mililitros, y al 2 %, unos 13.' },
    { objetivo: 4, pregunta: '¿Cuáles son las primeras señales de que pasó mucho a la sangre?', respuesta: 'Boca dormida, sabor raro, pito en los oídos, mareo e inquietud. Pero la convulsión puede ser lo primero.' },
    { objetivo: 5, pregunta: '¿Qué le ofreces a un bebé con dolor por los dientes?', respuesta: 'Un dedo limpio que le frote la encía o un mordedor de caucho firme. Nada de geles anestésicos.' },
  ],

  resumen: [
    'El anestésico local traba el canal de sodio. Es local mientras se quede en su sitio.',
    'Amidas: más de una i, las destruye el hígado. Ésteres: una sola i, los deshace la sangre.',
    '**Lidocaína: 4,5 mg por kilo sin adrenalina y 7 con ella** [2]. Son techos, no metas.',
    'Boca dormida, pito en los oídos o una convulsión: puede ser toxicidad. Piel gris que no mejora con oxígeno: metahemoglobinemia.',
    'Nada de geles anestésicos para los dientes de un bebé, ni cremas bajo plástico en zonas grandes.',
  ],

  referencias: [
    UESHIMA, FLIDO, NAV17, FBUPI, UENO, ELBOG, BERKUN, HASCOET, FEMLA, FDADIENTE, ILICKI,
    GITMAN, NAPPE, LEELAST, ONI, LERNER, FDACREMA, EMLAULC, WALTERS,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'capacitación en farmacología', 'anestésicos locales',
    'dosis máxima de lidocaína', 'toxicidad por lidocaína', 'crema anestésica para depilación láser', 'benzocaína en bebés', 'metahemoglobinemia', 'alergia a la anestesia', 'ésteres y amidas',
  ],
};
