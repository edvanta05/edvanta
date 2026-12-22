/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o partes citadas: Craciun 2026 (perfil de bajo riesgo, inicio en
 *     paralelo, dosis, resincronización) y Sharma 2022 (insuficiencia cardíaca de
 *     novo, cortes para actuar). MICHOS (potasio para empezar) y BEAVERS (plazos).
 *   Solo el resumen: STRONG-HF y TRED-HF.
 *
 * NO se pudieron abrir la guía ESC de 2026 ni las fichas técnicas.
 *
 * Caso construido para la clase: Norberto no es una persona real. Sus datos se
 * eligieron para que quepa el inicio en paralelo a dosis bajas. El orden que se
 * propone es uno posible: ningún ensayo ha mostrado que un orden sea mejor
 * (Sharma 2022). La subida de dosis paso a paso es de la unidad 3.
 *
 * Diferencia entre fuentes: Sharma propone empezar bisoprolol con 2,5 mg y dejar el
 * iSGLT2 para la segunda visita; Craciun, 1,25 mg y las cuatro en paralelo si el
 * perfil es de bajo riesgo. Se sigue a Craciun y se dice.
 *
 * Cálculos propios: creatinina de 1,2 a 1,4 = 17 % más. Filtración de 70 calculada
 * con la ecuación CKD-EPI 2021 para un hombre de 58 años con creatinina de 1,2.
 */
import { BEAVERS, CRACIUN, MICHOS, SHARMA, STRONG, TRED } from './fuentes.mjs';

export default {
  titulo: 'Caso: hombre de 58 años en Medellín con FEVI reducida de novo — plan de inicio de la terapia fundamental',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Hoy no hay tema nuevo. Hay un hombre, una bolsa de papel y una fórmula incompleta. Ya conoces las cuatro familias. Ahora vas a decidir qué falta, qué se puede empezar, qué se mide y a quién se llama, con todo el desorden que trae la vida real.' },
  objetivo: 'El objetivo de esta clase es que armes, paso a paso, una propuesta de inicio de la terapia fundamental para una persona recién diagnosticada, y que sepas presentársela a su médico con datos.',
  gancho: {
    titulo: 'Control en tres meses',
    texto: 'Norberto abre puertas ajenas hace treinta y cinco años. Tiene cincuenta y ocho y una cerrajería en Manrique, en Medellín. El martes salió del hospital, donde estuvo cinco días sin saber por qué se ahogaba. Hoy es viernes y pone la fórmula en tu mostrador: furosemida, enalapril y una línea final, «control por cardiología en tres meses». Con el papel viene el ecocardiograma. La fracción de eyección es de veintiocho por ciento. «A mí me dijeron que el corazón me quedó grande», cuenta, y se ríe sin ganas. «Yo pensé que eso era un piropo».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/grupo-de-apoyo-en-el-celular.webp', ancho: 998, alto: 998,
      alt: 'Un hombre de mediana edad mira su celular en un balcón de Medellín, con un pastillero y un tensiómetro sobre la mesa.',
      pie: 'Los primeros días en casa son los más solos. Un tensiómetro, un cuaderno y un número al cual llamar cambian mucho lo que pasa antes del primer control.',
    },
    {
      tipo: 'revista', despuesDe: 1,
      src: '/img/clases/corazon-dilatado-por-alcohol-en-ecocardiografia.webp', ancho: 710, alto: 1096,
      credito: { fuente: 'Kundnani NR, Di Luca F, Meche V, et al. Int J Mol Sci. 2025;26(9):4181, figura 3', url: 'https://doi.org/10.3390/ijms26094181', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos ecocardiografías del ventrículo izquierdo muy agrandado, con su contorno marcado y una fracción de eyección de 35 %.',
      pie: 'El corazón de otra persona, con daño causado por el alcohol. El ventrículo recibe 233 mililitros y le quedan 152 después de cada latido: expulsa apenas 35 %. Con tratamiento completo y sin alcohol, el corazón se hizo más pequeño y bombeó mejor. No siempre pasa, pero a veces pasa.',
    },
    {
      tipo: 'revista', despuesDe: 2,
      src: '/img/clases/bloqueo-de-rama-izquierda-en-electrocardiograma.webp', ancho: 800, alto: 392,
      credito: { fuente: 'Peng ML, Fu Y, Zhang Y, et al. Medicine (Baltimore). 2022;101(27):e29330, figura 1', url: 'https://doi.org/10.1097/MD.0000000000029330', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Electrocardiograma con complejos anchos y marcas que señalan un ancho de 140 milisegundos.',
      pie: 'Bloqueo de rama izquierda en un hombre de treinta y ocho años con insuficiencia cardíaca recién descubierta. La señal eléctrica llega tarde a un lado del corazón y los dos lados se contraen a destiempo. En él se corrigió dos meses después de empezar el tratamiento. Es un solo caso: sirve para tener paciencia, no para prometer.',
    },
  ],
  activacion: [
    { pregunta: 'Mira la fórmula: furosemida y enalapril. ¿Cuántas de las cuatro familias tiene Norberto?', respuesta: 'Una: el enalapril. La furosemida alivia, pero no cuenta. Le faltan el betabloqueador, el antagonista de la aldosterona y el iSGLT2.' },
    { pregunta: '¿Qué números pedirías antes de llamar a su médico?', respuesta: 'Presión, pulso, potasio, creatinina con filtración, y el peso. Y una pregunta sin número: si sigue hinchado o ahogado.' },
  ],
  objetivos: [
    'Reconocer qué familias faltan en una fórmula de egreso y qué datos se necesitan para completarlas.',
    'Verificar con presión, pulso, potasio, filtración y congestión qué se puede empezar hoy.',
    'Armar una propuesta de inicio con dosis, controles y señales de alarma, y comunicarla al médico.',
    'Explicar a la persona qué se espera en los primeros meses y por qué no se suspende al mejorar.',
  ],
  conceptos: [
    { icono: 'Flag', termino: 'De novo', definicion: 'Insuficiencia cardíaca que se diagnostica por primera vez. No quiere decir que el daño haya empezado ayer.' },
    { icono: 'Shuffle', termino: 'Inicio en paralelo', definicion: 'Empezar varias familias a dosis bajas en pocos días, en lugar de terminar de subir una antes de comenzar la otra [1].' },
    { icono: 'Zap', termino: 'Bloqueo de rama izquierda', definicion: 'Retraso de la señal eléctrica en el lado izquierdo del corazón. Si es muy ancho y la fracción sigue baja, puede necesitar un marcapasos especial [1].' },
    { icono: 'ClipboardList', termino: 'Conciliación', definicion: 'Comparar todo lo que la persona toma de verdad con lo que está formulado, incluido lo que compra sin fórmula.' },
  ],
  mapa: {
    centro: 'Plan de Norberto',
    ramas: [
      { titulo: 'Qué tiene', icono: 'FileText', nodos: ['Furosemida', 'Enalapril'] },
      { titulo: 'Qué falta', icono: 'Puzzle', nodos: ['Betabloqueador', 'Antagonista de aldosterona', 'iSGLT2'] },
      { titulo: 'Qué lo permite', icono: 'Gauge', nodos: ['Presión 118 sobre 74', 'Pulso 84', 'Potasio 4,4', 'Filtración 70'] },
      { titulo: 'Qué estorba', icono: 'XCircle', nodos: ['Descongestionante', 'Alcohol'] },
      { titulo: 'Cuándo se mide', icono: 'CalendarClock', nodos: ['1 semana', '2 semanas', 'Cada cambio'] },
      { titulo: 'Qué queda pendiente', icono: 'Search', nodos: ['La causa', 'Repetir el eco', 'El bloqueo de rama'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que hay en la bolsa y lo que no',
      parrafos: [
        'Le pides que vacíe la bolsa. Sale la furosemida de cuarenta. Sale el enalapril de cinco, para tomar cada doce horas. Y salen dos cosas que no están en la fórmula: unos sobres para la gripa, con un descongestionante, y una botellita plana de aguardiente. «Esa no es de hoy», aclara.',
        'Los sobres no deberían volver a la casa. Los descongestionantes aprietan los vasos y aceleran el corazón, y una revisión de 2026 los pone en la lista de lo que hay que buscar en cada persona con esta enfermedad [1]. Le recomiendas suero fisiológico para la nariz. Nadie le había dicho nada, porque nadie le había preguntado.',
        'Del aguardiente se habla distinto, sin sermón. «¿Cuánto en un fin de semana?». Media botella el viernes, y otra media el sábado. Desde los treinta años. El alcohol puede debilitar el músculo del corazón. El hospital dejó anotado que las arterias coronarias están limpias, así que esa posibilidad sube en la lista.',
        'No te toca a ti decir cuál es la causa. Te toca que el dato llegue a quien la está buscando. **Quitar el tóxico es necesario, pero no reemplaza el tratamiento** [1].',
      ],
    },
    {
      titulo: 'Cinco pines',
      parrafos: [
        'Norberto te explica su oficio mientras le tomas la presión. «Una cerradura de cinco pines no abre con cuatro. Usted puede tener la llave casi buena, y nada. Todos tienen que subir». Te sirve. Para empezar las familias que faltan, también hay que mirar cinco cosas.',
        'La primera es si está congestionado. No tiene edema, duerme acostado y pesa lo mismo que el martes. La segunda es la presión: ciento dieciocho sobre setenta y cuatro, y no se marea al pararse. La tercera es el pulso: ochenta y cuatro, regular. La cuarta y la quinta vienen en el examen del hospital. Potasio de 4,4 y creatinina de 1,2, que en él equivale a una filtración cercana a setenta.',
        'Ahora compáralo. Los autores de 2026 describen un perfil de menor riesgo: sistólica de cien o más sin mareo, pulso de sesenta o más, potasio menor de 5, filtración mayor de treinta y alguien que pueda hacerle seguimiento. A quien lo cumple **casi siempre se le pueden empezar las cuatro familias en paralelo, a dosis bajas** [1].',
        'Los cinco pines suben. Lo que no sube es la última condición. «Control en tres meses» no es seguimiento.',
      ],
    },
    {
      titulo: 'Tres maneras de equivocarse',
      parrafos: [
        'Antes de proponer algo, mira los caminos que la gente toma por costumbre.',
        'El primero es esperar. «Que se estabilice y en el control vemos». Suena prudente. Pero un ensayo comparó ese cuidado habitual con un inicio rápido y bien vigilado después del hospital. Con el rápido, **ocho personas menos de cada cien** murieron o reingresaron en seis meses [3].',
        'El segundo es ir en fila. Primero el enalapril hasta el tope, luego el betabloqueador hasta el tope, y así. A ese paso, la cuarta familia llega casi al año. Y nadie ha mostrado que un orden sea mejor que otro [4].',
        'El tercero es el contrario: entregarle todo hoy, sin fecha de laboratorio. Rápido no quiere decir a ciegas. En ese mismo ensayo hubo más efectos adversos con el plan rápido, aunque los graves fueron parecidos [3]. Se detectaron a tiempo porque había citas.',
        'Entonces no se trata de correr ni de esperar. Se trata de que cada medicamento nuevo salga de la farmacia con la fecha de su control escrita.',
      ],
    },
    {
      titulo: 'La hoja que le mandas al cardiólogo',
      parrafos: [
        'Escribes una sola página. Más larga, nadie la termina.',
        'Primero van los cinco datos, con fecha. Luego, lo que ya tiene: enalapril de cinco cada doce horas, tolerado. Y tres preguntas concretas. ¿Se puede agregar un betabloqueador con evidencia, por ejemplo bisoprolol de 1,25 al día, ya que no está congestionado? ¿Se puede agregar espironolactona en dosis baja, con potasio en una semana? ¿Y un iSGLT2 de diez miligramos, que no necesita escalera [1]?',
        'Falta el sacubitrilo con valsartán. Es el preferido cuando se puede. Pero Norberto ya toma enalapril, y su autorización tarda. Lo anotas como cuarta pregunta, con la advertencia de siempre: **entre la última tableta de enalapril y la primera de ese medicamento deben pasar treinta y seis horas** [1]. Mientras llega, el enalapril no se suspende.',
        'Al final pones lo que encontraste en la bolsa: el descongestionante, que ya no usará, y el alcohol. Y una frase que casi nadie escribe: «Puedo tomarle presión, pulso y peso cada semana en la farmacia y enviarle los datos».',
        'La hoja no le dice qué hacer. Le ahorra media hora de trabajo, y por eso la va a leer.',
      ],
    },
    {
      titulo: 'Lo que se le dice a Norberto',
      parrafos: [
        'El cardiólogo contesta esa tarde. Acepta las tres, y adelanta la cita: lo ve en dos semanas. Norberto mira las cajas nuevas. «¿Todo eso para uno solo?».',
        'Le hablas en su idioma. Son cuatro llaves para cuatro cerraduras distintas. Ninguna abre la de al lado. Y le cuentas qué va a notar: puede orinar más, puede cansarse un poco al comienzo, puede sentirse flojo si se para de golpe. Eso se anota y se cuenta.',
        'Después le dices qué no se espera. Desmayo, labios o lengua hinchados, ahogo al acostarse. Con cualquiera de esas no se llama a la farmacia. **Se va a urgencias.** Un pulso por debajo de cincuenta o un aumento rápido de peso se avisan el mismo día.',
        'Y la pregunta que siempre llega: «¿Hasta cuándo?». El corazón se puede recuperar, sobre todo si se le quita lo que lo daña. Pero cuando a personas ya recuperadas se les retiró el tratamiento, a cuarenta y cuatro de cada cien les volvió la enfermedad en seis meses. A las que siguieron tomándolo, a ninguna [6]. Mejorar no es la señal para dejarlo. Es la señal de que está sirviendo.',
        'Queda un tema abierto, el bloqueo de rama. Norberto lo tiene, con un ancho de ciento cuarenta y cuatro milisegundos. No se decide hoy. Primero se le da tiempo al tratamiento, se repite el ecocardiograma y, si la fracción sigue en treinta y cinco o menos, el cardiólogo evalúa un marcapasos que sincronice los dos lados. Sirve más cuando el ancho pasa de ciento cincuenta [1].',
      ],
    },
    {
      titulo: 'Viernes, otra vez',
      parrafos: [
        'Al octavo día vuelve con el examen. El potasio pasó de 4,4 a 4,8. La creatinina, de 1,2 a 1,4. Es un aumento de diecisiete por ciento, por debajo del treinta que obligaría a revisar el plan [4]. La presión está en ciento ocho sobre sesenta y ocho, sin mareo. El pulso, en setenta y uno. Se lo mandas al cardiólogo en dos líneas.',
        'A las dos semanas él sube el bisoprolol y baja la furosemida a la mitad, porque Norberto sigue seco. En la quinta semana llega el sacubitrilo con valsartán. Deja el enalapril un domingo por la noche y toma la primera tableta el martes por la mañana. Contó las treinta y seis horas en el almanaque de la cerrajería.',
        'A los cuatro meses le repiten el ecocardiograma. La fracción de eyección está en treinta y nueve. No es normal todavía. El corazón se ve más pequeño.',
        'Llega un viernes a contártelo. Lleva dieciséis semanas sin aguardiente, y las tiene contadas en la pared del taller. «Se me achicó el corazón», dice. «Y esta vez sí es un piropo».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Los cinco datos de Norberto frente a cada familia',
      alt: 'Con los datos de Norberto no hay ningún impedimento para el betabloqueador, la espironolactona ni el inhibidor de SGLT2.',
      columnas: ['Dato de hoy', 'Lo que se busca', 'A quién frena si falla'],
      filas: [
        ['Sin edema ni ahogo', 'Que esté descongestionado', 'Al betabloqueador'],
        ['Presión 118 sobre 74, sin mareo', 'Sistólica de 100 o más', 'Sobre todo al ARNI y al IECA'],
        ['Pulso 84', '60 o más', 'Al betabloqueador'],
        ['Potasio 4,4', 'Menor de 5,0', 'Al antagonista de la aldosterona'],
        ['Filtración 70', 'Mayor de 30 [2]', 'Al antagonista de la aldosterona'],
      ],
      nota: 'Es un perfil práctico, no un puntaje validado. No cumplir un dato frena una familia, no las cuatro.',
      fuente: 'referencias 1 y 2.',
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: 'Una fórmula de egreso con familias que faltan',
      alt: 'Primero se descarta una urgencia, después se busca una razón escrita para la ausencia y por último se envía la propuesta con datos.',
      preguntas: [
        { pregunta: '¿Hay ahogo en reposo, desmayo o hinchazón que aumenta?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias. El plan se arma después.', tono: 'alto' },
          { cuando: 'No', hacer: 'Cuenta las familias.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿La historia explica por qué falta cada una?', respuestas: [
          { cuando: 'Sí, hay contraindicación', hacer: 'Respétala y anótala en tu registro.', tono: 'normal' },
          { cuando: 'No, o dice «después»', hacer: 'Reúne los cinco datos.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Tienes presión, pulso, potasio, filtración y estado de congestión?', respuestas: [
          { cuando: 'Sí', hacer: 'Envía la propuesta al médico hoy, en una página.', tono: 'bien', sigue: true },
          { cuando: 'Faltan exámenes', hacer: 'Pide que los ordenen esta semana. No esperes al control.', tono: 'alerta' },
        ] },
        { pregunta: '¿Quedó escrita la fecha del primer laboratorio?', respuestas: [
          { cuando: 'Sí', hacer: 'Entrega, explica las alarmas y agenda la toma de presión.', tono: 'bien' },
          { cuando: 'No', hacer: 'No cierres la entrega sin ella.', tono: 'alto' },
        ] },
      ],
      fuente: 'elaborado con las referencias 1 y 4.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'Un plan posible para Norberto',
      alt: 'Las tres familias que faltan se empiezan con dosis bajas, el laboratorio se hace a la semana y la cita médica a las dos semanas.',
      hitos: [
        { cuando: 'Hoy', titulo: 'Se completan las familias', texto: 'Sigue enalapril 5 mg cada 12 horas. Entran bisoprolol 1,25 mg, espironolactona 12,5 mg y un iSGLT2 de 10 mg al día, si el cardiólogo lo ordena [1].', tono: 'bien' },
        { cuando: 'Semana 1', titulo: 'Laboratorio', texto: 'Potasio y creatinina [5]. Presión, pulso y peso en la farmacia.', tono: 'alerta' },
        { cuando: 'Semana 2', titulo: 'Cita médica', texto: 'Se decide qué dosis sube y si sobra furosemida.', tono: 'normal' },
        { cuando: 'Cuando se autorice', titulo: 'Cambio a ARNI', texto: 'Suspender enalapril, esperar 36 horas y empezar.', tono: 'alerta' },
        { cuando: 'Después de unos meses', titulo: 'Nuevo ecocardiograma', texto: 'Con el tratamiento completo se decide si necesita un dispositivo.', tono: 'normal' },
      ],
      nota: 'Es un ejemplo, no un protocolo. Otra revisión deja el iSGLT2 para la segunda visita. El orden lo define el médico según lo que más pese en cada persona.',
      fuente: 'referencias 1, 4 y 5.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: '«Ahora no» no es «nunca»',
      texto: 'Si una familia no se puede empezar hoy, escribe por qué y qué tendría que cambiar. Un medicamento que se aplaza sin fecha se olvida.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Imagina que Norberto tuviera el potasio en 5,3 y todo lo demás igual. ¿Qué cambia en tu propuesta?',
      opciones: [
        { texto: 'Nada se puede empezar hasta que el potasio vuelva a estar en 4,4.', correcta: false, retro: 'El potasio frena una familia, no las cuatro. El betabloqueador y el iSGLT2 no dependen de él [1].' },
        { texto: 'Se aplaza la espironolactona y se busca por qué subió el potasio.', correcta: true, retro: 'Correcto. Se piden menos de 5,0 para empezarla. Buscas sal de potasio, antiinflamatorios o suplementos, y repites el examen. Las otras dos pueden seguir.' },
        { texto: 'Se suspende la furosemida, que es la que hace subir el potasio.', correcta: false, retro: 'Es al revés: la furosemida elimina potasio.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'A los ocho meses, la fracción de eyección de Norberto llega a 52 %. Pregunta si ya puede dejar «esas cuatro». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que sí, porque una fracción normal significa que el corazón ya sanó.', correcta: false, retro: 'El corazón mejoró con tratamiento. Al retirarlo, a casi la mitad de las personas recuperadas les volvió la enfermedad [6].' },
        { texto: 'Que puede dejar dos y seguir con las dos que menos le molesten.', correcta: false, retro: 'No hay una manera probada de escoger cuáles quitar. Si alguna le molesta, se resuelve esa molestia con el médico.' },
        { texto: 'Que siga con ellas, porque esa mejoría se sostiene con el tratamiento.', correcta: true, retro: 'Eso es. En el ensayo que lo probó, nadie recayó en seis meses mientras siguió tomándolo. La furosemida sí puede bajar o quitarse, si no hay congestión.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Practica con otra persona', texto: 'Resuelve los casos de insuficiencia cardíaca y cuenta las familias antes de leer las opciones.', boton: 'Resolver casos', ruta: '/casos-clinicos/insuficiencia-cardiaca' },
    { titulo: 'Cierra la unidad', texto: 'Presenta el examen de insuficiencia cardíaca y anota cuál de las cuatro familias te costó más.', boton: 'Empezar el examen', ruta: '/examenes/examen-de-insuficiencia-cardiaca' },
  ],
  ejemploResuelto: {
    titulo: 'El mismo hombre, con noventa y seis de presión',
    enunciado: 'Cambia un solo dato. Norberto tiene presión de 96 sobre 60, sin mareo, con pulso de 88. No está congestionado y sigue con furosemida 40 mg al día. Además toma tamsulosina para la próstata. Potasio y filtración son los mismos. ¿Se queda sin las familias que faltan?',
    pasos: [
      { titulo: 'Pregunta si le hace daño', accion: 'No se marea, no se ha caído y trabaja de pie.', porque: 'Una presión baja sin síntomas no impide por sí sola el tratamiento [1].' },
      { titulo: 'Quita lo que baja la presión sin proteger', accion: 'Señalas la tamsulosina y la furosemida para que el médico las revise.', porque: 'Está seco, así que quizá le sobre diurético. Y la tamsulosina también abre los vasos. Primero se ajusta lo que no trata el corazón.' },
      { titulo: 'Escoge las que casi no bajan la presión', accion: 'Propones empezar por el iSGLT2 y la espironolactona.', porque: 'Las dos tienen poco efecto sobre la presión y suelen poderse empezar temprano [1].' },
      { titulo: 'Usa el pulso a favor', accion: 'Con 88 latidos, propones además bisoprolol 1,25 mg.', porque: 'Cuando el pulso está alto, un betabloqueador en dosis baja tiene espacio [1].' },
      { titulo: 'Deja para después lo que más la baja', accion: 'El cambio a sacubitrilo con valsartán espera a que la presión lo permita.', porque: 'Es la familia que más depende de ese número. Queda escrita como «ahora no», con fecha para revisarla.' },
    ],
    conclusion: 'Con presión baja sin síntomas, el orden cambia y la meta no. Tres familias caben pronto, y la cuarta sigue en dosis baja mientras tanto.',
  },
  practica: {
    titulo: 'Ahora es tu fórmula',
    objetivo: [1, 3],
    enunciado: 'Una mujer de sesenta y seis años salió del hospital hace una semana con fracción de eyección de 31 %. Trae sacubitrilo con valsartán 24/26 mg cada 12 horas, furosemida y empagliflozina 10 mg. Presión de 112 sobre 70, pulso de 54, potasio de 4,6 y filtración de 44. No tiene edema. Usa gotas de timolol para el glaucoma.',
    preguntas: ['¿Qué familias faltan?', '¿Cuál propones primero y con qué cuidado?', '¿Qué haces antes de proponer la otra?'],
    pistas: ['Cuenta cuatro, sin incluir la furosemida.', 'Compara cada familia que falta con el pulso, el potasio y la filtración.', 'Uno de los medicamentos de la bolsa no se traga.'],
    solucion: [
      'Faltan el betabloqueador y el antagonista de la aldosterona.',
      'El antagonista de la aldosterona. El potasio y la filtración lo permiten, pero con 44 se empieza con dosis baja, como espironolactona 12,5 mg, y potasio en una semana [2].',
      'Con pulso de 54 no es momento de empezar el betabloqueador. El timolol de las gotas puede estar bajándolo. Se le pregunta al oftalmólogo por otra opción y se mide de nuevo.',
      'Escribes las dos propuestas en una página, con «ahora no» para el betabloqueador y la condición para retomarlo: pulso de 60 o más sin timolol.',
    ],
  },
  caso: {
    titulo: 'Sábado, seis de la tarde',
    objetivo: [3, 4],
    contexto: 'En la tercera semana, la esposa de Norberto llama. Él comió algo dañado y lleva desde anoche con vómito y diarrea. Está pálido, se marea al sentarse y casi no orina. Ya se tomó hoy todas las tabletas: enalapril, bisoprolol, espironolactona, dapagliflozina y furosemida. Ella pregunta si le da suero y lo deja dormir.',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que lo lleve a urgencias ahora, con la lista de lo que toma y sin darle más dosis.', correcta: true, retro: 'Correcto. Está deshidratado y toma varios medicamentos que en ese estado bajan la presión, afectan el riñón y suben el potasio. Con la dapagliflozina también hay que descartar cetoacidosis. Al recuperarse se retoman, con fecha y orden médica.' },
      { texto: 'Que le dé suero casero y lo deje descansar, y que el lunes llame al cardiólogo.', correcta: false, retro: 'Hasta el lunes el riñón puede fallar y el potasio subir. Mareo al sentarse y poca orina ya son señales de alarma.' },
      { texto: 'Que le suspenda todo desde hoy y no lo vuelva a tomar, porque le cayó mal al cuerpo.', correcta: false, retro: 'La pausa es temporal. Suspender para siempre le quitaría lo que está protegiendo su corazón. Y hoy, además, necesita atención.' },
      { texto: 'Que le quite solo la furosemida, que es el diurético, y siga con lo demás.', correcta: false, retro: 'La furosemida lo seca más, es cierto. Pero la espironolactona, el enalapril y la dapagliflozina también pesan cuando hay deshidratación. Con esos síntomas no se arregla por teléfono.' },
    ],
  },
  errores: [
    { error: 'Creer que una fórmula de egreso ya está completa porque viene del hospital.', correccion: 'Cuenta las cuatro familias. Si falta una sin explicación escrita, pregunta esta semana.' },
    { error: 'Esperar a llegar al tope de una familia para empezar la otra.', correccion: 'Con un perfil de menor riesgo se empiezan en paralelo, a dosis bajas [1].' },
    { error: 'Frenarlas todas porque un número no da.', correccion: 'Cada número frena a su familia. Un potasio alto no impide el iSGLT2, y un pulso lento no impide la espironolactona.' },
    { error: 'Entregar medicamentos nuevos sin fecha de laboratorio.', correccion: 'Potasio y creatinina a la semana [5], y cita médica pronto. Sin control, la rapidez se vuelve peligro.' },
    { error: 'Dejar el tratamiento cuando el ecocardiograma mejora.', correccion: 'La mejoría se sostiene con él. Al retirarlo, 44 de cada 100 recayeron en seis meses [6].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Una fórmula trae furosemida, losartán y carvedilol. ¿Qué falta y qué preguntas?', respuesta: 'Faltan el antagonista de la aldosterona y el iSGLT2. Además preguntas por qué recibe un ARA-II y no un ARNI o un IECA.' },
    { objetivo: 2, pregunta: 'Nombra los cinco datos que miras antes de proponer.', respuesta: 'Congestión, presión con o sin mareo, pulso, potasio y filtración. Y que alguien pueda hacerle seguimiento.' },
    { objetivo: 3, pregunta: '¿Qué debe llevar la página que le envías al médico?', respuesta: 'Los datos con fecha, lo que ya toma y tolera, preguntas concretas por familia, lo que encontraste sin fórmula y la fecha propuesta del laboratorio.' },
    { objetivo: 3, pregunta: 'La creatinina pasó de 1,2 a 1,4 en una semana. ¿Qué haces?', respuesta: 'Subió 17 %, menos de 30 %. Si el potasio está bien y no hay mareo, se informa y se continúa con el siguiente control.' },
    { objetivo: 4, pregunta: '¿Qué le dices a quien quiere parar porque ya se siente bien?', respuesta: 'Que se siente bien porque el tratamiento está actuando. Al retirarlo en personas recuperadas, casi la mitad recayó en seis meses.' },
  ],
  resumen: [
    'Cuenta las cuatro familias en cada fórmula de egreso. La furosemida no es una de ellas.',
    'Congestión, presión, pulso, potasio y filtración: cada dato abre o frena a su familia.',
    'Con perfil de menor riesgo se empiezan en paralelo, a dosis bajas [1].',
    'Ningún medicamento nuevo sale sin fecha de laboratorio ni señales de alarma.',
    'La mejoría no es motivo para suspender. Lo que se aplaza lleva fecha.',
  ],
  referencias: [CRACIUN, MICHOS, STRONG, SHARMA, BEAVERS, TRED],
  keywords: ['caso clínico insuficiencia cardíaca', 'FEVI reducida de novo', 'terapia fundamental', 'inicio en paralelo', 'conciliación de medicamentos', 'fórmula de egreso', 'STRONG-HF', 'bloqueo de rama izquierda', 'miocardiopatía por alcohol'],
};
