/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: Helgadottir 2019, taller de Windsor 2024, Romano 2025
 *     (Portugal), Rossi 2024, guía ACG 2022, criterios de Beers 2023,
 *     Andrawes 2025;
 *   resumen: actualización de práctica de la AGA (Targownik 2022), Reimer
 *     2009, Boghossian 2017 (Cochrane), Muhana 2026.
 *   La guía canadiense de Farrell (2017) no se pudo abrir: lo que se dice de
 *   ella sale de Helgadottir, y por eso se cita a Helgadottir.
 *
 * Donde las fuentes difieren: no está probado que bajar de a poco sea mejor
 *   que suspender de una vez. La AGA acepta las dos; el algoritmo australiano
 *   y el ensayo portugués prefieren bajar. La clase lo dice.
 * El rebote se demostró en personas sanas; en pacientes con reflujo los datos
 *   son pocos y contradictorios. La clase también lo dice.
 * El taller de Windsor fue pagado por Reckitt, que vende un alginato. Se dice.
 *
 * El calendario de 14 días por escalón es un ejemplo didáctico. Las fuentes
 * describen los escalones (mitad de dosis, día de por medio, a demanda), no
 * una duración única.
 */
import {
  ACG, AGA_RETIRO, ANDRAWES, BEERS, BOGHOSSIAN, FREDERIKS, HELGADOTTIR, MUHANA, REIMER,
  ROMANO, TAKEDA20,
  WINDSOR,
} from './fuentes.mjs';

export default {
  titulo: 'Protocolo de deprescripción de IBP',
  estiloCitas: 'vancouver',
  duracion: 24,

  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Llevamos siete clases aprendiendo a poner medicamentos. Esta es sobre quitar uno. Parece más fácil y es al revés: para empezar una cápsula basta una fórmula, y para dejarla hace falta una conversación.',
  },
  objetivo: 'Vas a saber a quién se le puede proponer dejar un IBP, a quién no, cómo hacerlo paso a paso y qué decir antes de que aparezca el ardor del rebote.',
  gancho: {
    titulo: 'El día diez',
    texto: 'Marleny cose vestidos de primera comunión en Itagüí. Hace seis años le dijeron «gastritis» y desde entonces toma omeprazol. Dos veces ha querido dejarlo. Las dos veces lo botó un lunes, muy decidida, y le fue bien una semana. Las dos veces, cerca del día diez, la despertó un ardor que no sentía desde hacía años. Las dos veces volvió a la cápsula. Hoy llega a la farmacia con un metro colgado del cuello, compra tres cajas y suelta una frase que quiere sonar a chiste: «Ya soy adicta, mija. Deme para el semestre».',
  },

  ilustraciones: [
    {
      tipo: 'foto',
      despuesDe: 0,
      src: '/img/publicos/pacientes.webp',
      ancho: 1000,
      alto: 667,
      alt: 'Una profesional de la salud conversa con una paciente sentada frente a ella y le muestra una pantalla.',
      pie: 'Dejar un medicamento empieza por explicar qué va a pasar en las semanas siguientes.',
    },
    {
      tipo: 'revista',
      despuesDe: 2,
      src: '/img/clases/esofagitis-grave-en-endoscopia.webp',
      ancho: 642,
      alto: 482,
      alt: 'Endoscopia del final del esófago con franjas rojas y blanquecinas de mucosa herida que se juntan entre sí.',
      pie: 'Esofagitis grado C. Las franjas son heridas que se unieron. A una persona con este antecedente no se le propone suspender el IBP, aunque hoy no sienta nada [4,7].',
      credito: {
        fuente: 'Takeda T, Asaoka D, Abe D, et al. BMC Gastroenterol. 2020;20:356, figura 4',
        url: 'https://doi.org/10.1186/s12876-020-01511-9',
        licencia: 'CC BY 4.0',
        cambios: 'Recorte: se muestra solo el panel a.',
      },
    },
    {
      tipo: 'revista',
      despuesDe: 2,
      src: '/img/clases/esofago-de-barrett-en-endoscopia.webp',
      ancho: 506,
      alto: 393,
      alt: 'Endoscopia de la unión del esófago con el estómago; una lengua de color salmón sube sobre la mucosa pálida.',
      pie: 'Esófago de Barrett. La lengua de color salmón es un tejido que no debería estar ahí. Este también conserva el IBP [4,8].',
      credito: {
        fuente: 'Frederiks CN, Overwater A, Beyna T, et al. Endoscopy. 2025;58(4):323–33, figura 1',
        url: 'https://doi.org/10.1055/a-2710-6551',
        licencia: 'CC BY 4.0',
        cambios: 'Recorte: se muestra solo el panel a.',
      },
    },
  ],

  activacion: [
    { pregunta: '¿Has dejado el café de un día para otro? ¿Qué pasó al tercer día?', respuesta: 'Dolor de cabeza y mal genio. Y una semana después, nada. Guarda esa forma: sube, molesta y se va. Hoy nos va a servir.' },
    { pregunta: 'Si alguien deja una cápsula y el síntoma vuelve, ¿eso prueba que la necesitaba?', respuesta: 'No siempre. Puede ser la enfermedad que regresa o el cuerpo que se está acomodando. Se distinguen por el momento en que aparece y por lo que duran.' },
  ],

  objetivos: [
    'Identificar a quién se le puede proponer dejar un IBP y a quién no.',
    'Explicar el rebote de ácido con palabras sencillas y antes de empezar.',
    'Armar un plan de retiro con escalones, rescate y fechas de control.',
    'Distinguir un rebote de una recaída y de una señal de alarma.',
  ],

  conceptos: [
    { icono: 'Route', termino: 'Deprescribir', definicion: 'Quitar o bajar un medicamento que ya no ayuda, con un plan y con seguimiento. No es abandonar ni es ahorrar.' },
    { icono: 'RefreshCw', termino: 'Rebote de ácido', definicion: 'Exceso de ácido que aparece al dejar el IBP y pasa solo. Lo produce la fábrica, que creció mientras estuvo frenada [1].' },
    { icono: 'Clock', termino: 'Uso a demanda', definicion: 'Tomar el IBP solo cuando hay síntomas, hasta que cedan, y volver a parar [2].' },
    { icono: 'ShieldCheck', termino: 'Gastroprotección', definicion: 'Usar el IBP para evitar un sangrado en quien toma medicamentos que lo facilitan. La persona no siente nada, y aun así lo necesita.' },
    { icono: 'Hand', termino: 'Rescate', definicion: 'Lo que se toma si arde durante el retiro: un antiácido, un alginato o un antiH2 por pocos días [1].' },
  ],

  mapa: {
    centro: 'Dejar un IBP',
    ramas: [
      { titulo: 'Primero', icono: 'Search', nodos: ['¿Para qué se empezó?', '¿Esa razón sigue?'] },
      { titulo: 'No se toca', icono: 'Lock', nodos: ['Esofagitis grave', 'Barrett', 'Alto riesgo de sangrado'] },
      { titulo: 'Cómo', icono: 'Route', nodos: ['Bajar la dosis', 'Día de por medio', 'A demanda', 'De una vez'] },
      { titulo: 'Qué esperar', icono: 'RefreshCw', nodos: ['Ardor pasajero', 'Rescate a la mano'] },
      { titulo: 'Seguimiento', icono: 'CalendarClock', nodos: ['Primera semana', 'Semana 4', 'Semana 12'] },
    ],
  },

  secciones: [
    {
      titulo: 'Lo que pasa cuando abres la llave',
      parrafos: [
        'Marleny no es adicta. Es una mujer a la que nadie le contó una parte de la historia. Mientras toma omeprazol, el estómago nota que falta ácido y manda más gastrina. La gastrina es la jefa que grita «produzcan». Como la orden no se cumple, contrata más gente. En seis años, la fábrica creció, apagada.',
        'Un lunes, Marleny bota la caja. Los primeros días no pasa nada, porque el efecto se va de a poco. Y después se encienden todas las máquinas a la vez, también las nuevas. Sale más ácido que antes de empezar el tratamiento. Eso es el **rebote** [1].',
        'Hay un experimento que lo muestra muy bien, porque se hizo con gente que no tenía nada. A la mitad de 120 personas sanas les dieron esomeprazol ocho semanas y se lo cambiaron, sin avisar, por una pastilla vacía. En el mes siguiente, 44 de cada cien sintieron ardor, agriera o llenura. En el grupo que siempre tomó la vacía fueron 15 [3].',
        'Léelo otra vez con los ojos de Marleny. **Personas sin gastritis ni reflujo terminaron con síntomas por dejar el medicamento.** El ardor del día diez no prueba que lo necesites. A veces solo prueba que lo tomaste.',
        'Falta la parte honesta. En personas que ya tenían reflujo, los estudios sobre el rebote son pocos y no coinciden [1]. Así que no todo ardor es rebote. Hay que saber esperar, y también saber hasta cuándo.',
      ],
    },
    {
      titulo: 'La puerta que no se abre',
      parrafos: [
        'Antes del cómo va el quién. Y la primera pregunta no es «¿hace cuánto?», sino «¿para qué?». Si nadie lo recuerda, se busca: la historia, la endoscopia vieja, la fórmula original, el hospital de donde salió.',
        'Hay personas a las que no se les propone. Quien tuvo una esofagitis grave, una úlcera del esófago o una estrechez. Quien tiene un esófago de Barrett. Y quien tiene riesgo alto de sangrar, que es el grupo que más se nos escapa, porque se siente de maravilla [4].',
        'Piensa en un señor de 80 años con un antiinflamatorio y un anticoagulante. No tiene ni una agriera. Toma su cápsula y no sabe por qué. Si se la quitas por hacer limpieza, quitas el candado de la puerta porque nunca han entrado ladrones. Lo mismo pasa con quien toma dos antiplaquetarios después de un stent [5]. Los criterios para personas mayores lo dicen igual: el uso prolongado se evita, **salvo** en quien tiene ese riesgo, una esofagitis erosiva, un Barrett o una necesidad demostrada [6].',
        'Tampoco vale el camino contrario: quitarlo por miedo. La asociación estadounidense de gastroenterología es clara en eso. La razón para suspender es que no haya una indicación, no el temor a un efecto adverso [4]. El que lo necesita se lo queda, aunque haya visto un video espantoso.',
        '¿Y Marleny? En la caja de los hilos tenía la endoscopia, doblada en cuatro. Decía «gastritis leve, esófago normal». No tomaba antiinflamatorios ni nada para la sangre. No bajaba de peso. Era justo la persona a la que alguien debió preguntarle hace cinco años.',
      ],
    },
    {
      titulo: 'La escalera',
      parrafos: [
        '¿De una vez o de a poco? Me encantaría darte una respuesta redonda, y no la hay. En un ensayo que comparó las dos formas, bajar de a poco pareció ir algo mejor, y la diferencia no alcanzó a ser concluyente [1]. La asociación estadounidense acepta cualquiera de las dos [4].',
        'Entonces decide la persona. A quien ya fracasó dos veces en seco, como Marleny, la escalera le da algo que el salto no le dio: tiempo. Si toma dos al día, baja a una. Si toma la dosis alta, baja a la mitad. Después, un día sí y un día no. Después, nada [2].',
        'Hay un descanso en la escalera donde mucha gente se queda a vivir, y está bien. Es el uso **a demanda**: se toma cuando arde, hasta que cede, y se para. En la revisión Cochrane, esa forma ahorró casi cuatro cápsulas por semana. También hubo más personas con síntomas mal controlados que entre quienes la tomaban a diario [9]. Es un trueque. Que lo haga ella, sabiendo.',
        'Y va el **rescate**, que se entrega el primer día y no cuando llama llorando. Un antiácido o un alginato para el momento, o un antiH2 por pocos días. El rebote suele necesitarlo una, dos o tres semanas [1]. Un detalle: la cápsula del IBP no se parte ni se abre a ojo para «hacer la mitad». Se cambia por la presentación más baja.',
      ],
    },
    {
      titulo: 'La conversación que cambia el resultado',
      parrafos: [
        'En consultorios de los Países Bajos les preguntaron a personas con años de IBP si alguien les había hablado de cuándo dejarlo. Dijo que sí una de cada diez. Después probaron con algo casi ridículo de tan simple: mandarles una hoja con información. A los tres meses, 24 de cada cien habían bajado o parado. Sin la hoja, siete [1].',
        'En Portugal lo hicieron con farmacias de barrio y con llamadas. Más de la mitad de las personas acompañadas no sintió ningún síntoma al bajar. Entre quienes sí, lo más común fue el ardor. Y quienes no lograron dejarlo eran, sobre todo, los que habían tenido síntomas [10]. Ahí está el punto débil. Ahí es donde tiene que sonar tu teléfono.',
        'La frase que le faltó a Marleny cabe en un papel: «Entre la primera y la cuarta semana puede arderle. No es que la gastritis volvió. Es la fábrica desacelerando. Tome esto, y llámeme».',
        'Y tres reglas para no confundir. Si arde en las primeras semanas y va bajando, es **rebote**. Si pasan dos meses y sigue fuerte, quizá esa persona sí tenía una razón para tomarlo, y se revisa [2]. Si hay heces negras, vómito con sangre, dificultad para tragar o pérdida de peso, no es ni lo uno ni lo otro. Es hoy, en urgencias o con el médico [11].',
      ],
    },
    {
      titulo: 'El calendario de tiza',
      parrafos: [
        'Hicieron el plan entre tres: Marleny, la química farmacéutica y el médico, que respondió en dos líneas. Dos semanas con la dosis más baja. Dos semanas día de por medio. Y después, nada, con un frasco de alginato en la mesa de noche. Marleny no usa agenda. Lo escribió en la pared del taller, con tiza de marcar tela.',
        'La química le pidió que encerrara en un círculo los días del diez al veinte después de la última cápsula. «Ahí va a venir. Cuando venga, usted ya lo estaba esperando».',
        'Vino el día doce, a las dos de la mañana. Le ardió igual que las otras veces. Marleny cuenta que se sentó en la cama, miró hacia el taller y se rio sola. Se tomó el alginato. Volvió a arderle el catorce, el quince y un poquito el diecinueve. El veintidós cosió hasta tarde y se le olvidó pensar en eso.',
        'No todas las historias cierran así. En un programa parecido, en un hogar de personas mayores, 25 de 26 seguían sin el medicamento a los tres meses, y una tuvo un sangrado [12]. Por eso se escoge bien a quién, y por eso se sigue.',
        'A las doce semanas, Marleny pasó por la farmacia. No compró nada. Llevaba un vestido blanco en un gancho, envuelto en plástico. Dijo que la pared ya estaba limpia, y que el ardor había sido exactamente el mismo de las otras veces. «Lo único distinto es que esta vez me avisaron».',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'esquema',
      despuesDe: 1,
      titulo: 'Por qué arde al dejarlo',
      alt: 'Esquema en cuatro pasos: el IBP apaga las bombas, sube la gastrina, crece la fábrica y, al suspender, sale más ácido por unas semanas.',
      origen: 'Meses o años con un IBP',
      nodos: [
        { icono: 'Lock', titulo: 'Bombas cerradas', efecto: 'Casi no hay ácido', texto: 'El estómago nota la falta.', tono: 'normal' },
        { icono: 'Activity', titulo: 'Sube la gastrina', efecto: 'Orden de producir más', texto: 'La orden no se puede cumplir.', tono: 'alerta' },
        { icono: 'Users', titulo: 'Crece la fábrica', efecto: 'Más células que dan la señal', texto: 'Crece en silencio, sin síntomas.', tono: 'alerta' },
        { icono: 'Flame', titulo: 'Se suspende', efecto: 'Todo se enciende a la vez', texto: 'Ardor por unas semanas.', tono: 'alto' },
      ],
      resultado: 'Sin la orden extra, la fábrica se encoge y el ardor pasa.',
      nota: 'Demostrado en personas sanas. En personas con reflujo hay menos datos.',
      fuente: 'Adaptado de Helgadottir y Bjornsson, 2019 [1], y Reimer y colaboradores, 2009 [3].',
    },
    {
      tipo: 'flujo',
      despuesDe: 2,
      titulo: '¿Se lo propongo?',
      alt: 'Flujo de cuatro preguntas para decidir si se propone retirar un IBP: antecedentes del esófago, riesgo de sangrado, razón vigente y número de dosis al día.',
      preguntas: [
        { pregunta: '¿Tuvo esofagitis grave, úlcera o estrechez del esófago, o tiene Barrett?', respuestas: [
          { cuando: 'Sí', hacer: 'Se queda con el IBP. Revisa que lo tome bien [4].', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Toma antiinflamatorio, antiplaquetario, anticoagulante o corticoide, o ya sangró?', respuestas: [
          { cuando: 'Sí', hacer: 'Calcula el riesgo con su médico antes de tocar nada.', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Queda una razón que alguien pueda nombrar?', respuestas: [
          { cuando: 'Sí, y toma dos al día', hacer: 'Propón bajar a una al día [4].', tono: 'alerta' },
          { cuando: 'Sí, y toma una al día', hacer: 'Continúa, y pon una fecha para volver a mirar.', tono: 'normal' },
          { cuando: 'No, o ya terminó', hacer: 'Propón el retiro y entrega el rescate.', tono: 'bien' },
        ] },
      ],
      fuente: 'Elaborado con la actualización de práctica de la AGA, 2022 [4], y los criterios de Beers, 2023 [6].',
    },
    {
      tipo: 'linea_de_tiempo',
      despuesDe: 3,
      titulo: 'Un plan posible, semana a semana',
      alt: 'Línea de tiempo de un retiro gradual: acuerdo, dosis baja, día de por medio, suspensión, ventana de rebote y controles a las cuatro y doce semanas.',
      hitos: [
        { cuando: 'Día 0', titulo: 'El acuerdo', texto: 'Razón revisada, médico enterado, rescate en la mano y teléfono escrito.', tono: 'normal' },
        { cuando: 'Semanas 1 y 2', titulo: 'La dosis más baja', texto: 'En ayunas, como siempre.', tono: 'bien' },
        { cuando: 'Semanas 3 y 4', titulo: 'Día de por medio', texto: 'En los días libres, rescate solo si arde.', tono: 'bien' },
        { cuando: 'Semanas 5 a 8', titulo: 'Sin IBP', texto: 'La ventana del rebote. Llama tú en los primeros días.', tono: 'alerta' },
        { cuando: 'Cuatro semanas después', titulo: 'Primer control', texto: '¿Va bajando? ¿Cuántas veces usó el rescate?', tono: 'normal' },
        { cuando: 'Doce semanas después', titulo: 'Segundo control', texto: 'Se cierra, se deja a demanda o se investiga.', tono: 'normal' },
      ],
      nota: 'La duración de cada escalón es un ejemplo: las guías no fijan una sola. Los controles a las 4 y 12 semanas sí vienen de las recomendaciones.',
      fuente: 'Escalones y controles según Helgadottir y Bjornsson, 2019 [1], y el taller de Windsor, 2024, pagado por un fabricante de alginatos [2].',
    },
    {
      tipo: 'tabla',
      despuesDe: 4,
      titulo: '¿Rebote, recaída o alarma?',
      alt: 'Tabla que compara el rebote, la recaída y la señal de alarma según cuándo aparecen, cómo evolucionan y qué hacer.',
      columnas: ['Pregunta', 'Rebote', 'Recaída', 'Alarma'],
      filas: [
        ['Cuándo', 'Primeras semanas sin el IBP', 'Puede empezar igual, y no se va', 'En cualquier momento'],
        ['Cómo sigue', 'Va cediendo', 'Fuerte después de dos meses [2]', 'No importa si mejora'],
        ['Qué se siente', 'Ardor, agriera, llenura', 'Lo mismo de antes del tratamiento', 'Heces negras, sangre, no pasa la comida, baja de peso [11]'],
        ['Qué haces', 'Rescate, compañía y fecha', 'Revisar con su médico si la razón sigue', 'Remitir hoy'],
      ],
    },
    {
      tipo: 'clave',
      variante: 'idea',
      despuesDe: 4,
      titulo: 'Dilo antes, no después',
      texto: 'Si avisas del rebote antes de empezar, el ardor es una señal de que el plan va bien. Si lo explicas cuando ya ardió, suena a excusa. Es la misma frase, y cambia todo según el día en que la dices.',
    },
  ],

  pausas: [
    {
      despuesDe: 1,
      objetivo: 2,
      pregunta: 'Un hombre dejó el lansoprazol hace once días, tras tres años. Le arde por las noches y dice: «¿Vio? La gastritis nunca se me curó». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que tiene razón y debe volver a tomarlo todos los días.', correcta: false, retro: 'Puede ser, pero aún no lo sabes. En el día once lo más esperable es el rebote.' },
        { texto: 'Que puede ser un rebote, y que lo acompañas con un rescate.', correcta: true, retro: 'Por el momento en que aparece, es lo más probable. Revisas alarmas, das el rescate y fijas una fecha para volver a hablar.' },
        { texto: 'Que el ardor es de los nervios y se le quita si no piensa en él.', correcta: false, retro: 'El ardor es real y tiene una explicación. Restarle importancia es la forma más rápida de perder a esa persona.' },
      ],
    },
    {
      despuesDe: 3,
      objetivo: 1,
      pregunta: '¿A cuál de estas personas le propondrías dejar el IBP?',
      opciones: [
        { texto: 'Mujer de 45, lo empezó por una dispepsia que se quitó hace dos años.', correcta: true, retro: 'La razón terminó, no hay riesgo de sangrado y no hay daño en el esófago. Es la candidata ideal.' },
        { texto: 'Hombre de 62, sin molestias, con esofagitis grado D en su historia.', correcta: false, retro: 'No le duele porque lo toma. Con ese antecedente, casi todos recaen al suspender.' },
        { texto: 'Mujer de 79, sin molestias, con aspirina y un anticoagulante a diario.', correcta: false, retro: 'Lo toma para no sangrar, no para que no le arda. Que no sienta nada es la meta.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 3, titulo: 'Busca la presentación más baja', texto: 'Las dosis y formas del omeprazol, para armar el primer escalón sin partir cápsulas.', boton: 'Ver omeprazol', ruta: '/vademecum/omeprazol' },
    { titulo: 'Pon a prueba tu criterio', texto: 'Preguntas de atención farmacéutica con situaciones de seguimiento.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],

  ejemploResuelto: {
    titulo: 'Dos cápsulas que pueden ser una',
    enunciado: 'Efraín, de 60 años, toma esomeprazol de 40 mg por la mañana y por la noche. Empezó así hace un año, cuando el reflujo no cedía con una. Ahora está bien. Su endoscopia mostró una esofagitis grado A, ya sana. No toma nada más. Pregunta si va a tener que vivir así.',
    pasos: [
      { titulo: 'Busca la razón', accion: 'Reflujo con una esofagitis leve que ya sanó.', porque: 'Un grado A no está entre los que obligan a seguir de por vida.' },
      { titulo: 'Busca lo que lo impide', accion: 'No hay Barrett, no ha sangrado y no toma nada que lo haga sangrar.', porque: 'Si algo de esto apareciera, el plan se detendría aquí.' },
      { titulo: 'Baja un solo escalón', accion: 'Propones pasar a una cápsula al día, antes del desayuno.', porque: 'A la mayoría de quienes toman dos se les puede proponer bajar a una [4]. Es el paso con más probabilidad de salir bien.' },
      { titulo: 'Pon fecha', accion: 'Rescate en la mano, llamada en una semana y control en cuatro. Si va bien, se habla del siguiente escalón.', porque: 'Un retiro que sale bien en la primera etapa da confianza para la segunda.' },
    ],
    conclusion: 'No le quitaste el medicamento. Le quitaste la mitad, y le mostraste que se puede.',
  },

  practica: {
    titulo: 'El plan de Gladys',
    objetivo: [2, 3, 4],
    enunciado: 'Gladys tiene 52 años y vende arepas desde las cinco de la mañana. Toma omeprazol de 20 mg hace cuatro años. Se lo formularon por un mes, junto con un antiinflamatorio para un esguince. Ya no toma el antiinflamatorio. Nunca tuvo reflujo ni úlcera. Quiere dejarlo, y le da miedo que le arda en pleno trabajo.',
    preguntas: ['¿Es candidata? Di por qué.', 'Escribe el plan en cuatro líneas.', '¿Qué le dices sobre el ardor, con palabras que usarías en la fila?', '¿Qué te haría cambiar de idea?'],
    pistas: ['¿La razón por la que empezó sigue existiendo?', 'Piensa en el escalón, el rescate, la llamada y el control.', 'Separa lo que se espera de lo que asusta: tiempo e intensidad.'],
    solucion: [
      'Sí. Se lo dieron para acompañar un antiinflamatorio que ya no toma. No hay daño en el esófago ni riesgo de sangrado. Se le avisa a su médico.',
      'Un plan posible: día de por medio por dos semanas y después suspender. Un antiácido o un alginato en la bolsa del puesto. Llamada a la semana de haber parado. Control a las cuatro y a las doce semanas. Suspender de una vez también sería válido si ella lo prefiere.',
      '«Puede que le arda unas semanas. No es que se enfermó: es el estómago acostumbrándose. Si le pasa en el puesto, tómese esto. Si a los dos meses sigue, miramos otra cosa».',
      'Heces negras, dificultad para tragar, pérdida de peso o vómito con sangre. También que vuelva a necesitar un antiinflamatorio por largo tiempo: ahí el IBP recupera su razón.',
    ],
  },

  caso: {
    titulo: 'La limpieza de don Abelardo',
    objetivo: [1, 4],
    contexto: 'Don Abelardo, de 77 años, es el cuñado de Marleny. La oyó hablar de su pared de tiza y botó su propio pantoprazol hace ocho días. Toma aspirina y clopidogrel desde que le pusieron un stent, hace tres meses. Está feliz: no le ha ardido nada.',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que siga así, porque sin ardor no necesita la cápsula.', correcta: false, retro: 'El ardor nunca fue el motivo. Un sangrado con dos antiplaquetarios puede empezar sin avisar.' },
      { texto: 'Que suspenda la aspirina, y así no necesita protección.', correcta: false, retro: 'Con un stent de tres meses, tocar un antiplaquetario puede cerrar la arteria. Esa decisión es solo de su cardiólogo.' },
      { texto: 'Que lo retome hoy, y le avisas a su médico de lo ocurrido.', correcta: true, retro: 'Con dos antiplaquetarios a los 77 años, el IBP lo protege [5]. Le preguntas además por heces negras en estos ocho días.' },
    ],
  },

  errores: [
    { error: 'Proponer el retiro a todo el que lleva más de ocho semanas.', correccion: 'Las ocho semanas son para revisar la razón. Quien la tiene, sigue [6].' },
    { error: 'Quitarlo porque «hace daño a los huesos».', correccion: 'Se quita cuando no hay indicación, no por miedo [4].' },
    { error: 'Prometer que no va a sentir nada.', correccion: 'Avisa del ardor de las primeras semanas y entrega el rescate antes de empezar.' },
    { error: 'Dar por hecho que el ardor del día diez es una recaída.', correccion: 'Por el momento en que aparece, lo más probable es el rebote. Mira si va bajando.' },
    { error: 'Dar el plan y no volver a llamar.', correccion: 'Quienes tienen síntomas son los que más abandonan [10]. Llama en la primera semana sin el medicamento.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: 'Nombra tres situaciones en las que no propones dejar el IBP.', respuesta: 'Esofagitis grave en su historia, esófago de Barrett y riesgo alto de sangrado digestivo.' },
    { objetivo: 2, pregunta: 'Explica el rebote a alguien que cose, sin usar la palabra gastrina.', respuesta: 'Mientras el taller estuvo cerrado siguieron contratando costureras. Al abrir, trabajan todas a la vez. En unas semanas sobra gente y se van.' },
    { objetivo: 3, pregunta: '¿Qué cuatro cosas lleva un buen plan de retiro?', respuesta: 'Un escalón claro, un rescate en la mano, el aviso de lo que va a sentir y fechas de control.' },
    { objetivo: 3, pregunta: '¿Es mejor bajar de a poco o suspender de una vez?', respuesta: 'No está demostrado que una sea superior. Se escoge con la persona, según cómo le haya ido antes.' },
    { objetivo: 4, pregunta: '¿Cómo distingues un rebote de una recaída?', respuesta: 'El rebote aparece en las primeras semanas y va cediendo. Si a los dos meses sigue fuerte, hay que volver a buscar la razón.' },
  ],

  resumen: [
    'Primero la razón. **Si nadie puede nombrarla, hay una conversación pendiente.**',
    'No se propone en esofagitis grave, Barrett ni riesgo alto de sangrado, aunque la persona se sienta bien [4].',
    'El ardor de las primeras semanas suele ser un rebote: 44 de cada cien personas sanas lo sintieron [3].',
    'De a poco o de una vez, lo que no puede faltar es el aviso, el rescate y la llamada.',
  ],

  referencias: [
    HELGADOTTIR, WINDSOR, REIMER, AGA_RETIRO, ANDRAWES, BEERS, TAKEDA20, FREDERIKS, BOGHOSSIAN,
    ROMANO, ACG,
    MUHANA,
  ],

  keywords: [
    'deprescripción de IBP', 'cómo dejar el omeprazol', 'rebote de ácido', 'efecto rebote omeprazol', 'suspender omeprazol', 'retiro gradual de omeprazol',
    'uso a demanda', 'gastroprotección', 'esófago de Barrett', 'esofagitis erosiva', 'criterios de Beers', 'seguimiento farmacoterapéutico',
  ],
};
