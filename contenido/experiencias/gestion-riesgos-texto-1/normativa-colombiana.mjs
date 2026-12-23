/**
 * Clase 4. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Resolución 1160 de 2016: se buscó «riesgo» en todo el texto oficial (el PDF es una copia
 * escaneada con texto reconocido). No aparece «gestión de riesgos» ni ICH Q9, y no se pide un
 * sistema completo. Sí aparecen «análisis de riesgo», «evaluación de los riesgos» y
 * «administración del riesgo» en puntos concretos: Anexo 1, 2.1, 14.29 y 14.30; Anexo 2, 4.7,
 * 4.7.6 y 4.7.7; Anexo 3, 14.44.
 *
 * Vigencia: la Resolución 886 de 2019 fue derogada por la 2190 de 2020 (artículo 4). La 2334 de
 * 2023 dispone la permanencia de la 1160.
 *
 * Leído en lo que se cita: Resoluciones 2190 de 2020, 1229 de 2013, 1403 de 2007 (artículo 17)
 * y Decreto 335 de 2022 (artículo 6). invima.gov.co no abre desde aquí: las guías del INVIMA
 * sobre riesgo de hallazgos no se pudieron leer y la clase no cuenta qué dicen.
 *
 * El caso de Villamaría y sus personas son inventados.
 */
import { R1160, R2190, R2334, D335, R1229, R1403, Q9, SEET, MOISSL } from './fuentes.mjs';

export default {
  titulo: 'La gestión de riesgos en la normativa colombiana: INVIMA y Resolución 1160 de 2016',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Bienvenida, bienvenido. Hoy el Curso de Gestión de Riesgos en la Calidad Farmacéutica aterriza en Colombia. Vamos a abrir la Resolución 1160 de 2016 y a buscar en ella la palabra riesgo, una por una. Lo que aparece no es lo que mucha gente repite en las capacitaciones. Te llevas algo muy útil: poder decir con exactitud qué te obliga, qué te recomiendan y qué decides tú.' },
  objetivo: 'El objetivo de esta clase es que ubiques dónde habla del riesgo la norma colombiana, qué exige en cada punto y cómo usa el INVIMA el riesgo cuando te visita.',
  gancho: {
    titulo: '«Muéstrame dónde dice»',
    texto: 'Priscila es la directora técnica de una planta de gotas para los ojos en Villamaría, Caldas. Le pide al nuevo gerente, Genaro, dos personas y un mes para organizar la gestión de riesgos. Él no es malo ni tacaño. Viene de otra industria y le gusta leer. Pone la Resolución 1160 en la pantalla, abre el buscador y dice: «Muéstrame dónde dice que estoy obligado». Priscila escribe «gestión de riesgos». La pantalla responde: cero resultados. Genaro la mira. ¿Se acabó la conversación?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/regulacion.webp', ancho: 860, alto: 815,
      alt: 'Una profesional sentada en un escritorio revisa una carpeta de documentos frente a una biblioteca.',
      pie: 'Leer la norma completa toma una tarde. Repetir lo que otros dicen de ella puede costar años.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/puntos-de-monitoreo-en-cabina-de-bioseguridad.webp', ancho: 797, alto: 686,
      alt: 'Dibujo de una persona con traje de área limpia que trabaja en una cabina. Hay letreros que señalan placas abiertas, muestras de aire, conteo de partículas, hisopos y toma de los dedos.',
      pie: 'Así vigilaba el ambiente un laboratorio de Malasia que fabricaba piel para trasplantes. Las placas abiertas se quedan junto al producto durante el trabajo. El aire, las superficies y los dedos se revisan al final. Cada punto está donde algo podría caer sobre el producto [3].',
      credito: { fuente: 'Seet WT, Mat Afandi MA, Ishak MF, et al. Stem Cell Res Ther. 2023;14:298, figura 3', url: 'https://doi.org/10.1186/s13287-023-03536-9', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/plano-de-un-area-limpia-con-vestidor.webp', ancho: 761, alto: 652,
      alt: 'Plano de un conjunto de salas. Se distinguen un vestidor marcado en rojo, una oficina y dos áreas limpias con sus puntos de muestreo.',
      pie: 'Plano de unas áreas limpias donde se arman satélites, en Alemania. No es una planta de medicamentos, pero la pregunta es la misma: ¿por dónde entran los microbios? El equipo tomó muestras en todas las salas y calculó que la mayoría llegaba desde el vestidor, la sala marcada en rojo [9].',
      credito: { fuente: 'Moissl-Eichinger C, Auerbach AK, Probst AJ, et al. Sci Rep. 2015;5:9156, figura 1', url: 'https://doi.org/10.1038/srep09156', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si el buscador da cero, ¿qué otra palabra escribirías?',
      respuesta: '«Riesgo», sola. Las normas usan varias formas: análisis de riesgo, evaluación de los riesgos, administración del riesgo. El nombre de moda no siempre es el nombre que está escrito.',
    },
    {
      pregunta: '¿Crees que en Colombia es obligatorio tener un sistema de gestión de riesgos como el de la guía Q9?',
      respuesta: 'La Resolución 1160 no lo pide con ese nombre ni completo. Pide evaluar riesgos en momentos concretos. En la clase verás cuáles.',
    },
  ],
  objetivos: [
    'Ubicar los puntos de la Resolución 1160 que piden analizar o evaluar riesgos.',
    'Separar lo que obliga de lo que se recomienda en un caso real.',
    'Citar la norma vigente y evitar la que ya fue derogada.',
    'Explicar cómo usa el INVIMA el riesgo en su modelo de vigilancia y en la certificación.',
  ],
  conceptos: [
    { icono: 'Gavel', termino: 'Resolución 1160 de 2016', definicion: 'La norma colombiana con el manual de buenas prácticas de manufactura para laboratorios de medicamentos y la guía con la que se inspecciona su cumplimiento [1].' },
    { icono: 'Landmark', termino: 'INVIMA', definicion: 'El instituto nacional que vigila medicamentos y alimentos. Visita las plantas y emite el concepto para la certificación [2].' },
    { icono: 'Search', termino: 'Análisis de riesgo', definicion: 'La forma en que la resolución llama, en varios puntos, al estudio de lo que puede salir mal. En la guía ICH Q9 hace parte de un proceso más grande.' },
    { icono: 'Scale', termino: 'Enfoque de riesgo sanitario', definicion: 'La manera de vigilar que pone más atención donde el daño a la salud puede ser mayor.' },
  ],
  mapa: {
    centro: 'El riesgo en la norma colombiana',
    ramas: [
      { titulo: 'Qué pide la 1160', icono: 'Gavel', nodos: ['Monitoreo de áreas limpias', 'Retrabajos', 'Recuperación de lotes'] },
      { titulo: 'Qué no dice', icono: 'XCircle', nodos: ['No nombra la guía Q9', 'No pide un sistema completo'] },
      { titulo: 'Qué está vigente', icono: 'CalendarClock', nodos: ['1160 de 2016', '2190 de 2020', '886 de 2019: derogada'] },
      { titulo: 'Cómo actúa el INVIMA', icono: 'Landmark', nodos: ['Modelo basado en riesgo', 'Conceptos según los hallazgos'] },
      { titulo: 'Y en la farmacia', icono: 'Building2', nodos: ['Resolución 1403', 'Puntos de control'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cero resultados no es lo mismo que cero riesgo',
      parrafos: [
        'Priscila sintió calor en la cara. En dos capacitaciones le habían dicho que la 1160 exige gestión de riesgos según la guía Q9. Lo repitió durante años. Y ahí estaba el cero, grande, en la pantalla.',
        'Pidió el teclado. Borró dos palabras y dejó una sola: «riesgo». La resolución se llenó de marcas. Muchas eran frases de paso, como reducir el riesgo de confusión. Pero unas pocas eran órdenes con número propio.',
        'Una de las primeras está en la definición. La norma dice que las buenas prácticas buscan, sobre todo, **disminuir los riesgos** propios de fabricar medicamentos. Y los reúne en dos grupos: la contaminación cruzada y las mezclas [1]. Todo el manual es una respuesta a riesgos. Solo que ya viene contestada: ponga esto, separe aquello, registre lo otro.',
        'En las consideraciones generales, la norma menciona un nuevo concepto de análisis de riesgo, tomado de un informe de la OMS, y lo **recomienda** [1]. Priscila leyó el verbo en voz alta. Recomendar. No obligar. Genaro asintió, y ella también. Mejor un cero honesto que una cita inventada.',
      ],
    },
    {
      titulo: 'Los puntos donde sí te obliga',
      parrafos: [
        'Luego encontró lo que buscaba. En el anexo de productos estériles, que es el de sus gotas, la norma habla del **monitoreo de las áreas limpias**. Los sitios donde se toman las muestras deben basarse en un estudio formal de **análisis de riesgo** y en los resultados de la clasificación del área [1]. Ahí no recomienda. Dice «deben».',
        'Unas líneas después lo repite para la cantidad de sitios y el tamaño de las muestras. Y para las áreas de menor exigencia, las que llaman **C y D**, pide trabajar con los principios de la administración del riesgo [1].',
        '¿Por qué ahí? Porque no se puede vigilar cada centímetro de una sala. Hay que escoger. Y si escoges mal, puedes tener años de resultados perfectos tomados en el rincón donde nunca pasa nada.',
        'Es como poner una sola cámara de seguridad en una casa. Si la pones en el patio porque ahí había un tomacorriente, vas a tener meses de video de un gato. La puerta principal quedará sin mirar, y tú dormirás tranquilo. El estudio de riesgo es lo que te obliga a preguntar por dónde entraría el ladrón antes de comprar el cable.',
        'Hay dos puntos más, y estos valen para cualquier planta. Si vas a **retrabajar** un producto rechazado, el procedimiento se autoriza después de evaluar los riesgos. Lo mismo cuando quieres **recuperar** un lote bueno dentro de otro del mismo producto. En ese caso hay que mirar incluso si cambia su vida útil [1].',
        'La guía de inspección lo pregunta sin rodeos: si existe un procedimiento que evalúe los riesgos de esa recuperación [1]. Así que un día alguien te hará esa pregunta, con un bolígrafo en la mano.',
      ],
    },
    {
      titulo: 'La norma que muchos citan y ya no existe',
      parrafos: [
        'Genaro, que ya estaba entretenido, trajo un documento de la carpeta de la planta. Decía: «de acuerdo con la Resolución 886 de 2019». Priscila revisó. Esa resolución había modificado la 1160, pero fue **derogada** por la **Resolución 2190 de 2020** [4]. El documento llevaba años citando una norma muerta.',
        'La 2190 también trae el riesgo a la mesa. Cuando una planta se certifica por primera vez o amplía lo que hace, no siempre tiene listas todas las validaciones. La norma permite presentarlas **por etapas**, de acuerdo con un enfoque de riesgo sanitario, con un protocolo general y un cronograma [4].',
        '¿Y la 1160 sigue en pie después de tanto tiempo? Sí. En 2023 el Ministerio publicó la Resolución 2334, que dispone su **permanencia** [5]. Ese es el par que debes citar hoy: la 1160, con los cambios de la 2190.',
        'Genaro hizo la pregunta de quien paga: «¿Y eso qué daño hace?». Priscila le mostró un formato de validación armado con las reglas viejas. El equipo había trabajado bien, con cuidado y con firmas, para cumplir un texto que ya nadie iba a revisar. Perder tiempo también cuesta.',
        'La lección cabe en un papelito pegado al monitor. Antes de citar una norma, mira tres cosas: si sigue vigente, quién la modificó y qué numeral estás usando.',
      ],
    },
    {
      titulo: 'El INVIMA también escoge dónde mirar',
      parrafos: [
        'Quedaba la otra mitad de la historia. ¿Cómo piensa quien te visita?',
        'La **Resolución 1229 de 2013** organiza la vigilancia sanitaria en Colombia. Su base es el riesgo: evaluarlo, gestionarlo y comunicarlo, a lo largo de toda la cadena que lleva un producto hasta la gente. Está escrita sobre todo para las autoridades. Pero a quien produce le deja una frase pesada: responde por los riesgos y los daños que cause su actividad [6].',
        'El **Decreto 335 de 2022** lleva esa idea a la certificación. Si en la visita aparecen incumplimientos, el INVIMA no se limita a contarlos. Hace un **análisis del riesgo de los hallazgos** para decidir el concepto [2].',
        'Puede darte un concepto que se llama **cumple condicionado**. Quedan requisitos pendientes, pero el riesgo permite trabajar mientras los resuelves. Desde la visita tienes hasta tres meses para pedir que los verifiquen [2]. Y puede darte un **no cumple**.',
        'Piénsalo como un médico en urgencias. Un raspón y un dolor en el pecho son dos hallazgos, y nadie los atiende en orden de llegada. Tener pocos incumplimientos no te salva si uno de ellos puede enfermar a un paciente.',
      ],
    },
    {
      titulo: 'Lo que Genaro sí firmó',
      parrafos: [
        'Priscila cambió su solicitud. Ya no decía «la norma exige gestión de riesgos». Traía tres columnas. En la primera, lo que **obliga** la 1160: el estudio de riesgo para el monitoreo, los retrabajos y las recuperaciones. En la segunda, lo que **recomienda** la guía Q9: un proceso completo, con las mismas reglas para toda la planta [7]. En la tercera, lo que ellos **decidían**.',
        'Genaro preguntó por la primera columna. ¿Tenían el estudio del monitoreo? Priscila buscó. Había un plano con ocho puntos rojos. Nadie supo decir por qué ocho, ni por qué ahí. «Siempre han estado ahí», contestó alguien de microbiología. Eso no es un estudio. Es una costumbre.',
        'Lo hicieron esa semana, caminando la sala. Descubrieron que ningún punto quedaba cerca de la puerta del vestidor, por donde entra todo el mundo. Movieron dos puntos y agregaron uno. El primer mes, el de la puerta dio más colonias que los otros ocho juntos. No era un problema nuevo. Era un problema que **no estaban viendo**.',
        'Si trabajas en una farmacia y no en una planta, también hay algo para ti. La **Resolución 1403 de 2007** pide que el sistema de calidad del servicio farmacéutico identifique puntos de control sobre los riesgos más probables o de mayor impacto [8]. Otra norma, otras palabras, la misma idea.',
        'Genaro firmó. No por miedo a una multa. Firmó porque entendió qué era obligación, qué era consejo y qué era decisión suya. Y Priscila dejó de repetir lo que le habían dicho en una capacitación. Ahora abre el documento, busca la palabra y lee el verbo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Dónde pide la Resolución 1160 mirar el riesgo',
      alt: 'Los puntos de la Resolución 1160 que hablan de riesgo: definición de buenas prácticas, retrabajo, recuperación de lotes y monitoreo de áreas limpias, con lo que pide cada uno.',
      columnas: ['Tema', 'Dónde está', 'Qué dice', 'Fuerza'],
      filas: [
        ['Para qué existen las buenas prácticas', 'Anexo 1, 2.1', 'Disminuir los riesgos propios de fabricar', 'Explica'],
        ['Análisis de riesgo como concepto', 'Anexo 1, consideraciones generales', 'Aplicarlo a la producción y a la seguridad del personal', 'Recomienda'],
        ['Retrabajo de un rechazado', 'Anexo 1, 14.29', 'Autorizar el procedimiento después de evaluar los riesgos', '**Obliga**'],
        ['Recuperación de un lote', 'Anexo 1, 14.30', 'Evaluar los riesgos, incluido el efecto en la vida útil', '**Obliga**'],
        ['Sitios de monitoreo en estériles', 'Anexo 2, 4.7 y 4.7.6', 'Basarse en un estudio formal de análisis de riesgo', '**Obliga**'],
        ['Monitoreo en grados C y D', 'Anexo 2, 4.7.7', 'Seguir los principios de administración del riesgo', '**Obliga**'],
      ],
      nota: 'La resolución no nombra la guía ICH Q9 ni pide un sistema completo de gestión de riesgos.',
      fuente: 'Resolución 1160 de 2016 [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Revisa tus documentos hoy',
      texto: 'Busca «886 de 2019» en tus procedimientos. Si aparece, corrígelo: esa resolución fue derogada por la 2190 de 2020 [4]. Lo vigente es la 1160 de 2016, con los cambios de la 2190.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: '¿Me obliga, me lo recomiendan o lo decido yo?',
      alt: 'Tres preguntas en orden: si la norma vigente lo ordena, es obligación; si lo dice una guía de ICH o de la OMS, es recomendación; si no aparece en ninguna, es decisión de la empresa.',
      preguntas: [
        {
          pregunta: '¿Una norma colombiana vigente lo ordena para esta actividad?',
          respuestas: [
            { cuando: 'Sí, dice «debe»', hacer: 'Es obligación. Anota el numeral y cúmplelo.', tono: 'alto' },
            { cuando: 'No lo ordena', hacer: 'Pasa a la pregunta que sigue.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Lo dice una guía de ICH o de la OMS?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Es recomendación. Úsala, o escribe por qué escogiste otro camino.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Pasa a la última pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Está en tu propio procedimiento?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Es práctica propia. La decidiste tú, y ahora debes cumplirla.', tono: 'bien' },
            { cuando: 'Tampoco', hacer: 'Es una costumbre. Escríbela con su razón, o déjala.', tono: 'alerta' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿En cuál de estas situaciones pide la Resolución 1160, con todas sus letras, evaluar los riesgos?',
      opciones: [
        { texto: 'Al cambiar el color de la caja de un producto que ya se vende.', correcta: false, retro: 'Es buena idea mirar qué puede confundirse, pero ese numeral no está entre los que piden una evaluación de riesgos.' },
        { texto: 'Al escoger al personal que va a trabajar en el área de empaque.', correcta: false, retro: 'La norma pide personal calificado, y no una evaluación de riesgos para contratarlo.' },
        { texto: 'Al escoger dónde se toman las muestras en un área estéril.', correcta: true, retro: 'Eso es. Los sitios deben salir de un estudio formal de análisis de riesgo y de los resultados de la clasificación.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'En el procedimiento de validación aparece esta cita: «Resolución 886 de 2019». ¿Qué haces?',
      opciones: [
        { texto: 'La dejo, porque modificó a la 1160 y así queda más completa.', correcta: false, retro: 'La modificó un tiempo. Después fue derogada, y citarla es apoyarse en una norma que ya no existe.' },
        { texto: 'La cambio por la 1160 y la 2190, y reviso qué más cambió.', correcta: true, retro: 'Perfecto. No basta con cambiar el número. Hay que leer si lo que decía el procedimiento sigue siendo cierto.' },
        { texto: 'La cambio por la guía ICH Q9, porque es internacional y vigente.', correcta: false, retro: 'Una guía no reemplaza una norma. Puedes citar las dos, cada una en su lugar.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: '¿Quieres repasar las buenas prácticas?', texto: 'Este artículo reúne lo que se espera de la calidad dentro de una planta, con ejemplos de manufactura.', boton: 'Repasar manufactura', ruta: '/articulos/ops-calidad-buenas-practicas-manufactura' },
    { titulo: '¿Cuánto sabes de la norma colombiana?', texto: 'Resuelve el examen de asuntos regulatorios y mira qué temas te conviene volver a leer.', boton: 'Medir lo que sé', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Un lote partido en dos',
    enunciado: 'En la planta de Villamaría quedan 40 litros buenos de un lote de gotas que se interrumpió por un corte de luz. Producción quiere sumarlos al lote de mañana, de 400 litros. Priscila tiene que decir si se puede y qué hace falta. Las cifras son un ejemplo.',
    pasos: [
      { titulo: 'Preguntar qué dice la norma', accion: 'Abre el Anexo 1, numeral 14.30. Trata justo de introducir un lote que cumple dentro de otro del mismo producto.', porque: 'La respuesta empieza en el numeral, no en la experiencia de cada quien.' },
      { titulo: 'Leer el verbo', accion: 'La norma pide autorización previa, un procedimiento y una evaluación de los riesgos.', porque: 'Son tres obligaciones distintas. Tener una no reemplaza las otras dos.' },
      { titulo: 'Hacer la evaluación', accion: 'Pregunta qué puede salir mal: contaminación durante la espera, pérdida de fármaco, mezcla con otra cosa. También calcula la fecha de vencimiento con la parte más vieja.', porque: 'El numeral nombra la vida útil de forma expresa. Olvidarla es un incumplimiento, no un detalle.' },
      { titulo: 'Decidir con datos', accion: 'Los 40 litros esperaron once horas en un tanque que solo está validado para seis. La respuesta es no.', porque: 'Son 5 horas más de lo demostrado, y son gotas estériles. La evaluación también sirve para negar.' },
    ],
    conclusion: 'Los 40 litros se descartan y queda escrito por qué. El lote de mañana sale solo. La próxima vez, la pregunta será otra: qué hacer para que un corte de luz no detenga un llenado.',
  },
  practica: {
    titulo: 'Clasifica cinco frases', objetivo: 2,
    enunciado: 'En una reunión oyes cinco frases sobre una planta de estériles: 1) «Hay que hacer un estudio de riesgo para escoger los puntos de monitoreo». 2) «Hay que nombrar un facilitador en las evaluaciones más formales». 3) «Hay que revisar todas las evaluaciones cada enero». 4) «Hay que evaluar los riesgos antes de autorizar un retrabajo». 5) «Hay que tener un sistema completo de gestión de riesgos porque lo dice la 1160».',
    preguntas: [
      '¿Cuáles son obligación legal?',
      '¿Cuál es una recomendación y cuál es una práctica propia?',
      '¿Cuál es falsa tal como está dicha, y cómo la corregirías?',
    ],
    pistas: [
      'Vuelve a la tabla. Dos de las cinco frases están ahí con numeral.',
      'Una fecha fija, como «cada enero», rara vez sale de una guía. ¿Quién la habrá escogido?',
      'En la falsa, el problema no es la idea. Es la fuente.',
    ],
    solucion: [
      '**Obligación:** la 1 y la 4. Están en el Anexo 2, numeral 4.7, y en el Anexo 1, numeral 14.29.',
      '**Recomendación:** la 2. La guía ICH Q9 menciona a quien facilita como parte de un trabajo más formal.',
      '**Práctica propia:** la 3. La guía pide revisar, pero no fija enero. Lo decide la empresa, y si lo escribe debe cumplirlo.',
      '**Falsa:** la 5. La 1160 pide evaluar riesgos en puntos concretos. El sistema completo lo describe la guía Q9, como recomendación. La frase correcta sería: «Conviene tener un sistema completo, porque nos ayuda a cumplir la 1160 y lo recomienda ICH».',
    ],
  },
  caso: {
    titulo: 'Un solo hallazgo', objetivo: 4,
    contexto: 'Una planta de inyectables recibe la visita del INVIMA. Al final aparecen siete hallazgos. Seis son de documentos: firmas ilegibles, versiones viejas, un formato incompleto. El séptimo dice que el monitoreo del punto de llenado estuvo suspendido durante tres semanas y se siguió produciendo. El gerente respira: «Casi todo es papel. Nos van a dar el cumple condicionado, seguro».',
    pregunta: '¿Qué le contestas?',
    opciones: [
      { texto: 'Que no hay nada seguro: el INVIMA mira el riesgo de cada hallazgo, y el séptimo puede tocar a un paciente.', correcta: true, retro: 'Así funciona el Decreto 335. No es un conteo. Tres semanas de inyectables sin vigilar el llenado pesan más que seis firmas.' },
      { texto: 'Que tiene razón, porque el concepto depende de la proporción de hallazgos de papel frente a los de planta.', correcta: false, retro: 'La norma no habla de proporciones. Habla de analizar el riesgo de los hallazgos. Uno solo puede cambiar el resultado.' },
      { texto: 'Que cualquier hallazgo lleva a un no cumple, porque el decreto no permite certificar con requisitos pendientes.', correcta: false, retro: 'Existe el concepto de cumple condicionado, precisamente para requisitos pendientes cuando el riesgo lo permite.' },
      { texto: 'Que corrijan primero las seis firmas, porque son rápidas y así el número de hallazgos baja mucho antes.', correcta: false, retro: 'Se ve bien en una gráfica y deja lo grave para el final. Primero va el séptimo, incluidos los lotes de esas tres semanas.' },
    ],
  },
  errores: [
    { error: 'Decir que la Resolución 1160 exige aplicar ICH Q9.', correccion: 'No la nombra. Exige evaluar riesgos en puntos concretos [1]. Cita el numeral y presenta la guía como recomendación.' },
    { error: 'Concluir que, como no la nombra, no hay que hacer nada.', correccion: 'Quedan el monitoreo, los retrabajos y las recuperaciones. Ahí la norma dice «debe».' },
    { error: 'Escoger los puntos de monitoreo por costumbre o por comodidad.', correccion: 'Camina la sala y pregunta por dónde podría llegar la contaminación al producto. Deja escrito el porqué de cada punto.' },
    { error: 'Citar una resolución sin revisar si sigue vigente.', correccion: 'La 886 de 2019 es el ejemplo clásico: la derogó la 2190 de 2020 [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos grupos de riesgos nombra la Resolución 1160 cuando define las buenas prácticas?', respuesta: 'La contaminación cruzada y las mezclas o confusiones, por ejemplo por un mal etiquetado.' },
    { objetivo: 1, pregunta: '¿Qué debes evaluar, además de lo obvio, cuando recuperas un lote dentro de otro?', respuesta: 'Si la operación cambia la vida útil del producto. El numeral 14.30 lo pide de forma expresa.' },
    { objetivo: 2, pregunta: '¿Un sistema completo de gestión de riesgos es obligatorio según la 1160?', respuesta: 'No con esas palabras. Pide evaluar riesgos en puntos concretos. El sistema completo es una recomendación internacional que ayuda a cumplir.' },
    { objetivo: 3, pregunta: '¿Con qué resolución se lee hoy la 1160 de 2016?', respuesta: 'Con la 2190 de 2020, que la modificó y derogó la 886 de 2019.' },
    { objetivo: 4, pregunta: '¿Qué hace el INVIMA con los incumplimientos que encuentra al certificar?', respuesta: 'Analiza su riesgo para decidir el concepto. No le basta con contarlos.' },
  ],
  resumen: [
    'La Resolución 1160 **no nombra** la guía Q9 ni pide un sistema completo. Sí pide evaluar riesgos en puntos concretos [1].',
    'Obliga en el **monitoreo de áreas estériles**, en los **retrabajos** y en la **recuperación de lotes** [1].',
    'Cita la 1160 con la **2190 de 2020**. La 886 de 2019 está derogada [4].',
    'El INVIMA vigila con enfoque de riesgo y **analiza el riesgo de cada hallazgo** para dar su concepto [2,6].',
    'Busca la palabra, lee el **verbo** y separa lo que obliga, lo que se recomienda y lo que decides.',
  ],
  referencias: [
    R1160('Anexo 1, consideraciones generales y numerales 2.1, 14.29 y 14.30; Anexo 2, numeral 4.7; Anexo 3, ítem 14.44'),
    D335('Artículo 6'),
    SEET,
    R2190('Artículos 1, 2 y 4'),
    R2334('Artículo 1'),
    R1229('Artículos 1, 9 y 13'),
    Q9('Secciones 3, 4 y 5.1'),
    R1403('Artículo 17'),
    MOISSL,
  ],
  keywords: [
    'gestión de riesgos Resolución 1160 de 2016', 'INVIMA enfoque de riesgo', 'Resolución 2190 de 2020', 'Decreto 335 de 2022 cumple condicionado',
    'análisis de riesgo BPM Colombia', 'monitoreo de áreas limpias análisis de riesgo', 'Resolución 1229 de 2013', 'Resolución 886 de 2019 derogada',
  ],
};
