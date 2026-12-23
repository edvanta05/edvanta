/**
 * Unidad 2, clase 3. Lenguaje claro y accesibilidad en contenidos de salud.
 *
 * Fuentes leídas en esta tarea: Pearson y otros, 2022, legibilidad de
 * materiales en línea sobre lipoproteína a, con su figura 2; Millar y otros,
 * 2025, legibilidad de información pública sobre vacunas, con su figura 5,
 * panel A; Lee y otros, 2022, legibilidad de cuestionarios en español;
 * Giummarra y otros, 2025, accesibilidad de sitios de servicios de salud,
 * con sus tablas 3 y 5; y la Resolución 1896 de 2023, artículos 3, 20 y 21,
 * en la compilación del INVIMA.
 *
 * Valencia y su programa son ficticios.
 */
import { PEARSON, MILLAR, GIUMMARRA, RES1896, LEE2022 } from './fuentes.mjs';

export default {
  titulo: 'Lenguaje claro y accesibilidad en contenidos de salud',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la tercera clase de la unidad 2 del Curso de Marketing Digital Farmacéutico. Ya sabes para quién escribir y qué preguntas responder. Ahora falta lo más difícil: que cualquier persona entienda y pueda usar lo que publicas, también quien lee con dificultad o navega con un lector de pantalla.',
  },
  objetivo: 'Al terminar vas a poder revisar un contenido de salud con criterios de legibilidad y accesibilidad, y corregirlo para que lo entienda y lo use la mayor cantidad de personas.',
  gancho: {
    titulo: 'La guía que nadie terminó',
    texto: 'Valencia trabaja en un programa de apoyo a pacientes en Cali. El equipo publicó una guía sobre cómo usar un inhalador. Es correcta y está revisada. Pero las encuestas dicen que la mayoría no pasó del segundo párrafo, y un paciente con baja visión escribió que su lector de pantalla «solo decía imagen, imagen, imagen».',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/legibilidad-de-materiales-para-pacientes-por-fuente.webp', ancho: 800, alto: 800,
      credito: { fuente: 'Pearson K, Ngo S, Ekpo E, et al. J Med Internet Res. 2022;24(1):e31284, figura 2', url: 'https://doi.org/10.2196/31284', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de puntos en inglés con el grado escolar de legibilidad de materiales en línea para pacientes, agrupados por tipo de fuente, con intervalos de confianza.',
      pie: 'Cada círculo es un material para pacientes sobre la lipoproteína a, un lípido de la sangre. El eje vertical es el grado escolar que se necesita para leerlo, o grade-level readability: más alto es más difícil. Las columnas son el tipo de fuente: clínica, industria, prensa general, otra, fundaciones y universidades o gobierno. En promedio, todas las categorías quedaron por encima del sexto grado recomendado [1].',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/palabras-por-oracion-en-resumenes-y-material-publico.webp', ancho: 727, alto: 880,
      credito: { fuente: 'Millar BC, Peters C, Moore JE. Br J Biomed Sci. 2025;82:15435, figura 5A', url: 'https://doi.org/10.3389/bjbs.2025.15435', licencia: 'CC BY 4.0', cambios: 'Se muestra solo el panel A.' },
      alt: 'Diagrama de cajas en inglés con el promedio de palabras por oración en resúmenes científicos, resúmenes en lenguaje sencillo e información pública sobre vacunas.',
      pie: 'El eje vertical es el promedio de palabras por oración. Las cajas comparan resúmenes científicos, resúmenes en lenguaje sencillo, o plain language summaries, e información pública. La línea dentro de cada caja es la mediana. Los resúmenes en lenguaje sencillo tenían oraciones tan largas como los científicos; la información pública, más cortas [2].',
    },
  ],
  activacion: [
    { pregunta: '¿Para qué grado escolar crees que deberían escribirse los materiales de salud para pacientes?', respuesta: 'La Asociación Médica Estadounidense recomienda el sexto grado o menos. La mayoría de los materiales en línea quedan muy por encima.' },
  ],
  objetivos: [
    'Explicar por qué la claridad de un contenido de salud es una exigencia normativa y ética.',
    'Interpretar los resultados de estudios de legibilidad de materiales de salud.',
    'Aplicar recomendaciones de lenguaje claro a un texto de salud.',
    'Identificar las barreras de accesibilidad más frecuentes en sitios web de salud.',
  ],
  conceptos: [
    { icono: 'BookOpen', termino: 'Legibilidad', definicion: 'Qué tan fácil es leer un texto, estimada con fórmulas que usan la longitud de las oraciones y de las palabras [2].' },
    { icono: 'GraduationCap', termino: 'Grado escolar de lectura', definicion: 'El nivel de estudios que se necesita para entender un texto; para pacientes se recomienda el sexto grado o menos [1].' },
    { icono: 'Eye', termino: 'Accesibilidad web', definicion: 'Que las personas con necesidades de apoyo, como alteraciones del lenguaje o de la visión, puedan usar un sitio y su información [3].' },
    { icono: 'ClipboardCheck', termino: 'WCAG', definicion: 'Pautas de accesibilidad al contenido web, que agrupan los problemas en perceptibles, operables, comprensibles y robustos [3].' },
  ],
  mapa: {
    centro: 'Lenguaje claro y accesible',
    ramas: [
      { titulo: 'Norma', icono: 'Scale', nodos: ['Entendible para el consumidor', 'Ajustada al destinatario', 'Medio lo más accesible'] },
      { titulo: 'Legibilidad', icono: 'BookOpen', nodos: ['Sexto grado o menos', 'Materiales en grado 12', 'Resúmenes sencillos que no lo son'] },
      { titulo: 'Español', icono: 'Globe', nodos: ['Medidas propias', 'Traducir no basta', 'Escribir desde el origen'] },
      { titulo: 'Accesibilidad', icono: 'Eye', nodos: ['Enlaces vacíos', 'Imágenes sin texto alternativo', 'Letra pequeña'] },
      { titulo: 'Revisión', icono: 'ClipboardCheck', nodos: ['Calculadora de legibilidad', 'Oraciones cortas', 'Herramienta automática'] },
    ],
  },
  secciones: [
    {
      titulo: 'Claridad: una exigencia, no un estilo',
      parrafos: [
        'En Colombia, la claridad de la información sobre medicamentos no es opcional. La promoción y la publicidad deben ser precisas, equilibradas, completas y entendibles para el consumidor [4]. El fin es permitir que el destinatario haga la elección más adecuada a sus necesidades [4].',
        'La información no publicitaria tiene una exigencia parecida. Debe ser completa, veraz, verificable, comprensible y precisa, también sobre los riesgos de un uso inadecuado [4]. Y debe ajustarse a las necesidades de información de su destinatario [4].',
        'Hay además una regla sobre el medio. La información puede entregarse en formato impreso o digital, garantizando que el medio sea lo más accesible posible para el usuario al que va dirigido [4]. Un contenido correcto que la persona no puede leer, oír o navegar no cumple su función. La misma idea aparece para la publicidad de las promociones: se entrega en el medio que sea más accesible al usuario al que va destinada [4].',
        'Por eso la guía de Valencia tiene un problema real, aunque su contenido sea exacto. Si los pacientes no la terminan o no pueden usarla, el programa no cumple su propósito.',
      ],
    },
    {
      titulo: 'Lo que miden los estudios de legibilidad',
      parrafos: [
        'La legibilidad se estima con fórmulas. Las más usadas en salud combinan la longitud de las oraciones con el número de sílabas por palabra [2]. El resultado suele expresarse como el grado escolar que se necesita para entender el texto.',
        'La Asociación Médica Estadounidense recomienda escribir la información para pacientes en sexto grado o menos [1]. Un estudio midió la legibilidad de materiales en línea sobre la lipoproteína a, un lípido que aumenta el riesgo cardiovascular [1]. Revisó los primeros 20 resultados de 10 búsquedas frecuentes y analizó 27 sitios únicos [1]. Excluyó los anuncios, los artículos de revistas científicas y los materiales dirigidos solo a profesionales [1]. Cada texto se midió con cinco fórmulas distintas, para obtener una estimación más robusta [1].',
        'El promedio fue de grado 12,2 [1]. Las universidades y el gobierno fueron los más legibles, con 9,0, y la prensa general la menos legible, con 13,0 [1]. Los materiales de la industria quedaron en 12,1, y los de fundaciones y organizaciones sin ánimo de lucro, en 12,8 [1]. Las universidades y el gobierno fueron significativamente más legibles que la industria, las fundaciones y la prensa [1]. Ninguna categoría llegó al sexto grado [1].',
        'Solo un sitio tuvo el sexto grado dentro de su intervalo de confianza [1]. Los autores advierten que la falta de materiales legibles puede afectar más a los pacientes con baja alfabetización en salud [1].',
      ],
    },
    {
      titulo: 'Ni el «lenguaje sencillo» basta por sí solo',
      parrafos: [
        'Otro estudio midió 240 textos sobre vacunas de fuentes públicas: resúmenes científicos, resúmenes en lenguaje sencillo, material de salud pública, resultados de ensayos y prospectos [2]. El 90,8 % quedó por encima del grado 8, la meta usada en el estudio, y el 94,6 % no llegó al puntaje recomendado en la escala de facilidad de lectura de Flesch [2].',
        'Los resúmenes en lenguaje sencillo mejoraron la legibilidad frente a los resúmenes científicos [2]. En las revisiones Cochrane, la facilidad de lectura subió de 25 a 37 puntos [2]. En otra revista científica, la mejora fue de 18 a 26 puntos [2]. Pero ninguno alcanzó los valores de referencia [2]. La meta para la población general es un puntaje de 60 o más en esa escala [2].',
        'La figura muestra una de las razones. Los resúmenes en lenguaje sencillo tenían oraciones casi tan largas como los científicos [2]. Llamar «sencillo» a un texto no lo vuelve sencillo si sus oraciones siguen siendo largas.',
        'Los autores dan recomendaciones concretas. Usar calculadoras de legibilidad. Preferir palabras cortas cuando sea posible. Y escribir oraciones de menos de catorce palabras [2].',
      ],
    },
    {
      titulo: 'En español también hay que medir',
      parrafos: [
        'Las fórmulas de legibilidad más conocidas se crearon para el inglés. Para el español existen medidas propias. Un estudio evaluó cuestionarios de salud en español con tres de ellas: Gilliam, Peña y Mountain; SOL; y Fernández-Huerta [5].',
        'Consideró adecuados los textos de sexto grado o más fáciles [5]. De cuatro cuestionarios, el más legible fue el único escrito originalmente en español [5]. Aun así, cumplió la recomendación en dos de las tres medidas, no en todas [5]. Otro cuestionario la cumplió solo en una [5]. Los demás eran traducciones de cuestionarios creados para hablantes de inglés, y la mayoría de sus puntajes fue más difícil de lo recomendado [5].',
        'La lección para un equipo de contenidos colombiano es práctica. Traducir un material extranjero no garantiza que sea claro en español. Es mejor escribir desde el origen para la audiencia local y medir con herramientas para español. Los autores concluyen que los cuestionarios futuros deben asegurar una legibilidad adecuada para dar una atención centrada en el paciente [5].',
      ],
    },
    {
      titulo: 'Accesibilidad: que todos puedan usar el sitio',
      parrafos: [
        'La claridad del texto es solo una parte. Un estudio evaluó 185 páginas de servicios de salud para personas que tuvieron un ataque cerebrovascular [3]. Usó una herramienta automática que compara cada página con las pautas WCAG [3]. Después de un ataque cerebrovascular son frecuentes las alteraciones del lenguaje, como la afasia, y los problemas cognitivos y de procesamiento visual [3]. Por eso esas personas son un buen ejemplo de lo que significa un sitio accesible.',
        'El 81,1 % tenía al menos un error, con una mediana de 5 errores por página [3]. El más común fueron los enlaces vacíos, que un lector de pantalla no puede leer, en el 49,7 % [3]. Le siguieron las imágenes con enlace sin texto alternativo, en el 41,6 %, y los formularios sin etiquetas, en el 35,7 % [3].',
        'Con una lista de chequeo para necesidades de comunicación y visión, aparecieron más problemas [3]. El 52,4 % no tenía un tamaño mínimo de letra ni opción para ajustarlo [3]. El 87,6 % tenía párrafos de 80 palabras o más [3]. El 20 % no cumplía el interlineado mínimo del texto principal [3]. Y solo 17 de 105 páginas publicaban una declaración de accesibilidad [3]. Casi todas tenían una legibilidad por encima del sexto grado [3].',
        'Los sitios del gobierno tuvieron menos problemas de accesibilidad que los del sector privado [3]. Para un laboratorio o una droguería, eso es una señal de alerta y también una oportunidad de hacerlo mejor.',
      ],
    },
    {
      titulo: 'Cómo escribir y revisar con estos criterios',
      parrafos: [
        'Escribir claro empieza por decidir lo esencial. Una idea por oración y un tema por párrafo. Oraciones cortas, de menos de catorce palabras cuando sea posible [2]. Párrafos breves, porque los de 80 palabras o más fueron un problema común [3].',
        'Las palabras técnicas se explican la primera vez o se cambian por otras comunes. Los títulos deben decir lo que viene, para que la persona encuentre lo que busca sin leerlo todo.',
        'La revisión combina herramientas y personas. Una calculadora de legibilidad para español da una primera medida [5]. Una herramienta automática de accesibilidad detecta enlaces vacíos e imágenes sin texto alternativo [3]. Y la prueba con lectores reales muestra lo que ninguna fórmula ve.',
        'Valencia rehízo la guía del inhalador con esos criterios: pasos numerados, oraciones cortas, cada imagen con su descripción y un video con subtítulos. La información médica no cambió. Lo que cambió fue cuántas personas pudieron usarla.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Legibilidad por tipo de fuente',
      alt: 'Tabla con el grado escolar promedio de legibilidad de materiales para pacientes sobre lipoproteína a, según el tipo de fuente.',
      columnas: ['Tipo de fuente', 'Grado escolar promedio', '¿Llega al sexto grado?'],
      filas: [
        ['Universidades o gobierno', '9,0', 'No'],
        ['Industria', '12,1', 'No'],
        ['Fundaciones y organizaciones sin ánimo de lucro', '12,8', 'No'],
        ['Prensa general', '13,0', 'No'],
        ['Todos los materiales', '12,2', 'No'],
      ],
      fuente: 'Pearson y otros, 2022 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Errores de accesibilidad más frecuentes',
      alt: 'Barras con el porcentaje de páginas de servicios de salud con cada error de accesibilidad: enlaces vacíos 49,7 %, imágenes con enlace sin texto alternativo 41,6 %, formularios sin etiqueta 35,7 %, imágenes sin texto alternativo 22,2 % y botones vacíos 21,6 %.',
      eje: 'Porcentaje de las 185 páginas evaluadas',
      barras: [
        { etiqueta: 'Enlaces vacíos', valor: 49.7, rotulo: '49,7 %', tono: 'alerta' },
        { etiqueta: 'Imágenes con enlace sin texto alternativo', valor: 41.6, rotulo: '41,6 %', tono: 'alerta' },
        { etiqueta: 'Formularios sin etiqueta', valor: 35.7, rotulo: '35,7 %', tono: 'normal' },
        { etiqueta: 'Imágenes sin texto alternativo', valor: 22.2, rotulo: '22,2 %', tono: 'normal' },
        { etiqueta: 'Botones vacíos', valor: 21.6, rotulo: '21,6 %', tono: 'normal' },
      ],
      nota: 'Errores detectados con una herramienta automática frente a las pautas WCAG.',
      fuente: 'Giummarra y otros, 2025 [3].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'Menos de catorce palabras',
      texto: 'Las oraciones largas son una de las causas principales de la mala legibilidad. Un resumen en lenguaje sencillo con oraciones largas sigue siendo difícil de leer.',
    },
    {
      tipo: 'esquema', despuesDe: 6, titulo: 'Revisión en cuatro pasos',
      alt: 'Cuatro pasos para revisar un contenido de salud: escribir corto, explicar los términos, medir la legibilidad y comprobar la accesibilidad.',
      nodos: [
        { icono: 'FileText', titulo: 'Escribir corto', efecto: 'Oraciones y párrafos breves', texto: 'Menos de catorce palabras por oración cuando sea posible [2].', tono: 'normal' },
        { icono: 'Lightbulb', titulo: 'Explicar términos', efecto: 'Sin palabras opacas', texto: 'Cada término técnico se explica o se cambia por uno común.', tono: 'normal' },
        { icono: 'Gauge', titulo: 'Medir legibilidad', efecto: 'Con medidas para español', texto: 'Fernández-Huerta u otra medida diseñada para el idioma [5].', tono: 'bien' },
        { icono: 'Eye', titulo: 'Comprobar accesibilidad', efecto: 'Enlaces, imágenes y letra', texto: 'Con una herramienta automática y con lectores reales [3].', tono: 'bien' },
      ],
      resultado: 'El contenido conserva su exactitud y llega a muchas más personas.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué pide la Resolución 1896 de 2023 sobre el medio de entrega de la información no publicitaria?',
      opciones: [
        { texto: 'Que sea siempre impreso y entregado en mano.', correcta: false, retro: 'Puede ser impreso o digital.' },
        { texto: 'Que sea lo más accesible posible para el destinatario.', correcta: true, retro: 'Correcto. Así lo exige la norma [4].' },
        { texto: 'Que sea siempre un video corto para redes sociales.', correcta: false, retro: 'La norma no impone un formato, sino accesibilidad.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'En el estudio de la lipoproteína a, ¿qué categoría de fuentes fue la más legible?',
      opciones: [
        { texto: 'Las universidades y el gobierno.', correcta: true, retro: 'Correcto, con un grado de 9,0, aún por encima del sexto [1].' },
        { texto: 'Los materiales publicados por la industria farmacéutica.', correcta: false, retro: 'La industria quedó en grado 12,1.' },
        { texto: 'Los artículos de la prensa general sobre salud.', correcta: false, retro: 'La prensa general fue la menos legible.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Cuál fue el error de accesibilidad más frecuente en las páginas de salud evaluadas?',
      opciones: [
        { texto: 'Los videos que no tenían ningún sonido.', correcta: false, retro: 'No fue el error más común.' },
        { texto: 'Los enlaces vacíos.', correcta: true, retro: 'Correcto, en casi la mitad de las páginas [3].' },
        { texto: 'Las páginas escritas en un idioma equivocado.', correcta: false, retro: 'El idioma no declarado fue poco frecuente.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Practica con una ficha real', texto: 'Abre la ficha del acetaminofén y elige un párrafo. Intenta reescribirlo con oraciones de menos de catorce palabras sin perder exactitud.', boton: 'Ver la ficha', ruta: '/vademecum/acetaminofen' },
    { titulo: 'Piensa en un paciente concreto', texto: 'El caso clínico de asma te ayuda a imaginar qué necesita entender una persona sobre su tratamiento y su inhalador.', boton: 'Ver el caso', ruta: '/casos-clinicos/asma' },
  ],
  ejemploResuelto: {
    titulo: 'Valencia reescribe un párrafo',
    enunciado: 'El párrafo original decía: «La adecuada técnica inhalatoria constituye un determinante fundamental de la eficacia terapéutica, por lo que se recomienda verificar sistemáticamente la correcta coordinación entre la activación del dispositivo y la inspiración».',
    pasos: [
      { titulo: 'Medir', accion: 'Cuenta 30 palabras en una sola oración.', porque: 'Las oraciones largas empeoran la legibilidad; se recomiendan menos de catorce palabras [2].' },
      { titulo: 'Simplificar', accion: 'Cambia «técnica inhalatoria» por «cómo usas el inhalador» y «eficacia terapéutica» por «que el medicamento funcione».', porque: 'Las palabras cortas y comunes facilitan la lectura [2].' },
      { titulo: 'Dividir', accion: 'Escribe: «Usar bien el inhalador ayuda a que el medicamento funcione. Presiona el inhalador mientras tomas aire».', porque: 'Una idea por oración es más fácil de seguir.' },
      { titulo: 'Verificar', accion: 'Pide al químico farmacéutico que confirme que el texto sigue siendo exacto.', porque: 'La información debe seguir correspondiendo a lo aprobado [4].' },
    ],
    conclusion: 'El mensaje es el mismo. Pero ahora lo puede entender una persona que lee con dificultad.',
  },
  practica: {
    titulo: 'La página del programa',
    objetivo: [2, 3, 4],
    enunciado: 'La página del programa de apoyo tiene párrafos de 120 palabras, un menú con íconos sin texto, fotos de los pasos sin descripción y una versión traducida de un folleto extranjero. Su legibilidad está en grado 13.',
    preguntas: [
      '¿Qué dice el grado 13 sobre la legibilidad de la página?',
      '¿Qué barreras de accesibilidad tiene?',
      '¿Qué harías con el folleto traducido?',
    ],
    pistas: [
      'Compáralo con el sexto grado recomendado.',
      'Piensa en lo que no puede leer un lector de pantalla.',
      'Recuerda el estudio de cuestionarios en español.',
    ],
    solucion: [
      'Está muy por encima del sexto grado recomendado para pacientes [1].',
      'Los íconos sin texto pueden ser enlaces vacíos y las fotos no tienen texto alternativo; los párrafos son demasiado largos [3].',
      'Reescribirlo para la audiencia local y medirlo con herramientas para español, porque las traducciones fueron menos legibles [5].',
    ],
  },
  caso: {
    titulo: 'El resumen en lenguaje sencillo',
    objetivo: [3],
    contexto: 'Un proveedor entrega un «resumen en lenguaje sencillo» de un estudio para el sitio del laboratorio. Tiene palabras comunes, pero sus oraciones promedian 25 palabras.',
    pregunta: '¿Qué haces antes de publicarlo?',
    opciones: [
      { texto: 'Lo publico tal cual, porque ya se llama lenguaje sencillo.', correcta: false, retro: 'Ese nombre no garantiza legibilidad.' },
      { texto: 'Pido acortar las oraciones y mido de nuevo su legibilidad.', correcta: true, retro: 'Correcto. Los resúmenes sencillos no siempre alcanzan la meta [2].' },
      { texto: 'Agrego más términos técnicos para que parezca más serio.', correcta: false, retro: 'Eso empeora la legibilidad del texto.' },
    ],
  },
  errores: [
    { error: 'Creer que un contenido exacto ya cumple.', correccion: 'La norma también exige que sea entendible y que el medio sea accesible [4].' },
    { error: 'Dar por sencillo un texto porque se llama así.', correccion: 'Los resúmenes en lenguaje sencillo mejoraron, pero no alcanzaron las metas de legibilidad [2].' },
    { error: 'Traducir un material extranjero sin adaptarlo.', correccion: 'El cuestionario más legible fue el escrito originalmente en español [5].' },
    { error: 'Publicar imágenes sin texto alternativo.', correccion: 'Fue uno de los errores más frecuentes en sitios de salud y bloquea a quien usa lector de pantalla [3].' },
    { error: 'Escribir párrafos largos y densos.', correccion: 'Casi nueve de cada diez páginas tenían párrafos de 80 palabras o más [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué cualidades exige la norma a la información no publicitaria?', respuesta: 'Que sea completa, veraz, verificable, comprensible y precisa, ajustada al destinatario.' },
    { objetivo: 2, pregunta: '¿Cuál fue el grado promedio de legibilidad de los materiales sobre lipoproteína a?', respuesta: 'Grado 12,2.' },
    { objetivo: 3, pregunta: '¿Qué longitud de oración recomiendan los autores del estudio sobre vacunas?', respuesta: 'Menos de catorce palabras.' },
    { objetivo: 4, pregunta: '¿Qué proporción de las páginas de salud tenía al menos un error de accesibilidad?', respuesta: 'El 81,1 %.' },
  ],
  resumen: [
    'La norma exige que la información sea entendible y que el medio sea lo más accesible posible [4].',
    'La mayoría de los materiales de salud en línea supera con amplitud el sexto grado recomendado [1,2].',
    'En español hay que escribir desde el origen y medir con herramientas propias del idioma [5].',
    'Los errores de accesibilidad más comunes son enlaces vacíos, imágenes sin texto alternativo y letra pequeña [3].',
  ],
  referencias: [PEARSON, MILLAR, GIUMMARRA, RES1896, LEE2022],
  keywords: ['lenguaje claro', 'legibilidad', 'accesibilidad web', 'WCAG', 'alfabetización en salud', 'marketing digital farmacéutico'],
};
