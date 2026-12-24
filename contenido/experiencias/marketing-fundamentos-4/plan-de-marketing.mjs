/**
 * Unidad 4, clase 1. El plan de marketing farmacéutico paso a paso.
 *
 * Fuentes leídas en esta tarea: Michie, van Stralen y West, 2011, la rueda
 * del cambio de comportamiento; Sommariva y otros, 2025, revisión del
 * marketing social para reducir la sal, con su figura 3; Kite y otros, 2024,
 * por qué fallan las campañas en medios masivos, con su figura 2; Resolución
 * 1896 de 2023, artículos 14 y 15; Decreto 334 de 2022, artículo 12.
 *
 * Lozano, su laboratorio de Envigado y el jarabe son ficticios.
 */
import { KITE, MICHIE, SOMMARIVA, RES1896, DEC334 } from './fuentes.mjs';

export default {
  titulo: 'El plan de marketing farmacéutico paso a paso',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la primera clase de la unidad 4 del Curso de Fundamentos del Marketing Farmacéutico. En las unidades anteriores viste el mercado, el paciente, el posicionamiento y el ciclo de vida. Ahora vas a ordenar todo eso en un plan: diagnóstico, objetivos, estrategia, táctica, presupuesto y revisión regulatoria.',
  },
  objetivo: 'Al terminar vas a poder ordenar diagnóstico, objetivos, estrategia, táctica y presupuesto en un plan coherente.',
  gancho: {
    titulo: 'Un plan que empieza por el final',
    texto: 'Lozano es gerente de producto en un laboratorio de Envigado. La agencia le entrega el plan del año para un jarabe para la tos de venta libre: pauta en redes, material para droguerías, un comercial de radio y un influenciador. Todo suena bien. Pero cuando Lozano pregunta qué debe cambiar y en quién, nadie sabe responder.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/mapa-de-factores-de-exito-de-campanas-de-salud.webp', ancho: 750, alto: 427,
      credito: { fuente: 'Kite J, Thomas M, Bellew B, et al. PLoS One. 2024;19(4):e0294372, figura 2', url: 'https://doi.org/10.1371/journal.pone.0294372', licencia: 'CC BY 4.0' },
      alt: 'Mapa conceptual en inglés con cuatro factores que explican el éxito de una campaña de salud, unidos por flechas y rodeados por el entorno político.',
      pie: 'Los cuatro factores: pensamiento estratégico de largo plazo, long-term strategic thinking; entender el contexto, understanding campaign context; evaluar y aprender, doing and learning from evaluation; y relaciones sólidas, fostering strong relationships. En el centro, el entorno político, political environment [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/mezcla-de-marketing-en-campanas-de-reduccion-de-sal.webp', ancho: 800, alto: 630,
      credito: { fuente: 'Sommariva S, Wimbish D, Mayes S, et al. Glob Heart. 2025;20(1):100, figura 3', url: 'https://doi.org/10.5334/gh.1478', licencia: 'CC BY 4.0' },
      alt: 'Círculo dividido en cuatro cuadrantes en inglés: producto, precio, plaza y promoción, con ejemplos de cada uno en campañas para reducir la sal.',
      pie: 'Las cuatro P de la mezcla de marketing en 51 estudios para reducir la sal: producto, product; precio, price; plaza, place; y promoción, promotion. Cada cuadrante lista las tácticas que usaron las intervenciones [3].',
    },
  ],
  activacion: [
    { pregunta: '¿Por dónde empezarías un plan de marketing: por los canales donde vas a anunciar o por el comportamiento que quieres cambiar?', respuesta: 'Por el comportamiento: los canales se eligen después, según quién debe cambiar qué y por qué no lo hace.' },
  ],
  objetivos: [
    'Diagnosticar el comportamiento que el plan quiere cambiar con el modelo de capacidad, oportunidad y motivación.',
    'Redactar objetivos claros que se deriven del diagnóstico.',
    'Elegir la estrategia y la mezcla de táctica con criterios del marketing social.',
    'Prever presupuesto, tiempo y revisión regulatoria para que el plan no falle al ejecutarse.',
  ],
  conceptos: [
    { icono: 'Search', termino: 'Diagnóstico', definicion: 'Análisis de qué comportamiento debe cambiar, en quién y qué lo impide, antes de elegir cualquier táctica [2].' },
    { icono: 'Activity', termino: 'Modelo COM-B', definicion: 'Modelo según el cual un comportamiento depende de la capacidad, la oportunidad y la motivación de la persona [2].' },
    { icono: 'Layers', termino: 'Mezcla de marketing', definicion: 'Combinación de decisiones sobre producto, precio, plaza y promoción [3].' },
    { icono: 'Target', termino: 'Investigación formativa', definicion: 'Investigación con el público hecha antes de diseñar la intervención, para orientarla [3].' },
  ],
  mapa: {
    centro: 'Plan de marketing',
    ramas: [
      { titulo: 'Diagnóstico', icono: 'Search', nodos: ['Comportamiento', 'Capacidad', 'Oportunidad y motivación'] },
      { titulo: 'Objetivos', icono: 'Target', nodos: ['Quién', 'Qué cambia', 'Para cuándo'] },
      { titulo: 'Estrategia y táctica', icono: 'Layers', nodos: ['Segmento', 'Intercambio', 'Cuatro P'] },
      { titulo: 'Ejecución', icono: 'CalendarClock', nodos: ['Presupuesto', 'Largo plazo', 'Revisión regulatoria'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero, el comportamiento',
      parrafos: [
        'Un plan de marketing farmacéutico busca que alguien haga algo distinto. Puede ser que el paciente elija un producto, que lo use bien o que consulte a tiempo. Por eso el plan empieza por describir ese comportamiento, no por los canales.',
        'Michie, van Stralen y West revisaron 19 marcos para diseñar intervenciones de cambio de comportamiento [2]. Ninguno cubría todas las funciones de una intervención ni todas las políticas posibles [2]. Con esa revisión propusieron un marco nuevo, la rueda del cambio de comportamiento [2]. Lo probaron al describir la estrategia de control del tabaco del gobierno inglés de 2010 y una guía nacional sobre obesidad [2]. Los autores advierten que falta investigar si la rueda lleva a diseñar intervenciones más eficaces [2].',
        'En el centro está el modelo COM-B. Un comportamiento depende de tres condiciones: capacidad, oportunidad y motivación [2]. La capacidad incluye el conocimiento y las habilidades necesarias [2]. La oportunidad son los factores externos que hacen posible el comportamiento o lo provocan [2].',
        'La motivación abarca los procesos que dan energía y dirección a la conducta [2]. No incluye solo las metas conscientes: también los hábitos y las emociones [2].',
        'Alrededor del modelo hay nueve funciones de intervención, como educar, persuadir, entrenar o dar incentivos [2]. Y alrededor de ellas, siete categorías de política; una es la comunicación y el marketing [2]. Las otras son las guías, la planeación del entorno, la legislación, la regulación, las medidas fiscales y la prestación de servicios [2]. El marketing es una herramienta entre varias, no la respuesta a todo.',
      ],
    },
    {
      titulo: 'Del diagnóstico al objetivo',
      parrafos: [
        'Con el diagnóstico, Lozano puede preguntar por qué la gente no hace lo que el plan espera. ¿No sabe usar el jarabe, no lo encuentra en su droguería o no confía en él? Cada respuesta pide una acción distinta.',
        'Si falta capacidad, el plan educa. Si falta oportunidad, el plan trabaja la distribución o la exhibición. Si falta motivación, el plan comunica beneficios reales. Anunciar más no resuelve un problema de distribución.',
        'El objetivo se deriva de ese diagnóstico. Dice quién debe cambiar, qué debe cambiar y para cuándo. Un objetivo vago, poco claro o irreal es una de las fallas de las campañas que señalan los expertos [1]. También lo es un objetivo que no responde a las causas del problema [1].',
        'Un buen objetivo para Lozano no es estar en redes. Es, por ejemplo, que más compradores pregunten en la droguería cuál jarabe sirve para su tipo de tos antes de que termine la temporada de lluvias.',
      ],
    },
    {
      titulo: 'La estrategia: criterios del marketing social',
      parrafos: [
        'El marketing social aplica conceptos de marketing para influir en comportamientos que benefician a la sociedad [3]. Una revisión analizó 51 estudios que usaron marketing social para reducir el consumo de sal [3]. Los calificó con ocho criterios de referencia [3].',
        'Los criterios son: foco en un comportamiento, segmentación, investigación formativa, intercambio, competencia, mezcla de marketing, participación de la comunidad e integración de estrategias [3]. El intercambio es ofrecer algo atractivo para el público a cambio del nuevo comportamiento [3]. La competencia son los comportamientos alternativos que el público podría preferir [3].',
        'Los estudios más recientes usaron más criterios [3]. Y los estudios que informaron más éxito usaron más criterios [3]. Es una asociación, no una prueba de causa, pero orienta el diseño. Los autores recomiendan aplicar el marco completo y no solo una parte [3].',
        'Para Lozano, la competencia no es solo otra marca de jarabe. También es no hacer nada, usar un remedio casero o pedir lo mismo de siempre sin preguntar.',
      ],
    },
    {
      titulo: 'La táctica: las cuatro P',
      parrafos: [
        'La táctica traduce la estrategia en acciones de producto, precio, plaza y promoción. En la revisión sobre la sal, las intervenciones usaron productos bajos en sodio, cucharas medidoras y aplicaciones [3]. En precio, usaron descuentos y opciones convenientes [3].',
        'En plaza, actuaron en colegios, lugares de trabajo, hogares, clínicas, restaurantes, tiendas y en línea [3]. En promoción, usaron materiales educativos, sesiones presenciales, medios masivos y redes sociales [3].',
        'Algunas cafeterías vencieron la competencia con el precio: ofrecían comidas con menos sal a un precio mucho menor que las demás [3]. Las intervenciones que los propios estudios informaron como más eficaces combinaban tácticas locales con medidas estructurales [3]. Las cucharas medidoras son un buen ejemplo de producto: ayudan a cumplir el comportamiento, no solo a vender.',
        'En medicamentos, la mezcla tiene límites. El precio puede estar regulado, la plaza depende de la condición de venta y la promoción tiene reglas propias. La táctica se elige dentro de esos límites, no a pesar de ellos.',
      ],
    },
    {
      titulo: 'Presupuesto y tiempo: por qué fallan los planes',
      parrafos: [
        'Kite y otros preguntaron a 28 expertos en campañas de salud por qué fallan las campañas [1]. La mayoría tenía más de 15 años de experiencia [1]. Identificaron fallas estratégicas, de proceso y de ejecución [1]. Diez eran investigadores, siete trabajaban en la práctica y once hacían ambas cosas [1]. Casi todos trabajaban en países de ingresos altos, así que sus conclusiones se deben adaptar a otros contextos [1].',
        'Entre las estratégicas están las campañas aisladas de una estrategia mayor y las que duran muy poco o tienen poca intensidad [1]. También la falta de fondos suficientes para lograr los objetivos [1]. Cerca de la mitad de los expertos ubicó las campañas aisladas entre las fallas de mayor impacto [1]. A la vez, fue la falla estratégica que consideraron más fácil de corregir [1]. Otras fallas estratégicas son la interferencia política o burocrática y la aversión al riesgo [1]. Esta última consiste en evitar mensajes que generen oposición y preferir mensajes «seguros» centrados solo en la conducta individual [1].',
        'Entre las de proceso está la falta de investigación formativa [1]. Según los expertos, darle tiempo y recursos suficientes reduce mucho el riesgo de que la campaña falle [1]. Entre las de ejecución, medir con indicadores que no reflejan los objetivos y elegir canales inadecuados para el público [1].',
        'Los expertos identificaron cuatro factores de éxito: pensar a largo plazo, entender el contexto, evaluar y aprender, y cuidar las relaciones [1]. Pensar a largo plazo significa planear con años de anticipación y asignar recursos suficientes [1]. El presupuesto de un plan se calcula para lograr el objetivo, no para gastar lo que sobra.',
      ],
    },
    {
      titulo: 'La revisión regulatoria dentro del plan',
      parrafos: [
        'En Colombia, la publicidad de un medicamento de venta libre debe informarse antes al Invima y ajustarse a lo aprobado en el registro sanitario [4]. No requiere aprobación previa: el Invima hace control posterior con enfoque de riesgo [4].',
        'Los titulares deben informar también los medios de comunicación que van a usar [5]. Cada pieza notificada recibe un número de identificación que debe aparecer en ella [4]. La norma también fija leyendas obligatorias, como «Es un medicamento» y «Si los síntomas persisten, consultar al médico» [4]. El equipo creativo debe conocerlas desde el comienzo, porque ocupan espacio y tiempo en cada pieza.',
        'Por eso la revisión regulatoria es un paso del plan, con su tiempo en el cronograma. Revisar al final, con la pauta comprada, cuesta más que corregir antes.',
        'Lozano rehace el plan en ese orden: diagnóstico, objetivo, estrategia, táctica, presupuesto y revisión. La pauta en redes puede seguir, pero ahora sabe a quién le habla y para qué.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'El modelo COM-B aplicado a un jarabe para la tos',
      alt: 'Esquema con las tres condiciones del comportamiento y un ejemplo de cada una para el comprador de un jarabe.',
      nodos: [
        { icono: 'BookOpen', titulo: 'Capacidad', efecto: '¿Sabe qué necesita?', texto: 'El comprador distingue la tos seca de la tos con flema.', tono: 'normal' },
        { icono: 'Warehouse', titulo: 'Oportunidad', efecto: '¿Puede hacerlo?', texto: 'El producto está en su droguería y alguien le explica.', tono: 'normal' },
        { icono: 'Lightbulb', titulo: 'Motivación', efecto: '¿Quiere hacerlo?', texto: 'Confía en el producto y ve un beneficio real.', tono: 'normal' },
      ],
      resultado: 'El comprador pregunta y elige el producto adecuado para su tos.',
    },
    {
      tipo: 'tabla', despuesDe: 6, titulo: 'Los pasos del plan y la pregunta que responde cada uno',
      alt: 'Tabla con seis pasos del plan de marketing, la pregunta que responde cada uno y un ejemplo.',
      columnas: ['Paso', 'Pregunta', 'Ejemplo del jarabe'],
      filas: [
        ['Diagnóstico', '¿Qué comportamiento cambia y qué lo impide?', 'Los compradores no distinguen el tipo de tos'],
        ['Objetivo', '¿Quién cambia qué y para cuándo?', 'Más compradores preguntan antes de la temporada de lluvias'],
        ['Estrategia', '¿A qué segmento y con qué intercambio?', 'Adultos con tos aguda; consejo claro en la droguería'],
        ['Táctica', '¿Qué haremos en las cuatro P?', 'Material para el mostrador y capacitación del personal'],
        ['Presupuesto', '¿Cuánto cuesta lograr el objetivo?', 'Recursos para toda la temporada, no para un mes'],
        ['Revisión regulatoria', '¿Cumple la norma y está notificado?', 'Piezas informadas al Invima con su número'],
      ],
      fuente: 'Michie y otros, 2011 [2]; Sommariva y otros, 2025 [3]; Resolución 1896 de 2023 [4].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Los ocho criterios de referencia del marketing social',
      alt: 'Tabla con los ocho criterios de referencia del marketing social y la definición de cada uno.',
      columnas: ['Criterio', 'Qué significa'],
      filas: [
        ['Foco en un comportamiento', 'La intervención busca cambiar un comportamiento'],
        ['Segmentación', 'Se dirige a un grupo específico y explica por qué lo eligió'],
        ['Investigación formativa', 'Se investigó al público antes de definir la intervención'],
        ['Intercambio', 'Ofrece algo atractivo para el público'],
        ['Competencia', 'Considera los comportamientos que el público podría preferir'],
        ['Mezcla de marketing', 'Usa al menos una de las cuatro P'],
        ['Participación de la comunidad', 'La comunidad participa en el diseño, la ejecución y la evaluación'],
        ['Integración', 'Hace parte de esfuerzos más amplios sobre el mismo problema de salud'],
      ],
      fuente: 'Sommariva y otros, 2025 [3].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Una campaña aislada rara vez cambia algo',
      texto: 'Los expertos señalaron las campañas cortas y aisladas de una estrategia mayor como una de las fallas de mayor impacto. Planea con tiempo, con recursos suficientes y con un objetivo que se pueda medir.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Según el modelo COM-B, ¿de qué tres condiciones depende un comportamiento?',
      opciones: [
        { texto: 'Precio, plaza y promoción del producto.', correcta: false, retro: 'Esas son parte de la mezcla de marketing.' },
        { texto: 'Capacidad, oportunidad y motivación.', correcta: true, retro: 'Correcto [2].' },
        { texto: 'Alcance, frecuencia y recordación.', correcta: false, retro: 'Son medidas de medios, no condiciones del comportamiento.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'En el marketing social, ¿qué significa analizar la competencia?',
      opciones: [
        { texto: 'Ver solo los precios y las promociones de las otras marcas.', correcta: false, retro: 'La competencia es más amplia que las marcas.' },
        { texto: 'Considerar los comportamientos que el público prefiere.', correcta: true, retro: 'Exacto: incluye no hacer nada o seguir un hábito [3].' },
        { texto: 'Copiar la campaña del laboratorio líder del mercado.', correcta: false, retro: 'Eso no es un criterio del marketing social.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Cuál de estas es una falla estratégica según los expertos en campañas?',
      opciones: [
        { texto: 'Hacer investigación formativa antes de diseñar.', correcta: false, retro: 'Eso evita fallas; su ausencia es una falla de proceso.' },
        { texto: 'Una campaña corta y aislada de una estrategia mayor.', correcta: true, retro: 'Correcto [1].' },
        { texto: 'Elegir los canales según el público al que se dirige.', correcta: false, retro: 'Eso es lo recomendable, no una falla.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Repasa lo que sabes de un producto de venta libre', texto: 'Abre la ficha del acetaminofén y piensa qué debería saber un comprador para usarlo bien. Ese conocimiento es parte de su capacidad.', boton: 'Ver el acetaminofén', ruta: '/vademecum/acetaminofen' },
    { titulo: 'Pon a prueba tu conocimiento regulatorio', texto: 'La revisión regulatoria es un paso del plan. Responde el examen de asuntos regulatorios.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Lozano rehace el plan',
    enunciado: 'Lozano tiene un presupuesto anual para el jarabe y una lista de tácticas sin diagnóstico.',
    pasos: [
      { titulo: 'Diagnóstico', accion: 'Pregunta a regentes y compradores por qué eligen un jarabe. Descubre que muchos no distinguen el tipo de tos.', porque: 'La capacidad es una de las tres condiciones del comportamiento [2].' },
      { titulo: 'Objetivo', accion: 'Define que más compradores pregunten por su tipo de tos antes de la temporada de lluvias.', porque: 'Un objetivo vago o que no responde a las causas es una falla frecuente [1].' },
      { titulo: 'Estrategia', accion: 'Elige adultos con tos aguda y ofrece un consejo claro como intercambio.', porque: 'Segmentación e intercambio son criterios del marketing social [3].' },
      { titulo: 'Táctica', accion: 'Prioriza material para el mostrador y capacitación de regentes sobre la pauta en redes.', porque: 'La táctica debe atacar el problema del diagnóstico [2].' },
      { titulo: 'Ejecución', accion: 'Asigna presupuesto para toda la temporada y agenda la notificación de las piezas al Invima.', porque: 'La publicidad de venta libre se informa antes al Invima [4].' },
    ],
    conclusion: 'El plan tiene un hilo: cada táctica responde al diagnóstico y al objetivo.',
  },
  practica: {
    titulo: 'El suero oral del verano',
    objetivo: [1, 2],
    enunciado: 'Una empresa quiere que más familias tengan suero de rehidratación oral en casa antes de la temporada de diarreas. Las ventas son bajas.',
    preguntas: [
      '¿Qué preguntas harías para el diagnóstico?',
      '¿Cómo redactarías el objetivo?',
      '¿Qué haría el plan si el problema es que el producto no está en las droguerías del barrio?',
    ],
    pistas: [
      'Piensa en capacidad, oportunidad y motivación.',
      'Di quién, qué y para cuándo.',
      'Ese es un problema de oportunidad, no de motivación.',
    ],
    solucion: [
      'Si las familias saben para qué sirve, si lo encuentran y si confían en él [2].',
      'Que más familias tengan suero en casa antes de la temporada, medido en un plazo definido [1].',
      'Trabajar la distribución en esas droguerías antes que anunciar más [2].',
    ],
  },
  caso: {
    titulo: 'La pauta ya está comprada',
    objetivo: [3, 4],
    contexto: 'La agencia de Lozano compró la pauta de radio para el mes próximo. Las piezas no se han notificado al Invima y nadie definió cómo se medirá el resultado.',
    pregunta: '¿Qué hace Lozano?',
    opciones: [
      { texto: 'Sale al aire y notifica las piezas cuando tenga tiempo.', correcta: false, retro: 'La publicidad de venta libre se informa antes al Invima.' },
      { texto: 'Notifica las piezas y define el indicador antes de salir.', correcta: true, retro: 'Correcto: revisión previa e indicadores ligados al objetivo [1,4].' },
      { texto: 'Cancela todo el plan del año y empieza de cero.', correcta: false, retro: 'No hace falta: basta con ordenar los pasos que faltan.' },
    ],
  },
  errores: [
    { error: 'Empezar el plan por los canales.', correccion: 'Primero se diagnostica qué comportamiento debe cambiar y qué lo impide [2].' },
    { error: 'Escribir objetivos como «posicionar la marca».', correccion: 'Los objetivos vagos o que no responden a las causas hacen fallar las campañas [1].' },
    { error: 'Mirar solo a las marcas rivales como competencia.', correccion: 'La competencia incluye los comportamientos que el público prefiere [3].' },
    { error: 'Hacer una campaña de un mes y esperar resultados.', correccion: 'Las campañas cortas y aisladas están entre las fallas de mayor impacto [1].' },
    { error: 'Revisar la norma después de comprar la pauta.', correccion: 'La publicidad de venta libre se informa antes al Invima, con sus medios [4,5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué incluye la capacidad en el modelo COM-B?', respuesta: 'El conocimiento y las habilidades necesarias para el comportamiento.' },
    { objetivo: 2, pregunta: '¿Qué tres elementos debe tener un objetivo del plan?', respuesta: 'Quién debe cambiar, qué debe cambiar y para cuándo.' },
    { objetivo: 3, pregunta: '¿Qué encontró la revisión sobre los criterios del marketing social y el éxito?', respuesta: 'Que los estudios que informaron más éxito usaron más criterios.' },
    { objetivo: 3, pregunta: '¿Qué es el intercambio en marketing social?', respuesta: 'Ofrecer algo atractivo para el público a cambio del nuevo comportamiento.' },
    { objetivo: 4, pregunta: '¿Qué cuatro factores de éxito identificaron los expertos en campañas?', respuesta: 'Pensar a largo plazo, entender el contexto, evaluar y aprender, y cuidar las relaciones.' },
    { objetivo: 4, pregunta: '¿Qué debe informar al Invima el titular de un medicamento de venta libre antes de anunciarlo?', respuesta: 'Las piezas publicitarias y los medios de comunicación que usará.' },
  ],
  resumen: [
    'Un plan empieza por el comportamiento que debe cambiar y por lo que lo impide [2].',
    'El objetivo dice quién cambia qué y para cuándo, y responde a las causas del problema [1].',
    'Los criterios del marketing social y las cuatro P orientan la estrategia y la táctica [3].',
    'Las campañas cortas, aisladas o sin fondos suficientes suelen fallar [1].',
    'La revisión regulatoria es un paso del plan, con tiempo en el cronograma [4].',
  ],
  referencias: [KITE, MICHIE, SOMMARIVA, RES1896, DEC334],
  keywords: ['plan de marketing farmacéutico', 'modelo COM-B', 'marketing social', 'mezcla de marketing', 'objetivos de marketing', 'publicidad de venta libre'],
};
