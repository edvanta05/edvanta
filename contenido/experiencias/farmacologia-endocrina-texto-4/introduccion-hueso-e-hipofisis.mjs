/**
 * Herminda, el hospital de Ibagué y la bandeja del lunes son ficticios, armados para estudiar. También lo son el
 * ejemplo resuelto, la práctica y el caso corto.
 *
 * Fuentes abiertas el 23-dic-2026. Leídas completas: Kumar 2025 (recambio óseo, RANKL y osteomorfos), Atila 2026
 *   (vasopresina y desmopresina), Backeljauw 2022 (indicaciones de somatropina) y los informes de caso de las
 *   imágenes. Leída por secciones: la guía británica NOGG de 2024, publicada en 2025.
 *
 * Decisiones:
 *   El reparto de la unidad en dos mitades, hueso e hipófisis, es del temario del curso.
 *   La tabla de la última sección reúne lo que cada clase desarrolla después; cada fila lleva su fuente allí.
 *   No se da aquí ninguna dosis: las dosis van en las clases que tratan cada medicamento.
 */
import { kumar25, nogg25, lamy25, atila26, backeljauw22, watanabe21, drejer23, hasebe23 } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: remodelado óseo y regulación hipofisaria',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Hoy abrimos la unidad del hueso y la hipófisis. La abrimos con una bandeja de pedidos y tres cajas que no parecen tener nada que ver entre sí.' },
  objetivo: 'El objetivo de esta clase es que puedas contar cómo se renueva un hueso, quién le pone el acelerador y quién el freno, y ubicar los medicamentos de esta unidad en el sitio exacto donde cada uno trabaja.',
  gancho: {
    titulo: 'Tres cajas en la misma bandeja',
    texto: 'Herminda es química farmacéutica en un hospital de Ibagué. Los lunes revisa la bandeja de pedidos antes de abrir. Hoy hay tres cajas y las tres salieron de la misma consulta. La primera trae una jeringa de denosumab y viene en frío. La segunda, un cartucho de somatropina, también en frío. La tercera es pequeña y no necesita nevera: desmopresina. Una señora que se fracturó una vértebra al agacharse, un niño que no crece y una mujer que se levanta siete veces en la noche a orinar. Herminda mira las tres cajas y se hace la pregunta con la que vamos a trabajar hoy. ¿Qué hacen juntas en la misma bandeja?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Dos profesionales de la salud revisan juntos una pantalla y toman notas en una mesa de trabajo.',
      pie: 'Antes de hablar de medicamentos conviene mirar el tejido. El hueso no es un material: es una obra que no para.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/microgrietas-en-el-hueso-cortical.webp', ancho: 523, alto: 220,
      credito: { fuente: 'Watanabe Y, Kondo N, Fukuhara T, et al. Case Rep Orthop. 2021;2021:6624414, figura 4', url: 'https://doi.org/10.1155/2021/6624414', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos campos de hueso compacto al microscopio. Sobre el tejido se ven líneas finas y oscuras que lo atraviesan, teñidas para hacerlas visibles.',
      pie: 'Microgrietas en el hueso compacto, teñidas para poder contarlas. El hueso las acumula con el uso. Renovar esa parte antes de que la grieta crezca es una de las razones por las que existe el remodelado.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/red-trabecular-en-microtomografia-y-corte-tenido.webp', ancho: 736, alto: 482,
      credito: { fuente: 'Drejer LA, El-Masri BM, Ejersted C, et al. Bone Rep. 2023;19:101703, figura 2', url: 'https://doi.org/10.1016/j.bonr.2023.101703', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A y B de la figura original.' },
      alt: 'A la izquierda, una reconstrucción en tres dimensiones del interior de un hueso, con una malla de varillas y láminas. A la derecha, un corte del mismo tejido teñido, con las varillas en azul oscuro rodeadas de espacio claro.',
      pie: 'El interior de un hueso visto por dentro, en una biopsia de cresta ilíaca. Esa malla de varillas y láminas es el hueso trabecular. Cuando se adelgaza y se rompen las conexiones, la pieza pierde resistencia aunque conserve su forma.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/tallo-hipofisario-engrosado-en-resonancia.webp', ancho: 760, alto: 455,
      credito: { fuente: 'Hasebe M, Shibue K, Honjo S, et al. JCEM Case Rep. 2023;1(2):luad020, figura 1', url: 'https://doi.org/10.1210/jcemcr/luad020', licencia: 'CC BY 4.0', cambios: 'Recorte: fila superior de la figura original.' },
      alt: 'Dos resonancias de la base del cráneo vistas de perfil y de frente. Unas flechas señalan el tallo que une el cerebro con la hipófisis, más grueso de lo normal, y una punta de flecha marca el sitio donde debería verse un punto claro.',
      pie: 'La hipófisis cuelga de un tallo, en un hueco de la base del cráneo. Aquí las flechas marcan ese tallo, engrosado por una inflamación, y la punta de flecha señala dónde debería verse el punto brillante de la parte posterior, que no aparece.',
    },
  ],
  activacion: [
    {
      pregunta: 'Si en una casa demuelen una pared cada semana y solo reconstruyen una cada diez días, ¿qué pasa con la casa al cabo de un año?',
      respuesta: 'Queda más floja, aunque de lejos se vea igual. El hueso trabaja así, con cuadrillas que demuelen y cuadrillas que rellenan.',
    },
  ],
  objetivos: [
    'Describir el ciclo de remodelado óseo y las células que lo llevan a cabo.',
    'Explicar el papel de RANKL y de la esclerostina en ese ciclo.',
    'Distinguir un medicamento que frena la destrucción de uno que estimula la formación.',
    'Ubicar la hormona de crecimiento y la vasopresina en las dos partes de la hipófisis.',
  ],
  conceptos: [
    { icono: 'Repeat', termino: 'Remodelado', definicion: 'Ciclo que retira hueso viejo y lo repone con hueso nuevo. Nunca se detiene [1].' },
    { icono: 'Microscope', termino: 'Osteoclasto', definicion: 'La célula grande que excava hueso. Nace de la fusión de varios precursores [1].' },
    { icono: 'Layers', termino: 'Osteoblasto', definicion: 'La célula que rellena el hueco con material nuevo, que luego se mineraliza [1].' },
    { icono: 'Network', termino: 'RANKL', definicion: 'La señal que ordena formar osteoclastos. La osteoprotegerina la secuestra y la apaga [1].' },
    { icono: 'Lock', termino: 'Esclerostina', definicion: 'Una señal que sale del hueso y frena la formación. El romosozumab la bloquea [2].' },
    { icono: 'Droplets', termino: 'Vasopresina', definicion: 'La hormona que retiene agua en el riñón. Se guarda en la hipófisis posterior [3].' },
  ],
  mapa: {
    centro: 'Hueso e hipófisis en una sola unidad',
    ramas: [
      { titulo: 'La obra', icono: 'Repeat', nodos: ['Osteocito avisa', 'Osteoclasto excava', 'Osteoblasto rellena'] },
      { titulo: 'Los mandos', icono: 'Network', nodos: ['RANKL acelera', 'Osteoprotegerina frena', 'Esclerostina apaga la formación'] },
      { titulo: 'Dos familias', icono: 'Scale', nodos: ['Antirresortivos: frenan', 'Osteoanabólicos: construyen'] },
      { titulo: 'La hipófisis', icono: 'Target', nodos: ['Adelante: hormona de crecimiento', 'Atrás: vasopresina'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué hacen juntas en la misma bandeja',
      parrafos: [
        'Herminda alinea las tres cajas sobre el mesón. No tienen el mismo destino ni la misma enfermedad. Pero la unidad que empezamos hoy las junta a propósito.',
        'La razón es sencilla. Las dos primeras clases de esta unidad hablan del hueso, y las dos últimas, de una glándula del tamaño de un garbanzo. En medio hay un caso que las amarra.',
        'Empecemos por donde Herminda tiene menos dudas y más sorpresas: el hueso. Mucha gente lo imagina como una viga. Algo que se pone y se queda quieto hasta que se parte.',
        'No es así. El esqueleto se deshace y se rehace sin parar, toda la vida, en miles de puntos al mismo tiempo [1]. Esa obra permanente se llama **remodelado**.',
        'Y es una buena noticia para quien trabaja con medicamentos. Si el hueso fuera un material inerte, no habría nada que frenar ni que estimular. Como es un tejido vivo, con cuadrillas que se pueden acelerar y detener, hay dónde intervenir.',
        'La mala noticia viene con la misma idea. Un tejido que se renueva también se puede desbalancear. Y cuando se desbalancea, el resultado no se siente: se ve el día que una vértebra se aplasta al agacharse a recoger una olla.',
      ],
    },
    {
      titulo: 'La cuadrilla que demuele y la que rellena',
      parrafos: [
        'En cada punto de remodelado trabajan tres tipos de célula, y vale la pena conocerlas por separado.',
        'El **osteocito** vive enterrado dentro del hueso mineralizado, conectado con los demás por prolongaciones finísimas. No excava ni rellena. Vigila. Cuando una zona se agrieta o deja de recibir carga, él avisa [1].',
        'El **osteoclasto** es el que llega primero. Es una célula grande, con varios núcleos, que se forma por la fusión de varios precursores de la sangre [1]. Se pega a la superficie y la disuelve. Deja un hueco.',
        'Detrás llega el **osteoblasto**. Rellena ese hueco con material nuevo, que después se endurece con calcio y fosfato [1]. Si la cuadrilla que rellena iguala a la que excavó, el hueso queda como estaba. Si se queda corta, cada ciclo deja una deuda.',
        'Esa deuda es diminuta en un solo punto. Repetida durante veinte años en millones de puntos, es lo que llamamos osteoporosis.',
        'El interior del hueso no es macizo. Es una malla de varillas y láminas, y en una biopsia de cresta ilíaca se puede reconstruir y medir pieza por pieza [4]. Cuando esa malla se adelgaza y pierde conexiones, la resistencia cae antes de que la forma cambie.',
        'Hay un detalle que explica por qué el remodelado existe. El hueso acumula microgrietas con el uso, igual que cualquier material que soporta carga. En una biopsia de fémur se pueden teñir y verlas una por una [5]. Remodelar es, en parte, cambiar la parte agrietada antes de que la grieta crezca.',
        'Por eso frenar el remodelado por completo tampoco sería buena idea. Lo que buscan los medicamentos no es apagar la obra, sino corregir el desbalance.',
      ],
    },
    {
      titulo: 'El acelerador, el freno y el apagador',
      parrafos: [
        'Ahora, los mandos. Son tres señales y cada medicamento de esta unidad se entiende cuando sabes cuál toca.',
        'La primera se llama **RANKL**. Es la orden que reciben los precursores para fusionarse y volverse osteoclastos activos. Mientras haya RANKL disponible, hay cuadrilla de demolición [1].',
        'La segunda es la **osteoprotegerina**. El propio cuerpo la fabrica y funciona como un señuelo: atrapa el RANKL antes de que llegue a su receptor y así apaga la orden [1]. Acelerador y freno, hechos por la misma casa.',
        'Guarda ese par, porque el denosumab es exactamente eso. Es un anticuerpo que hace lo que hace la osteoprotegerina: neutraliza el RANKL [1]. No inventa un mecanismo nuevo. Copia uno que ya existía.',
        'Esa copia tiene una consecuencia que vamos a trabajar a fondo en dos clases. Mientras el RANKL está bloqueado, los precursores no desaparecen: se quedan esperando. En modelos de laboratorio, además, el RANKL del tejido sube muchísimo durante el bloqueo [1]. El día que el bloqueo se levanta, toda esa cuadrilla entra de golpe. A eso se le llama **rebote**.',
        'La tercera señal es la **esclerostina**. La fabrica el osteocito y su trabajo es frenar a la cuadrilla que rellena. Es el apagador de la formación. El romosozumab la bloquea, y por eso sube la formación de hueso y al mismo tiempo baja la resorción [2].',
        'Falta una familia que no actúa por señales, sino por química. Los bisfosfonatos se fijan al mineral del hueso y se quedan allí. Por eso su efecto no termina el día que se suspenden, y la guía británica reevalúa el riesgo entre 18 meses y 3 años después de parar, según cuál se haya usado [2].',
      ],
    },
    {
      titulo: 'El garbanzo que cuelga de un tallo',
      parrafos: [
        'Dejamos el hueso y subimos. La hipófisis se aloja en un hueco de la base del cráneo y cuelga de un tallo que la conecta con el hipotálamo [6].',
        'Tiene dos partes y funcionan distinto. La de adelante fabrica sus propias hormonas, y entre ellas está la **hormona de crecimiento**. La de atrás no fabrica nada: guarda y suelta lo que el hipotálamo le manda ya hecho. Allí está la **vasopresina** [3].',
        'La vasopresina tiene dos efectos y conviene separarlos. Sobre un tipo de receptor aprieta los vasos. Sobre otro, el receptor V2 del riñón, retiene agua [3]. En la sangre dura poco: cerca de diez minutos [3].',
        'La desmopresina de la tercera caja es una versión modificada de esa hormona. Se le cambiaron dos detalles de la molécula y el resultado es casi solo efecto V2, con actividad despreciable sobre los vasos, y una duración de seis a catorce horas según la vía [3]. Un análogo más limpio y mucho más largo.',
        'La somatropina de la segunda caja es hormona de crecimiento fabricada por biotecnología. Se usa en la infancia cuando la hipófisis no produce suficiente, y también en el síndrome de Turner, en el de Prader-Willi y en niños que nacieron pequeños para su edad gestacional [7].',
        'Una advertencia de lectura, para cuando veas resonancias. La parte posterior de la hipófisis suele verse como un punto brillante. En la imagen de esta clase ese punto no aparece y el tallo se ve engrosado [6]. Es un hallazgo útil, pero no basta por sí solo: ese punto también falta en muchas personas sin ningún problema hormonal [3].',
      ],
    },
    {
      titulo: 'Frenar, construir y el camino de la unidad',
      parrafos: [
        'Volvamos a la bandeja con una idea de orden. Los medicamentos del hueso se reparten en dos grandes familias y casi todo lo demás son matices.',
        'Los **antirresortivos** frenan a la cuadrilla que demuele. Allí están los bisfosfonatos y el denosumab, con el calcio y la vitamina D como piso de todo lo demás [2].',
        'Los **osteoanabólicos** empujan a la cuadrilla que rellena. Allí están la teriparatida y la abaloparatida. El romosozumab hace las dos cosas a la vez [2].',
        'Hay una diferencia práctica entre las dos familias. Los anabólicos tienen tiempo máximo de uso: 24 meses la teriparatida, 18 la abaloparatida y 12 el romosozumab [2]. Los antirresortivos se usan años, con reevaluaciones.',
        'Y hay una lección que atraviesa toda la unidad. En el hueso, decidir cómo se suspende un tratamiento es tan importante como decidir cuál se empieza. El denosumab es el ejemplo más claro, y hay quien sostiene por eso que no debería ser la primera opción [8].',
        'De aquí en adelante vamos por partes. La próxima clase es la base: calcio, vitamina D y bisfosfonatos, con la técnica de toma que decide si el medicamento sirve o no. Después, los tres inyectables: denosumab, teriparatida y romosozumab. Luego, el caso que junta corticoides y suspensión de denosumab, que es donde más se equivoca la gente. Y al final subimos a la hipófisis, con la somatropina y la desmopresina.',
        'Herminda guardó las dos cajas frías en la nevera y marcó la tercera para entregarla a las diez. Luego anotó algo en su cuaderno. «Preguntar por el calcio de la señora antes de que le pongan la inyección». Esa pregunta, que parece menor, va a volver varias veces en esta unidad.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'Un ciclo de remodelado, paso a paso',
      alt: 'Esquema del ciclo de remodelado óseo: el osteocito detecta el daño, los precursores se fusionan en un osteoclasto, el osteoclasto excava, el osteoblasto rellena y el material se mineraliza.',
      origen: 'Un punto del hueso se agrieta o deja de recibir carga',
      nodos: [
        { dibujo: 'celula', titulo: 'Osteocito', efecto: 'Da el aviso', texto: 'Vive dentro del hueso y detecta el problema.', tono: 'normal' },
        { icono: 'Network', titulo: 'RANKL', efecto: 'Llama a los precursores', texto: 'Varios se fusionan en una sola célula grande.', tono: 'alerta' },
        { icono: 'Microscope', titulo: 'Osteoclasto', efecto: 'Excava', texto: 'Disuelve el hueso viejo y deja un hueco.', tono: 'alerta' },
        { icono: 'Layers', titulo: 'Osteoblasto', efecto: 'Rellena', texto: 'Pone material nuevo, que luego se mineraliza.', tono: 'bien' },
      ],
      resultado: 'Si lo que se rellena iguala lo que se excavó, el hueso queda igual. Si no, cada ciclo deja una deuda.',
      fuente: 'Kumar et al., 2025 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: 'Para ubicar cualquier medicamento del hueso',
      alt: 'Flujo de tres preguntas para clasificar un medicamento del hueso según la célula sobre la que actúa y lo que ocurre al suspenderlo.',
      preguntas: [
        {
          pregunta: '¿Sobre qué cuadrilla actúa?',
          respuestas: [
            { cuando: 'Sobre la que excava', hacer: 'Es antirresortivo. Frena la pérdida de hueso.', sigue: true, tono: 'normal' },
            { cuando: 'Sobre la que rellena', hacer: 'Es osteoanabólico. Tiene tiempo máximo de uso.', tono: 'bien' },
            { cuando: 'Sobre la esclerostina', hacer: 'Hace las dos cosas: sube la formación y baja la resorción.', tono: 'bien' },
          ],
        },
        {
          pregunta: '¿Qué queda cuando se suspende?',
          respuestas: [
            { cuando: 'Se fijó al mineral del hueso', hacer: 'El efecto se va apagando despacio. Se reevalúa el riesgo más adelante.', tono: 'normal' },
            { cuando: 'Bloqueaba una señal en la sangre', hacer: 'El bloqueo se levanta de golpe y hace falta otro medicamento detrás.', tono: 'alto' },
          ],
        },
      ],
      nota: 'Las dos ramas de la segunda pregunta son, respectivamente, los bisfosfonatos y el denosumab.',
      fuente: 'Guía NOGG del Reino Unido, 2024 [2]; Kumar et al., 2025 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Lo que vamos a ver, de un vistazo',
      alt: 'Tabla con los medicamentos de la unidad, el sitio donde actúa cada uno y lo que hace.',
      columnas: ['Medicamento', 'Dónde actúa', 'Qué hace'],
      filas: [
        ['Calcio y vitamina D', 'Materia prima y absorción', 'Son el piso de cualquier tratamiento del hueso'],
        ['Bisfosfonatos', 'Mineral del hueso', 'Frenan al osteoclasto y quedan retenidos un tiempo'],
        ['Denosumab', 'RANKL en la sangre', 'Lo neutraliza, como lo hace la osteoprotegerina'],
        ['Teriparatida', 'Cuadrilla que rellena', 'Estimula la formación; máximo 24 meses'],
        ['Romosozumab', 'Esclerostina', 'Sube la formación y baja la resorción; máximo 12 meses'],
        ['Somatropina', 'Hipófisis anterior', 'Repone hormona de crecimiento en la infancia'],
        ['Desmopresina', 'Receptor V2 del riñón', 'Repone el efecto de la vasopresina y retiene agua'],
      ],
      nota: 'Los tiempos máximos de los anabólicos y el puesto del calcio con la vitamina D salen de la guía británica. Cada clase detalla dosis y precauciones.',
      fuente: 'Guía NOGG del Reino Unido, 2024 [2]; Kumar et al., 2025 [1]; Atila et al., 2026 [3]; Backeljauw et al., 2022 [7].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea', titulo: 'El denosumab copia algo que ya existe',
      texto: 'La osteoprotegerina del cuerpo secuestra RANKL. El denosumab hace lo mismo. Entender eso explica después por qué su suspensión pesa tanto.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Cómo se para importa tanto como cómo se empieza',
      texto: 'En el hueso hay tratamientos que dejan huella al suspenderse y otros que rebotan. Esa diferencia decide buena parte de esta unidad.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Si un medicamento neutraliza el RANKL disponible en la sangre, ¿qué le ocurre a la cuadrilla que excava?',
      opciones: [
        { texto: 'Se multiplica, porque pierde su control habitual', correcta: false, retro: 'Al contrario. RANKL es la orden de formarse, no el freno.' },
        { texto: 'Deja de formarse mientras dure el bloqueo', correcta: true, retro: 'Eso es. Sin la orden no se fusionan precursores, y la demolición se frena.' },
        { texto: 'Sigue igual, porque el RANKL solo actúa en el osteoblasto', correcta: false, retro: 'El RANKL actúa sobre los precursores del osteoclasto. Esa es su diana.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Una persona recibe desmopresina y otra recibe somatropina. ¿De qué parte de la hipófisis viene cada hormona natural que están reponiendo?',
      opciones: [
        { texto: 'Las dos de la parte de adelante, que es la que fabrica', correcta: false, retro: 'La hormona de crecimiento sí sale de allí. La vasopresina, no.' },
        { texto: 'La hormona de crecimiento de adelante y la vasopresina de atrás', correcta: true, retro: 'Correcto. La parte posterior no fabrica: guarda y suelta lo que llega del hipotálamo.' },
        { texto: 'Las dos de la parte de atrás, porque las dos se inyectan', correcta: false, retro: 'La vía de administración no dice de dónde sale la hormona natural.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'El caso clínico de osteoporosis',
      texto: 'Antes de entrar en los medicamentos, mira cómo se presenta la enfermedad en una historia completa.',
      boton: 'Abrir el caso clínico', ruta: '/casos-clinicos/osteoporosis',
    },
    {
      titulo: 'Un repaso antes de seguir',
      texto: 'Receptores, anticuerpos y duración de efecto vuelven en toda la unidad. Mide cómo los tienes.',
      boton: 'Hacer el examen de farmacología', ruta: '/examenes/examen-de-farmacologia-general',
    },
  ],
  ejemploResuelto: {
    titulo: 'Clasificar cuatro medicamentos sin mirar la ficha',
    enunciado: 'Te dan cuatro descripciones sin nombre. A: anticuerpo que secuestra una señal de la sangre. B: molécula que se fija al mineral del hueso. C: anticuerpo contra una señal que sale del osteocito. D: péptido que actúa sobre el receptor V2 del riñón.',
    pasos: [
      { titulo: 'Ubica A', accion: 'Secuestra una señal de la sangre: es RANKL, y el medicamento es el denosumab.', porque: 'Copia lo que hace la osteoprotegerina natural.' },
      { titulo: 'Ubica B', accion: 'Se fija al mineral: es un bisfosfonato.', porque: 'Esa fijación explica que el efecto dure después de suspenderlo.' },
      { titulo: 'Ubica C', accion: 'La señal que sale del osteocito y frena la formación es la esclerostina: romosozumab.', porque: 'Al bloquearla sube la formación y baja la resorción.' },
      { titulo: 'Ubica D', accion: 'El receptor V2 del riñón retiene agua: es la desmopresina.', porque: 'Es el análogo de vasopresina con efecto casi solo V2.' },
      { titulo: 'Agrúpalos', accion: 'A y B frenan la demolición. C construye y frena. D no tiene nada que ver con el hueso.', porque: 'La unidad mezcla hueso e hipófisis a propósito, y conviene no confundirlos.' },
    ],
    conclusion: 'Si sabes qué cuadrilla toca cada medicamento, la mitad de las decisiones de esta unidad se vuelven previsibles.',
  },
  practica: {
    titulo: 'La libreta de Herminda', objetivo: [1, 3],
    enunciado: 'Herminda apunta tres frases que escuchó en una semana. Primera: «el hueso ya está formado, de ahí para adelante solo se gasta». Segunda: «si el medicamento frena la demolición, entonces construye hueso nuevo». Tercera: «cuando se suspende un tratamiento del hueso, no pasa nada, simplemente vuelve a como estaba».',
    preguntas: [
      '¿Qué le responderías a la primera frase y con qué idea del remodelado?',
      '¿Por qué frenar la demolición no es lo mismo que construir?',
      '¿Qué le objetarías a la tercera frase, sin entrar todavía en nombres propios?',
    ],
    pistas: [
      'Piensa en las dos cuadrillas y en qué pasa cuando solo detienes a una.',
      'Hay medicamentos que quedan retenidos en el tejido y otros que solo bloquean una señal circulante.',
    ],
    solucion: [
      'El hueso se deshace y se rehace toda la vida, en miles de puntos a la vez [1]. Por eso existe algo que frenar y algo que estimular.',
      'Frenar al osteoclasto deja que la cuadrilla que rellena termine su trabajo, pero no la empuja. Construir es otra cosa, y para eso están los osteoanabólicos [2].',
      'Depende de cómo actuaba. Si quedó retenido en el mineral, el efecto se apaga despacio; si solo bloqueaba una señal circulante, el bloqueo se levanta de golpe [1,2].',
    ],
  },
  caso: {
    titulo: 'La pregunta del mesón', objetivo: [3, 1],
    contexto: 'Un auxiliar le dice a Herminda que todos los medicamentos del hueso «hacen lo mismo, engordar el hueso», y que por eso da igual cuál se use primero. Le muestra tres cajas: un bisfosfonato oral, denosumab y romosozumab.',
    pregunta: '¿Cuál es la mejor respuesta de Herminda?',
    opciones: [
      { texto: 'Que es cierto en la práctica, porque los tres terminan subiendo la densidad del hueso', correcta: false, retro: 'Subir la densidad no dice cómo. Dos de ellos frenan y uno además construye.' },
      { texto: 'Que dos frenan la demolición y uno además construye, y eso cambia el tiempo de uso', correcta: true, retro: 'Correcto. Los anabólicos tienen tiempo máximo de uso; los antirresortivos se usan años [2].' },
      { texto: 'Que da igual el mecanismo, porque la elección depende sobre todo del precio de la caja', correcta: false, retro: 'El costo pesa, pero no reemplaza al mecanismo ni a lo que pasa al suspender cada uno.' },
    ],
  },
  errores: [
    { error: 'Pensar en el hueso como un material terminado que solo se gasta.', correccion: 'Se deshace y se rehace sin parar, en miles de puntos a la vez [1]. Ese ciclo es lo que los medicamentos modifican.' },
    { error: 'Confundir RANKL con un freno.', correccion: 'RANKL es la orden que forma osteoclastos. El freno natural es la osteoprotegerina, que lo secuestra [1].' },
    { error: 'Tratar antirresortivos y osteoanabólicos como intercambiables.', correccion: 'Unos frenan la pérdida y otros estimulan la formación, y los anabólicos tienen tiempo máximo de uso [2].' },
    { error: 'Dar por hecho que la vasopresina se fabrica en la hipófisis.', correccion: 'Se fabrica en el hipotálamo y la parte posterior de la hipófisis solo la guarda y la suelta [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Nombra las tres células del remodelado y lo que hace cada una.', respuesta: 'El osteocito vigila y avisa, el osteoclasto excava y el osteoblasto rellena el hueco.' },
    { objetivo: 2, pregunta: '¿Qué hace la osteoprotegerina y qué medicamento la imita?', respuesta: 'Secuestra el RANKL y apaga la orden de formar osteoclastos. El denosumab hace lo mismo.' },
    { objetivo: 2, pregunta: '¿De dónde sale la esclerostina y qué efecto tiene?', respuesta: 'Del osteocito. Frena la formación de hueso, y el romosozumab la bloquea.' },
    { objetivo: 3, pregunta: '¿Qué diferencia práctica hay entre un antirresortivo y un osteoanabólico?', respuesta: 'El antirresortivo frena la pérdida y se usa años. El anabólico construye y tiene tiempo máximo de uso.' },
    { objetivo: 4, pregunta: '¿Qué parte de la hipófisis guarda la vasopresina?', respuesta: 'La posterior, que no la fabrica: la recibe del hipotálamo, la guarda y la suelta.' },
  ],
  resumen: [
    'El hueso se remodela toda la vida: el osteocito avisa, el osteoclasto excava y el osteoblasto rellena.',
    'RANKL ordena formar osteoclastos y la osteoprotegerina lo secuestra. El denosumab copia ese freno natural.',
    'La esclerostina apaga la formación de hueso, y el romosozumab la bloquea.',
    'Los antirresortivos frenan la pérdida; los osteoanabólicos construyen y tienen tiempo máximo de uso.',
    'La hipófisis anterior fabrica hormona de crecimiento; la posterior guarda la vasopresina, que la desmopresina imita.',
  ],
  referencias: [kumar25, nogg25, atila26, drejer23, watanabe21, hasebe23, backeljauw22, lamy25],
  keywords: ['remodelado óseo', 'osteoclasto', 'osteoblasto', 'RANKL', 'osteoprotegerina', 'esclerostina', 'hipófisis', 'vasopresina', 'hormona de crecimiento'],
};
