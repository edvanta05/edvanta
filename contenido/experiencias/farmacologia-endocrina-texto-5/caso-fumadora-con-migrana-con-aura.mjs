/**
 * El caso de Vanessa es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 23-dic-2026 desde PubMed y PubMed Central.
 * Texto completo: Nguyen 2024 (criterios de elegibilidad), Tepper 2016 (revisión sistemática de
 *   anticoncepción hormonal en mujeres con migraña), Curtis 2024 (recomendaciones de práctica).
 * Solo resumen: Bukhari 2023 (ictus en adultos jóvenes).
 * Solo la ficha de la publicación: la sexta edición de los criterios de la OMS, de noviembre de 2025.
 *
 * Diferencias entre fuentes: Tepper 2016 califica la calidad de la evidencia sobre migraña y
 * anticonceptivos como regular a pobre, y los intervalos de confianza de los estudios citados son
 * amplios. La guía de 2024 asigna igualmente la categoría 4 a los combinados con aura. La clase
 * cuenta las dos cosas.
 *
 * Qué no se pudo comprobar: el texto de la sexta edición de la OMS vive en iris.who.int y la red del
 * entorno bloquea ese servidor. No se cita ninguna categoría atribuida a la OMS.
 *
 * Nota sobre la resonancia que ilustra la clase: el caso publicado es el de una mujer de 26 años que
 * usaba píldoras anticonceptivas y tenía migraña SIN aura, y el ictus se atribuyó a una embolia
 * paradójica por un defecto del tabique auricular. El pie lo dice así para no sugerir lo que la
 * imagen no muestra.
 */
import { usmec, tepper, bukhari, usspr, oms6 } from './fuentes.mjs';

export default {
  titulo: 'Caso: anticoncepción combinada en mujer fumadora con migraña con aura',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: { texto: 'Te damos la bienvenida a la cuarta clase de la quinta unidad del Curso de Farmacología Endocrina. Hoy desarmamos un caso completo en Tuluá. Tres datos sueltos que, juntos, cambian la conducta.' },
  objetivo: 'El objetivo de esta clase es que reconozcas la migraña con aura como una contraindicación de los métodos combinados. Y que sepas qué preguntar, qué explicar y a quién remitir cuando además hay tabaco.',
  gancho: {
    titulo: 'Las luces antes del dolor',
    texto: 'Vanessa tiene treinta y seis años y trabaja como tatuadora. Llega por otra cosa: quiere algo para el dolor de cabeza. Mientras conversan, cuenta tres datos sin darles importancia. Que fuma «como media cajetilla» desde los veinte. Que usa píldoras combinadas desde hace cuatro años. Y que antes del dolor ve «unas luces en zigzag» que le tapan parte de la vista, durante veinte minutos.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Dos personas revisan juntas información en una tableta durante una conversación tranquila.',
      pie: 'La información de este caso no apareció en una historia clínica. Apareció conversando.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/factores-de-riesgo-de-ictus-en-jovenes.webp', ancho: 775, alto: 518,
      credito: { fuente: 'Bukhari S, Yaghi S, Bashir Z. J Clin Med. 2023;12(15):4999, figura 1', url: 'https://doi.org/10.3390/jcm12154999', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Esquema dividido en dos columnas: a la izquierda los factores de riesgo tradicionales y a la derecha los factores propios de las personas jóvenes.',
      pie: 'Los factores de riesgo de ictus en personas jóvenes. A un lado los de siempre, con el tabaquismo entre ellos. Al otro, los propios de esta edad: migraña, embarazo y posparto, anticonceptivos orales, drogas ilícitas y estados de hipercoagulabilidad.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/mecanismos-de-ictus-en-jovenes.webp', ancho: 745, alto: 516,
      credito: { fuente: 'Bukhari S, Yaghi S, Bashir Z. J Clin Med. 2023;12(15):4999, figura 2', url: 'https://doi.org/10.3390/jcm12154999', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Esquema circular con seis mecanismos alrededor del texto central sobre el ictus en adultos jóvenes.',
      pie: 'Seis mecanismos por los que ocurre un ictus en adultos jóvenes: aterosclerosis de vaso grande, disección arterial, embolia de origen cardíaco, trombosis venosa, trombosis arterial y foramen oval permeable.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/resonancia-de-infarto-cerebral.webp', ancho: 750, alto: 404,
      credito: { fuente: 'Arai N, Yachi K, Ishihara R, et al. Cureus. 2025;17(5):e83765, figura 1', url: 'https://doi.org/10.7759/cureus.83765', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos imágenes de resonancia de un cerebro. En la primera, una flecha señala una zona brillante en el lado derecho. En la segunda, una punta de flecha señala una arteria interrumpida.',
      pie: 'Un infarto cerebral en una mujer de 26 años. La flecha marca la lesión; la punta de flecha, la arteria ocluida. En el caso publicado ella usaba píldoras anticonceptivas y tenía migraña sin aura, y el ictus se atribuyó a una embolia paradójica por un defecto del tabique auricular.',
    },
  ],
  activacion: [
    {
      pregunta: 'Tres ingredientes solos no hacen daño, pero juntos sí. ¿Se te ocurre un ejemplo del día a día?',
      respuesta: 'Pasa con las mezclas de limpieza del hogar. Y pasa con los factores de riesgo: lo que importa no es cada uno, sino la suma.',
    },
    {
      pregunta: 'De la clase pasada: ¿qué significa que un método sea categoría cuatro para alguien?',
      respuesta: 'Que representa un riesgo de salud inaceptable si se usa. No es un «con cuidado»: es un alto.',
    },
  ],
  objetivos: [
    'Distinguir una migraña con aura de una sin aura por lo que la persona describe.',
    'Explicar por qué los métodos combinados son categoría cuatro con aura.',
    'Dimensionar el riesgo con los números disponibles y con su incertidumbre.',
    'Identificar qué métodos siguen disponibles cuando el combinado no se puede.',
    'Ordenar la conversación y la remisión sin cambiar el tratamiento por cuenta propia.',
  ],
  conceptos: [
    { icono: 'Eye', termino: 'Aura', definicion: 'Síntoma neurológico focal que precede o acompaña al dolor. Con ella, los combinados son categoría cuatro [1].' },
    { icono: 'Cigarette', termino: 'Tabaquismo', definicion: 'Factor de riesgo tradicional de ictus. A partir de los treinta y cinco años cambia la categoría de los combinados [1].' },
    { icono: 'Activity', termino: 'Ictus isquémico', definicion: 'Interrupción del flujo de sangre a una parte del cerebro. En mujeres en edad fértil es poco frecuente en términos absolutos [2].' },
    { icono: 'Layers', termino: 'Método de progestágeno solo', definicion: 'Alternativa sin estrógeno. Con migraña con aura queda en categoría uno [1].' },
  ],
  mapa: {
    centro: 'Tres datos que suman',
    ramas: [
      { titulo: 'El aura', icono: 'Eye', nodos: ['Síntoma neurológico focal', 'Categoría cuatro con combinados'] },
      { titulo: 'El tabaco', icono: 'Cigarette', nodos: ['Factor tradicional de ictus', 'Pesa más desde los treinta y cinco'] },
      { titulo: 'El estrógeno', icono: 'Pill', nodos: ['Riesgo según la dosis', 'También en parche y anillo'] },
      { titulo: 'Lo que queda', icono: 'ShieldCheck', nodos: ['Progestágeno solo', 'Dispositivos'] },
      { titulo: 'Tu papel', icono: 'ClipboardList', nodos: ['Preguntar y registrar', 'Remitir, no cambiar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Tres datos sueltos',
      parrafos: [
        'Vanessa no vino a hablar de anticoncepción. Vino por el dolor de cabeza. Eso es lo habitual: la información que decide la conducta casi nunca viene en el motivo de consulta.',
        'Los tres datos aparecieron solos: fuma, usa combinados y ve luces antes del dolor. Por separado, ninguno alarma a nadie. Juntos cambian la conducta.',
        'Empieza por el que decide. Con migraña con aura, los anticonceptivos combinados son **categoría cuatro** [1]. Es decir, riesgo de salud inaceptable si se usan. Sin aura, la migraña sola dejaría los combinados en categoría dos [1].',
        'Agrega el segundo dato. Vanessa tiene treinta y seis años y fuma. A partir de los treinta y cinco, el tabaco por sí solo ya mueve la categoría de los combinados [1].',
        'Y hay una advertencia expresa en la guía que conviene subrayar. La clasificación de la migraña corresponde a personas sin otros factores de riesgo de ictus, y menciona la edad, la hipertensión y el tabaquismo [1]. Vanessa tiene dos de esos tres.',
      ],
    },
    {
      titulo: 'Qué es un aura y qué no',
      parrafos: [
        'Todo depende de distinguir bien el aura. La guía lo dice con claridad. La clasificación exige un diagnóstico correcto, basado en el criterio de un síntoma neurológico focal específico [1]. Sin esa distinción, el resto del razonamiento se cae.',
        'Lo que describe Vanessa encaja con lo típico: un fenómeno visual que avanza, con zigzag y una zona de visión perdida, antes del dolor. Dura minutos y se va.',
        'Lo que **no** es aura: la molestia con la luz, las náuseas, el mareo general o el dolor que empeora con el ruido. Esos acompañan a muchas migrañas sin aura.',
        'Cuidado con confundir el aura con un síntoma nuevo. La guía pide que cualquier dolor de cabeza nuevo o un cambio marcado en los dolores de cabeza sea evaluado [1]. Eso no es una formalidad: ahí se esconden cosas que no son migraña.',
        'La migraña es frecuente en mujeres: alrededor del cuarenta y tres por ciento la presenta alguna vez en la vida, y cerca de un tercio de ellas tiene aura [2]. Así que esta conversación aparecerá seguido en tu práctica.',
      ],
    },
    {
      titulo: 'Los números, con su incertidumbre',
      parrafos: [
        'Aquí hay que ser honesto en dos direcciones: ni minimizar ni exagerar. Las dos cosas hacen daño en el mostrador.',
        'En mujeres con migraña, usar anticonceptivos combinados se asoció con un riesgo de ictus entre dos y cuatro veces mayor que en quienes no los usaban [2]. Los metaanálisis de migraña con aura, sin considerar el método, muestran entre dos coma tres y dos coma cinco veces más ictus isquémico [2].',
        'Y aparece el efecto de la suma. Hubo un estudio de prevención de ictus en mujeres jóvenes. Allí se juntaron migraña con aura, tabaquismo y uso de anticonceptivos orales. La razón de probabilidades fue de siete, con un intervalo de confianza entre uno coma cuatro y veintidós coma ocho [2]. La migraña con aura sola quedó en uno coma cinco [2]. Ese intervalo tan ancho dice algo importante: el dato apunta en una dirección y no es preciso. Así hay que contarlo.',
        'La dosis de estrógeno también se movió. Con más de cincuenta microgramos de etinilestradiol la razón fue tres coma veintiocho; con treinta a cuarenta microgramos, uno coma setenta y cinco; con veinte microgramos, uno coma cincuenta y seis [2]. Menos estrógeno no es lo mismo que nada de estrógeno.',
        'El parche y el anillo tampoco quedan fuera. El anillo mostró un riesgo relativo de dos coma cinco, con intervalo entre uno coma cuatro y cuatro coma cuatro [2]. Cambiar la vía no quita el estrógeno.',
        'Ahora, la otra cara. La incidencia absoluta de ictus en mujeres en edad reproductiva va de cuatro coma tres a ocho coma nueve por cada cien mil al año [2]. Es poco frecuente. Multiplicar un número pequeño sigue dando un número pequeño. Y los propios autores califican la calidad de la evidencia como regular a pobre [2].',
        'Esa es la forma correcta de contarlo. El riesgo relativo sube, el riesgo absoluto sigue siendo bajo, y la evidencia tiene limitaciones. Aun así, la guía asigna categoría cuatro, porque existe una alternativa igual de eficaz sin ese riesgo añadido [1].',
      ],
    },
    {
      titulo: 'Lo que sí le queda',
      parrafos: [
        'Esta es la parte que convierte la mala noticia en una solución. Y es la que más tranquiliza a quien está sentada enfrente.',
        'Con migraña con aura, los métodos de progestágeno solo quedan en **categoría uno**: la píldora, la inyección y el implante [1]. El dispositivo con levonorgestrel, también uno [1].',
        'La revisión sistemática coincide: no encontró aumento del riesgo de ictus con los métodos de progestágeno solo [2].',
        'Así que la frase no es «usted no puede usar nada». Es «hay varias opciones y una de ellas no sirve para usted».',
        'Conviene además mirar el panorama del ictus joven. Las revisiones recuerdan que en esta edad coinciden factores tradicionales, como el tabaquismo, con otros propios: la migraña, el embarazo y el posparto, los anticonceptivos orales y los estados de hipercoagulabilidad [3]. Los mecanismos también son variados, desde la disección arterial hasta el foramen oval permeable [3].',
        'Eso explica por qué un ictus joven se estudia completo y no se le cuelga automáticamente a la píldora.',
      ],
    },
    {
      titulo: 'Qué haces tú con Vanessa',
      parrafos: [
        'Ordena la conversación en cuatro movimientos. Si los haces en ese orden, no se te queda nada por fuera.',
        'Primero, preguntas bien. Cómo son las luces, cuánto duran, si aparecen antes del dolor, desde cuándo, cuántos cigarrillos al día y desde qué edad. Nada de eso es curiosidad.',
        'Segundo, explicas sin asustar. Le dices que esa combinación está señalada como de riesgo inaceptable en las guías, que existen alternativas igual de eficaces, y que el cambio lo decide quien la atienda.',
        'Tercero, no suspendes nada en el mostrador. Si queda sin método de un día para otro, el riesgo que aparece es otro. Si hay que usar protección adicional entretanto, se explica cómo [4].',
        'Cuarto, remites con todo escrito, y marcas lo urgente. Si el aura dura más de lo habitual, si aparece debilidad de un lado, si el habla se altera o si el dolor es el peor de su vida, eso no espera cita: eso es urgencias.',
        'Vanessa pregunta si entonces el cigarrillo también entra. Le dices que sí, y que es el único de los tres factores que ella puede cambiar por decisión propia. Le ofreces la información de cómo buscar apoyo para dejarlo. No le haces un sermón.',
        'Una semana después vuelve con una fórmula nueva de un método de progestágeno solo y una cita en neurología. «Nadie me había preguntado por las luces», dice. Esa frase resume la clase.',
        'Para cerrar, un apunte de rigor. Los números de categorías que usamos aquí son de la guía estadounidense de 2024. La Organización Mundial de la Salud publicó su sexta edición de los criterios en noviembre de 2025 [5]. Cuando cites, di de cuál documento viene el número.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'La misma persona, método por método',
      alt: 'Tabla con los métodos y la categoría que les corresponde a una mujer con migraña con aura.',
      columnas: ['Método', 'Con migraña con aura', 'Qué significa'],
      filas: [
        ['Píldora combinada, parche o anillo', '4', 'Riesgo de salud inaceptable'],
        ['Píldora de progestágeno solo', '1', 'Sin restricción'],
        ['Inyección trimestral', '1', 'Sin restricción'],
        ['Implante', '1', 'Sin restricción'],
        ['Dispositivo con levonorgestrel', '1', 'Sin restricción'],
      ],
      nota: 'Con migraña sin aura, los combinados quedan en categoría dos. El aura es lo que mueve la respuesta.',
      fuente: 'Elaborada con la referencia [1].',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: 'Las luces antes del dolor',
      alt: 'Flujo para orientar una consulta de dolor de cabeza en alguien que usa anticonceptivos combinados.',
      preguntas: [
        { pregunta: '¿Hay síntomas neurológicos antes del dolor?', respuestas: [
          { cuando: 'Sí: luces en zigzag, zona de visión perdida, hormigueo que avanza', hacer: 'Encaja con aura. Sigue.', sigue: true, tono: 'alerta' },
          { cuando: 'No: solo molestia con la luz, náusea o ruido', hacer: 'Apunta a migraña sin aura. Igual se documenta.', tono: 'normal' },
        ] },
        { pregunta: '¿Qué método usa?', respuestas: [
          { cuando: 'Píldora combinada, parche o anillo', hacer: 'Con aura queda en categoría cuatro. Remite.', sigue: true, tono: 'alto' },
          { cuando: 'Progestágeno solo o dispositivo', hacer: 'Categoría uno. Se documenta y se explica.', tono: 'bien' },
        ] },
        { pregunta: '¿Hay señales que no esperan?', respuestas: [
          { cuando: 'Debilidad de un lado, habla alterada, aura prolongada o el peor dolor de su vida', hacer: 'Urgencias, de inmediato.', tono: 'alto' },
          { cuando: 'Nada de eso', hacer: 'Remisión con todo escrito y sin suspender nada por cuenta propia.', tono: 'normal' },
        ] },
      ],
      nota: 'Es una guía de conversación, no un diagnóstico. El aura la confirma quien evalúa.',
      fuente: 'Elaborado con las referencias [1,2].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta', titulo: 'Lo que no espera cita',
      texto: 'Debilidad de un lado del cuerpo, dificultad para hablar, un aura que dura mucho más de lo habitual o el peor dolor de cabeza de la vida. Eso no se maneja en el mostrador ni con una cita para la otra semana. Eso es urgencias.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una mujer dice que antes del dolor ve manchas brillantes que se mueven y pierde un pedazo del campo visual. ¿Cómo lo clasificas para la conversación?',
      opciones: [
        { texto: 'Encaja con un aura y cambia la conducta sobre el método', correcta: true, retro: 'Correcto. Es un síntoma neurológico focal que precede al dolor, y eso mueve la categoría.' },
        { texto: 'Es molestia con la luz, algo común en cualquier migraña', correcta: false, retro: 'La fotofobia no es aura. El aura es un síntoma neurológico focal.' },
        { texto: 'No se puede clasificar sin una imagen del cerebro primero', correcta: false, retro: 'El aura se reconoce por la descripción. Las imágenes se piden por otras razones.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Alguien dice que la píldora «le va a causar un derrame seguro». ¿Qué le contestas?',
      opciones: [
        { texto: 'Que el riesgo relativo sube pero el absoluto sigue siendo bajo', correcta: true, retro: 'Correcto. La incidencia en mujeres en edad fértil va de cuatro coma tres a ocho coma nueve por cien mil al año.' },
        { texto: 'Que tiene razón y que debería suspenderla de inmediato hoy', correcta: false, retro: 'Ni la magnitud ni la conducta son esas. Nada se suspende en el mostrador.' },
        { texto: 'Que es un mito sin ningún respaldo en la literatura médica', correcta: false, retro: 'No es un mito. El riesgo existe y por eso hay una categoría cuatro.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Con migraña con aura, ¿qué métodos siguen en categoría uno?',
      opciones: [
        { texto: 'Los de progestágeno solo y el dispositivo con levonorgestrel', correcta: true, retro: 'Correcto. Píldora de progestágeno, inyección, implante y dispositivo quedan en uno.' },
        { texto: 'Solo el dispositivo de cobre, por no tener ninguna hormona', correcta: false, retro: 'El de cobre sirve, pero los de progestágeno también quedan en categoría uno.' },
        { texto: 'El anillo vaginal, porque no pasa por el estómago primero', correcta: false, retro: 'El anillo es combinado y lleva estrógeno. Cambiar la vía no cambia eso.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 2, titulo: 'Repasa la migraña por dentro',
      texto: 'El caso clínico de migraña te da el otro lado de esta conversación: cómo se trata el dolor y qué se vigila. Vuelve aquí después.',
      boton: 'Ver el caso de migraña', ruta: '/casos-clinicos/migrana',
    },
    {
      titulo: 'Mide lo que sabes de trombosis',
      texto: 'El examen avanzado de trombosis y anticoagulación cubre el terreno donde estrógeno, tabaco y coágulos se encuentran.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-trombosis-y-anticoagulacion',
    },
  ],
  ejemploResuelto: {
    titulo: 'La consulta de Vanessa, paso a paso',
    enunciado: 'Mujer de 36 años, fumadora de media cajetilla diaria desde los 20, usuaria de píldora combinada desde hace cuatro años. Describe luces en zigzag con pérdida de un pedazo del campo visual durante veinte minutos antes del dolor. Pregunta qué tomar para el dolor.',
    pasos: [
      { titulo: 'Reconoce el aura', accion: 'La descripción encaja con un síntoma neurológico focal previo al dolor.', porque: 'Es el dato que mueve la categoría del método combinado.' },
      { titulo: 'Ubica la categoría', accion: 'Con aura, los combinados quedan en categoría cuatro.', porque: 'La guía la define como riesgo de salud inaceptable si el método se usa.' },
      { titulo: 'Suma los otros factores', accion: 'Anota la edad y el tabaquismo.', porque: 'La guía advierte que su clasificación de migraña es para personas sin otros factores de riesgo de ictus.' },
      { titulo: 'Ofrece el camino, no el cambio', accion: 'Explica que hay métodos en categoría uno y remite para que se los formulen.', porque: 'La decisión del método es de quien atiende, no del mostrador.' },
      { titulo: 'Marca lo urgente', accion: 'Enseña las señales que obligan a ir a urgencias.', porque: 'Un dolor nuevo o un cambio marcado debe evaluarse, y algunos síntomas no esperan.' },
      { titulo: 'Deja abierta la puerta del tabaco', accion: 'Ofrece información sobre apoyo para dejar de fumar.', porque: 'Es el único de los tres factores que ella puede cambiar por decisión propia.' },
    ],
    conclusion: 'Vanessa vino por el dolor y se va con tres cosas: una remisión, una explicación y una alternativa. Ninguna de las tres se la dio el medicamento.',
  },
  practica: {
    titulo: 'La hermana de Vanessa', objetivo: [1, 2],
    enunciado: 'Dos días después llega Clotilde, hermana de Vanessa, de 31 años. No fuma. Usa el mismo anillo vaginal desde hace dos años. Cuenta que a ella también le dan migrañas, pero que nunca ha visto luces: le molesta la claridad y le dan náuseas. Quiere saber si debe cambiar de método «como la hermana».',
    preguntas: [
      '¿Lo que describe Clotilde es un aura?',
      '¿Qué categoría le corresponde al anillo en su caso?',
      '¿Qué le adviertes para el futuro?',
    ],
    pistas: [
      'El aura es un síntoma neurológico focal, no una molestia general.',
      'Sin aura, la categoría de los combinados no es la misma.',
      'La guía dice algo expreso sobre los dolores de cabeza nuevos o cambiados.',
    ],
    solucion: [
      'No. La molestia con la luz y las náuseas acompañan a muchas migrañas sin aura y no son un síntoma neurológico focal.',
      'Con migraña sin aura, los combinados quedan en categoría dos: las ventajas generalmente superan los riesgos. El anillo puede seguir, con la conversación y el seguimiento corrientes.',
      'Que si en algún momento aparecen síntomas visuales focales antes del dolor, o si el patrón de los dolores cambia de manera marcada, eso debe evaluarse y puede cambiar la categoría del método.',
      'Y que lo que decidió el caso de su hermana no fue la migraña: fue el aura, sumada a la edad y al tabaco.',
    ],
  },
  caso: {
    titulo: 'El mensaje del grupo familiar', objetivo: [5, 3],
    contexto: 'Vanessa cuenta en el grupo familiar lo que le explicaste. Una prima responde que ella lleva diez años con píldoras combinadas y migraña con aura «y no le ha pasado nada», y que eso demuestra que la advertencia es exagerada.',
    pregunta: '¿Qué respondes?',
    opciones: [
      { texto: 'Que si no le ha pasado nada en diez años, el riesgo no aplica para ella', correcta: false, retro: 'La ausencia de un evento poco frecuente no demuestra ausencia de riesgo.' },
      { texto: 'Que el evento es poco frecuente, y que aun así hay alternativas sin ese riesgo', correcta: true, retro: 'Correcto. El riesgo absoluto es bajo, por eso muchas no tienen eventos. Y existen métodos en categoría uno.' },
      { texto: 'Que debe suspender hoy mismo las píldoras y no usar nada', correcta: false, retro: 'Quedar sin método también tiene consecuencias. Lo que corresponde es remitir para cambiarlo.' },
    ],
  },
  errores: [
    { error: 'Llamar aura a la molestia con la luz o a las náuseas.', correccion: 'El aura es un síntoma neurológico focal específico, y de esa distinción depende la categoría [1].' },
    { error: 'Pensar que el parche o el anillo evitan el problema del estrógeno.', correccion: 'También llevan estrógeno. El anillo mostró un riesgo relativo de dos coma cinco [2].' },
    { error: 'Decir que con migraña con aura no se puede usar ningún método hormonal.', correccion: 'Los de progestágeno solo y el dispositivo con levonorgestrel quedan en categoría uno [1].' },
    { error: 'Suspender el método en el mostrador y dejar a la persona sin nada.', correccion: 'Se remite y se acuerda protección adicional entretanto [4].' },
    { error: 'Presentar el riesgo como una certeza.', correccion: 'El riesgo relativo sube, el absoluto sigue bajo y los autores califican la evidencia como regular a pobre [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cómo distingues un aura de lo que no lo es?', respuesta: 'El aura es un síntoma neurológico focal que precede o acompaña al dolor, como luces en zigzag con pérdida de campo visual. La fotofobia, las náuseas o el mareo general no lo son.' },
    { objetivo: 2, pregunta: '¿Qué categoría tienen los combinados con migraña con aura y qué significa?', respuesta: 'Categoría cuatro: riesgo de salud inaceptable si el método se usa. Sin aura sería categoría dos.' },
    { objetivo: 3, pregunta: '¿Cómo explicas la magnitud del riesgo sin exagerar?', respuesta: 'Diciendo que el riesgo relativo sube varias veces, que la incidencia absoluta en mujeres en edad fértil va de cuatro coma tres a ocho coma nueve por cien mil al año, y que la evidencia tiene limitaciones.' },
    { objetivo: 4, pregunta: '¿Qué métodos quedan disponibles en este caso?', respuesta: 'Los de progestágeno solo, que son píldora, inyección e implante, y el dispositivo con levonorgestrel. Todos en categoría uno.' },
    { objetivo: 5, pregunta: '¿Qué señales obligan a ir a urgencias y no a una cita?', respuesta: 'Debilidad de un lado, alteración del habla, un aura mucho más prolongada de lo habitual o el peor dolor de cabeza de la vida.' },
  ],
  resumen: [
    'Con migraña con aura, los métodos combinados son categoría cuatro.',
    'El aura es un síntoma neurológico focal; la fotofobia y las náuseas no lo son.',
    'El tabaco y la edad se suman: la clasificación de migraña supone que no hay otros factores.',
    'El riesgo relativo sube y el absoluto sigue siendo bajo. Las dos cosas son ciertas.',
    'Los métodos de progestágeno solo y el dispositivo quedan en categoría uno.',
  ],
  referencias: [usmec, tepper, bukhari, usspr, oms6],
  keywords: ['migraña con aura', 'anticoncepción combinada', 'tabaquismo', 'ictus isquémico', 'categoría 4', 'progestágeno solo', 'etinilestradiol'],
};
