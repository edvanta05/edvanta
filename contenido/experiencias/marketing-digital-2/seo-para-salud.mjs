/**
 * Unidad 2, clase 2. SEO para salud: responder bien lo que la gente pregunta.
 *
 * Fuentes leídas en esta tarea: Kamiński y otros, 2019, búsquedas sobre
 * acidez en seis países, con su figura 2; Allam y otros, 2014, dos
 * experimentos que manipularon los resultados de un buscador, con su figura
 * 2; Nguyen, 2021, exactitud de los fragmentos destacados de Google sobre
 * medicamentos; Wardle y otros, 2025, búsqueda de salud con resúmenes de
 * inteligencia artificial; y la Resolución 1896 de 2023, artículos 3, 19 y
 * 25, en la compilación del INVIMA.
 *
 * Quintero y su sitio son ficticios.
 */
import { KAMINSKI, NGUYEN, ALLAM, WARDLE, RES1896 } from './fuentes.mjs';

export default {
  titulo: 'SEO para salud: responder bien lo que la gente pregunta',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase de la unidad 2 del Curso de Marketing Digital Farmacéutico. El SEO, u optimización para buscadores, suele verse como un juego de palabras clave. En salud es otra cosa: es encontrar las preguntas reales de la gente y responderlas mejor que nadie, con exactitud y dentro de la norma.',
  },
  objetivo: 'Al terminar vas a poder planear contenidos de salud a partir de lo que la gente busca y escribir respuestas exactas, verificables y conformes con la norma colombiana.',
  gancho: {
    titulo: 'La página que nadie encuentra',
    texto: 'Quintero administra el sitio educativo de una cadena de droguerías en Pereira. Tienen una página excelente sobre la acidez, revisada por un químico farmacéutico. Casi nadie llega a ella. Mientras tanto, un blog sin autor aparece primero con un «remedio casero definitivo». Quintero se pregunta si debe imitarlo para subir en Google.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/busquedas-de-acidez-en-cinco-paises.webp', ancho: 784, alto: 553,
      credito: { fuente: 'Kamiński M, Łoniewski I, Misera A, et al. Int J Environ Res Public Health. 2019;16(23):4591, figura 2', url: 'https://doi.org/10.3390/ijerph16234591', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de líneas en inglés con el número mensual de búsquedas sobre acidez en Google entre 2015 y 2019 en cinco países, con líneas de tendencia que suben en casi todos.',
      pie: 'Cada color es un país: Reino Unido, Alemania, Polonia, Canadá y Australia. El eje vertical es el número de búsquedas al mes sobre acidez; el horizontal, el tiempo. Los puntos son los meses y la línea gruesa, la tendencia, con su franja de incertidumbre en gris. En casi todos los países las búsquedas aumentaron. Detrás de cada punto hay cientos de miles de preguntas [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/conocimiento-segun-el-orden-de-los-resultados.webp', ancho: 798, alto: 639,
      credito: { fuente: 'Allam A, Schulz PJ, Nakamoto K. J Med Internet Res. 2014;16(4):e100, figura 2', url: 'https://doi.org/10.2196/jmir.2642', licencia: 'CC BY 2.0' },
      alt: 'Gráfico de líneas en inglés con la mediana del índice de conocimiento sobre vacunas en seis grupos experimentales, con barras de intervalo de confianza.',
      pie: 'Cada punto es un grupo que usó un buscador distinto. A la izquierda, Google normal; después, grupos que solo veían sitios a favor de la vacunación, mezclas en distintas proporciones y, al final, solo sitios en contra. El eje vertical es la mediana del conocimiento, o knowledge index. El conocimiento fue más alto en el grupo que solo vio sitios a favor [3].',
    },
  ],
  activacion: [
    { pregunta: 'Si buscas «cómo tomar» un medicamento en Google, ¿confías en el recuadro que aparece arriba?', respuesta: 'Mucha gente lo hace. Pero un estudio encontró que esos recuadros fueron muy poco exactos justamente en esa pregunta.' },
  ],
  objetivos: [
    'Usar los datos de búsqueda para identificar las preguntas de salud de una audiencia.',
    'Explicar cómo el orden de los resultados influye en lo que las personas creen.',
    'Reconocer los límites de las respuestas automáticas de los buscadores en información de medicamentos.',
    'Escribir una respuesta de salud optimizada que cumpla la norma colombiana.',
  ],
  conceptos: [
    { icono: 'Search', termino: 'Volumen de búsqueda', definicion: 'El número total de búsquedas de una palabra clave en un periodo, como el que ofrece el planificador de palabras clave de Google [1].' },
    { icono: 'BarChart3', termino: 'Infodemiología', definicion: 'El uso de datos de internet, como las búsquedas, para estudiar temas de salud en la población [1].' },
    { icono: 'FileText', termino: 'Fragmento destacado', definicion: 'Recuadro que el buscador muestra arriba de los resultados con una respuesta tomada de un sitio web, sin que el usuario entre a él [2].' },
    { icono: 'Layers', termino: 'Orden de los resultados', definicion: 'La selección y clasificación que hace el buscador, que influye en el conocimiento, las creencias y las actitudes de quien busca [3].' },
  ],
  mapa: {
    centro: 'SEO para salud',
    ramas: [
      { titulo: 'Preguntas', icono: 'Search', nodos: ['Volumen de búsqueda', 'Tratamiento y dieta', 'Estacionalidad'] },
      { titulo: 'Influencia', icono: 'Layers', nodos: ['El orden cambia creencias', 'Lo primero se lee', 'Calidad percibida'] },
      { titulo: 'Respuestas rápidas', icono: 'FileText', nodos: ['Fragmentos inexactos', 'Cómo tomarlo, lo peor', 'Resúmenes de IA'] },
      { titulo: 'Norma', icono: 'Scale', nodos: ['Corresponder al registro', 'Sin exagerar', 'Fórmula: solo búsqueda activa'] },
      { titulo: 'Buena respuesta', icono: 'CheckCircle2', nodos: ['Pregunta exacta', 'Fuente y fecha', 'Autor visible'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cada búsqueda es una pregunta',
      parrafos: [
        'Detrás de una palabra clave hay una persona con una duda. Un estudio sobre fragmentos de Google recoge datos de una encuesta: el 59 % de los adultos había usado internet para buscar información de salud en el último año [2]. Y de ellos, el 80 % empezó su búsqueda en Google [2].',
        'Esas búsquedas se pueden medir. Un estudio analizó las búsquedas relacionadas con la acidez en Google en seis países entre 2015 y 2019 [1]. Expresó el interés como búsquedas por cada 1000 años de usuario de Google, para comparar países de distinto tamaño [1].',
        'El resultado fue de 123,8 búsquedas en Alemania a 199,7 en Polonia [1]. Estados Unidos tuvo 194,5; Canadá, 178,1; Australia, 177,4; y Reino Unido, 152,5 [1]. En todos los países menos Alemania, las búsquedas aumentaron en el periodo [1]. Y en cuatro países fueron significativamente más bajas en verano [1].',
        'Para quien planea contenidos, la lección es directa. Antes de escribir, hay que saber qué pregunta la gente, con qué palabras y en qué momento del año.',
      ],
    },
    {
      titulo: 'De la palabra clave a la pregunta real',
      parrafos: [
        'El mismo estudio clasificó lo que buscaban las personas sobre la acidez. El tratamiento fue el tema principal, con entre el 19,0 % y el 41,3 % de las búsquedas según el país [1]. Siguieron la dieta, del 4,8 % al 10,7 %; los síntomas, del 2,6 % al 13,1 %; y las causas, del 3,7 % al 10,0 % [1].',
        'Ese reparto es un mapa de contenidos. Una página sobre la acidez que solo habla de su causa responde a una parte pequeña de lo que la gente quiere saber. Una estrategia completa cubre tratamiento, dieta, síntomas y causas, cada uno con su propia respuesta.',
        'Pero los datos de búsqueda tienen límites. El estudio no midió cuántas personas tenían acidez, sino cuántas veces la buscaron. Los autores advierten que las tendencias pueden reflejar la magnitud del problema, pero deben verificarse con estudios epidemiológicos [1]. Que mucha gente busque algo no prueba que mucha gente lo padezca.',
        'Hay otra lectura para la droguería de Quintero. Si la búsqueda más frecuente es sobre tratamiento, la respuesta debe orientar con responsabilidad. Eso incluye cuándo basta una medida sencilla y cuándo hay que consultar al médico.',
      ],
    },
    {
      titulo: 'El orden de los resultados cambia lo que la gente cree',
      parrafos: [
        'El buscador no es neutral. Dos experimentos manipularon los resultados de un buscador sobre vacunación para medir su efecto en las personas [3]. Algunos grupos solo veían sitios a favor de la vacunación, otros solo sitios en contra y otros, mezclas en distintas proporciones [3]. Un grupo control usó Google normal [3].',
        'En ambos experimentos, el conocimiento fue más alto en el grupo que solo vio sitios a favor de la vacunación [3]. Ese grupo reconoció más la importancia, los beneficios y la eficacia de la vacunación [3]. Los grupos que solo vieron sitios en contra mostraron más preocupación por los efectos y los daños [3].',
        'Un hallazgo llama la atención. Quienes usaron Google normal percibieron la información como de buena calidad [3]. Y eso pese a que su efecto sobre el conocimiento fue pequeño y sobre las creencias y actitudes hacia la vacunación, negativo [3].',
        'La consecuencia para el SEO en salud es ética, no solo técnica. Lo que aparece primero moldea lo que la gente cree. Ocupar esos primeros lugares con información correcta es una forma de proteger a la población.',
      ],
    },
    {
      titulo: 'Las respuestas rápidas no siempre aciertan',
      parrafos: [
        'Los buscadores responden cada vez más sin que la persona entre a un sitio. Desde 2014, Google muestra fragmentos destacados: un recuadro con una respuesta tomada de algún sitio web [2].',
        'Un estudio comparó esos fragmentos con las guías oficiales de medicamentos de la autoridad de Estados Unidos [2]. Tomó 10 medicamentos de uso ambulatorio y 6 preguntas de sus guías. Dos farmacéuticos calificaron la exactitud y la completitud de 46 fragmentos [2].',
        'En cinco de las seis preguntas, los fragmentos tuvieron menos del 50 % de exactitud y completitud [2]. La peor fue «¿cómo tomar el medicamento?», con la calificación más baja posible [2]. La mejor fue «¿cuáles son sus ingredientes?», aun así con apenas entre el 51 % y el 75 % [2]. La autora advierte que esto puede causar daño a los pacientes [2].',
        'Ahora se suman los resúmenes generados por inteligencia artificial. En un estudio cualitativo, 27 personas de 19 a 80 años buscaron información de salud en Google, ChatGPT y Alexa mientras pensaban en voz alta [4].',
        'Los participantes combinaron herramientas en lugar de usar una sola [4]. Valoraron a ChatGPT por su claridad y rapidez, incluso quienes dudaban de su exactitud [4]. Un tercio era multilingüe y señaló problemas con el reconocimiento de voz y la pertinencia cultural [4]. Con frecuencia saltaron los resúmenes de inteligencia artificial de Google para revisar los resultados tradicionales [4]. Y eligieron la herramienta según la gravedad del problema de salud [4]. El sitio con la respuesta correcta sigue siendo necesario.',
      ],
    },
    {
      titulo: 'Lo que la norma dice sobre posicionar medicamentos',
      parrafos: [
        'El SEO de un contenido de salud debe cumplir los principios de la Resolución 1896 de 2023. La publicidad no puede tener afirmaciones que, por ambigüedad o exageración, induzcan a error, engaño o confusión [5]. Un título que promete un «remedio definitivo» para atraer clics choca con esa regla.',
        'La información no publicitaria debe corresponder a lo aprobado en el registro sanitario [5]. Si una página explica cómo tomar un medicamento, su respuesta debe coincidir con la información aprobada. No con lo que mejor posicione.',
        'Para los medicamentos con fórmula, la norma es muy concreta. En el sitio de una droguería solo puede aparecer una foto de la cara principal del producto, como resultado de la búsqueda activa del paciente en el buscador del sitio [5]. No pueden incluirse en pestañas u organizaciones de la página que muestren indicaciones o beneficios [5].',
        'Eso descarta una práctica común de SEO: crear páginas de «medicamentos para» una enfermedad con productos de fórmula. La educación sobre la enfermedad sí es posible. La vitrina de productos con fórmula organizada por indicación, no.',
      ],
    },
    {
      titulo: 'Cómo es una buena respuesta de salud',
      parrafos: [
        'Una buena respuesta empieza por la pregunta exacta, con las palabras que usa la gente. Si la búsqueda es «qué tomar para la acidez», el título puede ser esa pregunta, y el primer párrafo debe responderla con claridad.',
        'La respuesta va primero y el contexto después. Los buscadores toman fragmentos de los sitios, y los fragmentos fueron más pobres justo en las preguntas prácticas, como la forma de tomar un medicamento [2]. Una respuesta precisa y bien estructurada tiene más opciones de ser la que se muestre.',
        'La confianza se construye con señales visibles: autor con su profesión, fuentes citadas, fecha de revisión y una forma de contacto. Y con límites claros: cuándo consultar al médico o al farmacéutico. La norma pide, además, promover la consulta al profesional de la salud [5].',
        'Imitar al blog del «remedio casero definitivo» puede dar visitas, pero no cumple la norma ni protege a quien lee. La página de Quintero debe ganar por ser la mejor respuesta, no la más llamativa.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Qué buscaban las personas sobre la acidez',
      alt: 'Cuatro barras con el rango máximo de búsquedas sobre acidez por tema: tratamiento hasta 41,3 %, síntomas hasta 13,1 %, dieta hasta 10,7 % y causas hasta 10,0 %.',
      eje: 'Porcentaje máximo de las búsquedas en alguno de los seis países',
      barras: [
        { etiqueta: 'Tratamiento', valor: 41.3, rotulo: '19,0 % a 41,3 %', tono: 'bien' },
        { etiqueta: 'Síntomas', valor: 13.1, rotulo: '2,6 % a 13,1 %', tono: 'normal' },
        { etiqueta: 'Dieta', valor: 10.7, rotulo: '4,8 % a 10,7 %', tono: 'normal' },
        { etiqueta: 'Causas', valor: 10.0, rotulo: '3,7 % a 10,0 %', tono: 'normal' },
      ],
      nota: 'Cada barra muestra el valor más alto del rango entre países; el rótulo muestra el rango completo.',
      fuente: 'Kamiński y otros, 2019 [1].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'El recuadro de arriba puede fallar',
      texto: 'En cinco de seis preguntas sobre medicamentos, los fragmentos destacados tuvieron menos del 50 % de exactitud y completitud. La pregunta sobre cómo tomar el medicamento fue la peor.',
    },
    {
      tipo: 'esquema', despuesDe: 6, titulo: 'Las piezas de una respuesta de salud',
      alt: 'Cuatro piezas de una buena respuesta de salud en internet: pregunta exacta, respuesta primero, señales de confianza y límites claros.',
      nodos: [
        { icono: 'Search', titulo: 'Pregunta exacta', efecto: 'Encuentra al lector', texto: 'Con las palabras que la gente usa al buscar [1].', tono: 'normal' },
        { icono: 'FileCheck', titulo: 'Respuesta primero', efecto: 'Responde sin rodeos', texto: 'Coincide con la información aprobada del producto [5].', tono: 'bien' },
        { icono: 'BadgeCheck', titulo: 'Señales de confianza', efecto: 'Se puede verificar', texto: 'Autor, fuentes, fecha de revisión y contacto.', tono: 'normal' },
        { icono: 'Hand', titulo: 'Límites claros', efecto: 'Protege al lector', texto: 'Cuándo consultar al médico o al farmacéutico [5].', tono: 'alerta' },
      ],
      resultado: 'Una respuesta así puede posicionar y, además, cumple la norma y protege a quien busca.',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Prácticas de SEO frente a la norma',
      alt: 'Tabla con cuatro prácticas frecuentes de SEO, si son aceptables en salud y por qué.',
      columnas: ['Práctica', '¿Aceptable en salud?', 'Por qué'],
      filas: [
        ['Responder preguntas frecuentes sobre una enfermedad', 'Sí', 'Es educación sanitaria si no promociona productos'],
        ['Títulos que prometen curas o resultados', 'No', 'La exageración que induce a error está prohibida'],
        ['Páginas de productos con fórmula por indicación', 'No', 'Solo se muestran tras la búsqueda activa del paciente'],
        ['Indicar autor, fuentes y fecha', 'Sí', 'Hace verificable la información'],
      ],
      fuente: 'Elaborada a partir de la Resolución 1896 de 2023, artículos 3, 19 y 25 [5].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Qué tema dominaba las búsquedas sobre acidez en los seis países?',
      opciones: [
        { texto: 'Las causas de la acidez y sus orígenes.', correcta: false, retro: 'Las causas fueron una parte menor de las búsquedas.' },
        { texto: 'El tratamiento, con hasta el 41,3 %.', correcta: true, retro: 'Correcto. Fue el tema principal en todos los países [1].' },
        { texto: 'La historia de la enfermedad y su nombre.', correcta: false, retro: 'No fue una categoría destacada en el estudio.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Qué mostró el experimento que manipuló los resultados del buscador?',
      opciones: [
        { texto: 'Que el orden de los resultados no influye en las personas.', correcta: false, retro: 'Influyó en el conocimiento, las creencias y las actitudes.' },
        { texto: 'Que el conocimiento subió cuando solo había sitios a favor de la vacunación.', correcta: true, retro: 'Exacto. Lo que se muestra cambia lo que se aprende [3].' },
        { texto: 'Que las personas siempre detectan los sitios de baja calidad.', correcta: false, retro: 'Quienes usaron Google normal percibieron buena calidad.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Cómo puede aparecer un medicamento con fórmula en el sitio de una droguería?',
      opciones: [
        { texto: 'En una página de «medicamentos para la acidez».', correcta: false, retro: 'No se permiten organizaciones por indicaciones o beneficios.' },
        { texto: 'Solo como resultado de la búsqueda activa del paciente.', correcta: true, retro: 'Correcto. Con una foto de la cara principal del producto [5].' },
        { texto: 'En un anuncio destacado de la página de inicio.', correcta: false, retro: 'Eso sería publicidad al público, que no está permitida.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Mira una respuesta basada en evidencia', texto: 'Revisa la ficha del omeprazol y fíjate cómo responde a preguntas de uso. Es un modelo de la exactitud que debe tener una página de salud.', boton: 'Ver la ficha', ruta: '/vademecum/omeprazol' },
    { titulo: 'Repasa los asuntos regulatorios', texto: 'El examen de asuntos regulatorios te ayuda a afianzar los límites que la norma pone a la información de medicamentos.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Quintero rehace su página',
    enunciado: 'Quintero decide mejorar su página sobre la acidez sin imitar al blog del remedio casero.',
    pasos: [
      { titulo: 'Preguntas', accion: 'Revisa los datos de búsqueda y agrupa las preguntas en tratamiento, dieta, síntomas y causas.', porque: 'Son los temas que más busca la gente sobre la acidez [1].' },
      { titulo: 'Estructura', accion: 'Crea una sección por pregunta, con la pregunta como subtítulo y la respuesta en el primer párrafo.', porque: 'Los fragmentos fallan en preguntas prácticas; una respuesta clara ayuda [2].' },
      { titulo: 'Exactitud', accion: 'Ajusta lo que dice sobre medicamentos a la información aprobada en el registro.', porque: 'La información no publicitaria debe corresponder al registro [5].' },
      { titulo: 'Límites', accion: 'Añade cuándo consultar al médico y señales de alarma.', porque: 'La norma pide promover la consulta al profesional [5].' },
      { titulo: 'Confianza', accion: 'Muestra el nombre del químico farmacéutico que la revisó, las fuentes y la fecha.', porque: 'Lo que aparece primero moldea lo que la gente cree [3].' },
    ],
    conclusion: 'La página no promete curas. Responde mejor que el blog lo que la gente realmente pregunta, y eso es lo que le da valor.',
  },
  practica: {
    titulo: 'La página de la tos',
    objetivo: [1, 3, 4],
    enunciado: 'Una agencia propone para el sitio de una droguería una página titulada «Acaba con la tos en un día». Incluye un listado de jarabes con fórmula ordenados por tipo de tos y un recuadro de «cómo tomarlos» copiado de otro sitio.',
    preguntas: [
      '¿Qué problema tiene el título?',
      '¿Por qué no se puede publicar el listado de jarabes con fórmula?',
      '¿Qué riesgo tiene copiar el recuadro de «cómo tomarlos»?',
    ],
    pistas: [
      'Piensa en la exageración que induce a error.',
      'Revisa cómo pueden aparecer los productos con fórmula.',
      'Recuerda el estudio de los fragmentos destacados.',
    ],
    solucion: [
      'Promete un resultado exagerado que puede inducir a error [5].',
      'Los productos con fórmula no pueden organizarse por indicación; solo aparecen tras la búsqueda activa [5].',
      'La información sobre cómo tomar un medicamento fue la menos exacta en los fragmentos estudiados [2].',
    ],
  },
  caso: {
    titulo: 'El resumen de la inteligencia artificial',
    objetivo: [3],
    contexto: 'El equipo nota que los buscadores muestran resúmenes generados por inteligencia artificial y propone dejar de mantener las páginas educativas porque «ya nadie entra».',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que tienen razón y que conviene cerrar las páginas.', correcta: false, retro: 'Muchas personas siguen revisando los resultados tradicionales.' },
      { texto: 'Que las personas combinan herramientas y revisan resultados.', correcta: true, retro: 'Correcto. Con frecuencia saltan los resúmenes de IA [4].' },
      { texto: 'Que hay que copiar el texto de los resúmenes de la IA.', correcta: false, retro: 'Las respuestas automáticas pueden ser inexactas.' },
    ],
  },
  errores: [
    { error: 'Escribir sobre lo que la empresa quiere decir, no sobre lo que la gente pregunta.', correccion: 'Los datos de búsqueda muestran las preguntas reales, como el tratamiento y la dieta [1].' },
    { error: 'Tomar el volumen de búsqueda como dato epidemiológico.', correccion: 'Las tendencias de búsqueda deben verificarse con estudios epidemiológicos [1].' },
    { error: 'Copiar respuestas de fragmentos destacados.', correccion: 'Los fragmentos fueron inexactos e incompletos en cinco de seis preguntas sobre medicamentos [2].' },
    { error: 'Usar títulos exagerados para ganar clics.', correccion: 'La norma prohíbe afirmaciones exageradas que induzcan a error [5].' },
    { error: 'Organizar productos con fórmula por enfermedad.', correccion: 'Solo pueden mostrarse como resultado de la búsqueda activa del paciente [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En qué estación bajaron las búsquedas sobre acidez en cuatro países?', respuesta: 'En verano.' },
    { objetivo: 2, pregunta: '¿Cómo percibieron la calidad quienes usaron Google normal en el experimento?', respuesta: 'Como buena, aunque su efecto sobre las creencias hacia la vacunación fue negativo.' },
    { objetivo: 3, pregunta: '¿Qué pregunta tuvo la peor exactitud en los fragmentos destacados?', respuesta: '«¿Cómo tomar el medicamento?».' },
    { objetivo: 4, pregunta: '¿Qué debe coincidir con el registro sanitario en una página educativa?', respuesta: 'La información que se da sobre el medicamento.' },
  ],
  resumen: [
    'Los datos de búsqueda revelan las preguntas reales de la gente, pero no reemplazan los estudios epidemiológicos [1].',
    'El orden de los resultados influye en lo que las personas saben y creen sobre su salud [3].',
    'Las respuestas rápidas de los buscadores pueden ser inexactas, y las personas combinan herramientas [2,4].',
    'Una buena respuesta de salud es exacta, verificable y respeta los límites de la norma para los medicamentos [5].',
  ],
  referencias: [KAMINSKI, NGUYEN, ALLAM, WARDLE, RES1896],
  keywords: ['SEO para salud', 'datos de búsqueda', 'fragmentos destacados', 'infodemiología', 'marketing digital farmacéutico', 'Resolución 1896 de 2023'],
};
