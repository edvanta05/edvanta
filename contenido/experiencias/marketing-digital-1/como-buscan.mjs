/**
 * Unidad 1, clase 1. Introducción al curso: cómo buscan información de salud
 * pacientes y profesionales.
 *
 * Artículos leídos en el texto completo de PMC: Arruda y otros, 2025, con su
 * figura 1; Kritz y otros, 2013, con su figura 1; Tan y Goonawardene, 2017.
 * Leídos en el resumen de PubMed: Lu y Schulz, 2024; Lee y otros, 2024.
 * Resolución 1896 de 2023, artículos 10, 20, 21, 22 y 25, leída completa en la
 * compilación jurídica del INVIMA.
 *
 * Ortiz y su gerente son ficticios.
 */
import { ARRUDA, RES1896, TAN, LU, KRITZ, LEEMM } from './fuentes.mjs';

export default {
  titulo: 'Introducción al curso: cómo buscan información de salud pacientes y profesionales',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Marketing Digital Farmacéutico. En esta primera clase vas a ver dónde buscan información de salud los pacientes y los profesionales, qué encuentran y qué hacen con ella. También vas a ver qué puede publicar en internet una empresa farmacéutica en Colombia. Con eso vas a poder decidir dónde y cómo estar presente sin romper la norma ni la confianza.',
  },
  objetivo: 'Al terminar vas a poder explicar cómo buscan información de salud pacientes y profesionales y qué permite la norma colombiana en cada canal digital.',
  gancho: {
    titulo: 'Queremos estar en internet',
    texto: 'Ortiz dirige el mercadeo de un laboratorio en Bogotá. Su gerente quiere lanzar en internet un nuevo antihipertensivo de venta con fórmula médica: una página con sus beneficios, anuncios en redes sociales y un chat para pacientes. Antes de aprobar el plan, Ortiz se hace tres preguntas. ¿Quién busca información sobre la hipertensión? ¿Dónde la busca? ¿Y qué puede encontrar de nosotros sin que rompamos la ley?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer mayor y su hija miran juntas una tableta en la mesa de un comedor, junto a un pastillero semanal y una libreta.',
      pie: 'Muchas decisiones de salud empiezan en una pantalla, en familia y antes de la consulta.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/fuentes-digitales-de-informacion-de-salud-de-pacientes.webp', ancho: 669, alto: 268,
      credito: { fuente: 'de Arruda RM, Ayoub IA, Nunes R, et al. Cad Saude Publica. 2025;41(7):e00153623, figura 1', url: 'https://doi.org/10.1590/0102-311XEN153623', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de barras con las fuentes digitales que usan los pacientes. Google supera el 90 %, las redes sociales rondan el 64 %, WhatsApp el 27 %, foros y blogs el 23 % y otras el 11 %.',
      pie: 'En un hospital de São Paulo, casi todos los pacientes que buscaban información de salud usaban Google. Dos de cada tres usaban también redes sociales [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/recursos-en-linea-que-usan-los-medicos-en-europa.webp', ancho: 662, alto: 363,
      credito: { fuente: 'Kritz M, Gschwandtner M, Stefanov V, et al. J Med Internet Res. 2013;15(6):e122, figura 1', url: 'https://doi.org/10.2196/jmir.2436', licencia: 'CC BY 2.0' },
      alt: 'Gráfico de barras agrupadas con los recursos en línea que usan cuatro grupos de médicos europeos. Los buscadores generales encabezan en todos los grupos y los sitios de empresas farmacéuticas quedan cerca del 10 %.',
      pie: 'Médicos en formación, generales, especialistas y profesores de Europa. Todos usan sobre todo buscadores generales. Los sitios de las empresas farmacéuticas quedan entre los menos usados [5].',
    },
  ],
  activacion: [
    { pregunta: 'Cuando tienes un síntoma, ¿qué haces primero: llamar al médico o buscar en internet?', respuesta: 'La mayoría busca primero. En un estudio en Brasil, el 85,6 % de los pacientes con internet buscaba información de salud.' },
    { pregunta: '¿Crees que un médico consulta Google durante su trabajo?', respuesta: 'Sí. Los buscadores generales son el recurso en línea más usado por los médicos de todos los grupos estudiados en Europa.' },
  ],
  objetivos: [
    'Describir cómo buscan información de salud los pacientes y qué hacen con ella.',
    'Describir cómo buscan información los profesionales y qué barreras encuentran.',
    'Explicar qué puede publicar en internet una empresa farmacéutica según la condición de venta.',
    'Identificar oportunidades de comunicación digital responsable.',
  ],
  conceptos: [
    { icono: 'Search', termino: 'Búsqueda de información de salud en internet', definicion: 'Uso de buscadores, redes sociales, mensajería o foros para informarse sobre síntomas, enfermedades y tratamientos [1].' },
    { icono: 'Globe', termino: 'Publicidad digital', definicion: 'Comunicación en medios digitales que busca promover la comercialización de medicamentos influyendo en las decisiones de consumo [2].' },
    { icono: 'FileText', termino: 'Información no publicitaria', definicion: 'Programas de apoyo a pacientes y campañas educativas del titular del registro, sin mensajes promocionales [2].' },
    { icono: 'Lock', termino: 'Plataforma de acceso restringido', definicion: 'Plataforma digital que identifica de forma inequívoca al profesional con usuario, contraseña y validación del anunciante [2].' },
  ],
  mapa: {
    centro: 'Cómo se busca salud en internet',
    ramas: [
      { titulo: 'Pacientes', icono: 'Users', nodos: ['Google primero', 'Redes y mensajería', 'Escepticismo'] },
      { titulo: 'En la consulta', icono: 'Activity', nodos: ['Pocos lo cuentan', 'Médicos preocupados', 'Enfoque participativo'] },
      { titulo: 'Profesionales', icono: 'GraduationCap', nodos: ['Buscadores generales', 'Guías y bases de datos', 'Falta de tiempo'] },
      { titulo: 'La norma', icono: 'Scale', nodos: ['Fórmula médica solo a profesionales', 'Información sin promoción', 'Venta en línea limitada'] },
      { titulo: 'La oportunidad', icono: 'Lightbulb', nodos: ['Fuentes confiables', 'Educación sin marca', 'Apoyo al médico'] },
    ],
  },
  secciones: [
    {
      titulo: 'El paciente empieza por Google',
      parrafos: [
        'Un estudio en un hospital terciario de São Paulo encuestó a 200 pacientes y 92 médicos [1]. El 87 % de los pacientes usaba internet. De ellos, el 85,6 % buscaba información de salud [1].',
        'La puerta de entrada fue Google, usado por el 93 % de quienes buscaban [1]. Uno de cada cinco usuarios de Google se quedaba solo con el primer enlace [1]. Las redes sociales, como Facebook e Instagram, eran usadas por el 64 %. La mensajería, como WhatsApp, por el 27 % [1].',
        'Buscaban más las mujeres y quienes tenían más años de estudio [1]. Y algo importante: los pacientes buscaban, pero desconfiaban de lo que encontraban [1]. Querían información confiable y participar más en las decisiones sobre su salud [1].',
        'Era una población con muchas necesidades de salud. El 72,5 % tomaba medicamentos de uso continuo y el 81 % se atendía solo en el sistema público [1]. Los autores advierten un límite: el acceso a internet de sus pacientes era mayor que el de los grupos más pobres del país [1]. En otros contextos, la búsqueda puede ser menor o hacerse más por el teléfono y la mensajería.',
      ],
    },
    {
      titulo: 'Cuando el paciente llega a la consulta',
      parrafos: [
        'Solo el 47 % de quienes buscaban le había preguntado a su médico por lo que encontró en internet [1]. Los pacientes con enfermedades crónicas lo comentaban más que los demás [1].',
        'Los médicos del mismo hospital tenían una visión dividida. Reconocían beneficios, pero el 84,8 % creía que la búsqueda causa miedo y preocupación innecesarios. El 83,7 % opinaba que la información en línea no es precisa ni confiable [1]. Entre los beneficios, veían que la búsqueda ayuda a evitar diagnósticos y tratamientos tardíos y a que el paciente entienda mejor su condición [1].',
        'Una revisión sistemática de 18 estudios encontró que buscar en internet puede mejorar la relación con el médico. Depende de que el paciente lo converse con él y de la relación que ya tenían [3]. Entre lo que anima a contarlo está que el médico pregunte o que un anuncio invite a hablar con él [3]. La barrera más común fue el temor a la reacción del médico: muchos pacientes callan para no parecer que desafían su opinión [3].',
        'Otra revisión, de 22 estudios, describió dos estilos de médico. El participativo guía al paciente para usar internet junto con su criterio profesional. El defensivo intenta desanimarlo de buscar [4]. Muchos médicos dicen no conocer sitios confiables para recomendar a sus pacientes [4]. También mencionan la presión del tiempo y la falta de formación para atender a pacientes que llegan informados por internet [4].',
      ],
    },
    {
      titulo: 'Cómo buscan los profesionales',
      parrafos: [
        'Un estudio con 500 médicos europeos midió qué recursos en línea usaban. Todos los grupos usaban con frecuencia buscadores generales [5]. La principal barrera fue el acceso restringido a información de buena calidad [5].',
        'Las diferencias entre grupos son útiles para quien comunica. El 56 % de los médicos en formación usaba Wikipedia [5]. Los especialistas usaban bases de datos de investigación mucho más que los médicos generales: 68 % frente a 27 % [5].',
        'Los médicos generales mencionaban más la falta de tiempo como barrera, 59 % frente a 43 % de los especialistas [5]. También consultaban más sitios de salud para el público general y comunidades en línea de médicos [5]. Y limitaban más sus búsquedas por idioma, 48 % frente a 35 % [5]. Para un país hispanohablante, ese dato importa: contenido confiable en español es contenido que se usa.',
        'El estudio tiene sus límites. Se envió a unos quince mil médicos y se analizaron 500 respuestas, la mayoría de Austria y Suiza [5]. Los resultados muestran tendencias, no una medida exacta de lo que pasa en Colombia.',
        'En Singapur, la mayoría de los médicos y enfermeras de atención primaria buscaba información a diario, en el momento de atender [6]. Preferían guías de práctica clínica y recursos basados en evidencia, y también preguntaban a sus colegas. Usaban cada vez más el teléfono para buscar en Google o en aplicaciones clínicas [6]. Lo que más facilitaba la búsqueda era la comodidad, el acceso fácil y la confianza en la fuente [6]. Lo que más buscaban eran las condiciones menos comunes. Las barreras fueron la falta de tiempo y el acceso limitado a bases de literatura médica [6]. Las guías de práctica se consultaban sobre todo cuando se actualizaban, o se aplicaban de memoria [6].',
      ],
    },
    {
      titulo: 'Lo que la norma permite en cada canal',
      parrafos: [
        'La Resolución 1896 de 2023 regula la publicidad, la información y la venta de medicamentos en sitios web, plataformas digitales y demás medios [2]. Su regla de base es la condición de venta.',
        'La publicidad de un medicamento con fórmula médica solo puede dirigirse a profesionales facultados para prescribir [2]. En digital hay dos vías: el correo o mensaje individual y las plataformas que identifiquen de forma inequívoca al profesional con usuario, contraseña y validación [2]. Un anuncio abierto en redes sociales no cumple esa condición.',
        'La empresa sí puede ofrecer información no publicitaria: programas de apoyo a pacientes y campañas educativas [2]. Debe tener fines como el uso racional o la adherencia, y no puede incluir mensajes promocionales [2]. El sitio web para esa información, con dominio com.co, se informa antes al INVIMA [2].',
        'La venta en línea de medicamentos con fórmula médica también tiene límites. La droguería solo puede mostrar una foto de la cara principal del producto, y solo cuando el paciente la busca de forma activa. No puede organizar la página con pestañas de indicaciones o beneficios [2]. Debe indicar el número de registro sanitario [2]. Y el sitio del vendedor debe tener sus datos de contacto y un enlace a la entidad territorial de salud que lo vigila [2].',
        'Para los profesionales, la información no publicitaria de un medicamento con fórmula debe ser completa. Debe incluir indicaciones, contraindicaciones, efectos colaterales, precauciones y advertencias, sin omitir ninguna que figure en la literatura científica [2].',
      ],
    },
    {
      titulo: 'El vacío que puede llenar una comunicación responsable',
      parrafos: [
        'Junta lo que viste. El paciente busca mucho, desconfía de lo que encuentra y quiere fuentes confiables [1]. El médico necesita sitios fiables para recomendar y no siempre los conoce [4]. Y el profesional busca en el momento de atender, con poco tiempo y desde el teléfono [6]. Además, los pacientes con enfermedades crónicas son los que más conversan con su médico lo que encuentran [1]. Son también el público natural de los programas de apoyo a pacientes que la norma permite [2].',
        'Ahí hay un espacio legítimo para el marketing farmacéutico. No se llena con anuncios de marca para el público, que la norma no permite para medicamentos con fórmula. Se llena con información educativa útil, verificable y sin promoción, y con canales profesionales bien diseñados [2].',
        'El curso tiene cuatro unidades. Esta primera continúa con la calidad de la información y la desinformación, y con la protección de datos de salud. La segunda trata los contenidos, el posicionamiento en buscadores y el lenguaje claro. La tercera, las redes sociales, los influenciadores y las comunidades de pacientes. La cuarta, la inteligencia artificial, la medición y un plan digital completo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Lo que piensan los médicos sobre la búsqueda de sus pacientes',
      alt: 'Cinco barras con el porcentaje de 92 médicos de un hospital de Brasil que están de acuerdo con cada afirmación. Causa miedo innecesario 84,8 %; no es confiable 83,7 %; los pacientes no pueden juzgarla 80,4 %; reduce la eficiencia de la consulta 63 %; empeora la adherencia 45,7 %.',
      eje: 'Porcentaje de médicos de acuerdo',
      barras: [
        { etiqueta: 'Causa miedo y preocupación innecesarios', valor: 84.8, rotulo: '84,8 %', tono: 'alerta' },
        { etiqueta: 'La información en línea no es confiable', valor: 83.7, rotulo: '83,7 %', tono: 'alerta' },
        { etiqueta: 'El paciente no puede juzgar su relevancia', valor: 80.4, rotulo: '80,4 %', tono: 'alerta' },
        { etiqueta: 'Reduce la eficiencia de la consulta', valor: 63, rotulo: '63 %', tono: 'normal' },
        { etiqueta: 'Empeora la adherencia al tratamiento', valor: 45.7, rotulo: '45,7 %', tono: 'normal' },
      ],
      nota: 'Muestra de conveniencia de médicos de un hospital terciario de São Paulo.',
      fuente: 'Arruda y otros, 2025 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Qué permite la Resolución 1896 en digital',
      alt: 'Tabla con tres actividades digitales, a quién pueden dirigirse y la condición principal de cada una.',
      columnas: ['Actividad', 'A quién', 'Condición principal'],
      filas: [
        ['Publicidad de medicamentos con fórmula', 'Solo profesionales que prescriben', 'Correo individual o plataforma con usuario y validación [2]'],
        ['Información no publicitaria', 'Pacientes, cuidadores y profesionales', 'Sin mensajes promocionales, en sitio com.co informado al INVIMA [2]'],
        ['Venta en línea con fórmula', 'Pacientes con prescripción', 'Solo foto de la cara principal y solo tras búsqueda activa [2]'],
      ],
      fuente: 'Resolución 1896 de 2023, artículos 10, 20, 22 y 25.',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: '¿Puedo publicar esto en internet?',
      alt: 'Flujo de dos preguntas: qué condición de venta tiene el producto y si la pieza es publicidad o información no publicitaria.',
      preguntas: [
        {
          pregunta: '¿Qué condición de venta tiene el producto?',
          respuestas: [
            { cuando: 'Venta con fórmula médica', hacer: 'Publicidad solo a profesionales, por canales que los identifiquen [2].', tono: 'alerta', sigue: true },
            { cuando: 'Venta libre', hacer: 'Puede haber publicidad al público, con sus reglas y leyendas.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿La pieza busca vender o educar?',
          respuestas: [
            { cuando: 'Busca influir en la compra', hacer: 'Es publicidad y sigue las reglas del capítulo de publicidad.', tono: 'alerta' },
            { cuando: 'Busca uso racional o adherencia', hacer: 'Es información no publicitaria: sin promoción y en el sitio informado al INVIMA [2].', tono: 'bien' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'La oportunidad está en la confianza',
      texto: 'Pacientes y médicos buscan fuentes confiables y no siempre las encuentran. Una empresa que ofrece información útil y verificable gana un lugar que ningún anuncio compra.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'En el estudio de São Paulo, ¿qué hacía uno de cada cinco usuarios de Google?',
      opciones: [
        { texto: 'Se quedaba solo con el primer enlace de la búsqueda.', correcta: true, retro: 'Correcto. Por eso la calidad de los primeros resultados importa tanto.' },
        { texto: 'Comparaba al menos cinco sitios antes de decidir.', correcta: false, retro: 'El estudio encontró lo contrario: muchos se quedan con el primer resultado.' },
        { texto: 'Consultaba solo páginas de las empresas farmacéuticas.', correcta: false, retro: 'El estudio no reporta eso. Google y las redes sociales fueron las fuentes principales.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Qué barrera mencionaron más los médicos generales que los especialistas en Europa?',
      opciones: [
        { texto: 'La falta de tiempo para buscar información.', correcta: true, retro: 'Exacto. El 59 % de los generales frente al 43 % de los especialistas.' },
        { texto: 'La falta de un teléfono inteligente en el consultorio.', correcta: false, retro: 'El estudio no midió eso. La barrera principal de todos fue el acceso a información de calidad.' },
        { texto: 'El exceso de información en las bases de datos.', correcta: false, retro: 'Los generales usaban menos las bases de datos de investigación, no más.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Por qué un anuncio abierto en redes sociales no sirve para un medicamento con fórmula médica?',
      opciones: [
        { texto: 'Porque esa publicidad solo puede llegar a profesionales identificados.', correcta: true, retro: 'Correcto. La norma exige canales que identifiquen al profesional que prescribe.' },
        { texto: 'Porque la norma prohíbe cualquier contenido sobre salud en redes.', correcta: false, retro: 'No. Hay información no publicitaria y publicidad de venta libre que sí pueden estar en digital.' },
        { texto: 'Porque solo se permite publicidad impresa de esos medicamentos.', correcta: false, retro: 'También se permiten el correo individual y las plataformas con acceso restringido.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa la norma antes de publicar', texto: 'Pon a prueba lo que sabes de regulación farmacéutica en Colombia antes de diseñar tu presencia digital.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
    { titulo: 'Haz la búsqueda que haría un paciente', texto: 'Busca «levotiroxina» en Google. Mira los cinco primeros resultados y compáralos con nuestra ficha: quién los escribe, qué fuentes citan y qué omiten.', boton: 'Ver levotiroxina', ruta: '/vademecum/levotiroxina' },
  ],
  ejemploResuelto: {
    titulo: 'Ortiz rehace el plan digital',
    enunciado: 'Ortiz revisa el plan de su gerente para el antihipertensivo con fórmula médica y lo rehace con lo que sabe.',
    pasos: [
      { titulo: 'Separar las audiencias', accion: 'Lleva la información de marca a una plataforma para profesionales con usuario y validación.', porque: 'La publicidad con fórmula médica solo se dirige a quienes prescriben, por canales que los identifiquen [2].' },
      { titulo: 'Educar sin vender', accion: 'Crea para pacientes una sección educativa sobre hipertensión y adherencia, sin marca ni beneficios del producto.', porque: 'La información no publicitaria busca el uso racional y la adherencia, sin mensajes promocionales [2].' },
      { titulo: 'Informar el sitio', accion: 'Registra ante el INVIMA el sitio com.co donde publicará esa información.', porque: 'La norma pide informar antes el sitio para el control posterior [2].' },
      { titulo: 'Ayudar al médico', accion: 'Ofrece a los médicos una lista de fuentes confiables para recomendar a sus pacientes.', porque: 'Muchos médicos dicen no conocer sitios confiables para recomendar [4].' },
    ],
    conclusion: 'El plan ya no tiene anuncios abiertos ni chat de ventas. Tiene un canal profesional, educación útil para pacientes y un servicio para el médico.',
  },
  practica: {
    titulo: 'La propuesta para Instagram',
    objetivo: [3, 4],
    enunciado: 'El gerente insiste: quiere una campaña en Instagram que muestre a una persona feliz con la marca del antihipertensivo y el texto «Controla tu presión con nuestra marca».',
    preguntas: [
      '¿Se puede publicar esa campaña?',
      '¿Qué tipo de contenido sí podría publicar la empresa para pacientes?',
      '¿Cómo llegaría la información de marca a los médicos?',
    ],
    pistas: [
      'Revisa la condición de venta del producto.',
      'Piensa en la información no publicitaria.',
      'Recuerda las dos vías digitales para profesionales.',
    ],
    solucion: [
      'No. Es publicidad de un medicamento con fórmula médica dirigida al público, y esa publicidad solo puede llegar a quienes prescriben [2].',
      'Una campaña educativa sobre hipertensión y adherencia, sin marca y sin mensajes promocionales [2].',
      'Por correo individual o por una plataforma con usuario, contraseña y validación del profesional [2].',
    ],
  },
  caso: {
    titulo: 'La médica que no sabe qué recomendar',
    objetivo: [1, 4],
    contexto: 'Una médica le cuenta al equipo de Ortiz que sus pacientes llegan asustados por lo que leen en internet. Ella no sabe qué sitios recomendarles.',
    pregunta: '¿Qué debería ofrecer el laboratorio?',
    opciones: [
      { texto: 'El enlace a la página de la marca, con sus beneficios destacados.', correcta: false, retro: 'Sería publicidad de un medicamento con fórmula dirigida a pacientes.' },
      { texto: 'Fuentes confiables y material educativo sin promoción.', correcta: true, retro: 'Correcto. Responde a una necesidad real del médico y respeta la norma.' },
      { texto: 'Un mensaje para que pida a sus pacientes no buscar en internet.', correcta: false, retro: 'El enfoque defensivo no resuelve la búsqueda, que seguirá ocurriendo.' },
    ],
  },
  errores: [
    { error: 'Creer que los pacientes no buscan información antes de la consulta.', correccion: 'En el estudio de Brasil, el 85,6 % de los pacientes con internet buscaba información de salud [1].' },
    { error: 'Publicar en redes abiertas la marca de un medicamento con fórmula médica.', correccion: 'Esa publicidad solo puede dirigirse a profesionales que prescriben [2].' },
    { error: 'Mezclar información educativa con mensajes de venta.', correccion: 'La información no publicitaria no puede incluir mensajes promocionales [2].' },
    { error: 'Suponer que los médicos usan sobre todo los sitios de las empresas.', correccion: 'Los médicos usan sobre todo buscadores generales y fuentes basadas en evidencia [5,6].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué porcentaje de quienes buscaban información usaba Google en el estudio de São Paulo?', respuesta: 'El 93 %.' },
    { objetivo: 1, pregunta: '¿Qué porcentaje de quienes buscaban le había preguntado a su médico por lo encontrado?', respuesta: 'El 47 %.' },
    { objetivo: 2, pregunta: '¿Cuál fue la barrera principal de los médicos europeos para encontrar información en línea?', respuesta: 'El acceso restringido a información de buena calidad.' },
    { objetivo: 2, pregunta: '¿Qué facilitaba la búsqueda de información de los clínicos de Singapur?', respuesta: 'La comodidad, el acceso fácil y la confianza en la fuente.' },
    { objetivo: 3, pregunta: '¿Por qué dos vías digitales puede llegar la publicidad de medicamentos con fórmula?', respuesta: 'Por correo o mensaje individual y por plataformas con usuario, contraseña y validación.' },
    { objetivo: 4, pregunta: '¿Qué necesidad de los médicos describe la revisión de Lu y Schulz?', respuesta: 'Conocer sitios confiables para recomendar a sus pacientes.' },
  ],
  resumen: [
    'El paciente busca primero en Google y en redes, pero desconfía de lo que encuentra [1].',
    'Buscar en internet puede mejorar la relación con el médico si el paciente lo conversa con él [3].',
    'Los profesionales usan buscadores y fuentes de evidencia, con poco tiempo y desde el teléfono [5,6].',
    'En Colombia, la publicidad con fórmula médica solo llega a profesionales identificados y la información educativa va sin promoción [2].',
  ],
  referencias: [ARRUDA, RES1896, TAN, LU, KRITZ, LEEMM],
  keywords: ['marketing digital farmacéutico', 'búsqueda de información de salud', 'Dr. Google', 'Resolución 1896 de 2023', 'información no publicitaria', 'publicidad digital de medicamentos'],
};
