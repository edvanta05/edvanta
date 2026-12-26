/**
 * Unidad 4, clase 1. Biosimilares y comparabilidad: qué significa para la
 * liraglutida.
 *
 * Leídos en PMC: Mai y otros, 2021, resumen, métodos de inmunogenicidad y
 * límites, con su figura 2; Esteghamati y otros, 2023, resumen, tamaño de
 * muestra, inmunogenicidad y límites; Mascarenhas-Melo y otros, 2024, partes
 * de definición, genéricos, trazabilidad y nocebo, con su figura 2; Kopp y
 * otros, 2026, resumen, afiliaciones y límites; Teli y otros, 2026, resumen y
 * parte regulatoria. En CIMA: la ficha europea de la liraglutida para
 * diabetes, secciones 2 y 4.4.
 *
 * El Decreto 1782 de 2014 y la Resolución 1896 de 2023 se citan por la lectura
 * que ya hicieron las clases de marketing farmacéutico y de asuntos
 * regulatorios de este repositorio. No se volvieron a abrir para esta clase.
 *
 * La clase no dice qué liraglutidas tienen registro en Colombia: no se
 * consultó el registro del Invima.
 *
 * Patricia y el jefe de farmacia son ficticios.
 */
import { MAI, MASCARENHAS, FICHA_DIABETES, TELI, ESTEGHAMATI, DEC1782, KOPP, RES1896 } from './fuentes.mjs';

export default {
  titulo: 'Biosimilares y comparabilidad: qué significa para la liraglutida',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la décima clase del Curso de liraglutida para visitadores médicos. Empieza la última unidad, la de comunicación responsable. Hoy vas a aprender qué es un biosimilar, cómo se demuestra que se parece a su referencia y qué exige la norma colombiana. Con eso vas a poder responder una de las preguntas más incómodas de la visita: si es lo mismo.',
  },
  objetivo: 'Al terminar vas a poder explicar qué es un biosimilar, cómo se evalúa en Colombia y por qué importa registrar el nombre y el lote.',
  gancho: {
    titulo: '¿Es lo mismo?',
    texto: 'Patricia presenta una liraglutida biosimilar en un hospital de Manizales. El jefe de farmacia la escucha y le hace una sola pregunta: ¿es lo mismo que la original? Si ella dice que sí, exagera. Si dice que no, siembra una duda que quizá no se sostiene. Patricia respira y pide un minuto. Hay una tercera respuesta, y es la correcta.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/biosimilar-liraglutida-concentracion-en-sangre.webp', ancho: 672, alto: 364,
      credito: { fuente: 'Mai G, Fan L, Li M, et al. Front Pharmacol. 2021;11:610880, figura 2', url: 'https://doi.org/10.3389/fphar.2020.610880', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Gráfico de líneas con la concentración de liraglutida en la sangre durante 72 horas. Las dos curvas suben juntas, llegan al máximo cerca de las 12 horas y bajan casi superpuestas. La del candidato a biosimilar queda un poco más alta en el pico.',
      pie: 'Concentración en la sangre después de una dosis de 0,6 mg. La línea continua es un candidato a biosimilar y la punteada es la referencia. Las curvas son muy parecidas, no idénticas [1].',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/biosimilar-evidencia-frente-a-referencia.webp', ancho: 767, alto: 219,
      credito: { fuente: 'Mascarenhas-Melo F, Diaz M, Gonçalves MBS, et al. Pharmaceuticals (Basel). 2024;17(2):235, figura 2', url: 'https://doi.org/10.3390/ph17020235', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos filas de recuadros. La fila verde es el biológico de referencia: calidad, estudios no clínicos y estudios clínicos. La fila amarilla es el biosimilar: calidad, y luego estudios comparativos de calidad, no clínicos y clínicos. Las dos terminan en gestión del riesgo.',
      pie: 'En verde, lo que presenta el biológico de referencia. En amarillo, lo del biosimilar: añade una comparación de calidad y todos sus estudios son comparativos [2].',
    },
  ],
  activacion: [
    { pregunta: 'Dos panaderos usan la misma receta de masa madre. ¿Les sale el mismo pan?', respuesta: 'Muy parecido, pero no idéntico, porque la masa está viva. Con los medicamentos producidos en células ocurre algo similar.' },
    { pregunta: '¿Qué te haría confiar en que dos panes alimentan igual?', respuesta: 'Compararlos con pruebas: composición, peso y efecto. Esa es la idea de la comparabilidad.' },
  ],
  objetivos: [
    'Diferenciar un biosimilar de un genérico y de una copia sin comparación.',
    'Explicar cómo se demuestra la comparabilidad y leer sus resultados con la liraglutida.',
    'Describir las tres rutas que define la norma colombiana para los biológicos.',
    'Justificar por qué se registran el nombre comercial y el número de lote.',
  ],
  conceptos: [
    { icono: 'Atom', termino: 'Biológico de referencia', definicion: 'El medicamento ya autorizado con el que se compara el biosimilar. También se le llama innovador u original.' },
    { icono: 'Shuffle', termino: 'Biosimilar', definicion: 'Biológico muy similar a su referencia, que lo demuestra paso a paso en calidad, seguridad y eficacia. No es una copia idéntica ni un genérico [2].' },
    { icono: 'Scale', termino: 'No inferioridad', definicion: 'Diseño que busca probar que un tratamiento no es peor que otro más allá de un margen fijado de antemano.' },
    { icono: 'ShieldCheck', termino: 'Inmunogenicidad', definicion: 'Capacidad de un medicamento de provocar una respuesta de las defensas, como la aparición de anticuerpos contra él.' },
  ],
  mapa: {
    centro: 'Similar y demostrado',
    ramas: [
      { titulo: 'Qué es', icono: 'Atom', nodos: ['Hecho en células vivas', 'Muy similar', 'No es un genérico'] },
      { titulo: 'Cómo se prueba', icono: 'Search', nodos: ['Estructura y función', 'Concentración en sangre', 'Eficacia y seguridad', 'Anticuerpos'] },
      { titulo: 'Qué pide Colombia', icono: 'Scale', nodos: ['Decreto 1782 de 2014', 'Tres rutas', 'Mismo rigor'] },
      { titulo: 'Qué se vigila', icono: 'ClipboardCheck', nodos: ['Nombre comercial', 'Número de lote', 'Farmacovigilancia activa'] },
    ],
  },
  secciones: [
    {
      titulo: 'Por qué no se habla de genérico',
      parrafos: [
        'Un genérico contiene una molécula pequeña hecha por síntesis química. Se puede fabricar igual en dos plantas distintas. Un biológico sale de células vivas, y siempre tiene una variabilidad natural [2]. Incluso dos lotes del mismo fabricante varían un poco.',
        'La liraglutida de referencia es un biológico. Se produce con tecnología de ADN recombinante en una levadura, la misma especie que se usa para hacer pan [3]. Por eso su versión de otro laboratorio no se evalúa con las reglas de una tableta genérica.',
        'La liraglutida tiene una particularidad. Es un péptido corto, y hoy también se puede fabricar por síntesis química. En la Unión Europea, una versión sintética que toma como referencia un biológico en general no usa la vía de los biosimilares, sino la de genéricos o una mixta [4].',
        'La consecuencia para ti es sencilla. No todo lo que contiene liraglutida es un biosimilar. Antes de usar esa palabra, confirma con el área regulatoria cómo se fabrica el producto y por qué ruta se registró.',
      ],
    },
    {
      titulo: 'Cómo se demuestra que son similares',
      parrafos: [
        'La comparación avanza por escalones. Primero se comparan la estructura y la función de la molécula en el laboratorio. Después vienen los estudios no clínicos. Al final están los estudios en personas [2].',
        'El objetivo también cambia. El producto original debe probar que funciona. El biosimilar debe probar que se comporta como el original, con eficacia, seguridad e inmunogenicidad similares [2]. No repite toda la historia: se apoya en la que ya existe.',
        'Piensa en un músico que audiciona para reemplazar a otro en la orquesta. Nadie le pide que demuestre que la sinfonía es buena. Le piden que la toque igual de bien, compás por compás.',
        'De ahí sale un malentendido frecuente. Un médico puede decir que el biosimilar tiene pocos ensayos clínicos. Es cierto, y es así por diseño. La mayor parte de la evidencia está en la comparación analítica, que casi nunca llega a la visita.',
        'Si te piden esa parte, no la resumas de memoria. Pide a tu área médica el dossier técnico que se pueda compartir. Un jefe de farmacia sabe leer una comparación de calidad, y agradece que se la muestren.',
      ],
    },
    {
      titulo: 'Qué se ha visto con la liraglutida',
      parrafos: [
        'El primer tipo de estudio compara la concentración en la sangre. En uno de ellos, 38 hombres sanos recibieron una dosis de cada producto. El pico del candidato fue el 113,5 % del de la referencia, y la exposición total, cerca del 107 % [1].',
        '¿Es mucha diferencia? El criterio no mira solo ese número. Exige que el intervalo de confianza del 90 % quede entre 80 % y 125 %. Los tres parámetros quedaron dentro, y no aparecieron anticuerpos contra el medicamento [1]. El estudio solo incluyó hombres, y los autores lo reconocen como límite [1].',
        'El segundo tipo compara el efecto en pacientes. Un ensayo doble ciego de Irán asignó al azar a 300 adultos con diabetes tipo 2. Recibieron 1,8 mg al día del biosimilar o de la referencia durante 26 semanas [5].',
        'La hemoglobina glicosilada bajó 1,76 puntos con el biosimilar y 1,59 con la referencia. La diferencia fue de menos 0,18, con un intervalo de menos 0,5 a 0,15 [5]. El margen fijado era 0,4. Como el límite superior no lo pasó, el biosimilar cumplió la no inferioridad.',
        'Mira también lo que falta. En el análisis principal quedaron 235 de los 300 participantes, y la pandemia aumentó los retiros. El tamaño no permite comparar eventos raros [5]. Y cada estudio habla de un producto. Sus resultados no se le prestan a otra liraglutida.',
      ],
    },
    {
      titulo: 'Tres rutas y un solo estándar en Colombia',
      parrafos: [
        'El Decreto 1782 de 2014 fija cómo se evalúan los biológicos en el trámite del registro. Define tres rutas [6]. La del expediente completo pide estudios propios. La de comparabilidad pide un ejercicio escalonado frente a una referencia.',
        'La tercera es la abreviada de comparabilidad. Solo procede si el principio activo está bien caracterizado y tiene un perfil de seguridad y eficacia muy documentado. También exige amplia experiencia clínica y buena información de farmacovigilancia [6].',
        'La palabra abreviada confunde. No significa que se exija menos. El estándar de calidad, seguridad y eficacia es el mismo en las tres rutas [6]. Lo que cambia es el tipo de pruebas con que se llega a él.',
        'Todos los solicitantes presentan pruebas de identidad, potencia, pureza e inmunogenicidad, además de un plan de gestión del riesgo [6]. Si un médico pregunta por qué ruta se aprobó tu producto, no improvises. Llévale la respuesta de tu área regulatoria.',
      ],
    },
    {
      titulo: 'El lote no es un detalle',
      parrafos: [
        'Imagina que tres pacientes del mismo hospital reportan una reacción inesperada. Si en la historia clínica solo dice liraglutida, nadie sabe si usaron el mismo producto. Si aparecen el nombre comercial y el lote, la investigación puede empezar ese día.',
        'La ficha europea lo pide de forma expresa: registrar el nombre y el número de lote del medicamento administrado [3]. Sin embargo, una revisión advierte que la mayoría de los médicos reporta solo la marca y olvida el lote [2].',
        'En Colombia, el titular de un biológico debe tener un programa de farmacovigilancia activa y entregar informes periódicos de seguridad al Invima [6]. Ese programa solo sirve si los datos llegan completos. Ahí puedes ayudar en cada visita, con una pregunta corta sobre dónde se anota el lote.',
        'El registro protege a todos los productos, no solo al nuevo. También el original puede cambiar de planta o de proceso a lo largo de los años.',
        '¿Y si el hospital quiere cambiar a sus pacientes de un producto al otro? El intercambio sigue siendo uno de los temas que más se discuten con los biosimilares [2]. No prometas que se puede hacer sin más. Esa decisión es del médico y del comité de la institución, con las reglas del país. Si el cambio se hace, la fecha, el nombre y el lote deben quedar escritos.',
      ],
    },
    {
      titulo: 'Cómo hablar de un biosimilar sin exagerar',
      parrafos: [
        'La respuesta que buscaba Patricia tiene tres partes. No es idéntico, porque ningún biológico lo es. Es muy similar, y eso se demostró con estas pruebas. Y se sigue vigilando después de salir al mercado.',
        'Hay que cuidar también lo que se dice del otro. Un estudio de 2026 encontró impurezas distintas y menor estabilidad física en versiones de liraglutida diferentes a la original [7]. Es un dato serio. Pero fue un trabajo de laboratorio, con pocas muestras y hecho por el fabricante del producto original [7]. No midió daño en pacientes.',
        'Ese ejemplo sirve en las dos direcciones. Quien vende el original no debe usarlo para asustar. Quien vende el biosimilar no debe esconderlo. La norma colombiana exige que la promoción sea precisa, equilibrada, honesta, objetiva y completa [8].',
        'El miedo también tiene efectos. Un paciente que espera lo peor puede sentirse peor, aunque el medicamento funcione. Se llama efecto nocebo, y se ha descrito con los biosimilares [2]. A veces basta con que asocie un precio bajo con un producto que no sirve [2]. Una frase descuidada en el consultorio puede provocarlo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Genérico, biosimilar y versión sintética',
      alt: 'Tabla que compara un genérico, un biosimilar y una versión sintética de un péptido según su origen, lo que demuestran y lo que conviene decir.',
      columnas: ['Tipo', 'De dónde sale', 'Qué demuestra', 'Cómo nombrarlo'],
      filas: [
        ['Genérico', 'Síntesis química de una molécula pequeña', 'Mismo principio activo y, cuando se exige, bioequivalencia', 'Genérico'],
        ['Biosimilar', 'Células vivas', 'Alta similitud con una referencia, paso a paso', 'Biosimilar'],
        ['Péptido sintético', 'Síntesis química de un péptido', 'Depende del país y de la ruta', 'Como lo diga su registro'],
      ],
      fuente: 'Mascarenhas-Melo y otros, 2024 [2], y Teli y otros, 2026 [4].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Cuánto bajó la hemoglobina glicosilada en 26 semanas',
      alt: 'Dos barras: con el biosimilar la hemoglobina glicosilada bajó 1,76 puntos; con la referencia, 1,59 puntos.',
      eje: 'Reducción en puntos porcentuales',
      barras: [
        { etiqueta: 'Biosimilar', valor: 1.76, rotulo: '1,76', tono: 'normal' },
        { etiqueta: 'Referencia', valor: 1.59, rotulo: '1,59', tono: 'normal' },
      ],
      nota: 'La barra más larga no significa que el biosimilar sea mejor. El ensayo se diseñó para probar que no es peor.',
      fuente: 'Esteghamati y otros, 2023 [5].',
    },
    {
      tipo: 'esquema', despuesDe: 4, titulo: 'Las tres rutas del Decreto 1782',
      alt: 'Esquema con las tres rutas de evaluación de biológicos en Colombia: expediente completo, comparabilidad y abreviada de comparabilidad.',
      nodos: [
        { icono: 'FileText', titulo: 'Expediente completo', efecto: 'Estudios propios', texto: 'Estudios preclínicos y ensayos clínicos con el mismo medicamento.', tono: 'normal' },
        { icono: 'Scale', titulo: 'Comparabilidad', efecto: 'Frente a una referencia', texto: 'Comparación escalonada de calidad, seguridad y eficacia.', tono: 'normal' },
        { icono: 'ClipboardCheck', titulo: 'Abreviada', efecto: 'Solo con condiciones', texto: 'Principio activo muy conocido, con amplia experiencia clínica.', tono: 'alerta' },
      ],
      resultado: 'El estándar de calidad, seguridad y eficacia es el mismo en las tres.',
      fuente: 'Decreto 1782 de 2014 [6].',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'dato',
      titulo: 'La respuesta completa',
      texto: 'No es idéntico, porque ningún biológico lo es. Es muy similar a su referencia, se demostró con pruebas y se sigue vigilando.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Un producto contiene liraglutida fabricada por síntesis química. ¿Se le puede llamar biosimilar?',
      opciones: [
        { texto: 'Sí, porque toda liraglutida distinta a la original lo es.', correcta: false, retro: 'El nombre depende de cómo se fabrica y de la ruta de registro.' },
        { texto: 'Hay que confirmar primero su origen y su ruta de registro.', correcta: true, retro: 'Correcto. Una versión sintética puede seguir otra vía [4].' },
        { texto: 'No, porque los péptidos no son medicamentos de verdad.', correcta: false, retro: 'Los péptidos son medicamentos. Lo que cambia es cómo se evalúan.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'El margen era 0,4 y el límite superior del intervalo fue 0,15. ¿Qué se concluye?',
      opciones: [
        { texto: 'El biosimilar no fue inferior a la referencia.', correcta: true, retro: 'Correcto. El límite superior no pasó el margen fijado [5].' },
        { texto: 'El biosimilar es más eficaz que la referencia.', correcta: false, retro: 'El ensayo no se diseñó para probar superioridad.' },
        { texto: 'Los dos productos son químicamente idénticos.', correcta: false, retro: 'Un ensayo de eficacia no prueba identidad.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Qué cambia entre las tres rutas del decreto?',
      opciones: [
        { texto: 'El nivel de seguridad que se le exige al producto.', correcta: false, retro: 'El estándar es el mismo en las tres rutas.' },
        { texto: 'El tipo de pruebas con que se cumple el estándar.', correcta: true, retro: 'Correcto. La exigencia final no cambia [6].' },
        { texto: 'La necesidad de tener un registro sanitario.', correcta: false, retro: 'Las tres son rutas para obtener el registro.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Practica el registro completo', texto: 'Resuelve el examen de farmacovigilancia. Fíjate en qué datos hacen útil un reporte y dónde entra el lote.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia' },
    { titulo: 'Vuelve a la ficha', texto: 'Abre la ficha de la liraglutida en el Vademécum. Busca cómo se clasifica y anota dos datos que un jefe de farmacia te pediría.', boton: 'Ver la ficha', ruta: '/vademecum/liraglutida' },
  ],
  ejemploResuelto: {
    titulo: 'Patricia responde en un minuto',
    enunciado: 'El jefe de farmacia repite la pregunta: ¿es lo mismo que la original? Patricia organiza su respuesta.',
    pasos: [
      { titulo: 'Empezar por la verdad incómoda', accion: 'Dice que no es idéntica, porque ningún biológico lo es.', porque: 'La variabilidad es propia de lo que se produce en células [2].' },
      { titulo: 'Mostrar la prueba', accion: 'Explica con qué estudios se comparó su producto y ofrece el artículo.', porque: 'Los resultados de una liraglutida no sirven para otra.' },
      { titulo: 'Decir el límite', accion: 'Reconoce que los estudios no alcanzan a comparar eventos raros.', porque: 'Los propios autores de un ensayo lo advierten [5].' },
      { titulo: 'Proponer una acción', accion: 'Pregunta dónde registra el hospital la marca y el lote.', porque: 'Es lo que permite investigar una reacción [3].' },
      { titulo: 'Reconocer lo que no sabe', accion: 'Se compromete a enviar por escrito la ruta de registro.', porque: 'Es un dato regulatorio y no se improvisa.' },
    ],
    conclusion: 'El jefe de farmacia no recibió un sí ni un no. Recibió información con la que puede decidir.',
  },
  practica: {
    titulo: 'Corrige el argumento',
    objetivo: [1, 2, 4],
    enunciado: 'Un compañero prepara esta frase para una visita: «Nuestro genérico de liraglutida es idéntico al original. Lo prueba un estudio hecho en otro país con un biosimilar. El lote no hace falta anotarlo».',
    preguntas: [
      '¿Qué está mal en «genérico» y en «idéntico»?',
      '¿Sirve el estudio de otro biosimilar?',
      '¿Qué responderías sobre el lote?',
    ],
    pistas: [
      'Recuerda de dónde sale la liraglutida de referencia.',
      'Piensa si los resultados se prestan entre productos.',
      'Imagina tres reacciones en el mismo hospital.',
    ],
    solucion: [
      'Si es un biológico, no es un genérico. Y es muy similar, no idéntico [2].',
      'No. Cada estudio habla del producto que se probó. Hay que citar los del propio.',
      'Se anotan el nombre y el lote, porque así se puede rastrear una reacción [3].',
    ],
  },
  caso: {
    titulo: 'La hoja que asusta',
    objetivo: [2, 4],
    contexto: 'Una médica internista te muestra una hoja que le dejaron. Dice que las otras liraglutidas «tienen impurezas peligrosas». La hoja cita el estudio de laboratorio de 2026. Ella te pregunta si debe preocuparse por los pacientes que ya usan un biosimilar.',
    pregunta: '¿Cuál es la respuesta más honesta?',
    opciones: [
      { texto: 'Que el estudio es falso, porque lo hizo el fabricante de la competencia.', correcta: false, retro: 'El conflicto de interés obliga a leerlo con cuidado, no a llamarlo falso.' },
      { texto: 'Que halló diferencias en el laboratorio, pero no midió daño en pacientes.', correcta: true, retro: 'Correcto. También conviene decir quién lo hizo y ofrecer los datos de su producto [7].' },
      { texto: 'Que suspenda el biosimilar hasta que aparezcan más datos.', correcta: false, retro: 'Un visitador no recomienda suspender un tratamiento.' },
    ],
  },
  errores: [
    { error: 'Decir que un biosimilar es idéntico a su referencia.', correccion: 'Di que es muy similar y muestra con qué pruebas se demostró [2].' },
    { error: 'Usar el estudio de otra liraglutida como si fuera del producto propio.', correccion: 'Cita solo la evidencia del producto que representas.' },
    { error: 'Creer que la ruta abreviada exige menos calidad.', correccion: 'El estándar es el mismo en las tres rutas [6].' },
    { error: 'Leer la no inferioridad como superioridad.', correccion: 'Significa que no fue peor más allá del margen fijado.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué un biosimilar no es un genérico?', respuesta: 'Porque se produce en células vivas, tiene variabilidad natural y demuestra similitud paso a paso.' },
    { objetivo: 2, pregunta: '¿Entre qué valores debe quedar el intervalo de confianza en un estudio de concentración en la sangre?', respuesta: 'Entre 80 % y 125 %.' },
    { objetivo: 2, pregunta: '¿Qué mostró el ensayo de 300 adultos con diabetes?', respuesta: 'Que el biosimilar no fue inferior a la referencia en la hemoglobina glicosilada a las 26 semanas.' },
    { objetivo: 3, pregunta: '¿Cuáles son las tres rutas del Decreto 1782?', respuesta: 'Expediente completo, comparabilidad y abreviada de comparabilidad.' },
    { objetivo: 4, pregunta: '¿Qué dos datos identifican el producto que recibió un paciente?', respuesta: 'El nombre comercial y el número de lote.' },
  ],
  resumen: [
    'Un biosimilar es muy similar a su referencia y lo demuestra. No es idéntico ni es un genérico [2].',
    'Con la liraglutida hay estudios de concentración en la sangre y de no inferioridad, y cada uno vale para su producto [1,5].',
    'En Colombia hay tres rutas de evaluación y un mismo estándar [6].',
    'El nombre comercial y el lote permiten rastrear una reacción [3].',
  ],
  referencias: [MAI, MASCARENHAS, FICHA_DIABETES, TELI, ESTEGHAMATI, DEC1782, KOPP, RES1896],
  keywords: ['liraglutida', 'biosimilar', 'comparabilidad', 'Decreto 1782 de 2014', 'no inferioridad', 'trazabilidad del lote'],
};
