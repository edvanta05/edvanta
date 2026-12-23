/**
 * Clase 13. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1), OMS TRS 981 Anexo 2, Ofek 2016 y Shebl 2012.
 * Solo resumen: Dean Franklin 2012.
 *
 * De Ofek se cuenta por qué eligieron el AMEF y sus trece posibles fallas. No se cuentan los
 * resultados de la encuesta: el resumen y el texto dan las cifras al revés.
 *
 * La planta de Tenjo, sus personas, los asuntos del lunes y los tiempos son inventados.
 */
import { Q9, TRS981, OFEK, SHEBL, FRANKLIN } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: panorama de las herramientas de QRM',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Riesgos en la Calidad Farmacéutica. Empieza la unidad de las herramientas, la que tiene más siglas de todo el curso. No te asustes: cada una nació para contestar una pregunta muy concreta. Hoy no vas a llenar ninguna tabla. Vas a aprender a escuchar la pregunta, y con eso ya sabrás qué herramienta pedir.' },
  objetivo: 'El objetivo de esta clase es que reconozcas qué pregunta contesta cada herramienta de gestión de riesgos y puedas escoger una sin copiar siempre la misma plantilla.',
  gancho: {
    titulo: 'La plantilla de treinta y una columnas',
    texto: 'Lunes, ocho de la mañana, en una planta de Tenjo. Rosalba acaba de llegar como coordinadora de calidad. Tiene seis asuntos anotados en un cuaderno. Norberto, que lleva quince años allí, le abre un archivo de Excel. «Aquí se hace todo el riesgo», le dice. «Es la plantilla del AMEF». Tiene treinta y una columnas. Empiezan por el primer asunto. A las once y media van en la segunda fila, discutiendo si la detectabilidad es un seis o un siete. Nadie recuerda qué estaban tratando de averiguar.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/tipo-plantillas.webp', ancho: 845, alto: 815,
      alt: 'Un hombre con bata blanca escribe en un cuaderno, sentado junto a una ventana.',
      pie: 'Antes de abrir una plantilla sirve más una hoja en blanco con la pregunta escrita.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/dieciocho-tabletas-y-capsulas-distintas.webp', ancho: 1400, alto: 672,
      alt: 'Dieciocho fotos sobre fondo negro, en tres filas. Hay tabletas redondas, alargadas, en forma de corazón y cápsulas de dos colores.',
      pie: 'Dieciocho formas de tomarse un medicamento. Unas llevan cubierta, otras tienen ranura para partirlas y otras son cápsulas. Cada una se fabrica distinto y puede fallar distinto. Esperar que una sola plantilla sirva para todas es pedirle demasiado.',
      credito: { fuente: 'Tan L, Huangfu T, Wu L, et al. BMC Med Inform Decis Mak. 2021;21:324, figura 4', url: 'https://doi.org/10.1186/s12911-021-01691-8', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/liofilizador-abierto-con-viales-y-sensores.webp', ancho: 638, alto: 487,
      alt: 'Un equipo grande con la puerta redonda abierta y bandejas adentro. Una flecha roja lleva a una bandeja llena de frascos pequeños, algunos con cables.',
      pie: 'Un liofilizador, el equipo que seca medicamentos congelados. Los cables son sensores de temperatura, puestos en algunos frascos de la bandeja. Cuando se estrena un equipo así hay muchas cosas que pueden fallar, y ahí sí conviene una herramienta que lo recorra paso por paso.',
      credito: { fuente: 'Jiang X, Zhu T, Kodama T, et al. Front Chem. 2018;6:288, figura 3', url: 'https://doi.org/10.3389/fchem.2018.00288', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Rosalba y Norberto llevan más de tres horas y van en la segunda fila. ¿Qué les faltó hacer antes de abrir el archivo?',
      respuesta: 'Decir en voz alta qué querían averiguar. Con la pregunta clara se escoge la herramienta. Sin ella, la herramienta decide por ti.',
    },
    {
      pregunta: 'En tu trabajo, ¿hay un formato que se usa para todo? ¿Quién recuerda por qué se escogió?',
      respuesta: 'Casi siempre se quedó porque una vez funcionó. Eso no lo hace malo. Solo quiere decir que alguien debe volver a preguntar para qué sirve.',
    },
  ],
  objetivos: [
    'Relacionar cada herramienta con la pregunta de riesgo que contesta.',
    'Decidir cuándo basta un método sencillo y cuándo conviene uno formal.',
    'Explicar qué no puede hacer una herramienta, aunque esté bien llena.',
  ],
  conceptos: [
    { icono: 'Wrench', termino: 'Herramienta de riesgo', definicion: 'Un método para ordenar lo que el equipo sabe, de modo que se pueda decidir. Ninguna sirve para todas las situaciones [1].' },
    { icono: 'Scale', termino: 'Formalidad', definicion: 'Cuánto rigor, tiempo y documento lleva el trabajo. Va de lo muy sencillo a lo muy estructurado, según la incertidumbre, la importancia y la complejidad [1].' },
    { icono: 'ClipboardList', termino: 'AMEF', definicion: 'Análisis de modos de falla y sus efectos. Recorre un proceso paso por paso y pregunta de qué maneras puede fallar cada uno [1]. En inglés se escribe FMEA.' },
    { icono: 'GitBranch', termino: 'FTA', definicion: 'Análisis por árbol de fallas. Parte de una sola falla y baja, rama por rama, buscando qué tuvo que pasar para que ocurriera [1].' },
    { icono: 'ShieldCheck', termino: 'HACCP', definicion: 'Análisis de peligros y puntos críticos de control. Decide en qué pasos no se puede fallar y cómo se vigilan [1]. En español también se escribe APPCC.' },
  ],
  mapa: {
    centro: '¿Qué quieres averiguar?',
    ramas: [
      { titulo: 'De dónde viene', icono: 'Search', nodos: ['Diagrama de flujo', 'Diagrama de Ishikawa'] },
      { titulo: 'Qué podría pasar', icono: 'Eye', nodos: ['PHA, si casi no hay datos', 'AMEF, paso por paso'] },
      { titulo: 'Qué va primero', icono: 'Filter', nodos: ['Matriz de riesgo', 'Ranking y filtrado'] },
      { titulo: 'Cómo se combinó', icono: 'GitBranch', nodos: ['Árbol de fallas'] },
      { titulo: 'Dónde no puedo fallar', icono: 'ShieldCheck', nodos: ['HACCP', 'Límites y vigilancia'] },
    ],
  },
  secciones: [
    {
      titulo: 'Seis asuntos y una sola plantilla',
      parrafos: [
        'Mira el cuaderno de Rosalba. Uno: a veces salen tabletas con una mancha gris y nadie sabe de dónde. Dos: el laboratorio quiere hacer un jarabe nuevo que por ahora solo existe en papel. Tres: hay ocho cuartos de almacenamiento y el ingeniero solo puede revisar tres este mes.',
        'Cuatro: en dos meses llega una máquina que llena cápsulas. Cinco: un cliente recibió una caja sin prospecto, y esa caja pasó por tres controles. Seis: fabrican un antiséptico con mucha agua, y el agua es el lugar favorito de las bacterias.',
        'Son seis problemas de riesgo. Pero no son la misma pregunta. Unos preguntan por el pasado y otros por el futuro. Uno pide ordenar una lista. Otro pide vigilar algo todos los días.',
        'La guía internacional ICH Q9 lo advierte apenas empieza su anexo de herramientas: **ninguna herramienta, ni ningún grupo de ellas, sirve para todas las situaciones** [1]. También aclara que su lista no está completa. Puedes adaptar un método, combinar dos o usar uno que no aparezca allí.',
        'Norberto no hizo nada raro. Aprendió un método bueno, le funcionó y lo usó para todo. Es como quien tiene un buen destornillador y con él abre también las latas de pintura. Abre, sí. Pero se demora y deja la tapa torcida.',
      ],
    },
    {
      titulo: 'Escucha la pregunta y la herramienta aparece',
      parrafos: [
        'Vamos asunto por asunto. **Las manchas grises** preguntan: ¿de dónde puede venir esto? Para eso están las dos herramientas más sencillas. El diagrama de flujo dibuja el camino real del producto. El de Ishikawa, que parece una espina de pescado, reparte las causas posibles en grupos [1].',
        '**El jarabe que solo existe en papel** pregunta: ¿qué peligros le vemos desde ya? Todavía no hay equipos, ni procedimiento, ni datos. Ahí sirve el análisis preliminar de peligros. Se conoce por sus siglas en inglés, PHA. La guía lo ubica justo al comienzo de un proyecto, cuando se sabe poco, y dice que casi siempre prepara el terreno para otros estudios [1].',
        '**Los ocho cuartos** preguntan: ¿cuál va primero? Es una lista que hay que ordenar. Una matriz de riesgo o un ranking con filtros resuelven eso.',
        '**La máquina de cápsulas** pregunta: ¿de qué maneras puede fallar cada paso, y qué hacemos antes de estrenarla? Ese es el terreno natural del AMEF. Aquí sí vale la pena la plantilla de Norberto.',
        '**La caja sin prospecto** pregunta: ¿cómo se juntaron las fallas para que tres controles la dejaran pasar? El árbol de fallas parte de ese hecho y baja por las ramas. Muestra cuáles fallas bastan solas y cuáles necesitan compañía.',
        '**El antiséptico con agua** pregunta: ¿en qué pasos no me puedo equivocar y cómo los vigilo cada día? Eso es HACCP. Sirve para peligros físicos, químicos y biológicos, y funciona mejor cuando ya conoces bien el proceso [1].',
        'Si te fijas, nunca empezamos por la sigla. Empezamos por la pregunta.',
      ],
    },
    {
      titulo: 'Cuánto papel merece cada riesgo',
      parrafos: [
        'Escoger la herramienta es la mitad. La otra mitad es cuánta fuerza ponerle. A eso la guía lo llama **formalidad**, y dice que no es un interruptor de sí o no. Es una escala continua, como el fuego de una estufa [1].',
        'Tres cosas suben el fuego: que sepas poco del tema, que la decisión pese mucho en la calidad del producto y que el asunto sea complejo [1]. Con las tres altas, hace falta un equipo, una herramienta reconocida y un informe. Con las tres bajas, una hoja bien escrita puede bastar.',
        'La guía también cierra una puerta que a muchos les gusta usar. La falta de gente o de tiempo **no justifica** bajar la formalidad cuando el riesgo la pide [1]. «Estamos ocupados» no hace más pequeño el problema.',
        'Hay un ejemplo real que muestra una elección hecha con cabeza. Un hospital de Israel quiso cambiar las ampolletas de cloruro de potasio concentrado por bolsas ya diluidas. El potasio concentrado puede matar si se pone mal, y los directivos querían el cambio en unos dos meses [2].',
        'El equipo escribió por qué escogió el AMEF. Necesitaba buscar las fallas en orden, decidir cuáles atender primero y preparar las medidas mientras el cambio avanzaba [2]. Encontró trece posibles fallas antes de arrancar. Fíjate en el motivo. Lo escogieron por lo que la decisión necesitaba, no porque fuera el formato de siempre.',
        'La Organización Mundial de la Salud trae una tabla con las herramientas más conocidas y sus usos, para comparar [3]. Es una ayuda para escoger. En Colombia, ninguna norma que hayamos usado en este curso te impone una herramienta por su nombre. Es una decisión técnica de tu empresa, y por eso tienes que poder explicarla.',
      ],
    },
    {
      titulo: 'Lo que la herramienta no hace por ti',
      parrafos: [
        'Una tabla llena da una sensación de seguridad enorme. Conviene conocer un estudio que la puso a prueba.',
        'En dos hospitales de Inglaterra, dos equipos hicieron un AMEF sobre los mismos antibióticos. Después, los investigadores compararon esos resultados con los incidentes que ya estaban reportados. El más común de todos era que al paciente **no se le daba la dosis**. Ninguno de los dos equipos lo había puesto en su lista [4].',
        'No eran equipos descuidados. Sencillamente nadie en la mesa lo mencionó, y la tabla no tenía cómo avisar. Una herramienta ordena lo que el grupo sabe. No conoce lo que el grupo olvidó.',
        'Los mismos autores revisaron después lo publicado sobre el método. Encontraron poca evidencia de que sus números sirvan para ordenar prioridades, y mucho tiempo invertido. Rescataron otra parte: sentar a personas distintas a **dibujar juntas el proceso** [5].',
        'De ahí salen dos costumbres para toda la unidad. Antes de llenar una tabla, busca los datos que ya existen: quejas, desviaciones, reportes. Y mientras la llenas, sospecha del silencio. Pregunta siempre: ¿qué no hemos nombrado todavía?',
      ],
    },
    {
      titulo: 'El martes de Rosalba',
      parrafos: [
        'Rosalba cerró el archivo a mediodía. No lo borró. Tomó el cuaderno y, al lado de cada asunto, escribió una sola frase con signos de interrogación. Le tomó veinte minutos.',
        'El martes repartió el trabajo. Las manchas se fueron con dos operarios a dibujar el camino de la tableta. Los ocho cuartos se ordenaron en una hora, con tres criterios. El jarabe quedó con una página de peligros. Para la máquina de cápsulas citó un equipo completo, y ahí entró Norberto con su plantilla.',
        'Le quitaron diecinueve columnas. Quedaron doce. «Es que esas nadie las leía», dijo él, y se rio. En tres horas llenaron más filas que en todo el mes anterior, porque por fin todos sabían qué estaban buscando.',
        'Eso es lo que vas a hacer en las clases que siguen. Vas a tomar cada herramienta por separado, con un ejemplo completo y sus cuentas. Verás el diagrama de flujo y el de Ishikawa, el análisis preliminar, las matrices, el AMEF, el árbol de fallas y el HACCP. Al final aprenderás a juntarlas.',
        'Lleva contigo una idea de la guía. No siempre hace falta un método formal, y un método menos formal también es aceptable cuando el caso lo permite [1]. Lo que nunca sobra es la pregunta.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'La pregunta manda',
      alt: 'Seis preguntas de riesgo y la herramienta que contesta cada una: flujo e Ishikawa, PHA, ranking, AMEF, árbol de fallas y HACCP.',
      columnas: ['Lo que quieres saber', 'Herramienta', 'Lo que entrega'],
      filas: [
        ['¿De dónde puede venir esto?', '**Diagrama de flujo e Ishikawa**', 'Un mapa del proceso y una lista de causas por comprobar'],
        ['¿Qué peligros vemos desde ya?', '**PHA**', 'Una lista corta de peligros y qué estudiar después'],
        ['¿Cuál va primero?', '**Matriz, ranking y filtrado**', 'Una lista en orden'],
        ['¿Cómo puede fallar cada paso?', '**AMEF**', 'Fallas, causas, efectos y medidas'],
        ['¿Cómo se juntaron las fallas?', '**Árbol de fallas**', 'Un dibujo con caminos hasta la falla'],
        ['¿Dónde no puedo fallar nunca?', '**HACCP**', 'Puntos críticos con límites y vigilancia'],
      ],
      nota: 'Hay más herramientas. HAZOP, por ejemplo, usa palabras guía como «no», «más» o «parte de» para buscar desviaciones [1].',
      fuente: 'elaboración propia a partir de ICH Q9, Anexo I [1].',
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: '¿Una hoja o un estudio completo?',
      alt: 'Tres preguntas en orden: si la decisión afecta al paciente o al producto, si hay datos y experiencia, y si el asunto es complejo. Según la respuesta, basta una hoja o hace falta un equipo.',
      preguntas: [
        { pregunta: '¿La decisión puede afectar al paciente o la calidad del producto?', respuestas: [
          { cuando: 'Casi nada', hacer: 'Escribe la pregunta, la respuesta y la razón en una hoja.', tono: 'bien' },
          { cuando: 'Sí', hacer: 'Sigue a la segunda pregunta.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Hay datos y experiencia con este mismo proceso?', respuestas: [
          { cuando: 'Muchos', hacer: 'Sigue a la tercera pregunta.', tono: 'normal', sigue: true },
          { cuando: 'Pocos', hacer: 'Reúne un equipo y usa una herramienta reconocida. Anota lo que no se sabe.', tono: 'alto' },
        ] },
        { pregunta: '¿El asunto tiene muchos pasos, áreas o causas que se mezclan?', respuestas: [
          { cuando: 'No', hacer: 'Un método sencillo, como un diagrama de flujo, puede bastar.', tono: 'bien' },
          { cuando: 'Sí', hacer: 'Usa una herramienta que lo parta en pasos y deja un informe.', tono: 'alerta' },
        ] },
      ],
      nota: 'Es una guía de práctica, no una regla de la norma. Los criterios vienen de ICH Q9. El orden de las preguntas es nuestro.',
      fuente: 'elaboración propia a partir de ICH Q9, sección 5.1 [1].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Una tabla llena no prueba que esté completa',
      texto: 'Dos equipos hicieron un AMEF de los mismos antibióticos y a los dos se les pasó la falla más reportada: la dosis que nunca se dio [4]. Compara siempre tu lista con las quejas y las desviaciones que ya tienes.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Llega una queja: una caja con dos blísteres iguales y ninguno del segundo medicamento. Había dos controles en la línea. ¿Con qué herramienta empiezas?',
      opciones: [
        { texto: 'Con un árbol de fallas que parta de esa caja.', correcta: true, retro: 'Sí. La falla ya ocurrió y pasó por dos controles. El árbol ayuda a ver qué tuvo que juntarse.' },
        { texto: 'Con un ranking de todas las líneas de empaque.', correcta: false, retro: 'El ranking ordena una lista. Aquí no hay una lista por ordenar, hay un hecho por explicar.' },
        { texto: 'Con un análisis preliminar de peligros del producto.', correcta: false, retro: 'Ese análisis sirve al comienzo de un proyecto, cuando se sabe poco. Esta línea ya trabaja y ya falló.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'El riesgo es grave y se conoce poco, pero el equipo tiene la semana llena. Proponen resolverlo con una hoja. ¿Qué respondes?',
      opciones: [
        { texto: 'Que está bien, porque la guía acepta métodos menos formales.', correcta: false, retro: 'Los acepta cuando el caso lo permite. Este tiene mucha incertidumbre y mucho peso, y eso pide más rigor.' },
        { texto: 'Que se espere hasta el próximo año, cuando haya más gente.', correcta: false, retro: 'El riesgo no espera. Se puede proteger el producto con una medida temporal mientras se hace el estudio.' },
        { texto: 'Que la falta de tiempo no baja la formalidad que pide el riesgo.', correcta: true, retro: 'Así lo dice ICH Q9 [1]. Se puede acortar el alcance o conseguir apoyo, pero no fingir que el riesgo es pequeño.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: '¿Estás empezando en calidad?', texto: 'Este artículo te cuenta por dónde arrancar y qué se espera de ti en los primeros meses.', boton: 'Leer cómo empezar en calidad', ruta: '/articulos/como-empezar-en-gestion-de-calidad' },
    { titulo: 'Mide lo que ya sabes', texto: 'Antes de entrar a las herramientas, haz el examen de calidad farmacéutica. Es corto y te dice qué repasar.', boton: 'Hacer el examen de calidad', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'De un asunto confuso a una herramienta',
    enunciado: 'A Rosalba le llega un séptimo asunto, en un mensaje: «Hay que hacerle el riesgo al cambio de proveedor de las tapas». Nadie explica más. Tiene que decidir qué usar.',
    pasos: [
      { titulo: 'Volver el tema una pregunta', accion: 'Pregunta qué decisión está esperando. Le dicen que en tres semanas se compra la primera tanda. Escribe: «¿Qué puede salir mal si cambiamos las tapas, y qué debemos probar antes de comprar?».', porque: 'Un tema no se puede contestar. Una pregunta sí, y además muestra la fecha.' },
      { titulo: 'Mirar hacia dónde apunta', accion: 'La pregunta mira hacia adelante y habla de un cambio concreto. No hay una falla ocurrida ni una lista por ordenar.', porque: 'Eso descarta el árbol de fallas y el ranking sin discutir.' },
      { titulo: 'Preguntar cuánto se sabe', accion: 'El proceso de tapado es conocido y hay datos de ocho años. Lo nuevo es la tapa.', porque: 'Con un proceso conocido se puede trabajar paso por paso. Un análisis preliminar se quedaría corto.' },
      { titulo: 'Escoger y poner bordes', accion: 'Escoge un AMEF pequeño, solo para los pasos donde la tapa toca algo: recepción, tapado, prueba de cierre y almacenamiento.', porque: 'El alcance corto respeta la fecha y deja el esfuerzo donde está el cambio.' },
      { titulo: 'Escribir la razón', accion: 'Anota en el acta dos líneas: por qué se escogió ese método y qué quedó por fuera.', porque: 'En una inspección, la elección se defiende con la razón, no con la costumbre.' },
    ],
    conclusion: 'Rosalba tardó quince minutos en decidir y se ahorró una semana de tabla. La herramienta salió de tres datos: hacia dónde mira la pregunta, cuánto se sabe y qué cambia. El caso y sus cifras son inventados.',
  },
  practica: {
    titulo: 'Tres mensajes de un viernes', objetivo: 1,
    enunciado: 'Trabajas en un laboratorio y el viernes te llegan tres mensajes. El primero: «Vamos a desarrollar unas gotas para los ojos, ¿qué nos preocupa?». El segundo: «Tenemos doce equipos por calificar y presupuesto para cuatro». El tercero: «El jarabe a veces sale turbio y ya nadie sabe dónde mirar».',
    preguntas: [
      '¿Qué quiere averiguar cada mensaje? Escríbelo como pregunta.',
      '¿Qué herramienta escogerías para cada uno?',
      '¿Cuál de los tres necesita más datos que hoy no tienes?',
    ],
    pistas: [
      'Busca si el mensaje mira al futuro, al pasado o a una lista.',
      'Uno de los tres habla de algo que todavía no existe.',
      'Turbio «a veces» significa que hay lotes buenos y malos para comparar.',
    ],
    solucion: [
      '**Las gotas:** «¿Qué peligros vemos en un producto que apenas empieza?». Análisis preliminar de peligros, porque todavía no hay detalles.',
      '**Los doce equipos:** «¿Cuáles cuatro van primero?». Ranking y filtrado, con criterios escritos antes de mirar los nombres.',
      '**El jarabe turbio:** «¿De dónde puede venir la turbidez?». Diagrama de flujo del proceso real y después Ishikawa.',
      'El que necesita más datos es el proyecto de las gotas. Por eso su lista será provisional, y hay que decirlo en el documento.',
    ],
  },
  caso: {
    titulo: 'La circular del director', objetivo: 3,
    contexto: 'Después del buen resultado con la máquina de cápsulas, el director quiere ordenar la casa. Redacta una circular: «Desde hoy, todo riesgo se evalúa con AMEF. Si el puntaje total es menor de cien, el riesgo está controlado y no se discute más». Te pide tu firma como parte del equipo de calidad.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que firmas, porque usar un solo método hace que todas las áreas trabajen igual y se comparen fácil.', correcta: false, retro: 'Trabajar parecido ayuda, pero una herramienta no contesta todas las preguntas. Y los puntajes de tablas distintas tampoco se pueden comparar así.' },
      { texto: 'Que propones otra: primero la pregunta, luego la herramienta, y que ningún número cierre solo la discusión.', correcta: true, retro: 'Eso recoge lo bueno del orden y evita dos trampas: usar el método equivocado y dejar que un puntaje decida.' },
      { texto: 'Que firmas si el límite baja de cien a cincuenta, porque así son más los riesgos que se discuten.', correcta: false, retro: 'Mover el corte no arregla nada. La tabla puede no tener la falla más importante, y entonces no habrá número que la muestre.' },
      { texto: 'Que mejor se elimine el AMEF, porque hay estudios que muestran que sus números no son confiables.', correcta: false, retro: 'Los estudios critican los números, no la conversación. Recorrer el proceso con personas distintas sigue siendo útil [5].' },
    ],
  },
  errores: [
    { error: 'Abrir la plantilla antes de escribir la pregunta.', correccion: 'Escribe una frase con signos de interrogación y la decisión que espera esa respuesta. Después escoges.' },
    { error: 'Usar siempre la herramienta más completa «para estar seguros».', correccion: 'Una tabla enorme para un asunto pequeño le quita tiempo a lo grave. El esfuerzo va a la medida del riesgo [1].' },
    { error: 'Decir que la norma exige un AMEF.', correccion: 'ICH Q9 lo ofrece como una opción entre varias [1]. La elección es de la empresa y se explica por escrito.' },
    { error: 'Creer que la tabla encontró todo porque está llena.', correccion: 'Compárala con quejas, desviaciones y reportes. Lo que nadie dijo en la mesa tampoco está en la tabla [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Tienes una lista de treinta proveedores y debes visitar cinco. ¿Qué tipo de herramienta buscas?', respuesta: 'Una que ordene: un ranking con filtros. La pregunta es cuál va primero.' },
    { objetivo: 1, pregunta: '¿Qué diferencia hay entre la pregunta de un AMEF y la de un árbol de fallas?', respuesta: 'El AMEF recorre los pasos y pregunta cómo puede fallar cada uno. El árbol parte de una sola falla y pregunta qué tuvo que juntarse para que ocurriera.' },
    { objetivo: 2, pregunta: '¿Qué tres cosas suben la formalidad que pide un riesgo?', respuesta: 'La incertidumbre, la importancia para la calidad del producto y la complejidad.' },
    { objetivo: 2, pregunta: 'Un cambio pequeño, conocido y sin efecto en el producto. ¿Cuánto documento necesita?', respuesta: 'Puede bastar una hoja con la pregunta, la respuesta y la razón. Un método menos formal también es aceptable.' },
    { objetivo: 3, pregunta: 'Tu AMEF quedó completo. ¿Con qué lo comparas antes de confiar en él?', respuesta: 'Con lo que ya ocurrió: quejas, desviaciones, reportes y lo que cuentan quienes hacen el trabajo.' },
  ],
  resumen: [
    '**Primero la pregunta, después la herramienta.** Ninguna sirve para todas las situaciones [1].',
    'Flujo e Ishikawa buscan el origen. El PHA mira temprano. La matriz y el ranking ordenan. El AMEF recorre pasos. El árbol explica una falla. HACCP vigila lo que no puede fallar.',
    'La **formalidad** sube con la incertidumbre, la importancia y la complejidad. No baja porque falte tiempo [1].',
    'Una herramienta ordena lo que el equipo sabe. **No descubre lo que el equipo olvidó** [4].',
    'Escoger el método es una decisión técnica de la empresa. Deja escrita la razón.',
  ],
  referencias: [
    Q9('Secciones 5 y 5.1 y Anexo I'),
    OFEK,
    TRS981('Secciones 5 y 6 y Tabla 3'),
    SHEBL,
    FRANKLIN,
  ],
  keywords: [
    'herramientas de gestión de riesgos farmacéutica', 'herramientas QRM', 'ICH Q9 anexo I', 'AMEF farmacéutico', 'HACCP farmacéutico',
    'árbol de fallas', 'cómo escoger herramienta de riesgo', 'formalidad en gestión de riesgos',
  ],
};
