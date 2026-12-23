/**
 * Clase 17. Fuentes leídas: ICH Q10 completa; ICH Q9(R1), sección 5.1; OMS TRS
 * 986 Anexo 2, sección 1; Resolución 1160 de 2016, Anexo 1 numerales 1, 4, 5,
 * 8 y 17, y Anexo 3 numerales 1.2.10 a 1.2.12.
 *
 * El título habla de las BPM europeas y de PIC/S. Sus textos no se pudieron
 * abrir desde aquí, así que no se les atribuye ningún contenido: la
 * equivalencia se hace numeral a numeral con la guía de la OMS y con la norma
 * colombiana.
 *
 * Datos inventados y declarados como ejemplo: dureza de ocho lotes. Cálculo:
 * del lote 2 al 8 baja de 12,0 a 9,0 kp; 3,0 / 6 lotes = 0,5 kp por lote. Al
 * mismo ritmo, lote 10 = 8,0 (el límite) y lote 11 = 7,5 (por debajo).
 */
import { Q10, Q9, OMS, R1160 } from './fuentes.mjs';

export default {
  titulo: 'Los cuatro elementos del PQS y su equivalente en las BPM europeas/PIC/S',
  estiloCitas: 'vancouver',
  duracion: 20,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Hoy llegamos a las cuatro piezas que mueven el sistema de calidad farmacéutico. Una vigila. Otra corrige y previene. La tercera controla los cambios, y la cuarta pone a la dirección a mirar y decidir. Si trabajas en una planta, ya conoces las cuatro, aunque sea por sus formatos. Lo que vamos a ver es cómo se pasan la pelota entre ellas, y qué pasa cuando alguna la deja caer.' },
  objetivo: 'El objetivo de hoy es que puedas seguir un mismo problema por los cuatro elementos, encontrar dónde se cortó el camino y decir qué parte la exige la norma colombiana y qué parte la recomiendan las guías.',
  gancho: {
    titulo: 'Cuatro archivos para una misma historia',
    texto: 'Giovanny llega a coordinar la garantía de calidad de un laboratorio de Popayán. En su primera semana revisa cuatro archivos que guardan personas distintas. En el de producción, una tabla muestra que la dureza de una tableta baja un poco en cada lote. En el de quejas, dos droguerías reportan tabletas partidas. En el de mantenimiento, una nota dice que hace dos meses cambiaron la malla del molino «mientras llega la original». Y en el acta de la gerencia hay una sola línea: «Sin novedades en producto». Cada archivo está al día. Cada persona hizo su parte. ¿Entonces por qué nadie vio lo que estaba pasando?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Dos profesionales trabajan en una mesa: una mira un computador portátil y el otro escribe en una libreta.',
      pie: 'Poner los datos de varias áreas en la misma mesa revela lo que cada archivo, por separado, no muestra.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/tabletas-separadas-por-lote-y-defecto.webp', ancho: 791, alto: 598,
      alt: 'Catorce bandejas plásticas con tabletas rosadas, en siete pares. En cada par, una bandeja está llena y la otra tiene pocas tabletas.',
      pie: 'Siete ensayos de una máquina que separa tabletas mientras las fabrica. En cada par, la bandeja llena, con etiqueta amarilla, tiene las normales. La de etiqueta roja, casi vacía, tiene las defectuosas. Contar y separar ya da un dato. La vigilancia empieza cuando comparas las bandejas rojas entre sí y preguntas si alguna crece. Es un equipo de investigación, no una línea comercial.',
      credito: { fuente: 'Kim SH, Han SH. Pharmaceutics. 2025;17(4):406, figura 12', url: 'https://doi.org/10.3390/pharmaceutics17040406', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/minitabletas-de-dos-formulas-en-rayos-x.webp', ancho: 739, alto: 257,
      alt: 'Dos minitabletas cortadas por rayos X, en gris sobre negro. La de la izquierda es pareja; la de la derecha tiene manchas blancas grandes.',
      pie: 'Dos minitabletas de losartán vistas por dentro con rayos X, sin partirlas. Son dos fórmulas del mismo medicamento. Por fuera se verían casi iguales. Por dentro, la de la izquierda es pareja y la de la derecha tiene zonas blancas más densas. Eso enseña una regla para los cambios: que la tableta se vea igual no demuestra que sea igual. Las dos fórmulas son de un estudio y ninguna aparece aquí como mejor.',
      credito: { fuente: 'Elezaj V, Lura A, Canha L, et al. Pharmaceutics. 2022;14(3):570, figura 6', url: 'https://doi.org/10.3390/pharmaceutics14030570', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    { pregunta: '¿Alguna vez viste el mismo problema registrado en dos formatos distintos, sin que nadie los relacionara?', respuesta: 'Es muy común. Cada formato cumple su procedimiento y la historia completa queda sin dueño. Los cuatro elementos existen para unirla.' },
    { pregunta: 'Si todos los resultados están dentro de los límites, ¿hay algo que vigilar?', respuesta: 'Sí: la dirección en que se mueven. Un dato puede cumplir hoy y anunciar el problema del próximo mes.' },
  ],
  objetivos: [
    'Explicar qué hace cada uno de los cuatro elementos y qué le entrega al siguiente.',
    'Detectar una tendencia antes de que un lote quede por fuera.',
    'Seguir un problema por los cuatro elementos y encontrar dónde se cortó.',
    'Comparar lo que piden ICH Q10, la guía de la OMS y la norma colombiana.',
  ],
  conceptos: [
    { icono: 'LineChart', termino: 'Seguimiento de procesos y productos', definicion: 'Sistema que mide el proceso y el producto para confirmar que siguen bajo control y encontrar qué mejorar [1].' },
    { icono: 'Wrench', termino: 'CAPA', definicion: 'Siglas en inglés de acción correctiva y acción preventiva. La correctiva evita que algo se repita; la preventiva, que ocurra por primera vez [1].' },
    { icono: 'GitBranch', termino: 'Gestión de cambios', definicion: 'Forma ordenada de proponer, evaluar, aprobar, aplicar y revisar un cambio [1].' },
    { icono: 'Users', termino: 'Revisión por la dirección', definicion: 'Espacio en que quienes dirigen miran los resultados del sistema y deciden acciones y recursos [1].' },
    { icono: 'Route', termino: 'Tendencia', definicion: 'Movimiento sostenido de un dato en una misma dirección, aunque cada valor cumpla.' },
  ],
  mapa: {
    centro: 'Los cuatro elementos',
    ramas: [
      { titulo: 'Vigilar', icono: 'LineChart', nodos: ['Medir proceso y producto', 'Escuchar quejas', 'Ver tendencias'] },
      { titulo: 'Corregir y prevenir', icono: 'Wrench', nodos: ['Buscar la causa', 'Actuar', 'Comprobar si sirvió'] },
      { titulo: 'Cambiar', icono: 'GitBranch', nodos: ['Evaluar antes', 'Aprobar', 'Revisar después'] },
      { titulo: 'Dirigir', icono: 'Users', nodos: ['Mirar el conjunto', 'Asignar recursos', 'Dejar decisiones escritas'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un equipo de relevos',
      parrafos: [
        'ICH Q10 dice que las buenas prácticas ya piden parte de estos elementos, y que su intención es **reforzarlos** para que cuiden al producto durante toda su vida [1]. Son cuatro: seguimiento de procesos y productos, acciones correctivas y preventivas, gestión de cambios y revisión por la dirección.',
        'La mejor forma de entenderlos es como una carrera de relevos. El seguimiento descubre que algo se mueve y le entrega esa señal a la investigación. La investigación encuentra una causa y propone una acción. Muchas acciones son cambios, y pasan a la gestión de cambios. Cuando el cambio ya se hizo, el seguimiento comprueba si funcionó. Y la dirección mira la carrera completa para quitar los obstáculos.',
        'En Popayán, los cuatro corredores estaban en la pista. El problema fue el relevo: nadie le entregó nada a nadie.',
      ],
    },
    {
      titulo: 'Vigilar: mirar hacia dónde va el dato',
      parrafos: [
        'El primer elemento contesta una pregunta: ¿seguimos bajo control? Para responderla no alcanza con mirar si cada lote cumple. Hay que mirar **el conjunto**. La guía pide definir qué se va a medir con ayuda del análisis de riesgos, analizar esos datos, buscar de dónde viene la variación y sumar lo que llega de afuera: quejas, devoluciones, auditorías, inspecciones [1].',
        'Volvamos a la tabla de dureza que encontró Giovanny. Ocho lotes, todos por encima del límite. Quien los revisó uno por uno escribió ocho veces «cumple». Y tenía razón. Pero desde el tercer lote, la dureza baja siempre. Ningún lote sube. Eso ya no es variación normal: es un proceso que se está yendo.',
        '¿Qué exige la norma colombiana? La Resolución 1160 pide evaluaciones regulares de la calidad de los medicamentos, para comprobar que son consistentes y asegurar la mejora continua [2]. También ordena revisar cada cierto tiempo los registros de quejas, en busca de problemas que se repitan [2]. La Organización Mundial de la Salud va más allá en el detalle: recomienda una revisión de cada producto, normalmente anual, y enumera qué debe incluir [3].',
        'Aquí tienes un hábito que cuesta poco. La próxima vez que revises un resultado, pon al lado los cinco anteriores. Es un minuto, y cambia lo que ves.',
      ],
    },
    {
      titulo: 'Corregir y prevenir: ir por la causa',
      parrafos: [
        'La señal llegó. Ahora toca preguntar por qué. El segundo elemento se conoce por sus siglas en inglés, **CAPA**, y reúne las acciones correctivas y las preventivas. Q10 pide una investigación ordenada que busque la **causa raíz**, con un esfuerzo que corresponda al riesgo [1,4].',
        'Piensa en las dos quejas por tabletas partidas. La respuesta fácil es cambiar las cajas, pedir disculpas y cerrar. Eso es una corrección: arregla el caso, y la causa sigue viva. La acción **correctiva** quita la causa para que no se repita. La **preventiva** quita una causa que todavía no ha hecho daño. Por ejemplo, revisar si otros productos usan el mismo molino.',
        'Falta el paso que casi todos se saltan: **comprobar si sirvió**. La guía de la OMS pide vigilar la eficacia de estas acciones [3]. Y no se comprueba con una firma. Se comprueba con un dato, elegido desde el principio: «la dureza vuelve a su nivel anterior y se mantiene durante diez lotes».',
        'En Colombia, reportar, investigar y registrar las desviaciones es obligatorio [2]. La Resolución 1160 no usa la expresión causa raíz ni describe un sistema CAPA completo con ese nombre. Pero la guía de inspección sí pregunta por las desviaciones, y no cumplir ese punto se califica como mayor [2]. El modelo internacional te ayuda a hacer bien algo que la norma ya te pide.',
      ],
    },
    {
      titulo: 'Cambiar: con los ojos abiertos',
      parrafos: [
        'El tercer elemento es el que fallaron en mantenimiento. Alguien puso otra malla en el molino, de buena fe, para no parar la producción. ¿Cuál fue el error? Llamarlo temporal, y por eso no avisar. **Al proceso no le importa si el cambio es temporal.** La malla decide el tamaño del gránulo, y el gránulo influye en la dureza de la tableta.',
        'La gestión de cambios tiene un antes y un después. **Antes**, un grupo con las áreas que saben del tema evalúa el riesgo, mira si toca el registro sanitario y fija cómo va a saber que salió bien. **Después**, comprueba que se logró lo que se quería y que la calidad no se afectó [1].',
        'Esta parte tiene respaldo legal claro. La Resolución 1160 exige un sistema para aprobar los cambios que puedan afectar la calidad. Pide calificar y validar los cambios significativos. Y ordena estudiar otra vez la estabilidad tras ellos e informar a las autoridades [2]. Más adelante, el curso dedica una clase completa a este tema. Por ahora, llévate una frase para el taller: si toca el proceso, se avisa antes.',
      ],
    },
    {
      titulo: 'Dirigir: preguntar por lo que no dice el acta',
      parrafos: [
        '«Sin novedades en producto». Esa línea resume el cuarto elemento cuando se cumple a medias. La reunión se hizo, hay acta, hay firmas. Pero nadie llevó la tendencia de dureza ni las quejas, y la dirección decidió sobre una foto incompleta.',
        'La revisión por la dirección existe para que quienes tienen la autoridad vean los resultados del conjunto: inspecciones, auditorías, quejas, conclusiones del seguimiento, efecto de los cambios y tareas pendientes de la vez anterior. De ahí deben salir **decisiones**: mejoras, recursos, capacitación [1]. La OMS recomienda hacerla por lo menos una vez al año, salvo que haya una justificación para otra frecuencia [3].',
        '¿Y en Colombia? La Resolución 1160 no nombra una revisión anual por la dirección. Lo que exige es que la alta dirección responda por el objetivo de calidad, y que las directivas evalúen el informe de la autoinspección y las acciones que resulten [2]. En la unidad que sigue vas a preparar una de estas revisiones paso a paso. Hoy basta con un buen comienzo: pedir que cada acta muestre, al menos, **una tendencia y una decisión**.',
      ],
    },
    {
      titulo: 'Cómo se llaman en cada guía',
      parrafos: [
        'El título de esta clase menciona las buenas prácticas europeas y las de un esquema de cooperación entre autoridades de inspección, el de las siglas que acompañan al título. Las vas a oír si tu empresa exporta. Si es tu caso, consulta la versión vigente en sus páginas oficiales, porque se actualizan. Para aprender la correspondencia, aquí usamos la guía de la **Organización Mundial de la Salud**. Es pública, tiene alcance mundial, y la norma colombiana se basó en versiones anteriores de ella [2,3].',
        'Al ponerlas juntas aparece algo interesante. Los cuatro elementos de Q10 están en la guía de la OMS, casi con las mismas palabras. Los nombres cambian; la idea no. En la norma colombiana, en cambio, están **repartidos**. Las piezas existen, aunque no siempre con ese nombre ni con el mismo detalle.',
        '¿Qué haces con esa diferencia? Primero, no la escondas. Ante una inspección, lo exigible es lo que dice la Resolución 1160. Después, aprovéchala. Si diseñas tus procesos con el detalle de la OMS o de Q10, cumples la norma y te preparas para clientes de otros países. Eso sí, en tus documentos separa siempre lo que **la norma pide** de lo que **tu empresa decidió añadir**.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Ocho lotes que cumplen y una señal que nadie miró',
      alt: 'La dureza se mantiene en 12 en los dos primeros lotes y después baja en cada lote hasta 9, todavía sobre el límite de 8.',
      eje: 'Dureza media por lote, en kilopondios (kp).',
      barras: [
        { etiqueta: 'Lote 1', valor: 12.1, rotulo: '12,1', tono: 'bien' },
        { etiqueta: 'Lote 2', valor: 12.0, rotulo: '12,0', tono: 'bien' },
        { etiqueta: 'Lote 3', valor: 11.6, rotulo: '11,6', tono: 'normal' },
        { etiqueta: 'Lote 4', valor: 11.1, rotulo: '11,1', tono: 'normal' },
        { etiqueta: 'Lote 5', valor: 10.7, rotulo: '10,7', tono: 'normal' },
        { etiqueta: 'Lote 6', valor: 10.1, rotulo: '10,1', tono: 'alerta' },
        { etiqueta: 'Lote 7', valor: 9.6, rotulo: '9,6', tono: 'alerta' },
        { etiqueta: 'Lote 8', valor: 9.0, rotulo: '9,0', tono: 'alerta' },
      ],
      referencia: { valor: 8, texto: 'Límite inferior: 8' },
      nota: 'Datos inventados para este ejemplo. El límite real lo define cada producto.',
      fuente: 'elaboración nuestra.',
    },
    {
      tipo: 'esquema', despuesDe: 5,
      titulo: 'El relevo que faltó en Popayán',
      alt: 'El seguimiento detecta la baja de dureza, la investigación halla la malla, el cambio se formaliza y la dirección asigna recursos.',
      nodos: [
        { icono: 'LineChart', titulo: 'Seguimiento', efecto: 'Entrega una señal', texto: 'La dureza baja desde el lote 3 y llegan dos quejas.', tono: 'alerta' },
        { icono: 'Search', titulo: 'CAPA', efecto: 'Entrega una causa', texto: 'La malla distinta produce un gránulo diferente.', tono: 'normal' },
        { icono: 'GitBranch', titulo: 'Gestión de cambios', efecto: 'Entrega un cambio probado', texto: 'Se vuelve a la malla original y se define cómo comprobar el efecto.', tono: 'normal' },
        { icono: 'Users', titulo: 'Dirección', efecto: 'Entrega recursos y una regla', texto: 'Aprueba repuestos en inventario y pide ver tendencias cada mes.', tono: 'bien' },
      ],
      resultado: 'El seguimiento vuelve a medir. Si la dureza regresa a 12, el círculo se cierra.',
      fuente: 'ejemplo nuestro, con los elementos de ICH Q10, sección 3.2 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Los cuatro elementos en tres documentos',
      alt: 'ICH Q10 y la OMS describen los cuatro elementos; la Resolución 1160 exige partes de cada uno, repartidas en varios numerales.',
      columnas: ['Elemento', 'ICH Q10 (recomienda)', 'OMS 986 (recomienda)', 'Resolución 1160 (obliga)'],
      filas: [
        ['Seguimiento', '3.2.1', '1.5 m, o y p; revisión de producto en 1.10', 'Evaluaciones regulares (1.2 l) y revisión de quejas (5.9)'],
        ['CAPA', '3.2.2', '1.5 s: causa raíz, acciones y su eficacia', 'Desviaciones investigadas (1.2 j) y acciones correctivas (5.1 y 8.1). **No nombra un sistema CAPA**'],
        ['Cambios', '3.2.3', '1.5 n: evaluar antes y después', 'Sistema de aprobación (1.2 k), validación (4.4) y estabilidad (17.26)'],
        ['Revisión por la dirección', '3.2.4 y 4.1', '1.6: mínimo anual, salvo justificación', 'Responsabilidad de la alta dirección (1.3) y evaluación de la autoinspección (8.6). **No nombra una revisión anual**'],
      ],
      nota: 'Los números son los numerales de cada documento. En la Resolución 1160 corresponden al Anexo 1.',
      fuente: 'comparación nuestra de los textos [1,2,3].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'No existe el cambio «mientras tanto»',
      texto: 'Una pieza provisional, un proveedor de emergencia o un ajuste por una semana **también son cambios**. Se evalúan antes, se les pone fecha de cierre y se revisa qué pasó con los lotes hechos en ese tiempo.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'El peso de una cápsula cumple en siete lotes, pero cada lote pesa un poco más que el anterior. ¿Qué haces?',
      opciones: [
        { texto: 'Abrir una revisión ahora, aunque todos los lotes cumplan.', correcta: true, retro: 'Eso es vigilar. Una dirección sostenida es una señal, y ahora hay tiempo de actuar sin perder un lote.' },
        { texto: 'Esperar a que uno quede por fuera para tener evidencia.', correcta: false, retro: 'Cuando quede por fuera ya habrá un lote afectado. La evidencia está en la dirección que llevan los siete.' },
        { texto: 'Ampliar el límite superior para dar más margen al proceso.', correcta: false, retro: 'El límite protege al paciente y hace parte de lo aprobado. No se mueve para acomodar un proceso que se está yendo.' },
      ],
    },
    {
      despuesDe: 5, objetivo: [1, 3],
      pregunta: 'En Popayán investigaron, volvieron a la malla original y cerraron el caso con la firma del jefe. ¿Qué relevo quedó pendiente?',
      opciones: [
        { texto: 'Avisar a las droguerías que ya se cambió la pieza del molino.', correcta: false, retro: 'A quien se quejó se le responde, pero eso no demuestra que la causa haya desaparecido.' },
        { texto: 'Repetir la investigación con otro equipo para confirmarla.', correcta: false, retro: 'No hace falta investigar dos veces. Falta mirar el resultado de lo que ya se hizo.' },
        { texto: 'Medir los lotes siguientes para saber si la acción sirvió.', correcta: true, retro: 'Exacto. La acción se cierra con un dato, no con una firma. El seguimiento recibe otra vez el relevo [1,3].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Practica con desviaciones y CAPA', texto: 'Diez preguntas con situaciones de planta. Fíjate en cuáles piden corregir y cuáles piden ir por la causa.', boton: 'Hacer el examen de calidad', ruta: '/examenes/examen-de-calidad-farmaceutica' },
    { titulo: 'Revisa qué cambios tocan el registro', texto: 'Algunos cambios de proceso obligan a informar a la autoridad. Este examen repasa el registro sanitario y sus trámites.', boton: 'Practicar asuntos regulatorios', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Giovanny junta los cuatro archivos',
    enunciado: 'Giovanny pone las cuatro carpetas sobre la mesa. La dureza pasó de 12,0 en el lote 2 a 9,0 en el lote 8. El límite inferior es 8. La malla se cambió antes del lote 3. Las quejas son de los lotes 6 y 7. ¿Cómo arma el caso?',
    pasos: [
      { titulo: 'Leer la tendencia', accion: 'Calcula la caída: 3 puntos en 6 lotes, es decir, **medio punto por lote**.', porque: 'A ese ritmo, el lote 10 llegaría justo al límite y el lote 11 quedaría por debajo. Hay que actuar ya.' },
      { titulo: 'Buscar la coincidencia', accion: 'Pone las fechas en una línea: el descenso **empieza con el cambio de malla**.', porque: 'Coincidir no es demostrar. Es una hipótesis fuerte, y se prueba comparando gránulos hechos con las dos mallas.' },
      { titulo: 'Tratar lo ya fabricado', accion: 'Abre una desviación que cubre los lotes 3 a 8 y evalúa los que están en el mercado.', porque: 'La norma pide considerar otros lotes cuando se sospecha un defecto [2]. Las quejas muestran que ya llegó a la calle.' },
      { titulo: 'Formalizar el cambio de regreso', accion: 'Volver a la malla original entra por **gestión de cambios**, con un criterio: diez lotes con dureza cercana a 12.', porque: 'Regresar también es un cambio. El criterio se fija antes, para no acomodarlo después [1].' },
      { titulo: 'Llevarlo a la dirección', accion: 'Presenta una gráfica y dos peticiones: repuestos críticos en inventario y tendencias en cada acta.', porque: 'La causa de fondo no fue la malla. Fue que faltó el repuesto y que nadie tenía que avisar.' },
    ],
    conclusion: 'Los cuatro archivos contaban lo mismo desde el principio. Giovanny no descubrió un dato nuevo: los puso en orden. Eso es lo que hace un sistema.',
  },
  practica: {
    titulo: 'El jarabe que se aclara', objetivo: [2, 3, 4],
    enunciado: 'En el mismo laboratorio, el color de un jarabe se ve un poco más claro en cada lote, siempre dentro de lo permitido. Control de calidad lo anota y aprueba. En bodega cuentan que el colorante viene en un tambor nuevo desde hace tres meses, «del mismo proveedor». No hay quejas. En la última revisión de la gerencia no se mencionó.',
    preguntas: [
      '¿Qué señal tienes y qué elemento debía detectarla?',
      '¿Qué investigarías primero y qué cambio pudo pasar sin evaluarse?',
      '¿Qué le dirías a la gerencia, separando obligación y recomendación?',
    ],
    pistas: [
      'Ningún lote falla. Mira la dirección.',
      'Un envase nuevo puede proteger distinto de la luz o venir de otro proceso del proveedor.',
      'Usa la última columna de la tabla para saber qué exige la norma.',
    ],
    solucion: [
      '**La señal.** Una tendencia de color. Debía detectarla el seguimiento, comparando lotes y no solo aprobándolos uno a uno.',
      '**La investigación.** Empieza por el colorante: qué cambió en el tambor, desde qué lote y si el proveedor modificó algo más. Es un posible cambio que entró por la bodega sin evaluación. También hay que preguntar si el color más claro indica que algo se está degradando.',
      '**La gerencia.** Lo obligatorio: aprobar los cambios que pueden afectar la calidad, investigar y evaluar con regularidad los productos [2]. Lo recomendado: que la revisión por la dirección incluya las tendencias, como proponen Q10 y la OMS [1,3].',
      'Si propusiste esperar a tener una queja, compara con el caso de las tabletas: allá las quejas llegaron cuando ya había seis lotes afectados.',
    ],
  },
  caso: {
    titulo: 'La auditoría del cliente', objetivo: [4],
    contexto: 'Un cliente del exterior audita el laboratorio de Popayán y escribe: «No hay evidencia de revisión anual del sistema por la dirección». La jefa jurídica contesta que la Resolución 1160 no la pide con ese nombre, y propone rechazar la observación. Giovanny tiene que redactar la respuesta.',
    pregunta: '¿Cuál es la mejor respuesta?',
    opciones: [
      { texto: 'Rechazarla, porque la norma colombiana no nombra esa revisión.', correcta: false, retro: 'El dato legal es correcto, pero el cliente audita con su propio estándar. Además se pierde una mejora que las guías recomiendan.' },
      { texto: 'Aceptarla y aclarar que se adopta por recomendación de las guías.', correcta: true, retro: 'Es honesta y útil. Separa lo que exige la norma de lo que la empresa decide añadir, y se compromete con algo que Q10 y la OMS recomiendan [1,3].' },
      { texto: 'Aceptarla y escribir que la Resolución 1160 la exige cada año.', correcta: false, retro: 'Le atribuye a la norma algo que no dice. Un error así le resta credibilidad al resto de la respuesta.' },
      { texto: 'Enviar el acta que dice «sin novedades» como evidencia suficiente.', correcta: false, retro: 'Ese documento muestra una reunión, no una revisión. No tiene tendencias, quejas ni decisiones.' },
    ],
  },
  errores: [
    { error: 'Vigilar solo si cada lote cumple.', correccion: 'Mira varios lotes juntos. La dirección del dato avisa antes que el límite.' },
    { error: 'Cerrar una acción porque ya se ejecutó.', correccion: 'Se cierra cuando un dato muestra que el problema no volvió. Define ese dato al abrirla.' },
    { error: 'Dejar por fuera del control los cambios de mantenimiento o de bodega.', correccion: 'Una malla, un tambor o un repuesto pueden cambiar el producto. Si toca el proceso, se avisa antes.' },
    { error: 'Escribir en un procedimiento que la Resolución 1160 exige lo que solo está en una guía.', correccion: 'Separa las dos fuentes. Lo que la empresa añade por decisión propia también vale, y se dice así.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Nombra los cuatro elementos y lo que cada uno entrega.', respuesta: 'El seguimiento entrega una señal; CAPA, una causa y una acción; la gestión de cambios, un cambio probado; la dirección, decisiones y recursos.' },
    { objetivo: 1, pregunta: '¿En qué se diferencian la corrección, la acción correctiva y la preventiva?', respuesta: 'La corrección arregla el caso. La correctiva quita la causa para que no se repita. La preventiva quita una causa que aún no ha provocado el problema.' },
    { objetivo: 2, pregunta: 'La dureza baja medio punto por lote y va en 9. El límite es 8. ¿Cuántos lotes faltan para quedar por debajo?', respuesta: 'Tres. El siguiente daría 8,5; el otro, 8, justo en el límite; el tercero, 7,5.' },
    { objetivo: 3, pregunta: '¿Dónde se cortó el camino en el laboratorio de Popayán?', respuesta: 'En los relevos: la malla no entró a gestión de cambios, la tendencia no llegó a investigación y nada de eso llegó a la dirección.' },
    { objetivo: 4, pregunta: '¿La Resolución 1160 exige una revisión anual por la dirección?', respuesta: 'No la nombra así. Exige que la alta dirección responda por la calidad y que las directivas evalúen la autoinspección. La revisión anual la recomienda la OMS.' },
  ],
  resumen: [
    'Los cuatro elementos trabajan **por relevos**: señal, causa, cambio y decisión.',
    'Vigilar es ver **hacia dónde va** el dato, además de si cumple.',
    'Una acción se cierra con **un dato**, no con una firma.',
    'Un cambio temporal **también es un cambio**.',
    'La norma colombiana exige partes de los cuatro. ICH y OMS recomiendan el **conjunto**. Dilo siempre así.',
  ],
  referencias: [
    Q10('Secciones 3.2.1 a 3.2.4, 4.1 y glosario'),
    R1160('Considerandos; Anexo 1, numerales 1.2, 1.3, 4.4, 5.1, 5.6, 5.9, 8.1, 8.6 y 17.26; Anexo 3, numerales 1.2.10 a 1.2.12'),
    OMS('Numerales 1.5, 1.6 y 1.10'),
    Q9('Sección 5.1'),
  ],
  keywords: ['cuatro elementos ICH Q10', 'CAPA farmacéutico', 'gestión de cambios farmacéutica', 'seguimiento de procesos', 'tendencias de calidad', 'revisión por la dirección', 'OMS TRS 986', 'PIC/S', 'BPM europeas', 'Resolución 1160 desviaciones'],
};
