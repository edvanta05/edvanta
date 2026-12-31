/**
 * Clase 1. Fuentes: PubMed (resumen) de Bhattacharyya 2023, Seifi 2026, Ashraf 2024,
 * Mahan 2026 y Nassi-Calò 2025 (figura); guía de la OMS de 2024; Resolución 1896 de 2023,
 * artículos 15, 17 y 41; ayuda oficial de Claude y de Gemini Notebook.
 *
 * El post que escribe Claude es real: claude/2a.prompt.md y claude/2a.respuesta.md,
 * del 31-dic-2026. Laboratorios Caracolí, su gente y su producto son ficticios.
 */
import { ASHRAF, BHATTACHARYYA, BUSQUEDA, ERRORESCLAUDE, MAHAN, NASSI, NOTEBOOK, OMSLMM, RES1896, SEIFI, revista } from './fuentes.mjs';

export default {
  titulo: 'Introducción al curso: qué puede hacer la inteligencia artificial en marketing farmacéutico y qué no',
  estiloCitas: 'vancouver',
  duracion: 35,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Marketing Farmacéutico con Inteligencia Artificial. Vas a seguir una sola campaña, de principio a fin: la de un antialérgico de venta libre. En cada clase haces una parte con inteligencia artificial y compruebas otra con tus propios ojos. No necesitas saber programar.' },
  objetivo: 'Al terminar, vas a poder mirar tu lista de pendientes y decir qué le entregas a la inteligencia artificial, qué revisas con lupa y qué no sale de tus manos.',
  gancho: {
    titulo: 'Un post en diez segundos',
    texto: 'Barranquilla, lunes, ocho y veinte. Yuliana es asistente de producto en Laboratorios Caracolí. Su jefa, Mireya, le escribe: «Necesitamos la campaña del antialérgico en diez días. La agencia pide tres semanas». Yuliana abre Claude y teclea: «Escríbeme un post de Instagram para vender nuestra loratadina». En segundos tiene título, texto, emojis y hasta leyendas. Está tan bien escrito que casi lo publica. **Trae tres problemas que podrían costarle caro al laboratorio.** ¿Los verías tú?',
  },
  ilustraciones: [
    revista('ia-y-persona-por-etapa', 0,
      'Seis etapas de la publicación científica en fila. Una flecha dice que la persona pesa más hacia el final; otra, que la IA es más eficaz al comienzo.',
      'Así repartió el trabajo una autora que estudia las revistas científicas. Al comienzo, cuando se generan ideas, la IA ayuda más. Al final, cuando se juzga y se responde por el resultado, pesa más la persona [1]. Es una propuesta y habla de revistas. En una campaña vas a ver algo muy parecido.'),
    revista('referencias-inventadas-por-modelos-de-lenguaje', 2,
      'Mapa de colores con el porcentaje de referencias inventadas por tres modelos en diez temas. En unos temas no hay ninguna y en otros llega al 90 %.',
      'Cada fila es un tema médico y cada columna, un modelo. El azul oscuro marca más referencias que no existen. Mira la misma columna de arriba abajo: el modelo que acierta en un tema puede inventar casi todo en el siguiente [6]. Por eso no sirve decir «a mí nunca me ha fallado».',
      'Recorte: solo el panel B.'),
  ],
  activacion: [
    { pregunta: 'Piensa en lo que hiciste ayer en el trabajo. ¿Qué tarea te quitó más tiempo y menos cabeza?', respuesta: 'Guárdala. Casi siempre es una buena candidata para empezar: ordenar, resumir lo tuyo, preparar variantes o cambiar un formato.' },
    { pregunta: 'Si la inteligencia artificial escribe un dato falso y tú lo publicas, ¿quién responde?', respuesta: 'Tú y tu empresa. La norma habla de personas naturales y jurídicas. No menciona programas.' },
  ],
  objetivos: [
    'Encontrar qué sobra, qué falta y qué está bien en un texto hecho con inteligencia artificial.',
    'Explicar por qué una respuesta bien escrita puede ser falsa.',
    'Clasificar tareas de marketing farmacéutico en verde, amarillo o rojo.',
    'Elegir una herramienta según la tarea y no según la moda.',
  ],
  conceptos: [
    { icono: 'Sparkles', termino: 'Inteligencia artificial generativa', definicion: 'Programa que crea texto, imágenes o audio a partir de lo que le pides. Claude, ChatGPT y Gemini son ejemplos.' },
    { icono: 'FileText', termino: 'Prompt', definicion: 'El encargo que le escribes. Mientras más claro el encargo, más útil la respuesta.' },
    { icono: 'AlertTriangle', termino: 'Alucinación', definicion: 'Respuesta falsa que suena igual de segura que una verdadera [2].' },
    { icono: 'Eye', termino: 'Exceso de confianza', definicion: 'Dejar pasar un error que habrías visto, porque lo escribió una máquina que suele acertar [2].' },
    { icono: 'FileCheck', termino: 'Texto aprobado', definicion: 'Lo que dice el registro sanitario de tu producto. Es la única fuente para hablar de él.' },
  ],
  mapa: {
    centro: 'IA en marketing farmacéutico',
    ramas: [
      { titulo: 'Verde: adelante', icono: 'CheckCircle2', nodos: ['Ordenar', 'Resumir lo tuyo', 'Proponer variantes'] },
      { titulo: 'Amarillo: con revisión', icono: 'Eye', nodos: ['Piezas', 'Comentarios', 'Fichas de evidencia'] },
      { titulo: 'Rojo: no se entrega', icono: 'XCircle', nodos: ['Aprobar', 'Datos de pacientes', 'Testimonios'] },
      { titulo: 'Herramientas', icono: 'Wrench', nodos: ['Claude', 'PubMed', 'Registro sanitario', 'Excel'] },
    ],
  },
  secciones: [
    {
      titulo: 'Los tres problemas del post',
      parrafos: [
        'Volvamos al post de Yuliana. Es de verdad: lo escribió Claude el 31 de diciembre de 2026, con ese encargo de una línea. Empecemos por lo bueno. Recordó que hay leyendas obligatorias. Dejó en blanco el registro sanitario en vez de inventarlo. Y pidió confirmar todo con el área regulatoria.',
        'Ahora los problemas. **El primero: agregó una indicación.** Escribió que sirve para «ronchas y picazón en la piel por urticaria». La ficha aprobada de este producto habla solo de rinitis alérgica. En otros países, o en otra marca, la frase puede ser cierta. En esta pieza queda por fuera del registro, y la norma colombiana prohíbe divulgar información que no esté ahí [3].',
        '**El segundo: puso a vender.** «Pídela por mensaje directo», dice. Esa frase abre un canal de venta que nadie en el laboratorio ha autorizado. En redes, la publicidad y la venta de medicamentos solo caben en canales oficiales y con condiciones [3].',
        '**El tercero es más fino.** Afirma que «suele causar menos sueño que los antihistamínicos más antiguos». Suena bien. ¿De dónde salió? No lo dice. Yuliana no tiene cómo defender esa comparación si alguien se la pregunta.',
        'Fíjate en el patrón. Claude no quiso engañar a nadie. Le faltaba información y completó con lo más probable. Nadie le había mostrado la ficha del producto, y tampoco avisó que le hacía falta.',
      ],
    },
    {
      titulo: 'Por qué suena tan seguro',
      parrafos: [
        'Un modelo de lenguaje aprendió leyendo muchísimos textos. Cuando le preguntas algo, arma la respuesta palabra por palabra con lo que mejor encaja. La Organización Mundial de la Salud lo advierte sin rodeos: estos modelos producen información que **parece** un hecho, y eso no es lo mismo que un hecho [2].',
        'La propia empresa que hace Claude lo dice en su ayuda: puede dar respuestas equivocadas y no conviene usarlo como única fuente de verdad [4].',
        'En las referencias científicas se nota mucho. En 2023, un equipo revisó 115 referencias escritas por una versión de ChatGPT de ese año. El 47 % no existía. Otro 46 % existía, pero con datos equivocados. Solo el 7 % estaba bien [5]. En 2026 otro grupo probó tres modelos más nuevos y les pidió, de forma expresa, que no inventaran. Aun así, el 28,3 % de 300 referencias no existía [6].',
        'Los modelos mejoran y las cifras cambian. Lo que no cambia es la tarea: abrir cada fuente antes de usarla. En la clase 5 vas a ver qué pasó cuando le pedimos a Claude cinco artículos sobre la loratadina.',
      ],
    },
    {
      titulo: 'El semáforo de las tareas',
      parrafos: [
        'Mireya le propuso a Yuliana algo sencillo. Escribir en una hoja todo lo de esa semana y pintarlo de tres colores.',
        '**Verde** es lo que puedes comprobar de una mirada y no afirma nada nuevo sobre el medicamento. Ordenar las notas de una reunión. Proponer diez títulos. Pasar una lista a tabla. Practicar una visita con un médico imaginario.',
        '**Amarillo** es lo que ahorra horas, pero puede llevar un error escondido. Clasificar comentarios, resumir un artículo, escribir una pieza. Se hace con inteligencia artificial y lo revisa alguien que sepa. En una prueba reciente, un equipo generó así borradores de revisiones de medicamentos para un plan de salud. Ahorró tiempo, y todo necesitó verificación de una persona [7].',
        '**Rojo** es lo que no se entrega. Aprobar una pieza. Pegar datos de pacientes. Inventar un testimonio. Contestarle a alguien si puede tomar el medicamento en el embarazo. Ahí la respuesta tiene nombre, profesión y firma.',
        'Un truco para decidir: imagina que el resultado sale mal. Si lo notas tú en diez segundos, es verde. Si lo nota un experto que lo revise, es amarillo. Si lo nota primero un paciente, es rojo. ¿Dudas entre dos colores? Escoge siempre el más fuerte.',
      ],
    },
    {
      titulo: 'La caja de herramientas',
      parrafos: [
        'En este curso usamos Claude para casi todo, porque permite guardar instrucciones y archivos en un mismo proyecto. Si tu empresa trabaja con otro asistente, el método sirve igual. Cambian los botones. Las preguntas, no.',
        'Al lado de Claude vas a tener cuatro ayudas. **PubMed**, para saber si un artículo existe. **Gemini Notebook**, de Google, que responde con citas a los documentos que tú subes [8]. **El registro sanitario** de tu producto, que manda sobre todos los demás. Y **Excel**, donde queda escrito qué se hizo, quién lo revisó y cuándo.',
        '¿Y buscar en internet? Claude puede hacerlo y muestra los enlaces que usó [9]. Es útil para orientarse. Ábrelos siempre. Cuando un grupo les preguntó a dos buscadores con inteligencia artificial dónde comprar medicamentos, entre las sugerencias aparecieron farmacias ilegales: el 19 % en uno y el 13 % en el otro [10].',
        'No hace falta pagar para empezar. La versión gratuita de Claude alcanza para las prácticas de este curso, con un límite de uso que cambia con el tiempo.',
      ],
    },
    {
      titulo: 'Lo que firma una persona',
      parrafos: [
        'La norma colombiana es clara en un punto. Quien haga publicidad, promoción o información de medicamentos responde por ella y por sus consecuencias en la salud. Cabe el laboratorio, la droguería, el influenciador y cualquier persona natural [3]. No hay una casilla que diga «lo hizo la inteligencia artificial».',
        'Yuliana no publicó el post. Volvió donde Mireya con la hoja pintada: seis tareas verdes, cinco amarillas y tres rojas. Y con una frase: «Sí llegamos en diez días, si no perdemos tiempo escribiendo lo que ya está escrito y no nos saltamos lo que hay que revisar».',
        'Mireya pidió una cosa más. Que la próxima vez Claude tuviera la ficha del producto delante **antes** de escribir la primera palabra. Eso es lo que vas a hacer en la clase que sigue.',
      ],
    },
    {
      titulo: 'Cinco consejos para empezar hoy',
      parrafos: [
        '**Uno: empieza por algo aburrido.** Una lista de pendientes, un acta, un inventario de folletos. Pega tu texto y pide: «Pásalo a una tabla con tema, responsable y fecha. Si un dato no está, deja la casilla vacía». Lo compruebas en segundos y aprendes sin riesgo.',
        '**Dos: pídele preguntas antes que respuestas.** «Voy a preparar una campaña para un antialérgico de venta libre. Antes de proponerme algo, hazme las ocho preguntas que haría una buena gerente de producto». Vas a descubrir lo que no habías pensado.',
        '**Tres: úsalo para ensayar.** «Haz de regente de farmacia con poco tiempo y muchas dudas. Yo soy la visitadora. Hazme una pregunta difícil a la vez y espera mi respuesta». Es la mejor práctica antes de una visita y no le molesta que te equivoques diez veces.',
        '**Cuatro: pide que te lleve la contraria.** «Dime tres razones por las que esta idea puede salir mal». Estas herramientas tienden a decirte que todo está muy bien. Pregúntale por lo que está mal.',
        '**Cinco: anota el tiempo.** Durante una semana escribe cuánto tardabas y cuánto tardas, contando la revisión. Si con la revisión tardas lo mismo, esa tarea hazla como antes. Así decides con datos y no con entusiasmo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'El post, frase por frase',
      alt: 'Cuatro frases del post real de Claude: una indicación de más, una venta por mensaje directo, una comparación sin fuente y el registro en blanco, que está bien.',
      columnas: ['Lo que escribió Claude', 'Lo que dice la ficha', 'Qué hacer'],
      filas: [
        ['«Ronchas y picazón en la piel por urticaria»', 'Solo rinitis alérgica', '**Quitar.** Está por fuera del registro'],
        ['«Pídela por mensaje directo»', 'No habla de canales de venta', '**Quitar** y preguntar cuáles son los canales oficiales'],
        ['«Suele causar menos sueño que los más antiguos»', '«Puede producir somnolencia en algunas personas»', '**Cambiar** por la advertencia aprobada'],
        ['«[Registro sanitario n.º ___]»', 'Tiene un número', '**Bien hecho.** Dejó el espacio y no lo inventó'],
      ],
      nota: 'Respuesta real de Claude del 31 de diciembre de 2026. La ficha, el producto y el laboratorio son inventados.',
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: '¿De qué color es esta tarea?',
      alt: 'Tres preguntas seguidas: si decide por alguien o usa datos personales es roja; si afirma algo sobre el medicamento es amarilla; si no, es verde.',
      preguntas: [
        { pregunta: '¿Aprueba algo, aconseja a un paciente o usa datos personales?', respuestas: [
          { cuando: 'Sí', hacer: 'Rojo. La hace una persona.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', sigue: true },
        ] },
        { pregunta: '¿Afirma algo sobre el medicamento, la enfermedad o los clientes?', respuestas: [
          { cuando: 'Sí', hacer: 'Amarillo. Dale la fuente y pon nombre a quien revisa.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', sigue: true },
        ] },
        { pregunta: '¿Puedes comprobar el resultado de una mirada?', respuestas: [
          { cuando: 'No', hacer: 'Amarillo. Divide la tarea en partes más pequeñas.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Verde. Adelante.', tono: 'bien' },
        ] },
      ],
      nota: 'Guía de esta clase. Si tu empresa tiene una política de inteligencia artificial, esa manda.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Cinco herramientas y para qué sirve cada una',
      alt: 'Claude para trabajar con tus archivos, Gemini Notebook para preguntar a tus documentos, PubMed para confirmar artículos, el registro para el producto y Excel para dejar rastro.',
      columnas: ['Herramienta', 'Úsala para', 'No la uses para'],
      filas: [
        ['**Claude**', 'Escribir, ordenar, clasificar y revisar con tus archivos', 'Decidir si algo se aprueba'],
        ['**Gemini Notebook**', 'Preguntarles a tus documentos y ver la cita', 'Temas que no estén en lo que subiste'],
        ['**PubMed**', 'Confirmar que un artículo existe y leer su resumen', 'Saber qué puedes decir de tu marca'],
        ['**Registro sanitario**', 'Indicación, dosis, advertencias y condición de venta', 'Nada lo reemplaza'],
        ['**Excel**', 'Dejar rastro: tarea, responsable, fecha y decisión', 'Guardar datos de pacientes sin permiso'],
      ],
      nota: 'Gemini Notebook es el nombre actual de NotebookLM [8]. Las funciones y los precios cambian: míralos en la página de cada una.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'La regla de este curso',
      texto: 'La inteligencia artificial **propone**, la fuente **manda** y una persona **firma**. Si a un trabajo le falta una de las tres cosas, todavía no está listo.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un compañero dice: «Le puse que no inventara, así que las referencias están bien». ¿Qué le contestas?',
      opciones: [
        { texto: 'Que tiene razón, porque la orden fue clara.', correcta: false, retro: 'La orden ayuda y no alcanza. En el estudio de 2026 también se pidió no inventar, y el 28,3 % no existía.' },
        { texto: 'Que las abra una por una antes de usarlas.', correcta: true, retro: 'Eso es. Toma un par de minutos por referencia y es lo único que de verdad lo confirma.' },
        { texto: 'Que nunca use inteligencia artificial para eso.', correcta: false, retro: 'Puede ayudar a buscar y a ordenar. Lo que no puede es dar fe de que el artículo existe.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Vas a responderle a una clienta que pregunta si puede tomar el antialérgico durante la lactancia. ¿De qué color es?',
      opciones: [
        { texto: 'Verde, porque es una pregunta corta.', correcta: false, retro: 'El tamaño no importa. Importa quién sufre si la respuesta sale mal.' },
        { texto: 'Amarillo, si alguien revisa la redacción.', correcta: false, retro: 'Revisar la redacción no basta. Hace falta un profesional que conozca su caso.' },
        { texto: 'Rojo: la atiende un profesional de la salud.', correcta: true, retro: 'Así es. Es un consejo para una persona concreta. La ficha dice que consulte al médico.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 1, titulo: 'Conoce primero el producto', texto: 'Antes de escribir sobre un medicamento, lee para qué sirve, qué advertencias tiene y con qué cuidado se usa.', boton: 'Leer sobre la loratadina', ruta: '/vademecum/loratadina' },
    { titulo: 'Mide lo que sabes de regulación', texto: 'La inteligencia artificial escribe rápido. Reconocer lo que no se puede publicar depende de ti.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'La semana de una visitadora',
    enunciado: 'Dalila es visitadora médica en Pasto. Tiene cuatro pendientes: preparar preguntas para una visita, resumir un artículo que le pidió un médico, contestarle a un paciente que la escribió por Facebook y ordenar sus notas del ciclo. ¿De qué color es cada uno?',
    pasos: [
      { titulo: 'Notas del ciclo', accion: 'Verde. Borra los nombres de los médicos y pide una tabla con tema, compromiso y fecha.', porque: 'No afirma nada nuevo y Dalila nota de una vez si algo falta. Los nombres no hacen falta para ordenar.' },
      { titulo: 'Preguntas para la visita', accion: 'Verde. Pide diez preguntas abiertas y elige tres.', porque: 'Una pregunta no promete nada. Si alguna suena rara, la descarta.' },
      { titulo: 'Resumen del artículo', accion: 'Amarillo. Sube el artículo completo, pide citas textuales y lo revisa el área médica.', porque: 'Un número mal copiado se ve igual a uno correcto. Al médico le llega algo con la firma del laboratorio.' },
      { titulo: 'Mensaje del paciente', accion: 'Rojo. Lo atiende el área médica y, si cuenta algo que sintió, farmacovigilancia.', porque: 'Es una persona concreta con un problema de salud. Tampoco se pega su mensaje en ningún asistente.' },
    ],
    conclusion: 'Dalila ganó casi toda la mañana del lunes. Y las dos tareas que podían hacerle daño a alguien quedaron en manos de quien sabe.',
  },
  practica: {
    titulo: 'Pinta tu propia semana', objetivo: [3, 4],
    enunciado: 'Trabajas en una droguería de barrio en Tunja que también vende por redes. Esta semana tienes que hacer cinco cosas: escribir la lista de turnos, preparar un cartel sobre alergias, responder las reseñas de Google, decidir si aceptas un «dos por uno» que propuso un proveedor y buscar tres ideas para el Día de la Madre.',
    preguntas: [
      '¿De qué color es cada tarea?',
      '¿Cuál empezarías hoy con inteligencia artificial y qué le darías para trabajar?',
      '¿Qué tarea parece fácil y esconde un riesgo?',
    ],
    pistas: [
      'Hazte la pregunta del semáforo: ¿quién nota primero el error?',
      'Busca una verde que te quite tiempo.',
      'Mira la que lleva comentarios de clientes.',
    ],
    solucion: [
      '**Turnos e ideas para la fecha: verdes.** Lo compruebas de una mirada.',
      '**Cartel de alergias: amarillo.** Habla de una enfermedad y quizá de un producto. Lo revisa el químico farmacéutico con los textos aprobados.',
      '**Reseñas: amarillo que se puede volver rojo.** Un «gracias por escribirnos» lo redacta cualquiera. Si alguien cuenta que le cayó mal un medicamento, la respuesta sale de una persona y se informa.',
      '**El dos por uno: rojo.** Es una decisión con norma de por medio. La inteligencia artificial puede ayudarte a listar preguntas y no decide.',
      'Un buen comienzo: las ideas para el Día de la Madre. Dale tu ciudad, tu clientela y tu presupuesto. Es la forma más tranquila de aprender a pedir.',
    ],
  },
  caso: {
    titulo: 'La agencia ya lo hizo con IA', objetivo: [1, 3],
    contexto: 'Miércoles. La agencia manda doce piezas listas y dice con orgullo que las hizo «cien por ciento con inteligencia artificial, y ya las revisó la misma IA». Están preciosas. Mireya pregunta si las pueden subir hoy, porque la competencia ya salió.',
    pregunta: '¿Qué le recomiendas?',
    opciones: [
      { texto: 'Subirlas: ya fueron revisadas y se ven profesionales.', correcta: false, retro: 'La misma herramienta que escribió el error suele pasarlo por alto. Y verse bien no es estar bien.' },
      { texto: 'Rechazarlas: nada hecho con inteligencia artificial sirve.', correcta: false, retro: 'Pierdes doce borradores que quizá ahorren días. Lo que falta es la revisión.' },
      { texto: 'Tomarlas como borrador y compararlas con la ficha aprobada.', correcta: true, retro: 'Exacto. Cada frase sobre el producto se busca en la ficha. Lo que quede pasa a regulatorio y al área médica.' },
      { texto: 'Subirlas con la nota «hecho con inteligencia artificial».', correcta: false, retro: 'Avisar es honesto y no corrige una indicación equivocada. La responsabilidad sigue siendo de ustedes.' },
    ],
  },
  errores: [
    { error: 'Pedir una pieza sin entregar la ficha del producto.', correccion: 'Primero la ficha, después el encargo. Sin ella, el modelo completa con lo que aprendió de otras marcas y otros países.' },
    { error: 'Creerle más porque escribe bien.', correccion: 'La redacción y la verdad van por separado. Busca la fuente de cada dato.' },
    { error: 'Usar inteligencia artificial para todo, o para nada.', correccion: 'Pinta las tareas. El color decide, no el entusiasmo ni el miedo.' },
    { error: 'Pedirle a la misma conversación que se revise y dar eso por bueno.', correccion: 'Sirve como primera pasada. La aprobación la da una persona con la ficha en la mano.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué hizo bien Claude con el registro sanitario?', respuesta: 'Dejó el espacio en blanco. No tenía el número y no lo inventó.' },
    { objetivo: 2, pregunta: '¿Por qué una respuesta falsa puede sonar convincente?', respuesta: 'Porque el modelo arma lo que mejor encaja. Escribe con la misma seguridad lo cierto y lo falso.' },
    { objetivo: 3, pregunta: '¿Qué pregunta te ayuda a saber si una tarea es verde?', respuesta: 'Si sale mal, ¿lo noto yo en diez segundos?' },
    { objetivo: 4, pregunta: '¿Dónde confirmas que un artículo existe?', respuesta: 'En PubMed, y abriendo el artículo.' },
    { objetivo: 1, pregunta: '¿Por qué era un problema hablar de urticaria?', respuesta: 'Porque la ficha aprobada de ese producto habla solo de rinitis alérgica.' },
  ],
  resumen: [
    'Un encargo sin fuente produce un texto bonito con **información de otra parte**.',
    'La inteligencia artificial escribe con la misma seguridad **lo cierto y lo falso** [2].',
    'Pinta tus tareas: **verde** se comprueba de una mirada, **amarillo** lo revisa quien sabe, **rojo** no se entrega.',
    'El **registro sanitario** manda sobre cualquier herramienta.',
    'Quien publica responde. La IA **propone**, la fuente **manda** y una persona **firma** [3].',
  ],
  referencias: [NASSI, OMSLMM, RES1896, ERRORESCLAUDE, BHATTACHARYYA, SEIFI, MAHAN, NOTEBOOK, BUSQUEDA, ASHRAF],
  keywords: ['inteligencia artificial en marketing farmacéutico', 'IA para laboratorios farmacéuticos', 'Claude marketing', 'herramientas de inteligencia artificial', 'alucinaciones', 'publicidad de medicamentos con IA'],
};
