/**
 * Seguimiento farmacoterapéutico en hipertensión: PRM, PRUM e indicadores. Unidad 5, clase 30.
 *
 * El caso de Eustaquio Sinisterra es ficticio, construido para estudiar.
 *
 * Texto completo: Valdés 2022 (Cuba), Atallah 2026 (República Dominicana), Al Houri 2022 y Anwar 2019 (casos), y las
 * partes citadas del manual de la Resolución 1403 de 2007. Awdishu 2025 (KDIGO 2024) se leyó para la unidad 1.
 * Solo el resumen: Huynh 2023 (Vietnam), Valladales-Restrepo 2026 (Colombia), Campbell 2018 (OPS y WHL).
 *
 * Cálculos comprobados con el cuadro de Valdés 2022, año 2021: 108.081/170.965 = 63,2 %; 65.170/108.081 = 60,3 %;
 * 65.170/170.965 = 38,1 %. En los tres se usó el corte de 140/90.
 */
import { res1403, decreto780, vietnam, valladales, unas, pancreatitis, awdishu, campbell, cuba, rdominicana } from './fuentes.mjs';

export default {
  titulo: 'Seguimiento farmacoterapéutico en HTA: problemas relacionados con medicamentos e indicadores',
  estiloCitas: 'vancouver',
  duracion: '14 minutos de lectura',
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Hasta aquí hemos hablado de medir, preguntar y enseñar. Hoy juntamos todo eso en un trabajo con nombre propio: el seguimiento farmacoterapéutico. Vas a poner los medicamentos de una persona en una línea de tiempo, a encontrar el problema que nadie vio y a proponer una salida. Después subimos un piso y miramos a toda la población, con indicadores que no te engañen. Un profesor de ajedrez va a jugar contigo.' },
  objetivo: 'Al terminar, vas a poder clasificar los problemas de un tratamiento antihipertensivo, proponer una solución con fecha y responsable, y calcular si tu servicio de verdad está controlando la presión.',
  gancho: {
    titulo: 'La partida sin anotar',
    texto: 'Eustaquio Sinisterra enseñó ajedrez cuarenta años en Necoclí. Tiene 73. Pone en el mostrador losartán, amlodipino y un jarabe de potasio. «Todo me lo formularon», aclara. La presión está en 148 sobre 84. Trae un examen de ayer con el potasio en **5,7**. Cada médico que lo vio hizo algo razonable. Y aun así, el rey está en peligro. ¿En qué jugada se dañó la partida?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una profesional de farmacia le muestra un pastillero a un hombre mayor, sentados frente a un escritorio.',
      pie: 'El seguimiento necesita una silla, tiempo y todas las cajas sobre la mesa. También las que ya no debería tomar.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/unas-amarillas-con-amlodipino.webp', ancho: 750, alto: 374,
      credito: { fuente: 'Al Houri H, Al-Tarcheh H, Zghaier O, et al. Cureus. 2022;14(9):e29396, figura 1', url: 'https://doi.org/10.7759/cureus.29396', licencia: 'CC BY 3.0', cambios: 'sin cambios' },
      alt: 'Dedos de las manos con las uñas gruesas y de color amarillo.',
      pie: 'Uñas de una mujer de 71 años que además tenía líquido en los pulmones. Mejoró al suspender el amlodipino. Dos meses después recayó: otro médico le había formulado una tableta combinada que lo traía adentro [3]. La reacción no quedó anotada donde él pudiera verla.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/tomografia-pancreatitis-losartan.webp', ancho: 800, alto: 545,
      credito: { fuente: 'Anwar SM, Aqsa A, Shaukat R. Cureus. 2019;11(11):e6253, figura 1', url: 'https://doi.org/10.7759/cureus.6253', licencia: 'CC BY 3.0', cambios: 'recorte del original' },
      alt: 'Corte de tomografía del abdomen con el páncreas aumentado de tamaño.',
      pie: 'Páncreas inflamado de una mujer de 71 años. En el hospital le suspendieron el losartán, mejoró y salió con la misma tableta. A las cuatro semanas volvió con el mismo dolor [6]. Es una reacción rarísima. La lección es común: si nadie escribe la sospecha, la jugada se repite.',
    },
  ],
  activacion: [
    { pregunta: 'De los medicamentos que alguien de tu familia toma hoy, ¿sabrías decir por qué empezó cada uno y quién lo formuló?', respuesta: 'Si te faltó alguno, ya encontraste el primer trabajo del seguimiento: devolverle la razón a cada tableta.' },
    { pregunta: 'Un centro de salud dice que controla a seis de cada diez personas con hipertensión. ¿Qué le preguntarías antes de felicitarlo?', respuesta: '«¿Seis de cada diez de cuáles?». Guarda esa pregunta para la quinta sección.' },
  ],
  objetivos: [
    'Reconstruir la historia de un tratamiento con fechas, motivos y exámenes.',
    'Clasificar un problema como de necesidad, efectividad, seguridad o uso.',
    'Proponer una solución con prioridad, fecha y responsable, sin cambiar la fórmula.',
    'Calcular cobertura, control entre tratados y control en la población, y decir qué muestra cada uno.',
  ],
  conceptos: [
    { icono: 'ClipboardList', termino: 'Seguimiento farmacoterapéutico', definicion: 'Revisar cada cierto tiempo cómo le va a una persona con sus medicamentos, encontrar problemas y ayudar a resolverlos.' },
    { icono: 'AlertTriangle', termino: 'PRM', definicion: 'Problema relacionado con medicamentos. Algo indeseable que interfiere, o puede interferir, con el resultado que se busca [1].' },
    { icono: 'Package', termino: 'PRUM', definicion: 'Problema relacionado con la utilización. Una causa que se puede prevenir: un error al formular, entregar o tomar, o un medicamento que no llegó [1].' },
    { icono: 'Percent', termino: 'Indicador', definicion: 'Una cuenta que se repite igual cada mes para saber si algo mejora. Tiene un número arriba, otro abajo y una pregunta.' },
  ],
  mapa: {
    centro: 'Seguimiento',
    ramas: [
      { titulo: 'Anotar', icono: 'CalendarClock', nodos: ['Qué empezó', 'Por qué', 'Qué se quitó'] },
      { titulo: 'Clasificar', icono: 'Layers', nodos: ['Necesidad', 'Efectividad', 'Seguridad', 'Uso'] },
      { titulo: 'Proponer', icono: 'Route', nodos: ['Primero lo grave', 'Fecha', 'Responsable'] },
      { titulo: 'Contar', icono: 'BarChart3', nodos: ['Cobertura', 'Control en tratados', 'Control en todos'] },
    ],
  },
  secciones: [
    {
      titulo: 'Escribir cada jugada',
      parrafos: [
        'Le preguntas cómo hacía para saber dónde había perdido un alumno. «Fácil. En ajedrez uno **anota**», dice. «Cada jugada con su número. Al final se sientan los dos a repasar, y siempre aparece. Casi nunca es la última. Es una de diez jugadas atrás que parecía inofensiva».',
        'Le pides que lo hagan con sus medicamentos. Saca de una carpeta todas sus fórmulas. Es un hombre ordenado. Las ponen en fila.',
        'Enero: hidroclorotiazida para la presión. Marzo: calambres y un potasio de 3,1. Le agregan el **jarabe de potasio**. Tenía sentido, porque el diurético se lo estaba llevando. Septiembre: un ataque de gota. Otra médica quita la hidroclorotiazida y pone losartán. También tenía sentido. Diciembre: potasio en 5,7.',
        'Eustaquio se inclina sobre la mesa y pone el dedo en septiembre. «Aquí», dice. «Quitaron el diurético y se les quedó el jarabe». Exacto. Dejó de perder potasio, empezó un medicamento que lo retiene, y siguió echándole cucharadas. **Nadie se equivocó en su jugada. Nadie estaba mirando el tablero completo.**',
        'Eso es el seguimiento. Una fila de fechas, una razón al lado de cada una, y alguien que las lee juntas. En Colombia tiene un registro con nombre, el perfil farmacoterapéutico, y llevarlo es tarea del servicio farmacéutico [2].',
      ],
    },
    {
      titulo: 'Cuatro nombres para un problema',
      parrafos: [
        'Encontrar algo raro es la mitad. La otra mitad es ponerle nombre, porque el nombre dice quién lo arregla. El manual colombiano reúne los problemas en dos familias [1].',
        'La primera son los **PRM**, y se dividen en tres. De **necesidad**: falta un medicamento, o sobra uno. El jarabe de Eustaquio sobra desde septiembre. De **efectividad**: lo toma y no logra lo que buscaba. Su presión sigue en 148. De **seguridad**: le hace daño o está por hacérselo. Ahí está su 5,7.',
        'La segunda familia son los **PRUM**. Son fallas en el camino, y se pueden prevenir. Una letra que no se entiende. Una caja que no llegó. Una tableta que se debe tragar entera y alguien la mastica. Buscas en la bolsa de Eustaquio y encuentras uno. Le formularon losartán de 50 y le entregaron de 100. Él lo parte con un cuchillo de cocina, y unos pedazos son el doble de los otros.',
        '¿Ves la diferencia? El PRM es lo que le pasa a la persona. El PRUM es la grieta por donde entró. Si arreglas solo lo primero, vuelve a pasar. Hay que hacer las dos preguntas: qué está mal, y por qué pudo ocurrir.',
      ],
    },
    {
      titulo: 'Lo raro es no encontrar nada',
      parrafos: [
        '¿Será que Eustaquio tuvo mala suerte? No tanta. En tres hospitales de Vietnam, unos farmacéuticos revisaron a trescientas ochenta y una personas con hipertensión. **Nueve de cada diez** tenían al menos un problema, y el promedio era de dos por persona. El más frecuente fue la forma de tomar el medicamento [4].',
        'Es otro país y otro sistema. Aquí cerca hay un programa colombiano con más de dieciocho mil personas, y algo más de la mitad tenía hipertensión. Seis de cada diez tenían algún problema. La ayuda más usada fue explicar [5].',
        'Compara ahora dos números de esos trabajos. En Vietnam, los médicos aceptaron el noventa y cuatro por ciento de las propuestas [4]. En Colombia, de los resultados negativos encontrados, quedó resuelto **cerca de un tercio** entre quienes volvieron al menos una vez [5]. Son estudios distintos y no se pueden restar. Pero dejan una idea que vale oro: **que te acepten la propuesta no es que el problema se haya acabado**. Falta volver a mirar.',
        'No puedes hacer esto con todo el mundo. Empieza por quien tiene más de un prescriptor, quien salió hace poco del hospital, quien cambió de medicamento este mes y quien toma algo que mueve el potasio. Eustaquio cumple dos, y con dos basta.',
      ],
    },
    {
      titulo: 'Proponer sin mover la pieza',
      parrafos: [
        'En ajedrez hay una regla severa: pieza tocada, pieza jugada. En el mostrador es al revés. Tú puedes señalar la jugada. **Moverla le toca a quien formula.**',
        'Primero va lo que puede hacer daño hoy. Con un potasio de 5,7 preguntas de inmediato por debilidad, palpitaciones, mareo o pulso lento. Si hubiera alguno, sale para urgencias. No tiene ninguno. Entonces llamas a su médica con él sentado al frente. No le dices «suspéndalo» a Eustaquio y ya, ni lo mandas a la casa con el jarabe en la bolsa.',
        'Tu llamada cabe en cuatro frases. «Potasio de 5,7, sin síntomas. Toma losartán y un jarabe de potasio que le formularon cuando usaba hidroclorotiazida. El diurético se suspendió en septiembre. ¿Se retira el jarabe y cuándo repetimos el examen?». La guía renal KDIGO pide justamente eso: **buscar qué está subiendo el potasio antes de quitar el medicamento que protege** [7].',
        'La médica retira el jarabe, deja el losartán y pide potasio y creatinina en tres días. Lo demás espera su turno. La presión se revisa cuando el potasio esté quieto. Y el cuchillo se resuelve contigo, que le consigues la concentración formulada.',
        'Todo queda escrito con cuatro casillas: qué problema, qué se propuso, **quién responde y qué día se vuelve a mirar**. Si falta la última, no hay seguimiento. Hay una nota bonita.',
      ],
    },
    {
      titulo: 'La tabla del torneo',
      parrafos: [
        'Una partida te dice cómo juega Eustaquio. Para saber cómo juega la escuela necesitas la tabla. Con la población pasa lo mismo, y para eso están los **indicadores**.',
        'La Organización Panamericana de la Salud y la Liga Mundial de Hipertensión propusieron un grupo corto de indicadores comunes, y lo pusieron a prueba en varios países. **Colombia fue uno** [8]. Los tres que más vas a oír se entienden con un ejemplo real.',
        'En veintidós centros de Cuba calcularon en 2021 cuántas personas debían tener hipertensión. Dio casi ciento setenta y un mil. En el registro había ciento ocho mil. Y con la presión por debajo de 140 sobre 90 estaban sesenta y cinco mil [9].',
        'Si divides los controlados entre los registrados, da **sesenta de cada cien**. Suena muy bien. Si los divides entre todos los que tienen hipertensión, da **treinta y ocho**. ¿Cuál es el verdadero? Los dos. El primero dice cómo te va con quienes ya entraron. El segundo dice cómo le va al pueblo. La diferencia son las personas que nadie ha encontrado, y para eso está el tercer indicador, la **cobertura**. Allá era de sesenta y tres [9].',
        'En República Dominicana pasó algo parecido. Reportaron más de ochenta de cada cien personas controladas entre las tratadas con el protocolo. Los mismos autores advierten que queda una brecha en la cobertura [10]. **Un porcentaje sin su denominador es media verdad.** Y fíjate en el corte. Con una meta más exigente que 140 sobre 90, esos números bajarían.',
      ],
    },
    {
      titulo: 'Jaque resuelto',
      parrafos: [
        'A los tres días el potasio de Eustaquio está en 5,0. A las dos semanas, en 4,6. No hubo que tocar el losartán.',
        'Con el tablero en orden, la médica miró la presión. Subió el amlodipino y te pidió vigilar los tobillos. Eso queda en la casilla que corresponde: Eustaquio, cada tarde, dos dedos sobre el hueso. En enero marcó 132 sobre 78.',
        'En su perfil escribiste una línea que le va a servir a cualquiera que lo atienda después: «Hidroclorotiazida suspendida por gota. Potasio alto por jarabe que continuó. No reiniciar sin revisar». Escribir así las sospechas y las reacciones es parte del registro que pide la norma [1]. Ojalá alguien lo hubiera hecho con la señora de las uñas amarillas.',
        'Y en la tabla de tu servicio, ese mes, un nombre pasó de una columna a la otra. Es un punto. Los torneos se ganan así.',
        'Él te deja la carpeta de fórmulas, con una hoja nueva encima. La tituló a mano: «Partida contra la presión». Tiene la columna de las blancas, la de las negras y, al margen, un signo de interrogación frente a septiembre.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1, titulo: 'La partida de Eustaquio',
      alt: 'Línea de tiempo: enero hidroclorotiazida, marzo potasio bajo y jarabe, septiembre gota y cambio a losartán sin retirar el jarabe, diciembre potasio de 5,7.',
      hitos: [
        { cuando: 'Enero', titulo: 'Hidroclorotiazida', texto: 'Para la presión. Hace perder potasio.', tono: 'normal' },
        { cuando: 'Marzo', titulo: 'Potasio de 3,1', texto: 'Se agrega el jarabe. Repone lo que se pierde.', tono: 'normal' },
        { cuando: 'Septiembre', titulo: 'Gota', texto: 'Sale el diurético y entra losartán. El jarabe se queda.', tono: 'alto' },
        { cuando: 'Diciembre', titulo: 'Potasio de 5,7', texto: 'El examen lo pidió una tercera persona, que no conocía el resto.', tono: 'alto' },
      ],
      nota: 'Si solo miras diciembre, parece culpa del losartán.',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Los cuatro problemas de una sola bolsa',
      alt: 'Tabla con los problemas de Eustaquio clasificados en necesidad, efectividad, seguridad y uso, con quién resuelve cada uno.',
      columnas: ['Tipo', 'En su caso', 'Prisa', 'Quién resuelve'],
      filas: [
        ['Seguridad', 'Potasio de 5,7', 'Hoy', 'Médica, con tu llamada'],
        ['Necesidad', 'Jarabe que ya no hace falta', 'Hoy', 'Médica'],
        ['Uso (PRUM)', 'Parte la tableta con cuchillo', 'Esta semana', 'Farmacia: entregar la de 50'],
        ['Efectividad', '148 sobre 84', 'Al ordenar el potasio', 'Médica, con las medidas'],
      ],
      nota: 'Un mismo medicamento puede dar dos problemas. El jarabe sobra y además hace daño.',
      fuente: 'Clasificación de la Resolución 1403 de 2007 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'El mismo programa, tres cuentas',
      alt: 'Barras del programa de Cuba en 2021: cobertura 63,2 por ciento, control entre tratados 60,3 y control en la población 38,1.',
      eje: 'De cada cien personas',
      barras: [
        { etiqueta: 'Cobertura', valor: 63.2, rotulo: '63', tono: 'normal' },
        { etiqueta: 'Control entre tratados', valor: 60.3, rotulo: '60', tono: 'bien' },
        { etiqueta: 'Control en toda la población', valor: 38.1, rotulo: '38', tono: 'alerta' },
      ],
      nota: 'Controlado quiere decir menos de 140 sobre 90. La población con hipertensión es un cálculo, no un conteo.',
      fuente: 'Referencia [9].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'Un medicamento sale y otro se queda huérfano',
      texto: 'Cada vez que se suspende algo, pregunta **qué se había agregado por su culpa**. El potasio que acompañaba a la tiazida, el protector del antiinflamatorio, el jarabe de la tos. Lleva la pregunta al equipo ese mismo día.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Un hombre dice que toma alopurinol «desde siempre» y no sabe por qué. ¿Qué haces primero?',
      opciones: [
        { texto: 'Pedirle que lo deje, porque sin motivo conocido sobra', correcta: false, retro: 'Quizá haya una razón que no conoces. Quitarlo sin saber es otra jugada a ciegas, y no te toca.' },
        { texto: 'Buscar cuándo empezó, quién lo formuló y para qué', correcta: true, retro: 'Primero la fila de fechas. Con el motivo claro se decide si sigue, y lo decide el médico.' },
        { texto: 'Anotar «ácido úrico alto», que es para lo que se usa', correcta: false, retro: 'Es probable, pero estarías inventando la historia. Lo que se escribe en el perfil lo creerán otros.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer toma bien su enalapril y le da tos seca. ¿Qué tipo de problema es?',
      opciones: [
        { texto: 'De efectividad, porque el tratamiento no le está sirviendo', correcta: false, retro: 'No hay ningún dato de su presión. El medicamento puede estar funcionando y molestando al mismo tiempo.' },
        { texto: 'De uso, porque algo debe estar haciendo mal al tomarlo', correcta: false, retro: 'Lo toma bien, dice el enunciado. Culpar a la persona es la salida fácil.' },
        { texto: 'De seguridad, porque el medicamento le causa un daño', correcta: true, retro: 'Eso es. Se documenta con fechas y se consulta un cambio a quien formula.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Tu programa pasó de 70 % a 80 % de control entre los registrados. En el mismo año salieron del registro 60 personas que no volvían. ¿Qué piensas?',
      opciones: [
        { texto: 'Que la mejoría puede venir de haberlas borrado del registro', correcta: true, retro: 'Si sacas a quienes no controlas, el porcentaje sube solo. Mira la cobertura y el control en la población.' },
        { texto: 'Que mejoró la atención, porque diez puntos es bastante', correcta: false, retro: 'Puede ser. Con ese dato solo no lo sabes, y sesenta personas perdidas son una mala noticia.' },
        { texto: 'Que el indicador no sirve y conviene dejar de usarlo', correcta: false, retro: 'Sirve, siempre que lo leas junto a los otros dos. Ninguno se basta solo.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Anota la partida de otra persona',
      texto: 'Abre el caso de gota y arma una fila de fechas con cada medicamento y su razón. Busca si alguno se quedó huérfano.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/gota',
    },
    {
      titulo: 'Revisa cuánto sabes de calidad',
      texto: 'Haz el examen de calidad farmacéutica. Presta atención a las preguntas sobre indicadores y registros.',
      boton: 'Ir al examen', ruta: '/examenes/examen-de-calidad-farmaceutica',
    },
  ],
  ejemploResuelto: {
    titulo: 'Las cuentas de un corregimiento',
    enunciado: 'En un corregimiento de Turbo se calcula que 240 adultos tienen hipertensión. El registro tiene 150. De ellos, 96 están por debajo de 140 sobre 90. La coordinadora quiere poner en la cartelera: «Controlamos al 64 %».',
    pasos: [
      { titulo: 'Cobertura', accion: '150 entre 240, por 100: 62,5 %.', porque: 'Más de un tercio de quienes tienen hipertensión no está en la lista.' },
      { titulo: 'Control entre tratados', accion: '96 entre 150, por 100: 64 %.', porque: 'El número de la cartelera es correcto. Habla de los registrados.' },
      { titulo: 'Control en la población', accion: '96 entre 240, por 100: 40 %.', porque: 'Es la cuenta que le importa al corregimiento.' },
      { titulo: 'Convierte el dato en tarea', accion: 'Hay 90 personas por encontrar y 54 registradas sin control.', porque: 'A las primeras se les busca con mediciones. A las segundas, con seguimiento.' },
    ],
    conclusion: 'La cartelera quedó así: «Controlamos a 96 de 240. Ayúdanos a encontrar a los que faltan». Es menos vistosa y mucho más útil.',
  },
  practica: {
    titulo: 'La hilandera de Cucunubá', objetivo: [1, 2, 3],
    enunciado: 'Una mujer de 66 años hila lana en Cucunubá, Cundinamarca. Toma enalapril desde hace dos años. En mayo le dio tos y le formularon un jarabe con codeína. En junio, estreñimiento, y le dieron un laxante. En agosto dejó de ir a controles porque «ya son muchas cosas». Hoy marca 156 sobre 92. Tose todavía.',
    preguntas: [
      'Ordena la fila de fechas y señala la jugada que empezó todo.',
      'Clasifica tres problemas.',
      'Escribe tu propuesta para el médico. ¿Qué va de primero?',
    ],
    pistas: [
      'Cada medicamento nuevo apareció para tapar algo.',
      'Hay al menos uno de seguridad y uno de necesidad.',
      'No hay peligro inmediato, pero sí una causa que arrastra a las demás.',
    ],
    solucion: [
      'Enalapril, tos, codeína, estreñimiento, laxante, abandono. La jugada está en mayo, cuando nadie relacionó la tos con el enalapril.',
      'Seguridad: tos por enalapril. Necesidad: codeína y laxante que sobran si se arregla la causa. Efectividad: 156 sobre 92. Hay que preguntar si todavía toma el enalapril; si lo dejó, el problema cambia de nombre.',
      'Podría decir: «Tos desde mayo, con enalapril. Se trató con codeína, que le causó estreñimiento. Presión de 156 sobre 92. ¿Conviene cambiar de familia? Si se cambia, propongo revisar si la codeína y el laxante siguen haciendo falta. La cito en dos semanas».',
      'Ella no deja nada por su cuenta mientras tanto. Y se le explica que son menos cosas las que va a tomar, que fue la razón por la que se fue.',
    ],
  },
  caso: {
    titulo: 'La alumna del profesor', objetivo: [3, 2],
    contexto: 'Eustaquio te trae a una exalumna de 58 años. En el hospital le suspendieron la espironolactona por un potasio de 6,1. Eso fue hace seis días. Hoy viene a reclamar su fórmula de siempre, renovada en otra consulta, y en la lista está otra vez la espironolactona. Se siente bien.',
    pregunta: '¿Qué haces con la espironolactona?',
    opciones: [
      { texto: 'La entregas, porque la fórmula es más reciente que el hospital', correcta: false, retro: 'Más reciente no quiere decir más informada. Quien renovó quizá no supo lo del potasio.' },
      { texto: 'No la entregas todavía y llamas con el dato del hospital', correcta: true, retro: 'Eso. Es un posible error y se consulta. Preguntas también si ya se repitió el potasio, y la sospecha queda en su perfil.' },
      { texto: 'La entregas con la recomendación de tomar solo la mitad', correcta: false, retro: 'Cambiarías la dosis por tu cuenta, con un medicamento que casi la manda a cuidados intensivos.' },
    ],
  },
  errores: [
    { error: 'Culpar al último medicamento que entró.', correccion: 'Pon todo en una fila de fechas. Muchas veces el problema está en algo que debió salir [7].' },
    { error: 'Anotar «mala adherencia» como si fuera un diagnóstico.', correccion: 'Busca la causa. Si la caja no llegó o la instrucción no se entendía, es un PRUM, y se puede prevenir [1].' },
    { error: 'Dar por cerrado un problema porque el médico aceptó la propuesta.', correccion: 'Se cierra cuando el resultado cambia. En el programa colombiano se resolvió cerca de un tercio [5].' },
    { error: 'Mostrar solo el control entre tratados.', correccion: 'Agrega la cobertura y el control en toda la población. En Cuba la diferencia fue de 60 a 38 [9].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tres datos acompañan a cada medicamento en la fila de fechas?', respuesta: 'Cuándo empezó, por qué y cuándo se suspendió o cambió. Si hay un examen de esos días, también va.' },
    { objetivo: 2, pregunta: 'Diferencia un PRM de un PRUM con el caso de Eustaquio.', respuesta: 'El potasio en 5,7 es un PRM, porque le pasa a él. Que le hayan entregado tabletas de otra concentración es un PRUM, porque es la falla del camino.' },
    { objetivo: 3, pregunta: '¿Qué cuatro casillas lleva una propuesta?', respuesta: 'El problema, lo que se propuso, quién responde y qué día se vuelve a mirar.' },
    { objetivo: 4, pregunta: 'Hay 500 personas con hipertensión, 300 registradas y 180 controladas. Calcula los tres indicadores.', respuesta: 'Cobertura de 60 %, control entre tratados de 60 % y control en la población de 36 %.' },
    { objetivo: 4, pregunta: '¿Qué te dice que el control entre tratados suba y el de la población no?', respuesta: 'Que mejoras con quienes ya tienes y no estás encontrando a los demás. Pudo también que salieran personas del registro.' },
  ],
  resumen: [
    'Una fila de fechas con sus razones muestra lo que una sola fórmula esconde.',
    'PRM: necesidad, efectividad o seguridad. PRUM: la grieta por donde entró.',
    'Primero lo que hace daño hoy. Tú propones y quien formula decide.',
    'Un problema se cierra cuando cambia el resultado.',
    'Pregunta siempre por el denominador: controlados, ¿de cuántos?',
  ],
  referencias: [res1403, decreto780, unas, vietnam, valladales, pancreatitis, awdishu, campbell, cuba, rdominicana],
  keywords: ['seguimiento farmacoterapéutico', 'PRM', 'PRUM', 'problemas relacionados con medicamentos', 'perfil farmacoterapéutico', 'indicadores de hipertensión', 'HEARTS', 'control de la presión arterial', 'cobertura', 'potasio alto por losartán'],
};
