/**
 * Clase 12. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1), OMS TRS 981 Anexo 2 y Haeuser 2019. De Mahmood 2026 se leyeron
 * la introducción, los métodos del conjunto de fotos y los límites. Leído en lo que se cita:
 * Resolución 1160, Anexo 1. Solo resumen: Tangiisuran 2013, Gates 2019 y Serebrova 2022.
 *
 * Serebrova: ensayo de laboratorio a pH 4; dos pantoprazoles genéricos soltaron 83,0 % y
 * 81,5 %. Los autores hablan de un posible factor, no de una causa demostrada.
 * Haeuser: el frasco hundido es la fórmula con sacarosa, 10 mg/mL, ciclo C1. El daño a los seis
 * meses lo cuentan en la discusión y viene de otro trabajo del mismo grupo.
 * Tangiisuran: 87 incidentes; kappa de severidad 0,61 y de evitabilidad 0,48.
 *
 * La planta de Piedecuesta, Aurora, Ramiro, el producto y las cuentas son inventados.
 * 20 tabletas puntuadas por separado: 11 acuerdos sin guía (55 %) y 18 con fotos (90 %).
 * 12 tabletas con mancha en líquido ácido: 9 soltaron más de lo permitido.
 * Frecuencia de manchas: 8 de cada mil antes de cambiar el cepillo y 1 de cada mil después.
 */
import { Q9, MAHMOOD, TANGIISURAN, GATES, SEREBROVA, HAEUSER, R1160, TRS981 } from './fuentes.mjs';

export default {
  titulo: 'Gestión de la subjetividad y elección del nivel de formalidad en la práctica',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Riesgos en la Calidad Farmacéutica. Con esta clase cerramos la unidad del proceso. Ya sabemos que la opinión se mete en toda evaluación y que no todas necesitan el mismo despliegue. Eso lo dice la guía. Lo que no trae la guía es qué hacer el martes a las ocho, con dos colegas molestos y una tableta en la mano. De eso vamos a hablar.' },
  objetivo: 'El objetivo de esta clase es que tengas maneras concretas de bajar el peso de la opinión en una evaluación, y que sepas escoger y justificar cuánta formalidad merece cada caso.',
  gancho: {
    titulo: 'Una manchita blanca',
    texto: 'Piedecuesta, Santander. En la mesa de inspección hay una tableta roja con una manchita blanca: a la cubierta le falta un pedacito, del tamaño de una lenteja partida en cuatro. Aurora lleva veintidós años revisando tabletas. «Esto es grave», dice, y la aparta. Ramiro, el jefe de producción, la toma entre los dedos y sonríe: «Es un raspón. Adentro está completa». Ella pone severidad cinco. Él, uno. Hay que llenar el formato antes del almuerzo, y alguien propone escribir tres.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/equipo-carrera-farmaceutica.webp', ancho: 1920, alto: 768,
      alt: 'Tres profesionales de la salud, de pie uno al lado del otro, con una tableta y una carpeta en las manos.',
      pie: 'Estar en desacuerdo no es un problema. Lo que cuesta caro es no saber en qué se está en desacuerdo.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/tableta-roja-con-mancha-blanca.webp', ancho: 506, alto: 506,
      alt: 'Tableta roja ovalada sobre fondo negro. A un lado tiene una mancha blanca de borde irregular, donde falta la cubierta.',
      pie: 'Esta foto es de un estudio que le enseña a un programa a reconocer defectos. Allí muchos se hicieron a propósito [2]. Se parece a la tableta de Aurora. Ponle un número de gravedad y pídele lo mismo a un colega. Con la foto sola no se puede saber si afecta el tratamiento.',
      credito: { fuente: 'Mahmood T, Rehman SU, Niamat A, et al. Pharmaceutics. 2026;18(10):1287, figura 3', url: 'https://doi.org/10.3390/pharmaceutics18101287', licencia: 'CC BY 4.0', cambios: 'Recorte: la primera tableta.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/polvos-liofilizados-lisos-y-hundidos.webp', ancho: 736, alto: 416,
      alt: 'Diez frascos de vidrio con un polvo blanco compacto. En unos el polvo llena bien el fondo; en otros se ve encogido o con pequeñas hendiduras.',
      pie: 'Es una proteína secada en frío, con distintas fórmulas y ciclos de secado. En la primera fila, el segundo frasco se hundió. Tras tres meses a 40 grados, la proteína seguía bien. Pero los autores cuentan que otra fórmula hundida, parecida, sí se dañó a los seis meses [6]. Mirar el frasco no bastaba para saberlo.',
      credito: { fuente: 'Haeuser C, Goldbach P, Huwyler J, et al. Pharmaceutics. 2019;11(11):616, figura 2', url: 'https://doi.org/10.3390/pharmaceutics11110616', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Sin saber nada más de la tableta, ¿qué severidad le pondrías, del uno al cinco?',
      respuesta: 'Anota tu número y la razón. Más adelante vas a saber para qué sirve esa cubierta, y verás si lo cambias.',
    },
    {
      pregunta: '¿Qué crees que había vivido Aurora para decir «grave», y qué le preocupaba a Ramiro para decir «raspón»?',
      respuesta: 'Todavía no lo sabemos, pero algo había. Un puntaje casi siempre trae una historia detrás. Vale la pena preguntarla.',
    },
  ],
  objetivos: [
    'Reconocer qué hay detrás de un desacuerdo entre dos personas que evalúan el mismo riesgo.',
    'Aplicar prácticas que bajan el peso de la opinión: puntuar por separado, describir los niveles y medir.',
    'Escoger el nivel de formalidad de un caso y justificarlo por escrito.',
    'Cambiar el nivel de formalidad cuando cambia lo que se sabe.',
  ],
  conceptos: [
    { icono: 'Eye', termino: 'Sesgo', definicion: 'Una inclinación que uno trae sin darse cuenta y que empuja la opinión hacia un lado. ICH Q9 lo menciona como una de las puertas de la subjetividad [1].' },
    { icono: 'Scale', termino: 'Descriptor', definicion: 'La frase que dice qué significa cada nivel de una escala, con un ejemplo o una cantidad. Sin él, un cuatro es solo un ánimo.' },
    { icono: 'Users', termino: 'Acuerdo entre evaluadores', definicion: 'Cuántas veces dos personas llegan a lo mismo mirando lo mismo y sin hablarse. Se puede contar, y conviene hacerlo.' },
    { icono: 'Layers', termino: 'Nivel de formalidad', definicion: 'Cuánta estructura lleva una evaluación: equipo, herramienta, informe. Es una escala continua, no un sí o un no [1].' },
    { icono: 'Pill', termino: 'Cubierta gastrorresistente', definicion: 'Capa que aguanta el ácido del estómago y se deshace después, en el intestino. No está para que la tableta se vea bonita.' },
  ],
  mapa: {
    centro: 'Del desacuerdo a la decisión',
    ramas: [
      { titulo: 'Escuchar', icono: 'Users', nodos: ['¿Qué estás viendo?', '¿Qué te pasó antes?', '¿Qué estás suponiendo?'] },
      { titulo: 'Ordenar', icono: 'Scale', nodos: ['Primero cada uno solo', 'Descriptores con fotos', 'El jefe habla al final'] },
      { titulo: 'Medir', icono: 'Microscope', nodos: ['El ensayo que resuelve', 'El acuerdo, contado'] },
      { titulo: 'Dar la talla', icono: 'Layers', nodos: ['Nota corta', 'Equipo e informe', 'Regla para la próxima'] },
    ],
  },
  secciones: [
    {
      titulo: 'Ni cinco, ni uno, ni tres',
      parrafos: [
        'Empecemos por el tres. Es la salida más amable y la peor. Aurora creía que alguien podía salir lastimado. Ramiro creía que no pasaba nada. El tres no recoge ninguna de las dos ideas. Solo permite irse a almorzar.',
        'El desacuerdo no quiere decir que uno de los dos sea malo en su trabajo. La inspección a ojo es así. Unos investigadores que fotografiaron cientos de tabletas lo describen sin adornos: depende de quien mira, cansa, y dos inspectores pueden tener ideas distintas de lo que es aceptable [2].',
        'Pasa también con personas muy formadas. En un estudio, dos farmacéuticos y dos médicos revisaron por separado 87 daños causados por medicamentos en personas mayores. Se midió su acuerdo en una escala donde uno es coincidir siempre y cero es coincidir por azar. En la gravedad sacaron 0,61. Los autores lo llaman moderado [3]. En decidir si el daño se podía evitar coincidieron todavía menos.',
        'Entonces, cuando dos colegas ponen números lejanos, no tienes un problema de carácter. Tienes **información que todavía no está en el papel**. El trabajo es sacarla.',
      ],
    },
    {
      titulo: 'Preguntar por la historia, no por el número',
      parrafos: [
        'La supervisora de calidad no pidió que se pusieran de acuerdo. Le preguntó a cada uno: «¿Qué te imaginas que pasa si esa tableta sale?».',
        'Aurora contó que hace nueve años dejó pasar un lote con manchas parecidas. A los dos meses llegaron quejas: «No me hizo efecto». Nunca se supo por qué. Desde entonces, cada manchita le aprieta el estómago. Ramiro contó otra cosa. Esa semana debía entregar tres lotes y, en su experiencia, nueve de cada diez cosas que se apartan terminan siendo color.',
        'Los dos estaban siendo sinceros. Los dos traían un **sesgo**. A ella la empujaba un mal recuerdo. A él, el calendario. ICH Q9 no pide personas sin historia. Pide reconocerlo, anticiparlo y hacer algo al respecto [1].',
        'Hacer algo es más sencillo de lo que suena. Desde ese día, en Piedecuesta cada persona escribe su número **sola y antes de hablar**. Después se leen todos. El de mayor cargo habla de último. Parece un detalle de cortesía. Pruébalo: cuando el jefe habla primero, los números se le parecen demasiado.',
        'Y la conversación arranca por la diferencia más grande, no por el promedio. «Tú pusiste cinco y tú, uno. ¿Qué sabe cada uno que el otro no?».',
      ],
    },
    {
      titulo: '¿Para qué sirve la cubierta?',
      parrafos: [
        'La pregunta que resolvió el asunto la hizo la practicante, que llevaba dos semanas. «¿Y esa cubierta para qué es?».',
        'Silencio. Luego alguien buscó la ficha. En esa máquina se recubrían dos productos rojos. Uno era un suplemento, y su cubierta solo daba color y tapaba un sabor amargo. El otro era un pantoprazol, para la acidez. Ahí la cubierta tiene un oficio: proteger el medicamento del ácido del estómago, que lo destruye.',
        'La tableta de la mesa era del segundo. Una cubierta que no aguanta sí puede importar. En un ensayo de laboratorio, dos marcas de pantoprazol soltaron más de ochenta partes de cada cien en un líquido ácido. Sus autores creen que eso podría ayudar a explicar tratamientos que no funcionan [4]. Es una posibilidad, no una prueba. Alcanza para no llamarlo raspón.',
        'Había que medir. Tomaron doce tabletas con mancha y las pusieron en ácido. Nueve soltaron más medicamento del permitido. Hicieron lo mismo con el suplemento, y no cambió nada.',
        'Así que la gravedad **no estaba en la mancha. Estaba en la función de lo que faltaba**. Aurora tenía razón, y no sabía decir por qué. Ramiro la habría tenido con el otro producto. En la escala nueva, el nivel ya no se escribió con el tamaño de la mancha. Se escribió con lo que le pasa a la persona, y se le pegaron fotos.',
        'Describir cada nivel funciona. Un grupo que revisó escalas para clasificar el daño de los errores de medicación encontró que variaban mucho y que pocas se habían puesto a prueba. Propuso una con descripciones que guían, justo para que haya menos daños mal clasificados [5]. Antes, Aurora y Ramiro coincidían en once de veinte tabletas. Con las fotos y las frases, en dieciocho.',
      ],
    },
    {
      titulo: 'Del renglón al informe',
      parrafos: [
        'Miremos ahora el papel. A las ocho de la mañana, el caso era un renglón en la planilla de inspección. ¿Estaba mal? No. Con lo que se sabía, una mancha en pocas tabletas, era un comienzo razonable.',
        'A las once ya no alcanzaba. Se sabía que el producto era gastrorresistente y que había ocho manchadas de cada mil. Los tres criterios de la guía se habían movido a la vez [1]. Había **incertidumbre** sobre los lotes ya vendidos. La decisión era **importante** para el paciente. Y la causa era **compleja**: podía venir de la fórmula, del aire o de la máquina.',
        'Entonces subieron el nivel. Equipo de cinco personas, una herramienta para buscar causas, informe propio. Nadie tuvo que admitir que se había equivocado por la mañana. **La formalidad se escoge con lo que sabes hoy, y se cambia cuando sabes más.**',
        'La OMS lo pone en términos de esfuerzo: que el trabajo y el informe sean proporcionales al riesgo, y que haya registro de cada evaluación [7]. Un renglón también es un registro, si dice qué se vio, qué se decidió y por qué.',
        'Hay un límite que no depende del nivel que escojas. En Colombia, la Resolución 1160 **obliga** a reportar, investigar y registrar las desviaciones [8]. Puedes escoger una evaluación corta. No puedes escoger no investigar.',
      ],
    },
    {
      titulo: 'Y del informe a la regla',
      parrafos: [
        'La causa apareció el jueves. Un cepillo gastado golpeaba las tabletas al salir. Lo cambiaron y las manchas bajaron de ocho a una de cada mil. Los lotes ya vendidos se buscaron en los registros y se analizaron las muestras guardadas. Dos no cumplían y se retiraron, con aviso a la autoridad.',
        'Podrían haber terminado ahí, con un informe grueso y bien hecho. La supervisora pidió una página más. Decía: «Si es gastrorresistente y se ve el núcleo blanco, se aparta siempre. Si pasa de dos por mil, se detiene la máquina y se revisa el cepillo». Con las fotos al lado.',
        'Eso es una **decisión basada en reglas**. ICH Q9 la reconoce: cuando el riesgo ya se entendió, un límite o un procedimiento dice qué hacer, y no se necesita una evaluación nueva cada vez [1]. El trabajo pesado se hace una vez. Después lo aprovecha la persona que está sola en el turno de la noche.',
        'Mira el recorrido completo: renglón, equipo, regla. La formalidad subió y volvió a bajar. Bajó porque ya se sabía más, que es la única buena razón. Que falte tiempo o gente no lo es, y la guía lo dice de frente [1].',
        'Aurora le enseñó las fotos a la practicante. Ramiro pegó la regla en la máquina, a la altura de los ojos. Y el tres que nadie creía se quedó sin escribir.',
        'Con esto termina la unidad. Ya sabes preguntar, evaluar, controlar, contar y revisar, y sabes desconfiar un poco de tu propio número. En la próxima unidad vienen las herramientas. Son buenas, y funcionan mucho mejor en manos de alguien que ya sabe todo esto.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Una reunión donde los números se dicen solos',
      alt: 'Cuatro pasos para puntuar en grupo: cada uno escribe solo, se leen todos, se empieza por la diferencia mayor y se escribe el dato que resolvería la duda.',
      origen: 'Un riesgo y varias personas',
      nodos: [
        { icono: 'Hand', titulo: '1. Solos', efecto: 'Cada quien escribe su número', texto: 'Y una frase con la razón. Sin hablar.', tono: 'normal' },
        { icono: 'Eye', titulo: '2. Se leen', efecto: 'Todos a la vez', texto: 'La persona de mayor cargo, al final.', tono: 'normal' },
        { icono: 'Split', titulo: '3. La diferencia', efecto: '¿Qué sabes que yo no?', texto: 'Se empieza por los dos números más lejanos.', tono: 'alerta' },
        { icono: 'Microscope', titulo: '4. El dato', efecto: '¿Qué lo resolvería?', texto: 'Un ensayo, un registro o una llamada.', tono: 'bien' },
      ],
      resultado: 'El número final trae su razón. El promedio no hace falta.',
      nota: 'Es una práctica propuesta en esta clase. ICH Q9 pide manejar la subjetividad y no fija cómo llevar la reunión [1].',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: '¿Cuántas veces coincidieron?',
      alt: 'Ejemplo: de veinte tabletas, Aurora y Ramiro coincidieron en 11 sin descripciones y en 18 con fotos y frases.',
      eje: 'Tabletas en que coincidieron, de veinte',
      barras: [
        { etiqueta: 'Escala con solo números', valor: 11, rotulo: '11 de 20', tono: 'alerta' },
        { etiqueta: 'Escala con frases y fotos', valor: 18, rotulo: '18 de 20', tono: 'bien' },
      ],
      nota: 'Números inventados para esta clase. Coincidir más no prueba que tengan razón: para eso se hizo el ensayo en ácido.',
      fuente: 'elaboración propia.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Tres casos y su talla',
      alt: 'Tres cambios con su incertidumbre, importancia, complejidad y la formalidad elegida: cajas de envío, baja; temperatura del recubrimiento, intermedia; producto nuevo en máquina nueva, alta.',
      columnas: ['Caso', 'Lo que no se sabe', 'Lo que está en juego', 'Cuántas piezas', 'Qué se hace'],
      filas: [
        ['Cajas de cartón de otro color para el envío', 'Casi nada', 'Que se confunda un pedido', 'Una', 'Tres renglones en el control de cambios'],
        ['Subir dos grados el aire que seca la cubierta', 'Algo: hay datos de otros lotes', 'Que la cubierta no aguante', 'Dos o tres', 'Tres personas, una tabla corta y un ensayo'],
        ['Producto nuevo, cubierta nueva y máquina nueva', 'Mucho', 'Que el tratamiento falle', 'Muchas', 'Equipo, herramienta, alguien que facilite e informe propio'],
      ],
      nota: 'Ejemplos nuestros. Las tres columnas del medio siguen los criterios de ICH Q9: incertidumbre, importancia y complejidad [1]. Tu empresa debe describir los suyos.',
      fuente: 'elaboración propia.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'La frase que hay que poder terminar',
      texto: '«Escogimos este nivel porque sabemos esto, no sabemos aquello y lo peor que puede pasar es lo otro». Si la única razón que sale es «no había tiempo», el nivel está mal escogido.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'En tu equipo, una persona pone severidad cinco y otra pone dos. ¿Qué haces primero?',
      opciones: [
        { texto: 'Preguntarle a cada una qué se imagina que le pasa al paciente.', correcta: true, retro: 'La diferencia trae información. Puede que hablen de daños distintos o que una sepa algo que la otra no.' },
        { texto: 'Dejar el número de quien lleva más años en la empresa.', correcta: false, retro: 'La experiencia aporta mucho, y también trae sesgos. Vale por lo que explica, no por los años.' },
        { texto: 'Sacar el promedio, que es lo más justo para las dos partes.', correcta: false, retro: 'Un 3,5 no es lo que cree ninguna. Se pierde la razón de las dos y se sigue sin saber.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Cuál de estas descripciones ayuda más a que dos personas coincidan?',
      opciones: [
        { texto: '«Severidad 4: daño considerable para el usuario del producto».', correcta: false, retro: '¿Qué es considerable? Cada persona lo llenará con su propia historia.' },
        { texto: '«Severidad 4: la persona necesita ir a urgencias o ser hospitalizada».', correcta: true, retro: 'Describe algo que se puede reconocer. Dos personas que no se conocen llegarían a lo mismo.' },
        { texto: '«Severidad 4: más grave que un 3 y menos grave que un 5».', correcta: false, retro: 'Es cierto y no dice nada. Si no se sabe qué es un 3, tampoco se sabe qué es un 4.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Una evaluación empezó como un renglón. A mitad de camino descubres que el producto es para recién nacidos. ¿Qué haces?',
      opciones: [
        { texto: 'Terminarla igual, porque cambiar a mitad de camino se ve mal en una auditoría.', correcta: false, retro: 'Lo que se ve mal es saber algo importante y seguir como si nada.' },
        { texto: 'Borrar el renglón y empezar un informe con la fecha de hoy.', correcta: false, retro: 'Se pierde la historia de la decisión, y borrar un registro es un problema mayor que el primero.' },
        { texto: 'Subir el nivel, dejar el renglón y escribir qué te hizo cambiar.', correcta: true, retro: 'La formalidad sigue a lo que se sabe. Dejar los dos pasos muestra que el sistema funciona.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Lo que no se puede escoger', texto: 'La talla de una evaluación la decides tú. Las buenas prácticas de manufactura, no. En este curso puedes repasar qué exigen.', boton: 'Conocer el curso', ruta: '/curso-de-buenas-practicas-de-manufactura-bpm' },
    { titulo: 'Repasa la unidad con un artículo', texto: 'Una mirada general a la gestión de riesgos en calidad. Léelo y marca en qué parte entra la opinión de alguien.', boton: 'Leer el artículo', ruta: '/articulos/gestion-de-riesgos-en-calidad' },
  ],
  ejemploResuelto: {
    titulo: 'El jarabe que cambió de tono',
    enunciado: 'Un jarabe de color ámbar salió un poco más oscuro que el mes pasado. Calidad dice «severidad cuatro». Desarrollo dice «uno». Los datos son un ejemplo. El equipo tiene una hora.',
    pasos: [
      { titulo: 'Escribir por separado', accion: 'Calidad anota: «Puede ser que el medicamento se esté dañando». Desarrollo anota: «El caramelo del proveedor varía de color».', porque: 'No discuten la gravedad. Discuten la causa.' },
      { titulo: 'Buscar el dato que decide', accion: 'Se mide cuánto medicamento hay y cuánto producto de degradación. El resultado llega en la tarde: todo igual que siempre.', porque: 'Un solo ensayo separa las dos historias.' },
      { titulo: 'Fijar la severidad', accion: 'Queda en uno: molestia por el aspecto. Calidad cambia su número y escribe por qué.', porque: 'Cambiar de opinión con un dato es un buen resultado, no una derrota.' },
      { titulo: 'Escoger la talla', accion: 'Se sabe la causa, el efecto es pequeño y hay una sola pieza. Queda en el registro del lote, en media página.', porque: 'Un informe de treinta páginas no agregaría nada.' },
      { titulo: 'Dejar una regla', accion: 'Se guardan tres frascos de muestra: claro, normal y oscuro. Si un lote se sale de ese rango, se analiza antes de liberar.', porque: 'La próxima vez nadie tendrá que discutir de memoria.' },
    ],
    conclusion: 'Calidad hizo bien en preocuparse y desarrollo hizo bien en dudar. El ensayo le dio la razón a uno, y el frasco de muestra le sirve a los dos.',
  },
  practica: {
    titulo: 'Escoge la talla y defiéndela', objetivo: [2, 3],
    enunciado: 'Tres casos llegan a tu mesa el mismo lunes. A: el proveedor de siempre avisa que cambió el dibujo de la etiqueta de sus bidones de alcohol. B: un inyectable para cáncer se va a llenar, por primera vez, en la línea donde se llenaban vitaminas. C: en una crema que se fabrica hace diez años, el mezclador girará un poco más rápido. En el caso C, dos personas ya pusieron probabilidad dos y cuatro.',
    preguntas: [
      'Escoge formalidad baja, intermedia o alta para cada caso.',
      'Justifica cada una con lo que se sabe, lo que no y lo que puede pasar.',
      'En C, ¿qué haces con el dos y el cuatro?',
    ],
    pistas: [
      'Pregunta qué quedaría en la línea después de usarla para el cáncer.',
      'Diez años de datos bajan la incertidumbre. ¿La bajan del todo?',
      'Antes de discutir el número, mira qué escribió cada uno como razón.',
    ],
    solucion: [
      '**A, baja.** Se sabe casi todo, porque el alcohol es el mismo. Lo que puede pasar es una confusión al recibirlo. Basta un registro corto y avisarle a la bodega.',
      '**B, alta.** Se sabe poco de cómo limpiar esos restos, el daño puede ser grave y hay muchas piezas. Hace falta equipo, herramienta e informe. Antes de eso, hay que preguntar si las normas permiten compartir la línea. Puede que la respuesta sea no, y ahí se acaba la evaluación.',
      '**C, intermedia.** Hay diez años de datos con la velocidad de antes. No los hay con la nueva. Un lote de prueba y tres personas pueden alcanzar.',
      '**Con el dos y el cuatro:** se le pide a cada quien su razón y se busca el dato que resuelve. Un lote de prueba lo daría. El tres no se escribe.',
      'Si en B pusiste intermedia porque la línea ya existe, revisa la importancia. El producto es otro.',
    ],
  },
  caso: {
    titulo: 'La talla que pidió el gerente', objetivo: [3, 4],
    contexto: 'Tu planta va a cambiar el filtro por donde pasa un colirio antes de envasarlo. Es el paso que lo deja estéril. El filtro nuevo es de otra marca y no hay datos propios. Faltan nueve días para una entrega grande. El gerente dice: «Es un filtro por otro filtro. Háganlo con el formato corto, que el largo se demora tres semanas».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Usar el formato corto y prometer que el largo se hará después de la entrega.', correcta: false, retro: 'Los frascos ya estarían vendidos. La evaluación llegaría a justificar algo hecho.' },
      { texto: 'Decirle cuál nivel toca y por qué, y proponer entregar con el filtro de siempre.', correcta: true, retro: 'No se sabe cómo se comporta, y de ese paso depende que nadie se infecte. El tiempo no baja el nivel. Una salida para la entrega sí ayuda al gerente.' },
      { texto: 'Hacer el largo en nueve días, saltándose los ensayos que toman más tiempo.', correcta: false, retro: 'Tendría el tamaño de un informe formal y le faltaría lo que lo vuelve útil.' },
      { texto: 'Pedir que el gerente firme el formato corto, para que la decisión sea suya.', correcta: false, retro: 'Una firma no vuelve suficiente una evaluación. El riesgo del paciente sigue igual.' },
    ],
  },
  errores: [
    { error: 'Promediar puntajes que están muy lejos.', correccion: 'Pregunta primero de qué daño habla cada persona. Busca el dato que falta y después escribe un número.' },
    { error: 'Medir la gravedad por lo feo que se ve el defecto.', correccion: 'Pregunta qué función cumple lo que falló y qué le pasa a la persona si no la cumple.' },
    { error: 'Escoger la formalidad por el tiempo que queda.', correccion: 'Escógela por lo que no se sabe, lo que importa y las piezas que tiene. La guía no acepta la falta de recursos como razón [1].' },
    { error: 'Hacer cada vez la misma evaluación desde cero.', correccion: 'Cuando el riesgo ya se entendió, conviértelo en una regla con límite y con fotos. Revísala si algo cambia.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué te dice un desacuerdo grande entre dos puntajes?', respuesta: 'Que hay información sin escribir. Pueden estar pensando en daños distintos o suponiendo cosas diferentes.' },
    { objetivo: 2, pregunta: '¿Por qué conviene puntuar por separado antes de hablar?', respuesta: 'Porque así cada persona aporta lo que sabe. Si el jefe habla primero, los demás tienden a parecérsele.' },
    { objetivo: 2, pregunta: '¿Dónde estaba la gravedad de la mancha blanca?', respuesta: 'En la función de la cubierta. En el suplemento solo daba color. En el pantoprazol lo protegía del ácido.' },
    { objetivo: 3, pregunta: '¿Con qué tres criterios se escoge la formalidad?', respuesta: 'Con la incertidumbre, la importancia y la complejidad.' },
    { objetivo: 4, pregunta: '¿Cuándo es válido bajar la formalidad?', respuesta: 'Cuando ya se sabe lo suficiente, por ejemplo para escribir una regla. No cuando falta tiempo.' },
  ],
  resumen: [
    'La opinión no se elimina. Se **reconoce, se ordena y se contrasta** con datos [1].',
    'Primero **cada uno solo**, después todos juntos. Se empieza por la diferencia más grande.',
    'Los niveles se describen con **lo que le pasa a la persona**, no con el aspecto del defecto.',
    'La formalidad se escoge por **incertidumbre, importancia y complejidad**, y se cambia si cambia lo que sabes [1].',
    'Lo que ya se entendió se vuelve **una regla** que cualquiera puede aplicar.',
  ],
  referencias: [
    Q9('Secciones 5.1, 5.2 y 5.3'),
    MAHMOOD,
    TANGIISURAN,
    SEREBROVA,
    GATES,
    HAEUSER,
    TRS981('Numeral 3.8'),
    R1160('Anexo 1, numeral 1.2, literal j'),
  ],
  keywords: [
    'subjetividad en gestión de riesgos', 'nivel de formalidad ICH Q9', 'sesgo en evaluación de riesgos', 'acuerdo entre evaluadores',
    'escala de severidad con descriptores', 'defectos de tabletas recubiertas', 'recubrimiento gastrorresistente', 'decisiones basadas en reglas',
  ],
};
