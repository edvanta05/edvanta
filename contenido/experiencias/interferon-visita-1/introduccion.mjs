/**
 * Unidad 1, clase 1. Introducción al curso: la neoplasia escamosa de la
 * superficie ocular.
 *
 * Leídos en el texto completo de PMC: Yeoh y otros, 2022; Höllhumer y otros,
 * 2023, con su figura 1 y su tabla 1; Kozma y otros, 2022; Patel y otros,
 * 2021; Füst y otros, 2021, con su figura 2. Leídos en el resumen de PubMed:
 * Meide y otros, 2025; De La Parra-Colin y otros, 2022; Höllhumer y otros,
 * 2021; Mintzes y otros, 2026. Leídos en la compilación jurídica del INVIMA:
 * Decreto 2200 de 2005, artículo 3, con la definición de preparación
 * magistral del Decreto 2330 de 2006; Resolución 444 de 2008, artículo 1; y
 * Resolución 1896 de 2023, que la clase 1 de liraglutida ya cita.
 *
 * Andrés y la oftalmóloga son ficticios.
 */
import { YEOH, HOLLHUMER_2023, KOZMA, MEIDE, DE_LA_PARRA, PATEL, FUST, HOLLHUMER_2021, DEC2200, RES444, RES1896, MINTZES } from './fuentes.mjs';

export default {
  titulo: 'Introducción al curso: la neoplasia escamosa de la superficie ocular',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la primera clase del Curso de interferón alfa-2b en colirio para visitadores médicos. Antes de hablar de unas gotas, vas a conocer la enfermedad en la que la literatura describe su uso: la neoplasia escamosa de la superficie ocular. Vas a ver qué es, a quién le da, cómo se ve en el consultorio y por qué hoy muchos oftalmólogos la tratan con medicamentos tópicos. También vas a entender qué cambia en tu trabajo cuando el producto es una preparación magistral.',
  },
  objetivo: 'Al terminar vas a poder explicar qué es la neoplasia escamosa de la superficie ocular y por qué se trata con medicamentos tópicos.',
  gancho: {
    titulo: 'Tres preguntas de una especialista en córnea',
    texto: 'Andrés empezó hace un mes como visitador en Medellín. Hoy lo recibe una oftalmóloga especialista en córnea. Él le habla del colirio de interferón y ella lo detiene con tres preguntas: «¿Usted sabe qué es una neoplasia escamosa de la superficie ocular? ¿Por qué le pondría gotas a un tumor en lugar de operarlo? Y si ese colirio es una preparación magistral, ¿usted qué viene a hacer aquí?». Andrés no sabe qué decir. Esta clase es para que tú sí sepas.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/subtipos-clinicos-de-la-neoplasia-escamosa-de-la-superficie-ocular.webp', ancho: 673, alto: 758,
      credito: { fuente: 'Hӧllhumer R, Michelow P, Williams S. Eye (Lond). 2023;37(17):3602–8, figura 1', url: 'https://doi.org/10.1038/s41433-023-02565-1', licencia: 'CC BY 4.0' },
      alt: 'Seis fotografías de lámpara de hendidura de la superficie de ojos distintos, marcadas de la A a la F. Cada una muestra una forma distinta de la lesión: blanca, gelatinosa, con aspecto de papilas, en nódulo, difusa y pigmentada.',
      pie: 'Seis formas de la misma enfermedad: leucoplásica, gelatinosa, papiliforme, nodular, difusa y pigmentada. Una misma lesión puede mezclar varias [1].',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/carcinoma-in-situ-conjuntival-en-lampara-tomografia-e-histologia.webp', ancho: 599, alto: 1115,
      credito: { fuente: 'Füst Á, Tóth J, Imre L, et al. Int Ophthalmol. 2021;41(5):1827–34, figura 2', url: 'https://doi.org/10.1007/s10792-021-01743-y', licencia: 'CC BY 4.0' },
      alt: 'Tres paneles de un mismo caso de carcinoma in situ de la conjuntiva. Arriba, una lesión rosada en el borde de la córnea; en el centro, un corte de tomografía con el epitelio muy engrosado; abajo, la histología con el epitelio lleno de células atípicas.',
      pie: 'Un carcinoma in situ visto de tres maneras: en la lámpara de hendidura, en la tomografía de segmento anterior y en el microscopio. Las células anormales ocupan todo el epitelio, pero no cruzan la membrana basal [3,7].',
    },
  ],
  activacion: [
    { pregunta: '¿Crees que un tumor de la superficie del ojo siempre se debe operar?', respuesta: 'No siempre. La cirugía fue el tratamiento clásico, pero un metaanálisis no encontró diferencias de éxito ni de recurrencia entre la cirugía y los medicamentos tópicos [3].' },
    { pregunta: '¿Qué crees que tienen en común el sol y algunos virus en esta enfermedad?', respuesta: 'Son factores de riesgo. La radiación ultravioleta B es el principal, y los virus del papiloma humano y de la inmunodeficiencia humana se asocian con fuerza a la enfermedad [2].' },
  ],
  objetivos: [
    'Describir la neoplasia escamosa de la superficie ocular y sus formas, desde la displasia hasta el carcinoma invasor.',
    'Identificar quiénes tienen más riesgo y por qué.',
    'Reconocer cómo se presenta la enfermedad en el consultorio.',
    'Explicar por qué la enfermedad se puede tratar con medicamentos tópicos.',
    'Explicar qué es una preparación magistral y qué tipo de visita exige.',
  ],
  conceptos: [
    { icono: 'Eye', termino: 'Neoplasia escamosa de la superficie ocular', definicion: 'Grupo de lesiones del epitelio de la conjuntiva, la córnea y el limbo que va desde la displasia leve y el carcinoma in situ hasta el carcinoma escamocelular invasor [2].' },
    { icono: 'CircleDot', termino: 'Limbo', definicion: 'Borde entre la córnea transparente y la conjuntiva blanca. Allí viven las células madre del epitelio, que se dividen mucho, y allí aparecen con más frecuencia estas lesiones [3,4].' },
    { icono: 'Layers', termino: 'Membrana basal', definicion: 'Capa delgada que separa el epitelio del tejido más profundo. Si las células anormales no la cruzan, la lesión es intraepitelial; si la cruzan, es un carcinoma invasor [3].' },
    { icono: 'Sun', termino: 'Radiación ultravioleta B', definicion: 'Parte de la luz solar que daña el epitelio expuesto. Es el principal factor de riesgo de la enfermedad [2].' },
    { icono: 'Droplet', termino: 'Quimioterapia tópica', definicion: 'Tratamiento con gotas aplicadas sobre el ojo. Llega a toda la superficie, incluida la enfermedad que todavía no se ve [2].' },
    { icono: 'FlaskConical', termino: 'Preparación magistral', definicion: 'Preparado para atender la prescripción médica de un paciente individual, que exige una intervención técnica y es de dispensación inmediata [5].' },
  ],
  mapa: {
    centro: 'La neoplasia escamosa de la superficie ocular',
    ramas: [
      { titulo: 'Qué es', icono: 'Eye', nodos: ['De la displasia al carcinoma', 'Nace en el limbo', 'Tumor más común de la superficie'] },
      { titulo: 'Quién la tiene', icono: 'Users', nodos: ['Sol y radiación ultravioleta', 'VIH y virus del papiloma', 'Más casos en mayores de 50'] },
      { titulo: 'Cómo se ve', icono: 'Search', nodos: ['Ojo rojo e irritado', 'Masa con vasos nutricios', 'Gelatinosa, blanca o papilar'] },
      { titulo: 'Cómo se trata', icono: 'Droplet', nodos: ['Cirugía con márgenes', 'Interferón, mitomicina, fluorouracilo', 'Resultados parecidos'] },
      { titulo: 'Tu papel', icono: 'Scale', nodos: ['Un magistral, no un catálogo', 'Información científica', 'Según la literatura'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un tumor en la superficie del ojo',
      parrafos: [
        'Empecemos por la primera pregunta de la oftalmóloga. La neoplasia escamosa de la superficie ocular no es una sola lesión. Es un grupo de cambios en el epitelio, la capa de células que cubre la conjuntiva, la córnea y el limbo. Va desde una displasia leve, que es un desorden de las células, hasta el carcinoma escamocelular invasor [2]. En el camino está la neoplasia intraepitelial, que incluye el carcinoma in situ [2].',
        '¿Qué separa una forma de otra? Una capa muy delgada llamada membrana basal. En la neoplasia intraepitelial, las células anormales reemplazan las capas profundas del epitelio, pero la membrana basal sigue intacta. En el carcinoma in situ, las células anormales ocupan todo el grosor del epitelio y la membrana sigue sin romperse. En el carcinoma invasor, las células malignas la cruzan y entran al tejido más profundo [3].',
        '¿Dónde aparece? Con más frecuencia en el limbo, el borde entre la córnea transparente y la conjuntiva blanca, y en la conjuntiva expuesta al aire [4]. No es casualidad. En el limbo viven las células madre del epitelio, que se dividen sin parar [3]. Por eso las lesiones suelen quedar junto al borde de la córnea, en la franja que el párpado deja descubierta.',
        'Es una enfermedad poco frecuente. Aun así, es el tumor más común de la superficie ocular [1,6]. Y es el tumor no pigmentado más común de esa superficie [2]. Para el oftalmólogo no es una rareza de libro: es un diagnóstico que debe pensar ante una masa nueva en el limbo.',
      ],
    },
    {
      titulo: 'Quién la tiene y por qué',
      parrafos: [
        'Vamos con la frecuencia. En el mundo se calculan unos 26 casos nuevos por cada diez millones de personas al año [2]. En los países de ingresos altos, las cifras van de menos de uno a casi dos casos por cada cien mil personas al año. En África subsahariana suben a entre 1,6 y 3,4 [1].',
        'Además, la enfermedad tiene dos caras. En los países de ingresos altos afecta sobre todo a hombres blancos mayores. En los de ingresos bajos y medios afecta a personas más jóvenes, con frecuencia mujeres [1]. Un registro de Estados Unidos reunió más de trece mil pacientes entre 2014 y 2021. La edad promedio fue de 67 años y casi dos de cada tres eran hombres. Cuatro de cada diez tenían antecedente de tabaquismo. Y la incidencia dentro del registro se multiplicó casi por tres en esos ocho años [8].',
        '¿Por qué aparece? El principal factor de riesgo es la radiación ultravioleta B del sol [2]. Otros factores no se pueden cambiar, como la edad y el sexo masculino. Y otros sí: el tabaco, la inflamación o el trauma crónico del ojo, algunos químicos, la falta de vitamina A y la inmunosupresión local [2].',
        'Dos virus pesan mucho. El de la inmunodeficiencia humana, el VIH, y el del papiloma humano, sobre todo sus tipos 16 y 18, se asocian con fuerza a la enfermedad [2]. Una lesión de la superficie ocular puede ser la primera señal de una infección por VIH. Por eso se recomienda buscarla en pacientes atípicos, como los más jóvenes [2]. En un hospital de Johannesburgo, tres de cada cuatro pacientes con la enfermedad tenían VIH, y la edad mediana fue de 44 años [1].',
        'América Latina también tiene datos. Un estudio de casos y controles en México comparó 22 lesiones con 22 pterigiones, una lesión benigna común. Encontró virus del papiloma de alto riesgo en casi 41 de cada 100 lesiones, frente a menos de 5 de cada 100 pterigiones. Las quemaduras de sol también se asociaron a la enfermedad [9]. Además, la incidencia es mayor en las regiones cercanas al ecuador [4]. Colombia está en esa franja.',
      ],
    },
    {
      titulo: 'Cómo se ve en el consultorio',
      parrafos: [
        'Ahora piensa en el paciente. Casi nunca llega diciendo «tengo un tumor». Llega con el ojo rojo, con irritación, con lagrimeo o porque se vio una mancha nueva [4]. Son síntomas que también dan muchas enfermedades benignas. Si la lesión crece mucho, puede tapar la visión o deformar la córnea y causar astigmatismo [1].',
        'En la lámpara de hendidura, el oftalmólogo suele ver una masa en un solo ojo, con vasos sanguíneos [2]. La sospecha crece si la masa está elevada, si aumenta de tamaño y si tiene vasos nutricios, que son vasos gruesos que llegan a alimentarla [1]. Su aspecto cambia mucho. Puede ser gelatinosa, blanca como una placa, que se llama leucoplásica, o con aspecto de pequeñas papilas. También puede ser un nódulo o una lesión difusa [1,2].',
        'Esas formas no son un detalle estético. Las lesiones nodulares y papilomatosas se asocian con un grado histológico más alto [2]. En el estudio de Johannesburgo, los vasos, la placa blanca y el pigmento ayudaron a separar la enfermedad de las lesiones benignas. Los pacientes con la enfermedad consultaron después de unos 2 meses de síntomas. Los que tenían lesiones benignas, después de unos 12 meses [1].',
        'El problema es que se parece a otras cosas. El pterigión y la pinguécula también aparecen en el limbo y también se relacionan con el sol [2]. Por eso el diagnóstico definitivo lo da la biopsia con estudio histológico [1]. En la próxima clase vas a ver cómo lo confirma el oftalmólogo con métodos menos invasivos.',
      ],
    },
    {
      titulo: 'Por qué gotas y no solo bisturí',
      parrafos: [
        'Llegamos a la segunda pregunta de la oftalmóloga: ¿por qué gotas? Durante años, el tratamiento clásico fue la cirugía. Se reseca la lesión con márgenes amplios y se congelan los bordes con crioterapia [2]. Funciona, pero tiene costos. Puede dañar las células madre del limbo, dejar cicatrices y pegar la conjuntiva del párpado a la del ojo [2].',
        'Además, la cirugía puede dejar enfermedad microscópica. La recurrencia depende sobre todo de si los bordes de la pieza quedan libres o no [2]. Aquí aparece la gran ventaja de las gotas. Un medicamento tópico baña toda la superficie del ojo. Así llega también a la enfermedad que todavía no se ve [2].',
        'Tres medicamentos son los más usados: el interferón alfa-2b, la mitomicina C y el fluorouracilo [6]. Una revisión encontró que logran tasas parecidas de resolución y de recurrencia. Lo que cambia es el costo y los efectos adversos [6]. El interferón es el que menos efectos adversos tiene, pero también el más costoso [6].',
        '¿Y frente a la cirugía? Un metaanálisis de 2022 la comparó con las gotas de los tres medicamentos en cuatro estudios, con 159 pacientes. No encontró diferencias en el éxito clínico ni en la recurrencia, con evidencia de baja calidad [3]. En el registro de Estados Unidos, seis de cada diez pacientes tratados primero con gotas recibieron interferón [8]. La tercera clase de esta unidad compara las opciones con calma. Por ahora, quédate con la idea central: las gotas son una opción con evidencia, y la decisión es del oftalmólogo.',
      ],
    },
    {
      titulo: 'Un magistral y una visita científica',
      parrafos: [
        'Ahora la tercera pregunta, la más incómoda. El colirio de interferón es una preparación magistral. En Colombia, una preparación magistral es el preparado que atiende la prescripción médica de un paciente individual. Exige una intervención técnica y debe ser de dispensación inmediata [5]. No es un producto de estantería. Se elabora para una persona, a partir de una fórmula.',
        'Los establecimientos que elaboran preparaciones magistrales se verifican con un instrumento de Buenas Prácticas de Elaboración. Lo adoptó la Resolución 444 de 2008 [10]. En la unidad 2 vas a ver qué exige elaborar un colirio estéril y por qué dura tan poco.',
        '¿Qué viene a hacer entonces el visitador? A dar información científica, no a vender una marca. Tu valor está en conocer la enfermedad, la evidencia y los cuidados del colirio mejor que nadie. Y en decir las cosas como son. El uso del interferón en esta enfermedad se describe en la literatura científica. Por eso se dice «según la literatura» y se cita el estudio.',
        'Hay un estándar que te sirve de guía. La norma colombiana pide que la información de medicamentos para el personal de salud incluya indicaciones, contraindicaciones, efectos adversos y advertencias. Y no puede omitir ninguna de las que aparecen en la literatura [11]. ¿Por qué tanto rigor? Una revisión Cochrane de 2026 encontró que la información de la industria probablemente aumenta las prescripciones, y quizá las vuelve menos adecuadas [12]. Ser exacto es tu forma de cuidar al paciente.',
        'El curso tiene cuatro unidades. En esta verás la enfermedad, su diagnóstico y sus tratamientos. En la segunda, la farmacología del interferón, la elaboración del colirio y los esquemas descritos. En la tercera, la evidencia y la seguridad. En la cuarta, la norma y la preparación de tu visita. Vuelve a Andrés: con lo que leíste ya podría responder las tres preguntas.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'El espectro de la neoplasia escamosa de la superficie ocular',
      alt: 'Tabla de tres filas que compara la neoplasia intraepitelial, el carcinoma in situ y el carcinoma invasor según cuánto epitelio ocupan las células anormales y si cruzan la membrana basal.',
      columnas: ['Forma', 'Qué ocupan las células anormales', 'Membrana basal'],
      filas: [
        ['Neoplasia intraepitelial', 'Las capas profundas del epitelio [3]', 'Intacta [3]'],
        ['Carcinoma in situ', 'Todo el grosor del epitelio [3]', 'Intacta [3]'],
        ['Carcinoma escamocelular invasor', 'El epitelio y el tejido más profundo [3]', 'Rota: las células la cruzan [3]'],
      ],
      fuente: 'Kozma y otros, 2022; Yeoh y otros, 2022.',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Factores de riesgo descritos',
      alt: 'Tabla de dos columnas que separa los factores de riesgo que no se pueden cambiar, los que sí se pueden cambiar y los virus asociados.',
      columnas: ['Grupo', 'Factores'],
      filas: [
        ['Principal', 'Radiación ultravioleta B del sol [2]'],
        ['No modificables', 'Edad mayor y sexo masculino [2]'],
        ['Modificables', 'Tabaco, inflamación o trauma crónico, químicos, falta de vitamina A, inmunosupresión local [2]'],
        ['Virus asociados', 'VIH y virus del papiloma humano, sobre todo los tipos 16 y 18 [2,9]'],
      ],
      fuente: 'Yeoh y otros, 2022; De La Parra-Colin y otros, 2022.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea', titulo: 'La señal que el oftalmólogo no deja pasar',
      texto: 'Una masa en el limbo que crece, está elevada y tiene vasos nutricios obliga a pensar en esta enfermedad. El diagnóstico definitivo lo da la histología [1].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Antes de decir algo sobre el interferón en colirio',
      alt: 'Flujo de tres preguntas: si lo que vas a decir tiene un estudio que lo respalde, si incluye efectos adversos y advertencias, y si lo dices como información científica y no como promesa.',
      preguntas: [
        {
          pregunta: '¿Lo que vas a decir tiene un estudio publicado que lo respalde?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Dilo «según la literatura» y ten la cita a mano.', tono: 'bien' },
            { cuando: 'No o no lo sabes', hacer: 'No lo digas hasta confirmarlo con el área médica.', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Incluye los efectos adversos y las advertencias?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien' },
            { cuando: 'No', hacer: 'Complétalo: la información no puede omitir lo que describe la literatura [11].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Lo presentas como información para un profesional y no como una promesa?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Adelante: esa es una visita científica.', tono: 'bien' },
            { cuando: 'No', hacer: 'Reformúlalo. Un magistral atiende la fórmula de un paciente individual [5].', tono: 'alerta' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué diferencia al carcinoma invasor del carcinoma in situ?',
      opciones: [
        { texto: 'Las células malignas cruzan la membrana basal.', correcta: true, retro: 'Correcto. En el carcinoma in situ, la membrana basal sigue intacta [3].' },
        { texto: 'El invasor siempre mide más de cinco milímetros.', correcta: false, retro: 'El tamaño no define la invasión. Lo que la define es si las células cruzan la membrana basal [3].' },
        { texto: 'El carcinoma in situ solo aparece en la córnea.', correcta: false, retro: 'Ambos pueden aparecer en la conjuntiva, la córnea y el limbo [2].' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Cuál es el principal factor de riesgo de la neoplasia escamosa de la superficie ocular?',
      opciones: [
        { texto: 'La radiación ultravioleta B del sol.', correcta: true, retro: 'Exacto. Los virus del papiloma humano y el VIH también se asocian con fuerza [2].' },
        { texto: 'El uso de lentes de contacto.', correcta: false, retro: 'No aparece entre los factores descritos. El principal es la radiación ultravioleta B [2].' },
        { texto: 'La miopía.', correcta: false, retro: 'No es un factor de riesgo descrito. El principal es el sol [2].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿Cuál es la principal ventaja de tratar la enfermedad con gotas?',
      opciones: [
        { texto: 'Llegan a toda la superficie, incluso a lo que no se ve.', correcta: true, retro: 'Correcto. Por eso trata también la enfermedad microscópica [2].' },
        { texto: 'Curan la lesión más rápido que cualquier cirugía.', correcta: false, retro: 'No. La cirugía suele ser más rápida; las gotas toman semanas o meses [3].' },
        { texto: 'No tienen ningún efecto adverso sobre el ojo.', correcta: false, retro: 'Todas los tienen. Cambian en tipo y frecuencia según el medicamento [6].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Conoce otro de los tres', texto: 'Abre la monografía del fluorouracilo y ubica su mecanismo y su toxicidad. Te servirá para la comparación de la clase 3.', boton: 'Ver fluorouracilo', ruta: '/vademecum/fluorouracilo' },
    { titulo: 'Repasa la farmacovigilancia', texto: 'Antes de seguir, pon a prueba lo que sabes de farmacovigilancia: la vas a necesitar con cualquier colirio.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'Andrés vuelve donde la oftalmóloga',
    enunciado: 'Dos semanas después, Andrés pide una nueva cita. Esta vez prepara una respuesta corta y con fuente para cada pregunta.',
    pasos: [
      { titulo: 'Definir la enfermedad', accion: 'Explica que es un grupo de lesiones del epitelio de la superficie ocular, desde la displasia hasta el carcinoma invasor, que suele nacer en el limbo.', porque: 'Así la define la literatura actual [2,4].' },
      { titulo: 'Explicar por qué gotas', accion: 'Cuenta que un medicamento tópico baña toda la superficie y llega a la enfermedad que no se ve, y que un metaanálisis pequeño no encontró diferencias frente a la cirugía.', porque: 'Es la ventaja central de la terapia tópica [2,3].' },
      { titulo: 'Ser honesto con los límites', accion: 'Aclara que el interferón tiene pocos efectos adversos, pero es el más costoso de los tres.', porque: 'Una visita que solo habla de beneficios no cumple [6,11].' },
      { titulo: 'Explicar su papel', accion: 'Dice que el colirio es una preparación magistral y que su visita es de información científica.', porque: 'Un magistral atiende la fórmula de un paciente individual [5].' },
    ],
    conclusion: 'La oftalmóloga escucha a alguien que entiende la enfermedad y no exagera. Esa es la base de cualquier conversación futura sobre el colirio.',
  },
  practica: {
    titulo: 'El paciente joven con una lesión en el limbo',
    objetivo: [2, 3],
    enunciado: 'Un médico general le comenta a Andrés que atendió a un hombre de 32 años, mensajero en moto, con una masa blanca y elevada en el limbo, con vasos gruesos. Le pregunta qué opina.',
    preguntas: [
      '¿Qué rasgos de la lesión hacen pensar en la enfermedad?',
      '¿Qué factores de riesgo puede tener este paciente?',
      '¿Qué debería responder Andrés sobre el manejo?',
    ],
    pistas: [
      'Repasa los signos que aumentan la sospecha.',
      'Piensa en el sol y en lo que se recomienda buscar en pacientes jóvenes.',
      'Recuerda quién diagnostica y quién decide el tratamiento.',
    ],
    solucion: [
      'Una masa elevada, blanca como una placa y con vasos nutricios aumenta la sospecha [1,2].',
      'La exposición al sol es el principal factor. En un paciente joven, la literatura recomienda buscar una infección por VIH [2].',
      'Que lo remita al oftalmólogo: el diagnóstico definitivo es histológico y el tratamiento lo decide el especialista [1].',
    ],
  },
  caso: {
    titulo: 'La pregunta del químico farmacéutico',
    objetivo: [5],
    contexto: 'El químico farmacéutico de una central de mezclas le pregunta a Andrés si puede preparar varios frascos de colirio de interferón por adelantado, para tenerlos listos cuando lleguen fórmulas.',
    pregunta: '¿Qué principio de la norma colombiana debe recordar Andrés?',
    opciones: [
      { texto: 'Que un magistral atiende la fórmula de un paciente y se dispensa de inmediato.', correcta: true, retro: 'Correcto. Así lo define el Decreto 2200 de 2005, modificado por el Decreto 2330 de 2006 [5].' },
      { texto: 'Que se puede preparar en lotes grandes si después se guarda en la nevera.', correcta: false, retro: 'La definición de preparación magistral habla de un paciente individual y de dispensación inmediata [5].' },
      { texto: 'Que el visitador médico decide cuántos frascos se preparan cada mes.', correcta: false, retro: 'El visitador no decide la elaboración. Eso depende de la fórmula médica y de la central [5,10].' },
    ],
  },
  errores: [
    { error: 'Decir que la neoplasia escamosa de la superficie ocular es una sola lesión.', correccion: 'Es un grupo que va desde la displasia y el carcinoma in situ hasta el carcinoma invasor [2].' },
    { error: 'Presentar las gotas como mejores que la cirugía.', correccion: 'Un metaanálisis no encontró diferencias de éxito ni de recurrencia; la decisión es del oftalmólogo [3].' },
    { error: 'Decir que el interferón no tiene efectos adversos.', correccion: 'Es el de menos efectos adversos de los tres, no uno sin ellos, y es el más costoso [6].' },
    { error: 'Hablar del colirio como un producto de catálogo.', correccion: 'Es una preparación magistral para la prescripción de un paciente individual [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Dónde aparecen con más frecuencia las lesiones y por qué?', respuesta: 'En el limbo, porque allí están las células madre del epitelio, que se dividen mucho.' },
    { objetivo: 1, pregunta: '¿Qué estructura separa una lesión intraepitelial de un carcinoma invasor?', respuesta: 'La membrana basal.' },
    { objetivo: 2, pregunta: '¿Qué dos virus se asocian con fuerza a la enfermedad?', respuesta: 'El VIH y el virus del papiloma humano, sobre todo los tipos 16 y 18.' },
    { objetivo: 2, pregunta: '¿Cuál fue la edad promedio en el registro de Estados Unidos de 2014 a 2021?', respuesta: '67 años, con casi dos de cada tres pacientes hombres.' },
    { objetivo: 3, pregunta: '¿Qué signos aumentan la sospecha clínica?', respuesta: 'Una masa elevada, que crece y tiene vasos nutricios.' },
    { objetivo: 4, pregunta: '¿Qué encontró el metaanálisis de 2022 al comparar las gotas con la cirugía?', respuesta: 'Ninguna diferencia en el éxito clínico ni en la recurrencia, con cuatro estudios, 159 pacientes y evidencia de baja calidad.' },
    { objetivo: 5, pregunta: '¿Cómo define la norma colombiana una preparación magistral?', respuesta: 'Como el preparado para la prescripción de un paciente individual, con intervención técnica y de dispensación inmediata.' },
  ],
  resumen: [
    'La neoplasia escamosa de la superficie ocular va desde la displasia hasta el carcinoma invasor y suele nacer en el limbo [2,3,4].',
    'Su principal factor de riesgo es el sol; el VIH y el virus del papiloma humano se asocian con fuerza [2].',
    'Las gotas tratan toda la superficie y un metaanálisis de 159 pacientes no vio diferencias con la cirugía, con evidencia de baja calidad [2,3].',
    'El colirio de interferón es una preparación magistral: la visita es de información científica [5].',
  ],
  referencias: [HOLLHUMER_2023, YEOH, KOZMA, PATEL, DEC2200, HOLLHUMER_2021, FUST, MEIDE, DE_LA_PARRA, RES444, RES1896, MINTZES],
  keywords: ['neoplasia escamosa de la superficie ocular', 'neoplasia intraepitelial conjuntival', 'carcinoma escamocelular de la conjuntiva', 'interferón alfa-2b en colirio', 'quimioterapia tópica', 'factores de riesgo', 'visitador médico', 'preparación magistral', 'Decreto 2200 de 2005'],
};
