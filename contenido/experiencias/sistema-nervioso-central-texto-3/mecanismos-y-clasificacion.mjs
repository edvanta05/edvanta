/**
 * Fuentes abiertas el 27-dic-2026.
 *
 * Textos en PubMed Central: Liu 2026 (dianas moleculares de los antiepilépticos aprobados; de
 * ahí la imagen de portada), Czapińska-Ciepiela 2024 (antiepilépticos presinápticos: SV2A con
 * levetiracetam y brivaracetam, subunidad alfa-2-delta con gabapentina y pregabalina,
 * vigabatrina sobre la GABA-transaminasa, tiagabina sobre el transportador GAT-1; de ahí la
 * segunda imagen) y Johannessen Landmark 2023 (farmacología clínica de los antiepilépticos).
 * Ficha técnica en CIMA: Tegretol 200 mg (carbamazepina).
 *
 * NO se abrieron: guías de selección de antiepiléptico por tipo de crisis. La clase no indica
 * cuál usar en cada síndrome.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Mecanismos de acción y clasificación de los antiepilépticos',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Hoy ordenamos un grupo que parece un listado imposible de memorizar. La clave no son los nombres: son cuatro formas de frenar una neurona que dispara de más. Con ese mapa, cada medicamento nuevo que aparezca encuentra su lugar.' },
  objetivo: 'El objetivo de esta clase es que clasifiques los antiepilépticos por su mecanismo y relaciones cada mecanismo con sus efectos.',
  gancho: {
    titulo: 'Dos medicamentos, dos efectos distintos',
    texto: 'A don Gonzalo, de 58 años, le cambiaron la carbamazepina por levetiracetam. En la farmacia dice que está mejor del mareo, pero que anda «con la mecha corta»: se irrita por cualquier cosa y discutió con su hijo, algo que no le pasaba. Su vecina, con el mismo diagnóstico y el mismo cambio, no notó nada raro. Los dos medicamentos sirven para lo mismo, pero no actúan en el mismo sitio, y por eso no molestan igual. Esta clase explica dónde actúa cada uno.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/dianas-de-los-antiepilepticos.webp', ancho: 720, alto: 563,
      alt: 'Esquema de dos sinapsis, una rosada y otra azul, con cuadros de nombres de medicamentos señalando distintos canales y receptores.',
      pie: 'Dónde actúa cada antiepiléptico, en inglés. A la izquierda, la sinapsis que inhibe, con los medicamentos que refuerzan el GABA. A la derecha, la que excita, con los que frenan canales de sodio, calcio y la liberación de glutamato. Un mismo medicamento puede aparecer en varios sitios: por eso algunos sirven para más tipos de crisis.',
      credito: { fuente: 'Liu J, Wu X, Yin T, et al. MedComm (2020). 2026;7(7):e70837, figura 6', url: 'https://doi.org/10.1002/mco2.70837', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/dianas-presinapticas-de-levetiracetam.webp', ancho: 708, alto: 654,
      alt: 'Terminal nerviosa en verde con vesículas, y etiquetas que señalan la proteína SV2A y la subunidad de un canal de calcio.',
      pie: 'La terminal que libera glutamato, en inglés. El levetiracetam y el brivaracetam se unen a la proteína SV2A de las vesículas; la gabapentina y la pregabalina, a una subunidad del canal de calcio. Ninguno bloquea un canal de sodio: trabajan antes, sobre la maquinaria que libera el neurotransmisor.',
      credito: { fuente: 'Czapińska-Ciepiela EK, Łuszczki J, Czapiński P, et al. Pharmacol Rep. 2024;76(4):623–43, figura 1', url: 'https://doi.org/10.1007/s43440-024-00603-7', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Si todos previenen crisis, ¿por qué no son intercambiables?', respuesta: 'Porque actúan en dianas distintas, y de esa diana dependen tanto el tipo de crisis que controlan como los efectos adversos.' },
    { pregunta: '¿Por qué un medicamento que refuerza el GABA da sueño?', respuesta: 'Porque el GABA es el freno del cerebro: reforzarlo calma la excitabilidad, deseada y no deseada.' },
  ],
  objetivos: [
    'Nombrar los cuatro grandes mecanismos de los antiepilépticos.',
    'Ubicar los medicamentos más usados dentro de esos mecanismos.',
    'Relacionar cada mecanismo con sus efectos adversos típicos.',
    'Explicar por qué una combinación razonable no mezcla mecanismos iguales.',
  ],
  conceptos: [
    { icono: 'Waves', termino: 'Bloqueo de canales de sodio', definicion: 'Impide las descargas repetidas de alta frecuencia sin apagar la actividad normal [1].' },
    { icono: 'ShieldCheck', termino: 'Refuerzo del GABA', definicion: 'Potencia el principal freno del cerebro, por el receptor o por su metabolismo [1].' },
    { icono: 'CircleDot', termino: 'Canales de calcio', definicion: 'Reducen la entrada de calcio y las descargas en ráfaga; incluye la subunidad alfa-2-delta [2].' },
    { icono: 'Package', termino: 'SV2A', definicion: 'Proteína de las vesículas a la que se unen levetiracetam y brivaracetam, modulando la liberación [2].' },
  ],
  mapa: {
    centro: 'Cómo frenar la descarga',
    ramas: [
      { titulo: 'Canales de sodio', icono: 'Waves', nodos: ['Fenitoína', 'Carbamazepina', 'Lamotrigina', 'Lacosamida'] },
      { titulo: 'Refuerzo del GABA', icono: 'ShieldCheck', nodos: ['Fenobarbital', 'Benzodiacepinas', 'Vigabatrina', 'Tiagabina'] },
      { titulo: 'Canales de calcio', icono: 'CircleDot', nodos: ['Etosuximida', 'Gabapentina', 'Pregabalina'] },
      { titulo: 'Liberación sináptica', icono: 'Package', nodos: ['Levetiracetam', 'Brivaracetam'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cuatro formas de frenar',
      parrafos: [
        'La imagen que abre la clase parece compleja, pero dice algo simple: hay **dos sinapsis** y cuatro maneras de intervenirlas [1].',
        'La primera es **bloquear canales de sodio**. Estos medicamentos actúan sobre todo en las neuronas que disparan repetidamente a alta frecuencia, que es lo que ocurre en una crisis. La actividad normal queda bastante intacta [1]. Aquí están la fenitoína, la carbamazepina, la lamotrigina y la lacosamida.',
        'La segunda es **reforzar el GABA**, el principal neurotransmisor inhibidor. Se puede hacer de tres formas. Actuando sobre su receptor, como los barbitúricos y las benzodiacepinas. Frenando la enzima que lo degrada, como la vigabatrina. O bloqueando su recaptación, como la tiagabina [2].',
        'Conviene notar algo de la imagen: un mismo medicamento aparece a veces en dos recuadros distintos [1]. Eso no es un error del dibujo, sino el reflejo de que varias moléculas hacen más de una cosa.',
        'La tercera es **reducir la entrada de calcio**. La etosuximida actúa sobre un tipo de canal de calcio implicado en las ausencias; la gabapentina y la pregabalina se unen a la subunidad alfa-2-delta de otros canales de calcio [2].',
        'Y la cuarta, más reciente, es actuar sobre la **maquinaria que libera el neurotransmisor**. El levetiracetam y el brivaracetam se unen a la proteína SV2A de las vesículas sinápticas [2].',
        'Esas cuatro casillas no son una invención docente: son las dianas moleculares de los antiepilépticos aprobados, tal como las agrupa la revisión de la que viene la imagen [1].',
        'Con esas cuatro categorías puedes ubicar casi cualquier antiepiléptico que te llegue al mostrador.',
      ],
    },
    {
      titulo: 'Los que hacen varias cosas',
      parrafos: [
        'Esa clasificación tiene una trampa útil de conocer: varios medicamentos **no caben en una sola casilla**.',
        'El **valproato** es el ejemplo clásico. Bloquea canales de sodio, inhibe las enzimas que degradan el GABA y además interfiere en su recaptación [2].',
        'El **topiramato** hace aún más cosas: modula canales de sodio, refuerza la inhibición por GABA, frena la neurotransmisión excitadora, inhibe la anhidrasa carbónica y probablemente modula canales de calcio [2].',
        'Eso explica por qué estos medicamentos sirven para muchos tipos de crisis, y también por qué tienen más efectos adversos. Actuar en varios sitios es un arma de doble filo.',
        'Hay una consecuencia práctica de esto en el mostrador. Cuando alguien pregunta «¿y este para qué sirve?», un medicamento de varios mecanismos no tiene una respuesta corta: sirve para varios tipos de crisis y por eso se usa mucho.',
        'En el otro extremo están los **selectivos**, como la etosuximida, que es muy útil en las ausencias y poco en otras crisis.',
        'Para la práctica, esto se traduce en una idea: **amplio no significa mejor**. Un medicamento de espectro amplio suele ser la opción cuando no se sabe bien qué tipo de crisis hay, no la opción ideal cuando sí se sabe.',
      ],
    },
    {
      titulo: 'Cada mecanismo, sus molestias',
      parrafos: [
        'Volvamos a don Gonzalo. Su irritabilidad no es casualidad: el levetiracetam tiene efectos conocidos sobre el ánimo y la conducta. Su ficha advierte además de algo más serio, común a todo el grupo: se han notificado pensamientos y comportamientos suicidas con antiepilépticos, incluido este [3].',
        'Los bloqueadores de canales de **sodio** dan mareo, visión doble e inestabilidad. La ficha de la carbamazepina lo describe así: mareo, cefalea, ataxia, somnolencia, fatiga y diplopía, sobre todo al inicio, con dosis altas o en personas mayores [4].',
        'Los que refuerzan el **GABA** dan sedación y lentitud al pensar. En niños puede ocurrir lo contrario: agitación e inquietud. Es la cara previsible de reforzar el freno del cerebro [2].',
        'Los que actúan sobre **calcio y sobre la liberación** tienden a ser mejor tolerados en lo cognitivo, pero traen otros problemas: cambios de conducta con levetiracetam, somnolencia y aumento de peso con gabapentinoides.',
        'Y hay efectos que no se explican por el mecanismo sino por la molécula. La hiperplasia de las encías con fenitoína. La pérdida de peso y las piedras en el riñón con topiramato. La hiponatremia con carbamazepina y oxcarbazepina.',
        'Hay un efecto que conviene conocer aparte, porque atraviesa todo el grupo: el riesgo de pensamientos suicidas descrito para los antiepilépticos en conjunto [3]. No es motivo para asustar a nadie, pero sí para preguntar por el ánimo en cada entrega.',
        'Para la farmacia, esto da una regla cómoda: **si sabes dónde actúa, sabes qué preguntar**.',
      ],
    },
    {
      titulo: 'Combinar con criterio',
      parrafos: [
        'Cuando un solo medicamento no basta, se combinan. Y ahí el mecanismo deja de ser teoría.',
        'La idea que sostiene la revisión sobre antiepilépticos presinápticos es que conocer sus mecanismos básicos puede ayudar a establecer **politerapias racionales** en la epilepsia resistente [2].',
        'La lógica de fondo es sencilla: combinar dos medicamentos que hacen exactamente lo mismo suma efectos adversos sin sumar eficacia. Dos bloqueadores de sodio juntos suelen dar más mareo y visión doble, sin mejorar el control.',
        'Combinar mecanismos distintos tiene más sentido teórico, por ejemplo un bloqueador de sodio con uno que actúa sobre la liberación sináptica.',
        'Hay otro criterio que pesa igual: evitar que se acumulen inductores enzimáticos, porque cada uno altera la eliminación del otro y de todo lo demás que la persona tome.',
        'Conviene decir que esto es un principio orientador, no una regla demostrada para cada par de medicamentos. La propia revisión plantea la pregunta de si ese conocimiento básico **podría** ayudar a diseñar mejores combinaciones [2].',
        'Lo que sí es firme es lo contrario: añadir un medicamento sin pensar en el mecanismo es la forma más rápida de tener a alguien con tres antiepilépticos, muchos efectos adversos y las mismas crisis.',
      ],
    },
    {
      titulo: 'Qué haces con este mapa',
      parrafos: [
        'Cuatro usos concretos, todos para el mostrador.',
        'El primero es de actitud: este mapa sirve para preguntar mejor, no para discutir el tratamiento. La elección del medicamento depende del tipo de crisis, de la edad, del embarazo y de qué más toma la persona, y esa decisión no es del mostrador.',
        '**Anticipa la molestia.** Si entregas un bloqueador de sodio, pregunta por mareo y visión doble. Si es levetiracetam, pregunta por ánimo e irritabilidad. La pregunta correcta depende del mecanismo.',
        '**Ubica el medicamento nuevo.** Cuando llegue uno que no conoces, busca su diana antes que su nombre comercial. Con las cuatro categorías de esta clase, casi siempre encaja.',
        '**Mira la combinación completa.** Si alguien lleva dos medicamentos del mismo grupo, vale la pena señalarlo: puede explicar efectos adversos acumulados [2].',
        '**Traduce el mecanismo a una frase.** «Este medicamento calma la actividad eléctrica del cerebro, y por eso puede darle sueño los primeros días» explica más que cualquier lista de reacciones adversas.',
        'Con don Gonzalo, entonces, no minimizas lo que cuenta. Le explicas que la irritabilidad es un efecto conocido de ese medicamento, no un defecto suyo ni un problema familiar, y lo registras para que su neurólogo lo sepa. Que a su vecina no le pase no significa que él exagere: significa que no todos responden igual.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Los cuatro mecanismos',
      alt: 'Canales de sodio, refuerzo del GABA, canales de calcio y acción sobre la liberación sináptica.',
      columnas: ['Mecanismo', 'Ejemplos', 'Qué preguntar al entregar'],
      filas: [
        ['**Canales de sodio**', 'Fenitoína, carbamazepina, lamotrigina, lacosamida', 'Mareo, visión doble, inestabilidad'],
        ['**Refuerzo del GABA**', 'Fenobarbital, benzodiacepinas, vigabatrina, tiagabina [2]', 'Sedación, lentitud, agitación en niños'],
        ['**Canales de calcio**', 'Etosuximida, gabapentina, pregabalina [2]', 'Somnolencia, aumento de peso'],
        ['**Liberación sináptica (SV2A)**', 'Levetiracetam, brivaracetam [2]', '**Ánimo, irritabilidad, conducta**'],
      ],
      fuente: 'revisión de dianas de antiepilépticos [1] y revisión de antiepilépticos presinápticos [2].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Si cambió el ánimo, pregúntalo',
      texto: 'Con levetiracetam, la irritabilidad y los cambios de conducta son efectos conocidos y no siempre se consultan: la persona cree que está de mal genio. Preguntarlo de forma directa es lo que permite registrarlo y revisarlo.',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Los que actúan en varios sitios',
      alt: 'Valproato y topiramato combinan varios mecanismos y por eso cubren más tipos de crisis.',
      columnas: ['Medicamento', 'Mecanismos descritos', 'Qué implica'],
      filas: [
        ['**Valproato**', 'Canales de sodio, inhibición de la degradación del GABA y de su recaptación [2]', 'Espectro amplio y más efectos adversos'],
        ['**Topiramato**', 'Sodio, GABA, neurotransmisión excitadora, anhidrasa carbónica y calcio [2]', 'Muy amplio; efectos cognitivos y metabólicos'],
        ['Etosuximida', 'Canales de calcio de tipo T [2]', 'Muy útil en ausencias, poco en otras crisis'],
      ],
      fuente: 'revisión de antiepilépticos presinápticos [2].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Entregas un antiepiléptico y quieres anticipar la molestia',
      alt: 'Se identifica el mecanismo, se pregunta por los efectos típicos de ese grupo y se revisa si hay mecanismos repetidos.',
      preguntas: [
        { pregunta: '¿Sabes en qué diana actúa el medicamento?', respuestas: [
          { cuando: 'No', hacer: 'Búscala antes de explicar: predice los efectos mejor que el nombre [1].', tono: 'alerta', sigue: true },
          { cuando: 'Sí', hacer: 'Preguntar por los efectos típicos de ese grupo.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Es levetiracetam o similar y notó cambios de ánimo?', respuestas: [
          { cuando: 'Sí', hacer: 'Registrarlo y remitir: la ficha advierte de ánimo y riesgo suicida [3].', tono: 'alto' },
          { cuando: 'No', hacer: 'Revisar el resto del tratamiento antiepiléptico.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Hay dos medicamentos del mismo mecanismo?', respuestas: [
          { cuando: 'Sí', hacer: 'Señalarlo: puede explicar mareo y visión doble acumulados [2,4].', tono: 'alerta' },
          { cuando: 'No', hacer: 'Explicar en una frase qué hace y qué vigilar la primera semana.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con las revisiones de la clase y las fichas de levetiracetam [3] y carbamazepina [4].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿A qué grupo pertenece el levetiracetam?',
      opciones: [
        { texto: 'A los bloqueadores de canales de sodio.', correcta: false, retro: 'No actúa sobre canales de sodio; se une a una proteína de las vesículas [2].' },
        { texto: 'A los que actúan sobre la liberación sináptica, por SV2A.', correcta: true, retro: 'Comparte diana con el brivaracetam [2].' },
        { texto: 'A los que refuerzan el receptor GABA.', correcta: false, retro: 'Ese es el mecanismo de barbitúricos y benzodiacepinas.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Alguien toma dos bloqueadores de canales de sodio y está muy mareado, con las mismas crisis. ¿Qué planteas?',
      opciones: [
        { texto: 'Que suba la dosis de uno de los dos.', correcta: false, retro: 'Más de lo mismo suele sumar efectos adversos sin mejorar el control.' },
        { texto: 'Que la combinación repite mecanismo y conviene revisarla.', correcta: true, retro: 'Conocer los mecanismos es justo lo que permite plantear combinaciones más racionales [2].' },
        { texto: 'Que suspenda los dos y empiece de nuevo.', correcta: false, retro: 'Suspender de golpe un antiepiléptico puede desencadenar crisis.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Repasa un medicamento emparentado', texto: 'Qué vigilar al entregar clonazepam y por qué no se suspende de golpe.', boton: 'Consultar la ficha', ruta: '/vademecum/clonazepam' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de farmacología general, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'Un medicamento que no conoces',
    enunciado: 'Llega una fórmula con un antiepiléptico cuyo nombre no habías visto. La persona pregunta qué efectos puede esperar.',
    pasos: [
      { titulo: 'Busca la diana, no el nombre', accion: 'Consultas en qué punto actúa: sodio, GABA, calcio o liberación sináptica.', porque: 'La diana predice mejor los efectos que la familia comercial [1].' },
      { titulo: 'Deduce las molestias probables', accion: 'Si es de sodio, adviertes mareo y visión doble; si refuerza GABA, sedación.', porque: 'Los efectos adversos suelen ser la extensión del mecanismo.' },
      { titulo: 'Revisa el resto del tratamiento', accion: 'Miras si ya tiene otro medicamento del mismo grupo.', porque: 'Repetir mecanismo acumula efectos adversos [2].' },
      { titulo: 'Verifica interacciones', accion: 'Compruebas si induce o inhibe enzimas y qué más toma la persona.', porque: 'En este grupo las interacciones son la norma, no la excepción.' },
      { titulo: 'Explica con una frase', accion: 'Resumes qué hace el medicamento en lenguaje corriente y qué vigilar la primera semana.', porque: 'Una explicación corta y concreta sostiene la adherencia mejor que una lista.' },
    ],
    conclusion: 'No necesitaste conocer ese medicamento de antes. Necesitaste saber dónde actúa.',
  },
  practica: {
    titulo: 'Sueño que no cede', objetivo: [3],
    enunciado: 'Una mujer de 42 años empezó hace un mes un antiepiléptico que refuerza el GABA. Dice que sigue con mucho sueño durante el día y que está pensando en dejarlo porque no puede trabajar así.',
    preguntas: ['¿Es esperable ese efecto?', '¿Qué revisas?', '¿Qué haces?'],
    pistas: ['Piensa en el mecanismo.', 'El horario puede influir.', 'Hay algo que nunca propones.'],
    solucion: [
      '**Sí, es esperable**: reforzar el GABA calma la excitabilidad del cerebro, y la sedación es la extensión de ese efecto [2]. Lo que no es aceptable es que a un mes le impida trabajar.',
      '**Revisas el horario y la velocidad de inicio.** A veces concentrar la dosis en la noche o subir más despacio mejora la tolerancia, y eso lo decide su médico.',
      '**Registras y remites.** Explicas que es un efecto conocido, que hay alternativas con menos carga sedante y que no debe suspenderlo por su cuenta, porque la retirada brusca puede desencadenar crisis.',
    ],
  },
  caso: {
    titulo: 'Tres medicamentos y las mismas crisis', objetivo: [4],
    contexto: 'Un hombre lleva tres antiepilépticos, dos de ellos bloqueadores de canales de sodio. Sigue con crisis y está muy inestable al caminar.',
    pregunta: '¿Qué aportas al equipo?',
    opciones: [
      { texto: 'Que se añada un cuarto medicamento de espectro amplio.', correcta: false, retro: 'Sumar sin revisar mecanismos suele empeorar los efectos adversos.' },
      { texto: 'Que dos de sus medicamentos repiten mecanismo y eso puede explicar la inestabilidad.', correcta: true, retro: 'Es exactamente el tipo de revisión que permite plantear una politerapia más racional [2].' },
      { texto: 'Que el problema es de adherencia y nada más.', correcta: false, retro: 'Puede haber falta de adherencia, pero no explica por sí sola la inestabilidad al caminar.' },
      { texto: 'Que suspenda uno de inmediato en el mostrador.', correcta: false, retro: 'Esa decisión es médica y la suspensión debe ser gradual.' },
    ],
  },
  errores: [
    { error: 'Memorizar nombres sin ubicar la diana.', correccion: 'El mecanismo predice efectos adversos y combinaciones [1].' },
    { error: 'Suponer que espectro amplio es sinónimo de mejor.', correccion: 'Actuar en varios sitios también multiplica efectos adversos [2].' },
    { error: 'Pasar por alto los cambios de ánimo con levetiracetam.', correccion: 'Son efectos conocidos y se consultan poco por iniciativa propia.' },
    { error: 'Combinar dos medicamentos del mismo mecanismo sin pensarlo.', correccion: 'Suma efectos adversos sin sumar eficacia [2].' },
    { error: 'Explicar el medicamento leyendo la lista de reacciones.', correccion: 'Una frase sobre qué hace y qué vigilar es más útil.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son los cuatro mecanismos principales?', respuesta: 'Canales de sodio, refuerzo del GABA, canales de calcio y acción sobre la liberación sináptica.' },
    { objetivo: 2, pregunta: '¿Dónde actúan levetiracetam y brivaracetam?', respuesta: 'Sobre la proteína SV2A de las vesículas sinápticas.' },
    { objetivo: 2, pregunta: '¿Qué hace la vigabatrina?', respuesta: 'Inhibe de forma irreversible la enzima que degrada el GABA.' },
    { objetivo: 3, pregunta: '¿Qué efectos adversos esperas de un bloqueador de sodio?', respuesta: 'Mareo, visión doble e inestabilidad, sobre todo al subir la dosis.' },
    { objetivo: 3, pregunta: '¿Qué efecto conocido tiene el levetiracetam sobre la conducta?', respuesta: 'Irritabilidad y cambios de ánimo.' },
    { objetivo: 4, pregunta: '¿Por qué no conviene combinar dos medicamentos del mismo grupo?', respuesta: 'Porque suman efectos adversos sin aportar más eficacia.' },
  ],
  resumen: [
    'Hay **cuatro formas de frenar** la descarga: sodio, GABA, calcio y liberación sináptica [1].',
    'Algunos, como **valproato y topiramato**, actúan en varios sitios a la vez [2].',
    'Los efectos adversos suelen ser la **extensión del mecanismo**.',
    'El **levetiracetam** se asocia a irritabilidad y cambios de conducta.',
    'Combinar **mecanismos distintos** tiene más sentido que repetir el mismo [2].',
  ],
  referencias: [
    { cita: 'Liu J, Wu X, Yin T, Huang F, Kong M, Yang Y, et al. Epilepsy: Epidemiology, Molecular Pathogenesis, and Clinical Management. MedComm (2020). 2026;7(7):e70837.', url: 'https://doi.org/10.1002/mco2.70837' },
    { cita: 'Czapińska-Ciepiela EK, Łuszczki J, Czapiński P, Czuczwar SJ, Lasoń W. Presynaptic antiseizure medications - basic mechanisms and clues for their rational combinations. Pharmacol Rep. 2024;76(4):623-43.', url: 'https://doi.org/10.1007/s43440-024-00603-7' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Levetiracetam Cinfa 1000 mg comprimidos recubiertos con película EFG [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/75005/FT_75005.html', url: 'https://cima.aemps.es/cima/dochtml/ft/75005/FT_75005.html' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Tegretol 200 mg comprimidos [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/39955/FT_39955.html', url: 'https://cima.aemps.es/cima/dochtml/ft/39955/FT_39955.html' },
  ],
  keywords: ['mecanismo de los antiepilépticos', 'canales de sodio', 'GABA', 'SV2A', 'levetiracetam', 'valproato', 'topiramato', 'politerapia racional'],
};
