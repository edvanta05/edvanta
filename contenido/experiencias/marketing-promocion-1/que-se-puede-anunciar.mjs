/**
 * Unidad 1, clase 3. Qué medicamentos se pueden anunciar al público en
 * Colombia.
 *
 * Fuentes leídas completas: Decreto 334 de 2022, artículos 10 a 13, y
 * Resolución 1896 de 2023, artículos 13 a 22 y 39, en la compilación jurídica
 * del INVIMA; criterios éticos de la OMS de 1988, en IRIS. Artículos leídos en
 * el texto completo de PMC: Francer y otros, 2014; Philipp y Seifert, 2025, de
 * donde salen los conteos de los 52 anuncios; Agudelo-González, 2024.
 *
 * Ríos, su empresa y los cuatro productos son ficticios.
 */
import { FRANCER, RES1896, DEC2200, DEC334, OMS1988, AGUDELO, PHILIPP } from './fuentes.mjs';

export default {
  titulo: 'Qué medicamentos se pueden anunciar al público en Colombia',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la clase que cierra la primera unidad del Curso de Publicidad y Promoción Ética de Medicamentos. Ya conoces por qué se regula la promoción y qué piden la OMS y los códigos. Hoy vas a resolver la pregunta práctica que llega primero a cualquier equipo: este producto, ¿se puede anunciar al público? Y si se puede, ¿cómo se hace sin salirse de la norma?',
  },
  objetivo: 'Al terminar vas a poder decidir si un producto se puede anunciar al público en Colombia, seguir el trámite ante el INVIMA y revisar la pieza contra la norma.',
  gancho: {
    titulo: 'Un comercial para cuatro productos',
    texto: 'Ríos acaba de llegar a una empresa en Bucaramanga. Para el próximo trimestre tiene cuatro lanzamientos: un antiácido de venta libre, un jarabe a base de plantas de uso tradicional, un inhalador para el asma que se vende con fórmula y una crema que prepara una farmacia aliada para cada paciente. El director comercial quiere un solo comercial de televisión para los cuatro. «Si pagamos el espacio, ¿quién nos lo va a prohibir?», pregunta.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/estudio-en-linea.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer joven con uniforme azul toma notas en un cuaderno junto a libros, marcadores, una tableta y un modelo de moléculas.',
      pie: 'Antes de diseñar un anuncio hay que leer el registro sanitario del producto. De ahí sale casi todo lo que verás en esta clase.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/anuncio-de-unguento-para-el-resfriado-1945.webp', ancho: 750, alto: 1283,
      credito: { fuente: 'Agudelo-González ÁL. Hist Cienc Saude Manguinhos. 2024;31:e2024011, figura 4', url: 'https://doi.org/10.1590/S0104-59702024000100011', licencia: 'CC BY 4.0' },
      alt: 'Anuncio de prensa de 1945 con tres dibujos de un niño resfriado, flechas hacia cada síntoma y una madre que le frota el pecho, bajo el título alivie todos estos tormentos del resfriado.',
      pie: 'Anuncio de un ungüento mentolado publicado en la prensa colombiana en marzo de 1945. Promete aliviar «TODOS estos tormentos del resfriado» con «este solo tratamiento simple» [6]. No trae ninguna de las leyendas que hoy son obligatorias.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/calidad-de-la-explicacion-en-anuncios-de-television.webp', ancho: 750, alto: 402,
      credito: { fuente: 'Philipp M, Seifert R. Naunyn Schmiedebergs Arch Pharmacol. 2024;398(5):5287–301, figura 6', url: 'https://doi.org/10.1007/s00210-024-03604-8', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de cinco barras grises con el número de anuncios de televisión en cada nivel de calidad de la explicación del efecto, desde ninguna hasta detallada y visual.',
      pie: 'Calidad con que 52 anuncios de la televisión alemana explicaban cómo actúa el producto. La barra más alta, a la izquierda, son 31 anuncios que no lo explicaban en absoluto. Solo uno lo explicó en detalle y con imágenes [7].',
    },
  ],
  activacion: [
    { pregunta: '¿Has visto alguna vez en Colombia un comercial de un inhalador para el asma o de un antibiótico?', respuesta: 'No deberías. Los medicamentos con fórmula no se pueden anunciar en medios masivos ni en redes sociales.' },
    { pregunta: 'Si un comercial de venta libre trae todas las leyendas obligatorias, ¿ya informa bien?', respuesta: 'No necesariamente. Las leyendas son el mínimo legal. Un anuncio puede cumplirlas y aun así explicar muy poco del producto.' },
  ],
  objetivos: [
    'Clasificar qué productos se pueden anunciar al público, cuáles solo a prescriptores y cuáles no admiten publicidad.',
    'Describir el trámite de un anuncio de venta libre ante el INVIMA y sus excepciones.',
    'Revisar una pieza de venta libre contra los requisitos y prohibiciones de la norma.',
    'Diferenciar la información no publicitaria de la publicidad de un medicamento con fórmula.',
  ],
  conceptos: [
    { icono: 'Globe', termino: 'Publicidad directa al consumidor', definicion: 'Anuncios de medicamentos con fórmula dirigidos al público. Están prohibidos en la mayoría de países que regulan estos medicamentos [1].' },
    { icono: 'FileCheck', termino: 'Aviso previo', definicion: 'Comunicación que el titular o un tercero hace al INVIMA antes de difundir un anuncio de venta libre. No es una aprobación [2].' },
    { icono: 'Leaf', termino: 'Producto fitoterapéutico', definicion: 'Producto a base de plantas medicinales con registro sanitario. Si es de venta libre se anuncia con leyendas propias, como la de uso tradicional [2].' },
    { icono: 'FlaskConical', termino: 'Preparación magistral', definicion: 'Preparado para atender la fórmula de un paciente individual, de dispensación inmediata [3]. No puede tener publicidad de ningún tipo [2].' },
    { icono: 'BookOpen', termino: 'Campaña educativa', definicion: 'Estrategia de educación sanitaria que no puede promocionar un producto ni crear una necesidad de consumo [2].' },
  ],
  mapa: {
    centro: 'Qué se puede anunciar al público',
    ramas: [
      { titulo: 'Sí, con requisitos', icono: 'CheckCircle2', nodos: ['Venta libre', 'Fitoterapéuticos de venta libre', 'Homeopáticos de venta libre'] },
      { titulo: 'Solo a prescriptores', icono: 'Lock', nodos: ['Medicamentos con fórmula', 'Publicaciones restringidas', 'Nunca en redes'] },
      { titulo: 'Nunca', icono: 'XCircle', nodos: ['Vitales no disponibles', 'Preparaciones magistrales'] },
      { titulo: 'El trámite', icono: 'Route', nodos: ['Aviso previo al INVIMA', 'Número de identificación', 'Control posterior'] },
      { titulo: 'Para el paciente', icono: 'Users', nodos: ['Información no publicitaria', 'Programas de apoyo', 'Campañas sin marca'] },
    ],
  },
  secciones: [
    {
      titulo: 'La primera pregunta: qué producto es',
      parrafos: [
        'La respuesta al director comercial está en el registro sanitario de cada producto. Los medicamentos de venta libre se pueden anunciar en cualquier medio masivo. Eso incluye los de síntesis química, los biológicos, los homeopáticos y los fitoterapéuticos que tengan esa condición [2,4].',
        'Los que se venden con fórmula siguen otra regla. Su publicidad solo puede ir en publicaciones de distribución restringida, dirigidas a profesionales de la medicina y la odontología [4]. Se prohíbe en medios masivos, plataformas digitales, mensajería instantánea y redes sociales [4]. La regla cubre por igual a los biológicos, los homeopáticos, los fitoterapéuticos y los gases medicinales con fórmula.',
        'Y hay productos que no admiten publicidad alguna, ni siquiera a médicos. Son los medicamentos vitales no disponibles y las preparaciones magistrales [2]. La crema que prepara la farmacia aliada de Ríos está en este grupo.',
      ],
    },
    {
      titulo: 'Colombia frente a otros países',
      parrafos: [
        'La regla colombiana sigue la línea que trazó la OMS. Para la OMS, la publicidad al público debe servir para decidir con racionalidad sobre medicamentos que se pueden comprar sin fórmula [5]. En general no debería permitirse para medicamentos con fórmula ni para enfermedades graves que solo un profesional puede tratar [5].',
        'La OMS añade dos límites más. Los estupefacientes y psicotrópicos controlados no se deben anunciar al público, para combatir la adicción. Y los anuncios de medicamentos no deben dirigirse a los niños [5].',
        'La mayoría de países que regulan los medicamentos con fórmula prohíben anunciarlos al público. Las grandes excepciones son Estados Unidos y Nueva Zelanda [1]. El código internacional de la industria no toma partido, porque no puede pasar por encima de las leyes nacionales [1]. En Estados Unidos, la asociación de la industria adoptó normas voluntarias para esos anuncios, sobre cómo comunicar los riesgos y cuándo emitirlos [1]. En los demás países, los códigos nacionales suelen detallar qué comunicaciones no promocionales se pueden dirigir a los pacientes [1]. Colombia está con la mayoría.',
      ],
    },
    {
      titulo: 'El trámite de un anuncio de venta libre',
      parrafos: [
        'Un anuncio de venta libre no necesita aprobación del INVIMA, pero sí un aviso. El titular, o el tercero que haga la publicidad, debe informarlo antes por el formato y el canal que el INVIMA defina [2]. El material que se notifica recibe un número de identificación, que debe aparecer en la pieza [2].',
        'Después llega el control posterior, basado en el riesgo. Si el INVIMA encuentra que la pieza difundida viola la norma, ordena su retiro inmediato. Además puede aplicar medidas de seguridad y abrir un proceso sancionatorio [2]. Ese control lo hace en coordinación con las entidades territoriales de salud [2].',
        'Hay excepciones al aviso previo. No se informan los recordatorios de marca que no van pegados al producto, las menciones que solo dicen la marca, ni los catálogos de venta que muestran la foto del empaque, el registro y el precio sin aludir a indicaciones [2]. Un comercializador puede replicar un anuncio que el titular ya informó sin volver a comunicarlo [2].',
        'El aviso no es para siempre. La publicidad comunicada rige por el plazo que defina quien la informa. Pero si cambia algo del registro sanitario que la afecte, pierde vigencia de inmediato y hay que comunicar una nueva [2].',
      ],
    },
    {
      titulo: 'Qué puede decir el anuncio y qué no',
      parrafos: [
        'La pieza debe ajustarse a la categoría de producto aprobada en el registro y mostrarla de forma clara [2]. Tiene que prescindir de términos técnicos que no sean de uso común. No puede contraponerse al fomento de hábitos saludables. Y no puede inducir a error, ni por lo que afirma ni por lo que omite [2].',
        'Tampoco puede usar imágenes o símbolos que confundan sobre el origen, los resultados o los beneficios del producto. Ni elementos sensoriales que atraigan a los menores hacia el consumo. Ni exaltar un género de modo engañoso o con elementos discriminatorios [2].',
        'Las leyendas deben ser visibles, legibles, con buen contraste, fijas y proporcionales al tamaño de la pieza [2]. En un fitoterapéutico cambian un poco. Hay que identificar el tipo de producto, por ejemplo de uso tradicional, y pedir que se lea en la etiqueta su uso tradicional, contraindicaciones y advertencias [2].',
        'La norma además prohíbe anunciar en medios masivos lo que esté por fuera del registro, exagerar las bondades y crear falsas expectativas sobre la verdadera naturaleza del producto [2]. El anuncio de 1945 de esta sección prometía aliviar todos los tormentos del resfriado con un solo tratamiento [6]. Hoy esa promesa tendría que ajustarse a las indicaciones aprobadas y llevar las leyendas.',
      ],
    },
    {
      titulo: 'Permitido no significa informativo',
      parrafos: [
        'Un estudio analizó 52 anuncios de medicamentos, suplementos y productos médicos emitidos en la televisión alemana [7]. Los comparó con la información que la ley alemana exige.',
        'Los resultados son una advertencia para cualquier país. De la información obligatoria, los anuncios solo traían de forma constante el nombre del producto. Ninguno mencionó los efectos adversos [7]. En 31 de los 52 anuncios no había ninguna referencia a cómo actúa el producto. Solo uno lo explicaba en detalle y con imágenes [7]. El problema no estaba solo en la pantalla. Al revisar los insertos de esos mismos productos, solo el 44 % explicaba el efecto y el 62 % listaba los efectos adversos [7].',
        '¿Y en qué se iba el tiempo? En lo que los autores llaman la historia de fondo: diálogos, paisajes, escenas creativas sin valor informativo [7]. En muchos anuncios ocupaba más de la mitad del tiempo, y en algunos, más de tres cuartas partes [7].',
        'La lección para Colombia es directa. Las leyendas son el piso legal. Un anuncio de venta libre bien hecho, además, explica para qué sirve el producto y cuándo no conviene usarlo.',
      ],
    },
    {
      titulo: 'Lo que sí puede llegar al paciente de un medicamento con fórmula',
      parrafos: [
        'Que un medicamento con fórmula no se anuncie no significa silencio. El titular puede dar información no publicitaria en su sitio web oficial con dominio com.co, que debe notificar antes al INVIMA [4]. Esa información trata sobre la importancia de la prescripción, el seguimiento médico, la adherencia y el uso seguro [4].',
        'La norma reconoce dos tipos: los programas de apoyo a pacientes, que hacen los prestadores de salud con el titular, y las campañas educativas para pacientes, cuidadores y profesionales [2]. Sus fines son fomentar el uso racional, mejorar la adherencia, informar con evidencia y dar pautas de almacenamiento, administración y disposición final [2].',
        'El límite es estricto. En la información no publicitaria no puede haber mensajes promocionales de ningún tipo [2]. Si el producto es de venta libre, esa información no puede mencionar ninguna marca ni elementos comerciales que induzcan la demanda [2]. Y también se vigila. Si el INVIMA encuentra información que no se ajusta, exige corregirla de inmediato. El titular tiene cinco días calendario para enviar el soporte del cambio [2].',
        'Ahora Ríos tiene su respuesta. El antiácido y el jarabe pueden ir a televisión, cada uno con sus leyendas y su aviso previo. El inhalador no. Para él quedan las publicaciones para médicos y un programa de apoyo sin mensajes de venta. La crema magistral no puede anunciarse de ninguna forma.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Qué se puede anunciar y dónde',
      alt: 'Tabla que muestra, según el tipo de producto, si se puede anunciar al público, solo a profesionales o de ninguna forma.',
      columnas: ['Producto', 'Dónde puede anunciarse', 'Requisito clave'],
      filas: [
        ['Medicamento de venta libre', 'Cualquier medio masivo', 'Aviso previo al INVIMA y leyendas'],
        ['Fitoterapéutico u homeopático de venta libre', 'Cualquier medio masivo', 'Aviso previo y leyendas propias'],
        ['Medicamento con fórmula', 'Solo publicaciones para médicos y odontólogos', 'Información completa y bibliografía'],
        ['Vital no disponible', 'En ningún medio', 'No admite publicidad'],
        ['Preparación magistral', 'En ningún medio', 'No admite publicidad'],
      ],
      fuente: 'Decreto 334 de 2022 y Resolución 1896 de 2023 [2,4].',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: 'Antes de pautar un anuncio de venta libre',
      alt: 'Flujo de dos preguntas para decidir si un anuncio de venta libre se informa al INVIMA y si sigue vigente.',
      preguntas: [
        {
          pregunta: '¿La pieza es solo una mención de marca, un recordatorio no pegado al producto o un catálogo con la foto del empaque?',
          respuestas: [
            { cuando: 'Sí', hacer: 'No requiere aviso previo, pero sí cumplir la norma.', tono: 'normal' },
            { cuando: 'No', hacer: 'Informar antes al INVIMA e incluir en la pieza el número de identificación.', tono: 'alerta', sigue: true },
          ],
        },
        {
          pregunta: '¿Cambió algo del registro sanitario que afecte la pieza?',
          respuestas: [
            { cuando: 'Sí', hacer: 'La pieza pierde vigencia de inmediato. Hay que comunicar una nueva.', tono: 'alto' },
            { cuando: 'No', hacer: 'Sigue vigente por el plazo informado, sujeta al control posterior.', tono: 'bien' },
          ],
        },
      ],
      fuente: 'Resolución 1896 de 2023, artículos 15, 18 y 39 [2].',
    },
    {
      tipo: 'esquema', despuesDe: 4, titulo: 'Lo que no puede faltar en un anuncio de venta libre',
      alt: 'Esquema con cinco elementos de un anuncio de venta libre que cumple la norma colombiana.',
      nodos: [
        { icono: 'Tag', titulo: 'Categoría del producto', efecto: 'Clara y visible', texto: 'La aprobada en el registro sanitario [2].', tono: 'normal' },
        { icono: 'FileText', titulo: 'Indicación aprobada', efecto: 'En castellano claro', texto: 'Sin términos técnicos que no sean de uso común [2].', tono: 'normal' },
        { icono: 'AlertTriangle', titulo: 'Leyendas', efecto: 'Fijas y legibles', texto: 'Proporcionales a la pieza y con buen contraste [2].', tono: 'alerta' },
        { icono: 'BadgeCheck', titulo: 'Número del INVIMA', efecto: 'Para el control posterior', texto: 'El que se asigna al material notificado [2].', tono: 'normal' },
        { icono: 'ShieldCheck', titulo: 'Sin engaño', efecto: 'Ni por afirmar ni por omitir', texto: 'Sin exagerar ni crear falsas expectativas [2].', tono: 'bien' },
      ],
      resultado: 'Una pieza que se puede defender ante el INVIMA y ante el consumidor.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta',
      titulo: 'La información no publicitaria no vende',
      texto: 'Un programa de apoyo o una campaña educativa que incluya mensajes promocionales deja de ser información no publicitaria y se vuelve publicidad prohibida [2].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Cuál de estos productos no puede tener publicidad de ningún tipo?',
      opciones: [
        { texto: 'Una preparación magistral que elabora una farmacia.', correcta: true, retro: 'Correcto. Las preparaciones magistrales no admiten publicidad alguna.' },
        { texto: 'Un antiácido de venta libre con registro sanitario.', correcta: false, retro: 'Ese sí puede anunciarse al público, con aviso previo y leyendas.' },
        { texto: 'Un jarabe fitoterapéutico de uso tradicional de venta libre.', correcta: false, retro: 'También puede anunciarse, con sus leyendas de fitoterapéutico.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una cadena de droguerías quiere replicar en su web un anuncio que el laboratorio ya informó al INVIMA. ¿Debe informarlo de nuevo?',
      opciones: [
        { texto: 'No, puede replicarlo sin volver a comunicarlo.', correcta: true, retro: 'Correcto. La norma permite a los comercializadores replicar la publicidad ya comunicada por el titular.' },
        { texto: 'Sí, cada comercializador debe hacer su propio aviso.', correcta: false, retro: 'No hace falta cuando replica una pieza ya informada por el titular.' },
        { texto: 'Sí, y además debe esperar la aprobación del INVIMA.', correcta: false, retro: 'La publicidad de venta libre no requiere aprobación previa.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'En el estudio de anuncios de la televisión alemana, ¿qué información obligatoria aparecía de forma constante?',
      opciones: [
        { texto: 'Solo el nombre del producto anunciado.', correcta: true, retro: 'Exacto. Ningún anuncio mencionó los efectos adversos.' },
        { texto: 'Los efectos adversos más frecuentes.', correcta: false, retro: 'Ninguno de los 52 anuncios los mencionó.' },
        { texto: 'El principio activo y la indicación.', correcta: false, retro: 'Solo el nombre del producto aparecía siempre.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 1, titulo: 'Mira por qué un inhalador necesita un profesional', texto: 'Repasa el caso de asma y fíjate en todo lo que se decide en la consulta. Ahí está la razón de que esos medicamentos no se anuncien al público.', boton: 'Ir al caso de asma', ruta: '/casos-clinicos/asma' },
    { titulo: 'Lee la ficha de un producto de venta libre', texto: 'Abre la ficha de la loperamida y piensa qué indicación aprobada podría anunciarse y qué advertencia no debería faltar.', boton: 'Ver loperamida', ruta: '/vademecum/loperamida' },
  ],
  ejemploResuelto: {
    titulo: 'El plan de Ríos, producto por producto',
    enunciado: 'Ríos debe responder al director comercial con un plan para el antiácido, el jarabe de plantas, el inhalador y la crema magistral.',
    pasos: [
      { titulo: 'El antiácido', accion: 'Comercial de televisión con la indicación aprobada, las cinco leyendas de medicamento, aviso previo al INVIMA y el número de identificación en pantalla.', porque: 'La venta libre se puede anunciar en cualquier medio masivo con esos requisitos [2].' },
      { titulo: 'El jarabe de plantas', accion: 'Pieza propia, que lo identifique como producto fitoterapéutico de uso tradicional y lleve sus leyendas, sin sugerir que es inocuo por venir de plantas.', porque: 'Los fitoterapéuticos tienen leyendas propias y no pueden atribuir su inocuidad a las plantas [2].' },
      { titulo: 'El inhalador', accion: 'Nada en televisión ni en redes. Material completo y con bibliografía para médicos en publicaciones restringidas.', porque: 'La publicidad de medicamentos con fórmula solo va a profesionales de la medicina y la odontología [4].' },
      { titulo: 'La crema magistral', accion: 'Ninguna publicidad, ni al público ni a los médicos.', porque: 'Las preparaciones magistrales no pueden ser objeto de publicidad alguna [2].' },
    ],
    conclusion: 'Un comercial único no sirve. Cada producto tiene su propio camino según su registro, y uno de ellos no tiene camino.',
  },
  practica: {
    titulo: 'La cuña de radio del jarabe',
    objetivo: [2, 3],
    enunciado: 'La agencia entrega una cuña de radio de veinte segundos para el jarabe fitoterapéutico de uso tradicional. Dice: «Natural, sin químicos, el que usaba la abuela. Si no lo tomas, la tos te va a tumbar». Las leyendas se leen al final, muy rápido.',
    preguntas: [
      '¿Qué frases incumplen la norma?',
      '¿Qué falla en las leyendas?',
      '¿Qué trámite falta antes de emitirla?',
    ],
    pistas: [
      'Revisa qué dice la norma sobre el origen vegetal y sobre el miedo.',
      'Recuerda cómo deben decirse las leyendas en la radio.',
      'Un anuncio de venta libre se informa antes de difundirse.',
    ],
    solucion: [
      '«Natural, sin químicos» sugiere que su valor o inocuidad viene de ser a base de plantas, y «la tos te va a tumbar» genera miedo si no se usa [2].',
      'En la radio se deben decir todas las leyendas de forma clara y pausada, sin aceleración [2].',
      'Informarla antes al INVIMA por el canal definido y dejar el número de identificación que se asigne [2].',
    ],
  },
  caso: {
    titulo: 'El inhalador en redes',
    objetivo: [1, 4],
    contexto: 'Un mes después, el director comercial propone otra idea para el inhalador: una serie en Instagram donde una neumóloga cuenta por qué lo recomienda. Ríos tiene que responder.',
    pregunta: '¿Qué le propone Ríos?',
    opciones: [
      { texto: 'Hacer la serie, porque la neumóloga habla como experta y no como vendedora.', correcta: false, retro: 'Es publicidad de un medicamento con fórmula en redes sociales, prohibida. Y usa el testimonio de una profesional.' },
      { texto: 'Un programa de apoyo con un prestador sobre adherencia y técnica de uso, sin venta.', correcta: true, retro: 'Correcto. Es información no publicitaria permitida, que ayuda al paciente sin promocionar el producto.' },
      { texto: 'Hacer la serie sin decir la marca, solo mostrando el empaque del producto.', correcta: false, retro: 'Mostrar el empaque sigue promoviendo el producto. Sigue siendo publicidad prohibida.' },
    ],
  },
  errores: [
    { error: 'Creer que pagar el espacio permite anunciar cualquier producto.', correccion: 'Los medicamentos con fórmula no van a medios masivos, y los magistrales y vitales no disponibles no admiten publicidad [2,4].' },
    { error: 'Publicar sin informar al INVIMA porque ya no hay aprobación previa.', correccion: 'El aviso previo sigue siendo obligatorio, y la pieza debe llevar su número de identificación [2].' },
    { error: 'Seguir usando una pieza después de un cambio en el registro sanitario.', correccion: 'Si el cambio la afecta, pierde vigencia de inmediato y hay que comunicar una nueva [2].' },
    { error: 'Mencionar la marca en una campaña educativa de un producto de venta libre.', correccion: 'En la información no publicitaria de venta libre está restringida la mención de cualquier marca [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué productos no pueden tener publicidad de ningún tipo en Colombia?', respuesta: 'Los medicamentos vitales no disponibles y las preparaciones magistrales.' },
    { objetivo: 1, pregunta: '¿Qué países son las grandes excepciones que permiten anunciar al público medicamentos con fórmula?', respuesta: 'Estados Unidos y Nueva Zelanda.' },
    { objetivo: 2, pregunta: '¿Qué debe hacerse antes de difundir un anuncio de venta libre?', respuesta: 'Informarlo al INVIMA por el canal definido e incluir en la pieza el número de identificación asignado.' },
    { objetivo: 2, pregunta: 'Nombra una excepción al aviso previo.', respuesta: 'Las menciones que solo dicen la marca, los recordatorios no pegados al producto o los catálogos con la foto del empaque, registro y precio.' },
    { objetivo: 3, pregunta: '¿Qué hallazgo sobre efectos adversos dejó el estudio de la televisión alemana?', respuesta: 'Que ninguno de los 52 anuncios los mencionó.' },
    { objetivo: 4, pregunta: '¿Qué dos tipos de información no publicitaria reconoce la norma?', respuesta: 'Los programas de apoyo a pacientes y las campañas educativas.' },
  ],
  resumen: [
    'Solo los productos de venta libre se anuncian al público; los de fórmula van a prescriptores, y los magistrales no se anuncian [2,4].',
    'El anuncio de venta libre se informa antes al INVIMA, lleva su número y queda sujeto a control posterior [2].',
    'Cumplir las leyendas es el mínimo: muchos anuncios explican poco y callan los efectos adversos [7].',
    'Al paciente de un medicamento con fórmula le llega información no publicitaria, sin mensajes de venta [2].',
  ],
  referencias: [FRANCER, RES1896, DEC2200, DEC334, OMS1988, AGUDELO, PHILIPP],
  keywords: ['publicidad de medicamentos de venta libre', 'publicidad directa al consumidor', 'aviso previo INVIMA', 'productos fitoterapéuticos', 'información no publicitaria', 'Decreto 334 de 2022'],
};
