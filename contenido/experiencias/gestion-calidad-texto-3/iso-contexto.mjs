/**
 * Clase 18. No tenemos el texto de ISO 9001:2026 y iso.org no abrió desde aquí.
 * Lo que se dice de la norma viene de extractos que el buscador mostró de las
 * páginas y folletos públicos de iso.org (presentación, ficha, «How to use it»,
 * «Myths and facts» y la página de normas de sistemas de gestión) y del índice de la vista previa
 * del organismo esloveno (SIST). No se citan numerales ni requisitos.
 * Leídas: ICH Q10, secciones 1.5, 1.7, 2.7 y 4.2; Resolución 1403 de 2007,
 * artículos 1 y 17; Decreto 780 de 2016, artículo 2.5.3.10.12.
 *
 * Fechas de transición: las que publica iso.org (31-mar-2027, 31-mar-2028 y
 * 30-sep-2029). Otros organismos dan una fecha final un poco distinta.
 * El caso de Ibagué, la tabla y las preguntas de filtro son elaboración nuestra.
 */
import { ISO_PAGINA, ISO_USO, ISO_ARMONIZADA, SIST, ISO_FICHA, ISO_MITOS, Q10, R1403, D780 } from './fuentes.mjs';

export default {
  titulo: 'Estructura armonizada de ISO 9001:2026, contexto y partes interesadas',
  estiloCitas: 'vancouver',
  duracion: 20,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Dejamos por un rato el mundo de los medicamentos y abrimos una norma que sirve para cualquier empresa: ISO 9001, en su edición de 2026. Vamos a ver cómo está armada y por qué empieza con dos preguntas que parecen de otra oficina. ¿Dónde estamos parados? ¿A quién le importa lo que hacemos? Vas a ver que una bodega de medicamentos las necesita tanto como un banco.' },
  objetivo: 'El objetivo de hoy es que entiendas el esqueleto de la norma y sepas hacer dos cosas con él: describir el contexto de tu empresa con lo que de verdad pesa, y decidir qué partes interesadas debe atender tu sistema de calidad.',
  gancho: {
    titulo: 'Sesenta renglones que no sirvieron',
    texto: 'Betty dirige la parte técnica de un operador logístico de Ibagué que almacena y transporta medicamentos. Un hospital le pidió avanzar hacia ISO 9001. Alguien le pasó una plantilla para el contexto y la llenó con juicio: sesenta renglones. Inflación, globalización, trabajo en equipo, competencia. Quedó impecable. Una semana después se cerró la vía por un derrumbe, y un camión con vacunas estuvo nueve horas detenido. Betty volvió a la matriz para ver qué decía sobre la carretera. No decía nada. ¿Cómo se llena una hoja con sesenta cosas y se olvida la única que importaba?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Tres personas de uniforme y bata revisan cajas en una mesa de recepción; una usa un lector de códigos y otra, una tableta.',
      pie: 'Quien recibe un medicamento necesita comprobar qué es, de dónde viene y cómo viajó. Esa necesidad entra al sistema de calidad de quien lo entrega.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/tableta-con-cruz-azul-escondida.webp', ancho: 786, alto: 371,
      alt: 'Tabletas blancas sobre papel milimetrado. Una muestra una cruz azul en su interior; dos partidas dejan ver una franja azul.',
      pie: 'Una tableta experimental con una marca escondida. Entera, se ve blanca. Al partirla aparece una línea azul: es la cruz que lleva por dentro, visible a la derecha del panel A. Sirve para comprobar que es auténtica. La idea responde a una necesidad que comparten pacientes, hospitales y autoridades: estar seguros de que el medicamento es el que dice ser. Es una propuesta de investigación, no una marca de uso comercial.',
      credito: { fuente: 'Schwarz N, Enke M, Gruschwitz FV, et al. Pharmaceutics. 2024;16(3):368, figura 4', url: 'https://doi.org/10.3390/pharmaceutics16030368', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/codigos-qr-grabados-en-tabletas.webp', ancho: 730, alto: 302,
      alt: 'Cuatro tabletas azules con códigos QR grabados. Arriba se ven completas; debajo, los mismos códigos ampliados.',
      pie: 'Cuatro códigos QR grabados con láser sobre tabletas azules. En la fila superior, la tableta entera; en la inferior, el mismo código más cerca. Los dos de la derecha guardan más información en casi el mismo espacio, y por eso los puntos se montan unos sobre otros. Es una buena imagen de lo que pasa con una matriz de contexto: cuanto más metes, menos se lee. Son pruebas de laboratorio.',
      credito: { fuente: 'Shammout H, Hopp B, Smausz T, et al. Pharmaceutics. 2026;18(1):73, figura 9', url: 'https://doi.org/10.3390/pharmaceutics18010073', licencia: 'CC BY 4.0', cambios: 'Recorte: dos filas superiores.' },
    },
  ],
  activacion: [
    { pregunta: 'Nombra tres cosas de afuera de tu empresa que, si cambian mañana, afectarían la calidad de lo que haces.', respuesta: 'Guarda tu lista. Al final de la clase vas a comprobar si pasa el filtro.' },
    { pregunta: '¿Quiénes son las partes interesadas de una bodega de medicamentos, además del cliente que paga?', respuesta: 'Muchas más de las que se suelen anotar: la persona que va a tomar el medicamento, la autoridad sanitaria, quien conduce el camión, el laboratorio dueño del producto.' },
  ],
  objetivos: [
    'Describir la estructura que comparten las normas ISO de gestión y para qué sirve.',
    'Ubicar qué cambió en 2026 y hasta cuándo vale un certificado de la edición anterior.',
    'Escribir un contexto breve, con hechos que afecten la calidad.',
    'Decidir qué partes interesadas atiende el sistema y qué necesidad de cada una se vuelve requisito.',
  ],
  conceptos: [
    { icono: 'Layers', termino: 'Estructura armonizada', definicion: 'Esqueleto común de las normas ISO de sistemas de gestión: mismos capítulos, mismos títulos y términos compartidos [1].' },
    { icono: 'Globe', termino: 'Contexto', definicion: 'Lo que ocurre afuera y adentro de la empresa y puede afectar lo que su sistema de calidad quiere lograr [2].' },
    { icono: 'Users', termino: 'Parte interesada', definicion: 'Quien puede afectar al sistema de calidad o verse afectado por él: clientes, autoridades, trabajadores, proveedores, sociedad [2].' },
    { icono: 'Target', termino: 'Alcance', definicion: 'Hasta dónde llega el sistema: qué sedes, servicios y procesos cubre.' },
  ],
  mapa: {
    centro: 'Contexto con sentido',
    ramas: [
      { titulo: 'El esqueleto', icono: 'Layers', nodos: ['Igual en todas las normas ISO de gestión', 'Facilita integrarlas', 'Siete capítulos de trabajo'] },
      { titulo: 'Afuera', icono: 'Globe', nodos: ['Vías y clima', 'Normas', 'Mercado y proveedores'] },
      { titulo: 'Adentro', icono: 'Building2', nodos: ['Personas', 'Equipos', 'Forma de trabajar'] },
      { titulo: 'A quién le importa', icono: 'Users', nodos: ['Quién es', 'Qué necesita', '¿Se vuelve requisito?'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un esqueleto que se repite',
      parrafos: [
        'Si abres dos normas ISO de gestión, una de calidad y otra de ambiente, vas a notar algo curioso. Tienen los mismos capítulos, en el mismo orden y con los mismos nombres. Ese parecido tiene nombre: **estructura armonizada**, y la ISO la usa en todas sus normas de sistemas de gestión [1].',
        '¿Cuáles son esos capítulos? Los primeros presentan la norma y sus términos. Después vienen siete de trabajo: **contexto, liderazgo, planificación, apoyo, operación, evaluación del desempeño y mejora** [3]. Léelos otra vez, despacio. Cuentan una historia. Primero mira dónde estás. Luego decide quién dirige y hacia dónde. Consigue lo que necesitas, haz el trabajo, mide cómo te fue y corrige.',
        '¿Y para qué sirve que se repita? Imagina que tu empresa también quiere trabajar el tema ambiental o la seguridad en el trabajo. En lugar de tres sistemas, puedes tener uno. Un solo análisis de contexto, una sola reunión de la dirección, un solo control de documentos. Cada tema añade lo suyo.',
        'Una aclaración necesaria. En esta clase vas a aprender la lógica de la norma con lo que la propia ISO publica de forma abierta. El texto completo **se compra**, a la ISO o al organismo de normalización de cada país. Si tu empresa la va a implementar, tener la norma en la mano es el primer paso. Ni un curso ni un resumen la reemplazan.',
      ],
    },
    {
      titulo: 'Qué trajo la edición de 2026',
      parrafos: [
        'La edición anterior era de 2015. La nueva se publicó el **16 de septiembre de 2026**. La ISO la presenta como una evolución: mantiene los capítulos y sobre todo aclara lo que ya se pedía, sin traer una carga grande de requisitos nuevos [4,5].',
        '¿Dónde puso el acento? En la responsabilidad de la dirección, en la cultura de calidad y en el comportamiento ético. Separó el trabajo con los riesgos del trabajo con las oportunidades. También añadió un anexo que explica los términos y la intención de cada parte [4,5]. A esos temas les dedicamos las dos clases que siguen.',
        'Quien ya tiene un certificado de 2015 no se queda en el aire. Hay un período de transición. Según la ISO, los certificados anteriores valen hasta el **30 de septiembre de 2029** [4]. Suena lejano. Pero una empresa necesita un ciclo completo para ajustar, auditarse y corregir. Pregúntale la fecha exacta a tu organismo de certificación, y no la dejes para el último año.',
      ],
    },
    {
      titulo: 'Contexto: lo que pesa, afuera y adentro',
      parrafos: [
        'La norma arranca por el contexto porque un sistema de calidad no vive en el aire. La ISO sugiere mirar los factores internos y externos que afectan lo que quieres lograr, y pone ejemplos: el mercado, las exigencias legales, las presiones en la cadena de suministro, los asuntos del clima [2].',
        'El **clima** merece un comentario. Las organizaciones tienen que preguntarse si el cambio climático es un asunto pertinente para su sistema de calidad [6]. En una bodega de Ibagué, con carreteras de montaña y medicamentos que no toleran el calor, la respuesta sale sola. En otra empresa podría ser que no. Lo que se pide es pensarlo.',
        'ICH Q10 llega al mismo punto por otro camino. Recomienda que la dirección vigile lo que puede afectar al sistema: normas que vienen, innovaciones, cambios en el negocio o en la propiedad de un producto [7]. Distinto vocabulario, la misma ventana abierta hacia afuera.',
        'Ahora sí, ¿por qué fallaron los sesenta renglones de Betty? Porque describían el mundo, no su empresa. «Globalización» no cambia nada en la bodega el lunes. «La vía se cierra varias veces por temporada de lluvias y no tenemos ruta alterna» sí. Un buen factor de contexto **tiene consecuencias**. Si al leerlo no se te ocurre qué hacer distinto, bórralo.',
      ],
    },
    {
      titulo: 'Partes interesadas: quién y qué necesita',
      parrafos: [
        'La segunda pregunta es a quién le importa. Una parte interesada es quien puede afectar tu sistema o verse afectado por él. La ISO menciona clientes, autoridades, trabajadores, proveedores, dueños y la sociedad en general. Propone tres pasos: identificarlas, entender qué necesitan y esperan, y **decidir** cuáles de esas necesidades va a atender tu sistema [2].',
        'El tercer paso es el que casi nadie hace. La lista se queda en nombres. Pero no todo lo que alguien espera se convierte en obligación. Hay necesidades que ya son ley: esas entran siempre. Otras son voluntarias, y se vuelven compromiso cuando tu empresa las acepta, por ejemplo en un contrato [1].',
        'En el sector farmacéutico hay una parte interesada que se olvida con facilidad, porque no firma contratos ni manda correos: **la persona que va a tomar el medicamento**. El operador logístico no la conoce. Su cliente es el hospital. Pero si la cadena de frío se rompe, la afectada es ella. Q10 la nombra primero cuando habla de para quién se hace un producto con calidad [7].',
        '¿Cómo averiguas lo que necesita cada quien? Preguntando, y mirando lo que ya tienes. Las quejas dicen qué les duele a los clientes. Los contratos dicen qué prometiste. Los informes de inspección dicen qué le preocupa a la autoridad. Y una charla de diez minutos con quien conduce el camión puede enseñarte más de la ruta que cualquier encuesta.',
        'Y aquí la norma colombiana te da una mano. Todo establecimiento farmacéutico tiene que contar con un sistema de gestión de la calidad. Ese sistema debe identificar, como mínimo, a sus **usuarios y destinatarios** con su nivel de satisfacción, y a sus proveedores [8,9]. Así que buena parte de esta tarea ya era tuya, con o sin ISO.',
      ],
    },
    {
      titulo: 'De la lista a la decisión',
      parrafos: [
        '¿Cómo se pasa de una lista a algo útil? Te propongo un filtro de tres preguntas. Es nuestro, no de la norma. **¿Esto puede cambiar la calidad de lo que entregamos? ¿Qué haríamos distinto si lo tomamos en serio? ¿Quién lo va a vigilar?** Lo que no pase las tres se queda por fuera, sin remordimiento. La propia ISO recuerda que no hay una forma única de aplicar la norma, y que cada organización la ajusta a lo que es [2].',
        'Con ese filtro, la matriz de Betty bajó de sesenta renglones a siete. La vía encabeza la lista. Le siguen los cortes de energía en la zona, la llegada de dos clientes con productos de cadena de frío y la rotación de conductores. Cada uno tiene un responsable y una acción que alguien ya empezó.',
        'Falta decir hasta dónde llega el sistema. Eso es el **alcance**: qué sedes, qué servicios, qué procesos. La recomendación es que sea claro y que no engañe a quien lo lee. Si la bodega de Ibagué está adentro y la de otra ciudad no, se escribe. Un cliente que descubre después una sede por fuera pierde la confianza en todo lo demás.',
        'Y la última idea, la más sencilla. El contexto **cambia**. Un documento con fecha de hace tres años describe una empresa que ya no existe. Revísalo cuando pase algo importante: un cliente nuevo, una norma nueva, un derrumbe. No hace falta esperar a la auditoría.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Los siete capítulos de trabajo, contados como una historia',
      alt: 'El contexto dice dónde estás; el liderazgo y la planificación, hacia dónde vas; apoyo y operación, cómo; evaluación y mejora, qué corriges.',
      nodos: [
        { icono: 'MapPin', titulo: 'Contexto', texto: '¿Dónde estamos parados y a quién le importa?', tono: 'alerta' },
        { icono: 'Flag', titulo: 'Liderazgo', texto: '¿Quién dirige y con qué compromiso?', tono: 'normal' },
        { icono: 'Route', titulo: 'Planificación', texto: '¿Qué buscamos y qué puede pasar en el camino?', tono: 'normal' },
        { icono: 'Users', titulo: 'Apoyo', texto: '¿Qué personas, equipos e información hacen falta?', tono: 'normal' },
        { icono: 'Settings', titulo: 'Operación', texto: '¿Cómo hacemos el trabajo cada día?', tono: 'normal' },
        { icono: 'LineChart', titulo: 'Evaluación y mejora', texto: '¿Cómo nos fue y qué corregimos? En la norma son dos capítulos.', tono: 'bien' },
      ],
      fuente: 'títulos tomados del índice público de la norma [3]; las preguntas son nuestras.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'El paso de la edición de 2015 a la de 2026',
      alt: 'La norma se publicó en septiembre de 2026; desde marzo de 2028 solo se certifica con ella y los certificados viejos valen hasta septiembre de 2029.',
      hitos: [
        { cuando: '16 sep 2026', titulo: 'Se publica', texto: 'ISO 9001:2026 reemplaza a la de 2015.', tono: 'normal' },
        { cuando: '31 mar 2027', titulo: 'Certificadores listos', texto: 'Fecha prevista para que los organismos estén preparados para auditarla.', tono: 'normal' },
        { cuando: '31 mar 2028', titulo: 'Certificados nuevos', texto: 'Desde aquí, los primeros certificados acreditados se dan solo con la edición de 2026.', tono: 'alerta' },
        { cuando: '30 sep 2029', titulo: 'Fin de la transición', texto: 'Dejan de valer los certificados de 2015.', tono: 'alto' },
      ],
      fuente: 'calendario publicado por la ISO [4]. Confirma la fecha con tu organismo de certificación.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Las partes interesadas de la bodega de Ibagué',
      alt: 'Paciente, hospital, autoridad, laboratorio, conductores y vecinos, con lo que necesita cada uno y si se vuelve requisito.',
      columnas: ['¿Quién?', '¿Qué necesita?', '¿Se vuelve requisito?', '¿Qué cambia en la bodega?'],
      filas: [
        ['Persona que usa el medicamento', 'Que llegue en buen estado', '**Sí**, por norma', 'Control de temperatura en almacén y en ruta'],
        ['Hospital', 'Entregas completas y aviso de retrasos', 'Sí, por contrato', 'Regla de aviso en menos de una hora'],
        ['Autoridad sanitaria', 'Condiciones y registros en orden', '**Sí**, por norma', 'Registros disponibles y revisados'],
        ['Laboratorio dueño del producto', 'Datos de temperatura de cada viaje', 'Sí, por contrato', 'Envío del registro con cada entrega'],
        ['Conductores', 'Saber qué hacer si la vía se cierra', 'Sí, decisión propia', 'Guía de una página y teléfono de respaldo'],
        ['Vecinos', 'Menos ruido de camiones en la noche', 'Se evalúa', 'Se atiende, pero por fuera del sistema de calidad'],
      ],
      nota: 'Es un ejemplo nuestro. Tu lista tendrá otros nombres.',
      fuente: 'pasos propuestos por la ISO [2]; exigencia colombiana sobre usuarios y proveedores [8].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'La prueba del lunes',
      texto: 'Lee cada renglón de tu contexto y pregunta: **¿qué haríamos distinto el lunes por esto?** Si la respuesta es «nada», no es contexto. Es relleno.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: [1, 2],
      pregunta: 'Una empresa tiene certificado ISO 9001:2015 y quiere sumar la norma ambiental. Un asesor propone dos sistemas aparte. ¿Qué le dirías?',
      opciones: [
        { texto: 'Que espere a 2029, porque su certificado actual ya no vale.', correcta: false, retro: 'Su certificado vale durante la transición, según la ISO hasta el 30 de septiembre de 2029 [4]. Esperar hasta el final sería mala idea.' },
        { texto: 'Que las dos comparten estructura y caben en un solo sistema.', correcta: true, retro: 'Para eso existe la estructura armonizada [1]. Un contexto, una revisión por la dirección y un control de documentos pueden servir a las dos.' },
        { texto: 'Que tiene razón, porque cada norma usa capítulos diferentes.', correcta: false, retro: 'Los capítulos y sus títulos son los mismos. Cambia lo específico de cada tema.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'El hospital pide que le avisen los retrasos en menos de una hora, y Betty lo acepta en el contrato. ¿Qué es eso para el sistema?',
      opciones: [
        { texto: 'Un compromiso que ya hace parte de lo que debe cumplir.', correcta: true, retro: 'Eso es. Era una expectativa. Al aceptarla se volvió requisito, y necesita una regla, un responsable y un registro.' },
        { texto: 'Una expectativa que se anota, porque ninguna ley lo pide.', correcta: false, retro: 'No viene de la ley, pero la empresa la aceptó. Lo que se firma, se cumple.' },
        { texto: 'Un asunto comercial que le toca resolver al área de ventas.', correcta: false, retro: 'Ventas lo negoció, pero cumplirlo depende de la operación. Si no entra al sistema, el primer retraso lo va a mostrar.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Afirma lo que exige la norma colombiana', texto: 'Antes de sumar ISO conviene tener clara la regulación sanitaria. Compruébalo con este examen corto y sus explicaciones.', boton: 'Hacer el examen regulatorio', ruta: '/examenes/examen-de-asuntos-regulatorios' },
    { titulo: 'Ponlo en práctica con preguntas', texto: 'Desviaciones, proveedores y riesgos en diez preguntas. Al resolverlas, piensa qué parte interesada está detrás de cada una.', boton: 'Practicar ahora', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'De «desastres naturales» a una decisión',
    enunciado: 'En la matriz de Betty había un renglón que decía «desastres naturales: impacto alto». Nadie hizo nada con él. Después del derrumbe, ella lo reescribe. El año pasado la vía principal se cerró seis veces, y en dos de ellas el transporte llevaba productos de cadena de frío. Las neveras mantienen la temperatura ocho horas. El último cierre duró nueve.',
    pasos: [
      { titulo: 'Convertirlo en un hecho', accion: 'Escribe: «La vía se cerró seis veces el año pasado, y el último cierre duró nueve horas».', porque: 'Un hecho con números se puede discutir. «Desastres naturales» no.' },
      { titulo: 'Conectarlo con la calidad', accion: 'Compara: las neveras aguantan **ocho horas** y el cierre duró **nueve**. Falta una hora.', porque: 'Ahí está la consecuencia. Si no afectara al medicamento, sería un problema de transporte, no de calidad.' },
      { titulo: 'Ver a quién le importa', accion: 'Paciente, hospital, laboratorio y conductor. Los cuatro aparecen en la lista de partes interesadas.', porque: 'El contexto y las partes interesadas se leen juntos: uno dice qué pasa y las otras, a quién le duele.' },
      { titulo: 'Decidir', accion: 'Neveras de doce horas para la cadena de frío, un punto de respaldo en la ruta y una regla de aviso.', porque: 'La decisión tiene costo, así que la aprueba la dirección. Con el dato de la hora que falta, la conversación es corta.' },
    ],
    conclusion: 'El renglón nuevo cabe en dos líneas: «Cierres de vía de hasta nueve horas; las neveras protegen ocho. Se cambian las de cadena de frío y se define un punto de respaldo. Responsable: transporte». Eso es contexto que trabaja.',
  },
  practica: {
    titulo: 'El contexto de una droguería', objetivo: [3, 4],
    enunciado: 'Una droguería de Ibagué, cerca de un hospital, quiere escribir su contexto en una hoja. Tiene estas notas: «crisis mundial», «el hospital cambió de sistema y las fórmulas ahora llegan por correo», «la nevera tiene once años», «hay que trabajar con amor», «dos de las cuatro personas del equipo entraron este mes» y «los adultos mayores del barrio piden que les expliquemos con letra grande».',
    preguntas: [
      '¿Qué notas pasan la prueba del lunes?',
      'Escoge una y escríbela como un hecho con su consecuencia.',
      '¿Qué parte interesada aparece y qué necesidad convertirías en compromiso?',
    ],
    pistas: [
      'Descarta lo que podría decir cualquier empresa del mundo.',
      'Usa la forma: qué pasa, qué puede causar y quién lo vigila.',
      'La letra grande no la pide una ley. Eso no la hace menos importante.',
    ],
    solucion: [
      '**Pasan cuatro:** las fórmulas por correo, la nevera, el equipo nuevo y los adultos mayores. «Crisis mundial» y «trabajar con amor» no llevan a ninguna acción concreta.',
      '**Un ejemplo:** «Desde este mes las fórmulas llegan por correo. Una puede quedarse sin leer o confundirse. Se revisa el buzón a horas fijas y se confirma cada una. Responsable: la persona de turno».',
      '**La parte interesada:** los adultos mayores del barrio, usuarios directos. La norma ya pide conocer a los usuarios y su satisfacción [8]. Entregar las indicaciones en letra grande puede volverse un compromiso escrito de la droguería.',
      'Si escogiste la nevera, revisa que tu frase diga qué medicamentos guarda y qué harías si falla un domingo.',
    ],
  },
  caso: {
    titulo: 'La sede que no aparece', objetivo: [3, 4],
    contexto: 'Betty termina el contexto y redacta el alcance. La empresa tiene otra bodega más pequeña, en otra ciudad, que todavía no controla la humedad como debería. El gerente propone: «Pongamos que el sistema cubre “el almacenamiento y transporte de medicamentos”. No es mentira, y nos evitamos preguntas».',
    pregunta: '¿Qué le aconsejas a Betty?',
    opciones: [
      { texto: 'Dejarlo así, porque la frase es cierta y suficientemente general.', correcta: false, retro: 'Quien la lea va a entender que incluye las dos bodegas. Un alcance que confunde a propósito rompe la confianza cuando se descubre.' },
      { texto: 'Esperar a que la segunda bodega esté lista para empezar con todo.', correcta: false, retro: 'No hace falta frenar. Se puede avanzar con una sede si queda claro cuál es.' },
      { texto: 'Nombrar la sede cubierta y abrir un plan para corregir la otra.', correcta: true, retro: 'Es claro y honesto. Y algo más: la segunda bodega tiene que cumplir la norma sanitaria, esté o no en el alcance de ISO [8,9].' },
      { texto: 'Incluir las dos y explicar el problema de humedad en la auditoría.', correcta: false, retro: 'Declararía como cubierto algo que todavía no funciona. Primero se corrige y después se incluye.' },
    ],
  },
  errores: [
    { error: 'Llenar el contexto con palabras que sirven para cualquier empresa.', correccion: 'Escribe hechos tuyos, con cifras y consecuencias. Siete buenos valen más que sesenta.' },
    { error: 'Hacer la lista de partes interesadas y no decidir nada con ella.', correccion: 'Para cada una, define qué necesita y si eso entra como requisito. Ahí está el valor.' },
    { error: 'Olvidar a la persona que usa el medicamento porque no es el cliente directo.', correccion: 'Es quien recibe el daño si algo falla. Va de primera en la lista.' },
    { error: 'Implementar la norma con resúmenes de internet.', correccion: 'Consigue el texto oficial. Un resumen, incluida esta clase, te da la lógica, no los requisitos.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué es la estructura armonizada y qué ventaja da?', respuesta: 'El esqueleto común de las normas ISO de sistemas de gestión. Permite integrar calidad, ambiente y seguridad en un solo sistema.' },
    { objetivo: 1, pregunta: 'Nombra los siete capítulos de trabajo en orden.', respuesta: 'Contexto, liderazgo, planificación, apoyo, operación, evaluación del desempeño y mejora.' },
    { objetivo: 2, pregunta: 'Según la ISO, ¿hasta cuándo valen los certificados de la edición de 2015?', respuesta: 'Hasta el 30 de septiembre de 2029. Conviene confirmar la fecha con el organismo de certificación.' },
    { objetivo: 3, pregunta: '¿Cómo reconoces un buen factor de contexto?', respuesta: 'Es un hecho propio, afecta la calidad y lleva a hacer algo distinto.' },
    { objetivo: 4, pregunta: '¿Cuándo una expectativa se vuelve requisito?', respuesta: 'Siempre que la pida la ley. Si es voluntaria, cuando la empresa la acepta, por ejemplo en un contrato.' },
  ],
  resumen: [
    'Las normas ISO de gestión comparten un **mismo esqueleto**. Eso permite un solo sistema.',
    'La edición de **2026** aclara más de lo que añade. La transición va hasta septiembre de **2029**, según la ISO.',
    'El contexto son **hechos con consecuencias**, afuera y adentro.',
    'De cada parte interesada interesa **qué necesita** y si eso **se vuelve requisito**.',
    'Para implementar ISO 9001 hace falta **la norma**, no un resumen.',
  ],
  referencias: [
    ISO_ARMONIZADA,
    ISO_USO,
    SIST,
    ISO_PAGINA,
    ISO_FICHA,
    ISO_MITOS,
    Q10('Secciones 1.5.1, 1.7 y 4.2'),
    R1403('Artículos 1 y 17'),
    D780('Artículo 2.5.3.10.12'),
  ],
  keywords: ['ISO 9001:2026', 'estructura armonizada', 'contexto de la organización', 'partes interesadas', 'transición ISO 9001 2015 a 2026', 'alcance del sistema de gestión', 'operador logístico de medicamentos', 'cambio climático ISO 9001', 'sistema de gestión de calidad farmacéutico', 'Resolución 1403 de 2007'],
};
