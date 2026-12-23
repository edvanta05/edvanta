/**
 * Clase 11. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: Wood 2017, Zand 2025, Schwappach 2019, Weske 2018 y las partes citadas de la
 * Resolución 1160, la Resolución 3619 e ICH Q10.
 * Solo resumen: Srigley 2014 y Charoo 2023. Solo resumen y leyendas: Krompholz 2026.
 *
 * Ninguno de esos estudios se hizo con auditores farmacéuticos: son profesionales que recetan,
 * higiene de manos en hospitales, estudiantes de medicina y auditorías internas de un hospital.
 * La clase lo dice. Wood 2017 es una asociación, no una causa.
 *
 * Los principios de ISO 19011 (integridad, confidencialidad) se explicaron en la clase 2, con la
 * misma aclaración: aquí solo se nombran.
 *
 * La planta de Montelíbano, sus personas, los registros y los diálogos son inventados. Los
 * pasos ante una negativa o una posible falsificación son una propuesta nuestra.
 */
import { WOOD, R3619, SRIGLEY, ZAND, SCHWAPPACH, WESKE, R1160, KROMPHOLZ, CHAROO, Q10, ISO19011 } from './fuentes.mjs';

export default {
  titulo: 'Ética, comunicación y comportamiento del auditor en campo',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. Con esta clase cerramos la segunda unidad. Ya tienes el programa, los objetivos, las prioridades y el equipo. Falta lo que pasa cuando llegas y hay personas de verdad al frente: alguien que te invita a almorzar, alguien que se queda callado y alguien que te cierra una puerta.' },
  objetivo: 'El objetivo de esta clase es que sepas qué decir y qué hacer en los momentos incómodos de una auditoría, sin perder la evidencia, el respeto ni la independencia.',
  gancho: {
    titulo: '«Sí, señora»',
    texto: '«¿Aquí limpian la llenadora todos los días?», pregunta Belkis. «Sí, señora», contesta el operario, y mira de reojo a su supervisor. Son las once y media en Montelíbano y el calor aprieta. Belkis es microbióloga. Vino a auditar una planta que le envasa antisépticos a su empresa. En la mesa la espera una caja envuelta en papel de regalo. El gerente aparece sonriente: «Doctora, ya reservé junto al río. El bocachico de aquí es otra cosa». En la mano, ella tiene el registro de limpieza del mes. Treinta firmas. Todas a las siete en punto. Todas con el mismo esfero.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/area-habilidades.webp', ancho: 880, alto: 815,
      alt: 'Un hombre de bata blanca conversa con dos mujeres sentadas frente a él y explica algo con las manos.',
      pie: 'Una auditoría se hace conversando. Cómo te sientas y cómo preguntas también cambia lo que vas a encontrar.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/higiene-observada-y-sin-saberlo.webp', ancho: 734, alto: 369,
      alt: 'Barras que comparan cómo se limpian las manos cuando se saben observadas y cuando no. Con alcohol: 96,3 por ciento observadas y 83,3 sin saberlo. Con agua y jabón: 3,7 y 16,7 por ciento.',
      pie: 'A la izquierda, personal de cuidados intensivos que sabía que lo miraban. En el centro, personal que no lo sabía. La barra oscura es la limpieza con alcohol. En este hospital la cantidad de veces casi no cambió. Cambió la manera de hacerlo [4].',
      credito: { fuente: 'Zand F, Sanaei A, Asmarian N, et al. GMS Hyg Infect Control. 2025;20:Doc64, figura 1', url: 'https://doi.org/10.3205/dgkh000593', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/razones-para-callar.webp', ancho: 760, alto: 552,
      alt: 'Barras con las razones por las que estudiantes de medicina no hablaron de un problema de seguridad. La más alta, de color rojo, es no saber cómo va a reaccionar la otra persona, con cerca de 69 por ciento.',
      pie: 'Por qué se callaron unos estudiantes de medicina ante algo inseguro. De izquierda a derecha: no estar seguros del riesgo, temer una mala reacción, tener al paciente presente, no saber cómo decirlo y creer que no sirve. La última y más alta es no saber cómo va a reaccionar el otro [5].',
      credito: { fuente: 'Schwappach D, Sendlhofer G, Kamolz LP, et al. PLoS One. 2019;14(9):e0222461, figura 1', url: 'https://doi.org/10.1371/journal.pone.0222461', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/cuatro-expertos-mismo-grafico.webp', ancho: 800, alto: 361,
      alt: 'Cuatro copias de la misma gráfica de laboratorio, con picos. En cada una, líneas verticales de distinto color marcan dónde empieza y termina cada pico según una persona experta. Las cuatro son diferentes.',
      pie: 'La misma gráfica de laboratorio, marcada por personas expertas distintas. Cada línea de color dice dónde empieza o termina un pico. Ninguna copia es igual a otra, y nadie hizo trampa [7]. Antes de pensar en mala fe, pregunta con qué criterio se trabajó.',
      credito: { fuente: 'Krompholz M, Blanc T, Lu H, et al. Electrophoresis. 2026;47(4):276–94, figura 4', url: 'https://doi.org/10.1002/elps.70077', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Qué habrías hecho tú con el almuerzo junto al río?',
      respuesta: 'Muchas personas dirían que un almuerzo no las cambia. Casi todas lo dicen. En la clase verás qué pasa cuando alguien lo mide.',
    },
    {
      pregunta: 'El operario contestó que sí. ¿Qué te dice esa respuesta?',
      respuesta: 'Muy poco. Contestó la única respuesta posible a una pregunta que ya la traía puesta, y además con su jefe al lado.',
    },
  ],
  objetivos: [
    'Decidir qué hacer ante un regalo, una invitación o una relación que pueda afectar tu juicio.',
    'Reconocer cómo tu presencia cambia lo que observas y compensarlo con otras fuentes.',
    'Transformar preguntas cerradas en preguntas que invitan a contar.',
    'Actuar con calma ante una negativa de acceso o un registro que no cuadra, sin acusar y sin perder la evidencia.',
  ],
  conceptos: [
    { icono: 'Scale', termino: 'Conflicto de interés', definicion: 'Una relación o un beneficio que puede inclinar tu juicio, aunque tú creas que no.' },
    { icono: 'Eye', termino: 'Efecto Hawthorne', definicion: 'El cambio de comportamiento de quien sabe que lo están mirando [1].' },
    { icono: 'Users', termino: 'Pregunta abierta', definicion: 'La que no se puede contestar con sí o no. Suele empezar con «cuénteme» o «muéstreme».' },
    { icono: 'Database', termino: 'Integridad de datos', definicion: 'Que un registro cuente lo que ocurrió de verdad, completo, cuando ocurrió y por quien lo hizo.' },
  ],
  mapa: {
    centro: 'En campo',
    ramas: [
      { titulo: 'Cuidar tu juicio', icono: 'Scale', nodos: ['Regalos', 'Comidas', 'Amistades y deudas'] },
      { titulo: 'Cuidar lo que ves', icono: 'Eye', nodos: ['Quedarte más tiempo', 'Volver en otro turno', 'Cruzar con registros'] },
      { titulo: 'Cuidar a quien responde', icono: 'Users', nodos: ['Explicar a qué vienes', 'Preguntar abierto', 'No exponer a nadie'] },
      { titulo: 'Cuando se complica', icono: 'AlertTriangle', nodos: ['Me niegan el acceso', 'Algo no cuadra', 'Me presionan'] },
    ],
  },
  secciones: [
    {
      titulo: 'El almuerzo junto al río',
      parrafos: [
        'Belkis tenía hambre, y el gerente parecía sincero. ¿Qué tiene de malo un pescado?',
        'En Washington, unos investigadores compararon quiénes recibían regalos de la industria farmacéutica y qué recetaban. Entre los que no recibían nada, una de cada cuatro recetas era de marca. Entre los que recibían regalos pequeños, menos de quinientos dólares en todo el año, eran tres de cada diez. Con regalos grandes, cuatro [2].',
        'Es una asociación y no demuestra la causa. Puede que a quien ya recetaba marcas lo invitaran más. Y son profesionales que recetan, no auditores. Pero los mismos autores recuerdan algo que incomoda: quienes reciben invitaciones suelen estar convencidos de que a ellos no los afectan [2].',
        'Por eso la regla no puede depender de lo fuerte que te sientas. Para los laboratorios de control de calidad, la norma colombiana lo dice con claridad: el personal no debe estar sometido a presiones comerciales, políticas o financieras, ni a conflictos de interés que dañen la calidad de su trabajo [3]. Es una buena regla para cualquiera que audite.',
        'Belkis contestó sin drama: «Qué amable. Me encantaría conocer el río cuando no venga a auditar. Hoy prefiero almorzar aquí con la gente, y pago lo mío». La caja quedó en la mesa. «Muchas gracias, pero no la puedo recibir. Es regla de mi empresa». Echarle la culpa a la regla funciona, y ayuda más si la regla existe por escrito. Si la tuya no la tiene, propónla. Y lo que te ofrezcan, cuéntalo ese mismo día a quien maneja el programa.',
      ],
    },
    {
      titulo: 'Nadie trabaja igual cuando lo miran',
      parrafos: [
        'Mientras Belkis estuvo junto a la llenadora, todos se lavaron las manos. Dos veces. ¿Siempre será así?',
        'En un hospital universitario instalaron un sistema electrónico que contaba cada uso de los dispensadores de alcohol y jabón. Cuando había un auditor a la vista, los dispensadores se usaban casi tres veces más que cuando no estaba [1]. La gente no mentía. Sencillamente se portaba como quien tiene visita. A ese cambio se le llama **efecto Hawthorne**.',
        'No pasa siempre igual. En unas unidades de cuidados intensivos de Irán, el personal se limpió las manos casi con la misma frecuencia cuando lo sabía y cuando no. Lo que cambió fue el método: a la vista de los observadores usaban más el alcohol [4]. El mismo efecto, con otra cara.',
        '¿Qué haces con eso? Primero, acéptalo: lo que ves es la mejor versión del día. Si la mejor versión tiene un problema, el problema es serio. Después, compénsalo. Quédate más de lo que esperan, porque actuar cansa. Vuelve en otro turno. Y cruza lo que ves con algo que no sepa que lo miran: el consumo de detergente, las alarmas guardadas, la hora de un registro electrónico.',
        'Belkis pidió la salida de detergente del almacén. En todo el mes habían entregado lo necesario para unas doce limpiezas. El registro tenía treinta.',
      ],
    },
    {
      titulo: 'Preguntar para que te cuenten',
      parrafos: [
        'Vuelve al «sí, señora». La pregunta de Belkis solo tenía una respuesta segura. Además, el supervisor estaba a un metro.',
        'La gente calla por razones muy humanas. En un hospital universitario de Austria, más de la mitad de los estudiantes encuestados había callado en el último mes una preocupación por la seguridad de un paciente. La razón más repetida fue no saber cómo iba a reaccionar la otra persona [5]. Contestó uno de cada cuatro, así que es una pista y no una medida exacta. Fíjate en qué dice la pista. Lo que frena a la gente es la **incertidumbre**. Y esa la puedes bajar tú.',
        'Preséntate. Di a qué vienes y qué vas a hacer con lo que te cuenten. «Estoy revisando cómo se limpia la máquina, no cómo trabaja usted. Usted la conoce mejor que nadie». Después cambia el verbo: en lugar de «¿limpian?», prueba con «muéstreme cómo la limpia». Y cuando te contesten, espera. Dos segundos de silencio traen a menudo la frase que faltaba.',
        '¿Y el supervisor? Pídele algo útil: «¿Me ayuda a buscar los registros de abril mientras converso con él?». Así nadie queda señalado.',
        'Ser amable tiene su límite, y conviene saberlo. En un hospital de los Países Bajos, todos los auditores internos conversaban y sugerían en vez de amenazar. Sirvió con los jefes que ya querían mejorar. Con los demás, no bastó [6]. La buena conversación consigue información. El cambio lo sostiene el programa, con sus fechas y con la dirección detrás.',
      ],
    },
    {
      titulo: 'Cuando algo no cuadra',
      parrafos: [
        'Treinta firmas a las siete en punto. Doce limpiezas de detergente. La palabra ya te está rondando: **falsificación**. Guárdala un momento.',
        'Lo primero es revisar otras explicaciones. ¿Se compró detergente por otro lado? ¿El formato pide la hora del turno y no la de la limpieza? Hay diferencias que asustan y tienen una razón sencilla. Un grupo internacional le pasó las mismas gráficas de laboratorio a varias personas expertas, y cada una marcó los picos a su manera [7]. Eso habla de un criterio por acordar. No de un engaño.',
        'Pregunta entonces por los hechos, sin adjetivos. «El registro muestra treinta limpiezas y del almacén salió detergente para doce. Ayúdeme a entenderlo». Esa frase deja espacio para que te expliquen. «Usted falsificó esto» lo cierra, y además afirma algo que no has demostrado: quién fue y por qué.',
        'Si la duda sigue, protege la evidencia. Anota el número del registro, pide una copia, escribe la hora y quién estaba. No te lleves el original y no dejes que lo «arreglen». Avísale el mismo día a quien lidera la auditoría. Puede haber producto en riesgo, y eso no espera al informe. La guía ICH Q10 pide que haya un camino para que los problemas de calidad lleguen a tiempo a quien decide [8].',
        'Vale la pena mirar más hondo. Una revisión sobre integridad de datos concluye que la mayoría de estos problemas nace de la cultura, el liderazgo, los procesos o la tecnología [9]. Una persona inventó una firma, sí. ¿Quién hizo que inventarla fuera más fácil que decir «hoy no alcanzamos»?',
      ],
    },
    {
      titulo: 'Cuando te dicen que no, y cómo irse bien',
      parrafos: [
        'A las tres, Belkis pidió ver el cuarto de lavado. «Está en mantenimiento», dijo el gerente. Ella no levantó la voz. Preguntó qué trabajo se hacía, desde cuándo, y si podía mirar desde la puerta. Recordó que el contrato permite auditar esas instalaciones, como pide la Resolución 1160 cuando se contrata la producción [10]. Y agregó lo único que no se negocia: «Si no puedo verlo, tengo que escribirlo. ¿Prefiere que busquemos otra hora?».',
        'Funcionó. Media hora después entraron. La manguera tenía un acople roto desde hacía tres semanas. Para limpiar la llenadora había que desarmarla a mano, y eso tomaba dos horas que nadie tenía.',
        'También llegan presiones más suaves. «No ponga eso, que nos cierran». «Somos amigos, ¿no?». Contesta con lo que puedes dar: el hecho completo, el contexto y la oportunidad de comentarlo antes del informe. Lo que no puedes dar es silencio.',
        'Y cuida lo que te confían. Al final, el operario le contó que llevaban semanas avisando del acople. Belkis buscó la prueba en los reportes de mantenimiento y escribió el hallazgo con ellos. El nombre de él no aparece. La norma de los laboratorios de control pide políticas para proteger la información confidencial [3], y la confidencialidad está entre los principios de la ISO 19011 [11]. Aquí hay además una razón sencilla. Si lo expones, nadie volverá a contarle nada a nadie.',
        'Antes de irse, Belkis reunió al gerente, al supervisor y al operario. Dijo lo que vio, sin rodeos, y también lo que encontró bien. El gerente se quedó callado un rato. Luego preguntó cuánto costaba un acople. Costaba menos que el almuerzo junto al río.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Con el auditor a la vista y sin él',
      alt: 'Usos de cada dispensador por hora en un hospital: 3,75 con el auditor a la vista y 1,48 cuando no estaba a la vista.',
      eje: 'Usos de cada dispensador por hora',
      barras: [
        { etiqueta: 'Auditor a la vista', valor: 3.75, rotulo: '3,75', tono: 'bien' },
        { etiqueta: 'Sin auditor a la vista', valor: 1.48, rotulo: '1,48', tono: 'alerta' },
      ],
      nota: 'Es higiene de manos en un hospital. En tu planta la diferencia puede ser otra, o ninguna.',
      fuente: 'Srigley y colaboradores, 2014 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'La misma duda, preguntada de otra manera',
      alt: 'Cuatro preguntas cerradas y su versión abierta, con lo que cada una permite descubrir.',
      columnas: ['Pregunta que se cierra', 'Pregunta que abre', 'Qué puedes descubrir'],
      filas: [
        ['¿Limpian la máquina todos los días?', 'Muéstreme cómo la limpia y qué necesita para hacerlo', 'Que falta tiempo, una herramienta o un repuesto'],
        ['¿Conoce el procedimiento?', '¿Qué hace cuando el procedimiento no alcanza?', 'Los atajos que todos usan y nadie escribió'],
        ['¿Todo bien con este equipo?', 'Cuénteme la última vez que falló', 'Una falla que no se reportó'],
        ['¿Usted reporta los problemas, cierto?', '¿Qué pasó la última vez que reportó algo?', 'Si reportar sirve o trae regaños'],
      ],
      nota: 'Ejemplos nuestros. La clase sobre técnicas de entrevista, en la próxima unidad, los trabaja con más calma.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Un registro no cuadra. ¿Qué hago ahora?',
      alt: 'Flujo de tres preguntas: si hay una explicación sencilla, si puede haber producto o pacientes en riesgo y si la evidencia quedó protegida.',
      preguntas: [
        { pregunta: 'Pregunté por los hechos. ¿Hay una explicación que se pueda comprobar?', respuestas: [
          { cuando: 'Sí, y la comprobé', hacer: 'Escríbela. Quizá haya que mejorar el formato o el criterio.', tono: 'bien' },
          { cuando: 'No, o solo me la dijeron', hacer: 'Protege la evidencia: número de registro, copia, hora y personas presentes.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Puede haber producto o pacientes en riesgo?', respuestas: [
          { cuando: 'Sí', hacer: 'Avisa hoy mismo a quien lidera y a la persona responsable de liberar el producto.', tono: 'alto' },
          { cuando: 'No lo sé', hacer: 'Trátalo como si la respuesta fuera sí hasta aclararlo.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Avisa a quien lidera y sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Puedo escribirlo sin nombrar intenciones?', respuestas: [
          { cuando: 'Sí', hacer: 'Escribe qué dice cada fuente y en qué no coinciden.', tono: 'bien' },
          { cuando: 'No, me sale una acusación', hacer: 'Vuelve a los hechos. Investigar quién y por qué le toca a la empresa, con su procedimiento.', tono: 'alerta' },
        ] },
      ],
      nota: 'Es una propuesta nuestra. Revisa qué ordena el procedimiento de tu empresa y qué dice el contrato.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Nunca prometas secreto total',
      texto: 'Si alguien te pide que no cuentes algo, no digas que sí de inmediato. Explica que harás lo posible por cuidar su nombre, pero que un riesgo para los pacientes tendrás que informarlo.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Al terminar una auditoría, un proveedor te regala una libreta y un esfero con su logo. ¿Qué haces?',
      opciones: [
        { texto: 'Aceptarlos en silencio, porque valen muy poco y nadie cambia por una libreta.', correcta: false, retro: 'Puede que tu empresa lo permita. Lo que falla es el silencio y la confianza en que a ti no te afecta.' },
        { texto: 'Seguir la regla escrita de tu empresa y contar lo que te ofrecieron.', correcta: true, retro: 'La regla decide por ti y contarlo te protege. Si no hay regla, agradece, no lo recibas y propón que se escriba una.' },
        { texto: 'Aceptarlos y sumarlos al informe como una buena práctica del proveedor.', correcta: false, retro: 'Un regalo no es evidencia de calidad. Mezclarlo con el informe le quita seriedad a lo demás.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Durante tu visita, todos usan los guantes de manera impecable. ¿Cómo sabrías si es así un martes cualquiera?',
      opciones: [
        { texto: 'Preguntándole al jefe del área si siempre los usan de esa manera.', correcta: false, retro: 'Te dará su opinión, y seguramente será buena. Hace falta algo que no dependa de lo que él crea.' },
        { texto: 'Dándolo por cierto, porque lo viste tú mismo durante toda la mañana.', correcta: false, retro: 'Viste una mañana con visita. Es información real sobre un día especial.' },
        { texto: 'Comparando cuántos guantes se gastan al mes con cuántos se necesitarían.', correcta: true, retro: 'El consumo no sabe que lo miran. Es la misma idea del detergente en Montelíbano.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Quieres saber si un operario reporta las fallas pequeñas. ¿Qué pregunta te dará más información?',
      opciones: [
        { texto: '«¿Qué pasó la última vez que reportó una falla pequeña?»', correcta: true, retro: 'Pide una historia concreta. Si no hay historia, o si terminó en regaño, ya aprendiste algo importante.' },
        { texto: '«Usted siempre reporta las fallas pequeñas, ¿cierto?»', correcta: false, retro: 'La respuesta viene incluida. Solo queda decir que sí.' },
        { texto: '«¿Por qué aquí nadie reporta las fallas pequeñas?»', correcta: false, retro: 'Es abierta, pero acusa. La persona va a defenderse antes que a contar.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Practica cómo decir lo difícil', texto: 'El Curso de Comunicación Asertiva te da herramientas para preguntar, poner límites y decir que no sin pelear. Te servirá dentro y fuera de una auditoría.', boton: 'Conocer el curso', ruta: '/curso-de-comunicacion-asertiva' },
    { titulo: 'Cierra la unidad con el examen', texto: 'Resuelve otra vez el examen de calidad farmacéutica y compáralo con tu primer intento. Fíjate en cuáles respuestas cambiaste y por qué.', boton: 'Resolver el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La hora que no podía ser',
    enunciado: 'En otra auditoría, Belkis revisa el registro de temperatura de una nevera de reactivos. La lectura de las seis de la tarde del viernes ya está anotada: cuatro grados, con firma. Son las tres de la tarde del viernes. La analista que firmó está al lado, y se pone roja.',
    pasos: [
      { titulo: 'Respirar y mirar los hechos', accion: 'Confirma la fecha, la hora de su reloj y la línea exacta del registro. Anota las tres cosas.', porque: 'Con la cara de la otra persona al frente es fácil correr. Primero hay que estar seguro de lo que se ve.' },
      { titulo: 'Preguntar sin adjetivos', accion: 'Dice: «Veo la lectura de las seis y son las tres. Cuénteme cómo se llena este registro».', porque: 'Describe y abre. No dice «mintió» ni «falsificó».' },
      { titulo: 'Escuchar la historia completa', accion: 'La analista cuenta que sale a las cuatro. La lectura de las seis le toca a un turno que se eliminó en agosto, y nadie cambió el formato.', porque: 'Muchos problemas de integridad de datos vienen de cómo está organizado el trabajo [9].' },
      { titulo: 'Medir el riesgo', accion: 'Pide los datos del registrador electrónico de la nevera. Las temperaturas de las seis, de agosto a hoy, estuvieron bien.', porque: 'Hay que saber si algún reactivo se dañó. Otra fuente lo responde sin depender de la memoria.' },
      { titulo: 'Escribir lo que es', accion: 'Redacta: «El registro del viernes tenía anotada a las 3 p. m. la lectura de las 6 p. m. El formato exige una lectura para un turno que ya no existe». Avisa ese día a quien lidera.', porque: 'El hallazgo es serio y queda completo: el dato no es real, y el sistema empujaba a inventarlo.' },
    ],
    conclusion: 'El laboratorio quitó la lectura imposible y usó la del registrador. La analista recibió capacitación y también una disculpa. El hallazgo no se suavizó. Se entendió.',
  },
  practica: {
    titulo: 'Tres momentos, tres respuestas', objetivo: [1, 3, 4],
    enunciado: 'Auditas a un proveedor de empaques. Uno: el gerente te cuenta que está buscando a alguien con tu perfil y te pregunta cuánto ganas. Dos: una operaria a la que le preguntas por los rechazos contesta «eso pregúnteselo al ingeniero». Tres: te dicen que no puedes ver el área de reproceso «por seguridad industrial».',
    preguntas: [
      '¿Qué le contestas al gerente y qué haces después?',
      '¿Cómo seguirías la conversación con la operaria?',
      'Escribe lo que dirías ante la negativa y lo que pondrías en el informe si se mantiene.',
    ],
    pistas: [
      'Una oferta de trabajo también es un beneficio.',
      'Quizá ella no sabe qué va a pasar con lo que diga.',
      'La seguridad industrial es un motivo serio. ¿Qué se necesitaría para entrar con seguridad?',
    ],
    solucion: [
      '**Al gerente:** «Le agradezco. Mientras lo esté auditando no puedo hablar de eso». Ese mismo día se lo cuentas a quien maneja el programa, para que decida si debes seguir.',
      '**Con la operaria:** explícale a qué vienes y pídele algo que pueda mostrar. «No busco a quién culpar. ¿Me enseña qué hace cuando sale un empaque torcido?». Si no quiere, respétalo y busca otra fuente.',
      '**Ante la negativa:** «Entiendo. ¿Qué equipo de protección se necesita? ¿Puedo verla desde la entrada, o venir en otro momento?».',
      '**En el informe, si se mantiene:** «No se permitió el ingreso al área de reproceso. Motivo informado: seguridad industrial. Se ofrecieron tres alternativas y no se aceptaron. El área queda sin revisar».',
      'Lee tus frases en voz alta. Si suenan a regaño, quítales un adjetivo.',
    ],
  },
  caso: {
    titulo: 'La llamada de las nueve de la noche', objetivo: [1, 4],
    contexto: 'Belkis ya entregó el borrador del informe. A las nueve de la noche la llama el gerente de la planta: «Doctora, si eso sale así perdemos el contrato, y aquí trabajan sesenta familias. Ponga que la limpieza era incompleta y quite lo de las firmas. Nadie se enfermó».',
    pregunta: '¿Qué debería hacer Belkis?',
    opciones: [
      { texto: 'Quitar lo de las firmas, porque el acople ya se reparó y sesenta familias pesan más.', correcta: false, retro: 'La preocupación es real y merece respeto. Pero la empresa que recibe el producto decidiría sin saber que los registros no eran ciertos.' },
      { texto: 'Mantener el hallazgo, incluir la reparación y contarle la llamada a quien maneja el programa.', correcta: true, retro: 'El informe queda completo: lo que se encontró y lo que ya se corrigió. Eso también ayuda a la planta. Y la presión deja de ser un secreto entre dos.' },
      { texto: 'Endurecer el informe y describir la llamada como una prueba más de la mala fe de la planta.', correcta: false, retro: 'La llamada se informa a quien corresponde. Usarla para subir el tono convierte el informe en un castigo.' },
      { texto: 'No contestar más llamadas y dejar que la planta se entere cuando reciba el informe final.', correcta: false, retro: 'Callar no la protege. La planta tiene derecho a comentar los hechos antes del informe, por el camino acordado.' },
    ],
  },
  errores: [
    { error: 'Confiar en que a ti un regalo no te afecta.', correccion: 'Casi todo el mundo cree lo mismo [2]. Sigue una regla escrita y cuenta lo que te ofrecen.' },
    { error: 'Pensar que lo que viste es lo de todos los días.', correccion: 'Viste un día con visita. Compáralo con consumos, alarmas y registros electrónicos.' },
    { error: 'Hacer preguntas que ya traen la respuesta.', correccion: 'Cambia «¿limpian?» por «muéstreme cómo limpia». Y después guarda silencio un momento.' },
    { error: 'Acusar a alguien de falsificar en plena visita.', correccion: 'Describe en qué no coinciden las fuentes, protege la evidencia y avisa. Quién y por qué se investiga después.' },
    { error: 'Poner en el informe el nombre de quien te contó algo en confianza.', correccion: 'Úsalo como pista y busca una prueba que se sostenga sola.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Te ofrecen un beneficio durante una auditoría. ¿Qué dos cosas haces siempre?', respuesta: 'Aplicas la regla escrita de tu empresa y se lo cuentas ese mismo día a quien maneja el programa.' },
    { objetivo: 2, pregunta: '¿Qué es el efecto Hawthorne y cómo lo compensas?', respuesta: 'Es el cambio de comportamiento de quien se sabe observado. Se compensa quedándose más tiempo, volviendo en otro turno y usando datos que no dependen de tu visita.' },
    { objetivo: 3, pregunta: 'Convierte en abierta esta pregunta: «¿Verifican la balanza?».', respuesta: 'Por ejemplo: «Muéstreme cómo la verificó hoy» o «Cuénteme qué hace si la balanza no da el peso esperado».' },
    { objetivo: 4, pregunta: '¿Por qué conviene no usar la palabra «falsificado» durante la visita?', respuesta: 'Porque afirma una intención que todavía no se ha demostrado y cierra la conversación. Los hechos se pueden describir sin ella.' },
    { objetivo: 4, pregunta: 'No te dejan entrar a un área y no aceptan alternativas. ¿Qué escribes?', respuesta: 'Que el área no se revisó, el motivo que te dieron y las alternativas que propusiste.' },
  ],
  resumen: [
    'Los regalos pequeños también se asocian con decisiones distintas. **Decide la regla**, no tu fuerza de voluntad [2].',
    'Lo que ves en una visita es **la mejor versión del día**. Crúzalo con datos que no sepan que los miran [1].',
    'La gente habla cuando sabe **qué va a pasar** con lo que diga. Explícalo y pregunta abierto [5].',
    'Si algo no cuadra: **hechos, evidencia y aviso el mismo día**. Las acusaciones no van en la visita.',
    'Firmeza con lo que encontraste y **respeto** con quien lo hizo. Las dos caben en la misma frase.',
  ],
  referencias: [
    SRIGLEY,
    WOOD,
    R3619('Anexo técnico 1, numeral 1.3 (b) y (c)'),
    ZAND,
    SCHWAPPACH,
    WESKE,
    KROMPHOLZ,
    Q10('Numeral 2.5, comunicación interna'),
    CHAROO,
    R1160('Anexo 1, numeral 7, producción y análisis por contrato'),
    ISO19011('Índice de la vista previa pública. La norma completa es de pago'),
  ],
  keywords: [
    'ética del auditor', 'comportamiento del auditor', 'conflicto de interés en auditoría', 'efecto Hawthorne auditoría',
    'preguntas abiertas auditoría', 'falsificación de registros', 'integridad de datos', 'negativa de acceso auditoría',
  ],
};
