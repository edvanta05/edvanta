/**
 * Fuentes abiertas el 27-dic-2026.
 *
 * Fichas técnicas en CIMA: Tegretol 200 mg (carbamazepina; 4.5: lista de medicamentos cuyas
 * concentraciones reduce, incluidos anticonceptivos hormonales, con la indicación de considerar
 * métodos alternativos) y Depakine Crono 300 mg (valproato; 4.5: reduce el metabolismo de la
 * lamotrigina y casi duplica su vida media, aumenta las concentraciones de fenobarbital y
 * primidona, y puede elevar el metabolito de la carbamazepina a nivel tóxico con niveles de
 * carbamazepina en rango).
 * Textos en PubMed Central: Fuhr 2021 (modelo de interacciones de la carbamazepina, con las
 * caídas de exposición de simvastatina y bupropión; de ahí la imagen de portada) y
 * Nicolussi 2020 (mecanismo de inducción enzimática, para la segunda imagen).
 *
 * NO se abrieron: el metaanálisis en red sobre magnitud de inducción de CYP3A por
 * antiepilépticos. La clase no da cifras de ese trabajo.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Inducción e inhibición enzimática con antiepilépticos',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Esta es la clase que más interacciones evita de todo el curso. Vas a ver por qué un antiepiléptico puede dejar sin efecto un anticonceptivo, un anticoagulante o un tratamiento para el VIH, y por qué dos antiepilépticos juntos pueden hacerse daño entre ellos.' },
  objetivo: 'El objetivo de esta clase es que anticipes las interacciones de los antiepilépticos inductores e inhibidores.',
  gancho: {
    titulo: 'El embarazo que nadie esperaba',
    texto: 'Yuliana tiene 22 años, epilepsia controlada con carbamazepina y toma anticonceptivos orales desde hace tres años. Nunca ha olvidado una píldora. Hace dos meses quedó embarazada, y lo primero que pensó fue que el laboratorio había cambiado la fórmula. No hubo falla del anticonceptivo ni olvido: su antiepiléptico lleva años acelerando la eliminación de las hormonas. Esta clase trata de todo lo que se desarma cuando un medicamento induce enzimas.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/caida-de-niveles-por-carbamazepina.webp', ancho: 739, alto: 782,
      alt: 'Cuatro gráficas con dos curvas cada una: la de arriba más alta y la de abajo mucho más baja, en colores distintos.',
      pie: 'Qué le hace la carbamazepina a otros cuatro medicamentos, en inglés. En cada gráfica, la curva alta es el medicamento solo y la baja es el mismo medicamento acompañado de carbamazepina. De arriba abajo y de izquierda a derecha: alprazolam, simvastatina, bupropión y efavirenz. La diferencia entre las dos curvas es el efecto que se pierde.',
      credito: { fuente: 'Fuhr LM, Marok FZ, Hanke N, et al. Pharmaceutics. 2021;13(2):270, figura 5', url: 'https://doi.org/10.3390/pharmaceutics13020270', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/hierba-de-san-juan-e-induccion-enzimatica.webp', ancho: 709, alto: 614,
      alt: 'Esquema de una célula con un receptor que, al activarse, enciende genes y produce enzimas y transportadores.',
      pie: 'Cómo se produce una inducción enzimática, en inglés. El esquema usa la hierba de San Juan como ejemplo, pero el mecanismo es el mismo de los antiepilépticos inductores: una sustancia activa un receptor, ese receptor enciende genes y la célula fabrica más enzimas que destruyen medicamentos y más transportadores que los expulsan.',
      credito: { fuente: 'Nicolussi S, Drewe J, Butterweck V, et al. Br J Pharmacol. 2020;177(6):1212–26, figura 3', url: 'https://doi.org/10.1111/bph.14936', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: '¿Por qué una interacción por inducción tarda días en notarse?', respuesta: 'Porque la célula tiene que fabricar más enzimas; eso no ocurre de un día para otro.' },
    { pregunta: 'Si se suspende el inductor, ¿el problema se acaba enseguida?', respuesta: 'No. Las enzimas de más siguen ahí un tiempo, y al revertir pueden aparecer niveles altos del otro medicamento.' },
  ],
  objetivos: [
    'Explicar qué es inducir y qué es inhibir una enzima.',
    'Nombrar los antiepilépticos inductores y sus consecuencias prácticas.',
    'Describir las interacciones del valproato como inhibidor.',
    'Anticipar interacciones al entregar cualquier otro medicamento.',
  ],
  conceptos: [
    { icono: 'TrendingUp', termino: 'Inducción', definicion: 'La célula fabrica más enzimas: el otro medicamento se destruye más rápido y pierde efecto [1].' },
    { icono: 'TrendingDown', termino: 'Inhibición', definicion: 'La enzima se bloquea: el otro medicamento se acumula y aumenta su toxicidad [2].' },
    { icono: 'Clock', termino: 'Tiempo de instalación', definicion: 'La inducción tarda días en aparecer y días en revertir tras suspender el inductor.' },
    { icono: 'Users', termino: 'Víctima y responsable', definicion: 'Un medicamento provoca el cambio; el otro lo sufre. Conviene saber cuál es cuál.' },
  ],
  mapa: {
    centro: 'Interacciones de antiepilépticos',
    ramas: [
      { titulo: 'Inductores', icono: 'TrendingUp', nodos: ['Carbamazepina', 'Fenitoína', 'Fenobarbital', 'Oxcarbazepina, más leve'] },
      { titulo: 'Inhibidor', icono: 'TrendingDown', nodos: ['Valproato'] },
      { titulo: 'Víctimas frecuentes', icono: 'AlertCircle', nodos: ['Anticonceptivos', 'Anticoagulantes', 'Antirretrovirales', 'Estatinas y corticoides'] },
      { titulo: 'Qué haces', icono: 'ClipboardCheck', nodos: ['Revisar toda la lista', 'Avisar antes de entregar', 'Vigilar al suspender'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué significa inducir',
      parrafos: [
        'La segunda imagen explica el mecanismo mejor que cualquier definición. Una sustancia entra a la célula, activa un receptor y ese receptor **enciende genes** [1].',
        'El resultado es que la célula fabrica más enzimas que destruyen medicamentos y más transportadores que los sacan fuera [1].',
        'Eso tiene dos consecuencias que conviene tener siempre presentes. La primera: el otro medicamento **se elimina más rápido** y pierde efecto, aunque la dosis no haya cambiado.',
        'La segunda es de tiempo. Fabricar enzimas lleva días, así que la interacción **no aparece de inmediato** ni desaparece de inmediato.',
        'Conviene nombrar la enzima protagonista. La mayor parte de estas interacciones pasa por el CYP3A4, que metaboliza una proporción enorme de los medicamentos del mercado. Por eso un solo inductor puede desarmar tratamientos de áreas muy distintas.',
        'Esa demora engaña. Alguien empieza un antiepiléptico inductor y pasan una o dos semanas antes de que su otro tratamiento falle. Para entonces, nadie relaciona las dos cosas.',
        'Esto explica una escena habitual: alguien jura que su tratamiento de siempre dejó de servirle, y tiene razón, aunque la caja sea la misma y la dosis también.',
        'Y hay un segundo momento de riesgo, menos conocido: cuando se **suspende** el inductor, las enzimas de más siguen un tiempo y después se normalizan, de modo que el medicamento víctima puede pasar de niveles bajos a niveles altos.',
      ],
    },
    {
      titulo: 'Lo que la carbamazepina desarma',
      parrafos: [
        'La imagen que abre la clase lo muestra sin palabras: cuatro medicamentos cuya concentración en sangre cae cuando se añade carbamazepina [2].',
        'Están ahí un ansiolítico, una estatina, un antidepresivo y un antirretroviral [2]. No son casos raros: son medicamentos de uso corriente.',
        'La ficha de la carbamazepina trae la lista completa de lo que puede quedarse sin efecto. Incluye corticoides como prednisolona y dexametasona, teofilina, inhibidores de la proteasa usados en VIH, varios antidepresivos y **anticonceptivos hormonales** [3].',
        'Vale la pena mirar la imagen con atención, porque los descensos no son pequeños. En varios de esos medicamentos la curva baja casi hasta el piso, es decir, el tratamiento queda sin efecto útil [2].',
        'Sobre estos últimos la ficha es categórica: hay que considerar **métodos anticonceptivos alternativos** [3]. No dice «vigilar»; dice cambiar de método.',
        'Ahí está el caso de Yuliana. Su embarazo no fue una falla del anticonceptivo: fue una interacción previsible que alguien debió advertirle.',
        'Hay un detalle más que sorprende: la carbamazepina **se induce a sí misma**. Con el tiempo acelera su propia eliminación, de modo que una dosis que funcionaba puede quedarse corta sin que nadie haya cambiado nada.',
        'La fenitoína y el fenobarbital se comportan de forma parecida. Son los tres inductores clásicos, y por eso su elección pesa tanto en personas que toman otros medicamentos.',
      ],
    },
    {
      titulo: 'El valproato hace lo contrario',
      parrafos: [
        'El valproato es el otro extremo: **inhibe** el metabolismo de otros medicamentos, así que en vez de rebajarlos los acumula. El resultado no es pérdida de efecto, sino riesgo de toxicidad.',
        'Inhibir es más rápido que inducir: basta con que la enzima quede bloqueada, sin esperar a que la célula fabrique nada. Por eso estas interacciones aparecen en días, no en semanas.',
        'La consecuencia más importante en esta unidad es con la lamotrigina. Su ficha dice que el valproato reduce el metabolismo de la lamotrigina y **casi duplica su vida media** [4].',
        'Eso conecta con la clase anterior. Si la lamotrigina dura casi el doble, la escalada de dosis debe ser mucho más lenta; de lo contrario, el riesgo de erupción grave aumenta.',
        'Esa interacción tiene además una lectura de doble sentido. No es que la lamotrigina esté mal indicada con valproato: es que la pauta de inicio cambia por completo cuando van juntos.',
        'Con el **fenobarbital** y la **primidona** ocurre algo parecido: el valproato aumenta sus concentraciones y puede intensificar la sedación [4].',
        'Y hay una interacción especialmente tramposa con la carbamazepina. El valproato puede elevar su metabolito hasta un **nivel tóxico aunque el nivel de carbamazepina se mantenga dentro del rango** [4]. Es decir, el laboratorio puede salir normal y la persona estar intoxicada.',
        'Conviene saber también que el valproato tiene otra particularidad: se une mucho a las proteínas del plasma y puede desplazar a otros medicamentos de esa unión. Es otra vía por la que sube la concentración activa de lo que la persona ya toma.',
        'Ese dato resume por qué esta clase importa: los números tranquilizan, pero solo si uno sabe qué están midiendo.',
      ],
    },
    {
      titulo: 'Quién sufre las consecuencias',
      parrafos: [
        'Vale la pena ordenar a las víctimas habituales, porque son casi siempre las mismas.',
        'Los **anticonceptivos hormonales**, con el resultado más evidente de todos [3].',
        'Conviene mirar esa lista con ojos de mostrador: son medicamentos que la gente recoge en ventanillas distintas, a veces en instituciones distintas, y que nadie revisa en conjunto.',
        'Los **anticoagulantes**, donde perder efecto significa trombosis y recuperarlo de golpe significa sangrado.',
        'Los **antirretrovirales**, donde una caída de concentración puede costar el control del virus y generar resistencia [2].',
        'Los **corticoides**, los **inmunosupresores** de trasplante y las **estatinas**, que simplemente dejan de hacer lo que debían [2,3].',
        'Los **antidepresivos** y varios antipsicóticos también entran en la lista de la ficha [3]. Es una combinación frecuente, porque la depresión y la ansiedad acompañan muchas veces a la epilepsia.',
        'Y otros **antiepilépticos**, porque en politerapia cada uno modifica al otro.',
        'Hay víctimas menos obvias y muy frecuentes en Colombia: los antituberculosos, algunos antifúngicos y varios tratamientos oncológicos orales. En esos casos perder concentración no significa una molestia, sino un tratamiento que fracasa.',
        'Fíjate en el patrón: casi todos son tratamientos donde el fallo **no se nota hasta que ocurre el daño**. Nadie siente que su anticoagulante está bajo.',
      ],
    },
    {
      titulo: 'Cómo se maneja en la farmacia',
      parrafos: [
        'Cinco conductas que convierten esta clase en práctica diaria.',
        'La primera idea es de actitud. Estas interacciones no se descubren leyendo la fórmula que tienes delante, sino preguntando por todo lo demás. El medicamento nuevo rara vez es el problema: el problema es el conjunto.',
        '**Pregunta la lista completa**, incluidos anticonceptivos, productos naturales y lo que compró sin fórmula. La gente no considera medicamento a la píldora ni a las hierbas.',
        '**Avisa antes de entregar**, no después. Si ves un inductor junto a una víctima clásica, esa conversación va antes de que la persona se vaya.',
        '**Sé concreto con la anticoncepción.** Con carbamazepina, la ficha pide considerar métodos alternativos [3]. Eso se dice con claridad y se deja por escrito.',
        '**Vigila también cuando se suspende** el inductor, porque el riesgo cambia de dirección.',
        '**No te fíes solo del número.** Con valproato y carbamazepina juntos, el nivel puede estar en rango y la persona intoxicada [4].',
        'A Yuliana, hoy, le toca otra conversación: la del embarazo con antiepilépticos, que es la siguiente clase de esta unidad. Lo que no debió pasar es que llegara a este punto sin que nadie le explicara que su medicamento y su anticonceptivo no se llevaban bien.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Inductores e inhibidor',
      alt: 'Carbamazepina, fenitoína y fenobarbital inducen; el valproato inhibe.',
      columnas: ['Medicamento', 'Qué hace', 'Consecuencia práctica'],
      filas: [
        ['**Carbamazepina**', 'Inductor potente', 'Baja anticonceptivos, corticoides, antirretrovirales, estatinas [2,3]'],
        ['**Fenitoína**', 'Inductor potente', 'Mismo problema; además tiene cinética saturable'],
        ['Fenobarbital', 'Inductor potente', 'Mismo problema, con más sedación'],
        ['**Valproato**', '**Inhibidor**', 'Sube lamotrigina, fenobarbital y primidona [4]'],
        ['Levetiracetam', 'Sin inducción relevante', 'Opción cómoda cuando hay muchos medicamentos'],
      ],
      fuente: 'fichas técnicas de carbamazepina [3] y valproato [4], y modelo de interacciones [2].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'Carbamazepina y anticoncepción hormonal',
      texto: 'La ficha no se limita a advertir: pide considerar métodos anticonceptivos alternativos. Es una de las interacciones con consecuencias más serias y más fáciles de prevenir desde el mostrador.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Llega una fórmula con un antiepiléptico inductor',
      alt: 'Se revisa la lista completa, se buscan víctimas clásicas y se advierte antes de entregar.',
      preguntas: [
        { pregunta: '¿Tienes la lista completa de lo que toma, incluida la anticoncepción?', respuestas: [
          { cuando: 'No', hacer: 'Pedirla: sin ella no se puede anticipar nada.', tono: 'alerta', sigue: true },
          { cuando: 'Sí', hacer: 'Buscar víctimas clásicas en esa lista.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Hay anticonceptivos, anticoagulantes, antirretrovirales, corticoides o estatinas?', respuestas: [
          { cuando: 'Sí', hacer: 'Avisar antes de entregar; con anticoncepción, plantear método alternativo [3].', tono: 'alto', sigue: true },
          { cuando: 'No', hacer: 'Revisar si hay otro antiepiléptico en la lista.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Toma valproato junto con lamotrigina o carbamazepina?', respuestas: [
          { cuando: 'Sí', hacer: 'Señalarlo: escalada más lenta y riesgo de toxicidad con niveles normales [4].', tono: 'alto' },
          { cuando: 'No', hacer: 'Dejar por escrito qué vigilar y cuándo volver.', tono: 'bien' },
        ] },
      ],
      fuente: 'fichas técnicas de carbamazepina [3] y valproato [4].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer con carbamazepina usa anticonceptivos orales. ¿Qué corresponde?',
      opciones: [
        { texto: 'Nada: si no olvida ninguna píldora, está protegida.', correcta: false, retro: 'La carbamazepina acelera la eliminación de las hormonas, con riesgo de embarazo no planeado [3].' },
        { texto: 'Plantear un método anticonceptivo alternativo.', correcta: true, retro: 'Es lo que indica la propia ficha del medicamento [3].' },
        { texto: 'Doblar la dosis del anticonceptivo por su cuenta.', correcta: false, retro: 'Esa decisión no es del mostrador y no garantiza protección.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Alguien toma valproato y le van a añadir lamotrigina. ¿Qué adviertes?',
      opciones: [
        { texto: 'Que la lamotrigina perderá efecto y habrá que subirla rápido.', correcta: false, retro: 'Ocurre lo contrario: el valproato casi duplica su vida media [4].' },
        { texto: 'Que la escalada debe ser más lenta por el riesgo cutáneo.', correcta: true, retro: 'El valproato reduce el metabolismo de la lamotrigina y aumenta el riesgo de erupción [4].' },
        { texto: 'Que ambos medicamentos son incompatibles y no pueden usarse juntos.', correcta: false, retro: 'Se usan juntos con frecuencia; lo que cambia es la pauta de inicio.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Repasa un medicamento emparentado', texto: 'Qué vigilar al entregar clonazepam y por qué no se suspende de golpe.', boton: 'Consultar la ficha', ruta: '/vademecum/clonazepam' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de farmacología general, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'Un trasplante y un antiepiléptico',
    enunciado: 'Un hombre con trasplante renal, estable con su inmunosupresor, empieza carbamazepina tras una crisis. Viene a recoger los dos medicamentos juntos.',
    pasos: [
      { titulo: 'Identifica la víctima', accion: 'Reconoces que el inmunosupresor es el medicamento que va a perder concentración.', porque: 'La carbamazepina es un inductor potente y reduce la exposición de muchos fármacos [2].' },
      { titulo: 'Calcula el tiempo', accion: 'Explicas que el efecto no es inmediato: se instala en días.', porque: 'La inducción requiere que la célula fabrique más enzimas [1].' },
      { titulo: 'Avisa antes de entregar', accion: 'Llamas o escribes al equipo de trasplante antes de que se vaya.', porque: 'Perder niveles de inmunosupresor puede costar el injerto.' },
      { titulo: 'Explica qué vigilar', accion: 'Le dices que no suspenda nada y que informe cualquier síntoma nuevo.', porque: 'La peor conducta sería que ajustara algo por su cuenta.' },
      { titulo: 'Advierte sobre la suspensión futura', accion: 'Señalas que si algún día se retira la carbamazepina, habrá que vigilar de nuevo.', porque: 'Al revertir la inducción, los niveles pueden subir.' },
    ],
    conclusion: 'No cambiaste ningún tratamiento. Pusiste en contacto dos equipos que no se habían hablado, antes de que el daño ocurriera.',
  },
  practica: {
    titulo: 'El anticoagulante que dejó de servir', objetivo: [2, 4],
    enunciado: 'Un hombre de 67 años con fibrilación auricular, anticoagulado y estable durante años, empezó fenitoína hace tres semanas tras una crisis. Ahora sus controles de coagulación salen por debajo del rango.',
    preguntas: ['¿Qué explica el cambio?', '¿Por qué justo ahora?', '¿Qué haces?'],
    pistas: ['Piensa en qué hace la fenitoína con las enzimas.', 'La inducción no es inmediata.', 'Hay un riesgo concreto.'],
    solucion: [
      '**Inducción enzimática por fenitoína**, que acelera la eliminación del anticoagulante y le resta efecto.',
      '**Porque la inducción tarda días en instalarse.** La célula necesita fabricar más enzimas, así que el efecto aparece una o dos semanas después de empezar [1].',
      '**Lo remites con la información concreta**: fecha de inicio de la fenitoína y controles fuera de rango. Señalas el riesgo de trombosis y que, si algún día se retira la fenitoína, habrá que vigilar al revés, por riesgo de sangrado.',
    ],
  },
  caso: {
    titulo: 'Niveles normales y paciente intoxicado', objetivo: [3],
    contexto: 'Una persona toma carbamazepina y valproato. Llega mareada, con visión doble e inestable. El laboratorio muestra un nivel de carbamazepina dentro del rango terapéutico.',
    pregunta: '¿Qué planteas?',
    opciones: [
      { texto: 'Que el nivel es normal, así que los síntomas son de otra causa.', correcta: false, retro: 'El valproato puede elevar el metabolito de la carbamazepina a nivel tóxico aunque el nivel del fármaco esté en rango [4].' },
      { texto: 'Que puede haber toxicidad pese al nivel normal, por el metabolito.', correcta: true, retro: 'Es justo lo que advierte la ficha del valproato [4].' },
      { texto: 'Que debe subirse la dosis de carbamazepina, ya que el nivel no es alto.', correcta: false, retro: 'Subir la dosis empeoraría los síntomas.' },
      { texto: 'Que suspenda los dos medicamentos de inmediato.', correcta: false, retro: 'Suspender antiepilépticos de golpe puede desencadenar crisis.' },
    ],
  },
  errores: [
    { error: 'No preguntar por anticonceptivos al entregar un inductor.', correccion: 'La ficha pide considerar métodos alternativos con carbamazepina [3].' },
    { error: 'Esperar que la interacción aparezca el primer día.', correccion: 'La inducción tarda días en instalarse [1].' },
    { error: 'Olvidar el riesgo al suspender el inductor.', correccion: 'Al revertir, el otro medicamento puede subir de nivel.' },
    { error: 'Pensar que el valproato también induce.', correccion: 'Inhibe: acumula lamotrigina, fenobarbital y primidona [4].' },
    { error: 'Confiar en un nivel normal de carbamazepina con valproato.', correccion: 'El metabolito puede estar en nivel tóxico con el fármaco en rango [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué ocurre dentro de la célula cuando hay inducción?', respuesta: 'Se encienden genes y se fabrican más enzimas y transportadores.' },
    { objetivo: 1, pregunta: '¿Por qué la interacción tarda en aparecer?', respuesta: 'Porque fabricar enzimas lleva días.' },
    { objetivo: 2, pregunta: 'Menciona tres víctimas clásicas de un inductor.', respuesta: 'Anticonceptivos hormonales, anticoagulantes y antirretrovirales.' },
    { objetivo: 3, pregunta: '¿Qué le hace el valproato a la lamotrigina?', respuesta: 'Reduce su metabolismo y casi duplica su vida media.' },
    { objetivo: 3, pregunta: '¿Qué puede pasar con carbamazepina y valproato juntos?', respuesta: 'El metabolito puede llegar a nivel tóxico con el nivel de carbamazepina en rango.' },
    { objetivo: 4, pregunta: '¿Cuándo hay que vigilar además de al iniciar?', respuesta: 'Al suspender el inductor, porque la interacción se revierte.' },
  ],
  resumen: [
    '**Inducir** es fabricar más enzimas: el otro medicamento pierde efecto [1].',
    'La **carbamazepina** baja anticonceptivos, corticoides, antirretrovirales y estatinas [2,3].',
    'Con anticoncepción hormonal, la ficha pide **método alternativo** [3].',
    'El **valproato inhibe**: casi duplica la vida media de la lamotrigina [4].',
    'Un **nivel normal** de carbamazepina no descarta toxicidad si hay valproato [4].',
  ],
  referencias: [
    { cita: 'Nicolussi S, Drewe J, Butterweck V, Meyer Zu Schwabedissen HE. Clinical relevance of St. John’s wort drug interactions revisited. Br J Pharmacol. 2020;177(6):1212-26.', url: 'https://doi.org/10.1111/bph.14936' },
    { cita: 'Fuhr LM, Marok FZ, Hanke N, Selzer D, Lehr T. Pharmacokinetics of the CYP3A4 and CYP2B6 Inducer Carbamazepine and Its Drug-Drug Interaction Potential: A Physiologically Based Pharmacokinetic Modeling Approach. Pharmaceutics. 2021;13(2):270.', url: 'https://doi.org/10.3390/pharmaceutics13020270' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Tegretol 200 mg comprimidos [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/39955/FT_39955.html', url: 'https://cima.aemps.es/cima/dochtml/ft/39955/FT_39955.html' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Depakine Crono 300 mg comprimidos de liberación prolongada [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/60351/FT_60351.html', url: 'https://cima.aemps.es/cima/dochtml/ft/60351/FT_60351.html' },
  ],
  keywords: ['inducción enzimática', 'inhibición enzimática', 'carbamazepina', 'valproato', 'interacciones de antiepilépticos', 'anticonceptivos y epilepsia', 'lamotrigina', 'CYP3A4'],
};
