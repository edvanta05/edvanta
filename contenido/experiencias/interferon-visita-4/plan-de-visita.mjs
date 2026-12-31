/**
 * Unidad 4, clase 12. Proyecto final: plan de visita científica para el
 * interferón en colirio.
 *
 * Fuentes nuevas leídas el 27-dic-2026: Rome y otros, 2025, texto completo en
 * PMC (introducción, resultados y discusión); Mintzes y otros, 2026, resumen
 * en PubMed; Tananuvat y otros, 2022, resultados y figura 1; Kozma y otros,
 * 2022, figura 2 y tabla de estudios incluidos. Las normas son las de la clase
 * 10; los plazos de farmacovigilancia, los de la clase 9.
 *
 * El formato del plan es una guía del curso, no un procedimiento de ninguna
 * empresa. Andrés y su coordinadora son ficticios.
 */
import { ROME, MINTZES, TANANUVAT, KOZMA, SRIPAWADKUL, ALVARADO, CORGIOLU, RES1896_MAG, DEC334_PROM, LEY1438_DADIVAS, RES15321, RB_2026 } from './fuentes.mjs';

export default {
  titulo: 'Proyecto final: plan de visita científica para el interferón en colirio',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la duodécima clase del Curso de interferón alfa-2b en colirio para visitadores médicos. Es la última y es tu proyecto final. Vas a reunir todo lo que aprendiste en un plan de visita científica: a quién visitas, con qué evidencia, qué respuestas llevas listas, cómo pasa la revisión regulatoria y qué haces después.',
  },
  objetivo: 'Al terminar vas a poder preparar una visita de información científica sostenida en evidencia y su revisión regulatoria.',
  gancho: {
    titulo: 'El encargo final',
    texto: 'La coordinadora de Andrés le pide un plan escrito para su primera visita al servicio de oftalmología de un hospital de Medellín. «Quiero ver a quién vas a visitar, qué evidencia llevas y qué vas a decir», le escribe. «Y antes de ir, el plan pasa por el área regulatoria». Andrés tiene una semana. Una revisión de 2025 le da una pista de por dónde empezar [2].',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/seis-formas-clinicas-de-la-neoplasia-escamosa-en-tailandia.webp', ancho: 777, alto: 391,
      credito: { fuente: 'Tananuvat N, Niparugs M, Wiwatwongwana D, et al. BMC Ophthalmol. 2022;22:121, figura 1', url: 'https://doi.org/10.1186/s12886-022-02340-y', licencia: 'CC BY 4.0' },
      alt: 'Seis fotos de ojos con lesiones distintas en la superficie: una masa roja, una placa blanca, una masa gelatinosa, una forma mixta, una masa difusa y una lesión con pigmento.',
      pie: 'Seis formas de la misma enfermedad, en un hospital del norte de Tailandia. En la a, una masa papiliforme, la más frecuente allí. En la b, una placa blanca. En la c, una masa gelatinosa. En la d, una forma combinada. En la e, una masa difusa con úlcera. En la f, una masa con pigmento. Conocer estas formas te ayuda a entender lo que el oftalmólogo ve cada día en su consulta [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/resolucion-con-gotas-frente-a-cirugia-en-un-metaanalisis.webp', ancho: 669, alto: 355,
      credito: { fuente: 'Kozma K, Dömötör ZR, Csutak A, et al. Sci Rep. 2022;12:14221, figura 2', url: 'https://doi.org/10.1038/s41598-022-18545-6', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de bosque con cuatro estudios y un rombo final. Todas las líneas horizontales cruzan la línea vertical del uno.',
      pie: 'El metaanálisis de 2022 comparó el éxito de las gotas y de la cirugía en cuatro estudios. Cada fila, en inglés, es un estudio: dos usaron interferón, uno mitomicina y otro las tres gotas. El cuadro marca el resultado y la línea, su incertidumbre. A la izquierda del uno se favorecen las gotas; a la derecha, la cirugía. Todas las líneas y el rombo final cruzan el uno. Hubo 77 éxitos en 79 pacientes con gotas y 79 en 80 con cirugía; el estudio más grande solo incluyó casos tratados con éxito [7].',
    },
  ],
  activacion: [
    { pregunta: '¿Crees que una visita educativa basada en evidencia puede cambiar la forma de prescribir?', respuesta: 'Sí, en muchos estudios. En una revisión de 2025, 69 de cada 100 estudios con menor riesgo de sesgo lograron algún cambio significativo [2].' },
    { pregunta: '¿Qué crees que debe revisar el área regulatoria antes de una visita?', respuesta: 'Que no haya publicidad, envíos por redes o mensajería, datos sin cita ni regalos [3,4,5].' },
  ],
  objetivos: [
    'Explicar qué distingue una visita de información científica de una visita promocional.',
    'Seleccionar y evaluar la evidencia que sostiene la visita.',
    'Construir mensajes equilibrados y verificables.',
    'Preparar el plan para la revisión regulatoria.',
    'Planear la farmacovigilancia y el seguimiento de la visita.',
  ],
  conceptos: [
    { icono: 'GraduationCap', termino: 'Visita académica', definicion: 'Visita educativa e interactiva que lleva evidencia sobre medicamentos a quienes prescriben [2].' },
    { icono: 'Target', termino: 'Mensaje clave', definicion: 'Idea breve, equilibrada y con su cita, que el profesional puede verificar [3].' },
    { icono: 'ShieldCheck', termino: 'Revisión regulatoria', definicion: 'Control previo de los materiales y mensajes por el área regulatoria de la empresa, que responde por ellos [4].' },
    { icono: 'ClipboardCheck', termino: 'Lista de chequeo', definicion: 'Preguntas para comprobar que el plan cumple la norma antes de usarlo [3,4,5].' },
    { icono: 'CalendarClock', termino: 'Seguimiento', definicion: 'Registro de lo que se preguntó y cumplimiento de lo que quedó pendiente.' },
  ],
  mapa: {
    centro: 'Plan de visita científica',
    ramas: [
      { titulo: 'Conocer', icono: 'Users', nodos: ['Especialidad', 'Práctica', 'Dudas'] },
      { titulo: 'Evidencia', icono: 'FileSearch', nodos: ['Pocas fuentes', 'Artículos completos', 'Seis preguntas'] },
      { titulo: 'Mensaje', icono: 'Target', nodos: ['Solo si preguntan', 'Equilibrio', 'Sin promesas'] },
      { titulo: 'Revisión', icono: 'ShieldCheck', nodos: ['Lista de chequeo', 'Área regulatoria', 'Sin regalos'] },
      { titulo: 'Después', icono: 'CalendarClock', nodos: ['Farmacovigilancia', 'Envíos', 'Autoevaluación'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué hace científica a una visita',
      parrafos: [
        'Una revisión sistemática de 2025 analizó 118 estudios de visita académica [2]. Así se llama la visita educativa e interactiva que lleva evidencia sobre medicamentos a quienes prescriben [2]. Entre los 36 estudios con menor riesgo de sesgo, 69 de cada 100 lograron cambios significativos en al menos un resultado de prescripción [2].',
        'El cambio no fue enorme. La mediana de mejora fue de 4 puntos porcentuales en la proporción de pacientes con el medicamento buscado [2]. Pero los autores recuerdan que unos pocos puntos, a gran escala, pueden cambiar mucho la atención y el costo [2]. En ocho de cada diez estudios, quien hacía la visita era un profesional de la salud: médico, farmacéutico o enfermero [2].',
        'Los autores destacan dos rasgos. La información cambia más la práctica cuando parte de lo que ese médico sabe, cree y hace [2]. Y las reuniones individuales funcionaron mejor que las de grupo, quizá porque permiten ajustar el mensaje a cada profesional [2].',
        'La visita comercial clásica tiene otro historial. Una revisión Cochrane de 2026 encontró que las interacciones promocionales con la industria se asocian probablemente con una prescripción menos apropiada, más cantidad y más costo [6]. Tu visita debe parecerse a la primera, no a la segunda.',
        'Eso exige un plan. Esta clase es tu proyecto final: vas a armar el plan de Andrés en seis pasos, con un formato que puedes usar en cualquier visita.',
      ],
    },
    {
      titulo: 'Paso 1: conoce al profesional y su consulta',
      parrafos: [
        'Antes de preparar un dato, averigua a quién vas a visitar. ¿Es especialista en córnea o un oftalmólogo general? ¿Ya usa gotas para esta enfermedad? ¿Qué dudas ha expresado? La visita académica funciona mejor cuando parte de esas respuestas [2].',
        'Pregunta también cuánto tiempo tendrás. Una revisión de 2026 describe cómo las consultas cortas hacen que el médico dependa más de la información resumida que le llega [11]. Por eso tu resumen debe ser fiel. Si tienes diez minutos, tu plan debe caber en diez minutos.',
        'Repasa también la enfermedad como la ve él. En un hospital del norte de Tailandia, casi la mitad de las lesiones eran masas papiliformes [1]. Les seguían las placas blancas, las masas gelatinosas y las formas combinadas [1]. Seis de cada diez estaban en el limbo, el borde entre la córnea y la conjuntiva [1].',
        'Si conoces su consulta, entiendes mejor sus preguntas. Un médico que atiende muchas lesiones extensas preguntará por la rapidez, y ahí la mitomicina le lleva ventaja al interferón [9]. Uno que atiende pacientes con defensas bajas querrá saber qué pasa con ellos, y la serie de Miami tiene datos sobre eso [8].',
      ],
    },
    {
      titulo: 'Paso 2: reúne la evidencia',
      parrafos: [
        'Elige pocas fuentes y sólidas. Para el interferón en colirio, el núcleo puede tener cuatro piezas. La primera, el metaanálisis de 2022 frente a la cirugía [7]. La segunda, la serie de Miami, con seguimiento a cinco años [8]. La tercera, el ensayo mexicano frente a la mitomicina, solo en lesiones intraepiteliales localizadas [9]. La cuarta, una revisión de 2025 sobre efectos adversos [12].',
        'A cada fuente hazle las preguntas de la unidad 3: diseño, número de pacientes, tipo de lesiones, forma de medir la resolución, tiempo de seguimiento e intereses de los autores. Anota las respuestas junto a cada dato. Así sabrás cuánto peso darle cuando lo cites.',
        'Mira la figura del metaanálisis. Cada línea es un estudio, y todas cruzan la línea vertical del uno, que marca la ausencia de diferencia [7]. El rombo final también la cruza, y es muy ancho [7]. Esa imagen dice «sin diferencias», pero también «mucha incertidumbre».',
        'Lleva los artículos completos, no un resumen hecho por la empresa. Y nunca uses un dato que no puedas mostrar con su fuente. La norma prohíbe usar mal las citas de investigaciones y las estadísticas [3].',
      ],
    },
    {
      titulo: 'Paso 3: construye un mensaje equilibrado',
      parrafos: [
        'La visita trata de la enfermedad. Del colirio hablas solo si el médico pregunta, y para eso llevas listas tres respuestas, cada una con su cita. Por ejemplo: qué muestra la evidencia sobre la resolución, qué muestra sobre la tolerancia y cuáles son sus límites [7,8,9]. Tres ideas claras caben en una visita corta; diez no.',
        'Cada mensaje debe ser equilibrado. La norma pide información precisa, equilibrada, honesta, objetiva y completa [3]. Si dices que el colirio dio menos efectos adversos que la mitomicina, di también que es más lento y que la diferencia en efectos no fue significativa [9]. Si citas la recurrencia baja de Miami, di que es una serie retrospectiva [8].',
        'Revisa las palabras. Nada de «cura», «garantizado» ni «sin efectos adversos»: crean falsas expectativas [4]. Nada de frases que desprestigien a la mitomicina o al fluorouracilo: la norma prohíbe las comparaciones peyorativas [4]. Una revisión de 2025 propone un lugar para cada gota según la lesión y el ojo [12]. Y siempre el nombre de la molécula, no una marca.',
        'Prepara también las respuestas a las preguntas probables. Usa la tabla de la clase 11 como base y agrega las que te sugiera el paso 1. Para cada una, anota la respuesta corta y la fuente que la sostiene.',
      ],
    },
    {
      titulo: 'Paso 4: la revisión regulatoria',
      parrafos: [
        'Ningún material sale sin revisión. La empresa responde por cualquier transgresión en sus materiales de información, promoción y publicidad [4]. Por eso el plan completo, con sus mensajes y sus fuentes, pasa antes por el área regulatoria.',
        'Para facilitar esa revisión, entrega el plan con una lista de chequeo. ¿Hay alguna pieza que pueda leerse como publicidad de un magistral? Está prohibida [3]. ¿Algún envío por redes o por mensajería? También está prohibido [4]. ¿Cada dato tiene su cita verificable? ¿La visita incluye algún regalo, comida o pago? Las dádivas están prohibidas [5].',
        'Acepta las correcciones sin discutir. Si el área regulatoria quita una frase, no la digas de palabra en la visita. Lo que no pasa la revisión por escrito tampoco pasa en la conversación.',
        'Guarda la versión aprobada de cada material, con su fecha. Si alguien pregunta después qué se entregó, la respuesta está en ese archivo y no en tu memoria.',
      ],
    },
    {
      titulo: 'Pasos 5 y 6: farmacovigilancia y seguimiento',
      parrafos: [
        'Lleva a la visita el formato de reporte de eventos adversos y conoce los plazos. Los eventos serios se comunican al INVIMA dentro de los quince días calendario siguientes a conocerlos; los no serios, dentro de noventa [10]. Si el oftalmólogo menciona un efecto, lo anotas y lo entregas el mismo día al área de farmacovigilancia.',
        'Si el médico pregunta por un uso que la literatura no respalda, no improvises. Dile lo que sabes y lo que no, y anótalo como pendiente para responder por escrito [3].',
        'Después de la visita, registra qué preguntó el médico, qué respondiste y qué quedó pendiente. Envía los artículos prometidos por un canal aprobado [3]. Un compromiso cumplido en pocos días vale más que cualquier material.',
        'Por último, evalúa tu propia visita. ¿Hablaste más que el médico? ¿Algún dato salió sin cita? ¿Prometiste algo? Una revisión de 2026 describe cómo la confianza y la familiaridad crecen con cada visita repetida [11]. Esa confianza solo se sostiene si cada dato resiste la lectura del artículo original.',
        'Con estos seis pasos, Andrés entrega su plan. No lleva folletos ni promesas. Lleva cuatro artículos, tres respuestas por si le preguntan por el colirio, una lista de preguntas probables y el formato de farmacovigilancia. Es todo lo que necesita una visita científica.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1, titulo: 'El plan en el tiempo',
      alt: 'Línea de tiempo con seis momentos del plan de visita, desde conocer al profesional hasta cumplir los envíos.',
      hitos: [
        { cuando: 'Semanas antes', titulo: 'Conocer al profesional', texto: 'Su especialidad, su práctica y sus dudas [2].', tono: 'normal' },
        { cuando: 'Días antes', titulo: 'Reunir la evidencia', texto: 'Pocas fuentes, evaluadas y completas [7,8,9].', tono: 'normal' },
        { cuando: 'Antes de imprimir', titulo: 'Revisión regulatoria', texto: 'El plan y la lista de chequeo van al área regulatoria [4].', tono: 'alerta' },
        { cuando: 'Durante la visita', titulo: 'Escuchar y responder', texto: 'La enfermedad y preguntas abiertas; del colirio, solo lo que pregunten.', tono: 'bien' },
        { cuando: 'El mismo día', titulo: 'Reportar', texto: 'Cualquier evento adverso va al área de farmacovigilancia [10].', tono: 'alto' },
        { cuando: 'Días después', titulo: 'Cumplir', texto: 'Enviar los artículos prometidos y registrar lo pendiente.', tono: 'bien' },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Formato del plan de visita',
      alt: 'Tabla con las siete partes del plan, qué escribir en cada una y el ejemplo de Andrés.',
      columnas: ['Parte', 'Qué escribir', 'Ejemplo de Andrés'],
      filas: [
        ['Profesional', 'Especialidad, práctica y dudas conocidas', 'Oftalmóloga general; pregunta por el tiempo de respuesta'],
        ['Fuentes', 'Tres a cinco artículos completos y evaluados', 'Metaanálisis, serie de Miami, ensayo mexicano y revisión de 2025 [7,8,9,12]'],
        ['Mensajes', 'Tres respuestas equilibradas con cita, por si preguntan', 'Resolución, tolerancia y límites de la evidencia'],
        ['Preguntas probables', 'Respuesta corta y fuente de cada una', 'Tiempo, carcinoma invasor y costo'],
        ['Revisión regulatoria', 'Lista de chequeo y aprobación escrita', 'Sin publicidad, sin mensajería y sin regalos [3,4,5]'],
        ['Farmacovigilancia', 'Formato y plazos a mano', 'Serios en quince días y no serios en noventa [10]'],
        ['Seguimiento', 'Pendientes, envíos y autoevaluación', 'Enviar el ensayo mexicano completo'],
      ],
      nota: 'Este formato es una guía del curso; tu empresa puede tener el suyo.',
      fuente: 'Elaboración propia con base en las fuentes citadas en esta clase.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Lo que no pasa por escrito no pasa de palabra',
      texto: 'Si el área regulatoria quita una frase de tu plan, tampoco la digas en la conversación. La empresa responde por sus materiales y mensajes [4].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué encontró la revisión de 2025 sobre las visitas académicas individuales?',
      opciones: [
        { texto: 'Que no cambiaron la prescripción.', correcta: false, retro: 'No. Muchas lograron cambios significativos [2].' },
        { texto: 'Que funcionaron mejor que las de grupo.', correcta: true, retro: 'Correcto. Permiten ajustar el mensaje a cada profesional [2].' },
        { texto: 'Que solo sirven en los hospitales.', correcta: false, retro: 'No. No hubo diferencias entre los distintos lugares de atención [2].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Qué significa que todas las líneas del metaanálisis crucen la línea del uno?',
      opciones: [
        { texto: 'Que las gotas fueron mejores.', correcta: false, retro: 'No. Para eso, la línea tendría que quedar toda a la izquierda [7].' },
        { texto: 'Que la cirugía fue mejor.', correcta: false, retro: 'No. Para eso, la línea tendría que quedar toda a la derecha [7].' },
        { texto: 'Que no hubo diferencia demostrada.', correcta: true, retro: 'Correcto, y con mucha incertidumbre [7].' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Quién responde por una transgresión en los materiales de promoción?',
      opciones: [
        { texto: 'La empresa que los usa.', correcta: true, retro: 'Correcto. La norma pone esa responsabilidad en la empresa [4].' },
        { texto: 'El médico que los recibe.', correcta: false, retro: 'No. La responsabilidad es de la empresa [4].' },
        { texto: 'Nadie, si no hay queja.', correcta: false, retro: 'No. La responsabilidad existe aunque nadie se queje [4].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Repasa los asuntos regulatorios', texto: 'La revisión regulatoria es el filtro de tu plan. Comprueba que dominas la norma.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
    { titulo: 'Cierra el curso con oncología', texto: 'El interferón es un tratamiento oncológico. Pon a prueba tu farmacología oncológica.', boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-farmacologia-oncologica' },
  ],
  ejemploResuelto: {
    titulo: 'Andrés arma sus tres mensajes',
    enunciado: 'Con sus fuentes evaluadas, Andrés escribe tres mensajes, que solo dirá si le preguntan por el colirio, y los pasa por revisión [4,7,9].',
    pasos: [
      { titulo: 'Mensaje de eficacia', accion: 'Escribe: «Un metaanálisis de 2022 no encontró diferencias frente a la cirugía, con evidencia de baja calidad».', porque: 'Da el resultado y su límite en la misma frase [7].' },
      { titulo: 'Mensaje de tolerancia', accion: 'Escribe: «En un ensayo, la mitad tuvo algún efecto adverso con interferón, ninguno grave, frente a 77 de cada 100 con mitomicina».', porque: 'Es un dato verificable y aclara que no hubo efectos graves [9].' },
      { titulo: 'Mensaje de límites', accion: 'Escribe: «Es más lento: unos 144 días frente a 59 con mitomicina, en lesiones localizadas. Si no hay respuesta, puede ser invasora».', porque: 'Decir lo que no favorece al colirio es parte del equilibrio [9].' },
      { titulo: 'Revisión', accion: 'Envía los tres mensajes, con sus fuentes, al área regulatoria.', porque: 'La empresa responde por sus mensajes [4].' },
    ],
    conclusion: 'El área regulatoria le pide agregar al segundo mensaje que la diferencia no fue significativa. Andrés lo agrega.',
  },
  practica: {
    titulo: 'La lista de chequeo de Andrés',
    objetivo: [4],
    enunciado: 'El primer borrador de Andrés incluía un folleto con la frase «el tratamiento sin cirugía», un envío de resúmenes por WhatsApp y un almuerzo para el servicio [3,4,5].',
    preguntas: [
      '¿Qué problema tiene el folleto?',
      '¿Qué problema tiene el envío por WhatsApp?',
      '¿Qué problema tiene el almuerzo?',
    ],
    pistas: [
      'Recuerda qué dice la Resolución 1896 sobre los magistrales.',
      'Piensa en los canales que prohíbe el Decreto 334.',
      'Piensa en la Ley 1438 de 2011.',
    ],
    solucion: [
      'Es publicidad de un magistral, que está prohibida, y la frase crea falsas expectativas [3,4].',
      'Las aplicaciones de mensajería están prohibidas para informar sobre medicamentos con fórmula [4].',
      'Puede ser una dádiva prohibida; Andrés lo quita y lo consulta con el área regulatoria [5].',
    ],
  },
  caso: {
    titulo: 'La frase corregida',
    objetivo: [3],
    contexto: 'El área regulatoria corrigió el mensaje de tolerancia de Andrés para agregar que la diferencia no fue significativa. En la visita, Andrés siente que la versión original «suena mejor» [4,9].',
    pregunta: '¿Qué debería hacer Andrés?',
    opciones: [
      { texto: 'Decir la versión original, porque el dato es cierto.', correcta: false, retro: 'Sin el contexto, el dato exagera. Y lo que no pasó por escrito no pasa de palabra.' },
      { texto: 'Usar la versión corregida, con su contexto.', correcta: true, retro: 'Correcto. Es la versión equilibrada y la que aprobó la empresa [4,9].' },
      { texto: 'No hablar de tolerancia en la visita.', correcta: false, retro: 'No hace falta. La versión corregida es útil y verificable.' },
    ],
  },
  errores: [
    { error: 'Llevar diez mensajes a una visita corta.', correccion: 'Bastan tres respuestas con cita, y solo si el médico pregunta por el colirio [3].' },
    { error: 'Usar el resumen de la empresa en lugar del artículo.', correccion: 'Lleva los artículos completos; la norma prohíbe usar mal las citas y las estadísticas [3].' },
    { error: 'Decir de palabra lo que el área regulatoria quitó.', correccion: 'La empresa responde por sus materiales y mensajes [4].' },
    { error: 'Ofrecer un almuerzo para facilitar la visita.', correccion: 'Las dádivas a los profesionales de la salud están prohibidas [5].' },
    { error: 'Ir a la visita sin el formato de farmacovigilancia.', correccion: 'Los eventos serios se comunican al INVIMA en quince días; el reporte empieza contigo [10].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué es una visita académica?', respuesta: 'Una visita educativa e interactiva que lleva evidencia sobre medicamentos a quienes prescriben.' },
    { objetivo: 1, pregunta: '¿Con qué se asociaron las interacciones promocionales en la revisión Cochrane de 2026?', respuesta: 'Con una prescripción probablemente menos apropiada, con más cantidad y más costo.' },
    { objetivo: 2, pregunta: '¿Qué preguntas le haces a cada fuente?', respuesta: 'Diseño, número de pacientes, tipo de lesiones, cómo midió la resolución, seguimiento e intereses de los autores.' },
    { objetivo: 3, pregunta: '¿Cuántas respuestas sobre el colirio conviene llevar listas, por si el médico pregunta?', respuesta: 'Tres, cada una con su cita y su contexto.' },
    { objetivo: 4, pregunta: '¿Qué revisa la lista de chequeo?', respuesta: 'Que no haya publicidad, envíos por redes o mensajería, datos sin cita ni regalos.' },
    { objetivo: 5, pregunta: '¿En qué plazo se comunican al INVIMA los eventos adversos serios?', respuesta: 'Dentro de los quince días calendario siguientes a conocerlos.' },
  ],
  resumen: [
    'La visita académica, individual e interactiva, cambia la prescripción en muchos estudios [2].',
    'El plan empieza por conocer al profesional y la enfermedad que ve en su consulta [1,2].',
    'La evidencia se elige con criterio y se lleva completa; del colirio se habla solo si preguntan, con pocas respuestas, equilibradas y con cita [3,7].',
    'Nada sale sin revisión regulatoria: ni publicidad, ni mensajería, ni regalos [3,4,5].',
    'La visita termina con farmacovigilancia, envíos cumplidos y una autoevaluación honesta [10].',
  ],
  referencias: [TANANUVAT, ROME, RES1896_MAG, DEC334_PROM, LEY1438_DADIVAS, MINTZES, KOZMA, SRIPAWADKUL, ALVARADO, RES15321, RB_2026, CORGIOLU],
  keywords: ['plan de visita científica', 'visita académica en medicina', 'visitador médico interferón', 'información científica para oftalmólogos', 'revisión regulatoria de materiales promocionales', 'mensajes clave basados en evidencia', 'farmacovigilancia en la visita médica', 'interferón alfa-2b en colirio'],
};
