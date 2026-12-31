/**
 * ============================================================
 *  BLOG «MEJORES CURSOS» — recomendaciones de cursos (12-nov-2026)
 *
 *  Guías de recomendación que posicionan los cursos de Edvanta, Edutin
 *  Academy y Coursera del catálogo, escritas a partir de lo que Search
 *  Console ya mostraba: «curso de seguridad y salud en el trabajo»
 *  (posición 56-70), «carrera de farmacia» (91-100), «power bi para qué
 *  sirve» (97), «curso diabetes» (68) y «diplomado en telemedicina» (58).
 *
 *  Reglas:
 *  - solo se recomiendan cursos que existen en el catálogo (sus fichas
 *    /curso-de-… están en el sitemap), con lo que dice la base: plataforma,
 *    nivel, idioma y modelo de acceso;
 *  - las normas citadas se verificaron en la fuente oficial el 12-nov-2026
 *    (Ley 212 de 1995, Resolución 4927 de 2016, Resolución 1644 de 2026);
 *  - cada .md termina en «## Preguntas frecuentes» (FAQPage) y fuentes.
 *
 *  El texto vive en /public/articulos/articulos_edvanta/mejores-cursos.
 * ============================================================
 */
const BASE = '/articulos/articulos_edvanta/mejores-cursos';
const FECHA = '2026-11-12';
export const CATEGORIA_MEJORES_CURSOS = 'Mejores cursos';

const post = ({ slug, title, seoTitle, description, readingTime, image, imageAlt, keywords }) => ({
  slug,
  marca: 'edvanta',
  category: CATEGORIA_MEJORES_CURSOS,
  title,
  seoTitle,
  description,
  seoDescription: description,
  readingTime,
  date: FECHA,
  updated: FECHA,
  autor: 'Equipo editorial de Edvanta',
  publico: 'profesionales',
  image,
  imageAlt,
  mdPath: `${BASE}/${slug}.md`,
  keywords,
});

export const BLOG_MEJORES_CURSOS = [
  post({
    slug: 'mejores-cursos-de-coursera-para-quimicos-farmaceuticos',
    title: 'Los mejores cursos de Coursera para químicos farmacéuticos',
    seoTitle: 'Cursos de Coursera para químicos farmacéuticos: cuál elegir',
    description: 'Compara los cursos de Coursera para farmacia hospitalaria, industria, antibióticos y datos: idioma, nivel, duración real y cuáles no son lo que parecen.',
    readingTime: '7 min',
    image: '/img/escuelas/salud.webp',
    imageAlt: 'Químico farmacéutico estudiando un curso en línea',
    keywords: ['cursos de coursera para farmacia', 'coursera farmacia', 'mejores cursos de coursera para químicos farmacéuticos', 'coursera farmacología', 'coursera farmacovigilancia', 'cursos de coursera en salud', 'coursera ensayos clínicos', 'coursera power bi'],
  }),
  post({
    slug: 'cursos-de-edutin-academy-para-salud-y-farmacia',
    title: 'Cursos de Edutin Academy para salud y farmacia: cuáles valen la pena',
    seoTitle: 'Cursos de Edutin para salud y farmacia: cuáles elegir',
    description: 'Cursos de Edutin para salud, calidad, ISO 9001, Excel y SST: contenido comprobado, qué se paga, qué vale el certificado y cuáles evitar por ahora.',
    readingTime: '6 min',
    image: '/img/publicos/profesionales.webp',
    imageAlt: 'Profesionales de la salud revisando un curso en una tableta',
    keywords: ['edutin academy', 'cursos de edutin', 'edutin cursos gratis', 'edutin certificado', 'cursos de edutin para salud', 'edutin farmacia', 'edutin gestión de calidad', 'edutin power bi'],
  }),
  post({
    slug: 'cursos-gratis-con-certificado-para-quimicos-farmaceuticos',
    title: 'Cursos gratis con certificado para químicos farmacéuticos en Colombia',
    seoTitle: 'Cursos gratis con certificado para químicos farmacéuticos',
    description: 'Cursos gratis con certificado para químicos farmacéuticos: siete de la OPS sin costo, SENA y SG-SST. Aprende cuáles cobran el certificado y cómo elegir.',
    readingTime: '7 min',
    image: '/img/escuelas/calidad.webp',
    imageAlt: 'Estudiantes de Química Farmacéutica en un laboratorio',
    keywords: ['cursos gratis con certificado para químicos farmacéuticos', 'cursos gratis con certificado farmacia', 'cursos virtuales gratis con certificado salud', 'cursos gratis para regentes de farmacia', 'cursos gratis BPM con certificado', 'cursos gratis farmacia Colombia'],
  }),
  post({
    slug: 'cursos-de-seguridad-y-salud-en-el-trabajo-sst-gratis',
    title: 'Cursos de seguridad y salud en el trabajo (SST) gratis: curso de 50 horas y complementos',
    seoTitle: 'Curso de 50 horas SG-SST gratis y otros cursos de SST',
    description: 'Curso de 50 horas del SG-SST gratis: quién lo ofrece, qué te permite hacer, cómo se renueva cada tres años y qué cursos de SST lo complementan.',
    readingTime: '7 min',
    image: '/img/escuelas/regulatorios.webp',
    imageAlt: 'Profesional revisando la matriz de peligros de un laboratorio',
    keywords: ['curso de seguridad y salud en el trabajo', 'curso sst gratis', 'curso de 50 horas sst', 'curso de 50 horas sg-sst gratis', 'actualización 20 horas sst', 'cursos de seguridad y salud en el trabajo gratis', 'curso prevención de riesgos laborales'],
  }),
  post({
    slug: 'carrera-de-quimica-farmaceutica-en-colombia',
    title: 'Carrera de Química Farmacéutica en Colombia: qué se estudia, dónde y en qué se trabaja',
    seoTitle: 'Química Farmacéutica en Colombia: carrera, dónde y duración',
    description: 'Carrera de Química Farmacéutica en Colombia: 16 universidades con código SNIES, cuántos semestres dura, qué se necesita para ejercer y en qué se trabaja.',
    readingTime: '8 min',
    image: '/img/escuelas/salud.webp',
    imageAlt: 'Estudiantes de Química Farmacéutica en clase',
    keywords: ['carrera de química farmacéutica', 'carrera de farmacia', 'química farmacéutica en Colombia', 'qué hace un químico farmacéutico', 'dónde estudiar química farmacéutica', 'diferencia entre químico farmacéutico y regente', 'ley 212 de 1995'],
  }),
  post({
    slug: 'power-bi-para-que-sirve-en-salud-y-farmacia',
    title: '¿Para qué sirve Power BI? Usos en salud y farmacia, y cursos para aprender desde cero',
    seoTitle: 'Para qué sirve Power BI en salud y farmacia, y qué curso ver',
    description: 'Qué es Power BI, para qué sirve en farmacia y salud, qué es gratis y qué no, un proyecto para practicar y los cursos en español para empezar desde cero.',
    readingTime: '7 min',
    image: '/img/clinico-digital.jpg',
    imageAlt: 'Tablero de indicadores en la pantalla de un portátil',
    keywords: ['para qué sirve power bi', 'power bi para qué sirve', 'power bi desde cero', 'curso de power bi gratis', 'power bi en salud', 'power bi farmacia', 'power bi es gratis'],
  }),
  post({
    slug: 'cursos-de-diabetes-para-profesionales-de-la-salud',
    title: 'Cursos de diabetes para profesionales de la salud: online y con certificado',
    seoTitle: 'Cursos de diabetes para profesionales de la salud',
    description: 'Compara cursos de diabetes para químicos farmacéuticos, regentes y enfermería: contenido, precio, certificado y los medicamentos que debes dominar.',
    readingTime: '7 min',
    image: '/img/escuelas/salud.webp',
    imageAlt: 'Profesional de la salud revisando el tratamiento de un paciente',
    keywords: ['curso diabetes', 'curso de diabetes gratis', 'curso de diabetes para profesionales de la salud', 'curso farmacoterapia diabetes', 'curso de diabetes con certificado', 'curso de diabetes online'],
  }),
  post({
    slug: 'cursos-de-telemedicina-y-telesalud',
    title: 'Cursos de telemedicina y telesalud en Colombia: qué cambió en 2026 y dónde formarte',
    seoTitle: 'Cursos de telemedicina y telesalud en Colombia: qué elegir',
    description: 'Cursos de telemedicina y telesalud para Colombia: qué exige la Resolución 1644 de 2026, qué se puede formular a distancia y cuál curso tomar primero.',
    readingTime: '7 min',
    image: '/img/clinico-digital.jpg',
    imageAlt: 'Profesional de la salud en una teleconsulta',
    keywords: ['curso de telemedicina', 'diplomado en telemedicina', 'curso de telesalud', 'resolución 1644 de 2026', 'telemedicina en Colombia', 'categorías de telemedicina'],
  }),

  // ── Lote 2 (12-nov-2026): con enlaces de afiliado directos de Karla
  // (Udemy, Coursera por Impact y Edutin), que el artículo marca como
  // rel="sponsored" (src/lib/articulos/markdown.js).
  post({
    slug: 'cursos-de-inteligencia-artificial-para-profesionales-de-la-salud',
    title: 'Cursos de inteligencia artificial para profesionales de la salud y la farmacia',
    seoTitle: 'Cursos de inteligencia artificial para la salud y farmacia',
    description: 'Cursos de inteligencia artificial en español para salud y farmacia: cuáles son gratis, qué errores comete la IA y qué exige Colombia desde julio de 2026.',
    readingTime: '7 min',
    image: '/img/clinico-digital.jpg',
    imageAlt: 'Profesional de la salud trabajando con un asistente de inteligencia artificial',
    keywords: ['curso de inteligencia artificial para profesionales de la salud', 'curso de ia para farmacia', 'curso de claude en español', 'curso de chatgpt para salud', 'inteligencia artificial en farmacia', 'curso de ia gratis'],
  }),
  post({
    slug: 'cursos-para-regentes-y-auxiliares-de-farmacia',
    title: 'Cursos para regentes y auxiliares de farmacia: en vivo, online y con certificado',
    seoTitle: 'Cursos para regentes y auxiliares de farmacia',
    description: 'Qué exige la norma para ser auxiliar o regente de farmacia en Colombia y qué cursos cortos, en vivo o virtuales, sirven para seguir capacitándote.',
    readingTime: '7 min',
    image: '/img/publicos/profesionales.webp',
    imageAlt: 'Auxiliar de farmacia orientando a un paciente en el mostrador',
    keywords: ['cursos para auxiliares de farmacia', 'cursos para regentes de farmacia', 'curso auxiliar de farmacia gratis', 'curso de regencia de farmacia', 'curso de dispensación de medicamentos', 'cursos de farmacia con certificado'],
  }),
  post({
    slug: 'cursos-de-antibioticos-y-resistencia-antimicrobiana',
    title: 'Cursos de antibióticos y resistencia antimicrobiana para profesionales de la salud',
    seoTitle: 'Cursos de antibióticos y resistencia antimicrobiana',
    description: 'Cinco cursos sobre antibióticos y PROA comparados por idioma, nivel y cargo, con lo que exige la Resolución 2471 y lo que muestra la evidencia.',
    readingTime: '6 min',
    image: '/img/escuelas/salud.webp',
    imageAlt: 'Químico farmacéutico revisando la prescripción de un antibiótico',
    keywords: ['curso de antibióticos', 'curso uso prudente de antibióticos', 'curso de resistencia antimicrobiana', 'curso antimicrobial stewardship', 'curso proa', 'antibióticos coursera'],
  }),
  post({
    slug: 'cursos-de-ensayos-clinicos-y-buenas-practicas-clinicas',
    title: 'Cursos de ensayos clínicos y buenas prácticas clínicas (BPC): guía 2026',
    seoTitle: 'Cursos de ensayos clínicos y buenas prácticas clínicas (BPC)',
    description: 'Compara cursos de buenas prácticas clínicas y ensayos clínicos: idioma, nivel, duración, ICH E6(R3), normas de Colombia y cuál tomar según el cargo.',
    readingTime: '7 min',
    image: '/img/escuelas/regulatorios.webp',
    imageAlt: 'Equipo de investigación clínica revisando un protocolo',
    keywords: ['curso de buenas prácticas clínicas', 'curso de ensayos clínicos', 'curso gcp', 'ich e6 r3', 'curso de investigación clínica', 'resolución 2378 de 2008'],
  }),
  post({
    slug: 'cursos-de-ingles-para-profesionales-de-la-salud',
    title: 'Cursos de inglés para profesionales de la salud y químicos farmacéuticos',
    seoTitle: 'Cursos de inglés para profesionales de la salud',
    description: 'Qué nivel de inglés necesitas en farmacia, cursos A1 y de farmacia en inglés comprobados, vocabulario técnico y una rutina diaria de 20 minutos.',
    readingTime: '6 min',
    image: '/img/publicos/profesionales.webp',
    imageAlt: 'Profesional de la salud estudiando inglés técnico',
    keywords: ['curso de inglés para profesionales de la salud', 'inglés para químicos farmacéuticos', 'curso de inglés gratis con certificado', 'inglés técnico farmacéutico', 'curso de inglés b1', 'edutin inglés'],
  }),
  post({
    slug: 'cursos-de-farmacologia-gratis',
    title: 'Cursos de farmacología online para profesionales de la salud: opciones gratis y con certificado',
    seoTitle: 'Cursos de farmacología gratis y con certificado',
    description: 'Cursos de farmacología por sistema en Edvanta, Edutin y Coursera: qué es gratis, qué se paga, cuáles dan certificado y cómo estudiar sin olvidar.',
    readingTime: '7 min',
    image: '/img/escuelas/salud.webp',
    imageAlt: 'Estudiante de farmacia repasando farmacología',
    keywords: ['cursos de farmacología gratis', 'curso de farmacología online', 'curso de farmacología con certificado', 'curso de farmacocinética', 'farmacología clínica curso', 'curso de farmacología para enfermería'],
  }),

  // ── Lote 3 (12-nov-2026): nutrición, primeros auxilios y pediatría, Excel,
  // marketing, proyectos y logística, con enlaces de afiliado de Karla.
  // Normas verificadas en fuente oficial: Resolución 1896 de 2023,
  // Resolución 1403 de 2007, Ley 1581 de 2012 y las GABA del ICBF.
  post({
    slug: 'cursos-de-nutricion-online-con-certificado',
    title: 'Cursos de nutrición online con certificado: cuáles tomar según tu objetivo',
    seoTitle: 'Cursos de nutrición online con certificado en español',
    description: 'Compara cursos de nutrición online: duración, certificado y para quién sirven, qué permite la ley en Colombia y qué alimentos cruzan con medicamentos.',
    readingTime: '7 min',
    image: '/img/nutricion.jpg',
    imageAlt: 'Alimentos frescos sobre una mesa junto a un cuaderno de estudio',
    keywords: ['curso de nutrición online', 'curso de nutrición gratis con certificado', 'curso de nutrición infantil', 'curso de nutrición avanzada', 'curso de manipulación de alimentos', 'guías alimentarias colombia', 'interacciones alimentos medicamentos'],
  }),
  post({
    slug: 'cursos-de-primeros-auxilios-y-pediatria',
    title: 'Cursos de primeros auxilios y pediatría online: qué aprender y qué practicar en persona',
    seoTitle: 'Cursos de primeros auxilios pediátricos y pediatría',
    description: 'Qué se aprende en línea y qué exige práctica con maniquí, qué cambió en las guías de 2025 y cómo evitar errores al medir medicamentos en niños.',
    readingTime: '7 min',
    image: '/img/escuelas/salud.webp',
    imageAlt: 'Persona practicando primeros auxilios con un maniquí infantil',
    keywords: ['curso de primeros auxilios pediátricos', 'curso de primeros auxilios online', 'curso de primeros auxilios gratis', 'curso de pediatría online', 'atragantamiento en bebés', 'dosis de medicamentos en niños', 'curso de enfermería online'],
  }),
  post({
    slug: 'cursos-de-excel-para-profesionales-de-la-salud',
    title: 'Cursos de Excel para profesionales de la salud y la farmacia: de lo básico a los tableros',
    seoTitle: 'Cursos de Excel para salud y farmacia: cuál elegir',
    description: 'Compara cursos de Excel en español para salud y farmacia, qué funciones aprender primero, cómo validar una hoja y qué cuidar con los datos de pacientes.',
    readingTime: '8 min',
    image: '/img/herramienta-datos.jpg',
    imageAlt: 'Hoja de cálculo con un control de inventario y vencimientos',
    keywords: ['curso de excel gratis con certificado', 'curso de excel para farmacia', 'excel para profesionales de la salud', 'control de vencimientos en excel', 'curso de análisis de datos', 'buscarx', 'tablas dinámicas'],
  }),
  post({
    slug: 'cursos-de-marketing-farmaceutico-y-digital',
    title: 'Cursos de marketing farmacéutico y digital para el sector salud',
    seoTitle: 'Cursos de marketing farmacéutico y digital en español',
    description: 'Compara cursos de marketing farmacéutico y digital: idioma, duración y precio, qué se puede anunciar en Colombia y una ruta de ocho semanas para empezar.',
    readingTime: '8 min',
    image: '/img/escuelas/marketing.webp',
    imageAlt: 'Equipo revisando piezas de comunicación de salud en una pantalla',
    keywords: ['curso de marketing farmacéutico', 'curso de marketing digital con certificado', 'certificado de google marketing digital', 'resolución 1896 de 2023', 'publicidad de medicamentos en colombia', 'curso de ventas b2b', 'visitador médico curso'],
  }),
  post({
    slug: 'cursos-de-gestion-de-proyectos-con-certificado',
    title: 'Cursos de gestión de proyectos con certificado: Google, Microsoft y opciones gratis',
    seoTitle: 'Cursos de gestión de proyectos con certificado y gratis',
    description: 'Google, Microsoft, Coursera y Edutin comparados: idioma real, duración, certificado y qué curso elegir para proyectos farmacéuticos y de salud.',
    readingTime: '7 min',
    image: '/img/publicos/profesionales.webp',
    imageAlt: 'Profesional revisando el cronograma de un proyecto',
    keywords: ['curso de gestión de proyectos con certificado', 'certificado de gestión de proyectos de google', 'curso de gestión de proyectos gratis', 'clinical project management', 'certificación pmp', 'microsoft project management', 'proyectos en la industria farmacéutica'],
  }),
  post({
    slug: 'cursos-de-logistica-farmaceutica-y-cadena-de-suministro',
    title: 'Cursos de logística farmacéutica y cadena de suministro: inventarios, almacenamiento y distribución',
    seoTitle: 'Cursos de logística farmacéutica y cadena de suministro',
    description: 'Compara cursos de logística farmacéutica, inventarios y cadena de suministro: qué abre cada enlace, cuánto dura y qué exige la Resolución 1403 de 2007.',
    readingTime: '8 min',
    image: '/img/herramienta-farmaceutica.jpg',
    imageAlt: 'Estantería de una bodega de medicamentos organizada por lotes',
    keywords: ['curso de logística farmacéutica', 'curso de logística gratis', 'curso de supply chain', 'curso de inventarios', 'almacenamiento de medicamentos', 'resolución 1403 de 2007', 'cadena de suministro farmacéutica'],
  }),

  // ── Lote 4 (12-nov-2026): urgencias y ACLS, talento humano, Facebook Ads y
  // Canva, TCC, Claude Code y primera infancia, con enlaces de afiliado de
  // Karla. Normas verificadas: Resolución 1896 de 2023, Ley 1581 de 2012 y
  // Ley 1804 de 2016.
  post({
    slug: 'cursos-de-urgencias-y-soporte-vital-acls',
    title: 'Cursos de urgencias y soporte vital avanzado (ACLS) online: qué sirven y qué no certifican',
    seoTitle: 'Cursos de urgencias y ACLS online: qué certifican y qué no',
    description: 'Qué exige la Resolución 3100 sobre soporte vital, en qué ayuda un curso ACLS online, cuándo necesitas práctica evaluada y qué repasar antes.',
    readingTime: '8 min',
    image: '/img/escuelas/salud.webp',
    imageAlt: 'Equipo de urgencias revisando un carro de paro',
    keywords: ['curso acls online', 'curso de soporte vital avanzado', 'curso de urgencias', 'curso de urgencias obstétricas', 'carro de paro', 'medicamentos de urgencias', 'curso acls gratis'],
  }),
  post({
    slug: 'cursos-de-talento-humano-y-liderazgo-en-salud',
    title: 'Cursos de talento humano, planeación estratégica y liderazgo para quienes dirigen en salud',
    seoTitle: 'Cursos de talento humano y liderazgo para jefes en salud',
    description: 'Compara cursos de talento humano, planeación y liderazgo para dirigir una farmacia, una IPS o una droguería: contenido, precio, certificado y evidencia.',
    readingTime: '8 min',
    image: '/img/publicos/instituciones.webp',
    imageAlt: 'Líder de un equipo de salud conversando con su equipo',
    keywords: ['curso de gestión del talento humano gratis', 'curso de planeación estratégica', 'curso de liderazgo en salud', 'curso de reclutamiento y selección', 'gestión del cambio organizacional', 'director técnico de droguería', 'curso de comunicación interna'],
  }),
  post({
    slug: 'cursos-de-facebook-ads-y-canva-para-droguerias',
    title: 'Cursos de Facebook Ads, Canva y publicidad en redes para droguerías y negocios de salud',
    seoTitle: 'Cursos de Facebook Ads y Canva para droguerías en español',
    description: 'Qué curso de Facebook Ads y Canva tomar, qué puede publicar una droguería en redes y qué exige INVIMA antes de anunciar un medicamento de venta libre.',
    readingTime: '8 min',
    image: '/img/escuelas/marketing.webp',
    imageAlt: 'Dueña de una droguería diseñando una publicación en el celular',
    keywords: ['curso de facebook ads gratis', 'curso de canva gratis', 'publicidad para droguerías', 'marketing para droguerías', 'curso de publicidad en redes sociales', 'publicidad de medicamentos en redes', 'curso de buffer'],
  }),
  post({
    slug: 'cursos-de-terapia-cognitivo-conductual-tcc',
    title: 'Cursos de terapia cognitivo-conductual (TCC) para la ansiedad y la depresión: qué aprendes y para quién son',
    seoTitle: 'Cursos de terapia cognitivo-conductual: ansiedad y depresión',
    description: 'Dos cursos de TCC en español comparados, qué dice la evidencia en ansiedad y depresión, quién puede ejercer en Colombia y qué hacer ante una crisis.',
    readingTime: '8 min',
    image: '/img/publicos/pacientes.webp',
    imageAlt: 'Persona escribiendo un registro de pensamientos en un cuaderno',
    keywords: ['curso de terapia cognitivo conductual', 'curso tcc online', 'curso tcc para la ansiedad', 'curso tcc para la depresión', 'terapia cognitivo conductual gratis', 'psicofarmacología curso', 'salud mental curso online'],
  }),
  post({
    slug: 'cursos-de-claude-code',
    title: 'Cursos de Claude Code: cuáles tomar para programar y automatizar con IA',
    seoTitle: 'Cursos de Claude Code: gratis, en español y cuál elegir',
    description: 'Cursos de Claude Code oficiales y gratuitos, opciones en Udemy, qué debe enseñar un buen curso y reglas para usarlo en salud sin exponer datos.',
    readingTime: '8 min',
    image: '/img/clinico-digital.jpg',
    imageAlt: 'Profesional programando con un asistente de inteligencia artificial',
    keywords: ['curso de claude code', 'claude code en español', 'curso claude code udemy', 'qué es claude code', 'curso de claude api', 'agentes de ia curso', 'automatizar con ia'],
  }),
  post({
    slug: 'cursos-de-primera-infancia-y-estimulacion-temprana',
    title: 'Cursos de primera infancia y estimulación temprana online: para docentes, cuidadores y personal de salud',
    seoTitle: 'Cursos de primera infancia y estimulación temprana online',
    description: 'Compara los cursos de primera infancia y estimulación temprana: qué enseña cada uno, qué dice la evidencia, señales para consultar y valor del certificado.',
    readingTime: '8 min',
    image: '/img/publicos/pacientes.webp',
    imageAlt: 'Bebé jugando con bloques de colores junto a su cuidadora',
    keywords: ['curso de estimulación temprana gratis', 'curso de primera infancia', 'curso de pedagogía infantil', 'ley 1804 de 2016', 'de cero a siempre', 'desarrollo infantil', 'curso para agentes educativos'],
  }),
  // Grupo temático de presión alta (12-nov-2026): la pieza para profesionales.
  post({
    slug: 'cursos-de-hipertension-para-profesionales-de-la-salud',
    title: 'Cursos de hipertensión arterial para profesionales de la salud: farmacoterapia, riesgo cardiovascular y seguimiento',
    seoTitle: 'Cursos de hipertensión para profesionales de la salud',
    description: 'Compara cursos de hipertensión para químicos farmacéuticos, regentes y enfermería: guías de 2024 y 2025, precio, certificado y errores por detectar.',
    readingTime: '8 min',
    image: '/img/escuelas/salud.webp',
    imageAlt: 'Profesional de la salud midiendo la presión arterial a un paciente',
    keywords: ['curso de hipertensión arterial', 'curso de hipertensión gratis', 'curso de farmacoterapia de la hipertensión', 'curso de hipertensión para profesionales de la salud', 'curso de riesgo cardiovascular', 'curso de farmacología cardiovascular', 'curso de hipertensión con certificado'],
  }),
  // Lote 5 (12-nov-2026): microbiota, administración de droguerías, calidad por niveles y radiología.
  post({
    slug: 'cursos-de-microbiota-y-salud-digestiva',
    title: 'Cursos de microbiota y salud digestiva: cuáles sirven y qué no prometen',
    seoTitle: 'Cursos de microbiota y salud digestiva: cuál elegir',
    description: 'Compara los cursos de microbiota en español y aprende qué dice la evidencia sobre probióticos y exámenes de microbiota antes de recomendar o comprar.',
    readingTime: '8 min',
    image: '/img/nutricion.jpg',
    imageAlt: 'Profesional de la salud revisando etiquetas de alimentos y suplementos',
    keywords: ['curso de microbiota intestinal', 'curso de microbiota gratis', 'curso de salud digestiva', 'curso de probióticos', 'microbiota intestinal curso online', 'curso de nutrición y microbiota', 'probióticos evidencia'],
  }),
  post({
    slug: 'cursos-de-contabilidad-y-administracion-para-droguerias',
    title: 'Cursos de contabilidad y administración para droguerías: qué estudiar y en qué orden',
    seoTitle: 'Cursos de contabilidad y administración para droguerías',
    description: 'Cursos de contabilidad, administración e inventarios para droguerías, con tres cuentas resueltas: margen, punto de equilibrio y rotación. Empieza gratis.',
    readingTime: '8 min',
    image: '/img/herramienta-farmaceutica.jpg',
    imageAlt: 'Dueña de una droguería revisando los números del negocio',
    keywords: ['curso de contabilidad para droguerías', 'administración de droguerías', 'curso de contabilidad financiera', 'curso de inventarios farmacia', 'curso de administración de farmacias', 'curso de planeación estratégica', 'curso de excel para droguerías'],
  }),
  post({
    slug: 'cursos-de-gestion-de-calidad-por-niveles-en-edutin',
    title: 'Cursos de gestión de calidad en Edutin: qué cubre cada nivel y cómo elegir',
    seoTitle: 'Curso de gestión de calidad en Edutin: cuál tomar y qué trae',
    description: 'Los seis cursos de gestión de calidad de Edutin no son seis niveles. Mira qué abre cada enlace, qué enseña el curso real y qué cambió en ISO 9001:2026.',
    readingTime: '8 min',
    image: '/img/escuelas/calidad.webp',
    imageAlt: 'Coordinadora de calidad revisando indicadores de un proceso',
    keywords: ['curso de gestión de calidad', 'curso de gestión de calidad gratis', 'gestión de calidad niveles', 'curso de gestión de calidad edutin', 'curso de calidad farmacéutica', 'curso de indicadores de calidad', 'curso de sistemas integrados de gestión'],
  }),
  post({
    slug: 'cursos-de-radiologia-e-imagenes-diagnosticas',
    title: 'Cursos de radiología e imágenes diagnósticas para profesionales de la salud',
    seoTitle: 'Curso de radiología e imágenes diagnósticas: cuál elegir',
    description: 'Qué enseña de verdad el curso de radiología en línea, quién puede interpretar imágenes en Colombia y qué revisar antes de un estudio con contraste.',
    readingTime: '8 min',
    image: '/img/escuelas/salud.webp',
    imageAlt: 'Profesional de la salud revisando una imagen diagnóstica',
    keywords: ['curso de radiología', 'curso de radiología gratis', 'curso de imágenes diagnósticas', 'curso de medios de contraste', 'curso de radiología online', 'curso de prácticas clínicas', 'curso de radiofármacos'],
  }),
];
