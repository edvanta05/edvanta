/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: Arin 2017 (células, receptores y pH), Hungin 2026
 *     (antagonistas H2 de noche y con la comida), Strand 2017, Haruma 2023
 *     (gastrina e hiperplasia), Helgadottir 2019 (rebote), Kulnigg-Dabsch 2016
 *     y Ogawa 2019 (imagen);
 *   resumen: Schubert 2015 (para qué sirve el ácido, café, somatostatina).
 *
 * Hungin 2026 fue financiado por Reckitt, fabricante de un alginato. Aquí se
 * usa solo para la inhibición de noche (cerca de 70 %) y con comida (50 % o
 * menos), que explica por la fisiología.
 *
 * Cálculo propio: seis unidades de pH son 10 elevado a 6, un millón de veces.
 */
import {
  ARIN, HARUMA, HELGADOTTIR, HUNGIN, KULNIGG, OGAWA, SCHUBERT,
  STRAND,
} from './fuentes.mjs';

export default {
  titulo: 'Regulación de la secreción ácida: célula parietal, histamina, gastrina y acetilcolina',
  estiloCitas: 'vancouver',
  duracion: 23,

  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Hoy vamos a entrar a la fábrica. Antes de hablar de pastillas hay que conocer la máquina que esas pastillas frenan, y quién le da las órdenes. No te asustes con los nombres. Son tres mensajeros, un freno y un motor. Con eso se entiende casi toda la unidad.',
  },
  objetivo: 'Vas a poder explicar cómo se fabrica el ácido del estómago y por qué un medicamento que funciona de noche puede quedarse corto a la hora de comer.',
  gancho: {
    titulo: 'La pastilla que solo sirve de noche',
    texto: 'Wilmer cata café en Pitalito. Un día de cosecha prueba sesenta tazas: huele, sorbe con ruido, escupe y anota. A media mañana le sube un ardor que le daña el paladar, y el paladar es su sueldo. Le recomendaron famotidina. La toma al acostarse y duerme como un niño. Entonces pensó que lo lógico era tomarla también antes de catar. No le sirvió ni la mitad. Es la misma caja, la misma dosis y el mismo estómago. «¿Será que de día no me hace?», pregunta en el mostrador. No es una pregunta tonta. Es la mejor pregunta de fisiología que te van a hacer este mes.',
  },

  ilustraciones: [
    {
      tipo: 'foto',
      despuesDe: 0,
      src: '/img/recursos/vademecum-1280.webp',
      ancho: 1280,
      alto: 543,
      alt: 'Farmacéutica de bata blanca lee un libro abierto junto a una biblioteca.',
      pie: 'La respuesta para Wilmer no está en la caja. Está en cómo se fabrica el ácido.',
    },
    {
      tipo: 'revista',
      despuesDe: 2,
      src: '/img/clases/bomba-de-protones-tenida-en-celulas-parietales.webp',
      ancho: 709,
      alto: 222,
      alt: 'Dos microscopías de mucosa del estómago humano: a la izquierda las células parietales se ven azules y a la derecha verdes, con puntos café o rojos de la bacteria en su interior.',
      pie: 'Células parietales humanas de verdad. El color azul, y el verde en la otra foto, marcan la bomba que saca el ácido: llena casi toda la célula. Los puntos café y rojos son Helicobacter pylori, que logró meterse en los canales por donde sale el ácido [4].',
      credito: {
        fuente: 'Ogawa T, Wada Y, Takemura K, et al. Helicobacter. 2019;24(4):e12598, figura 3',
        url: 'https://doi.org/10.1111/hel.12598',
        licencia: 'CC BY 4.0',
        cambios: 'Recorte: se muestra solo la fila superior, paneles A y B.',
      },
    },
    {
      tipo: 'revista',
      despuesDe: 3,
      src: '/img/clases/senales-de-la-celula-parietal.webp',
      ancho: 773,
      alto: 308,
      alt: 'Esquema en inglés del estómago con las neuronas, la célula que libera histamina, la célula que libera gastrina, la que libera somatostatina y la célula parietal que recibe todas las órdenes.',
      pie: 'El mapa de los mensajeros, en inglés. Busca a la célula parietal y sigue las flechas que le llegan: acetilcolina desde el nervio, histamina desde la vecina y gastrina desde la salida del estómago. La somatostatina es la que frena [2].',
      credito: {
        fuente: 'Arin RM, Gorostidi A, Navarro-Imaz H, et al. Front Physiol. 2017;8:737, figura 1',
        url: 'https://doi.org/10.3389/fphys.2017.00737',
        licencia: 'CC BY 4.0',
        cambios: 'Sin cambios en la figura; se convirtió a formato web.',
      },
    },
    {
      tipo: 'revista',
      despuesDe: 4,
      src: '/img/clases/celulas-de-gastrina-antes-y-despues.webp',
      ancho: 708,
      alto: 282,
      alt: 'Dos microscopías de la salida del estómago: en la primera hay pocas células teñidas de café y en la segunda muchas más, formando hileras.',
      pie: 'En café, las células que fabrican gastrina. A un lado, la cantidad normal. Al otro, en alguien que lleva mucho tiempo con el ácido frenado por vonoprazán: hay muchas más [6]. El cuerpo está pidiendo ácido a gritos.',
      credito: {
        fuente: 'Haruma K, Kinoshita Y, Yao T, et al. BMC Gastroenterol. 2023;23:139, figura 2',
        url: 'https://doi.org/10.1186/s12876-023-02772-w',
        licencia: 'CC BY 4.0',
        cambios: 'Sin cambios en la figura; se convirtió a formato web.',
      },
    },
  ],

  activacion: [
    { pregunta: 'Si el estómago fabrica un ácido capaz de atacar un hueso, ¿por qué no se digiere a sí mismo?', respuesta: 'Porque el ácido se fabrica afuera de la célula, en un canal, y la mucosa se cubre de moco y se renueva. Cuando esa defensa falla aparecen las erosiones y las úlceras.' },
    { pregunta: '¿Qué crees que despierta primero al estómago: el bocado o el olor?', respuesta: 'El olor puede ganarle. El nervio vago avisa antes de que la comida llegue. Por eso Wilmer empieza a producir ácido con la primera taza que huele.' },
  ],

  objetivos: [
    'Describir qué hace la célula parietal y cómo saca el ácido hacia el estómago.',
    'Explicar cómo actúan la acetilcolina, la gastrina y la histamina, y quién las frena.',
    'Relacionar cada mensajero con el medicamento que lo bloquea o que actúa después de él.',
    'Anticipar qué hace el cuerpo cuando el ácido se frena por mucho tiempo.',
  ],

  conceptos: [
    { icono: 'Beaker', termino: 'Célula parietal', definicion: 'La que fabrica el ácido. Casi todas, un 95 %, viven en el fondo y el cuerpo del estómago [1].' },
    { icono: 'Zap', termino: 'Bomba de protones', definicion: 'El motor que saca hidrógeno hacia el estómago y mete potasio a cambio. Gasta energía en cada vuelta [2].' },
    { icono: 'Flame', termino: 'Histamina', definicion: 'El mensajero más insistente. La libera una célula vecina de la parietal, que los libros llaman enterocromafín.' },
    { icono: 'Activity', termino: 'Gastrina', definicion: 'Hormona que nace cerca de la salida del estómago cuando llega comida. Viaja por la sangre y ordena más ácido, sobre todo a través de la histamina [2].' },
    { icono: 'Lock', termino: 'Somatostatina', definicion: 'El freno. Le dice a la gastrina que se calle cuando ya hay suficiente ácido [2].' },
  ],

  mapa: {
    centro: 'Quién manda sobre el ácido',
    ramas: [
      { titulo: 'Aceleran', icono: 'Zap', nodos: ['Acetilcolina: el nervio', 'Gastrina: la sangre', 'Histamina: la vecina'] },
      { titulo: 'Frena', icono: 'Lock', nodos: ['Somatostatina'] },
      { titulo: 'El motor', icono: 'RefreshCw', nodos: ['Saca hidrógeno', 'Mete potasio', 'Gasta energía'] },
      { titulo: 'Dónde se bloquea', icono: 'Target', nodos: ['Receptor de histamina', 'Bomba, para siempre', 'Bomba, por un rato'] },
      { titulo: 'Si se frena mucho', icono: 'LineChart', nodos: ['Sube la gastrina', 'Crecen las células', 'Rebote al suspender'] },
    ],
  },

  secciones: [
    {
      titulo: 'Un líquido que pocos envases aguantarían',
      parrafos: [
        'El jugo del estómago tiene un pH entre uno y dos. En cambio, dentro de la célula que lo fabrica el pH es casi neutro. La diferencia es de unas seis unidades [2]. Dicho así suena a poco. Pero cada unidad multiplica por diez. Seis unidades son **un millón de veces más ácido** a un lado de la membrana que al otro. Mantener esa pared cuesta energía, y la célula la paga cada vez que comes.',
        '¿Para qué tanto? El ácido ayuda a digerir la proteína. Ayuda a absorber el hierro, el calcio y la vitamina B12. Y mata buena parte de los microbios que nos comemos sin darnos cuenta [1]. No es un defecto de diseño. Es un portero.',
        'Guarda esa lista de tareas, porque es la misma que vas a revisar cuando alguien lleve diez años sin ácido. Hierro, calcio, vitamina B12, infecciones. Los efectos discutidos de los antisecretores salen casi todos de ahí.',
      ],
    },
    {
      titulo: 'La célula que se transforma',
      parrafos: [
        'Imagina un trapiche a las tres de la mañana. Los molinos existen, pero están guardados. Nadie los oye. Así vive la célula parietal en reposo. Tiene las bombas, muchísimas, metidas en bolsitas dentro de la célula. Ahí adentro no botan ácido a ninguna parte.',
        'Llega la orden y pasa algo precioso. Las bolsitas corren hacia la superficie y se funden con ella. La célula se arruga hacia adentro y forma canales largos, llenos de bombas. Cambia tanto de forma que al microscopio parece otra [2]. Ahora sí: cada bomba saca un hidrógeno y mete un potasio, una y otra vez, gastando energía.',
        'Fíjate en el detalle elegante: el ácido nunca existe dentro de la célula. Se arma afuera, en el canal, cuando el hidrógeno se encuentra con el cloro. Es como preparar una mezcla corrosiva sacando los ingredientes por dos ventanas distintas, para que se junten en el patio y no en la cocina.',
        'Cuando la comida se va, las bombas vuelven a la bolsa. **La bomba guardada no trabaja, y tampoco se deja atrapar por los medicamentos que solo la bloquean cuando está encendida.** Esa frase es la semilla de la próxima clase. Una sola dosis de omeprazol frena más o menos dos de cada tres bombas, porque las demás estaban dormidas [3].',
      ],
    },
    {
      titulo: 'Tres que tocan la puerta',
      parrafos: [
        'La célula parietal no decide sola. Recibe a tres mensajeros.',
        'El primero es el nervio vago, que habla con **acetilcolina**. Es el que se adelanta: la comida todavía está en el plato y él ya avisó. Es rápido, porque llega por cable.',
        'El segundo es la **gastrina**. La fabrican unas células de la parte baja del estómago, cuando sienten las proteínas de la comida o cuando el vago las despierta. No llega por cable. Llega por la sangre, como quien manda una circular a toda la planta [2].',
        'El tercero es la **histamina**. Vive al lado. La suelta una célula vecina, y aquí está el truco del sistema: la gastrina, más que gritarle a la parietal, le grita a esa vecina, y la vecina suelta la histamina [2]. Por eso la histamina es la voz que más se oye, aunque muchas veces repita la orden de otro.',
        'Cada uno toca una cerradura distinta. La acetilcolina abre una puerta que por dentro usa calcio. La histamina abre la suya, el receptor H2, que usa otra señal. Todas terminan en el mismo sitio: sacar las bombas de la bolsa. Y hay más gente en la fila. **El café también estimula el ácido** [1]. Wilmer trabaja, literalmente, con el dedo en el timbre.',
      ],
    },
    {
      titulo: 'El freno, y lo que pasa si lo sueltas',
      parrafos: [
        'Una fábrica sin freno se incendia. El freno se llama **somatostatina**. Cuando sube la gastrina, unas células vecinas sueltan somatostatina, y ella le baja la voz a la gastrina [2]. Es un termostato. Subes, te freno. Bajas, te suelto.',
        'Ahora piensa como farmacéutico. ¿Qué pasa si durante meses le quitas el ácido al estómago con una cápsula diaria? El termostato lee «falta ácido» y suelta el freno. La gastrina sube y se queda alta. Y la gastrina, además de dar órdenes, hace crecer. Las células que fabrican histamina se multiplican [5].',
        '¿Y eso es peligroso? En Japón siguieron durante tres años a 202 personas que tomaban un antisecretor potente todos los días. La gastrina subió. Las biopsias mostraron que las células parietales habían crecido en la mayoría. Pero en ese tiempo no encontraron cambios de cáncer en el estómago [6]. Tres años es bastante y no es toda la vida. Por eso todavía se vigila.',
        'No pasa nada visible mientras la cápsula siga ahí, porque el motor está bloqueado. El problema aparece el día que se suspende. Hay más células, más histamina y más ganas de producir. Durante unas semanas sale más ácido que antes de empezar. Se llama **rebote**, y en la clase de deprescripción va a ser el protagonista.',
        'También existe el camino contrario. En la gastritis autoinmune, las defensas destruyen a las células parietales. Sin ellas no hay ácido y tampoco se absorbe la vitamina B12 [7]. Es un buen recordatorio: no toda falta de B12 es culpa de una pastilla.',
      ],
    },
    {
      titulo: 'Tres sitios donde se puede cortar',
      parrafos: [
        'Con el plano en la mano, los medicamentos se ordenan solos.',
        'Puedes **taparle el oído a la histamina**. Eso hacen la famotidina y sus parientes, los antiH2. Puedes **trabar el motor** para que esa bomba no vuelva a girar. Eso hacen el omeprazol y los demás inhibidores de la bomba. O puedes **ocupar el puesto del potasio** por unas horas, que es lo que hacen los bloqueadores más nuevos, como el vonoprazán. Y hay un cuarto camino, que no toca la fábrica: neutralizar el ácido que ya salió, como hacen los antiácidos.',
        'Mientras más cerca del motor cortas, menos importa quién dio la orden. Si trabas la bomba, da igual que grite el nervio, la gastrina o la histamina. Si solo tapas a la histamina, las otras dos voces siguen sonando.',
        '**Ahí está la respuesta de Wilmer.** De noche, con el estómago vacío, la voz que más suena es la histamina. La famotidina le tapa la boca y el ácido baja cerca de un 70 %. Pero con la comida entran las otras dos, y el efecto suele quedarse en la mitad o menos [8]. En una mañana de cata, con sesenta aromas despertando al nervio y un café que además empuja, la famotidina está peleando sola contra tres.',
        'La pastilla sí le hace de día. Lo que cambia es el ruido de la fábrica. El químico farmacéutico se lo explicó con una servilleta: tres timbres, un motor. No le cambió el tratamiento por su cuenta. Le propuso contarle a su médico que el ardor es a media mañana, casi todos los días, desde hace dos meses. Con ese dato la decisión es otra. Wilmer dobló la servilleta y la guardó. Dijo que era la primera vez que alguien le explicaba el estómago como se explica una cosecha.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'esquema',
      despuesDe: 3,
      titulo: 'Tres mensajeros, un freno y un motor',
      alt: 'Esquema: la comida activa el nervio vago, la gastrina y la histamina, que ordenan a la célula parietal sacar ácido; la somatostatina frena.',
      origen: 'Llega el olor o la comida',
      nodos: [
        { dibujo: 'cerebro', titulo: 'Nervio vago', efecto: 'Acetilcolina: acelera', texto: 'Avisa primero. Le habla a la parietal y también a las células de gastrina e histamina.', tono: 'alerta' },
        { icono: 'Activity', titulo: 'Células de gastrina', efecto: 'Gastrina: acelera', texto: 'Sienten la proteína y mandan la orden por la sangre.', tono: 'alerta' },
        { icono: 'Flame', titulo: 'Célula vecina', efecto: 'Histamina: acelera', texto: 'Traduce la orden de la gastrina y la repite al oído de la parietal.', tono: 'alto' },
        { icono: 'Lock', titulo: 'Células de somatostatina', efecto: 'Frenan', texto: 'Le bajan la voz a la gastrina cuando ya hubo suficiente.', tono: 'bien' },
        { dibujo: 'celula', titulo: 'Célula parietal', efecto: 'Saca hidrógeno, mete potasio', texto: 'Recibe todas las órdenes y enciende las bombas.', tono: 'normal' },
      ],
      resultado: 'Ácido con un pH entre uno y dos. Si se frena por meses, la gastrina sube para compensar.',
    },
    {
      tipo: 'grafico',
      despuesDe: 5,
      titulo: 'Cuánto baja el ácido con un antiH2, según la hora',
      alt: 'Gráfico de barras: la inhibición con un antagonista H2 es de cerca de 70 por ciento de noche y de 50 por ciento o menos con la comida.',
      eje: 'Porcentaje de ácido que se deja de producir',
      barras: [
        { etiqueta: 'De noche, con el estómago vacío', valor: 70, rotulo: 'cerca de 70 %', tono: 'bien' },
        { etiqueta: 'Con la comida', valor: 50, rotulo: '50 % o menos', tono: 'alerta' },
      ],
      nota: 'Son valores aproximados de una revisión. El artículo fue financiado por una empresa que fabrica un alginato.',
      fuente: 'Hungin y colaboradores, 2026 [8].',
    },
    {
      tipo: 'tabla',
      despuesDe: 5,
      titulo: 'Dónde corta cada grupo',
      alt: 'Tabla con cuatro grupos de medicamentos, el punto donde actúan y qué voces siguen sonando.',
      columnas: ['Grupo', 'Dónde actúa', 'Qué queda sin tapar'],
      filas: [
        ['AntiH2, como la famotidina', 'Receptor de la histamina', 'El nervio y parte de la gastrina, sobre todo al comer'],
        ['Inhibidores de la bomba, como el omeprazol', 'La bomba encendida, de forma permanente [3]', 'Las bombas que estaban dormidas ese día'],
        ['Bloqueadores del potasio, como el vonoprazán', 'El puesto del potasio en la bomba, por horas', 'Muy poco mientras dura el efecto'],
        ['Antiácidos', 'El ácido que ya salió', 'Toda la fábrica: sigue produciendo'],
      ],
    },
    {
      tipo: 'clave',
      variante: 'idea',
      despuesDe: 2,
      titulo: 'La imagen que hay que guardar',
      texto: 'Bombas en la bolsa, no hay ácido. Bombas en la superficie, hay ácido. Comer las saca. Por eso, en este tema, la hora de la pastilla importa tanto como la pastilla.',
    },
  ],

  pausas: [
    {
      despuesDe: 2,
      objetivo: 1,
      pregunta: '¿Qué cambia en la célula parietal cuando empieza a fabricar ácido?',
      opciones: [
        { texto: 'Las bombas guardadas en bolsitas pasan a la superficie, en canales.', correcta: true, retro: 'Así es. Las bombas ya existían. Lo que hace la orden es ponerlas en su puesto.' },
        { texto: 'La célula fabrica bombas nuevas en pocos segundos, a partir de la comida.', correcta: false, retro: 'Fabricar una bomba toma muchas horas. Lo rápido es moverlas de la bolsa a la superficie.' },
        { texto: 'El ácido guardado dentro de la célula se libera de golpe al comer.', correcta: false, retro: 'Dentro de la célula el pH es casi neutro. Si guardara el ácido adentro, se destruiría.' },
      ],
    },
    {
      despuesDe: 4,
      objetivo: 4,
      pregunta: 'Alguien toma un antisecretor desde hace un año. ¿Qué esperas encontrar en su sangre?',
      opciones: [
        { texto: 'Gastrina baja, porque el estómago está descansando.', correcta: false, retro: 'Es al contrario. Sin ácido, el freno se suelta y la gastrina sube.' },
        { texto: 'Gastrina normal, porque la pastilla solo actúa en el estómago.', correcta: false, retro: 'La pastilla actúa en el estómago, pero el termostato lee la falta de ácido y responde por la sangre.' },
        { texto: 'Gastrina alta, porque el cuerpo intenta compensar.', correcta: true, retro: 'Correcto. Y esa gastrina hace crecer a las células de histamina. De ahí sale el rebote cuando se suspende.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 3, titulo: 'Refresca receptores y señales', texto: 'Preguntas de receptores, agonistas y antagonistas para afianzar lo que acabas de leer.', boton: 'Practicar farmacología', ruta: '/examenes/examen-de-farmacologia-general' },
    { titulo: 'Lleva la fisiología a un paciente', texto: 'Una persona con úlcera y la bacteria que vive en estos canales. Decide qué hacer primero.', boton: 'Resolver el caso', ruta: '/casos-clinicos/helicobacter-pylori' },
  ],

  ejemploResuelto: {
    titulo: 'Por qué falló un medicamento que sí es bueno',
    enunciado: 'Una señora toma famotidina por la noche para un ardor nocturno. La primera semana le fue muy bien. En la tercera dice que «ya se le acostumbró el cuerpo». No ha cambiado de comida ni de marca.',
    pasos: [
      { titulo: 'Ubica dónde actúa', accion: 'La famotidina tapa el receptor de la histamina en la célula parietal.', porque: 'Si sabes dónde corta, sabes qué caminos quedaron abiertos.' },
      { titulo: 'Piensa en la respuesta del cuerpo', accion: 'Al bajar el ácido, la gastrina empieza a subir y empuja a la vecina a soltar más histamina.', porque: 'Más histamina compite por el mismo receptor. El bloqueo pierde fuerza.' },
      { titulo: 'Compara con lo publicado', accion: 'La pérdida de efecto de los antiH2 se describe desde los primeros tres a cinco días de uso continuo [3].', porque: 'Lo que cuenta la señora tiene nombre: taquifilaxia. No es imaginación ni una marca mala.' },
      { titulo: 'Propón', accion: 'Se conversa con su médico si conviene usarla solo las noches difíciles, o cambiar de estrategia si el ardor es diario.', porque: 'Usada de vez en cuando conserva mejor su efecto. Subir la dosis no arregla la causa.' },
    ],
    conclusion: 'El cuerpo no se acostumbró por terco. Se defendió, como lo haría cualquier termostato.',
  },

  practica: {
    titulo: 'Tres pacientes, tres timbres',
    objetivo: [2, 3],
    enunciado: 'Llegan tres personas. Ana produce mucho ácido apenas huele la comida. Beto tiene un tumor raro que fabrica gastrina todo el día. Clara tiene ardor solo de madrugada, con el estómago vacío.',
    preguntas: ['¿Qué mensajero domina en cada uno?', '¿En cuál de los tres esperarías mejor respuesta a un antiH2?', '¿Por qué para Beto se escoge un medicamento que actúe en la bomba?'],
    pistas: ['Relaciona cada momento con su voz: el olor, la hormona, el ayuno.', 'Un antiH2 brilla cuando la histamina suena casi sola.', 'Si la orden es enorme y constante, conviene cortar después de todas las órdenes.'],
    solucion: [
      'En Ana domina la acetilcolina, por el nervio vago. En Beto, la gastrina. En Clara, la histamina.',
      'Clara es quien mejor respondería, porque de madrugada la histamina manda casi sola.',
      'En Beto la gastrina empuja sin descanso. Bloquear un solo receptor no alcanza. Trabar la bomba funciona sin importar quién dio la orden.',
    ],
  },

  caso: {
    titulo: 'Una duda en la práctica universitaria',
    objetivo: [3, 4],
    contexto: 'Un practicante te dice: «Si la histamina es la que más manda, entonces la loratadina, que es antihistamínico, debería servir para la acidez».',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que tiene razón, y que por eso a muchas personas con alergia no les arde el estómago.', correcta: false, retro: 'Suena bonito y no es cierto. El razonamiento falla en un detalle: hay más de un tipo de receptor.' },
      { texto: 'Que la histamina usa varias cerraduras, y la del estómago es la H2, que la loratadina no tapa.', correcta: true, retro: 'Eso es. La loratadina tapa los H1, los de la alergia. Los del estómago son H2. Mismo mensajero, otra puerta.' },
      { texto: 'Que serviría, pero habría que usar una dosis muy alta y daría demasiado sueño.', correcta: false, retro: 'No es cuestión de dosis. Es otro receptor. Subirla solo sumaría efectos indeseados.' },
    ],
  },

  errores: [
    { error: 'Pensar que el ácido es un enemigo que sobra.', correccion: 'Ayuda a absorber hierro, calcio y vitamina B12, y protege de infecciones [1]. Se frena cuando hay una razón.' },
    { error: 'Creer que todos los antisecretores hacen lo mismo.', correccion: 'Unos tapan una orden y otros traban el motor. Por eso rinden distinto de noche y con comida.' },
    { error: 'Explicarle a la persona que «el cuerpo se acostumbró» y dejarlo ahí.', correccion: 'Cuéntale el termostato: el cuerpo pide más ácido. Eso le da una razón para no subir la dosis por su cuenta.' },
    { error: 'Atribuir toda falta de vitamina B12 al omeprazol.', correccion: 'La gastritis autoinmune destruye la célula parietal y también la causa [7].' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Qué intercambia la bomba de protones?', respuesta: 'Saca hidrógeno hacia el estómago y mete potasio a la célula, gastando energía.' },
    { objetivo: 2, pregunta: '¿Cuáles son los tres mensajeros que aceleran y cómo llega cada uno?', respuesta: 'La acetilcolina llega por el nervio, la gastrina por la sangre y la histamina desde la célula de al lado.' },
    { objetivo: 2, pregunta: '¿Qué hace la somatostatina?', respuesta: 'Frena: le baja la voz a la gastrina y, con eso, al ácido.' },
    { objetivo: 3, pregunta: '¿Por qué a Wilmer la famotidina le servía de noche y no al catar?', respuesta: 'De noche manda casi sola la histamina, que es la que ella tapa. Al catar se suman el nervio, la gastrina y el café.' },
    { objetivo: 4, pregunta: '¿De dónde sale el rebote al suspender un antisecretor?', respuesta: 'De la gastrina alta, que durante meses hizo crecer las células que liberan histamina.' },
  ],

  resumen: [
    'La célula parietal guarda sus bombas en bolsitas y las saca cuando recibe la orden. **Comer las enciende.**',
    'Tres voces aceleran: acetilcolina, gastrina e histamina. Una frena: la somatostatina.',
    'Los antiH2 tapan una voz. Los que actúan en la bomba cortan después de todas.',
    'Si el ácido se frena por meses, la gastrina sube y las células crecen. De ahí nace el rebote al suspender [5].',
  ],

  referencias: [
    SCHUBERT, ARIN, STRAND, OGAWA, HELGADOTTIR, HARUMA, KULNIGG,
    HUNGIN,
  ],

  keywords: [
    'secreción ácida', 'célula parietal', 'bomba de protones', 'histamina H2', 'gastrina', 'acetilcolina', 'somatostatina', 'famotidina de noche',
    'fisiología gástrica', 'receptor H2', 'rebote ácido', 'antiH2',
  ],
};
