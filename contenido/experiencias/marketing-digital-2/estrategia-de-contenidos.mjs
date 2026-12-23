/**
 * Unidad 2, clase 1. Estrategia de contenidos educativos en salud.
 *
 * Fuentes leídas en esta tarea: Resolución 1896 de 2023, artículos 3 y 19 a
 * 22, y Decreto 334 de 2022, artículo 13, en la compilación del INVIMA;
 * Sørensen y otros, 2015, encuesta europea de alfabetización en salud, con su
 * figura 1; Leonardo Alves y otros, 2018, campañas de concienciación en
 * Letonia, con su figura 2 y su tabla 1; Leonardo Alves y otros, 2014,
 * campañas en los Países Bajos. Osman y otros, 2022, ya se leyó para la
 * unidad 1.
 *
 * Rincón y su laboratorio son ficticios.
 */
import { SORENSEN, RES1896, ALVES2014, DEC334, ALVES2018, OSMAN } from './fuentes.mjs';

export default {
  titulo: 'Estrategia de contenidos educativos en salud',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la unidad 2 del Curso de Marketing Digital Farmacéutico. En la unidad 1 viste cómo se busca información de salud y cómo se protege la privacidad. Ahora pasas a crear. En esta clase vas a diseñar una estrategia de contenidos educativos que ayude de verdad a pacientes y profesionales, dentro de lo que permite la norma.',
  },
  objetivo: 'Al terminar vas a poder diseñar una estrategia de contenidos educativos en salud con audiencia, propósito, formato y medición, sin cruzar la línea hacia la promoción.',
  gancho: {
    titulo: 'Doce publicaciones al mes',
    texto: 'Rincón coordina los contenidos digitales de un laboratorio en Bogotá. La gerencia le pide «doce publicaciones al mes para educar sobre diabetes». No hay más instrucciones. ¿Para quién escribe? ¿Qué debe lograr cada pieza? ¿Cómo sabrá si funcionó? Y, sobre todo, ¿cómo evitará que la educación se convierta en publicidad disfrazada?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/niveles-de-alfabetizacion-en-salud-en-europa.webp', ancho: 800, alto: 387,
      credito: { fuente: 'Sørensen K, Pelikan JM, Röthlin F, et al. Eur J Public Health. 2015;25(6):1053–8, figura 1', url: 'https://doi.org/10.1093/eurpub/ckv043', licencia: 'CC BY 4.0' },
      alt: 'Barras horizontales apiladas en inglés con el porcentaje de personas en cuatro niveles de alfabetización en salud en ocho países europeos y en el total.',
      pie: 'Cada barra es un país. Los tramos van del nivel más bajo al más alto: inadequate es insuficiente, problematic es problemático, sufficient es suficiente y excellent es excelente. En el total, casi la mitad de las personas tenía una alfabetización en salud limitada, es decir, insuficiente o problemática. En España, la suma de esos dos tramos pasa del 58 % [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/incumplimientos-de-campanas-de-concienciacion.webp', ancho: 787, alto: 709,
      credito: { fuente: 'Leonardo Alves T, Poplavska E, Mezinska S, et al. BMC Public Health. 2018;18:1322, figura 2', url: 'https://doi.org/10.1186/s12889-018-6202-2', licencia: 'CC BY 4.0' },
      alt: 'Barras horizontales en inglés que comparan los Países Bajos y Letonia en siete tipos de incumplimiento de las campañas de concienciación sobre enfermedades.',
      pie: 'Cada par de barras es un tipo de incumplimiento en campañas de concienciación sobre enfermedades: falta de autor o patrocinador, información engañosa o incompleta, falta de equilibrio, lenguaje inadecuado, uso del miedo, testimonios e información promocional. Las barras claras son los Países Bajos y las oscuras, Letonia. En Letonia, el 78 % no decía quién estaba detrás [5].',
    },
  ],
  activacion: [
    { pregunta: '¿Cuántas personas crees que tienen dificultad para entender y usar información de salud?', respuesta: 'En una encuesta europea, casi la mitad tenía una alfabetización en salud limitada. Escribir para el lector promedio deja fuera a mucha gente.' },
  ],
  objetivos: [
    'Diferenciar un contenido educativo permitido de una pieza promocional según la Resolución 1896 de 2023.',
    'Definir la audiencia de una estrategia teniendo en cuenta su alfabetización en salud.',
    'Vincular cada contenido con una de las finalidades que la norma reconoce para la información no publicitaria.',
    'Reconocer los errores frecuentes de las campañas de concienciación sobre enfermedades.',
  ],
  conceptos: [
    { icono: 'BookOpen', termino: 'Información no publicitaria', definicion: 'La información técnica y científica del medicamento aprobada por la autoridad sanitaria y consignada en su registro sanitario [2].' },
    { icono: 'Users', termino: 'Alfabetización en salud', definicion: 'La capacidad de las personas para responder a las exigencias complejas de la salud en la sociedad moderna [1].' },
    { icono: 'Target', termino: 'Finalidad del contenido', definicion: 'Lo que la pieza busca lograr: uso racional, adherencia, información veraz o pautas de uso, almacenamiento y disposición [2].' },
    { icono: 'AlertTriangle', termino: 'Campaña de concienciación', definicion: 'Material sobre una enfermedad dirigido al público, que en Europa puede difundir un laboratorio si no hace referencia directa o indirecta a un medicamento [3].' },
  ],
  mapa: {
    centro: 'Estrategia de contenidos',
    ramas: [
      { titulo: 'Marco', icono: 'Scale', nodos: ['Información no publicitaria', 'Sitio com.co informado', 'Sin mensajes promocionales'] },
      { titulo: 'Audiencia', icono: 'Users', nodos: ['Pacientes y cuidadores', 'Profesionales', 'Alfabetización limitada'] },
      { titulo: 'Propósito', icono: 'Target', nodos: ['Uso racional', 'Adherencia', 'Pautas de uso'] },
      { titulo: 'Riesgos', icono: 'AlertTriangle', nodos: ['Sin patrocinador visible', 'Falta de equilibrio', 'Marca escondida'] },
      { titulo: 'Medición', icono: 'BarChart3', nodos: ['Más allá de las vistas', 'Comprensión', 'Preguntas resueltas'] },
    ],
  },
  secciones: [
    {
      titulo: 'Educar no es anunciar',
      parrafos: [
        'La norma colombiana reconoce un espacio para educar. El titular de registro sanitario puede ofrecer información no publicitaria a profesionales de la salud, pacientes y cuidadores [2]. Puede hacerlo en sitios web oficiales con dominio com.co, en otros medios digitales oficiales o en impresos [2].',
        'Esa información debe corresponder a lo aprobado en el registro sanitario [2]. Y debe tratar la importancia de la prescripción, el seguimiento médico, la adherencia al tratamiento y el uso seguro y adecuado de los productos [4].',
        'La norma nombra dos tipos de información no publicitaria. Los programas de apoyo a pacientes y las campañas educativas para pacientes, cuidadores y profesionales [2]. Los programas de apoyo los realizan establecimientos prestadores de salud, con el acompañamiento del titular [2]. Y deja una regla sin excepción: en ese marco no se puede aludir a mensajes o información de carácter promocional o publicitaria [2].',
        'Esto define el trabajo de Rincón. Su estrategia no es una campaña de marca con otro nombre. Es un programa de educación sanitaria con límites claros, y cada pieza debe poder defenderse como educación.',
      ],
    },
    {
      titulo: 'Empezar por la audiencia',
      parrafos: [
        'La primera decisión es para quién se escribe. La norma lo pide de forma expresa: la información no publicitaria debe ajustarse a las necesidades de información de su destinatario [2]. Un paciente recién diagnosticado, un cuidador y un médico necesitan contenidos distintos.',
        'Hay un dato que obliga a pensar en el lector real. La encuesta europea de alfabetización en salud entrevistó a 8000 personas de ocho países, 1000 por país, con los estándares del Eurobarómetro [1]. Al menos el 12 % tenía una alfabetización insuficiente y casi el 47 % la tenía limitada, es decir, insuficiente o problemática [1].',
        'La proporción con alfabetización limitada varió mucho entre países, del 29 % al 62 % [1]. Los Países Bajos tuvieron la menor proporción y Bulgaria la mayor [1]. Y fue mayor en personas con dificultades económicas, bajo nivel social, poca educación o edad avanzada [1]. Los autores hablan de un gradiente social [1].',
        'Para una estrategia, eso significa algo práctico. Quienes más necesitan entender un tratamiento son, con frecuencia, quienes tienen más dificultad para leer información de salud. Si el contenido solo lo entiende un lector experto, falla justo donde más se necesita.',
      ],
    },
    {
      titulo: 'Un propósito para cada pieza',
      parrafos: [
        'La norma da cuatro finalidades posibles para la información no publicitaria [2]. Fomentar el uso racional del medicamento. Optimizar la adherencia al tratamiento. Brindar información veraz, oportuna y soportada en la evidencia. Y dar pautas sobre prescripción, almacenamiento, dispensación, administración y disposición final [2].',
        'Estas finalidades sirven como columnas de la estrategia. Cada pieza debería responder a una de ellas, y la pregunta «¿para qué sirve esta publicación?» debería tener una respuesta en esos términos. «Para que se hable de la marca» no es una de las cuatro.',
        'La condición de venta cambia el contenido. Para medicamentos con fórmula, la información dirigida a profesionales debe incluir indicaciones, contraindicaciones, efectos colaterales, riesgos y advertencias, sin omitir las conocidas [2]. Para los de venta libre, debe ser completa, veraz, verificable, comprensible y precisa, también sobre los riesgos [2].',
        'En la información no publicitaria de venta libre hay un límite adicional. Está restringida la mención de cualquier marca y de cualquier elemento publicitario o comercial que induzca a la demanda [2]. Un contenido educativo sobre la fiebre no es el lugar para el logo del analgésico.',
      ],
    },
    {
      titulo: 'Lo que sale mal en las campañas de concienciación',
      parrafos: [
        'Europa prohíbe la publicidad al público de los medicamentos con fórmula, pero permite que los laboratorios informen sobre salud y enfermedades [3]. La condición es no hacer referencia directa o indirecta a un medicamento [3]. Dos estudios revisaron qué tan bien se cumple.',
        'En los Países Bajos, 15 de 16 campañas de concienciación incumplían las guías [3]. En Letonia se revisaron 157 campañas publicadas en prensa y portales en línea, y 149 incumplían, el 94,9 % [5]. Los motivos principales fueron información engañosa o incompleta, falta de equilibrio y ausencia de autor o patrocinador [5].',
        'En Letonia aparecían en promedio seis campañas por semana entre prensa y portales [5]. El 84,1 % recomendaba consultar al médico [5]. Pero mencionaban medidas no farmacológicas, además del tratamiento, en el 54,8 % de los casos, frente al 71,3 % de las noticias [5]. Seis campañas mencionaban un medicamento por su marca [5]. Además, las campañas remitían a un sitio web con más frecuencia que las noticias, y también al nombre o logo de un laboratorio [5]. Es la forma en que un contenido «educativo» puede terminar llevando al lector hacia un producto.',
        'Los autores advierten el efecto. Sin equilibrio, sin patrocinador visible y con información incompleta, estas campañas pueden favorecer autodiagnósticos equivocados y generar demanda en quien quizá no necesita tratamiento [5]. Es exactamente lo contrario del uso racional.',
      ],
    },
    {
      titulo: 'Formatos, canales y control',
      parrafos: [
        'La información no publicitaria puede ser impresa o digital [2]. El medio de entrega debe ser lo más accesible posible para el usuario al que va dirigido [2]. Eso incluye pensar en video, audio o texto según la audiencia, y en dispositivos móviles.',
        'Antes de publicar, el titular debe informar al INVIMA el sitio web oficial con dominio com.co donde difundirá esa información, o el material impreso que piensa entregar [2]. Así la autoridad puede hacer el control posterior con enfoque de riesgo [2].',
        'Si el INVIMA encuentra información que no se ajusta a la norma, pedirá actualizarla de inmediato [2]. El interesado tiene un plazo no mayor de 5 días calendario para enviar el soporte del cambio [2]. Si la información transgrede la norma, puede servir como prueba en un proceso sancionatorio [2]. Además, el titular y los terceros autorizados responden por cualquier transgresión del contenido y por sus consecuencias en la salud [2].',
        'Por eso una estrategia seria incluye un flujo de revisión antes de publicar: contenido médico, regulatorio y de lenguaje. Y un registro de qué se publicó, dónde y cuándo.',
      ],
    },
    {
      titulo: 'Medir lo que importa',
      parrafos: [
        'La tentación es medir el éxito por vistas y reacciones. Pero en la unidad 1 viste que, en videos de salud, la calidad no se relaciona con la popularidad, o incluso se relaciona al revés [6]. Las vistas y los me gusta no son indicadores de calidad [6].',
        'Una estrategia educativa debería medir contra su finalidad. Si busca adherencia, interesa saber si el contenido resolvió dudas sobre cómo tomar el medicamento. Si busca uso racional, interesa saber si el lector entendió cuándo consultar al médico.',
        'Algunas señales son sencillas de recoger: preguntas que llegan por los canales oficiales, búsquedas internas en el sitio, respuestas a una pregunta de comprensión al final de una pieza. Ninguna reemplaza un estudio formal, pero apuntan al objetivo correcto.',
        'Y la medición también debe respetar los principios de la norma. La información no publicitaria se rige por la responsabilidad social, la claridad, la veracidad, la completitud y la transparencia [2]. La responsabilidad social, además, pide promover la consulta al profesional de la salud y la lectura del inserto y la etiqueta [2]. Una métrica que premia el clic a costa de esos principios mide lo equivocado.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'De la finalidad a la pieza',
      alt: 'Tabla con las cuatro finalidades de la información no publicitaria, un ejemplo de contenido para cada una y lo que no debe incluir.',
      columnas: ['Finalidad', 'Ejemplo de contenido', 'Lo que no debe incluir'],
      filas: [
        ['Uso racional', 'Cuándo consultar al médico por una fiebre', 'Marcas ni llamados a comprar'],
        ['Adherencia', 'Cómo organizar las tomas de un tratamiento crónico', 'Promesas de resultados'],
        ['Información veraz', 'Qué dice la evidencia sobre una enfermedad', 'Datos sin fuente ni fecha'],
        ['Pautas de uso', 'Cómo guardar y desechar medicamentos', 'Logos o elementos que induzcan a la demanda'],
      ],
      fuente: 'Elaborada a partir de la Resolución 1896 de 2023, artículos 20 y 21 [2].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato',
      titulo: 'Casi la mitad tiene dificultades',
      texto: 'En la encuesta europea, el 47 % de las personas tenía una alfabetización en salud limitada. La proporción fue mayor en personas mayores, con poca educación o con dificultades económicas.',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: '¿Esta pieza es educativa o promocional?',
      alt: 'Flujo de tres preguntas para revisar una pieza: si responde a una finalidad de la norma, si menciona una marca o induce a la demanda y si muestra quién está detrás.',
      preguntas: [
        {
          pregunta: '¿La pieza responde a una de las cuatro finalidades de la norma?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Replantéala o descártala: no es información no publicitaria [2].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Menciona una marca o tiene elementos que inducen a la demanda?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Quítalos: la información no publicitaria no admite mensajes promocionales [2].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
          ],
        },
        {
          pregunta: '¿Se ve con claridad quién está detrás y en qué se basa?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Pasa a revisión médica y regulatoria antes de publicar.', tono: 'bien' },
            { cuando: 'No', hacer: 'Añade autor, patrocinador y fuentes; es el fallo más común [5].', tono: 'alerta' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Cuál de estas piezas encaja como información no publicitaria?',
      opciones: [
        { texto: 'Un video que explica cómo guardar la insulina en casa.', correcta: true, retro: 'Correcto. Da pautas de almacenamiento, una finalidad de la norma [2].' },
        { texto: 'Un video que dice que una marca de insulina es la mejor.', correcta: false, retro: 'Es un mensaje promocional, que la norma excluye de ese marco.' },
        { texto: 'Una pieza con un descuento por comprar dos cajas juntas.', correcta: false, retro: 'Es una promoción comercial, no educación sanitaria.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Por qué una estrategia debe pensar en la alfabetización en salud?',
      opciones: [
        { texto: 'Porque casi todas las personas entienden bien los textos médicos.', correcta: false, retro: 'La evidencia muestra lo contrario.' },
        { texto: 'Porque casi la mitad puede tener dificultades para usar esa información.', correcta: true, retro: 'Exacto. El 47 % tenía alfabetización limitada en la encuesta europea [1].' },
        { texto: 'Porque solo los profesionales de la salud leen contenidos de salud.', correcta: false, retro: 'Pacientes y cuidadores también los buscan y los leen.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿Cuál fue un motivo principal de incumplimiento en las campañas de Letonia?',
      opciones: [
        { texto: 'Que usaban demasiadas fuentes científicas en cada pieza.', correcta: false, retro: 'El problema fue el contrario: información incompleta.' },
        { texto: 'Que no decían quién era el autor o el patrocinador.', correcta: true, retro: 'Correcto. Junto con la falta de equilibrio y la información engañosa [5].' },
        { texto: 'Que recomendaban siempre consultar con un médico tratante.', correcta: false, retro: 'Recomendar consultar no fue un incumplimiento.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Mira una ficha pensada para educar', texto: 'Revisa la ficha de la metformina y piensa qué dudas de un paciente con diabetes podría resolver un contenido educativo sin mencionar ninguna marca.', boton: 'Ver la ficha', ruta: '/vademecum/metformina' },
    { titulo: 'Repasa la atención farmacéutica', texto: 'El examen de atención farmacéutica te ayuda a pensar en las necesidades reales de información de los pacientes.', boton: 'Ir al examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Rincón arma su estrategia',
    enunciado: 'Rincón convierte el pedido de «doce publicaciones al mes» en una estrategia con límites claros.',
    pasos: [
      { titulo: 'Marco', accion: 'Define el programa como información no publicitaria en el sitio com.co del laboratorio, informado al INVIMA.', porque: 'La norma exige informar el sitio antes de difundir [2].' },
      { titulo: 'Audiencia', accion: 'Separa dos públicos: pacientes recién diagnosticados con diabetes y sus cuidadores.', porque: 'La información debe ajustarse a las necesidades del destinatario [2].' },
      { titulo: 'Lenguaje', accion: 'Pide textos para lectores con alfabetización limitada, con apoyo visual.', porque: 'Casi la mitad de las personas puede tener dificultades [1].' },
      { titulo: 'Columnas', accion: 'Reparte las doce piezas entre adherencia, uso racional y pautas de almacenamiento.', porque: 'Son finalidades reconocidas por la norma [2].' },
      { titulo: 'Revisión', accion: 'Pone autor, fuentes y patrocinio visibles, y crea un flujo de revisión médica y regulatoria.', porque: 'La falta de patrocinador visible fue el fallo más común en Letonia [5].' },
    ],
    conclusion: 'Las doce publicaciones ya no son un número. Son un programa con lectores, propósitos y controles definidos.',
  },
  practica: {
    titulo: 'La campaña del corazón',
    objetivo: [3, 4],
    enunciado: 'Una agencia propone una campaña sobre hipertensión: un test en línea que termina con «Habla con tu médico sobre las nuevas opciones», el logo del laboratorio y un enlace al sitio de un medicamento con fórmula.',
    preguntas: [
      '¿Qué finalidad podría tener una campaña así si se corrige?',
      '¿Qué elementos la acercan a la promoción?',
      '¿Qué riesgo señala la evidencia sobre este tipo de campañas?',
    ],
    pistas: [
      'Revisa las cuatro finalidades de la norma.',
      'Piensa en la referencia indirecta a un medicamento.',
      'Recuerda las conclusiones del estudio de Letonia.',
    ],
    solucion: [
      'Uso racional: explicar la hipertensión y la importancia del seguimiento médico [2].',
      'El enlace al sitio del medicamento y la alusión a «nuevas opciones» son mensajes promocionales indirectos [2].',
      'Puede favorecer autodiagnósticos equivocados y generar demanda en quien no necesita tratamiento [5].',
    ],
  },
  caso: {
    titulo: 'El indicador del trimestre',
    objetivo: [3],
    contexto: 'Al cerrar el trimestre, el contenido educativo con más vistas fue un video sobre un «truco» para bajar el azúcar en una semana. El de menos vistas explicaba cómo tomar el tratamiento.',
    pregunta: '¿Qué conclusión sacas?',
    opciones: [
      { texto: 'Que hay que hacer más videos de trucos rápidos como ese.', correcta: false, retro: 'Las vistas no miden la calidad ni el cumplimiento de la finalidad.' },
      { texto: 'Que las vistas no muestran si se cumplió la finalidad educativa.', correcta: true, retro: 'Correcto. La popularidad no se relaciona con la calidad [6].' },
      { texto: 'Que el video del tratamiento debe borrarse de inmediato.', correcta: false, retro: 'Puede ser el contenido más útil, aunque tenga pocas vistas.' },
    ],
  },
  errores: [
    { error: 'Llamar educación a una pieza que lleva a un producto.', correccion: 'La información no publicitaria no admite mensajes promocionales, ni directos ni indirectos [2].' },
    { error: 'Escribir para el lector experto.', correccion: 'Casi la mitad de las personas puede tener alfabetización en salud limitada [1].' },
    { error: 'Publicar sin decir quién está detrás.', correccion: 'La ausencia de autor o patrocinador fue un incumplimiento central en las campañas revisadas [5].' },
    { error: 'Poner la marca en un contenido educativo de venta libre.', correccion: 'En ese marco está restringida la mención de marcas y elementos que induzcan a la demanda [2].' },
    { error: 'Medir el éxito solo con vistas y reacciones.', correccion: 'La popularidad no es un indicador de calidad de la información de salud [6].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos tipos de información no publicitaria nombra la norma?', respuesta: 'Los programas de apoyo a pacientes y las campañas educativas.' },
    { objetivo: 2, pregunta: '¿Qué proporción tenía alfabetización en salud limitada en la encuesta europea?', respuesta: 'Casi el 47 %.' },
    { objetivo: 3, pregunta: '¿Cuáles son las cuatro finalidades de la información no publicitaria?', respuesta: 'Uso racional, adherencia, información veraz basada en evidencia y pautas de uso, almacenamiento y disposición.' },
    { objetivo: 4, pregunta: '¿Qué proporción de las campañas revisadas en Letonia incumplía las normas?', respuesta: 'El 94,9 %, 149 de 157.' },
  ],
  resumen: [
    'La información no publicitaria permite educar a profesionales, pacientes y cuidadores, sin mensajes promocionales [2,4].',
    'Casi la mitad de las personas tiene alfabetización en salud limitada; la estrategia debe escribir para ellas [1].',
    'Cada pieza debe servir a una finalidad de la norma, y la venta libre restringe las marcas en ese marco [2].',
    'Las campañas de concienciación fallan por falta de equilibrio, de patrocinador visible y de información completa [3,5].',
  ],
  referencias: [SORENSEN, RES1896, ALVES2014, DEC334, ALVES2018, OSMAN],
  keywords: ['estrategia de contenidos', 'educación sanitaria', 'información no publicitaria', 'alfabetización en salud', 'campañas de concienciación', 'marketing digital farmacéutico'],
};
