/**
 * Unidad 3, clase 3. Servicio, fidelización y servicios farmacéuticos.
 *
 * Fuentes leídas en esta tarea: Nguyen y otros, 2026, calidad de servicio y
 * lealtad en farmacias de Vietnam, con su figura 1; Druică y otros, 2021,
 * satisfacción y confianza en farmacias de Rumania; Policarpo y otros, 2019,
 * percepción de los servicios de farmacia en Portugal, con su figura 3;
 * Luque del Moral y otros, 2023, ensayo de atención farmacéutica en
 * hipertensión; Gnavi y otros, 2020, tamizaje de diabetes en farmacias de
 * Italia; Elliott y otros, 2020, seguimiento a 26 semanas del New Medicine
 * Service; Varas-Doval y otros, 2021, revisión de ensayos pragmáticos;
 * Resolución 1403 de 2007, capítulo V y atención farmacéutica; Decreto 2200
 * de 2005, artículo 19; Resolución 1896 de 2023, artículo 7; Ley 1581 de
 * 2012, artículos 5 y 6.
 *
 * Sierra y su droguería de Girardot son ficticios.
 */
import { POLICARPO, NGUYEN, DEC2200SF, VARAS, DRUICA, LUQUE, GNAVI, ELLIOTT, RES1403, RES1896, LEY1581 } from './fuentes.mjs';

export default {
  titulo: 'Servicio, fidelización y servicios farmacéuticos',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la tercera clase de la unidad 3 del Curso de Marketing en Droguerías y Farmacias. Un cliente vuelve a la droguería donde lo atienden bien y donde encuentra algo que le sirve para su salud. En esta clase vas a ver qué hace volver a un cliente, qué servicios han mostrado beneficios y cuáles puede ofrecer una droguería en Colombia.',
  },
  objetivo: 'Al terminar vas a poder diseñar un servicio que fidelice al paciente y aporte valor sanitario.',
  gancho: {
    titulo: 'La tarjeta de puntos',
    texto: 'Sierra tiene una droguería en Girardot. Una cadena abrió a dos cuadras y sus clientes de siempre empiezan a irse. Un proveedor le ofrece una tarjeta de puntos: por cada compra, el cliente acumula puntos que cambia por regalos. Sierra duda. Quiere que sus clientes vuelvan, pero no sabe si los puntos son la mejor forma, ni si están permitidos.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/importancia-de-los-servicios-de-farmacia-para-el-publico.webp', ancho: 709, alto: 490,
      credito: { fuente: 'Policarpo V, Romano S, António JHC, et al. BMC Health Serv Res. 2019;19:186, figura 3', url: 'https://doi.org/10.1186/s12913-019-3987-3', licencia: 'CC BY 4.0' },
      alt: 'Barras horizontales en inglés con el porcentaje de personas en Portugal que consideran importante cada servicio de farmacia, de las pruebas en el punto de atención a la integración de datos de salud.',
      pie: 'Cada barra es un servicio; el gris más oscuro de la derecha es el porcentaje que lo considera importante o muy importante. Arriba están las pruebas en la farmacia, point of care testing, con 93 %, y el apoyo para controlar una enfermedad crónica, con 92 % [1].',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/modelo-de-calidad-de-servicio-y-lealtad-en-farmacias.webp', ancho: 1400, alto: 348,
      credito: { fuente: 'Nguyen TTX, Ho TM, Doan DA, et al. BMC Health Serv Res. 2026;26:1744, figura 1', url: 'https://doi.org/10.1186/s12913-026-15546-3', licencia: 'CC BY 4.0' },
      alt: 'Diagrama en inglés con seis dimensiones de la calidad del servicio en farmacias que apuntan a la satisfacción del cliente, y de ahí a la lealtad y a la intención de recomendar.',
      pie: 'A la izquierda, seis dimensiones: ambiente físico, acceso, consejo farmacéutico, comunicación con el cliente, disponibilidad de medicamentos y precio justo. En el centro, la satisfacción, customer satisfaction; a la derecha, la lealtad, loyalty, y la recomendación, word-of-mouth [2].',
    },
  ],
  activacion: [
    { pregunta: '¿Qué crees que pesa más para que un cliente quede satisfecho con una farmacia: el aspecto del local o la forma en que lo atienden?', respuesta: 'En Vietnam, la comunicación y el consejo se asociaron con la satisfacción; el ambiente físico no.' },
  ],
  objetivos: [
    'Explicar qué aspectos del servicio se asocian con la satisfacción y la lealtad del cliente.',
    'Distinguir los servicios farmacéuticos que han mostrado beneficios en salud de los que aún no.',
    'Identificar los servicios y las condiciones que la norma colombiana permite en una droguería.',
    'Diseñar un servicio de fidelización sin incentivos prohibidos y con datos protegidos.',
  ],
  conceptos: [
    { icono: 'UserCheck', termino: 'Lealtad del cliente', definicion: 'Intención de volver a la misma farmacia y de preferirla sobre otras [2].' },
    { icono: 'Users', termino: 'Recomendación boca a boca', definicion: 'Intención de hablar bien de la farmacia y recomendarla a otras personas [2].' },
    { icono: 'ClipboardCheck', termino: 'Atención farmacéutica', definicion: 'Seguimiento del tratamiento de un paciente por un químico farmacéutico, junto con el médico y el equipo de salud [3].' },
    { icono: 'Activity', termino: 'Servicio farmacéutico profesional', definicion: 'Actividad de la farmacia que busca mejorar el uso de los medicamentos y la salud del paciente [4].' },
  ],
  mapa: {
    centro: 'Servicio que fideliza',
    ramas: [
      { titulo: 'Qué valora el cliente', icono: 'Users', nodos: ['Comunicación', 'Consejo', 'Precio justo'] },
      { titulo: 'Qué funciona', icono: 'Activity', nodos: ['Control de presión', 'Tamizaje', 'Evidencia variable'] },
      { titulo: 'Qué permite la norma', icono: 'Scale', nodos: ['Inyectología', 'Glicemia por punción', 'Atención con químico'] },
      { titulo: 'Qué evitar', icono: 'AlertTriangle', nodos: ['Regalos por compra', 'Datos sin permiso', 'Interpretar resultados'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué hace volver a un cliente',
      parrafos: [
        'Un estudio encuestó a 409 clientes de farmacias en Da Nang, Vietnam, entre enero y marzo de 2024 [2]. Midió seis dimensiones de la calidad del servicio y su relación con la satisfacción, la lealtad y la intención de recomendar [2].',
        'Tres dimensiones se asociaron con la satisfacción [2]. La más fuerte fue la comunicación entre el farmacéutico y el cliente, junto con la rapidez para responder [2]. Le siguieron el consejo farmacéutico con información clínica y la percepción de un precio justo [2].',
        'Otras tres no se asociaron con la satisfacción: el ambiente físico, el acceso y la disponibilidad de medicamentos [2]. A su vez, la satisfacción se asoció con fuerza con la lealtad, y la lealtad con la intención de recomendar [2].',
        'Los participantes venían en proporciones casi iguales de farmacias independientes y de cadena [2]. Quienes compraban en farmacias independientes mostraron más intención de recomendarlas [2]. Los autores sugieren que una farmacia independiente puede competir con la calidad del servicio y la relación con sus clientes [2]. Eso sí, los clientes se reclutaron por conveniencia, así que no representan a toda la población [2].',
        'Para Sierra, el mensaje es claro. Remodelar el local puede ayudar, pero lo que más pesa es cómo se habla con el cliente y qué consejo recibe.',
      ],
    },
    {
      titulo: 'Satisfacción no es lo mismo que confianza',
      parrafos: [
        'En Rumania, un estudio encuestó en línea a 343 pacientes con y sin enfermedades crónicas [5]. Buscó qué predice la satisfacción con la farmacia y qué predice la confianza en la información que allí se recibe [5].',
        'La satisfacción dependió sobre todo de la actitud del farmacéutico [5]. También influyeron el tiempo de espera, el costo y la disponibilidad de medicamentos [5].',
        'La confianza dependió de otras cosas [5]. Dependió de la atención que el farmacéutico le dio al paciente y de si le advirtió sobre efectos adversos e interacciones con otros medicamentos o alimentos [5]. El único factor común a ambas fue el tiempo de espera [5].',
        'Los autores advierten un riesgo. Si la farmacia solo busca la satisfacción, puede terminar más integrada al comercio que al sistema de salud [5]. Fidelizar con valor sanitario exige también ganarse la confianza.',
      ],
    },
    {
      titulo: 'Lo que el público espera',
      parrafos: [
        'En Portugal, una encuesta presencial a una muestra nacional hizo 1114 entrevistas [1]. El 36 % usaba la farmacia como primer recurso ante un malestar menor, y el 54 % ante dudas sobre medicamentos [1]. Entre quienes la visitaron en el último año, el 94 % estaba satisfecho o muy satisfecho [1].',
        'Los encuestados calificaron la importancia de varios servicios [1]. Las pruebas en la farmacia y el tamizaje fueron importantes para el 93 % [1]. El apoyo para controlar una enfermedad crónica y para elegir medicamentos sin fórmula, para el 92 % [1].',
        'Al elegir los cinco servicios más importantes, el primero fue la renovación automática de fórmulas para pacientes crónicos: lo eligió el 50 % [1]. El 29 % creía que la farmacia podría ofrecer servicios que hoy dan otros centros de salud [1].',
        'El estudio también agrupó a las personas según su vínculo con la farmacia. Los motivados, el 63 %, tenían una relación con su farmacia y querían más apoyo para enfermedades crónicas [1]. Los establecidos, el 23 %, eran sobre todo personas con una farmacia cerca [1]. Los desmovilizados, el 14 %, tenían un vínculo débil con la farmacia [1].',
      ],
    },
    {
      titulo: 'Servicios que mejoran la salud',
      parrafos: [
        'En Castilla-La Mancha, España, un ensayo por grupos comparó la atención farmacéutica con la atención habitual en pacientes con hipertensión [6]. Participaron 63 farmacias y 347 pacientes terminaron el estudio [6].',
        'La intervención incluyó educación en salud, seguimiento del tratamiento y medición de la presión durante 24 horas [6]. Los farmacéuticos fueron entrenados para el programa [6]. A los seis meses, el 85,8 % del grupo intervenido tenía la presión controlada, frente al 66,3 % del grupo control [6].',
        'Los farmacéuticos detectaron 354 resultados negativos asociados a los medicamentos y resolvieron el 74,9 % [6].',
        'En Italia, los farmacéuticos aplicaron un cuestionario de riesgo de diabetes a clientes de 45 años o más con sobrepeso [7]. De 5977 personas entrevistadas, el 53 % tenía riesgo de desarrollar diabetes [7]. Descontando los casos esperados en la población, se hallaron 51 casos nuevos de diabetes: uno por cada 117 entrevistas [7]. Un puntaje de riesgo alto se asoció con mayor edad, menor educación y vivir solo [7]. Los autores concluyen que este tamizaje puede ayudar sobre todo a personas mayores y socialmente vulnerables [7].',
      ],
    },
    {
      titulo: 'No todo servicio demuestra beneficio',
      parrafos: [
        'En Inglaterra, el New Medicine Service ofrece dos consultas al paciente que empieza un medicamento para una enfermedad crónica [8]. Las consultas se hacen una y dos semanas después de presentar la fórmula [8]. Un ensayo en 46 farmacias asignó al azar a 504 participantes a ese servicio o a la práctica habitual [8].',
        'A las 26 semanas, entre quienes seguían con el medicamento inicial, el 65,6 % del grupo del servicio lo tomaba bien, frente al 57,1 % del grupo habitual [8]. La diferencia no fue estadísticamente significativa [8]. Los autores lo atribuyen en parte a los pacientes que abandonaron el estudio [8]. La evaluación económica sugirió que el servicio podría mejorar resultados y reducir costos a largo plazo, pero con mucha incertidumbre [8].',
        'Una revisión buscó ensayos pragmáticos, es decir, hechos en condiciones reales, sobre servicios de farmacia comunitaria [4]. Encontró 12, y 9 mostraron algún beneficio en salud, costos o calidad de vida [4]. Los servicios con beneficio fueron la cesación del tabaco, la dispensación con apoyo a la adherencia, la prescripción independiente y el manejo integral de la terapia con medicamentos [4].',
        'Ningún ensayo informó si el servicio era costo-efectivo [4]. Los autores concluyen que la evidencia en la práctica diaria todavía es limitada [4]. Por eso, un servicio nuevo debe medir sus resultados desde el comienzo.',
      ],
    },
    {
      titulo: 'Lo que permite la norma colombiana',
      parrafos: [
        'En Colombia, una droguería puede ofrecer al público dos procedimientos: inyectología y monitoreo de glicemia con equipo por punción [9]. La inyectología exige un área independiente con privacidad, camilla y lavamanos cercano [9]. No se puede administrar por vía intravenosa ni hacer pruebas de sensibilidad [9].',
        'Para aplicar un medicamento por vía intramuscular, la droguería debe pedir la fórmula médica [9]. El monitoreo de glicemia solo puede ofrecerlo la droguería que también ofrece inyectología y cuyo director técnico es químico farmacéutico o regente [9].',
        'Ese monitoreo exige un libro de registro diario y equipos con registro sanitario [9]. El resultado se entrega por escrito, con el nombre de quien hizo la prueba, y sin ninguna interpretación [9]. La atención farmacéutica solo se ofrece si la droguería la dirige un químico farmacéutico; el regente puede apoyarla [9].',
        'Además, quien dispensa debe informar al usuario sobre el uso adecuado de sus medicamentos [3]. Ese consejo es un servicio en sí mismo.',
        'Como viste en la unidad 2, la norma no permite incentivos en dinero o en especie al consumidor por medicamentos de venta libre [10]. Tampoco promociones para los de venta con fórmula [10]. Una tarjeta de puntos que se cambian por regalos al comprar medicamentos choca con esa regla.',
        'Un programa de fidelización también guarda qué compra cada cliente. Los datos relativos a la salud son datos sensibles [11]. Su tratamiento está prohibido salvo excepciones, como la autorización explícita del titular [11].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Pacientes con la presión controlada a los seis meses',
      alt: 'Barras con el porcentaje de pacientes con presión controlada: 85,8 % con atención farmacéutica y 66,3 % con atención habitual.',
      eje: 'Pacientes con presión controlada, en %',
      barras: [
        { etiqueta: 'Atención farmacéutica', valor: 85.8, rotulo: '85,8 %', tono: 'bien' },
        { etiqueta: 'Atención habitual', valor: 66.3, rotulo: '66,3 %', tono: 'normal' },
      ],
      nota: 'Ensayo por grupos en 63 farmacias de Castilla-La Mancha, España.',
      fuente: 'Luque del Moral y otros, 2023 [6].',
    },
    {
      tipo: 'tabla', despuesDe: 6, titulo: 'Servicios que puede ofrecer una droguería en Colombia',
      alt: 'Tabla con tres servicios que puede ofrecer una droguería, quién puede prestarlos y sus condiciones principales.',
      columnas: ['Servicio', 'Quién', 'Condiciones principales'],
      filas: [
        ['Inyectología', 'Persona con formación que la autorice', 'Área privada; sin vía intravenosa; fórmula para vía intramuscular'],
        ['Monitoreo de glicemia por punción', 'Droguería con inyectología y director químico o regente', 'Registro diario; resultado escrito sin interpretación'],
        ['Atención farmacéutica', 'Químico farmacéutico, con apoyo del regente', 'Entrevista, perfil del tratamiento y seguimiento'],
      ],
      fuente: 'Resolución 1403 de 2007 [9] y Decreto 2200 de 2005 [3].',
    },
    {
      tipo: 'esquema', despuesDe: 6, titulo: 'Cómo diseñar un servicio que fidelice',
      alt: 'Esquema de cuatro pasos para diseñar un servicio de droguería que fidelice y aporte valor sanitario.',
      nodos: [
        { icono: 'Search', titulo: 'Necesidad', efecto: 'Qué le falta al paciente', texto: 'Parte de lo que el público valora, como el apoyo en enfermedades crónicas.', tono: 'normal' },
        { icono: 'Scale', titulo: 'Norma', efecto: 'Qué está permitido', texto: 'Elige un servicio que la droguería pueda prestar con sus condiciones.', tono: 'normal' },
        { icono: 'Users', titulo: 'Atención', efecto: 'Cómo se presta', texto: 'Comunicación, consejo y advertencias claras sobre el medicamento.', tono: 'bien' },
        { icono: 'BarChart3', titulo: 'Medición', efecto: 'Qué resultado deja', texto: 'Registra resultados en salud, no solo ventas.', tono: 'bien' },
      ],
      resultado: 'Un cliente que vuelve porque la droguería le ayuda a cuidar su salud.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'info',
      titulo: 'Mide desde el primer día',
      texto: 'Muchos servicios suenan bien, pero pocos se han probado en la práctica diaria. Antes de lanzar uno, define qué resultado en salud vas a registrar y cómo lo vas a comparar.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'En el estudio de Vietnam, ¿qué dimensión del servicio se asoció con más fuerza con la satisfacción?',
      opciones: [
        { texto: 'El ambiente físico del local.', correcta: false, retro: 'El ambiente físico no se asoció con la satisfacción.' },
        { texto: 'La comunicación del farmacéutico.', correcta: true, retro: 'Correcto: fue la dimensión más fuerte [2].' },
        { texto: 'La cantidad de medicamentos.', correcta: false, retro: 'La disponibilidad no se asoció con la satisfacción.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 2,
      pregunta: '¿Qué mostró el ensayo del New Medicine Service a las 26 semanas?',
      opciones: [
        { texto: 'Que duplicó la adherencia de los pacientes.', correcta: false, retro: 'La diferencia fue de 65,6 % frente a 57,1 %.' },
        { texto: 'Más adherencia, sin diferencia significativa.', correcta: true, retro: 'Correcto [8].' },
        { texto: 'Que empeoró la adherencia al tratamiento.', correcta: false, retro: 'El grupo del servicio tuvo más adherencia.' },
      ],
    },
    {
      despuesDe: 6, objetivo: 3,
      pregunta: '¿Qué debe hacer una droguería al entregar el resultado de una glicemia por punción?',
      opciones: [
        { texto: 'Explicar si el paciente tiene diabetes.', correcta: false, retro: 'No puede hacer ninguna interpretación.' },
        { texto: 'Entregarlo por escrito, sin interpretarlo.', correcta: true, retro: 'Correcto, con el nombre de quien hizo la prueba [9].' },
        { texto: 'Recomendar un medicamento según la cifra.', correcta: false, retro: 'No puede interpretar el resultado.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa un caso de hipertensión', texto: 'El ensayo de España mostró que el seguimiento en farmacia ayuda a controlar la presión. Revisa un caso clínico de hipertensión.', boton: 'Ir al caso', ruta: '/casos-clinicos/hipertension-arterial' },
    { titulo: 'Pon a prueba tu atención farmacéutica', texto: 'Responde el examen de atención farmacéutica y mide qué tan listo estás para ofrecer este servicio.', boton: 'Ir al examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Sierra diseña su servicio',
    enunciado: 'Sierra descarta la tarjeta de puntos y decide diseñar un servicio para sus clientes con enfermedades crónicas.',
    pasos: [
      { titulo: 'Necesidad', accion: 'Identifica a los clientes que compran cada mes medicamentos para la presión o la diabetes.', porque: 'El apoyo en enfermedades crónicas es de lo que más valora el público [1].' },
      { titulo: 'Norma', accion: 'Habilita la inyectología y el monitoreo de glicemia con todas sus condiciones.', porque: 'Son los procedimientos que la droguería puede ofrecer [9].' },
      { titulo: 'Atención', accion: 'Entrena al equipo para explicar cada medicamento y advertir sobre interacciones.', porque: 'La comunicación y las advertencias se asocian con la satisfacción y la confianza [2,5].' },
      { titulo: 'Datos', accion: 'Pide autorización explícita antes de guardar las compras y los resultados de cada cliente.', porque: 'Los datos de salud son sensibles [11].' },
      { titulo: 'Medición', accion: 'Registra cuántos clientes vuelven y cuántos controles de glicemia se hacen cada mes.', porque: 'La evidencia de los servicios en la práctica diaria es limitada [4].' },
    ],
    conclusion: 'Sierra fideliza con un servicio útil, permitido y medible, sin regalos por compra.',
  },
  practica: {
    titulo: 'El servicio de recordatorio',
    objetivo: [3, 4],
    enunciado: 'Una droguería quiere enviar mensajes a sus clientes crónicos para recordarles cuándo se les acaba el medicamento.',
    preguntas: [
      '¿Qué tipo de datos usaría ese servicio?',
      '¿Qué necesita antes de guardarlos?',
      '¿Puede premiar con un regalo a quien compre su medicamento cada mes?',
    ],
    pistas: [
      'Piensa en qué revela saber qué medicamento compra alguien.',
      'Revisa las excepciones de la Ley 1581.',
      'Recuerda la regla de incentivos que viste en la unidad 2.',
    ],
    solucion: [
      'Datos relativos a la salud, que son datos sensibles [11].',
      'La autorización explícita del cliente [11].',
      'No: la norma prohíbe incentivos en especie al consumidor y promociones para medicamentos con fórmula [10].',
    ],
  },
  caso: {
    titulo: 'La cadena de enfrente',
    objetivo: [1, 2, 4],
    contexto: 'La cadena nueva tiene un local más grande y moderno. Sierra tiene poco presupuesto y debe elegir en qué invertir para que sus clientes no se vayan.',
    pregunta: '¿Qué le aconsejas?',
    opciones: [
      { texto: 'Remodelar todo el local para que se vea igual al de la cadena nueva.', correcta: false, retro: 'El ambiente físico no se asoció con la satisfacción.' },
      { texto: 'Mejorar la atención y crear un servicio medible para crónicos.', correcta: true, retro: 'Correcto: la comunicación y el consejo pesan más, y el servicio debe medirse [2,4].' },
      { texto: 'Dar un regalo a cada cliente que compre sus medicamentos.', correcta: false, retro: 'Los incentivos en especie por medicamentos no están permitidos.' },
    ],
  },
  errores: [
    { error: 'Pensar que un local bonito basta para fidelizar.', correccion: 'La comunicación y el consejo pesaron más que el ambiente físico [2].' },
    { error: 'Buscar solo la satisfacción del cliente.', correccion: 'La confianza depende de la atención y de las advertencias sobre el medicamento [5].' },
    { error: 'Interpretar el resultado de una glicemia en la droguería.', correccion: 'El resultado se entrega por escrito y sin ninguna interpretación [9].' },
    { error: 'Dar puntos canjeables por regalos al comprar medicamentos.', correccion: 'La norma prohíbe incentivos en dinero o en especie al consumidor [10].' },
    { error: 'Lanzar un servicio sin medir sus resultados.', correccion: 'La evidencia de los servicios en la práctica diaria todavía es limitada [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tres dimensiones del servicio se asociaron con la satisfacción en Vietnam?', respuesta: 'La comunicación del farmacéutico, el consejo con información clínica y el precio justo.' },
    { objetivo: 1, pregunta: '¿Qué predijo la confianza en la información recibida en Rumania?', respuesta: 'La atención del farmacéutico y sus advertencias sobre efectos adversos e interacciones.' },
    { objetivo: 2, pregunta: '¿Qué porcentaje de pacientes con atención farmacéutica tenía la presión controlada a los seis meses en España?', respuesta: 'El 85,8 %, frente al 66,3 % con atención habitual.' },
    { objetivo: 2, pregunta: '¿Cuántos casos nuevos de diabetes halló el tamizaje en farmacias de Italia?', respuesta: 'Uno por cada 117 entrevistas.' },
    { objetivo: 3, pregunta: '¿Qué dos procedimientos puede ofrecer al público una droguería en Colombia?', respuesta: 'Inyectología y monitoreo de glicemia con equipo por punción.' },
    { objetivo: 4, pregunta: '¿Qué tipo de datos guarda un programa que registra las compras de medicamentos de cada cliente?', respuesta: 'Datos relativos a la salud, que son datos sensibles.' },
  ],
  resumen: [
    'La comunicación y el consejo del farmacéutico pesan más en la satisfacción que el aspecto del local [2].',
    'La confianza se gana con atención y advertencias claras sobre el medicamento [5].',
    'Algunos servicios, como el seguimiento de la hipertensión, mejoran la salud; otros aún no lo demuestran [6,8].',
    'Una droguería colombiana puede ofrecer inyectología y glicemia por punción, con condiciones estrictas [9].',
    'Fidelizar con regalos por medicamentos no está permitido, y los datos de salud exigen autorización explícita [10,11].',
  ],
  referencias: [POLICARPO, NGUYEN, DEC2200SF, VARAS, DRUICA, LUQUE, GNAVI, ELLIOTT, RES1403, RES1896, LEY1581],
  keywords: ['fidelización en farmacia', 'servicios farmacéuticos', 'atención farmacéutica', 'calidad del servicio', 'inyectología en droguerías', 'marketing en droguerías'],
};
