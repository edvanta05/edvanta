/**
 * Clase 12. Introducción a la unidad: el ciclo de una auditoría individual.
 *
 * Fuentes leídas: Resolución 1160 de 2016, Anexo 1, numerales 8.1 a 8.7 y 16.26, y guía de
 * inspección 8.3 a 8.8.6; ICH Q9(R1), Anexo II.1; Mbah 2014 y Grandal-Gonzalez 2026, completos;
 * Habtu 2026, resumen y observaciones citadas. De ISO 19011:2026 solo el índice y el prólogo
 * públicos: de ahí salen los nombres de las seis etapas. No se abrió el texto de la norma.
 * Los porcentajes del gráfico son los que Mbah da en el texto (4 y 76; 15 y 81).
 * Práctica propia, no norma: las cuatro preguntas de viabilidad y qué papel sale de cada etapa.
 * El caso de Girardot es inventado. Cuenta: 26 puntos es lo que bajó el laboratorio que
 * retrocedió, según el artículo.
 */
import * as F from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: el ciclo de una auditoría individual',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. Empieza la tercera unidad, y con ella salimos del calendario y entramos a la planta. Vas a acompañar una sola auditoría desde la primera llamada hasta el día en que se comprueba que algo cambió. Hoy la recorremos completa y sin afán. En las próximas clases nos detenemos en cada parte.' },
  objetivo: 'El objetivo de esta clase es que reconozcas las seis etapas de una auditoría, sepas qué hay que resolver antes de viajar y puedas decir cuándo se terminó de verdad.',
  gancho: {
    titulo: 'La línea que ese día no sonaba',
    texto: 'Son las siete y veinte de un martes en Girardot y ya hace calor. Eulalia llegó desde la otra sede para auditar el empaque de sales de rehidratación oral, las que vienen en sobres. Trae carpeta, zapatos cerrados y tres semanas de espera por esa fecha. En la puerta de la línea encuentra un letrero: «Mantenimiento general, vuelve el viernes». La selladora está abierta, con las piezas sobre una lona. La líder del área anda de vacaciones. «Siga, siga», le dice un técnico muy amable. «Aquí le tenemos los papeles». Eulalia mira la carpeta y mira la lona. ¿Puede auditar así? ¿Y en qué momento empezó a dañarse este martes?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Dos personas sentadas ante una mesa de biblioteca. Una mira un computador portátil y la otra escribe en un cuaderno.',
      pie: 'Una llamada de diez minutos antes de viajar vale más que una mañana buscando a quién preguntarle.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/blister-abierto-y-blister-sellado.webp', ancho: 1400, alto: 993,
      alt: 'Tres fotos. En la primera, una máquina de sellar con palanca. En la segunda, un blíster de doce cavidades destapado, con un líquido naranja. En la tercera, el mismo tipo de blíster ya cerrado con papel de aluminio.',
      pie: 'Una selladora pequeña de farmacia hospitalaria (A), el blíster todavía abierto (B) y el blíster cerrado (C). Con la máquina apagada solo puedes ver A. Si el cierre queda bien o mal se sabe mirando el paso de B a C, y para eso tiene que estar funcionando [4].',
      credito: { fuente: 'Grandal-Gonzalez D, Bendicho-Lavilla C, Diaz-Torres E, et al. Pharm Res. 2026;43(9):3411–25, figura 5', url: 'https://doi.org/10.1007/s11095-026-04164-7', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/rollos-de-dosis-con-notas-pegadas.webp', ancho: 785, alto: 1075,
      alt: 'Caja roja con rollos de bolsitas de medicamentos. Sobre tres rollos hay notas de papel escritas a mano en noruego. Una está encerrada en un círculo amarillo.',
      pie: 'Rollos de dosis preparadas para pacientes de Noruega. Las notas empiezan con «stemmer ikke», que quiere decir «no coincide» [5]. Alguien encontró una diferencia y la dejó escrita. Falta que otra persona la resuelva. Un informe de auditoría sin seguimiento se parece mucho a esta caja.',
      credito: { fuente: 'Habtu TA, Obstfelder AU, Myhre J, et al. BMC Health Serv Res. 2026;26:953, figura 1', url: 'https://doi.org/10.1186/s12913-026-14761-2', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Con la línea desarmada, ¿qué podría averiguar Eulalia ese martes y qué no?',
      respuesta: 'Puede leer registros, ver el mantenimiento y hablar con el técnico. No puede ver cómo se sella un sobre ni qué hacen con los que salen mal. Guarda esa diferencia: la vamos a usar toda la unidad.',
    },
    {
      pregunta: 'Si tuvieras que decir en qué momento termina una auditoría, ¿qué día escogerías?',
      respuesta: 'Muchas personas dicen «cuando se entrega el informe». Al final de la clase te preguntaremos lo mismo, a ver si cambiaste de día.',
    },
  ],
  objetivos: [
    'Nombrar las seis etapas de una auditoría y decir qué se resuelve en cada una.',
    'Decidir si una auditoría se puede hacer en la fecha prevista, con cuatro preguntas.',
    'Distinguir lo que exige la Resolución 1160 de lo que recomienda una guía o decide la empresa.',
    'Explicar por qué entregar el informe no cierra el ciclo.',
  ],
  conceptos: [
    { icono: 'Workflow', termino: 'Ciclo de la auditoría', definicion: 'El recorrido de una sola auditoría: iniciar, preparar, realizar, informar, completar y hacer seguimiento. Así lo ordena la guía ISO 19011 de 2026 [1].' },
    { icono: 'CalendarClock', termino: 'Viabilidad', definicion: 'La respuesta a una pregunta sencilla: con esta fecha, esta gente y esta información, ¿se puede cumplir el objetivo?' },
    { icono: 'FileText', termino: 'Reporte', definicion: 'El documento que queda al terminar. Lleva los resultados, su evaluación con las conclusiones y las acciones recomendadas [2].' },
    { icono: 'Repeat', termino: 'Seguimiento', definicion: 'Comprobar que lo recomendado se hizo y que sirvió. La norma colombiana pide que sea efectivo [2].' },
  ],
  mapa: {
    centro: 'Una auditoría, seis etapas',
    ramas: [
      { titulo: 'Antes', icono: 'CalendarClock', nodos: ['Iniciar: ¿se puede hacer?', 'Preparar: plan y listas'] },
      { titulo: 'Durante', icono: 'Eye', nodos: ['Realizar: abrir, mirar, preguntar', 'Comparar con el criterio'] },
      { titulo: 'Después', icono: 'FileText', nodos: ['Informar', 'Completar lo acordado'] },
      { titulo: 'Más adelante', icono: 'Repeat', nodos: ['Verificar las acciones', 'Ver si el problema volvió'] },
    ],
  },
  secciones: [
    {
      titulo: 'Se parece a un trasteo',
      parrafos: [
        'Piensa en la última vez que cambiaste de casa. Lo que todos recuerdan es el camión. Pero el trasteo empezó semanas antes, con llamadas y cajas marcadas. Y terminó mucho después, el día que apareció la última cosa perdida. Con la auditoría pasa igual. La visita es el camión.',
        'La guía ISO 19011, en su edición de 2026, reparte ese recorrido en seis etapas. Primero se **inicia**. Luego se **prepara**, se **realiza**, se **informa** y se **completa**. Al final viene el **seguimiento** [1]. Es una guía internacional y voluntaria. La nombramos porque su orden ayuda a no saltarse nada.',
        'La norma colombiana no usa esos seis nombres. La Resolución 1160 de 2016 habla de lo que sí debe existir en una planta de medicamentos. Pide una autoinspección con instrucciones escritas y un equipo escogido por la dirección. Pide también un reporte y un seguimiento efectivo [2]. Eso es obligatorio. Las etapas son la manera de llegar allá sin improvisar.',
        '¿Y qué pone a andar el ciclo? Casi siempre, el calendario. La norma pide que la autoinspección sea rutinaria, pero agrega ocasiones especiales: un retiro del mercado, rechazos repetidos o el anuncio de una inspección de la autoridad [2]. En esos casos hay prisa. Las etapas son las mismas, solo que más apretadas.',
        'Un detalle que confunde: el programa y la auditoría no son lo mismo. El programa mira todo el año. Esta unidad mira **una sola** visita, con su fecha y su gente.',
      ],
    },
    {
      titulo: 'Antes de comprar el pasaje',
      parrafos: [
        'La etapa de iniciar parece trámite. Se escribe un correo, se confirma una fecha y ya. Justo ahí se dañó el martes de Eulalia. El correo decía «los esperamos con gusto». Nadie preguntó si ese día habría sobres pasando por la línea, y nadie mintió.',
        'Nosotros proponemos cuatro preguntas, y no salen de ninguna norma. ¿El proceso va a estar **ocurriendo** ese día? ¿Va a estar **la gente** que lo hace? ¿Podremos ver los **registros y los lugares** que necesitamos? ¿Tenemos claro **qué queremos averiguar** y quién lo pidió? Si alguna respuesta es no, todavía queda tiempo de mover algo.',
        'Hay una quinta pregunta que casi siempre se escapa: ¿qué cambió desde la última vez? La guía ICH Q9 pone los cambios importantes entre las pistas para decidir cuándo auditar y hasta dónde [3]. Un mantenimiento general es uno de ellos. Con saberlo a tiempo, Eulalia habría pedido otra fecha. O habría pedido justamente esa, si lo que quería ver era el arranque.',
        '¿Con quién se habla? Con la jefatura, para el permiso, y también con alguien que conozca el turno. Una frase sirve: «Quiero ver sellar sobres. ¿Qué día y a qué hora llego para no estorbar y ver el comienzo?». La respuesta trae, gratis, media planificación.',
        'Preguntar todo esto no es desconfiar. Es respetar el tiempo de los dos lados. A quien recibe la visita también le conviene que lo vean trabajando, y no buscando carpetas.',
      ],
    },
    {
      titulo: 'Adentro, el tiempo se va rápido',
      parrafos: [
        'Con la fecha firme, toca **preparar**. Se escribe el plan, que dice qué se mira, a qué hora y con quién. Se arman las listas de preguntas. La Resolución 1160 pide que las instrucciones de la autoinspección estén escritas, y menciona quince temas que deben cubrir [2]. Las dos clases que vienen son sobre eso.',
        'Después sí, el camión. **Realizar** empieza con una reunión corta para ponerse de acuerdo. Sigue con lo más largo: caminar, mirar, preguntar y leer. Cada cosa que se ve se compara con una regla escrita. Al final se conversa lo encontrado con quien vive allí.',
        '¿Por qué insistir en ver el trabajo y no solo los papeles? Un equipo noruego acompañó durante 218 horas a quienes manejan medicamentos en casas de pacientes. Encontró que cumplían las normas, pero que en el día a día consultaban poco los procedimientos escritos. Se apoyaban en costumbres del grupo y en llamadas [5]. No era pereza. El papel y la jornada iban por caminos distintos, y desde el escritorio eso no se nota.',
        'Por eso el martes de Girardot cojeaba. Había papeles, y los papeles sirven. Faltaba la otra mitad.',
      ],
    },
    {
      titulo: 'Un reporte que alguien pueda usar',
      parrafos: [
        'Terminada la visita, hay que **informar**. Aquí la norma es concreta. El reporte lleva tres cosas: los resultados, la evaluación con sus conclusiones y las acciones que se recomiendan [2]. Fíjate en que no pide un cuento de lo que hiciste cada hora. Pide que otra persona entienda qué se encontró, qué significa y qué sigue.',
        'La dirección tiene su tarea. Le toca evaluar el reporte y las acciones correctivas [2]. No basta con que lo reciba. Y la guía de inspección pregunta aparte si se le informa a la gerencia [2]. O sea que un informe guardado en la carpeta de calidad no completó su viaje.',
        'También cabe lo que funciona. Si el área tiene una buena manera de separar los sobres dudosos, dilo. No es un premio de consuelo. Es información: otra línea puede copiarla, y la dirección sabrá qué no debe tocar cuando recorte gastos.',
        '**Completar** suena raro como etapa. Es cerrar lo que quedó prometido: entregar el informe a quien debía recibirlo, guardar o devolver los documentos, contestar la duda que quedó pendiente. Son diligencias pequeñas. Cuando nadie las hace, aparecen seis meses después convertidas en discusión.',
      ],
    },
    {
      titulo: 'El día que de verdad termina',
      parrafos: [
        'Queda el **seguimiento**. Es el que menos se ve y el que más enseña. En Nigeria, seis laboratorios clínicos usaron una lista de la Organización Mundial de la Salud para medirse tres veces en menos de tres años. Al comienzo, lo más flojo era su propia auditoría interna: cumplían el 4 %. Al final iban en 76 %. En el manejo de incidentes pasaron de 15 % a 81 % [6].',
        'Suena a final feliz, y el mismo estudio trae el contraste. Cinco laboratorios subieron sin parar. Uno mejoró al principio y después perdió 26 puntos. Los autores lo relacionan con que allí no había un equipo dedicado a la calidad [6]. Fueron pocos laboratorios y sin grupo de comparación, así que no demuestra una causa. Deja, eso sí, una idea difícil de olvidar: **lo que se corrige puede volver a dañarse**.',
        'Volvamos a Eulalia. No se fue brava ni fingió que había auditado la línea. Esa mañana revisó registros y habló con el técnico de mantenimiento. Escribió en su cuaderno qué se había podido ver y qué no. Luego acordó otra fecha con el jefe de planta: el viernes a las seis, cuando la selladora volviera a prender.',
        'Y el viernes valió la pena. Los primeros sobres salieron con una esquina mal pegada, algo esperable mientras la máquina toma temperatura. Un operario los fue apartando a una caneca, sin contarlos ni anotarlos. El procedimiento decía cuántos separar en cada comienzo de turno, pero no decía nada de un arranque después de un mantenimiento. Nadie había hecho nada malo. Había un hueco en la instrucción, y ningún registro lo mostraba.',
        'La auditoría quedó cerrada en noviembre, después de otro mantenimiento. Eulalia pidió el registro del arranque y allí estaban los sobres, contados y destruidos. ¿Cuántas etapas tuvo? Seis. ¿Cuántas se vieron desde la puerta? Una.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1,
      titulo: 'La auditoría de los sobres, de septiembre a noviembre',
      alt: 'Línea de tiempo del caso de Girardot con las seis etapas: iniciar, preparar, realizar, informar, completar y hacer seguimiento.',
      hitos: [
        { cuando: 'Primera semana de septiembre', titulo: 'Iniciar', texto: 'Llamada y correo. Faltó preguntar si la línea estaría trabajando.', tono: 'alerta' },
        { cuando: 'Segunda semana', titulo: 'Preparar', texto: 'Plan de un día y lista de preguntas sobre empaque y registros.', tono: 'normal' },
        { cuando: 'Martes y viernes', titulo: 'Realizar', texto: 'El martes, documentos. El viernes, el arranque de la selladora.', tono: 'normal' },
        { cuando: 'Una semana después', titulo: 'Informar', texto: 'Resultados, conclusiones y una recomendación sobre el arranque.', tono: 'normal' },
        { cuando: 'A los diez días', titulo: 'Completar', texto: 'Informe entregado a la dirección y copias devueltas.', tono: 'normal' },
        { cuando: 'Noviembre', titulo: 'Hacer seguimiento', texto: 'Otro mantenimiento, otro arranque. Esta vez los sobres quedaron contados.', tono: 'bien' },
      ],
      nota: 'El caso y sus plazos son un ejemplo nuestro. La norma no fija cuántos días dura cada etapa.',
      fuente: 'nombres de las etapas según el índice público de ISO 19011:2026 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 2,
      titulo: '¿Viajo, muevo la fecha o cambio lo que voy a mirar?',
      alt: 'Flujo de tres preguntas antes de confirmar la fecha: si el proceso estará ocurriendo, si estarán las personas y si se podrá ver lo necesario.',
      preguntas: [
        { pregunta: '¿El proceso va a estar funcionando ese día?', respuestas: [
          { cuando: 'Sí', hacer: 'Confirma la hora exacta en que ocurre y sigue.', tono: 'bien', sigue: true },
          { cuando: 'No', hacer: 'Mueve la fecha. Si no se puede, deja escrito que la visita será solo de documentos.', tono: 'alto' },
        ] },
        { pregunta: '¿Estará la gente que hace el trabajo?', respuestas: [
          { cuando: 'Sí, y su jefe lo sabe', hacer: 'Sigue con la última pregunta.', tono: 'bien', sigue: true },
          { cuando: 'Solo la jefatura', hacer: 'Pide otro turno u otro día. La jefatura cuenta cómo debería hacerse.', tono: 'alerta' },
        ] },
        { pregunta: '¿Podrás ver los registros y entrar a las áreas?', respuestas: [
          { cuando: 'Sí', hacer: 'Confirma la visita y empieza el plan.', tono: 'bien' },
          { cuando: 'Falta un permiso o un dato', hacer: 'Resuélvelo antes de viajar, con nombre y fecha.', tono: 'alerta' },
        ] },
      ],
      nota: 'Es una práctica que proponemos. Tu empresa puede tener otra en su procedimiento.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Qué es obligación y qué es costumbre buena',
      alt: 'Seis partes del ciclo con lo que pide la Resolución 1160 y lo que añade la práctica de quien audita.',
      columnas: ['Parte del ciclo', 'Lo que pide la Resolución 1160', 'Lo que añadimos por práctica'],
      filas: [
        ['Equipo', 'La dirección escoge personas expertas, de adentro o de afuera', 'Que nadie audite su propio trabajo'],
        ['Instrucciones', 'Escritas, con quince temas', 'Un plan de la visita con horas'],
        ['Frecuencia', 'Autoinspección al menos una vez al año', 'Confirmar que el proceso esté ocurriendo'],
        ['Reporte', 'Resultados, evaluación con conclusiones y acciones', 'Decir también qué no se alcanzó a ver'],
        ['Dirección', 'Evalúa el reporte y las acciones', 'Una reunión corta para explicárselo'],
        ['Seguimiento', 'Debe ser efectivo', 'Volver cuando el problema podría repetirse'],
      ],
      nota: 'La norma habla de autoinspección en plantas de medicamentos. En otras empresas revisa la regla que te aplica.',
      fuente: 'Resolución 1160 de 2016, Anexo 1, numerales 8.2 a 8.6 [2].',
    },
    {
      tipo: 'grafico', despuesDe: 5,
      titulo: 'Seis laboratorios de Nigeria, antes y después',
      alt: 'Barras con el cumplimiento de dos temas al comienzo y al final. Auditoría interna, de 4 a 76 por ciento. Manejo de incidentes, de 15 a 81 por ciento.',
      eje: 'Cumplimiento de la lista, en porcentaje',
      barras: [
        { etiqueta: 'Auditoría interna, al comienzo', valor: 4, rotulo: '4 %', tono: 'alto' },
        { etiqueta: 'Auditoría interna, al final', valor: 76, rotulo: '76 %', tono: 'bien' },
        { etiqueta: 'Manejo de incidentes, al comienzo', valor: 15, rotulo: '15 %', tono: 'alto' },
        { etiqueta: 'Manejo de incidentes, al final', valor: 81, rotulo: '81 %', tono: 'bien' },
      ],
      nota: 'Hubo capacitación y acompañamiento entre las mediciones. No hubo grupo de comparación: no se puede saber cuánto se debió a las auditorías.',
      fuente: 'Mbah y colaboradores, 2014 [6].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'dato', dato: '1 de 6',
      titulo: 'Uno retrocedió',
      texto: 'De los seis laboratorios, uno perdió 26 puntos entre la segunda y la tercera medición [6]. Se supo porque alguien volvió a medir. Sin esa tercera visita, el informe diría que todo iba bien.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Te confirman la visita para el jueves. Agregan: «Ese día la jefa le muestra todo; el personal estará en inventario». ¿Qué haces?',
      opciones: [
        { texto: 'Voy el jueves, porque la jefa conoce el área mejor que nadie.', correcta: false, retro: 'La conoce, y su versión importa. Pero vas a oír cómo debería hacerse el trabajo, sin ver a quien lo hace.' },
        { texto: 'Pido otro día, u otro turno, en que el personal esté trabajando.', correcta: true, retro: 'Falta una de las cuatro condiciones: la gente. Moverla ahora cuesta un correo. Descubrirlo allá cuesta la visita.' },
        { texto: 'Cancelo la auditoría y anoto que el área no quiso colaborar.', correcta: false, retro: 'Un inventario es una razón normal. Anotar mala voluntad sin haber preguntado rompe la confianza antes de empezar.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Alguien dice: «La ISO 19011 nos obliga a hacer la autoinspección con reporte y seguimiento». ¿Qué le aclaras?',
      opciones: [
        { texto: 'Que tiene razón, porque una guía internacional está por encima de la norma local.', correcta: false, retro: 'Una guía voluntaria no está por encima de una resolución. Ayuda a cumplirla con orden.' },
        { texto: 'Que ninguna de las dos obliga, porque ambas son recomendaciones de buenas prácticas.', correcta: false, retro: 'La Resolución 1160 sí obliga a las plantas de medicamentos. Lo voluntario es la guía ISO.' },
        { texto: 'Que eso lo exige la Resolución 1160, y que la ISO orienta sobre cómo hacerlo.', correcta: true, retro: 'La resolución dice qué debe existir. La guía ofrece un camino para llegar. Conviene citar cada una por lo que es.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'La visita, contada desde el otro lado', texto: 'Si quieres ver el recorrido completo en una lectura corta, este artículo explica qué es una auditoría y cómo se realiza.', boton: 'Leer el artículo', ruta: '/articulos/que-es-una-auditoria-y-como-se-realiza' },
    { titulo: 'Repasa antes de escribir tu plan', texto: 'La próxima clase es sobre el plan. Unas preguntas de calidad farmacéutica te ayudan a llegar con las bases frescas.', boton: 'Resolver el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Una fecha que no se puede mover',
    enunciado: 'La misma empresa tiene otra visita pendiente: el área de lavado de tanques. Está programada para el 14 de noviembre y el informe se necesita antes de fin de año. A dos semanas de la fecha, avisan que ese día solo habrá un tanque por lavar, a las cuatro de la mañana. Eulalia tiene que decidir qué hace con la visita.',
    pasos: [
      { titulo: 'Volver al objetivo', accion: 'Lee lo que se quería averiguar: «¿el lavado de tanques se hace y se registra como está escrito?».', porque: 'La fecha se decide por la pregunta. Si la pregunta fuera sobre compras, la hora del lavado no importaría.' },
      { titulo: 'Pasar las cuatro preguntas', accion: 'Proceso: ocurre, pero a las cuatro. Gente: dos operarios del turno de noche. Registros: disponibles. Objetivo: claro.', porque: 'Tres respuestas son buenas y una depende de la hora. Eso se arregla sin mover el día.' },
      { titulo: 'Acomodar la jornada', accion: 'Pide permiso para entrar a las tres y cuarenta. Deja los documentos para la tarde anterior.', porque: 'Un solo lavado bien visto dice más que veinte registros leídos a las diez de la mañana.' },
      { titulo: 'Decir el límite', accion: 'Anota desde ya que se observó un tanque y un turno, y que los demás se revisaron en registros.', porque: 'Quien lea el informe debe saber de dónde salió la conclusión y hasta dónde alcanza.' },
      { titulo: 'Reservar el seguimiento', accion: 'Aparta una mañana de febrero en el mismo correo.', porque: 'Lo que no tiene fecha se olvida. Pedirla después cuesta el doble.' },
    ],
    conclusion: 'La visita se hizo el 14, de madrugada. El informe salió a tiempo y decía con todas las letras que la observación fue de un solo lavado.',
  },
  practica: {
    titulo: 'La fecha de tu próxima auditoría', objetivo: [2, 3],
    enunciado: 'Vas a auditar la recepción de materias primas de un laboratorio pequeño. Te proponen el lunes a las nueve. Averiguas que los camiones llegan los martes y los jueves entre seis y ocho de la mañana. La persona que recibe trabaja sola y está en vacaciones hasta el miércoles.',
    preguntas: [
      '¿Cuál de las cuatro condiciones falla el lunes?',
      '¿Qué fecha y qué hora propondrías, y por qué?',
      'Si la gerencia insiste en el lunes, ¿qué dejarías escrito?',
    ],
    pistas: [
      'Haz una fila por condición: proceso, gente, acceso y objetivo.',
      'El primer día de regreso de vacaciones no siempre es el mejor para que te muestren algo.',
      'Una visita de documentos es válida si nadie la presenta como otra cosa.',
    ],
    solucion: [
      '**Fallan dos:** el lunes no llega ningún camión y no está quien recibe.',
      '**Propuesta razonable:** el jueves a las cinco y cuarenta y cinco. Hay camión, hay persona y ella ya lleva un día de vuelta. El martes tiene camión, pero no tiene a la persona de siempre. Podría servir otro día, si lo que quieres ver es cómo se cubre su ausencia.',
      '**Si es el lunes:** «Se revisaron documentos y el área. No se observó una recepción. Queda pendiente para tal fecha». Con eso nadie leerá más de lo que hubo.',
      'La Resolución 1160 pide la autoinspección, su reporte y su seguimiento. No te dice a qué hora ir. Esa parte es criterio tuyo.',
    ],
  },
  caso: {
    titulo: 'El informe ya está firmado', objetivo: [1, 4],
    contexto: 'El informe de los sobres se entregó el 3 de octubre. La dirección lo leyó, aprobó una recomendación y la persona encargada respondió por correo: «Procedimiento actualizado, acción cerrada». El 20 de octubre, alguien de calidad le propone a Eulalia archivar la auditoría para mostrar un buen indicador del mes.',
    pregunta: '¿Qué hace Eulalia?',
    opciones: [
      { texto: 'La archiva, porque el informe se entregó y la dirección ya lo evaluó.', correcta: false, retro: 'Se cumplieron cinco etapas. Falta saber si la instrucción nueva se usa cuando la selladora arranca.' },
      { texto: 'Pide una copia del procedimiento firmado y con eso la da por terminada.', correcta: false, retro: 'El documento prueba que se escribió. Todavía no prueba que alguien lo haya usado en un arranque.' },
      { texto: 'La deja abierta hasta revisar el próximo arranque después de un mantenimiento.', correcta: true, retro: 'Ese es el momento en que el problema podría volver. Verlo resuelto allí es lo que hace efectivo el seguimiento.' },
      { texto: 'La reabre completa y repite la visita desde la primera etapa.', correcta: false, retro: 'No hace falta. La duda es pequeña y concreta: un arranque. Repetir todo gasta horas que otra área necesita.' },
    ],
  },
  errores: [
    { error: 'Confirmar la fecha sin preguntar si el proceso estará funcionando.', correccion: 'Pregunta por el día y por la hora. Una línea apagada solo te deja ver documentos.' },
    { error: 'Llamar auditoría de la línea a una visita que fue de papeles.', correccion: 'Escribe lo que se vio y lo que no. Una revisión de documentos vale por lo que es.' },
    { error: 'Creer que la ISO 19011 es la norma que obliga.', correccion: 'Para una planta de medicamentos en Colombia, la obligación está en la Resolución 1160 [2]. La ISO es una guía.' },
    { error: 'Dar por terminado el trabajo cuando se entrega el informe.', correccion: 'Falta comprobar que lo recomendado se hizo y que funcionó. Ponle fecha desde el principio.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Di las seis etapas en orden.', respuesta: 'Iniciar, preparar, realizar, informar, completar y hacer seguimiento.' },
    { objetivo: 1, pregunta: '¿En cuál etapa se dañó el primer martes de Girardot?', respuesta: 'En la de iniciar. Nadie preguntó si la línea estaría trabajando ese día.' },
    { objetivo: 2, pregunta: '¿Cuáles son las cuatro preguntas antes de confirmar una fecha?', respuesta: 'Si el proceso estará ocurriendo, si estará la gente que lo hace, si se podrá ver lo necesario y si está claro qué se quiere averiguar.' },
    { objetivo: 3, pregunta: '¿Qué tres cosas pide la Resolución 1160 en el reporte?', respuesta: 'Los resultados, la evaluación con sus conclusiones y las acciones recomendadas.' },
    { objetivo: 4, pregunta: '¿Qué enseñó el laboratorio de Nigeria que perdió 26 puntos?', respuesta: 'Que una mejora puede devolverse, y que solo se nota si alguien vuelve a medir.' },
  ],
  resumen: [
    'La visita es la parte visible. El ciclo tiene **seis etapas** y empieza con una llamada [1].',
    'Antes de confirmar, pregunta por **el proceso, la gente, el acceso y el objetivo**.',
    'La Resolución 1160 pide instrucciones escritas, reporte y **seguimiento efectivo** [2].',
    'Lo que no se pudo ver también va en el informe.',
    'La auditoría termina cuando compruebas que **el problema no volvió**.',
  ],
  referencias: [
    F.ISO19011('Prólogo e índice de la vista previa pública. La norma completa es de pago'),
    F.R1160('Anexo 1, numerales 8.1 a 8.7, y guía de inspección, numerales 8.3 a 8.8.6'),
    F.Q9('Anexo II.1, auditoría e inspección'),
    F.GRANDAL,
    F.HABTU,
    F.MBAH,
  ],
  keywords: [
    'etapas de una auditoría', 'ciclo de la auditoría', 'cómo se hace una auditoría interna', 'viabilidad de la auditoría',
    'autoinspección Resolución 1160', 'informe de auditoría farmacéutica', 'seguimiento de auditoría', 'ISO 19011 2026',
  ],
};
