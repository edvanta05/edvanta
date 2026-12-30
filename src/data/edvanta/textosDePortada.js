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
      "Todo lo que publicamos lleva su fuente cuando afirma algo verificable: la norma con su número y año, el estudio con su enlace, la entidad que lo dice. Eso permite dos cosas: que puedas comprobarlo antes de usarlo en tu trabajo y que, si la norma cambia, sepas exactamente qué revisar.",
    ],
    lista: [
      'Artículos: explicaciones con fuente verificable sobre carrera, normativa, calidad y salud.',
      'Guías: documentos más largos para descargar y trabajar con calma.',
      'Herramientas: utilidades gratuitas como el creador de hoja de vida o el analizador ATS.',
      'Plantillas: textos listos para adaptar, por ejemplo correos a recursos humanos.',
    ],
    preguntas: [
      { p: "¿Tengo que crear una cuenta para leer?", r: "No. Los artículos, las guías y las herramientas se consultan libremente. La cuenta sirve para otra cosa: guardar tu avance en un curso, conservar tu hoja de vida o publicar tu perfil." },
      { p: "¿Puedo usar estos materiales en mi empresa o en clase?", r: "Puedes consultarlos y citarlos indicando la fuente y el enlace. Para reproducirlos dentro de una capacitación o de un material propio, escríbenos antes: depende del material." },
    ],
    enlaces: [['Ver los artículos', '/articulos'], ['Ver las guías', '/guias'], ['Ver las herramientas', '/herramientas']],
  },

  '/conecta': {
    titulo: 'Qué es Conecta',
    parrafos: [
      'Conecta reúne las formas de encontrarse con otras personas del sector farmacéutico: grupos de estudio, proyectos abiertos, mentoría y retos. La idea es simple: estudiar solo funciona hasta cierto punto, y la mayoría de las oportunidades aparecen por conversaciones, no por avisos.',
      'No hay que ser experto para entrar. Hay espacios para quien está empezando la carrera y para quien lleva años y quiere cambiar de área.',
      "Lo que mejor funciona aquí no es presentarse, sino aportar algo concreto: una duda bien planteada, una respuesta a la pregunta de otra persona, un documento que te sirvió. En un sector donde casi todos los equipos son pequeños, esa es la forma real de que te conozcan.",
    ],
    lista: [
      'Proyectos: trabajos colaborativos donde se practica una competencia concreta.',
      'Oportunidades: empleo, prácticas, becas, eventos y convocatorias con su fuente.',
      'Comunidad: los grupos donde se conversa y se resuelven dudas.',
    ],
    preguntas: [
      { p: "¿Tiene costo participar?", r: "No. Los espacios de la comunidad son gratuitos. Lo que tiene costo son los cursos con certificado, que son otra cosa." },
      { p: "¿Puedo entrar si todavía estoy estudiando?", r: "Sí. De hecho, buena parte de las conversaciones son de estudiantes y recién egresados preguntando por prácticas, áreas y primeros empleos." },
    ],
    enlaces: [['Ver los proyectos', '/proyectos'], ['Ver las oportunidades', '/oportunidades'], ['Ver la comunidad', '/comunidad']],
  },

  '/oportunidades': {
    titulo: 'Cómo usar esta sección',
    parrafos: [
      'Aquí reunimos convocatorias del sector farmacéutico y de la salud: vacantes, prácticas, becas, eventos y retos. Cada una indica de dónde salió, para que puedas verificarla antes de postularte.',
      'Edvanta no intermedia la contratación ni cobra por postularte. Si una convocatoria te pide dinero para participar, desconfía: no es una práctica normal en el sector.',
      "Una advertencia que vale repetir: el sector tiene estafas de empleo bastante elaboradas, con entrevistas por chat, ofertas inmediatas y pagos previos por exámenes o cursos. Ninguna empresa seria cobra por contratar. Ante la duda, busca a la empresa por su canal oficial y pregunta allí.",
    ],
    lista: [
      'Revisa la fecha: una convocatoria vencida sigue circulando mucho tiempo.',
      'Entra siempre al enlace original antes de enviar tus datos.',
      'Prepara la hoja de vida para esa vacante en particular, no una genérica.',
      'Mira qué competencias pide y qué te falta para cumplirlas.',
    ],
    preguntas: [
      { p: "¿Cada cuánto se actualiza esta sección?", r: "Se añaden convocatorias a medida que aparecen y cada una muestra su fecha. Esa fecha es la que debes mirar: una convocatoria vencida puede seguir circulando meses." },
      { p: "¿Edvanta me ayuda a postularme?", r: "No gestionamos postulaciones ni enviamos tu hoja de vida. Lo que sí puedes usar son las herramientas gratuitas para prepararla y para escribir el correo." },
    ],
    enlaces: [['Ver las carreras', '/carreras'], ['Ver las rutas de aprendizaje', '/rutas'], ['Ver el banco de vacantes', '/herramientas/banco-de-vacantes-farmaceuticas']],
  },

  '/proyectos': {
    titulo: 'Para qué sirven los proyectos',
    parrafos: [
      'Un certificado dice que tomaste un curso; un proyecto muestra qué sabes hacer. En esta sección hay trabajos de distinto alcance para practicar una competencia y quedarte con algo que puedas enseñar en una entrevista.',
      'Cada proyecto declara qué se practica y qué se entrega. Puedes hacerlos por tu cuenta o con otras personas de la comunidad.',
      "Un proyecto terminado vale sobre todo si queda documentado: qué problema abordaste, qué hiciste, con qué criterio decidiste y qué resultado obtuviste. Esa descripción es lo que después se cuenta en una entrevista y lo que se puede publicar en el perfil profesional.",
    ],
    lista: [
      'Elige un proyecto por la competencia que quieres practicar, no por su nombre.',
      'Define desde el comienzo qué vas a entregar y para cuándo.',
      'Documenta el proceso: eso es lo que después puedes mostrar.',
      'Pide retroalimentación antes de darlo por terminado.',
    ],
    preguntas: [
      { p: "¿Los proyectos tienen calificación?", r: "No son exámenes. Algunos cursos incluyen actividades con revisión docente; los proyectos de esta sección están pensados para practicar y para que te queden como evidencia." },
      { p: "¿Puedo proponer un proyecto?", r: "Sí. Si tienes un problema real de tu trabajo o de tu universidad que otras personas podrían abordar contigo, puedes proponerlo en la comunidad." },
    ],
    enlaces: [['Ver las competencias', '/competencias'], ['Ver las rutas', '/rutas'], ['Ir a Conecta', '/conecta']],
  },

  '/certificaciones': {
    titulo: 'Cómo evaluar una certificación antes de pagarla',
    parrafos: [
      'Una certificación cuesta tiempo y casi siempre dinero, y no todas pesan lo mismo en una hoja de vida. Antes de inscribirte conviene saber quién la emite, qué evalúa y si el sector la reconoce de verdad o solo suena bien.',
      'En esta sección describimos proveedor, alcance y nivel de cada una, y con qué carrera o competencia se relaciona. No vendemos certificaciones ajenas ni recibimos comisión por recomendarlas.',
      "Antes de pagar conviene responder dos preguntas incómodas: ¿alguien en el cargo que quiero la pide, o la estoy suponiendo? y ¿puedo sostener en una entrevista lo que esa certificación dice que sé? Si la respuesta a cualquiera de las dos es no, suele rendir más invertir ese tiempo en experiencia demostrable.",
    ],
    lista: [
      'Quién la emite y qué respaldo tiene esa entidad.',
      'Qué evalúa: ¿un examen, un proyecto, asistencia?',
      'Si exige experiencia previa o renovación periódica.',
      'Si el cargo que te interesa realmente la pide, o si pide experiencia.',
    ],
    preguntas: [
      { p: "¿Una certificación reemplaza la experiencia?", r: "No. Acredita conocimiento y, en algunos casos, es un requisito de entrada; pero quien contrata pregunta por lo que hiciste. Lo que mejor funciona es la combinación: la certificación abre la conversación y los ejemplos la sostienen." },
      { p: "¿Edvanta vende estas certificaciones?", r: "No. Las describimos para que puedas compararlas; cada una se tramita con la entidad que la emite. Lo que sí emitimos son los certificados de nuestros propios cursos." },
    ],
    enlaces: [['Ver los cursos', '/cursos'], ['Ver las carreras', '/carreras'], ['Ver las competencias', '/competencias']],
  },

  '/empleo': {
    titulo: 'Empleo farmacéutico: por dónde empezar',
    parrafos: [
      'Buscar trabajo en el sector farmacéutico tiene sus propias reglas: muchas vacantes no se publican, los filtros automáticos descartan hojas de vida antes de que alguien las lea, y el mismo cargo cambia de nombre según la empresa.',
      'Reunimos aquí lo que sirve para esa búsqueda: el banco de vacantes, las herramientas para preparar tu hoja de vida y las plantillas de correo para escribirle a recursos humanos.',
      "Hay un orden que ahorra meses: primero deja lista una hoja de vida que se entienda, después define dos o tres áreas concretas y solo entonces empieza a postularte en volumen. Al revés, que es lo más común, se envían decenas de postulaciones con un documento que nadie llega a leer.",
    ],
    lista: [
      'Adapta la hoja de vida a cada vacante: el encabezado y los logros, al menos.',
      'Usa las palabras de la oferta cuando describan de verdad tu experiencia.',
      'Lleva un registro de postulaciones para hacer seguimiento.',
      'Escríbele a quien contrata, no solo al portal.',
    ],
    preguntas: [
      { p: "¿Por qué no recibo respuesta a mis postulaciones?", r: "Las tres causas más frecuentes son un documento que el sistema no logra leer, un perfil que no deja claro a qué área apuntas y postulaciones a vacantes que piden requisitos legales que aún no tienes. Las dos primeras tienen arreglo en una tarde." },
      { p: "¿Vale la pena postularse sin cumplir todos los requisitos?", r: "Sí, si cumples el núcleo del cargo y los requisitos que faltan no son legales. Las listas de requisitos suelen ser un deseo, no un mínimo; lo que no conviene es postularse a todo sin leer las funciones." },
    ],
    enlaces: [['Ver ofertas para químicos farmacéuticos', '/empleo/ofertas-para-quimicos-farmaceuticos'], ['Crear la hoja de vida', '/hoja-de-vida'], ['Ver las plantillas de correo', '/empleo/plantillas-de-correo-para-recursos-humanos']],
  },

  '/hoja-de-vida': {
    titulo: 'Qué revisa una empresa en tu hoja de vida',
    parrafos: [
      'La mayoría de las empresas usa un sistema que lee la hoja de vida antes que una persona. Ese sistema no entiende diseño: entiende texto. Por eso una hoja de vida con columnas, íconos y tablas puede quedar ilegible aunque se vea bien en pantalla.',
      'Nuestras herramientas gratuitas te ayudan a armarla con un formato que esos sistemas leen bien y que, al mismo tiempo, una persona entiende en treinta segundos.',
      "Dos arreglos simples explican la mayoría de las mejoras: escribir cada experiencia con un verbo y un resultado («investigué desviaciones y reduje reprocesos», no «apoyo al área de calidad»), y usar las palabras del cargo al que te postulas cuando describan algo que de verdad hiciste.",
    ],
    lista: [
      'Un título claro arriba: qué eres y qué buscas.',
      'Logros con resultado, no una lista de funciones.',
      'Formato simple, sin columnas ni cajas de texto.',
      'Una sola página si tienes menos de cinco años de experiencia.',
    ],
    preguntas: [
      { p: "¿Sirve la misma hoja de vida para todas las vacantes?", r: "Sirve como base, pero conviene ajustar el perfil y el orden para cada cargo. No hace falta reescribirla entera: cambiar las primeras diez líneas suele ser suficiente." },
      { p: "¿Cómo explico un periodo sin empleo?", r: "Con naturalidad y en una línea: estudio, cuidado familiar, un proyecto propio, búsqueda. Un vacío sin explicación genera más preguntas que una pausa contada con claridad." },
    ],
    enlaces: [['Usar el creador de hoja de vida', '/herramientas/creador-de-hoja-de-vida'], ['Analizar mi hoja de vida', '/herramientas/analizador-ats-de-hoja-de-vida'], ['Ver más herramientas', '/herramientas']],
  },

  '/orientacion-vocacional': {
    titulo: 'Para qué sirve esta orientación',
    parrafos: [
      'Mucha gente entra a Química Farmacéutica sabiendo que le gusta la ciencia, pero sin saber a qué se va a dedicar después. La carrera abre puertas muy distintas entre sí: laboratorio, planta, regulatorio, clínica, datos, docencia.',
      'Esta sección ayuda a ubicarte: qué hace cada área en el día a día, qué tipo de persona suele estar cómoda en ella y qué estudiar para acercarte. No sustituye una orientación profesional, pero sirve para hacerte mejores preguntas.',
      "Si puedes, acompaña el resultado con dos conversaciones: alguien que lleve años en el área que te atrae y alguien que se haya salido de ella. La segunda suele ser la más reveladora, porque explica lo que no aparece en ninguna descripción de cargo.",
    ],
    lista: [
      'Piensa en tareas, no en títulos: ¿te gusta analizar, coordinar, escribir, investigar?',
      'Habla con alguien que trabaje en el área antes de decidir.',
      'Prueba con un curso corto antes de comprometer años.',
      'Recuerda que cambiar de área es normal y frecuente.',
    ],
    preguntas: [
      { p: "¿Y si ninguna área me convence?", r: "Es una respuesta válida y bastante común a mitad de carrera. Suele ayudar mirar las tareas en lugar de los nombres: trabajar con datos, con personas, con procesos o con documentos aparece en áreas muy distintas." },
      { p: "¿Puedo repetir la orientación más adelante?", r: "Sí, y tiene sentido hacerlo después de una práctica o de un primer empleo: las respuestas cambian cuando ya conoces el trabajo por dentro." },
    ],
    enlaces: [['Ver las carreras', '/carreras'], ['Hacer la prueba de orientación', '/herramientas/orientacion-vocacional'], ['Ver las rutas', '/rutas']],
  },

  '/practicas-profesionales-farmaceuticas': {
    titulo: 'Cómo conseguir una práctica profesional',
    parrafos: [
      'La práctica es, para muchas personas, la primera puerta al sector. Las plazas se definen con meses de anticipación y casi siempre a través de la universidad, pero también se consiguen escribiendo directamente a las empresas.',
      'Aquí reunimos lo que sirve para prepararte: dónde buscar, cómo presentarte y qué esperar del proceso.',
      "Conviene preguntar desde el principio tres cosas concretas: qué harías en el día a día, quién te acompañaría y si hay posibilidad de continuar después. Las respuestas distinguen una práctica donde se aprende de una donde se archivan documentos durante seis meses.",
    ],
    lista: [
      'Empieza al menos un semestre antes de la fecha de inicio.',
      'Prepara una hoja de vida de estudiante: proyectos y cursos cuentan.',
      'Escribe a empresas aunque no hayan publicado la plaza.',
      'Pregunta por el acompañamiento y el tutor antes de aceptar.',
    ],
    preguntas: [
      { p: "¿Puedo hacer la práctica en una empresa sin convenio con mi universidad?", r: "Muchas veces sí: el convenio se tramita cuando ambas partes quieren. Pregunta en tu universidad qué requisitos pide y cuánto tarda, porque eso define con cuánta anticipación debes buscar." },
      { p: "¿Qué llevo a una entrevista de práctica si no tengo experiencia?", r: "Trabajos de la universidad bien explicados, lo que sabes hacer con herramientas concretas y preguntas sobre el área. Nadie espera experiencia; sí interés informado." },
    ],
    enlaces: [['Ver la guía de prácticas', '/herramientas/practicas-farmaceuticas'], ['Ver las oportunidades', '/oportunidades'], ['Crear la hoja de vida', '/hoja-de-vida']],
  },

  '/linkedin-farmaceutico': {
    titulo: 'Para qué sirve LinkedIn en este sector',
    parrafos: [
      'En el sector farmacéutico buena parte de las vacantes se mueve por contactos y por búsquedas que hace quien contrata. Un perfil bien escrito aparece en esas búsquedas; uno a medio llenar, no.',
      'Lo que más pesa no es publicar seguido, sino que el perfil diga con claridad qué sabes hacer y con qué evidencia.',
      "Hay un detalle que cambia mucho y cuesta un minuto: la dirección personalizada del perfil y la sección de aptitudes con las competencias de tu área. Quien contrata filtra por esas palabras, y un perfil sin ellas simplemente no aparece en la lista.",
    ],
    lista: [
      'El titular dice qué eres y en qué área, no solo tu cargo actual.',
      'El resumen cuenta lo que sabes hacer, en primera persona y sin adornos.',
      'La experiencia muestra logros, no funciones copiadas del contrato.',
      'Las palabras de tu área deben estar en el texto, si corresponden a lo que hiciste.',
    ],
    preguntas: [
      { p: "¿Sirve LinkedIn si trabajo en planta o en laboratorio?", r: "Sí. Buena parte de las búsquedas de calidad, producción, validaciones y laboratorio se hacen ahí, aunque el día a día de esos cargos no tenga nada que ver con las redes." },
      { p: "¿Qué pongo si llevo años sin actualizarlo?", r: "Empieza por el titular y por el último cargo bien descrito; el resto puede esperar. Un perfil al día en lo esencial rinde más que uno completo pero antiguo." },
    ],
    enlaces: [['Ver la guía para mejorar LinkedIn', '/herramientas/guia-para-mejorar-linkedin'], ['Crear la hoja de vida', '/hoja-de-vida'], ['Ver empleo', '/empleo']],
  },

  '/emprendimiento-farmaceutico': {
    titulo: 'Emprender en el sector farmacéutico',
    parrafos: [
      'Emprender con productos de salud no es como emprender en otros sectores: casi todo lo que se vende necesita un permiso sanitario, y empezar a producir antes de tenerlo suele terminar en pérdida total de la inversión.',
      'Esta sección reúne lo que conviene revisar antes de invertir: qué tipo de producto quieres vender, qué exige la norma para ese tipo y qué camino siguen otros emprendimientos del sector.',
      "Antes de invertir conviene separar dos caminos que se confunden: vender un producto, que exige permisos sanitarios y una estructura, o vender un servicio profesional (asesoría, formación, documentación técnica, acompañamiento), que puede empezar con lo que ya sabes y validarse en semanas.",
    ],
    lista: [
      'Define primero la clasificación del producto: de ella depende todo lo demás.',
      'Averigua el trámite sanitario y su tiempo real antes de comprometer dinero.',
      'Evalúa fabricar por terceros antes de montar planta propia.',
      'Cuenta el costo del cumplimiento como parte del negocio, no como un extra.',
    ],
    preguntas: [
      { p: "¿Qué necesito para vender un producto de salud en Colombia?", r: "Depende del tipo: medicamento, fitoterapéutico, suplemento, cosmético o dispositivo tienen requisitos distintos ante el INVIMA. Averiguarlo es el primer paso, porque define el costo y el tiempo del proyecto entero." },
      { p: "¿Puedo emprender mientras trabajo?", r: "Es lo más frecuente y suele ser lo más prudente. Revisa lo que diga tu contrato sobre actividades paralelas y conflicto de interés antes de empezar." },
    ],
    enlaces: [['Ver la guía de emprendimiento', '/herramientas/emprendimiento-farmaceutico'], ['Curso gratis de asuntos regulatorios', '/curso-de-asuntos-regulatorios-farmaceuticos-en-colombia'], ['Ver las herramientas', '/herramientas']],
  },

  '/vitrina-de-talento-farmaceutico': {
    titulo: 'Qué es la vitrina de talento',
    parrafos: [
      'La vitrina reúne perfiles de profesionales farmacéuticos para que las empresas que buscan talento los encuentren. A diferencia de un portal de empleo, aquí el perfil se describe por competencias demostrables, no solo por cargos ocupados.',
      'Publicar tu perfil no te compromete a nada ni reemplaza una postulación: es una forma más de que te encuentren.',
      "Lo que distingue un perfil que recibe mensajes de uno que no es la evidencia: proyectos descritos con lo que hiciste, artículos propios, certificados verificables. Un perfil con cargos y fechas, sin nada que mostrar, se parece demasiado a los demás como para que alguien escriba.",
    ],
    lista: [
      'Describe tus competencias con ejemplos de lo que hiciste.',
      'Mantén el perfil al día: uno viejo resta más de lo que suma.',
      'Indica tu disponibilidad y tu ciudad con claridad.',
    ],
    preguntas: [
      { p: "¿Tiene costo publicar mi perfil?", r: "Publicar tu perfil es gratuito. Si en algún momento se ofrece una opción destacada de pago, estará indicada con su precio antes de contratarla." },
      { p: "¿Puedo quitarlo si consigo empleo?", r: "Sí, cuando quieras y sin dar explicaciones. También puedes dejarlo publicado y actualizarlo: muchas oportunidades llegan cuando ya no se está buscando." },
    ],
    enlaces: [['Ver las competencias', '/competencias'], ['Ver empleo', '/empleo'], ['Perfil profesional para empresas', '/herramientas/perfil-profesional-para-empresas']],
  },

  '/academia': {
    titulo: 'Cómo aprovechar la Academia',
    parrafos: [
      'La Academia reúne los cursos gratuitos de Feliz Sin Tiroides pensados para pacientes y para quien acompaña a alguien con una condición tiroidea. Están escritos en lenguaje claro, con las fuentes a la vista, y se pueden tomar a tu ritmo.',
      'Son material educativo: explican la condición, los hábitos y las preguntas frecuentes. No reemplazan la consulta con tu médico ni indican tratamientos.',
      "Si acompañas a alguien, los cursos también están pensados para ti: entender qué significa un resultado de laboratorio, qué preguntas vale la pena llevar a la consulta y cómo sostener un cambio de hábito sin convertir la casa en un campo de batalla suele ser más útil que repetir recomendaciones.",
    ],
    lista: [
      'Empieza por el curso de autocuidado si acabas de recibir un diagnóstico.',
      'Toma notas de tus dudas para llevarlas a la consulta.',
      'Los retos sirven para sostener un hábito, no para reemplazar un tratamiento.',
    ],
    preguntas: [
      { p: "¿Los cursos de la Academia tienen costo?", r: "No. Son gratuitos y se toman a tu ritmo, con cuenta para guardar el avance." },
      { p: "¿Puedo cambiar mi tratamiento con lo que aprenda aquí?", r: "No. El material explica la condición y los hábitos, y sirve para entender mejor lo que te indicaron y para preparar tus preguntas. Cualquier cambio de dosis, de medicamento o de tratamiento lo decide tu médico." },
      { p: "¿Es solo para personas con hipotiroidismo?", r: "Hay cursos sobre varias condiciones tiroideas y sobre hábitos de autocuidado que sirven a cualquiera que acompañe a una persona con una de ellas." },
    ],
    enlaces: [['Curso de autocuidado de la tiroides', '/academia/curso/autocuidado-de-la-tiroides'], ['Ver los retos', '/academia/retos'], ['Ir a Feliz Sin Tiroides', '/feliz-sin-tiroides']],
  },

  '/cursos/udemy': {
    titulo: 'Cómo elegir un curso en esta plataforma',
    parrafos: [
      'Reunimos aquí cursos del catálogo de esta plataforma que se relacionan con carreras y competencias farmacéuticas, con su área y su nivel, para que compares sin tener que buscar uno por uno.',
      'Edvanta no dicta estos cursos ni controla su contenido, su precio o su disponibilidad: esos los define la plataforma. Lo que aportamos es el criterio para ubicarlos dentro de una ruta profesional.',
      "Dos señales ayudan a comparar dentro de la plataforma: cuándo se actualizó el curso por última vez, porque en este sector la norma cambia, y si el temario entra en detalle o se queda en generalidades. Un curso largo con temario vago rinde menos que uno breve y concreto.",
    ],
    lista: [
      'Mira la fecha de actualización: en temas técnicos envejece rápido.',
      'Revisa si incluye ejercicios o solo video.',
      'Compara el temario con la competencia que quieres desarrollar.',
      'Verifica el precio en la plataforma: cambia con frecuencia.',
    ],
    preguntas: [
      { p: "¿El certificado de esa plataforma equivale al de Edvanta?", r: "Son distintos y los emite cada quien por su cuenta. Ninguno de los dos es un título profesional; lo que cambia es quién respalda el contenido y cómo se verifica." },
      { p: "¿Edvanta gana algo si me inscribo?", r: "Estas páginas pueden incluir enlaces de afiliado de la plataforma. No cambian lo que pagas y no influyen en qué cursos describimos ni en lo que decimos de ellos." },
    ],
    enlaces: [['Ver todos los cursos', '/cursos'], ['Ver las competencias', '/competencias'], ['Ver las rutas', '/rutas']],
  },

  '/cursos/coursera': {
    titulo: 'Cómo elegir un curso en esta plataforma',
    parrafos: [
      'Esta página agrupa cursos y programas de la plataforma relacionados con el sector farmacéutico y de la salud, clasificados por área y nivel para compararlos con lo que ya sabes.',
      'Edvanta no dicta estos cursos ni define su precio o su certificación. Muchos permiten acceder al contenido sin pagar y cobran solo el certificado: conviene verificarlo antes de inscribirse.',
      "Muchos de estos programas vienen de universidades y hospitales, con un enfoque más académico que operativo. Son una buena base conceptual, y suelen complementarse bien con formación aplicada a la norma colombiana, que es lo que después se usa en el trabajo diario.",
    ],
    lista: [
      'Revisa quién dicta el programa y qué respaldo tiene.',
      'Mira si el certificado cuesta aparte del contenido.',
      'Calcula las horas reales por semana antes de comprometerte.',
      'Comprueba si el curso exige conocimientos previos.',
    ],
    preguntas: [
      { p: "¿Puedo estudiar gratis y pagar solo el certificado?", r: "En varios cursos de la plataforma sí, pero depende de cada uno y cambia con el tiempo. Conviene verificarlo en la página del curso antes de inscribirte." },
      { p: "¿Estos cursos sirven para trabajar en Colombia?", r: "Sirven como formación y como evidencia de estudio. Los requisitos legales de un cargo (título, tarjeta profesional, experiencia) los define la norma colombiana y no los reemplaza ningún curso." },
    ],
    enlaces: [['Ver todos los cursos', '/cursos'], ['Ver las carreras', '/carreras'], ['Ver las rutas', '/rutas']],
  },

  '/cursos/edutin': {
    titulo: 'Cómo elegir un curso en esta plataforma',
    parrafos: [
      'Aquí están los cursos de la plataforma que se relacionan con las áreas que cubre Edvanta, ordenados para que veas cuáles sirven de base y cuáles suponen conocimientos previos.',
      'Edvanta no dicta estos cursos ni controla su contenido ni su certificación; la plataforma define ambas cosas. Nosotros los ubicamos dentro de una ruta profesional.',
      "Conviene mirar el nivel antes que el tema: varios de estos cursos son introductorios y rinden si estás empezando, mientras que otros suponen que ya manejas el vocabulario de calidad o de laboratorio. Empezar por el que no corresponde es la forma más común de abandonarlo a la mitad.",
    ],
    lista: [
      'Empieza por los cursos de base si el área es nueva para ti.',
      'Revisa el temario completo antes de inscribirte.',
      'Verifica las condiciones del certificado en la plataforma.',
    ],
    preguntas: [
      { p: "¿Edvanta dicta estos cursos?", r: "No. Los dicta la plataforma, que define el contenido, el precio y la certificación. Lo que hacemos es ubicarlos dentro de una ruta profesional para que sepas cuándo tomarlos." },
      { p: "¿Qué hago si el curso que me interesa ya no está?", r: "Los catálogos de las plataformas cambian sin aviso. Si uno desaparece, busca en la ruta de tu área el curso propio de Edvanta que cubre ese mismo tema." },
    ],
    enlaces: [['Ver todos los cursos', '/cursos'], ['Ver las competencias', '/competencias'], ['Ver los cursos gratis de Edvanta', '/cursos']],
  },

  '/empresas/recluta-talento-farmaceutico': {
    titulo: 'Para empresas que buscan perfiles farmacéuticos',
    parrafos: [
      'Contratar en este sector tiene una dificultad concreta: los títulos se parecen y las competencias no. Dos personas con el mismo cargo anterior pueden tener experiencias muy distintas en calidad, regulatorio o producción.',
      'Edvanta conecta a las empresas con profesionales que han desarrollado competencias específicas y las pueden demostrar con proyectos, no solo con certificados.',
      "Para la empresa, el ahorro no está solo en el tiempo de búsqueda: está en no contratar para un cargo mal definido. Antes de publicar, conviene escribir qué hará la persona en sus primeros tres meses y qué tendría que saber hacer sin supervisión. Esa descripción filtra mejor que cualquier lista de requisitos.",
    ],
    lista: [
      'Describe la vacante por competencias, no solo por años de experiencia.',
      'Indica qué hará la persona en sus primeros seis meses.',
      'Dinos el perfil y te ayudamos a difundirlo en la comunidad.',
    ],
    preguntas: [
      { p: "¿Dónde publica una empresa su vacante?", r: "En el banco de vacantes, con la plantilla del sitio. Si el perfil aún no está definido, conviene escribirnos antes: una búsqueda abierta con un cargo difuso consume semanas y termina con candidatos que no encajan." },
      { p: "¿Edvanta hace la selección?", r: "No reemplazamos un proceso de selección. Facilitamos el contacto con profesionales que publican su perfil y su evidencia; las entrevistas y la decisión son de la empresa." },
    ],
    enlaces: [['Ver la vitrina de talento', '/vitrina-de-talento-farmaceutico'], ['Ver las competencias', '/competencias'], ['Hablar con Edvanta', '/contacto']],
  },

  '/empresas/marketing': {
    titulo: 'Marketing con criterio científico',
    parrafos: [
      'En salud, el marketing tiene un límite que no es opcional: lo que se dice de un producto debe poder sostenerse, y la publicidad de medicamentos está regulada. Un mensaje que exagera no solo arriesga una sanción; destruye la confianza que costó años construir.',
      'Acompañamos a empresas del sector en contenido, formación de equipos y comunicación científica, con la evidencia y la norma a la vista desde el primer borrador.',
      "En la práctica, el trabajo empieza antes del mensaje: definir qué se puede afirmar con la evidencia disponible, qué pide la norma para ese tipo de producto y quién revisa antes de publicar. Cuando ese acuerdo existe, el equipo produce más rápido, porque deja de rehacer piezas que no pueden salir.",
    ],
    lista: [
      'Estrategia y posicionamiento con mensajes que se pueden sostener.',
      'Contenido digital y video para públicos profesionales.',
      'Formación de los equipos que hablan con profesionales de la salud.',
      'Comunicación científica con fuentes verificables.',
    ],
    preguntas: [
      { p: "¿Pueden escribir contenido sobre un medicamento de nuestra empresa?", r: "Depende del tipo de producto y del público. La publicidad de medicamentos está regulada en Colombia y hay mensajes que solo pueden dirigirse a profesionales de la salud. Lo revisamos caso por caso antes de proponer nada." },
      { p: "¿Trabajan con empresas fuera de Colombia?", r: "Sí, teniendo en cuenta que la norma aplicable es la del país donde se publica. Esa revisión es parte del trabajo, no un añadido." },
    ],
    enlaces: [['Estrategia y posicionamiento', '/empresas/marketing/estrategia-y-posicionamiento'], ['Comunicación científica', '/empresas/marketing/comunicacion-cientifica'], ['Hablar con Edvanta', '/contacto']],
  },

  '/escuelas/marketing-y-comunicacion-farmaceutica': {
    titulo: 'Qué cubre esta escuela',
    parrafos: [
      'Reúne la formación en comunicación del sector salud: cómo se explica la evidencia sin deformarla, qué se puede y qué no se puede decir de un producto, y cómo se construye material para profesionales y para pacientes.',
      'Es útil para quien trabaja en mercadeo de una empresa de salud, en asuntos médicos, o para profesionales farmacéuticos que quieren comunicar mejor lo que saben.',
      "Hay una parte que casi nadie enseña y que aquí ocupa un lugar central: cómo traducir un resultado de estudio sin exagerarlo. La diferencia entre «reduce el riesgo un treinta por ciento» y «reduce el riesgo absoluto dos puntos» decide si un mensaje es informativo o engañoso, y es el error más repetido del sector.",
    ],
    lista: [
      'Comunicación científica y lectura crítica de evidencia.',
      'Reglas de la información y la publicidad en salud.',
      'Contenido para públicos profesionales y para pacientes.',
      'Presentación de resultados sin exagerar su alcance.',
    ],
    preguntas: [
      { p: "¿Necesito formación en salud para esta escuela?", r: "No para empezar. Si vienes de mercadeo o comunicación, los cursos explican el vocabulario clínico que necesitas; si vienes de la salud, te darán la parte de comunicación que no se enseña en el pregrado." },
      { p: "¿Enseña a hacer publicidad de medicamentos?", r: "Enseña qué permite y qué prohíbe la norma, y cómo comunicar con evidencia dentro de esos límites. No enseña a saltarse requisitos: la publicidad de medicamentos tiene reglas y sanciones." },
    ],
    enlaces: [['Servicios de marketing para empresas', '/empresas/marketing'], ['Ver todas las escuelas', '/escuelas'], ['Ver los cursos', '/cursos'], ['Ver las competencias', '/competencias']],
  },

  '/empleo/plantillas-de-correo-para-recursos-humanos': {
    titulo: 'Cómo usar estas plantillas',
    parrafos: [
      'Un correo bien escrito a quien contrata abre más puertas que diez postulaciones en un portal. Estas plantillas son un punto de partida: hay que adaptarlas, porque un mensaje que se nota copiado hace más daño que no escribir.',
      'Son gratuitas y no piden registro. Cámbiales el tono, los ejemplos y el cierre según la empresa y la vacante.',
      "Si escribes a una empresa pequeña, es probable que te lea quien dirige el área, no un equipo de selección. Ahí conviene ser todavía más concreto: qué sabes hacer, qué problema podrías resolver y cuándo podrías empezar.",
    ],
    lista: [
      'Escribe un asunto concreto: cargo y, si la hay, referencia de la vacante.',
      'Di en la primera línea por qué escribes y qué aportas.',
      'Adjunta la hoja de vida adaptada a esa vacante.',
      'Haz un seguimiento a la semana, una sola vez.',
    ],
    preguntas: [
      { p: "¿Qué pongo en el asunto?", r: "El cargo y tu nombre. Sin mayúsculas sostenidas, sin signos de admiración y sin frases como «oportunidad imperdible»: eso es lo primero que se descarta." },
      { p: "¿Conviene escribir por LinkedIn en vez de correo?", r: "Los dos funcionan. El correo da más espacio para explicarte y queda en un sistema; el mensaje por LinkedIn suele leerse más rápido. Si tienes ambos, empieza por el correo y avisa por LinkedIn." },
    ],
    enlaces: [['Ver las plantillas', '/herramientas/plantillas-de-correo-para-recursos-humanos'], ['Crear la hoja de vida', '/hoja-de-vida'], ['Ver empleo', '/empleo']],
  },

  '/empleo/ofertas-para-quimicos-farmaceuticos': {
    titulo: 'Cómo leer una oferta antes de postularte',
    parrafos: [
      'Las ofertas del sector describen el mismo cargo de maneras muy distintas. Antes de postularte conviene mirar qué hará la persona en el día a día, no solo el título ni la lista de requisitos, que suele ser una suma de deseos.',
      'Reunimos convocatorias con su fuente para que puedas verificarlas. Edvanta no intermedia la contratación ni cobra por postularte.',
      "Mirar la ciudad y la modalidad antes que el cargo ahorra disgustos: en este sector muchas vacantes son presenciales por la naturaleza del trabajo, y un puesto de planta o laboratorio rara vez se hace desde casa. Esa es una de las razones más frecuentes de procesos que se caen al final.",
    ],
    lista: [
      'Lee las funciones antes que los requisitos.',
      'Postúlate aunque no cumplas el cien por ciento: casi nadie lo cumple.',
      'Comprueba la fecha de publicación y el enlace original.',
      'Prepara dos o tres ejemplos de tu experiencia que encajen con esas funciones.',
    ],
    preguntas: [
      { p: "¿Qué significa que una oferta pida «experiencia en BPM»?", r: "Que has trabajado bajo Buenas Prácticas de Manufactura: documentación, control de cambios, desviaciones y auditorías. Si lo hiciste aunque tu cargo se llamara de otra forma, dilo con esas palabras en la hoja de vida." },
      { p: "¿Puedo postularme a vacantes de otra ciudad?", r: "Sí, pero dilo desde el principio: si estás dispuesto a trasladarte y desde cuándo. Descubrirlo en la última entrevista es lo que hace que el proceso se caiga." },
    ],
    enlaces: [['Ver el banco de vacantes', '/herramientas/banco-de-vacantes-farmaceuticas'], ['Crear la hoja de vida', '/hoja-de-vida'], ['Ver empleo', '/empleo']],
  },


  '/vademecum': {
    titulo: 'Cómo está hecho este vademécum',
    parrafos: [
      'Cada monografía reúne lo que un profesional necesita tener a mano sobre un medicamento: cómo actúa, qué le pasa en el cuerpo, para qué está indicado, con qué dosis, qué lo contraindica, con qué interactúa, qué reacciones adversas da y qué conviene hablar con la persona que lo toma. Lo último es la parte que casi nunca aparece en una ficha técnica y es la que más cambia la adherencia.',
      'Todo lo que afirma una cifra lleva su cita numerada y, al final, la lista de referencias en formato Vancouver con el enlace a la fuente: la ficha técnica de CIMA o de DailyMed, el estudio en PubMed, el registro del INVIMA. Nada se escribe de memoria, y por eso cada página dice en qué fecha se actualizó.',
      'Es material para profesionales de la salud y para estudiantes avanzados. No reemplaza la ficha técnica vigente del producto que se va a usar ni el criterio clínico de quien atiende a la persona.',
    ],
    lista: [
      'Los grupos terapéuticos reúnen medicamentos que se comparan entre sí.',
      'Cada monografía enlaza las clases abiertas y los cursos donde se estudia a fondo.',
      'La sección de atención farmacéutica sigue el modelo de Minnesota.',
      'El buscador encuentra por nombre genérico, por marca o por clase.',
    ],
    preguntas: [
      { p: "¿Puedo usar el vademécum para decidir un tratamiento?", r: "No. Es material de consulta y de estudio: la decisión terapéutica corresponde a quien atiende a la persona, con la ficha técnica vigente del producto y la historia clínica delante. Lo que sí hace es ayudar a preparar esa conversación." },
      { p: "¿De dónde salen los datos de cada medicamento?", r: "De las fichas técnicas de la AEMPS en CIMA y de las etiquetas de DailyMed, de los ensayos citados en PubMed y, para el registro en Colombia, de las bases del INVIMA. Cada referencia aparece al final de la página con su enlace y la fecha en que se consultó." },
      { p: "¿Cada cuánto se actualiza una monografía?", r: "Cada página muestra su fecha de actualización. Se revisan cuando cambia una ficha técnica, cuando aparece evidencia relevante o cuando una alerta sanitaria lo exige; si la fecha es antigua, conviene contrastar con la ficha técnica vigente." },
      { p: "¿Incluye precios o dónde comprar?", r: "No. Edvanta no vende medicamentos ni publica precios: es material educativo y de consulta profesional, y la publicidad de medicamentos está regulada en Colombia." },
    ],
    enlaces: [['Ver los medicamentos', '/medicamentos'], ['Ver los cursos', '/cursos'], ['Ver los artículos', '/articulos']],
  },

/* ── Edvanta Brasil, em português ─────────────────────────── */

  '/br': {
    titulo: 'O que é Edvanta Brasil',
    tituloPreguntas: 'Perguntas frequentes',
    parrafos: [
      'Edvanta é uma plataforma colombiana de educação farmacêutica. Edvanta Brasil reúne, em português, o material que serve a quem trabalha com medicamentos no Brasil: artigos sobre prática farmacêutica e qualidade, cursos organizados por área profissional e guias para estudar ou consultar no dia a dia.',
      'A tradução é feita aos poucos e com cuidado. Um texto sobre medicamentos mal traduzido não é apenas um texto ruim: pode induzir a erro. Por isso cada conteúdo passa por revisão antes de ser publicado para busca, e o que ainda está em tradução aparece marcado e fora dos buscadores.',
      'Há uma diferença que não some na tradução: a norma. A regulação sanitária brasileira é da ANVISA e não coincide com a colombiana. Onde um texto cita uma norma da Colômbia, isso está dito de forma explícita; os conceitos técnicos (documentação, desvio, CAPA, risco, farmacovigilância) são os mesmos, mas o requisito legal aplicável no Brasil é o da ANVISA.',
    ],
    lista: [
      'Artigos: explicações com fonte verificável sobre medicamentos, saúde, qualidade e prática farmacêutica.',
      'Cursos: formação aplicada por área, com o conteúdo visível antes de qualquer inscrição.',
      'Guias: materiais mais longos para estudar, revisar e aplicar.',
    ],
    preguntas: [
      { p: "Os certificados de Edvanta valem no Brasil?", r: "São certificados de educação informal emitidos na Colômbia, verificáveis com código e QR. Servem como comprovação de estudo, não como título profissional nem como registro no conselho. O exercício da profissão no Brasil depende do CRF, e nenhum curso substitui esse registro." },
      { p: "O conteúdo segue a norma brasileira?", r: "Os conceitos técnicos são internacionais e se aplicam em qualquer país. Quando um texto cita uma norma específica, indica de qual país é. Para o requisito legal aplicável no Brasil, a fonte é a ANVISA." },
      { p: "Por que alguns conteúdos estão em espanhol?", r: "Porque a tradução está em andamento. Preferimos deixar o texto em espanhol a publicar uma versão em português que ainda não foi revisada, sobretudo quando fala de medicamentos." },
      { p: "É preciso pagar para ler?", r: "Não. Os artigos e os guias são de acesso livre. Os cursos com certificado têm custo, e o valor aparece na página de cada um." },
    ],
    enlaces: [['Artigos em português', '/br/artigos'], ['Cursos para o Brasil', '/br/cursos'], ['Guias práticos', '/br/guias']],
  },

  /* ── Hubs del grafo profesional ───────────────────────────── */

  '/carreras': {
    titulo: 'Qué es una carrera farmacéutica en Edvanta',
    parrafos: [
      'Una carrera aquí no es un cargo ni un título: es un área de trabajo con sus propias tareas, sus responsabilidades y las competencias que piden quienes contratan. Aseguramiento de calidad, farmacovigilancia, asuntos regulatorios, producción, investigación y desarrollo, farmacia clínica, datos y medical affairs son caminos distintos, aunque muchos empiecen con el mismo pregrado.',
      'Cada página de carrera explica qué hace esa persona en el día a día, con qué equipo trabaja, qué se le exige al entrar y qué competencias conviene demostrar. Está pensada para quien está decidiendo, para quien quiere cambiar de área y para quien necesita explicarle a alguien más en qué consiste su trabajo.',
      "Lo que casi nadie cuenta es cuánto se parecen entre sí los primeros años de varias de estas carreras. Documentar bien, entender una norma, sostener un dato y trabajar con otras áreas aparece en todas, y es lo que de verdad distingue a quien avanza. Por eso cada página señala qué parte de lo que ya sabes te sirve si decides moverte de un área a otra, en lugar de dar a entender que hay que empezar de cero.",
    ],
    lista: [
      'Si estás empezando, mira primero las tareas del día a día, no los requisitos.',
      'Si vas a cambiar de área, revisa qué competencias ya tienes y cuáles no.',
      'Cada carrera enlaza sus rutas de estudio y los cursos que las desarrollan.',
    ],
    preguntas: [
      { p: "¿Necesito ser químico farmacéutico para trabajar en estas áreas?", r: "En Colombia hay funciones reservadas por norma, como la dirección técnica, que exigen título y tarjeta profesional. Pero muchas de estas áreas también emplean a ingenieros, microbiólogos, bacteriólogos, regentes y profesionales administrativos. Cada página de carrera indica qué perfiles suelen ocupar esos cargos." },
      { p: "¿Cuál de estas carreras es la mejor pagada?", r: "No publicamos cifras de salario porque no tenemos una fuente verificable y actualizada para Colombia, y una cifra inventada hace más daño que no decir nada. Lo que sí puedes mirar son las ofertas reales del banco de vacantes: muchas publican el rango, y ahí la comparación es honesta." },
      { p: "¿Puedo cambiar de área después de varios años en otra?", r: "Es común y ocurre todo el tiempo, sobre todo entre calidad, producción, regulatorio y validaciones, que comparten lenguaje y documentos. Lo que suele faltar no es experiencia, sino nombrarla con las palabras del área nueva y cubrir dos o tres competencias concretas." },
    ],
    enlaces: [['Ver las rutas', '/rutas'], ['Ver las competencias', '/competencias'], ['Hacer la orientación vocacional', '/herramientas/orientacion-vocacional']],
  },

  '/rutas': {
    titulo: 'Para qué sirve una ruta',
    parrafos: [
      'Una ruta es un orden de estudio: qué conviene aprender primero y qué solo tiene sentido después. Sin ese orden es fácil empezar por un curso avanzado, entenderlo a medias y concluir que el tema es imposible, cuando lo que faltaba era la base.',
      'Cada ruta dice a quién está dirigida, con qué conviene llegar, qué vas a poder hacer al terminar y hacia dónde seguir. Puedes recorrerla completa o tomar solo el paso que te falta: nadie empieza desde el mismo punto.',
      "Una ruta tampoco es una promesa de empleo, y conviene decirlo claro: estudiar ordenado mejora lo que puedes demostrar en una entrevista, no sustituye la experiencia ni los requisitos legales de un cargo. Lo que sí hace es evitar el gasto de tiempo más común, que es tomar cursos sueltos sin un hilo y llegar a la entrevista sin poder explicar qué sabes hacer.",
    ],
    lista: [
      'Los pasos están ordenados: el primero no supone conocimiento previo.',
      'Cada paso enlaza el curso que lo desarrolla.',
      'Las rutas se cruzan: varias comparten los fundamentos de calidad y documentación.',
      "Puedes saltarte un paso si ya trabajas en eso: la ruta no es un requisito.",
    ],
    preguntas: [
      { p: "¿Cuánto tiempo toma terminar una ruta?", r: "Depende de cuánto tiempo le dediques por semana y de cuántos pasos necesites. Cada curso muestra su número de clases y sus unidades antes de empezar, así que puedes calcularlo tú con tu propio ritmo. No ponemos una duración oficial porque sería una cifra inventada." },
      { p: "¿Tengo que pagar la ruta completa?", r: "No. La ruta es un orden de estudio, no un paquete. Cada curso se toma por separado y su primera unidad es gratis al inscribirte, así que puedes recorrer la ruta a tu ritmo y pagar solo los cursos que decidas certificar." },
      { p: "¿Por dónde empiezo si no tengo experiencia en la industria?", r: "Por la ruta de aseguramiento de calidad desde cero, que no supone conocimiento previo y explica el vocabulario que usan todas las demás: documentación, desviación, CAPA y riesgo. Con eso, el resto de rutas deja de sonar a idioma extranjero." },
    ],
    enlaces: [['Ver las carreras', '/carreras'], ['Ver las competencias', '/competencias'], ['Ver los cursos', '/cursos']],
  },

  '/competencias': {
    titulo: 'Qué es una competencia y por qué importa',
    parrafos: [
      'Una competencia es algo que sabes hacer y puedes demostrar: investigar una desviación, redactar un procedimiento, evaluar la causalidad de un evento adverso, sostener la integridad de un dato. No es un curso ni un certificado, aunque se aprenda en uno.',
      'Las ofertas de empleo del sector están escritas en este lenguaje. Por eso cada competencia explica en qué consiste, cómo se ve cuando alguien la tiene, con qué errores se confunde y qué cursos la desarrollan. Sirve tanto para prepararse como para escribir una hoja de vida que diga lo que realmente sabes hacer.',
      "Mirarlas una por una también sirve para lo contrario de lo que parece: para descubrir que ya tienes varias y no sabías cómo llamarlas. Mucha gente que lleva años en un laboratorio o en una farmacia ejerce a diario el control de documentos, la investigación de causas o la comunicación con otras áreas, y lo escribe en su hoja de vida como «funciones del cargo», que es la forma más rápida de que nadie lo note.",
    ],
    lista: [
      'Técnicas: calidad, validaciones, laboratorio, regulatorio, producción.',
      'Digitales: datos, herramientas de análisis, uso responsable de la inteligencia artificial.',
      'Humanas y de negocio: comunicación, pensamiento crítico, trabajo en equipo, gestión.',
    ],
    preguntas: [
      { p: "¿Una competencia se certifica?", r: "Edvanta certifica los cursos que la desarrollan, no la competencia en sí: el certificado dice lo que estudiaste y es verificable con código y QR. Quien contrata verifica la competencia de otra forma, casi siempre pidiendo un ejemplo concreto de algo que hiciste." },
      { p: "¿Cómo demuestro una competencia si todavía no he trabajado?", r: "Con evidencia que puedas enseñar: un procedimiento que redactaste en un ejercicio, un análisis de causa raíz de un caso, un proyecto de la universidad bien documentado. En el perfil profesional para empresas puedes publicar esos trabajos." },
      { p: "¿Cuántas competencias conviene poner en la hoja de vida?", r: "Las que correspondan a la vacante y puedas sostener en una entrevista, normalmente entre cinco y ocho. Una lista larga de palabras sin ejemplo detrás no suma, y además diluye las dos o tres que de verdad te diferencian." },
    ],
    enlaces: [['Ver las carreras', '/carreras'], ['Ver las rutas', '/rutas'], ['Analizar mi hoja de vida', '/herramientas/analizador-ats-de-hoja-de-vida']],
  },

  '/cursos': {
    titulo: 'Cómo elegir un curso',
    parrafos: [
      'Los cursos de Edvanta son educación informal según el Decreto 1075 de 2015: certifican lo que estudiaste y no otorgan títulos profesionales ni certificados de aptitud ocupacional. Dicho eso, están escritos con la norma colombiana en la mano y con el trabajo real como referencia.',
      'Cada curso muestra su temario completo antes de inscribirte, y la primera unidad se puede estudiar sin pagar. Si no sabes por cuál empezar, conviene mirar primero la ruta del área que te interesa: el orden pesa más que el curso aislado.',
      "Antes de pagar vale la pena revisar tres cosas: el temario completo, que está publicado; qué tan reciente es la norma que cita, porque en este sector cambia; y si el curso resuelve algo que vas a usar pronto. Un curso que no vas a aplicar en los próximos meses se olvida, por bueno que sea.",
    ],
    lista: [
      'El temario y las clases abiertas se consultan sin cuenta.',
      'La primera unidad es gratis al inscribirte.',
      'El certificado del curso completo es verificable con código y QR.',
    ],
    preguntas: [
      { p: "¿El certificado de Edvanta sirve para una hoja de vida?", r: "Sirve como evidencia de estudio y es verificable en línea con su código y QR, que es lo que suele pedir un área de talento humano. No es un título profesional ni un certificado de aptitud ocupacional: los cursos son educación informal según el Decreto 1075 de 2015." },
      { p: "¿Puedo ver el curso antes de pagar?", r: "Sí. El temario completo está publicado en la página de cada curso, varias clases se leen abiertas sin cuenta y, al inscribirte, la primera unidad entera es gratis." },
      { p: "¿Los cursos tienen fecha de inicio?", r: "No. Se estudian cuando puedas y el avance queda guardado en el aula, así que puedes retomar donde quedaste. Lo que sí tiene momento son los cursos en vivo, que se anuncian aparte." },
    ],
    enlaces: [['Ver las rutas', '/rutas'], ['Ver las escuelas', '/escuelas'], ['Verificar un certificado', '/certificados']],
  },

  '/escuelas': {
    titulo: 'Qué es una escuela de Edvanta',
    parrafos: [
      'Una escuela agrupa los cursos de un mismo campo para que se note el hilo entre ellos: calidad e industria, salud y farmacia clínica, datos e inteligencia artificial, marketing y comunicación farmacéutica, carrera y empleo.',
      'Sirve cuando sabes el campo pero no el curso. Dentro de cada escuela los cursos están ordenados de los fundamentos a lo específico, y cada uno indica qué conviene haber visto antes.',
      "Una escuela también ayuda a ver lo que falta. Cuando los cursos de un campo están juntos se nota qué tema aparece en varios (documentación, riesgo, datos) y cuál es específico de un solo cargo; eso suele cambiar el orden en que conviene estudiarlos.",
    ],
    lista: [
      'Si ya sabes qué cargo quieres, empieza por la carrera y su ruta.',
      'Si quieres explorar un campo entero, empieza por la escuela.',
      'Las clases abiertas de cada curso se leen sin inscribirse.',
      "Cada escuela enlaza las rutas que la recorren y las carreras donde se aplica.",
    ],
    preguntas: [
      { p: "¿Qué diferencia hay entre una escuela y una ruta?", r: "La escuela agrupa cursos de un mismo campo; la ruta los pone en orden para un objetivo concreto. Puedes entrar por donde prefieras: por el campo que te interesa, o por el trabajo que quieres hacer." },
      { p: "¿Puedo tomar cursos de dos escuelas a la vez?", r: "Sí, y es frecuente. Quien trabaja en calidad suele combinar su escuela con la de datos, y quien está en farmacia clínica con la de comunicación. No hay matrícula por escuela: te inscribes a cada curso." },
    ],
    enlaces: [['Ver los cursos', '/cursos'], ['Ver las rutas', '/rutas'], ['Ver las carreras', '/carreras']],
  },

  /* ── Herramientas ─────────────────────────────────────────── */

  '/herramientas': {
    titulo: 'Para qué sirven estas herramientas',
    parrafos: [
      'Son utilidades gratuitas para la parte de la carrera que no se estudia en un curso: armar la hoja de vida, entender por qué no te llaman, escribir el correo a recursos humanos, decidir el área, preparar las prácticas o mostrarle a una empresa lo que sabes hacer.',
      'Todas funcionan en el navegador y ninguna pide pago. Las que guardan tu información piden cuenta para que puedas volver a tu trabajo después; el resto se usan de una sola vez.',
      "Ninguna de estas herramientas decide por ti ni reemplaza una revisión humana. El analizador te dice cómo se lee tu hoja de vida para una vacante, no si eres buen candidato; la orientación vocacional sugiere áreas, no un destino. Son un punto de partida para trabajar mejor, y están pensadas para usarse varias veces, no una sola.",
    ],
    lista: [
      'Para buscar empleo: creador de hoja de vida, analizador ATS, plantillas de correo y banco de vacantes.',
      'Para decidir: orientación vocacional y guía de prácticas.',
      'Para hacerte visible: guía de LinkedIn y perfil profesional para empresas.',
    ],
    preguntas: [
      { p: "¿Tengo que pagar o dar mis datos para usarlas?", r: "Son gratuitas. Algunas piden cuenta solo para guardar tu trabajo y que puedas volver a él; las demás funcionan sin registro. No se venden ni se comparten tus datos con empresas." },
      { p: "¿Puedo usarlas desde el celular?", r: "Sí, todas funcionan en el navegador del celular. Para el creador de hoja de vida conviene revisar el PDF final en una pantalla grande antes de enviarlo, porque ahí se notan los detalles de formato." },
    ],
    enlaces: [['Crear la hoja de vida', '/herramientas/creador-de-hoja-de-vida'], ['Analizar mi hoja de vida', '/herramientas/analizador-ats-de-hoja-de-vida'], ['Ver las vacantes', '/herramientas/banco-de-vacantes-farmaceuticas']],
  },

  '/herramientas/creador-de-hoja-de-vida': {
    titulo: 'Antes de empezar tu hoja de vida',
    parrafos: [
      'La mayoría de las empresas del sector reciben las postulaciones en un sistema que lee el archivo antes que una persona. Ese lector se pierde con las columnas, los iconos, las fotos y las tablas: lo que en pantalla se ve ordenado, en el sistema llega desordenado o vacío.',
      'Por eso este creador escribe por secciones y entrega un PDF con texto seleccionable, no una imagen. El contenido lo pones tú; el formato lo resuelve la herramienta.',
      "Dos detalles cambian más el resultado que el diseño: el orden y las fechas. Arriba va lo que quieres que lean primero, que casi nunca es la formación sino la experiencia relacionada con la vacante; y cada periodo lleva mes y año, porque un vacío sin explicar genera más preguntas que una pausa contada con naturalidad.",
    ],
    lista: [
      'Describe logros, no funciones: qué cambió por tu trabajo.',
      'Usa las mismas palabras de la oferta cuando describan lo que de verdad hiciste.',
      'Una hoja de vida por cargo: la genérica rinde menos.',
      'Revisa el archivo final abriéndolo y copiando el texto: si no se puede copiar, es una imagen.',
    ],
    preguntas: [
      { p: "¿Debo poner foto en la hoja de vida?", r: "En Colombia sigue siendo habitual y nadie la va a descartar por tenerla. Si la pones, que sea una foto sobria y reciente; si la omites, usa ese espacio para el perfil profesional. Lo que sí conviene evitar es meter la foto y los datos dentro de una imagen, porque el sistema que lee el archivo no ve nada ahí." },
      { p: "¿Una página o dos?", r: "Con menos de cinco años de experiencia, una página bien aprovechada suele bastar. Con más trayectoria, dos son razonables. Lo que no funciona es estirar el contenido con tamaños de letra grandes o repetir funciones parecidas en cada cargo." },
      { p: "¿Puedo editar después lo que ya guardé?", r: "Sí. Tu hoja de vida queda guardada en tu cuenta y puedes volver a abrirla, cambiarla y descargar una versión nueva cada vez que te postules a algo distinto." },
    ],
    enlaces: [['Empezar la hoja de vida', '/hoja-de-vida'], ['Analizar la que ya tengo', '/herramientas/analizador-ats-de-hoja-de-vida'], ['Ver las plantillas de correo', '/herramientas/plantillas-de-correo-para-recursos-humanos']],
  },

  '/herramientas/analizador-ats-de-hoja-de-vida': {
    titulo: 'Cómo leer el resultado',
    parrafos: [
      'El puntaje compara tu hoja de vida con el cargo que pegaste: qué términos del aviso aparecen en tu texto y en qué secciones. No es una calificación de tu experiencia ni una predicción de si te van a llamar; es una medida de qué tan bien se entiende tu perfil para esa vacante en particular.',
      'Un puntaje bajo casi nunca significa que falte experiencia. Suele significar que lo que hiciste está contado con otras palabras, o que está en un lugar donde el sistema no lo busca.',
      "Conviene analizar dos versiones de la misma hoja de vida con la misma oferta: la tuya actual y una con los cambios que propone el análisis. Ver moverse el puntaje con un cambio concreto enseña más que cualquier consejo general, y deja claro qué parte del documento estaba pasando desapercibida.",
    ],
    lista: [
      'Añade solo las palabras que correspondan a algo que sí hiciste.',
      'Vuelve a analizar después de cada cambio: el puntaje se mueve.',
      'Repite el análisis con cada oferta: el mismo documento da resultados distintos.',
    ],
    preguntas: [
      { p: "¿Qué es un ATS?", r: "Es el programa con el que muchas empresas reciben y filtran postulaciones. Guarda cada hoja de vida como texto y permite buscar entre ellas por palabras y requisitos, así que lo que el programa no logra leer, en la práctica no existe para quien busca." },
      { p: "¿Un puntaje alto garantiza que me llamen?", r: "No. Significa que tu perfil se entiende bien para esa vacante, que es el primer filtro. La decisión de llamarte la toma una persona, y ahí pesan la experiencia, la claridad de tus logros y el momento del proceso." },
      { p: "¿Sirve para cualquier sector?", r: "Funciona con cualquier oferta que pegues, pero está pensado con el vocabulario del sector farmacéutico y de la salud, así que ahí es donde más fino hila." },
    ],
    enlaces: [['Abrir el analizador', '/hoja-de-vida'], ['Crear la hoja de vida', '/herramientas/creador-de-hoja-de-vida'], ['Ver las vacantes', '/herramientas/banco-de-vacantes-farmaceuticas']],
  },

  '/herramientas/plantillas-de-correo-para-recursos-humanos': {
    titulo: 'Cómo usar las plantillas',
    parrafos: [
      'Una plantilla ahorra el peor momento, que es la página en blanco, pero el correo que funciona nunca se envía tal cual. Cambia el asunto, el nombre de la vacante y una frase que demuestre que leíste la oferta: eso es lo que distingue tu correo de los demás.',
      'Hay plantillas para postular, para hacer seguimiento cuando no hay respuesta, para agradecer después de una entrevista y para contactar a una empresa sin que haya una vacante abierta.',
      "Hay una regla que vale para todas: el correo no repite la hoja de vida, la presenta. Si quien lo recibe puede entender en quince segundos quién eres, para qué vacante escribes y por qué encajas, el correo cumplió su trabajo; el resto lo hace el archivo adjunto.",
    ],
    lista: [
      'El asunto dice el cargo y tu nombre, nada más.',
      'Tres párrafos cortos bastan; el detalle va en la hoja de vida adjunta.',
      'Para el seguimiento, espera una semana y escribe en el mismo hilo.',
      'Revisa el nombre de quien recibe: un nombre mal escrito pesa más que un párrafo largo.',
    ],
    preguntas: [
      { p: "¿Cuántas veces puedo hacer seguimiento sin resultar insistente?", r: "Una vez a la semana siguiente del envío, y una segunda a las dos semanas. Después conviene dejarlo: la falta de respuesta casi siempre es del proceso, no tuya, y escribir más seguido rara vez ayuda." },
      { p: "¿Está bien escribir aunque no haya una vacante publicada?", r: "Sí, y en este sector funciona más de lo que parece, sobre todo en empresas pequeñas. El correo debe decir qué sabes hacer y qué problema podrías resolver, no solo pedir una oportunidad." },
      { p: "¿Debo adjuntar certificados en el primer correo?", r: "No. Adjunta solo la hoja de vida; los certificados se envían cuando los pidan. Un correo con varios archivos pesados es más fácil de ignorar." },
    ],
    enlaces: [['Ver las plantillas', '/empleo/plantillas-de-correo-para-recursos-humanos'], ['Crear la hoja de vida', '/herramientas/creador-de-hoja-de-vida'], ['Ver empleo', '/empleo']],
  },

  '/herramientas/banco-de-vacantes-farmaceuticas': {
    titulo: 'Cómo funciona el banco',
    parrafos: [
      'Las vacantes del sector circulan sobre todo por grupos de mensajería y por contactos, y se pierden en la conversación. Aquí se publican con la misma plantilla (cargo, empresa, ciudad, modalidad y contacto) para poder compararlas y encontrarlas después.',
      'Edvanta no intermedia la contratación, no cobra por postularte y no responde por los procesos de selección: cada oferta se postula directamente con quien la publicó. Si alguna te pide dinero para participar, desconfía.',
      "Compartir una vacante también sirve a quien la comparte. En un sector pequeño, quien hace circular oportunidades acaba siendo la persona a la que escriben cuando hay una, y eso vale más que cualquier postulación.",
    ],
    lista: [
      'Mira la fecha antes de escribir: una oferta vieja sigue circulando mucho tiempo.',
      'Puedes compartir una vacante que conozcas, aunque no sea de tu empresa.',
      'Prepara la hoja de vida para ese cargo antes de postularte.',
    ],
    preguntas: [
      { p: "¿Las vacantes son de Edvanta?", r: "No. Son ofertas de empresas e instituciones del sector, publicadas aquí para que se encuentren. Cada una se postula directamente con quien la publicó, y Edvanta no participa en la selección." },
      { p: "¿Cómo publico una vacante?", r: "Con el formulario del banco, usando la misma plantilla: cargo, empresa, ciudad, modalidad y contacto. No hace falta que sea de tu empresa; puedes compartir una que conozcas." },
      { p: "¿Qué hago si una oferta parece falsa?", r: "No envíes dinero ni documentos personales y verifica la empresa por su canal oficial. Ninguna selección seria cobra por participar, por un examen médico ni por una capacitación previa." },
    ],
    enlaces: [['Ver las ofertas', '/empleo/ofertas-para-quimicos-farmaceuticos'], ['Crear la hoja de vida', '/herramientas/creador-de-hoja-de-vida'], ['Ver empleo', '/empleo']],
  },

  '/herramientas/orientacion-vocacional': {
    titulo: 'Qué hace y qué no hace',
    parrafos: [
      'El recorrido te pregunta por tus intereses y por la forma de trabajo que te resulta cómoda, y sugiere las áreas farmacéuticas donde eso encaja mejor: laboratorio, procesos, regulación, pacientes o datos. Es un punto de partida para explorar, no un diagnóstico ni una prueba psicológica.',
      'Conviene tomarlo cuando ya sabes algo del sector y aún no sabes por dónde entrar. Después vale más leer la carrera sugerida y hablar con alguien que trabaje en ella que repetir el cuestionario.',
      "Si el resultado te sorprende, no lo descartes de inmediato: suele señalar áreas que casi nadie conoce al salir de la universidad, como validaciones, asuntos regulatorios o datos, simplemente porque no se ven en el pregrado. Lo útil es leer qué hace esa persona un martes cualquiera y comparar eso con lo que te gustaría estar haciendo.",
    ],
    lista: [
      'Responde por lo que te gusta hacer, no por lo que crees que paga mejor.',
      'Más de un área puede encajar: es normal y no es un error.',
      'Lee la carrera sugerida completa antes de decidir.',
    ],
    preguntas: [
      { p: "¿Guarda mis respuestas?", r: "El recorrido funciona en tu navegador y puedes repetirlo cuando quieras. No se publica nada ni se comparte con empresas." },
      { p: "¿Sirve si todavía estoy en la universidad?", r: "Sí, y es cuando más rinde: saber qué áreas te atraen ayuda a elegir electivas, tema de trabajo de grado y, sobre todo, dónde pedir las prácticas, que suelen marcar el primer empleo." },
    ],
    enlaces: [['Empezar la orientación', '/orientacion-vocacional'], ['Ver las carreras', '/carreras'], ['Ver las rutas', '/rutas']],
  },

  '/herramientas/guia-para-mejorar-linkedin': {
    titulo: 'Qué cambia en un perfil farmacéutico',
    parrafos: [
      'En LinkedIn, quien busca perfiles del sector escribe el nombre del área y de la competencia, no el del cargo que tu empresa usa internamente. Si tu titular dice solo «Químico Farmacéutico», tu perfil compite con todos; si dice el área y lo que haces, aparece ante quien busca eso.',
      'La guía trae prompts por sección (titular, «Acerca de», experiencia, publicaciones) para escribir con tus propias palabras sin quedarte en blanco, y seis pasos para ordenar el perfil.',
      "Publicar ayuda, pero menos de lo que se cree al principio: antes de publicar, conviene que el perfil diga con claridad qué haces. De nada sirve que alguien llegue a tu publicación si al entrar a tu perfil no entiende en qué área trabajas ni qué sabes hacer.",
    ],
    lista: [
      'El titular es la línea que más se lee: área, competencia y a quién ayudas.',
      '«Acerca de» en primera persona y en frases cortas.',
      'La experiencia se cuenta con resultados, no con el organigrama.',
      'Revisa lo que escribe la inteligencia artificial: tiene que sonar a ti y ser cierto.',
    ],
    preguntas: [
      { p: "¿Cada cuánto conviene publicar?", r: "No hay un número correcto. Es mejor una publicación al mes que diga algo útil de tu trabajo que cuatro genéricas. Lo que sí conviene es responder los comentarios: ahí ocurren las conversaciones que llevan a oportunidades." },
      { p: "¿Debo poner «en búsqueda de empleo»?", r: "Puedes activar el aviso para reclutadores, que es discreto, o ponerlo visible si tu situación lo permite. Lo segundo acelera contactos, pero lo ve tu empresa actual: es una decisión tuya, no una regla." },
    ],
    enlaces: [['Abrir la guía', '/linkedin-farmaceutico'], ['Ver las competencias', '/competencias'], ['Publicar mi perfil', '/herramientas/perfil-profesional-para-empresas']],
  },

  '/herramientas/practicas-farmaceuticas': {
    titulo: 'Cómo prepararte para las prácticas',
    parrafos: [
      'Las prácticas se consiguen con meses de anticipación y casi nunca con un solo correo. La guía ordena los pasos: elegir el área, revisar qué pide la universidad, preparar el perfil y la hoja de vida, escribir a las empresas y hacer seguimiento.',
      'El área que elijas pesa más de lo que parece, porque suele marcar la primera experiencia que aparece en tu hoja de vida. Vale la pena mirar las carreras antes de postularte a la primera que se abra.',
      "Si la universidad tiene convenios, revísalos primero: ahorran trámites y suelen tener cupos. Pero no te limites a esa lista; muchas empresas reciben practicantes sin convenio previo y lo gestionan cuando alguien se los propone bien.",
    ],
    lista: [
      'Empieza al menos un semestre antes.',
      'Escribe a varias empresas, no a una: la mayoría no responde.',
      'Pregunta qué harías en el día a día, no solo si hay cupo.',
      'Guarda lo que haces durante la práctica: es tu primera evidencia profesional.',
    ],
    preguntas: [
      { p: "¿Las prácticas son remuneradas?", r: "Depende de la modalidad y del acuerdo con la institución; en Colombia hay esquemas distintos y conviene preguntarlo desde el principio, junto con horario y duración. Es una pregunta normal y no resta puntos." },
      { p: "¿Qué área conviene elegir para las prácticas?", r: "Una en la que quieras seguir, porque esa experiencia abre la siguiente puerta. Si no lo tienes claro, calidad y producción dan una base que después sirve para moverse a regulatorio, validaciones o farmacovigilancia." },
    ],
    enlaces: [['Abrir la guía de prácticas', '/practicas-profesionales-farmaceuticas'], ['Ver las carreras', '/carreras'], ['Crear la hoja de vida', '/herramientas/creador-de-hoja-de-vida']],
  },

  '/herramientas/emprendimiento-farmaceutico': {
    titulo: 'Antes de montar el proyecto',
    parrafos: [
      'La mayoría de las ideas del sector fallan por el mismo motivo: se construye el producto antes de confirmar que alguien tiene el problema y está dispuesto a pagar por resolverlo. El canvas y las preguntas de validación de esta herramienta sirven para ordenar eso primero.',
      'Si tu idea toca medicamentos, servicios farmacéuticos o productos de salud, revisa desde el principio qué autorización exige en Colombia: esa respuesta cambia el proyecto entero y es más barata de averiguar al comienzo.',
      "Hay una diferencia importante entre un servicio profesional y un producto regulado. Asesorar, formar, acompañar procesos o escribir documentación técnica se puede empezar con poco. Fabricar, acondicionar, importar o vender un producto de salud exige autorizaciones y una inversión muy distinta: conviene saber en cuál de los dos caminos estás antes de hablar de dinero.",
    ],
    lista: [
      'Escribe el problema antes que la solución.',
      'Habla con cinco personas que lo tengan antes de construir nada.',
      'Averigua el marco regulatorio antes de invertir.',
      'Define qué sería una señal de que la idea no funciona.',
    ],
    preguntas: [
      { p: "¿Necesito una empresa constituida para empezar?", r: "Para prestar servicios profesionales puedes empezar como persona natural y formalizar después. Para cualquier actividad regulada de medicamentos o productos de salud, la figura y las autorizaciones son parte del requisito, no un trámite posterior." },
      { p: "¿Dónde consulto qué autorización necesita mi idea?", r: "En la normativa y los trámites del INVIMA y del Ministerio de Salud según el tipo de producto o servicio. En la ruta de asuntos regulatorios se explica cómo leer esos requisitos sin perderse." },
    ],
    enlaces: [['Abrir el recorrido', '/emprendimiento-farmaceutico'], ['Ver asuntos regulatorios', '/rutas/asuntos-regulatorios'], ['Ver los proyectos', '/proyectos']],
  },

  '/herramientas/perfil-profesional-para-empresas': {
    titulo: 'Qué ve una empresa en tu perfil',
    parrafos: [
      'El perfil es público y se clasifica por área, de modo que una empresa puede filtrar por lo que busca y escribirte. Lo que más pesa no es la lista de cursos, sino la evidencia: proyectos, artículos, certificados verificables y lo que hiciste en cada uno.',
      'Publicas solo lo que decidas publicar, y puedes cambiarlo o retirarlo cuando quieras. No se publican datos de contacto que no hayas puesto tú.',
      "Un perfil vacío perjudica más que no tenerlo. Si vas a publicarlo, dedica un rato a escribir dos o tres proyectos con qué hiciste, con qué herramienta y qué resultado tuvo. Esa es la parte que una empresa lee con atención, y la que hace que te escriban.",
    ],
    lista: [
      'Elige bien el área: es el filtro por el que te encuentran.',
      'Un proyecto bien explicado vale más que cinco mencionados.',
      'Enlaza los certificados verificables que tengas.',
      'Revisa el perfil cada tanto: lo viejo también se nota.',
    ],
    preguntas: [
      { p: "¿Quién puede ver mi perfil?", r: "Es público: lo puede ver cualquier persona con el enlace y las empresas que filtran por área. Publicas solo lo que decidas y puedes cambiarlo o retirarlo cuando quieras." },
      { p: "¿Me garantiza que una empresa me contacte?", r: "No. Es una vitrina, no una bolsa de empleo: aumenta las posibilidades de que te encuentren, sobre todo si tu perfil muestra trabajo concreto, pero no hay ninguna garantía de contacto ni de contratación." },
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
  const preguntas = (texto.preguntas || []).length
    ? `<h3>${esc(texto.tituloPreguntas || 'Preguntas frecuentes')}</h3>${texto.preguntas.map(({ p, r }) => `<h4>${esc(p)}</h4><p>${esc(r)}</p>`).join('')}` : '';
  const enlaces = (texto.enlaces || []).length
    ? `<ul>${texto.enlaces.map(([t, u]) => `<li><a href="${esc(u)}">${esc(t)}</a></li>`).join('')}</ul>` : '';
  return `<section><h2>${esc(texto.titulo)}</h2>${parrafos}${lista}${preguntas}${enlaces}</section>`;
}

/** Las preguntas de una portada como FAQPage, o null si no tiene. */
export function faqDeTextoDePortada(texto) {
  const preguntas = texto?.preguntas || [];
  if (!preguntas.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: preguntas.map(({ p, r }) => ({
      '@type': 'Question',
      name: p,
      acceptedAnswer: { '@type': 'Answer', text: r },
    })),
  };
}
