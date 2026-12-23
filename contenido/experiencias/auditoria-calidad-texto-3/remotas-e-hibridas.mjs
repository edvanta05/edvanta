/**
 * Clase 19. Auditorías remotas e híbridas.
 *
 * Fuentes leídas: Decreto 335 de 2022, artículo 13 (visitas de certificación del INVIMA, presenciales,
 * virtuales o mixtas). Resolución 1160 de 2016, Anexo 1, numerales 14.4, 17.15 y 17.17.
 * Sasai 2024, Sara 2022 y Skurowski 2022, completos. Hunka 2024, solo el resumen de PubMed.
 * ISO 19011:2026 e ISO/IEC TS 17012:2024: solo lo visible en páginas públicas; sin numerales.
 * Ninguno de los estudios se hizo en una planta de medicamentos de uso corriente: Sasai es una
 * instalación de cultivo celular en Japón; Sara, máquinas de ordeño; Hunka, inspección de carne.
 * Práctica propia: el guion de cámara, el plan B y el reparto de horas.
 * Cuentas: lecturas correctas de letras de 4 mm, 70 % con buena definición y 15 % con baja.
 * Ejemplo resuelto: remoto 2 + 3 + 1 = 6 h; en sitio 1 + 2 + 1 = 4 h; total 10 h.
 * El caso de Fusagasugá es inventado.
 */
import * as F from './fuentes.mjs';

export default {
  titulo: 'Auditorías remotas e híbridas',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. Con esta clase cierras la tercera unidad, y la vas a cerrar sin salir de casa. Hoy auditamos por una pantalla. Vas a ver qué tan lejos llega una cámara, quién decide hacia dónde apunta y en qué momento conviene comprar el tiquete de bus.' },
  objetivo: 'El objetivo de esta clase es que puedas preparar una auditoría a distancia, dirigir la cámara sin perderte lo importante y decidir qué parte necesita que alguien vaya.',
  gancho: {
    titulo: 'La imagen se congeló en el peor lugar',
    texto: 'Edith audita desde su comedor en Fusagasugá. Al otro lado de la pantalla, a doce horas de carretera, un supervisor camina por una planta con el celular en la mano. Todo va bien. Recepción, pesaje, pasillo. «Y acá tenemos la cuarentena», dice él. La imagen se congela. Queda quieta en una esquina: un tambor detrás de la cinta amarilla y, en el tambor, un pedazo de etiqueta verde. En esa planta, verde quiere decir aprobado. ¿Qué hace un aprobado en cuarentena? La imagen vuelve. El supervisor ya va por otro corredor. «Se nos fue la señal, doctora. ¿Seguimos?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Cinco personas reunidas alrededor de una mesa miran una tableta.',
      pie: 'Al otro lado de la pantalla suele haber más personas de las que ves. Pregunta quiénes están en la sala.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/operario-con-gafas-de-asistencia-remota.webp', ancho: 707, alto: 637,
      alt: 'Una persona de espaldas lleva unas gafas con cámara y mira un equipo verde con luces, en una pared con tuberías.',
      pie: 'En Italia probaron estas gafas para dar ayuda a distancia con máquinas de ordeño. Quien está lejos ve lo que mira quien las lleva puestas. Con mucho ruido, las gafas dejaban de entender las órdenes de voz [6]. Una sala de compresores también suena duro: haz la prueba antes.',
      credito: { fuente: 'Sara G, Todde G, Caria M. Sci Rep. 2022;12:15729, figura 5', url: 'https://doi.org/10.1038/s41598-022-20154-2', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/codigos-que-la-camara-no-alcanza-a-leer.webp', ancho: 685, alto: 692,
      alt: 'Un mueble metálico con equipos de cómputo, visto con unas gafas con cámara. Dos círculos amplían los códigos cuadrados, que se ven pequeños y borrosos.',
      pie: 'Los códigos de este mueble de computadores están a tres o cuatro metros de la cámara. Tú sabes que son códigos, pero el programa no logra leerlos: cada cuadrito ocupa muy pocos puntos de la imagen [7]. Con la fecha de una etiqueta pasa lo mismo. Pide que se acerquen.',
      credito: { fuente: 'Skurowski P, Nurzyńska K, Pawlyta M, et al. Sensors (Basel). 2022;22(19):7230, figura 1', url: 'https://doi.org/10.3390/s22197230', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Se cayó la señal o alguien apartó el celular? ¿Qué puedes afirmar con lo que viste?',
      respuesta: 'Solo que la imagen se detuvo y que alcanzaste a ver algo verde. Lo demás es imaginación. La clase trata de cómo pasar de esa duda a un dato.',
    },
    {
      pregunta: 'Piensa en tu lugar de trabajo. ¿Qué cosa no podría entender alguien que solo lo viera por videollamada?',
      respuesta: 'Quizá un olor, el calor de una esquina o lo pegajoso de un piso. Guarda la respuesta: es la lista de lo que hay que ir a ver.',
    },
  ],
  objetivos: [
    'Explicar qué es una auditoría remota y una híbrida, y qué dice la norma colombiana de las visitas virtuales.',
    'Preparar una auditoría a distancia: documentos, prueba de señal y guion de cámara.',
    'Reconocer qué se alcanza a ver por una cámara y qué no.',
    'Repartir una auditoría entre lo remoto y lo presencial, con razones.',
  ],
  conceptos: [
    { icono: 'Monitor', termino: 'Auditoría remota', definicion: 'La que se hace desde un lugar distinto al de quien es auditado. También cubre lo que solo existe en línea, como un sistema de registros [1].' },
    { icono: 'Network', termino: 'Auditoría híbrida', definicion: 'La que combina las dos formas: una parte por pantalla y otra en el sitio. En el Decreto 335 de 2022 se habla de visitas mixtas [2].' },
    { icono: 'Route', termino: 'Guion de cámara', definicion: 'El orden de lugares y acciones que le pides a quien lleva la cámara. Lo escribes tú, con base en tu objetivo.' },
    { icono: 'RefreshCw', termino: 'Plan B', definicion: 'Lo que se hará si se cae la señal: otro número, otra hora, un video grabado o una visita.' },
  ],
  mapa: {
    centro: 'Auditar por una pantalla',
    ramas: [
      { titulo: 'Antes', icono: 'CalendarDays', nodos: ['Documentos con tiempo', 'Prueba de señal en cada área', 'Permiso para grabar'] },
      { titulo: 'Durante', icono: 'Scan', nodos: ['Tú diriges la cámara', 'Plano general y luego cerca', 'Leer en voz alta'] },
      { titulo: 'Lo que no se ve', icono: 'EyeOff', nodos: ['Olores y texturas', 'Letra pequeña', 'Lo que queda fuera del cuadro'] },
      { titulo: 'Híbrida', icono: 'GitBranch', nodos: ['Papeles a distancia', 'Lo delicado, en el sitio', 'Escribir qué se vio por cámara'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una forma de auditar con reglas propias',
      parrafos: [
        'La ISO 19011 define el método remoto como el que se usa desde un lugar distinto al del auditado. Aclara que se puede combinar con el presencial [1]. Hay además un documento solo para esto, el ISO 17012, publicado en 2024. Lo que muestra su presentación pública es sensato: lo remoto complementa la auditoría y no la reemplaza por sí solo. Cuánto usar depende del riesgo [3]. Los dos son documentos de pago, y aquí nos quedamos con lo que muestran sus páginas públicas.',
        'En Colombia, el Decreto 335 de 2022 permite que el INVIMA haga de manera **presencial, virtual o mixta** las visitas de certificación de buenas prácticas, y también las de renovación y ampliación [2]. Ese artículo habla de las visitas de la autoridad. No regula tus auditorías internas. Pero deja una enseñanza: si pueden visitarte por cámara, más vale que tu planta sepa mostrarse por cámara.',
        '¿Y a un proveedor? Allí hay un límite escrito. Para aceptar sus certificados en lugar de tus análisis, el manual pide auditorías **en el sitio** [4]. Una videollamada puede preparar esa visita. No la sustituye.',
      ],
    },
    {
      titulo: 'Seis semanas para tres horas',
      parrafos: [
        'En Japón, un equipo auditó desde Osaka una instalación de cultivo de células que quedaba en Hiroshima. Quien crea que lo remoto es improvisar debería mirar su calendario. Hubo una reunión inicial. Se enviaron planos y procedimientos. Los auditores los leyeron y avisaron **qué iban a querer ver**. Seis semanas después de aquella reunión se prendió la cámara. El recorrido duró unas tres horas [5].',
        'Encontraron cuatro cosas por corregir e hicieron siete recomendaciones. Se ahorraron más de tres horas de viaje por trayecto y, de paso, nadie de afuera entró al área limpia. También fueron francos con lo que faltó. De los muros y los pisos no pudieron juzgar bien el material ni el sellado. Aconsejan ir en persona la primera vez y dejar lo remoto para las revisiones periódicas [5]. Fue un solo caso, y conviene leerlo como lo que es.',
        'De ahí salen los preparativos. Pide los documentos con dos semanas de anticipación, como mínimo. Después haz una **prueba de señal** caminando por las mismas áreas, a la misma hora. No basta con probar en la oficina, que siempre tiene el mejor internet. Y acuerda por escrito si se puede grabar, quién guarda el video y cuándo se borra. En la imagen van a salir personas trabajando, fórmulas y nombres de otros clientes. Eso también hay que cuidarlo.',
      ],
    },
    {
      titulo: 'Hasta dónde ve una cámara',
      parrafos: [
        'Un grupo de la Universidad de Sassari midió algo muy útil. Pusieron letras de distintos tamaños a medio metro de unas gafas con cámara y contaron cuántas se leían bien del otro lado. Las de nueve milímetros se leían casi siempre. Las de cuatro milímetros, siete de cada diez veces con buena definición. Con una definición baja, apenas quince de cada cien [6].',
        'Busca una regla y mide la fecha de vencimiento de una caja que tengas en casa. Es probable que esté cerca de esos cuatro milímetros, o por debajo. O sea que un «8» puede parecerte un «3» sin que nadie haga nada malo. La solución es humilde: pide que acerquen la cámara, que la dejen quieta y que lean el dato **en voz alta**. Anotas lo que oyes y lo comparas con lo que ves. Si importa mucho, pides una foto.',
        'Tampoco pasan por la pantalla el olor a solvente, el piso que se pega al zapato ni el calor detrás de un equipo. Y hay un sentido que no aparece en los libros: la vista de reojo. En una planta, muchas veces encuentras lo que no estabas mirando. La cámara solo muestra lo que alguien decidió apuntar.',
      ],
    },
    {
      titulo: 'Quien dirige la cámara dirige la auditoría',
      parrafos: [
        'Un recorrido por video puede convertirse en una visita guiada sin que nadie lo planee. Quien lleva el celular camina a su paso, enfoca lo que considera importante y evita, por pura costumbre, el rincón feo. **El orden lo pones tú.** «Gire despacio a la izquierda. Pare. Ahora muéstreme el piso, por favor. Acérquese a esa etiqueta».',
        'Pide siempre primero el cuarto completo, dando la vuelta entera, y después el detalle. Así sabes de dónde salió el detalle. Pide también cosas que no estaban en el guion. Una puerta cualquiera. El reverso de un tambor. Y sé amable, porque caminar con el brazo estirado durante dos horas cansa. Los descansos van en el horario, igual que en cualquier visita.',
        'En Suecia les preguntaron a diecinueve personas por la idea de inspeccionar carne a distancia. A muchas les gustó. Les preocupaban las fallas técnicas, la seguridad de los datos y que alguien pudiera manipular la imagen. Imaginaban como ideal una mezcla de cámaras fijas y cámaras que alguien lleve puestas [8]. La preocupación por la manipulación se atiende hablando claro desde el inicio. Puedes decir: «Voy a pedirle que me muestre lugares que no están en la lista. Lo hago en todas las auditorías». Dicho a tiempo es una regla. Dicho en mitad del recorrido suena a sospecha.',
      ],
    },
    {
      titulo: 'La esquina de la cinta amarilla',
      parrafos: [
        'Edith no siguió. Respiró y dijo: «Devolvámonos un momento a la cuarentena, por favor. Quiero ver completa esa esquina». La imagen volvió a caerse en el mismo punto. Esta vez el supervisor lo explicó: el cuarto tiene estantes metálicos y ahí nunca entra bien la señal. No habían hecho la prueba caminando.',
        'Usaron el plan B. Edith le pidió que grabara el cuarto sin internet, dando la vuelta entera, y que leyera en voz alta cada etiqueta. Luego se conectó desde el pasillo y envió el video. Todo tomó doce minutos. Edith lo miró dos veces, deteniendo la imagen en cada etiqueta. Eran ocho tambores. Seis tenían etiqueta amarilla. Dos tenían la verde pegada **encima** de la amarilla.',
        'Edith pidió el estado de esos dos lotes en el sistema, compartiendo pantalla. «Análisis pendiente». Alguien había puesto la etiqueta de aprobado antes de tiempo, porque producción los necesitaba para el lunes. La norma pide que los materiales sigan en cuarentena hasta que se liberen [4]. Una etiqueta puesta antes de tiempo libera un tambor sin que nadie haya decidido nada. El supervisor los bloqueó en ese momento. Todavía no se habían usado.',
        'Quedaba una pregunta que la pantalla no podía contestar. ¿Pasaba solo con esos dos? Dos semanas después, Edith viajó. Fue un día y no tres, porque los documentos ya estaban leídos. En el cuarto encontró un rollo de etiquetas verdes sobre un estante, al alcance de cualquiera. En el video se veía. Era una mancha redonda al fondo que ella no supo reconocer.',
        'El informe dijo qué se vio por cámara, qué se vio en persona y en qué momento falló la señal. Esa última línea parece un detalle técnico. Es la que permite que otra persona sepa cuánto confiar en el resto.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'Diez semanas de una auditoría a distancia',
      alt: 'Pasos de la auditoría remota hecha desde Osaka a una instalación de Hiroshima, desde la reunión inicial hasta la respuesta.',
      hitos: [
        { cuando: 'Semana 0', titulo: 'Reunión inicial', texto: 'Acuerdan el plan y qué documentos se enviarán.' },
        { cuando: 'Semanas siguientes', titulo: 'Leer antes de mirar', texto: 'Llegan planos y procedimientos. Se revisan y se avisa qué se va a buscar.' },
        { cuando: 'Semana 6', titulo: 'La auditoría', texto: 'Unas tres horas. Dos personas recorren con teléfono y otra coordina desde una sala.' },
        { cuando: 'Hasta la semana 10', titulo: 'Informe y respuesta', texto: 'Cuatro puntos por corregir y siete recomendaciones.' },
      ],
      nota: 'Es un solo caso, en una instalación de cultivo de células. Sirve como referencia y no como plazo obligatorio.',
      fuente: 'Sasai y colaboradores, 2024 [5].',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: '¿Se alcanza a leer la etiqueta?',
      alt: 'Barras con el porcentaje de letras leídas correctamente por video. A 9 milímetros, 100 y 94 por ciento; a 7 milímetros, 92 y 88; a 4 milímetros, 70 y 15.',
      eje: 'Letras leídas bien por video, de cada 100, a medio metro',
      barras: [
        { etiqueta: '9 mm, buena definición', valor: 100, rotulo: '100 %', tono: 'bien' },
        { etiqueta: '9 mm, baja definición', valor: 94, rotulo: '94 %', tono: 'bien' },
        { etiqueta: '7 mm, buena definición', valor: 92, rotulo: '92 %', tono: 'bien' },
        { etiqueta: '7 mm, baja definición', valor: 88, rotulo: '88 %', tono: 'normal' },
        { etiqueta: '4 mm, buena definición', valor: 70, rotulo: '70 %', tono: 'normal' },
        { etiqueta: '4 mm, baja definición', valor: 15, rotulo: '15 %', tono: 'alto' },
      ],
      nota: 'Prueba con unas gafas determinadas. Tu celular puede dar otro resultado: mídelo en la prueba de señal.',
      fuente: 'Sara y colaboradores, 2022 [6].',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Frases para dirigir una cámara',
      alt: 'Cinco instrucciones para quien lleva la cámara y para qué sirve cada una.',
      columnas: ['Qué dices', 'Para qué'],
      filas: [
        ['«Muéstreme el reloj de la pared y el letrero del cuarto»', 'Dejar claro dónde y a qué hora'],
        ['«Dé la vuelta completa, despacio»', 'Ver el conjunto antes del detalle'],
        ['«Acérquese, quieto, y léame la etiqueta»', 'Confirmar letras y números pequeños'],
        ['«Abra esa puerta, la que está detrás de usted»', 'Salir del recorrido previsto'],
        ['«Se cortó. Volvamos al último punto»', 'No dejar huecos sin nombrar'],
      ],
      nota: 'Quien lleva la cámara debe poder decir que no, si algo es inseguro o si entraría a un área sin la ropa adecuada.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Repartir una auditoría híbrida',
      alt: 'Cinco actividades de auditoría, el lugar desde donde conviene hacerlas y la razón.',
      columnas: ['Actividad', 'Dónde', 'Por qué'],
      filas: [
        ['Leer procedimientos y registros', 'A distancia', 'Se leen con calma y se puede volver'],
        ['Consultar un sistema en línea', 'A distancia', 'El sistema es el mismo desde cualquier lugar'],
        ['Entrevistas cortas', 'Cualquiera', 'Por video se pierde el puesto de trabajo y parte del gesto'],
        ['Ver limpieza, olores, orden y estado de superficies', 'En el sitio', 'La cámara no los transmite bien'],
        ['Aprobar a un proveedor para confiar en sus certificados', 'En el sitio', 'Así lo pide el manual, numeral 17.17'],
      ],
      nota: 'Salvo la última fila, es criterio práctico. Tu procedimiento puede pedir más.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Si la señal se cae, escríbelo',
      texto: 'Anota la hora, el lugar y cuánto duró. Después vuelve a ese mismo punto. Un corte puede ser solo un corte, y casi siempre lo es. Lo que no puede pasar es que nadie sepa que allí quedó un hueco.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Tu jefe dice: «El Decreto 335 permite auditorías virtuales, así que ya no hay que visitar proveedores». ¿Qué le contestas?',
      opciones: [
        { texto: 'Que tiene razón, porque el decreto cubre toda auditoría.', correcta: false, retro: 'El artículo habla de las visitas de certificación que hace el INVIMA. No de las tuyas.' },
        { texto: 'Que el decreto trata de las visitas del INVIMA.', correcta: true, retro: 'Así es. Y para aceptar los certificados de un proveedor, el manual de la Resolución 1160 pide auditarlo en su sitio.' },
        { texto: 'Que en Colombia está prohibido auditar por video.', correcta: false, retro: 'No hemos encontrado esa prohibición. Lo remoto puede usarse donde sirva, y con sus límites a la vista.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Por video crees leer «vence 03/2028» en una etiqueta pequeña. ¿Qué haces?',
      opciones: [
        { texto: 'Lo anoto así, porque lo vi en la pantalla.', correcta: false, retro: 'Con letra pequeña, un 3 y un 8 se confunden con facilidad. Podrías escribir un dato falso sin querer.' },
        { texto: 'Lo dejo por fuera, porque por video no vale.', correcta: false, retro: 'Sí puede valer. Solo hace falta confirmarlo, y es rápido.' },
        { texto: 'Pido que se acerque, lo lea y me envíe foto.', correcta: true, retro: 'Tres caminos para el mismo dato. Si los tres coinciden, puedes escribirlo tranquilo.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Prepara también tu propia casa', texto: 'Si algún día la visita de certificación llega por pantalla, los documentos deben estar a mano. Este artículo te ayuda a prepararte.', boton: 'Leer cómo prepararse', ruta: '/articulos/como-preparar-auditoria-certificacion' },
    { titulo: 'Terminaste la unidad. ¿Cuánto se quedó contigo?', texto: 'Resuelve el examen y fíjate en las preguntas donde dudaste entre dos respuestas. Ahí está lo que conviene repasar.', boton: 'Resolver el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Diez horas entre el comedor y la carretera',
    enunciado: 'Edith debe auditar otra planta, a cinco horas de Fusagasugá. Ya la visitó hace dos años. Objetivo: comprobar que se corrigió el orden del almacén y revisar los registros de temperatura del último semestre. Tiene diez horas de auditoría y puede viajar un solo día.',
    pasos: [
      { titulo: 'Separar por lo que hay que comprobar', accion: 'Hace dos columnas: lo que se lee y lo que se mira.', porque: 'La decisión no depende de qué resulta más cómodo, sino de dónde está la evidencia.' },
      { titulo: 'Mandar los papeles a la pantalla', accion: 'Dos horas para procedimientos, tres para registros de temperatura que escoge ella, una para entrevistas. Seis en total.', porque: 'Son seis meses de datos. En el sitio los leería con afán.' },
      { titulo: 'Guardar el viaje para el almacén', accion: 'Una hora de apertura y cierre, dos de recorrido y una para seguir dudas de los registros. Cuatro en total.', porque: 'El orden, los pasillos y los rincones necesitan los ojos allá.' },
      { titulo: 'Poner la pantalla primero', accion: 'Hace lo remoto dos semanas antes de viajar.', porque: 'Llega sabiendo que en abril hubo tres picos de temperatura, y pide ver ese punto del almacén.' },
      { titulo: 'Definir qué la haría cambiar', accion: 'Escribe: «Si los registros no llegan completos, la visita será de dos días».', porque: 'Un plan híbrido debe poder volverse más presencial si aparece una duda.' },
    ],
    conclusion: 'Seis horas a distancia y cuatro en el sitio dan las diez. El punto de los tres picos quedaba junto a una puerta que en abril no cerraba bien. Por video nadie la había mencionado.',
  },
  practica: {
    titulo: 'Escribe el guion', objetivo: [2, 3],
    enunciado: 'Mañana vas a ver por video el cuarto donde se guardan las etiquetas impresas de una planta. Tienes veinticinco minutos. Quien lleva la cámara es una auxiliar que nunca lo ha hecho.',
    preguntas: [
      'Escribe cinco instrucciones, en orden.',
      '¿Qué probarías hoy para no llevarte sorpresas?',
      '¿Qué cosa de ese cuarto no podrás comprobar por video?',
    ],
    pistas: [
      'Empieza por saber dónde y a qué hora estás.',
      'La oficina no es el cuarto de etiquetas.',
      'Piensa en contar, en tocar y en lo que está detrás.',
    ],
    solucion: [
      '**El guion:** «Muéstreme el letrero de la puerta y un reloj». «Entre y dé la vuelta completa, despacio». «¿Quién tiene llave? Muéstreme el control». «Abra el segundo cajón y léame dos etiquetas». «Muéstreme dónde pone las que ya no sirven».',
      '**La prueba:** llamar hoy desde ese cuarto, a la misma hora, con la puerta cerrada. Probar también si se lee una etiqueta pequeña.',
      '**Lo que no verás:** si la cantidad de etiquetas coincide con el inventario. Contar rollos por video es lento y poco fiable. Anótalo como pendiente para la visita.',
      'Antes de empezar, dile a la auxiliar que puede pedir pausa cuando quiera. Le va a quitar un peso de encima.',
    ],
  },
  caso: {
    titulo: 'Un video muy bonito', objetivo: [2, 4],
    contexto: 'Una planta le propone a Edith: «Para que no dependamos de la señal, le enviamos un video ya editado del recorrido. Tiene música y todo. Dura ocho minutos». Es la primera vez que la audita.',
    pregunta: '¿Qué les responde?',
    opciones: [
      { texto: 'Lo acepta como recorrido, porque se ve mejor que en vivo.', correcta: false, retro: 'Se ve mejor porque alguien escogió qué mostrar. No sabes la fecha ni qué se quedó por fuera.' },
      { texto: 'Lo rechaza y anota que quieren ocultar información.', correcta: false, retro: 'No hay con qué decirlo. Lo más probable es que les pareció una buena idea.' },
      { texto: 'Lo agradece como presentación y propone ir, por ser la primera vez.', correcta: true, retro: 'El video ayuda a conocer la planta. Para auditarla necesitas decidir hacia dónde mirar, y la primera visita conviene hacerla en persona.' },
      { texto: 'Pide el mismo video sin música y con la fecha en pantalla.', correcta: false, retro: 'Mejora un poco. Pero seguirías viendo solo lo que otra persona decidió grabar.' },
    ],
  },
  errores: [
    { error: 'Probar la conexión solo desde la oficina.', correccion: 'Haz la prueba caminando por las áreas que vas a ver, a la misma hora y con las puertas cerradas.' },
    { error: 'Dejar que el recorrido lo decida quien lleva la cámara.', correccion: 'Escribe un guion y dirige con instrucciones cortas. Pide algo que no estaba previsto.' },
    { error: 'Escribir un dato pequeño leído en la pantalla.', correccion: 'Pide que lo lean en voz alta y que envíen una foto. A cuatro milímetros se pierden muchas letras [6].' },
    { error: 'No decir en el informe qué se vio por video.', correccion: 'Separa lo visto por cámara de lo visto en persona, y anota los cortes de señal.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué permite el artículo 13 del Decreto 335 de 2022?', respuesta: 'Que el INVIMA haga visitas de certificación, renovación y ampliación de forma presencial, virtual o mixta.' },
    { objetivo: 1, pregunta: '¿Qué hace híbrida a una auditoría?', respuesta: 'Que una parte se hace a distancia y otra en el sitio.' },
    { objetivo: 2, pregunta: '¿Qué tres cosas se dejan listas antes de prender la cámara?', respuesta: 'Los documentos leídos, la prueba de señal en las áreas y el guion con un plan B.' },
    { objetivo: 3, pregunta: '¿Por qué conviene ver primero el cuarto completo?', respuesta: 'Para saber de dónde sale cada detalle y notar lo que nadie pensaba mostrar.' },
    { objetivo: 4, pregunta: '¿Qué vio Edith en persona que no reconoció en el video?', respuesta: 'Un rollo de etiquetas de aprobado al alcance de cualquiera. En la imagen era solo una mancha redonda.' },
  ],
  resumen: [
    'Auditar a distancia es válido y **pide más preparación**, no menos.',
    'El Decreto 335 permite visitas **virtuales o mixtas del INVIMA** [2]. No regula tus auditorías internas.',
    'La cámara pierde letras pequeñas, olores y todo lo que queda **fuera del cuadro**.',
    '**Dirige tú la cámara**, ten un plan B y anota cada corte.',
    'Lo híbrido funciona cuando lees de lejos y **vas a mirar lo que importa**.',
  ],
  referencias: [
    F.ISO19011('Definición de método de auditoría remota y prólogo, visibles en la página pública'),
    F.D335('Artículo 13'),
    F.TS17012('Presentación pública del documento'),
    F.R1160('Anexo 1, numerales 14.4 y 17.17'),
    F.SASAI,
    F.SARA,
    F.SKUROWSKI,
    F.HUNKA,
  ],
  keywords: [
    'auditoría remota', 'auditoría híbrida', 'auditoría virtual INVIMA', 'Decreto 335 de 2022 visitas virtuales',
    'cómo hacer una auditoría remota', 'auditoría por videollamada', 'ISO 19011 2026 auditoría remota', 'auditoría remota BPM',
  ],
};
