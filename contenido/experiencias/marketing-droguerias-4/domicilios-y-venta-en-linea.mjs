/**
 * Unidad 4, clase 1. Domicilios, venta en línea y droguerías digitales.
 *
 * Fuentes leídas en esta tarea: Resolución 1896 de 2023, artículos 23 a 26;
 * Decreto 2200 de 2005, artículos 19 y 20; Ley 1581 de 2012, artículos 5, 9
 * y 17; Long y otros, 2022, revisión sistemática de farmacias en línea que
 * venden medicamentos con fórmula; Satheesh y otros, 2026, regulación de
 * farmacias en línea en 12 países, con su figura 2; Satheesh y otros, 2025,
 * cumplimiento de las farmacias en línea que atienden India y Kenia; Zhang y
 * otros, 2026, análisis de modos de falla en la entrega en cadena de frío, con
 * su figura 1.
 *
 * Bermúdez, su droguería y la aplicación de domicilios son ficticios.
 */
import { ZHANG, RES1896, LONG, DEC2200SF, SATHEESH2026, SATHEESH2025, LEY1581 } from './fuentes.mjs';

export default {
  titulo: 'Domicilios, venta en línea y droguerías digitales',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la primera clase de la unidad 4 del Curso de Marketing en Droguerías y Farmacias. Cada vez más clientes piden sus medicamentos por teléfono, por una aplicación o por la página de la droguería. El domicilio amplía el negocio, pero el mostrador no desaparece: solo se mueve. En esta clase vas a evaluar qué exige la norma y qué riesgos trae vender a distancia.',
  },
  objetivo: 'Al terminar vas a poder evaluar los requisitos y riesgos de vender medicamentos a domicilio y en línea.',
  gancho: {
    titulo: 'Una oferta difícil de rechazar',
    texto: 'Bermúdez tiene una droguería de barrio en Arauca. Una aplicación de domicilios le ofrece publicar todo su catálogo, incluidos los medicamentos con fórmula, con fotos y una descripción de para qué sirve cada uno. Sus repartidores recogerían los pedidos en moto. Uno de los primeros clientes quiere insulina.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/flujo-de-entrega-de-medicamentos-en-cadena-de-frio.webp', ancho: 1400, alto: 785,
      credito: { fuente: 'Zhang L, Zhang Y, He L, et al. Front Med (Lausanne). 2026;13:1999126, figura 1', url: 'https://doi.org/10.3389/fmed.2026.1999126', licencia: 'CC BY 4.0' },
      alt: 'Diagrama de flujo en inglés con las cuatro etapas de la entrega a domicilio de medicamentos en cadena de frío y sus pasos.',
      pie: 'Las cuatro etapas son dispensación, dispensing; empaque, packaging; transporte, delivery; y firma de recibido, signature. Debajo de cada una están sus pasos, como verificar el medicamento antes de salir o revisar la temperatura de todo el trayecto, full-path temperature inspection [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/cobertura-de-la-regulacion-de-farmacias-en-linea.webp', ancho: 851, alto: 737,
      credito: { fuente: 'Satheesh G, Nandakumar K, Palafox B, et al. BMJ Public Health. 2026;4(3):e004309, figura 2', url: 'https://doi.org/10.1136/bmjph-2025-004309', licencia: 'CC BY 4.0' },
      alt: 'Tabla de colores en inglés con el porcentaje de 15 requisitos básicos que cubre la regulación de farmacias en línea de cada país o estado.',
      pie: 'Comprehensiveness score es el porcentaje de 15 requisitos básicos que cubre la regulación. La columna izquierda mira solo las normas de farmacias en línea; la derecha suma las normas generales de farmacia. Rojo es menor cobertura y verde, mayor. Brasil cubre el 60 % [5].',
    },
  ],
  activacion: [
    { pregunta: 'Si una droguería contrata una empresa de domicilios, ¿crees que la responsabilidad por el transporte del medicamento pasa a esa empresa?', respuesta: 'No. En Colombia, el transporte hasta el domicilio es responsabilidad del establecimiento farmacéutico, aunque contrate a terceros.' },
  ],
  objetivos: [
    'Identificar los requisitos de la norma colombiana para la venta a distancia y los domicilios.',
    'Reconocer los riesgos de las farmacias en línea que operan fuera de la regulación.',
    'Aplicar controles de calidad a la entrega de medicamentos que requieren cadena de frío.',
    'Evaluar una oferta de venta en línea frente a la norma sanitaria y la protección de datos.',
  ],
  conceptos: [
    { icono: 'Route', termino: 'Venta a distancia', definicion: 'Venta de medicamentos por medios digitales o tradicionales, directa desde un establecimiento farmacéutico autorizado y con talento humano facultado para dispensar [2].' },
    { icono: 'Search', termino: 'Búsqueda activa', definicion: 'Única forma en que un medicamento con fórmula puede aparecer en el sitio: cuando el paciente lo busca según lo prescrito [2].' },
    { icono: 'Package', termino: 'Cadena de frío', definicion: 'Conjunto de pasos que mantiene entre 2 y 8 °C los medicamentos que requieren refrigeración, desde la dispensación hasta la entrega [1].' },
    { icono: 'AlertTriangle', termino: 'Modo de falla', definicion: 'Forma concreta en que un paso del proceso puede salir mal, como un repartidor sin contenedor aislado [1].' },
  ],
  mapa: {
    centro: 'Venta a distancia de medicamentos',
    ramas: [
      { titulo: 'Norma', icono: 'Scale', nodos: ['Venta desde el establecimiento', 'Transporte a su cargo', 'Condiciones del fabricante'] },
      { titulo: 'Sitio web', icono: 'Globe', nodos: ['Búsqueda activa', 'Registro y precio', 'Sin indicaciones'] },
      { titulo: 'Riesgos', icono: 'AlertTriangle', nodos: ['Venta sin fórmula', 'Sitios ilegales', 'Narcóticos en línea'] },
      { titulo: 'Entrega', icono: 'Package', nodos: ['Contenedor aislado', 'Registrador de temperatura', 'Datos protegidos'] },
    ],
  },
  secciones: [
    {
      titulo: 'El mostrador se mueve a la pantalla',
      parrafos: [
        'Una revisión sistemática reunió 46 estudios sobre farmacias en línea que venden medicamentos con fórmula [3]. Sus clientes buscan comodidad y precios más bajos, sobre todo en tiempos de confinamiento [3].',
        'Entre el 2,3 % y el 13 % de los consumidores estudiados compraba medicamentos con fórmula por internet [3]. Las razones incluían la dificultad para conseguir una fórmula, el ahorro en la consulta médica y, en algunos casos, el uso indebido de opioides y benzodiacepinas [3]. La mayoría de los medicamentos comprados eran para enfermedades crónicas, como trastornos psiquiátricos y cardíacos [3].',
        'Varios estudios hicieron compras de prueba. Según el estudio, llegó entre el 20 % y el 100 % de los pedidos [3]. Un pedido que no llega es una pérdida para el cliente; uno que llega sin control puede ser un riesgo para su salud.',
        'La revisión encontró que casi la mitad de las farmacias en línea no estaba bien regulada y que había fraudes [3]. Algunas usan fotos de médicos, perfiles de profesionales y marcas oficiales para parecer legítimas [3]. Eso hace difícil distinguir una farmacia legal de una ilegal [3].',
        'Para una droguería de barrio, el riesgo es doble. Puede perder clientes frente a sitios que venden sin control. Y puede caer en las mismas prácticas si adopta un canal digital sin conocer sus reglas.',
      ],
    },
    {
      titulo: 'Lo que exige la norma colombiana',
      parrafos: [
        'La Resolución 1896 regula las ventas a distancia por medios digitales y tradicionales [2]. Fija cuatro criterios. La venta debe ser directa desde el establecimiento farmacéutico, con intervención del talento humano facultado para dispensar [2]. Y los pedidos se hacen directamente al establecimiento o a otros autorizados, por el medio habilitado [2].',
        'El tercer criterio pesa en la decisión de Bermúdez. El transporte hasta el domicilio es responsabilidad del establecimiento, aunque contrate a terceros para hacerlo [2]. El cuarto exige que los medicamentos lleguen al paciente en las condiciones de almacenamiento que fijó el fabricante [2].',
        'Las buenas prácticas de almacenamiento, distribución y transporte se aplican también a la venta a distancia, y se verifican en el establecimiento físico [2]. Una droguería digital sigue siendo una droguería.',
        'El sitio o la plataforma debe mostrar los datos de contacto del establecimiento [2]. También debe tener un enlace al sitio de la entidad territorial de salud de su jurisdicción, para que se pueda verificar [2].',
      ],
    },
    {
      titulo: 'Medicamentos con fórmula en una página web',
      parrafos: [
        'Los medicamentos con fórmula se pueden vender por el sitio oficial o la plataforma de una droguería, pero con condiciones estrictas [2]. El establecimiento debe cumplir el modelo de gestión del servicio farmacéutico [2].',
        'Solo se puede mostrar una foto de la cara principal del producto, con el principio activo, la concentración, la forma farmacéutica, el nombre y la presentación [2]. Esa información aparece solo cuando el paciente la busca activamente, según lo prescrito [2]. No puede estar en pestañas que agrupen productos por indicaciones o beneficios [2].',
        'El sitio debe indicar el número de registro sanitario y el precio en pesos colombianos [2]. Y no puede aludir a las indicaciones ni hacer publicidad sobre su consumo [2]. Los de venta libre comparten casi las mismas reglas de foto, registro, precio y ausencia de indicaciones [2].',
        'La pantalla no cambia las obligaciones de quien dispensa. Debe exigir la fórmula para los medicamentos que la requieren [4]. Y debe informar al usuario sobre almacenamiento, dosis, administración e interacciones [4]. La oferta de la aplicación, con catálogo abierto y descripciones de para qué sirve cada producto, choca con estas reglas.',
      ],
    },
    {
      titulo: 'Lo que muestran otros países',
      parrafos: [
        'Una revisión de 2026 comparó las normas de farmacias en línea de 12 países, entre ellos Brasil, Alemania, Kenia, el Reino Unido y Estados Unidos [5]. Identificó 43 requisitos distintos en 41 documentos [5].',
        'Ocho de los doce países permitían vender en línea medicamentos con fórmula, y nueve exigían que la farmacia en línea estuviera ligada a una farmacia física [5]. Irlanda, Japón y los Emiratos Árabes Unidos prohibían esa venta, y cuatro países prohibían vender narcóticos en línea [5]. Para verificar que un sitio fuera auténtico, cinco pedían mostrar el número de licencia y cinco, un logo común [5]. Solo dos países regulaban las aplicaciones móviles y uno, las redes sociales [5]. Kenia y el Reino Unido cubrían los 15 requisitos básicos [5].',
        'Otro estudio del mismo grupo revisó las farmacias en línea que atendían a India y Kenia en 2023 [6]. En Kenia, solo el 31 % mostraba el número de registro exigido; en India, ninguna [6]. El 62 % de las que atendían Kenia y el 34 % de las de India ofrecían narcóticos o medicamentos controlados, contra la norma [6]. En promedio, los sitios que atendían Kenia cumplían 8,9 de sus 12 requisitos legales [6]. Los de más tráfico y los ubicados dentro del país cumplían más que los demás [6].',
        'Los autores proponen un enfoque por riesgo. Trabajar con las que cumplen, exigir más a las que cumplen a medias y sacar del mercado a las que no cumplen [6].',
      ],
    },
    {
      titulo: 'La última milla: cadena de frío',
      parrafos: [
        'La insulina y otros medicamentos refrigerados agregan un riesgo propio. Un hospital digital en Chengdu, China, analizó la entrega a domicilio de medicamentos que deben conservarse entre 2 y 8 °C [1]. En ese grupo están vacunas, biológicos, hemoderivados y algunos antibióticos [1]. Un panel de ocho expertos revisó el proceso desde la dispensación hasta la firma del paciente [1].',
        'Encontró 27 modos de falla y 17 causas raíz en cuatro etapas: dispensación, empaque, transporte y firma [1]. Algunas fallas eran simples: repartidores sin contenedor aislado, contenedores sin registrador de temperatura o sin material refrigerante [1]. Otra era la falta de formación de los repartidores sobre cómo conservar estos medicamentos [1].',
        'Las correcciones fueron igual de concretas: exigir el contenedor antes de recoger, poner un registrador de temperatura y estandarizar el material refrigerante [1]. Tras un año, el puntaje total de riesgo bajó de 243 a 73 [1]. Los modos de falla de alta prioridad pasaron de 25 a 12 [1]. Los pedidos crecieron y los pedidos con problemas bajaron [1].',
        'Es un solo hospital, sin grupo de comparación, y los autores lo advierten [1]. Aun así, la lista de fallas sirve de guía para cualquier droguería que despache un refrigerado en moto.',
      ],
    },
    {
      titulo: 'Los datos del pedido y la decisión',
      parrafos: [
        'Un pedido de medicamentos con fórmula revela un dato de salud, y la ley trata esos datos como sensibles [7]. Tratarlos exige autorización previa e informada del titular [7]. Y quien los recoge debe conservarlos con la seguridad necesaria para impedir su pérdida, consulta o uso no autorizado [7].',
        'El dispensador también tiene un deber de reserva por la función que cumple [4]. Una aplicación que comparte la fórmula con repartidores o con terceros pone en riesgo esa reserva.',
        'Con todo esto, Bermúdez responde a la aplicación. Puede vender a domicilio, pero desde su droguería y con su regente revisando cada fórmula [2]. Los medicamentos con fórmula solo aparecerán por búsqueda activa, con foto, registro y precio, sin descripciones de para qué sirven [2]. La insulina saldrá en contenedor aislado y con registrador de temperatura [1]. Si la aplicación no acepta estas condiciones, el canal no le sirve.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Los cuatro criterios de la venta a distancia',
      alt: 'Tabla con los cuatro criterios de la Resolución 1896 para la venta a distancia y lo que significa cada uno en la práctica de una droguería.',
      columnas: ['Criterio', 'En la práctica'],
      filas: [
        ['Venta directa desde el establecimiento', 'El pedido pasa por el mostrador y por quien está facultado para dispensar'],
        ['Pedido al establecimiento autorizado', 'La aplicación es un medio, no un vendedor distinto'],
        ['Transporte a cargo del establecimiento', 'Si el repartidor falla, responde la droguería'],
        ['Condiciones del fabricante hasta el domicilio', 'Un refrigerado viaja refrigerado'],
      ],
      fuente: 'Resolución 1896 de 2023, artículo 23 [2].',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: '¿Cómo vendo este medicamento a distancia?',
      alt: 'Flujo de decisión con tres preguntas para vender un medicamento a distancia: si el pedido pasa por la droguería, si requiere fórmula y si requiere cadena de frío.',
      preguntas: [
        {
          pregunta: '¿El pedido pasa por la droguería y por quien dispensa?',
          respuestas: [
            { cuando: 'No', hacer: 'No se vende: la venta debe ser directa desde el establecimiento [2].', tono: 'alerta' },
            { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien', sigue: 1 },
          ],
        },
        {
          pregunta: '¿Requiere fórmula médica?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Solo por búsqueda activa, sin indicaciones, y se exige la fórmula [2,4].', tono: 'normal', sigue: 2 },
            { cuando: 'No', hacer: 'Foto, registro y precio, sin aludir a indicaciones [2].', tono: 'bien', sigue: 2 },
          ],
        },
        {
          pregunta: '¿Requiere refrigeración?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Contenedor aislado, material refrigerante y registrador de temperatura [1].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Empaque según las condiciones del fabricante [2].', tono: 'bien' },
          ],
        },
      ],
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Farmacias en línea que atendían Kenia en 2023',
      alt: 'Barras con el cumplimiento de 26 sitios web que atendían Kenia: permitían subir la fórmula 58 %, ofrecían narcóticos o controlados 62 %, daban información completa del medicamento 42 % y mostraban el número de registro 31 %.',
      eje: 'Sitios web, en %',
      barras: [
        { etiqueta: 'Ofrecían narcóticos o controlados', valor: 62, rotulo: '62 %', tono: 'alerta' },
        { etiqueta: 'Permitían subir la fórmula', valor: 58, rotulo: '58 %', tono: 'normal' },
        { etiqueta: 'Información completa del medicamento', valor: 42, rotulo: '42 %', tono: 'normal' },
        { etiqueta: 'Mostraban el número de registro', valor: 31, rotulo: '31 %', tono: 'alerta' },
      ],
      nota: 'En India, el 90 % permitía subir la fórmula, pero ninguna mostraba el número de registro y el 34 % ofrecía narcóticos o controlados.',
      fuente: 'Satheesh y otros, 2025 [6].',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta',
      titulo: 'La responsabilidad no se terceriza',
      texto: 'Contratar repartidores o una aplicación no traslada la responsabilidad. El transporte, las condiciones de almacenamiento y la reserva de los datos del paciente siguen a cargo de la droguería.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Quién responde por el transporte de un medicamento vendido a domicilio?',
      opciones: [
        { texto: 'La empresa de domicilios que lo transporta.', correcta: false, retro: 'Contratar a un tercero no traslada la responsabilidad.' },
        { texto: 'El establecimiento farmacéutico que lo vende.', correcta: true, retro: 'Correcto [2].' },
        { texto: 'El paciente, desde que hace el pedido.', correcta: false, retro: 'Debe recibirlo en las condiciones del fabricante.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'En las farmacias en línea que atendían Kenia, ¿qué fue frecuente pese a la norma?',
      opciones: [
        { texto: 'Exigir la fórmula antes de cada venta.', correcta: false, retro: 'Solo el 58 % permitía siquiera subirla.' },
        { texto: 'Ofrecer narcóticos o medicamentos controlados.', correcta: true, retro: 'Correcto: el 62 % los ofrecía [6].' },
        { texto: 'Mostrar el número de registro en el sitio.', correcta: false, retro: 'Solo lo hacía el 31 %.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Qué falla de la entrega en cadena de frío corrigió el hospital de Chengdu?',
      opciones: [
        { texto: 'El exceso de pedidos en un solo mes del año.', correcta: false, retro: 'Los pedidos crecieron, y no fue una falla.' },
        { texto: 'Contenedores sin registrador de temperatura.', correcta: true, retro: 'Correcto: lo agregaron a cada contenedor [1].' },
        { texto: 'La entrega en el domicilio del paciente.', correcta: false, retro: 'La entrega a domicilio siguió.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Repasa la conservación', texto: 'Abre la ficha de la levotiroxina y anota qué condiciones de almacenamiento debería conocer un repartidor.', boton: 'Ver la levotiroxina', ruta: '/vademecum/levotiroxina' },
    { titulo: 'Repasa la norma', texto: 'El examen de asuntos regulatorios te ayuda a repasar las reglas de dispensación y venta.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Bermúdez negocia con la aplicación',
    enunciado: 'La aplicación propone catálogo abierto, descripciones de indicaciones y recogida en moto, incluida la insulina.',
    pasos: [
      { titulo: 'Origen de la venta', accion: 'Exige que cada pedido llegue a la droguería y lo revise su regente.', porque: 'La venta debe ser directa desde el establecimiento [2].' },
      { titulo: 'Catálogo', accion: 'Pide quitar las descripciones de indicaciones y dejar los de fórmula solo por búsqueda.', porque: 'El sitio no puede aludir a indicaciones [2].' },
      { titulo: 'Fórmula', accion: 'Revisa cada fórmula antes de despachar un medicamento que la requiere.', porque: 'El dispensador debe exigirla [4].' },
      { titulo: 'Cadena de frío', accion: 'Despacha la insulina en contenedor aislado, con refrigerante y registrador.', porque: 'Son las fallas que más se repitieron en la entrega [1].' },
      { titulo: 'Datos', accion: 'Pide por contrato que la fórmula no se comparta con repartidores ni terceros.', porque: 'Son datos sensibles que deben protegerse [7].' },
    ],
    conclusion: 'El domicilio es viable si la aplicación acepta ser un medio y no un vendedor sin control.',
  },
  practica: {
    titulo: 'La página de una droguería',
    objetivo: [1, 4],
    enunciado: 'Una droguería quiere abrir su página web con un buscador de productos. El diseñador propone una pestaña llamada «Para la presión» con todos los antihipertensivos.',
    preguntas: [
      '¿Puede existir esa pestaña?',
      '¿Qué debe mostrar cada producto con fórmula?',
      '¿Qué enlace no puede faltar en la página?',
    ],
    pistas: [
      'Revisa cómo deben aparecer los medicamentos con fórmula.',
      'Piensa en la foto, el registro y el precio.',
      'Recuerda quién verifica el establecimiento.',
    ],
    solucion: [
      'No: los de fórmula solo aparecen por búsqueda activa y no en pestañas por indicaciones [2].',
      'Una foto de la cara principal, el número de registro sanitario y el precio en pesos [2].',
      'El enlace al sitio de la entidad territorial de salud de su jurisdicción [2].',
    ],
  },
  caso: {
    titulo: 'El repartidor sin nevera',
    objetivo: [3, 4],
    contexto: 'Es mediodía en Arauca. Llega el repartidor de la aplicación por una insulina y no trae contenedor aislado. Dice que el trayecto es de quince minutos.',
    pregunta: '¿Qué hace Bermúdez?',
    opciones: [
      { texto: 'La entrega, porque quince minutos son poco tiempo.', correcta: false, retro: 'La norma exige las condiciones del fabricante hasta el domicilio [2].' },
      { texto: 'No la entrega sin contenedor aislado y refrigerante.', correcta: true, retro: 'Correcto: es la falla que el hospital corrigió [1].' },
      { texto: 'La entrega y le pide al paciente que la guarde ya.', correcta: false, retro: 'El riesgo está en el trayecto, no solo en la casa.' },
    ],
  },
  errores: [
    { error: 'Creer que el repartidor responde por el transporte.', correccion: 'El transporte es responsabilidad del establecimiento, aunque contrate a terceros [2].' },
    { error: 'Agrupar los medicamentos con fórmula por indicaciones en la página.', correccion: 'Solo aparecen por búsqueda activa, sin pestañas de indicaciones [2].' },
    { error: 'Despachar un refrigerado sin registrador de temperatura.', correccion: 'Era uno de los modos de falla de la entrega en cadena de frío [1].' },
    { error: 'Compartir la fórmula del paciente con la aplicación sin control.', correccion: 'Es un dato sensible que debe protegerse [7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Desde dónde debe hacerse una venta a distancia de medicamentos?', respuesta: 'Directamente desde el establecimiento farmacéutico, con el talento humano facultado para dispensar.' },
    { objetivo: 1, pregunta: '¿Qué debe indicar el sitio para un medicamento con fórmula?', respuesta: 'Una foto de la cara principal, el número de registro sanitario y el precio en pesos.' },
    { objetivo: 2, pregunta: '¿Qué proporción de consumidores compraba medicamentos con fórmula por internet en la revisión sistemática?', respuesta: 'Entre el 2,3 % y el 13 %.' },
    { objetivo: 2, pregunta: '¿Cuántos de 12 países exigían que la farmacia en línea estuviera ligada a una farmacia física?', respuesta: 'Nueve.' },
    { objetivo: 3, pregunta: '¿Cuánto bajó el puntaje total de riesgo de la entrega en cadena de frío?', respuesta: 'De 243 a 73 tras un año de intervenciones.' },
    { objetivo: 4, pregunta: '¿Qué debe hacer quien recoge los datos de un pedido con fórmula?', respuesta: 'Pedir autorización previa e informada y conservarlos con la seguridad necesaria.' },
  ],
  resumen: [
    'La venta a distancia es directa desde la droguería, y el transporte sigue siendo su responsabilidad [2].',
    'Los medicamentos con fórmula solo aparecen por búsqueda activa, con foto, registro y precio, sin indicaciones [2].',
    'Muchas farmacias en línea operan fuera de la norma: venden sin fórmula u ofrecen controlados [3,6].',
    'La cadena de frío falla en pasos simples que se corrigen con contenedor, refrigerante y registrador [1].',
  ],
  referencias: [ZHANG, RES1896, LONG, DEC2200SF, SATHEESH2026, SATHEESH2025, LEY1581],
  keywords: ['domicilios de medicamentos', 'venta en línea', 'farmacias en línea', 'cadena de frío', 'Resolución 1896 de 2023', 'droguerías'],
};
