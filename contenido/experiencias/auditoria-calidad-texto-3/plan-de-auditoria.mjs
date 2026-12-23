/**
 * Clase 13. Elaboración del plan de auditoría.
 *
 * Fuentes leídas: Resolución 1160 de 2016, Anexo 1, numerales 8.2, 8.3, 11.8, 14.16 a 14.18 y
 * 15.8, y guía de inspección 8.4 y 14.21 a 14.23; ICH Q9(R1), Anexo II.1 y sección 5.1;
 * Borgonje 2022, completo; Stranzinger 2019, resumen y leyendas. De ISO 19011:2026 solo la
 * definición pública de «plan de auditoría». No se abrió el texto de la norma.
 * La Resolución 1160 no nombra ningún «plan de auditoría»: se buscó en el texto completo y se dice.
 * Práctica propia: los siete datos del plan, la cuenta del tiempo y el margen.
 * Cuenta de la jornada (ejemplo): antes 180+20+50+50+60+60 = 420 minutos;
 * después 60+120+40+50+40+60+50 = 420. 20 de 420 = 4,8 %; 120 de 420 = 28,6 %; 180 de 420 = 42,9 %.
 * El caso de Ipiales es inventado.
 */
import * as F from './fuentes.mjs';

export default {
  titulo: 'Elaboración del plan de auditoría',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. Esta clase se hace con lápiz. Vamos a tomar un plan que parecía correcto, a encontrarle el problema y a escribirlo otra vez. Ten a mano el horario de un área que conozcas. Te va a servir más que cualquier formato.' },
  objetivo: 'El objetivo de esta clase es que escribas un plan de una página que ponga tu tiempo donde está el riesgo, y que la otra parte pueda leer y ajustar contigo.',
  gancho: {
    titulo: 'Veinte minutos para lo más delicado',
    texto: 'Octaviano tiene listo el plan para auditar una planta de tabletas en Ipiales. Cabe en una hoja y se ve ordenado. De ocho a once, revisión de documentos. Luego bodega, fabricación y empaque. A las dos y diez de la tarde, «recorrido por dispensación», veinte minutos. La dispensación es el cuarto donde se pesa cada ingrediente antes de mezclarlo. Se lo manda por cortesía a la supervisora del área, y ella responde en cinco minutos: «Con mucho gusto, ingeniero. Le cuento que nosotros pesamos de cinco a siete de la mañana. A las dos el cuarto está lavado y con llave». Octaviano vuelve a mirar su hoja. Todo cabía. ¿Qué le faltaba?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/estudio-en-linea.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer escribe en un cuaderno sobre una mesa con libros y resaltadores.',
      pie: 'Un buen plan se escribe dos veces: la primera con lo que quieres ver y la segunda con el horario real en la mano.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/polvo-dosificandose-en-un-recipiente.webp', ancho: 699, alto: 875,
      alt: 'Recipiente redondo con polvo blanco. Un cilindro gira en el centro, a la izquierda hay un raspador negro y adelante se amontona polvo sobrante. Las etiquetas están en inglés.',
      pie: 'Un montaje de laboratorio que imita el llenado de cápsulas. Los letreros dicen «raspador», «capa de polvo después de sacar material» y «polvo sobrante para rellenar los huecos». Los huecos se veían llenos. Al medirlos, la densidad allí era distinta de la del resto [4]. Con polvos, lo que decide la dosis no siempre se nota en una pasada.',
      credito: { fuente: 'Stranzinger S, Faulhammer E, Li J, et al. Int J Pharm X. 2019;1:100004, figura 2', url: 'https://doi.org/10.1016/j.ijpx.2018.100004', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/humo-en-cabina-cerrada-y-abierta.webp', ancho: 757, alto: 656,
      alt: 'Dos fotos del mismo aparato que suelta humo dentro de una cabina. En la primera el panel está cerrado y en la segunda abierto. Un círculo rojo marca el humo, que cambia de forma.',
      pie: 'La misma cabina de preparación, con el mismo humo. En 1 el panel frontal está cerrado. En 2 está abierto, y el humo se enreda un poco más dentro del círculo [5]. Nada se dañó entre las dos fotos. Cambió el momento de mirar.',
      credito: { fuente: 'Borgonje PE, Wibier L, Noordman P, et al. Pharmacy (Basel). 2022;10(5):101, figura 1', url: 'https://doi.org/10.3390/pharmacy10050101', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Antes de seguir: ¿por qué crees que Octaviano le puso tres horas a los documentos y veinte minutos a la dispensación?',
      respuesta: 'Tal vez porque los documentos se pueden pedir a cualquier hora y se sienten seguros. Es fácil llenar un plan con lo que resulta cómodo. A todos nos ha pasado.',
    },
    {
      pregunta: '¿A qué hora ocurre lo más delicado de tu trabajo?',
      respuesta: 'Escríbela. Si alguien viniera a auditarte en horario de oficina, ¿lo vería? Esa respuesta es el corazón de esta clase.',
    },
  ],
  objetivos: [
    'Diferenciar el plan de una visita del programa del año y de la lista de verificación.',
    'Repartir las horas de una visita según el riesgo de cada proceso y no según la comodidad.',
    'Ubicar cada actividad a la hora en que el proceso ocurre.',
    'Acordar el plan con el área auditada sin ceder lo que no se debe ceder.',
  ],
  conceptos: [
    { icono: 'ClipboardList', termino: 'Plan de auditoría', definicion: 'La descripción de las actividades y los arreglos de una auditoría. Es la definición de la guía ISO 19011 [1].' },
    { icono: 'Scale', termino: 'Tiempo según el riesgo', definicion: 'Darles más minutos a los procesos donde un error llega al paciente y es difícil de ver después. ICH Q9 propone usar el riesgo para definir el alcance de una auditoría [2].' },
    { icono: 'Timer', termino: 'Margen', definicion: 'Un rato sin asignar, para seguir una pista que nadie esperaba. Es práctica nuestra.' },
    { icono: 'Droplets', termino: 'Dispensación', definicion: 'En una planta, pesar o medir cada ingrediente de la fórmula y dejarlo identificado para fabricar un lote.' },
  ],
  mapa: {
    centro: 'Un plan de una página',
    ramas: [
      { titulo: 'Para qué', icono: 'Target', nodos: ['Objetivo', 'Alcance', 'Contra qué se compara'] },
      { titulo: 'Cuándo', icono: 'Clock', nodos: ['A la hora del proceso', 'Más tiempo donde hay más riesgo', 'Un margen libre'] },
      { titulo: 'Con quién', icono: 'Users', nodos: ['Quién audita qué', 'A quién se entrevista', 'Quién acompaña'] },
      { titulo: 'Con qué', icono: 'DoorOpen', nodos: ['Permisos y ropa de ingreso', 'Registros que se piden', 'Un lugar para reunirse'] },
    ],
  },
  secciones: [
    {
      titulo: 'Tres papeles que se confunden',
      parrafos: [
        'Empecemos por ponerles nombre a los papeles que rondan una auditoría. El **programa** es el calendario del año. La **lista de verificación** son las preguntas. El **plan** está en la mitad: dice cómo se va a usar una visita. La guía ISO 19011 lo define como la descripción de las actividades y los arreglos de una auditoría [1].',
        'Imagina que vas a hacer un sancocho para veinte. El programa dice que este año habrá tres almuerzos. La lista son los ingredientes. El plan es saber que la gallina entra primero y la papa después, y que alguien debe comprar hielo. Con los mismos ingredientes y sin plan, almuerzan a las cinco.',
        '¿Es obligatorio? La Resolución 1160 de 2016 no nombra un documento llamado plan de auditoría. Lo que pide son instrucciones escritas para la autoinspección y un equipo que conozca el tema [3]. El plan es la forma más sencilla de demostrar que esas instrucciones se pensaron para un día concreto. Muchas empresas, además, lo exigen en su propio procedimiento. Si la tuya lo hace, allí sí es obligación.',
        'Una hoja alcanza. Nosotros ponemos siete datos: objetivo, alcance, criterio, horario, personas, accesos y registros que se van a pedir. Si un plan necesita seis páginas, casi siempre se coló la lista de preguntas.',
      ],
    },
    {
      titulo: 'Sigue los minutos y verás las prioridades',
      parrafos: [
        'Hay una manera rápida de saber qué le importa a un plan: suma los minutos. Octaviano tenía una jornada de siete horas, o sea 420 minutos. A los documentos les dio 180. A la dispensación, 20. Eso es menos del cinco por ciento del día para el lugar donde se decide cuánto principio activo lleva cada tableta.',
        '¿Y qué tan delicado es ese lugar? Mira cuánto le dedica la norma. Solo pesan las personas designadas, siguiendo un procedimiento escrito. El peso y el volumen de cada material se revisan de manera independiente. Y esa revisión se registra [3]. En la guía de inspección, esas preguntas llevan la letra C, la de los puntos críticos [3]. Con veinte minutos y el cuarto vacío, no hay cómo ver ninguna.',
        'La guía ICH Q9 da pistas para repartir el tiempo: qué tan complejo es el proceso, qué ha fallado antes, qué cambió hace poco, qué defectos llegaron afuera [2]. Traducido a una hoja, puedes hacerle a cada área dos preguntas. **Si aquí algo sale mal, ¿a quién le llega? Si sale mal, ¿alguien se daría cuenta antes?** Un error de pesada puede recorrer toda la planta con cara de normalidad. Un piso mal barrido se ve.',
        'También hay que mirar atrás. La guía de inspección pregunta si, al armar el programa, se tienen en cuenta los resultados anteriores, las quejas, los retiros y los desvíos [3]. Para el plan de un día sirve la misma idea. Antes de escribir horas, lee esos papeles. A Octaviano le tomó una tarde. Encontró dos desviaciones de peso en ocho meses, y ninguna en bodega.',
      ],
    },
    {
      titulo: 'Las cosas ocurren cuando ocurren',
      parrafos: [
        'El segundo problema del plan no era la cantidad de minutos. Era la hora. Puedes darle dos horas a la dispensación a las dos de la tarde y ver, con mucha atención, un cuarto lavado.',
        'En una farmacia hospitalaria de los Países Bajos usaron humo para ver cómo se movía el aire en la cabina donde preparan medicamentos estériles. Con la cabina quieta, todo cumplió. Cuando alguien trabajaba adentro, las manos mal puestas tapaban el aire limpio justo donde no debían [5]. El equipo era el mismo. Lo que cambiaba el resultado era **mirar durante el trabajo**.',
        'Por eso el orden del plan lo pone la planta, no el reloj de quien visita. Pregunta tres horas: cuándo se pesa, cuándo se cambia de producto en la línea y cuándo se cambia de turno. Son los momentos en que el trabajo pasa de unas manos a otras. Colócalos primero en la hoja. Lo demás se acomoda alrededor, porque un registro se puede leer a cualquier hora.',
        'Octaviano rehízo la jornada así. La tarde anterior, una apertura corta. A las cinco de la mañana, dispensación, dos horas. Después desayuno, que también va en el plan. Fabricación y empaque mientras las máquinas andan. Documentos al final, ya con dudas concretas. Y cincuenta minutos sin dueño.',
      ],
    },
    {
      titulo: 'Un plan que se conversa',
      parrafos: [
        'Todo esto empezó porque Octaviano mandó el plan antes. Si lo hubiera guardado como una sorpresa, habría llegado a las dos frente a una puerta con llave. **Compartir el plan mejora la auditoría.** El área conoce horas, turnos y permisos que nadie más tiene.',
        'Conversar no quiere decir aceptar todo. Se pueden mover la hora, el orden, el salón y la persona que acompaña. No se debería mover el objetivo, ni quitar un área porque está desordenada. Si te piden eso, pregunta la razón y deja escrita la respuesta. A veces es una buena razón. Otras veces te acaban de mostrar por dónde empezar.',
        'Hay un dato que conviene guardarse: qué lotes o qué días exactos vas a revisar. Puedes avisar que pedirás registros de pesada de los últimos seis meses. Cuáles, lo dices allá. No es una trampa. Es la única forma de que la muestra se parezca a un día cualquiera.',
        'Y faltan los arreglos menudos, los que nadie recuerda hasta que fallan. La norma pide que las reglas de higiene y ropa protectora cubran a **todas** las personas que entran a producción, incluidos visitantes e inspectores [3]. Averigua tu talla y pregunta por el examen médico, si lo exigen. Mira también si puedes entrar con anillos, barba o maquillaje. Un auditor en la puerta esperando zapatos pierde lo que vino a ver.',
      ],
    },
    {
      titulo: 'Cinco de la mañana, seis grados',
      parrafos: [
        'La madrugada en Ipiales estaba helada. Octaviano entró al cuarto con la supervisora y se quedó en una esquina, callado, con el cuaderno. Vio pesar cuatro materiales. Un solo operario pesaba, rotulaba y cerraba. En la casilla de «verificado por» no había nada. «La compañera llega a las seis y media», explicó él. «Ahí firma todos».',
        'Entonces entendió las dos desviaciones de peso. La segunda persona existía y era cuidadosa. Pero firmaba cuando las bolsas ya estaban cerradas. Verificaba etiquetas, no pesos. La norma pide que el peso lo revise alguien más, de manera independiente [3]. A las cinco de la mañana no había quién.',
        'Nadie lo había escondido. En los papeles, las dos firmas estaban completas y muy bonitas. En una visita de escritorio, ese renglón habría salido impecable.',
        'El plan todavía tuvo que cambiar una vez más. Octaviano usó los cincuenta minutos libres para hablar con quien arma los turnos. Descubrió que la hora de entrada se había corrido en enero, para ahorrar un recorrido de la ruta de buses. Anotó el cambio en su plan, con la razón y la hora. Así, quien lo lea después sabrá que no fue desorden.',
        'La recomendación salió fácil: que las dos personas entraran a la misma hora. Costaba un tiquete de bus. Y se descubrió porque alguien le contestó un correo a tiempo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Programa, plan y lista: quién es quién',
      alt: 'Comparación de los tres documentos según la pregunta que contestan, cuánto duran y un ejemplo.',
      columnas: ['Documento', 'Pregunta que contesta', 'Cuánto dura', 'Ejemplo'],
      filas: [
        ['Programa', '¿Qué se audita este año y cuándo?', 'Un año o más', 'Dispensación en mayo, bodega en agosto'],
        ['Plan', '¿Cómo usamos esta visita?', 'Un día o varios', 'De 5:00 a 7:00, ver pesar'],
        ['Lista de verificación', '¿Qué pregunto cuando esté allí?', 'Lo que dura el recorrido', '¿Quién verifica el peso y en qué momento?'],
      ],
      nota: 'Los ejemplos son nuestros.',
    },
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'A dónde se fue la jornada, antes y después',
      alt: 'Minutos por actividad en el primer plan y en el corregido. Documentos bajan de 180 a 60. Dispensación sube de 20 a 120. El margen libre pasa de 0 a 50.',
      eje: 'Minutos de una jornada de 420',
      barras: [
        { etiqueta: 'Documentos, primer plan', valor: 180, rotulo: '180', tono: 'normal' },
        { etiqueta: 'Documentos, plan corregido', valor: 60, rotulo: '60', tono: 'bien' },
        { etiqueta: 'Dispensación, primer plan', valor: 20, rotulo: '20', tono: 'alto' },
        { etiqueta: 'Dispensación, plan corregido', valor: 120, rotulo: '120', tono: 'bien' },
        { etiqueta: 'Margen libre, primer plan', valor: 0, rotulo: '0', tono: 'alto' },
        { etiqueta: 'Margen libre, plan corregido', valor: 50, rotulo: '50', tono: 'bien' },
      ],
      nota: 'Ejemplo inventado. Bodega, fabricación, empaque y reuniones completan los 420 minutos en los dos casos.',
      fuente: 'elaboración propia.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'El plan corregido de Octaviano',
      alt: 'Horario de la visita de Ipiales con seis bloques, lo que se quiere ver en cada uno y los minutos que toma.',
      columnas: ['Hora', 'Actividad', 'Qué se quiere ver', 'Minutos'],
      filas: [
        ['La tarde anterior, 4:30', 'Apertura', 'Acuerdos, permisos y ropa de ingreso', '20'],
        ['5:00', 'Dispensación', 'Pesada, verificación y rótulos', '120'],
        ['7:30', 'Fabricación', 'Entrega de lo pesado y comienzo de la mezcla', '50'],
        ['8:30', 'Empaque y bodega', 'Cambio de producto y material en espera', '80'],
        ['10:00', 'Documentos', 'Registros de pesada elegidos allí mismo', '60'],
        ['11:00', 'Margen', 'Lo que haya aparecido', '50'],
        ['12:00', 'Cierre', 'Conversar lo encontrado', '40'],
      ],
      nota: 'Suma 420 minutos. El desayuno va aparte. Es un ejemplo: tu planta tendrá otras horas.',
    },
    {
      tipo: 'esquema', despuesDe: 4,
      titulo: 'Qué se negocia y qué se sostiene',
      alt: 'Esquema con cuatro situaciones al compartir el plan: la hora y el orden se mueven, el objetivo se sostiene, un área que piden quitar se pregunta y la muestra exacta se avisa allá.',
      origen: 'El área responde al plan',
      nodos: [
        { icono: 'Clock', titulo: 'Hora y orden', efecto: 'Se mueven', texto: 'Quien trabaja allí sabe cuándo pasan las cosas.', tono: 'bien' },
        { icono: 'Target', titulo: 'Objetivo', efecto: 'Se sostiene', texto: 'Cambiarlo es hacer otra auditoría. Lo decide quien la encargó.', tono: 'alto' },
        { icono: 'DoorOpen', titulo: 'Quitar un área', efecto: 'Se pregunta', texto: 'La razón queda escrita, sea buena o no.', tono: 'alerta' },
        { icono: 'Shuffle', titulo: 'Lotes exactos', efecto: 'Se dicen allá', texto: 'Avisa el tema y el periodo. La elección es tuya.', tono: 'alerta' },
      ],
      resultado: 'Un plan que ambas partes entienden y que todavía contesta la pregunta del principio.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Un plan que no cambió nada merece sospecha',
      texto: 'Si encontraste algo importante y tu horario terminó igual que empezó, quizá pasaste de largo. Cambiar el plan está bien. Escribe a qué hora, por qué y qué dejaste de ver.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Tienes tres horas para dos áreas. En una se rotulan jeringas de insulina de distinta concentración. En la otra se guarda papelería. ¿Cómo repartes?',
      opciones: [
        { texto: 'Hora y media en cada una, para que nadie sienta que lo persiguen.', correcta: false, retro: 'Suena justo con las áreas y no lo es con el paciente. El tiempo sigue al riesgo.' },
        { texto: 'Casi todo en rotulado, y unos minutos en la papelería si sobran.', correcta: true, retro: 'Una etiqueta cambiada puede llegar a una persona y nadie lo notaría después. Allí se justifica la mirada larga.' },
        { texto: 'Casi todo en la papelería, porque allí hay más cajas por revisar.', correcta: false, retro: 'La cantidad de cosas no mide el riesgo. Mide el cansancio de contarlas.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'El plan dice: «10:00, cambio de producto en la línea de empaque». El área avisa que hoy el cambio será a la 1:30. ¿Qué mueves?',
      opciones: [
        { texto: 'Los documentos de la 1:30, que pasan a las diez de la mañana.', correcta: true, retro: 'Los registros esperan. El cambio de producto ocurre una vez y dura poco.' },
        { texto: 'Nada: a las diez reviso el último cambio que quedó registrado.', correcta: false, retro: 'El registro te dice que se hizo. No te deja ver cómo se hace, que era lo que buscabas.' },
        { texto: 'La hora del cambio: pido que lo adelanten a las diez para verlo.', correcta: false, retro: 'Verías un cambio hecho para ti, y la línea pagaría el costo. La visita se acomoda al trabajo.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'El jefe de bodega escribe: «Mejor no pasen por devoluciones, eso está patas arriba». ¿Qué contestas?',
      opciones: [
        { texto: 'Que se quita del plan, para no incomodar al área desde el principio.', correcta: false, retro: 'Quitarla sin más deja el hueco y nadie lo sabrá. El desorden es información.' },
        { texto: 'Que con esa respuesta ya queda anotado un incumplimiento en el informe.', correcta: false, retro: 'Todavía no has visto nada. Un correo no es evidencia de cómo está el área.' },
        { texto: 'Que gracias por avisar, y que justo por eso conviene verlo juntos.', correcta: true, retro: 'Agradeces la franqueza y sostienes la visita. Si hay una razón de peso para aplazarla, se escribe.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'El riesgo, con más calma', texto: 'Repartir minutos según el riesgo se vuelve fácil cuando el riesgo está claro. Este artículo lo explica con ejemplos de calidad.', boton: 'Leer sobre gestión de riesgos', ruta: '/articulos/gestion-de-riesgos-en-calidad' },
    { titulo: 'Escribe tu primer plan', texto: 'Resuelve el examen y fíjate en qué tema fallaste más. Haz un plan de una página para auditarlo en un área que conozcas.', boton: 'Resolver el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Un plan para medio día',
    enunciado: 'En la misma planta hay que auditar el laboratorio de control de calidad. La gerencia da cuatro horas, un miércoles. Hay una queja reciente por un resultado de disolución que se repitió tres veces antes de aprobarlo. El ensayo corre los miércoles desde las nueve y tarda unas dos horas.',
    pasos: [
      { titulo: 'Escribir la pregunta', accion: 'Anota: «cuando un resultado no cumple, ¿qué hace el laboratorio antes de repetirlo?».', porque: 'La queja señala el lugar. Un objetivo de «revisar el laboratorio» gastaría las cuatro horas en reactivos y vidriería.' },
      { titulo: 'Poner primero lo que tiene hora', accion: 'De 9:00 a 10:30, ver correr el ensayo: noventa minutos.', porque: 'Es lo único que no se puede mover. Los demás bloques se arman alrededor.' },
      { titulo: 'Repartir lo que queda', accion: 'De 8:30 a 9:00, apertura y procedimiento: treinta. De 10:30 a 11:30, registros de resultados que no cumplieron: sesenta. De 11:30 a 12:00, margen: treinta. De 12:00 a 12:30, cierre: treinta.', porque: 'Suma doscientos cuarenta minutos, las cuatro horas justas. El margen existe aunque duela.' },
      { titulo: 'Avisar sin entregar la muestra', accion: 'Escribe al laboratorio: «Veremos el ensayo de las nueve y registros de resultados fuera de límite de este año».', porque: 'Con eso alistan la carpeta. Cuáles registros se abren, se decide allá.' },
      { titulo: 'Declarar lo que no cabe', accion: 'Agrega una línea: «No se revisará microbiología ni estabilidad».', porque: 'Quien lea el informe no debe suponer que todo el laboratorio quedó visto.' },
    ],
    conclusion: 'El plan cupo en media página. La jefa del laboratorio propuso un solo cambio: empezar a las 8:15, porque el equipo se prepara antes de las nueve. Fue el mejor consejo del día.',
  },
  practica: {
    titulo: 'Arregla este plan', objetivo: [2, 3, 4],
    enunciado: 'Un compañero te pasa su plan para auditar una planta de jarabes: 8:00 a 11:00, manuales; 11:00 a 11:15, sala de envasado; 11:15 a 12:00, comedor y baños; 12:00 a 12:30, cierre. Averiguas que el envase va de seis a diez de la mañana, que a las diez se cambia de producto y que hubo dos quejas por frascos con etiqueta de otro jarabe.',
    preguntas: [
      '¿Qué dos problemas ves en los minutos y en las horas?',
      'Escribe un horario nuevo que empiece a las seis y dure cuatro horas y media.',
      '¿Qué le avisarías al área y qué te guardarías?',
    ],
    pistas: [
      'Suma cuántos minutos recibe el lugar de donde salieron las quejas.',
      'El cambio de producto es el instante en que una etiqueta vieja puede quedarse en la línea.',
      'De seis a diez y media hay doscientos setenta minutos.',
    ],
    solucion: [
      '**Los problemas:** el envasado recibe quince minutos, y a las once ya no está funcionando. Los manuales se llevan tres horas.',
      '**Un horario posible:** apertura al pie de la línea, 6:00 a 6:15. Envasado y etiquetas, 6:15 a 8:00. Registros de los lotes de las quejas, 8:00 a 9:00. Margen, 9:00 a 9:45. Cambio de producto, 9:45 a 10:15. Cierre, 10:15 a 10:30. Son 15, 105, 60, 45, 30 y 15 minutos: 270.',
      '**Se avisa:** el tema, el horario, los permisos y que se pedirán registros de los lotes con quejas. **Se guarda:** qué otros lotes vas a comparar.',
      'Si tu horario es distinto, revisa que estés en la línea a las diez y que hayas dejado algún margen.',
    ],
  },
  caso: {
    titulo: 'Las 6:40 y dos pistas', objetivo: [2, 3],
    contexto: 'A las 6:40, Octaviano ya vio que la segunda firma se pone tarde. Según el plan, a las 7:30 debe estar en fabricación. En ese momento, el operario comenta que los viernes pesa solo, porque su compañera estudia ese día. Es martes. Nadie había mencionado los viernes.',
    pregunta: '¿Qué hace con su plan?',
    opciones: [
      { texto: 'Lo cumple como está escrito y anota los viernes para la auditoría del año entrante.', correcta: false, retro: 'Un año es mucho para una duda que se puede empezar a resolver en veinte minutos con los registros.' },
      { texto: 'Usa el margen para abrir registros de varios viernes, y escribe el cambio en el plan.', correcta: true, retro: 'Para eso estaba el margen. Sigue la pista sin sacrificar fabricación y deja constancia de por qué cambió.' },
      { texto: 'Cancela lo que falta del día y se queda en dispensación hasta aclarar el asunto.', correcta: false, retro: 'Los viernes no se aclaran un martes en el cuarto. La respuesta está en los registros, y fabricación también importa.' },
      { texto: 'Le pide al operario que firme una declaración sobre lo que ocurre los viernes.', correcta: false, retro: 'Convierte una charla franca en un interrogatorio. Los registros contestan lo mismo y nadie queda señalado.' },
    ],
  },
  errores: [
    { error: 'Llenar el plan con documentos porque se consiguen a cualquier hora.', correccion: 'Esa es la razón para dejarlos en los huecos. Primero lo que tiene hora fija.' },
    { error: 'Darle el mismo tiempo a cada área.', correccion: 'Reparte según a quién le llega el error y qué tan fácil es notarlo antes.' },
    { error: 'Mandar el plan la noche anterior.', correccion: 'Mándalo con días. El área conoce los turnos y puede evitarte una puerta cerrada.' },
    { error: 'Anunciar los lotes exactos que vas a revisar.', correccion: 'Anuncia el tema y el periodo. La muestra se escoge allá.' },
    { error: 'Cambiar el plan durante la visita y no escribirlo.', correccion: 'Anota la hora, la razón y lo que dejaste de ver. Toma un minuto.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuál documento dice «de cinco a siete, ver pesar»?', respuesta: 'El plan. El programa diría el mes y la lista traería las preguntas.' },
    { objetivo: 1, pregunta: '¿La Resolución 1160 obliga a tener un plan de auditoría?', respuesta: 'No lo nombra. Pide instrucciones escritas para la autoinspección. El plan puede ser obligatorio por el procedimiento de tu empresa.' },
    { objetivo: 2, pregunta: '¿Qué dos preguntas ayudan a repartir los minutos?', respuesta: 'Si algo sale mal, ¿a quién le llega? Y si sale mal, ¿alguien se daría cuenta antes?' },
    { objetivo: 3, pregunta: '¿Qué tres horas conviene averiguar antes de armar el horario?', respuesta: 'La de las pesadas, la del cambio de producto y la del cambio de turno.' },
    { objetivo: 4, pregunta: '¿Qué parte del plan no se negocia con el área?', respuesta: 'El objetivo. Cambiarlo le corresponde a quien encargó la auditoría.' },
  ],
  resumen: [
    'El plan contesta una pregunta: **¿cómo vamos a usar esta visita?** Cabe en una hoja.',
    'Suma los minutos. Allí se ve qué te importa de verdad.',
    'Primero se acomoda **lo que tiene hora fija**; los documentos esperan.',
    'Compártelo con tiempo. Mueve horas y orden; **sostén el objetivo**.',
    'Deja un margen y escribe cada cambio con su razón.',
  ],
  referencias: [
    F.ISO19011('Definición de plan de auditoría en la vista previa pública. La norma completa es de pago'),
    F.Q9('Anexo II.1, auditoría e inspección'),
    F.R1160('Anexo 1, numerales 8.2, 8.3, 11.8, 14.16 a 14.18, y guía de inspección, numerales 8.4 y 14.21 a 14.23'),
    F.STRANZINGER,
    F.BORGONJE,
  ],
  keywords: [
    'plan de auditoría', 'cómo hacer un plan de auditoría', 'ejemplo de plan de auditoría', 'plan de auditoría interna farmacéutica',
    'agenda de auditoría', 'auditoría basada en riesgos', 'auditoría de dispensación en planta', 'diferencia entre plan y programa de auditoría',
  ],
};
