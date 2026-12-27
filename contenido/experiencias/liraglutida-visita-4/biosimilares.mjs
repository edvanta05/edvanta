/**
 * Unidad 4, clase 10. Biosimilares y comparabilidad: qué significa para la
 * liraglutida.
 *
 * Leídos completos: el Decreto 1782 de 2014 y la Resolución 4490 de 2016, con
 * la Resolución 553 de 2017 que la modificó, en el normograma del INVIMA; las
 * guías de la OMS para evaluar biosimilares, anexo 3 del informe técnico 1043;
 * la sección 2 y el apartado de trazabilidad de la ficha técnica europea de la
 * liraglutida para diabetes tipo 2. En PMC: Mascarenhas-Melo y otros, 2024,
 * con sus figuras 2 y 4; Liu y otros, 2023, con su figura 3; De Groot y otros,
 * 2025. Resúmenes completos de Esteghamati y otros, Krishnan y otros, Tang y
 * otros, y Kim y otros en PubMed.
 *
 * La clase no afirma cómo clasifica el INVIMA cada liraglutida que llega al
 * país: eso lo dice el registro sanitario de cada producto. Los productos de
 * los ensayos citados se nombran por el país donde se estudiaron, sin marca.
 *
 * Julián y la endocrinóloga de esta clase son ficticios.
 */
import {
  MASCARENHAS, OMS_BIOSIMILARES, DEC1782, RES4490, EMA_DIABETES,
  LIU_BIOEQUIVALENCIA, TANG, DE_GROOT, KIM_MAPEO, ESTEGHAMATI, KRISHNAN,
} from './fuentes.mjs';
import { BIOSIMILARES } from './presentaciones.mjs';

export default {
  titulo: 'Biosimilares y comparabilidad: qué significa para la liraglutida',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la décima clase del Curso de liraglutida para visitadores médicos. Con ella empieza la última unidad, dedicada a comunicar con responsabilidad. Hoy vas a entender qué es un biosimilar y por qué no es un genérico. Vas a ver cómo evalúa el INVIMA un medicamento biológico. Y vas a saber por qué el lote de cada pluma importa tanto.',
  },
  objetivo: 'Al terminar vas a poder explicar qué es un biosimilar, cómo se evalúa en Colombia y por qué importa la trazabilidad del lote.',
  gancho: {
    titulo: 'La caja que trajo el paciente',
    texto: 'Julián visita consultorios de endocrinología en Bucaramanga. Una tarde, una endocrinóloga le muestra la caja de otra liraglutida que le trajo un paciente. Cuesta menos que la que ella conoce. Le pregunta sin rodeos si es un genérico y si es lo mismo. Julián siente la tentación de responder rápido. Pero un sí o un no, sin más, puede ser falso. Hoy vas a aprender lo que él necesita saber para contestar bien.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/requisitos-de-datos-de-un-biosimilar-y-del-producto-de-referencia.webp', ancho: 767, alto: 219,
      credito: { fuente: 'Mascarenhas-Melo F, Diaz M, Gonçalves MBS, et al. Pharmaceuticals (Basel). 2024;17(2):235, figura 2', url: 'https://doi.org/10.3390/ph17020235', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Esquema de dos filas. Arriba, el biológico original pasa de los estudios de calidad a estudios no clínicos y a estudios clínicos de seguridad, eficacia, farmacocinética, farmacodinamia e inmunogenicidad. Abajo, el biosimilar hace estudios comparativos de calidad, comparativos no clínicos y comparativos clínicos. Las dos filas terminan en la gestión de riesgos.',
      pie: 'Los datos que pide un biológico nuevo y los que pide un biosimilar. El biosimilar pone el peso en comparar con el producto de referencia, desde la calidad hasta la clínica [1].',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/incertidumbre-residual-en-las-etapas-de-comparabilidad.webp', ancho: 750, alto: 573,
      credito: { fuente: 'Mascarenhas-Melo F, Diaz M, Gonçalves MBS, et al. Pharmaceuticals (Basel). 2024;17(2):235, figura 4', url: 'https://doi.org/10.3390/ph17020235', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Gráfico con un eje vertical de incertidumbre residual y un eje horizontal de etapas de comparabilidad. La etapa 1, comparabilidad analítica, está arriba a la izquierda. La etapa 2, no clínica, en el centro. La etapa 3, clínica, abajo a la derecha.',
      pie: 'Cada etapa del ejercicio de comparabilidad reduce la incertidumbre que queda. Los estudios clínicos resuelven lo que las etapas anteriores no aclararon [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/bioequivalencia-de-una-liraglutida-con-la-de-referencia.webp', ancho: 372, alto: 217,
      credito: { fuente: 'Liu C, Xu H, Yuan F, et al. Front Pharmacol. 2023;14:1326865, figura 3', url: 'https://doi.org/10.3389/fphar.2023.1326865', licencia: 'CC BY 4.0', cambios: 'Se recortó el panel C de la figura y se convirtió a formato web.' },
      alt: 'Tres líneas horizontales con un punto en el centro de cada una: concentración máxima, área bajo la curva hasta la última muestra y área extrapolada al infinito. Los tres puntos quedan cerca de 103 por ciento y sus intervalos caben entre las líneas punteadas de 80 y 125 por ciento.',
      pie: 'Bioequivalencia de una liraglutida fabricada en la bacteria Escherichia coli frente al producto de referencia, en 36 voluntarios sanos. Los intervalos de confianza del 90 % quedaron entre 80 y 125 % [6].',
    },
  ],
  activacion: [
    { pregunta: '¿Un biosimilar es lo mismo que un genérico?', respuesta: 'No. Un genérico demuestra que su molécula es igual y que es bioequivalente. Para un biológico eso no basta: la OMS pide un ejercicio completo de comparabilidad [2].' },
    { pregunta: 'Si dos plumas dicen liraglutida, ¿da igual cuál se anote en la historia clínica?', respuesta: 'No. Para un biológico se registra el nombre del producto y el lote. Sin esos datos no se puede saber qué producto recibió el paciente [2,5].' },
  ],
  objetivos: [
    'Diferenciar un biosimilar de un genérico y explicar qué es un producto de referencia.',
    'Describir las etapas del ejercicio de comparabilidad y lo que aporta cada una.',
    'Explicar cómo evalúa el INVIMA un medicamento biológico según el Decreto 1782 de 2014.',
    'Interpretar la evidencia publicada de otras liraglutidas sin extrapolarla a un producto distinto.',
    'Explicar por qué el nombre del producto, el fabricante y el lote deben quedar registrados.',
  ],
  conceptos: [
    { icono: 'Award', termino: 'Producto de referencia', definicion: 'Biológico aprobado con un expediente completo de calidad, seguridad y eficacia. Es el comparador de un biosimilar [2].' },
    { icono: 'Layers', termino: 'Biosimilar', definicion: 'Producto biológico que demostró ser altamente similar a un producto de referencia ya aprobado, en calidad, seguridad y eficacia [2].' },
    { icono: 'Microscope', termino: 'Ejercicio de comparabilidad', definicion: 'Comparación escalonada y secuencial, desde la caracterización del principio activo hasta la fase clínica [3].' },
    { icono: 'ShieldCheck', termino: 'Inmunogenicidad', definicion: 'Capacidad de un medicamento de provocar una respuesta inmune, como anticuerpos contra el fármaco [4].' },
    { icono: 'Tag', termino: 'Trazabilidad', definicion: 'Poder identificar qué producto y qué lote recibió un paciente. La ficha pide registrar el nombre y el lote [5].' },
  ],
  mapa: {
    centro: 'Biosimilares de liraglutida',
    ramas: [
      { titulo: 'Qué es', icono: 'Layers', nodos: ['Altamente similar', 'No es un genérico', 'Producto de referencia'] },
      { titulo: 'Comparabilidad', icono: 'Microscope', nodos: ['Calidad', 'Etapa no clínica', 'Etapa clínica'] },
      { titulo: 'En Colombia', icono: 'Landmark', nodos: ['Decreto 1782 de 2014', 'Tres rutas', 'Guía de inmunogenicidad'] },
      { titulo: 'Evidencia', icono: 'BarChart3', nodos: ['Bioequivalencia', 'No inferioridad en HbA1c', 'Cada producto, su evidencia'] },
      { titulo: 'Trazabilidad', icono: 'Tag', nodos: ['Nombre del producto', 'Fabricante', 'Lote'] },
    ],
  },
  secciones: [
    {
      titulo: 'Por qué un biológico no se copia como un genérico',
      parrafos: [
        'Un genérico de síntesis química se aprueba con dos pruebas centrales. Demuestra que su molécula es la misma y que es bioequivalente al producto de referencia. Con eso se infiere que tendrá el mismo efecto terapéutico [2].',
        'La OMS dice que ese camino no sirve para los biosimilares. Los productos biológicos suelen ser proteínas grandes y complejas. Son más difíciles de caracterizar y de fabricar que una molécula pequeña [2]. Por eso un biosimilar no es un genérico.',
        'La OMS define el biosimilar como un producto biológico que demostró ser altamente similar a un producto de referencia ya aprobado. La similitud se demuestra en calidad, seguridad y eficacia [2]. El producto de referencia debe haberse aprobado con un expediente completo. Y el biosimilar debe tener la misma posología y la misma vía de administración [2].',
        'La liraglutida de referencia es un análogo del GLP-1 humano. Se produce con tecnología de ADN recombinante en la levadura Saccharomyces cerevisiae [5]. Por eso su ficha pide registrar con claridad el nombre y el lote del producto aplicado [5].',
        'En Colombia, el Decreto 1782 de 2014 define los medicamentos biológicos como los derivados de organismos o células vivas o de sus partes. A los que se obtienen por ADN recombinante, transgénesis o hibridomas los llama biotecnológicos [3]. El mismo decreto define el medicamento de referencia: el autorizado por el INVIMA o por otra agencia de referencia con un expediente completo [3].',
      ],
    },
    {
      titulo: 'La comparabilidad, paso a paso',
      parrafos: [
        'Todo empieza por conocer a fondo el producto de referencia. Después viene el ejercicio de comparabilidad, con métodos analíticos sensibles y complementarios entre sí. Busca demostrar similitud estructural, funcional y clínica [2].',
        'El Decreto 1782 lo describe como un proceso escalonado y secuencial. Va desde la caracterización del principio activo hasta las fases preclínica y clínica. Las diferencias que aparezcan deben explicarse y justificarse, y la Sala Especializada del INVIMA evalúa su relevancia clínica [3].',
        'La lógica es reducir la duda en cada etapa. Si la calidad y la función son muy parecidas, queda poca incertidumbre para la etapa clínica [1]. La OMS acepta que un ensayo comparativo de eficacia puede no ser necesario si las etapas anteriores ya dieron suficiente evidencia [2].',
        'Cuando se hace un ensayo clínico comparativo, la OMS prefiere el diseño de equivalencia. Acepta el de no inferioridad si se justifica. En cualquier caso, el margen debe definirse antes del estudio y justificarse por su relevancia clínica [2].',
        'La inmunogenicidad tiene un lugar propio. Para un medicamento de uso crónico, la OMS considera aceptables en general seis meses de datos para descartar una inmunogenicidad excesiva [2]. La guía colombiana recuerda que, en general, la vía subcutánea se asocia con más inmunogenicidad que la intramuscular o la intravenosa [4].',
      ],
    },
    {
      titulo: 'Cómo evalúa el INVIMA un medicamento biológico',
      parrafos: [
        'La evaluación farmacológica es función exclusiva de la Sala Especializada de Medicamentos y Productos Biológicos del INVIMA. Revisa la eficacia y la seguridad, y dentro de la seguridad incluye la inmunogenicidad [3].',
        'El decreto ofrece tres rutas: la del expediente completo, la de la comparabilidad y la abreviada de comparabilidad. El estándar no cambia con la ruta: la Sala debe evaluar con el mismo rigor en las tres [3].',
        'Hay información que se pide en todas las rutas. Incluye el proceso y el lugar de producción, el sistema de expresión, la identidad, la potencia, las propiedades fisicoquímicas, la actividad biológica y la pureza. También las pruebas de inmunogenicidad y un plan de gestión de riesgo [3].',
        'En la ruta de comparabilidad, el producto de referencia puede venir de otra agencia. El decreto acepta, entre otras, la EMA, la ANVISA, la ANMAT y los países de alta vigilancia sanitaria de la OCDE [3]. La ruta abreviada solo aplica a principios activos bien caracterizados, con mucha experiencia clínica y farmacovigilancia robusta [3].',
        'La Resolución 4490 de 2016 adoptó la guía de inmunogenicidad. Dice que la extensión de los estudios clínicos de inmunogenicidad depende de cuán similar es el producto en lo fisicoquímico y lo funcional. También obliga al titular a vigilar después de la venta los eventos ligados a la inmunogenicidad, incluidos los anticuerpos antifármaco [4]. La guía rige desde el 19 de agosto de 2017 [4].',
        'Un detalle útil para el visitador está en el artículo 19. El número de registro sanitario de un biológico lleva las letras MB, y el de un biotecnológico, MBT [3].',
      ],
    },
    {
      titulo: 'Tres maneras de fabricar una liraglutida',
      parrafos: [
        'La liraglutida de referencia se fabrica con ADN recombinante en levadura [5]. No es la única forma. Un estudio chino de 2023 evaluó una liraglutida que produce la cadena del péptido en la bacteria Escherichia coli. Después le agrega la cadena de ácido graso en el laboratorio [6].',
        'Ese producto se comparó con el de referencia en 36 voluntarios sanos, con una sola dosis de cada uno. Las concentraciones fueron casi iguales: la razón fue de 103,73 % para la concentración máxima y de 103,01 % para el área bajo la curva. Los intervalos de confianza del 90 % quedaron entre 80 y 125 % [6]. Según los autores, se aprobó en China en marzo de 2023 [6].',
        'La tercera vía es la síntesis química del péptido. En Estados Unidos, una liraglutida genérica sintética recibió la aprobación provisional de la FDA el 21 de junio de 2024 [7]. Allí, la guía para genéricos de péptidos sintéticos menciona de forma expresa a la liraglutida [8].',
        'La FDA exige un control estricto de impurezas. Toda impureza propia del genérico entre 0,1 y 0,5 % del principio activo debe evaluarse por su riesgo inmunogénico. También la que supere el nivel del producto de referencia. Y exige al menos dos métodos complementarios [8].',
        'La investigación reciente apoya esos controles. Un método de mapeo de péptidos por espectrometría de masas permitió demostrar que la secuencia sintética era igual a la recombinante [9]. Un ensayo con células inmunes de sangre humana no encontró diferencias significativas de inmunogenicidad innata entre una liraglutida sintética y la recombinante [7].',
        'Cómo clasifica el INVIMA cada liraglutida que llega al país lo dice su registro sanitario. El visitador no lo supone ni lo deduce del precio. Lo lee.',
      ],
    },
    {
      titulo: 'Lo que muestran los ensayos de biosimilares',
      parrafos: [
        'Dos ensayos de fase 3 compararon biosimilares de liraglutida con el producto de referencia en diabetes tipo 2. Los dos usaron un diseño de no inferioridad, con un margen de 0,4 puntos de HbA1c fijado antes de empezar [10,11].',
        'En Irán, 300 adultos con diabetes mal controlada recibieron el biosimilar o el producto de referencia, 1,8 mg al día durante 26 semanas. La HbA1c bajó 1,76 puntos con el biosimilar y 1,59 con el de referencia. La diferencia fue de menos 0,18, y su intervalo de confianza no cruzó el margen. Ningún paciente desarrolló anticuerpos contra la liraglutida [10].',
        'En India, el ensayo duró 24 semanas. La HbA1c bajó 1,09 puntos con el biosimilar y 1,04 con el de referencia. El límite superior del intervalo quedó por debajo del margen de 0,4, con una p de 0,0003. La seguridad fue comparable [11].',
        'Estos resultados enseñan cómo se demuestra la similitud clínica: con un margen definido antes y justificado [2]. Pero tienen un límite claro. Cada resultado pertenece al producto que se estudió. No se puede usar el ensayo de un biosimilar para respaldar otro producto, aunque tenga el mismo nombre genérico.',
      ],
    },
    {
      titulo: 'Trazabilidad: el nombre y el lote',
      parrafos: [
        'La ficha de la liraglutida lo dice en su apartado de trazabilidad. Para mejorar la trazabilidad de los biológicos, se deben registrar con claridad el nombre y el lote del producto administrado [5].',
        'La OMS explica por qué. Un biosimilar suele tener el mismo nombre genérico que su producto de referencia. Además del nombre genérico, el reporte de una reacción adversa con cualquier biológico debe incluir el nombre comercial, el fabricante y el lote [2]. El lote es parte de la información de producción y es crítico cuando aparece un problema con un producto [2].',
        'El Decreto 1782 pide lo mismo desde otro ángulo. El titular de un biológico debe tener un plan de gestión de riesgos y farmacovigilancia activa. Además, debe incorporar una tecnología que permita identificar el producto en cualquier punto de la cadena de distribución [3].',
        'La OMS deja a cada autoridad nacional las reglas sobre intercambio y sustitución entre biosimilares y producto de referencia [2]. El visitador no promueve cambios de un producto a otro. Esa decisión es del médico, dentro de lo que permitan las normas.',
        'Vuelve a Bucaramanga. Julián no dice que es igual ni que es peor. Explica que una liraglutida distinta a la de referencia debe demostrar su similitud en el registro sanitario. Ofrece revisar con ella el registro de ese producto. Y le recuerda que, si el paciente cambia de producto, conviene anotar el nombre y el lote de cada uno.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Genérico de síntesis química y biosimilar',
      alt: 'Tabla de tres columnas que compara un genérico de síntesis química con un biosimilar en cuatro aspectos: la molécula, lo que se demuestra, los estudios clínicos y el nombre.',
      columnas: ['Aspecto', 'Genérico de síntesis química', 'Biosimilar'],
      filas: [
        ['La molécula', 'Pequeña y fácil de caracterizar', 'Grande, compleja y más difícil de caracterizar [2]'],
        ['Lo que se demuestra', 'Molécula igual y bioequivalencia [2]', 'Similitud alta en calidad, seguridad y eficacia [2]'],
        ['Estudios clínicos', 'Por lo general, solo bioequivalencia [2]', 'Comparativos; su extensión depende de la incertidumbre que quede [2]'],
        ['El nombre', 'Mismo nombre genérico', 'Suele tener el mismo nombre genérico; se identifica por su nombre comercial [2]'],
      ],
      fuente: 'Guías de la OMS para evaluar biosimilares, 2022 [2].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Las tres rutas del Decreto 1782 de 2014',
      alt: 'Tabla de tres filas: ruta del expediente completo, ruta de la comparabilidad y ruta abreviada de comparabilidad, con lo que pide cada una además de la información común.',
      columnas: ['Ruta', 'Qué pide además de la información común'],
      filas: [
        ['Expediente completo', 'Estudios preclínicos y ensayos clínicos propios en desenlaces clínicos relevantes [3]'],
        ['Comparabilidad', 'Un ejercicio de comparabilidad escalonado frente a un producto de referencia [3]'],
        ['Abreviada de comparabilidad', 'Principio activo bien caracterizado, mucha experiencia clínica y farmacovigilancia robusta [3]'],
      ],
      fuente: 'Decreto 1782 de 2014, artículos 5 a 9 [3].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3, titulo: 'El marco de los biológicos en Colombia',
      alt: 'Línea de tiempo con cinco hitos: el Decreto 1782 en septiembre de 2014, la Resolución 4490 en septiembre de 2016, la Resolución 553 en marzo de 2017, el inicio de la guía de inmunogenicidad en agosto de 2017 y la guía actual de la OMS en 2022.',
      hitos: [
        { cuando: 'Septiembre de 2014', titulo: 'Decreto 1782', texto: 'Requisitos para evaluar los medicamentos biológicos en el registro sanitario [3].' },
        { cuando: 'Septiembre de 2016', titulo: 'Resolución 4490', texto: 'Adopta la guía de evaluación de la inmunogenicidad [4].' },
        { cuando: 'Marzo de 2017', titulo: 'Resolución 553', texto: 'Modifica la guía, entre otros puntos en la vigilancia después de la venta [4].' },
        { cuando: '19 de agosto de 2017', titulo: 'Empieza a regir la guía', texto: 'Fecha de vigencia fijada en su artículo 8 [4].', tono: 'bien' },
        { cuando: '2022', titulo: 'Guías actuales de la OMS', texto: 'Actualización de las recomendaciones para evaluar biosimilares [2].' },
      ],
      nota: 'El decreto ordena adoptar las últimas versiones de las recomendaciones de la OMS para evaluar productos bioterapéuticos similares.',
      fuente: 'Decreto 1782 de 2014, Resolución 4490 de 2016 y guías de la OMS [2,3,4].',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Reducción de HbA1c en dos ensayos de biosimilares de liraglutida',
      alt: 'Barras horizontales de reducción de HbA1c: ensayo de Irán, biosimilar 1,76 y referencia 1,59 puntos; ensayo de India, biosimilar 1,09 y referencia 1,04 puntos.',
      eje: 'Reducción de HbA1c en puntos porcentuales',
      barras: [
        { etiqueta: 'Irán, biosimilar, 26 semanas', valor: 1.76, rotulo: '1,76', tono: 'bien' },
        { etiqueta: 'Irán, referencia, 26 semanas', valor: 1.59, rotulo: '1,59', tono: 'normal' },
        { etiqueta: 'India, biosimilar, 24 semanas', valor: 1.09, rotulo: '1,09', tono: 'bien' },
        { etiqueta: 'India, referencia, 24 semanas', valor: 1.04, rotulo: '1,04', tono: 'normal' },
      ],
      nota: 'Las dos comparaciones son dentro de cada ensayo. No se comparan los ensayos entre sí, porque tienen pacientes y duraciones distintas.',
      fuente: 'Esteghamati y otros, 2023, y Krishnan y otros, 2024 [10,11].',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta', titulo: 'Nombre y lote, siempre',
      texto: 'Con un biológico se anota el nombre del producto y su lote. El nombre genérico solo no basta para saber qué recibió el paciente [2,5].',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: 'Cuando un médico pregunta si otra liraglutida es lo mismo',
      alt: 'Flujo de tres preguntas: si el producto tiene registro sanitario del INVIMA, qué dice ese registro y si el médico quiere cambiar a un paciente de producto.',
      preguntas: [
        {
          pregunta: '¿Tiene registro sanitario del INVIMA?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Revisa en ese registro las indicaciones y las condiciones aprobadas [3].', tono: 'bien' },
            { cuando: 'No o no se sabe', hacer: 'No opines sobre su calidad; sugiere verificarlo en la consulta pública del INVIMA.', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿El médico pide comparar resultados?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Cita solo la evidencia del producto concreto, no la de otro con el mismo nombre genérico [10,11].', tono: 'normal' },
            { cuando: 'No', hacer: 'Responde lo que pregunta, sin descalificar al otro producto.', tono: 'normal' },
          ],
        },
        {
          pregunta: '¿Va a cambiar a un paciente de producto?',
          respuestas: [
            { cuando: 'Sí', hacer: 'La decisión es suya; recuerda anotar el nombre y el lote de cada producto [2,5].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Recuerda igual la trazabilidad del producto que ya usa [5].', tono: 'normal' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Por qué la OMS dice que el camino de los genéricos no sirve para aprobar un biosimilar?',
      opciones: [
        { texto: 'Porque los biológicos son moléculas grandes y complejas, difíciles de caracterizar.', correcta: true, retro: 'Correcto. Por eso no basta con mostrar molécula igual y bioequivalencia [2].' },
        { texto: 'Porque los biosimilares se venden siempre más caros que su producto de referencia.', correcta: false, retro: 'El precio no es el criterio. La razón es la complejidad de la molécula y de su fabricación [2].' },
        { texto: 'Porque un biosimilar puede usar otra dosis y otra vía distinta a la del producto de referencia.', correcta: false, retro: 'Al revés: la posología y la vía deben ser las mismas del producto de referencia [2].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Qué dice el Decreto 1782 sobre el rigor de la evaluación en sus tres rutas?',
      opciones: [
        { texto: 'Que la ruta abreviada tiene un estándar menor de calidad y seguridad.', correcta: false, retro: 'El decreto dice lo contrario: el estándar no depende de la ruta [3].' },
        { texto: 'Que el rigor es el mismo, sin importar la ruta que se escoja.', correcta: true, retro: 'Correcto. La Sala Especializada evalúa con el mismo rigor en las tres rutas [3].' },
        { texto: 'Que solo la ruta del expediente completo evalúa la inmunogenicidad.', correcta: false, retro: 'Las pruebas de inmunogenicidad son parte de la información común a las tres rutas [3].' },
      ],
    },
    {
      despuesDe: 6, objetivo: 5,
      pregunta: '¿Qué datos debe tener un reporte de reacción adversa de un biológico, según la OMS?',
      opciones: [
        { texto: 'Solo el nombre genérico, porque es igual en todos los productos.', correcta: false, retro: 'Ese es justo el problema: el nombre genérico suele ser el mismo y no identifica el producto [2].' },
        { texto: 'El nombre genérico y el país de origen del producto aplicado.', correcta: false, retro: 'La OMS dice que el país de origen no es estrictamente necesario [2].' },
        { texto: 'Nombre genérico, nombre comercial, fabricante y número de lote.', correcta: true, retro: 'Correcto. Con esos datos se sabe qué producto recibió el paciente [2].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa la ficha de la molécula', texto: 'Abre la ficha de la liraglutida en el vademécum y fíjate en cómo se presenta el principio activo y su origen.', boton: 'Ver la ficha', ruta: '/vademecum/liraglutida' },
    { titulo: 'Pon a prueba lo que sabes', texto: 'Resuelve el examen de asuntos regulatorios y repasa cómo se evalúa un registro sanitario.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Julián prepara su respuesta',
    enunciado: 'La endocrinóloga de Bucaramanga quiere saber si la otra liraglutida es un genérico y si es lo mismo. Julián tiene dos días antes de volver a verla [2,3].',
    pasos: [
      { titulo: 'Corregir el término', accion: 'Explica que un producto de liraglutida distinto al de referencia no se aprueba como un genérico común.', porque: 'La OMS dice que el camino de los genéricos no sirve para los biológicos [2].' },
      { titulo: 'Ir al registro', accion: 'Busca el registro sanitario del otro producto en la consulta pública del INVIMA.', porque: 'Las indicaciones y condiciones aprobadas son las de cada registro [3].' },
      { titulo: 'Separar la evidencia', accion: 'Si el médico pide estudios, cita solo los del producto concreto.', porque: 'El ensayo de un biosimilar no respalda a otro producto, aunque comparta nombre genérico [10,11].' },
      { titulo: 'Cerrar con la trazabilidad', accion: 'Recuerda anotar el nombre y el lote si el paciente cambia de producto.', porque: 'La ficha y la OMS lo piden para los biológicos [2,5].' },
    ],
    conclusion: 'Julián no dice que es igual ni que es peor. Da a la endocrinóloga los criterios para decidir y la forma de rastrear lo que recibe su paciente.',
  },
  practica: {
    titulo: 'Tres frases para revisar',
    objetivo: [2, 4],
    enunciado: 'Un compañero de Julián prepara una presentación sobre otras liraglutidas. Le pide revisar tres frases antes de usarlas [10].',
    preguntas: [
      '«Como fue bioequivalente en voluntarios sanos, ya se probó en pacientes.»',
      '«El biosimilar de Irán fue superior, porque bajó más la HbA1c.»',
      '«Todas las liraglutidas que tienen el mismo nombre genérico tienen la misma evidencia.»',
    ],
    pistas: [
      'Piensa en lo que mide un estudio de bioequivalencia y en quiénes participaron.',
      'Revisa qué diseño tenía el ensayo y qué buscaba demostrar.',
      'Recuerda a qué producto pertenece cada resultado.',
    ],
    solucion: [
      'Falsa. La bioequivalencia compara concentraciones en sangre; el estudio fue en 36 voluntarios sanos, no en pacientes [6].',
      'Falsa. Fue un ensayo de no inferioridad: demostró que no era peor dentro de un margen de 0,4, no que fuera superior [10].',
      'Falsa. Cada resultado pertenece al producto estudiado y no se traslada a otro con el mismo nombre genérico [10,11].',
    ],
  },
  caso: {
    titulo: 'La pregunta del farmacéutico de hospital',
    objetivo: [3],
    contexto: 'Un químico farmacéutico de un hospital de Bucaramanga le pregunta a Julián si el INVIMA aprueba más fácil los biosimilares que entran por la ruta abreviada [3].',
    pregunta: '¿Qué responde Julián?',
    opciones: [
      { texto: 'Que sí, porque esa ruta exige menos estudios y un estándar menor.', correcta: false, retro: 'El decreto dice que el estándar no depende de la ruta y que el rigor es el mismo [3].' },
      { texto: 'Que el estándar es el mismo; la ruta abreviada exige un principio activo muy caracterizado y con experiencia.', correcta: true, retro: 'Correcto. Además debe demostrar que es altamente similar con métodos analíticos de última generación [3].' },
      { texto: 'Que la ruta abreviada no existe y todos los biológicos necesitan un expediente completo.', correcta: false, retro: 'El decreto contempla tres rutas: completa, comparabilidad y abreviada de comparabilidad [3].' },
    ],
  },
  errores: [
    { error: 'Llamar genérico a cualquier liraglutida que no sea la de referencia.', correccion: 'Un biológico no se aprueba por el camino de los genéricos. Hay que mirar cómo se evaluó cada producto [2].' },
    { error: 'Decir que un biosimilar es idéntico al producto de referencia.', correccion: 'Se exige que sea altamente similar, sin diferencias clínicas relevantes. Idéntico no es el término correcto [2].' },
    { error: 'Usar el ensayo de un biosimilar para respaldar otro producto.', correccion: 'Cada resultado pertenece al producto estudiado, aunque comparta el nombre genérico [10,11].' },
    { error: 'Anotar solo el nombre genérico en un reporte de evento adverso.', correccion: 'Se registran el nombre comercial, el fabricante y el lote. Sin ellos no se sabe qué producto fue [2,5].' },
    { error: 'Sugerir al médico que cambie a sus pacientes de producto.', correccion: 'El intercambio depende de las normas de cada país y de la decisión del médico. El visitador no lo promueve [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué condición debe cumplir un producto de referencia?', respuesta: 'Haberse aprobado con un expediente completo de calidad, seguridad y eficacia.' },
    { objetivo: 2, pregunta: '¿Qué diseño de ensayo clínico prefiere la OMS para comparar un biosimilar?', respuesta: 'El de equivalencia, con márgenes definidos antes y justificados por su relevancia clínica.' },
    { objetivo: 2, pregunta: '¿Cuántos meses de datos de inmunogenicidad acepta en general la OMS para un uso crónico?', respuesta: 'Seis meses, aunque en algunos casos puede pedir más.' },
    { objetivo: 3, pregunta: '¿Qué letras lleva el registro sanitario de un medicamento biotecnológico?', respuesta: 'MBT; los biológicos llevan MB.' },
    { objetivo: 3, pregunta: '¿Desde cuándo rige la guía de inmunogenicidad de la Resolución 4490 de 2016?', respuesta: 'Desde el 19 de agosto de 2017.' },
    { objetivo: 4, pregunta: '¿Cuánto bajó la HbA1c con el biosimilar en el ensayo de India?', respuesta: '1,09 puntos, frente a 1,04 con el producto de referencia, en 24 semanas.' },
    { objetivo: 4, pregunta: '¿Qué controla la FDA en una liraglutida genérica sintética?', respuesta: 'Las impurezas: las propias del genérico entre 0,1 y 0,5 % deben evaluarse por su riesgo inmunogénico.' },
    { objetivo: 5, pregunta: '¿Qué pide el Decreto 1782 para identificar un biológico en la cadena de distribución?', respuesta: 'Incorporar una tecnología que lo identifique en cualquier punto de la cadena.' },
  ],
  resumen: [
    'Un biosimilar no es un genérico: debe demostrar que es altamente similar a su producto de referencia en calidad, seguridad y eficacia [2].',
    'La comparabilidad va por etapas, de la calidad a la clínica, y cada etapa reduce la incertidumbre [1,3].',
    'En Colombia, el Decreto 1782 de 2014 ofrece tres rutas con el mismo rigor, y la guía de inmunogenicidad rige desde agosto de 2017 [3,4].',
    'Hay liraglutidas recombinantes en levadura o en bacteria y sintéticas; la evidencia de cada una no se traslada a otra [6,7,10,11].',
    'Con un biológico se registran el nombre del producto, el fabricante y el lote [2,5].',
  ],
  presentaciones: BIOSIMILARES,
  referencias: [MASCARENHAS, OMS_BIOSIMILARES, DEC1782, RES4490, EMA_DIABETES, LIU_BIOEQUIVALENCIA, TANG, DE_GROOT, KIM_MAPEO, ESTEGHAMATI, KRISHNAN],
  keywords: ['biosimilar de liraglutida', 'liraglutida biosimilar', 'qué es un biosimilar', 'biosimilar y genérico', 'ejercicio de comparabilidad', 'Decreto 1782 de 2014', 'Resolución 4490 de 2016', 'inmunogenicidad de biológicos', 'trazabilidad del lote', 'liraglutida genérica', 'registro sanitario de biológicos', 'medicamentos biotecnológicos'],
};
