/**
 * Unidad 4, clase 1. Redes sociales, influenciadores y publicidad digital de
 * medicamentos.
 *
 * Fuentes leídas en esta tarea: Amoozegar y otros, 2025, entrevistas sobre la
 * información de riesgo en páginas de medicamentos en Facebook e Instagram,
 * con su figura 1; Yeung y otros, 2025, videos de YouTube sobre semaglutida,
 * con su figura 3; Bloom y otros, 2025, publicaciones de Instagram sobre
 * medicamentos GLP-1; DeAndrea y Vendemia, 2016, experimento sobre
 * declaración de vínculos y control de comentarios; Resolución 1896 de 2023,
 * artículos 3, 10, 13, 15, 16, 17, 18 y 20; Decreto 334 de 2022; Resolución
 * 2024015321 de 2024 del Invima, artículos 3 y 6; Ley 1581 de 2012.
 *
 * Cuéllar, su laboratorio de Soacha y los productos son ficticios.
 */
import { AMOOZEGAR, RES1896, DEC334, BLOOM, YEUNG, DEANDREA, RES15321, LEY1581 } from './fuentes.mjs';

export default {
  titulo: 'Redes sociales, influenciadores y publicidad digital de medicamentos',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la primera clase de la unidad 4 del Curso de Publicidad y Promoción Ética de Medicamentos. Las redes sociales premian lo rápido y lo emotivo, y la norma pide lo contrario: claridad, equilibrio y advertencias legibles. En esta clase vas a evaluar el riesgo regulatorio de una publicación o de un acuerdo con un influenciador antes de que salga.',
  },
  objetivo: 'Al terminar vas a poder evaluar el riesgo regulatorio de una publicación en redes sociales o de un acuerdo con un influenciador.',
  gancho: {
    titulo: 'Tres propuestas en una semana',
    texto: 'Cuéllar coordina asuntos regulatorios en un laboratorio de Soacha. El lunes, mercadeo le envía tres propuestas: un video de quince segundos con una creadora de contenido sobre un antiácido de venta libre, una publicación en el Instagram de la empresa sobre un medicamento con fórmula para la obesidad y un plan para responder comentarios. Todo debe salir el viernes.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/ubicacion-de-la-informacion-de-riesgo-en-facebook.webp', ancho: 800, alto: 450,
      credito: { fuente: 'Amoozegar JB, Williams P, Giombi KC, et al. J Med Internet Res. 2025;27:e67361, figura 1', url: 'https://doi.org/10.2196/67361', licencia: 'CC BY 4.0' },
      alt: 'Maqueta en inglés de una página de un medicamento en Facebook con cuatro recuadros rojos que señalan dónde suele ubicarse la información de seguridad.',
      pie: 'Los recuadros rojos marcan cuatro lugares: la pestaña de información, About page; el enlace a la página web externa, external website; la sección de información de seguridad, safety information; y un video con texto que se desplaza, scrolling video. El texto en latín es de relleno: los autores ocultaron los productos reales [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/riesgos-de-la-semaglutida-en-videos-de-youtube.webp', ancho: 800, alto: 351,
      credito: { fuente: 'Yeung AWK, Hammerle FP, Behrens S, et al. JMIR Infodemiology. 2025;5:e59767, figura 3', url: 'https://doi.org/10.2196/59767', licencia: 'CC BY 4.0' },
      alt: 'Barras horizontales en inglés con el porcentaje de videos largos y cortos de YouTube sobre semaglutida que mencionan cada riesgo o precaución.',
      pie: 'Las barras azules son videos largos, full-length videos; las rojas, videos cortos de un minuto o menos, shorts. Los efectos adversos graves, serious side effects, aparecen en el 39,6 % de los largos y en el 5,4 % de los cortos [5].',
    },
  ],
  activacion: [
    { pregunta: '¿Un medicamento que solo se vende con fórmula médica puede anunciarse en la cuenta de Instagram de su laboratorio?', respuesta: 'No como publicidad abierta al público: su publicidad se dirige solo a quienes pueden prescribirlo, por canales de acceso restringido.' },
  ],
  objetivos: [
    'Determinar qué se puede publicar en redes según la condición de venta del producto y el canal.',
    'Evaluar si la información de riesgo y las leyendas de una publicación se pueden ver y leer.',
    'Identificar los riesgos de un acuerdo con un influenciador y de la gestión de comentarios.',
    'Aplicar una matriz de riesgo a una publicación antes de difundirla.',
  ],
  conceptos: [
    { icono: 'Globe', termino: 'Publicidad digital', definicion: 'Comunicación en medios digitales que busca promover, de forma directa o indirecta, la venta de un medicamento [2].' },
    { icono: 'BadgeCheck', termino: 'Canal oficial', definicion: 'Cuenta del titular, el fabricante, el importador, la droguería o la cadena por la que la norma admite publicidad de venta libre en redes [2].' },
    { icono: 'Eye', termino: 'Leyenda fija', definicion: 'Advertencia visible, legible y en contraste que no desaparece ni se desplaza en la pieza digital [2].' },
    { icono: 'AlertTriangle', termino: 'Riesgo regulatorio', definicion: 'Probabilidad de que una pieza incumpla la norma y de que la autoridad ordene retirarla o sancione.' },
  ],
  mapa: {
    centro: 'Riesgo de una publicación',
    ramas: [
      { titulo: 'Producto', icono: 'Pill', nodos: ['Con fórmula', 'Venta libre', 'Registro sanitario'] },
      { titulo: 'Canal', icono: 'Globe', nodos: ['Cuenta oficial', 'Cuenta personal', 'Acceso restringido'] },
      { titulo: 'Contenido', icono: 'Eye', nodos: ['Leyendas fijas', 'Formato corto', 'Usos aprobados'] },
      { titulo: 'Conversación', icono: 'Users', nodos: ['Influenciador', 'Comentarios', 'Farmacovigilancia'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero, la condición de venta',
      parrafos: [
        'La primera pregunta no es creativa sino regulatoria: ¿el producto se vende con fórmula o es de venta libre? La respuesta está en el registro sanitario y cambia todo lo demás.',
        'La publicidad de un medicamento con fórmula solo puede ir en publicaciones de acceso restringido a quienes pueden prescribirlo [2]. En lo digital, la norma admite el correo o el mensaje individual y las plataformas que identifican al profesional con clave y validación [2]. Una cuenta abierta de Instagram no es ninguna de esas. Incluso en esos canales, la pieza debe incluir indicaciones, contraindicaciones, efectos colaterales y advertencias, y citar la bibliografía [2].',
        'El laboratorio sí puede dar información no publicitaria a pacientes y cuidadores, por ejemplo sobre adherencia o uso seguro [2]. Pero esa información no puede llevar mensajes promocionales [2]. Y una campaña educativa nunca puede orientarse a crear una necesidad de consumo [2].',
        'La segunda propuesta de Cuéllar, la publicación sobre el medicamento para la obesidad, falla aquí. No importa lo cuidado del diseño: el canal no corresponde a la condición de venta.',
      ],
    },
    {
      titulo: 'Cuando un medicamento con fórmula se vuelve tendencia',
      parrafos: [
        'Un estudio revisó las publicaciones más destacadas de Instagram sobre los medicamentos GLP-1, usados para la diabetes tipo 2 y la obesidad [4]. Durante siete días de julio de 2023 recogió las diez publicaciones principales de once etiquetas, como #Ozempic [4].',
        'Tras depurar, quedaron 239 publicaciones [4]. Cerca de una cuarta parte, el 23 %, ofrecía servicios para conseguir estos medicamentos [4]. Las publicaciones mostraban más acceso fuera de los servicios de salud tradicionales, como centros de estética, que dentro de ellos: 16,3 % frente a 5 % [4].',
        'Más de la mitad de las publicaciones, el 54 %, venía de personas que usaban estos medicamentos [4]. En ellas, el 76,9 % tenía un tono positivo hacia el medicamento, y el uso más frecuente era bajar de peso [4]. Las barreras casi no aparecían: la escasez se mencionó en el 2,5 % y el costo en el 0,4 % [4]. La condición de salud más mencionada por los usuarios fue el síndrome de ovario poliquístico, en el 19,2 % [4]. Es un uso que el registro del producto puede no incluir.',
        'Los autores concluyen que hace falta enseñar dónde conseguir estos medicamentos de forma segura [4]. Para un laboratorio, el dato muestra el entorno: una publicación propia sobre un medicamento de moda entra en una conversación que ya empuja al uso sin control.',
      ],
    },
    {
      titulo: 'Dónde queda la información de riesgo',
      parrafos: [
        'En Estados Unidos sí se anuncian medicamentos con fórmula al público, y eso permitió estudiar cómo se ve el riesgo en redes. Investigadores entrevistaron a 54 personas mientras navegaban páginas de medicamentos en Facebook o Instagram [1]. Las empresas suelen poner el riesgo en varios lugares a la vez: un enlace a su web, un documento con la información de prescripción, un video o una historia destacada [1].',
        'El 59 % de quienes usaron Facebook y el 70 % de quienes usaron Instagram vieron la información de riesgo en al menos un lugar [1]. En Facebook no hubo un lugar que la mayoría consultara [1]. Un video con el texto de riesgo en desplazamiento atrajo más vistas que otras opciones [1].',
        'Pero el texto que se desplaza solo y la letra pequeña fueron barreras para leerla completa [1]. A los participantes les costó más identificar para qué servía el medicamento que sus riesgos [1]. Quienes usaron Instagram tuvieron más dificultades que quienes usaron Facebook para identificar riesgos e indicaciones [1]. En Instagram, al menos la mitad abrió de forma constante la historia destacada con la información de seguridad [1].',
        'La norma colombiana responde a ese problema. En los medios digitales, las leyendas de un medicamento de venta libre deben ser visibles, legibles en contraste y fijas, y proporcionales al tamaño de la pieza [2]. Un texto que corre rápido al final del video no cumple esa exigencia.',
      ],
    },
    {
      titulo: 'Quince segundos no alcanzan',
      parrafos: [
        'Los formatos cortos agravan el problema. Un estudio analizó 96 videos largos y 93 videos cortos de YouTube sobre semaglutida [5]. Los cortos duran un minuto o menos [5].',
        'La búsqueda usó los nombres semaglutida, Ozempic, Wegovy y Rybelsus [5]. Los dos tipos tuvieron un número de vistas parecido [5]. Pero los cortos callaron mucho más. Los efectos adversos graves aparecieron en el 39,6 % de los largos y en el 5,4 % de los cortos [5]. Las contraindicaciones, en el 22,9 % frente al 2,2 % [5]. La dosis segura, en el 8,3 % frente al 2,2 % [5]. Los videos largos de fuentes de salud tuvieron mejor calidad que los de otras fuentes [5].',
        'Ningún video corto mencionó la falta de datos a largo plazo ni el riesgo de productos falsificados [5]. Los autores recuerdan que un video no reemplaza la consulta con el médico [5].',
        'Para la primera propuesta de Cuéllar, la lección es práctica. Si el antiácido es de venta libre, el video de quince segundos debe llevar todas las leyendas obligatorias, fijas y legibles [2]. Si el formato no deja espacio, el problema es el formato.',
      ],
    },
    {
      titulo: 'Quién habla y quién controla la conversación',
      parrafos: [
        'Un experimento con 674 personas mostró una publicación de Facebook sobre un medicamento con fórmula para la alergia [6]. Cuando la publicación declaraba el vínculo con el fabricante, bajaba la confianza y la intención de compartirla [6]. Lo mismo pasó cuando se veía que la organización borraba comentarios [6]. Y cuando los comentaristas aparecían ligados al fabricante, la gente confiaba menos en sus opiniones [6].',
        'El hallazgo explica por qué la norma exige transparencia: ocultar quién paga hace más persuasivo el mensaje. En Colombia, la publicidad de venta libre no puede apoyarse en recomendaciones ni testimonios de profesionales de la salud [2]. Además, solo puede ir en redes por los canales oficiales del titular, el fabricante, el importador, las droguerías, los almacenes de cadena y las grandes superficies [2].',
        'Por eso, antes de firmar con la creadora, el equipo debe definir por qué canal saldrá la pieza: una cuenta personal no aparece en esa lista. El influenciador con contrato asume la misma responsabilidad del titular [2]. Y el titular, o cualquier tercero que haga la publicidad, debe informarla antes al Invima [2,3]. Si el titular ve que un tercero anuncia su producto contra la norma, debe informarlo al Invima [2].',
        'Los comentarios también se gestionan. Si alguien describe una reacción adversa, ese reporte no se borra sin más. El titular debe tener un programa de farmacovigilancia con mecanismos para notificar cualquier evento adverso [7].',
      ],
    },
    {
      titulo: 'Evaluar el riesgo antes de publicar',
      parrafos: [
        'Cuéllar arma una matriz con seis preguntas: producto, canal, voz, contenido, formato y conversación. Cada respuesta de riesgo alto detiene la pieza hasta corregirla.',
        'Hay una séptima pregunta cuando la campaña se dirige a personas concretas. Los datos sobre la salud son sensibles, y su tratamiento exige, por regla general, la autorización explícita del titular [8]. Segmentar anuncios por enfermedad con datos de clientes exige revisar esa autorización.',
        'Al final de la semana, Cuéllar responde. El video del antiácido puede salir por la cuenta oficial, con la creadora identificada, guion fiel al registro y leyendas fijas. La publicación del medicamento con fórmula no sale. El plan de comentarios incluye reglas públicas y el envío de los eventos adversos a farmacovigilancia.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 1, titulo: '¿Puede anunciarse este producto en redes sociales?',
      alt: 'Flujo de tres preguntas sobre la condición de venta, el canal y la comunicación previa al Invima para decidir si una publicación puede salir.',
      preguntas: [
        {
          pregunta: '¿El registro sanitario lo aprueba como de venta libre?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
            { cuando: 'No, es con fórmula', hacer: 'Solo publicidad a prescriptores por canales restringidos [2].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Sale por un canal oficial del titular, la droguería o la cadena?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Cambia el canal antes de seguir [2].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Se informó antes al Invima?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Revisa el contenido y el formato con la matriz.', tono: 'bien' },
            { cuando: 'No', hacer: 'Infórmala antes de publicar [2,3].', tono: 'alerta' },
          ],
        },
      ],
    },
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Qué mostraban 239 publicaciones de Instagram sobre medicamentos GLP-1',
      alt: 'Barras con el porcentaje de publicaciones: 23 % ofrecía servicios para conseguir el medicamento, 16,3 % mostraba acceso fuera de servicios tradicionales, 5 % en servicios tradicionales y 2,5 % mencionaba la escasez.',
      eje: 'Publicaciones, en %',
      barras: [
        { etiqueta: 'Ofrecía servicios para conseguirlo', valor: 23, rotulo: '23 %', tono: 'alerta' },
        { etiqueta: 'Acceso fuera de servicios tradicionales', valor: 16.3, rotulo: '16,3 %', tono: 'alerta' },
        { etiqueta: 'Acceso en servicios tradicionales', valor: 5, rotulo: '5 %', tono: 'normal' },
        { etiqueta: 'Mencionaba la escasez', valor: 2.5, rotulo: '2,5 %', tono: 'normal' },
      ],
      nota: 'Publicaciones destacadas de once etiquetas, recogidas durante siete días de julio de 2023.',
      fuente: 'Bloom y otros, 2025 [4].',
    },
    {
      tipo: 'tabla', despuesDe: 6, titulo: 'Matriz de riesgo de una publicación digital',
      alt: 'Tabla con seis preguntas para evaluar una publicación y la señal de riesgo bajo y alto en cada una.',
      columnas: ['Pregunta', 'Riesgo bajo', 'Riesgo alto'],
      filas: [
        ['Producto', 'Venta libre según el registro', 'Con fórmula dirigido al público'],
        ['Canal', 'Cuenta oficial', 'Cuenta personal o mensajería'],
        ['Voz', 'Vínculo declarado, sin testimonios profesionales', 'Vínculo oculto o testimonio de un médico'],
        ['Contenido', 'Solo usos aprobados', 'Promesas fuera del registro'],
        ['Formato', 'Leyendas fijas y legibles', 'Texto que corre o letra diminuta'],
        ['Conversación', 'Reglas públicas y ruta a farmacovigilancia', 'Comentarios borrados sin criterio'],
      ],
      fuente: 'Resolución 1896 de 2023 [2]; Resolución 2024015321 de 2024 [7]; Amoozegar y otros, 2025 [1]; DeAndrea y Vendemia, 2016 [6].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Un comentario puede ser un reporte',
      texto: 'Si alguien cuenta en los comentarios que tuvo una reacción con el producto, no lo borres sin más. Regístralo y envíalo al programa de farmacovigilancia del titular.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Por cuál de estos canales puede hacerse publicidad de un medicamento con fórmula?',
      opciones: [
        { texto: 'La cuenta abierta de Instagram del laboratorio.', correcta: false, retro: 'Es un canal abierto al público.' },
        { texto: 'Una plataforma con clave y validación del prescriptor.', correcta: true, retro: 'Correcto: es un canal de acceso restringido [2].' },
        { texto: 'Un grupo de mensajería con pacientes del programa.', correcta: false, retro: 'Los pacientes no son destinatarios de esa publicidad.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Por qué un texto de riesgo que se desplaza rápido al final de un video es un problema?',
      opciones: [
        { texto: 'Porque cuesta leerlo completo y no es una leyenda fija.', correcta: true, retro: 'Correcto [1,2].' },
        { texto: 'Porque las redes sociales no permiten poner textos en video.', correcta: false, retro: 'Sí los permiten; el problema es la lectura.' },
        { texto: 'Porque el riesgo siempre debe ir en la descripción del video.', correcta: false, retro: 'La norma pide leyendas visibles y fijas en la pieza.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'En el experimento con 674 personas, ¿qué pasó cuando la publicación declaraba su vínculo con el fabricante?',
      opciones: [
        { texto: 'Aumentó la confianza en la organización que publicaba.', correcta: false, retro: 'Ocurrió lo contrario.' },
        { texto: 'Bajaron la confianza y la intención de compartirla.', correcta: true, retro: 'Correcto [6].' },
        { texto: 'No hubo diferencias medibles en ninguna respuesta.', correcta: false, retro: 'Sí hubo diferencias.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 1, titulo: 'Repasa los asuntos regulatorios', texto: 'La condición de venta y el registro sanitario deciden qué se puede anunciar. Pon a prueba lo que sabes con el examen de asuntos regulatorios.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
    { titulo: 'Repasa la farmacovigilancia', texto: 'Los comentarios en redes pueden traer reportes de eventos adversos. Revisa qué sabes de farmacovigilancia con el examen.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'Cuéllar evalúa el video del antiácido',
    enunciado: 'La creadora propone un video de quince segundos en su cuenta personal: dice que el antiácido «le cambió la vida» y al final corre el texto de las advertencias.',
    pasos: [
      { titulo: 'Producto', accion: 'Verifica en el registro que el antiácido es de venta libre y cuáles son sus usos aprobados.', porque: 'La publicidad se sujeta a lo aprobado en el registro [2].' },
      { titulo: 'Canal', accion: 'Pide que la pieza salga por la cuenta oficial del laboratorio, en colaboración con la creadora.', porque: 'La norma admite la publicidad de venta libre en redes por canales oficiales [2].' },
      { titulo: 'Contenido', accion: 'Cambia «me cambió la vida» por los usos aprobados.', porque: 'La publicidad no puede exagerar ni crear falsas expectativas [2].' },
      { titulo: 'Formato', accion: 'Exige leyendas fijas y legibles durante el video.', porque: 'El texto que corre y la letra pequeña dificultan la lectura [1,2].' },
      { titulo: 'Comunicación', accion: 'Informa la pieza y sus medios al Invima antes de publicarla.', porque: 'Es un requisito previo para la publicidad de venta libre [2,3].' },
    ],
    conclusion: 'El video puede salir, pero en otro canal, con otro guion y con las leyendas fijas.',
  },
  practica: {
    titulo: 'La transmisión en vivo',
    objetivo: [1, 2, 4],
    enunciado: 'Una cadena de droguerías quiere hacer una transmisión en vivo en su cuenta oficial con un nutricionista. Hablarán de un suplemento y de un analgésico de venta libre, y responderán preguntas.',
    preguntas: [
      '¿Qué verificas primero sobre cada producto?',
      '¿Cómo garantizas las leyendas del analgésico en un video en vivo?',
      '¿Qué haces si un asistente pregunta por un medicamento con fórmula?',
    ],
    pistas: [
      'Piensa en el registro y en la categoría de cada producto.',
      'Recuerda qué exige la norma a las leyendas en medios digitales.',
      'Piensa en quién puede recibir publicidad de un medicamento con fórmula.',
    ],
    solucion: [
      'La categoría y la condición de venta en el registro de cada uno [2].',
      'Con leyendas visibles, legibles y fijas en pantalla durante la transmisión [2].',
      'No promocionarlo y remitir a la consulta médica: su publicidad va solo a prescriptores [2].',
    ],
  },
  caso: {
    titulo: 'Los comentarios incómodos',
    objetivo: [3, 4],
    contexto: 'En la publicación oficial del antiácido aparecen comentarios: dos personas dicen que les dio diarrea y otra critica el precio. El community manager propone borrarlos todos.',
    pregunta: '¿Qué decide Cuéllar?',
    opciones: [
      { texto: 'Borrar todos los comentarios negativos de inmediato.', correcta: false, retro: 'Borrar sin criterio resta confianza y puede perder reportes de eventos adversos [6].' },
      { texto: 'Registrar los reportes y enviarlos a farmacovigilancia.', correcta: true, retro: 'Correcto: el titular debe notificar los eventos adversos [7].' },
      { texto: 'Responder que esos efectos no son posibles con el producto.', correcta: false, retro: 'Negar un posible evento adverso es engañoso.' },
    ],
  },
  errores: [
    { error: 'Publicar un medicamento con fórmula en una cuenta abierta.', correccion: 'Su publicidad va solo a prescriptores, por canales restringidos [2].' },
    { error: 'Dejar las advertencias en un texto que corre al final del video.', correccion: 'Las leyendas deben ser visibles, legibles y fijas [2].' },
    { error: 'Confiar en que un video corto basta para informar.', correccion: 'Los videos cortos sobre semaglutida casi nunca mencionaron los riesgos graves [5].' },
    { error: 'Firmar con un influenciador sin definir el canal ni el guion.', correccion: 'El influenciador con contrato asume la responsabilidad del titular [2].' },
    { error: 'Borrar comentarios que describen reacciones al producto.', correccion: 'Son posibles eventos adversos que deben ir a farmacovigilancia [7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué canales digitales puede ir la publicidad de un medicamento con fórmula?', respuesta: 'Correo o mensaje individual a prescriptores y plataformas que los identifican con clave y validación.' },
    { objetivo: 1, pregunta: '¿Qué proporción de 239 publicaciones de Instagram sobre GLP-1 ofrecía servicios para conseguirlos?', respuesta: 'El 23 %.' },
    { objetivo: 2, pregunta: '¿Cómo deben ser las leyendas de una pieza digital de venta libre?', respuesta: 'Visibles, legibles en contraste, fijas y proporcionales al tamaño de la pieza.' },
    { objetivo: 2, pregunta: '¿En qué proporción de videos cortos sobre semaglutida aparecieron los efectos adversos graves?', respuesta: 'En el 5,4 %, frente al 39,6 % de los videos largos.' },
    { objetivo: 3, pregunta: '¿Qué responsabilidad asume un influenciador con contrato con el titular?', respuesta: 'La misma responsabilidad del titular frente a la norma.' },
    { objetivo: 4, pregunta: '¿Qué seis preguntas tiene la matriz de riesgo de Cuéllar?', respuesta: 'Producto, canal, voz, contenido, formato y conversación.' },
  ],
  resumen: [
    'La condición de venta decide: lo que requiere fórmula solo se anuncia a prescriptores por canales restringidos [2].',
    'La información de riesgo en redes se pierde con texto que corre y letra pequeña; las leyendas deben ser fijas [1,2].',
    'Los videos cortos callan los riesgos: no son excusa para omitir leyendas [5].',
    'Declarar vínculos y no borrar comentarios sin criterio protege la confianza y los reportes de seguridad [6,7].',
    'Una matriz de seis preguntas permite decidir antes de publicar, con comunicación previa al Invima [2,3].',
  ],
  referencias: [AMOOZEGAR, RES1896, DEC334, BLOOM, YEUNG, DEANDREA, RES15321, LEY1581],
  keywords: ['publicidad de medicamentos en redes sociales', 'influenciadores y medicamentos', 'riesgo regulatorio', 'Resolución 1896 de 2023', 'leyendas en publicidad digital', 'farmacovigilancia en redes'],
};
