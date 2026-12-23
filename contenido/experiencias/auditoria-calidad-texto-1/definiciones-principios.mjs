/**
 * Clase 2. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Los siete principios de la 4.ª edición de ISO 19011 (2026) se confirmaron en el índice
 * público de la plataforma de ISO, visto en el buscador: integridad, presentación
 * imparcial, debido cuidado profesional, confidencialidad, independencia, enfoque basado
 * en la evidencia y enfoque basado en riesgos. Su contenido es de pago y NO se leyó.
 * Por eso la clase dice que los nombres son de la norma y la explicación es del curso.
 * Las definiciones de auditoría, criterio y hallazgo son paráfrasis de la vista pública.
 *
 * Leído completo: Irungu 2021 (sección de empaque y rotulado), y las partes citadas
 * de la Resolución 1160, la Resolución 3619 e ICH Q9(R1).
 *
 * El caso de Zipaquirá es inventado.
 */
import { ISO19011, R1160, Q9, IRUNGU, APG, R3619 } from './fuentes.mjs';

export default {
  titulo: 'Definiciones clave y los siete principios de auditoría',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. En la clase anterior viste para qué sirve una auditoría. Hoy vamos con sus palabras y con sus principios. Son siete, y no hay que recitarlos. Hay que saber usarlos cuando la situación se pone incómoda: cuando conoces a la persona, cuando te piden un favor o cuando casi tienes la prueba, pero no del todo.' },
  objetivo: 'El objetivo de esta clase es que distingas criterio, evidencia, hallazgo y conclusión, y que uses los siete principios para decidir bien cuando una auditoría se complica.',
  gancho: {
    titulo: 'Dos sobres del mismo lote',
    texto: 'Aracely es ingeniera química. Trabaja en una planta de Zipaquirá que envasa sales de rehidratación oral. Hasta hace tres meses dirigía el área de acondicionamiento. Ahora está en calidad, y su primera tarea es auditar esa misma área. Toma dos sobres del mismo lote y los pone juntos. En uno, la fecha de vencimiento está impresa en letra pequeña y nítida. En el otro, la letra es más grande y un poco borrosa. Su antiguo compañero sonríe: «Tranquila, tú sabes que eso siempre pasa». Y es verdad: ella lo sabía. ¿Qué escribe?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer y un hombre revisan información en un computador portátil. Él toma notas en una libreta.',
      pie: 'Las palabras precisas evitan discusiones. Dos personas que auditan juntas deberían entender lo mismo por evidencia.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/mismo-lote-con-informacion-distinta.webp', ancho: 762, alto: 370,
      alt: 'Dos caras de cajas del mismo jarabe. Las dos dicen la misma concentración. La primera lleva un solo registro sanitario; la segunda, los de cinco países.',
      pie: 'Dos cajas del mismo jarabe, con el mismo número de lote. La concentración coincide. Los registros sanitarios, tapados en rojo, no: a la izquierda hay uno y a la derecha hay cinco, de países distintos [4]. Es una diferencia real y merece una pregunta. Todavía no es una respuesta.',
      credito: { fuente: 'Irungu BN, Koech LC, Ondicho JM, et al. PLoS One. 2021;16(9):e0257625, figura 4', url: 'https://doi.org/10.1371/journal.pone.0257625', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/mismo-lote-en-tinta-y-en-relieve.webp', ancho: 750, alto: 252,
      alt: 'A la izquierda, fechas impresas con tinta sobre una caja clara. A la derecha, las mismas fechas grabadas en relieve sobre una superficie verde.',
      pie: 'Las fechas de ese mismo lote. A la izquierda van en tinta. A la derecha, en relieve. Cuando el laboratorio analizó los frascos, los resultados fueron parecidos y cumplían, así que bien podían ser un solo lote [4]. Los ojos decían una cosa y los datos, otra.',
      credito: { fuente: 'Irungu BN, Koech LC, Ondicho JM, et al. PLoS One. 2021;16(9):e0257625, figura 3', url: 'https://doi.org/10.1371/journal.pone.0257625', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Los dos sobres se ven distintos. ¿Eso ya demuestra que uno está mal impreso?',
      respuesta: 'Todavía no. Demuestra que hay una diferencia. Falta saber qué pide el procedimiento y si alguien verificó la segunda impresión. En la clase verás casos donde la misma diferencia significó cosas opuestas.',
    },
    {
      pregunta: '¿Te parece un problema que Aracely audite el área que dirigió hace tres meses?',
      respuesta: 'Sí, aunque sea honesta y conozca el área mejor que nadie. Una parte de lo que va a revisar lo decidió ella. Más adelante verás qué puede hacer la planta sin perder lo que ella sabe.',
    },
  ],
  objetivos: [
    'Distinguir criterio, evidencia, hallazgo y conclusión en una situación real.',
    'Reconocer los siete principios de auditoría por la decisión que piden, no solo por su nombre.',
    'Identificar cuándo se pierde la independencia y proponer una salida posible en un equipo pequeño.',
    'Decidir cuándo una sospecha ya es un hallazgo y cuándo falta evidencia.',
  ],
  conceptos: [
    { icono: 'Scale', termino: 'Criterio', definicion: 'Lo que se tomó como referencia para comparar. Se acuerda antes de empezar [1].' },
    { icono: 'FileSearch', termino: 'Evidencia objetiva', definicion: 'Información que respalda que algo existe o es verdad, y que otra persona puede verificar [1].' },
    { icono: 'Flag', termino: 'Hallazgo', definicion: 'El resultado de comparar la evidencia con el criterio. Puede mostrar que se cumple, que no se cumple o que hay algo por mejorar [1].' },
    { icono: 'CheckCircle2', termino: 'Conclusión', definicion: 'Lo que se puede decir del conjunto cuando se miran todos los hallazgos a la vez. El reporte de la autoinspección debe traerla [2].' },
    { icono: 'Target', termino: 'Alcance', definicion: 'Hasta dónde llega la revisión: qué áreas, qué procesos y qué periodo. Se decide según el riesgo [3].' },
  ],
  mapa: {
    centro: 'Palabras y principios',
    ramas: [
      { titulo: 'Las palabras', icono: 'BookOpen', nodos: ['Criterio', 'Evidencia objetiva', 'Hallazgo', 'Conclusión', 'Alcance'] },
      { titulo: 'La persona que audita', icono: 'UserCheck', nodos: ['Integridad', 'Debido cuidado profesional', 'Confidencialidad', 'Independencia'] },
      { titulo: 'El trabajo que entrega', icono: 'FileCheck', nodos: ['Presentación imparcial', 'Enfoque basado en la evidencia', 'Enfoque basado en riesgos'] },
      { titulo: 'Cuando se complica', icono: 'AlertTriangle', nodos: ['Conozco a quien audito', 'Me piden un favor', 'Tengo una sospecha, no una prueba'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cuatro palabras que hay que usar bien',
      parrafos: [
        'Volvamos a los dos sobres. Aracely podría escribir muchas cosas: «mala impresión», «desorden en el área», «lote sospechoso». Suenan a hallazgo y ninguna lo es. Son opiniones, y una opinión se responde con otra.',
        'Empecemos entonces por el **criterio**. ¿Qué debería pasar con esa fecha? La Resolución 1160 lo dice con claridad. Hay que verificar que la impresión de códigos y vencimientos sea correcta, y dejar registro de esa verificación. También pide que lo impreso sea claro y resista el borrado [2].',
        'Con esa regla en la mano, la búsqueda cambia. Aracely ya no discute si la letra es fea. Busca dos registros: la verificación de la primera impresión y la de la segunda. Encuentra la primera. La segunda no aparece. Eso es **evidencia**.',
        'Ahora sí puede comparar. La regla pide verificar y registrar. Para una de las dos impresiones no hay registro. Ese es el **hallazgo** [1].',
        'La **conclusión** viene al final y mira más lejos. Si en otras tres líneas pasa lo mismo, ya no se trata de un sobre. El problema es cómo la planta controla los cambios de impresora. Un hallazgo es una pieza. La conclusión es el dibujo completo.',
      ],
    },
    {
      titulo: 'Lo que ves es una pista, no una sentencia',
      parrafos: [
        'En Nairobi, un equipo compró 106 frascos de un jarabe antibiótico en farmacias de la ciudad. Algunos compartían número de lote y se veían distintos: otra letra, otro tamaño, otra manera de imprimir [4]. Es la misma escena de Zipaquirá.',
        'Los investigadores hicieron algo muy sano. No se quedaron con la apariencia. Llevaron los frascos al laboratorio. En un grupo, la acidez se salía del límite y uno de los frascos tenía menos antibiótico del permitido. Escribieron que quizá no eran un solo lote. En otra pareja, los resultados fueron parecidos y dentro de lo permitido. Allí dijeron que podían ser el mismo [4].',
        'Mira la lección. **La misma diferencia visible llevó a dos conclusiones.** Si hubieran decidido con los ojos, se habrían equivocado en una de las dos.',
        'También cuidaron las palabras. No escribieron «son falsificados». Escribieron «sugiere» y «podría». Quien audita debería copiar esa costumbre: decir con firmeza lo que se vio, y con prudencia lo que se cree.',
        'Una prueba útil para tu evidencia es imaginar que mañana llega un colega que no estuvo contigo. ¿Podría encontrar el mismo registro, el mismo equipo, la misma fecha? Si la respuesta es sí, vas bien.',
        'La evidencia llega por tres caminos: lo que lees en un documento, lo que ves en el sitio y lo que te cuentan. Los tres sirven, y se refuerzan entre ellos. Si alguien te dice que la impresora se verifica siempre, pide el registro. Si el registro está perfecto, ve a la línea y mira cómo se hace. Cuando los tres coinciden, puedes concluir con tranquilidad. Cuando se contradicen, encontraste el lugar donde vale la pena quedarse.',
      ],
    },
    {
      titulo: 'De dónde salen los siete principios',
      parrafos: [
        'La guía más usada en el mundo para auditar sistemas de gestión es la **ISO 19011**. Su cuarta edición salió en mayo de 2026 y reemplazó a la de 2018 [1]. Es una guía, no un requisito. Nadie se certifica en ella [5].',
        'En su índice público aparecen siete principios. Integridad. Presentación imparcial. Debido cuidado profesional. Confidencialidad. Independencia. Enfoque basado en la evidencia. Y enfoque basado en riesgos [1].',
        'Aquí te debemos una aclaración. Los nombres los puedes consultar en la página de ISO. El texto que los desarrolla es de pago, y no lo vamos a citar de memoria. Lo que leerás ahora es **nuestra explicación**, apoyada en las normas farmacéuticas que sí puedes abrir y comprobar. Si tu empresa trabaja con ISO 19011, pídele el documento completo.',
        'Una manera de recordarlos es separarlos en dos grupos. Cuatro hablan de la persona: que sea íntegra, cuidadosa, reservada e independiente. Tres hablan de su trabajo: que cuente las cosas como son, que las pruebe y que mire primero lo que más importa.',
        'No compiten entre sí. Funcionan como los controles de una planta: si uno falla, los demás lo notan. Alguien independiente pero descuidado se equivoca. Alguien cuidadoso pero parcial cuenta media historia.',
      ],
    },
    {
      titulo: 'Independencia: el principio que más duele',
      parrafos: [
        'Aracely conoce cada tornillo de esa área. ¿No es la mejor persona para auditarla? Sabe mucho, sí. Pero el procedimiento de impresión lo escribió ella. Si el procedimiento está mal, tendría que declararse equivocada. Y si no lo ve, puede ser porque así lo dejó.',
        'Para los laboratorios de control de calidad, la norma colombiana es tajante. Quien audita debe estar capacitado y ser **independiente de la actividad que revisa** [6]. Para los fabricantes, la Resolución 1160 pide un equipo que pueda evaluar con objetividad, y acepta que venga de adentro o de afuera [2].',
        '¿Y si la planta tiene ocho personas? No hace falta contratar a nadie. Basta cruzar las miradas. Quien trabaja en almacén audita acondicionamiento, y quien trabaja en acondicionamiento audita almacén. Aracely puede acompañar como experta, responder preguntas y señalar rincones. La decisión de escribir el hallazgo la toma otra persona.',
        'La independencia también se pierde sin mala intención. Pasa cuando auditas a tu amiga, cuando tu bono depende del resultado o cuando tu jefe dirige el área. No se arregla prometiendo ser objetivo. Se arregla diciéndolo antes de empezar y cambiando de persona.',
      ],
    },
    {
      titulo: 'Los otros seis, en la vida real',
      parrafos: [
        '**Confidencialidad.** Aracely toma una foto de los sobres con su celular. En el fondo se alcanza a leer una fórmula. Antes de enviarla al grupo del equipo, la recorta. Las fotos y los apuntes de una auditoría son información de la empresa. Los laboratorios de control de calidad deben tener incluso una política y un procedimiento para proteger sus informes y sus datos [6].',
        '**Presentación imparcial.** El informe cuenta lo que falló y también lo que funciona. Si a Aracely no la dejaron entrar a un cuarto, lo escribe. Quien lee debe saber qué no se vio.',
        '**Integridad** es no cambiar un hallazgo por un almuerzo ni por una amenaza. **Debido cuidado profesional** es prepararse, mirar dos veces y no firmar a la carrera. Sin él, una persona honesta también hace daño.',
        'Quedan los dos enfoques. El de la **evidencia** ya lo viste con los jarabes. El de los **riesgos** dice dónde gastar el tiempo. La guía ICH Q9 propone mirar los resultados de auditorías anteriores, los cambios grandes y la gravedad de los defectos [3]. Una fecha de vencimiento equivocada puede hacer que alguien tome un producto que ya no sirve. Por eso Aracely dedica una hora a la impresora y cinco minutos al color de los uniformes.',
        '¿Cómo terminó la historia? La impresora de la línea se dañó un mediodía y entró la de reemplazo. La fecha que puso era la correcta, pero nadie dejó constancia de haberla verificado. Aracely le contó a su jefa que ella escribió ese procedimiento. Un colega de almacén firmó el hallazgo, y ella ayudó a corregir el texto. Nadie quedó mal, y la siguiente impresora de reemplazo ya no entrará en silencio.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 2,
      titulo: '¿Ya tengo un hallazgo?',
      alt: 'Flujo de tres preguntas: si hay una regla escrita, si la evidencia se puede volver a encontrar y si se comparó con la regla. Solo con las tres hay un hallazgo.',
      preguntas: [
        { pregunta: '¿Hay una regla escrita que diga qué debería pasar?', respuestas: [
          { cuando: 'No la encuentro', hacer: 'Búscala o pregunta. Si no existe, puede ser una oportunidad de mejora, no un incumplimiento.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Anota cuál es y en qué numeral está.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Otra persona podría encontrar mañana la misma evidencia?', respuestas: [
          { cuando: 'No, me lo contaron o me lo imagino', hacer: 'Tienes una pista. Pide un registro, mira el sitio o entrevista a alguien más.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Anota qué viste, dónde, cuándo y en qué lote o equipo.', tono: 'bien', sigue: true },
        ] },
        { pregunta: 'Al ponerlas juntas, ¿se cumple la regla?', respuestas: [
          { cuando: 'Se cumple', hacer: 'También es un hallazgo. Escríbelo: el informe debe contar lo que funciona.', tono: 'bien' },
          { cuando: 'No se cumple', hacer: 'Escribe el hallazgo y explica qué riesgo trae.', tono: 'alto' },
        ] },
      ],
      nota: 'Este recorrido es un ejemplo nuestro. Tu empresa puede tener otro en su procedimiento.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Los siete principios, en preguntas que puedes hacerte',
      alt: 'Cada uno de los siete principios se traduce en una decisión práctica y en una pregunta para hacerse durante la auditoría.',
      columnas: ['Principio', 'Qué te pide en la práctica', 'La pregunta para ti'],
      filas: [
        ['Integridad', 'Hacer lo correcto aunque nadie esté mirando', '¿Escribiría esto igual si el gerente lo leyera hoy?'],
        ['Presentación imparcial', 'Contar lo bueno, lo malo y lo que no pudiste ver', '¿Quien lea esto se hará una idea justa del área?'],
        ['Debido cuidado profesional', 'Prepararte y no concluir de afán', '¿Leí el procedimiento antes de llegar?'],
        ['Confidencialidad', 'Proteger lo que viste y lo que te contaron', '¿Quién más verá esta foto?'],
        ['Independencia', 'No revisar tu propio trabajo', '¿Decidí yo algo de lo que voy a revisar?'],
        ['Enfoque basado en la evidencia', 'Concluir solo con lo que se puede comprobar', '¿Lo vi, o lo supongo?'],
        ['Enfoque basado en riesgos', 'Dedicar más tiempo a lo que más puede dañar', '¿Qué pasaría con el paciente si esto falla?'],
      ],
      nota: 'La segunda y la tercera columna son explicación del curso, no texto de la norma.',
      fuente: 'nombres de los principios, índice público de ISO 19011:2026 [1].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Decirlo antes, no después',
      texto: 'Un conflicto de interés contado el primer día es un ajuste de agenda. El mismo conflicto descubierto después del informe hace dudar de todo lo que escribiste.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Cuál de estas frases describe una evidencia objetiva?',
      opciones: [
        { texto: '«El área de acondicionamiento es desordenada con las fechas».', correcta: false, retro: 'Es una opinión. No dice qué registro, qué fecha ni qué lote, así que nadie puede comprobarla.' },
        { texto: '«El lote 214 no tiene registro de verificación de la segunda impresión».', correcta: true, retro: 'Correcto. Otra persona puede buscar el expediente del lote y llegar a lo mismo.' },
        { texto: '«La impresión se debe verificar y esa verificación se debe registrar».', correcta: false, retro: 'Ese es el criterio, la regla. Falta decir qué se encontró al buscarla en la práctica.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'En un servicio de seis personas, quien maneja el almacén es la única con formación en auditoría. ¿Qué propones para auditar el almacén?',
      opciones: [
        { texto: 'Que lo audite ella misma, porque conoce las reglas mejor que los demás.', correcta: false, retro: 'Conocer la regla no da distancia. Estaría revisando sus propias decisiones.' },
        { texto: 'Que no se audite ese año y se espere a tener presupuesto para alguien externo.', correcta: false, retro: 'Dejar de mirar es peor que mirar con ayuda. Hay una salida intermedia.' },
        { texto: 'Que ella prepare a un compañero de otra área y que él revise y firme.', correcta: true, retro: 'Así se aprovecha lo que sabe y se cuida la distancia. Ella puede explicar, pero no decide el hallazgo de su propia área.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: '¿Te ves en este oficio?', texto: 'Este artículo reúne lo que se espera de quien audita: conversación, orden y criterio. Te sirve para saber qué fortalecer.', boton: 'Ver las competencias', ruta: '/articulos/competencias-para-trabajar-como-auditor' },
    { titulo: 'Pon a prueba tu criterio', texto: 'Resuelve el examen de calidad farmacéutica y fíjate en las preguntas donde dudaste entre una opinión y una evidencia.', boton: 'Resolver el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La puerta que no se pudo abrir',
    enunciado: 'Durante la visita, a Aracely le dicen que el cuarto de etiquetas está cerrado porque la llave la tiene una persona en vacaciones. Son las tres de la tarde y el informe se entrega mañana. Su compañero sugiere: «Pon que todo está bien. El año pasado estaba bien».',
    pasos: [
      { titulo: 'Reconocer qué está en juego', accion: 'Aracely se pregunta qué principio toca la propuesta de su compañero.', porque: 'Afirmar algo que no vio rompe tres a la vez: evidencia, presentación imparcial e integridad.' },
      { titulo: 'Buscar otra evidencia', accion: 'Pide el registro de entregas de etiquetas del último mes y el procedimiento de copias de llaves.', porque: 'A veces lo que no se puede ver directamente se puede seguir por los documentos.' },
      { titulo: 'Medir el riesgo', accion: 'Calcula qué se pierde si ese cuarto queda sin mirar. Las etiquetas mezcladas son un riesgo serio.', porque: 'Los rótulos equivocados son una de las causas de confusión que las buenas prácticas buscan evitar [2].' },
      { titulo: 'Escribirlo tal cual', accion: 'Anota en el informe que el cuarto no se revisó, por qué, y la nueva fecha de visita.', porque: 'Quien lee tiene derecho a saber qué parte del dibujo está en blanco.' },
    ],
    conclusion: 'El informe sale a tiempo y dice la verdad: un área quedó pendiente. Además aparece un hallazgo que nadie buscaba. Si solo una persona puede abrir el cuarto de etiquetas, la línea depende de sus vacaciones.',
  },
  practica: {
    titulo: 'Tres frases para clasificar', objetivo: [1, 4],
    enunciado: 'En la libreta de otra persona del equipo aparecen tres frases sobre la misma línea. La primera: «La balanza 3 tiene la etiqueta de calibración vencida desde el 2 de noviembre». La segunda: «Un operario me dijo que la usaron igual». La tercera: «Seguramente todos los lotes de noviembre pesaron mal».',
    preguntas: [
      'Clasifica cada frase: evidencia que otra persona puede comprobar, declaración o suposición.',
      '¿Qué buscarías para confirmar la segunda?',
      '¿Cómo escribirías la tercera sin afirmar de más?',
    ],
    pistas: [
      'Pregúntate, frase por frase: ¿un colega podría ir mañana y ver lo mismo?',
      'Un lote deja huella de los equipos que se usaron.',
      'Que la etiqueta esté vencida no prueba que la balanza pese mal. Prueba que no se sabe.',
    ],
    solucion: [
      '**La primera** es evidencia. Tiene equipo, documento y fecha.',
      '**La segunda** es una declaración. Se confirma con los registros de los lotes de noviembre, que deben decir qué balanza se usó.',
      '**La tercera** es una suposición. Se puede escribir así: «No se ha demostrado que la balanza 3 pesara bien desde el 2 de noviembre. Se recomienda verificarla y evaluar los lotes que la usaron».',
      'Quien lea esa frase sabe qué se conoce, qué no se conoce y qué hacer.',
    ],
  },
  caso: {
    titulo: 'El mensaje de las siete de la noche', objetivo: [2, 4],
    contexto: 'Meses después, Aracely audita a un proveedor de sobres. De noche recibe un mensaje de un antiguo colega que trabaja allí: «Ojo, cambian el rollo sin avisar cuando falta material. No digas que te conté». Al día siguiente, los registros que le muestran están completos y todo parece en orden.',
    pregunta: '¿Qué debería hacer Aracely con ese mensaje?',
    opciones: [
      { texto: 'Usarlo como pista: pedir los cambios de rollo de varios lotes y compararlos con las entradas del almacén.', correcta: true, retro: 'Eso respeta los principios. Protege a quien le contó, busca evidencia que se pueda comprobar y pone la atención donde hay más riesgo.' },
      { texto: 'Escribir el hallazgo y citar el mensaje, porque la fuente trabaja allí y conoce bien la planta.', correcta: false, retro: 'Un mensaje es una declaración, no una prueba. Y al citarlo expone a quien confió en ella.' },
      { texto: 'Ignorarlo por completo, porque los registros están completos y lo demás son rumores de pasillo.', correcta: false, retro: 'No se puede escribir como hallazgo, pero sí orienta dónde mirar. Descartar una pista de riesgo sin comprobarla es falta de cuidado.' },
      { texto: 'Preguntarle al gerente del proveedor quién pudo contar algo así y qué intereses tiene esa persona.', correcta: false, retro: 'Eso convierte la auditoría en una cacería y rompe la confidencialidad. La pregunta útil es sobre los rollos, no sobre quién habló.' },
    ],
  },
  errores: [
    { error: 'Llamar hallazgo a cualquier cosa que no gusta.', correccion: 'Si no hay una regla con la cual comparar, es una sugerencia. También vale, pero se escribe como tal.' },
    { error: 'Creer que conocer mucho un área reemplaza la independencia.', correccion: 'Son cosas distintas. La persona experta acompaña y explica. Quien decide el hallazgo no revisa su propio trabajo [6].' },
    { error: 'Escribir solo lo malo.', correccion: 'Un informe sin aciertos no es más exigente. Es incompleto, y la gente deja de creerle.' },
    { error: 'Decir que tu empresa está «certificada en ISO 19011».', correccion: 'Es una guía para auditar, no una norma con requisitos para certificarse [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué diferencia hay entre un hallazgo y una conclusión?', respuesta: 'El hallazgo compara una evidencia con una regla. La conclusión mira todos los hallazgos juntos y dice qué muestran del sistema.' },
    { objetivo: 1, pregunta: '¿Un hallazgo puede ser positivo?', respuesta: 'Sí. Comparar la evidencia con el criterio también puede mostrar que se cumple.' },
    { objetivo: 2, pregunta: 'Te ofrecen omitir un hallazgo a cambio de aprobar pronto a un proveedor. ¿Qué principio te sostiene?', respuesta: 'La integridad, y con ella la presentación imparcial: el informe tiene que contar lo que se encontró.' },
    { objetivo: 3, pregunta: '¿Qué haces si te asignan auditar un procedimiento que tú escribiste?', respuesta: 'Decirlo antes de empezar y proponer que otra persona decida el hallazgo. Puedes acompañar y explicar.' },
    { objetivo: 4, pregunta: 'Tienes una sospecha fuerte y ningún registro. ¿Qué escribes?', respuesta: 'Nada todavía como hallazgo. La sospecha orienta la búsqueda: un registro, una observación en el sitio u otra entrevista.' },
  ],
  resumen: [
    '**Criterio**, evidencia, hallazgo y conclusión son cuatro cosas distintas. Si falta la regla o la prueba, no hay hallazgo.',
    'Lo que ves es una **pista**. Dos etiquetas distintas del mismo lote pueden significar cosas opuestas [4].',
    'La ISO 19011 de 2026 nombra **siete principios**: cuatro miran a la persona y tres al trabajo que entrega [1].',
    'Nadie audita su propio trabajo. En un equipo pequeño, **se cruzan las miradas**.',
    'Se dice con firmeza lo que se vio y con **prudencia** lo que se cree.',
  ],
  referencias: [
    ISO19011('Página pública de la norma, e índice y términos de su vista previa. La norma completa es de pago'),
    R1160('Anexo 1, numerales 2.1, 8.1 a 8.5, 16.29 y 16.31'),
    Q9('Anexo II, apartado II.1, auditoría e inspección'),
    IRUNGU,
    APG('Documento de orientación sobre la edición de 2018, que nombra los mismos siete principios'),
    R3619('Anexo técnico 1, numerales 1.3 (c) y 2.4'),
  ],
  keywords: [
    'siete principios de auditoría', 'principios de auditoría ISO 19011', 'ISO 19011:2026', 'criterio de auditoría',
    'evidencia objetiva', 'hallazgo de auditoría', 'independencia del auditor', 'auditoría farmacéutica definiciones',
  ],
};
