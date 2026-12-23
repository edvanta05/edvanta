/**
 * Clase 17. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1), OMS TRS 981 Anexo 2, Shebl 2012, Ofek 2016 y Joo 2016.
 * Leído en lo que se cita: Resolución 1160 de 2016, Anexo 2 (estériles), numerales 13.1 y 13.8.
 * Solo resumen: Ditter 2018. IEC 60812:2018: solo la página pública de la tienda.
 *
 * CÁLCULOS (comprobados con script). Gravedad × ocurrencia × detección:
 *   aguja 8×4×6 = 192; microfisura 8×2×8 = 128; aire torcido 8×3×5 = 120; poro 9×3×4 = 108;
 *   carbonización 5×6×3 = 90; lote ilegible 4×5×2 = 40.
 *   Después: aguja 8×2×4 = 64; microfisura 8×2×5 = 80; poro 9×3×2 = 54.
 *   Tres maneras de llegar a 60: 10×2×3, 3×5×4 y 5×4×3.
 *   Ofek publica una fila 4, 5 y 9 con 324; el producto es 180.
 *
 * La línea de Marinilla, sus personas, las escalas y los puntajes son inventados. La prueba de
 * integridad del 100 % y la inspección individual NO son una mejora: las exige la 1160.
 */
import { Q9, TRS981, R1160, IEC60812, SHEBL, OFEK, JOO, DITTER } from './fuentes.mjs';

export default {
  titulo: 'AMEF/FMEA paso a paso: severidad, ocurrencia, detección y NPR',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Riesgos en la Calidad Farmacéutica. Llegamos a la herramienta más famosa de la unidad. Vas a llenar un AMEF de verdad, fila por fila, y a hacer sus multiplicaciones. Y después vas a desconfiar de ellas, con buenas razones. Ten a la mano una calculadora.' },
  objetivo: 'El objetivo de esta clase es que hagas un AMEF completo, calcules el número de prioridad de cada falla y no dejes que ese número decida por ti.',
  gancho: {
    titulo: 'El cuarto lugar',
    texto: 'Jueves, siete menos veinte de la mañana, en una planta de Marinilla. Johana revisa ampolletas a contraluz. En una brilla algo muy pequeño: una escamita de vidrio. La aparta. Más tarde, en la reunión, Gildardo proyecta la tabla del AMEF. «Este año hay dinero para corregir tres fallas. Las tres con el número más alto». Johana busca la suya. El vidrio está en la lista. Pero hay otra fila que le preocupa más: un agujero diminuto en la punta sellada, por donde pueden entrar bacterias. Está en el cuarto lugar.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/area-calidad.webp', ancho: 820, alto: 815,
      alt: 'Una analista con gafas y guantes mira un frasco con líquido verde en un laboratorio.',
      pie: 'Una falla se puede ver a contraluz. Decidir cuál se atiende primero necesita algo más que buena vista.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/particulas-de-vidrio-de-una-ampolleta.webp', ancho: 784, alto: 411,
      alt: 'Imagen de microscopio con una partícula grande de vidrio ampliada y varias pequeñas señaladas con flechas.',
      pie: 'Vidrio encontrado en el líquido de una ampolleta que se acababa de abrir. Este vidrio no viene de la fábrica. Sale al romper el cuello de la ampolleta. Por eso conviene escribir en qué paso nace cada falla.',
      credito: { fuente: 'Joo GE, Sohng KY, Park MY. Springerplus. 2016;5:15, figura 2', url: 'https://doi.org/10.1186/s40064-015-1632-0', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/escamas-de-vidrio-al-microscopio-electronico.webp', ancho: 777, alto: 298,
      alt: 'Dos fotos en blanco y negro de microscopio electrónico. A la izquierda, un fragmento de vidrio señalado con flechas rojas. A la derecha, una superficie de vidrio con textura de red, vista más de cerca.',
      pie: 'Partículas que se soltaron de frascos de vidrio tratados con calor y con líquidos muy alcalinos. Fue un ensayo hecho para forzar la falla. Son tan pequeñas que un ojo humano no siempre las ve. Eso es lo que mide el tercer número del AMEF: qué tan difícil es detectar la falla.',
      credito: { fuente: 'Sanni AM, Opalade AA, Shamirian A, et al. Appl Microsc. 2024;54:9, figura 2', url: 'https://doi.org/10.1186/s42649-024-00101-3', licencia: 'CC BY 4.0', cambios: 'Recorte: se dejaron las dos fotos y se quitaron las gráficas.' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Te parece justo arreglar las tres fallas con el número más alto y dejar la cuarta?',
      respuesta: 'Suena ordenado. El problema es que el número mezcla tres cosas distintas. La cuarta puede ser la más grave de todas.',
    },
    {
      pregunta: 'Una falla ocurre poco, pero si ocurre nadie la nota. ¿Te preocupa?',
      respuesta: 'Debería. Lo que no se detecta llega al paciente. El AMEF le pone un número a esa dificultad.',
    },
  ],
  objetivos: [
    'Escribir una fila de AMEF con su paso, falla, efecto y causa.',
    'Calcular el NPR con una escala definida por la empresa.',
    'Explicar por qué dos fallas con el mismo NPR no son iguales.',
    'Volver a puntuar después de una acción sin exagerar el resultado.',
  ],
  conceptos: [
    { icono: 'ClipboardList', termino: 'AMEF', definicion: 'Análisis de modos de falla y sus efectos. Divide un proceso en pasos y busca de qué maneras puede fallar cada uno [1]. En inglés es FMEA.' },
    { icono: 'XCircle', termino: 'Modo de falla', definicion: 'La manera concreta en que un paso sale mal. «La aguja toca el borde» es un modo de falla. «Error en el llenado» no lo es.' },
    { icono: 'AlertTriangle', termino: 'Severidad', definicion: 'Qué tan serio es el efecto. También se llama gravedad.' },
    { icono: 'Gauge', termino: 'Ocurrencia y detección', definicion: 'La ocurrencia dice cada cuánto pasa la causa. La detección dice qué tan difícil es notarla a tiempo. Un número alto significa que casi no se nota.' },
    { icono: 'Calculator', termino: 'NPR', definicion: 'Número de prioridad de riesgo. Es la multiplicación de severidad, ocurrencia y detección [2].' },
  ],
  mapa: {
    centro: 'AMEF paso a paso',
    ramas: [
      { titulo: 'Antes', icono: 'Users', nodos: ['Equipo', 'Diagrama de flujo', 'Escalas escritas'] },
      { titulo: 'La fila', icono: 'ClipboardList', nodos: ['Paso', 'Modo de falla', 'Efecto', 'Causa'] },
      { titulo: 'Los números', icono: 'Calculator', nodos: ['Severidad', 'Ocurrencia', 'Detección', 'NPR'] },
      { titulo: 'Las reglas', icono: 'Gavel', nodos: ['Severidad alta, siempre', 'Lo que exige la norma'] },
      { titulo: 'Después', icono: 'RefreshCw', nodos: ['Acción', 'Prueba', 'Puntaje nuevo'] },
    ],
  },
  secciones: [
    {
      titulo: 'El vidrio también tiene historia',
      parrafos: [
        'Antes de llenar una tabla, conviene saber de qué se habla. En Corea estudiaron ciento ochenta ampolletas de vitamina C, abiertas como se hace en un hospital. Encontraron pedacitos de vidrio en todas. El promedio fue de **ciento ocho por ampolleta** [3].',
        'Ese vidrio sale al partir el cuello. La fábrica no lo puso ahí. Pero en la fábrica también hay riesgo. Un estudio mostró que el lavado y el calor con que se preparan los frascos cambian la superficie del vidrio. En algunos frascos la dejan más débil, con más peligro de soltar escamas [4].',
        'Johana y Gildardo sacaron de ahí una idea sencilla. «Vidrio en la ampolleta» no es una falla. Son varias, en pasos distintos y con causas distintas. Si las escribes juntas, no podrás arreglar ninguna.',
        'Para separarlas está el AMEF. La guía ICH Q9 lo describe como un método que parte un proceso complejo en pasos manejables. Para cada paso pregunta cómo puede fallar y qué pasaría [1]. También advierte algo que se olvida: depende de que el equipo **conozca bien** el producto y el proceso [1].',
      ],
    },
    {
      titulo: 'Una fila bien escrita',
      parrafos: [
        'Una fila de AMEF es una frase larga, partida en cuatro. En **este paso** puede pasar **esto**, y el resultado sería **este otro**, debido a **esta causa**. Si la frase no se puede leer en voz alta, la fila está mal.',
        'El equipo escribió la primera así. En el llenado, la aguja toca el borde de la ampolleta. Se suelta vidrio y puede llegar a la vena de una persona. La causa es que el soporte se afloja y la aguja baja torcida.',
        'Fíjate en lo que no dice. No dice «error del operario». No dice «falla del equipo». Dice qué se afloja. Con esa causa, mantenimiento sabe adónde ir.',
        'En la misma línea aparecieron otras cinco. El aire del lavado llega torcido y no saca el polvo de vidrio. El cambio brusco de temperatura en el horno deja grietas que no se ven. El sellado deja un agujero en la punta. La llama quema el producto y lo pone oscuro. El número de lote queda ilegible.',
        'Seis filas para una línea no es todo lo que existe. Es lo que ese equipo pudo ver. La OMS aconseja juntar personas de varias disciplinas [2]. En esa mesa estaban producción, mantenimiento, microbiología y Johana, que mira ampolletas ocho horas al día.',
      ],
    },
    {
      titulo: 'Tres números y una multiplicación',
      parrafos: [
        'Cada fila recibe tres números. **Severidad**: qué tan serio es el efecto. **Ocurrencia**: cada cuánto pasa. **Detección**: qué tan difícil es darse cuenta. Este último confunde a todo el mundo, porque va al revés. Un diez en detección es malo. Quiere decir que casi nadie lo notaría.',
        'En Marinilla usaron del uno al diez. Muchas empresas usan del uno al cinco. Ni la guía de ICH ni la de la OMS te obligan a una. Lo que sí recomienda la OMS es escribir la razón de cada número, porque los puntajes son **subjetivos** [2].',
        'La fila de la aguja quedó así. Severidad ocho, porque el vidrio puede hacer daño en la vena. Ocurrencia cuatro, porque pasa algunas veces al año. Detección seis, porque la revisión a contraluz deja escapar pedazos muy pequeños. Ocho por cuatro, treinta y dos. Por seis, **ciento noventa y dos**.',
        'Las otras: la grieta del horno, ciento veintiocho. El aire torcido, ciento veinte. El agujero de la punta, ciento ocho. El producto quemado, noventa. El lote ilegible, cuarenta.',
        'Ese resultado se llama NPR, número de prioridad de riesgo. La OMS lo define justo así: severidad por ocurrencia por detección [2]. Con eso, la lista de Gildardo estaba completa. Aguja, grieta y aire. El agujero de la punta, cuarto y sin presupuesto.',
        'Johana hizo una sola pregunta. «¿Cuál de estas seis fallas puede matar a alguien?».',
      ],
    },
    {
      titulo: 'Lo que el número no te cuenta',
      parrafos: [
        'La fila de la punta tenía severidad nueve, la más alta de la tabla. Por ese agujero puede entrar una bacteria a un producto que va a la sangre. Había quedado de cuarta porque su detección era buena. La multiplicación **escondió la gravedad** detrás de otro número.',
        'No es un caso raro. Los tres números son puestos en una fila, como primero, segundo y tercero en una carrera. El primero no llegó el doble de rápido que el segundo. Un cuatro en severidad tampoco es el doble de un dos. Un estudio inglés explicó por qué multiplicarlos da problemas [5].',
        'El mismo estudio trae cifras curiosas. De los mil números posibles entre uno y mil, solo aparecen **ciento veinte**. Y muchas combinaciones caen en el mismo sitio. Sesenta, por ejemplo, sale de veinticuatro maneras distintas [5].',
        'Mira tres de ellas. Severidad diez, ocurrencia dos, detección tres. Severidad tres, ocurrencia cinco, detección cuatro. Severidad cinco, ocurrencia cuatro, detección tres. Las tres dan sesenta. La primera puede ser una muerte poco frecuente. La segunda, una molestia que pasa a cada rato. ¿Las atenderías igual?',
        'También hay números mal escritos. Un hospital de Israel publicó su AMEF del cloruro de potasio con un corte propio de trescientos. En su tabla, una fila con cuatro, cinco y nueve aparece con trescientos veinticuatro [6]. Haz la multiplicación: da ciento ochenta. La fila de arriba también dice trescientos veinticuatro, y ahí sí es correcto, así que pudo ser un número mal copiado. Con ese corte, un descuido así cambia la decisión. **Comprueba siempre las cuentas**, aunque la tabla ya esté firmada.',
        'La norma internacional del tema, IEC 60812, va en su edición de dos mil dieciocho. Es de pago y no la citamos por dentro. Su presentación pública dice que esa edición agregó otras maneras de calcular la prioridad y un método con matriz [7]. Señal de que el NPR clásico no es el único camino.',
      ],
    },
    {
      titulo: 'Actuar y volver a contar',
      parrafos: [
        'El equipo escribió dos reglas nuevas, por encima del número. La primera: toda falla con severidad nueve o diez recibe una acción, **sin importar su NPR**. La segunda: ningún puntaje bajo permite quitar un control que la norma exige.',
        'Esa segunda regla importa mucho aquí. En Colombia, la Resolución 1160 ordena probar la integridad de **todas** las ampolletas cerradas por fusión. También ordena revisar una por una los envases inyectables llenos [8]. Eso es obligación. El NPR es una herramienta de la empresa. Una no reemplaza a la otra.',
        'Para la punta, entonces, la prueba del cien por ciento ya existía. Lo que hicieron fue retarla. Cada mañana pasan ampolletas con un agujero conocido, para confirmar que el equipo las encuentra. La detección bajó de cuatro a dos. Nueve por tres por dos, **cincuenta y cuatro**.',
        'Para la aguja pusieron un soporte que no se afloja y una cámara que mira la posición. Ocurrencia de cuatro a dos, detección de seis a cuatro. Quedó en sesenta y cuatro. La severidad siguió en ocho. El vidrio hace el mismo daño, aunque pase menos.',
        'Gildardo quiso escribir en el informe: «El riesgo bajó a la tercera parte». Johana le pidió cambiarlo. El **número** bajó a la tercera parte. Decir que el riesgo bajó lo mismo es confiar demasiado en una multiplicación. Escribieron otra cosa: «En los tres meses siguientes, la inspección encontró dos ampolletas con vidrio, y ninguna por la aguja. En los tres anteriores encontró nueve».',
        'Ese es un dato que cualquiera entiende. El aire torcido, que salió de los tres elegidos, no se borró. Quedó con fecha para el semestre siguiente y con una revisión semanal mientras tanto. La guía recuerda que las acciones pueden traer riesgos nuevos [1]. Por eso la tabla de Marinilla tiene una última columna, siempre abierta: «¿qué cambió?».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Una fila, leída en voz alta',
      alt: 'Las cuatro partes de una fila de AMEF con el ejemplo de la aguja: paso, modo de falla, efecto y causa.',
      origen: 'Línea de ampolletas',
      nodos: [
        { icono: 'Route', titulo: 'En este paso…', efecto: 'Llenado', texto: 'La aguja baja y suelta el líquido.', tono: 'normal' },
        { icono: 'XCircle', titulo: 'puede pasar esto…', efecto: 'Modo de falla', texto: 'La aguja toca el borde de la ampolleta.', tono: 'alerta' },
        { icono: 'AlertTriangle', titulo: 'con este resultado…', efecto: 'Efecto', texto: 'Se suelta vidrio y puede llegar a la vena.', tono: 'alto' },
        { icono: 'Wrench', titulo: 'debido a esto.', efecto: 'Causa', texto: 'El soporte se afloja y la aguja baja torcida.', tono: 'normal' },
      ],
      resultado: 'Si la frase se entiende, la fila sirve. Si suena rara, falta una parte.',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'La escala de Marinilla',
      alt: 'Escala de ejemplo del 1 al 10 para severidad, ocurrencia y detección, agrupada en cinco niveles.',
      columnas: ['Número', 'Severidad', 'Ocurrencia', 'Detección'],
      filas: [
        ['1 y 2', 'Nadie lo nota', 'Una vez en varios años', 'Se nota siempre'],
        ['3 y 4', 'Molestia o queja', 'Pocas veces al año', 'Se nota casi siempre'],
        ['5 y 6', 'El producto pierde calidad', 'Cada mes', 'Se escapan algunas'],
        ['7 y 8', 'Daño que necesita tratamiento', 'Cada semana', 'Se escapan muchas'],
        ['9 y 10', 'Puede causar la muerte', 'Casi todos los días', 'No hay cómo notarlo'],
      ],
      nota: 'Es un ejemplo. Ninguna guía citada en esta clase fija estas palabras ni estos números.',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'El AMEF de la línea, antes de actuar',
      alt: 'Tabla de ejemplo con seis fallas, sus tres números y el NPR: aguja 192, grieta 128, aire torcido 120, agujero 108, producto quemado 90 y lote ilegible 40.',
      columnas: ['Falla', 'Severidad', 'Ocurrencia', 'Detección', 'NPR'],
      filas: [
        ['Llenado: la aguja toca el borde', '8', '4', '6', '**192**'],
        ['Horno: grieta que no se ve', '8', '2', '8', '**128**'],
        ['Lavado: el aire llega torcido', '8', '3', '5', '**120**'],
        ['Sellado: agujero en la punta', '9', '3', '4', '**108**'],
        ['Sellado: el producto se quema', '5', '6', '3', '**90**'],
        ['Marcado: lote ilegible', '4', '5', '2', '**40**'],
      ],
      nota: 'Con la regla nueva, el agujero en la punta recibe acción por su severidad 9, aunque sea el cuarto número.',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Qué se hizo y qué número cambió',
      alt: 'Tres fallas con su acción y su puntaje antes y después: la aguja pasa de 192 a 64, la grieta de 128 a 80 y el agujero de 108 a 54.',
      columnas: ['Falla', 'Acción', 'Antes', 'Después'],
      filas: [
        ['La aguja toca el borde', 'Soporte fijo y cámara', '8 × 4 × 6 = 192', '8 × 2 × 4 = **64**'],
        ['Grieta que no se ve', 'Equipo que busca grietas en cada ampolleta', '8 × 2 × 8 = 128', '8 × 2 × 5 = **80**'],
        ['Agujero en la punta', 'Reto diario a la prueba de integridad', '9 × 3 × 4 = 108', '9 × 3 × 2 = **54**'],
      ],
      nota: 'La severidad no cambió en ninguna fila. Las acciones hacen que la falla pase menos o se note más.',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'dato', dato: '120 de 1.000',
      titulo: 'Los únicos resultados posibles',
      texto: 'Con escalas del 1 al 10, el NPR solo puede tomar 120 valores distintos [5]. Entre uno y otro hay saltos grandes. Una diferencia de pocos puntos no prueba que un riesgo sea mayor.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Cuál de estas frases es un modo de falla bien escrito?',
      opciones: [
        { texto: '«Problemas en el sellado».', correcta: false, retro: 'No dice qué pasa. Podría ser un agujero, una quemadura o una punta torcida.' },
        { texto: '«La punta sellada queda con un agujero».', correcta: true, retro: 'Tiene el paso y lo que sale mal. Ahora se puede preguntar por el efecto y por la causa.' },
        { texto: '«El operario no estaba bien capacitado».', correcta: false, retro: 'Eso sería una causa posible, y además muy vaga. La falla es lo que le pasa al producto.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una falla tiene severidad 7 y ocurrencia 3. El control la detecta siempre, así que le ponen detección 1. ¿Cuál es el NPR?',
      opciones: [
        { texto: '210, porque la detección perfecta vale 10.', correcta: false, retro: 'La escala va al revés. Un 10 significa que casi nadie lo notaría.' },
        { texto: '11, porque se suman los tres números.', correcta: false, retro: 'El NPR multiplica. Siete por tres por uno.' },
        { texto: '21, porque es 7 por 3 por 1.', correcta: true, retro: 'Así es. Y revisa ese 1: ¿hay datos que prueben que se detecta siempre?' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'La falla A tiene 9, 2 y 4: NPR 72. La falla B tiene 3, 8 y 4: NPR 96. ¿Qué haces?',
      opciones: [
        { texto: 'Atiendo A por su severidad y también busco una medida para B.', correcta: true, retro: 'B pasa mucho y molesta. A pasa poco y puede matar. El número menor no la vuelve menos seria.' },
        { texto: 'Atiendo B, porque su número es mayor y la tabla ya decidió.', correcta: false, retro: 'La tabla informa. Con severidad 9, la falla A necesita una acción aunque su NPR sea menor.' },
        { texto: 'Ninguna, porque las dos están por debajo de cien.', correcta: false, retro: 'El cien no es una regla de ninguna guía citada aquí. Es una costumbre, y puede dejar por fuera lo más grave.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'La línea, por dentro', texto: 'Para llenar un AMEF hay que conocer el proceso. En el curso de BPM ves qué pide la norma en cada etapa.', boton: 'Ver el curso de BPM', ruta: '/curso-de-buenas-practicas-de-manufactura-bpm' },
    { titulo: 'El mismo método, en un hospital', texto: 'El potasio concentrado es un medicamento de alto riesgo. Mira qué otras medidas ayudan a usarlo sin daño.', boton: 'Leer sobre medicamentos de alto riesgo', ruta: '/articulos/medicamentos-alto-riesgo-estrategias-seguridad' },
  ],
  ejemploResuelto: {
    titulo: 'La fila de la aguja, de principio a fin',
    enunciado: 'Vas a acompañar al equipo de Marinilla en una sola fila. El paso es el llenado de ampolletas de vidrio. En tres meses, la inspección encontró nueve ampolletas con vidrio. Todo es inventado.',
    pasos: [
      { titulo: 'Escribir la frase', accion: 'En el llenado, la aguja toca el borde. Se suelta vidrio que puede llegar a la vena. La causa: el soporte se afloja.', porque: 'La frase separa la falla de su causa. La acción irá contra la causa.' },
      { titulo: 'Severidad', accion: 'Con la escala escrita, el efecto necesita tratamiento. Le ponen 8.', porque: 'Se puntúa el peor efecto creíble, no el más común.' },
      { titulo: 'Ocurrencia', accion: 'El soporte se aflojó cuatro veces en el año. Es «pocas veces al año». Le ponen 4.', porque: 'El dato sale de la hoja de mantenimiento, no de la memoria.' },
      { titulo: 'Detección', accion: 'En una prueba con ampolletas preparadas, a la revisión se le escaparon algunas. Le ponen 6.', porque: 'La detección se mide. Creer que «siempre lo vemos» no es una medición.' },
      { titulo: 'Multiplicar', accion: '8 × 4 = 32. Luego 32 × 6 = 192. Es el número más alto de la tabla.', porque: 'La cuenta se hace dos veces, y la segunda la hace otra persona.' },
      { titulo: 'Actuar', accion: 'Soporte que no se afloja, contra la causa. Cámara de posición, para notarlo antes.', porque: 'Primero se evita la falla. Detectarla es la segunda defensa.' },
      { titulo: 'Volver a puntuar', accion: 'Después de tres meses: 8 × 2 × 4 = 64. La inspección encontró dos ampolletas con vidrio, y ninguna por la aguja.', porque: 'El puntaje nuevo se pone con datos nuevos, no el día en que se instala la mejora.' },
    ],
    conclusion: 'La fila pasó de 192 a 64, y la inspección pasó de nueve hallazgos a dos. El segundo dato convence más que el primero. Los dos van juntos en el informe.',
  },
  practica: {
    titulo: 'El jarabe y su vasito', objetivo: 2,
    enunciado: 'Tu línea empaca un jarabe con un vasito medidor. El equipo encontró tres fallas. Usa la escala de Marinilla. A: el vasito trae mal pintadas las rayas, severidad 8, ocurrencia 2, detección 7. B: la caja va sin vasito, severidad 5, ocurrencia 4, detección 3. C: la tapa sale floja y el jarabe gotea, severidad 4, ocurrencia 6, detección 4.',
    preguntas: [
      'Calcula el NPR de cada falla y ordénalas.',
      '¿Alguna entra por la regla de severidad 9 o 10?',
      'Si el proveedor entrega cada vasito medido con una plantilla y la detección de A baja a 3, ¿cuál es su NPR nuevo?',
      '¿Qué número de A no cambió y por qué?',
    ],
    pistas: [
      'Multiplica primero severidad por ocurrencia.',
      'La detección alta significa que casi no se nota.',
      'Una medida que ayuda a notar la falla no hace menos grave el daño.',
    ],
    solucion: [
      'A: 8 × 2 × 7 = 112. B: 5 × 4 × 3 = 60. C: 4 × 6 × 4 = 96. El orden es **A, C y B**.',
      'Ninguna llega a 9. Aun así, A es la más grave de las tres, porque un niño puede recibir una dosis equivocada.',
      'A queda en 8 × 2 × 3 = **48**.',
      'No cambiaron la severidad ni la ocurrencia. La plantilla solo ayuda a encontrar el vasito malo. Para que pase menos, el proveedor tendría que corregir el molde o la impresión.',
      'Ahora A tiene el número más bajo y sigue siendo la falla más seria. Por eso no se borra de la lista.',
    ],
  },
  caso: {
    titulo: 'La tabla que baja sola', objetivo: 4,
    contexto: 'Mañana hay inspección. Un AMEF tiene una falla con 8, 5 y 5: NPR 200. La empresa actúa desde 100. El coordinador propone cambiar la detección de 5 a 2, «porque ya le pedimos al personal que esté más atento». Con eso quedaría en 80. No hay equipo nuevo, ni ensayo, ni datos.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Cambias el número, porque pedir más atención también es una medida de control.', correcta: false, retro: 'La atención sube el primer día y luego baja. Sin una prueba, ese 2 es un deseo.' },
      { texto: 'Dejas la detección en 5 y anotas la acción que falta, con responsable y fecha.', correcta: true, retro: 'Un 200 explicado y con un plan se defiende mejor que un 80 sin respaldo. El puntaje cambia cuando hay datos.' },
      { texto: 'Subes el corte de la empresa a 200, para que la falla quede justo en el límite.', correcta: false, retro: 'Mover el corte para un solo caso es otra forma de arreglar el resultado.' },
      { texto: 'Quitas esa fila hasta que pase la inspección y después la devuelves.', correcta: false, retro: 'Eso es esconder información. Además de ser grave, deja la falla sin atender.' },
    ],
  },
  errores: [
    { error: 'Poner detección alta cuando el control es bueno.', correccion: 'La escala va al revés. Un número alto dice que la falla casi no se nota.' },
    { error: 'Usar cien como límite porque «así es la norma».', correccion: 'Las guías de ICH y de la OMS no fijan ese número. Si tu empresa usa un corte, escribe de dónde salió.' },
    { error: 'Mirar solo el NPR.', correccion: 'Mira primero la severidad. Atiende las fallas que pueden matar, aunque su número sea bajo.' },
    { error: 'Bajar la severidad después de instalar un control.', correccion: 'El control cambia cada cuánto pasa o qué tanto se nota. El daño, casi siempre, es el mismo.' },
    { error: 'Quitar un control obligatorio porque el NPR salió bajo.', correccion: 'La prueba de integridad de las ampolletas selladas por fusión es una exigencia de la Resolución 1160 [8]. Un puntaje no la reemplaza.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué cuatro partes tiene una fila de AMEF?', respuesta: 'El paso, el modo de falla, el efecto y la causa.' },
    { objetivo: 2, pregunta: 'Severidad 6, ocurrencia 5 y detección 4. ¿Cuál es el NPR?', respuesta: 'Ciento veinte. Seis por cinco, treinta. Por cuatro, ciento veinte.' },
    { objetivo: 3, pregunta: '¿Por qué no se puede decir que un NPR de 100 es el doble de riesgo que uno de 50?', respuesta: 'Porque multiplica puestos en una fila, no cantidades medidas. El número ordena de manera aproximada y no mide el riesgo.' },
    { objetivo: 4, pregunta: '¿Cuándo se vuelve a puntuar una fila?', respuesta: 'Cuando hay datos que muestran que la acción funcionó, y también cuando cambia el proceso.' },
    { objetivo: 3, pregunta: 'Escribe dos combinaciones distintas que den 60.', respuesta: 'Diez por dos por tres, y tres por cinco por cuatro. Una puede ser muy grave y rara. La otra, leve y frecuente.' },
  ],
  resumen: [
    'Una fila de **AMEF** dice en qué paso, qué falla, qué causa y qué efecto tiene.',
    'El **NPR** es severidad por ocurrencia por detección [2]. Las escalas y los cortes los define la empresa.',
    'La detección va al revés: **un número alto es malo**.',
    'El NPR multiplica puestos, no medidas. Fallas muy distintas pueden tener el mismo número [5].',
    'La severidad alta se atiende siempre, y **ningún puntaje quita lo que exige la norma** [8].',
  ],
  referencias: [
    Q9('Secciones 4.4 y 5.3 y Anexo I, I.2'),
    TRS981('Glosario y secciones 3.4 y 6'),
    JOO,
    DITTER,
    SHEBL,
    OFEK,
    IEC60812('Página pública de la norma, que es de pago'),
    R1160('Anexo 2, productos estériles, numerales 13.1 y 13.8'),
  ],
  keywords: [
    'AMEF farmacéutico', 'FMEA paso a paso', 'número de prioridad de riesgo NPR', 'severidad ocurrencia detección', 'limitaciones del NPR',
    'AMEF ejemplo resuelto', 'ampolletas de vidrio partículas', 'Resolución 1160 ampolletas integridad', 'IEC 60812',
  ],
};
