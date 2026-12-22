/**
 * Idalia y las demás personas de los ejercicios son ficticios.
 *
 * Fuentes abiertas el 22-dic-2026, en PubMed y PubMed Central:
 *   texto completo: plan de beneficios de 2022 (Machado-Duque 2026), oximetría y
 *     altura (Gonzalez-Garcia 2026), humo de leña (Torres-Duque 2024).
 *     Altura y biomasa en Bogotá (García Morales 2024): partes clave.
 *   leídos en sus partes clave: medicamentos para el asma en Colombia (Machado-Duque
 *     2022), prevalencia de asma (Dennis 2012), GINA 2026 (Reddel), GOLD 2026 (Cazzola)
 *     y el estudio de droguerías (Ceballos 2022, introducción y resultados).
 * Solo resumen: medicamentos para la EPOC (Machado-Duque 2023), uso de cámara
 * (Valladales-Restrepo 2022) y metanálisis del farmacéutico (Jia 2020).
 *
 * No se pudo abrir, porque la red de este entorno bloquea los sitios oficiales:
 *   - la guía colombiana de asma de 2013 (se cita lo que dice de ella el estudio de 2022);
 *   - la guía colombiana de EPOC: por eso la clase no dice qué recomienda;
 *   - el texto de la Resolución 2292 de 2021 y de las listas posteriores (se cita lo
 *     que dice el artículo de 2026);
 *   - las normas del servicio farmacéutico: la clase no las menciona por número.
 *
 * La lista de 2022 no se presenta como la vigente: la clase manda a comprobarla.
 *
 * Cálculos propios: 72.206 ÷ 27.771 = 2,6 veces. 3 × 30 dosis = 90 de 180 días.
 */
import { PLAN2022, ASMA_CO, GINA26, DENNIS, LENA, OXIMETRIA, EPOC_CO, DROGUERIAS, DISPOSITIVOS, JIA, GOLD26, BOGOTA } from './fuentes.mjs';

export default {
  titulo: 'Contexto colombiano: guías nacionales, cobertura y servicio farmacéutico',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia del Asma y la EPOC. Hoy la clase no pasa en un consultorio, sino a tres mil metros, frente a una pared con papeles pegados. Vamos a mirar qué tienen de particular el asma y la EPOC en Colombia: las guías, la cobertura, el aire que respiramos y quién entrega el inhalador.' },
  objetivo: 'El objetivo de esta clase es que puedas responder con datos vigentes cuando alguien diga «eso no lo cubre», y que adaptes lo que dicen las guías internacionales a la gente que atiendes.',
  gancho: {
    titulo: 'El papel pegado en la pared',
    texto: 'Idalia tiene cuarenta y tres años y siembra cebolla en Aquitania, frente a la laguna de Tota. Tiene asma. Hoy bajó del lote con una fórmula nueva, un inhalador que trae budesonida y formoterol, y una frase que le dijeron en otra ventanilla: «Eso no lo cubre el plan, llévese el de siempre». El de siempre es salbutamol. Tú miras la pared de tu farmacia. Hay una lista plastificada de medicamentos respiratorios. Es corta, está amarilla y nadie sabe quién la pegó.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un equipo de farmacia rodea a una compañera que muestra un frasco y explica.',
      pie: 'Cuando cambia una lista, una guía o un dispositivo, el equipo completo tiene que enterarse el mismo día. Quien no se enteró seguirá respondiendo lo de antes.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/fogon-tradicional-y-estufa-con-chimenea.webp', ancho: 715, alto: 543,
      alt: 'Dos cocinas de leña en blanco y negro: a la izquierda un fogón abierto y a la derecha una estufa cerrada con chimenea.',
      pie: 'Dos cocinas de leña en casas de Honduras, no de Colombia. A la izquierda, el fogón abierto: el humo se queda en el cuarto. A la derecha, una estufa cerrada con chimenea. La leña es la misma; cambia por dónde sale el humo. La foto muestra la diferencia de diseño, no prueba cuánta enfermedad evita.',
      credito: { fuente: 'Benka-Coker ML, Clark ML, Rajkumar S, et al. Int J Environ Res Public Health. 2018;15(11):2544, figura 1', url: 'https://doi.org/10.3390/ijerph15112544', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/camara-espaciadora-con-valvula.webp', ancho: 422, alto: 201,
      alt: 'Cámara espaciadora: un tubo transparente con boquilla en un extremo y entrada para el inhalador en el otro.',
      pie: 'Una cámara espaciadora. El inhalador se conecta por un extremo y la persona respira por el otro. El tubo retiene la nube un momento, así que no hay que coordinar el disparo con la respiración. La marca que se ve es la del estudio, no una recomendación.',
      credito: { fuente: 'Sosnowski TR, Kazimierczak I, Sawczuk A, et al. Pharmaceutics. 2025;17(6):696, figura 1', url: 'https://doi.org/10.3390/pharmaceutics17060696', licencia: 'CC BY 4.0', cambios: 'Recorte: panel d.' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Qué pasa si vas al terminal con el horario de una flota que ya cambió de rutas?',
      respuesta: 'Pierdes el bus con toda la confianza del mundo. Una lista de cobertura vieja hace lo mismo, y quien se queda esperando es el paciente.',
    },
    {
      pregunta: '¿Cuándo fue la última vez que comprobaste, en la fuente, si un inhalador está cubierto?',
      respuesta: 'Si no te acuerdas, no estás en falta: casi todos respondemos de memoria. En esta clase vas a salir con una manera de no hacerlo.',
    },
  ],
  objetivos: [
    'Explicar cómo cambió la cobertura de inhaladores en 2022 y comprobar la lista vigente antes de responder.',
    'Comparar lo que recomendaba la guía colombiana de asma de 2013 con GINA 2026.',
    'Interpretar una oximetría y una exposición según el lugar donde vive la persona.',
    'Aplicar las tareas del servicio farmacéutico en la entrega de un inhalador.',
  ],
  conceptos: [
    { icono: 'Landmark', termino: 'Plan de beneficios', definicion: 'La lista de tecnologías que el sistema de salud financia con la prima de cada afiliado. Por ley se actualiza por completo cada dos años [1].' },
    { icono: 'BookOpen', termino: 'Guía de práctica clínica', definicion: 'Recomendaciones para decidir mejor, atadas a la evidencia de su fecha. La colombiana de asma es de 2013 [2]; GINA se actualiza cada año [3].' },
    { icono: 'Droplet', termino: 'Saturación de oxígeno', definicion: 'Porcentaje de la hemoglobina que lleva oxígeno, medido en el dedo. El valor normal baja con la altura sobre el nivel del mar [4].' },
    { icono: 'Package', termino: 'Cámara espaciadora', definicion: 'Tubo que se conecta al inhalador de aerosol y retiene la nube. Entre usuarios colombianos con asma, 63 % no la usaba [5].' },
  ],
  mapa: {
    centro: 'Asma y EPOC en Colombia',
    ramas: [
      { titulo: 'Cobertura', icono: 'Landmark', nodos: ['Cambió en enero de 2022', 'Entraron los de acción larga', 'Comprobar la vigente'] },
      { titulo: 'Guías', icono: 'BookOpen', nodos: ['Asma: 2013', 'GINA y GOLD: cada año', 'Mirar la fecha'] },
      { titulo: 'El lugar', icono: 'MapPin', nodos: ['Altura', 'Humo de leña', 'Acceso a espirometría'] },
      { titulo: 'La gente', icono: 'Users', nodos: ['Médico general', 'Droguería', 'Servicio farmacéutico'] },
      { titulo: 'La entrega', icono: 'PackageCheck', nodos: ['Qué falta', 'Cómo se usa', 'Cuándo volver'] },
    ],
  },
  secciones: [
    {
      titulo: 'La lista que envejeció en la pared',
      parrafos: [
        'La persona que le habló a Idalia no estaba inventando. Estaba recordando. Hasta diciembre de 2021, el plan cubría muy poco para respirar: salbutamol, ipratropio y beclometasona, más corticoides por boca [1,6]. Un broncodilatador de acción larga pedía formatos especiales, y a veces un juez [6].',
        'Eso cambió. **Desde enero de 2022 entraron al plan los inhaladores que las guías ponen de primeros.** Combinaciones de corticoide con broncodilatador de acción larga, entre ellas la budesonida con formoterol de Idalia. También los broncodilatadores largos para la EPOC, solos y en pareja, y algunos biológicos [1]. El cambio cubrió los dos regímenes, el contributivo y el subsidiado.',
        '¿Y se notó? En una red que atiende a más o menos uno de cada seis colombianos, las personas que recibían un corticoide combinado pasaron de unas veintiocho mil a más de setenta y dos mil. El gasto casi se duplicó [1]. Es una descripción de lo que se entregó. No prueba que la gente respire mejor, aunque sería raro que no ayudara.',
        'Ahora la advertencia, porque esta clase también va a envejecer. La lista se actualiza, y nosotros leímos un estudio sobre la de 2022, no la que rige hoy. Lo que te llevas no es la lista. Es la costumbre: **antes de decir «no lo cubre», se consulta la versión vigente**.',
      ],
    },
    {
      titulo: 'Una guía de aquí y otra de afuera',
      parrafos: [
        'Colombia tiene guía de asma. Se publicó en 2013. Según un estudio colombiano que la resume, aconsejaba el salbutamol para aliviar los síntomas, y el corticoide inhalado en niños con asma parcialmente controlada [2]. Era lo razonable en su momento.',
        'GINA 2026 dice otra cosa: nadie con asma debería tratarse solo con salbutamol, y el corticoide inhalado va para todos [3]. ¿Se contradicen? Es la misma conversación con trece años de por medio. En ese tiempo se supo cuánto daño escondía el alivio sin corticoide.',
        '¿Qué haces cuando te muestran la de 2013? Miras la fecha. Una guía nacional sirve para lo que las de afuera no saben: cómo funciona el sistema, qué hay disponible. Para decidir qué tratamiento es más seguro pesa la evidencia más reciente. Y quien junta las dos cosas frente al paciente es el médico, con tu información.',
        'Con la EPOC vamos a ser francos. No pudimos abrir la guía colombiana, así que no te vamos a contar qué dice. En este curso usamos GOLD, y te decimos el año cada vez.',
      ],
    },
    {
      titulo: 'Lo que ninguna guía de afuera sabe de Aquitania',
      parrafos: [
        'En lo alto de Boyacá el aire trae menos oxígeno. Si le pones el oxímetro a Idalia, marca noventa. En Barranquilla ese número encendería todas las alarmas. ¿Y aquí?',
        'Un estudio midió a más de cinco mil adultos en nueve municipios, del mar al páramo. En personas sin enfermedad respiratoria, la saturación del medio fue de noventa y ocho al nivel del mar. En Bogotá, de noventa y tres. **En Aquitania, de noventa y uno y medio** [4]. Con enfermedad respiratoria, apenas un poco menos. Los autores piden no usar en la altura los cortes del nivel del mar.',
        'Entonces el noventa de Idalia no es una emergencia por sí solo. Tampoco es un certificado de salud. Un número se lee junto con la persona, y se compara con los de ella misma. Si ayer estaba en noventa y uno y hoy en ochenta y cuatro, con ahogo, el lugar no lo explica.',
        'Lo otro que hay que preguntar aquí es el humo. En ciudades colombianas, cocinar con leña se asoció a EPOC, no muy lejos de lo que hace el cigarrillo [7]. Y el asma no es rara: en un estudio en seis ciudades, doce de cada cien personas tenían síntomas. De ellas, **más de cuatro de cada diez habían pasado por urgencias o por el hospital en el último año** [8]. Eso no es una enfermedad leve. Es una enfermedad mal acompañada.',
      ],
    },
    {
      titulo: 'Quién está al otro lado del vidrio',
      parrafos: [
        '¿Quién trata estas enfermedades en Colombia? No es el neumólogo. En un grupo de más de nueve mil personas con EPOC, a casi nueve de cada diez les formulaba un médico general [6]. Es alguien con pocos minutos, que quizás no ha visto el historial de entregas. Tú sí.',
        'Y antes del médico, muchas veces, está la droguería. Para mucha gente, el primer consejo sobre un medicamento viene de quien atiende el mostrador. Ese personal tiene formaciones muy distintas: hay profesionales, técnicos y auxiliares, con certificado o sin él [9]. No es un reproche. Es la razón para que el servicio farmacéutico enseñe también hacia adentro.',
        'Con una salvedad honesta. En el valle de Aburrá se probó un programa de educación en más de trescientas droguerías. Quienes lo tomaron supieron más. Pero cuando llegó un paciente simulado, actuaron igual que los demás [9]. Saber no basta. Hace falta que la tarea sea concreta y que alguien la revise.',
        'La tarea más concreta está en la mano del paciente. De los colombianos con asma que usan aerosol, casi dos de cada tres lo hacían sin cámara [5]. Y cuando el farmacéutico interviene, mejora la técnica en asma y en EPOC [10]. Una demostración de dos minutos vale más que un afiche.',
        'Y hay algo que casi nadie pide. La rehabilitación pulmonar, que es ejercicio guiado para volver a caminar sin miedo, hace parte del tratamiento de la EPOC igual que los inhaladores [11]. En un grupo de doscientas personas con EPOC atendidas en Bogotá, noventa y cinco de cada cien tenían oxígeno en la casa. **Menos de tres de cada cien habían sido remitidas a rehabilitación** [12]. Tú no la formulas. Pero puedes preguntar «¿ya le hablaron del programa de ejercicio?», y anotar la respuesta en la remisión.',
      ],
    },
    {
      titulo: 'Despegar el papel',
      parrafos: [
        'Vuelve con Idalia. Lo primero que haces no es discutir con la otra ventanilla. Es buscar el inhalador en la lista vigente, por el principio activo y no por la marca. Ahí está. Se lo muestras en la pantalla y anotas en su fórmula la fecha de la consulta.',
        'Luego miras lo que falta. ¿Entiende para qué es? «Pensé que era más fuerte, para cuando estuviera grave». Le explicas que no es el de los días malos: es el que evita que lleguen, y que por eso trae corticoide [3]. ¿Sabe usarlo? Lo hace una vez delante de ti. Corriges cómo suelta el aire antes de aspirar.',
        '¿Y si de verdad no estuviera cubierto? Tampoco la mandarías con el de siempre. Llamarías a quien formuló, porque existe más de una combinación con corticoide, y él puede escoger otra. Lo que no puede pasar es que una persona con asma salga de tu farmacia solo con salbutamol porque así decía un papel.',
        'Antes de cerrar arrancas la hoja plastificada. En su lugar no pegas otra lista. Pegas una frase: «Consultar la versión vigente. Última revisión:» y un espacio para la fecha y la firma. Idalia mira el hueco en la pared, un rectángulo más limpio que el resto. «Eso llevaba años ahí», dice. Sí. Ese era el problema.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1, titulo: 'Trece años entre una guía y otra, y un cambio de lista en la mitad',
      alt: 'Línea de tiempo: 2013 guía colombiana de asma, hasta 2021 plan con tres inhaladores, enero de 2022 entran los de acción larga y 2026 GINA mantiene el corticoide para todos.',
      hitos: [
        { cuando: '2013', titulo: 'Guía colombiana de asma', texto: 'Salbutamol para aliviar; corticoide inhalado en niños con asma parcialmente controlada.', tono: 'normal' },
        { cuando: 'Hasta diciembre de 2021', titulo: 'Un plan corto', texto: 'Salbutamol, ipratropio y beclometasona. Los de acción larga exigían trámites aparte.', tono: 'alerta' },
        { cuando: 'Enero de 2022', titulo: 'Entran los de acción larga', texto: 'Corticoide con broncodilatador, broncodilatadores para EPOC y algunos biológicos.', tono: 'bien' },
        { cuando: '2026', titulo: 'GINA 2026', texto: 'Corticoide inhalado para toda persona con asma. Nunca salbutamol solo.', tono: 'bien' },
      ],
      fuente: 'Machado-Duque et al., 2026 [1] y 2022 [2]; Reddel et al., 2026 [3].',
    },
    {
      tipo: 'grafico', despuesDe: 1, titulo: 'Personas que recibieron cada tipo de inhalador, antes y después de 2022',
      alt: 'Gráfico de barras: con corticoide y broncodilatador largo se pasó de 27.771 a 72.206 personas, y con dos broncodilatadores largos de 15.054 a 31.497.',
      eje: 'Personas atendidas en el trimestre',
      barras: [
        { etiqueta: 'Corticoide y broncodilatador largo, 2021', valor: 27771, rotulo: '27.771', tono: 'normal' },
        { etiqueta: 'Corticoide y broncodilatador largo, 2023', valor: 72206, rotulo: '72.206', tono: 'bien' },
        { etiqueta: 'Dos broncodilatadores largos, 2021', valor: 15054, rotulo: '15.054', tono: 'normal' },
        { etiqueta: 'Dos broncodilatadores largos, 2023', valor: 31497, rotulo: '31.497', tono: 'bien' },
      ],
      nota: 'Último trimestre de 2021 frente al segundo de 2023, en una sola red de entrega. No mide crisis ni hospitalizaciones.',
      fuente: 'Machado-Duque et al., 2026 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'La saturación del medio, del mar al páramo',
      alt: 'Tabla de saturación por altura: 98 por ciento al nivel del mar, 97 en Cali y Medellín, 93,2 en Bogotá y 91,5 en Aquitania en personas sin enfermedad respiratoria.',
      columnas: ['Lugar', 'Altura', 'Sin enfermedad', 'Con enfermedad'],
      filas: [
        ['Barranquilla y dos municipios vecinos al mar', 'Menos de 50 m', '98 %', '98 %'],
        ['Bucaramanga', '959 m', '97,7 %', '97 %'],
        ['Cali', '1.018 m', '97,3 %', '97 %'],
        ['Medellín', '1.495 m', '97,0 %', '95,5 %'],
        ['Bogotá', '2.640 m', '93,2 %', '91,6 %'],
        ['Samacá', '2.765 m', '91,8 %', '90,7 %'],
        ['Aquitania', '3.030 m', '91,5 %', '90,2 %'],
      ],
      nota: 'Medianas en adultos de 40 años o más: la mitad estaba por encima y la mitad por debajo. No son límites para decidir un tratamiento. Entre 1.500 y 2.600 metros el estudio no tiene datos.',
      fuente: 'Gonzalez-Garcia et al., 2026 [4].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Cuando alguien dice «eso no lo cubre»',
      alt: 'Flujo: se consulta la lista vigente por principio activo; si está, se entrega; si no, se llama a quien formuló para escoger otra opción con corticoide.',
      preguntas: [
        { pregunta: '¿Consultaste hoy la lista vigente, por principio activo?', respuestas: [
          { cuando: 'No', hacer: 'Hazlo antes de responder. La memoria no cuenta.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Mira si está y en qué presentación.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Está incluido?', respuestas: [
          { cuando: 'Sí', hacer: 'Se entrega, con demostración de la técnica.', tono: 'bien' },
          { cuando: 'No', hacer: 'No lo reemplaces por salbutamol.', sigue: true, tono: 'alerta' },
        ] },
        { pregunta: '¿Hay otra opción de la misma familia que sí esté?', respuestas: [
          { cuando: 'Sí', hacer: 'Llama a quien formuló y propón la alternativa.', tono: 'bien' },
          { cuando: 'No', hacer: 'Orienta el trámite y acuerda con el médico qué usa mientras tanto.', tono: 'alto' },
        ] },
      ],
      nota: 'Los trámites dependen de la norma vigente y de cada asegurador. Compruébalos en tu institución.',
      fuente: 'Elaboración propia para el curso.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Toda lista impresa necesita fecha',
      texto: 'Si no dice cuándo se revisó, no se usa para negarle un medicamento a nadie. Se consulta la vigente.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un colega te muestra la guía colombiana de 2013 para defender que un joven con asma siga solo con salbutamol. ¿Qué le respondes?',
      opciones: [
        { texto: 'Que la guía nacional manda y la de afuera no aplica en el país', correcta: false, retro: 'Una guía orienta según la evidencia de su fecha. Trece años después se sabe más sobre el riesgo del salbutamol solo.' },
        { texto: 'Que la guía es de 2013 y hoy se sabe que eso deja en riesgo', correcta: true, retro: 'Eso es. No hace falta desacreditarla: basta con mirar su fecha y lo que se aprendió después.' },
        { texto: 'Que las dos dicen lo mismo, pero con palabras diferentes', correcta: false, retro: 'No dicen lo mismo. Según GINA 2026, toda persona con asma necesita corticoide inhalado.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Un hombre de 55 años vive en Cali y su saturación es de 91 %, igual a la de su hermano en Aquitania. Los dos se sienten bien. ¿Qué piensas?',
      opciones: [
        { texto: 'Que el de Cali necesita valoración, porque allí es bajo', correcta: true, retro: 'Correcto. En Cali la mediana sin enfermedad fue de 97,3 %. Para el hermano, 91 % está muy cerca de la suya.' },
        { texto: 'Que ambos están bien, porque tienen el mismo número', correcta: false, retro: 'El mismo número significa cosas distintas a mil y a tres mil metros.' },
        { texto: 'Que ambos necesitan oxígeno, porque no llegan a 92 %', correcta: false, retro: 'Un corte del nivel del mar no se traslada a la altura. Y el oxígeno no se decide con una sola lectura del dedo.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Repasa qué más puede salir mal',
      texto: 'Preguntas para practicar cómo se detecta y se reporta una reacción adversa.',
      boton: 'Practicar farmacovigilancia', ruta: '/examenes/examen-de-farmacovigilancia',
    },
    {
      titulo: 'Tos larga en Colombia: piensa también en esto',
      texto: 'Antes de culpar al asma o a la EPOC, resuelve un caso de tuberculosis.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/tuberculosis',
    },
  ],
  ejemploResuelto: {
    titulo: 'La cuenta que no cuadraba',
    enunciado: 'Un celador de 60 años con EPOC reclama un inhalador con dos broncodilatadores de acción larga: treinta dosis, una al día. Es del régimen subsidiado. Dice que «a veces no lo entregan porque es de los caros». En seis meses reclamó tres. ¿Qué haces?',
    pasos: [
      { titulo: 'Comprueba la cobertura', accion: 'Buscas los dos principios activos en la lista vigente.', porque: 'Las parejas de broncodilatadores largos entraron al plan en 2022, para los dos regímenes [1]. Hay que ver cómo están hoy.' },
      { titulo: 'Haz la cuenta', accion: 'Tres inhaladores de treinta dosis cubren 90 días de 180: la mitad.', porque: '3 × 30 = 90. Lleva medio semestre sin su tratamiento de base.' },
      { titulo: 'Separa las causas', accion: 'Le preguntas qué pasó cada mes que faltó.', porque: 'No es lo mismo «no había», «me dijeron que no» y «me sentía bien». La primera la resuelve la farmacia; la tercera, una conversación.' },
      { titulo: 'Resuelve lo que te toca', accion: 'Dejas programada la próxima entrega y le das un teléfono para avisar si no la hay.', porque: 'Un tratamiento diario no puede depender de que él insista en la ventanilla.' },
      { titulo: 'Avisa', accion: 'Le escribes al médico: «usó la mitad de las dosis en seis meses».', porque: 'Sin ese dato, si él se ahoga, le pueden agregar otro medicamento a uno que no está usando.' },
    ],
    conclusion: 'El inhalador no falló y la fórmula tampoco. Falló la entrega, y eso se arregla del lado de acá del vidrio.',
  },
  practica: {
    titulo: 'La mudanza', objetivo: [1, 3, 4],
    enunciado: 'Una costurera de 62 años con EPOC se mudó de Santa Marta a Bogotá hace un mes. Allá su saturación era de 97 %; ayer, en una jornada de salud, le marcó 92 %. Se siente igual que siempre. Está asustada, y además le dijeron que en la nueva ciudad «no le van a dar el inhalador».',
    preguntas: [
      '¿Qué le dices del 92 %?',
      '¿Qué cambiaría tu respuesta?',
      '¿Cómo manejas lo del inhalador?',
    ],
    pistas: [
      'Compara con la fila de Bogotá, en la columna que le corresponde.',
      'Piensa en síntomas nuevos y en cómo se mueve el número.',
      'La cobertura no depende de lo que diga un vecino.',
    ],
    solucion: [
      'Que en Bogotá la mediana de las personas con enfermedad respiratoria fue de 91,6 % [4]. El suyo está cerca de lo que se ve allí. Conviene que lo anote como su punto de partida y lo cuente en su próximo control.',
      'Más ahogo, labios morados, confusión, o un número que baja frente al de ayer. Entonces se valora el mismo día.',
      'Se consulta la lista vigente por principio activo y se confirma el cambio de sede con su asegurador. Lo urgente es que no se quede sin dosis durante el trámite.',
    ],
  },
  caso: {
    titulo: 'El de siempre', objetivo: [1, 4],
    contexto: 'Un mensajero de 27 años con asma trae una fórmula de budesonida con formoterol. En el sistema aparece agotado hasta el jueves; hoy es lunes. Le quedan pocas dosis de salbutamol y anoche se despertó tosiendo. Ahora habla bien.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le entrego salbutamol para que aguante, y que vuelva el jueves', correcta: false, retro: 'Lo devuelves a lo que el médico quiso dejar atrás: salbutamol solo, y con síntomas nocturnos. Tres noches así pueden terminar en urgencias.' },
      { texto: 'Le entrego otro inhalador con corticoide parecido que sí tengo', correcta: false, retro: 'La idea va bien encaminada, pero cambiar un medicamento formulado no te corresponde. Falta una llamada.' },
      { texto: 'Llamo a quien formuló para acordar hoy una opción con corticoide', correcta: true, retro: 'Correcto. Hay otras combinaciones, u otra sede que lo tenga. Sale hoy con corticoide inhalado, con una indicación clara y sabiendo cuándo ir a urgencias.' },
    ],
  },
  errores: [
    { error: 'Responder de memoria que un inhalador no está cubierto.', correccion: 'La lista cambió en 2022 y se sigue actualizando. Se consulta la vigente, por principio activo.' },
    { error: 'Ofrecer salbutamol mientras llega el corticoide.', correccion: 'En asma, el salbutamol solo es justo lo que se quiere evitar [3]. Se llama y se acuerda otra opción.' },
    { error: 'Leer una oximetría de la altura con los números del nivel del mar.', correccion: 'En Aquitania la mediana de personas sin enfermedad fue de 91,5 % [4]. Se compara con el lugar y con la misma persona.' },
    { error: 'Pensar que capacitar al equipo una vez es suficiente.', correccion: 'En un estudio en droguerías subió el conocimiento, pero no cambió la atención [9]. Hay que acordar la tarea y revisarla.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué inhaladores entraron al plan de beneficios en enero de 2022?', respuesta: 'Los de acción larga: combinados con corticoide, solos o en pareja. También algunos biológicos.' },
    { objetivo: 1, pregunta: '¿Qué haces antes de decir «no lo cubre»?', respuesta: 'Consultar la lista vigente, por principio activo, y anotar la fecha.' },
    { objetivo: 2, pregunta: '¿Qué separa a la guía colombiana de asma de GINA 2026?', respuesta: 'Trece años de evidencia. GINA 2026 no acepta el salbutamol solo y recomienda corticoide inhalado para todos.' },
    { objetivo: 3, pregunta: '¿Cuál fue la saturación mediana en Bogotá en adultos sin enfermedad respiratoria?', respuesta: '93,2 %, frente a 98 % al nivel del mar.' },
    { objetivo: 4, pregunta: '¿Quién formula la mayor parte del tratamiento de la EPOC en Colombia?', respuesta: 'El médico general: casi nueve de cada diez en un estudio de más de nueve mil personas.' },
  ],
  resumen: [
    'Desde 2022 el plan incluye corticoide combinado y broncodilatadores de acción larga. La lista se actualiza: consulta la vigente.',
    'Una guía se lee con su fecha. La colombiana de asma es de 2013; GINA 2026 ya no acepta el salbutamol solo.',
    'La saturación baja con la altura. Compara con el lugar y con la misma persona.',
    'El médico general formula y la farmacia ve las entregas. Juntar esas dos miradas es tu trabajo.',
    'Nadie con asma debe salir solo con salbutamol porque así decía un papel.',
  ],
  referencias: [PLAN2022, ASMA_CO, GINA26, OXIMETRIA, DISPOSITIVOS, EPOC_CO, LENA, DENNIS, DROGUERIAS, JIA, GOLD26, BOGOTA],
  keywords: ['Colombia', 'plan de beneficios', 'cobertura de inhaladores', 'guía colombiana de asma', 'GINA 2026', 'saturación de oxígeno', 'altura', 'humo de leña', 'servicio farmacéutico', 'cámara espaciadora'],
};
