/**
 * Clase 30. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1), Decreto 335 de 2022, Roth 2018 y Suleman 2022.
 * Leído en lo que se cita: Resolución 1229 de 2013, arts. 9, 11 y 17.
 * Solo resumen: Pototskaia 2026 (diez cartas de la FDA, no del INVIMA).
 *
 * invima.gov.co no abrió: las guías con las que el INVIMA analiza el riesgo de los hallazgos
 * (art. 6, par. 1 del Decreto 335) no se leyeron, y la clase le pide al lector bajarlas de allí.
 * La lista de antecedentes sale de ICH Q9, anexo II.1; no es un listado del INVIMA.
 *
 * El caso de Santander de Quilichao, sus personas y sus cifras son inventados.
 */
import { ROTH, R1229, Q9, D335, SULEMAN, POTOTSKAIA } from './fuentes.mjs';

export default {
  titulo: 'El enfoque de riesgo en la inspección y vigilancia del INVIMA',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida a esta clase del Curso de Gestión de Riesgos en la Calidad Farmacéutica. En la primera unidad viste que el INVIMA vigila con enfoque de riesgo. Hoy damos el paso que sigue: qué puede hacer tu empresa con ese dato antes, durante y después de una visita. Vas a ponerte por un rato en la silla de quien inspecciona. Desde ahí tu planta se ve distinta.' },
  objetivo: 'El objetivo de esta clase es que uses el enfoque de riesgo de la autoridad a favor de tu planta: que conozcas tus antecedentes, te autoevalúes con honestidad y respondas un hallazgo con acciones, sin discutir la norma.',
  gancho: {
    titulo: 'Si solo pudieras visitar una',
    texto: 'Griselda es jefe de aseguramiento de calidad en una planta de tabletas de Santander de Quilichao, Cauca. Un domingo, en la mesa de la cocina, hace un ejercicio raro. Escribe los nombres de cinco plantas de la región, la suya entre ellas. Luego se pregunta: «Si yo trabajara en el INVIMA y este mes solo pudiera visitar una, ¿cuál escogería?». Piensa un rato. Subraya la suya. Y ahí deja de tomarse el café.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/instituciones.webp', ancho: 1000, alto: 667,
      alt: 'Una mujer de pie señala una pantalla con gráficos mientras cinco personas la escuchan alrededor de una mesa con computadores.',
      pie: 'Una visita empieza mucho antes de que alguien toque la puerta: empieza cuando se decide a dónde ir.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/riesgo-y-reparto-de-recursos-de-una-autoridad.webp', ancho: 778, alto: 278,
      alt: 'Esquema en inglés. A la izquierda, tres cajas azules con las características del país, del mercado de productos médicos y del entorno regulatorio. Sus flechas llegan a análisis de riesgo, que da vueltas con gestión del riesgo y reparto de recursos, y termina en impacto.',
      pie: 'Así propone un grupo de reguladores y expertos que una autoridad reparta su gente y su plata. Primero analiza el riesgo, después asigna recursos y luego vuelve a mirar. Es una propuesta internacional, no el procedimiento del INVIMA [3].',
      credito: { fuente: 'Roth L, Bempong D, Babigumira JB, et al. Global Health. 2018;14:102, figura 3', url: 'https://doi.org/10.1186/s12992-018-0421-2', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/purificacion-de-agua-de-un-laboratorio-en-etiopia.webp', ancho: 704, alto: 464,
      alt: 'Fotos unidas por flechas: una llave de agua, un destilador de vidrio, un tanque blanco, un equipo de purificación, un filtro pequeño y un frasco oscuro. La última flecha lleva a un círculo que dice análisis.',
      pie: 'El camino del agua en un laboratorio de control de medicamentos de Etiopía, desde la llave hasta el análisis. Cada paso está ahí porque el equipo encontró un riesgo que ese paso reduce [5].',
      credito: { fuente: 'Suleman S, Belew S, Kebebe D, et al. Int J Anal Chem. 2022;2022:2062406, figura 3', url: 'https://doi.org/10.1155/2022/2062406', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si alguien leyera los últimos tres años de tu empresa sin conocerte, ¿qué historia encontraría?',
      respuesta: 'Piensa en quejas, retiros, visitas anteriores y cambios de equipo o de personal. Esa historia existe aunque nadie la haya escrito junta. Hoy vas a escribirla.',
    },
    {
      pregunta: 'Te encuentran un incumplimiento y estás convencida de que el riesgo es bajo. ¿Qué harías primero: explicar o corregir?',
      respuesta: 'Guarda tu respuesta. En la sección del hallazgo verás qué sirve de cada una y cuál no puede reemplazar a la otra.',
    },
  ],
  objetivos: [
    'Describir por qué una autoridad sanitaria reparte sus visitas según el riesgo.',
    'Construir la historia de riesgo de tu planta con datos que ya tienes.',
    'Usar la autoevaluación y la gestión de riesgos para preparar una visita sin maquillaje.',
    'Responder un hallazgo con análisis, acciones y pruebas dentro de los plazos.',
  ],
  conceptos: [
    { icono: 'Archive', termino: 'Antecedentes', definicion: 'La historia de tu establecimiento que la autoridad investiga al preparar una inspección [1].' },
    { icono: 'ClipboardCheck', termino: 'Autoevaluación', definicion: 'La guía de inspección diligenciada por tu propia empresa. Se entrega con la solicitud de certificación [2].' },
    { icono: 'FileText', termino: 'Expediente maestro de sitio', definicion: 'El documento que describe la planta, sus áreas y lo que fabrica. También acompaña la solicitud cuando se trata de medicamentos [2]. Se conoce por sus siglas en inglés, SMF.' },
    { icono: 'Scale', termino: 'Análisis del riesgo de los hallazgos', definicion: 'El paso con el que el INVIMA pasa de una lista de incumplimientos a un concepto. Lo hace con guías que el propio Instituto expide [2].' },
  ],
  mapa: {
    centro: 'El riesgo visto por quien inspecciona',
    ramas: [
      { titulo: 'Antes', icono: 'Search', nodos: ['Escribir tus antecedentes', 'Autoevaluarte en serio', 'Actualizar el expediente'] },
      { titulo: 'Durante', icono: 'Eye', nodos: ['Mostrar cómo cumples', 'Decir lo que falta', 'Aclarar con datos'] },
      { titulo: 'Después', icono: 'CalendarClock', nodos: ['Ordenar por riesgo', 'Corregir y probar', 'Pedir la verificación'] },
      { titulo: 'Lo que no se hace', icono: 'XCircle', nodos: ['Discutir la norma con puntajes', 'Prometer sin prueba', 'Dejar pasar el plazo'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un inspector también tiene agenda',
      parrafos: [
        'Imagina que cuidas de noche un edificio de veinte pisos y solo tienes una linterna. Puedes recorrerlo todo a la carrera y no ver nada. O puedes pensar: la puerta del sótano no cierra bien, en el piso ocho hubo un robo, en el doce están pintando. Empiezas por ahí. Nadie diría que persigues al piso ocho.',
        'Con las autoridades sanitarias pasa lo mismo. Un grupo de reguladores, universidades y la Organización Mundial de la Salud lo escribió sin adornos: la gente y el dinero de una autoridad **no deberían repartirse por igual** entre todos los productos y procesos. Deben ir a donde está el riesgo [3].',
        'El mismo trabajo cuenta lo que hace Australia al escoger qué medicamentos analizar en su laboratorio. La categoría de riesgo de un producto sube si hubo malas prácticas de manufactura, pruebas fallidas o reportes de eventos adversos [3]. La historia de cada quien pesa.',
        'En Colombia, la Resolución 1229 de 2013 le da al INVIMA una tarea parecida: armar sus modelos de vigilancia con análisis de riesgo. Y divide la inspección en tres etapas. Primero la **preparación**, que incluye investigar los antecedentes. Luego la visita en el sitio, donde pueden tomar muestras. Al final, la evaluación y el concepto [1].',
        'Griselda se quedó con esa primera etapa. Cuando alguien cruza la portería, ya leyó algo sobre ti.',
      ],
    },
    {
      titulo: 'La carpeta que nadie había juntado',
      parrafos: [
        '¿Qué leería? Griselda no tenía cómo saber qué usa exactamente el INVIMA. No conocía su lista y no se la quiso inventar. Pero la guía internacional trae una que sirve de espejo: los factores para decidir **cada cuánto y con qué profundidad** auditar un sitio [4].',
        'Ahí están el historial de cumplimiento, los resultados de visitas anteriores y los defectos de calidad, como los retiros. También la complejidad de la planta y del producto, y para qué se usa ese medicamento. Y uno que se olvida: los **cambios grandes** de edificio, equipos, procesos o personal clave [4].',
        'El lunes abrió una hoja con esos renglones y salió a llenarlos. Tardó cuatro días, porque cada dato vivía en una oficina distinta. Las quejas las tenía servicio al cliente. Los cambios de equipo, mantenimiento. La renuncia de la directora técnica, recursos humanos.',
        'Cuando los puso en la misma página, la historia se contó sola. En dieciocho meses habían ampliado la zona de pesaje, estrenado un equipo de extracción de polvo y cambiado de directora técnica. En ese mismo tiempo, las quejas por tabletas con manchas pasaron de dos a nueve. Son números inventados para esta clase. Pero cualquiera que leyera esa página haría la misma pregunta: ¿qué pasa en el pesaje?',
        'Arcadio, el gerente, la leyó y dijo: «Esto parece escrito por alguien que no nos quiere». Griselda le contestó que lo había escrito ella. Y que prefería encontrarlo ella primero.',
      ],
    },
    {
      titulo: 'Diligenciar la guía sin maquillaje',
      parrafos: [
        'La certificación de la planta se vencía ese año. Para renovarla, el Decreto 335 de 2022 pide entregar la **autoevaluación** con la guía de inspección diligenciada, y el expediente maestro del sitio. El INVIMA programa la visita y la empresa puede pedir aplazamiento **una sola vez** [2].',
        'El decreto agrega una frase que conviene leer despacio. Al diligenciar esa guía, dice, el establecimiento ya se encuentra listo para recibir la visita [2]. O sea que llenarla en una tarde, marcando «sí» en todo, equivale a decir «estoy lista» sin haber mirado.',
        'La gestión de riesgos ayuda aquí de una forma muy concreta. No sirve para saltarse una pregunta de la guía. Sirve para explicar **cómo** resolviste cada una y por qué así.',
        'Un laboratorio universitario de Jimma, en Etiopía, lo hizo con algo tan sencillo como el agua. Un solo purificador no alcanzaba la calidad que necesitaban. Buscaron los riesgos uno por uno y armaron una cadena: destilador, purificador y filtro. Después midieron durante un año. Y el equipo de la Organización Mundial de la Salud que inspeccionó el laboratorio reconoció esa manera de diseñarlo [5].',
        'Griselda hizo eso con el pesaje. En la guía marcó «no cumple» en un punto: la presión del cuarto se invertía cuando abrían dos puertas a la vez, y el polvo podía salir al pasillo. Junto a la respuesta puso los datos, lo que ya habían hecho y lo que faltaba. Arcadio preguntó si era buena idea entregar un «no». Ella dijo que el inspector iba a abrir esas dos puertas.',
      ],
    },
    {
      titulo: 'Un hallazgo no se discute con una matriz',
      parrafos: [
        'La visita llegó. El inspector abrió las dos puertas. El punto quedó en el acta, junto con otros tres, y el concepto fue **cumple condicionado**.',
        'Esa noche Arcadio llegó con una idea. «Hagamos una matriz, demostramos que el riesgo es bajo y pedimos que lo quiten». Es una tentación conocida. Y es un mal camino, porque la gestión de riesgos **no quita la obligación de cumplir** [4]. Si el requisito existe, un puntaje bajo no lo borra.',
        '¿Entonces el análisis no sirve después de la visita? Sirve, y mucho, para tres cosas. Ordena los hallazgos y dice por dónde empezar. Mira hacia atrás y busca qué lotes pudieron afectarse. Y ayuda a escoger una corrección que ataque la causa. Si el acta tiene un dato equivocado, eso sí se aclara, con el registro en la mano. Aclarar un hecho y discutir la norma son conversaciones distintas.',
        'Además, el reloj ya corría. Desde la fecha del acta hay un máximo de **tres meses** para pedir la verificación de lo pendiente. El INVIMA tiene luego hasta dos meses para dar el concepto definitivo. Si la empresa deja pasar el plazo sin pedirla, el concepto que llega es **no cumple** [2].',
        'Un detalle que Griselda anotó en rojo: antes de los tres meses hay que **pedir** la verificación. Conviene llegar a esa fecha con el arreglo hecho y probado, no recién empezado. Contó hacia atrás y se puso su propia meta en la semana diez.',
      ],
    },
    {
      titulo: 'La puerta que ya no se abre',
      parrafos: [
        'En las primeras semanas arreglaron las puertas con un letrero: «No abrir al mismo tiempo». Griselda lo dejó un día. Al siguiente se sentó en el pasillo con una libreta y contó. En dos horas, las puertas se abrieron juntas seis veces.',
        'Una revisión de 2026 leyó diez cartas de advertencia recientes de la FDA, la autoridad de Estados Unidos, sobre control de la contaminación. En ocho de las diez se reprochaba la **eficacia** de las investigaciones o de las acciones correctivas. La autora concluye que el interés ya no está en que el procedimiento exista, sino en que funcione [6]. Son diez cartas de otro país, así que tómalo como una pista. Pero el letrero del pasillo era justo eso: existía.',
        'Pusieron un enclavamiento. Es un mecanismo sencillo: mientras una puerta está abierta, la otra no abre. Midieron la presión durante treinta días, revisaron los lotes pesados en los meses malos y guardaron todo en una sola carpeta. En la semana diez pidieron la verificación, y en la visita el inspector intentó abrir las dos puertas. No pudo. El concepto fue **cumple**.',
        'La guía internacional dice que una buena gestión del riesgo puede dar más confianza a la autoridad, e incluso influir en cuánta supervisión directa recibe una empresa [4]. Dice «puede». No es un cupón de descuento ni una regla del INVIMA. Pero Griselda ya no quería que otro le contara qué pasaba en su pesaje.',
        'Un año después, otro domingo, Griselda repitió el ejercicio de las cinco plantas. Volvió a dudar. Pero esta vez tenía la página al día, y las quejas habían bajado de nueve a una. Subrayó otra. Y se terminó el café.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Escribe tu historia antes que otro',
      alt: 'Por cada factor de riesgo, la tabla dice dónde suele estar el dato y qué encontró Griselda en su planta.',
      columnas: ['Factor', 'Dónde buscar el dato', 'Lo que encontró Griselda'],
      filas: [
        ['Visitas anteriores', 'Actas y respuestas', 'Dos hallazgos menores, cerrados'],
        ['Defectos de calidad', 'Quejas, desviaciones y retiros', 'Quejas por manchas: de 2 a 9'],
        ['Cambios grandes', 'Control de cambios y mantenimiento', 'Pesaje ampliado y extracción nueva'],
        ['Personal clave', 'Recursos humanos', 'Cambio de directora técnica'],
        ['Complejidad y uso del producto', 'Registro sanitario y expediente maestro', 'Tabletas de uso crónico, once productos'],
      ],
      nota: 'Es un ejemplo con datos inventados. Los factores vienen de una guía internacional. El INVIMA puede usar otros.',
      fuente: 'elaboración propia a partir de ICH Q9, anexo II.1 [4].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'Tres meses que se van rápido',
      alt: 'Desde el acta de visita: ordenar los hallazgos en la semana uno, corregir hasta la seis, probar hasta la diez, pedir la verificación antes de los tres meses y recibir el concepto en máximo dos meses más.',
      hitos: [
        { cuando: 'Día 0', titulo: 'Acta de visita', texto: 'Concepto cumple condicionado. Empieza a contar el plazo.', tono: 'alerta' },
        { cuando: 'Semana 1', titulo: 'Ordenar y mirar atrás', texto: 'Qué va primero y qué lotes pudieron afectarse.', tono: 'normal' },
        { cuando: 'Semanas 2 a 6', titulo: 'Corregir la causa', texto: 'Con responsable y presupuesto.', tono: 'normal' },
        { cuando: 'Semanas 6 a 10', titulo: 'Probar que sirve', texto: 'Treinta días de datos con el arreglo puesto.', tono: 'normal' },
        { cuando: 'Antes de 3 meses', titulo: 'Pedir la verificación', texto: 'Es un máximo legal. Si no se pide, llega un no cumple.', tono: 'alto' },
        { cuando: 'Hasta 2 meses más', titulo: 'Concepto definitivo', texto: 'Con documentos o con otra visita.', tono: 'bien' },
      ],
      nota: 'Los tres y los dos meses vienen del decreto. Las semanas son la meta interna de Griselda.',
      fuente: 'Decreto 335 de 2022, artículo 6 [2].',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Te dejaron un hallazgo: ¿qué haces?',
      alt: 'Primero se revisa si el dato del acta es correcto, luego si hay producto en riesgo y por último si el arreglo depende de la atención de alguien.',
      preguntas: [
        { pregunta: '¿El hecho que describe el acta es correcto?', respuestas: [
          { cuando: 'No', hacer: 'Aclara con el registro en la mano. Habla del hecho, no de la norma.', tono: 'normal' },
          { cuando: 'Sí', hacer: 'Acéptalo y sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Pudo afectar producto que ya se fabricó o se vendió?', respuestas: [
          { cuando: 'Sí o no sé', hacer: 'Eso va primero: identifica los lotes y decide sobre ellos hoy.', tono: 'alto' },
          { cuando: 'No, y puedo mostrarlo', hacer: 'Guarda la prueba y pasa a la causa.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿El arreglo depende de que alguien se acuerde?', respuestas: [
          { cuando: 'Sí', hacer: 'Busca un cambio en el equipo o en el sitio. El letrero queda como apoyo.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Mide si funciona y pide la verificación a tiempo.', tono: 'bien' },
        ] },
      ],
      nota: 'Es una ruta de trabajo propuesta en esta clase, no un procedimiento oficial.',
      fuente: 'elaboración propia.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Baja la guía vigente',
      texto: 'Las guías con las que el INVIMA analiza el riesgo de los hallazgos las publica el propio Instituto. Aquí no te resumimos su contenido porque no pudimos abrirlas. Descárgalas de su página oficial antes de preparar una visita y revisa la versión.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Vas a escribir los antecedentes de tu planta. ¿Qué dato no debería faltar?',
      opciones: [
        { texto: 'La misión y la visión de la empresa.', correcta: false, retro: 'Explica quién quieres ser. No dice nada de lo que ha pasado en los últimos dieciocho meses.' },
        { texto: 'Los cambios de equipos y de personal clave.', correcta: true, retro: 'Sí. Es uno de los factores que nombra la guía internacional, y suele estar repartido entre varias oficinas.' },
        { texto: 'Los premios de calidad que ha ganado la planta.', correcta: false, retro: 'Puede alegrar la carta de presentación. Para el riesgo importa más saber qué falló y qué cambió.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Hoy hace once semanas del acta. El arreglo está instalado y tienes treinta días de datos buenos. ¿Qué sigue?',
      opciones: [
        { texto: 'Esperar a que el INVIMA llame.', correcta: false, retro: 'Quien pide la verificación es la empresa. Si se pasan los tres meses sin pedirla, el concepto será no cumple.' },
        { texto: 'Pedir una prórroga para reunir más datos.', correcta: false, retro: 'El decreto habla de un plazo máximo. Ya tienes el arreglo y la prueba, así que esperar solo agrega riesgo.' },
        { texto: 'Pedir la verificación ya, con las pruebas.', correcta: true, retro: 'Eso es. Quedan pocos días y el expediente está listo. A partir de tu solicitud corren los dos meses del INVIMA.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Practica la mirada de quien audita', texto: 'Si quieres aprender a revisar tu propia planta con método, el curso de auditoría te lleva paso a paso.', boton: 'Ver el curso de auditoría', ruta: '/curso-de-auditoria-de-calidad-farmaceutica' },
    { titulo: 'Convierte un hallazgo en una acción que dure', texto: 'El curso de desviaciones y CAPA profundiza en causas, acciones y pruebas de eficacia.', boton: 'Ver el curso de CAPA', ruta: '/curso-de-gestion-de-desviaciones-y-capa' },
  ],
  ejemploResuelto: {
    titulo: 'Cuatro hallazgos y una sola semana para empezar',
    enunciado: 'El acta de Griselda trae cuatro puntos: la presión invertida en el pesaje, dos etiquetas de equipo ilegibles, una capacitación sin firma y un registro de limpieza llenado al día siguiente. Arcadio pregunta por dónde empiezan. Los datos son inventados.',
    pasos: [
      { titulo: 'Buscar producto en riesgo', accion: 'Revisa qué se pesó en los meses en que la presión se invertía y si hubo otro producto en el pasillo.', porque: 'Es el único de los cuatro que pudo llevar polvo de un medicamento a otro. El paciente va antes que el orden del acta.' },
      { titulo: 'Mirar qué dice cada hallazgo del sistema', accion: 'Separa el registro llenado al día siguiente. Pregunta si es un caso o una costumbre.', porque: 'Parece pequeño, pero toca la confianza en los datos. Si es costumbre, afecta todo lo demás.' },
      { titulo: 'Resolver rápido lo sencillo', accion: 'Cambia las dos etiquetas y completa la capacitación esa misma semana, con la fecha real.', porque: 'Tienen riesgo bajo y arreglo inmediato. Cerrarlos libera al equipo. Riesgo bajo significa «después», no significa «nunca».' },
      { titulo: 'Escribir la respuesta', accion: 'Por cada punto anota: qué pasó, qué producto se revisó, cuál es la causa, qué cambió y qué dato muestra que sirve.', porque: 'Quien verifica necesita ver el arreglo funcionando. Una promesa con fecha futura no se puede verificar.' },
    ],
    conclusion: 'Los cuatro se corrigen, porque los cuatro son incumplimientos. El riesgo solo decidió el orden y cuánto esfuerzo llevó cada uno.',
  },
  practica: {
    titulo: 'La planta de los jarabes', objetivo: 3,
    enunciado: 'Una planta inventada de jarabes va a renovar su certificado. Al llenar la guía de inspección, el equipo encuentra que el sistema de agua no tiene la calificación al día, porque en marzo cambiaron una bomba. Los análisis del agua de los últimos seis meses están dentro de los límites. El jefe propone marcar «cumple» y agregar una evaluación que diga «riesgo bajo, porque todos los resultados son buenos».',
    preguntas: [
      '¿Qué marcarías en la guía y por qué?',
      '¿Para qué sí te sirven los seis meses de análisis?',
      'Escribe la explicación que acompañaría tu respuesta, en tres o cuatro frases.',
    ],
    pistas: [
      'Pregunta qué pide la norma y qué pasó en marzo.',
      'Un resultado bueno habla del agua de ayer. ¿Habla de la bomba?',
      'La explicación útil dice qué pasó, qué revisaste, qué falta y para cuándo.',
    ],
    solucion: [
      '**La guía:** se marca que ese punto no se cumple, porque la calificación no está al día. Una evaluación de riesgos no cambia ese hecho.',
      '**Los análisis:** sirven para decidir sobre los lotes fabricados desde marzo y para ordenar prioridades. Son una buena noticia, pero no reemplazan la calificación.',
      '**La explicación:** «En marzo se cambió la bomba sin repetir la calificación. Revisamos los análisis del agua y los lotes de los seis meses, todos conformes. La calificación empieza esta semana y termina antes de radicar la solicitud. Además, cambiamos el formato de mantenimiento para que un cambio de bomba avise a calidad».',
      'Mira el orden. Si puedes terminar la calificación **antes** de presentar la solicitud, espera y hazlo. El decreto parte de que ya estás lista cuando entregas la guía.',
    ],
  },
  caso: {
    titulo: 'La carta que quiere mandar Arcadio', objetivo: 4,
    contexto: 'Va la semana diez desde el acta. El enclavamiento funciona y hay treinta días de datos. Pero Arcadio redactó otra carta: «Nuestro equipo evaluó el hallazgo con una matriz validada y obtuvo riesgo bajo. Solicitamos retirarlo del acta». Te la pasa para que la firmes.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'La firmo, porque la autoridad usa el enfoque de riesgo y va a entender un puntaje bien calculado.', correcta: false, retro: 'El enfoque de riesgo le sirve al INVIMA para dar un concepto. No convierte un incumplimiento en cumplimiento porque tu matriz dé verde.' },
      { texto: 'Propongo no mandar nada y esperar la próxima renovación, ya que el arreglo está funcionando bien.', correcta: false, retro: 'El arreglo puede estar perfecto y aun así perderías el certificado. Si no pides la verificación a tiempo, el concepto será no cumple.' },
      { texto: 'La cambio por una solicitud de verificación que muestre el arreglo, sus datos y los lotes revisados.', correcta: true, retro: 'Pide lo que toca pedir y pone sobre la mesa lo que se puede comprobar. El análisis de riesgo va adentro, explicando por qué se arregló así.' },
      { texto: 'Pido un consultor que rehaga la matriz con una herramienta más avanzada antes de enviar la carta.', correcta: false, retro: 'Otra matriz no arregla el enfoque de la carta. Y con el plazo tan cerca, consume el tiempo que necesitas para radicar.' },
    ],
  },
  errores: [
    { error: 'Usar la gestión de riesgos para pedir que quiten un hallazgo.', correccion: 'Úsala para ordenar, buscar lotes afectados y elegir el arreglo. Cumplir sigue siendo obligatorio [4].' },
    { error: 'Marcar «sí» en toda la autoevaluación para que se vea bien.', correccion: 'El decreto entiende que quien la entrega ya está listo [2]. Si algo falta, resuélvelo antes de radicar o dilo con datos.' },
    { error: 'Pensar que los tres meses son para terminar el arreglo.', correccion: 'Son el máximo para pedir la verificación [2]. Deja tiempo para probar que el arreglo sirve.' },
    { error: 'Afirmar qué criterios usa el INVIMA sin haber abierto su guía.', correccion: 'Baja la versión vigente de la página oficial. Una lista internacional te orienta, pero no la reemplaza.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué una autoridad no visita a todos con la misma frecuencia?', respuesta: 'Porque su gente y su dinero son limitados. Repartirlos según el riesgo permite llegar primero a donde un problema haría más daño.' },
    { objetivo: 2, pregunta: 'Nombra tres datos que pondrías en la historia de riesgo de tu planta.', respuesta: 'Por ejemplo: resultados de visitas anteriores, quejas y retiros, y cambios grandes de equipos o de personal clave.' },
    { objetivo: 3, pregunta: '¿Para qué sirve la gestión de riesgos al llenar la autoevaluación?', respuesta: 'Para explicar cómo cumples cada requisito y por qué lo resolviste así. También para ordenar lo que falta. No sirve para saltarse una pregunta.' },
    { objetivo: 4, pregunta: '¿Qué pasa si tienes cumple condicionado y dejas pasar tres meses sin pedir la verificación?', respuesta: 'El INVIMA emite un concepto de no cumple, aunque el arreglo ya esté hecho.' },
    { objetivo: 4, pregunta: 'Tu acción correctiva es un letrero. ¿Qué harías para saber si alcanza?', respuesta: 'Observar y contar. Si la gente lo pasa por alto, busca un cambio en el equipo o en el sitio y vuelve a medir.' },
  ],
  resumen: [
    'Una autoridad reparte sus recursos **según el riesgo** [3]. En Colombia, preparar una inspección incluye investigar tus **antecedentes** [1].',
    'Junta tu historia en una página antes que otro. Mira sobre todo las quejas y los **cambios grandes**.',
    'La autoevaluación dice que estás listo [2]. La gestión de riesgos explica **cómo** cumples, no por qué no.',
    'Ante un hallazgo: revisa el producto, corrige la causa y **prueba** que sirve. No discutas la norma con puntajes.',
    'Con cumple condicionado tienes hasta **tres meses para pedir la verificación** [2].',
  ],
  referencias: [
    R1229('Artículos 9, 11 y 17'),
    D335('Artículos 3, 5 y 6'),
    ROTH,
    Q9('Sección 6 y Anexo II, apartados II.1 y II.2'),
    SULEMAN,
    POTOTSKAIA,
  ],
  keywords: [
    'INVIMA enfoque de riesgo', 'inspección INVIMA BPM', 'autoevaluación guía de inspección BPM', 'cumple condicionado INVIMA plazo',
    'Decreto 335 de 2022', 'cómo responder un hallazgo del INVIMA', 'Resolución 1229 de 2013 IVC', 'análisis de riesgo de hallazgos',
  ],
};
