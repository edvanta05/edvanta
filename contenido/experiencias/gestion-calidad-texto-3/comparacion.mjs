/**
 * Clase 21. Fuentes leídas: ICH Q10 completa; Resolución 1160 de 2016, Anexo 1
 * numerales 1, 5, 7 y 8; OMS TRS 986 Anexo 2, sección 1. Solo el resumen:
 * Aaberg 2021 (plantea la pregunta; el resumen no da la respuesta) y
 * Yousefinezhadi 2015. Mawla 2020 y Bollmann 2021, solo la figura y los
 * apartados que la explican.
 *
 * ISO: de la norma solo se nombran sus capítulos, por el índice público de la
 * vista previa del SIST, y lo que la ISO publica en sus páginas (extractos del
 * buscador). No se leyó el texto ni se citan numerales.
 *
 * Cálculos (datos inventados): 14 desviaciones al mes × 3 formatos × 40 min =
 * 1.680 min = 28 h. Un formato de 60 min: 14 × 60 = 840 min = 14 h. Ahorro: 14 h.
 * Práctica: 20 reclamos × 2 registros × 15 min = 600 min = 10 h; uno solo de
 * 20 min = 400 min = 6 h 40 min; ahorro 3 h 20 min.
 */
import { R1160, Q10, ISO_USO, ISO_ARMONIZADA, SIST, AABERG, OMS, YOUSEFI, ISO_PAGINA, APG_PROCESOS } from './fuentes.mjs';

export default {
  titulo: 'ICH Q10 vs. ISO 9001 vs. BPM: comparación e integración',
  estiloCitas: 'vancouver',
  duracion: 20,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Con esta clase cerramos la unidad de los modelos. Ya conoces los tres por separado, así que hoy los vamos a poner a vivir en la misma casa. Porque el problema de muchas empresas no es que les falte un sistema. Es que tienen tres, cada uno con su carpeta, su comité y su formato para lo mismo. Vamos a ver en qué se parecen, en qué no, y cómo armar uno solo sin perder nada de lo que exige la ley.' },
  objetivo: 'El objetivo de hoy es que puedas comparar los tres modelos por temas, encontrar lo que tu empresa hace repetido y diseñar un solo proceso que responda a los tres.',
  gancho: {
    titulo: 'Tres formatos para una tableta manchada',
    texto: 'Magnolia acaba de llegar como directora de calidad a un laboratorio de Manizales. El primer día aparece una tableta con una mancha gris. Un operario llena el formato de desviación, «el de las BPM». Le entregan otro: «no conformidad, para lo de ISO». Y un tercero: «evento de calidad, para el cliente que pide Q10». Los tres preguntan qué pasó, por qué y qué se va a hacer. En el primero, la causa es un sello gastado. En el segundo, error humano. En el tercero dice «en investigación». Es la misma tableta. Magnolia mira los tres papeles y hace una sola pregunta: ¿cuál de estas causas es la verdadera?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/estudio-en-linea.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer con uniforme azul escribe en un cuaderno, junto a dos libros gruesos, marcadores y un modelo de molécula.',
      pie: 'Para integrar hay que leer primero. Con los textos al lado se ve cuánto se repite y qué pide cada uno que los otros no piden.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/una-tableta-seis-lecturas.webp', ancho: 781, alto: 529,
      alt: 'Seis círculos grises con manchas claras y puntos negros, en dos filas. Los de la izquierda son más oscuros y borrosos.',
      pie: 'Seis imágenes de una tableta por dentro. A y D son las que tomó el equipo de rayos X. Las otras cuatro son modelos hechos por computador a partir de ellas. Busca las manchas claras grandes: están en el mismo lugar en todas. Los puntos negros, que son aire, cambian de un modelo a otro. Con los sistemas de calidad pasa algo parecido. Las buenas prácticas, Q10 e ISO 9001 miran la misma empresa. Coinciden en lo grande y cada uno resalta detalles distintos.',
      credito: { fuente: 'Bollmann S, Kleinebudde P. Pharmaceutics. 2021;13(9):1488, figura 2', url: 'https://doi.org/10.3390/pharmaceutics13091488', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/dos-tabletas-cortadas-por-rayos-x.webp', ancho: 770, alto: 738,
      alt: 'Dos tabletas en rojo con puntos verdes y azules sobre fondo negro, vistas desde arriba y de lado. La b tiene más puntos azules.',
      pie: 'Dos tabletas vistas por dentro con rayos X y coloreadas por computador. Arriba, el corte visto de frente; debajo, de lado. Fíjate en cómo se reparten los colores: ningún ingrediente quedó amontonado en un rincón. Las dos mezclas son parejas, aunque la b tiene más poros. Así se ve una buena integración. No hay una zona de BPM, otra de ISO y otra de Q10. Está todo en todas partes, y cada proceso puede tener su propia textura.',
      credito: { fuente: 'Mawla N, Hanley S, Walton K, et al. Pharmaceutics. 2020;12(9):889, figura 5', url: 'https://doi.org/10.3390/pharmaceutics12090889', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    { pregunta: '¿Qué dato escribes dos veces en tu trabajo, en dos formatos distintos?', respuesta: 'Anótalo. Ese dato repetido es el mejor lugar para empezar a integrar.' },
    { pregunta: 'Si los tres modelos piden investigar los problemas, ¿hacen falta tres investigaciones?', respuesta: 'No. Hace falta una, bien hecha, que cumpla la exigencia más alta de las tres.' },
  ],
  objetivos: [
    'Comparar los tres modelos por temas y ubicar lo que solo aparece en uno.',
    'Reconocer duplicidades y los errores que producen.',
    'Diseñar un proceso único que responda a los tres sin perder lo obligatorio.',
    'Decidir en qué orden integrar.',
  ],
  conceptos: [
    { icono: 'Gavel', termino: 'El piso', definicion: 'Las buenas prácticas de manufactura. Obligan a quien fabrica medicamentos para Colombia [1].' },
    { icono: 'Pill', termino: 'La mirada del producto', definicion: 'ICH Q10. Recomienda cómo cuidar la calidad de un medicamento durante toda su vida [2].' },
    { icono: 'Building2', termino: 'La mirada de la organización', definicion: 'ISO 9001. Norma voluntaria para dirigir la calidad de cualquier empresa [3].' },
    { icono: 'Puzzle', termino: 'Sistema integrado', definicion: 'Un solo conjunto de procesos, documentos y responsables que responde a varias normas a la vez.' },
    { icono: 'Files', termino: 'Matriz de correspondencia', definicion: 'Tabla que muestra qué proceso de la empresa responde a cada requisito de cada documento.' },
  ],
  mapa: {
    centro: 'Un solo sistema',
    ramas: [
      { titulo: 'Lo común', icono: 'Layers', nodos: ['Política y dirección', 'Investigar y corregir', 'Auditarse', 'Mejorar'] },
      { titulo: 'Lo propio', icono: 'Sparkles', nodos: ['BPM: lotes, áreas, equipos', 'Q10: desarrollo y transferencia', 'ISO: contexto y partes interesadas'] },
      { titulo: 'Cómo se integra', icono: 'Puzzle', nodos: ['Un proceso por tema', 'La exigencia más alta manda', 'Una matriz para demostrarlo'] },
      { titulo: 'Cuidados', icono: 'AlertTriangle', nodos: ['No mezclar ley y elección', 'No perder registros exigidos', 'No integrar todo el mismo día'] },
    ],
  },
  secciones: [
    {
      titulo: 'La misma tableta, tres causas',
      parrafos: [
        '¿Cuál causa era la verdadera? Magnolia bajó a la planta y preguntó. El sello gastado soltaba partículas. El «error humano» lo escribió alguien que necesitaba cerrar rápido el formato de ISO. Y «en investigación» seguía así porque nadie sabía quién debía llenar el tercero.',
        'Tener tres sistemas no la protegió tres veces. La protegió menos. **Cada formato le quitó tiempo a la investigación**, y la empresa quedó con tres versiones de un mismo hecho. Si llega una inspección y pone los papeles juntos, la pregunta va a ser muy incómoda. La norma sanitaria pide investigar la desviación [1]. No pide contarla tres veces.',
        '¿Cómo se llega a eso? Casi siempre con buena intención. Primero se cumple la norma sanitaria. Luego un cliente pide ISO y se contrata a alguien que trae sus plantillas. Después otro pide Q10. Cada vez se añade una capa y nunca se retira la anterior. Nadie se sienta a preguntar si lo nuevo ya estaba hecho con otro nombre.',
      ],
    },
    {
      titulo: 'En qué se parecen',
      parrafos: [
        'No es casualidad que se parezcan. ICH Q10 declara que las buenas prácticas y las guías de gestión de calidad de la ISO son **la base** sobre la que se construyó, y que fue pensada para usarse junto con las buenas prácticas [2]. Son familia.',
        'Los tres hablan de una dirección que responde, de una política, de gente capacitada, de documentos bajo control, de investigar lo que sale mal, de revisarse por dentro y de mejorar. Si tu empresa cumple de verdad las buenas prácticas, buena parte de esa lista ya está hecha.',
        'Haz la prueba con un ejemplo de todos los días: la capacitación. Las buenas prácticas piden capacitar y comprobar que sirvió [1]. Q10 pide que la dirección dé la capacitación necesaria para cumplir los objetivos [2]. ISO incluye a las personas en su capítulo de apoyo. ¿Necesitas tres planes de capacitación? Con uno basta, si está bien pensado: qué necesita saber cada quien, cuándo lo aprende y cómo compruebas que lo hace bien.',
        'Aquí cabe una pregunta honesta. Q10 es de 2008 y la ISO cambió su norma en 2015 y otra vez en 2026. ¿Siguen encajando? Un grupo de especialistas se hizo esa pregunta tras la edición de 2015 y publicó una comparación completa de los dos documentos [4]. Si te toca integrarlos, ese artículo es una buena lectura. Para la edición de 2026, lo prudente es comparar los textos vigentes tú mismo.',
      ],
    },
    {
      titulo: 'En qué se diferencian',
      parrafos: [
        'La diferencia grande es **lo que cada uno pone en el centro**. Las buenas prácticas cuidan el lote: que este, el que tienes delante, se fabrique y se controle como debe. Q10 cuida el producto, desde que se desarrolla hasta que deja de fabricarse. ISO 9001 cuida la organización entera: a quién sirve, en qué entorno trabaja, hacia dónde va.',
        'Por eso cada uno trae algo que los otros no tienen con el mismo detalle. Las **buenas prácticas** bajan a la presión del aire, la limpieza de un equipo, la firma que libera un lote. Ninguno de los otros dos te va a decir eso. **Q10** habla del desarrollo y de la transferencia de tecnología, etapas que las buenas prácticas de cada región no cubren de forma expresa [2]. **ISO 9001** empieza por el contexto y las partes interesadas, y sirve también para compras, ventas o servicio al cliente [3].',
        'Y se diferencian en lo que pasa si no cumples. Sin buenas prácticas no puedes fabricar. Sin ISO puedes perder un cliente. Sin Q10, de forma directa, no pasa nada: es una recomendación. Pero las autoridades la conocen, y la guía de la Organización Mundial de la Salud ya incorporó sus ideas [5].',
      ],
    },
    {
      titulo: 'Un proceso por tema',
      parrafos: [
        'Integrar no es pegar tres manuales con una portada nueva. Es hacerse una pregunta por cada tema: **¿cuál es la exigencia más alta?** Diseñas el proceso para esa y los otros dos quedan cubiertos.',
        'Hagámoslo con las desviaciones. La norma colombiana pide reportarlas, investigarlas y registrarlas [1]. La OMS y Q10 añaden buscar la causa raíz y comprobar que la acción sirvió [2,5]. ISO tiene un capítulo dedicado a la mejora [6]. Un solo procedimiento, con esos cuatro pasos, responde a todos. Un formato, un número, una causa.',
        'Aquí hay un detalle que se escapa mucho. Integrar el formato sin integrar a la gente deja el trabajo a medias. Si las desviaciones las mira un comité, los reclamos otro y las auditorías un tercero, cada uno ve un pedazo. Junta las tres conversaciones en una sola reunión, con las mismas personas y una sola lista de pendientes. Ahí se nota si el sello gastado también explica dos reclamos del mes pasado.',
        '¿Y cómo le demuestras a cada auditor que lo suyo está? Con la **matriz de correspondencia**. Es una tabla sencilla: una fila por cada proceso, una columna por cada documento que te aplica, y en cada casilla dónde se cumple. El auditor de ISO busca su columna. Quien inspecciona por la autoridad sanitaria busca la suya. Los dos llegan al mismo procedimiento.',
        'La ISO, por su parte, no pone obstáculos. Su norma no dice cómo organizar el sistema [3]. El grupo que orienta a los auditores reconoce, además, que cada empresa puede usar sus propias palabras si cumple los requisitos [8]. Y la estructura armonizada está pensada, justamente, para que varias normas convivan [9]. No tienes que cambiarle el nombre a «desviación» para complacer a nadie.',
      ],
    },
    {
      titulo: 'Tres cuidados antes de empezar',
      parrafos: [
        '**Uno: no borres la frontera entre ley y elección.** En la matriz, marca qué viene de la Resolución 1160 y qué decidiste añadir. El día que haya que recortar, eso te dice qué se puede tocar y qué no.',
        '**Dos: no pierdas registros por simplificar.** Antes de eliminar un formato, revisa si contiene un dato que la norma exige y que no está en ningún otro lado. Los formatos viejos, además, se archivan el tiempo que corresponda. No se botan.',
        '**Tres: no lo hagas todo el mismo mes.** Escoge un proceso que duela, intégralo, pruébalo y sigue. Cambiar el sistema también es un cambio, y se maneja como tal. ¿Por cuál empezar? Por el que más se repite. En Manizales fueron las desviaciones. En tu empresa pueden ser los reclamos o las capacitaciones.',
        'Un último consejo, para no prometer de más. ¿Un sistema integrado garantiza mejores resultados? Ningún modelo lo garantiza. Una revisión de estudios en hospitales encontró señales de que ISO 9001 podría ayudar, y también que las pruebas son pocas y débiles [10]. Lo que hace la diferencia es **cómo se usa**. Mídelo en tu empresa: horas ahorradas, desviaciones que no se repiten, reclamos que bajan.',
        'Con esto cierras la unidad. En la próxima vas a dibujar los procesos de una empresa y a ponerles indicadores. Llevas algo valioso: ya sabes para qué sirve cada plano, y que la casa es una sola.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Los tres modelos, tema por tema',
      alt: 'Política, desviaciones, cambios, riesgos y revisión por la dirección aparecen en los tres con distinto detalle; otros temas son de uno solo.',
      columnas: ['Tema', 'BPM (Resolución 1160)', 'ICH Q10', 'ISO 9001:2026'],
      filas: [
        ['Política y dirección', '**Obliga**: política autorizada por la alta dirección', 'Recomienda que se entienda en todos los niveles', 'Capítulo de liderazgo'],
        ['Problemas y su causa', '**Obliga**: reportar, investigar y registrar', 'CAPA con causa raíz y eficacia', 'Capítulo de mejora'],
        ['Cambios', '**Obliga**: aprobar y validar los significativos', 'Evaluar el riesgo antes y el efecto después', 'La edición de 2026 le da más peso'],
        ['Riesgos', 'No nombra un sistema general', 'Habilitador del sistema', 'Riesgos y oportunidades, por separado'],
        ['Auditoría interna', '**Obliga**: autoinspección al menos anual', 'Fuente para mejorar el sistema', 'Capítulo de evaluación del desempeño'],
        ['Lote, áreas y equipos', '**Obliga**, con mucho detalle', 'Remite a las buenas prácticas', 'No entra en ese detalle'],
        ['Desarrollo y transferencia', 'No es su centro', '**Su aporte propio**', 'Lo trata de forma general'],
        ['Contexto y partes interesadas', 'No los nombra así', 'Vigilar factores internos y externos', '**Su punto de partida**'],
      ],
      nota: 'La columna de ISO indica en qué capítulo está el tema, según su índice público. Los requisitos hay que leerlos en la norma.',
      fuente: 'comparación nuestra [1,2,3,6,7].',
    },
    {
      tipo: 'esquema', despuesDe: 4,
      titulo: 'De tres formatos a uno',
      alt: 'Una desviación se registra una sola vez, se investiga, se corrige y se comprueba; una matriz muestra a cada auditor dónde está lo suyo.',
      nodos: [
        { icono: 'ClipboardList', titulo: 'Registrar', efecto: 'Un número, un formato', texto: 'Cualquier persona lo abre. Lo pide la norma colombiana.', tono: 'alerta' },
        { icono: 'Search', titulo: 'Investigar', efecto: 'Una sola causa', texto: 'Con más profundidad si el riesgo es alto, como recomienda Q10.', tono: 'normal' },
        { icono: 'Wrench', titulo: 'Actuar', efecto: 'Corregir y prevenir', texto: 'Con responsable, fecha y control de cambios si hace falta.', tono: 'normal' },
        { icono: 'CheckCircle2', titulo: 'Comprobar', efecto: 'Un dato, no una firma', texto: 'Se verifica que no volvió a pasar.', tono: 'bien' },
        { icono: 'Files', titulo: 'Demostrar', efecto: 'Matriz de correspondencia', texto: 'Cada auditor encuentra su columna y llega al mismo registro.', tono: 'normal' },
      ],
      resultado: 'La exigencia más alta de cada paso define el proceso. Los demás modelos quedan cubiertos.',
      fuente: 'propuesta nuestra, con la norma y las guías citadas [1,2,5].',
    },
    {
      tipo: 'grafico', despuesDe: 5,
      titulo: 'Lo que cuesta escribir lo mismo tres veces',
      alt: 'Con tres formatos se gastan 28 horas al mes en llenar papeles; con uno más completo, 14 horas.',
      eje: 'Horas al mes llenando formatos de desviación.',
      barras: [
        { etiqueta: 'Tres formatos', valor: 28, rotulo: '28 horas', tono: 'alto' },
        { etiqueta: 'Un formato', valor: 14, rotulo: '14 horas', tono: 'bien' },
      ],
      nota: 'Ejemplo inventado: 14 desviaciones al mes. Tres formatos de 40 minutos cada uno, o uno de 60.',
      fuente: 'cálculo nuestro.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'dato',
      titulo: 'Para recordarlos sin tabla',
      texto: 'Las buenas prácticas cuidan el **lote**. ICH Q10 cuida el **producto**. ISO 9001 cuida la **organización**. Y los tres, al final, cuidan a la misma persona.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 1,
      pregunta: 'Un laboratorio quiere ordenar el paso de un producto desde investigación hasta la planta. ¿Qué modelo le da más orientación?',
      opciones: [
        { texto: 'Las buenas prácticas, porque son las que obligan a quien fabrica.', correcta: false, retro: 'Hay que cumplirlas, pero no cubren de forma expresa todas las etapas anteriores a la fabricación comercial.' },
        { texto: 'ISO 9001, porque sirve para cualquier empresa y cualquier proceso.', correcta: false, retro: 'Puede ayudar a organizarlo. Pero no habla del desarrollo de un medicamento en particular.' },
        { texto: 'ICH Q10, porque incluye el desarrollo y la transferencia.', correcta: true, retro: 'Ese es su aporte propio: acompaña al producto en todas las etapas de su vida [2].' },
      ],
    },
    {
      despuesDe: 4, objetivo: [2, 3],
      pregunta: 'El auditor de ISO dice que no encuentra el procedimiento de «no conformidades». La empresa las maneja como desviaciones. ¿Qué haces?',
      opciones: [
        { texto: 'Le muestras la matriz y el procedimiento de desviaciones.', correcta: true, retro: 'Eso es. La empresa puede usar sus propias palabras si cumple los requisitos [8]. Lo que importa es que el proceso exista y funcione.' },
        { texto: 'Creas esa tarde un procedimiento nuevo con el nombre que pide.', correcta: false, retro: 'Así nació el problema de Manizales. Tendrías otra vez dos caminos para el mismo hecho.' },
        { texto: 'Le cambias el título al procedimiento de desviaciones que tienes.', correcta: false, retro: 'Confundirías a la planta y a quien inspecciona por la norma sanitaria. Cambia la matriz, no el lenguaje de tu gente.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa las bases del sistema', texto: 'Si alguna fila de la tabla te sonó nueva, este artículo recuerda qué es un sistema de gestión de la calidad y de qué partes se compone.', boton: 'Leer el artículo', ruta: '/articulos/que-es-un-sistema-de-gestion-de-calidad' },
    { titulo: 'Cierra la unidad con el examen', texto: 'Contesta y, en cada pregunta, di en voz alta qué modelo estás usando: el lote, el producto o la organización.', boton: 'Hacer el examen final', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Magnolia junta los tres formatos',
    enunciado: 'El laboratorio de Manizales registra unas 14 desviaciones al mes. Cada una se escribe en tres formatos y cada formato toma 40 minutos. Magnolia propone uno solo, más completo, que toma 60 minutos. La gerencia pregunta si vale la pena y si no se va a perder el certificado.',
    pasos: [
      { titulo: 'Contar lo que se gasta hoy', accion: 'Multiplica: 14 × 3 × 40 = 1.680 minutos, es decir, **28 horas al mes**.', porque: 'La gerencia entiende el problema cuando lo ve en horas de gente calificada.' },
      { titulo: 'Contar lo que costaría', accion: 'Con uno solo: 14 × 60 = 840 minutos, **14 horas**. Se liberan otras 14.', porque: 'Esas horas no son para irse antes. Son para investigar mejor.' },
      { titulo: 'Comparar los campos', accion: 'Pone los tres formatos en columnas. Diecinueve campos se repiten. Solo cuatro son propios de alguno, entre ellos el número de lote.', porque: 'El dato propio es el que se pierde si se integra con prisa. Los cuatro pasan al formato nuevo.' },
      { titulo: 'Armar la matriz', accion: 'Anota qué numeral de la Resolución 1160, qué sección de Q10 y qué parte de la norma ISO cubre cada campo.', porque: 'Con eso responde la duda del certificado: nada de lo exigido desapareció.' },
      { titulo: 'Probar antes de extender', accion: 'Lo usan un mes en tabletas, por **control de cambios**, y corrigen lo que no se entiende.', porque: 'Un formato nuevo también puede fallar. Mejor descubrirlo en una línea que en cinco.' },
    ],
    conclusion: 'Al mes siguiente apareció otra mancha gris. Hubo un formato, una causa y una acción: cambiar los sellos cada cierto número de lotes. Quien llenó el papel terminó en una hora y pasó el resto de la mañana revisando los otros equipos.',
  },
  practica: {
    titulo: 'Los reclamos por duplicado', objetivo: [1, 2, 3, 4],
    enunciado: 'El mismo laboratorio recibe unos 20 reclamos al mes. Garantía de calidad los anota en un libro, por la norma sanitaria. Servicio al cliente los registra en un programa, «por ISO», con el nivel de satisfacción. Cada registro toma 15 minutos. Las dos áreas no se hablan. El mes pasado, un paciente contó en la llamada que la tableta le supo distinta. Quedó en el programa como «cliente insatisfecho» y calidad nunca se enteró.',
    preguntas: [
      '¿Qué se está haciendo repetido y qué se está perdiendo?',
      'Diseña un solo registro. ¿Qué campos no pueden faltar y qué modelo pide cada uno?',
      'Si el registro único toma 20 minutos, ¿cuánto tiempo se libera al mes?',
    ],
    pistas: [
      'Un sabor distinto puede ser un gusto o un defecto. ¿Quién debería decidirlo?',
      'Piensa en el lote, en la investigación y en la respuesta a la persona.',
      'Calcula primero cuánto se gasta hoy, sumando las dos áreas.',
    ],
    solucion: [
      '**Se repite** la anotación del reclamo. **Se pierde** lo más importante: que una señal de posible defecto llegue a quien puede investigarla.',
      '**El registro único:** datos de quien reclama, producto y **lote**, qué notó, si puede ser un defecto o un efecto adverso, qué se investigó, si hay otros lotes afectados, qué se le respondió y si quedó satisfecho. La norma colombiana exige revisar el reclamo, investigarlo y mirar otros lotes cuando se sospecha un defecto [1]. La satisfacción interesa además a la mirada de ISO.',
      '**El tiempo:** hoy son 20 × 2 × 15 = 600 minutos, diez horas. Con uno solo serían 20 × 20 = 400 minutos, seis horas y cuarenta. Se liberan **tres horas y veinte minutos**.',
      'Lo valioso no es el tiempo. Es que la próxima vez, «me supo distinta» va a llegar a la mesa correcta.',
    ],
  },
  caso: {
    titulo: 'La propuesta del asesor', objetivo: [1, 4],
    contexto: 'Un asesor visita el laboratorio de Manizales. Propone: «Obtengan el certificado ISO 9001 este semestre. Como es más general, incluye las BPM. Después dejan de mantener el sistema viejo y se ahorran la mitad del trabajo». A la gerencia le brillan los ojos. Le piden a Magnolia su opinión.',
    pregunta: '¿Qué les responde?',
    opciones: [
      { texto: 'Que sí, porque la norma más general cubre a las otras dos.', correcta: false, retro: 'General no significa que incluya el detalle. ISO no entra en áreas, limpieza o liberación de lotes, y no reemplaza una obligación legal.' },
      { texto: 'Que se puede integrar, con las BPM como base y sin retirarlas.', correcta: true, retro: 'Exacto. La idea de un solo sistema es buena. El error está en quitar el piso. Sin cumplir la Resolución 1160 no se puede fabricar, con o sin ISO [1].' },
      { texto: 'Que no, porque mezclar normas confunde a quienes inspeccionan.', correcta: false, retro: 'Una matriz clara evita la confusión. Lo que de verdad confunde es tener tres versiones del mismo hecho.' },
      { texto: 'Que esperen a tener Q10 certificado para luego buscar ISO.', correcta: false, retro: 'No existe un certificado de Q10. Es una guía recomendada, y se puede aplicar desde ya.' },
    ],
  },
  errores: [
    { error: 'Crear un procedimiento nuevo cada vez que llega una norma nueva.', correccion: 'Primero busca si ya lo haces con otro nombre. Si es así, amplía el que tienes y actualiza la matriz.' },
    { error: 'Pensar que ISO 9001 reemplaza a las buenas prácticas.', correccion: 'Las complementa. Fabricar medicamentos exige cumplir la norma sanitaria, tenga la empresa los certificados que tenga.' },
    { error: 'Integrar los documentos y dejar separados los comités.', correccion: 'Un solo formato con tres reuniones sigue siendo tres sistemas. Integra también quién mira y quién decide.' },
    { error: 'Eliminar formatos sin comparar sus campos.', correccion: 'Haz la comparación antes. El dato que solo aparece en uno suele ser el que alguien va a pedir.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué pone cada modelo en el centro?', respuesta: 'Las buenas prácticas, el lote. ICH Q10, el producto durante toda su vida. ISO 9001, la organización.' },
    { objetivo: 1, pregunta: 'Di un aporte propio de cada uno.', respuesta: 'Las buenas prácticas dan detalle de áreas, equipos y liberación. Q10 cubre desarrollo y transferencia. ISO empieza por el contexto y las partes interesadas.' },
    { objetivo: 2, pregunta: '¿Qué daño hizo tener tres formatos para la misma tableta?', respuesta: 'Quedaron tres causas distintas para un solo hecho, y el tiempo se fue en papeles en lugar de investigar.' },
    { objetivo: 3, pregunta: '¿Qué regla sirve para diseñar un proceso único?', respuesta: 'Diseñarlo para la exigencia más alta de los tres y mostrar en una matriz dónde se cumple cada una.' },
    { objetivo: 4, pregunta: '¿Por cuál proceso conviene empezar?', respuesta: 'Por el que más se repite o más duele. Se integra uno, se prueba y se sigue con el próximo.' },
  ],
  resumen: [
    'Las BPM cuidan el **lote**, Q10 el **producto** e ISO 9001 la **organización**.',
    'Comparten mucho: Q10 se construyó **sobre los otros dos**.',
    'Integrar es tener **un proceso por tema**, hecho para la exigencia más alta.',
    'La **matriz de correspondencia** le muestra a cada auditor dónde está lo suyo.',
    'Lo obligatorio en Colombia **no se negocia**. Lo demás se elige, y se dice que se eligió.',
  ],
  referencias: [
    R1160('Artículo 2; Anexo 1, numerales 1, 5.1, 5.5, 5.6 y 8.1 a 8.6'),
    Q10('Secciones 1.1 a 1.3, 2, 3.2 y 4'),
    ISO_USO,
    AABERG,
    OMS('Numerales 1.5 y 1.6'),
    SIST,
    ISO_PAGINA,
    APG_PROCESOS,
    ISO_ARMONIZADA,
    YOUSEFI,
  ],
  keywords: ['ICH Q10 vs ISO 9001', 'diferencia entre BPM e ISO 9001', 'sistema de gestión integrado farmacéutico', 'matriz de correspondencia', 'integrar BPM e ISO 9001', 'comparación modelos de calidad', 'Resolución 1160 ISO 9001', 'desviaciones y no conformidades', 'sistema de calidad farmacéutico', 'curso gestión de calidad farmacéutica'],
};
