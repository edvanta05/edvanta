/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026.
 *   texto completo en PubMed Central: guía conjunta AGA-ACG de estreñimiento
 *     crónico (Chang 2023),
 *     consenso italiano de estreñimiento por opioides (De Giorgio 2021),
 *     Chepyala 2023 y Ezike 2023 (casos de las imágenes).
 *   fichas del vademécum del sitio (resumen de la ficha técnica) para la
 *     contraindicación de la lactulosa en la galactosemia, su inicio en 2 a 3
 *     días y la separación del bisacodilo de la leche y los antiácidos. No van
 *     numeradas: se enlazan.
 *
 * El consenso italiano es opinión de expertos. La guía AGA-ACG es para el
 * estreñimiento crónico de personas adultas y no trata el causado por opioides.
 * No hay recomendación de la guía sobre el docusato, y la clase lo dice.
 * Niños: fuera de la clase.
 *
 * Cálculo propio: la dosis de lactulosa de 15 a 30 mL equivale a 10 a 20 g,
 * como la escribe la guía.
 */
import { DEGIORGIO, CHEPYALA, AGACIC, EZIKE } from './fuentes.mjs';

export default {
  titulo: 'Laxantes: formadores de masa, osmóticos, estimulantes, emolientes y secretagogos',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Hoy hablamos de algo que casi nadie cuenta en voz alta: llevar días sin ir al baño. En la estantería de los laxantes hay más de veinte cajas y todas prometen lo mismo. Por dentro hacen cinco trabajos distintos. Cuando los separes, vas a poder escoger, combinar y, sobre todo, darte cuenta de cuándo ninguna de esas cajas es la respuesta.' },
  objetivo: 'El objetivo de esta clase es que clasifiques los laxantes por lo que hacen en el intestino y elijas uno según la persona, sus riñones y los otros medicamentos que toma.',
  gancho: {
    titulo: 'Cinco días y una bolsa de salvado',
    texto: 'Don Eliécer arregla relojes en Manizales desde hace cincuenta años. Tiene setenta y uno. Hace dos meses le empezaron oxicodona por un dolor de espalda que no lo dejaba agacharse. El dolor cedió. Pero lleva cinco días sin ir al baño. Su hija Luz Dary, preocupada, le compró salvado de trigo «porque es natural», y le da tres cucharadas al día. Desde entonces está peor: hinchado, sin hambre, malgeniado. Hoy ella se para frente a ti y pregunta: «¿Le doy más fibra o le doy algo más fuerte?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/grupo-de-apoyo-en-el-celular.webp', ancho: 998, alto: 998,
      alt: 'Un hombre mayor mira su celular en un balcón; en la mesa hay un pastillero y un tensiómetro.',
      pie: 'A mucha gente le da pena hablar del baño. A veces lo escribe por el celular antes que decirlo en el mostrador.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/heces-retenidas-por-opioides-tomografia.webp', ancho: 435, alto: 268,
      alt: 'Tomografía del abdomen en un corte transversal: una masa grande ocupa el recto, señalada con una estrella.',
      pie: 'Una mujer de 62 años que tomaba oxicodona a diario, con bisacodilo solo de vez en cuando. La estrella marca las heces que llenan el recto. Las flechas señalan la pared, ya inflamada por la presión. Necesitó enema, extracción manual y un laxante osmótico. Si esa pared se rompe, la vida está en riesgo [2].',
      credito: { fuente: 'Chepyala PR, Daniel AR, Gould MB, et al. Cureus. 2023;15(12):e50511, figura 1', url: 'https://doi.org/10.7759/cureus.50511', licencia: 'CC BY 4.0', cambios: 'Recorte: corte transversal.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/melanosis-del-colon-por-laxantes.webp', ancho: 750, alto: 606,
      alt: 'Tejido del colon visto al microscopio: entre las glándulas hay muchas células con gránulos de color café.',
      pie: 'El colon de un hombre de 31 años que usó bisacodilo y lactulosa durante más de cinco años. Lo café es un pigmento guardado dentro de las células que limpian el tejido. Se llama melanosis. Asusta en el informe de la colonoscopia, y es benigna [4].',
      credito: { fuente: 'Ezike KN, Okwudire-Ejeh IA, Salu IK, et al. Cureus. 2023;15(1):e34393, figura 2', url: 'https://doi.org/10.7759/cureus.34393', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Alguien usa analgésicos opioides todos los días. ¿El intestino se acostumbra con los meses, como se acostumbra el resto del cuerpo?',
      respuesta: 'No. La náusea y el sueño suelen ceder con las semanas. El colon no se acostumbra, y por eso el laxante acompaña al opioide mientras dure.',
    },
  ],
  objetivos: [
    'Clasificar los laxantes en cinco grupos según lo que hacen dentro del intestino.',
    'Explicar cuánto tarda cada laxante y cómo se toma, para que nadie duplique la dosis por impaciencia.',
    'Elegir un laxante en una persona que usa opioides o que tiene enfermedad renal.',
    'Reconocer los datos que obligan a remitir antes de vender un laxante.',
  ],
  conceptos: [
    { icono: 'Wheat', termino: 'Formador de masa', definicion: 'Fibra que retiene agua y aumenta el volumen de las heces. El ejemplo con mejores datos es el psilio.' },
    { icono: 'Droplets', termino: 'Osmótico', definicion: 'Sustancia que casi no se absorbe y mantiene agua dentro del intestino: polietilenglicol, lactulosa, sales de magnesio.' },
    { icono: 'Zap', termino: 'Estimulante', definicion: 'Actúa sobre la pared del colon: la hace contraerse y secretar agua. Bisacodilo, picosulfato, sen.' },
    { icono: 'Layers', termino: 'Emoliente', definicion: 'Actúa como un jabón: ayuda a que el agua entre en las heces. El docusato es el más conocido.' },
    { icono: 'Waves', termino: 'Secretagogo', definicion: 'Abre la salida de cloruro y agua desde las células del intestino. Linaclotida, plecanatida, lubiprostona.' },
    { icono: 'Lock', termino: 'Impactación fecal', definicion: 'Masa de heces dura que tapona el recto. Lo líquido se escapa por los lados y parece diarrea.' },
  ],
  mapa: {
    centro: 'Qué hace cada laxante',
    ramas: [
      { titulo: 'Esponja: masa', icono: 'Wheat', nodos: ['Psilio con bastante agua', 'Da gases', 'Mala idea con opioides si el colon está lento'] },
      { titulo: 'Agua: osmóticos', icono: 'Droplets', nodos: ['Polietilenglicol: 17 g al día', 'Lactulosa: 2 a 3 días, gases', 'Magnesio: no con riñón enfermo'] },
      { titulo: 'Empujón: estimulantes', icono: 'Zap', nodos: ['Por la boca: 6 a 12 horas', 'Supositorio: 30 a 60 minutos', 'Rescate o tratamientos cortos'] },
      { titulo: 'Jabón: emolientes', icono: 'Layers', nodos: ['Docusato', 'Faltan pruebas de que sirva'] },
      { titulo: 'Llave: secretagogos', icono: 'Waves', nodos: ['Cuando lo de venta libre no alcanza', 'Con fórmula; pueden dar diarrea'] },
    ],
  },
  secciones: [
    {
      titulo: 'El trancón en la vía',
      parrafos: [
        'Quien ha viajado a Manizales conoce los trancones por derrumbe. Unas veces falta gente que empuje, otras la carretera está seca y dura, otras hay una roca atravesada. Mandar más carros no arregla ninguno de los tres casos. Más fibra, a veces, es mandar más carros.',
        'El intestino grueso recibe un contenido casi líquido y le va sacando agua mientras avanza. Si avanza despacio, saca de más. Quedan heces duras y secas, que cuestan más de mover, y se demoran todavía más. Es un círculo.',
        'Los opioides empiezan ese círculo desde el primer día. **Frenan el movimiento del colon, y el colon no se acostumbra** [1]. El dolor puede necesitar dosis más altas con el tiempo. El estreñimiento, en cambio, está ahí desde la primera caja. Por eso los expertos piden preguntar cómo iba la persona al baño antes de empezar el opioide, y no cinco días después.',
        'Entonces la pregunta de Luz Dary cambia. No se trata de algo «más suave» o «más fuerte». Se trata de saber qué hace falta en la vía de don Eliécer: ¿agua, empuje o quitar una roca?',
      ],
    },
    {
      titulo: 'Los que retienen agua: la esponja y el imán',
      parrafos: [
        'La **esponja** es la fibra. Se hincha con agua, da volumen y la pared del intestino responde moviéndose. De todas, la que mejor ha salido en los estudios es el psilio, y aun así la calidad de esas pruebas es baja [3]. Necesita líquido: la medida habitual va con un vaso grande de agua. Sin él, la esponja se vuelve ladrillo.',
        'El salvado de trigo tiene una trampa. Si viene molido muy fino, puede sacarle agua a las heces y endurecerlas [3]. Eso compró Luz Dary. Y hay algo más. Con un opioide el colon está quieto, así que la fibra se acumula, se fermenta e hincha. **El consenso sobre opioides pone la fibra insoluble entre lo menos recomendable, por el riesgo de que se forme un tapón** [1].',
        'El **imán de agua** son los osmóticos. El mejor respaldado es el polietilenglicol, también llamado macrogol. Diecisiete gramos disueltos en un vaso, una vez al día, y la respuesta se ha mantenido durante seis meses [3]. Puede dar hinchazón o diarrea, casi siempre leves.',
        'La lactulosa es un azúcar que no digerimos. Llega entera al colon, las bacterias se la comen y de ahí salen el agua y los gases. Se usan de quince a treinta mililitros al día. Entre más dosis, más hinchazón [3]. Tarda de dos a tres días, y esto hay que decirlo al entregarla. Quien no lo sabe se toma medio frasco la segunda noche. Tampoco es para quien tiene galactosemia, porque trae restos de ese azúcar.',
        'Y el magnesio funciona, pero sale por los riñones. **Si el riñón filtra menos de veinte mililitros por minuto, se evita**, porque se acumula en la sangre [3].',
      ],
    },
    {
      titulo: 'El empujón y su mala fama',
      parrafos: [
        'Los **estimulantes** tocan la pared del colon y la despiertan. Bisacodilo, picosulfato de sodio y sen están aquí. La guía recomienda los dos primeros con firmeza, para tratamientos cortos o como rescate de otro laxante [3].',
        'El reloj importa. Una tableta de bisacodilo tarda de seis a doce horas; por eso se toma al acostarse. El supositorio obra en menos de una hora [3]. En los estudios se usaron diez miligramos, y en la práctica se empieza con cinco. La tableta tiene una cubierta para pasar entera por el estómago. La leche y los antiácidos la abren antes de tiempo y el resultado es un cólico. Se separan por lo menos dos horas.',
        '«¿Y no le vuelve perezoso el intestino?». Te lo van a preguntar siempre. La respuesta honesta tiene dos partes. Los estudios duraron cuatro semanas, así que **no sabemos bien qué pasa después de años** [3]. Lo que sí se conoce es la melanosis: un pigmento café que aparece en el colon de quien los usa mucho tiempo. Es benigna [4].',
        'De esa duda no sale una prohibición. Sale una pregunta para quien los usa todas las noches desde hace años: ¿alguien ha buscado la causa?',
      ],
    },
    {
      titulo: 'El jabón y la llave',
      parrafos: [
        'El **docusato** es el emoliente. La idea suena bien: un jabón que deja entrar agua en las heces. Se vende muchísimo. Cuando el grupo de la guía estudió los laxantes, lo incluyó en la lista, y terminó sin hacer ninguna recomendación sobre él. Lo menciona entre los productos comunes con pocos datos [3]. El problema no es tanto lo que hace, sino el lugar que ocupa: el de algo que sí funciona.',
        'Los **secretagogos** son la llave del agua. La linaclotida y la plecanatida activan un interruptor en la célula intestinal; la lubiprostona abre un canal de cloruro. En los tres casos sale cloruro, el agua lo sigue y las heces se ablandan [3]. Son de fórmula y van después, cuando lo de venta libre no bastó. El precio de abrir una llave es que a veces se abre demasiado: la diarrea es el efecto que hace dejarlos. Con la lubiprostona, además, una de cada tres personas siente náusea. Baja si se toma con comida.',
        'En ese mismo escalón está la **prucaloprida**, que no mueve agua. Activa receptores de serotonina que ordenan el movimiento del colon. Se usa una dosis menor si el riñón funciona mal [3].',
      ],
    },
    {
      titulo: 'Lo que le preguntas a Luz Dary',
      parrafos: [
        'Antes de tocar la estantería haces cuatro preguntas. ¿Vomita? No. ¿Bota gases? Sí, y muchos. ¿Tiene fiebre o un dolor fuerte que no pasa? No, está incómodo. ¿Se le ha salido algo líquido? Ella baja la voz: «Ayer manchó. Yo pensé que ya se le había soltado».',
        'Ese dato vale por los otros tres. En quien usa opioides, **una mancha líquida puede ser lo que se escapa por los lados de un tapón** [1]. Si le das un antidiarreico, empeoras todo. Si le das más fibra, también.',
        'Le explicas que hoy no necesita comprar nada. Necesita que examinen a su papá, porque un tapón se resuelve distinto: se ablanda y se saca, a veces con un enema en un centro de salud. Una presión que dura días inflama la pared del recto y puede llegar a perforarla [2].',
        '«¿Le quito la pastilla del dolor?», pregunta ya en la puerta. No. Ese es el otro error: suspender el opioide de golpe trae dolor y abstinencia. Se lleva la caja y se lo cuenta a quien lo formuló.',
      ],
    },
    {
      titulo: 'El relojero vuelve',
      parrafos: [
        'Don Eliécer entra diez días después, por su propio pie. Tenía el tapón. Se lo resolvieron la misma tarde con un enema. Salió con una fórmula sencilla: polietilenglicol todos los días y bisacodilo para las noches en que pasen dos días sin ir. Es lo que recomienda el consenso: un osmótico o un estimulante de primero, y **si no alcanza, se suma otro que trabaje distinto** [1]. Agua más empujón.',
        'Trae una pregunta de relojero. «¿Y hasta cuándo me tomo esto?». Mientras tome el opioide, le dices. El colon no se va a acostumbrar. Si algún día dos laxantes bien tomados no alcanzan, existen fármacos que bloquean el efecto del opioide solo en el intestino, sin quitarle el alivio del dolor [1]. Se formulan, no se compran.',
        'El salvado se lo están dando a las gallinas de la vecina. A don Eliécer le parece que eso también es natural.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'Cinco trabajos distintos dentro del intestino',
      alt: 'Esquema con los cinco grupos de laxantes y lo que hace cada uno: masa, agua, empuje, jabón y secreción.',
      origen: 'Heces duras que avanzan despacio',
      nodos: [
        { icono: 'Wheat', titulo: 'Formadores de masa', efecto: 'Dan volumen', texto: 'Psilio. Necesita agua y un colon que se mueva.', tono: 'bien' },
        { icono: 'Droplets', titulo: 'Osmóticos', efecto: 'Guardan agua dentro', texto: 'Polietilenglicol, lactulosa, magnesio.', tono: 'bien' },
        { icono: 'Zap', titulo: 'Estimulantes', efecto: 'Hacen que el colon se contraiga', texto: 'Bisacodilo, picosulfato, sen.', tono: 'alerta' },
        { icono: 'Layers', titulo: 'Emolientes', efecto: 'Mezclan agua con las heces', texto: 'Docusato. Pocas pruebas.', tono: 'normal' },
        { icono: 'Waves', titulo: 'Secretagogos', efecto: 'Abren la salida de cloruro y agua', texto: 'Linaclotida, plecanatida, lubiprostona.', tono: 'normal' },
      ],
      resultado: { titulo: 'Heces más blandas que avanzan', texto: 'Si uno no basta, se suma otro que haga un trabajo diferente.', tono: 'bien' },
      fuente: 'Elaborado con la guía AGA-ACG, 2023.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3, titulo: '¿Cuánto hay que esperar?',
      alt: 'Línea de tiempo: supositorio de bisacodilo en 30 a 60 minutos, tableta en 6 a 12 horas y lactulosa en 2 a 3 días.',
      hitos: [
        { cuando: '30 a 60 minutos', titulo: 'Bisacodilo en supositorio', texto: 'Se usa con un baño cerca.', tono: 'alerta' },
        { cuando: '6 a 12 horas', titulo: 'Bisacodilo en tableta', texto: 'Se toma al acostarse, sin leche ni antiácido, y obra en la mañana.', tono: 'normal' },
        { cuando: '2 a 3 días', titulo: 'Lactulosa', texto: 'Se toma a diario. Repetir la dosis por impaciencia solo da más gases.', tono: 'bien' },
      ],
      fuente: 'Guía AGA-ACG, 2023; vademécum de Edvanta para la lactulosa.',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Qué dice la guía de cada laxante',
      alt: 'Tabla con los laxantes, la fuerza de la recomendación, la dosis estudiada y lo que se debe vigilar.',
      columnas: ['Laxante', 'Recomendación', 'Dosis al día', 'Vigilar'],
      filas: [
        ['Psilio', 'Condicional', 'Con un vaso grande de agua', 'Gases'],
        ['Polietilenglicol', 'Fuerte', '17 g', 'Hinchazón, diarrea'],
        ['Lactulosa', 'Condicional', '10 a 20 g', 'Gases'],
        ['Óxido de magnesio', 'Condicional', '1,5 g en los estudios', 'Función renal'],
        ['Bisacodilo', 'Fuerte, corto o de rescate', '5 a 10 mg', 'Cólico'],
        ['Linaclotida, plecanatida, prucaloprida', 'Fuerte, si lo anterior falla', 'Según el fármaco', 'Diarrea'],
        ['Docusato', 'Sin recomendación', 'No aplica', 'Que no reemplace a uno eficaz'],
      ],
      nota: 'Es una guía para el estreñimiento crónico en personas adultas. No todos estos productos se venden en todos los países.',
      fuente: 'Guía AGA-ACG, 2023.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Diarrea después de varios días sin ir al baño',
      texto: 'Puede ser un tapón que deja escapar lo líquido. No se vende antidiarreico ni laxante: se remite para que examinen a la persona.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una vecina empezó lactulosa anoche. Hoy te dice que no le sirvió y quiere tomarse el doble. ¿Qué le explicas?',
      opciones: [
        { texto: 'Que la doble dosis está bien: es solo un azúcar', correcta: false, retro: 'Es un azúcar que fermenta. Con el doble tendrá el doble de gases y todavía no será el tercer día.' },
        { texto: 'Que tarda de dos a tres días y siga con la misma dosis', correcta: true, retro: 'Exacto. Si nadie le dice cuánto tarda, cualquiera cree que falló.' },
        { texto: 'Que la cambie por sen, porque no le hizo efecto', correcta: false, retro: 'No se puede saber si falló. Una noche es muy poco para un osmótico que depende de las bacterias.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 1,
      pregunta: 'Una persona toma polietilenglicol a diario y le falta un poco. ¿Qué se suma con más lógica?',
      opciones: [
        { texto: 'Bisacodilo de rescate, que hace otro trabajo', correcta: true, retro: 'Correcto. El osmótico pone el agua y el estimulante, el empuje.' },
        { texto: 'Lactulosa, para que sean dos osmóticos', correcta: false, retro: 'Es más de lo mismo. Suma gases y no un mecanismo nuevo.' },
        { texto: 'Docusato, para que también ablande', correcta: false, retro: 'El polietilenglicol ya ablanda, y del docusato hay pocas pruebas.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Revisa cómo se toma el bisacodilo',
      texto: 'Horario, separación de la leche y los antiácidos, y en qué casos no se debe usar.',
      boton: 'Consultar bisacodilo', ruta: '/vademecum/bisacodilo',
    },
    {
      titulo: 'Atiende a alguien con estreñimiento',
      texto: 'Un caso para hacer las preguntas en orden y decidir entre educar, recomendar o remitir.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/estrenimiento',
    },
  ],
  ejemploResuelto: {
    titulo: 'Elegir un laxante para doña Zoraida',
    enunciado: 'Zoraida tiene 66 años, vive en Chinchiná y está en control por enfermedad renal: su depuración es de 18 mL/min. Va al baño dos veces por semana, con esfuerzo, desde hace un año. Ya le hicieron estudios y no encontraron nada grave. Pide «la leche de magnesia de toda la vida».',
    pasos: [
      { titulo: 'Descarta lo urgente', accion: 'No hay sangre, dolor fuerte, vómito ni pérdida de peso. Ya tiene estudio.', porque: 'El laxante viene después de esta pregunta, nunca antes.' },
      { titulo: 'Mira los riñones', accion: 'Su depuración es de 18 mL/min, menos de 20.', porque: 'El magnesio que se absorbe sale por la orina. Con ese filtrado se acumula.' },
      { titulo: 'Tacha', accion: 'La leche de magnesia queda por fuera.', porque: 'Que sea de toda la vida no la hace segura para el riñón de hoy.' },
      { titulo: 'Escoge el grupo', accion: 'Un osmótico sin magnesio: polietilenglicol, 17 g en un vaso de agua al día.', porque: 'Tiene la recomendación más firme y buenos datos hasta los seis meses.' },
      { titulo: 'Confirma y explica', accion: 'Lo consultas con su nefrología porque quizá tenga límite de líquidos, y le dices que se toma a diario, no solo cuando se acuerda.', porque: 'El vaso de agua cuenta en quien tiene los líquidos medidos.' },
    ],
    conclusion: 'No escogiste el laxante más suave. Quitaste el que era peligroso para ella y dejaste el que tiene mejores pruebas.',
  },
  practica: {
    titulo: 'Ordena el cajón de Orfilia', objetivo: [2, 3],
    enunciado: 'Orfilia, de 58 años, empezó ayer morfina por un dolor de cáncer. En su cajón tiene sen, docusato, salvado y un frasco de lactulosa. Va al baño a diario, sin problema. Te pregunta cuál se toma «el día que se tranque».',
    preguntas: [
      '¿Hay que esperar a que se tranque?',
      '¿Qué dos cosas del cajón no le ayudarían?',
      '¿Qué le propones llevar a su próxima cita, o consultar hoy mismo?',
    ],
    pistas: [
      'El colon no se acostumbra a la morfina.',
      'Una se acumula en un colon lento y la otra casi no tiene pruebas.',
      'Piensa en los dos grupos que van de primeros con opioides.',
    ],
    solucion: [
      'No. El estreñimiento por opioides se previene desde el comienzo, porque no va a pasar solo.',
      'El salvado, porque es fibra insoluble y puede formar un tapón. Y el docusato, porque no hay buenas pruebas de que sirva.',
      'Que le pregunte a su médica por un osmótico, de preferencia polietilenglicol, o un estimulante como el sen que ya tiene.',
      'La lactulosa podría servir, aunque da muchos gases y por eso no es la preferida. Y que cuente si pasa tres días sin ir, si vomita o si mancha líquido.',
    ],
  },
  caso: {
    titulo: 'La caja de loperamida', objetivo: [3, 4],
    contexto: 'Anselmo tiene 80 años y está en cama por una fractura de cadera. Toma tramadol cada ocho horas. Llevaba una semana sin ir al baño. Desde ayer hace un líquido café varias veces al día, en poca cantidad, y se queja de llenura. Su nieto viene por loperamida «para pararle la diarrea».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Entregas la loperamida, con la dosis máxima bien explicada', correcta: false, retro: 'Frenarías un colon que ya está frenado. Si hay un tapón, la loperamida lo aprieta más.' },
      { texto: 'Le vendes suero oral y psilio, para que forme la deposición', correcta: false, retro: 'El suero no hace daño. La fibra sí: en un colon quieto y con opioide agranda el tapón.' },
      { texto: 'No vendes nada y pides que lo examinen hoy por un posible tapón', correcta: true, retro: 'Correcto. Opioide, cama, una semana sin ir y líquido escaso después: eso se examina antes de tratar.' },
      { texto: 'Le sugieres suspender el tramadol hasta que mejore la diarrea', correcta: false, retro: 'Lo dejarías con dolor y con riesgo de abstinencia, y el tapón seguiría en su lugar.' },
    ],
  },
  errores: [
    { error: 'Recomendar fibra a quien toma opioides y lleva días sin ir al baño.', correccion: 'El colon está lento y la fibra se acumula. Primero se descarta un tapón; después, osmótico o estimulante.' },
    { error: 'Entregar lactulosa sin decir que tarda dos o tres días.', correccion: 'Ese dato evita que la persona duplique la dosis la primera noche.' },
    { error: 'Creer que lo natural no necesita agua ni cuidado.', correccion: 'El psilio sin suficiente líquido y el salvado muy molido pueden endurecer las heces.' },
    { error: 'Vender sales de magnesio sin preguntar por los riñones.', correccion: 'Con una depuración menor de 20 mL/min se evitan, porque el magnesio se acumula.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Pon cada uno en su grupo: psilio, lactulosa, sen, docusato, linaclotida.', respuesta: 'Formador de masa, osmótico, estimulante, emoliente y secretagogo, en ese orden.' },
    { objetivo: 2, pregunta: '¿Por qué la tableta de bisacodilo se separa de la leche y se toma al acostarse?', respuesta: 'La leche puede abrir la cubierta en el estómago y causar cólico. Se toma de noche porque tarda de seis a doce horas.' },
    { objetivo: 3, pregunta: '¿Qué laxantes van primero en el estreñimiento por opioides y qué se hace si uno no alcanza?', respuesta: 'Un osmótico, de preferencia polietilenglicol, o un estimulante. Si no alcanza, se suma el del otro grupo.' },
    { objetivo: 3, pregunta: '¿Hasta cuándo se mantiene el laxante en quien toma un opioide?', respuesta: 'Mientras lo tome, porque el colon no desarrolla tolerancia a ese efecto.' },
    { objetivo: 4, pregunta: '¿Por qué una deposición líquida puede ser señal de estreñimiento grave?', respuesta: 'Porque un tapón en el recto deja pasar solo lo líquido por los lados. Se llama impactación y necesita un examen.' },
  ],
  resumen: [
    'Los laxantes hacen cinco trabajos: dar masa, retener agua, empujar, mezclar y secretar.',
    'El polietilenglicol tiene la recomendación más firme; la lactulosa sirve, tarda de dos a tres días y da gases.',
    'El bisacodilo es para rescate o tratamientos cortos: de noche y lejos de la leche.',
    'Con opioides se previene desde el primer día, sin fibra insoluble; si uno falla, se suma otro de distinto trabajo.',
    'Líquido escaso después de días sin ir al baño: se remite por un posible tapón.',
  ],
  referencias: [DEGIORGIO, CHEPYALA, AGACIC, EZIKE],
  keywords: ['laxantes', 'estreñimiento crónico', 'polietilenglicol', 'lactulosa', 'bisacodilo', 'estreñimiento por opioides', 'impactación fecal', 'linaclotida'],
};
