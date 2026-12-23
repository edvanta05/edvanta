/**
 * Escuela de Marketing y Comunicación Farmacéutica: sus primeros cinco cursos.
 *
 * Diseño de la ruta (docs/escuela-marketing/DISENO.md):
 *   1. Fundamentos       entender el mercado y a quién se le habla
 *   2. Promoción ética   las reglas antes de producir una sola pieza
 *   3. Visita médica     el canal cara a cara con el profesional
 *   4. Marketing digital el canal donde hoy se informa la gente
 *   5. Droguerías        el mostrador, donde se decide la compra
 *
 * Cada curso: cuatro unidades de tres clases (doce clases, seis horas) y un
 * proyecto final en la última clase. Los títulos son los de la plataforma:
 * una vez publicados no se cambian (docs/temarios/*.md los repite).
 *
 * `objetivo` de cada clase es lo que la persona podrá hacer. Mientras la clase
 * no tenga su texto con la plantilla (docs/PLANTILLA-CLASE.md), el aula
 * muestra ese objetivo como adelanto; la experiencia lo reemplaza.
 *
 * Generar la migración: node scripts/generar-escuela-marketing.mjs
 */

export const AREA = 'Marketing Farmacéutico';
export const CATEGORIA = 'Marketing farmacéutico';
export const MINUTOS_POR_CLASE = 30;

const PUBLICO = 'Químicos farmacéuticos, regentes de farmacia, visitadores médicos, gerentes y asistentes de producto, equipos de trade marketing y de comunicación de laboratorios, droguerías y distribuidoras, y estudiantes de últimos semestres que quieren trabajar en el área comercial del sector farmacéutico.';

export const CURSOS = [
  {
    clave: 'fundamentos',
    title: 'Curso de Fundamentos del Marketing Farmacéutico',
    short: 'La puerta de entrada a la escuela: cómo funciona el mercado de medicamentos, quién decide, quién paga y quién usa, cómo se construye una propuesta de valor con evidencia y cómo se arma y se mide un plan de marketing dentro de las reglas colombianas.',
    level: 'basico',
    tags: ['Marketing farmacéutico', 'Mercado farmacéutico', 'Propuesta de valor', 'Plan de marketing', 'Colombia'],
    objective: 'Que el participante explique cómo funciona el mercado farmacéutico colombiano, identifique a los actores que intervienen en cada decisión y formule un plan de marketing con una propuesta de valor sostenida en evidencia y respetuosa de las reglas sanitarias.',
    outcomes: [
      'Explicar qué hace distinto al marketing de medicamentos frente al de otros productos de consumo.',
      'Identificar quién prescribe, quién dispensa, quién paga y quién usa en una decisión concreta.',
      'Diferenciar las reglas de los mercados de prescripción, de venta libre y de genéricos.',
      'Formular una propuesta de valor y un posicionamiento que la evidencia pueda sostener.',
      'Armar un plan de marketing con indicadores de resultado y no solo de actividad.',
    ],
    audience: PUBLICO,
    unidades: [
      {
        titulo: 'Unidad 1. El mercado farmacéutico y quién decide',
        clases: [
          { titulo: 'Introducción al curso: qué hace distinto al marketing de medicamentos', objetivo: 'Explicar por qué un medicamento no se comunica como cualquier producto: asimetría de información, riesgo para la salud y regulación.' },
          { titulo: 'El mapa de actores: quién prescribe, quién dispensa, quién paga y quién usa', objetivo: 'Dibujar el mapa de decisión de un medicamento en Colombia y reconocer qué necesita cada actor.' },
          { titulo: 'Tres mercados con reglas propias: prescripción, venta libre y genéricos', objetivo: 'Clasificar un producto según su condición de venta y decidir qué tipo de comunicación le corresponde.' },
        ],
      },
      {
        titulo: 'Unidad 2. Del paciente a la propuesta de valor',
        clases: [
          { titulo: 'Insight del paciente y del profesional: investigar antes de comunicar', objetivo: 'Diseñar una pregunta de investigación y elegir la fuente adecuada para entender a un público.' },
          { titulo: 'Segmentación y público objetivo en salud', objetivo: 'Segmentar profesionales y pacientes con criterios que cambien la forma de comunicar.' },
          { titulo: 'Posicionamiento y propuesta de valor sostenida en evidencia', objetivo: 'Redactar una propuesta de valor que se pueda respaldar con datos y que no prometa de más.' },
        ],
      },
      {
        titulo: 'Unidad 3. El producto a lo largo de su vida',
        clases: [
          { titulo: 'Ciclo de vida del medicamento: lanzamiento, madurez y pérdida de exclusividad', objetivo: 'Ubicar un producto en su ciclo de vida y anticipar qué cambia en su comunicación.' },
          { titulo: 'Genéricos, biosimilares y marcas: competir sin confundir', objetivo: 'Comunicar la diferencia entre marca, genérico y biosimilar sin sembrar desconfianza injustificada.' },
          { titulo: 'Precio y acceso: regulación de precios y decisión de compra en Colombia', objetivo: 'Explicar cómo influyen la regulación de precios y el pagador en la decisión de compra.' },
        ],
      },
      {
        titulo: 'Unidad 4. El plan de marketing y su medición',
        clases: [
          { titulo: 'El plan de marketing farmacéutico paso a paso', objetivo: 'Ordenar diagnóstico, objetivos, estrategia, táctica y presupuesto en un plan coherente.' },
          { titulo: 'Indicadores que miden resultados y no solo actividad', objetivo: 'Elegir indicadores que muestren si el plan cambió algo y no solo cuánto se hizo.' },
          { titulo: 'Proyecto final: plan de marketing para un producto de venta libre', objetivo: 'Presentar un plan completo para un producto de venta libre, con su revisión regulatoria.' },
        ],
      },
    ],
  },
  {
    clave: 'promocion',
    title: 'Curso de Publicidad y Promoción Ética de Medicamentos',
    short: 'Las reglas de juego antes de producir una sola pieza: qué se puede anunciar al público, qué exige la promoción a profesionales, cómo se manejan muestras, eventos y transferencias de valor, y cómo se revisa una campaña digital con los criterios de la OMS y la norma colombiana.',
    level: 'intermedio',
    tags: ['Publicidad de medicamentos', 'Promoción ética', 'INVIMA', 'Criterios éticos de la OMS', 'Cumplimiento'],
    objective: 'Que el participante revise una pieza o una campaña de promoción de medicamentos con los criterios éticos de la OMS, los códigos de la industria y la norma sanitaria colombiana, y decida qué se puede publicar, qué se corrige y qué no se hace.',
    outcomes: [
      'Distinguir información científica, promoción a profesionales y publicidad al público.',
      'Aplicar los criterios éticos de la OMS y los códigos de la industria a un caso real.',
      'Decidir si un medicamento se puede anunciar al público y con qué condiciones.',
      'Revisar afirmaciones, advertencias y referencias de una pieza promocional.',
      'Reconocer los riesgos de cumplimiento de muestras, eventos, redes sociales e influenciadores.',
    ],
    audience: PUBLICO,
    unidades: [
      {
        titulo: 'Unidad 1. Promoción, publicidad e información: las reglas de juego',
        clases: [
          { titulo: 'Introducción al curso: por qué se regula la promoción de medicamentos', objetivo: 'Explicar con ejemplos documentados qué daño puede causar una promoción engañosa y por qué existe la regulación.' },
          { titulo: 'Los criterios éticos de la OMS y los códigos de la industria', objetivo: 'Aplicar los criterios éticos de la OMS y un código de la industria a una práctica promocional concreta.' },
          { titulo: 'Qué medicamentos se pueden anunciar al público en Colombia', objetivo: 'Decidir, con la norma colombiana, si un producto puede anunciarse al público y qué requisitos debe cumplir el anuncio.' },
        ],
      },
      {
        titulo: 'Unidad 2. Publicidad de venta libre al público',
        clases: [
          { titulo: 'Qué debe decir y qué no puede decir un anuncio de venta libre', objetivo: 'Identificar las afirmaciones prohibidas y las advertencias obligatorias de un anuncio al público.' },
          { titulo: 'Revisión de piezas: afirmaciones, advertencias y evidencia', objetivo: 'Revisar una pieza con una lista de verificación y documentar cada corrección.' },
          { titulo: 'Productos frontera: suplementos, fitoterapéuticos y cosméticos', objetivo: 'Reconocer cuándo una pieza de un producto que no es medicamento hace afirmaciones de medicamento.' },
        ],
      },
      {
        titulo: 'Unidad 3. Promoción dirigida a profesionales',
        clases: [
          { titulo: 'Material promocional para profesionales: exactitud y referencias', objetivo: 'Comprobar que cada afirmación de un material para profesionales coincide con su fuente.' },
          { titulo: 'Muestras médicas, obsequios, eventos y patrocinio', objetivo: 'Decidir qué obsequios, muestras y patrocinios son aceptables y cómo se documentan.' },
          { titulo: 'Transferencias de valor y conflictos de interés', objetivo: 'Explicar qué es una transferencia de valor, por qué se reporta y cómo se maneja un conflicto de interés.' },
        ],
      },
      {
        titulo: 'Unidad 4. Canales digitales, vigilancia y cumplimiento',
        clases: [
          { titulo: 'Redes sociales, influenciadores y publicidad digital de medicamentos', objetivo: 'Evaluar el riesgo regulatorio de una publicación en redes sociales o de un acuerdo con un influenciador.' },
          { titulo: 'Vigilancia, quejas y sanciones: cómo actúa la autoridad', objetivo: 'Describir cómo se vigila la publicidad y qué hacer ante un requerimiento de la autoridad.' },
          { titulo: 'Proyecto final: auditoría de cumplimiento de una campaña', objetivo: 'Auditar una campaña completa y entregar un informe con hallazgos y correcciones.' },
        ],
      },
    ],
  },
  {
    clave: 'visita',
    title: 'Curso de Visita Médica y Comunicación Basada en Evidencia',
    short: 'El canal cara a cara con el profesional de la salud: qué espera el médico de una visita, qué muestra la investigación sobre su influencia, cómo leer y explicar un ensayo clínico sin exagerar, y cómo preparar, conducir y dar seguimiento a una conversación profesional.',
    level: 'intermedio',
    tags: ['Visita médica', 'Visitador médico', 'Comunicación basada en evidencia', 'Lectura de ensayos clínicos', 'Ventas farmacéuticas'],
    objective: 'Que el participante prepare y conduzca una visita médica centrada en las necesidades del profesional, explique la evidencia de un producto con cifras absolutas y límites claros, y registre un seguimiento útil y ético.',
    outcomes: [
      'Describir qué es hoy la visita médica y qué espera de ella el profesional de la salud.',
      'Interpretar lo que muestra la investigación sobre la influencia de la visita en la prescripción.',
      'Explicar un ensayo clínico con riesgo absoluto, número necesario a tratar y límites.',
      'Preparar una visita con objetivo, perfil del profesional y mensaje clave.',
      'Responder objeciones con evidencia y registrar compromisos de seguimiento.',
    ],
    audience: PUBLICO,
    unidades: [
      {
        titulo: 'Unidad 1. La visita médica y su influencia',
        clases: [
          { titulo: 'Introducción al curso: qué es la visita médica y cómo ha cambiado', objetivo: 'Describir la función de la visita médica, sus formatos actuales y lo que ha cambiado en su relación con el profesional.' },
          { titulo: 'Cómo influye la visita médica en la prescripción: lo que muestra la investigación', objetivo: 'Interpretar los estudios sobre la influencia de la visita en la cantidad, la calidad y el costo de la prescripción.' },
          { titulo: 'Qué valora el médico de una visita: información, tiempo y confianza', objetivo: 'Planear una visita a partir de lo que el profesional dice valorar y de lo que le hace perder la confianza.' },
        ],
      },
      {
        titulo: 'Unidad 2. Entender la evidencia que se comunica',
        clases: [
          { titulo: 'Leer un ensayo clínico para explicarlo: población, comparador y resultado', objetivo: 'Extraer de un ensayo la población, el comparador, el resultado principal y sus límites.' },
          { titulo: 'Riesgo relativo, riesgo absoluto y número necesario a tratar', objetivo: 'Calcular y explicar riesgo absoluto y número necesario a tratar a partir de un ensayo.' },
          { titulo: 'Seguridad y farmacovigilancia en la conversación con el médico', objetivo: 'Presentar el perfil de seguridad de un producto y recibir un reporte de evento adverso.' },
        ],
      },
      {
        titulo: 'Unidad 3. La conversación profesional',
        clases: [
          { titulo: 'Preparar la visita: objetivo, perfil y mensaje clave', objetivo: 'Preparar una visita con un objetivo medible, el perfil del profesional y un mensaje clave respaldado.' },
          { titulo: 'Preguntar, escuchar y responder objeciones con evidencia', objetivo: 'Responder una objeción frecuente con una pregunta, un dato y una fuente.' },
          { titulo: 'Visual aids y materiales: cómo apoyan sin reemplazar la conversación', objetivo: 'Usar un material de apoyo para aclarar una idea sin leerlo ni exagerarlo.' },
        ],
      },
      {
        titulo: 'Unidad 4. Seguimiento, territorio y omnicanalidad',
        clases: [
          { titulo: 'Planificación del territorio y frecuencia de visita', objetivo: 'Priorizar un territorio con criterios explícitos y planear una frecuencia razonable.' },
          { titulo: 'Visita remota y omnicanalidad', objetivo: 'Combinar visita presencial, remota y canales digitales sin saturar al profesional.' },
          { titulo: 'Proyecto final: preparar y simular una visita completa', objetivo: 'Preparar, simular y autoevaluar una visita completa con su registro de seguimiento.' },
        ],
      },
    ],
  },
  {
    clave: 'digital',
    title: 'Curso de Marketing Digital Farmacéutico',
    short: 'El canal donde hoy se informan pacientes y profesionales: cómo buscan información de salud, cómo se reconoce y se combate la desinformación, qué exige la ley colombiana sobre datos de salud, y cómo se planean contenidos, redes, comunidades e inteligencia artificial con medición honesta.',
    level: 'intermedio',
    tags: ['Marketing digital farmacéutico', 'Contenidos de salud', 'Redes sociales', 'Datos personales', 'Ley 1581 de 2012'],
    objective: 'Que el participante planee una estrategia digital para un producto o servicio de salud que eduque con información confiable, proteja los datos de las personas y se mida con indicadores que reflejen resultados reales.',
    outcomes: [
      'Describir cómo buscan y evalúan información de salud pacientes y profesionales.',
      'Reconocer la desinformación en salud y aplicar criterios de calidad a un contenido.',
      'Aplicar las reglas colombianas de protección de datos a un proyecto digital de salud.',
      'Planear contenidos, redes y comunidades con límites claros frente a la publicidad.',
      'Elegir métricas digitales que muestren resultados y no solo alcance.',
    ],
    audience: PUBLICO,
    unidades: [
      {
        titulo: 'Unidad 1. Salud en internet: cómo buscan y qué encuentran',
        clases: [
          { titulo: 'Introducción al curso: cómo buscan información de salud pacientes y profesionales', objetivo: 'Describir con datos cómo buscan información de salud pacientes y profesionales, y qué hacen con lo que encuentran.' },
          { titulo: 'Calidad de la información de salud en internet y desinformación', objetivo: 'Evaluar la calidad de un contenido de salud con criterios explícitos y reconocer señales de desinformación.' },
          { titulo: 'Datos de salud y privacidad: lo que exige la ley colombiana', objetivo: 'Aplicar la Ley 1581 de 2012 a un formulario, una aplicación o una base de datos con información de salud.' },
        ],
      },
      {
        titulo: 'Unidad 2. Contenido y posicionamiento',
        clases: [
          { titulo: 'Estrategia de contenidos educativos en salud', objetivo: 'Definir objetivo, público y secuencia de una serie de contenidos educativos.' },
          { titulo: 'SEO para salud: responder bien lo que la gente pregunta', objetivo: 'Planear una página que responda una búsqueda de salud con exactitud y autoridad.' },
          { titulo: 'Lenguaje claro y accesibilidad en contenidos de salud', objetivo: 'Reescribir un contenido de salud en lenguaje claro y con criterios de accesibilidad.' },
        ],
      },
      {
        titulo: 'Unidad 3. Redes sociales y comunidad',
        clases: [
          { titulo: 'Redes sociales en salud: qué funciona y qué riesgos trae', objetivo: 'Elegir red, formato y tono para un objetivo de salud y anticipar sus riesgos.' },
          { titulo: 'Influenciadores de salud y medicamentos: límites y transparencia', objetivo: 'Evaluar un acuerdo con un influenciador con criterios de transparencia y norma sanitaria.' },
          { titulo: 'Comunidades de pacientes y programas de apoyo', objetivo: 'Diseñar un programa de apoyo a pacientes que eduque sin promocionar.' },
        ],
      },
      {
        titulo: 'Unidad 4. Inteligencia artificial, medición y proyecto',
        clases: [
          { titulo: 'Inteligencia artificial en contenidos de salud: usos, riesgos y verificación', objetivo: 'Diseñar un flujo de trabajo con inteligencia artificial que incluya verificación y aprobación humana.' },
          { titulo: 'Analítica digital y canales propios: métricas que importan', objetivo: 'Construir un tablero con métricas de resultado para un canal propio.' },
          { titulo: 'Proyecto final: plan digital para un programa de educación en salud', objetivo: 'Presentar un plan digital completo, con revisión de datos personales y de norma sanitaria.' },
        ],
      },
    ],
  },
  {
    clave: 'droguerias',
    title: 'Curso de Marketing en Droguerías y Farmacias',
    short: 'El mostrador, donde se decide la compra: cómo elige el comprador en la farmacia, qué papel tiene el consejo farmacéutico frente a la automedicación, cómo se gestionan categorías, surtido, precio y exhibición, y cómo crecer con servicios, domicilios y alianzas sin perder la confianza del paciente.',
    level: 'basico',
    tags: ['Droguerías', 'Trade marketing', 'Gestión por categorías', 'Automedicación responsable', 'Servicio farmacéutico'],
    objective: 'Que el participante analice cómo se decide la compra en una droguería y proponga un plan de categoría, exhibición y servicio que aumente las ventas sin poner en riesgo la seguridad del paciente ni las reglas del servicio farmacéutico.',
    outcomes: [
      'Explicar cómo decide el comprador en la farmacia y qué influye en esa decisión.',
      'Aplicar el consejo farmacéutico a una consulta de automedicación.',
      'Gestionar una categoría con criterios de surtido, rotación y precio.',
      'Diseñar una exhibición que ayude a elegir sin inducir errores de medicación.',
      'Proponer servicios y canales que fidelicen con transparencia.',
    ],
    audience: PUBLICO,
    unidades: [
      {
        titulo: 'Unidad 1. La droguería como lugar de decisión',
        clases: [
          { titulo: 'Introducción al curso: la droguería, el consejo y la venta en Colombia', objetivo: 'Describir la droguería colombiana como establecimiento de salud y como negocio, y las tensiones entre ambos papeles.' },
          { titulo: 'Cómo decide el comprador en la farmacia', objetivo: 'Explicar qué influye en la elección de un producto en la farmacia: recomendación, marca, precio y exhibición.' },
          { titulo: 'Automedicación responsable: el papel del consejo farmacéutico', objetivo: 'Atender una consulta de automedicación con preguntas, criterios de remisión y consejo.' },
        ],
      },
      {
        titulo: 'Unidad 2. Categorías y surtido',
        clases: [
          { titulo: 'Gestión por categorías en la droguería', objetivo: 'Definir una categoría, su papel y su estrategia dentro de la droguería.' },
          { titulo: 'Surtido, rotación e inventario', objetivo: 'Decidir qué referencias conservar con datos de rotación y de necesidad de los pacientes.' },
          { titulo: 'Precio, promociones y percepción de valor', objetivo: 'Evaluar una promoción por su efecto en las ventas, el margen y el uso de medicamentos.' },
        ],
      },
      {
        titulo: 'Unidad 3. Exhibición y experiencia en el punto de venta',
        clases: [
          { titulo: 'Exhibición y merchandising: lo que se ve y lo que se elige', objetivo: 'Ordenar una góndola con criterios de visibilidad, seguridad y facilidad de elección.' },
          { titulo: 'Empaques, marcas paraguas y riesgo de confusión', objetivo: 'Detectar empaques y marcas que pueden llevar a un error de medicación.' },
          { titulo: 'Servicio, fidelización y servicios farmacéuticos', objetivo: 'Diseñar un servicio que fidelice al paciente y aporte valor sanitario.' },
        ],
      },
      {
        titulo: 'Unidad 4. Canales, alianzas y resultados',
        clases: [
          { titulo: 'Domicilios, venta en línea y droguerías digitales', objetivo: 'Evaluar los requisitos y riesgos de vender medicamentos a domicilio y en línea.' },
          { titulo: 'Alianzas con laboratorios y cadenas: negociación y transparencia', objetivo: 'Negociar una alianza comercial con condiciones claras y sin conflictos de interés.' },
          { titulo: 'Proyecto final: plan de categoría para una droguería de barrio', objetivo: 'Presentar un plan de categoría con surtido, exhibición, precio y servicio para una droguería real.' },
        ],
      },
    ],
  },
];
