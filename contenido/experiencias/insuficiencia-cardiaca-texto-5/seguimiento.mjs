/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Savarese 2025 (consenso europeo sobre
 *     adherencia), Stolfo 2025 (polifarmacia), Craciun 2026, Wang, Sheikh-Taha y el
 *     caso de Morris 2026 (imagen).
 *   Solo el resumen: PHARM-CHF, Farzanehrad, Unlu y Neu.
 *
 * Cálculos propios: 90 días entregados en 120: 75 %. Furosemida, 4 de 7 días: 57 %.
 * Práctica: 150 de 180 días: 83 %.
 *
 * No se halló un ensayo que diga qué hora del día es mejor para la furosemida en
 * esta situación: moverla de hora se presenta como un acuerdo con quien formula.
 * Tobías, sus fechas y sus médicos son ficticios.
 */
import { CRACIUN, FARZANEHRAD, MORRIS, NEU, PHARMCHF, SAVARESE, SHEIKHTAHA, STOLFO, UNLU, WANG } from './fuentes.mjs';

export default {
  titulo: 'Seguimiento farmacoterapéutico del paciente con IC: parámetros, adherencia, polifarmacia y continuidad',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Una entrega dura cinco minutos. Un tratamiento dura años. Entre una cosa y otra queda un espacio donde se pierden las tabletas, las citas y las respuestas. Hoy vas a trabajar en ese espacio, y casi todo lo que necesitas es una libreta y una buena pregunta.' },
  objetivo: 'El objetivo de esta clase es que puedas seguir a una persona con insuficiencia cardíaca durante meses: saber qué medirle, descubrir por qué no toma algo, revisar si le sobra o le falta un medicamento y evitar que se quede sin tratamiento.',
  gancho: {
    titulo: 'El fotógrafo del caballito',
    texto: 'La pantalla dice que Tobías reclamó tres veces en los últimos cuatro meses. Deberían ser cuatro. Tobías tiene sesenta y nueve años y toma fotos en el parque de Ocaña, con una cámara vieja y un caballito de madera. Ha estado dos veces en urgencias este semestre por ahogo. En la historia, después de cada una, alguien escribió lo mismo: «Paciente refiere buena adherencia». Hoy está de pie frente a ti, con la cámara al cuello. «¿Se toma todo?», le preguntas. «Todo», responde, sin parpadear. Y tú tienes esa pantalla.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Una farmacéutica les muestra a cuatro personas un pastillero semanal alrededor de una mesa.',
      pie: 'Un pastillero ayuda a quien olvida. A quien tiene otra razón para no tomarlas, le organiza las tabletas que no se va a tomar.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/pastillero-electronico-con-aviso-de-luz.webp', ancho: 671, alto: 532,
      credito: { fuente: 'Karagiannis D, Mitsis K, Nikita KS. Sensors (Basel). 2022;22(15):5818, figura 2', url: 'https://doi.org/10.3390/s22155818', licencia: 'CC BY 4.0', cambios: 'Recorte de la figura original.' },
      alt: 'Prototipo de pastillero electrónico con compartimentos, luces, una pantalla pequeña, botones y una cámara, con rótulos en inglés.',
      pie: 'Un pastillero experimental. Se enciende una luz en el compartimento que toca, y hay un botón para confirmar la toma. Lo probaron catorce personas, y no eran pacientes con falla cardíaca. Avisa cuándo. No pregunta por qué no.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/ampolla-de-edema-por-quedarse-sin-medicamentos.webp', ancho: 770, alto: 1021,
      credito: { fuente: 'Morris J, Sommer M, Braun F, et al. J Educ Teach Emerg Med. 2026;11(1):V6–8, figura 1', url: 'https://doi.org/10.5070/M5.52206', licencia: 'CC BY 4.0' },
      alt: 'Pierna hinchada con una ampolla grande, tensa y de contenido claro sobre la espinilla.',
      pie: 'Una mujer de setenta y cinco años con falla cardíaca. Se le acabaron los medicamentos en la casa, entre ellos la furosemida. A los dos días de hinchazón, el líquido levantó la piel y formó una ampolla de diez centímetros. Tardó tres meses en cerrar [9].',
    },
  ],
  activacion: [
    { pregunta: '¿Por qué alguien diría que se toma todo cuando no es cierto?', respuesta: 'Por vergüenza, por no decepcionar, por miedo a un regaño, o porque de verdad lo cree. Muchas veces la pregunta trae la respuesta puesta: «¿sí se lo toma, cierto?».' },
    { pregunta: 'Tobías reclamó tres meses de medicamento en cuatro. ¿Qué te dice eso, y qué no te dice?', respuesta: 'Dice que le faltaron tabletas para unos treinta días. No dice cuáles dejó, ni por qué, ni si fue él o fue la entrega la que falló.' },
  ],
  objetivos: [
    'Elegir qué medir en cada contacto y escribir quién responde por el resultado.',
    'Preguntar por la adherencia de una manera que permita contestar la verdad.',
    'Distinguir el olvido, la decisión y la falta de acceso, porque cada uno se resuelve distinto.',
    'Revisar una lista larga en cinco pasos sin quitar lo que protege.',
    'Detectar los momentos en que una persona se queda sin tratamiento.',
  ],
  conceptos: [
    { icono: 'CheckCircle2', termino: 'Adherencia', definicion: 'Tomar el tratamiento como se acordó. La palabra clave es «acordó»: si la persona nunca estuvo de acuerdo, el problema empezó antes.' },
    { icono: 'Percent', termino: 'Proporción de días cubiertos', definicion: 'De los días de un periodo, en cuántos la persona tenía medicamento. Por debajo de ochenta por ciento se suele hablar de falta de adherencia [1].' },
    { icono: 'Boxes', termino: 'Polifarmacia', definicion: 'Usar cinco medicamentos o más. Cuando son diez o más, algunos la llaman hiperpolifarmacia [2].' },
    { icono: 'Archive', termino: 'Desprescripción', definicion: 'Retirar, con un plan y con seguimiento, un medicamento que ya no aporta o que hace más daño que bien [2].' },
  ],
  mapa: {
    centro: 'Seguir a una persona',
    ramas: [
      { titulo: 'Medir', icono: 'Gauge', nodos: ['Peso y síntomas', 'Presión y pulso', 'Potasio y creatinina'] },
      { titulo: 'Preguntar', icono: 'Search', nodos: ['¿Cuántas la semana pasada?', '¿Cuál se le hace difícil?'] },
      { titulo: 'Entender', icono: 'Puzzle', nodos: ['Olvida', 'Decide no tomarla', 'No la consigue'] },
      { titulo: 'Revisar la lista', icono: 'ClipboardList', nodos: ['Qué sobra', 'Qué falta', 'Qué no se toca'] },
      { titulo: 'No soltar', icono: 'RefreshCw', nodos: ['Alta', 'Autorizaciones', 'Viajes'] },
    ],
  },
  secciones: [
    {
      titulo: 'La pregunta que deja responder',
      parrafos: [
        '«¿Se lo toma todo?» es una pregunta con una sola respuesta educada. Así que Tobías la da. No está mintiendo para hacer daño. Está siendo cortés.',
        'Cambias de pregunta. «Don Tobías, a casi todo el mundo se le pasa alguna. ¿Cuántas dejó de tomar la semana pasada?». Él mira el caballito, que quedó afuera, amarrado a un poste. «Tres», dice por fin. «De la que hace orinar. Viernes, sábado y domingo».',
        'Un consenso europeo propone justamente esa pregunta, por sencilla: cuántas dosis dejó de tomar la semana pasada [1]. Funciona por dos razones. Primero dices que es normal. Y luego preguntas cuántas, no si alguna.',
        'La necesitas, porque a simple vista nadie acierta. En un estudio, cuando los registros mostraban que faltaba medicamento, los médicos lo notaron **en apenas treinta y siete de cada cien casos** [1]. Preguntarle a la persona tampoco basta, porque solemos recordar que lo hicimos mejor. Por eso se juntan las dos cosas: lo que cuenta y lo que dice la pantalla.',
      ],
    },
    {
      titulo: 'No es pereza, es un baño',
      parrafos: [
        'Falta el porqué. «Es que en el parque no hay baño», explica. «El de la cafetería es para clientes. Y el fin de semana es cuando hay niños. Si me voy cada rato, pierdo el día».',
        'Fíjate en lo que habría pasado si te apuras. Le habrías dado un pastillero, o una alarma, o un sermón sobre el corazón. Tobías no olvida la tableta. La mira, piensa en el parque y la deja en el blíster.',
        'Hay tres razones grandes para no tomar un medicamento, y cada una tiene su arreglo. **Quien olvida** necesita una señal: pastillero, alarma, la taza del café. En un ensayo con personas con falla cardíaca, los mensajes de texto y el pastillero ayudaron [3]. **Quien decide** necesita una conversación: algo le molesta, le asusta o no le cuadra. **Y quien no consigue el medicamento** necesita que alguien haga una llamada.',
        'Lo de Tobías es una decisión, y es razonable. Entonces negocias. ¿A qué hora llega a la casa? A las tres. ¿Y si los fines de semana se la tomara a las tres y media? La cambia de hora, no la elimina. Eso hay que consultarlo con su médica, porque la dosis es de ella. Tiene sentido, y el sueño no se le daña si termina de ir al baño antes de acostarse.',
        'Aparece algo más. «Y los lunes me tomo dos, para emparejar». Y los lunes se marea. **Doblar la dosis no empareja nada.** Lo seca de un golpe.',
      ],
    },
    {
      titulo: 'Una lista de once',
      parrafos: [
        'Le pides la fórmula completa. Son once medicamentos. No es raro: entre personas hospitalizadas por esta enfermedad, más de la mitad salía con diez o más [4]. En otra serie, la de Sheikh-Taha, nueve de cada diez tenían al menos uno que convenía revisar [5].',
        'Aquí hay una trampa. Muchos de esos once son justamente los que lo mantienen vivo. **Polifarmacia no significa que sobre todo.** Significa que hay que mirar uno por uno. El consenso sobre el tema propone cinco pasos: saber qué toma de verdad, pensar qué riesgo tiene esa persona, juzgar cada medicamento, decidir cuál va primero y hacerlo con seguimiento [2].',
        'Empiezas. Sacubitrilo con valsartán, carvedilol, espironolactona y dapagliflozina: los cuatro que protegen. No se tocan sin una razón clara [2]. Furosemida: la necesita. Atorvastatina: tuvo un infarto. Ácido acetilsalicílico: también por el infarto.',
        'Sigue el omeprazol, desde hace cuatro años, y nadie recuerda por qué. Tal vez por el estómago, tal vez para cuidarlo de la aspirina. Se pregunta antes de juzgar. Hay un complejo B que compró él. Y una tableta para dormir que toma «de vez en cuando».',
        'La número once es betahistina, para el mareo. «¿Desde cuándo?». Desde marzo. «¿Y se marea todos los días?». Tobías se queda pensando. «No. Los lunes».',
        'Ahí está. Se marea porque dobla la furosemida, y le formularon algo para el mareo. **Una dosis corrida le costó una tableta más.** Si se arregla el horario, es probable que esa tableta sobre.',
      ],
    },
    {
      titulo: 'Qué se mide y quién responde',
      parrafos: [
        'Un buen seguimiento no consiste en medirlo todo. Consiste en medir lo que te haría cambiar algo.',
        'En cada contacto: síntomas, peso, presión sentado y de pie, pulso, y si hubo efectos molestos [6]. Eso lo puedes hacer hoy, con una báscula y un tensiómetro. El potasio y la creatinina se revisan una o dos semanas después de empezar o cambiar un medicamento que los mueva, y luego según el riesgo de cada persona [6].',
        'Ahora, la parte que más falla. Alguien pide el examen, el laboratorio lo hace y el resultado se queda esperando en un sistema. La revisión de las guías lo señala como un error frecuente: **pedir un examen sin que nadie sea dueño de la respuesta** [6].',
        'Por eso tu libreta tiene cuatro columnas. Qué se mide. Qué día. Quién lo mira. Y qué se hace si sale mal. Si una casilla queda vacía, ese examen todavía no existe.',
        'Con Tobías quedan tres líneas. Peso, él, cada mañana. Presión de pie, tú, en dos semanas. Potasio y creatinina, el mismo día, y tú llamas a la médica con el número.',
      ],
    },
    {
      titulo: 'El mes que se perdió',
      parrafos: [
        'Queda un hueco en la pantalla: una entrega de cuatro. Preguntas por ella sin acusar a nadie. «Ah, esa vez no había autorización», dice Tobías. «Me dijeron que volviera, y volví a los veinte días».',
        'No fue adherencia. Fue continuidad. Haz la cuenta: noventa días de medicamento en ciento veinte. **Setenta y cinco por ciento de los días cubiertos**, menos del ochenta que se usa como corte [1]. El número no distingue de quién fue la culpa. Eso solo se sabe preguntando.',
        'Los huecos salen en los mismos lugares. A la salida del hospital. Cuando se vence una autorización. En un viaje, un paro de transporte, un cambio de aseguradora. Un tratamiento que no se consigue no se parece en nada al de los estudios [6]. Y suspender de repente un betabloqueador puede hacer daño por sí solo [6].',
        '¿Sirve que la farmacia se ocupe de esto? En Alemania lo probaron en un ensayo: revisión de los medicamentos, dosis ya organizadas y conversaciones periódicas en la farmacia. **La gente tomó mejor sus medicamentos y vivió mejor.** No se demostró que bajaran las hospitalizaciones ni las muertes [7]. En China, con apoyo del farmacéutico por un año, también mejoró la adherencia [8]. Es bueno saber las dos partes, para no prometer de más.',
        'Lo que sí puedes hacer mañana es sencillo. Que todas las fórmulas venzan el mismo día. Que la renovación se pida dos semanas antes, no el día que se acaba. Y que alguien llame cuando una persona con falla cardíaca no viene a reclamar.',
      ],
    },
    {
      titulo: 'La foto',
      parrafos: [
        'La médica acepta el cambio. De lunes a jueves, la furosemida en la mañana. De viernes a domingo, a las tres y media, cuando llega con el caballito. Nunca doble. La betahistina se retira, con una cita para ver si el mareo vuelve. El omeprazol se queda, porque toma aspirina y tuvo una úlcera hace años. Eso tampoco estaba escrito.',
        'Fueron cuatro decisiones: una hora distinta, una tableta menos, una que se queda con su razón anotada y un examen con dueño. Ninguna es heroica. Un análisis de varios estudios encontró menos reingresos a treinta días cuando el equipo que sigue a la persona incluye a alguien de farmacia [10]. Quizá sea por esto: por cosas pequeñas que alguien no soltó.',
        'Dos meses después no ha vuelto a urgencias. Las dos entregas están a tiempo. Un domingo pasas por el parque y Tobías te sienta en el caballito, sin que valgan excusas. En la foto sales con los ojos cerrados. Atrás, con lapicero, él escribió: «Tres y media. Cumplido».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Tres razones, tres arreglos distintos',
      alt: 'De una tableta que no se toma salen tres causas: olvido, decisión y falta de acceso, cada una con su solución.',
      origen: 'La tableta sigue en el blíster',
      nodos: [
        { icono: 'Clock', titulo: 'La olvida', efecto: 'Necesita una señal', texto: 'Pastillero, alarma, o unirla a algo que ya hace todos los días.', tono: 'normal' },
        { icono: 'Scale', titulo: 'Decide no tomarla', efecto: 'Necesita una conversación', texto: 'Pregunta qué le molesta. Busca otra hora, otra forma u otra explicación.', tono: 'alerta' },
        { icono: 'Lock', titulo: 'No la consigue', efecto: 'Necesita una llamada', texto: 'Autorización, costo, distancia o desabastecimiento. Se resuelve afuera, no con consejos.', tono: 'alto' },
      ],
      resultado: 'La misma persona puede tener las tres razones, cada una con un medicamento diferente.',
      nota: 'Elaboración propia. Preguntar por cada medicamento evita darle un pastillero a quien no olvida.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Los once de Tobías',
      alt: 'Tabla con los once medicamentos de Tobías, la razón de cada uno y qué se decidió.',
      columnas: ['Medicamento', '¿Para qué?', 'Qué se decidió'],
      filas: [
        ['Sacubitrilo/valsartán, carvedilol, espironolactona y dapagliflozina', 'Protegen el corazón', 'Se quedan. No se tocan sin una razón clara [2]'],
        ['Furosemida', 'Saca el líquido', 'Se queda. Cambia la hora el fin de semana'],
        ['Atorvastatina y ácido acetilsalicílico', 'Infarto previo', 'Se quedan'],
        ['Omeprazol', 'Úlcera antigua y aspirina', 'Se queda, y se anota el motivo'],
        ['Complejo B', 'Lo compró por cansancio', 'No aporta. Él decide dejarlo'],
        ['Zopiclona ocasional', 'Dormir', 'Se revisa por qué no duerme, en la próxima cita'],
        ['Betahistina', 'Mareo de los lunes', 'Se retira con control: la causa era otra'],
      ],
      nota: 'Es un caso inventado para enseñar. En otra persona, las mismas once podrían terminar distinto.',
      fuente: 'elaboración propia con los pasos de la referencia 2.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'La libreta de cuatro columnas',
      alt: 'Tabla con qué se mide, cuándo, quién lo mira y qué se hace si sale mal.',
      columnas: ['Qué se mide', 'Cuándo', 'Quién responde', 'Si sale mal'],
      filas: [
        ['Peso', 'Cada mañana', 'La persona', 'Llama según el plan que acordó'],
        ['Síntomas y efectos molestos', 'En cada contacto', 'Farmacia', 'Se informa a quien formula'],
        ['Presión sentado y de pie, y pulso', 'En cada contacto y tras cada cambio', 'Farmacia o enfermería', 'Mareo, desmayo o pulso muy lento: atención el mismo día'],
        ['Potasio y creatinina', 'Una a dos semanas después de un cambio', 'Se escribe un nombre', 'Se llama el mismo día del resultado'],
        ['Dosis no tomadas', 'En cada entrega', 'Farmacia', 'Se busca la razón antes de dar consejos'],
      ],
      nota: 'La frecuencia se ajusta a cada persona. Con el riñón enfermo o el potasio en el límite, se mide más seguido.',
      fuente: 'adaptado de la referencia 6.',
    },
    {
      tipo: 'grafico', despuesDe: 5,
      titulo: 'Días con medicamento en la casa de Tobías',
      alt: 'Tuvo medicamento el 75 por ciento de los días y tomó la furosemida el 57 por ciento de los días de una semana corriente.',
      eje: 'Porcentaje de días',
      barras: [
        { etiqueta: 'El corte que se suele usar', valor: 80, rotulo: '80 %', tono: 'bien' },
        { etiqueta: 'Días cubiertos por las entregas', valor: 75, rotulo: '75 %', tono: 'alerta' },
        { etiqueta: 'Días que sí tomó furosemida', valor: 57, rotulo: '57 %', tono: 'alto' },
      ],
      nota: 'La pantalla no podía mostrar la tercera barra. Salió de una pregunta. Cálculos: 90 de 120 días, y 4 de 7.',
      fuente: 'elaboración propia; el corte es de la referencia 1.',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'dato',
      titulo: 'Cópiala tal cual',
      texto: 'Primero di que es normal. Después pregunta cuántas. Y quédate en silencio hasta que conteste.',
      dato: '«¿Cuántas dejó de tomar la semana pasada?»',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Si no vino a reclamar, llama',
      texto: 'Una persona con falla cardíaca que lleva varios días sin medicamento no puede esperar a la próxima cita. Averigua qué le falta, sobre todo si es el betabloqueador o el diurético.',
      dato: 'Llama antes de que se acabe',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 3,
      pregunta: 'Una mujer deja la espironolactona porque leyó que daña los riñones. Todo lo demás se lo toma puntual. ¿Qué le ayuda más?',
      opciones: [
        { texto: 'Un pastillero con los días marcados, para que no se le vuelva a pasar.', correcta: false, retro: 'No se le pasa: la deja a propósito. El pastillero solo organizaría la tableta que no toma.' },
        { texto: 'Preguntarle qué leyó y mostrarle cómo se le vigila el riñón.', correcta: true, retro: 'Correcto. Hay un miedo, y no es absurdo. Se responde con una explicación y con la fecha del próximo examen.' },
        { texto: 'Avisarle a la familia para que alguien la vigile mientras la toma.', correcta: false, retro: 'Vigilarla no le quita el miedo, y puede costarte su confianza.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 4,
      pregunta: 'Un hombre toma doce medicamentos y pide que le quiten algunos. ¿Por cuál empiezas a preguntar?',
      opciones: [
        { texto: 'Por el que lleva años formulado y del que nadie recuerda el motivo.', correcta: true, retro: 'Eso es. Primero se busca la razón de cada uno. El que no la tiene, o la perdió, es el candidato [2].' },
        { texto: 'Por el betabloqueador, porque es de los que más cansancio produce.', correcta: false, retro: 'Protege el corazón y suspenderlo de golpe es peligroso. Si cansa, se revisa la dosis con quien lo formuló.' },
        { texto: 'Por el más costoso, porque así alivias también el gasto de la familia.', correcta: false, retro: 'El costo importa mucho, pero no dice si el medicamento sobra. Puede ser justo el que más ayuda.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa qué vigila cada uno', texto: 'Abre la espironolactona y anota qué examen pide y cuándo.', boton: 'Ver espironolactona', ruta: '/vademecum/espironolactona' },
    { titulo: 'Practica el seguimiento', texto: 'Responde el examen de atención farmacéutica y mira en qué paso dudas más.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Calcular los días cubiertos sin equivocarte',
    enunciado: 'Una mujer recibió carvedilol el primero de enero para 30 días, el 5 de febrero para 30, el 10 de marzo para 30 y el 9 de abril para 30. Hoy termina el periodo de 128 días. Quieres saber si tuvo medicamento.',
    pasos: [
      { titulo: 'Cuenta lo que recibió', accion: 'Cuatro entregas de 30 días: 120 días.', porque: 'Es el máximo de días que pudo cubrir.' },
      { titulo: 'Divide por el periodo', accion: '120 entre 128 da 94 %.', porque: 'Supera el 80 % que se usa como corte [1].' },
      { titulo: 'Busca los huecos', accion: 'Entre el 31 de enero y el 4 de febrero no tenía. Tampoco unos días antes del 10 de marzo.', porque: 'Un porcentaje bueno puede esconder días sin betabloqueador.' },
      { titulo: 'Pregunta por esos días', accion: '«Vi que en febrero reclamó unos días tarde. ¿Qué pasó?».', porque: 'Pudo tener tabletas guardadas, dosis sin tomar o un problema de autorización.' },
      { titulo: 'No confundas tener con tomar', accion: 'Añades la pregunta por la semana pasada.', porque: 'La cuenta mide lo que había en la casa, no lo que se tragó.' },
    ],
    conclusion: 'Le habían sobrado tabletas, porque cuando se sentía mareada se saltaba la de la noche. El 94 % era cierto, y el problema también.',
  },
  practica: {
    titulo: 'La maestra que volvió a la escuela',
    objetivo: [2, 3, 5],
    enunciado: 'Una profesora de cincuenta y ocho años con fracción de eyección de 38 % recibió 150 días de medicamento en los últimos 180. Dice que se lo toma «casi siempre». Volvió a dar clase en febrero. Desde entonces se siente más cansada, sobre todo por las tardes. Su última autorización vence en ocho días.',
    preguntas: ['¿Qué porcentaje de días tuvo cubiertos?', '¿Cómo le preguntas por el «casi»?', '¿Qué cambió en febrero que valga la pena explorar?', '¿Qué haces hoy con la autorización?'],
    pistas: ['Divide los días entregados por los días del periodo.', 'Piensa en Tobías. ¿Qué tiene una profesora que no puede salir del salón cada rato?', 'Ocho días parecen muchos hasta que cae un festivo.'],
    solucion: [
      '150 entre 180 es 83 %. Está por encima del corte, pero no te deja tranquilo: falta la pregunta.',
      '«A casi todos se les pasa alguna. ¿Cuántas dejó la semana pasada? ¿De cuál?». Y esperas.',
      'Volvió a un horario en el que no puede ir al baño. Quizá mueve o se salta el diurético. También puede estar tomando todo junto muy temprano. No lo supongas: pregúntalo. El cansancio nuevo se informa, con peso, presión y pulso.',
      'Pides la renovación hoy, no en ocho días. Le escribes la fecha y un teléfono por si no la aprueban.',
    ],
  },
  caso: {
    titulo: 'El examen que nadie abrió',
    objetivo: 1,
    contexto: 'A un hombre le subieron la espironolactona hace dos semanas y le pidieron un potasio. Se lo hizo el martes. Hoy es viernes y viene por su entrega. En el sistema aparece el resultado: 5,8. Nadie lo ha llamado. Él se siente bien.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Entregas todo, porque si fuera grave ya lo habrían llamado del laboratorio.', correcta: false, retro: 'Eso mismo pensó cada persona que vio el resultado. El examen no tenía dueño, y ahora lo tienes tú.' },
      { texto: 'Le entregas sin la espironolactona y le dices que la suspenda hasta su cita.', correcta: false, retro: 'Quizá haya que bajarla o pausarla, pero lo decide quien formula. Y su cita puede ser en un mes.' },
      { texto: 'Llamas hoy a quien la formuló, con el número, la fecha y lo que toma.', correcta: true, retro: 'Correcto. Con 5,8 hay que decidir hoy: confirmar, ajustar la dosis y fijar el próximo control. Mientras tanto le preguntas por sal de potasio, antiinflamatorios y antibióticos.' },
      { texto: 'Le pides que repita el examen la próxima semana y que vuelva con los dos.', correcta: false, retro: 'Ya pasaron tres días. Repetirlo puede hacer falta, pero la llamada va primero.' },
    ],
  },
  errores: [
    { error: 'Escribir «buena adherencia» sin haber preguntado cuántas dejó de tomar.', correccion: 'Anota el número: «Dejó tres dosis de furosemida la semana pasada».' },
    { error: 'Dar un pastillero a todo el mundo.', correccion: 'Sirve a quien olvida. Primero averigua si olvida.' },
    { error: 'Compensar una dosis perdida con el doble al día siguiente.', correccion: 'No se dobla. La persona debe tener escrito qué hacer cuando se le pasa una.' },
    { error: 'Quitar medicamentos que protegen el corazón para acortar la lista.', correccion: 'Se empieza por lo que perdió su razón, no por lo que más ayuda [2].' },
    { error: 'Pedir un examen y no anotar quién lo va a leer.', correccion: 'Un nombre y una fecha. Sin eso, el resultado se queda esperando [6].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las cuatro columnas de la libreta?', respuesta: 'Qué se mide, qué día, quién lo mira y qué se hace si sale mal.' },
    { objetivo: 2, pregunta: '¿Cómo preguntas por la adherencia?', respuesta: 'Dices que a casi todos se les pasa alguna, y preguntas cuántas dejó de tomar la semana pasada y de cuál.' },
    { objetivo: 3, pregunta: '¿Cuáles son las tres razones y qué necesita cada una?', respuesta: 'Quien olvida necesita una señal; quien decide, una conversación; y quien no consigue el medicamento, una llamada.' },
    { objetivo: 4, pregunta: '¿Cuáles son los cinco pasos para revisar una lista larga?', respuesta: 'Saber qué toma de verdad, pensar en el riesgo de esa persona, juzgar cada medicamento, decidir cuál va primero y hacerlo con seguimiento.' },
    { objetivo: 5, pregunta: '¿En qué momentos se suele perder un tratamiento?', respuesta: 'Al salir del hospital, cuando vence una autorización, en un viaje y al cambiar de aseguradora.' },
  ],
  resumen: [
    'La pregunta es «¿cuántas?», no «¿se la toma?» [1].',
    'Olvidar, decidir y no conseguir son tres problemas distintos.',
    'Una lista larga se revisa uno por uno, y lo que protege el corazón se queda [2].',
    'Un examen necesita fecha, dueño y un plan por si sale mal [6].',
    'El acompañamiento desde la farmacia mejora la adherencia y la calidad de vida. No se ha demostrado que evite muertes [7].',
  ],
  referencias: [SAVARESE, STOLFO, FARZANEHRAD, UNLU, SHEIKHTAHA, CRACIUN, PHARMCHF, WANG, MORRIS, NEU],
  keywords: ['seguimiento farmacoterapéutico', 'adherencia', 'proporción de días cubiertos', 'polifarmacia', 'desprescripción', 'furosemida', 'continuidad del tratamiento', 'insuficiencia cardíaca'],
};
