/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Abdin 2025 (consenso europeo sobre
 *     fármacos que causan o empeoran la IC), Craciun 2026, Stolfo 2025, Lomeli 2024 y
 *     el caso de Pan 2024.
 *   Solo el resumen: Page 2016 (AHA), Huang 2019, Schmidt 2023, Zeng 2022 y George 2013.
 *
 * Zeng y George no coinciden: el primero halló más eventos cardiovasculares con
 * acetaminofén que contiene sodio; el segundo, en medicamentos con sodio en general,
 * no halló más insuficiencia cardíaca. La clase lo dice.
 *
 * NO se pudieron abrir las fichas técnicas ni las alertas del INVIMA.
 * Efrén, sus fechas y sus cifras son ficticios.
 */
import { ABDIN, CRACIUN, GEORGE, HUANG, LOMELI, PAGE, PAN, SCHMIDT, STOLFO, ZENG } from './fuentes.mjs';

export default {
  titulo: 'Fármacos que causan o empeoran la insuficiencia cardíaca',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Llevas varias clases aprendiendo qué ayuda a un corazón débil. Hoy vas a mirar la otra lista, la de los medicamentos que lo pueden tumbar. Es larga, y nadie se la sabe de memoria. Por eso no la vas a recitar: vas a aprender a reconocer cuatro maneras de hacer daño.' },
  objetivo: 'El objetivo de esta clase es que, frente a una persona que empeoró, sepas buscar el medicamento que pudo empujarla, entiendas cómo lo hizo y propongas una salida para el problema que ese medicamento trataba.',
  gancho: {
    titulo: 'Tres arreglos en seis semanas',
    texto: 'Efrén repara Willys en Sevilla, en el norte del Valle. Tiene sesenta y un años y una fracción de eyección de 35 %. En abril subía la loma del taller sin parar. Hoy es primero de junio, y entra con las botas desamarradas porque no le cierran. «Subí cuatro kilos sin comer más», cuenta. «Y duermo sentado». Jura que toma todo lo del corazón, y le crees. «Lo que pasa es que este mes me hice varios arreglos», dice, y va poniendo cajas sobre el mostrador. «Este para la espalda. Este para la pierna, que me corrientea. Y este para el hongo de las uñas».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una farmacéutica le muestra a un hombre canoso un blíster de tabletas y conversa con él en el mostrador.',
      pie: 'Una caja más, traída como si no tuviera importancia. A veces es la que explica todo.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/congestion-pulmonar-tras-trastuzumab.webp', ancho: 404, alto: 445,
      credito: { fuente: 'Pan Q, Zhao R, Graham-Hill S. Cureus. 2024;16(4):e59172, figura 1', url: 'https://doi.org/10.7759/cureus.59172', licencia: 'CC BY 4.0', cambios: 'Recorte: se quitaron los bordes negros con los datos del equipo.' },
      alt: 'Radiografía de tórax con el corazón ancho y vasos pulmonares gruesos; una flecha negra señala uno de ellos, a la izquierda de la imagen.',
      pie: 'Una mujer en tratamiento por cáncer de mama, el día que llegó a urgencias sin poder acostarse. El corazón se ve grande, y la flecha señala una arteria del pulmón ensanchada. Tres meses antes, su fracción de eyección era normal [8].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/ventriculo-con-fevi-de-cinco-tras-trastuzumab.webp', ancho: 583, alto: 435,
      credito: { fuente: 'Pan Q, Zhao R, Graham-Hill S. Cureus. 2024;16(4):e59172, figura 2', url: 'https://doi.org/10.7759/cureus.59172', licencia: 'CC BY 4.0', cambios: 'Recorte: se quitaron los datos del equipo y el trazo del electrocardiograma.' },
      alt: 'Ecografía del corazón: el ventrículo izquierdo aparece como una cavidad oscura y muy amplia.',
      pie: 'Su corazón por ecografía, en el momento de máxima contracción. La cavidad oscura debería verse pequeña, y sigue enorme: la fracción de eyección era de cinco por ciento. Los médicos atribuyeron la caída al trastuzumab, después de descartar otras causas. Antes había recibido también quimioterapia para una leucemia [8].',
    },
  ],
  activacion: [
    { pregunta: 'Efrén trae tres medicamentos nuevos. Antes de saber cuáles son, ¿qué dato le pedirías de cada uno?', respuesta: 'La fecha en que empezó. Si los síntomas aparecieron después, el medicamento entra a la lista de sospechosos. Si ya estaban, probablemente la causa es otra.' },
    { pregunta: '¿De cuántas maneras distintas se te ocurre que un medicamento pueda empeorar un corazón débil?', respuesta: 'En esta clase vas a trabajar con cuatro: hacer que el cuerpo guarde agua, quitarle fuerza a la contracción, desordenar el ritmo o dañar el músculo.' },
  ],
  objetivos: [
    'Clasificar un medicamento por la manera en que daña el corazón.',
    'Reconstruir con fechas la relación entre un medicamento y un empeoramiento.',
    'Explicar por qué los antiinflamatorios son el primer sospechoso y qué ofrecer a cambio.',
    'Decidir qué se suspende hoy, qué se consulta y qué no se debe tocar sin especialista.',
  ],
  conceptos: [
    { icono: 'Droplets', termino: 'Retención de sodio y agua', definicion: 'El riñón guarda más de lo que debería. El volumen sube, y el corazón tiene más que mover.' },
    { icono: 'Gauge', termino: 'Efecto inotrópico negativo', definicion: 'El medicamento le quita fuerza a la contracción. En un corazón que ya exprime poco, esa pérdida se nota.' },
    { icono: 'Flame', termino: 'Cardiotoxicidad', definicion: 'Daño directo de las células del músculo. Puede aparecer en horas o años después, y no siempre se devuelve [1].' },
    { icono: 'Pill', termino: 'AINE', definicion: 'Antiinflamatorio no esteroideo: ibuprofeno, naproxeno, diclofenaco, meloxicam, celecoxib y sus parientes. Muchos se compran sin fórmula.' },
    { icono: 'Shuffle', termino: 'Cascada de prescripción', definicion: 'Tratar el efecto adverso de un medicamento con otro, como si fuera una enfermedad nueva [2].' },
  ],
  mapa: {
    centro: 'Lo que empeora un corazón',
    ramas: [
      { titulo: 'Guarda agua', icono: 'Droplets', nodos: ['Antiinflamatorios', 'Pioglitazona', 'Corticoides'] },
      { titulo: 'Quita fuerza', icono: 'Gauge', nodos: ['Verapamilo y diltiazem', 'Itraconazol'] },
      { titulo: 'Cambia el ritmo', icono: 'Activity', nodos: ['Flecainida, propafenona', 'Dronedarona', 'Agonistas beta orales'] },
      { titulo: 'Daña el músculo', icono: 'Flame', nodos: ['Antraciclinas', 'Trastuzumab'] },
      { titulo: 'Cómo se busca', icono: 'Search', nodos: ['Fechas', 'Todo lo que toma', 'Qué trataba'] },
    ],
  },
  secciones: [
    {
      titulo: 'Se arma la línea de tiempo',
      parrafos: [
        'Un mecánico no abre el motor de una. Primero pregunta cuándo empezó el ruido. Tú haces lo mismo con Efrén.',
        'El primer arreglo fue el veinte de abril. Naproxeno, comprado en la tienda de la esquina, una en la mañana y otra en la noche. El segundo, el dos de mayo: pregabalina, formulada en medicina general por la ciática. El tercero, el diez de mayo: itraconazol, por unas uñas que llevaban años así. Se lo recomendó un conocido que lo había tomado.',
        '¿Y los síntomas? Las botas le apretaron en la primera semana de mayo. El ahogo al acostarse llegó hacia el veinte. **Los tres medicamentos estaban antes que el ahogo.** Eso no los condena. Los pone en la lista.',
        'Hay otra pregunta, y es la que menos se hace. ¿Dejó de tomar algo? ¿Cambió la comida, tuvo fiebre, le falló un pedido? No. Lo del corazón está completo. Entonces hay que mirar lo que llegó. Un consenso europeo de 2025 revisó las familias que pueden causar o empeorar esta enfermedad, y las tres cajas de Efrén aparecen ahí [1].',
      ],
    },
    {
      titulo: 'Cuatro maneras de dañar un motor',
      parrafos: [
        'La lista del consenso es larga. Antes hubo otra, de Estados Unidos, y también lo era [1,3]. No intentes memorizarla. Aprende a preguntar **qué le hace esto al motor**, y vas a reconocer incluso medicamentos que no conocías.',
        'La primera manera es echarle más peso. El riñón guarda sal y agua, y el corazón tiene que mover más. Así actúan los antiinflamatorios, la pioglitazona y los corticoides. Con estos últimos cuenta la dosis: entre más alta y más larga, más riesgo [1].',
        'La segunda es quitarle fuerza. Verapamilo y diltiazem frenan la entrada de calcio, que es la chispa de la contracción. Con fracción de eyección reducida se evitan. El amlodipino, que también es un calcioantagonista, no quita fuerza de esa manera. Se puede usar con cuidado, aunque hincha los tobillos [1].',
        'La tercera es desordenar el ritmo. Flecainida y propafenona, que se usan para arritmias, resultaron peligrosas en corazones enfermos. La dronedarona también [1]. Y los broncodilatadores en tableta o jarabe aceleran el pulso; por eso se prefieren inhalados y en la menor dosis que sirva [1].',
        'La cuarta es la más seria: dañar el músculo. Es lo que pueden hacer algunos tratamientos para el cáncer. Los vas a ver más adelante, porque la conducta cambia por completo.',
        'Algunos caben en dos casillas. No importa. **La casilla no es un examen. Es una pista sobre qué vigilar.**',
      ],
    },
    {
      titulo: 'El naproxeno de la esquina',
      parrafos: [
        'Empieza por el más común. En Taiwán revisaron a más de cinco mil seiscientas personas hospitalizadas por primera vez por insuficiencia cardíaca. Habían usado más antiinflamatorios en el mes anterior al ingreso que en un periodo de control. **El riesgo era alrededor de una vez y media mayor**, y los que se venden como más suaves con el estómago no se salvaban [4].',
        'Eso fue en gente sin diagnóstico previo. En quien ya tiene la enfermedad, el margen es menor. El consenso europeo habla de hasta el doble de hospitalizaciones en personas mayores, sobre todo si toman diuréticos [1].',
        '¿Por qué tanto? Porque el antiinflamatorio frena las prostaglandinas, y el riñón las necesita para mantener abiertas sus arterias y botar sal. Sin ellas, guarda agua. Y además le quita efecto a la furosemida y a los medicamentos que bloquean la angiotensina [1]. Es pisar el freno y el acelerador en la misma curva.',
        'Hay un dato que sirve para conversar. En Dinamarca siguieron a miles de personas después de un primer infarto o de un primer diagnóstico de falla cardíaca. El riesgo se concentró en quienes **empezaban** un antiinflamatorio después de ese momento. Con el diclofenaco fue el más alto; con el naproxeno, menor, pero no desapareció [5].',
        'Entonces, ¿qué le ofreces para la espalda? Acetaminofén en tableta común y, si el dolor es localizado, un antiinflamatorio en gel, que el consenso acepta como alternativa [1]. Calor, pausas y una faja prestada no son un consuelo: son parte del plan.',
        'Una aclaración sobre el acetaminofén efervescente. Trae sodio. Un estudio lo asoció con más eventos del corazón que la tableta común [6]. Otro, con muchos medicamentos que contienen sodio, no encontró más insuficiencia cardíaca, aunque sí más hipertensión [7]. No está resuelto. Como existe la tableta, no hace falta correr el riesgo.',
      ],
    },
    {
      titulo: 'Las uñas y la pierna',
      parrafos: [
        'El itraconazol parece el más inocente de los tres, porque es para unas uñas. Es el que menos se perdona. La agencia de Estados Unidos reunió cincuenta y ocho casos de insuficiencia cardíaca en personas que lo tomaban; trece murieron [1]. Muchos ya estaban enfermos del corazón, así que no se puede asegurar que él fuera la causa. Pero se sospecha que le quita fuerza a la contracción.',
        'La conclusión del consenso es corta: **evitarlo cuando ya hay insuficiencia cardíaca**, salvo que no exista otro antifúngico más seguro [1]. Con una infección que amenaza la vida, se discute. Con un hongo de las uñas, no hay nada que discutir. Y tiene otro defecto: frena la enzima que elimina muchos medicamentos, entre ellos la eplerenona, con la que está contraindicado [1].',
        'La pregabalina es distinta. Hincha las piernas y hace subir de peso, y hay reportes de corazones que empeoraron, sobre todo en personas mayores. No está prohibida. Se usa con precaución y vigilando el líquido [1]. Existe otra salida para el dolor de nervio, la duloxetina, y esa conversación es de quien la formuló.',
        'Ojo con una diferencia. El naproxeno lo compró él, y puede dejarlo hoy sin problema. **La pregabalina se la formularon, y no se deja de golpe.** Dos cajas, dos caminos.',
      ],
    },
    {
      titulo: 'Cuando el daño viene de lo que salva',
      parrafos: [
        'Hay medicamentos que dañan el corazón y aun así hay que usarlos. Las antraciclinas y el trastuzumab han cambiado la historia de varios cánceres. Lo que se hace es mirar el corazón antes, durante y después [1].',
        'Las antraciclinas tienen memoria. El daño se acumula con la dosis de toda la vida, y puede aparecer años más tarde. Por eso, si alguien de cincuenta años llega ahogándose, vale la pena preguntarle si tuvo un cáncer a los treinta.',
        'El trastuzumab actúa sobre un receptor que tiene el tumor, y que el corazón también usa para repararse. En un caso publicado, una mujer pasó de una fracción de eyección normal a una de cinco por ciento en doce semanas. Le retiraron el medicamento y empezó tratamiento para el corazón. Meses después iba en treinta y cinco [8].',
        'Aquí tu papel cambia. **No le dices que lo suspenda.** Le dices que ese ahogo se cuenta hoy, y llamas a oncología. Suspender un tratamiento para el cáncer es una decisión con dos platos en la balanza, y desde el mostrador solo ves uno.',
      ],
    },
    {
      titulo: 'Las botas amarradas',
      parrafos: [
        'Vuelves con Efrén. Duerme sentado y tiene cuatro kilos de más. Eso se ve hoy, no el mes entrante. Mientras le consiguen la cita prioritaria, llamas a su médico con la línea de tiempo en la mano: tres fechas, tres cajas y dos síntomas.',
        'Lo que sigue lo deciden entre los tres. El naproxeno se va, y Efrén lo deja sobre el mostrador. El itraconazol también, por orden del médico, que prefiere tratar esas uñas con algo que se aplique por fuera. La pregabalina se baja poco a poco, mientras buscan otra cosa para la pierna. Y la furosemida sube unos días, con exámenes de riñón y potasio.',
        '¿Cuál de las tres fue? Lo honesto es decir que no se sabe. **Pudo ser una, o la suma.** Por eso se reporta con las tres, sus fechas y la evolución. Con un paciente, alguien que reporta, un producto sospechoso y una reacción ya se puede empezar [9].',
        'La revisión de la guía de 2026 lo resume en una costumbre: en cada revisión preguntar por lo que no tiene fórmula, por las hierbas, los suplementos y los antibióticos recientes [10]. Con Efrén funcionó otra pregunta, más de taller: «¿Qué más le han arreglado desde la última vez?».',
        'A las dos semanas entra con las botas bien amarradas. Pesa lo de siempre. De una uña no quiere ni oír. «Con los años que llevo con ese hongo», dice, «y nunca me había quitado el aire».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Qué evitar, qué vigilar y qué se puede proponer',
      alt: 'Tabla de medicamentos que empeoran la insuficiencia cardíaca, con su mecanismo, la conducta y una alternativa.',
      columnas: ['Medicamento', 'Cómo daña', 'Conducta', 'Qué se puede proponer'],
      filas: [
        ['AINE, incluidos los coxib', 'Guarda sodio y agua', 'Evitar', 'Acetaminofén o AINE en gel'],
        ['Pioglitazona', 'Guarda sodio y agua', 'Evitar', 'iSGLT2 u otro con seguridad demostrada'],
        ['Saxagliptina', 'Más hospitalizaciones por IC', 'Evitar', 'Otro antidiabético'],
        ['Verapamilo y diltiazem', 'Quita fuerza', 'Evitar con fracción reducida', 'Lo define quien formula, según para qué era'],
        ['Itraconazol', 'Parece quitar fuerza', 'Evitar', 'Otro antifúngico'],
        ['Flecainida y propafenona', 'Cambia el ritmo', 'Evitar con fracción reducida', 'Decisión de cardiología'],
        ['Corticoides orales', 'Guarda sodio y agua', 'La menor dosis y el menor tiempo', 'Vigilar peso y presión'],
        ['Pregabalina', 'Hincha y sube de peso', 'Precaución', 'Duloxetina, si corresponde'],
        ['Claritromicina', 'Más eventos del corazón', 'Evitar si hay alternativa', 'Azitromicina u otro, según la infección'],
      ],
      nota: 'Todas las decisiones sobre lo formulado las toma quien formula. La tabla sirve para saber cuándo llamar.',
      fuente: 'referencia 1.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 1,
      titulo: 'Las seis semanas de Efrén',
      alt: 'Entre el 20 de abril y el primero de junio empezaron tres medicamentos; el edema apareció después del primero y el ahogo después de los tres.',
      hitos: [
        { cuando: '20 de abril', titulo: 'Naproxeno, sin fórmula', texto: 'Dos al día, por dolor de espalda.', tono: 'alerta' },
        { cuando: '2 de mayo', titulo: 'Pregabalina, formulada', texto: 'Por dolor de nervio en la pierna.', tono: 'alerta' },
        { cuando: 'Primera semana de mayo', titulo: 'No le cierran las botas', texto: 'Primer síntoma. Todavía no lo cuenta.', tono: 'alto' },
        { cuando: '10 de mayo', titulo: 'Itraconazol, recomendado', texto: 'Por hongos en las uñas.', tono: 'alerta' },
        { cuando: 'Hacia el 20 de mayo', titulo: 'No puede dormir acostado', texto: 'Ya hay congestión. Debió consultar aquí.', tono: 'alto' },
        { cuando: '1 de junio', titulo: 'Cuatro kilos más', texto: 'Llega al mostrador con las tres cajas.', tono: 'normal' },
      ],
      nota: 'El itraconazol no explica el edema de comienzos de mayo, porque todavía no lo tomaba. Sí pudo sumarse al ahogo.',
      fuente: 'elaboración propia para este caso.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Empezar un antiinflamatorio después de un infarto o de la falla cardíaca',
      alt: 'Frente a no usarlos, el riesgo aumentó 63 por ciento con diclofenaco, 31 por ciento con ibuprofeno y 19 por ciento con naproxeno.',
      eje: 'Aumento del riesgo de infarto, hospitalización por falla cardíaca o muerte, frente a no usarlo',
      barras: [
        { etiqueta: 'Diclofenaco', valor: 63, rotulo: '63 % más', tono: 'alto' },
        { etiqueta: 'Ibuprofeno', valor: 31, rotulo: '31 % más', tono: 'alerta' },
        { etiqueta: 'Naproxeno', valor: 19, rotulo: '19 % más', tono: 'alerta' },
      ],
      nota: 'Registros de Dinamarca, entre 1996 y 2018. Es un estudio de observación: muestra asociación y no prueba que uno sea seguro.',
      fuente: 'referencia 5.',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: 'Encontraste un medicamento que puede dañar: ¿y ahora?',
      alt: 'Con síntomas se remite el mismo día; lo comprado sin fórmula se detiene con alternativa; lo formulado se consulta; lo oncológico se comunica a oncología.',
      preguntas: [
        { pregunta: '¿Hay ahogo, edema nuevo o subió rápido de peso?', respuestas: [
          { cuando: 'Sí', hacer: 'Atención hoy. Envía la línea de tiempo con la persona.', tono: 'alto', sigue: true },
          { cuando: 'No', hacer: 'Hay tiempo para resolverlo antes de entregar.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Quién lo indicó?', respuestas: [
          { cuando: 'Lo compró por su cuenta', hacer: 'Explica por qué dejarlo y ofrece otra salida para el síntoma.', tono: 'normal', sigue: true },
          { cuando: 'Se lo formularon', hacer: 'Llama a quien formuló, con el riesgo y una propuesta.', tono: 'alerta', sigue: true },
          { cuando: 'Es para un cáncer', hacer: 'No se suspende desde la farmacia. Llama a oncología el mismo día.', tono: 'alto', sigue: true },
        ] },
        { pregunta: '¿Hubo daño?', respuestas: [
          { cuando: 'Sí, o lo sospechas', hacer: 'Reporta el evento con fechas y con todo lo que tomaba.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Registra la intervención y acuerda cuándo la revisas.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaboración propia con las referencias 1 y 9.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Antes de formular otro diurético',
      texto: 'Si alguien se hinchó después de un medicamento nuevo, primero se revisa ese medicamento. Agregar un diurético sin preguntar tapa la causa, y así empieza una cascada.',
      dato: '¿Qué empezó antes?',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'A una mujer con fracción de eyección de 32 % le formularon diltiazem para controlar el pulso. ¿Cuál es el problema principal?',
      opciones: [
        { texto: 'Le quita fuerza a la contracción de un corazón que ya exprime poco.', correcta: true, retro: 'Correcto. Es un calcioantagonista con efecto inotrópico negativo, y se evita con fracción reducida [1]. Llama a quien lo formuló.' },
        { texto: 'Le hace retener sal y agua, porque actúa igual que un antiinflamatorio.', correcta: false, retro: 'Esa es otra manera de hacer daño. El diltiazem frena la entrada de calcio en el músculo del corazón.' },
        { texto: 'Le destruye las células del músculo, y ese daño no se puede recuperar.', correcta: false, retro: 'Eso describe la cardiotoxicidad de algunos tratamientos para el cáncer. El diltiazem quita fuerza mientras se toma.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Alguien con insuficiencia cardíaca pide «el antiinflamatorio que sea suave, de los que no dañan el estómago». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que un coxib le sirve, porque al cuidar el estómago también cuida el corazón.', correcta: false, retro: 'No es así. Los coxib también hacen retener sodio, y en el estudio de Taiwán el riesgo no fue menor [4].' },
        { texto: 'Que lo tome con comida y solo tres días, porque así el riesgo desaparece.', correcta: false, retro: 'La comida no cambia lo que pasa en el riñón. Menos días es menos exposición, pero no es riesgo cero.' },
        { texto: 'Que el problema está en el riñón, no en el estómago, y que hay otra opción.', correcta: true, retro: 'Eso es. Lo que preocupa es que guarde sal y agua. Acetaminofén en tableta, o un gel si el dolor es localizado.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Busca al sospechoso en su ficha', texto: 'Abre el naproxeno y mira qué dice sobre el corazón y el riñón.', boton: 'Ver naproxeno', ruta: '/vademecum/naproxeno' },
    { titulo: 'El mismo problema, en una rodilla', texto: 'Resuelve casos de artrosis donde hay que quitar el dolor sin dañar lo demás.', boton: 'Resolver casos', ruta: '/casos-clinicos/artrosis' },
  ],
  ejemploResuelto: {
    titulo: 'La tos que terminó en edema',
    enunciado: 'Una mujer de setenta y tres años, con insuficiencia cardíaca y EPOC, tomó claritromicina y prednisolona de 40 mg al día por una exacerbación. Iban a ser cinco días. Hoy es el día dieciocho y sigue con la prednisolona, «porque me quitó hasta el dolor de las manos». Subió tres kilos y tiene edema. No tiene fiebre ni más tos.',
    pasos: [
      { titulo: 'Pon las fechas', accion: 'La claritromicina terminó el día siete. La prednisolona lleva dieciocho días.', porque: 'El edema empezó en la segunda semana, cuando solo quedaba una de las dos.' },
      { titulo: 'Busca la manera', accion: 'El corticoide hace retener sodio y agua.', porque: 'Con dosis altas o prolongadas el riesgo crece. El tratamiento corto con control médico es otra historia [1].' },
      { titulo: 'Pregunta por qué sigue', accion: 'Descubres que le quitó un dolor de manos que nunca había contado.', porque: 'Si no se trata ese dolor, va a volver a la prednisolona o a un antiinflamatorio.' },
      { titulo: 'No lo cortes tú', accion: 'La remites hoy y avisas que lleva dieciocho días con 40 mg.', porque: 'Después de varias semanas, retirar un corticoide de golpe puede ser peligroso. Cómo se baja lo define quien la trata.' },
      { titulo: 'Deja claro el futuro', accion: 'Escribes en la hoja cuántos días dura cada tratamiento para una crisis.', porque: 'La fórmula decía cinco días, pero la caja traía más tabletas.' },
    ],
    conclusion: 'El médico organizó el retiro del corticoide, ajustó el diurético unos días y pidió una valoración por el dolor de manos. Se reportó como evento relacionado con el uso prolongado.',
  },
  practica: {
    titulo: 'Cuatro cajas, una sola bolsa',
    objetivo: [1, 4],
    enunciado: 'Una familia trae la bolsa de su papá, de sesenta y seis años, con fracción de eyección de 30 %. Está estable, sin edema. Adentro hay: pioglitazona, formulada por medicina interna; diclofenaco efervescente, comprado; amlodipino, para la presión; y una cita de quimioterapia para la otra semana, con doxorrubicina en el papel. Quieren saber «cuáles le hacen daño».',
    preguntas: ['¿De qué manera podría dañar cada uno?', '¿Con cuál se puede actuar hoy mismo?', '¿Qué haces con la doxorrubicina?'],
    pistas: ['Uno de los cuatro no es de los que más preocupan, aunque hinche los tobillos.', 'Fíjate en cuál no tiene fórmula. Y en que la palabra «efervescente» trae algo más.', 'Todavía no se la han aplicado. Alguien en oncología necesita un dato.'],
    solucion: [
      'La pioglitazona y el diclofenaco hacen retener sodio y agua; el efervescente, además, puede traer sodio. La doxorrubicina puede dañar el músculo. El amlodipino puede hinchar los tobillos sin quitar fuerza de manera importante.',
      'Con el diclofenaco: lo compraron ellos. Explica por qué dejarlo y busca otra salida para el dolor.',
      'La pioglitazona se consulta hoy con quien la formuló. Está indicado evitarla en insuficiencia cardíaca, aunque él se sienta bien.',
      'Llama a oncología antes de la cita y confirma que conocen la fracción de eyección de 30 %. No le digas a la familia que cancele: puede haber otro esquema o un plan de vigilancia, y esa decisión no es de la farmacia.',
    ],
  },
  caso: {
    titulo: 'Un diurético para los tobillos',
    objetivo: 2,
    contexto: 'Un hombre de setenta años con insuficiencia cardíaca y fracción de eyección de 55 % llega con una fórmula nueva de furosemida «para la hinchazón». Hace cinco semanas empezó pregabalina por un herpes. Los tobillos se hincharon a la segunda semana. Duerme acostado, camina igual que siempre y pesa un kilo más.',
    pregunta: '¿Qué haces antes de entregar?',
    opciones: [
      { texto: 'Entregas la furosemida, porque el edema en esta enfermedad siempre es congestión.', correcta: false, retro: 'No siempre. No tiene ahogo, duerme acostado y hay un medicamento que hincha, con una fecha que coincide.' },
      { texto: 'Le pides que suspenda hoy la pregabalina y que espere a que baje el edema.', correcta: false, retro: 'Puede ser la causa, pero está formulada y no conviene dejarla de golpe. Además hay que confirmar que no hay congestión.' },
      { texto: 'Le entregas la mitad de la dosis de furosemida, mientras confirmas el origen.', correcta: false, retro: 'Cambiar la dosis no te corresponde, y seguirías tratando un efecto adverso como si fuera otra enfermedad.' },
      { texto: 'Llamas a quien la formuló, con las dos fechas, para revisar primero la pregabalina.', correcta: true, retro: 'Correcto. Es una posible cascada. Quizá decidan bajar la pregabalina, o quizá quieran examinarlo antes. En los dos casos, la furosemida deja de ser una respuesta automática.' },
    ],
  },
  errores: [
    { error: 'Pensar que un medicamento sin fórmula no puede descompensar a nadie.', correccion: 'Los antiinflamatorios se compran en una tienda, y son de los que más se asocian con hospitalizaciones [1,4].' },
    { error: 'Cambiar un antiinflamatorio por un coxib para proteger el corazón.', correccion: 'Los dos hacen retener sodio. La alternativa está en otra familia o en la piel.' },
    { error: 'Culpar siempre al medicamento más nuevo.', correccion: 'Escribe las fechas de todos y las de los síntomas. A veces el responsable llevaba dos semanas callado.' },
    { error: 'Decirle a alguien con cáncer que suspenda su tratamiento por un ahogo.', correccion: 'El ahogo se atiende hoy, y la suspensión la decide oncología con cardiología.' },
    { error: 'Quitar el medicamento y dejar el síntoma sin respuesta.', correccion: 'El dolor vuelve, y con él la caja. Toda suspensión necesita una alternativa.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las cuatro maneras de dañar el corazón que viste?', respuesta: 'Hacer que guarde sal y agua, quitarle fuerza a la contracción, desordenar el ritmo y dañar el músculo.' },
    { objetivo: 2, pregunta: '¿Qué fechas necesitas para sospechar de un medicamento?', respuesta: 'La de inicio de cada medicamento, la de cada síntoma y la de cualquier cambio en lo que ya tomaba.' },
    { objetivo: 3, pregunta: '¿Por qué un antiinflamatorio descompensa?', respuesta: 'Porque el riñón guarda sodio y agua sin sus prostaglandinas, y porque le quita efecto a los diuréticos y a los bloqueadores de la angiotensina.' },
    { objetivo: 3, pregunta: '¿Qué puedes ofrecer para un dolor de espalda?', respuesta: 'Acetaminofén en tableta común, un antiinflamatorio en gel si es localizado, medidas físicas y una valoración si no cede.' },
    { objetivo: 4, pregunta: '¿Qué se puede dejar hoy y qué hay que consultar?', respuesta: 'Lo que la persona compró por su cuenta se puede dejar hoy. Lo formulado se consulta con quien lo indicó, y lo oncológico con oncología.' },
  ],
  resumen: [
    'Un medicamento puede guardar agua, quitar fuerza, desordenar el ritmo o dañar el músculo.',
    'La línea de tiempo vale más que la memoria: fechas de cajas contra fechas de síntomas.',
    'Los antiinflamatorios son el primer sospechoso, incluidos los coxib [1,4].',
    'Itraconazol, pioglitazona, verapamilo y diltiazem obligan a llamar antes de entregar [1].',
    'Lo que se quita se reemplaza, y lo que hizo daño se reporta.',
  ],
  referencias: [ABDIN, STOLFO, PAGE, HUANG, SCHMIDT, ZENG, GEORGE, PAN, LOMELI, CRACIUN],
  keywords: ['fármacos que empeoran la insuficiencia cardíaca', 'antiinflamatorios', 'itraconazol', 'pregabalina', 'pioglitazona', 'verapamilo', 'cardiotoxicidad', 'trastuzumab', 'cascada de prescripción'],
};
