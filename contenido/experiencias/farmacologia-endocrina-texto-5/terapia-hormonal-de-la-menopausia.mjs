/**
 * El caso de Astrid es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 23-dic-2026 desde PubMed y PubMed Central.
 * Texto completo: Arnautu 2025 (revisión narrativa de terapia hormonal de la menopausia),
 *   Memi 2024 (progesterona micronizada oral).
 * Solo resumen: la declaración de posición de la North American Menopause Society de 2022 y
 *   Goldštajn 2023 (revisión sistemática de vía transdérmica frente a oral).
 *
 * Diferencias entre fuentes que la clase muestra con nombre propio:
 *   Para prevenir osteoporosis, la International Menopause Society y la British Menopause Society
 *   apoyan la terapia hormonal como primera línea en mujeres sintomáticas jóvenes, mientras que la
 *   mayoría de guías internacionales, y en particular la American Association of Clinical
 *   Endocrinology y la ficha de la agencia estadounidense, ponen primero bisfosfonatos o denosumab
 *   (Arnautu 2025, tabla de guías).
 *
 * Cálculo propio: un caso extra de cáncer de ovario por cada mil usuarias durante unos cinco años
 * equivale a una de cada mil, cifra que la clase expresa en palabras.
 */
import { arnautu, nams, goldstajn, memi } from './fuentes.mjs';

export default {
  titulo: 'Terapia hormonal de la menopausia',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: { texto: 'Te damos la bienvenida a la quinta clase de la quinta unidad del Curso de Farmacología Endocrina. Hoy estamos en Zipaquirá, en un taller lleno de muebles a medio restaurar. La dueña del taller no duerme hace meses.' },
  objetivo: 'El objetivo de esta clase es que entiendas para qué sirve la terapia hormonal de la menopausia y para qué no. Que sepas por qué la vía y el momento cambian el balance. Y que puedas explicar los riesgos sin exagerarlos.',
  gancho: {
    titulo: 'El taller a las tres de la mañana',
    texto: 'Astrid tiene cincuenta y tres años y restaura muebles antiguos. Su última regla fue hace catorce meses. «Me despierto empapada tres veces por noche», cuenta. «Y me paro a lijar porque total ya no duermo». Una amiga le dijo que las hormonas dan cáncer. Otra le prestó unas pastillas que le sobraron. Astrid llega con las dos cosas en la cabeza y una pregunta: qué hago.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Dos profesionales revisan información en un computador portátil.',
      pie: 'Pocas consultas tienen tanta información contradictoria circulando como esta.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/hormonas-antes-y-despues-de-la-menopausia.webp', ancho: 396, alto: 236,
      credito: { fuente: 'Xia W, Khalil RA. Int J Mol Sci. 2025;26(11):5078, figura 2', url: 'https://doi.org/10.3390/ijms26115078', licencia: 'CC BY 4.0', cambios: 'Se recortó el panel A de la figura y se convirtió a formato web.' },
      alt: 'Gráfico de líneas con los años antes y después de la menopausia. Dos líneas descienden de forma marcada y dos ascienden.',
      pie: 'Cómo se mueven las hormonas alrededor de la menopausia. El estradiol cae de manera abrupta, la estrona baja, y la hormona estimulante del folículo y la luteinizante suben. Son estimaciones que los autores construyeron a partir de informes previos, no mediciones de una cohorte.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/sintesis-de-hormonas-tras-la-menopausia.webp', ancho: 799, alto: 1051,
      credito: { fuente: 'Xia W, Khalil RA. Int J Mol Sci. 2025;26(11):5078, figura 1', url: 'https://doi.org/10.3390/ijms26115078', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Árbol de síntesis de hormonas esteroides con estructuras químicas, desde el colesterol hasta el estradiol y la dihidrotestosterona, con flechas rojas punteadas marcando pasos que disminuyen.',
      pie: 'El árbol completo de la síntesis, desde el colesterol hasta el estradiol. Las flechas rojas punteadas marcan los pasos que disminuyen después de la menopausia. La aromatasa aparece dos veces, convirtiendo andrógenos en estrógenos.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/hueso-sin-estrogenos.webp', ancho: 776, alto: 381,
      credito: { fuente: 'Cheng CH, Chen LR, Chen KH. Int J Mol Sci. 2022;23(3):1376, figura 2', url: 'https://doi.org/10.3390/ijms23031376', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Esquema que parte de la deficiencia de estrógeno y, a través de varias señales, llega a más actividad del osteoclasto y a pérdida de hueso.',
      pie: 'Qué pasa en el hueso cuando falta estrógeno. Varias señales se desequilibran a la vez y el resultado es más actividad de la célula que reabsorbe hueso, y por lo tanto pérdida de masa ósea.',
    },
  ],
  activacion: [
    {
      pregunta: 'Un mueble se restaura mejor cuando la madera todavía está sana. ¿Por qué?',
      respuesta: 'Porque se trabaja sobre algo que aún responde. Con la terapia hormonal pasa algo parecido: el momento en que se empieza cambia el resultado.',
    },
    {
      pregunta: 'De la primera clase de esta unidad: ¿qué hace el estrógeno oral que no hace el transdérmico?',
      respuesta: 'Pasa por el hígado y lo pone a fabricar más proteínas de coagulación. También sube la proteína que transporta hormona tiroidea.',
    },
  ],
  objetivos: [
    'Nombrar los síntomas para los que la terapia hormonal tiene indicación clara.',
    'Explicar por qué el momento de inicio cambia el balance entre beneficio y riesgo.',
    'Comparar la vía oral con la transdérmica y decir dónde está la diferencia real.',
    'Explicar para qué se añade un progestágeno y cuándo no hace falta.',
    'Dimensionar los riesgos y reconocer dónde las guías no coinciden.',
  ],
  conceptos: [
    { icono: 'Flame', termino: 'Síntoma vasomotor', definicion: 'El calor repentino y el sudor nocturno. Es la indicación principal de la terapia hormonal [1].' },
    { icono: 'Droplet', termino: 'Síndrome genitourinario', definicion: 'Sequedad, ardor y molestias urinarias. Afecta a buena parte de las mujeres posmenopáusicas y responde al tratamiento local [1].' },
    { icono: 'Clock', termino: 'Ventana de oportunidad', definicion: 'Antes de los sesenta años o dentro de los diez años desde la menopausia. El balance es más favorable ahí [2].' },
    { icono: 'Shield', termino: 'Protección del endometrio', definicion: 'Añadir un progestágeno cuando hay útero, para evitar que el estrógeno estimule la capa interna sin oposición [1].' },
    { icono: 'Route', termino: 'Vía transdérmica', definicion: 'Parche o gel. Evita el primer paso hepático y es donde está la diferencia más clara en trombosis [3].' },
  ],
  mapa: {
    centro: 'Terapia hormonal de la menopausia',
    ramas: [
      { titulo: 'Para qué sirve', icono: 'Flame', nodos: ['Síntomas vasomotores', 'Síndrome genitourinario'] },
      { titulo: 'Cuándo', icono: 'Clock', nodos: ['Antes de los sesenta', 'Dentro de los diez años'] },
      { titulo: 'Por dónde', icono: 'Route', nodos: ['Oral pasa por el hígado', 'Parche y gel no'] },
      { titulo: 'Con qué se acompaña', icono: 'Shield', nodos: ['Progestágeno si hay útero', 'Nada extra si no lo hay'] },
      { titulo: 'Qué se vigila', icono: 'AlertTriangle', nodos: ['Trombosis', 'Mama y endometrio'] },
    ],
  },
  secciones: [
    {
      titulo: 'Para qué sirve de verdad',
      parrafos: [
        'Empecemos por lo que esta terapia hace bien, que es bastante. Y por lo que no hace, que también conviene tener claro.',
        'La indicación principal son los síntomas vasomotores: el calor repentino y el sudor nocturno. La terapia hormonal reduce su frecuencia entre un setenta y un ochenta por ciento respecto al punto de partida [1]. La sociedad norteamericana de menopausia estima una reducción cercana al setenta y cinco por ciento frente al placebo [1].',
        'Ese detalle del placebo importa. La respuesta al placebo en estos estudios va del cuarenta al sesenta por ciento [1]. Por eso un testimonio aislado no prueba nada, en ninguna dirección.',
        'El alivio no es inmediato. Empieza entre la segunda y la cuarta semana, y llega a su máximo entre la octava y la duodécima [1]. Decirlo de entrada evita que alguien abandone a los diez días.',
        'La segunda indicación es el síndrome genitourinario: sequedad, ardor y molestias al orinar. Afecta a entre la mitad y el setenta por ciento de las mujeres posmenopáusicas [1]. Y aquí va un dato que sorprende: cerca de un tercio de quienes reciben terapia sistémica siguen necesitando tratamiento local [1].',
        'Para eso hay opciones. La declaración de 2022 de la sociedad norteamericana menciona estrógeno vaginal en dosis bajas, dehidroepiandrosterona vaginal y ospemifeno oral [2].',
        'Lo que esta terapia no es: un tratamiento para el envejecimiento, ni un preventivo general que toda mujer deba tomar.',
      ],
    },
    {
      titulo: 'El momento cambia el balance',
      parrafos: [
        'Esta es la idea que más se malinterpretó durante veinte años. Vale la pena contarla despacio, porque todavía aparece torcida en la consulta.',
        'La declaración de posición de 2022 lo resume en una franja de tiempo. En mujeres menores de sesenta años, o dentro de los diez años desde la menopausia, y sin contraindicaciones, el balance entre beneficio y riesgo es favorable. Eso vale para tratar los síntomas vasomotores y para prevenir pérdida ósea [2].',
        'Más allá de esa franja, el balance se vuelve menos favorable, por mayor riesgo de enfermedad coronaria, ictus, trombosis venosa y demencia [2].',
        'Conviene además recordar qué se estudió realmente en el ensayo que marcó la época. Allí se probó un único esquema: estrógenos conjugados orales de cero coma seiscientos veinticinco miligramos al día, solos o con acetato de medroxiprogesterona de dos coma cinco miligramos [1].',
        'Un esquema, una vía y una población mayor que la que hoy consulta. De ahí salieron titulares que se aplicaron a todo lo demás.',
        'Astrid tiene cincuenta y tres años y la menopausia hace poco más de un año. Está dentro de esa franja. Eso no decide su tratamiento, pero cambia por completo el tono de la conversación.',
      ],
    },
    {
      titulo: 'Por dónde entra',
      parrafos: [
        'Ya viste el principio en la primera clase de la unidad. Aquí tiene consecuencias concretas, y se pueden poner en números.',
        'Una revisión sistemática reunió cincuenta y un estudios para comparar la vía oral con la transdérmica. En densidad ósea, glucosa, lípidos, mama y endometrio los resultados fueron parecidos entre rutas. La diferencia más clara apareció en trombosis venosa, con mayor riesgo por vía oral [3].',
        'La revisión de 2025 ordena el riesgo de trombosis de menor a mayor: el estradiol transdérmico es el de menor riesgo, el estradiol oral queda por debajo de los estrógenos conjugados, y el etinilestradiol es el de mayor riesgo [1].',
        'Por eso la vía transdérmica suele preferirse cuando hay más riesgo de trombosis, migraña con aura, tabaquismo a partir de los treinta y cinco años, hipertensión o triglicéridos altos [1].',
        'Hay otras diferencias de vía que conviene tener presentes. El estrógeno oral sube los triglicéridos y aumenta la enfermedad de la vesícula biliar [1]. Y sube la proteína que transporta hormona tiroidea, de modo que quien toma levotiroxina puede necesitar ajuste de dosis [1].',
        'La combinación con el perfil trombótico y cerebrovascular más favorable, según esa misma revisión, es estradiol transdérmico de cincuenta microgramos al día o menos junto con progesterona micronizada [1].',
      ],
    },
    {
      titulo: 'Por qué se añade un progestágeno',
      parrafos: [
        'Esta pregunta aparece siempre, y la respuesta es sencilla. Pero tiene dos matices que valen la pena.',
        'Si hay útero, el estrógeno solo estimula el endometrio sin oposición. El progestágeno se añade para contrarrestarlo [1]. Si hubo histerectomía, no hace falta.',
        'Cuál progestágeno no es indiferente. La progesterona y los progestágenos frenan la actividad de los receptores de estrógeno en el endometrio [4]. Pero no todos pesan igual en mama: la revisión señala que, entre los esquemas combinados, la asociación de estradiol con didrogesterona mostró el menor riesgo [1].',
        'La progesterona micronizada oral tiene una peculiaridad que ya vimos. Al tragarla, la mayor parte circula como derivados que dan sueño, cosa que los progestágenos sintéticos no producen [4]. Por eso suele tomarse al acostarse.',
        'Y una pista útil de la vía: en estudios de insuficiencia ovárica, la progesterona micronizada por vía vaginal logró la transformación del endometrio que la vía oral no logró [4]. Mismo principio de siempre: la ruta cambia el destino.',
      ],
    },
    {
      titulo: 'Los riesgos y la discusión abierta',
      parrafos: [
        'Toca la parte que Astrid trae de la calle: «las hormonas dan cáncer». Es la frase que más circula y la que peor informa.',
        'La respuesta honesta tiene matices. En mama, el estrógeno solo tras histerectomía mostró un efecto neutro o incluso favorable. Los esquemas combinados sí muestran un riesgo que depende de la duración [1].',
        'En ovario, la revisión cuantifica así: aproximadamente un caso adicional por cada mil usuarias que la reciben durante unos cinco años a partir de los cincuenta años [1]. Es decir, una de cada mil.',
        'Decir «una de cada mil» no es lo mismo que decir «las hormonas dan cáncer». Y tampoco es decir que no pase nada. Ese es el nivel de detalle que merece la persona que pregunta.',
        'Falta el punto donde las guías no coinciden, y vale la pena nombrarlo con apellido. Para prevenir osteoporosis, la International Menopause Society y la British Menopause Society apoyan la terapia hormonal como primera línea en mujeres sintomáticas jóvenes. En cambio, la mayoría de guías internacionales, y en particular la American Association of Clinical Endocrinology y la ficha de la agencia estadounidense, ponen primero bisfosfonatos o denosumab [1].',
        'Las dos posiciones existen y las dos tienen argumento. Tu trabajo no es escoger: es saber que esa discusión está abierta y no presentar una sola como «lo que dicen las guías».',
        'Hay también opciones nuevas. El estetrol, aquel cuarto estrógeno que solo se fabrica en la vida fetal, se estudió para síntomas vasomotores y quince miligramos resultó la dosis oral mínima eficaz [1]. Faltan datos de largo plazo en corazón, trombosis y mama [1].',
        'A Astrid le explicas todo esto y no le entregas nada. Le dices que las pastillas de la amiga no se usan, que su caso parece estar dentro de la franja favorable, y que quien decide es quien la valore. Se va con una cita y con las preguntas escritas. Tres semanas después cuenta que empezó un parche. «Lo que más me sirvió fue saber que no era una locura preguntarlo», dice.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2, titulo: 'Cuándo empieza a notarse',
      alt: 'Línea de tiempo con cuatro momentos desde el inicio de la terapia hasta el efecto máximo sobre los síntomas vasomotores.',
      hitos: [
        { cuando: 'Día uno', titulo: 'Inicio', texto: 'Se explica qué esperar y en cuánto tiempo.' },
        { cuando: 'Semanas dos a cuatro', titulo: 'Primer alivio', texto: 'Empieza a notarse la reducción de los sofocos.' },
        { cuando: 'Semanas ocho a doce', titulo: 'Efecto máximo', texto: 'Ahí se alcanza el mayor efecto sobre los síntomas vasomotores.' },
        { cuando: 'Después', titulo: 'Revisión', texto: 'Se reevalúan síntomas, dosis, vía y necesidad de continuar.' },
      ],
      nota: 'Advertirlo de entrada evita abandonos tempranos por impaciencia.',
      fuente: 'Elaborada con la referencia [1].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Oral y transdérmico, lado a lado',
      alt: 'Tabla que compara la vía oral y la transdérmica en trombosis, triglicéridos, vesícula biliar y hormona tiroidea.',
      columnas: ['Qué se compara', 'Vía oral', 'Parche o gel'],
      filas: [
        ['Trombosis venosa', 'Mayor riesgo', 'Menor riesgo; es la diferencia más clara entre rutas'],
        ['Triglicéridos', 'Los sube', 'Sin ese efecto descrito'],
        ['Enfermedad de la vesícula biliar', 'Aumenta', 'Sin ese efecto descrito'],
        ['Proteína que transporta hormona tiroidea', 'La sube; puede obligar a revisar la levotiroxina', 'Sin ese efecto descrito'],
        ['Densidad ósea, glucosa, lípidos, mama y endometrio', 'Resultados parecidos entre rutas', 'Resultados parecidos entre rutas'],
      ],
      nota: 'Por eso la vía transdérmica suele preferirse con riesgo de trombosis, migraña con aura, tabaquismo desde los treinta y cinco, hipertensión o triglicéridos altos.',
      fuente: 'Elaborada con las referencias [1,3].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Escalones de dosis',
      alt: 'Tabla con tres niveles de dosis de estrógeno en tres presentaciones: estrógenos conjugados, estradiol oral y parche.',
      columnas: ['Nivel', 'Estrógenos conjugados', 'Estradiol oral', 'Parche de estradiol'],
      filas: [
        ['Dosis ultrabaja', '0,3 mg', '0,25 mg', '14 microgramos'],
        ['Dosis baja', '0,45 mg', '0,5 mg', '25 microgramos'],
        ['Dosis estándar', '0,625 mg', '1 mg', 'De 37,5 a 50 microgramos'],
      ],
      nota: 'El esquema que se estudió en el gran ensayo de referencia fue estrógenos conjugados orales de 0,625 mg al día, con o sin acetato de medroxiprogesterona de 2,5 mg.',
      fuente: 'Elaborada con la referencia [1].',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'idea', titulo: 'No es un tratamiento del envejecimiento',
      texto: 'La terapia hormonal de la menopausia trata síntomas concretos: los vasomotores y los genitourinarios, y previene pérdida ósea en quien tiene indicación. No se formula para rejuvenecer ni como suplemento que toda mujer deba tomar.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer de 68 años, con menopausia a los 50, pregunta si puede empezar terapia hormonal para «sentirse mejor en general».',
      opciones: [
        { texto: 'Está fuera de la franja favorable y la indicación debe valorarse con cuidado', correcta: true, retro: 'Correcto. El balance es favorable bajo los sesenta años o dentro de los diez desde la menopausia.' },
        { texto: 'Sí, porque la terapia hormonal es útil a cualquier edad por igual', correcta: false, retro: 'Más allá de esa franja el balance se vuelve menos favorable.' },
        { texto: 'No, y además ninguna persona de su edad puede recibirla nunca', correcta: false, retro: 'Tampoco es una prohibición absoluta. Es una valoración individual, y no la hace el mostrador.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Dónde está la diferencia más clara entre la vía oral y la transdérmica?',
      opciones: [
        { texto: 'En la trombosis venosa, con mayor riesgo por vía oral', correcta: true, retro: 'Correcto. En densidad ósea, glucosa, lípidos, mama y endometrio los resultados fueron parecidos.' },
        { texto: 'En la densidad ósea, que mejora mucho más con el parche', correcta: false, retro: 'Ahí los resultados entre rutas fueron parecidos.' },
        { texto: 'En el control de los sofocos, que solo funciona por boca', correcta: false, retro: 'Las dos rutas alivian los síntomas vasomotores.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Una mujer con histerectomía pregunta si también debe tomar progestágeno.',
      opciones: [
        { texto: 'No, porque el progestágeno se añade para proteger el endometrio', correcta: true, retro: 'Correcto. Sin útero no hay endometrio que proteger.' },
        { texto: 'Sí, porque todas las terapias hormonales llevan los dos componentes', correcta: false, retro: 'No es así. Sin útero se usa estrógeno solo.' },
        { texto: 'Sí, pero únicamente en presentación vaginal y nunca oral', correcta: false, retro: 'La indicación del progestágeno no es la vía: es la presencia de útero.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'El hueso, por su cuenta',
      texto: 'El caso de osteoporosis te muestra el otro lado del asunto: cómo se mide, cómo se trata y dónde entra cada opción.',
      boton: 'Ver el caso', ruta: '/casos-clinicos/osteoporosis',
    },
    {
      titulo: 'Repasa coagulación',
      texto: 'El examen avanzado de hemostasia cubre el terreno donde la vía de administración deja de ser un detalle.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-hemostasia',
    },
  ],
  ejemploResuelto: {
    titulo: 'Dos mujeres, dos respuestas',
    enunciado: 'Llegan el mismo día. Felipa, de 52 años, con sofocos intensos, menopausia hace un año, sin antecedentes y con útero. Marciana, de 54 años, con los mismos sofocos, histerectomía hace diez años, hipertensión y fumadora. Las dos preguntan si pueden recibir terapia hormonal.',
    pasos: [
      { titulo: 'Confirma la indicación', accion: 'Las dos tienen síntomas vasomotores, que es la indicación principal.', porque: 'Sin síntomas que tratar, la conversación sería otra.' },
      { titulo: 'Ubica el momento', accion: 'Ambas están bajo los sesenta años y dentro de los diez desde la menopausia.', porque: 'En esa franja el balance entre beneficio y riesgo es más favorable.' },
      { titulo: 'Decide el progestágeno', accion: 'Felipa tiene útero, así que el esquema debe incluir un progestágeno. Marciana no.', porque: 'El progestágeno se añade para proteger el endometrio.' },
      { titulo: 'Piensa la vía', accion: 'En Marciana hay elementos que empujan hacia la vía transdérmica.', porque: 'El parche suele preferirse con hipertensión y con tabaquismo a partir de los treinta y cinco años.' },
      { titulo: 'Anota lo que se vigila', accion: 'Trombosis, mama, endometrio, y en quien tome levotiroxina, la dosis.', porque: 'El estrógeno oral sube la proteína que transporta hormona tiroidea.' },
      { titulo: 'Cierra bien', accion: 'Nada se formula desde el mostrador. Las dos salen con una remisión y con preguntas escritas.', porque: 'La decisión y el seguimiento son de quien las valore.' },
    ],
    conclusion: 'Mismo síntoma, dos esquemas distintos. Lo que cambió no fue el sofoco: fueron el útero, la presión y el cigarrillo.',
  },
  practica: {
    titulo: 'Las pastillas de la amiga', objetivo: [1, 5],
    enunciado: 'Astrid vuelve con la caja que le prestó la amiga. Dice estrógenos conjugados de 0,625 miligramos. Cuenta que lleva cuatro días tomándolos, que durmió mejor y que quiere seguir. Además toma levotiroxina desde hace años por un hipotiroidismo. Tiene útero.',
    preguntas: [
      '¿Qué hay de problemático en lo que está haciendo?',
      '¿Qué le falta a ese esquema en su caso concreto?',
      '¿Qué dato de su historia conviene marcar para la consulta?',
    ],
    pistas: [
      'La caja es de otra persona y nadie valoró a Astrid.',
      'Piensa en lo que hace el estrógeno solo cuando hay útero.',
      'Hay una interacción silenciosa con lo que ya toma.',
    ],
    solucion: [
      'Está usando un medicamento de otra persona, sin valoración, sin dosis definida para ella y sin seguimiento. Además, cuatro días son muy pocos para juzgar el efecto: el alivio real empieza entre la segunda y la cuarta semana.',
      'Le falta el componente que protege el endometrio. Con útero, el estrógeno solo lo estimula sin oposición, y por eso los esquemas incluyen un progestágeno.',
      'Que toma levotiroxina. El estrógeno oral sube la proteína que transporta hormona tiroidea y puede obligar a revisar la dosis. Eso se anota y se avisa.',
      'La conducta es devolver la caja, no continuar por cuenta propia y acudir a la consulta con todo escrito.',
    ],
  },
  caso: {
    titulo: 'El audio que dice que las hormonas dan cáncer', objetivo: [5, 1],
    contexto: 'En el grupo de vecinas de Astrid circula un audio que afirma que cualquier terapia hormonal de la menopausia causa cáncer y que ninguna mujer debería recibirla. Varias quieren saber si deben suspender lo que toman.',
    pregunta: '¿Cuál respuesta es la correcta?',
    opciones: [
      { texto: 'Que el audio tiene razón y que todas deberían suspender el tratamiento', correcta: false, retro: 'No es así, y suspender sin valoración deja a cada una sin el tratamiento que le servía.' },
      { texto: 'Que el riesgo depende del esquema y de la duración, y se mide en cifras concretas', correcta: true, retro: 'Correcto. El estrógeno solo tras histerectomía mostró efecto neutro o favorable en mama, y en ovario se calcula un caso adicional por cada mil usuarias en unos cinco años.' },
      { texto: 'Que no existe ningún riesgo y que el audio es completamente falso', correcta: false, retro: 'Exagerar en la otra dirección tampoco sirve. Hay riesgos descritos y se cuentan con números.' },
    ],
  },
  errores: [
    { error: 'Aplicar a todos los esquemas los resultados de un único ensayo.', correccion: 'Aquel ensayo probó estrógenos conjugados orales de 0,625 miligramos, solos o con acetato de medroxiprogesterona de 2,5 miligramos [1].' },
    { error: 'Esperar alivio de los sofocos en pocos días.', correccion: 'Empieza entre la segunda y la cuarta semana y alcanza el máximo entre la octava y la duodécima [1].' },
    { error: 'Suponer que quien recibe terapia sistémica nunca necesita tratamiento local.', correccion: 'Cerca de un tercio de quienes reciben terapia sistémica sigue necesitando estrógeno local [1].' },
    { error: 'Presentar como consenso lo que es una discusión abierta.', correccion: 'En prevención de osteoporosis, la International Menopause Society y la British Menopause Society difieren de la mayoría de guías y de la American Association of Clinical Endocrinology [1].' },
    { error: 'Añadir progestágeno a alguien sin útero.', correccion: 'El progestágeno se añade para proteger el endometrio. Sin útero no hace falta [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las indicaciones principales de esta terapia?', respuesta: 'Los síntomas vasomotores, es decir sofocos y sudor nocturno, y el síndrome genitourinario. También la prevención de pérdida ósea en quien tenga indicación.' },
    { objetivo: 2, pregunta: '¿Cuál es la franja donde el balance es más favorable?', respuesta: 'Menores de sesenta años, o dentro de los diez años desde la menopausia, y sin contraindicaciones.' },
    { objetivo: 3, pregunta: '¿Qué cambia al pasar de la vía oral a la transdérmica?', respuesta: 'Sobre todo el riesgo de trombosis venosa, que es menor por la piel. También se evitan la subida de triglicéridos, el efecto sobre la vesícula y el cambio en la proteína transportadora de hormona tiroidea.' },
    { objetivo: 4, pregunta: '¿Por qué se añade un progestágeno y cuándo no?', respuesta: 'Para proteger el endometrio del estímulo del estrógeno sin oposición. No hace falta si hubo histerectomía.' },
    { objetivo: 5, pregunta: 'Menciona un punto donde las guías no coinciden.', respuesta: 'La prevención de osteoporosis. Dos sociedades de menopausia apoyan la terapia hormonal como primera línea en mujeres sintomáticas jóvenes; la mayoría de guías ponen primero bisfosfonatos o denosumab.' },
  ],
  resumen: [
    'La indicación principal son los síntomas vasomotores, con alivio del setenta al ochenta por ciento.',
    'El balance es más favorable antes de los sesenta años o dentro de los diez desde la menopausia.',
    'La diferencia más clara entre vías está en la trombosis venosa, mayor por vía oral.',
    'El progestágeno se añade para proteger el endometrio, solo si hay útero.',
    'En prevención de osteoporosis las guías no coinciden, y conviene nombrar a cada una.',
  ],
  referencias: [arnautu, nams, goldstajn, memi],
  keywords: ['terapia hormonal de la menopausia', 'síntomas vasomotores', 'estradiol transdérmico', 'progesterona micronizada', 'ventana de oportunidad', 'síndrome genitourinario', 'osteoporosis'],
};
