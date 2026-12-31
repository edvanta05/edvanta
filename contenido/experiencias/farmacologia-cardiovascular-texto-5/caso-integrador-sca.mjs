/**
 * Fuentes abiertas el 26-dic-2026.
 *
 * Texto en PubMed Central: Sethi 2026 (metas de colesterol y estrategia de combinación),
 * Bytyçi 2022 (intolerancia a estatinas) y Awdishu 2025 (KDIGO 2024 para farmacéuticos).
 * Fichas técnicas en CIMA: Atorvastatina Cinfa y Trangorex. Página del Invima sobre el
 * Programa Nacional de Farmacovigilancia, leída el 26-dic-2026.
 *
 * NO se abrieron: las guías de síndrome coronario agudo ni las de insuficiencia cardiaca;
 * los cuatro pilares se mencionan como marco, sin cifras de ensayos.
 *
 * El paciente y sus datos son inventados; reúnen situaciones vistas en las clases anteriores.
 */
export default {
  titulo: 'Caso integrador: paciente post-SCA con HTA, dislipidemia e IC',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida a la última clase del Curso de Farmacología Cardiovascular. No hay tema nuevo: hay un paciente. Vas a acompañar a un hombre que sale del hospital después de un infarto, con ocho medicamentos y una familia asustada. Todo lo que viste en el curso aparece aquí, mezclado y desordenado, como llega en la vida real.' },
  objetivo: 'El objetivo de esta clase es que organices el tratamiento completo de una persona después de un infarto, detectes los problemas y definas qué hacer primero.',
  gancho: {
    titulo: 'Ocho cajas sobre el mostrador',
    texto: 'Don Isidoro tiene 66 años, vive en Girardot y arregla bicicletas. Hace doce días tuvo un infarto y le pusieron dos stents. Salió con ocho medicamentos. Su esposa los trae en una bolsa de tela y los pone sobre el mostrador, uno por uno, como quien muestra pruebas. «Doctor, esto es mucho. ¿Será que todo esto es necesario?». Él, desde la silla, agrega: «Y desde que salí me duelen las piernas». Tienes quince minutos. ¿Por dónde empiezas?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/arterias-del-corazon-con-placa.webp', ancho: 750, alto: 382,
      alt: 'Tres imágenes de tomografía de arterias del corazón; unas flechas señalan dónde el conducto se estrecha por la placa.',
      pie: 'Arterias del corazón vistas en tomografía, como tubos claros. Las flechas señalan dónde la placa las estrecha. Son de otra persona, no de don Isidoro, pero explican por qué su tratamiento no es negociable: la enfermedad sigue ahí después del stent.',
      credito: { fuente: 'Davies A. Cureus. 2026;18(1):e101364, figura 6', url: 'https://doi.org/10.7759/cureus.101364', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/colageno-en-el-corazon-en-tres-grados.webp', ancho: 778, alto: 333,
      alt: 'Seis paneles de músculo cardíaco al microscopio: el rojo de la cicatriz ocupa cada vez más espacio entre las células amarillas.',
      pie: 'Músculo del corazón visto al microscopio. En amarillo, las células que se contraen; en rojo, la cicatriz, que no se contrae. De izquierda a derecha ocupa 12, 26 y 43 por ciento. Después de un infarto, parte del músculo queda así, y por eso el corazón bombea menos.',
      credito: { fuente: 'Cui Y, Cao Y, Song J, et al. J Cardiovasc Magn Reson. 2018;20:25, figura 2', url: 'https://doi.org/10.1186/s12968-018-0445-z', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Alguien sale del hospital con ocho medicamentos y dice que son demasiados. ¿Cuál es el primer riesgo?', respuesta: 'Que elija por su cuenta cuáles deja. Casi nunca suspende el menos importante: suele dejar el que no entiende.' },
    { pregunta: '¿Qué dos preguntas ordenan cualquier lista larga de medicamentos?', respuesta: 'Qué puede hacer daño hoy y qué protege de un evento grave. Lo demás puede esperar a la próxima consulta.' },
  ],
  objetivos: [
    'Organizar un tratamiento completo después de un infarto, por objetivo de cada medicamento.',
    'Detectar interacciones, duplicidades y metas no alcanzadas.',
    'Priorizar qué resolver hoy, qué proponer y qué vigilar.',
    'Explicar el plan de una forma que la persona pueda sostener.',
  ],
  conceptos: [
    { icono: 'ShieldCheck', termino: 'Doble antiagregación', definicion: 'Dos medicamentos que evitan que las plaquetas se junten. Protegen el stent y no se suspenden por cuenta propia.' },
    { icono: 'HeartPulse', termino: 'Los cuatro pilares', definicion: 'El esquema base de la insuficiencia cardíaca con el corazón débil: bloqueo del sistema renina angiotensina, betabloqueador, antagonista de aldosterona e iSGLT2.' },
    { icono: 'Target', termino: 'Meta de colesterol LDL', definicion: 'En riesgo muy alto se busca menos de 55 miligramos por decilitro y bajar al menos a la mitad [1].' },
    { icono: 'ClipboardList', termino: 'Conciliación de medicamentos', definicion: 'Comparar lo que la persona tomaba antes con lo que salió del hospital, y resolver las diferencias.' },
  ],
  mapa: {
    centro: 'Don Isidoro, 12 días después',
    ramas: [
      { titulo: 'Proteger el stent', icono: 'ShieldCheck', nodos: ['Aspirina', 'Clopidogrel', 'No suspender'] },
      { titulo: 'Proteger el músculo', icono: 'HeartPulse', nodos: ['Betabloqueador', 'IECA o ARA II', 'Antagonista de aldosterona', 'iSGLT2'] },
      { titulo: 'Bajar el colesterol', icono: 'Target', nodos: ['Estatina de alta intensidad', 'Meta menor de 55', 'Control a las 4 a 8 semanas'] },
      { titulo: 'Lo que estorba', icono: 'AlertTriangle', nodos: ['Antiinflamatorios', 'Duplicidades', 'Interacciones'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero, poner la lista en orden',
      parrafos: [
        'Ocho cajas sueltas dan miedo. Las mismas ocho, agrupadas por para qué sirven, dejan de darlo. Ese es el primer movimiento.',
        'Don Isidoro trae: **aspirina y clopidogrel**, para que no se tape el stent. **Metoprolol**, para que el corazón descanse y no se vaya rápido. **Enalapril**, para proteger el músculo y la presión. **Espironolactona**, del mismo grupo de protección. **Atorvastatina**, para bajar el colesterol y estabilizar la placa, con una meta que en su caso es de las más bajas que existen [1]. **Omeprazol**, para proteger el estómago mientras tome dos antiagregantes. Y **nitroglicerina sublingual**, para el dolor de pecho.',
        'Cuando se lo explicas así, la esposa dice algo revelador: «Ah, entonces no son ocho cosas distintas, son cuatro trabajos». Exacto. Y esa frase es lo que va a sostener el tratamiento en casa.',
        'Antes de seguir, haces la **conciliación**: ¿qué tomaba antes del infarto? Resulta que tomaba losartán, que ya no aparece, y un ibuprofeno «para la espalda» que compra suelto. Dos datos de oro.',
        'El losartán desaparecido tiene explicación: lo cambiaron por enalapril. Pero conviene confirmarlo, porque si alguien en casa sigue dándole los dos, hay una duplicidad peligrosa.',
      ],
    },
    {
      titulo: 'Qué puede hacer daño hoy',
      parrafos: [
        'Ahora el segundo movimiento: buscar lo urgente. Son tres cosas.',
        'La primera es el **ibuprofeno**. Con doble antiagregación, sube el riesgo de sangrado digestivo. Con enalapril y espironolactona, puede empeorar el riñón y subir el potasio. Y aun con omeprazol, el riesgo no desaparece. Eso se resuelve hoy, proponiendo otro analgésico.',
        'La segunda es el **dolor de piernas**. Empezó con la atorvastatina de alta intensidad. Hay que caracterizarlo: si es en los dos lados, si hay debilidad, si la orina está oscura. Y revisar si algo más se le sumó.',
        'La tercera es el **potasio**. Enalapril y espironolactona juntos lo suben, y es la razón más frecuente por la que se retiran medicamentos que convenía mantener [2]. Hay que saber si le midieron el potasio y la creatinina al salir del hospital, y cuándo se los repiten.',
        'Hay una cuarta que no es urgente pero sí importante: **el omeprazol tiene fecha de vencimiento clínica**. Está ahí mientras dure la doble antiagregación. Si nadie lo revisa, don Isidoro lo tomará por años.',
      ],
    },
    {
      titulo: 'Qué está protegiendo y no se toca',
      parrafos: [
        'El tercer movimiento es el contrario: proteger lo que no se puede perder. Esto es tan importante como lo anterior, porque la tentación de simplificar es grande.',
        '**La aspirina y el clopidogrel no se suspenden.** Con dos stents de doce días, dejarlos puede causar una trombosis del stent, que es un infarto nuevo y muchas veces peor. Ni por una extracción dental, ni por una cirugía menor, sin hablar antes con el cardiólogo.',
        '**El metoprolol tampoco se suspende de golpe.** La retirada brusca de un betabloqueador puede desencadenar angina, arritmias o un infarto.',
        '**La estatina se queda**, aunque el examen «salga bien». Su meta es de las más bajas que existen: menos de 55 miligramos por decilitro y una reducción de al menos la mitad [1]. Y el beneficio se construye con los años de tratamiento, no con un resultado puntual.',
        'Si el dolor muscular resulta ser por la estatina, la salida no es dejarla para siempre: es cambiar de molécula, bajar la intensidad o corregir lo que la está potenciando [3]. La imagen del músculo de esta clase recuerda lo que hay detrás: parte de su corazón ya es cicatriz, y lo que queda hay que cuidarlo.',
      ],
    },
    {
      titulo: 'Qué falta y qué se propone',
      parrafos: [
        'El cuarto movimiento es mirar los huecos. En una lista larga, lo que falta se ve menos que lo que sobra.',
        'Falta saber **cómo quedó su corazón**. Si la fracción de eyección quedó baja, el esquema de los cuatro pilares orienta el tratamiento, y en esa lista hay uno que no aparece: un **iSGLT2**. No es tu decisión, pero sí tu pregunta.',
        'Falta el **plan de control del colesterol**: perfil de lípidos entre la cuarta y la octava semana, cuando la ficha de la atorvastatina sitúa su respuesta máxima [4]. Si con la estatina no llega a su meta, el siguiente paso suele ser agregar ezetimiba [1].',
        'Falta el **plan de días de enfermedad**: qué hacer con el enalapril, la espironolactona y el diurético, si lo hubiera, cuando tenga vómito, diarrea o fiebre [2]. Es la conversación que evita una falla renal aguda.',
        'Y faltan dos cosas que no son medicamentos: saber si está en un programa de **rehabilitación cardíaca** y si alguien le habló de dejar el cigarrillo. Las dos pesan tanto como varias de las cajas que trajo.',
      ],
    },
    {
      titulo: 'Los quince minutos, bien usados',
      parrafos: [
        'Ya tienes todo. Ahora hay que convertirlo en una conversación que sirva, no en una lista de reproches.',
        '**Lo que haces hoy.** Le pides que no tome más ibuprofeno y le explicas por qué. Le tomas el pulso y la presión, y los anotas. Le preguntas por el dolor de piernas con tres preguntas concretas. Y llamas o escribes al cardiólogo con cuatro líneas: dolor muscular desde el inicio de la atorvastatina, uso de ibuprofeno por su cuenta, no hay registro de potasio ni creatinina, y pregunta por el iSGLT2 según su fracción de eyección.',
        '**Lo que le explicas a él.** Que son cuatro trabajos, no ocho medicamentos. Que los dos antiagregantes son los que sostienen el stent abierto. Que la estatina no es «para el examen», es para la arteria, y que su beneficio depende de mantener el colesterol bajo durante años [1]. Y que la nitroglicerina es la única que se usa solo cuando hay dolor, sentado, y que si el dolor no cede, se llama a emergencias.',
        '**Lo que le explicas a ella.** Que si él se siente mal, el peor movimiento es suspender todo. Que lo llame a usted o al médico antes de quitar algo. Y cuáles son las señales que no esperan: dolor de pecho, sangrado que no para, orina oscura con dolor muscular, desmayo o ahogo nuevo.',
        '**Lo que dejas escrito.** Una hoja con los cuatro grupos, las fechas de los controles y un teléfono. Esa hoja es la que va a quedar pegada en la nevera.',
        'Vale la pena pensar cómo se ve esa hoja. En la primera parte, los cuatro grupos con una línea cada uno, en el lenguaje de él: «para que no se tape el stent», «para que el corazón trabaje menos», «para el colesterol», «para el dolor de pecho». Después, tres fechas: el examen de potasio y creatinina, el perfil de lípidos de la semana cuatro a la ocho y el control con el cardiólogo. Al final, cinco señales de alarma y un número de teléfono.',
        'Y una advertencia que conviene escribir también: que no compre analgésicos por su cuenta y que, cada vez que un médico le formule algo nuevo, muestre esa hoja completa. En doce días ya le pasó una vez.',
        'Y una última frase, que no es técnica pero decide el resto: «No es mucho para siempre. Algunas de estas cajas se van a ir con el tiempo, y para eso están los controles». Don Isidoro se levanta, recoge su bolsa y dice: «Entonces vuelvo en un mes con los exámenes». Eso es el curso completo funcionando.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Las ocho cajas, en cuatro trabajos',
      alt: 'Dos medicamentos protegen el stent, tres protegen el músculo del corazón, uno baja el colesterol, uno protege el estómago y otro trata el dolor de pecho.',
      columnas: ['Trabajo', 'Medicamentos', 'Qué pasa si se suspende'],
      filas: [
        ['Proteger el stent', 'Aspirina y clopidogrel', '**Trombosis del stent**: un infarto nuevo'],
        ['Proteger el músculo del corazón', 'Metoprolol, enalapril, espironolactona', 'Angina o arritmias con la retirada brusca; peor evolución a largo plazo'],
        ['Bajar el colesterol y estabilizar la placa', 'Atorvastatina', 'El colesterol vuelve a subir en semanas [1]'],
        ['Acompañar y aliviar', 'Omeprazol, nitroglicerina sublingual', 'El omeprazol protege mientras dure la doble antiagregación; la nitroglicerina es solo para el dolor'],
      ],
      fuente: 'elaborado para la clase; la meta de colesterol sigue la comparación de guías de 2026 [1].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'Antiinflamatorios después de un infarto',
      texto: 'Con doble antiagregación, el ibuprofeno sube el riesgo de sangrado; con enalapril y espironolactona puede dañar el riñón y subir el potasio. Es lo primero que se resuelve, y casi siempre se compró sin fórmula.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Qué hacer con cada hallazgo',
      alt: 'El ibuprofeno se suspende hoy, el dolor muscular se caracteriza, el potasio se mide y se pregunta por el iSGLT2 y la rehabilitación.',
      columnas: ['Hallazgo', 'Qué haces', 'Cuándo'],
      filas: [
        ['Ibuprofeno por su cuenta', 'Suspenderlo y proponer otro analgésico', '**Hoy**'],
        ['Dolor muscular con la estatina', 'Caracterizarlo y pedir CK; no suspender por reflejo [3]', 'Hoy, con llamada al médico'],
        ['Sin potasio ni creatinina recientes', 'Proponer que se midan', 'Esta semana [2]'],
        ['Sin perfil de lípidos programado', 'Agendarlo entre la semana 4 y la 8', 'Este mes [1]'],
        ['Posible falta de un iSGLT2', 'Preguntar por la fracción de eyección', 'Próximo control'],
        ['Sin plan de días de enfermedad', 'Explicarlo y dejarlo por escrito [2]', 'Hoy'],
      ],
      nota: 'Ninguna de estas decisiones las tomas tú. Lo que haces es que lleguen a tiempo a quien las toma.',
      fuente: 'elaborado con las fuentes del curso [1,3,2].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Alguien quiere dejar un medicamento después de un infarto',
      alt: 'Primero se descartan señales graves, luego se identifica cuál quiere dejar y por qué, y después se busca una alternativa con el médico.',
      preguntas: [
        { pregunta: '¿Tiene dolor de pecho, ahogo, sangrado que no para u orina oscura con dolor muscular?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias hoy, con todas las cajas.', tono: 'alto' },
          { cuando: 'No', hacer: 'Preguntar cuál quiere dejar y por qué.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Es aspirina, clopidogrel o el betabloqueador?', respuestas: [
          { cuando: 'Sí', hacer: 'Explicar el riesgo y contactar al cardiólogo antes de cualquier cambio.', tono: 'alto' },
          { cuando: 'No', hacer: 'Revisar si la molestia tiene causa y solución.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿La molestia coincide con un medicamento nuevo o con algo que compró por su cuenta?', respuestas: [
          { cuando: 'Sí', hacer: 'Resolver eso primero: muchas veces el problema no es el medicamento del alta.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Proponer valoración para ajustar, y dejar por escrito que nada se suspende mientras tanto.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con las fuentes del curso [1,3].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Don Isidoro pregunta si puede dejar el clopidogrel, porque «con la aspirina basta y son muy caros». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que sí, mientras consigue la próxima cita, para no gastar de más.', correcta: false, retro: 'Con dos stents de doce días, suspender la doble antiagregación puede provocar una trombosis del stent.' },
        { texto: 'Que los dos sostienen el stent abierto y que ese cambio lo decide el cardiólogo.', correcta: true, retro: 'La duración de la doble antiagregación se define según el stent y el riesgo de sangrado, no en el mostrador.' },
        { texto: 'Que lo tome día de por medio para que le rinda.', correcta: false, retro: 'No existe ese esquema y deja la protección a medias.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'De todo lo que encontraste, ¿qué resuelves primero en los quince minutos?',
      opciones: [
        { texto: 'El perfil de lípidos, porque define si llega a la meta.', correcta: false, retro: 'Es importante y puede esperar unos días. No va a causar un daño esta semana.' },
        { texto: 'El ibuprofeno que compra por su cuenta.', correcta: true, retro: 'Es el que puede causar un sangrado o dañar el riñón en días, y está fuera de todo control médico.' },
        { texto: 'Preguntar por el iSGLT2 que podría faltar.', correcta: false, retro: 'Es una buena propuesta para el control, pero no es lo urgente de hoy.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Practica con otro paciente completo', texto: 'Un caso de insuficiencia cardíaca con decisiones de ajuste y seguimiento.', boton: 'Resolver el caso', ruta: '/casos-clinicos/insuficiencia-cardiaca' },
    { titulo: 'Cierra el curso', texto: 'Preguntas de nivel avanzado sobre todo lo que viste en estas cinco unidades.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: 'Las cuatro líneas para el cardiólogo',
    enunciado: 'Tienes que escribirle al cardiólogo de don Isidoro. No conoce tu nombre, tiene la agenda llena y va a leer tu mensaje entre dos pacientes. Hay que decir mucho en poco.',
    pasos: [
      { titulo: 'Empieza por quién es y desde cuándo', accion: '«Paciente de 66 años, infarto hace 12 días, dos stents».', porque: 'Ubica el caso en una línea y marca la urgencia del contexto.' },
      { titulo: 'Pon primero lo que puede hacer daño', accion: '«Está tomando ibuprofeno por su cuenta, con doble antiagregación, enalapril y espironolactona».', porque: 'Es el hallazgo que exige una decisión inmediata.' },
      { titulo: 'Agrega el síntoma con su fecha', accion: '«Dolor en ambas piernas desde que inició atorvastatina; sin orina oscura».', porque: 'La fecha y la ausencia de señales graves orientan la conducta [3].' },
      { titulo: 'Señala lo que falta', accion: '«No tengo potasio ni creatinina posteriores al alta, ni perfil de lípidos programado».', porque: 'Son los controles que sostienen todo el esquema [1,2].' },
      { titulo: 'Cierra con una pregunta concreta', accion: '«¿Desea que solicitemos CK, potasio y creatinina? ¿Su fracción de eyección permite considerar un iSGLT2?».', porque: 'Una pregunta cerrada se responde; una queja general, no.' },
    ],
    conclusion: 'Cuatro líneas y una pregunta. Eso es una intervención farmacéutica completa, y cabe en un mensaje de texto.',
  },
  practica: {
    titulo: 'Un mes después', objetivo: [3,2],
    enunciado: 'Don Isidoro vuelve con exámenes. El colesterol LDL está en 78. Le suspendieron la atorvastatina dos semanas por el dolor muscular, la CK salió normal y el dolor no mejoró; ya la reinició. El potasio está en 5,4 y la creatinina subió un poco. Sigue sin ibuprofeno. Dejó de fumar.',
    preguntas: ['¿Qué significa que el dolor no mejorara al suspender la estatina?', '¿Qué hallazgo es el más urgente hoy?', '¿Qué propones sobre el colesterol?'],
    pistas: ['Piensa en la prueba de pausa y reintento.', 'Mira la combinación de enalapril y espironolactona.', 'Compara 78 con su meta.'],
    solucion: [
      '**Que probablemente no era la estatina.** La pausa y el reintento son la mejor prueba disponible [3]. Hay que buscar otra causa del dolor.',
      '**El potasio de 5,4 con creatinina en ascenso.** Es la combinación clásica de enalapril más espironolactona, y es la razón más común para retirar medicamentos útiles [2]. Se avisa hoy, para que el médico ajuste y repita el control; también es el momento de revisar el plan de días de enfermedad.',
      '**Está lejos de su meta.** En riesgo muy alto se busca menos de 55 y una reducción de al menos la mitad [1]. Propones mantener la estatina y valorar agregar ezetimiba, además de repetir el perfil.',
    ],
  },
  caso: {
    titulo: 'La extracción dental', objetivo: [1,2],
    contexto: 'Seis semanas después del infarto, a don Isidoro le van a sacar una muela. El odontólogo le dijo que suspenda la aspirina y el clopidogrel cinco días antes. Él viene a preguntarte si está bien.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le confirmas que es lo correcto: siempre se suspenden antes de un procedimiento dental.', correcta: false, retro: 'No siempre. Muchas extracciones se hacen sin suspender la antiagregación, con medidas locales para el sangrado.' },
      { texto: 'Le dices que suspenda solo el clopidogrel, que es el más fuerte.', correcta: false, retro: 'Esa decisión no se toma en el mostrador y, con stents recientes, suspender cualquiera de los dos tiene riesgo.' },
      { texto: 'Le pides que no suspenda nada y que el odontólogo y el cardiólogo lo acuerden antes del procedimiento.', correcta: true, retro: 'Con stents de seis semanas, el riesgo de trombosis es alto. La coordinación entre quien opera y el cardiólogo es el camino.' },
      { texto: 'Le sugieres aplazar la extracción un año.', correcta: false, retro: 'Una infección dental tampoco es inofensiva. Lo que falta no es tiempo, es coordinación.' },
    ],
  },
  errores: [
    { error: 'Explicar los medicamentos uno por uno, en el orden de las cajas.', correccion: 'Agruparlos por objetivo: una lista de ocho se convierte en cuatro ideas.' },
    { error: 'Olvidar preguntar qué compra sin fórmula.', correccion: 'Ahí suelen estar los antiinflamatorios y los productos que nadie anotó.' },
    { error: 'Suspender la estatina ante el primer dolor muscular.', correccion: 'Se caracteriza, se busca la causa y se hace pausa y reintento [3].' },
    { error: 'Dejar el omeprazol para siempre.', correccion: 'Acompaña a la doble antiagregación. Cuando esta termina, se revisa si sigue siendo necesario.' },
    { error: 'Entregar sin dejar nada escrito.', correccion: 'La hoja con los cuatro grupos, las fechas y un teléfono es lo que queda en la nevera.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En cuántos trabajos se agrupan sus ocho medicamentos?', respuesta: 'Cuatro: proteger el stent, proteger el músculo, bajar el colesterol y acompañar o aliviar.' },
    { objetivo: 2, pregunta: '¿Por qué el ibuprofeno es el hallazgo más urgente?', respuesta: 'Porque con doble antiagregación aumenta el sangrado, y con enalapril y espironolactona puede dañar el riñón y subir el potasio.' },
    { objetivo: 2, pregunta: '¿Qué combinación sube el potasio?', respuesta: 'Enalapril con espironolactona. Es la causa más frecuente de retirar medicamentos útiles.' },
    { objetivo: 3, pregunta: '¿Cuál es la meta de colesterol LDL en este paciente?', respuesta: 'Menos de 55 miligramos por decilitro, con una reducción de al menos la mitad.' },
    { objetivo: 3, pregunta: '¿Qué se pregunta si su fracción de eyección quedó baja?', respuesta: 'Si falta algún pilar del tratamiento, como un iSGLT2.' },
    { objetivo: 4, pregunta: '¿Qué le dices a la familia si él se siente mal?', respuesta: 'Que no suspendan todo: que llamen antes de quitar cualquier medicamento.' },
  ],
  resumen: [
    'Agrupa por objetivo: ocho cajas son **cuatro trabajos**.',
    'Busca primero **lo que puede hacer daño hoy**: casi siempre es algo comprado sin fórmula.',
    'La **doble antiagregación y el betabloqueador** no se suspenden por cuenta propia.',
    'Mira los **huecos**: controles de potasio y lípidos, plan de días de enfermedad, rehabilitación cardíaca.',
    'Cierra con una hoja escrita y una pregunta concreta para quien formula. Eso es una intervención completa.',
  ],
  referencias: [
{ cita: 'Sethi Y, Mahajan K, Banach M. Global Lipid Guidelines: More Aligned Than They Appear. Glob Heart. 2026;21(1):41.', url: 'https://doi.org/10.5334/gh.1559' },
    { cita: 'Awdishu L, Maxson R, Gratt C, Rubenzik T, Battistella M. KDIGO 2024 clinical practice guideline on evaluation and management of chronic kidney disease: A primer on what pharmacists need to know. Am J Health Syst Pharm. 2025;82(12):e600-13.', url: 'https://doi.org/10.1093/ajhp/zxaf044' },
    { cita: 'Bytyçi I, Penson PE, Mikhailidis DP, Wong ND, Hernandez AV, Sahebkar A, et al. Prevalence of statin intolerance: a meta-analysis. Eur Heart J. 2022;43(34):3213-23.', url: 'https://doi.org/10.1093/eurheartj/ehac015' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Atorvastatina Cinfa 20 mg comprimidos recubiertos con película EFG [Internet]. Madrid: AEMPS [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/69536/FT_69536.html', url: 'https://cima.aemps.es/cima/dochtml/ft/69536/FT_69536.html' },
  ],
  keywords: ['caso clínico cardiovascular', 'post infarto', 'doble antiagregación', 'conciliación de medicamentos', 'insuficiencia cardíaca y dislipidemia', 'seguimiento farmacoterapéutico', 'interacciones después de un infarto'],
};
