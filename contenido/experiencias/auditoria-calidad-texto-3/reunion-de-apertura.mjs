/**
 * Clase 15. La reunión de apertura.
 *
 * Fuentes leídas: Resolución 1160 de 2016, Anexo 1, numerales 8.2 a 8.6, 11.4 y 11.8 (no nombra
 * una reunión de apertura). Casaroto 2022 y Pottier 2021, completos. De la ISO 19011:2026 solo se
 * usa lo que muestran sus páginas públicas (etapas de la auditoría y quién es un observador); no
 * tenemos su texto, así que no se dice qué trae sobre esta reunión.
 * Práctica propia, y así se presenta: los siete puntos de la reunión, los minutos y la forma corta.
 * Cuentas: 346/490 = 70,6 %; 10.642/26.421 = 40,3 %; 313/484 = 64,7 %; 76/432 = 17,6 %.
 * Reunión de quince minutos: 2 + 3 + 3 + 3 + 4 = 15.
 * El caso de Yumbo es inventado. Casaroto y Pottier son de hospitales y ambulancias, no de plantas.
 */
import * as F from './fuentes.mjs';

export default {
  titulo: 'La reunión de apertura',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. Esta clase trata de quince minutos. Parecen los menos importantes del día, porque nadie revisa nada y a veces ni se enfría el tinto. Sin embargo, en ese rato la gente decide si te va a mostrar su trabajo o si te va a mostrar una vitrina.' },
  objetivo: 'El objetivo de esta clase es que puedas abrir una auditoría en pocos minutos, de forma que todos sepan qué va a pasar, qué no va a pasar y qué se espera de ellos.',
  gancho: {
    titulo: 'Once personas mirando la mesa',
    texto: 'Albeiro llega a una planta de cremas en Yumbo. Lo contrataron de afuera para la auditoría interna del año. En la sala hay once personas y un silencio de velorio. Saluda, proyecta el horario, pregunta si hay dudas. Ninguna. «Entonces, manos a la obra», dice. Tardó cuatro minutos. En el área de llenado le pregunta a un operario cómo ajusta el volumen de los tubos. «Como dice el procedimiento». ¿Y si se desajusta? «No se desajusta». En la siguiente estación, lo mismo. En la tercera, una mujer le contesta sin mirarlo y se le quiebra la voz. Albeiro guarda el lapicero. Algo pasó antes de que él llegara, y la reunión no lo tocó.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/instituciones.webp', ancho: 1000, alto: 667,
      alt: 'Un grupo de personas sentadas alrededor de una mesa mira una pantalla con gráficos.',
      pie: 'Antes de proyectar nada, mira quién está en la mesa y pregunta quién falta. Muchas veces falta quien hace el trabajo.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/habitacion-con-sensores-de-lavado-de-manos.webp', ancho: 750, alto: 554,
      alt: 'Habitación de cuidados intensivos vacía. Cinco números señalan sensores, dispensadores de alcohol y una pantalla en la pared.',
      pie: 'Una habitación de cuidados intensivos en São Paulo. Los números señalan los aparatos que contaban, sin que nadie estuviera presente, cada oportunidad de limpiarse las manos [3]. Gracias a ellos se supo qué pasaba cuando no había una persona anotando.',
      credito: { fuente: 'Casaroto E, Generoso JR, Serpa Neto A, et al. Antimicrob Steward Healthc Epidemiol. 2022;2(1):e161, figura 2', url: 'https://doi.org/10.1017/ash.2022.303', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/ropa-y-guantes-bajo-luz-ultravioleta.webp', ancho: 596, alto: 396,
      alt: 'Tres fotos con luz ultravioleta: un overol con manchas amarillas brillantes, dos manos con guantes y una persona que ya se quitó el overol.',
      pie: 'Ejercicio con personal de ambulancias en Francia. Lo amarillo es una sustancia que solo brilla con esta luz y que imita la contaminación. A la izquierda, el overol. A la derecha, la persona después de quitárselo [4]. La mancha no se ve con luz normal, y por eso el orden al vestirse y desvestirse no es un capricho.',
      credito: { fuente: 'Pottier F, Groizard C, Briche G, et al. Int J Emerg Med. 2021;14:35, figura 2', url: 'https://doi.org/10.1186/s12245-021-00362-9', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si estuvieras en esa sala de Yumbo, ¿qué querrías saber y no te atreverías a preguntar?',
      respuesta: 'Quizá para qué vinieron, quién va a leer lo que digas y si te puede traer problemas. Si tú lo querrías saber, los demás también.',
    },
  ],
  objetivos: [
    'Explicar para qué sirve la reunión de apertura y qué parte es costumbre y qué parte es norma.',
    'Decir en palabras sencillas los puntos que una apertura no debería saltarse.',
    'Reconocer cómo cambia el trabajo cuando alguien observa, y qué hacer con eso.',
    'Ajustar la reunión al tamaño de la auditoría y a quienes van a participar.',
  ],
  conceptos: [
    { icono: 'DoorOpen', termino: 'Reunión de apertura', definicion: 'El encuentro corto que da inicio a la visita. Quien audita y quien recibe confirman lo acordado en el plan y resuelven dudas.' },
    { icono: 'UserCheck', termino: 'Acompañante', definicion: 'La persona del área que camina contigo, abre puertas y consigue registros. No contesta por los demás.' },
    { icono: 'Eye', termino: 'Observador', definicion: 'Quien asiste sin actuar como auditor ni como experto. Así lo describe la ISO 19011 [1]. Por ejemplo, alguien que está aprendiendo.' },
    { icono: 'Lock', termino: 'Confidencialidad', definicion: 'El compromiso de usar lo que ves solo para la auditoría. Tiene un límite: un riesgo para quien toma el medicamento no se guarda.' },
  ],
  mapa: {
    centro: 'Quince minutos de apertura',
    ramas: [
      { titulo: 'Para qué vinimos', icono: 'Target', nodos: ['Objetivo y alcance', 'Contra qué se compara', 'Para qué no es'] },
      { titulo: 'Cómo va a ser', icono: 'Clock', nodos: ['Horario confirmado', 'Se conversa, se mira y se lee', 'Se toman notas'] },
      { titulo: 'Reglas de la casa', icono: 'Shirt', nodos: ['Ropa e higiene', 'Seguridad', 'Permiso para fotos'] },
      { titulo: 'Qué pasa después', icono: 'MessageCircle', nodos: ['Si aparece algo urgente', 'Quién recibe el resultado', 'Hora del cierre'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una reunión que la norma no nombra',
      parrafos: [
        'Busca «reunión de apertura» en la Resolución 1160 de 2016 y no la vas a encontrar. Lo que sí hay son instrucciones escritas, un equipo escogido y un informe al final [2]. La reunión es una costumbre de oficio, y tiene buenas razones. Un detalle: si el procedimiento de tu empresa la pide, entonces hay que hacerla y dejar constancia de quién asistió.',
        'Piensa en el piloto que saluda por el altavoz antes de despegar. No te enseña a volar. Dice a dónde van, cuánto se demoran y que habrá movimiento cerca de la cordillera. Cuando el avión brinca, ya lo esperabas. La apertura hace eso mismo: **le quita la sorpresa al día**.',
        'También sirve para algo muy terrenal. Allí te enteras de que la llenadora dos está en mantenimiento o de que la jefa de bodega tiene cita médica a las diez. Mejor saberlo a las ocho que frente a una silla vacía.',
        'Fíjate en lo que no aparece en esa lista: impresionar. La apertura no es el momento de contar cuántas plantas has auditado ni de recitar artículos. Cada minuto que hablas de ti es un minuto en que nadie te cuenta qué está pasando hoy.',
      ],
    },
    {
      titulo: 'Lo que no se puede quedar sin decir',
      parrafos: [
        'Nosotros llevamos siete puntos en una tarjeta. **Quiénes somos. Para qué vinimos y qué áreas veremos. Contra qué vamos a comparar. Cómo vamos a trabajar. Qué reglas de la casa debemos cumplir. Qué pasa si aparece algo urgente. A qué hora nos volvemos a ver.**',
        'Los tres primeros están en el plan y basta leerlos sin prisa. El cuarto merece un poco más. Di que vas a conversar con quienes hacen el trabajo, que vas a mirar y que vas a leer registros. Di que tomarás notas y que eso no significa nada malo. Quien nunca ha pasado por una auditoría cree que cada vez que escribes encontraste un error.',
        'El sexto se olvida casi siempre. Si ves un producto en riesgo, no vas a esperar al cierre. Avisarás de inmediato a la persona que quedó señalada para eso. La norma pide que todos los empleados aprendan a contarle a su supervisor cualquier condición que pueda afectar el producto [2]. Tú estás en su casa. Lo razonable es que hagas lo mismo.',
        'Y hay una frase que cuesta decir y que cambia el ambiente: **para qué no es esta auditoría**. No es para calificar personas. No es para escoger a quién despedir. Dila solo si es verdad. Si no estás seguro, pregúntale antes a quien te contrató.',
      ],
    },
    {
      titulo: 'Nadie trabaja igual cuando lo miran',
      parrafos: [
        'En una unidad de cuidados intensivos de São Paulo pusieron sensores para contar cuántas veces el personal se limpiaba las manos cuando debía. Durante algunas sesiones también había una persona observando, con su planilla. Con esa persona presente, los sensores marcaron siete de cada diez. Cuando no estaba, marcaron cuatro de cada diez [3].',
        '¿Eran descuidados o hipócritas? Ni lo uno ni lo otro. Eran personas con mil cosas encima, que se acuerdan mejor cuando alguien está mirando. Le pasa a cualquiera que ve una patrulla y revisa el velocímetro. Es un estudio de un hospital, no de una planta, así que no traslades la cifra. Traslada la idea: **tu presencia cambia lo que ves**.',
        'Eso empuja en dos direcciones. Unas personas hacen todo más despacio y mejor que un martes cualquiera. Otras se asustan y se equivocan en lo que dominan. Una buena apertura no borra ese efecto, pero lo baja. Puedes decirlo sin rodeos: «Trabajen como siempre. Si algo hoy va distinto, cuéntenmelo».',
        'Para lo demás hay un remedio sencillo. No te quedes con lo que viste en diez minutos. Compáralo con los registros de días en que no había visita. Si hoy el despeje de línea tomó veinticinco minutos y el mes pasado todos tomaron seis, tienes una buena pregunta. No es una acusación. Tal vez hoy hubo más que limpiar.',
      ],
    },
    {
      titulo: 'La casa tiene reglas y son para ti también',
      parrafos: [
        'En la apertura preguntas cómo se entra. No es cortesía. Los procedimientos de higiene y ropa protectora aplican a todas las personas que ingresan a producción, y la norma menciona a contratistas, visitantes e inspectores [2]. Nadie queda por fuera por llevar carné de auditor.',
        'Pide que te enseñen, aunque lleves años entrando a plantas. En Francia, seis personas entrenadas de ambulancias se pusieron y se quitaron cuatro tipos de bata en veinticuatro ejercicios. En ninguno salieron del todo limpias. De las zonas del cuerpo que revisaron, casi dieciocho de cada cien quedaron marcadas [4]. Era otro oficio y otra ropa. La lección alcanza para todos: quitarse una prenda sucia sin ensuciarse es una destreza.',
        'Además, dejarte enseñar hace algo bonito con el ambiente. Durante cinco minutos, la persona del área es quien sabe y tú quien aprende. Es una buena manera de empezar.',
      ],
    },
    {
      titulo: 'Ni ceremonia ni saludo de pasillo',
      parrafos: [
        'No todas las visitas necesitan sala. Si vas a revisar una nevera con dos personas durante una hora, tres minutos de pie alcanzan. Los siete puntos caben igual. Lo que no cabe es la presentación con diapositivas. En cambio, si la visita dura tres días y llegan cuatro auditores, vale la pena sentarse, repartir quién va con quién y anotar los nombres de los acompañantes.',
        'Más que el tamaño importa quién la oye. En Yumbo, las once personas de la sala eran jefes. Quienes llenaban los tubos se enteraron de la auditoría por un rumor de cafetería. Y el rumor decía otra cosa: la empresa había anunciado una reorganización, y el señor de afuera venía a escoger quién se iba.',
        'Albeiro lo supo porque se lo preguntó a la mujer que no lo miraba, con calma y sin libreta. Llamó a la gerente de planta. Acordaron parar quince minutos en el cambio de turno, junto a las máquinas. Habló primero la gerente: la reorganización era cierta, era de otra área, y esa auditoría no tenía nada que ver. Después habló él. Contó qué iba a mirar, qué anotaría y a quién se lo iba a entregar. Dijo que en el informe escribiría cargos y no nombres.',
        'Alguien levantó la mano. ¿Y si uno cuenta que algo está mal? Albeiro contestó lo que podía contestar: que se lo agradecería, que lo iba a verificar como todo lo demás y que no podía prometer guardarlo si había un riesgo para los pacientes. Hubo un silencio, más corto que el de la mañana.',
        'Por la tarde, el operario de llenado lo buscó. El volumen de los tubos sí se desajustaba, casi siempre después del almuerzo, cuando la crema del tanque se enfriaba. Lo corregían a ojo y lo contaban de palabra al supervisor. Avisar era lo correcto, y es lo que la norma busca [2]. Faltaba que alguien lo escribiera y buscara la causa. La primera reunión de Albeiro duró cuatro minutos y no le sirvió para enterarse de nada. La segunda duró quince y le consiguió el hallazgo más útil de la visita.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Cómo suena cada punto',
      alt: 'Siete puntos de la reunión de apertura con una forma sencilla de decirlos y lo que evita cada uno.',
      columnas: ['Punto', 'Cómo suena', 'Qué evita'],
      filas: [
        ['Quiénes somos', '«Soy Albeiro. Hoy me acompaña una observadora que está aprendiendo»', 'Que alguien pregunte por la desconocida todo el día'],
        ['Para qué y dónde', '«Venimos a ver el llenado de cremas, no toda la planta»', 'Que preparen lo que no se va a mirar'],
        ['Contra qué', '«Vamos a comparar con la Resolución 1160 y con sus procedimientos»', 'Discutir al final de dónde salió la exigencia'],
        ['Cómo', '«Vamos a conversar con ustedes, mirar y leer registros. Voy a tomar notas»', 'El susto cada vez que escribes'],
        ['Reglas de la casa', '«¿Cómo se entra? ¿Puedo tomar fotos?»', 'Un ingreso mal hecho o una foto sin permiso'],
        ['Lo urgente', '«Si veo un riesgo para el producto, le aviso ya a la jefa de calidad»', 'Que un problema serio espere hasta la tarde'],
        ['Cuándo nos vemos', '«A las cuatro contamos lo encontrado. ¿Quién debe estar?»', 'Un cierre sin las personas que deciden'],
      ],
      nota: 'Es práctica de oficio, no un listado de la norma. Las frases son ejemplos.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Las mismas manos, con y sin alguien mirando',
      alt: 'Barras con el cumplimiento de la limpieza de manos medido por sensores: 70,6 por ciento con observador presente y 40,3 por ciento sin él.',
      eje: 'Oportunidades en que se limpiaron las manos, de cada 100, según los sensores',
      barras: [
        { etiqueta: 'Con una persona observando', valor: 70.6, rotulo: '70,6 %', tono: 'normal' },
        { etiqueta: 'Sin nadie observando', valor: 40.3, rotulo: '40,3 %', tono: 'alerta' },
      ],
      nota: 'Una sola unidad de cuidados intensivos en São Paulo. Son 346 de 490 oportunidades con observador y 10.642 de 26.421 sin él.',
      fuente: 'Casaroto y colaboradores, 2022 [3].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5,
      titulo: 'Quince minutos bien usados',
      alt: 'Reparto de una reunión de apertura de quince minutos en cinco momentos.',
      hitos: [
        { cuando: 'Minuto 0', titulo: 'Quiénes somos', texto: 'Dos minutos. Nombre, papel de cada quien y quién acompaña.' },
        { cuando: 'Minuto 2', titulo: 'Para qué y contra qué', texto: 'Tres minutos. Objetivo, áreas y norma. También para qué no es.' },
        { cuando: 'Minuto 5', titulo: 'Horario y forma de trabajo', texto: 'Tres minutos. Se confirma el plan y se corrige lo que haya cambiado.' },
        { cuando: 'Minuto 8', titulo: 'Reglas de la casa y urgencias', texto: 'Tres minutos. Ingreso, seguridad, fotos y a quién se avisa.' },
        { cuando: 'Minuto 11', titulo: 'Preguntas y hora del cierre', texto: 'Cuatro minutos. Si nadie pregunta, haz tú la que todos tienen en la cabeza.' },
      ],
      nota: 'Los minutos son un ejemplo y suman quince. Una visita de una hora puede hacerlo en tres.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Una promesa que no puedes hacer',
      texto: 'Nunca digas «lo que me cuentes queda entre nosotros». Si lo que te cuentan pone en riesgo a un paciente, tendrás que hablar. Mejor promete lo que sí puedes cumplir: verificar antes de escribir y no señalar personas.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: [1, 2],
      pregunta: 'La jefa de producción te dice: «Saltémonos la apertura, usted ya conoce la planta». ¿Qué le propones?',
      opciones: [
        { texto: 'Aceptar, porque la Resolución 1160 no menciona esa reunión.', correcta: false, retro: 'Es cierto que no la menciona. Aun así perderías la oportunidad de confirmar horarios, ingreso y qué hacer ante algo urgente.' },
        { texto: 'Hacerla en cinco minutos, de pie, con quienes van a participar.', correcta: true, retro: 'Respeta su tiempo y conserva lo útil. Los siete puntos caben en poco rato si nadie trae diapositivas.' },
        { texto: 'Insistir en la hora completa, porque así lo exige la norma.', correcta: false, retro: 'La norma no fija esa reunión ni su duración. Afirmarlo te quitaría credibilidad antes de empezar.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Durante tu visita, un operario lava el embudo con un cuidado extraordinario y mira si lo estás viendo. ¿Qué haces?',
      opciones: [
        { texto: 'Anoto que la limpieza cumple, porque la vi con mis propios ojos.', correcta: false, retro: 'Viste una limpieza con público. Es un dato verdadero, pero no cuenta cómo es un día normal.' },
        { texto: 'Anoto que está actuando y que la limpieza real debe ser peor.', correcta: false, retro: 'Eso no lo viste. Lo estás suponiendo, y una suposición no puede ir en el informe.' },
        { texto: 'Anoto lo que vi y lo comparo con registros de días sin visita.', correcta: true, retro: 'Usas las dos cosas. La observación muestra que sabe hacerlo, y los registros ayudan a saber si lo hace siempre.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Practica cómo lo dirías', texto: 'Decir «esto no es para calificar personas» sin sonar a discurso se entrena. El Curso de Comunicación Asertiva trabaja justo ese músculo.', boton: 'Ver el curso', ruta: '/curso-de-comunicacion-asertiva' },
    { titulo: 'Mira qué se espera de quien audita', texto: 'Abrir bien una reunión es una de varias habilidades del oficio. En este artículo puedes ver las demás.', boton: 'Leer sobre competencias', ruta: '/articulos/competencias-para-trabajar-como-auditor' },
  ],
  ejemploResuelto: {
    titulo: 'La apertura llega tarde y con menos tiempo',
    enunciado: 'Semanas después, a Albeiro lo espera una visita corta en otra planta de Yumbo. Objetivo: revisar cómo se controla el agua que entra a la fabricación. Son dos áreas, tres personas y dos horas. Lo reciben veinte minutos tarde por un trancón. Ahora tiene cien minutos.',
    pasos: [
      { titulo: 'Decidir si hay apertura', accion: 'La mantiene, pero en cinco minutos y en la puerta del cuarto de agua.', porque: 'Si la quita, ahorra cinco minutos y se arriesga a perder veinte por un permiso de ingreso.' },
      { titulo: 'Decir primero lo que cambió', accion: '«Empezamos con cien minutos y no con ciento veinte. Vemos completo el cuarto de agua y dejamos los registros de mantenimiento para pedirlos por correo. ¿Les parece?».', porque: 'El recorte se acuerda en voz alta. Así no parece que revisó todo.' },
      { titulo: 'Escoger lo que no se recorta', accion: 'Conserva tres puntos: a quién avisar si hay algo urgente, cómo se ingresa y a qué hora cierran.', porque: 'Son los que no se pueden arreglar después.' },
      { titulo: 'Dejarlo escrito', accion: 'Anota en el plan la hora real de inicio y lo que quedó pendiente.', porque: 'El informe debe decir qué no se alcanzó a ver.' },
    ],
    conclusion: 'Cumplió con el cuarto de agua en noventa minutos. Los registros llegaron al otro día y el informe aclaró que se leyeron a distancia.',
  },
  practica: {
    titulo: 'Escribe tus noventa segundos', objetivo: [2, 4],
    enunciado: 'Vas a auditar la bodega de materiales de una planta. Estarán la jefa de bodega, dos auxiliares y un practicante. La visita dura tres horas. Ayer hubo una discusión fuerte entre los auxiliares y calidad por un rechazo.',
    preguntas: [
      'Escribe cómo abrirías, en noventa segundos o menos.',
      '¿Mencionarías la discusión de ayer? ¿Cómo?',
      '¿Qué dirías si un auxiliar pregunta quién va a leer lo que te cuente?',
    ],
    pistas: [
      'Lee tu texto en voz alta y mide el tiempo. En noventa segundos caben unas doscientas palabras.',
      '¿Esa discusión hace parte de tu objetivo?',
      'Contesta solo lo que sabes que va a pasar.',
    ],
    solucion: [
      '**Un ejemplo:** «Buenos días. Vengo a ver cómo se reciben y se guardan los materiales. Estaré tres horas. Voy a conversar con ustedes, a mirar y a leer registros, y tomaré notas todo el tiempo. Comparo con la norma y con sus procedimientos. No vengo a calificar a nadie. Si veo algo que ponga en riesgo un material, le aviso enseguida a la jefa. ¿Cómo se entra aquí? A las once les cuento lo que encontré».',
      '**La discusión:** no la uses como tema. Si alguien la trae, oye y separa. Un desacuerdo de ayer no es evidencia. Un material rechazado sí se puede ir a ver.',
      '**Quién lo lee:** di el cargo de quien recibe el informe, y que escribirás funciones y no nombres. No prometas secreto.',
    ],
  },
  caso: {
    titulo: 'Las respuestas las doy yo', objetivo: [1, 4],
    contexto: 'En la apertura, el jefe de producción sonríe y dice: «Para que sea más ágil, las preguntas me las hace a mí. Los operarios están ocupados y se ponen nerviosos». Los demás bajan la mirada.',
    pregunta: '¿Qué respondes?',
    opciones: [
      { texto: 'Acepto, porque él conoce el proceso mejor que nadie.', correcta: false, retro: 'Puede conocerlo muy bien. Pero te contaría cómo debería hacerse, y tú necesitas ver cómo se hace.' },
      { texto: 'Le agradezco y acuerdo preguntas cortas, sin parar la línea.', correcta: true, retro: 'Atiendes su preocupación, que es razonable, y conservas lo que la auditoría necesita: oír a quien hace el trabajo.' },
      { texto: 'Le digo que está ocultando algo y que quedará en el informe.', correcta: false, retro: 'No tienes cómo saberlo. Quizá solo cuida la producción. Acusar en la apertura cierra todas las puertas.' },
      { texto: 'Acepto ahora y hablo con los operarios cuando él se vaya.', correcta: false, retro: 'Los pondrías a ellos en un problema con su jefe. Lo que necesitas se acuerda de frente.' },
    ],
  },
  errores: [
    { error: 'Leer diapositivas durante cuarenta minutos.', correccion: 'Siete puntos en quince minutos alcanzan. El tiempo que sobra es del área.' },
    { error: 'Invitar solo a los jefes.', correccion: 'Llega también a quienes hacen el trabajo, aunque sea de pie y junto a la máquina.' },
    { error: 'Prometer que nada de lo que se diga saldrá de allí.', correccion: 'Promete verificar antes de escribir. Un riesgo para el paciente no se puede callar.' },
    { error: 'Decir que la norma exige la reunión.', correccion: 'La Resolución 1160 no la nombra [2]. Dilo como lo que es: una buena costumbre o una regla de tu procedimiento.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿La reunión de apertura es obligatoria en Colombia para una autoinspección?', respuesta: 'La Resolución 1160 no la nombra. Es obligatoria si el procedimiento de la empresa la pide.' },
    { objetivo: 2, pregunta: '¿Qué hay que acordar por si aparece algo urgente?', respuesta: 'A quién se avisa de inmediato, sin esperar la reunión de cierre.' },
    { objetivo: 3, pregunta: '¿Por qué no basta con lo que viste durante la visita?', respuesta: 'Porque la gente trabaja distinto cuando alguien la mira. Se compara con registros de días sin visita.' },
    { objetivo: 4, pregunta: '¿Qué falló en la primera apertura de Albeiro?', respuesta: 'Fue rápida, solo con jefes, y nadie explicó para qué era la auditoría ni para qué no.' },
  ],
  resumen: [
    'La apertura **le quita la sorpresa al día**. Es una costumbre útil, no una exigencia de la Resolución 1160 [2].',
    'Siete puntos: quiénes, para qué, contra qué, cómo, reglas de la casa, lo urgente y la hora del cierre.',
    'Las personas trabajan distinto **cuando las miran**. Cuenta con eso y compara con otros días.',
    'La ropa y la higiene son **para ti también** [2].',
    'Promete solo lo que puedas cumplir.',
  ],
  referencias: [
    F.ISO19011('Términos y definiciones y contenido visibles en la página pública'),
    F.R1160('Anexo 1, numerales 8.2 a 8.6, 11.4 y 11.8'),
    F.CASAROTO,
    F.POTTIER,
  ],
  keywords: [
    'reunión de apertura de auditoría', 'cómo hacer una reunión de apertura', 'apertura de auditoría interna', 'qué decir en la reunión de apertura',
    'auditoría BPM', 'auditor farmacéutico', 'confidencialidad en auditoría', 'Resolución 1160 de 2016',
  ],
};
