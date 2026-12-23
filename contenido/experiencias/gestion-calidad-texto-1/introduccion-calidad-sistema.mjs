/**
 * Fuentes abiertas el 22-dic-2026.
 *
 * Texto completo de las partes citadas: Resolución 1160 de 2016 (Anexo 1, «Gestión de la
 * calidad en la industria farmacéutica», numerales 1, 2 y 14.8), Resolución 1403 de 2007
 * (artículos 17 a 19), Decreto 780 de 2016 (art. 2.5.3.10.12), ICH Q10 (secciones 1 y 2 y
 * glosario), ICH Q9(R1) (sección 7) y OMS TRS 986, Anexo 2 (sección 1).
 * Artículos de las imágenes: Buryakovskaya 2022 y Vijayakumar 2024, pie, texto de la figura
 * y resumen.
 *
 * ICH Q10 es una guía: su contenido más allá de las BPM es voluntario (sección 1.1). Por eso
 * aquí se dice «recomienda» y no «debe».
 *
 * Cálculos: 3 de 20 blísteres = 15 % (dato inventado del caso). El caso, las personas y las
 * empresas son inventados.
 */
import * as F from './fuentes.mjs';

export default {
  titulo: 'Introducción al curso: la calidad como sistema en la industria y los servicios farmacéuticos',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Vas a pasar cinco unidades mirando cómo se organiza una empresa para que un medicamento salga bien todos los días, y no solo cuando hay suerte. Empezamos por la idea que sostiene todo lo demás: la palabra sistema. La vas a entender con un blíster que se abre solo y con tres personas que hicieron bien su trabajo.' },
  objetivo: 'El objetivo de esta clase es que reconozcas qué convierte a un grupo de áreas en un sistema de calidad, y que sepas buscar la falla en el enlace entre ellas cuando cada una dice que cumplió.',
  gancho: {
    titulo: 'Tres trabajos bien hechos',
    texto: 'Laboratorio de tabletas, Medellín. El lunes llega el aluminio para blíster de un proveedor nuevo, un poco más delgado que el de siempre. El miércoles, mantenimiento cambia una resistencia de la blistera y deja la temperatura de sellado donde siempre ha estado. El viernes, el turno de la noche queda en manos de Ulises, que viene de la línea de jarabes. El sábado, la prueba de fuga deja un mal dato: de veinte blísteres, tres pierden el sello. Olga, de garantía de calidad, pregunta área por área. Compras muestra la orden aprobada. Mantenimiento muestra el registro del ajuste. Ulises muestra la hoja de turno, completa. Nadie hizo nada mal. ¿Entonces qué falló?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Cinco profesionales de salud y administración, reunidos alrededor de una mesa, miran juntos una tableta.',
      pie: 'Cada persona conoce su parte. El sistema empieza cuando lo que sabe una llega a tiempo a las demás.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/pedazos-de-blister-de-pvc-y-aluminio.webp', ancho: 520, alto: 325,
      alt: 'Pedazos recortados de blísteres usados sobre fondo blanco: unos muestran la lámina de aluminio impresa y otros el plástico transparente de la cavidad.',
      pie: 'Pedazos de blísteres ya usados, reunidos para un estudio de reciclaje. Se distinguen las dos capas: el plástico que forma la cavidad y la lámina de aluminio que la cierra. En las muestras de ese estudio, el aluminio medía entre 18 y 21 micrómetros. La foto muestra los materiales, no un defecto de sellado [4].',
      credito: { fuente: 'Buryakovskaya OA, Vlaskin MS. Materials (Basel). 2022;15(23):8699, figura 1', url: 'https://doi.org/10.3390/ma15238699', licencia: 'CC BY 4.0', cambios: 'Recorte de los bordes.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/blisteres-con-tabletas-defectuosas.webp', ancho: 709, alto: 351,
      alt: 'Ocho blísteres en dos filas. Se ven tabletas partidas, manchas oscuras, cavidades vacías y una tableta blanca entre tabletas amarillas.',
      pie: 'Ocho blísteres con defectos que se ven a simple vista: tabletas partidas, una partícula extraña, cavidades vacías y, en el último, una tableta blanca entre las amarillas. Se fotografiaron para enseñarle a un programa a reconocerlos. Muestran lo que detecta una revisión final. No dicen por qué ocurrió cada defecto ni qué tan frecuente es [5].',
      credito: { fuente: 'Vijayakumar A, Vairavasundaram S, Koilraj JAS, et al. Sci Rep. 2024;14:18811, figura 9', url: 'https://doi.org/10.1038/s41598-024-69701-z', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Cuál de las tres áreas señalarías primero, si tuvieras que escoger una?',
      respuesta: 'Casi todo el mundo escoge a quien estaba en la máquina el viernes. Guarda tu respuesta: al terminar la clase vas a ver por qué la pregunta misma está mal hecha.',
    },
    {
      pregunta: 'Piensa en el último error que viste en tu trabajo. ¿Ocurrió dentro de un área o en el paso de un área a otra?',
      respuesta: 'Muchos problemas nacen en el paso: un dato que no se avisó, una versión vieja, un cambio que alguien dio por sabido. Ahí es donde un sistema de calidad pone más atención.',
    },
  ],
  objetivos: [
    'Explicar qué es la calidad de un medicamento desde los requisitos y desde quien lo usa.',
    'Distinguir control de calidad, BPM, garantía de calidad y sistema de gestión de la calidad.',
    'Ubicar el enlace que faltó entre áreas a partir de una secuencia de cambios.',
    'Reconocer qué le exige la norma colombiana a la industria y al servicio farmacéutico.',
  ],
  conceptos: [
    { icono: 'BadgeCheck', termino: 'Calidad', definicion: 'Grado en que las propiedades de un producto, un sistema o un proceso cumplen los requisitos. La guía ICH Q9 aclara que esos requisitos incluyen las necesidades de los pacientes, no solo las de la ley [1].' },
    { icono: 'Network', termino: 'Sistema de calidad', definicion: 'La infraestructura que reúne la estructura de la organización, los procedimientos, los procesos y los recursos con los que se gestiona la calidad [2].' },
    { icono: 'ShieldCheck', termino: 'Garantía de calidad', definicion: 'Todas las medidas que se toman para que los medicamentos tengan la calidad que exige su uso. Incluye las BPM y también lo que está fuera de ellas, como el diseño del producto [2].' },
    { icono: 'Factory', termino: 'Buenas Prácticas de Manufactura, BPM', definicion: 'La parte de la garantía de calidad que asegura que los productos se fabrican y se controlan siempre de la misma manera, con el estándar que pide su uso y su registro sanitario [2].' },
    { icono: 'Users', termino: 'Alta dirección', definicion: 'Quienes dirigen la organización y deciden sus recursos. Según la OMS, tienen la responsabilidad última de que el sistema funcione [3].' },
  ],
  mapa: {
    centro: 'La calidad como sistema',
    ramas: [
      { titulo: 'Para quién', icono: 'Users', nodos: ['El paciente', 'Quien prescribe y dispensa', 'La autoridad sanitaria'] },
      { titulo: 'De qué está hecha', icono: 'Layers', nodos: ['Estructura', 'Procedimientos', 'Procesos', 'Recursos'] },
      { titulo: 'Qué contiene', icono: 'ShieldCheck', nodos: ['Garantía de calidad', 'BPM', 'Control de calidad'] },
      { titulo: 'Dónde se rompe', icono: 'AlertTriangle', nodos: ['Cambios sin avisar', 'Entrenamiento que no llega', 'Señales que nadie junta'] },
      { titulo: 'Quién responde', icono: 'Gavel', nodos: ['La alta dirección', 'Todos los niveles', 'Proveedores y distribuidores'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un blíster no sabe de áreas',
      parrafos: [
        'Volvamos al sábado. Ulises no puede vender «la parte de Ulises». Lo que sale de la planta es un blíster completo, y a la persona que lo compra le da igual quién aprobó el aluminio. Le importa que la tableta esté seca, entera y con la dosis que dice la caja.',
        'Por ahí se empieza a definir la calidad. Es el grado en que un producto cumple sus requisitos [1]. Un requisito es algo que se necesita o se espera. Puede estar escrito en una especificación, en el registro sanitario o en una resolución. También puede venir de quien usa el medicamento, aunque nadie lo haya puesto en un papel.',
        'La guía ICH Q9 insiste en ese punto: los requisitos no son solo los legales [1]. ICH es el Consejo Internacional de Armonización, el grupo en el que autoridades e industria acuerdan guías técnicas para medicamentos. La vas a oír nombrar durante todo el curso.',
        'Con esa idea, el blíster de Medellín tiene un problema de calidad aunque los tres registros estén impecables. Los papeles cumplen. El producto, no.',
      ],
    },
    {
      titulo: 'Lo que hay entre un área y la otra',
      parrafos: [
        'Olga dibuja la semana en un tablero. Lunes, aluminio más delgado. Miércoles, sellado a la temperatura de siempre. Viernes, un operador que todavía no conoce el sonido ni el aspecto de esa máquina cuando sella mal. Cada cambio, solo, tal vez no habría pasado de un susto. Los tres juntos dejaron un sello débil, y la persona que podía notarlo no sabía qué mirar.',
        'Lo que faltó no estaba dentro de ningún área. Compras no le avisó a mantenimiento que cambiaba el espesor. Mantenimiento ajustó la máquina para un material que ya no se usaba. Nadie le contó a Ulises ninguna de las dos cosas.',
        'La norma colombiana de manufactura describe el sistema de calidad como la suma de cuatro cosas: estructura de la organización, procedimientos, procesos y recursos [2]. Suena a organigrama, pero piensa para qué sirve cada una en este caso. La estructura dice quién tiene que enterarse. El procedimiento dice cuándo y cómo. El proceso une el pedido del aluminio con el ajuste de la máquina. Y los recursos incluyen algo tan concreto como una noche de acompañamiento para el operador nuevo.',
        'Esa misma norma pide, entre otras cosas, que exista una forma de aprobar los cambios que puedan afectar el producto, y que las desviaciones se reporten y se investiguen [2]. Una desviación es apartarse de lo que estaba aprobado. Las dos exigencias tienen el mismo propósito: que la información cruce de un área a otra antes que el defecto.',
        'Fíjate en que ninguna de las dos se resuelve con un formato más. El formato de compra existía y estaba bien diligenciado. Lo que no existía era la pregunta: ¿a quién más le cambia el trabajo si traemos este aluminio?',
      ],
    },
    {
      titulo: 'Tres nombres que se confunden a diario',
      parrafos: [
        'En los pasillos se dice «eso es de calidad» para hablar de cosas muy distintas. Vale la pena separarlas, porque cada una responde una pregunta diferente.',
        'El control de calidad responde si este lote cumple. Toma muestras, las analiza y compara. Fue el que encontró los tres blísteres del sábado, y gracias a eso el lote no salió. Pero ese resultado no cuenta por qué fallaron, ni promete que el próximo lote salga bien.',
        'Las Buenas Prácticas de Manufactura, o BPM, responden si se trabaja siempre igual y bajo control. Buscan reducir sobre todo dos riesgos de fabricar medicamentos: que un producto se contamine con otro y que se confundan entre sí, por ejemplo por una etiqueta mal puesta [2].',
        'La garantía de calidad abarca a las dos y va más lejos, porque también mira cómo se diseñó el producto [2]. Es la que puede sentar en la misma mesa a compras, a mantenimiento y a producción. Alrededor de todo eso está el sistema de gestión de la calidad, el SGC. Ahí la alta dirección fija la política de calidad, que es la intención y el rumbo de la empresa en este tema, y responde por los recursos para cumplirla [2].',
        'Por eso, cuando alguien propone resolver el problema del blíster con más muestras, está pidiéndole al control de calidad que haga el trabajo de los otros. Verías más blísteres abiertos. Seguirías sin saber por qué se abren.',
      ],
    },
    {
      titulo: 'También en el mostrador',
      parrafos: [
        'Nada de esto es exclusivo de una planta. Imagina un servicio farmacéutico en el que se agota el amlodipino de cinco miligramos. Compras consigue el de diez, en una caja casi igual. Quien recibe lo guarda en el espacio de siempre. Quien dispensa por la tarde no estuvo en la mañana. Otra vez, tres personas cumplidas y un enlace vacío.',
        'En Colombia, el sistema de gestión de la calidad no es opcional para ese servicio. El Decreto 780 de 2016 le pide a todo servicio farmacéutico, establecimiento o persona autorizada que lo desarrolle, lo mantenga, lo revise y lo perfeccione [6]. La Resolución 1403 de 2007 concreta la tarea. Pide identificar, como mínimo, las funciones, los usuarios y su satisfacción, los proveedores, los procesos, los puntos de control sobre los riesgos y las acciones de mejora [7].',
        'Fíjate en lo que tienen en común la planta y el mostrador. En las dos hay algo que entra, alguien que lo transforma y alguien que lo recibe. En las dos, el riesgo se concentra donde el trabajo cambia de manos. Lo que cambia es el tamaño y el detalle, no la lógica.',
      ],
    },
    {
      titulo: 'Quién sostiene el sistema',
      parrafos: [
        'Si el problema está entre las áreas, alguien tiene que mandar sobre todas ellas. Por eso la calidad no puede ser asunto exclusivo del departamento que lleva ese nombre. La Resolución 1160 pone el objetivo de calidad en cabeza de la alta dirección, y pide el compromiso del personal de todos los niveles, de los proveedores y de los distribuidores [2]. La OMS va en la misma línea y agrega que la dirección debería participar de verdad, no solo firmar [3].',
        'La guía ICH Q10 propone un modelo completo para organizar ese sistema a lo largo de la vida de un producto. En lo que va más allá de las BPM es voluntaria, y ella misma reconoce que el tamaño y la complejidad de cada empresa cuentan [8]. Una droguería de barrio no necesita la carpeta de un laboratorio. Necesita que sus enlaces funcionen.',
        'Olga no sancionó a nadie. Retuvo el lote, abrió una desviación y cambió una regla: ningún material de empaque entra a la línea sin que mantenimiento y producción firmen que lo conocen. La prueba de fuga del siguiente montaje, con la temperatura ajustada al aluminio nuevo y Ulises acompañado, salió limpia.',
        'Ese es el recorrido de este curso. Primero los fundamentos, luego la norma colombiana, después los modelos internacionales, más adelante los procesos con sus indicadores y al final la mejora y la cultura. Cada unidad le pone una pieza al tablero de Olga.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'La semana que Olga dibujó en el tablero',
      alt: 'Lunes, miércoles y viernes hubo tres cambios que no se avisaron entre áreas; el sábado fallaron tres de veinte blísteres.',
      hitos: [
        { cuando: 'Lunes', titulo: 'Llega aluminio más delgado', texto: 'Compras lo aprueba. No avisa a mantenimiento ni a producción.', tono: 'alerta' },
        { cuando: 'Miércoles', titulo: 'Se ajusta la blistera', texto: 'Queda a la temperatura de siempre, pensada para el aluminio anterior.', tono: 'alerta' },
        { cuando: 'Viernes', titulo: 'Turno con un operador nuevo', texto: 'Ulises no recibe acompañamiento ni sabe de los dos cambios.', tono: 'alerta' },
        { cuando: 'Sábado', titulo: 'Fallan 3 de 20 blísteres', texto: 'El 15 % de la muestra pierde el sello. El lote se retiene.', tono: 'alto' },
      ],
      nota: 'Ejemplo nuestro, con datos inventados.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Qué pregunta responde cada uno',
      alt: 'Control de calidad pregunta si el lote cumple; BPM, si se trabaja bajo control; garantía de calidad, si todo está dispuesto para que salga bien; el SGC, hacia dónde va la organización.',
      columnas: ['Nombre', 'Pregunta que responde', 'En el caso del blíster'],
      filas: [
        ['Control de calidad', '¿Este lote cumple?', 'Encuentra los tres blísteres abiertos'],
        ['BPM', '¿Se fabrica siempre igual y bajo control?', 'Pide máquina ajustada, personal entrenado y registro'],
        ['Garantía de calidad', '¿Está todo dispuesto para que salga bien?', 'Aprueba el cambio de aluminio e investiga la desviación'],
        ['SGC', '¿Hacia dónde va la organización y con qué recursos?', 'La dirección decide que ningún cambio pase sin avisar, y lo sostiene'],
      ],
      fuente: 'las preguntas resumen a nuestro modo la Resolución 1160 de 2016 [2]; la columna del caso es un ejemplo nuestro.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'Un resultado conforme no describe un sistema',
      texto: 'Que hoy todo cumpla puede deberse al sistema o a la suerte. Para saberlo, pregunta qué pasaría si mañana cambian el proveedor, la máquina o la persona.',
    },
    {
      tipo: 'esquema', despuesDe: 4,
      titulo: 'Lo mínimo que el SGC del servicio farmacéutico identifica',
      alt: 'El sistema de gestión de la calidad del servicio farmacéutico identifica usuarios, proveedores, procesos, puntos de control y acciones de mejora.',
      origen: 'SGC del servicio farmacéutico',
      nodos: [
        { icono: 'Users', titulo: 'Usuarios', efecto: 'A quién sirve', texto: 'Y qué tan satisfechos están con el servicio [7].', tono: 'normal' },
        { icono: 'Truck', titulo: 'Proveedores', efecto: 'De quién recibe', texto: 'De medicamentos, dispositivos y materias primas [7].', tono: 'normal' },
        { icono: 'Workflow', titulo: 'Procesos', efecto: 'Qué hace y en qué orden', texto: 'Con seguimiento, análisis y medición [7].', tono: 'normal' },
        { icono: 'AlertTriangle', titulo: 'Puntos de control', efecto: 'Dónde puede fallar', texto: 'Sobre los riesgos más probables o de mayor impacto [7].', tono: 'alerta' },
        { icono: 'RefreshCw', titulo: 'Mejora', efecto: 'Qué va a cambiar', texto: 'Acciones para alcanzar lo planificado [7].', tono: 'bien' },
      ],
      resultado: 'La norma trae ocho puntos. Aquí van agrupados en cinco para que los reconozcas en tu trabajo.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 3,
      pregunta: 'En la reunión, compras dice: «El aluminio nuevo cumple su especificación, así que por ahí no fue». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que tiene razón, y entonces la causa está en la máquina o en el operador.', correcta: false, retro: 'Cumplir la especificación no descarta al material. La temperatura estaba puesta para otro espesor, y ese dato nadie lo cruzó.' },
        { texto: 'Que el material cumple, pero el cambio de espesor no llegó a quien sella.', correcta: true, retro: 'Las dos cosas son ciertas a la vez. El material es bueno y el aviso faltó. La falla está en el paso de un área a la otra.' },
        { texto: 'Que hay que devolver el aluminio y volver al proveedor de siempre.', correcta: false, retro: 'Puede ser una salida temporal, pero el próximo cambio encontraría el mismo vacío. No se arregla el enlace.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un colega dice: «En esta empresa calidad somos tres personas, las del laboratorio de análisis». ¿Qué está confundiendo?',
      opciones: [
        { texto: 'El control de calidad con el sistema de gestión de la calidad.', correcta: true, retro: 'El laboratorio de análisis verifica. El sistema incluye a compras, producción, mantenimiento, bodega y a la gerencia.' },
        { texto: 'Las BPM con el registro sanitario que otorga la autoridad.', correcta: false, retro: 'Se relacionan, pero no es lo que dijo. Redujo la calidad a quienes hacen los análisis.' },
        { texto: 'La garantía de calidad con la satisfacción de los usuarios.', correcta: false, retro: 'Su frase no habla de usuarios. Habla de quién se ocupa de la calidad, y lo limita a un laboratorio.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'La dueña de una droguería dice que el sistema de gestión de la calidad es para laboratorios. ¿Qué le explicas?',
      opciones: [
        { texto: 'Que es cierto, salvo que la droguería haga preparaciones magistrales.', correcta: false, retro: 'La obligación no depende de las preparaciones. El decreto habla de todo servicio y establecimiento farmacéutico [6].' },
        { texto: 'Que es voluntario, aunque ayuda a vender y a ganar confianza.', correcta: false, retro: 'Ayuda, pero no es voluntario. La norma lo pone como responsabilidad de cada establecimiento [6,7].' },
        { texto: 'Que también le corresponde, con un alcance ajustado a lo que hace.', correcta: true, retro: 'La obligación cobija a la droguería. Su sistema será más corto que el de una planta, porque sus procesos también lo son [6,7].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Mide con qué base llegas', texto: 'Un examen corto de calidad farmacéutica con la explicación de cada respuesta. Hazlo ahora y repítelo cuando termines la unidad.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
    { titulo: 'Mira de cerca las BPM', texto: 'Si trabajas en planta, este curso te muestra cómo se aplican las Buenas Prácticas de Manufactura en cada área.', boton: 'Ver el curso de BPM', ruta: '/curso-de-buenas-practicas-de-manufactura-bpm' },
  ],
  ejemploResuelto: {
    titulo: 'De tres versiones a una decisión',
    enunciado: 'Es sábado al mediodía. Tienes el resultado de la prueba de fuga, la orden de compra del aluminio, el registro de mantenimiento y la hoja de turno de Ulises. El gerente quiere saber hoy si el lote sale y qué va a cambiar. ¿Cómo armas la respuesta?',
    pasos: [
      { titulo: 'Protege primero', accion: 'Retienes el lote y revisas si otro usó el mismo rollo de aluminio.', porque: 'Con 3 de 20 blísteres abiertos, el 15 % de la muestra, no hay discusión sobre liberar. Y el rollo pudo alimentar más de un lote.' },
      { titulo: 'Pon los hechos en orden', accion: 'Escribes qué cambió, qué día y quién lo sabía. Sin adjetivos y sin nombres de culpables.', porque: 'En una lista por áreas todo se ve correcto. En una línea de tiempo aparecen los cambios que nadie conectó.' },
      { titulo: 'Busca los avisos que no existieron', accion: 'Para cada cambio preguntas a quién debió llegarle la noticia y por qué medio.', porque: 'Ahí está la falla: el espesor nuevo no llegó a mantenimiento y ninguno de los dos cambios llegó al turno.' },
      { titulo: 'Separa lo urgente de lo que evita la repetición', accion: 'Lo urgente es ajustar el sellado al material y repetir la prueba. Lo otro es una regla para aprobar cambios de empaque.', porque: 'Si solo ajustas la máquina, arreglas este aluminio. El próximo material encontrará el mismo hueco [2].' },
      { titulo: 'Díselo al gerente como decisión suya', accion: 'Le pides que respalde la regla, aunque retrase alguna compra un par de días.', porque: 'La regla obliga a varias áreas. Solo quien las dirige a todas puede sostenerla cuando haya afán [2,3].' },
    ],
    conclusion: 'El lote no salió. Lo que salió fue una regla que une a compras, mantenimiento y producción. En el informe no hay un culpable, hay tres avisos que faltaron y una forma de que no vuelvan a faltar.',
  },
  practica: {
    titulo: 'El amlodipino de la otra caja', objetivo: [3, 4],
    enunciado: 'Servicio farmacéutico de una clínica, también en Medellín. Se agota el amlodipino de 5 mg y compras consigue el de 10 mg, en una caja muy parecida. Se guarda en el mismo cajón, que sigue marcado «5 mg». Marlén, auxiliar que entró esta semana, dispensa cuatro cajas en la tarde. Una usuaria llama al otro día: le parece que las tabletas son distintas.',
    preguntas: [
      '¿Qué haces primero, y por quién?',
      '¿Qué tres enlaces faltaron entre la compra y la entrega?',
      '¿Qué regla propondrías, y a quién le pides que la respalde?',
    ],
    pistas: [
      'Antes de investigar, piensa en las otras tres personas que se llevaron la caja.',
      'Sigue la caja paso a paso: se pide, se recibe, se guarda, se entrega. En cada paso pregunta quién sabía del cambio.',
      'Una regla que obliga a compras y a bodega no la puede imponer una auxiliar.',
    ],
    solucion: [
      '**Primero, las personas.** Localizas a quienes recibieron las cuatro cajas, verificas qué dosis tenían formulada y qué han tomado, y avisas a quien prescribió. El cajón se vacía y se separa el producto mientras tanto.',
      '**Los enlaces que faltaron.** Compras no avisó que cambió la concentración. Recepción no lo anotó ni pidió otro lugar para guardarlo. Nadie le mostró a Marlén el cambio antes de su turno. El cajón mal marcado es la huella de los tres.',
      '**La regla.** Todo cambio de concentración, presentación o proveedor se comunica por escrito antes de recibirlo, se guarda en un lugar nuevo y marcado, y se anuncia en la entrega de turno. Es una propuesta nuestra, coherente con los puntos de control que pide la Resolución 1403 [7]. La respalda la dirección del servicio, porque obliga a varias áreas.',
      'Si tu respuesta fue «capacitar a Marlén», vuelve a mirar. Marlén leyó un cajón que decía cinco miligramos.',
    ],
  },
  caso: {
    titulo: 'La propuesta del gerente', objetivo: [2, 3],
    contexto: 'Lunes siguiente. El gerente del laboratorio de Medellín lee el informe y propone: «Desde hoy, control de calidad prueba cuarenta blísteres por lote en vez de veinte. Con eso no se nos vuelve a pasar». La prueba destruye los blísteres que revisa. Olga tiene un minuto para responder.',
    pregunta: '¿Qué le conviene decir?',
    opciones: [
      { texto: 'Aceptar, porque con el doble de muestras se detecta el problema y queda resuelto para todos los lotes.', correcta: false, retro: 'Más muestras ayudan a ver el defecto, no a evitarlo. El siguiente cambio sin avisar produciría otro lote para botar.' },
      { texto: 'Rechazar, porque las muestras no sirven y lo que hace falta es cambiar al operador del viernes.', correcta: false, retro: 'La prueba sirvió: retuvo el lote. Y cambiar a Ulises deja intactos los avisos que faltaron.' },
      { texto: 'Aceptarlo por unas semanas, y pedir además que todo cambio de empaque se apruebe entre áreas.', correcta: true, retro: 'Ver más mientras se estabiliza es razonable. Lo que evita la repetición es aprobar los cambios con quienes los van a sufrir, que además es una exigencia de la norma [2].' },
      { texto: 'Pedir que mantenimiento suba siempre la temperatura de sellado, para tener margen con cualquier aluminio.', correcta: false, retro: 'Un ajuste fijo para todo material es repetir el error del miércoles con otro número. Hay que ajustar según lo que entra.' },
    ],
  },
  errores: [
    { error: 'Buscar primero quién se equivocó.', correccion: 'Pregunta primero qué cambió y a quién no le avisaron. El nombre de una persona suele cerrar la investigación antes de tiempo.' },
    { error: 'Creer que calidad es el nombre de un departamento.', correccion: 'El departamento coordina. La norma pide el compromiso de todos los niveles, de proveedores y de distribuidores [2].' },
    { error: 'Responder a cada falla con más análisis al final.', correccion: 'El análisis dice si el lote cumple. Para que el próximo salga bien hay que corregir lo que lo dañó.' },
    { error: 'Copiar el manual de una empresa grande en una droguería pequeña.', correccion: 'Escribe lo que tu servicio hace de verdad. ICH Q10 reconoce que el sistema depende del tamaño y la complejidad de cada organización [8].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Un jarabe cumple todas sus especificaciones, pero la tapa no la puede abrir la mitad de quienes lo usan. ¿Hay un problema de calidad?', respuesta: 'Sí. Los requisitos incluyen las necesidades de quien usa el medicamento, no solo lo que está en la especificación.' },
    { objetivo: 2, pregunta: '¿Qué hace la garantía de calidad que no hace el control de calidad?', respuesta: 'Se ocupa de todo lo que influye en el producto: diseño, materiales, cambios, personal y BPM. El control de calidad verifica muestras y resultados.' },
    { objetivo: 3, pregunta: 'Todas las áreas muestran su registro completo y aun así el producto salió mal. ¿Dónde buscas?', respuesta: 'En los pasos entre áreas: qué cambió, a quién debió llegarle el aviso y si le llegó.' },
    { objetivo: 4, pregunta: '¿Un servicio farmacéutico en Colombia puede decidir no tener sistema de gestión de la calidad?', respuesta: 'No. El Decreto 780 le asigna la responsabilidad de desarrollarlo, mantenerlo y perfeccionarlo, y la Resolución 1403 dice qué debe identificar como mínimo.' },
    { objetivo: 4, pregunta: '¿ICH Q10 es obligatoria en todo su contenido?', respuesta: 'No. En lo que va más allá de las BPM es voluntaria. Sirve como modelo para organizar el sistema.' },
  ],
  resumen: [
    'La calidad es el grado en que se cumplen los requisitos, y entre ellos están los de quien usa el medicamento.',
    'Un sistema une estructura, procedimientos, procesos y recursos. Su punto débil suele ser el paso de un área a otra.',
    'El control de calidad verifica un lote. La garantía de calidad y el SGC disponen todo para que el siguiente también salga bien.',
    'En Colombia, el SGC les corresponde tanto al laboratorio como al servicio farmacéutico, cada uno a su medida.',
    'La alta dirección responde por el sistema, porque es la única que puede unir a todas las áreas.',
  ],
  referencias: [
    F.q9('Sección 7, definiciones de calidad y requisitos'),
    F.res1160('Anexo 1, Gestión de la calidad en la industria farmacéutica, numerales 1.1 a 1.3 y 2.1'),
    F.trs986('Numerales 1.1 y 1.2'),
    F.buryakovskaya,
    F.vijayakumar,
    F.dec780('Artículo 2.5.3.10.12'),
    F.res1403('Artículo 17'),
    F.q10('Secciones 1.1 y 1.7'),
  ],
  keywords: [
    'sistema de gestión de calidad farmacéutica', 'qué es un SGC', 'garantía de calidad y control de calidad', 'BPM y SGC',
    'Resolución 1160 de 2016', 'Resolución 1403 de 2007', 'ICH Q10', 'calidad en servicio farmacéutico',
  ],
};
