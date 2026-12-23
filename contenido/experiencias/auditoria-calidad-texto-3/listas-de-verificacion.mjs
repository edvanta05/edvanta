/**
 * Clase 14. Listas de verificación basadas en las guías de inspección INVIMA.
 *
 * Fuentes leídas: Resolución 1160 de 2016, artículos 2, 5 y 6; Anexo 1, numerales 8.2, 15.8,
 * 15.26, 15.29, 16.26, 16.27 y 16.29; Anexo 3 (guía de inspección), página de criterios de
 * calificación y numerales 8.4, 15.11, 15.54, 15.55, 16.37 a 16.42 y 16.51. Resolución 2190 de
 * 2020 (modifica los artículos 5 y 6). Resolución 3619 de 2013, su guía (sin letras de criticidad).
 * Irungu 2021, completo; Sandler 2024, resumen y leyendas;
 * Sakuda 2020, los apartados de observación y de consulta a los fabricantes.
 * La numeración de la guía no es la del manual: cada pareja de la tabla se comparó en el texto.
 * invima.gov.co no abrió: la guía se enseña con el texto de la Resolución 1160.
 * Práctica propia: cómo convertir un requisito en pregunta y las cuatro columnas que se añaden.
 * Cuenta: 61 preguntas en 35 minutos = 2.100 segundos; 2.100 / 61 = 34,4 segundos por pregunta.
 * El caso de Turbaco es inventado.
 */
import * as F from './fuentes.mjs';

export default {
  titulo: 'Listas de verificación basadas en las guías de inspección INVIMA',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. Hoy vas a aprender a sacarle jugo a un documento que asusta por lo largo: la guía de inspección. Es el mismo cuestionario que usa la autoridad cuando visita una planta de medicamentos. Lo tienes gratis y puedes usarlo a tu favor, siempre que no lo conviertas en una carrera de chulos.' },
  objetivo: 'El objetivo de esta clase es que tomes una pregunta de la guía de inspección, la conviertas en algo que se pueda mirar y armes una lista corta que te haga agacharte cuando haga falta.',
  gancho: {
    titulo: 'Sesenta y un chulos',
    texto: 'Cenaida trabajó nueve años en la línea de blísteres de una planta de Turbaco. La conoce por el ruido. Por eso la escogieron para su primera auditoría interna, en una línea gemela, del otro lado del pasillo. Le entregaron una lista con sesenta y una preguntas sacadas de la guía de inspección. La llenó en treinta y cinco minutos: sí, sí, sí, sí. Todo cumplía. Ya se iba cuando se le cayó el lapicero. Se agachó a recogerlo y vio algo plateado entre la guarda y la banda. Era un blíster lleno de otro producto. Volvió a mirar su lista. La pregunta estaba allí, con su chulo: «¿La línea está libre de productos anteriores?». Sí.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/examenes.webp', ancho: 1920, alto: 815,
      alt: 'Una mujer con bata blanca escribe en una hoja sobre una mesa, junto a una ventana.',
      pie: 'Una casilla se llena en un segundo. La pregunta de verdad es qué miraste para llenarla.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/blister-con-una-tableta-en-cada-cavidad.webp', ancho: 736, alto: 642,
      alt: 'Blíster verde de veinticinco cavidades sobre un soporte. En cada cavidad hay una tableta blanca.',
      pie: 'Tabletas de propranolol recién dosificadas en su blíster, durante un estudio en farmacias de Europa [4]. «Front» quiere decir «frente». Mira despacio: ¿cuántas cavidades vacías hay? Ninguna. Comprobarlo toma unos segundos. Preguntar «¿el llenado está completo?» y seguir de largo toma uno.',
      credito: { fuente: 'Sandler Topelius N, Shokraneh F, Bahman M, et al. Pharmaceutics. 2024;16(5):678, figura 6', url: 'https://doi.org/10.3390/pharmaceutics16050678', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/caja-con-lote-y-fechas-impresas.webp', ancho: 737, alto: 357,
      alt: 'Caja de cartón desarmada de metformina de 500 miligramos, con el lote, la fecha de fabricación y la de vencimiento impresos con claridad.',
      pie: 'Caja de metformina comprada en Birmania. «B. No» es el lote, «MFG» la fecha de fabricación y «EXP» la de vencimiento. Todo se lee bien. El problema apareció al comparar: la caja dice febrero de 2014, y el fabricante respondió que su último envío a ese país había sido en 2012 [6]. Una lista que solo pregunte «¿es legible?» la habría dejado pasar.',
      credito: { fuente: 'Sakuda M, Yoshida N, Takaoka T, et al. Pharmacy (Basel). 2020;8(1):45, figura 4', url: 'https://doi.org/10.3390/pharmacy8010045', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Cenaida no mintió. Cuando marcó «sí», la línea se veía limpia. ¿Qué le faltó a la pregunta?',
      respuesta: 'Le faltó decir dónde mirar. «¿Está libre?» se contesta de pie. «¿Qué hay entre la guarda y la banda?» obliga a agacharse.',
    },
    {
      pregunta: '¿Has llenado alguna vez una lista más rápido de lo que se podía comprobar?',
      respuesta: 'Casi todas las personas lo han hecho. Sirve recordarlo, porque quien te muestra el área también lo ha hecho con las suyas.',
    },
  ],
  objetivos: [
    'Leer una línea de la guía de inspección: numeral, requerimiento, letra y respuesta.',
    'Encontrar el mismo requisito en el manual y en la guía, aunque tenga números distintos.',
    'Convertir un requisito en una pregunta que se conteste mirando, y no de memoria.',
    'Usar la lista sin que limite lo que ves.',
  ],
  conceptos: [
    { icono: 'BookOpen', termino: 'Manual de BPM', definicion: 'El Anexo 1 de la Resolución 1160 de 2016. Dice qué deben hacer las plantas de medicamentos [1]. BPM son las buenas prácticas de manufactura.' },
    { icono: 'ClipboardList', termino: 'Guía de inspección', definicion: 'El Anexo 3 de la misma resolución. Convierte el manual en preguntas para la visita, cada una con su letra de criticidad [1].' },
    { icono: 'ClipboardCheck', termino: 'Lista de verificación', definicion: 'La selección que haces tú para un día concreto. Sale de la guía, y también de tus procedimientos y de lo que ha fallado antes.' },
    { icono: 'Package', termino: 'Despeje de línea', definicion: 'Comprobar, antes de empezar a acondicionar, que no quedó nada del trabajo anterior: ni producto, ni materiales, ni documentos [1].' },
  ],
  mapa: {
    centro: 'De la guía a tu lista',
    ramas: [
      { titulo: 'Leer', icono: 'BookOpen', nodos: ['Numeral', 'Requerimiento', 'Letra: C, M, m o I'] },
      { titulo: 'Escoger', icono: 'Filter', nodos: ['Lo que toca el objetivo', 'Lo que falló antes', 'Pocas preguntas'] },
      { titulo: 'Traducir', icono: 'Eye', nodos: ['¿Dónde miro?', '¿Qué toco o abro?', '¿Con qué lo comparo?'] },
      { titulo: 'Escribir', icono: 'FileText', nodos: ['Lo que se vio', 'Lote, equipo y hora', 'Lo que no estaba en la lista'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un cuestionario con cinco letras',
      parrafos: [
        'Todo el mundo la llama «la guía del INVIMA», y se entiende, porque el INVIMA la usa en sus visitas. Quien la adoptó fue el Ministerio de Salud, con la Resolución 1160 de 2016 [1]. Vale la pena saberlo por una razón práctica: si quieres la versión completa y oficial, está en la resolución, en su Anexo 3. Hay otra guía para productos estériles, que se suma a la general. Una norma de 2020 corrió las fechas en que ambas empezaron a exigirse [2].',
        'Cada línea trae lo mismo. Un número. Una pregunta. Una letra. Y tres casillas: sí, no y no aplica. La letra dice qué tanto daño podría causar un incumplimiento. **C** es crítico: puede poner en peligro a quien usa el medicamento. **M** mayúscula es mayor, con impacto medio. **m** minúscula es menor. **I** es informativo [1].',
        'Las letras ayudan a ordenar tu tiempo. Si solo alcanzas a mirar diez cosas, empieza por las críticas que tocan tu objetivo. Un cuidado: que un punto lleve C no quiere decir que todo hallazgo allí sea grave. Eso depende de lo que encuentres, y lo trabajaremos más adelante en el curso.',
        'Un ejemplo ayuda. La línea 16.41 pregunta si la impresión de lote y vencimiento se verifica y se registra. Lleva la letra C [1]. ¿Por qué tan alta? Porque una fecha equivocada viaja con el medicamento hasta la casa de alguien. Esa persona no tiene cómo saber que está mal. Cuando no entiendas una letra, hazte esa pregunta: si esto falla, ¿quién se entera y cuándo?',
        'Otras guías vienen distintas. La de los laboratorios de control de calidad, que está en la Resolución 3619 de 2013, no trae letras [3]. Así que no des por hecho el formato. Abre siempre la que te aplica.',
      ],
    },
    {
      titulo: 'El mismo tema, con otro número',
      parrafos: [
        'Aquí tropieza casi todo el mundo. El manual y la guía hablan de lo mismo, pero sus números no coinciden. En el manual, el despeje de línea en el acondicionamiento está en el numeral **16.26**. En la guía, si buscas el 16.26, encuentras una pregunta sobre limpieza de recipientes. El despeje aparece en el **16.37** y el **16.38** [1].',
        '¿Importa? Imagina el informe. Escribes «incumple el numeral 16.26», y la otra persona abre la guía y lee sobre frascos. Se pierde media mañana y un poco de credibilidad. La salida es sencilla: di siempre de cuál documento hablas. «Manual, 16.26». «Guía, 16.38».',
        'También vas a ver que un tema se repite. El despeje sale en el capítulo de documentación, donde preguntan si se registra. Allí la letra es M. Y sale en el capítulo de producción, donde preguntan si se hace. Allí la letra es C [1]. No es un error. Son dos preguntas: una mira el papel y la otra mira la línea. Cenaida contestó las dos con la misma ojeada.',
      ],
    },
    {
      titulo: 'De «¿cumple?» a «muéstrame»',
      parrafos: [
        'La guía está escrita para que la autoridad revise cualquier planta del país. Por eso sus preguntas son amplias. Tu trabajo es bajarlas a tu piso, a tu máquina y a tu turno.',
        'Nosotros usamos tres preguntas chiquitas para traducir. **¿Dónde miro? ¿Qué abro, muevo o pido? ¿Con qué lo comparo?** Toma el 16.38, que pregunta si la limpieza de la línea sigue un procedimiento y si hay lista de verificación y registros [1]. Traducido a la línea de Cenaida quedaría así: «Pide el último registro de despeje. Lee qué puntos dice que se revisaron. Ve con la linterna a esos mismos puntos».',
        'Se nota la diferencia, ¿cierto? La primera versión se responde con una palabra. La segunda te pone a caminar. Y además deja evidencia, porque vas a poder escribir el número del registro, los puntos que viste y la hora.',
        'También cambia la conversación con quien te recibe. Un «¿ustedes cumplen con el despeje?» suena a examen, y casi nadie contesta que no. Un «¿me muestras cómo lo hacen?» suena a trabajo. La persona deja de defenderse y empieza a enseñarte su línea, que conoce mucho mejor que tú.',
        'Haz la prueba con cualquier pregunta de tu lista. Si alguien pudiera contestarla sentado en una cafetería, todavía no está lista.',
      ],
    },
    {
      titulo: 'Pocas preguntas, bien escogidas',
      parrafos: [
        'Volvamos a la cuenta de Cenaida. Sesenta y una preguntas en treinta y cinco minutos dan treinta y cuatro segundos para cada una. En ese tiempo se lee la pregunta y se busca la casilla. No queda nada para mirar.',
        '¿Cuáles escoger entonces? Vuelve al objetivo de la visita. Después mira qué ha fallado: la misma guía pregunta si se tienen en cuenta las quejas, los retiros, los desvíos y las autoinspecciones anteriores [1]. Y suma lo que tu propio procedimiento promete. Con quince preguntas buenas se llena una mañana.',
        'La impresión de lote y vencimiento casi siempre merece un lugar. El manual pide verificar que sea correcta y registrarlo, y en la guía esa pregunta es crítica [1]. En un estudio de Nairobi compraron 106 frascos de un mismo tipo de antibiótico. En casi ocho de cada cien, el lote o las fechas estaban borrosos. En casi siete de cada cien, frascos del mismo lote tenían impresiones distintas [5]. No sabemos la razón de cada caso. Sabemos que una persona con un frasco en la mano podía notarlo. A veces ni siquiera basta con que se lea bien, y hay que comparar la fecha con otro dato [6].',
        'Dos cuidados con la casilla de no aplica. Úsala solo cuando la actividad no exista en la empresa, que es lo que dice la guía [1]. Si no alcanzaste a revisar algo, eso no es «no aplica». Es «no se revisó», y se escribe así.',
      ],
    },
    {
      titulo: 'La lista termina donde empieza el piso',
      parrafos: [
        'Una lista cuida tu memoria. No reemplaza tus ojos. Si el papel dice «rótulos» y sientes un olor raro, sigue el olor. Deja siempre un renglón vacío al final con este título: «Lo que no estaba en la lista».',
        'La norma tampoco quiere una lista cerrada. Pide que las instrucciones de la autoinspección cubran quince temas como mínimo, y habla de cuestionarios como una ayuda posible [1]. La forma la pones tú. Lo que ningún formato arregla es la costumbre de contestar «sí» sin mirar.',
        'Cenaida no se fue ese día. Le mostró el blíster a la operaria de la línea, y las dos buscaron el registro del despeje. Estaba completo y firmado. La lista del área decía «banda limpia» y «mesa limpia». No decía «debajo de la guarda». Cualquiera que siguiera ese papel iba a firmar lo mismo.',
        'El blíster se separó y se avisó de inmediato, porque un producto en el lugar equivocado puede terminar en la caja equivocada. Contaron y revisaron lo que había salido esa mañana. No apareció ningún otro. En el informe quedaron dos cosas: lo encontrado, con el lote y la hora, y la lista de despeje que no nombraba ese rincón.',
        'Para la siguiente visita, Cenaida rehízo su cuestionario. Pasó de sesenta y una preguntas a catorce. La número tres dice: «Agáchate. ¿Qué hay entre la guarda y la banda?».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'El mismo requisito en los dos anexos',
      alt: 'Cinco requisitos de empaque con su número en el manual, su número en la guía de inspección y la letra de criticidad.',
      columnas: ['Tema', 'Manual (Anexo 1)', 'Guía (Anexo 3)', 'Letra'],
      filas: [
        ['Despejar la línea antes de acondicionar', '16.26', '16.37 y 16.38', 'C'],
        ['Registrar ese despeje', '15.29', '15.54', 'M'],
        ['Mostrar producto y lote en cada línea', '16.27', '16.39', 'C'],
        ['Verificar la impresión de lote y vencimiento', '16.29', '16.41', 'C'],
        ['Registrar cuando se hacen las cosas', '15.8', '15.11', 'M'],
      ],
      nota: 'Son ejemplos, no la lista completa. Compara siempre en la resolución antes de citar un número.',
      fuente: 'Resolución 1160 de 2016, Anexos 1 y 3 [1].',
    },
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'Una pregunta de la guía, traducida',
      alt: 'El numeral 16.38 de la guía se convierte en tres acciones: dónde mirar, qué abrir o pedir y con qué comparar.',
      origen: 'Guía 16.38: ¿la limpieza de la línea sigue un procedimiento, con lista de verificación y registros?',
      nodos: [
        { icono: 'MapPin', titulo: '¿Dónde miro?', efecto: 'Lugares con nombre', texto: 'Entre la guarda y la banda, bajo la mesa, dentro de la caneca de rechazo.', tono: 'normal' },
        { icono: 'Hand', titulo: '¿Qué abro o pido?', efecto: 'Una acción', texto: 'La guarda, con la máquina detenida. El registro del último despeje.', tono: 'normal' },
        { icono: 'Scale', titulo: '¿Con qué comparo?', efecto: 'Una regla escrita', texto: 'La lista del área, punto por punto, contra lo que estoy viendo.', tono: 'normal' },
      ],
      resultado: 'Una pregunta que no se contesta con un «sí» y que deja evidencia: registro, lugar y hora.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Tres renglones de una lista que sí hace caminar',
      alt: 'Tres preguntas de una lista de empaque con el numeral de la guía, la pregunta traducida y el espacio para escribir lo que se vio.',
      columnas: ['De dónde sale', 'Qué hago', 'Qué vi (ejemplo)'],
      filas: [
        ['Guía 16.37', 'Miro con linterna bajo la guarda, la mesa y la banda', 'Un blíster de otro producto entre guarda y banda, 10:42 a. m.'],
        ['Guía 16.41', 'Tomo tres cajas de la banda y comparo lote y vencimiento con la orden', 'Tres de tres coinciden; registro de verificación de las 10:30'],
        ['Guía 15.55', 'Miro si el registro va al día con lo que está pasando', 'Último dato anotado a las 10:35'],
      ],
      nota: 'Las respuestas son inventadas. Para abrir una guarda, la máquina debe estar detenida y el personal del área debe hacerlo.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'dato', dato: '34 segundos',
      titulo: 'Lo que tuvo cada pregunta',
      texto: 'Sesenta y una preguntas en treinta y cinco minutos. Antes de salir, divide el tiempo entre las preguntas de tu lista. Si el resultado no alcanza para caminar hasta el lugar, sobran preguntas.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: [1, 2],
      pregunta: 'En un informe lees: «No cumple el numeral 16.26 de la Resolución 1160». ¿Qué le pides a quien lo escribió?',
      opciones: [
        { texto: 'Que lo cambie por el 16.37, que es el número correcto.', correcta: false, retro: 'Los dos son correctos, cada uno en su anexo. Cambiar el número sin decir de dónde sale deja la misma duda.' },
        { texto: 'Que diga si habla del manual o de la guía de inspección.', correcta: true, retro: 'En el manual, el 16.26 es el despeje de línea. En la guía es otra pregunta. Con el anexo, la duda desaparece.' },
        { texto: 'Que quite el número y deje solo la descripción del hallazgo.', correcta: false, retro: 'Sin el criterio no se sabe contra qué se comparó. El número hace falta, con su apellido.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Cuál de estas preguntas ya está lista para llevarla al área?',
      opciones: [
        { texto: '¿El personal cumple los procedimientos de rotulado establecidos?', correcta: false, retro: 'Se contesta con un «sí» desde cualquier silla. No dice qué rótulo ni dónde.' },
        { texto: '¿Existe un adecuado control de los materiales impresos en el área?', correcta: false, retro: '«Adecuado» cambia de una persona a otra. Falta un lugar y algo contra qué comparar.' },
        { texto: '¿Qué dice el rótulo de cada tambor abierto, y coincide con la orden?', correcta: true, retro: 'Hay que ir a los tambores, leer y comparar con un documento. Al terminar tendrás algo que escribir.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Conoce el manual por dentro', texto: 'Traducir una pregunta es más fácil si sabes qué hay detrás. El Curso de Buenas Prácticas de Manufactura recorre los mismos temas de la guía.', boton: 'Ver el curso de BPM', ruta: '/curso-de-buenas-practicas-de-manufactura-bpm' },
    { titulo: 'Practica con preguntas de verdad', texto: 'Después de cada pregunta del examen, piensa a qué lugar de una planta irías a comprobar la respuesta.', boton: 'Resolver el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'De cinco numerales a cuatro preguntas',
    enunciado: 'Dos meses después, a Cenaida le piden revisar el cuarto donde se guardan las etiquetas de la misma planta. La guía tiene cinco numerales sobre el tema, del 14.25 al 14.29. Preguntan si los impresos se almacenan en condiciones de seguridad, si las etiquetas sueltas van en contenedores cerrados, si cada entrega se identifica, si lo obsoleto se destruye y si se registra su destino [1]. Tiene una hora.',
    pasos: [
      { titulo: 'Leer las letras', accion: 'Marca los que llevan C: seguridad, etiquetas sueltas e identificación de cada entrega. Los de material obsoleto llevan M.', porque: 'Con una hora, lo crítico va primero. Lo demás no se descarta: queda después.' },
      { titulo: 'Juntar lo que se ve en el mismo sitio', accion: 'Une los dos numerales de material obsoleto en una sola parada.', porque: 'Destruir y registrar se comprueban con la misma carpeta. Dos preguntas serían dos viajes.' },
      { titulo: 'Traducir cada una', accion: 'Escribe: «¿Quién tiene llave y quién entró esta semana?». «¿Hay etiquetas sueltas fuera de su contenedor? Abre dos cajones». «Toma tres rollos: ¿cada uno tiene su número de entrada?». «Muéstrame la última destrucción y su registro».', porque: 'Todas piden ir a un lugar o abrir algo. Ninguna se responde con un «sí».' },
      { titulo: 'Repartir el tiempo', accion: 'Cuatro preguntas en sesenta minutos: unos doce minutos para cada una y doce libres.', porque: 'Doce minutos alcanzan para abrir un cajón y seguir una pista.' },
      { titulo: 'Dejar el renglón vacío', accion: 'Agrega al final: «Lo que no estaba en la lista».', porque: 'Ese renglón le habría evitado depender de un lapicero que se cae.' },
    ],
    conclusion: 'En la visita, el renglón vacío fue el que se llenó: había un rollo de una versión anterior en el puesto de una impresora, lejos del cuarto de etiquetas.',
  },
  practica: {
    titulo: 'Traduce tres preguntas', objetivo: [2, 3],
    enunciado: 'Vas a revisar la recepción de materias primas. La guía pregunta: si los materiales se ponen en cuarentena apenas se reciben, numeral 14.3; si las materias primas se compran solo a fabricantes aprobados, numeral 14.8; y si están debidamente etiquetadas en el almacén, numeral 14.16. Las tres llevan la letra C.',
    preguntas: [
      'Escribe cada una como una acción que obligue a ir a un lugar.',
      '¿Con qué documento compararías cada respuesta?',
      'En el informe vas a citar el 14.16. ¿Qué palabra no puede faltar?',
    ],
    pistas: [
      'Piensa en el último tambor que llegó. ¿Dónde está ahora mismo?',
      '¿Quién guarda la lista de fabricantes aprobados?',
      'El 14.16 del manual habla de otra cosa.',
    ],
    solucion: [
      '**Cuarentena:** «Pide la última entrada de materia prima. Búscala en el almacén. ¿Cómo se nota que no se puede usar?». Se compara con el procedimiento de recepción y con el estado en el sistema.',
      '**Fabricantes:** «Lee el fabricante en la etiqueta de tres tambores y búscalo en la lista de aprobados». Se compara con esa lista vigente. Fíjate en que dice fabricante, no vendedor.',
      '**Etiquetas:** «Párate frente a una estiba y lee las cuatro caras». Se compara con los datos mínimos que pide la norma.',
      '**La palabra es «guía».** En el manual, el 14.16 trata de quién dispensa las materias primas.',
    ],
  },
  caso: {
    titulo: 'La casilla incómoda', objetivo: [1, 4],
    contexto: 'Cenaida revisa otra línea. Le quedan diez minutos y no ha mirado la pregunta sobre codificación manual, que en la guía lleva la letra M. Ese día la línea imprime con un equipo automático. La operaria le comenta que los sábados, cuando el equipo se daña, codifican a mano.',
    pregunta: '¿Qué escribe en esa pregunta?',
    opciones: [
      { texto: '«No aplica», porque ese día la impresión fue automática.', correcta: false, retro: 'No aplica es para lo que la empresa no hace. Aquí se hace, aunque sea algunos sábados.' },
      { texto: '«Sí», porque la operaria explicó cómo lo resuelven.', correcta: false, retro: 'Contó que ocurre. No mostró cómo se revisa ni dónde queda registrado.' },
      { texto: '«No se revisó: a mano algunos sábados», y pide registros.', correcta: true, retro: 'Dice la verdad sobre lo que alcanzó a ver y abre una pista. Los registros de esos sábados pueden mirarse después.' },
      { texto: '«No», porque codificar a mano es una práctica prohibida.', correcta: false, retro: 'La norma no la prohíbe. Pide revisarla a intervalos regulares, y falta saber si lo hacen.' },
    ],
  },
  errores: [
    { error: 'Llevar la guía completa a una visita de medio día.', correccion: 'Escoge según el objetivo, las letras y lo que ha fallado. Divide el tiempo entre las preguntas antes de salir.' },
    { error: 'Citar un número sin decir si es del manual o de la guía.', correccion: 'Escribe el anexo al lado del número. Los dos documentos usan numeraciones distintas [1].' },
    { error: 'Marcar «no aplica» en lo que no se alcanzó a ver.', correccion: 'Escribe «no se revisó». La casilla de no aplica es para actividades que la empresa no realiza [1].' },
    { error: 'Conformarse con un registro firmado del despeje.', correccion: 'Lee qué puntos revisó y ve a mirarlos. Si el papel no nombra un rincón, nadie lo limpia.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué significan las letras C, M, m e I?', respuesta: 'Crítico, mayor, menor e informativo. Dicen qué impacto tendría incumplir ese punto.' },
    { objetivo: 2, pregunta: 'Buscas el despeje de línea en la guía y no lo encuentras en el 16.26. ¿Por qué?', respuesta: 'Porque 16.26 es su número en el manual. En la guía está en el 16.37 y el 16.38.' },
    { objetivo: 3, pregunta: '¿Qué tres preguntas ayudan a traducir un requisito?', respuesta: '¿Dónde miro? ¿Qué abro, muevo o pido? ¿Con qué lo comparo?' },
    { objetivo: 3, pregunta: '¿Cómo sabes que una pregunta todavía no está lista?', respuesta: 'Si se puede contestar sentado en una cafetería, sin mirar nada.' },
    { objetivo: 4, pregunta: '¿Qué escribes en el renglón vacío del final?', respuesta: 'Lo que viste y ninguna pregunta te había pedido mirar.' },
  ],
  resumen: [
    'La guía de inspección es el **Anexo 3 de la Resolución 1160**. Es pública y puedes usarla [1].',
    'Manual y guía tienen **números distintos**. Di siempre de cuál hablas.',
    'Traduce cada requisito: **dónde miro, qué abro, con qué comparo**.',
    'Pocas preguntas bien hechas valen más que una lista llena de chulos.',
    'Deja un renglón para lo que **no estaba en la lista**.',
  ],
  referencias: [
    F.R1160('Artículos 2, 5 y 6; Anexo 1, numerales 8.2, 15.8, 15.29, 16.26, 16.27 y 16.29; Anexo 3, criterios de calificación y numerales 8.4, 14.3, 14.8, 14.16, 14.25 a 14.29, 15.11, 15.54, 15.55, 16.37 a 16.42'),
    F.R2190('Artículos 1 a 3'),
    F.R3619('Guía de evaluación, Anexo 2'),
    F.SANDLER,
    F.IRUNGU,
    F.SAKUDA,
  ],
  keywords: [
    'guía de inspección BPM INVIMA', 'lista de verificación BPM', 'lista de chequeo Resolución 1160', 'anexo 3 Resolución 1160',
    'despeje de línea', 'crítico mayor menor BPM', 'lista de verificación de auditoría farmacéutica', 'guía de inspección medicamentos Colombia',
  ],
};
