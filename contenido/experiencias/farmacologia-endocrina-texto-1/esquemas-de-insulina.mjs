/**
 * El caso de Miryam es ficticio, construido para estudiar. También los de la práctica y el caso corto.
 *
 * Texto completo: consensos ADA/EASD de tipo 1 (2021 y 2026) y tipo 2 (2026), Mehta 2021, Lombardo 2019, Vasiloglou 2018 y
 *   Hirsch 2020. Solo resumen: Riddle 2014, Seufert 2019 y Raccah 2017.
 *
 * Diferencia con el curso de Diabetes: allá se aprende a iniciar y subir la basal, a reconocer el exceso de basal y a calcular una
 *   dosis de comida. Aquí se compara la arquitectura de los esquemas y se decide en qué comida va el primer bolo.
 *
 * Cálculos propios:
 *   Miryam: 34 / 72 kg = 0,47 U/kg. Subidas: 268 - 116 = 152; 150 - 138 = 12; 171 - 132 = 39.
 *   Jenifer: 8 + 8 + 6 = 22; 22 + 22 = 44; 22 / 44 = 50 %.
 *   Rufino, premezcla 70/30: 30 U = 21 + 9; 20 U = 14 + 6; 26 U = 18,2 + 7,8.
 *   Error de conteo de 20 g con una relación de 1 unidad por 10 g = 2 unidades.
 */
import { T1D21, T1D26, MAURIAC, MEHTA, SEUFERT, RACCAH, RIDDLE, HIRSCH, T2D26, GOCARB } from './fuentes.mjs';

export default {
  titulo: 'Esquemas de insulinización: basal, basal-plus y basal-bolo',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Ya sabes por qué una insulina corre y otra camina. Hoy vas a ver cómo se arman los equipos: una sola, una con refuerzo, o cuatro inyecciones que se reparten el día. Y vas a descubrir que la pregunta más útil no es cuántas unidades, sino a qué hora sube la glucosa.' },
  objetivo: 'El objetivo de esta clase es que entiendas qué hace cada pieza de un esquema de insulina, que reconozcas cuándo una fórmula está incompleta y que sepas qué datos pedirle a la persona antes de llamar a quien la trata.',
  gancho: {
    titulo: 'El almuerzo no tenía la culpa',
    texto: 'Miryam hace faroles de papel en Quimbaya, Quindío, y desde octubre no duerme mucho. Tiene cincuenta y ocho años, diabetes tipo 2 y se aplica 34 unidades de glargina cada noche. Amanece en 116, perfecto. Pero la hemoglobina glicosilada sigue en 8,1. Le agregaron cuatro unidades de insulina rápida «con la comida principal». La comida principal es el almuerzo, pensó ella. Van tres semanas, y a las cuatro de la tarde le tiemblan las tijeras. «¿Cómo puede ser?», te pregunta. «Amanezco bien, me bajo en la tarde, y el examen sale alto».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Dos mujeres conversan en una mesa con una tableta, un cuaderno y un pastillero.',
      pie: 'El cuaderno de mediciones es de quien lo escribe. Leerlo juntas suele enseñar más que mirarlo a solas.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/higado-lleno-de-glucogeno.webp', ancho: 584, alto: 436,
      alt: 'Tejido de hígado al microscopio, con muchas células teñidas de color magenta intenso.',
      pie: 'Hígado de un niño de 11 años con diabetes tipo 1 muy descontrolada. El magenta es glucógeno, la forma en que el hígado guarda la glucosa. Aquí hay demasiado. Es una complicación rara que mejora al controlar la diabetes. La mostramos porque deja ver lo que la insulina le ordena al hígado: guardar.',
      credito: { fuente: 'Lombardo F, Passanisi S, Gasbarro A, et al. Ital J Pediatr. 2019;45:3, figura 2', url: 'https://doi.org/10.1186/s13052-018-0598-2', licencia: 'CC BY 4.0', cambios: 'Recorte: panel B.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/arroz-y-fideos-en-dos-porciones.webp', ancho: 321, alto: 244,
      alt: 'Cuatro platos blancos: una porción pequeña y una grande de arroz frito, y una pequeña y una grande de fideos.',
      pie: 'El mismo arroz frito y los mismos fideos, en porción pequeña y en porción grande. Son fotos de un estudio tailandés que enseña a un programa a calcular carbohidratos. Mira la cuchara: es la mejor pista del tamaño. Quien dice «me comí un arrocito» puede estar hablando de cualquiera de los dos platos.',
      credito: { fuente: 'Chotwanvirat P, Hnoohom N, Rojroongwasinkul N, et al. Front Nutr. 2021;8:732449, figura 4', url: 'https://doi.org/10.3389/fnut.2021.732449', licencia: 'CC BY 4.0', cambios: 'Recorte: filas 2 y 3, columnas A y B.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si la glucosa en ayunas está bien y la glicosilada sigue alta, ¿a qué horas crees que se está perdiendo el control?',
      respuesta: 'Durante el día, después de comer. El ayuno es una foto de las seis de la mañana. Faltan las otras veintitrés horas.',
    },
  ],
  objetivos: [
    'Diferenciar el trabajo de la insulina basal y el de la insulina de comida.',
    'Identificar en qué comida conviene poner el primer bolo de un esquema basal-plus.',
    'Reconocer si una fórmula de basal-bolo está completa.',
    'Comparar basal-plus, basal-bolo y premezcla con sus ventajas y sus riesgos.',
  ],
  conceptos: [
    { icono: 'Waves', termino: 'Basal', definicion: 'La insulina de fondo. Le pone freno al hígado entre comidas y durante la noche. No se salta aunque no se coma, salvo orden del equipo tratante.' },
    { icono: 'Zap', termino: 'Bolo', definicion: 'La dosis de insulina rápida que acompaña una comida o corrige una glucosa alta. Si no hay comida, no va el bolo de comida.' },
    { icono: 'Layers', termino: 'Basal-plus', definicion: 'La basal más un solo bolo al día, en la comida que más sube la glucosa.' },
    { icono: 'Workflow', termino: 'Basal-bolo', definicion: 'La basal más un bolo en cada comida. Es el esquema habitual en diabetes tipo 1.' },
    { icono: 'LineChart', termino: 'Subida después de comer', definicion: 'La glucosa dos horas después de empezar menos la de antes de comer. Señala qué comida necesita ayuda.' },
  ],
  mapa: {
    centro: 'Armar el esquema',
    ramas: [
      { titulo: 'Basal sola', icono: 'Waves', nodos: ['Diabetes tipo 2', 'Se mira el ayuno', 'No cubre la comida'] },
      { titulo: 'Basal-plus', icono: 'Layers', nodos: ['Un bolo', 'La mayor subida', 'Dos inyecciones'] },
      { titulo: 'Basal-bolo', icono: 'Workflow', nodos: ['Cuatro inyecciones o más', 'Mitad y mitad, de partida', 'Contar carbohidratos'] },
      { titulo: 'Premezcla', icono: 'Shuffle', nodos: ['Dos inyecciones', 'Horario fijo', 'Más hipoglucemias'] },
    ],
  },
  secciones: [
    {
      titulo: 'Dos trabajos que no se reemplazan',
      parrafos: [
        'El hígado tiene su propia despensa de glucosa, y mientras no comes la va soltando. La insulina le dice cuánto. Después de comer le da la orden contraria: guarda [1]. Ya lo ves en la imagen: si llega demasiada insulina sobre una glucosa alta, y pasa una y otra vez, el hígado puede terminar repleto [2].',
        'Un esquema de insulina intenta copiar esas dos órdenes. La **basal** frena al hígado cuando no hay comida. El **bolo** se encarga de lo que llega con el plato [1].',
        'Son trabajos distintos. Una basal muy alta puede dejar un ayuno precioso y una tarde peligrosa. Un bolo muy alto puede arreglar el almuerzo y no servir de nada a las tres de la mañana. **Cuando una pieza hace el trabajo de la otra, el esquema se tuerce.**',
        'Con esa idea vuelve a mirar a Miryam. Amanece en 116 con 34 unidades de basal, menos de media unidad por cada uno de sus 72 kilos. Esa insulina está haciendo lo suyo [3]. El problema está en otra hora.',
      ],
    },
    {
      titulo: 'Un solo refuerzo, bien puesto',
      parrafos: [
        'Cuando el ayuno ya está en la meta y la glicosilada no, el exceso está después de comer [3]. En diabetes tipo 2 se suele pensar primero en un agonista de GLP-1. Si se decide insulina rápida, no hace falta empezar con tres inyecciones más. Basta una. A eso se le llama basal-plus.',
        '¿En qué comida? **En la que más sube la glucosa** [4]. No en la más grande. No en la de sentarse a manteles. En la que más sube.',
        'Le pides a Miryam que por una semana se mida antes y dos horas después de cada comida. El viernes trae el cuaderno, manchado de anilina roja. Desayuno: de 116 a 268. Almuerzo: de 138 a 150. Comida: de 132 a 171.',
        'La subida grande estaba en el desayuno. Miryam se levanta a las cuatro, y mientras hierve el agua se come dos pandebonos con chocolate. Para ella eso no es comida. Es «tomarse algo».',
        '¿Y si le subieran la basal para tapar esa subida? Sería usar el freno del hígado para manejar un plato. La glucosa del desayuno bajaría un poco, y la de la madrugada también. Pero a esa hora ella ya está bien, y no hay de dónde bajar.',
      ],
    },
    {
      titulo: 'Cuatro inyecciones: el esquema completo',
      parrafos: [
        'En diabetes tipo 1 la historia es otra. No hay insulina propia que ayude, así que no se sube por escalones. **Se empieza por el esquema completo**: una basal y un bolo en cada comida, por lo menos cuatro inyecciones al día. O una bomba, que hace lo mismo sin tantos pinchazos [1,5].',
        '¿Cómo se reparte? Una guía de partida es mitad y mitad: cerca del 50 % de toda la insulina del día como basal, y el resto entre las comidas [1]. No es una regla para calcularle la dosis a nadie. Es una forma rápida de ver si una fórmula tiene sentido.',
        'Si alguien con diabetes tipo 1 llega con una sola pluma, falta algo. Si trae las dos, mira que la rápida diga con qué comidas va. Y revisa que exista un plan para corregir las glucosas altas, escrito por quien la trata.',
        '¿Y si los análogos no están al alcance? Con insulina humana se puede armar algo parecido: regular con las comidas y NPH de fondo. El precio son más altibajos, más riesgo de hipoglucemia y horarios menos libres [1]. Por eso conviene preguntar a qué horas come la persona, y no solo cuánto se aplica.',
        'También hay personas con diabetes tipo 2 que llegan al basal-bolo, casi siempre después de haber probado lo demás. Un grupo revisó los estudios y encontró que muchas veces no hace falta llegar tan lejos. Con el basal-plus se logró un control parecido, con menos inyecciones [6].',
      ],
    },
    {
      titulo: 'La opción de dos en uno',
      parrafos: [
        'Queda la premezcla: una parte lenta y una rápida en la misma pluma, casi siempre dos veces al día. Es práctica para quien no quiere más pinchazos. A cambio pide una vida de horario fijo, porque no puedes mover una parte sin mover la otra [7].',
        '¿Cuál gana? Un ensayo siguió a 588 personas con diabetes tipo 2 durante más de un año. Unas usaron premezcla dos veces al día. Otras, basal con hasta un bolo. Otras, basal con hasta tres. La glicosilada terminó casi igual en los tres grupos: 7,2, 7,1 y 7,0 [8].',
        'La diferencia apareció en otro lado. Con premezcla, el 46 % tuvo al menos una glucosa por debajo de 50. Con basal y un bolo, el 33 %. Con basal y hasta tres, el 31,5 % [8]. **Llegaron al mismo sitio, pero no por el mismo camino.**',
        'Que no te suene a condena. Si el costo o las inyecciones dejan a alguien sin tratamiento, un esquema más simple puede ser el mejor posible. El consenso lo dice de la insulina humana y las premezclas en diabetes tipo 1: son una alternativa válida, con más altibajos [1].',
      ],
    },
    {
      titulo: 'Contar lo que hay en el plato',
      parrafos: [
        'El bolo depende de los carbohidratos. Hay quien los cuenta y ajusta la dosis en cada comida. Hay quien come cantidades parecidas y usa una dosis fija. Las dos maneras sirven, y se escoge según la persona [5].',
        'Contar quiere decir sumar los gramos de lo que se vuelve glucosa: el arroz, la papa, el pan, la fruta, el jugo. La carne y la ensalada casi no suman.',
        'Tampoco es fácil. En un estudio, adultos con diabetes tipo 1 se quedaron cortos en el 63 % de las comidas que calcularon. En otro, seis nutricionistas miraron fotos de 54 platos y se equivocaron, en promedio, por casi 15 gramos. Lo más difícil fue la pasta, el arroz y las papas [10].',
        '¿Es mucho? Un error de 10 gramos casi no se nota. Uno de 20 ya puede dejar una hipoglucemia o una glucosa alta dos o tres horas después [10]. Piensa en alguien que usa una unidad por cada diez gramos: esos 20 gramos son dos unidades.',
        'La grasa y la proteína también cuentan, pero más tarde. Una comida muy grasosa puede mantener la glucosa subiendo por más de tres horas [5]. Por eso, si alguien dice «conté bien y amanecí alto», pregunta qué había en el plato además de arroz.',
      ],
    },
    {
      titulo: 'Las tijeras quietas',
      parrafos: [
        'Le escribes al médico. Basal de 34, con ayuno de 116. Bolo de 4 al almuerzo. La glucosa sube 152 en el desayuno, 12 en el almuerzo y 39 en la comida. Y hubo dos bajas de 64 a las cuatro de la tarde. No propones una dosis. Muestras a qué hora sube la glucosa.',
        'Él mueve las cuatro unidades al desayuno y quita las del almuerzo. Ninguna unidad nueva. **La misma insulina, en la hora correcta** [4].',
        'Después repasas con ella las dos reglas que evitan accidentes. La basal va todas las noches, coma o no coma. La rápida va solo si hay comida servida. Miryam las anota en un farol a medio pegar, porque es lo que tiene a la mano.',
        'En diciembre vuelve con las tijeras quietas y el desayuno en 170. Ahora desayuna un solo pandebono, con huevo. «El otro se lo doy a mi hija», dice. «Que ella todavía puede».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'La semana de Miryam, en tres comidas',
      alt: 'Tres barras con la subida de glucosa después de cada comida: 152 en el desayuno, 12 en el almuerzo y 39 en la comida de la noche.',
      eje: 'Cuánto sube la glucosa dos horas después de comer, en mg/dL',
      barras: [
        { etiqueta: 'Desayuno, sin bolo', valor: 152, rotulo: '+152', tono: 'alto' },
        { etiqueta: 'Almuerzo, con 4 unidades', valor: 12, rotulo: '+12', tono: 'normal' },
        { etiqueta: 'Comida, sin bolo', valor: 39, rotulo: '+39', tono: 'normal' },
      ],
      nota: 'El bolo estaba en la comida que menos lo necesitaba, y de ahí salían las bajas de la tarde.',
      fuente: 'Caso ficticio. Cada barra es el valor de después menos el de antes.',
    },
    {
      tipo: 'esquema', despuesDe: 3, titulo: 'Qué pieza cubre cada momento',
      alt: 'Cuatro momentos del día y la insulina que los cubre: noche, comidas, corrección y entre comidas.',
      origen: 'Un día con esquema basal-bolo',
      nodos: [
        { icono: 'Clock', titulo: 'Noche y ayuno', efecto: 'Basal', texto: 'Frena la glucosa y las cetonas que produce el cuerpo [1].', tono: 'normal' },
        { icono: 'Wheat', titulo: 'Desayuno, almuerzo y comida', efecto: 'Un bolo en cada una', texto: 'Cubre los carbohidratos del plato.', tono: 'bien' },
        { icono: 'Gauge', titulo: 'Glucosa alta', efecto: 'Bolo de corrección', texto: 'Solo con el plan escrito del equipo tratante.', tono: 'alerta' },
        { icono: 'XCircle', titulo: 'Comida saltada', efecto: 'La basal sigue, el bolo no', texto: 'Un bolo sin comida busca una glucosa que no llega.', tono: 'alto' },
      ],
      resultado: 'Si falta una pieza, otra intenta hacer su trabajo y lo hace mal.',
      fuente: 'Elaborado con los consensos ADA/EASD de tipo 1 de 2021 y 2026.',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Cuatro esquemas, frente a frente',
      alt: 'Tabla que compara basal sola, basal-plus, basal-bolo y premezcla en inyecciones, a quién le sirve y qué vigilar.',
      columnas: ['Esquema', 'Inyecciones al día', 'A quién le suele servir', 'Qué vigilar'],
      filas: [
        ['Basal sola', '1', 'Tipo 2 con ayuno alto [9]', 'Glicosilada alta con ayuno normal'],
        ['Basal-plus', '2', 'Tipo 2 con una comida que sube mucho [4]', 'Que el bolo esté en esa comida'],
        ['Basal-bolo', '4 o más', 'Tipo 1; algunas personas con tipo 2 [1,6]', 'Bolos sin comida y conteo'],
        ['Premezcla', '2, casi siempre', 'Quien come a la misma hora [7]', 'Más hipoglucemias; comidas saltadas [8]'],
      ],
      nota: 'El esquema lo elige el equipo tratante con la persona.',
      fuente: 'Elaborada con los consensos ADA/EASD, Seufert 2019, Raccah 2017, Hirsch 2020 y Riddle 2014.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'dato', dato: '3 pares', titulo: 'La semana que vale más que una fórmula nueva',
      texto: 'Antes y dos horas después de cada comida, durante unos días. Con esos tres pares de números se ve qué comida pide ayuda. Pregunta primero si la persona tiene tiras suficientes.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un hombre con basal amanece en 108. Sube 40 después del desayuno, 55 después del almuerzo y 130 después de la comida de la noche. ¿Dónde iría el primer bolo?',
      opciones: [
        { texto: 'En el desayuno, porque ordena la glucosa del resto del día', correcta: false, retro: 'El desayuno apenas sube 40. No es el que está dejando alta la glicosilada.' },
        { texto: 'En la comida de la noche, que es la que más sube la glucosa', correcta: true, retro: 'Correcto. Lo decide quien formula, y el cuaderno lo muestra.' },
        { texto: 'En ninguna: conviene subir la basal hasta que baje la noche', correcta: false, retro: 'Ya amanece en 108. Más basal acercaría una hipoglucemia de madrugada.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una mujer con diabetes tipo 1 reclama glargina, una vez al día, y nada más. ¿Qué haces?',
      opciones: [
        { texto: 'Se la entregas: con la basal basta mientras aprende a contar', correcta: false, retro: 'En tipo 1 la basal no cubre las comidas. La glucosa subiría en cada plato.' },
        { texto: 'Le sugieres repartir la glargina en tres dosis, una por comida', correcta: false, retro: 'La glargina no hace el trabajo de una rápida, y tú no cambias dosis.' },
        { texto: 'Preguntas por la insulina rápida y llamas a quien la formuló', correcta: true, retro: 'Eso es. Puede tenerla en casa, o puede faltar media fórmula.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'En el ensayo de 588 personas, ¿en qué se diferenció más la premezcla?',
      opciones: [
        { texto: 'En las hipoglucemias, que fueron más frecuentes', correcta: true, retro: 'Correcto: 46 % frente a 33 % y 31,5 %. La glicosilada quedó casi igual.' },
        { texto: 'En la glicosilada, que terminó mucho más alta', correcta: false, retro: 'Fue 7,2 frente a 7,1 y 7,0. La diferencia es mínima.' },
        { texto: 'En el peso, que subió mucho más que en los otros grupos', correcta: false, retro: 'El aumento de peso fue parecido en los tres.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Insulina, metas y corazón a la vez',
      texto: 'El examen de diabetes y comorbilidades trae casos donde el esquema es solo una parte del problema.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-diabetes-y-comorbilidades',
    },
    {
      titulo: 'Cuando el bolo llega sin comida',
      texto: 'Resuelve el caso clínico de hipoglucemia y encuentra la causa antes de corregir la dosis.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/hipoglucemia',
    },
  ],
  ejemploResuelto: {
    titulo: '¿Está completa esta fórmula?',
    enunciado: 'Jenifer tiene 26 años y diabetes tipo 1. Trae una fórmula: glargina, 22 unidades en la noche; lispro, 8 con el desayuno, 8 con el almuerzo y 6 con la comida. Es la primera vez que la atiendes.',
    pasos: [
      { titulo: 'Suma la rápida', accion: '8 + 8 + 6 = 22 unidades.', porque: 'Necesitas ver el día completo, no una dosis suelta.' },
      { titulo: 'Suma todo', accion: '22 + 22 = 44 unidades al día.', porque: 'Con el total se puede mirar el reparto.' },
      { titulo: 'Mira el reparto', accion: '22 de 44 es el 50 % como basal.', porque: 'Coincide con el punto de partida del consenso. No hay una pieza haciendo el trabajo de la otra.' },
      { titulo: 'Busca lo que falta', accion: 'No dice qué hacer con una glucosa alta ni con una baja.', porque: 'Sin plan de corrección, la persona improvisa.' },
      { titulo: 'Pregunta', accion: '«¿Le dieron una hoja para corregir? ¿Tiene glucagón? ¿Qué hace si no almuerza?».', porque: 'Las respuestas dicen si hay que llamar hoy o solo reforzar.' },
    ],
    conclusion: 'La aritmética tomó un minuto. Lo valioso fue ver que las unidades cuadraban y el plan no estaba.',
  },
  practica: {
    titulo: 'La premezcla de Rufino', objetivo: [1, 4],
    enunciado: 'Rufino, de 62 años, siembra piña y tiene diabetes tipo 2. Usa premezcla humana 70/30: treinta unidades antes del desayuno y veinte antes de la comida. Amanece en 170. Un vecino le aconseja subir la de la noche a veintiséis. Además, dos veces por semana se le va el almuerzo.',
    preguntas: [
      '¿Cuántas unidades de NPH y de regular recibe en cada dosis?',
      'Si sube la noche de 20 a 26, ¿qué más sube aparte de la NPH?',
      '¿Por qué le preocupa al equipo que se salte el almuerzo?',
    ],
    pistas: [
      'Multiplica por 0,7 y por 0,3.',
      'Las dos partes viajan juntas.',
      'Recuerda a qué horas hace pico una NPH de la mañana.',
    ],
    solucion: [
      'En la mañana, 21 de NPH y 9 de regular. En la noche, 14 de NPH y 6 de regular.',
      'La NPH pasaría a 18,2 y la regular, de 6 a 7,8. Bajaría el ayuno, pero también habría más insulina para la comida de la noche.',
      'Porque la NPH de la mañana tiene su mayor efecto entre dos y ocho horas después. Si no hay almuerzo, esa insulina se queda sin glucosa que manejar. Hay que contárselo a quien lo trata antes de subir nada.',
    ],
  },
  caso: {
    titulo: 'Para no perder la dosis', objetivo: [1, 3],
    contexto: 'Marlon tiene 19 años, diabetes tipo 1 y empezó la universidad. Usa degludec en la noche y aspart con las comidas. Los martes tiene clase de once a tres y no almuerza. «Pero me pongo las siete de aspart igual», te dice. «Es que me dijeron que nunca me saltara la insulina».',
    pregunta: '¿Qué malentendido hay que aclarar?',
    opciones: [
      { texto: 'Que la insulina que no se salta es la degludec; la aspart de comida va solo si come.', correcta: true, retro: 'Correcto. La frase era cierta para la basal. Y conviene que su equipo le ayude a planear los martes.' },
      { texto: 'Que puede saltarse las dos insulinas los martes, porque sin comida no hacen falta.', correcta: false, retro: 'Sin basal, en tipo 1, puede aparecer una cetoacidosis aunque no coma.' },
      { texto: 'Que los martes debe ponerse la mitad de la aspart, por si acaso come algo pequeño.', correcta: false, retro: 'Una dosis «por si acaso» es una dosis sin comida. El ajuste lo define quien lo trata.' },
    ],
  },
  errores: [
    { error: 'Poner el primer bolo en la comida más grande sin mirar el cuaderno.', correccion: 'Va en la que más sube la glucosa, que a veces es un desayuno pequeño.' },
    { error: 'Subir la basal cuando el ayuno ya está bien.', correccion: 'Si el ayuno está en la meta y la glicosilada no, el problema está después de comer.' },
    { error: 'Tratar la diabetes tipo 1 solo con basal.', correccion: 'Necesita basal y bolos, o una bomba, desde el comienzo.' },
    { error: 'Decir «nunca se salte la insulina» sin explicar cuál.', correccion: 'La basal se mantiene. El bolo de comida depende de que haya comida.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué hace la basal y qué hace el bolo?', respuesta: 'La basal frena la glucosa que suelta el hígado entre comidas y en la noche. El bolo cubre lo que llega con la comida.' },
    { objetivo: 2, pregunta: '¿Qué datos hacen falta para escoger la comida del basal-plus?', respuesta: 'La glucosa antes y dos horas después de cada comida, durante varios días.' },
    { objetivo: 3, pregunta: '¿Qué proporción de basal se usa como punto de partida en diabetes tipo 1 con varias inyecciones?', respuesta: 'Cerca de la mitad de la insulina del día.' },
    { objetivo: 4, pregunta: '¿Qué se gana y qué se pierde con una premezcla?', respuesta: 'Se ganan menos inyecciones. Se pierde flexibilidad, y en el ensayo hubo más hipoglucemias.' },
    { objetivo: 4, pregunta: '¿Por qué un error de 20 gramos al contar puede importar?', respuesta: 'Porque puede dejar la glucosa alta o baja dos o tres horas después.' },
  ],
  resumen: [
    'La basal frena al hígado; el bolo cubre la comida.',
    'Ayuno bien y glicosilada alta: busca después de comer.',
    'El primer bolo va en la comida que más sube la glucosa.',
    'La diabetes tipo 1 empieza con el esquema completo.',
    'La basal se mantiene aunque no se coma; el bolo de comida, no.',
  ],
  referencias: [T1D21, MAURIAC, MEHTA, SEUFERT, T1D26, RACCAH, HIRSCH, RIDDLE, T2D26, GOCARB],
  keywords: ['esquemas de insulina', 'basal-plus', 'basal-bolo', 'insulina premezclada', 'conteo de carbohidratos', 'insulina en diabetes tipo 1', 'insulina prandial', 'ajuste de insulina'],
};
