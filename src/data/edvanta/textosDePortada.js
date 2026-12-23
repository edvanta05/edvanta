/**
 * ============================================================
 *  textosDePortada.js — El texto editorial de las portadas
 *
 *  23-dic-2026. Veintidós portadas (hubs y páginas puente) llegaban a
 *  Google con menos de cincuenta palabras: título, una frase y tres
 *  enlaces. Search Console las dejaba en «Descubierta: actualmente sin
 *  indexar», porque no había nada que leer.
 *
 *  Aquí está el texto de cada una: qué encuentra la persona, para quién
 *  es y qué hacer después. Lo pinta <TextoDePortada /> encima del pie,
 *  de modo que la página y el HTML del prerender dicen lo mismo.
 *
 *  Reglas: nada de cifras sin fuente, ninguna promesa de resultado, y
 *  los enlaces deben existir en el sitio (hay una prueba que lo revisa).
 * ============================================================
 */

export const TEXTOS_DE_PORTADA = {
  '/recursos': {
    titulo: 'Qué vas a encontrar en recursos',
    parrafos: [
      'Esta sección reúne lo que Edvanta publica para consultar, no para inscribirse: artículos con sus fuentes, guías descargables, plantillas listas para usar y herramientas gratuitas. Todo es de acceso libre y se puede leer sin crear una cuenta.',
      'Lo organizamos por lo que necesitas resolver, no por el tipo de archivo. Si estás preparando una entrevista, buscas una plantilla de correo o quieres entender una norma antes de una auditoría, el camino más corto suele ser el buscador de artículos.',
    ],
    lista: [
      'Artículos: explicaciones con fuente verificable sobre carrera, normativa, calidad y salud.',
      'Guías: documentos más largos para descargar y trabajar con calma.',
      'Herramientas: utilidades gratuitas como el creador de hoja de vida o el analizador ATS.',
      'Plantillas: textos listos para adaptar, por ejemplo correos a recursos humanos.',
    ],
    enlaces: [['Ver los artículos', '/articulos'], ['Ver las guías', '/guias'], ['Ver las herramientas', '/herramientas']],
  },

  '/conecta': {
    titulo: 'Qué es Conecta',
    parrafos: [
      'Conecta reúne las formas de encontrarse con otras personas del sector farmacéutico: grupos de estudio, proyectos abiertos, mentoría y retos. La idea es simple: estudiar solo funciona hasta cierto punto, y la mayoría de las oportunidades aparecen por conversaciones, no por avisos.',
      'No hay que ser experto para entrar. Hay espacios para quien está empezando la carrera y para quien lleva años y quiere cambiar de área.',
    ],
    lista: [
      'Proyectos: trabajos colaborativos donde se practica una competencia concreta.',
      'Oportunidades: empleo, prácticas, becas, eventos y convocatorias con su fuente.',
      'Comunidad: los grupos donde se conversa y se resuelven dudas.',
    ],
    enlaces: [['Ver los proyectos', '/proyectos'], ['Ver las oportunidades', '/oportunidades'], ['Ver la comunidad', '/comunidad']],
  },

  '/oportunidades': {
    titulo: 'Cómo usar esta sección',
    parrafos: [
      'Aquí reunimos convocatorias del sector farmacéutico y de la salud: vacantes, prácticas, becas, eventos y retos. Cada una indica de dónde salió, para que puedas verificarla antes de postularte.',
      'Edvanta no intermedia la contratación ni cobra por postularte. Si una convocatoria te pide dinero para participar, desconfía: no es una práctica normal en el sector.',
    ],
    lista: [
      'Revisa la fecha: una convocatoria vencida sigue circulando mucho tiempo.',
      'Entra siempre al enlace original antes de enviar tus datos.',
      'Prepara la hoja de vida para esa vacante en particular, no una genérica.',
      'Mira qué competencias pide y qué te falta para cumplirlas.',
    ],
    enlaces: [['Ver las carreras', '/carreras'], ['Ver las rutas de aprendizaje', '/rutas'], ['Ver el banco de vacantes', '/herramientas/banco-de-vacantes-farmaceuticas']],
  },

  '/proyectos': {
    titulo: 'Para qué sirven los proyectos',
    parrafos: [
      'Un certificado dice que tomaste un curso; un proyecto muestra qué sabes hacer. En esta sección hay trabajos de distinto alcance para practicar una competencia y quedarte con algo que puedas enseñar en una entrevista.',
      'Cada proyecto declara qué se practica y qué se entrega. Puedes hacerlos por tu cuenta o con otras personas de la comunidad.',
    ],
    lista: [
      'Elige un proyecto por la competencia que quieres practicar, no por su nombre.',
      'Define desde el comienzo qué vas a entregar y para cuándo.',
      'Documenta el proceso: eso es lo que después puedes mostrar.',
      'Pide retroalimentación antes de darlo por terminado.',
    ],
    enlaces: [['Ver las competencias', '/competencias'], ['Ver las rutas', '/rutas'], ['Ir a Conecta', '/conecta']],
  },

  '/certificaciones': {
    titulo: 'Cómo evaluar una certificación antes de pagarla',
    parrafos: [
      'Una certificación cuesta tiempo y casi siempre dinero, y no todas pesan lo mismo en una hoja de vida. Antes de inscribirte conviene saber quién la emite, qué evalúa y si el sector la reconoce de verdad o solo suena bien.',
      'En esta sección describimos proveedor, alcance y nivel de cada una, y con qué carrera o competencia se relaciona. No vendemos certificaciones ajenas ni recibimos comisión por recomendarlas.',
    ],
    lista: [
      'Quién la emite y qué respaldo tiene esa entidad.',
      'Qué evalúa: ¿un examen, un proyecto, asistencia?',
      'Si exige experiencia previa o renovación periódica.',
      'Si el cargo que te interesa realmente la pide, o si pide experiencia.',
    ],
    enlaces: [['Ver los cursos', '/cursos'], ['Ver las carreras', '/carreras'], ['Ver las competencias', '/competencias']],
  },

  '/empleo': {
    titulo: 'Empleo farmacéutico: por dónde empezar',
    parrafos: [
      'Buscar trabajo en el sector farmacéutico tiene sus propias reglas: muchas vacantes no se publican, los filtros automáticos descartan hojas de vida antes de que alguien las lea, y el mismo cargo cambia de nombre según la empresa.',
      'Reunimos aquí lo que sirve para esa búsqueda: el banco de vacantes, las herramientas para preparar tu hoja de vida y las plantillas de correo para escribirle a recursos humanos.',
    ],
    lista: [
      'Adapta la hoja de vida a cada vacante: el encabezado y los logros, al menos.',
      'Usa las palabras de la oferta cuando describan de verdad tu experiencia.',
      'Lleva un registro de postulaciones para hacer seguimiento.',
      'Escríbele a quien contrata, no solo al portal.',
    ],
    enlaces: [['Ver ofertas para químicos farmacéuticos', '/empleo/ofertas-para-quimicos-farmaceuticos'], ['Crear la hoja de vida', '/hoja-de-vida'], ['Ver las plantillas de correo', '/empleo/plantillas-de-correo-para-recursos-humanos']],
  },

  '/hoja-de-vida': {
    titulo: 'Qué revisa una empresa en tu hoja de vida',
    parrafos: [
      'La mayoría de las empresas usa un sistema que lee la hoja de vida antes que una persona. Ese sistema no entiende diseño: entiende texto. Por eso una hoja de vida con columnas, íconos y tablas puede quedar ilegible aunque se vea bien en pantalla.',
      'Nuestras herramientas gratuitas te ayudan a armarla con un formato que esos sistemas leen bien y que, al mismo tiempo, una persona entiende en treinta segundos.',
    ],
    lista: [
      'Un título claro arriba: qué eres y qué buscas.',
      'Logros con resultado, no una lista de funciones.',
      'Formato simple, sin columnas ni cajas de texto.',
      'Una sola página si tienes menos de cinco años de experiencia.',
    ],
    enlaces: [['Usar el creador de hoja de vida', '/herramientas/creador-de-hoja-de-vida'], ['Analizar mi hoja de vida', '/herramientas/analizador-ats-de-hoja-de-vida'], ['Ver más herramientas', '/herramientas']],
  },

  '/orientacion-vocacional': {
    titulo: 'Para qué sirve esta orientación',
    parrafos: [
      'Mucha gente entra a Química Farmacéutica sabiendo que le gusta la ciencia, pero sin saber a qué se va a dedicar después. La carrera abre puertas muy distintas entre sí: laboratorio, planta, regulatorio, clínica, datos, docencia.',
      'Esta sección ayuda a ubicarte: qué hace cada área en el día a día, qué tipo de persona suele estar cómoda en ella y qué estudiar para acercarte. No sustituye una orientación profesional, pero sirve para hacerte mejores preguntas.',
    ],
    lista: [
      'Piensa en tareas, no en títulos: ¿te gusta analizar, coordinar, escribir, investigar?',
      'Habla con alguien que trabaje en el área antes de decidir.',
      'Prueba con un curso corto antes de comprometer años.',
      'Recuerda que cambiar de área es normal y frecuente.',
    ],
    enlaces: [['Ver las carreras', '/carreras'], ['Hacer la prueba de orientación', '/herramientas/orientacion-vocacional'], ['Ver las rutas', '/rutas']],
  },

  '/practicas-profesionales-farmaceuticas': {
    titulo: 'Cómo conseguir una práctica profesional',
    parrafos: [
      'La práctica es, para muchas personas, la primera puerta al sector. Las plazas se definen con meses de anticipación y casi siempre a través de la universidad, pero también se consiguen escribiendo directamente a las empresas.',
      'Aquí reunimos lo que sirve para prepararte: dónde buscar, cómo presentarte y qué esperar del proceso.',
    ],
    lista: [
      'Empieza al menos un semestre antes de la fecha de inicio.',
      'Prepara una hoja de vida de estudiante: proyectos y cursos cuentan.',
      'Escribe a empresas aunque no hayan publicado la plaza.',
      'Pregunta por el acompañamiento y el tutor antes de aceptar.',
    ],
    enlaces: [['Ver la guía de prácticas', '/herramientas/practicas-farmaceuticas'], ['Ver las oportunidades', '/oportunidades'], ['Crear la hoja de vida', '/hoja-de-vida']],
  },

  '/linkedin-farmaceutico': {
    titulo: 'Para qué sirve LinkedIn en este sector',
    parrafos: [
      'En el sector farmacéutico buena parte de las vacantes se mueve por contactos y por búsquedas que hace quien contrata. Un perfil bien escrito aparece en esas búsquedas; uno a medio llenar, no.',
      'Lo que más pesa no es publicar seguido, sino que el perfil diga con claridad qué sabes hacer y con qué evidencia.',
    ],
    lista: [
      'El titular dice qué eres y en qué área, no solo tu cargo actual.',
      'El resumen cuenta lo que sabes hacer, en primera persona y sin adornos.',
      'La experiencia muestra logros, no funciones copiadas del contrato.',
      'Las palabras de tu área deben estar en el texto, si corresponden a lo que hiciste.',
    ],
    enlaces: [['Ver la guía para mejorar LinkedIn', '/herramientas/guia-para-mejorar-linkedin'], ['Crear la hoja de vida', '/hoja-de-vida'], ['Ver empleo', '/empleo']],
  },

  '/emprendimiento-farmaceutico': {
    titulo: 'Emprender en el sector farmacéutico',
    parrafos: [
      'Emprender con productos de salud no es como emprender en otros sectores: casi todo lo que se vende necesita un permiso sanitario, y empezar a producir antes de tenerlo suele terminar en pérdida total de la inversión.',
      'Esta sección reúne lo que conviene revisar antes de invertir: qué tipo de producto quieres vender, qué exige la norma para ese tipo y qué camino siguen otros emprendimientos del sector.',
    ],
    lista: [
      'Define primero la clasificación del producto: de ella depende todo lo demás.',
      'Averigua el trámite sanitario y su tiempo real antes de comprometer dinero.',
      'Evalúa fabricar por terceros antes de montar planta propia.',
      'Cuenta el costo del cumplimiento como parte del negocio, no como un extra.',
    ],
    enlaces: [['Ver la guía de emprendimiento', '/herramientas/emprendimiento-farmaceutico'], ['Curso gratis de asuntos regulatorios', '/curso-de-asuntos-regulatorios-farmaceuticos-en-colombia'], ['Ver las herramientas', '/herramientas']],
  },

  '/vitrina-de-talento-farmaceutico': {
    titulo: 'Qué es la vitrina de talento',
    parrafos: [
      'La vitrina reúne perfiles de profesionales farmacéuticos para que las empresas que buscan talento los encuentren. A diferencia de un portal de empleo, aquí el perfil se describe por competencias demostrables, no solo por cargos ocupados.',
      'Publicar tu perfil no te compromete a nada ni reemplaza una postulación: es una forma más de que te encuentren.',
    ],
    lista: [
      'Describe tus competencias con ejemplos de lo que hiciste.',
      'Mantén el perfil al día: uno viejo resta más de lo que suma.',
      'Indica tu disponibilidad y tu ciudad con claridad.',
    ],
    enlaces: [['Ver las competencias', '/competencias'], ['Ver empleo', '/empleo'], ['Perfil profesional para empresas', '/herramientas/perfil-profesional-para-empresas']],
  },

  '/academia': {
    titulo: 'Cómo aprovechar la Academia',
    parrafos: [
      'La Academia reúne los cursos gratuitos de Feliz Sin Tiroides pensados para pacientes y para quien acompaña a alguien con una condición tiroidea. Están escritos en lenguaje claro, con las fuentes a la vista, y se pueden tomar a tu ritmo.',
      'Son material educativo: explican la condición, los hábitos y las preguntas frecuentes. No reemplazan la consulta con tu médico ni indican tratamientos.',
    ],
    lista: [
      'Empieza por el curso de autocuidado si acabas de recibir un diagnóstico.',
      'Toma notas de tus dudas para llevarlas a la consulta.',
      'Los retos sirven para sostener un hábito, no para reemplazar un tratamiento.',
    ],
    enlaces: [['Curso de autocuidado de la tiroides', '/academia/curso/autocuidado-de-la-tiroides'], ['Ver los retos', '/academia/retos'], ['Ir a Feliz Sin Tiroides', '/feliz-sin-tiroides']],
  },

  '/cursos/udemy': {
    titulo: 'Cómo elegir un curso en esta plataforma',
    parrafos: [
      'Reunimos aquí cursos del catálogo de esta plataforma que se relacionan con carreras y competencias farmacéuticas, con su área y su nivel, para que compares sin tener que buscar uno por uno.',
      'Edvanta no dicta estos cursos ni controla su contenido, su precio o su disponibilidad: esos los define la plataforma. Lo que aportamos es el criterio para ubicarlos dentro de una ruta profesional.',
    ],
    lista: [
      'Mira la fecha de actualización: en temas técnicos envejece rápido.',
      'Revisa si incluye ejercicios o solo video.',
      'Compara el temario con la competencia que quieres desarrollar.',
      'Verifica el precio en la plataforma: cambia con frecuencia.',
    ],
    enlaces: [['Ver todos los cursos', '/cursos'], ['Ver las competencias', '/competencias'], ['Ver las rutas', '/rutas']],
  },

  '/cursos/coursera': {
    titulo: 'Cómo elegir un curso en esta plataforma',
    parrafos: [
      'Esta página agrupa cursos y programas de la plataforma relacionados con el sector farmacéutico y de la salud, clasificados por área y nivel para compararlos con lo que ya sabes.',
      'Edvanta no dicta estos cursos ni define su precio o su certificación. Muchos permiten acceder al contenido sin pagar y cobran solo el certificado: conviene verificarlo antes de inscribirse.',
    ],
    lista: [
      'Revisa quién dicta el programa y qué respaldo tiene.',
      'Mira si el certificado cuesta aparte del contenido.',
      'Calcula las horas reales por semana antes de comprometerte.',
      'Comprueba si el curso exige conocimientos previos.',
    ],
    enlaces: [['Ver todos los cursos', '/cursos'], ['Ver las carreras', '/carreras'], ['Ver las rutas', '/rutas']],
  },

  '/cursos/edutin': {
    titulo: 'Cómo elegir un curso en esta plataforma',
    parrafos: [
      'Aquí están los cursos de la plataforma que se relacionan con las áreas que cubre Edvanta, ordenados para que veas cuáles sirven de base y cuáles suponen conocimientos previos.',
      'Edvanta no dicta estos cursos ni controla su contenido ni su certificación; la plataforma define ambas cosas. Nosotros los ubicamos dentro de una ruta profesional.',
    ],
    lista: [
      'Empieza por los cursos de base si el área es nueva para ti.',
      'Revisa el temario completo antes de inscribirte.',
      'Verifica las condiciones del certificado en la plataforma.',
    ],
    enlaces: [['Ver todos los cursos', '/cursos'], ['Ver las competencias', '/competencias'], ['Ver los cursos gratis de Edvanta', '/cursos']],
  },

  '/empresas/recluta-talento-farmaceutico': {
    titulo: 'Para empresas que buscan perfiles farmacéuticos',
    parrafos: [
      'Contratar en este sector tiene una dificultad concreta: los títulos se parecen y las competencias no. Dos personas con el mismo cargo anterior pueden tener experiencias muy distintas en calidad, regulatorio o producción.',
      'Edvanta conecta a las empresas con profesionales que han desarrollado competencias específicas y las pueden demostrar con proyectos, no solo con certificados.',
    ],
    lista: [
      'Describe la vacante por competencias, no solo por años de experiencia.',
      'Indica qué hará la persona en sus primeros seis meses.',
      'Dinos el perfil y te ayudamos a difundirlo en la comunidad.',
    ],
    enlaces: [['Ver la vitrina de talento', '/vitrina-de-talento-farmaceutico'], ['Ver las competencias', '/competencias'], ['Hablar con Edvanta', '/contacto']],
  },

  '/empresas/marketing': {
    titulo: 'Marketing con criterio científico',
    parrafos: [
      'En salud, el marketing tiene un límite que no es opcional: lo que se dice de un producto debe poder sostenerse, y la publicidad de medicamentos está regulada. Un mensaje que exagera no solo arriesga una sanción; destruye la confianza que costó años construir.',
      'Acompañamos a empresas del sector en contenido, formación de equipos y comunicación científica, con la evidencia y la norma a la vista desde el primer borrador.',
    ],
    lista: [
      'Estrategia y posicionamiento con mensajes que se pueden sostener.',
      'Contenido digital y video para públicos profesionales.',
      'Formación de los equipos que hablan con profesionales de la salud.',
      'Comunicación científica con fuentes verificables.',
    ],
    enlaces: [['Estrategia y posicionamiento', '/empresas/marketing/estrategia-y-posicionamiento'], ['Comunicación científica', '/empresas/marketing/comunicacion-cientifica'], ['Hablar con Edvanta', '/contacto']],
  },

  '/escuelas/marketing-y-comunicacion-farmaceutica': {
    titulo: 'Qué cubre esta escuela',
    parrafos: [
      'Reúne la formación en comunicación del sector salud: cómo se explica la evidencia sin deformarla, qué se puede y qué no se puede decir de un producto, y cómo se construye material para profesionales y para pacientes.',
      'Es útil para quien trabaja en mercadeo de una empresa de salud, en asuntos médicos, o para profesionales farmacéuticos que quieren comunicar mejor lo que saben.',
    ],
    lista: [
      'Comunicación científica y lectura crítica de evidencia.',
      'Reglas de la información y la publicidad en salud.',
      'Contenido para públicos profesionales y para pacientes.',
      'Presentación de resultados sin exagerar su alcance.',
    ],
    enlaces: [['Ver todas las escuelas', '/escuelas'], ['Ver los cursos', '/cursos'], ['Ver las competencias', '/competencias']],
  },

  '/empleo/plantillas-de-correo-para-recursos-humanos': {
    titulo: 'Cómo usar estas plantillas',
    parrafos: [
      'Un correo bien escrito a quien contrata abre más puertas que diez postulaciones en un portal. Estas plantillas son un punto de partida: hay que adaptarlas, porque un mensaje que se nota copiado hace más daño que no escribir.',
      'Son gratuitas y no piden registro. Cámbiales el tono, los ejemplos y el cierre según la empresa y la vacante.',
    ],
    lista: [
      'Escribe un asunto concreto: cargo y, si la hay, referencia de la vacante.',
      'Di en la primera línea por qué escribes y qué aportas.',
      'Adjunta la hoja de vida adaptada a esa vacante.',
      'Haz un seguimiento a la semana, una sola vez.',
    ],
    enlaces: [['Ver las plantillas', '/herramientas/plantillas-de-correo-para-recursos-humanos'], ['Crear la hoja de vida', '/hoja-de-vida'], ['Ver empleo', '/empleo']],
  },

  '/empleo/ofertas-para-quimicos-farmaceuticos': {
    titulo: 'Cómo leer una oferta antes de postularte',
    parrafos: [
      'Las ofertas del sector describen el mismo cargo de maneras muy distintas. Antes de postularte conviene mirar qué hará la persona en el día a día, no solo el título ni la lista de requisitos, que suele ser una suma de deseos.',
      'Reunimos convocatorias con su fuente para que puedas verificarlas. Edvanta no intermedia la contratación ni cobra por postularte.',
    ],
    lista: [
      'Lee las funciones antes que los requisitos.',
      'Postúlate aunque no cumplas el cien por ciento: casi nadie lo cumple.',
      'Comprueba la fecha de publicación y el enlace original.',
      'Prepara dos o tres ejemplos de tu experiencia que encajen con esas funciones.',
    ],
    enlaces: [['Ver el banco de vacantes', '/herramientas/banco-de-vacantes-farmaceuticas'], ['Crear la hoja de vida', '/hoja-de-vida'], ['Ver empleo', '/empleo']],
  },

  /* ── Hubs del grafo profesional ───────────────────────────── */

  '/carreras': {
    titulo: 'Qué es una carrera farmacéutica en Edvanta',
    parrafos: [
      'Una carrera aquí no es un cargo ni un título: es un área de trabajo con sus propias tareas, sus responsabilidades y las competencias que piden quienes contratan. Aseguramiento de calidad, farmacovigilancia, asuntos regulatorios, producción, investigación y desarrollo, farmacia clínica, datos y medical affairs son caminos distintos, aunque muchos empiecen con el mismo pregrado.',
      'Cada página de carrera explica qué hace esa persona en el día a día, con qué equipo trabaja, qué se le exige al entrar y qué competencias conviene demostrar. Está pensada para quien está decidiendo, para quien quiere cambiar de área y para quien necesita explicarle a alguien más en qué consiste su trabajo.',
    ],
    lista: [
      'Si estás empezando, mira primero las tareas del día a día, no los requisitos.',
      'Si vas a cambiar de área, revisa qué competencias ya tienes y cuáles no.',
      'Cada carrera enlaza sus rutas de estudio y los cursos que las desarrollan.',
    ],
    enlaces: [['Ver las rutas', '/rutas'], ['Ver las competencias', '/competencias'], ['Hacer la orientación vocacional', '/herramientas/orientacion-vocacional']],
  },

  '/rutas': {
    titulo: 'Para qué sirve una ruta',
    parrafos: [
      'Una ruta es un orden de estudio: qué conviene aprender primero y qué solo tiene sentido después. Sin ese orden es fácil empezar por un curso avanzado, entenderlo a medias y concluir que el tema es imposible, cuando lo que faltaba era la base.',
      'Cada ruta dice a quién está dirigida, con qué conviene llegar, qué vas a poder hacer al terminar y hacia dónde seguir. Puedes recorrerla completa o tomar solo el paso que te falta: nadie empieza desde el mismo punto.',
    ],
    lista: [
      'Los pasos están ordenados: el primero no supone conocimiento previo.',
      'Cada paso enlaza el curso que lo desarrolla.',
      'Las rutas se cruzan: varias comparten los fundamentos de calidad y documentación.',
    ],
    enlaces: [['Ver las carreras', '/carreras'], ['Ver las competencias', '/competencias'], ['Ver los cursos', '/cursos']],
  },

  '/competencias': {
    titulo: 'Qué es una competencia y por qué importa',
    parrafos: [
      'Una competencia es algo que sabes hacer y puedes demostrar: investigar una desviación, redactar un procedimiento, evaluar la causalidad de un evento adverso, sostener la integridad de un dato. No es un curso ni un certificado, aunque se aprenda en uno.',
      'Las ofertas de empleo del sector están escritas en este lenguaje. Por eso cada competencia explica en qué consiste, cómo se ve cuando alguien la tiene, con qué errores se confunde y qué cursos la desarrollan. Sirve tanto para prepararse como para escribir una hoja de vida que diga lo que realmente sabes hacer.',
    ],
    lista: [
      'Técnicas: calidad, validaciones, laboratorio, regulatorio, producción.',
      'Digitales: datos, herramientas de análisis, uso responsable de la inteligencia artificial.',
      'Humanas y de negocio: comunicación, pensamiento crítico, trabajo en equipo, gestión.',
    ],
    enlaces: [['Ver las carreras', '/carreras'], ['Ver las rutas', '/rutas'], ['Analizar mi hoja de vida', '/herramientas/analizador-ats-de-hoja-de-vida']],
  },

  '/cursos': {
    titulo: 'Cómo elegir un curso',
    parrafos: [
      'Los cursos de Edvanta son educación informal según el Decreto 1075 de 2015: certifican lo que estudiaste y no otorgan títulos profesionales ni certificados de aptitud ocupacional. Dicho eso, están escritos con la norma colombiana en la mano y con el trabajo real como referencia.',
      'Cada curso muestra su temario completo antes de inscribirte, y la primera unidad se puede estudiar sin pagar. Si no sabes por cuál empezar, conviene mirar primero la ruta del área que te interesa: el orden pesa más que el curso aislado.',
    ],
    lista: [
      'El temario y las clases abiertas se consultan sin cuenta.',
      'La primera unidad es gratis al inscribirte.',
      'El certificado del curso completo es verificable con código y QR.',
    ],
    enlaces: [['Ver las rutas', '/rutas'], ['Ver las escuelas', '/escuelas'], ['Verificar un certificado', '/certificados']],
  },

  '/escuelas': {
    titulo: 'Qué es una escuela de Edvanta',
    parrafos: [
      'Una escuela agrupa los cursos de un mismo campo para que se note el hilo entre ellos: calidad e industria, salud y farmacia clínica, datos e inteligencia artificial, marketing y comunicación farmacéutica, carrera y empleo.',
      'Sirve cuando sabes el campo pero no el curso. Dentro de cada escuela los cursos están ordenados de los fundamentos a lo específico, y cada uno indica qué conviene haber visto antes.',
    ],
    lista: [
      'Si ya sabes qué cargo quieres, empieza por la carrera y su ruta.',
      'Si quieres explorar un campo entero, empieza por la escuela.',
      'Las clases abiertas de cada curso se leen sin inscribirse.',
    ],
    enlaces: [['Ver los cursos', '/cursos'], ['Ver las rutas', '/rutas'], ['Ver las carreras', '/carreras']],
  },

  /* ── Herramientas ─────────────────────────────────────────── */

  '/herramientas': {
    titulo: 'Para qué sirven estas herramientas',
    parrafos: [
      'Son utilidades gratuitas para la parte de la carrera que no se estudia en un curso: armar la hoja de vida, entender por qué no te llaman, escribir el correo a recursos humanos, decidir el área, preparar las prácticas o mostrarle a una empresa lo que sabes hacer.',
      'Todas funcionan en el navegador y ninguna pide pago. Las que guardan tu información piden cuenta para que puedas volver a tu trabajo después; el resto se usan de una sola vez.',
    ],
    lista: [
      'Para buscar empleo: creador de hoja de vida, analizador ATS, plantillas de correo y banco de vacantes.',
      'Para decidir: orientación vocacional y guía de prácticas.',
      'Para hacerte visible: guía de LinkedIn y perfil profesional para empresas.',
    ],
    enlaces: [['Crear la hoja de vida', '/herramientas/creador-de-hoja-de-vida'], ['Analizar mi hoja de vida', '/herramientas/analizador-ats-de-hoja-de-vida'], ['Ver las vacantes', '/herramientas/banco-de-vacantes-farmaceuticas']],
  },

  '/herramientas/creador-de-hoja-de-vida': {
    titulo: 'Antes de empezar tu hoja de vida',
    parrafos: [
      'La mayoría de las empresas del sector reciben las postulaciones en un sistema que lee el archivo antes que una persona. Ese lector se pierde con las columnas, los iconos, las fotos y las tablas: lo que en pantalla se ve ordenado, en el sistema llega desordenado o vacío.',
      'Por eso este creador escribe por secciones y entrega un PDF con texto seleccionable, no una imagen. El contenido lo pones tú; el formato lo resuelve la herramienta.',
    ],
    lista: [
      'Describe logros, no funciones: qué cambió por tu trabajo.',
      'Usa las mismas palabras de la oferta cuando describan lo que de verdad hiciste.',
      'Una hoja de vida por cargo: la genérica rinde menos.',
      'Revisa el archivo final abriéndolo y copiando el texto: si no se puede copiar, es una imagen.',
    ],
    enlaces: [['Empezar la hoja de vida', '/hoja-de-vida'], ['Analizar la que ya tengo', '/herramientas/analizador-ats-de-hoja-de-vida'], ['Ver las plantillas de correo', '/herramientas/plantillas-de-correo-para-recursos-humanos']],
  },

  '/herramientas/analizador-ats-de-hoja-de-vida': {
    titulo: 'Cómo leer el resultado',
    parrafos: [
      'El puntaje compara tu hoja de vida con el cargo que pegaste: qué términos del aviso aparecen en tu texto y en qué secciones. No es una calificación de tu experiencia ni una predicción de si te van a llamar; es una medida de qué tan bien se entiende tu perfil para esa vacante en particular.',
      'Un puntaje bajo casi nunca significa que falte experiencia. Suele significar que lo que hiciste está contado con otras palabras, o que está en un lugar donde el sistema no lo busca.',
    ],
    lista: [
      'Añade solo las palabras que correspondan a algo que sí hiciste.',
      'Vuelve a analizar después de cada cambio: el puntaje se mueve.',
      'Repite el análisis con cada oferta: el mismo documento da resultados distintos.',
    ],
    enlaces: [['Abrir el analizador', '/hoja-de-vida'], ['Crear la hoja de vida', '/herramientas/creador-de-hoja-de-vida'], ['Ver las vacantes', '/herramientas/banco-de-vacantes-farmaceuticas']],
  },

  '/herramientas/plantillas-de-correo-para-recursos-humanos': {
    titulo: 'Cómo usar las plantillas',
    parrafos: [
      'Una plantilla ahorra el peor momento, que es la página en blanco, pero el correo que funciona nunca se envía tal cual. Cambia el asunto, el nombre de la vacante y una frase que demuestre que leíste la oferta: eso es lo que distingue tu correo de los demás.',
      'Hay plantillas para postular, para hacer seguimiento cuando no hay respuesta, para agradecer después de una entrevista y para contactar a una empresa sin que haya una vacante abierta.',
    ],
    lista: [
      'El asunto dice el cargo y tu nombre, nada más.',
      'Tres párrafos cortos bastan; el detalle va en la hoja de vida adjunta.',
      'Para el seguimiento, espera una semana y escribe en el mismo hilo.',
      'Revisa el nombre de quien recibe: un nombre mal escrito pesa más que un párrafo largo.',
    ],
    enlaces: [['Ver las plantillas', '/empleo/plantillas-de-correo-para-recursos-humanos'], ['Crear la hoja de vida', '/herramientas/creador-de-hoja-de-vida'], ['Ver empleo', '/empleo']],
  },

  '/herramientas/banco-de-vacantes-farmaceuticas': {
    titulo: 'Cómo funciona el banco',
    parrafos: [
      'Las vacantes del sector circulan sobre todo por grupos de mensajería y por contactos, y se pierden en la conversación. Aquí se publican con la misma plantilla (cargo, empresa, ciudad, modalidad y contacto) para poder compararlas y encontrarlas después.',
      'Edvanta no intermedia la contratación, no cobra por postularte y no responde por los procesos de selección: cada oferta se postula directamente con quien la publicó. Si alguna te pide dinero para participar, desconfía.',
    ],
    lista: [
      'Mira la fecha antes de escribir: una oferta vieja sigue circulando mucho tiempo.',
      'Puedes compartir una vacante que conozcas, aunque no sea de tu empresa.',
      'Prepara la hoja de vida para ese cargo antes de postularte.',
    ],
    enlaces: [['Ver las ofertas', '/empleo/ofertas-para-quimicos-farmaceuticos'], ['Crear la hoja de vida', '/herramientas/creador-de-hoja-de-vida'], ['Ver empleo', '/empleo']],
  },

  '/herramientas/orientacion-vocacional': {
    titulo: 'Qué hace y qué no hace',
    parrafos: [
      'El recorrido te pregunta por tus intereses y por la forma de trabajo que te resulta cómoda, y sugiere las áreas farmacéuticas donde eso encaja mejor: laboratorio, procesos, regulación, pacientes o datos. Es un punto de partida para explorar, no un diagnóstico ni una prueba psicológica.',
      'Conviene tomarlo cuando ya sabes algo del sector y aún no sabes por dónde entrar. Después vale más leer la carrera sugerida y hablar con alguien que trabaje en ella que repetir el cuestionario.',
    ],
    lista: [
      'Responde por lo que te gusta hacer, no por lo que crees que paga mejor.',
      'Más de un área puede encajar: es normal y no es un error.',
      'Lee la carrera sugerida completa antes de decidir.',
    ],
    enlaces: [['Empezar la orientación', '/orientacion-vocacional'], ['Ver las carreras', '/carreras'], ['Ver las rutas', '/rutas']],
  },

  '/herramientas/guia-para-mejorar-linkedin': {
    titulo: 'Qué cambia en un perfil farmacéutico',
    parrafos: [
      'En LinkedIn, quien busca perfiles del sector escribe el nombre del área y de la competencia, no el del cargo que tu empresa usa internamente. Si tu titular dice solo «Químico Farmacéutico», tu perfil compite con todos; si dice el área y lo que haces, aparece ante quien busca eso.',
      'La guía trae prompts por sección (titular, «Acerca de», experiencia, publicaciones) para escribir con tus propias palabras sin quedarte en blanco, y seis pasos para ordenar el perfil.',
    ],
    lista: [
      'El titular es la línea que más se lee: área, competencia y a quién ayudas.',
      '«Acerca de» en primera persona y en frases cortas.',
      'La experiencia se cuenta con resultados, no con el organigrama.',
      'Revisa lo que escribe la inteligencia artificial: tiene que sonar a ti y ser cierto.',
    ],
    enlaces: [['Abrir la guía', '/linkedin-farmaceutico'], ['Ver las competencias', '/competencias'], ['Publicar mi perfil', '/herramientas/perfil-profesional-para-empresas']],
  },

  '/herramientas/practicas-farmaceuticas': {
    titulo: 'Cómo prepararte para las prácticas',
    parrafos: [
      'Las prácticas se consiguen con meses de anticipación y casi nunca con un solo correo. La guía ordena los pasos: elegir el área, revisar qué pide la universidad, preparar el perfil y la hoja de vida, escribir a las empresas y hacer seguimiento.',
      'El área que elijas pesa más de lo que parece, porque suele marcar la primera experiencia que aparece en tu hoja de vida. Vale la pena mirar las carreras antes de postularte a la primera que se abra.',
    ],
    lista: [
      'Empieza al menos un semestre antes.',
      'Escribe a varias empresas, no a una: la mayoría no responde.',
      'Pregunta qué harías en el día a día, no solo si hay cupo.',
      'Guarda lo que haces durante la práctica: es tu primera evidencia profesional.',
    ],
    enlaces: [['Abrir la guía de prácticas', '/practicas-profesionales-farmaceuticas'], ['Ver las carreras', '/carreras'], ['Crear la hoja de vida', '/herramientas/creador-de-hoja-de-vida']],
  },

  '/herramientas/emprendimiento-farmaceutico': {
    titulo: 'Antes de montar el proyecto',
    parrafos: [
      'La mayoría de las ideas del sector fallan por el mismo motivo: se construye el producto antes de confirmar que alguien tiene el problema y está dispuesto a pagar por resolverlo. El canvas y las preguntas de validación de esta herramienta sirven para ordenar eso primero.',
      'Si tu idea toca medicamentos, servicios farmacéuticos o productos de salud, revisa desde el principio qué autorización exige en Colombia: esa respuesta cambia el proyecto entero y es más barata de averiguar al comienzo.',
    ],
    lista: [
      'Escribe el problema antes que la solución.',
      'Habla con cinco personas que lo tengan antes de construir nada.',
      'Averigua el marco regulatorio antes de invertir.',
      'Define qué sería una señal de que la idea no funciona.',
    ],
    enlaces: [['Abrir el recorrido', '/emprendimiento-farmaceutico'], ['Ver asuntos regulatorios', '/rutas/asuntos-regulatorios'], ['Ver los proyectos', '/proyectos']],
  },

  '/herramientas/perfil-profesional-para-empresas': {
    titulo: 'Qué ve una empresa en tu perfil',
    parrafos: [
      'El perfil es público y se clasifica por área, de modo que una empresa puede filtrar por lo que busca y escribirte. Lo que más pesa no es la lista de cursos, sino la evidencia: proyectos, artículos, certificados verificables y lo que hiciste en cada uno.',
      'Publicas solo lo que decidas publicar, y puedes cambiarlo o retirarlo cuando quieras. No se publican datos de contacto que no hayas puesto tú.',
    ],
    lista: [
      'Elige bien el área: es el filtro por el que te encuentran.',
      'Un proyecto bien explicado vale más que cinco mencionados.',
      'Enlaza los certificados verificables que tengas.',
      'Revisa el perfil cada tanto: lo viejo también se nota.',
    ],
    enlaces: [['Publicar mi perfil', '/vitrina-de-talento-farmaceutico'], ['Ver las competencias', '/competencias'], ['Mejorar mi LinkedIn', '/herramientas/guia-para-mejorar-linkedin']],
  },
};

/** El texto de una ruta, o null si esa portada no tiene. */
export function textoDePortada(ruta) {
  if (!ruta) return null;
  const limpia = ruta.length > 1 ? ruta.replace(/\/+$/, '') : ruta;
  return TEXTOS_DE_PORTADA[limpia] || null;
}

const esc = (t) => String(t ?? '')
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/** El mismo texto en HTML, para el prerender. */
export function htmlDeTextoDePortada(texto) {
  if (!texto) return '';
  const parrafos = (texto.parrafos || []).map((p) => `<p>${esc(p)}</p>`).join('');
  const lista = (texto.lista || []).length ? `<ul>${texto.lista.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : '';
  const enlaces = (texto.enlaces || []).length
    ? `<ul>${texto.enlaces.map(([t, u]) => `<li><a href="${esc(u)}">${esc(t)}</a></li>`).join('')}</ul>` : '';
  return `<section><h2>${esc(texto.titulo)}</h2>${parrafos}${lista}${enlaces}</section>`;
}
