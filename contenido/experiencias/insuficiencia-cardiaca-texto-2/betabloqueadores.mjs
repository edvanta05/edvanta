/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o partes citadas: Craciun 2026 (dosis y precauciones), Sharma
 *     2022 (pulso y presión para empezar y para actuar) y Sharma K 2025 (tabla de
 *     farmacología; es una opinión de expertos favorable al bisoprolol y por eso
 *     solo se usa para selectividad y duración).
 *   Solo el resumen: Mäenpää 2016 (timolol en gotas), MERIT-HF, CIBIS-II, COPERNICUS, SENIORS, COMET, B-CONVINCED,
 *     Kotecha 2014 y BICS.
 *
 * NO se pudieron abrir la guía ESC de 2026 ni las fichas técnicas. Las dosis de
 * nebivolol son las del ensayo SENIORS.
 *
 * Diferencias entre fuentes: el bisoprolol se inicia con 1,25 mg en CIBIS-II y en
 * Craciun; Sharma 2022 propone 2,5 mg en un perfil de bajo riesgo. Se usa 1,25.
 * La revisión de 2026 nombra tres betabloqueadores con evidencia; el nebivolol
 * bajó el resultado combinado, pero no las muertes por separado.
 *
 * Cálculos propios: carvedilol, reducción de 35 % (19 a 48) = riesgo de 0,65
 * (0,52 a 0,81). 12,5 ÷ 25 = 50 % de la dosis objetivo; 12,5 ÷ 50 = 25 %.
 */
import { BCONVINCED, BICS, BISO_INDIA, BUSTEA, CIBIS2, COMET, COPERNICUS, CRACIUN, KOTECHA, MERIT, SENIORS, SHARMA, TIMOLOL } from './fuentes.mjs';

export default {
  titulo: 'Betabloqueadores con evidencia en IC: bisoprolol, carvedilol, metoprolol succinato y nebivolol',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Esta clase trata de una palabra pequeña, de las que van en letra gris debajo del nombre del medicamento. En una caja dice succinato y en la otra dice tartrato. Parece asunto de químicos. Para un corazón débil, es la diferencia entre un tratamiento probado y otro que perdió la comparación.' },
  objetivo: 'El objetivo de esta clase es que reconozcas los pocos betabloqueadores que sirven en la insuficiencia cardíaca, sepas cuándo se empiezan y evites que alguien los cambie o los suelte de golpe.',
  gancho: {
    titulo: 'Las dos dicen metoprolol',
    texto: 'Deyanira recoge café en una ladera de Pijao, en el Quindío. Tiene sesenta y tres años y una fracción de eyección de 30 %. Pone dos cajas sobre el mostrador, una vacía y otra recién abierta. La vacía dice metoprolol succinato, cincuenta miligramos, liberación prolongada. La nueva dice metoprolol tartrato, cincuenta miligramos. «En la otra farmacia no había de la mía y me dieron esta. Que es la misma, que solo cambia el apellido». Lleva cuatro días tomando una al día, como siempre. «¿Sí es la misma?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Un equipo del servicio farmacéutico revisa cajas de medicamentos junto a los estantes, con un lector de código de barras.',
      pie: 'Cuando falta un medicamento, el reemplazo se decide aquí. La sal y la forma de liberación también hacen parte del nombre.',
    },
    {
      tipo: 'revista', despuesDe: 2,
      src: '/img/clases/nervios-del-corazon-en-gammagrafia.webp', ancho: 793, alto: 593,
      credito: { fuente: 'Verschure DO, van Eck-Smit BLF, Somsen GA, et al. Neth Heart J. 2016;24(12):701–8, figura 3', url: 'https://doi.org/10.1007/s12471-016-0902-y', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Cuatro imágenes del tórax hechas con un marcador radiactivo: en unas el corazón apenas se ve; en otras aparece claro, y en una hay dos zonas marcadas para medirlo.',
      pie: 'Un marcador que imita a la noradrenalina muestra qué tan sanos están los nervios del corazón. En a y b, dos personas con insuficiencia cardíaca y la misma fracción de eyección, que lo captan distinto. En c, una persona sana. En d, las zonas con que se mide. El mismo número del ecocardiograma puede esconder nervios muy diferentes. No es un examen de rutina para decidir el betabloqueador.',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/bloqueo-completo-con-digoxina-y-metoprolol.webp', ancho: 748, alto: 426,
      credito: { fuente: 'Bustea C, Radu AF, Vesa CM, et al. Life (Basel). 2025;15(2):215, figura 1', url: 'https://doi.org/10.3390/life15020215', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Electrocardiograma de varias derivaciones con latidos ventriculares lentos y separados, mientras las aurículas se mueven a otro ritmo.',
      pie: 'El electrocardiograma de una mujer de ochenta y dos años que se desmayó. Las aurículas y los ventrículos laten cada uno por su lado: es un bloqueo completo. Tomaba digoxina y metoprolol a la vez, y el día anterior había vomitado. Al suspenderlos se recuperó. Después toleró bien el betabloqueador solo [11].',
    },
  ],
  activacion: [
    { pregunta: 'Si el corazón bombea poco, ¿no es peligroso darle un medicamento que lo frena?', respuesta: 'Eso se pensó durante años, y se enseñaba que estaban prohibidos. Los ensayos mostraron lo contrario: usados con calma, evitan muertes. El secreto está en cuándo se empiezan y con cuánto.' },
    { pregunta: 'Deyanira tomaba una tableta al día y sigue tomando una al día. ¿Qué cambió, si los miligramos son los mismos?', respuesta: 'Cuánto dura. La de liberación prolongada suelta el medicamento durante todo el día. La otra se va en pocas horas, y el corazón queda sin freno por la tarde y por la noche.' },
  ],
  objetivos: [
    'Identificar los betabloqueadores con evidencia en la fracción de eyección reducida y la forma farmacéutica correcta.',
    'Explicar por qué un medicamento que frena el corazón termina protegiéndolo.',
    'Reconocer si la persona está en condiciones de empezar y cuál es la dosis de inicio y la dosis objetivo.',
    'Detectar el pulso lento, los frenos duplicados y la suspensión brusca, y remitir a tiempo.',
  ],
  conceptos: [
    { icono: 'Activity', termino: 'Receptor beta 1', definicion: 'El interruptor por el que la adrenalina acelera el corazón. Los betabloqueadores lo tapan [1].' },
    { icono: 'Crosshair', termino: 'Cardioselectivo', definicion: 'Que prefiere el receptor del corazón y toca menos el de los bronquios. Bisoprolol, metoprolol y nebivolol lo son. El carvedilol no [1].' },
    { icono: 'Clock', termino: 'Liberación prolongada', definicion: 'Forma que suelta el medicamento poco a poco. Permite que un metoprolol, que por sí solo dura pocas horas, alcance para el día.' },
    { icono: 'Droplets', termino: 'Congestión', definicion: 'Líquido acumulado en los pulmones o en el cuerpo. Mientras esté presente, no es momento de empezar ni de subir un betabloqueador [2].' },
  ],
  mapa: {
    centro: 'Betabloqueador en IC',
    ramas: [
      { titulo: 'Con evidencia', icono: 'CheckCircle2', nodos: ['Bisoprolol', 'Carvedilol', 'Metoprolol succinato'] },
      { titulo: 'Con reservas', icono: 'Scale', nodos: ['Nebivolol, desde los 70 años'] },
      { titulo: 'No equivale', icono: 'XCircle', nodos: ['Metoprolol tartrato'] },
      { titulo: 'Para empezar', icono: 'Droplet', nodos: ['Estable y sin congestión', 'Pulso mayor de 60'] },
      { titulo: 'Cuidado con', icono: 'AlertTriangle', nodos: ['Digoxina', 'Verapamilo o diltiazem', 'Asma activa'] },
      { titulo: 'Nunca', icono: 'Hand', nodos: ['Soltarlo de golpe'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un apellido que sí importa',
      parrafos: [
        'El metoprolol es una sola molécula. Para hacer una tableta se une a una sal, y con esa sal viene también una manera de soltarse. El tartrato se libera de una vez. El succinato que se estudió en el corazón viene en liberación prolongada.',
        'La molécula dura poco en la sangre, con una vida media de tres a cuatro horas [1]. Haz la cuenta con Deyanira. Ella toma la tableta nueva a las cinco de la mañana, antes de subir al cafetal. A mitad de la tarde ya casi no queda nada.',
        'Las pruebas dicen lo mismo. El ensayo que mostró menos muertes con metoprolol usó **succinato**, hasta doscientos miligramos al día [3]. Otro ensayo enfrentó al tartrato con el carvedilol durante casi cinco años. Murió treinta y cuatro por ciento con carvedilol y cuarenta por ciento con tartrato [4].',
        'Por eso la revisión alineada con la guía de 2026 es tajante: el tartrato no se usa como si fuera equivalente en la insuficiencia cardíaca crónica [2]. No es un mal medicamento. Tiene otros usos. Pero no es el de Deyanira.',
      ],
    },
    {
      titulo: 'Frenar para que dure',
      parrafos: [
        'Ella misma pone la objeción: «Si el corazón lo tengo flojo, ¿por qué me lo frenan más?».',
        'Piensa en su trabajo. En plena cosecha, el que sube corriendo la loma con el canasto lleno rinde mucho el lunes. El jueves no se levanta. El corazón enfermo vive así todos los días. La adrenalina lo empuja sin descanso, y con el tiempo ese empuje mata células y deja cicatriz [1].',
        'El betabloqueador le baja el volumen a esa orden. Al comienzo el corazón late más despacio y la persona puede sentirse más cansada. Semanas después, con menos castigo, el músculo trabaja mejor.',
        '¿Y se tolera? Más de lo que se cree. En un ensayo con carvedilol entraron personas con insuficiencia cardíaca grave. Las muertes bajaron treinta y cinco por ciento, y **abandonaron menos personas con el medicamento que con el placebo** [5]. Cuéntalo cuando alguien te diga que esos remedios «no los aguanta nadie».',
      ],
    },
    {
      titulo: 'Una lista muy corta',
      parrafos: [
        'En las farmacias hay muchos betabloqueadores. Con beneficio demostrado en la fracción de eyección reducida, la revisión de 2026 nombra tres: bisoprolol, carvedilol y metoprolol succinato [2]. El atenolol y el propranolol no están ahí, aunque los tomen miles de personas para otras cosas.',
        'El bisoprolol se probó en más de dos mil seiscientas personas. Bajó las muertes en un tercio, y casi a la mitad las muertes súbitas [6]. El metoprolol succinato y el carvedilol dieron cifras muy parecidas [3,5]. No hay razón firme para decir que uno de los tres sea mejor. Lo que inclina la balanza es la persona: el carvedilol también abre los vasos, así que ayuda a quien tiene la presión alta y estorba a quien la tiene baja.',
        '¿Y el nebivolol? Merece una respuesta honesta. Se estudió en personas de setenta años o más, y algunas tenían la fracción de eyección casi normal. Redujo el conjunto de muertes y hospitalizaciones. Pero **las muertes por separado no bajaron con claridad** [7]. Es una opción que un cardiólogo puede escoger con razones, sobre todo en un adulto mayor. No es el primero de la lista.',
        'Así que hay dos preguntas para cada fórmula. ¿Está en la lista? ¿Es la forma correcta? Deyanira pasó la primera y tropezó en la segunda.',
      ],
    },
    {
      titulo: 'Primero seco, luego despacio',
      parrafos: [
        'Un betabloqueador se empieza cuando la persona está estable y ya no tiene líquido de más [2]. Si llega ahogada y con las piernas hinchadas, primero se trata eso. Frenar un corazón que está luchando por no inundarse puede empeorarlo.',
        'También se miran dos números. Una revisión de 2022 propone empezar con pulso mayor de sesenta y presión sistólica mayor de cien [8]. No son una muralla, son el terreno donde es más seguro.',
        'La dosis inicial es muy pequeña a propósito. El bisoprolol arranca en 1,25 miligramos y busca diez. El carvedilol, en 3,125 dos veces al día, y busca veinticinco. Es decir, **la meta es ocho veces la primera dosis**. El metoprolol succinato empieza con doce y medio o veinticinco, y busca doscientos [2].',
        'Subir toma semanas y pide paciencia. Se detiene si el pulso baja de cincuenta o si hay mareo [8]. La unidad tres se ocupa de ese camino. Hay un error que sí te toca prevenir desde hoy: dejar las otras tres familias en espera mientras este sube.',
        'Y hay algo que puedes enseñar en dos minutos: contar el pulso. Dos dedos en la muñeca, del lado del pulgar, después de cinco minutos de reposo, durante un minuto completo. Que lo anote con la fecha. Un cuaderno con diez pulsos le sirve más al médico que un «me siento raro».',
      ],
    },
    {
      titulo: 'El pulmón, el ritmo y los frenos repetidos',
      parrafos: [
        '«Tiene los pulmones malos, entonces no puede». Lo vas a oír. Y no es exacto. La enfermedad pulmonar obstructiva crónica, sin broncoespasmo activo, no prohíbe por sí sola un betabloqueador cardioselectivo [2]. En un ensayo con quinientas personas con esa enfermedad, el bisoprolol no evitó crisis respiratorias, pero tampoco las aumentó [9]. El asma es otra historia: ahí decide el especialista.',
        'Con la fibrilación auricular hay una sorpresa. Al juntar los datos de más de dieciocho mil personas, el betabloqueador bajó las muertes en quienes tenían el ritmo normal. **En quienes tenían fibrilación auricular no se vio ese beneficio** [10]. Se sigue usando para que el corazón no vaya desbocado. La razón es otra, y conviene saberla para no prometer de más.',
        'El peligro que más se te va a cruzar es el freno repetido. Digoxina, verapamilo y diltiazem también hacen lento el corazón. Cada uno puede estar bien formulado por su lado. Juntos pueden detener el paso de la señal entre las aurículas y los ventrículos [11].',
        'Y hay un freno que se usa por los ojos. Las gotas de timolol para el glaucoma también son un betabloqueador, y buena parte de lo que cae en el ojo termina en la sangre. Pueden causar pulso lento, desmayos y caídas [12]. Casi nadie las menciona, porque no las considera un remedio del corazón. Pregunta por ellas con nombre propio.',
      ],
    },
    {
      titulo: 'La caja correcta',
      parrafos: [
        'Le mides el pulso a Deyanira: noventa y dos. La última vez, con la caja vacía, tenía sesenta y ocho. No se ha hinchado ni se ahoga. Todavía está a tiempo.',
        'Tú no conviertes una dosis en otra por tu cuenta ni le mandas tomar dos tabletas. Ni le dices que la bote y espere. Quedarse sin nada tampoco sirve, porque la suspensión brusca puede empeorar la insuficiencia cardíaca [2]. Ni siquiera en medio de una descompensación suele convenir: en un ensayo, quienes siguieron con él mejoraron igual, y a los tres meses eran más los que aún lo tomaban [13].',
        'Llamas al médico con tres frases. Recibió tartrato en lugar de succinato, una vez al día, hace cuatro días. El pulso pasó de sesenta y ocho a noventa y dos. En tu farmacia hay succinato de cincuenta. Él confirma, y ella sale con su caja de siempre.',
        'Antes de irse, le pide prestado el esfero y encierra en un círculo la palabra succinato. Luego dobla la caja vacía y la guarda en el bolsillo del delantal. «La próxima vez muestro esta», dice. «El apellido completo».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Riesgo de morir con cada betabloqueador, comparado con placebo',
      alt: 'Bisoprolol, metoprolol succinato y carvedilol bajaron las muertes cerca de un tercio; con nebivolol la diferencia no fue clara.',
      eje: 'Riesgo de muerte comparado con placebo; 1 significa igual',
      barras: [
        { etiqueta: 'Bisoprolol', valor: 0.66, min: 0.54, max: 0.81, rotulo: '0,66', tono: 'bien' },
        { etiqueta: 'Metoprolol succinato', valor: 0.66, min: 0.53, max: 0.81, rotulo: '0,66', tono: 'bien' },
        { etiqueta: 'Carvedilol', valor: 0.65, min: 0.52, max: 0.81, rotulo: '0,65', tono: 'bien' },
        { etiqueta: 'Nebivolol, desde 70 años', valor: 0.88, min: 0.71, max: 1.08, rotulo: '0,88', tono: 'normal' },
      ],
      referencia: { valor: 1, texto: 'Igual que el placebo' },
      nota: 'La línea de cada barra es el margen de error. La del nebivolol cruza el 1: no se puede asegurar que baje las muertes. Son ensayos distintos, no una comparación directa.',
      fuente: 'referencias 3, 5, 6 y 7.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Cuatro betabloqueadores para reconocer en una fórmula',
      alt: 'Todos empiezan con una dosis muy pequeña y buscan una varias veces mayor; solo el carvedilol se toma dos veces al día.',
      columnas: ['Medicamento', 'Inicio', 'Dosis objetivo', 'En qué fijarte'],
      filas: [
        ['Bisoprolol', '1,25 mg al día', '10 mg al día', 'Cardioselectivo. No confundas 1,25 con 12,5'],
        ['Carvedilol', '3,125 mg cada 12 horas', '25 mg cada 12 horas; 50 mg en algunas personas de más de 85 kg', 'También abre los vasos: baja más la presión'],
        ['Metoprolol succinato', '12,5 a 25 mg al día', '200 mg al día', 'Que diga succinato y liberación prolongada'],
        ['Nebivolol', '1,25 mg al día', '10 mg al día', 'Dosis del ensayo en personas de 70 años o más [7]'],
      ],
      nota: 'Los tres primeros salen de la revisión alineada con la guía de 2026. Revisa la ficha del producto antes de partir una tableta de liberación prolongada: no se tritura ni se mastica.',
      fuente: 'referencias 1, 2 y 7.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Llega una fórmula de betabloqueador',
      alt: 'La congestión, el desmayo o un pulso menor de cincuenta se remiten; la sal equivocada y los frenos repetidos se consultan antes de entregar.',
      preguntas: [
        { pregunta: '¿Se desmayó, tiene pulso menor de 50 o está ahogado?', respuestas: [
          { cuando: 'Sí', hacer: 'Remite ya. No es momento de empezar ni de subir.', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue con la fórmula.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Es bisoprolol, carvedilol, metoprolol succinato o nebivolol?', respuestas: [
          { cuando: 'Sí', hacer: 'Confirma dosis y frecuencia.', tono: 'bien', sigue: true },
          { cuando: 'No, o no dice la sal', hacer: 'Llama y aclara antes de entregar.', tono: 'alerta' },
        ] },
        { pregunta: '¿Toma digoxina, verapamilo, diltiazem o gotas de timolol?', respuestas: [
          { cuando: 'Sí', hacer: 'Mide el pulso y consulta la combinación con el médico.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pasa a la última pregunta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Tiene asma o silbidos en el pecho?', respuestas: [
          { cuando: 'Sí', hacer: 'Pregunta si el médico lo sabe, antes de la primera toma.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Entrega y enseña a contar el pulso.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con las referencias 2 y 8.',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'idea',
      titulo: 'Lee el nombre completo',
      texto: 'Molécula, sal y forma de liberación. Si una de las tres cambia, no es un cambio de marca. En la insuficiencia cardíaca, metoprolol sin apellido es una fórmula incompleta.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una persona lleva diez días con carvedilol. Dice que se cansa un poco más, sin ahogo ni hinchazón, con pulso de 66. ¿Qué le explicas?',
      opciones: [
        { texto: 'Que el medicamento le cayó mal y conviene que lo deje desde esta noche.', correcta: false, retro: 'Dejarlo de golpe puede empeorar la insuficiencia cardíaca [2]. Y nada en su relato es una señal de alarma.' },
        { texto: 'Que puede pasar al comienzo y que el corazón necesita semanas para ganar.', correcta: true, retro: 'Eso es. Le dices además qué cambiaría la respuesta: ahogo, aumento de peso, desmayo o pulso por debajo de cincuenta.' },
        { texto: 'Que el cansancio prueba que su corazón ya no responde al tratamiento.', correcta: false, retro: 'El beneficio llega después de que el corazón descansa. Diez días es muy pronto para concluir algo así.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un hombre sale de urgencias con las piernas hinchadas y ahogo al acostarse. En la fórmula le agregaron bisoprolol, que nunca había tomado. ¿Qué haces?',
      opciones: [
        { texto: 'Lo entregas, porque el bisoprolol es uno de los que tienen evidencia.', correcta: false, retro: 'El medicamento es el correcto. El momento no: se empieza cuando ya no hay congestión [2].' },
        { texto: 'Le sugieres tomar la mitad de la tableta hasta que baje la hinchazón.', correcta: false, retro: 'Cambiar la dosis no te corresponde, y la mitad tampoco es para alguien congestionado.' },
        { texto: 'Llamas antes de entregar y cuentas que todavía está congestionado.', correcta: true, retro: 'Correcto. El médico decidirá si primero se saca el líquido. Y si se ahoga en reposo, vuelve a urgencias.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Busca el apellido en la ficha', texto: 'Abre el metoprolol y busca qué sal y qué forma de liberación describe la ficha. Después piensa si es la que necesita Deyanira.', boton: 'Ver metoprolol', ruta: '/vademecum/metoprolol' },
    { titulo: 'Cuando el ritmo complica la fórmula', texto: 'Resuelve casos de fibrilación auricular y encuentra los frenos repetidos.', boton: 'Resolver casos', ruta: '/casos-clinicos/fibrilacion-auricular' },
  ],
  ejemploResuelto: {
    titulo: 'Pulso de cuarenta y ocho',
    enunciado: 'Un hombre de setenta y cuatro años con fracción de eyección de 35 % toma bisoprolol 5 mg al día desde hace seis meses. Siempre tuvo el pulso cerca de 62. Hoy tiene 48 y está mareado. Cuenta que hace una semana otro médico le dio «algo para las palpitaciones». Es diltiazem.',
    pasos: [
      { titulo: 'Decide primero si es urgente', accion: 'Pregunta por desmayo, dolor en el pecho y ahogo. Solo está mareado, pero el pulso está por debajo de 50.', porque: 'Por debajo de 50 hay que reconsiderar el tratamiento [8], y con síntomas se valora el mismo día.' },
      { titulo: 'Pregunta qué cambió', accion: 'El bisoprolol lleva seis meses igual. Lo nuevo es el diltiazem.', porque: 'Culpar al medicamento de siempre es la salida fácil. La fecha del cambio apunta a otro lado.' },
      { titulo: 'Reconoce el freno repetido', accion: 'Los dos hacen lento el corazón y la conducción.', porque: 'Además, el diltiazem se evita cuando la fracción de eyección está reducida [2].' },
      { titulo: 'Protege lo que sirve', accion: 'Al llamar, aclara que el bisoprolol hace parte de la terapia fundamental.', porque: 'Si no lo dices, es posible que suspendan el que evita muertes y dejen el que sobra.' },
      { titulo: 'Asegura la valoración', accion: 'Consigue que lo vean hoy, con un electrocardiograma.', porque: 'Un mareo con ese pulso puede ser un bloqueo. No se resuelve por teléfono ni en el mostrador.' },
    ],
    conclusion: 'Remisión el mismo día, con el nombre del medicamento nuevo y la fecha en que empezó. El médico decide cuál se retira.',
  },
  practica: {
    titulo: '¿Qué tan lejos está de la meta?',
    objetivo: 3,
    enunciado: 'Dos personas toman carvedilol 12,5 mg cada 12 horas. La primera pesa 68 kilos, tiene pulso de 58 y presión de 98 sobre 60 con mareo al levantarse. La segunda pesa 94 kilos, con pulso de 78 y presión de 124 sobre 76, sin síntomas.',
    preguntas: ['¿Qué porcentaje de la dosis objetivo toma cada una?', '¿A cuál le preguntarías al médico si se le puede subir?', '¿Qué revisarías en la otra antes de pensar en bajarle el carvedilol?'],
    pistas: ['La dosis objetivo no es igual para las dos: mira el peso en la tabla.', 'Fíjate en el pulso y en la presión, no solo en los miligramos.', 'Hay medicamentos que bajan la presión sin proteger el corazón.'],
    solucion: [
      'La primera va en la mitad: 12,5 de 25. La segunda pesa más de 85 kilos, y en algunas personas así se buscan 50 mg cada 12 horas; frente a esa meta va en la cuarta parte.',
      'A la segunda. Tiene pulso y presión de sobra, y ningún síntoma. Lleva la pregunta con esos datos.',
      'En la primera, primero se buscan otros medicamentos que bajen la presión y no traten la insuficiencia cardíaca, y un diurético alto sin congestión. Ese hallazgo se le informa al médico.',
      'Tomar la misma dosis no significa estar en el mismo punto. Para la primera, 12,5 mg quizá sea su dosis. Para la segunda es una escala.',
    ],
  },
  caso: {
    titulo: 'Los pulmones o el corazón',
    objetivo: [1, 4],
    contexto: 'Un hombre de sesenta y nueve años con enfermedad pulmonar obstructiva crónica, sin asma, y fracción de eyección de 32 % toma metoprolol succinato 100 mg al día. Está estable, con pulso de 64, sin silbidos. Trae una nota de una jornada de salud: «Suspender betabloqueador por EPOC».',
    pregunta: '¿Qué respuesta das?',
    opciones: [
      { texto: 'Que lo deje hoy, porque los betabloqueadores están prohibidos en enfermedades del pulmón.', correcta: false, retro: 'Sin broncoespasmo activo, esta enfermedad no lo prohíbe por sí sola [2]. Y dejarlo hoy sería una suspensión brusca.' },
      { texto: 'Que lo cambie por carvedilol, que es el que mejor se lleva con los pulmones.', correcta: false, retro: 'Es al revés. El carvedilol también bloquea los receptores de los bronquios [1].' },
      { texto: 'Que lo tome un día sí y otro no, para que los pulmones tengan descanso.', correcta: false, retro: 'Eso deja el corazón entrando y saliendo de la protección. No tiene respaldo y puede ser peligroso.' },
      { texto: 'Que no lo suspenda, y contactas al médico tratante para aclarar esa nota.', correcta: true, retro: 'Correcto. Está estable, usa uno cardioselectivo y respira sin silbidos. El médico que lo formuló debe conocer la nota y dejar por escrito la decisión.' },
    ],
  },
  errores: [
    { error: 'Reemplazar metoprolol succinato por tartrato porque «es la misma molécula».', correccion: 'Cambian la duración y la evidencia. El tartrato perdió frente al carvedilol [4]. Aclara con el médico antes de entregar.' },
    { error: 'Empezar o subir la dosis en alguien hinchado y ahogado.', correccion: 'Primero se trata la congestión. Si ya lo tomaba, no se le suspende sin orden médica [13].' },
    { error: 'Decir que quien tiene EPOC no puede usarlo.', correccion: 'Sin broncoespasmo activo se puede usar uno cardioselectivo. El asma sí obliga a consultar al especialista.' },
    { error: 'No preguntar por las gotas para los ojos.', correccion: 'El timolol oftálmico es otro betabloqueador. Sumado al de la tableta puede bajar mucho el pulso.' },
    { error: 'Prometer que con fibrilación auricular también alarga la vida.', correccion: 'En ese grupo no se vio menos mortalidad [10]. Sirve para controlar la frecuencia.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Nombra los tres con evidencia más firme.', respuesta: 'Bisoprolol, carvedilol y metoprolol succinato de liberación prolongada. El nebivolol se estudió desde los setenta años y no bajó con claridad las muertes.' },
    { objetivo: 2, pregunta: '¿Por qué frenar un corazón débil termina ayudándolo?', respuesta: 'Porque la adrenalina constante lo desgasta, mata células y deja cicatriz. Con menos estímulo, el músculo se recupera en semanas.' },
    { objetivo: 3, pregunta: '¿Qué debe cumplir la persona para empezar?', respuesta: 'Estar estable y sin congestión. Da más seguridad un pulso mayor de sesenta y una sistólica mayor de cien.' },
    { objetivo: 3, pregunta: '¿Cuáles son la primera dosis y la meta del bisoprolol?', respuesta: 'Empieza en 1,25 mg al día y busca 10 mg al día, ocho veces más, si se tolera.' },
    { objetivo: 4, pregunta: '¿Qué medicamentos buscas cuando el pulso está muy lento?', respuesta: 'Digoxina, verapamilo, diltiazem y gotas de timolol. Con pulso menor de cincuenta o desmayo, la persona se remite.' },
  ],
  resumen: [
    'Tres nombres con evidencia: bisoprolol, carvedilol y metoprolol **succinato** [2]. El tartrato no los reemplaza.',
    'Frenan la adrenalina que desgasta el corazón. El alivio llega semanas después.',
    'Se empiezan sin congestión, con dosis muy bajas, y se suben poco a poco.',
    'Digoxina, verapamilo, diltiazem y timolol suman freno. Cuenta el pulso.',
    'No se sueltan de golpe, ni por EPOC estable ni porque se acabó la caja.',
  ],
  referencias: [BISO_INDIA, CRACIUN, MERIT, COMET, COPERNICUS, CIBIS2, SENIORS, SHARMA,
    BICS, KOTECHA, BUSTEA, TIMOLOL, BCONVINCED],
  keywords: ['betabloqueadores insuficiencia cardíaca', 'metoprolol succinato', 'metoprolol tartrato', 'bisoprolol', 'carvedilol dosis', 'nebivolol', 'EPOC y betabloqueador', 'bradicardia', 'FEVI reducida'],
};
