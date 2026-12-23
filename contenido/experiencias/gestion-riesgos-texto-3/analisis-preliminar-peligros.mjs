/**
 * Clase 15. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1), OMS TRS 981 Anexo 2 y Aydin 2007. De Stinson 2025 se leyó lo
 * citado: uso excesivo, congestión de rebote y riesgo en niños.
 * Solo resumen: Hfaiedh 2017, Paksu 2012, Dolan 2011 y Menshawey 2024.
 *
 * CÁLCULOS (comprobados con script). Gravedad y probabilidad de 1 a 4:
 *   niño que lo bebe 4×3 = 12; congestión de rebote 3×4 = 12; dosis variable 3×3 = 9;
 *   contaminación en planta 4×2 = 8; punta compartida 2×3 = 6; sustancias del plástico 3×2 = 6;
 *   confusión con gotas para los ojos 3×2 = 6; irritación 2×2 = 4.
 *   Con cierre a prueba de niños: 4×2 = 8, provisional.
 *
 * El laboratorio de Galapa, sus personas y los puntajes son inventados. Las escalas, los cortes
 * y la regla de la gravedad cuatro son decisiones de esa empresa, no de una norma.
 */
import { Q9, TRS981, HFAIEDH, PAKSU, DOLAN, AYDIN, STINSON, MENSHAWEY } from './fuentes.mjs';

export default {
  titulo: 'Análisis Preliminar de Peligros (PHA)',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Riesgos en la Calidad Farmacéutica. Hoy vas a evaluar un producto que todavía no existe. No hay lotes, ni quejas, ni registros. Solo un dibujo y una fecha límite. Parece imposible, y sin embargo es el momento en que cambiar algo sale más barato.' },
  objetivo: 'El objetivo de esta clase es que hagas un análisis preliminar de peligros con poca información, sin inventar certezas y dejando claro qué falta por estudiar.',
  gancho: {
    titulo: 'El frasco que todavía era un dibujo',
    texto: 'Martes, dos de la tarde, en un laboratorio de Galapa. Sobre la mesa hay un plano: el frasco de un aerosol nasal para destapar la nariz. El proveedor espera respuesta el viernes para fabricar los moldes. Yesenia, de desarrollo, propone revisar los peligros antes de firmar. Olmedo, el gerente del proyecto, niega con la cabeza. «¿Peligros de qué? No hay ni un lote. Sin datos no se puede evaluar nada». Yesenia voltea el plano y señala la tapa. «Mi sobrino de dos años abre esta en cuatro segundos», dice.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/estudio-en-linea.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer escribe en un cuaderno, rodeada de libros y con un modelo de moléculas sobre la mesa.',
      pie: 'Al comienzo de un proyecto, los datos están en los libros, en productos parecidos y en la memoria del equipo.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/partes-de-un-aerosol-nasal.webp', ancho: 600, alto: 486,
      alt: 'Un aerosol nasal desarmado en tres partes marcadas con letras: la punta, el interior de la bomba y el frasco. Unas flechas negras señalan dónde se tomaron muestras.',
      pie: 'Un aerosol nasal desarmado. La A es la punta, la B es la bomba y la C es el frasco. Los investigadores buscaron bacterias en los tres lugares. Recorrer un producto por partes también sirve para buscar peligros.',
      credito: { fuente: 'Aydin E, Hizal E, Akkuzu B, et al. BMC Ear Nose Throat Disord. 2007;7:2, figura 2', url: 'https://doi.org/10.1186/1472-6815-7-2', licencia: 'CC BY 2.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/aerosol-nasal-con-y-sin-tapa.webp', ancho: 549, alto: 572,
      alt: 'Dos aerosoles nasales de frasco oscuro y bomba blanca. El de la izquierda está destapado, con la punta al aire. El de la derecha tiene puesta una tapa azul.',
      pie: 'El mismo producto, con tapa y sin ella. En el estudio hubo cuatro cultivos positivos, todos en la punta. Tres venían de frascos sin tapa. La diferencia no alcanzó a ser concluyente, así que es una pista y no una prueba.',
      credito: { fuente: 'Aydin E, Hizal E, Akkuzu B, et al. BMC Ear Nose Throat Disord. 2007;7:2, figura 1', url: 'https://doi.org/10.1186/1472-6815-7-2', licencia: 'CC BY 2.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Tiene razón Olmedo? ¿Sin un solo lote no se puede evaluar nada?',
      respuesta: 'No del todo. Faltan datos propios, pero hay experiencia con productos parecidos. El análisis preliminar está hecho para ese momento.',
    },
    {
      pregunta: '¿Qué cuesta más: cambiar una tapa en el plano o cambiarla con los moldes hechos?',
      respuesta: 'Con los moldes hechos, casi siempre. Por eso conviene hacer la lista temprano, aunque salga incompleta.',
    },
  ],
  objetivos: [
    'Reconocer cuándo conviene un análisis preliminar de peligros.',
    'Usar experiencia de productos parecidos para armar la lista de peligros.',
    'Calcular y ordenar los peligros con una escala sencilla de gravedad y probabilidad.',
    'Escribir lo que no se sabe y qué estudio lo va a contestar.',
  ],
  conceptos: [
    { icono: 'Eye', termino: 'Análisis preliminar de peligros', definicion: 'Usa la experiencia previa para anticipar qué puede hacer daño. Se conoce como PHA, por su nombre en inglés, y se hace sobre todo al comienzo de un proyecto [1].' },
    { icono: 'AlertTriangle', termino: 'Situación peligrosa', definicion: 'El momento en que alguien queda expuesto al peligro. El medicamento es la fuente. El niño que logra abrir el frasco es la situación.' },
    { icono: 'Scale', termino: 'Gravedad', definicion: 'Qué tan serio sería el daño si ocurre. No depende de lo frecuente que sea.' },
    { icono: 'Gauge', termino: 'Probabilidad', definicion: 'Qué tan posible es que ocurra. Sin datos propios se estima, y se escribe de dónde salió la estimación.' },
    { icono: 'Search', termino: 'Vacío de conocimiento', definicion: 'Lo que el equipo todavía no sabe y puede cambiar la decisión. Se anota con el estudio que lo va a resolver.' },
  ],
  mapa: {
    centro: 'PHA: evaluar temprano',
    ramas: [
      { titulo: 'Cuándo', icono: 'CalendarClock', nodos: ['Proyecto nuevo', 'Pocos datos'] },
      { titulo: 'De dónde', icono: 'Search', nodos: ['Productos parecidos', 'Casos publicados', 'Quejas y alertas'] },
      { titulo: 'Cómo', icono: 'Calculator', nodos: ['Gravedad', 'Probabilidad', 'Orden'] },
      { titulo: 'Qué deja', icono: 'FileText', nodos: ['Medidas tempranas', 'Lo que falta saber', 'Próximo estudio'] },
    ],
  },
  secciones: [
    {
      titulo: 'Evaluar cuando no hay casi nada',
      parrafos: [
        'La frase de Olmedo suena sensata, y se oye en muchos proyectos. Primero hagamos un lote, luego miramos los riesgos. El problema es el orden. Cuando llega el lote ya están comprados los moldes, firmado el contrato y prometida la fecha. A esa altura, cada cambio cuesta más.',
        'Para ese momento temprano existe el **análisis preliminar de peligros**. Toma la experiencia que ya existe y la usa para anticipar qué podría salir mal. La guía ICH Q9 dice que se usa sobre todo al comienzo de un proyecto, cuando hay poca información sobre los detalles [1].',
        'La palabra importante es **preliminar**. No pretende ser la última palabra. La misma guía dice que con frecuencia es el paso previo a estudios más completos [1]. Y la Organización Mundial de la Salud aconseja algo parecido: con vacíos de conocimiento, usa herramientas que los acepten y deja las detalladas para después [2].',
        'También sirve para algo que ya funciona. Un hospital de Francia lo usó para revisar cómo se les ponían medicamentos inyectables a los bebés. Un equipo de varias profesiones trabajó cinco meses y encontró treinta y cuatro situaciones peligrosas. La mitad eran muy críticas. Después de las medidas, en su escala ya no quedó ningún escenario inaceptable. Antes eran diecisiete de cada cien [3].',
        'Fíjate en tres palabras: **en su escala**. Un análisis preliminar entrega una estimación del equipo. La prueba viene después.',
      ],
    },
    {
      titulo: 'La experiencia de otros también es un dato',
      parrafos: [
        'Yesenia no tenía lotes. Pero su producto no era el primer aerosol nasal del mundo. Repartió cuatro tareas para el miércoles: buscar casos publicados, revisar las quejas del jarabe de la misma empresa, llamar a un farmacéutico de barrio y leer el prospecto de un producto parecido.',
        'Lo primero que apareció fue duro. En Turquía, un niño de un año se bebió medio frasco de un descongestionante nasal. Llegó inconsciente, con la temperatura baja y el corazón muy lento. Pasó por cuidados intensivos y se fue a casa al segundo día [4]. El sobrino de Yesenia dejó de ser un chiste.',
        'Lo segundo venía de una fábrica. En un hospital de niños de Denver, varios pacientes resultaron con una bacteria poco común. Todos habían usado el mismo aerosol nasal. La encontraron también en **frascos sin abrir**. El producto ya venía contaminado, y se retiró [5].',
        'Lo tercero lo contó el farmacéutico: «La gente se lo pone un mes seguido, porque si lo deja se le tapa más la nariz». La literatura le da la razón. El uso excesivo de estos medicamentos puede causar una congestión que se vuelve crónica [6].',
        'Y hubo un hallazgo tranquilizador. En sesenta y seis frascos usados en consulta, solo cuatro de ciento noventa y ocho cultivos salieron positivos. Los cuatro eran de la punta. Ninguno era del líquido [7].',
        'En dos días, el proyecto sin datos tenía cuatro. Ninguno venía de su propio producto, y así lo escribieron. La experiencia ajena orienta, pero no reemplaza la prueba propia.',
      ],
    },
    {
      titulo: 'Cuatro preguntas para cada peligro',
      parrafos: [
        'La guía describe el método con cuatro partes [1]. Dichas en palabras de todos los días, son cuatro preguntas. ¿Puede pasar esto? ¿Qué tan grave sería el daño? ¿Dónde queda frente a los demás? ¿Qué se puede hacer desde ya?',
        'El jueves, ocho personas se sentaron con la lista. Usaron una escala corta, del uno al cuatro, para la gravedad y para la probabilidad. **Una escala corta es más honesta** cuando se sabe poco. Discutir si algo es un seis o un siete no tiene sentido si nadie ha visto un frasco.',
        'Definieron cada número con una frase. Gravedad cuatro quería decir «puede poner la vida en peligro». Probabilidad tres, «ya pasó con productos parecidos y nada nuestro lo impide». Esas definiciones las puso la empresa. La guía no trae esta escala ni estos cortes.',
        'Después multiplicaron. El niño que se bebe el frasco: gravedad cuatro, probabilidad tres, da doce. La congestión de rebote: tres por cuatro, también doce. La dosis que cambia de un disparo a otro: tres por tres, nueve. La contaminación en la planta: cuatro por dos, ocho.',
        'Había un empate en doce, y Olmedo preguntó cuál iba primero. El equipo lo había decidido antes de sumar nada: en un empate gana **la mayor gravedad**. Y agregaron una regla más. Todo lo que tenga gravedad cuatro pasa a un estudio más detallado, aunque su puntaje sea menor. Por eso la contaminación, con ocho, no se quedó esperando detrás del nueve.',
      ],
    },
    {
      titulo: 'La columna que casi nadie pone',
      parrafos: [
        'La tabla tenía una columna que Olmedo no conocía. Decía: **qué no sabemos**. Al principio le molestó. «Si mostramos esto, van a pensar que no estamos preparados».',
        'Yesenia le mostró la fila de la dosis. Al lado del nueve decía: «No sabemos cuánto líquido sale en cada disparo con esta bomba». Y enseguida: «Medir diez disparos en treinta frascos de prueba, antes de abril». Eso no era una debilidad. Era el plan de trabajo.',
        'Sin esa columna, los números engañan. Un dos puesto porque hay estudios se ve igual que un dos puesto porque nadie supo qué decir. La guía dice que mostrar los supuestos y las dudas razonables **aumenta la confianza** en el resultado [1]. Es justo lo contrario de lo que temía Olmedo.',
        'Ten cuidado con un truco muy humano. Cuando no se sabe, dan ganas de poner un uno, porque no se ha visto ningún caso. Pero «no lo hemos visto» y «no pasa» son frases distintas. Un producto que no existe no ha tenido quejas, claro. Si la duda es grande y el daño es serio, sube el número y escribe por qué.',
      ],
    },
    {
      titulo: 'El viernes de los moldes',
      parrafos: [
        'El viernes a las nueve, Olmedo llamó al proveedor. No para firmar. Le pidió el mismo frasco, con un cierre a prueba de niños y con una bomba que no se pueda destornillar. Una revisión de intoxicaciones con gotas de esta misma familia pide justo eso para los descongestionantes: envases que un niño no pueda abrir [8]. El proveedor tenía el cierre en su catálogo. El cambio atrasó el proyecto dos semanas.',
        'El equipo volvió a la primera fila. Con el cierre nuevo, la gravedad siguió en cuatro, porque el contenido es el mismo. La probabilidad bajó de tres a dos. Cuatro por dos da ocho. Al lado escribieron **provisional**, hasta que haya un ensayo del cierre con el frasco real.',
        'Para la congestión de rebote no servía ninguna tapa. La medida fue otra: un envase pequeño y un aviso visible con el máximo de días. El número de días lo fijará el área médica, con la información autorizada del producto.',
        'La contaminación se fue a un estudio más completo del agua, el llenado y el conservante. El análisis preliminar no la resolvió. Hizo su trabajo: la puso en la lista antes de que hubiera una planta que contaminar.',
        'Al documento le pusieron fecha de vencimiento. Se revisa cuando lleguen los primeros frascos de prueba, porque una lista temprana envejece rápido. Olmedo guardó el plano viejo en su oficina. La tapa tiene un círculo rojo y una nota con letra de Yesenia: «cuatro segundos».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'Las cuatro partes del análisis, con el mismo peligro',
      alt: 'Las cuatro partes del análisis preliminar aplicadas al niño que se bebe el frasco: si puede pasar, cuánto daño haría, qué lugar ocupa y qué se hace.',
      origen: 'Un niño abre el frasco y se lo bebe',
      nodos: [
        { icono: 'Eye', titulo: '¿Puede pasar?', efecto: 'Probabilidad 3', texto: 'Ya pasó con productos parecidos. La tapa del plano no lo impide.', tono: 'alerta' },
        { icono: 'AlertTriangle', titulo: '¿Qué daño haría?', efecto: 'Gravedad 4', texto: 'Hay casos con pérdida de conciencia y cuidados intensivos.', tono: 'alto' },
        { icono: 'BarChart3', titulo: '¿Dónde queda?', efecto: '4 × 3 = 12', texto: 'Empata en el primer lugar. Va adelante por su gravedad.', tono: 'alto' },
        { icono: 'Wrench', titulo: '¿Qué se hace ya?', efecto: 'Cambiar la tapa', texto: 'Cierre a prueba de niños, antes de fabricar los moldes.', tono: 'bien' },
      ],
      resultado: 'Una decisión de diseño tomada en el plano, con una prueba pendiente.',
      nota: 'Los puntajes son un ejemplo inventado.',
      fuente: 'elaboración propia a partir de ICH Q9, Anexo I [1].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'La escala que escribió el equipo',
      alt: 'Escala de ejemplo del uno al cuatro para gravedad y probabilidad, con una frase que define cada número.',
      columnas: ['Número', 'Gravedad', 'Probabilidad'],
      filas: [
        ['1', 'Molestia que pasa sola', 'No se conoce ningún caso y algo lo impide'],
        ['2', 'Molestia que necesita consulta', 'Casos aislados en productos parecidos'],
        ['3', 'Daño que necesita tratamiento', 'Ya pasó en productos parecidos y nada lo impide'],
        ['4', 'Puede poner la vida en peligro', 'Pasa con frecuencia en productos parecidos'],
      ],
      nota: 'Es un ejemplo. Cada empresa define su escala y la escribe antes de puntuar. Aquí, 12 o más es alto, de 6 a 9 es medio y hasta 4 es bajo.',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'El análisis preliminar completo',
      alt: 'Tabla de ejemplo con ocho peligros de un aerosol nasal, su gravedad, su probabilidad, el puntaje y lo que el equipo todavía no sabe.',
      columnas: ['Peligro', 'Gravedad', 'Probabilidad', 'Puntaje', 'Qué no sabemos y cómo lo averiguamos'],
      filas: [
        ['Un niño se bebe el frasco', '4', '3', '**12**', 'Si el cierre nuevo resiste. Ensayo con el frasco real'],
        ['Se usa muchos días y la nariz se tapa más', '3', '4', '**12**', 'Si la gente entiende el aviso. Prueba con usuarios'],
        ['Cada disparo saca una dosis distinta', '3', '3', '**9**', 'Cuánto sale. Medir 10 disparos en 30 frascos'],
        ['El producto sale contaminado de la planta', '4', '2', '**8**', 'Si el conservante alcanza. Estudio más detallado'],
        ['El plástico suelta sustancias', '3', '2', '**6**', 'Qué pasa a los seis meses. Estudio de estabilidad'],
        ['Se confunde con gotas para los ojos', '3', '2', '**6**', 'Si los envases se parecen. Compararlos en el estante'],
        ['Varias personas comparten la punta', '2', '3', '**6**', 'Qué tanto se comparte en casa. Preguntar en farmacias'],
        ['El líquido irrita la nariz', '2', '2', '**4**', 'Con qué frecuencia. Ensayos del producto'],
      ],
      nota: 'Las dos filas con gravedad 4 pasan a un estudio más completo, sin importar el puntaje. Es una regla de esta empresa.',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: '«No lo hemos visto» no es «no pasa»',
      texto: 'Un producto que no existe no tiene quejas. Si no sabes, no pongas un uno por costumbre. Escribe la duda y el estudio que la va a contestar.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿En cuál de estas situaciones encaja mejor un análisis preliminar de peligros?',
      opciones: [
        { texto: 'Una línea de jarabes que lleva doce años y tiene miles de registros.', correcta: false, retro: 'Con tanta información puedes usar un método más detallado, como el AMEF.' },
        { texto: 'Un parche que está en diseño y aún no tiene equipo ni proceso.', correcta: true, retro: 'Hay pocos detalles y muchas decisiones por tomar. Es el momento en que una lista temprana cambia el diseño.' },
        { texto: 'Una queja de ayer por un frasco que llegó sin etiqueta.', correcta: false, retro: 'Eso ya pasó. Necesita una investigación, y un árbol de fallas puede ayudar más.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Dos peligros empatan en 6. Uno tiene gravedad 3 y probabilidad 2. El otro, gravedad 2 y probabilidad 3. Con la regla de este equipo, ¿cuál va primero?',
      opciones: [
        { texto: 'El de gravedad 3, porque en un empate manda el daño.', correcta: true, retro: 'Así lo acordó el equipo antes de puntuar. Es una regla propia, y por eso debe quedar escrita.' },
        { texto: 'El de probabilidad 3, porque va a pasar más veces.', correcta: false, retro: 'Otra empresa podría decidirlo así. Este equipo escogió la gravedad, y las reglas no se cambian al ver el resultado.' },
        { texto: 'Cualquiera de los dos, porque el número es el mismo.', correcta: false, retro: 'El mismo número puede esconder riesgos distintos. Por eso hace falta una regla de desempate.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'De la idea al registro', texto: 'Un producto nuevo tiene que demostrar calidad, seguridad y eficacia. En este curso ves qué pide el trámite en Colombia.', boton: 'Ver el curso de registro sanitario', ruta: '/curso-de-registro-sanitario-de-medicamentos-ante-el-invima' },
    { titulo: '¿Qué daños causan los medicamentos?', texto: 'Los reportes de otros productos alimentan tu lista de peligros. Mide cuánto sabes de farmacovigilancia.', boton: 'Hacer el examen de farmacovigilancia', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'Una fila completa, paso por paso',
    enunciado: 'El equipo de Galapa va a llenar la fila de la dosis. Preocupa que cada disparo entregue una cantidad distinta. No hay frascos de prueba todavía. Los puntajes son inventados.',
    pasos: [
      { titulo: 'Escribir la situación', accion: 'No escriben «bomba mala». Escriben: «Cada disparo saca una cantidad distinta y la persona recibe de más o de menos».', porque: 'Así se ve a quién le pasa y qué le pasa. Con «bomba mala» nadie sabría qué puntuar.' },
      { titulo: 'Buscar experiencia', accion: 'El proveedor de la bomba tiene datos con agua. El producto es más espeso que el agua.', porque: 'Es un dato útil y a la vez incompleto. Las dos cosas se anotan.' },
      { titulo: 'Puntuar la gravedad', accion: 'Con dosis de más podría haber un daño que necesite tratamiento. Le ponen 3.', porque: 'Se puntúa el daño posible, sin mirar todavía si es frecuente.' },
      { titulo: 'Puntuar la probabilidad', accion: 'Ya ha pasado con productos parecidos y nada en el diseño lo impide. Le ponen 3. Entonces 3 × 3 = 9.', porque: 'La definición escrita decide el número. No lo decide quien habla más duro.' },
      { titulo: 'Escribir el vacío', accion: 'Anotan que no se sabe cuánto sale con este líquido. Estudio: medir 10 disparos en 30 frascos. Son 300 mediciones.', porque: 'El tamaño del estudio también es una decisión del equipo, y debe poder explicarse.' },
      { titulo: 'Tomar una medida temprana', accion: 'Piden dos modelos de bomba para la prueba, en lugar de uno.', porque: 'Si el primero falla, el proyecto no arranca de cero.' },
    ],
    conclusion: 'La fila terminó con un nueve, una duda y una fecha. El nueve puede cambiar en abril, y está bien que cambie. La duda escrita es lo que hace que alguien vaya a medir.',
  },
  practica: {
    titulo: 'La crema en sobre', objetivo: 4,
    enunciado: 'Tu laboratorio quiere vender una crema para quemaduras leves en sobres de una sola dosis. Hay un dibujo y nada más. Usa la escala de la clase, del 1 al 4. Tu equipo propone tres peligros: que el sobre no se pueda abrir con las manos mojadas, que la crema llegue contaminada y que alguien se la trague creyendo que es comida.',
    preguntas: [
      'Ponle gravedad y probabilidad a cada peligro, y explica cada número en una frase.',
      'Calcula los tres puntajes y ordénalos.',
      'Escribe qué no sabes de cada uno y cómo lo averiguarías.',
    ],
    pistas: [
      'La crema va sobre piel quemada. Piensa qué haría ahí una bacteria.',
      'Para la probabilidad, busca sobres parecidos: champú, salsas, geles.',
      'No hay una única respuesta. Lo que se revisa es la razón que escribes.',
    ],
    solucion: [
      '**Contaminación:** gravedad 4, porque la piel quemada no protege. Probabilidad 2, si hay casos aislados en cremas. Puntaje: 4 × 2 = 8.',
      '**Sobre que no abre:** gravedad 1, porque retrasa la curación y puede usarse otra cosa. Probabilidad 4, porque pasa con muchos sobres. Puntaje: 1 × 4 = 4.',
      '**Tragarse la crema:** gravedad 2 o 3, según los ingredientes. Probabilidad 2, porque se parece a un sobre de salsa. Puntaje: entre 4 y 6.',
      'Orden: contaminación, confusión y apertura. Con la regla de la clase, la contaminación además pasa a un estudio detallado, por su gravedad 4.',
      'Falta saber si la crema necesita ser estéril, cuánta fuerza pide el sobre con manos mojadas y qué ingredientes serían peligrosos al tragarlos. Cada duda lleva un responsable y una fecha.',
      'Si tus números son otros y tus razones están escritas, también está bien.',
    ],
  },
  caso: {
    titulo: 'Un uno muy conveniente', objetivo: 4,
    contexto: 'Estás en el análisis preliminar de unas gotas para el oído. Un compañero propone probabilidad 1 para «el gotero se rompe y suelta un pedazo». Su razón: «No tenemos ni una queja». El producto todavía no se vende. Con gravedad 4, el puntaje sería 4 y quedaría de último en la lista.',
    pregunta: '¿Qué propones?',
    opciones: [
      { texto: 'Aceptar el 1, porque no hay ningún dato que muestre lo contrario.', correcta: false, retro: 'Un producto que no se vende no puede tener quejas. La falta de datos no demuestra que el gotero sea seguro.' },
      { texto: 'Poner un 4 en todo lo que no se conozca, para quedar cubiertos.', correcta: false, retro: 'Si todo sube al máximo, la lista deja de ordenar. La duda se escribe y se estima con razones, no por miedo.' },
      { texto: 'Dejar la casilla vacía hasta que el producto lleve un año en el mercado.', correcta: false, retro: 'Sería tarde. El análisis sirve para actuar antes, y el gotero se puede probar hoy.' },
      { texto: 'Buscar casos de goteros parecidos, estimar con eso y anotar qué ensayo falta.', correcta: true, retro: 'Usa la experiencia que existe y deja visible lo que falta. Además, con gravedad 4 pasaría a un estudio más detallado.' },
    ],
  },
  errores: [
    { error: 'Esperar al primer lote para empezar a hablar de peligros.', correccion: 'Empieza con el plano y con productos parecidos. Es cuando un cambio cuesta menos.' },
    { error: 'Usar una escala del uno al diez sin tener datos.', correccion: 'Una escala corta y bien definida se discute mejor. La precisión falsa no ayuda.' },
    { error: 'Poner probabilidad uno porque no hay quejas.', correccion: 'Pregunta si el producto ya se vende. Si no, escribe la duda y busca experiencia ajena.' },
    { error: 'Tratar el análisis preliminar como el análisis final.', correccion: 'Ponle fecha de revisión y pasa los peligros serios a un método más detallado [1].' },
    { error: 'Ordenar solo por el puntaje.', correccion: 'Mira también la gravedad. Un peligro capaz de matar no puede quedar escondido en la mitad de la tabla.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué se llama «preliminar»?', respuesta: 'Porque se hace temprano, con poca información, y casi siempre prepara estudios más completos.' },
    { objetivo: 2, pregunta: 'Tu producto es nuevo. Nombra tres lugares donde buscar experiencia.', respuesta: 'Casos publicados, quejas de productos parecidos y personas que los dispensan o los usan. También sirven las alertas y los prospectos.' },
    { objetivo: 3, pregunta: 'Gravedad 4 y probabilidad 2. ¿Cuál es el puntaje y qué dice la regla de este equipo?', respuesta: 'Ocho. Aunque no sea el más alto, la gravedad 4 lo manda a un estudio más completo.' },
    { objetivo: 4, pregunta: '¿Qué debe acompañar a cada «no sabemos»?', respuesta: 'El estudio que lo contesta, quién lo hace y cuándo.' },
    { objetivo: 3, pregunta: 'Con el cierre nuevo, ¿por qué la gravedad siguió en 4?', respuesta: 'Porque el contenido del frasco es el mismo. El cierre cambia qué tan fácil es abrirlo, no el daño que causa beberlo.' },
  ],
  resumen: [
    'El **PHA** se hace al comienzo, con experiencia previa y pocos detalles [1].',
    'La experiencia de productos parecidos **orienta, pero no reemplaza** la prueba propia.',
    'Cada peligro lleva gravedad, probabilidad, orden y una medida. La escala y los cortes los decide la empresa.',
    'La columna **«qué no sabemos»** convierte la duda en un plan de trabajo.',
    'Es una foto temprana. Se revisa cuando llegan los primeros datos.',
  ],
  referencias: [
    Q9('Secciones 4.3 y 5.3 y Anexo I, I.7'),
    TRS981('Sección 4.3'),
    HFAIEDH,
    PAKSU,
    DOLAN,
    STINSON,
    AYDIN,
    MENSHAWEY,
  ],
  keywords: [
    'análisis preliminar de peligros', 'PHA farmacéutico', 'riesgos en desarrollo de medicamentos', 'ICH Q9 PHA',
    'gravedad y probabilidad', 'aerosol nasal riesgos', 'cierre a prueba de niños', 'vacíos de conocimiento en calidad',
  ],
};
