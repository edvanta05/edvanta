/**
 * Introducción a la unidad 5: servicio farmacéutico y trabajo en equipo. Unidad 5, clase 27.
 *
 * El caso de Cayetano Achury es ficticio, construido para estudiar.
 *
 * Texto completo: Londoño 2021 (Medellín), Gastens 2025, Matsumoto 2024, Giacona 2026 (guía AHA/ACC 2025),
 * Zeniodi 2026 (guías europeas), el capítulo 10 del Decreto 780 de 2016 y las partes citadas del manual de
 * la Resolución 1403 de 2007. Feitosa 2024 ya se leyó para la unidad 1.
 * Solo el resumen: López-López 2026 (JAMA), Sugita 2026 (Cochrane), Amariles 2012 y Machado-Duque 2015.
 *
 * El protocolo de la sección 5 es una propuesta de esta clase armada con esas fuentes. No es un documento oficial.
 */
import { medellin, jamacol, res1403, decreto780, gastens, matsumoto, telefarmacia, feitosa, giacona, zeniodi, inercia, emdader } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: el servicio farmacéutico y el trabajo en equipo en el control de la HTA',
  estiloCitas: 'vancouver',
  duracion: '14 minutos de lectura',
  bienvenida: { texto: 'Te damos la bienvenida a la quinta unidad del Curso de Farmacoterapia de la Hipertensión Arterial. Ya conoces los medicamentos y sabes cuándo se escoge cada uno. Ahora viene lo que pasa después de la fórmula: si la persona vuelve, si entiende, si algo le hizo daño y quién se entera. Empezamos en Arauca, con un estante lleno de bolsas que nadie reclamó. De esta clase sales con un protocolo de una página para tu farmacia.' },
  objetivo: 'Al terminar, vas a saber qué le toca a la farmacia dentro del equipo que controla la presión, qué le permite la norma colombiana y cómo escribir un protocolo que alguien pueda seguir un lunes por la mañana.',
  gancho: {
    titulo: 'El nombre que falta',
    texto: 'Viernes por la tarde en Arauca. Ordenas el estante de los pedidos listos y encuentras una bolsa con polvo. Cayetano Achury, losartán y amlodipino. Lleva nueve semanas ahí. Buscas su historia: este año su médica lo vio tres veces y tres veces escribió lo mismo, **«presión sin controlar»**. En la última anotó que pensaba agregar un tercer medicamento. Enfermería midió bien. La médica escogió bien. Y las cajas están en tu mano. ¿Quién tenía que darse cuenta?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/equipo-carrera-farmaceutica.webp', ancho: 1920, alto: 768,
      alt: 'Tres profesionales de la salud conversan de pie, con batas y documentos en la mano.',
      pie: 'El control de la presión se reparte entre varias personas. El problema empieza cuando cada una cree que otra ya preguntó.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/eco-corazon-con-pared-engrosada-hta.webp', ancho: 505, alto: 410,
      credito: { fuente: 'Ciacaru A, Tusa A, Magdas A, et al. Eur Heart J Case Rep. 2024;8(3):ytae116, figura 2', url: 'https://doi.org/10.1093/ehjcr/ytae116', licencia: 'CC BY 4.0', cambios: 'recorte del original' },
      alt: 'Imagen de ultrasonido del corazón en la que se ven las cavidades oscuras y una pared más gruesa de lo normal.',
      pie: 'Corazón de una mujer de 48 años con hipertensión y fibrilación auricular. La pared está un poco engrosada, y ella tenía además una alteración genética. Este daño no se ve en el mostrador. Por eso la farmacia necesita al resto del equipo.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/dibujo-dedo-sobre-camara-del-telefono.webp', ancho: 764, alto: 445,
      credito: { fuente: 'Sagirova Z, Kuznetsova N, Gogiberidze N, et al. Sensors (Basel). 2021;21(10):3525, figura 2', url: 'https://doi.org/10.3390/s21103525', licencia: 'CC BY 4.0', cambios: 'sin cambios' },
      alt: 'Dibujo de una mano que sostiene un teléfono con una funda especial y apoya un dedo sobre un sensor.',
      pie: 'Una funda de teléfono que calcula la presión sin brazalete. Quienes la probaron con quinientas personas piden más estudios. En tu protocolo entra el tensiómetro de brazo validado, y esto se queda afuera por ahora.',
    },
  ],
  activacion: [
    { pregunta: 'Piensa en una farmacia que conozcas. Si alguien deja de reclamar su medicamento, ¿a los cuántos días lo nota una persona?', respuesta: 'En muchas, nunca. El sistema lo sabe, pero nadie lo mira. Ese hueco es el centro de esta clase.' },
    { pregunta: '¿Crees que la farmacia puede cambiar el resultado de un tratamiento sin cambiar la fórmula?', respuesta: 'Sí, y está medido en decenas de ensayos. Al final vas a poder decir cuánto y con qué actividades.' },
  ],
  objetivos: [
    'Describir qué aporta cada integrante del equipo y qué información solo tiene la farmacia.',
    'Distinguir lo que la norma colombiana obliga, permite y prohíbe a quien dispensa.',
    'Explicar con cifras prudentes qué logra un farmacéutico en el control de la presión.',
    'Armar un protocolo breve para medir, decidir, registrar y buscar a quien no volvió.',
  ],
  conceptos: [
    { icono: 'ClipboardCheck', termino: 'Dispensación', definicion: 'Entregar el medicamento e informar cómo usarlo bien. En Colombia incluye las dos cosas [1].' },
    { icono: 'Users', termino: 'Atención farmacéutica', definicion: 'Asistencia de un químico farmacéutico a una persona o un grupo, con seguimiento de su tratamiento [1,2].' },
    { icono: 'FileText', termino: 'Perfil farmacoterapéutico', definicion: 'Registro de los medicamentos de una persona y de cómo le va con ellos. Lo lleva la farmacia [1].' },
    { icono: 'UserCheck', termino: 'Atención en equipo', definicion: 'Varias profesiones con tareas repartidas, un plan común y alguien que avisa cuando el plan falla [3].' },
  ],
  mapa: {
    centro: 'La farmacia en el equipo',
    ramas: [
      { titulo: 'Lo que ve', icono: 'Eye', nodos: ['Quién no volvió', 'Qué más compra', 'Qué no entendió'] },
      { titulo: 'La norma', icono: 'Landmark', nodos: ['Informar', 'Consultar el error', 'No cambiar la fórmula'] },
      { titulo: 'La prueba', icono: 'LineChart', nodos: ['95 ensayos', 'Cinco puntos menos', 'Mejor con agenda'] },
      { titulo: 'El protocolo', icono: 'ClipboardList', nodos: ['Medir', 'Decidir', 'Anotar', 'Buscar'] },
      { titulo: 'El mensaje', icono: 'Route', nodos: ['Qué pasa', 'Desde cuándo', 'Qué pides'] },
    ],
  },
  secciones: [
    {
      titulo: 'El que cabalga de último',
      parrafos: [
        'Lo llamas al número que dejó autorizado. Contesta con viento de fondo. Cayetano tiene 61 años y toda la vida ha llevado ganado por el llano.',
        '«Doctora, no me regañe», dice, creyendo que es su médica. Le aclaras que llamas de la farmacia y que no hay regaño. Quieres saber qué pasó. Y para romper el hielo le preguntas cómo se lleva mil reses de un hato a otro sin perder ninguna.',
        'Se le alegra la voz. «Adelante va el **cabrestero**, que canta y abre camino. A los lados van otros, para que no se abran. Y atrás, comiendo polvo, va el **culatero**. Ese recoge la que se cansó, la que se metió al monte. Si el culatero se duerme, uno llega con el ganado incompleto y nadie sabe dónde quedó».',
        'Ahí tienes la unidad entera. En la hipertensión sobran personas mirando hacia adelante. Falta alguien atrás. En barrios populares de Medellín visitaron casa por casa a casi mil novecientos adultos. Entre quienes ya sabían que tenían la presión alta, uno de cada siete no estaba yendo a los controles. Y **cuatro de cada diez no tomaban el medicamento como se lo habían indicado** [4].',
        'Esas personas no llaman para avisar que se quedaron. Simplemente dejan una bolsa con polvo.',
      ],
    },
    {
      titulo: 'Cada quien en su puesto',
      parrafos: [
        '¿Quién hace qué? Medicina confirma el diagnóstico, fija la meta y formula. Enfermería mide, educa y da continuidad. Hay agentes comunitarios que entran a las casas. La persona pone lo más difícil, que es tomarse una tableta diaria por algo que no duele.',
        'Cuando ese grupo trabaja con un plan común, se nota. Un ensayo de 2026 comparó cuarenta centros de atención primaria de **Colombia y Jamaica**. En unos se entregaron combinaciones en una sola tableta, sin costo, y se organizó al equipo. Hubo entrenamiento, acompañamiento, medida en la casa y revisión de los resultados. En los otros siguió la atención de siempre [3].',
        'A los dieciocho meses, la sistólica bajó diecinueve puntos en el primer grupo y nueve en el segundo. Llegaron a menos de 130 sobre 80 **siete de cada diez** personas, contra tres de cada diez. Las hospitalizaciones y muertes no aumentaron [3].',
        'Ahora, una aclaración honesta. De ese estudio leímos el resumen, y habla de médicos y enfermeras. No menciona a la farmacia. Tampoco permite saber qué parte del resultado vino de la tableta única y qué parte del equipo. Sirve para defender el trabajo en grupo. No sirve para decir que lo hizo un farmacéutico.',
        '¿Y qué ve la farmacia que los demás no ven? Tres cosas. Quién dejó de venir. Qué más compra, desde un antiinflamatorio hasta unas gotas para la nariz. Y qué no entendió, porque lo pregunta cuando ya salió del consultorio.',
      ],
    },
    {
      titulo: 'Lo que la norma pide y lo que prohíbe',
      parrafos: [
        'En Colombia el servicio farmacéutico tiene reglas escritas. Las dos que más vas a usar son el **Decreto 780 de 2016** y la **Resolución 1403 de 2007**, con su manual. Vale la pena abrirlas una vez, porque aclaran discusiones de años.',
        'El decreto obliga a quien dispensa a explicar. No basta con entregar la caja. Hay que decir cómo se guarda, cómo se mide la dosis, con qué alimentos o medicamentos choca, qué efectos puede dar y **por qué importa no abandonarlo** [1]. También ordena algo que mucha gente vive como un atrevimiento. Si ves un posible error en la fórmula, no la entregas hasta consultar a quien la escribió [1].',
        'Y pone límites. No puedes cambiar el principio activo, la dosis, la frecuencia ni la cantidad. Tampoco recomendar medicamentos por tu cuenta, ni empujar a alguien a comprar un sustituto. La información de la persona es reservada [1]. Por eso la llamada a Cayetano se hizo al número que él autorizó, y no a la vecina.',
        'El manual va un paso más allá y habla de **atención farmacéutica**. Es un servicio con entrevista, registro y seguimiento. Lo presta un químico farmacéutico, y el tecnólogo en regencia lo apoya. Al decir a quiénes ofrecerlo, el manual da ejemplos. Uno de ellos es, literalmente, los hipertensos. También nombra a quien toma muchos medicamentos, a quien no cumple y a las personas mayores [2].',
        'Dicho de otro modo: buscar a Cayetano no es un favor. Está en el manual desde 2007.',
      ],
    },
    {
      titulo: 'Cuánto pesa el culatero',
      parrafos: [
        'Alguien en tu institución va a preguntar si eso sirve. Ten lista la respuesta.',
        'Un grupo juntó **noventa y cinco ensayos** con más de treinta y un mil personas. Cuando participaba un farmacéutico, la sistólica bajaba unos **cinco puntos** más [5]. En la unidad uno te hablamos de siete. Son análisis distintos, con estudios distintos, y ambos apuntan para el mismo lado. Si citas uno, di de cuál hablas.',
        'Más útil que el promedio es mirar qué hacían. Casi todos educaban a la persona. La mitad le devolvía información a quien formula. Una cuarta parte usaba recordatorios. El efecto tendía a ser mayor cuando el trabajo era en conjunto y cuando **el prescriptor recibía el aviso** [5]. Educar y no contarle a nadie es quedarse a mitad de camino.',
        'Hay otro detalle que cambia una agenda. Al estudiar el seguimiento por teléfono o por internet, la presión bajó casi nueve puntos cuando las llamadas estaban programadas. Si se llamaba solo cuando hacía falta, bajó tres [6]. **Una fecha en el calendario le ganó a «cualquier cosa me avisa».** Una revisión más reciente encontró un beneficio parecido a distancia, y advierte que la certeza es baja [7].',
        'En España, a personas con riesgo cardiovascular les hicieron seguimiento en la farmacia durante ocho meses. Llegó a la meta de presión la mitad. Con la atención habitual, cuatro de cada diez [8]. Es una mejora real y modesta. Cuéntala así, sin adornos.',
      ],
    },
    {
      titulo: 'El protocolo que quedó pendiente',
      parrafos: [
        'En la primera unidad quedó una deuda. La guía brasileña de medición reconoce que la farmacia sirve para detectar personas con la presión alta. También dice que falta un protocolo para hacerlo [9]. Este es un punto de partida. Cabe en una hoja, y tu institución lo debe aprobar.',
        '**Medir.** Cinco minutos de reposo, brazalete del tamaño correcto y dos lecturas. Se anotan los números, el brazo y la hora.',
        '**Decidir.** Con más de 180, o el número pequeño por encima de 120, se repite. Si se confirma y hay dolor en el pecho, ahogo, debilidad, cara torcida o visión borrosa, la persona va a urgencias [10]. Si no hay síntomas, la valoran pronto y nadie intenta bajarla de golpe. Con 140 sobre 90 o más, sale con un papel y una cita. En esa cifra se encuentran las guías europeas y la estadounidense [10,11]. Una lectura en el mostrador sigue siendo una sospecha.',
        '**Anotar.** Si no queda escrito, la próxima persona que atienda empieza de cero.',
        '**Buscar.** Una vez por semana, siempre el mismo día, alguien con nombre propio revisa quién no vino. Llama, pregunta y escucha. Ese es el paso que casi ninguna hoja trae, y es el del culatero.',
        'Mira que ningún paso dice «subir la dosis» ni «cambiar la tableta». Si tu protocolo lo dijera, estaría por fuera de la norma.',
      ],
    },
    {
      titulo: 'Un mensaje de cuatro renglones',
      parrafos: [
        '¿Qué le pasó a Cayetano? No era olvido ni miedo. El hato queda a tres horas de Arauca. La farmacia le entregaba entre semana, y él solo baja un sábado al mes a vender queso. Fue dos veces, encontró cerrado y no insistió. A su médica no se lo contó, porque le dio pena. «Ella tan querida, y yo haciéndole perder el tiempo».',
        'Viene ese sábado. La primera lectura da 160 sobre 94, y la segunda, 156 sobre 92. No siente nada raro. Le entregas las cajas, repasan cómo se toman y le escribes a su médica cuatro renglones. **Qué pasa:** lleva nueve semanas sin el tratamiento. **Desde cuándo y por qué:** no coinciden los horarios de entrega. **Qué hice:** acordamos el primer sábado de cada mes. **Qué te pido:** que lo valores antes de agregar el tercero.',
        'Ese último renglón pesa. En veinte ciudades de Colombia revisaron más de mil consultas de hipertensión. Cuando la meta no se cumplía, **ocho de cada diez veces no se cambió nada** [12]. Podría parecer descuido. A veces falta un dato, y ese dato estaba en un estante.',
        'La médica dejó los dos medicamentos y pidió control en un mes. Al volver, Cayetano marcó 134 sobre 82. Mejor, todavía sin llegar. Ahora sí se puede decidir si hace falta algo más, porque se está midiendo un tratamiento que sí se toma.',
        'Antes de irse mira el estante. Hay otras once bolsas. «Bueno», dice, y se acomoda el sombrero, «le quedan once por recoger».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'Quién ve qué',
      alt: 'Cuatro puestos del equipo con la información que cada uno tiene: medicina, enfermería, farmacia y la persona en su casa.',
      origen: 'La persona sale con una fórmula nueva',
      nodos: [
        { icono: 'ClipboardCheck', titulo: 'Medicina', efecto: 'Ve la meta y el diagnóstico', texto: 'Decide el tratamiento. Muchas veces no sabe si se reclamó.', tono: 'normal' },
        { icono: 'Activity', titulo: 'Enfermería', efecto: 'Ve la medida repetida', texto: 'Educa y nota los cambios de una visita a otra.', tono: 'normal' },
        { icono: 'Pill', titulo: 'Farmacia', efecto: 'Ve quién no volvió', texto: 'También ve qué más compra y qué no entendió.', tono: 'bien' },
        { icono: 'Hand', titulo: 'La persona', efecto: 'Ve lo que pasa en su casa', texto: 'Si nadie le pregunta sin juzgar, no lo cuenta.', tono: 'alerta' },
      ],
      resultado: 'Cada quien tiene un pedazo. Si no se comparte, la presión sigue alta y todos creen que hicieron su parte.',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Tres columnas para pegar en la pared',
      alt: 'Tabla con lo que la norma obliga, lo que permite y lo que prohíbe a quien dispensa en Colombia.',
      columnas: ['Se debe', 'Se puede', 'No se puede'],
      filas: [
        ['Explicar uso, choques y efectos', 'Ofrecer seguimiento, si lo dirige un químico farmacéutico', 'Cambiar dosis o frecuencia'],
        ['Consultar un posible error antes de entregar', 'Avisar al equipo lo que se encontró', 'Cambiar el medicamento formulado'],
        ['Guardar la reserva', 'Llamar a quien autorizó el contacto', 'Contarle el caso a un vecino'],
      ],
      nota: 'La columna del medio resume el manual y añade dos prácticas de esta clase: avisar y llamar con autorización.',
      fuente: 'Decreto 780 de 2016 [1] y Resolución 1403 de 2007 [2].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Con fecha o sin fecha',
      alt: 'Barras con la bajada de la presión sistólica según el tipo de seguimiento a distancia: 8,9 milímetros con llamadas programadas y 3,2 cuando se llama solo si hace falta.',
      eje: 'Milímetros que bajó de más la sistólica',
      barras: [
        { etiqueta: 'Llamadas programadas', valor: 8.89, rotulo: '8,9', tono: 'bien' },
        { etiqueta: 'Solo si hace falta', valor: 3.23, rotulo: '3,2', tono: 'alerta' },
      ],
      nota: 'Trece ensayos con casi cuatro mil personas, comparados con la atención habitual.',
      fuente: 'Referencia [6].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Protocolo del mostrador',
      alt: 'Flujo para decidir qué hacer con una presión alta tomada en la farmacia, según el número y los síntomas.',
      preguntas: [
        { pregunta: 'Dos lecturas con reposo. ¿Más de 180, o más de 120 el número pequeño?', respuestas: [
          { cuando: 'Sí, y hay síntomas graves', hacer: 'Urgencias ahora. No la dejes ir sola.', tono: 'alto' },
          { cuando: 'Sí, sin síntomas', hacer: 'Repite tras unos minutos. Si sigue, valoración médica pronta. No bajarla de golpe.', tono: 'alto' },
          { cuando: 'No', hacer: 'Mira el escalón que sigue.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿140 sobre 90 o más?', respuestas: [
          { cuando: 'Sí, sin diagnóstico', hacer: 'Es una sospecha. Papel con las lecturas y cita para confirmar.', tono: 'alerta' },
          { cuando: 'Sí, y ya toma tratamiento', hacer: 'Pregunta cómo lo toma y avisa a su equipo.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Anota y mira si ya tiene diagnóstico.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿130 sobre 80 o más?', respuestas: [
          { cuando: 'Sí, y toma tratamiento', hacer: 'Puede estar por encima de su meta. Va anotado a su próximo control.', tono: 'normal' },
          { cuando: 'Sí, sin tratamiento', hacer: 'Merece un control médico. Dale los números escritos.', tono: 'normal' },
          { cuando: 'No', hacer: 'Felicita, anota y recuerda la fecha de entrega.', tono: 'bien' },
        ] },
      ],
      nota: 'Propuesta de esta clase para que tu institución la adapte y la apruebe. Los plazos los define cada servicio.',
      fuente: 'Umbrales de las referencias [10,11].',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'recuerda', titulo: 'Los cuatro renglones',
      texto: 'Qué pasa. Desde cuándo y por qué. Qué hice. Qué te pido. Si el mensaje no trae la última parte, quien lo lee no sabe que espera una respuesta.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'La médica de Cayetano está por agregar un tercer medicamento. ¿Qué dato de la farmacia cambia esa decisión?',
      opciones: [
        { texto: 'Que no reclama los otros dos hace nueve semanas', correcta: true, retro: 'Exacto. No falló el tratamiento: no ha empezado. Ese dato solo lo tenía el estante.' },
        { texto: 'Que el tercer medicamento cuesta más que los otros', correcta: false, retro: 'El precio importa, pero primero hay que saber si los dos que ya tiene están llegando a su boca.' },
        { texto: 'Que en la farmacia la presión suele salir más baja', correcta: false, retro: 'No hay motivo para suponerlo, y no explica tres consultas con la presión alta.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Llega una fórmula de losartán de 50 miligramos «cada 4 horas». Crees que querían escribir otra cosa. ¿Qué haces?',
      opciones: [
        { texto: 'Rotulo «una vez al día», que es como se usa casi siempre', correcta: false, retro: 'Quizá acertarías. Aun así, estarías cambiando la frecuencia de una fórmula ajena, y eso está prohibido.' },
        { texto: 'Lo entrego como está escrito y le digo que pregunte', correcta: false, retro: 'Le pasas a la persona un problema que descubriste tú, con la caja abierta en la mano.' },
        { texto: 'No lo entrego todavía y consulto a quien lo formuló', correcta: true, retro: 'Así lo ordena el decreto. Anota la hora, con quién hablaste y qué se aclaró.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'La gerente te pide una frase sobre la utilidad de tu servicio. ¿Cuál puedes defender?',
      opciones: [
        { texto: '«El farmacéutico controla a siete de cada diez personas con presión alta»', correcta: false, retro: 'Ese dato es de un estudio con tableta única y equipo de médicos y enfermeras. No es tuyo.' },
        { texto: '«Con seguimiento farmacéutico la sistólica baja unos cinco puntos más»', correcta: true, retro: 'Es el promedio de noventa y cinco ensayos. Puedes agregar que mejora si se avisa a quien formula.' },
        { texto: '«Está demostrado que el seguimiento por teléfono evita infartos»', correcta: false, retro: 'Lo que se midió fue la presión, y la certeza es baja. No prometas lo que nadie probó.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Practica la explicación',
      texto: 'Abre la ficha del losartán y escribe en tres frases lo que el decreto te obliga a explicar: cómo se toma, con qué choca y qué efecto hay que avisar.',
      boton: 'Ver el losartán', ruta: '/vademecum/losartan',
    },
    {
      titulo: 'Usa tu protocolo en un caso',
      texto: 'Resuelve el caso de hipertensión con la hoja de esta clase al lado. Fíjate en qué momento te haría falta avisarle a alguien.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/hipertension-arterial',
    },
  ],
  ejemploResuelto: {
    titulo: 'Un viernes con veinte nombres',
    enunciado: 'Es el día de buscar a quienes no volvieron. Tu lista trae veinte personas con hipertensión que debían reclamar esta semana. Quince ya vinieron. De las cinco que faltan, una cambió de ciudad, dos no contestan, una dice que la suspendieron porque le subió el potasio y otra que «ya se curó».',
    pasos: [
      { titulo: 'Cuenta bien', accion: 'Quien cambió de ciudad sale de la lista. Quedan 19 personas y vinieron 15.', porque: 'Quince de diecinueve son 79 de cada 100. Si la dejas adentro, castigas el indicador por alguien que ya no atiendes.' },
      { titulo: 'Separa lo clínico', accion: 'La del potasio no abandonó: le suspendieron el medicamento. Pregunta qué le dejaron y para cuándo es el control.', porque: 'Es una decisión del equipo. Lo que hay que cuidar es que no se quede sin tratamiento.' },
      { titulo: 'Escucha a quien «se curó»', accion: 'Le preguntas qué le hizo pensarlo y le cuentas por qué la presión está bien.', porque: 'Casi siempre está bien porque la toma. Avisas a su equipo si decide no seguir.' },
      { titulo: 'Pon fecha a quienes no contestan', accion: 'Dos intentos más, en otro horario. Luego una nota al equipo.', porque: 'Sin fecha, el viernes que viene vuelven a aparecer y nadie sabe qué se hizo.' },
    ],
    conclusion: 'De cinco ausencias, solo una era abandono seguro. Sin la llamada, las cinco se veían iguales.',
  },
  practica: {
    titulo: 'La hoja de Puerto Rondón', objetivo: [2, 4],
    enunciado: 'Una farmacia de Puerto Rondón te muestra su protocolo. Dice así: «Tomar la presión al llegar. Si está alta, entregar una tableta extra de lo que tome. Si está muy alta, acostar a la persona y esperar a que baje. Anotar solo si pasa de 180. Llamar a los familiares si no vuelve».',
    preguntas: [
      '¿Qué frases violan la norma y cuál de ellas es la más peligrosa?',
      '¿Qué le falta a la forma de medir?',
      'Reescribe el protocolo en cuatro renglones.',
    ],
    pistas: [
      'Una frase cambia la dosis y otra comparte información.',
      'Piensa en qué hizo la persona los cinco minutos antes.',
      'Medir, decidir, anotar, buscar.',
    ],
    solucion: [
      'La tableta extra cambia la dosis formulada y puede bajar la presión de golpe. Es la más peligrosa. Llamar a familiares sin autorización rompe la reserva. Y «acostar y esperar» deja sin urgencias a quien tenga dolor en el pecho o debilidad.',
      'Falta el reposo de cinco minutos, el brazalete correcto y una segunda lectura. Tomarla «al llegar» infla el número.',
      'Podría quedar así. Uno: cinco minutos de reposo y dos lecturas. Dos: con más de 180 o 120 y síntomas, urgencias; sin síntomas, valoración pronta; desde 140 sobre 90, papel y cita. Tres: se anota siempre, también lo normal. Cuatro: cada viernes se llama a quien no vino, al número que autorizó.',
    ],
  },
  caso: {
    titulo: 'La bolsa número siete', objetivo: [1, 4],
    contexto: 'El viernes siguiente encuentras otra bolsa olvidada. Es de una mujer de 48 años con enalapril e hidroclorotiazida. La llamas. Dice que la semana pasada se desmayó en el trabajo, que desde entonces no toma nada y que ya se siente bien. No ha consultado.',
    pregunta: '¿Cuál es el siguiente paso?',
    opciones: [
      { texto: 'Pedirle que reanude la mitad de cada tableta hasta su próxima cita', correcta: false, retro: 'Eso es fijar una dosis nueva, sin saber por qué se desmayó. No te corresponde.' },
      { texto: 'Anotar que abandonó el tratamiento y llamarla otra vez en un mes', correcta: false, retro: 'Un desmayo sin explicar no espera un mes. Y no abandonó: se asustó.' },
      { texto: 'Lograr que la valoren hoy y avisar a su equipo del desmayo', correcta: true, retro: 'Sí. Puede ser la presión muy baja, los electrolitos u otra cosa. Quien la vea decide qué se retoma. Tú aportas las fechas.' },
    ],
  },
  errores: [
    { error: 'Pensar que avisarle al médico es meterse en su trabajo.', correccion: 'Los ensayos muestran mejores resultados cuando quien formula recibe el aviso [5]. Y ante un posible error, consultarlo es obligación [1].' },
    { error: 'Llamar solo «si hay algún problema».', correccion: 'El seguimiento con fechas fijas bajó más la presión que el de a necesidad [6].' },
    { error: 'Decirle a alguien que tiene hipertensión por una lectura en el mostrador.', correccion: 'Es una sospecha. Se remite con las dos lecturas anotadas para que la confirmen [10,11].' },
    { error: 'Atribuirle a la farmacia el resultado de todo un equipo.', correccion: 'Cita el estudio que sí midió lo que haces. Son unos cinco puntos, y es suficiente para defender el servicio [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Nombra tres datos que la farmacia tiene y el consultorio no.', respuesta: 'Quién dejó de reclamar, qué otros productos compra y qué dudas aparecieron después de la consulta.' },
    { objetivo: 2, pregunta: 'Una fórmula tiene un posible error. ¿Qué ordena el Decreto 780?', respuesta: 'No entregarla y consultar a quien la escribió. No se corrige por cuenta propia.' },
    { objetivo: 2, pregunta: '¿Quién presta la atención farmacéutica y quién la apoya?', respuesta: 'La presta un químico farmacéutico. El tecnólogo en regencia de farmacia puede dar apoyo.' },
    { objetivo: 3, pregunta: '¿Qué dos características mejoran el resultado del seguimiento?', respuesta: 'Que esté programado, en vez de esperar a que haga falta, y que quien formula reciba información.' },
    { objetivo: 4, pregunta: '¿Qué paso le falta a la mayoría de los protocolos de medición?', respuesta: 'Buscar a quien no volvió, un día fijo de la semana y con una persona responsable.' },
  ],
  resumen: [
    'La farmacia ve quién se quedó atrás. Ese dato puede evitar un medicamento de más.',
    'La norma obliga a explicar y a consultar los errores. Prohíbe cambiar la fórmula.',
    'Con un farmacéutico en el equipo, la sistólica baja unos cinco puntos más.',
    'Un protocolo corto: medir, decidir, anotar y buscar.',
    'Un aviso útil dice qué pasa, desde cuándo, qué hiciste y qué pides.',
  ],
  referencias: [decreto780, res1403, jamacol, medellin, gastens, matsumoto, telefarmacia, emdader, feitosa, giacona, zeniodi, inercia],
  keywords: ['servicio farmacéutico', 'atención farmacéutica', 'trabajo en equipo en hipertensión', 'Decreto 780 de 2016', 'Resolución 1403 de 2007', 'protocolo de toma de presión en farmacia', 'seguimiento farmacéutico', 'inercia terapéutica', 'dispensación'],
};
