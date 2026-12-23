/**
 * Unidad 4, clase 2. Vigilancia, quejas y sanciones: cómo actúa la autoridad.
 *
 * Fuentes leídas en esta tarea: Zetterqvist y otros, 2015, autorregulación
 * en el Reino Unido y Suecia, con su figura 1; Vilhelmsson y otros, 2016,
 * fallos por promoción fuera de indicación en el Reino Unido; Nguyen y otros,
 * 2013, cartas regulatorias de la FDA, con su figura 2; Resolución 1896 de
 * 2023, artículos 18, 29 a 33, 36, 38 a 43; Decreto 334 de 2022, artículo 9;
 * Ley 9 de 1979, artículos 576 y 577.
 *
 * Rendón, su laboratorio de Zipaquirá y el analgésico son ficticios.
 */
import { ZETTERQVIST, DEC334, RES1896, LEY9_MEDIDAS, LEY9_SANCIONES, VILHELMSSON, NGUYENFDA } from './fuentes.mjs';

export default {
  titulo: 'Vigilancia, quejas y sanciones: cómo actúa la autoridad',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase de la unidad 4 del Curso de Publicidad y Promoción Ética de Medicamentos. La publicidad de medicamentos ya no se aprueba antes: se vigila después. En esta clase vas a ver quién detecta las infracciones, qué puede ordenar la autoridad y cómo responder bien a un requerimiento.',
  },
  objetivo: 'Al terminar vas a poder describir cómo se vigila la publicidad y qué hacer ante un requerimiento de la autoridad.',
  gancho: {
    titulo: 'El correo del martes',
    texto: 'Rendón dirige cumplimiento en un laboratorio de Zipaquirá. El martes llega un requerimiento del Invima: la cuña de radio de un analgésico de venta libre dice que «elimina cualquier dolor» y no enuncia todas las leyendas. La misma pieza la repiten cuarenta droguerías en sus redes. El gerente pregunta si basta con bajarla de la emisora.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/sistemas-de-quejas-y-sanciones-en-reino-unido-y-suecia.webp', ancho: 784, alto: 895,
      credito: { fuente: 'Zetterqvist AV, Merlo J, Mulinari S. PLoS Med. 2015;12(2):e1001785, figura 1', url: 'https://doi.org/10.1371/journal.pmed.1001785', licencia: 'CC BY 4.0' },
      alt: 'Diagrama en inglés de cómo llegan las quejas sobre promoción de medicamentos a los organismos del Reino Unido y de Suecia, y qué sanciones pueden imponer en primera instancia y en apelación.',
      pie: 'Arriba, el Reino Unido; abajo, Suecia. Las quejas llegan de otras empresas, complainant company, o de fuentes externas como profesionales y autoridades. Debajo de cada organismo aparecen sus sanciones: económicas, economic, y no económicas, como publicar el fallo, publication, o exigir una rectificación, corrective statement [1].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/cartas-de-la-fda-por-promocion-de-medicamentos.webp', ancho: 600, alto: 391,
      credito: { fuente: 'Nguyen D, Seoane-Vazquez E, Rodriguez-Monguio R, et al. BMC Health Serv Res. 2013;13:27, figura 2', url: 'https://doi.org/10.1186/1472-6963-13-27', licencia: 'CC BY 2.0' },
      alt: 'Barras en inglés con el número de cartas regulatorias emitidas cada año entre 1997 y 2011 por la oficina de la FDA que vigila la promoción de medicamentos con fórmula, agrupadas por gobierno.',
      pie: 'Cada barra es un año. Arriba de cada grupo está el promedio anual por gobierno, administration: 122,3 cartas entre 1997 y 2000, 29,5 entre 2001 y 2008 y 41,7 entre 2009 y 2011 [7].',
    },
  ],
  activacion: [
    { pregunta: 'Si el Invima ya no aprueba la publicidad de venta libre antes de publicarla, ¿quién crees que detecta las piezas que incumplen?', respuesta: 'La autoridad en su control posterior, pero también competidores, profesionales, ciudadanos y otras autoridades.' },
  ],
  objetivos: [
    'Explicar cómo funciona el control posterior de la publicidad en Colombia.',
    'Identificar quién detecta las infracciones y qué tipo de infracciones se ven.',
    'Distinguir las órdenes, medidas de seguridad y sanciones que puede aplicar la autoridad.',
    'Planear la respuesta a un requerimiento de la autoridad.',
  ],
  conceptos: [
    { icono: 'Search', termino: 'Control posterior', definicion: 'Revisión que hace la autoridad después de publicada la pieza, en cualquier momento y con enfoque de riesgo [2,3].' },
    { icono: 'FileText', termino: 'Requerimiento', definicion: 'Comunicación de la autoridad que exige retirar, rectificar o explicar una pieza, con garantía del debido proceso [3].' },
    { icono: 'ShieldCheck', termino: 'Medida de seguridad', definicion: 'Acción preventiva y transitoria, de ejecución inmediata, como el decomiso o la suspensión de la venta [4].' },
    { icono: 'Scale', termino: 'Sanción', definicion: 'Castigo que se impone tras un proceso: amonestación, multa, decomiso, suspensión o cancelación del registro, o cierre [5].' },
  ],
  mapa: {
    centro: 'Vigilancia de la publicidad',
    ramas: [
      { titulo: 'Quién vigila', icono: 'Eye', nodos: ['Invima', 'Entidades territoriales', 'Otras autoridades'] },
      { titulo: 'Quién alerta', icono: 'Users', nodos: ['Competidores', 'Profesionales', 'Ciudadanos'] },
      { titulo: 'Qué ordena', icono: 'FileText', nodos: ['Retiro', 'Rectificación', 'Medidas de seguridad'] },
      { titulo: 'Cómo responder', icono: 'ClipboardCheck', nodos: ['Retirar en todo canal', 'Reunir soportes', 'Corregir la causa'] },
    ],
  },
  secciones: [
    {
      titulo: 'La autoridad llega después',
      parrafos: [
        'En Colombia, la publicidad de los medicamentos de venta libre se informa al Invima antes de publicarla, pero no se aprueba [3]. El Invima, en coordinación con las entidades territoriales de salud, la revisa en cualquier momento después de publicada [2].',
        'Esa revisión se hace con enfoque de riesgo: la autoridad no mira todo, sino lo que más puede afectar la salud [3]. Por eso, que una pieza lleve meses al aire no prueba que cumpla. Para ampliar su capacidad, el Invima puede hacer alianzas con otras entidades públicas o privadas [3]. Aun así, la inspección, vigilancia y control sigue en manos del Invima y de las entidades territoriales [3].',
        'Lo que el laboratorio envía al informar su publicidad queda como prueba. La norma dice que esas comunicaciones y sus anexos sirven para iniciar las acciones de vigilancia y control [3]. Un formulario con afirmaciones que no se pueden sostener es, desde el primer día, evidencia en contra.',
        'La vigencia también cuenta. Si cambia el registro sanitario de una forma que afecte la publicidad ya informada, esa publicidad pierde vigencia de inmediato [3].',
      ],
    },
    {
      titulo: 'De dónde salen las alertas',
      parrafos: [
        'La autoridad no vigila sola. La Resolución 1896 crea un grupo de participación ciudadana para recibir alertas y recomendaciones [3]. Pueden ser invitados la Superintendencia de Industria y Comercio, la industria, la academia y la sociedad civil [3]. El grupo se reúne cada semestre y puede recomendar acciones frente a casos que se repiten [3].',
        'Los propios titulares también alertan. Si una empresa ve que un tercero anuncia sus productos contra la norma, debe informarlo al Invima [3]. Y el Invima debe coordinarse con otras autoridades para frenar la publicidad engañosa [3].',
        'La experiencia del Reino Unido muestra quién se queja en la práctica. Entre 2003 y 2012 hubo 74 fallos por promoción fuera de las indicaciones aprobadas, contra 43 empresas [6]. Las empresas competidoras presentaron el 57 % de las quejas y los prescriptores solo el 22 % [6]. Diecinueve empresas fueron sancionadas más de una vez, y diez, tres veces o más [6]. La mitad de los fallos describía intentos de extender el uso a indicaciones no aprobadas [6].',
        'Casi todos esos casos trataban de material impreso dirigido a prescriptores [6]. Los autores explican que un sistema que depende de quejas externas detecta lo visible, como los anuncios [6]. Las campañas encubiertas suelen quedar ocultas para quien mira desde afuera [6]. En Estados Unidos, en cambio, las investigaciones del gobierno y los denunciantes internos revelaron campañas complejas [6]. Los autores proponen proteger a los denunciantes y piden a los prescriptores reportar más [6].',
      ],
    },
    {
      titulo: 'Qué puede ordenar la autoridad en Colombia',
      parrafos: [
        'Si en el control posterior una pieza incumple, el Invima ordena su retiro inmediato al titular o al tercero autorizado [3]. Si la pieza no fue informada o no cumple la norma, debe ordenar su suspensión inmediata [3].',
        'Quien publicó la pieza debe además rectificar ante el público, después de un requerimiento que garantice el debido proceso [3]. Los medios de comunicación con contrato también deben acatar las órdenes, incluido el retiro [3].',
        'Las medidas de seguridad de la Ley 9 son de ejecución inmediata, preventivas y transitorias [4]. Incluyen la clausura temporal, el decomiso y la suspensión temporal de la venta de productos [4]. Se aplican sin perjuicio de las sanciones [4]. Es decir, la autoridad no tiene que esperar el final del proceso para frenar un riesgo.',
        'Las sanciones llegan tras un proceso sancionatorio [3]. Según la gravedad, van desde la amonestación hasta multas sucesivas de hasta 10.000 salarios mínimos mensuales, la suspensión o cancelación del registro y el cierre [5]. Si el producto se considera de bajo riesgo, el proceso se abre solo cuando, además de la infracción, hay indicios de que el producto ya salió al mercado o se incumplió una medida de seguridad [5]. El Invima publica en su portal las medidas de seguridad que toma sobre promociones y publicidad [3].',
      ],
    },
    {
      titulo: 'Las sanciones en otros sistemas',
      parrafos: [
        'En el Reino Unido y en Suecia, la industria administra su propio sistema de quejas [1]. Cuando la queja viene de otra empresa, primero deben intentar resolverla entre ellas [1].',
        'Los organismos imponen sanciones económicas y publican sus fallos [1]. En apelación, el Reino Unido puede exigir además una rectificación, recuperar el material, auditar a la empresa o reprenderla en público [1]. En ambos países, lo que pagan las empresas sancionadas financia el propio sistema de autorregulación [1].',
        'En Suecia, la tarifa depende de la gravedad: cerca de 4500 euros por una falta simple y 15.800 por una grave [1]. Incumplir un compromiso previo de corregir puede costar hasta unos 52.500 euros [1]. En el Reino Unido, una empresa que acepta el fallo paga cerca de 3600 euros por cada asunto en infracción, y unos 13.200 si apela y pierde [1].',
        'Ese incumplimiento no es raro. Los autores analizaron 40 fallos por infracciones graves sobre antidiabéticos y medicamentos urológicos [1]. El 58 % incluía afirmaciones engañosas y el 23 %, no cumplir un compromiso dado tras un fallo anterior [1]. El 15 % incluía promoción de medicamentos con fórmula al público [1]. Para mejorar, los autores proponen revisar más piezas antes de publicarlas, vigilar de forma activa, subir las multas y dar más publicidad a los fallos [1].',
      ],
    },
    {
      titulo: 'La vigilancia cambia con el tiempo',
      parrafos: [
        'En Estados Unidos, la FDA avisa a las empresas con cartas regulatorias. Son su primera notificación oficial de que encontró una violación [7]. Buscan que la empresa corrija pronto, antes de medidas más severas [7]. Las cartas de advertencia señalan violaciones importantes; si la empresa no corrige a tiempo, pueden seguir acciones de cumplimiento forzoso [7].',
        'Entre 1997 y 2011, la FDA emitió 2467 cartas relacionadas con medicamentos [7]. La oficina que vigila la promoción de medicamentos con fórmula emitió 850, el 34,5 % del total [7]. Ninguna otra oficina de la agencia emitió tantas [7]. La mayoría de las cartas de las oficinas centrales tuvo que ver con mercadeo y publicidad [7].',
        'Su número cambió mucho. Esa oficina emitió en promedio 122,3 cartas al año entre 1997 y 2000, y 29,5 entre 2001 y 2008 [7]. Desde 2002, todos los borradores de cartas debían pasar por la revisión jurídica de la agencia, y eso redujo mucho las cartas por infracciones de menor gravedad [7].',
        'La lección para una empresa es simple. La intensidad de la vigilancia sube y baja, pero la norma no cambia. Cumplir solo cuando la autoridad parece activa es una apuesta con mal pronóstico.',
      ],
    },
    {
      titulo: 'Qué hacer ante un requerimiento',
      parrafos: [
        'Rendón responde al gerente: no basta con bajar la cuña de la emisora. El retiro debe llegar a todos los canales donde está la pieza, incluidas las droguerías que la replican y cualquier influenciador.',
        'Luego arma el expediente: la comunicación previa al Invima, el registro sanitario, el inserto y los soportes de cada afirmación. Con eso responde por escrito, dentro del plazo, y rectifica ante el público si se lo ordenan [3].',
        'El último paso es el más útil: buscar la causa. Rendón encuentra que la frase «elimina cualquier dolor» la añadió la emisora al grabar, sin revisión. Desde ahora, toda versión final vuelve a cumplimiento antes de salir al aire. Y cada contrato con emisoras y droguerías incluye la obligación de retirar la pieza apenas se lo pidan.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 3, titulo: 'Del hallazgo a la sanción en Colombia',
      alt: 'Esquema de cuatro pasos: control posterior, orden de retiro o suspensión, rectificación y medidas de seguridad, y proceso sancionatorio.',
      nodos: [
        { icono: 'Search', titulo: 'Control posterior', efecto: 'Hallazgo', texto: 'El Invima y las entidades territoriales revisan la pieza publicada [2].', tono: 'normal' },
        { icono: 'FileText', titulo: 'Retiro o suspensión', efecto: 'Orden inmediata', texto: 'La pieza que incumple sale del aire [3].', tono: 'alerta' },
        { icono: 'RefreshCw', titulo: 'Rectificación', efecto: 'Corrección pública', texto: 'Quien publicó corrige ante el público, con debido proceso [3].', tono: 'alerta' },
        { icono: 'Scale', titulo: 'Proceso sancionatorio', efecto: 'Sanción', texto: 'Amonestación, multa, decomiso, suspensión o cancelación del registro, o cierre [5].', tono: 'alerta' },
      ],
      resultado: 'Las medidas de seguridad pueden aplicarse en cualquier punto, sin esperar la sanción [4].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Sanciones de la autorregulación en el Reino Unido y en Suecia',
      alt: 'Tabla que compara quién decide, qué sanciones económicas y qué sanciones no económicas aplican el Reino Unido y Suecia.',
      columnas: ['Aspecto', 'Reino Unido', 'Suecia'],
      filas: [
        ['Quejas entre empresas', 'Primero diálogo entre ellas', 'Primero diálogo entre ellas'],
        ['Sanción económica', 'Cargo por cada asunto en infracción', 'Tarifa según gravedad: simple, común o grave'],
        ['Sanciones no económicas', 'Publicación; en apelación, rectificación, recuperar material, auditoría o reprimenda pública', 'Publicación y rectificación'],
        ['Incumplir un compromiso previo', 'La queja no exige diálogo previo entre empresas', 'Cargo de hasta unos 52.500 euros'],
      ],
      fuente: 'Zetterqvist y otros, 2015 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: 'Llegó un requerimiento: ¿qué hago?',
      alt: 'Flujo de tres preguntas para responder a un requerimiento de la autoridad sobre una pieza publicitaria.',
      preguntas: [
        {
          pregunta: '¿La pieza sigue al aire en algún canal propio o de terceros?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Retírala de inmediato en todos, incluidos droguerías e influenciadores [3].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
          ],
        },
        {
          pregunta: '¿Tienes el expediente completo: comunicación previa, registro y soportes?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Reúnelo antes de responder: lo enviado es prueba [3].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿La autoridad ordenó rectificar ante el público?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Rectifica por el mismo medio y documenta la causa [3].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Responde por escrito y corrige el proceso que falló.', tono: 'bien' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'info',
      titulo: 'Tu competidor también vigila',
      texto: 'En el Reino Unido, las empresas competidoras presentaron más de la mitad de las quejas por promoción fuera de indicación. Una pieza dudosa rara vez pasa inadvertida.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué significa que el Invima haga control posterior de la publicidad de venta libre?',
      opciones: [
        { texto: 'Que la revisa en cualquier momento después de publicada.', correcta: true, retro: 'Correcto [2,3].' },
        { texto: 'Que la aprueba antes de que salga al aire en cualquier medio.', correcta: false, retro: 'Eso era la aprobación previa, que ya no se exige.' },
        { texto: 'Que solo la revisa si un ciudadano presenta una queja formal.', correcta: false, retro: 'Puede revisarla en cualquier momento, con o sin queja.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'En el Reino Unido, ¿quién presentó la mayoría de las quejas por promoción fuera de indicación?',
      opciones: [
        { texto: 'Los médicos prescriptores.', correcta: false, retro: 'Presentaron el 22 %.' },
        { texto: 'Las empresas competidoras.', correcta: true, retro: 'Correcto: el 57 % [6].' },
        { texto: 'La autoridad sanitaria británica.', correcta: false, retro: 'No fue la fuente principal.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Cuál de estas es una medida de seguridad y no una sanción?',
      opciones: [
        { texto: 'La cancelación del registro sanitario.', correcta: false, retro: 'Es una sanción.' },
        { texto: 'La suspensión temporal de la venta del producto.', correcta: true, retro: 'Correcto: es preventiva y transitoria [4].' },
        { texto: 'Una multa sucesiva al titular del registro.', correcta: false, retro: 'Es una sanción.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa los asuntos regulatorios', texto: 'Los requerimientos se apoyan en la norma sanitaria. Pon a prueba lo que sabes con el examen de asuntos regulatorios.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
    { titulo: 'Revisa la ficha del acetaminofén', texto: 'Antes de aprobar una afirmación sobre un analgésico, compárala con su ficha. Revisa la del acetaminofén.', boton: 'Ver el acetaminofén', ruta: '/vademecum/acetaminofen' },
  ],
  ejemploResuelto: {
    titulo: 'Rendón responde al Invima',
    enunciado: 'El requerimiento señala la frase «elimina cualquier dolor» y la falta de leyendas en la cuña de radio del analgésico.',
    pasos: [
      { titulo: 'Retirar', accion: 'Retira la cuña de la emisora y pide a las droguerías que bajen sus réplicas.', porque: 'El Invima ordena el retiro inmediato de la pieza que incumple [3].' },
      { titulo: 'Reunir', accion: 'Junta la comunicación previa, el registro, el inserto y los soportes de cada afirmación.', porque: 'Lo enviado al Invima sirve como prueba en el proceso [3].' },
      { titulo: 'Rectificar', accion: 'Prepara la rectificación por el mismo medio, si se ordena.', porque: 'La norma exige rectificar ante el público tras el requerimiento [3].' },
      { titulo: 'Responder', accion: 'Responde por escrito explicando lo hecho y lo que cambiará.', porque: 'El proceso garantiza el debido proceso y puede terminar en sanción [3,5].' },
      { titulo: 'Prevenir', accion: 'Exige que toda versión final vuelva a cumplimiento.', porque: 'Incumplir un compromiso previo agrava la falta, como muestra la autorregulación sueca [1].' },
    ],
    conclusion: 'La respuesta no termina en bajar la pieza: termina cuando la causa está corregida.',
  },
  practica: {
    titulo: 'La queja del competidor',
    objetivo: [2, 3, 4],
    enunciado: 'Un competidor informa al Invima que tu laboratorio publicó en redes un antigripal de venta libre con la frase «cura la gripa en un día». Aún no ha llegado ningún requerimiento.',
    preguntas: [
      '¿Esperas el requerimiento o actúas ya?',
      '¿Qué puede ordenar el Invima si confirma el incumplimiento?',
      '¿Qué documentos preparas?',
    ],
    pistas: [
      'Piensa en qué pasa con una pieza que sigue al aire.',
      'Recuerda el retiro, la rectificación y las medidas de seguridad.',
      'Piensa en lo que se envió al informar la pieza.',
    ],
    solucion: [
      'Actúas ya: revisas la frase contra el registro y retiras la pieza si no se sostiene.',
      'El retiro inmediato, la rectificación, medidas de seguridad y, tras el proceso, sanciones [3,5].',
      'La comunicación previa, el registro sanitario, el inserto y los soportes de la afirmación [3].',
    ],
  },
  caso: {
    titulo: 'La segunda vez',
    objetivo: [3, 4],
    contexto: 'Hace un año, el laboratorio retiró una pieza por exagerar beneficios y prometió revisar todo. Hoy, la agencia lanza una variante con una frase parecida sin pasar por cumplimiento.',
    pregunta: '¿Qué hace Rendón?',
    opciones: [
      { texto: 'Detiene la variante y refuerza la revisión de las versiones finales.', correcta: true, retro: 'Correcto: repetir la falta agrava el caso [1].' },
      { texto: 'La deja salir, porque la frase es distinta a la anterior.', correcta: false, retro: 'La exageración sigue ahí.' },
      { texto: 'La deja salir y la retira solo si llega un requerimiento.', correcta: false, retro: 'Es apostar a que nadie la vea.' },
    ],
  },
  errores: [
    { error: 'Creer que una pieza al aire por meses ya fue aprobada.', correccion: 'El control posterior puede llegar en cualquier momento [2].' },
    { error: 'Bajar la pieza solo del canal principal.', correccion: 'El retiro debe alcanzar todas las réplicas, incluidas las de terceros [3].' },
    { error: 'Confundir medida de seguridad con sanción.', correccion: 'La medida es preventiva y transitoria; la sanción llega tras el proceso [4,5].' },
    { error: 'Pensar que solo la autoridad detecta las faltas.', correccion: 'En el Reino Unido, los competidores presentaron la mayoría de las quejas [6].' },
    { error: 'Cumplir solo cuando la vigilancia parece activa.', correccion: 'La intensidad de la vigilancia varía mucho con el tiempo [7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Con quién se coordina el Invima para el control posterior de la publicidad?', respuesta: 'Con las entidades territoriales de salud.' },
    { objetivo: 1, pregunta: '¿Qué valor tiene lo que el laboratorio envía al informar su publicidad?', respuesta: 'Sirve como prueba para iniciar las acciones de vigilancia y control.' },
    { objetivo: 2, pregunta: 'En 40 fallos graves del Reino Unido y Suecia, ¿qué proporción incluía no cumplir un compromiso previo?', respuesta: 'El 23 %.' },
    { objetivo: 3, pregunta: '¿Cuál es el tope de las multas sucesivas de la Ley 9?', respuesta: 'Hasta 10.000 salarios mínimos legales mensuales vigentes.' },
    { objetivo: 3, pregunta: '¿Dónde publica el Invima las medidas de seguridad sobre publicidad?', respuesta: 'En su portal web.' },
    { objetivo: 4, pregunta: '¿Qué tres pasos no pueden faltar al responder un requerimiento?', respuesta: 'Retirar la pieza en todos los canales, reunir el expediente y corregir la causa.' },
  ],
  resumen: [
    'La publicidad de venta libre se informa antes y se vigila después, en cualquier momento [2,3].',
    'Las alertas vienen de la autoridad, de ciudadanos, de otras autoridades y, sobre todo, de competidores [3,6].',
    'La autoridad puede ordenar retiro y rectificación, aplicar medidas de seguridad y, tras un proceso, sancionar [3,4,5].',
    'En otros sistemas, incumplir un compromiso de corregir se castiga más [1].',
    'Ante un requerimiento: retirar en todo canal, reunir el expediente, responder y corregir la causa.',
  ],
  referencias: [ZETTERQVIST, DEC334, RES1896, LEY9_MEDIDAS, LEY9_SANCIONES, VILHELMSSON, NGUYENFDA],
  keywords: ['vigilancia de la publicidad de medicamentos', 'control posterior Invima', 'sanciones Ley 9 de 1979', 'requerimiento del Invima', 'autorregulación de la industria', 'quejas por promoción'],
};
