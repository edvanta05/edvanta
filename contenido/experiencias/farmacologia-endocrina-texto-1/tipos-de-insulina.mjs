/**
 * El caso de Noelia es ficticio, construido para estudiar. También los de la práctica y el caso corto.
 *
 * Texto completo: Ahorukomeye 2019 (caracoles cono), Hirsch 2020 (revisión de las insulinas), Gorai 2022, Jonassen 2012 y los
 *   consensos ADA/EASD de 2026; Mehta 2021 para la duración de la glargina U-300. Solo resumen: Kjeldsen 2021 (icodec).
 *
 * Diferencia con el curso de Diabetes: allá se aprende cuándo se aplica cada insulina. Aquí, qué se le cambió a la molécula para
 *   que dure lo que dura. Los tiempos son los mismos (Hirsch 2020, tablas 1 y 2).
 *
 * Cálculos propios: volumen = unidades / concentración. 30 unidades: 0,30 mL (U-100), 0,15 mL (U-200), 0,10 mL (U-300).
 *   36 unidades: 0,36, 0,18 y 0,12 mL. 24 unidades en U-200: 0,12 mL.
 * La comparación de la puerta angosta es propia.
 */
import { CONO, GORAI, HIRSCH, JONASSEN, ICODEC, T2D26, T1D26, MEHTA } from './fuentes.mjs';

export default {
  titulo: 'Tipos de insulina y perfiles de acción',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Hoy la clase empieza en el fondo del mar, con un caracol que pesca usando insulina. No es un adorno. Ese caracol resolvió hace mucho el mismo problema que los laboratorios llevan cien años persiguiendo: cómo hacer que una insulina actúe rápido. Y al entenderlo, vas a entender también cómo se hace para que dure.' },
  objetivo: 'El objetivo de esta clase es que expliques, a partir de la molécula, por qué unas insulinas actúan pronto y otras duran un día o una semana, y que no confundas nunca la concentración con la fuerza.',
  gancho: {
    titulo: 'La profesora que dividió por tres',
    texto: 'Noelia enseña biología en Plato, Magdalena. Tiene cincuenta y dos años y diabetes tipo 2. Llevaba dos años con treinta unidades de insulina glargina cada noche y el ayuno en 110. Hace tres semanas le cambiaron la pluma. La caja nueva dice «300 unidades por mililitro». La vieja decía 100. «Hice la cuenta», te explica, y te muestra el cuaderno. «Es tres veces más fuerte. Entonces treinta entre tres, diez». Hoy amaneció en 238. «La cuenta está bien hecha», dice. «Yo enseño a hacer esas cuentas».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer y un hombre estudian juntos con un computador portátil y un cuaderno en una biblioteca.',
      pie: 'Una cuenta puede estar bien hecha y partir de un dato mal entendido. Por eso conviene repasar en voz alta.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/caracoles-cono-con-insulina-en-el-veneno.webp', ancho: 748, alto: 386,
      alt: 'Tres conchas de caracol cono con manchas cafés y blancas, junto a un mapa de Filipinas con los sitios donde se recolectaron.',
      pie: 'Tres caracoles cono que cazan peces: Conus geographus, Conus tulipa y Conus kinoshitai. El mapa muestra en qué lugares de Filipinas los recolectaron. Su veneno tiene insulinas que no se agrupan. No son un medicamento: se estudian para aprender de ellas.',
      credito: { fuente: 'Ahorukomeye P, Disotuar MM, Gajewiak J, et al. eLife. 2019;8:e41574, figura 1', url: 'https://doi.org/10.7554/eLife.41574', licencia: 'CC BY 4.0', cambios: 'Recorte: panel A.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/proinsulina-insulina-y-hexamero.webp', ancho: 689, alto: 320,
      alt: 'A la izquierda, modelo de la proinsulina con tres tramos de colores. A la derecha, seis moléculas de insulina agrupadas alrededor de dos esferas celestes.',
      pie: 'A la izquierda, la proinsulina, la pieza de donde sale la insulina. Al cortar el tramo marcado como péptido C quedan las cadenas A y B. A la derecha, seis insulinas juntas alrededor del zinc, las esferas celestes. A ese grupo se le llama hexámero.',
      credito: { fuente: 'Gorai B, Vashisth H. Front Endocrinol (Lausanne). 2022;13:908724, figura 1', url: 'https://doi.org/10.3389/fendo.2022.908724', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A y B.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si pones en dos vasos la misma cantidad de azúcar, uno con mucha agua y otro con poca, ¿en cuál hay más azúcar?',
      respuesta: 'En ninguno: hay la misma. Lo que cambia es cuánto líquido la acompaña. Guarda esa respuesta para el cuaderno de Noelia.',
    },
  ],
  objetivos: [
    'Explicar por qué la insulina humana inyectada tarda en actuar.',
    'Relacionar cada cambio en la molécula con su efecto en el tiempo.',
    'Diferenciar unidades, volumen y concentración.',
    'Reconocer qué insulinas concentradas son equivalentes y cuál no.',
  ],
  conceptos: [
    { icono: 'Boxes', termino: 'Hexámero', definicion: 'Seis moléculas de insulina agrupadas alrededor del zinc. Así se guarda en el páncreas y en el frasco. Así no puede actuar.' },
    { icono: 'Atom', termino: 'Monómero', definicion: 'Una sola molécula de insulina. Es la forma que pasa a la sangre y se une al receptor.' },
    { icono: 'Puzzle', termino: 'Análogo', definicion: 'Una insulina con pequeños cambios en su estructura para que actúe antes o dure más.' },
    { icono: 'Magnet', termino: 'Unión a albúmina', definicion: 'La insulina viaja pegada a una proteína de la sangre. Mientras va pegada, no trabaja.' },
    { icono: 'Beaker', termino: 'Concentración', definicion: 'Cuántas unidades caben en un mililitro. U-100 son cien; U-300 son trescientas. No dice cuánto efecto tiene cada unidad.' },
  ],
  mapa: {
    centro: 'De la molécula al tiempo',
    ramas: [
      { titulo: 'Acelerar', icono: 'Zap', nodos: ['Lispro y aspart: se separan antes', 'Glulisina: casi no se agrupa', 'Aspart más rápida: ayudantes'] },
      { titulo: 'Frenar bajo la piel', icono: 'Timer', nodos: ['NPH: cristales con protamina', 'Glargina: se asienta', 'Degludec: cadenas largas'] },
      { titulo: 'Frenar en la sangre', icono: 'Magnet', nodos: ['Detemir', 'Degludec', 'Icodec, semanal'] },
      { titulo: 'Concentrar', icono: 'Beaker', nodos: ['U-200: equivalente', 'Glargina U-300: no equivalente', 'La unidad no cambia'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un pescador muy lento',
      parrafos: [
        'El Conus geographus es un caracol. Se mueve despacio y come peces. ¿Cómo atrapa algo más veloz que él? Suelta insulina en el agua. El pez sufre una caída de glucosa, se queda quieto, y el caracol se lo traga entero [1].',
        'Lo describieron en 2015, y a la gente que diseña medicamentos le brillaron los ojos. No por el pez. Por la prisa. La insulina humana inyectada antes de comer tarda en arrancar entre treinta y sesenta minutos. La del caracol no puede darse ese lujo.',
        'La diferencia está en un detalle. **Las moléculas de insulina humana se agrupan. Las del caracol, no.** Les falta el pedacito de la cadena con el que las nuestras se agarran, y aun así activan el receptor humano [1].',
        'Todo lo que sigue es una variación de esa idea. ¿Se agrupa? ¿Con cuánta fuerza? ¿Y qué la mantiene junta?',
      ],
    },
    {
      titulo: 'Seis por una puerta angosta',
      parrafos: [
        'La insulina humana tiene 51 aminoácidos en dos cadenas. El páncreas la guarda en grupos de seis, alrededor de dos átomos de zinc. Es una forma cómoda y estable de almacenarla [2,3].',
        'Cuando el páncreas la suelta, cae directo a la sangre. Se diluye, el zinc se va, y el grupo se deshace enseguida. Bajo la piel es distinto. Allí queda un charco pequeño, con zinc y con un conservante parecido al fenol que también ayuda a mantener el grupo. Y la pared del capilar solo deja pasar moléculas sueltas o, quizá, de a dos [3].',
        'Imagina a seis personas tomadas de las manos frente a una puerta angosta. Por separado, cada una pasa. Juntas, no. **La insulina inyectada no es lenta para actuar. Es lenta para soltarse.**',
        'De ahí sale el truco de las rápidas. A la lispro y la aspart se les cambió uno o dos aminoácidos justo donde una molécula agarra a la otra. La glulisina se puede envasar casi sin grupos. Hay una aspart todavía más rápida, que no cambia la molécula: le añade niacinamida para absorberse antes y arginina para mantenerse estable. Gana unos cinco o seis minutos [3].',
      ],
    },
    {
      titulo: 'Tres maneras de frenar',
      parrafos: [
        'Para una insulina de fondo se busca lo contrario: que se suelte poquito a poquito.',
        'La primera manera es vieja, de 1936. Dos investigadores mezclaron la insulina con protamina, una proteína que se sacaba de la trucha. Juntas forman cristales que se deshacen despacio. De esa idea viene la **NPH**, que por eso se ve turbia [3].',
        'La segunda usa la acidez. La **glargina** se envasa en un líquido ácido, donde está disuelta. Al llegar al tejido, que es neutro, se asienta en partículas finas y se va soltando durante unas veinticuatro horas [3]. Entra transparente y se vuelve depósito dentro de la persona.',
        'La tercera le cuelga a la molécula una cola de grasa. La **degludec**, al perder el conservante bajo la piel, arma cadenas larguísimas de grupos de seis [4]. Esas cadenas se desarman por las puntas. Y cuando por fin una molécula llega a la sangre, la cola la pega a la albúmina. Así alcanza por lo menos 42 horas. La **detemir** usa una cola parecida, con cadenas más cortas, y dura menos [3].',
      ],
    },
    {
      titulo: 'Una insulina para siete días',
      parrafos: [
        'Con la cola y la albúmina se puede ir más lejos. La **icodec** se diseñó cambiando dos cosas. Su cola se pega con más fuerza a la albúmina. Y su unión al receptor es más débil, así que se gasta más despacio. Resultado: la cantidad en la sangre tarda unas 196 horas, ocho días, en bajar a la mitad [5].',
        'Piensa en la albúmina como un bus que da vueltas por todo el cuerpo. La insulina va sentada. Solo trabaja la que se baja, y se bajan pocas a la vez.',
        'En diabetes tipo 2 bajó la glicosilada un poco más que la glargina diaria, con más hipoglucemias de las que preocupan. Ya está aprobada en Estados Unidos y en Europa para ese uso [6]. En diabetes tipo 1 las bajas fueron más frecuentes hacia la mitad de la semana, y no se recomienda de rutina [7].',
        'La molécula lo explica. Una insulina que dura ocho días no se puede retirar el martes porque el martes hay carrera. **Lo que se gana en comodidad se paga en flexibilidad.**',
      ],
    },
    {
      titulo: 'Concentrada no quiere decir fuerte',
      parrafos: [
        'Llegamos al cuaderno de Noelia. Una **unidad** de insulina mide efecto. U-100 y U-300 miden cuántas unidades caben en un mililitro. Treinta unidades ocupan 0,30 mililitros en la primera y 0,10 en la segunda. Son las mismas treinta, con menos líquido.',
        'La pluma ya hizo esa cuenta. Al girar el botón hasta 30, la de U-300 empuja menos líquido y entrega 30 unidades. Si además divides tú, la cuenta queda hecha dos veces.',
        'La lispro y la degludec de U-200 se comportan igual que las de U-100: mismas unidades, mismo efecto. La glargina de U-300 es la excepción, y no por donde Noelia pensaba. Al venir más apretada, se deshace más despacio. Dura más y **rinde un poco menos por unidad**. En los estudios de diabetes tipo 2 hizo falta, en promedio, 12 % más. En tipo 1, 17,5 % más [3].',
        'Y al regresar de U-300 a U-100, puede hacer falta bajar la dosis hasta un 20 % para evitar hipoglucemias [3]. Ese ajuste lo escribe quien formula. A ti te toca notar que hubo un cambio y preguntar si alguien lo tuvo en cuenta.',
        '¿Y si lo que cambia es el fabricante? La insulina es una proteína hecha por células, así que su copia no se llama genérico sino biosimilar. Para aprobarla se exige que no haya diferencias importantes en seguridad, pureza ni potencia [3]. La molécula se comporta igual. La pluma quizá no: el botón, la ventana y la aguja pueden ser otros. Ahí hace falta una demostración, no un cálculo.',
      ],
    },
    {
      titulo: 'De vuelta en Plato',
      parrafos: [
        'Le pides a Noelia que imagine el laboratorio de su colegio. Un gramo de sal en un vaso de agua y un gramo de sal en una cucharada. ¿Dónde hay más sal? Se ríe antes de contestar. «En ninguno», dice. Y mira el cuaderno. «Estuve tres semanas con la tercera parte de mi insulina».',
        'Revisas la fórmula: dice 30 unidades. No le pides que suba por su cuenta. Llamas al consultorio con ella al frente y cuentas todo: la pluma nueva, las diez unidades, los ayunos de estas semanas. El médico confirma la dosis y le pide enviar las mediciones de los próximos días.',
        'Antes de irse le pides que marque la dosis delante de ti. Gira hasta 30 y se detiene. «¿Y no divido nada?». Nada. **El número de la ventana ya son unidades** [3].',
        'Un mes después manda una foto del tablero de su salón. Hay un caracol dibujado y una pregunta para noveno grado: «¿Por qué su insulina es más rápida que la mía?».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'Qué le pasa a una insulina regular después del pinchazo',
      alt: 'Cuatro pasos: seis moléculas juntas, se diluye el zinc y el conservante, se separan de a dos y de a una, y pasan a la sangre.',
      origen: 'Insulina en el tejido bajo la piel',
      nodos: [
        { icono: 'Boxes', titulo: 'Grupo de seis', efecto: 'No cabe por el capilar', texto: 'El zinc y el conservante lo mantienen junto [3].', tono: 'alerta' },
        { icono: 'Droplets', titulo: 'Se diluye', efecto: 'Se van el zinc y el conservante', texto: 'El líquido del tejido los reparte.', tono: 'normal' },
        { icono: 'Split', titulo: 'Se separa', efecto: 'De seis a dos, de dos a una', texto: 'Las rápidas llegan antes a este punto [3].', tono: 'normal' },
        { dibujo: 'vaso', titulo: 'Pasa a la sangre', efecto: 'Ya puede actuar', texto: 'Llega al hígado, al músculo y a la grasa.', tono: 'bien' },
      ],
      resultado: 'El tiempo de acción se decide casi todo antes de llegar a la sangre.',
      fuente: 'Elaborado con Hirsch 2020.',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'El cambio en la molécula y lo que dura',
      alt: 'Tabla con ocho insulinas, el truco que usa cada una y su duración aproximada.',
      columnas: ['Insulina', 'Qué se le cambió', 'Comienzo', 'Duración'],
      filas: [
        ['Regular', 'Nada: es la humana', '30 a 60 min', '5 a 8 h'],
        ['Lispro, aspart, glulisina', 'Uno o dos aminoácidos: se separa antes', '12 a 30 min', 'Cerca de 5 h'],
        ['NPH', 'Cristales con protamina', '1 a 2 h', '14 a 24 h'],
        ['Glargina U-100', 'Se asienta al salir del ácido', 'Gradual', 'Hasta 24 h'],
        ['Glargina U-300', 'La misma, más apretada', 'Gradual', 'Más de 30 h [8]'],
        ['Detemir', 'Cola de grasa y albúmina', 'Gradual', 'De 7,6 a más de 24 h'],
        ['Degludec', 'Cadenas largas y albúmina', 'Gradual', '42 h o más'],
        ['Icodec', 'Albúmina con más fuerza, receptor con menos', 'Gradual', 'Una semana [5]'],
      ],
      nota: 'Son rangos medidos en estudios. En la vida real los mueven el ejercicio, el calor, el sitio y los bultos en la piel.',
      fuente: 'Elaborada con Hirsch 2020, tablas 1 y 2; Mehta 2021 para la glargina U-300, y Kjeldsen 2021 para la icodec.',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Treinta unidades ocupan espacios distintos',
      alt: 'Tres barras con el volumen de 30 unidades: 0,30 mililitros en U-100, 0,15 en U-200 y 0,10 en U-300.',
      eje: 'Mililitros que ocupan 30 unidades de insulina',
      barras: [
        { etiqueta: 'U-100', valor: 0.3, rotulo: '0,30 mL', tono: 'normal' },
        { etiqueta: 'U-200', valor: 0.15, rotulo: '0,15 mL', tono: 'normal' },
        { etiqueta: 'U-300', valor: 0.1, rotulo: '0,10 mL', tono: 'normal' },
      ],
      nota: 'La pluma hace la conversión. La persona solo marca unidades.',
      fuente: 'Cálculo propio: unidades divididas por la concentración.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea', titulo: 'Tres preguntas a cualquier insulina',
      texto: '¿Se agrupa? ¿Qué mantiene unido al grupo bajo la piel? ¿Viaja sola o pegada a la albúmina? Con esas tres respuestas puedes calcular a ojo si es de comida, de día entero o de semana, antes de mirar la caja.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Por qué la insulina que suelta el páncreas actúa antes que la regular inyectada, si son la misma molécula?',
      opciones: [
        { texto: 'Porque cae en la sangre, se diluye y los grupos de seis se deshacen enseguida', correcta: true, retro: 'Eso es. Bajo la piel ese paso toma mucho más tiempo.' },
        { texto: 'Porque la inyectada pierde fuerza al atravesar la piel y necesita más tiempo', correcta: false, retro: 'No pierde fuerza. Se demora en separarse y pasar al capilar.' },
        { texto: 'Porque la del páncreas viene pegada a la albúmina y llega más lejos', correcta: false, retro: 'La insulina humana no usa la albúmina. Ese es el truco de detemir, degludec e icodec.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Un laboratorio quiere una basal que dure más. ¿Cuál cambio va en esa dirección?',
      opciones: [
        { texto: 'Debilitar el agarre entre las moléculas para que se separen pronto', correcta: false, retro: 'Eso la vuelve rápida, como la lispro o la aspart.' },
        { texto: 'Añadir una cola de grasa que la pegue con fuerza a la albúmina', correcta: true, retro: 'Correcto. Es el camino de la detemir, la degludec y la icodec.' },
        { texto: 'Quitar el zinc y el conservante del frasco antes de envasarla', correcta: false, retro: 'Sin ellos los grupos se deshacen antes, y además se pierde estabilidad.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'Alguien marca 24 unidades en una pluma de degludec U-200. ¿Cuánta insulina recibe?',
      opciones: [
        { texto: '48 unidades, porque está el doble de concentrada', correcta: false, retro: 'La concentración cambia el volumen, no las unidades.' },
        { texto: '12 unidades, porque hay que repartirlas en el doble', correcta: false, retro: 'La pluma ya tuvo en cuenta la concentración.' },
        { texto: '24 unidades, en un volumen de 0,12 mililitros', correcta: true, retro: 'Exacto. Veinticuatro dividido en doscientos da 0,12.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Pon a prueba los tiempos',
      texto: 'El examen avanzado de diabetes incluye preguntas de insulina. Mira cuántas respondes pensando en la molécula.',
      boton: 'Hacer el examen avanzado', ruta: '/examenes/examen-avanzado-de-diabetes',
    },
    {
      titulo: 'Cuando la insulina falta',
      texto: 'Resuelve el caso de cetoacidosis y decide qué insulina se necesita cuando no hay tiempo.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/cetoacidosis-diabetica',
    },
  ],
  ejemploResuelto: {
    titulo: 'El cambio al revés',
    enunciado: 'Un hombre de 61 años con diabetes tipo 2 usaba 40 unidades de glargina U-300 y tenía el ayuno en 105. En la farmacia de su entidad solo hay glargina U-100, y trae una fórmula nueva que dice «glargina, 40 unidades». ¿Qué revisas antes de entregar?',
    pasos: [
      { titulo: 'Compara las dos cajas', accion: 'Misma molécula, distinta concentración: de 300 a 100.', porque: 'El nombre es igual y el cambio se puede pasar por alto.' },
      { titulo: 'Pregúntate si son equivalentes', accion: 'No lo son.', porque: 'La glargina U-300 rinde un poco menos por unidad.' },
      { titulo: 'Piensa hacia dónde va el error', accion: 'Con las mismas 40 unidades de U-100, el efecto puede ser mayor.', porque: 'Tenía el ayuno en 105: hay poco margen para que baje.' },
      { titulo: 'Busca el dato', accion: 'La reducción puede llegar hasta el 20 %, que aquí serían 8 unidades.', porque: '40 por 0,20 da 8. Es el tope de la recomendación, no una orden.' },
      { titulo: 'Llama', accion: '«Doctora, viene de U-300 con ayuno de 105. ¿Mantiene las 40 en U-100?».', porque: 'La decisión es de quien formula. La alerta es tuya.' },
    ],
    conclusion: 'El error de Noelia la dejó sin insulina. Este la podía dar de más. Los dos empezaron por mirar solo el nombre.',
  },
  practica: {
    titulo: 'Tres plumas sobre el mostrador', objetivo: [3, 4],
    enunciado: 'Llegan tres personas con 36 unidades al día de una insulina de acción larga. Danna usa degludec U-100. Su vecina usa degludec U-200. Un primo de las dos usa glargina U-300. Comparan y Danna concluye: «La mía es la más floja».',
    preguntas: [
      '¿Qué volumen recibe cada persona?',
      '¿Quién recibe más unidades?',
      '¿Cuál de las tres no es equivalente a su versión U-100 y qué implica?',
    ],
    pistas: [
      'Divide 36 entre la concentración.',
      'Lee otra vez el enunciado.',
      'Busca la que se deshace más despacio.',
    ],
    solucion: [
      'Danna, 0,36 mililitros. Su vecina, 0,18. El primo, 0,12.',
      'Nadie. Las tres reciben 36 unidades.',
      'La glargina U-300. En promedio necesita algo más de unidades que la U-100 para el mismo efecto, y al cambiar entre ellas hay que hablar con quien formula.',
    ],
  },
  caso: {
    titulo: 'Una inyección para toda la semana', objetivo: [2],
    contexto: 'Ancízar tiene 28 años, diabetes tipo 1 y juega fútbol los miércoles y los sábados. Usa degludec y una rápida con las comidas. Leyó que existe una insulina semanal. «Me ahorro todas las inyecciones y listo», dice. «¿Por qué no me la formulan?».',
    pregunta: '¿Cuál respuesta explica mejor el porqué?',
    opciones: [
      { texto: 'Porque la semanal es más concentrada y en una persona joven resulta demasiado fuerte.', correcta: false, retro: 'La concentración no es fuerza. Lo que la distingue es cuánto permanece en el cuerpo.' },
      { texto: 'Porque no se puede retirar el día del partido, y en tipo 1 dio más bajas a mitad de semana.', correcta: true, retro: 'Correcto. Además seguiría necesitando la rápida de las comidas: la semanal solo cubre el fondo.' },
      { texto: 'Porque la cola de grasa sube el colesterol y eso no conviene en alguien que hace deporte.', correcta: false, retro: 'La cola sirve para pegarse a la albúmina. No es grasa de la dieta.' },
    ],
  },
  errores: [
    { error: 'Creer que U-300 es una insulina tres veces más fuerte.', correccion: 'Trae más unidades por mililitro. Cada unidad de glargina U-300 rinde incluso un poco menos.' },
    { error: 'Dividir o multiplicar la dosis al cambiar de pluma.', correccion: 'La pluma ya hizo la conversión. Se marcan las unidades de la fórmula.' },
    { error: 'Pensar que una insulina larga es «más insulina».', correccion: 'Es la misma acción, repartida en más tiempo porque se suelta más despacio.' },
    { error: 'Dar por equivalentes todas las concentradas.', correccion: 'Lispro y degludec de U-200 lo son con su U-100. La glargina U-300, no.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tiene que pasar bajo la piel para que la insulina regular llegue a la sangre?', respuesta: 'Que se diluyan el zinc y el conservante, y que los grupos de seis se separen en moléculas sueltas.' },
    { objetivo: 2, pregunta: '¿Por qué la NPH es turbia y la glargina es transparente?', respuesta: 'La NPH ya viene en cristales con protamina. La glargina está disuelta en ácido y se asienta después de inyectarla.' },
    { objetivo: 2, pregunta: '¿Qué dos cambios hicieron semanal a la icodec?', respuesta: 'Se pega con más fuerza a la albúmina y con menos fuerza al receptor.' },
    { objetivo: 3, pregunta: '¿Cuántos mililitros ocupan 30 unidades en U-100 y en U-300?', respuesta: '0,30 y 0,10 mililitros. Las unidades son las mismas.' },
    { objetivo: 4, pregunta: '¿Qué hay que tener presente al pasar de glargina U-300 a U-100?', respuesta: 'Que puede necesitarse una reducción de hasta el 20 %. Lo decide quien formula.' },
  ],
  resumen: [
    'La insulina humana se guarda en grupos de seis y solo actúa suelta.',
    'Las rápidas se separan antes. Las lentas se asientan, forman cadenas o se pegan a la albúmina.',
    'La unidad mide efecto; la concentración mide cuánto líquido la acompaña.',
    'La pluma marca unidades: no se divide ni se multiplica.',
    'La glargina U-300 no es equivalente a la U-100.',
  ],
  referencias: [CONO, GORAI, HIRSCH, JONASSEN, ICODEC, T2D26, T1D26, MEHTA],
  keywords: ['tipos de insulina', 'hexámero de insulina', 'insulina glargina U-300', 'insulina degludec', 'insulina icodec', 'unión a albúmina', 'concentración de insulina', 'análogos de insulina'],
};
