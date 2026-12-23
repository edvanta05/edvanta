/**
 * Clase 33, última del curso. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1), de donde salen la formalidad como continuo, los factores de
 * incertidumbre, importancia y complejidad, las características del nivel alto, las
 * responsabilidades de quien decide, la revisión del riesgo y la comunicación.
 * Leído en lo que se cita: ICH Q10, revisión por la dirección.
 * Solo resumen: Kostirko 2023, Wirtz 2021 y Haddad 2020. De Kostirko y Wirtz se miró
 * además la figura que se usa, con su leyenda.
 *
 * Límites: Kostirko es de salud pública y Wirtz de un hospital pediátrico. Ninguno es de
 * una planta farmacéutica: se usan como ideas trasladables, no como norma ni como prueba.
 * De Haddad solo se dice que propone competencias por rol; el modelo completo no se leyó.
 *
 * La política, los criterios de formalidad, el calendario, los indicadores y la plantilla de
 * informe son decisiones de cada empresa. Aquí se presentan como propuesta para adaptar.
 * La planta de Barbosa, sus personas y sus cifras son inventadas.
 */
import { Q9, KOSTIRKO, WIRTZ, Q10, HADDAD } from './fuentes.mjs';

export default {
  titulo: 'Diseño del programa de QRM de la empresa e informe de evaluación de riesgos',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: { texto: 'Te damos la bienvenida a la última clase del Curso de Gestión de Riesgos en la Calidad Farmacéutica. Ya sabes evaluar un riesgo, escoger una herramienta y defender una decisión. Falta una cosa: que eso no dependa de que tú estés. Hoy armamos el programa de la empresa, con sus reglas, su calendario y su plantilla de informe. Son nueve hojas que puedes empezar el lunes.' },
  objetivo: 'El objetivo de esta clase es que puedas armar el programa de gestión de riesgos de tu empresa, con reglas escritas, un registro vivo, un calendario de revisión y una plantilla de informe que otros puedan usar sin ti.',
  gancho: {
    titulo: 'Cuarenta evaluaciones en un cajón',
    texto: 'Matilde dirige la calidad de una planta en Barbosa, Antioquia. La auditoría empezó bien. Luego la auditora pidió algo sencillo: ver cómo decide la empresa cuándo hace una evaluación de riesgos y cuándo no. Matilde abrió un cajón y sacó cuarenta evaluaciones. Unas eran matrices de colores, otras tablas de puntajes, dos venían en una servilleta de capacitación. La auditora las hojeó sin prisa. «Tiene usted muchos análisis», dijo. «Lo que no encuentro es su programa».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer trabaja en un computador portátil y un hombre escribe en un cuaderno, sentados a la misma mesa. Detrás hay un estante con libros.',
      pie: 'Un programa no se improvisa en la auditoría. Se escribe antes, en una mesa tranquila, con quien va a tener que usarlo.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/contenido-de-un-registro-de-riesgos.webp', ancho: 767, alto: 322,
      alt: 'Once recuadros con un visto bueno, cada uno con un contenido del registro: descripción de la amenaza, vías de entrada, alcance, probabilidad, impactos, interpretación, medidas propuestas, medidas existentes, puntaje, incertidumbre y una ayuda visual.',
      pie: 'Once cosas que suele llevar un registro de riesgos, según una revisión de salud pública. Fíjate en las dos últimas: cuánta incertidumbre hay, y una forma visual de verlo [2].',
      credito: { fuente: 'Kostirko D, Zhao J, Lavigne M, et al. Front Public Health. 2023;11:1200438, figura 3', url: 'https://doi.org/10.3389/fpubh.2023.1200438', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/tableros-de-seguimiento-diario-en-un-hospital.webp', ancho: 800, alto: 711,
      alt: 'Dos tableros fotografiados en una pared. El de arriba tiene columnas con círculos verdes y rojos y una nota sobre desabastecimiento. El de abajo muestra una matriz de indicadores con gráficas pequeñas.',
      pie: 'Los dos tableros de un equipo hospitalario. Arriba, lo que hay que atender esta semana. Abajo, los cinco indicadores que siguen. Se reúnen de pie, quince minutos [3].',
      credito: { fuente: 'Wirtz AL, Monsees EA, Gibbs KA, et al. Pediatr Qual Saf. 2021;6(2):e384, figura 1', url: 'https://doi.org/10.1097/pq9.0000000000000384', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'En tu empresa, ¿quién decide si algo merece una evaluación de riesgos formal?',
      respuesta: 'Si la respuesta es «depende de quién lo pida», ya tienes el primer renglón del programa. Esa regla debería estar escrita.',
    },
    {
      pregunta: 'La última evaluación que hiciste, ¿cuándo se vuelve a mirar?',
      respuesta: 'Una evaluación sin fecha de revisión envejece en silencio. Cambia el proveedor, cambia la máquina, y el papel sigue diciendo lo mismo.',
    },
  ],
  objetivos: [
    'Escribir las reglas que definen cuándo y con cuánta formalidad se evalúa un riesgo.',
    'Armar un registro de riesgos que se pueda revisar y entender.',
    'Fijar un calendario de revisión y unos pocos indicadores del programa.',
    'Redactar un informe de evaluación de riesgos con una plantilla propia.',
  ],
  conceptos: [
    { icono: 'ClipboardList', termino: 'Programa de QRM', definicion: 'El conjunto de reglas, roles y documentos con los que una empresa gestiona sus riesgos siempre igual. La guía pide que el criterio de formalidad quede descrito dentro del sistema de calidad [1].' },
    { icono: 'Database', termino: 'Registro de riesgos', definicion: 'La lista viva de los riesgos conocidos, con su valoración, sus medidas y su estado. Se revisa y se actualiza [2].' },
    { icono: 'Layers', termino: 'Formalidad', definicion: 'Cuánta estructura lleva una evaluación. No es sí o no: es un continuo que va de bajo a alto [1].' },
    { icono: 'RefreshCw', termino: 'Revisión del riesgo', definicion: 'Volver sobre lo decidido cuando pasa algo nuevo o cuando llega la fecha. La frecuencia depende del nivel de riesgo [1].' },
    { icono: 'Signature', termino: 'Informe de evaluación', definicion: 'El documento que cuenta qué se preguntó, qué se encontró, qué se decidió y qué queda pendiente. En los niveles altos de formalidad, es un documento propio [1].' },
  ],
  mapa: {
    centro: 'El programa de la empresa',
    ramas: [
      { titulo: 'Las reglas', icono: 'FileText', nodos: ['Cuándo se evalúa', 'Cuánta formalidad', 'Quién decide'] },
      { titulo: 'El registro', icono: 'Database', nodos: ['Qué columnas', 'Quién lo mantiene', 'Quién lo puede ver'] },
      { titulo: 'El ritmo', icono: 'CalendarClock', nodos: ['Revisión por evento', 'Revisión por fecha', 'Tablero semanal'] },
      { titulo: 'La salida', icono: 'Signature', nodos: ['Informe', 'Decisión y condiciones', 'Lo que queda pendiente'] },
    ],
  },
  secciones: [
    {
      titulo: 'Muchos análisis y ninguna regla',
      parrafos: [
        'La auditora no cuestionó ni una de las cuarenta evaluaciones. Su pregunta era otra: con qué criterio se decidió hacerlas así. Matilde lo intentó. «Depende del caso», dijo. Es verdad, y no alcanza.',
        'La guía ICH Q9 trae esa respuesta en una frase corta. El enfoque general para decidir cuánta formalidad aplicar **debe estar descrito dentro del sistema de calidad** [1]. No pide una plantilla única. Pide que la decisión no dependa del ánimo del día.',
        'La misma guía da tres cosas que se miran para graduar la formalidad: cuánta **incertidumbre** hay, cuánta **importancia** tiene la decisión para la calidad del producto y cuánta **complejidad** tiene el asunto [1]. Y agrega una línea incómoda para muchas agendas: la falta de recursos no sirve para justificar menos formalidad [1].',
        'Matilde entendió el tamaño del encargo. No tenía que hacer mejores análisis. Tenía que escribir cómo se hacen.',
      ],
    },
    {
      titulo: 'Nueve hojas y cinco decisiones',
      parrafos: [
        'El programa cabe en nueve hojas. La primera es la **política**: una página firmada por la gerencia que dice para qué gestiona riesgos esta empresa y a quién protege. Suena a adorno. Es lo que alguien va a citar el día que un riesgo cueste dinero.',
        'Las demás hojas resuelven cinco decisiones. La primera: **cuándo se evalúa**. Matilde hizo una lista de disparadores con el equipo. Producto nuevo, cambio de equipo, desviación repetida, proveedor nuevo, queja grave, cambio de norma. Lo que no esté en la lista se evalúa si alguien lo pide, y se anota quién lo pidió.',
        'La segunda: **cuánta formalidad**. Tres niveles, con los tres factores de la guía como criterio [1]. En el nivel alto se hacen todas las partes del proceso, con herramienta, equipo de varias áreas, alguien que facilite y un informe propio [1]. En el bajo, la evaluación vive dentro de otro documento, como el registro del lote.',
        'La tercera: **quién decide**. La guía es concreta. Quien decide coordina la gestión de riesgos entre áreas, asegura que el proceso esté definido y revisado, consigue los recursos y se ocupa de que la subjetividad se maneje [1]. Matilde escribió nombres de cargos, no de personas. Los cargos no renuncian.',
        'La cuarta: **qué herramientas** se usan y para qué. La quinta: **cómo se guarda y quién lo puede ver**. Las dos últimas parecen de archivo, y deciden si el programa se usa o se olvida.',
      ],
    },
    {
      titulo: 'Una lista que alguien quiera mirar',
      parrafos: [
        'El corazón del programa es el registro de riesgos. Matilde quería hacerlo bien y encontró poca guía farmacéutica publicada. Lo que encontró venía de salud pública: una revisión canadiense que reunió cincuenta y siete artículos sobre cómo se construyen estos registros [2].',
        'Las recomendaciones se traducen casi solas. Que el registro mire hacia adelante, que lo alimenten varias disciplinas, que sea transparente y que sirva para su propósito. Y una que Matilde subrayó: los riesgos se revisan **cada año** y se corrigen cuando aparece conocimiento nuevo [2].',
        'Esa revisión no es de una planta de medicamentos, y conviene decirlo. Son ideas prestadas, no una norma que te obligue. Lo que sí es exigible es lo que decidas escribir en tu propio procedimiento.',
        'El registro de Barbosa quedó con nueve columnas. Qué puede salir mal, a quién afecta, qué tan grave, qué tan probable, qué lo detecta, el puntaje, las medidas que ya existen, las que faltan con responsable y fecha, y cuánto se sabe del asunto. Esa última columna fue la novedad. Si un renglón tiene un puntaje bonito y mucha ignorancia detrás, ahora se ve.',
        'Nada de eso sirve si vive en el computador de Matilde. Lo pusieron en una carpeta compartida, con una regla simple: cualquiera propone un renglón, y la jefatura de calidad lo valida.',
      ],
    },
    {
      titulo: 'Quince minutos de pie',
      parrafos: [
        'Faltaba el ritmo. La guía pide revisar lo decidido cuando ocurren eventos, planeados o no, y ajustar la frecuencia **al nivel de riesgo** [1]. Matilde tradujo eso a dos relojes. Uno por evento: una desviación, un cambio, un retiro. Otro por fecha: lo alto cada tres meses, lo medio cada seis, lo bajo cada año.',
        'Para el día a día copió una idea de un hospital de Kansas City. El equipo que vigila los antibióticos cambió sus reuniones mensuales de una hora por **reuniones semanales de quince minutos**, de pie frente a un tablero. En promedio participaron catorce personas, el ochenta y ocho por ciento del equipo [3].',
        'El tablero tenía dos partes. Una con lo que hay que atender esta semana. Otra con cinco indicadores, ni uno más. Con eso midieron algo que les dolía: cuántas veces el equipo tratante no aceptaba su recomendación. Ese desacuerdo bajó del treinta y siete por ciento al veintiséis [3].',
        'Es un hospital, no una planta. Pero el mecanismo viaja bien: poca gente, poco tiempo, mucha frecuencia y algo visible. En Barbosa el tablero quedó junto al pasillo de producción, con cuatro indicadores propios.',
        'Eliécer, de producción, preguntó lo que todos pensaban. «¿Otra reunión?». Matilde ofreció un trato: si en dos meses el tablero no servía, se quitaba. Siguen reuniéndose los martes.',
      ],
    },
    {
      titulo: 'El informe que cabe en dos páginas',
      parrafos: [
        'Queda la salida. En los niveles altos de formalidad, la guía espera un informe propio que cubra todas las partes del proceso [1]. Y pide que el resultado se comunique y se documente, no solo que se archive [1].',
        'La plantilla de Matilde tiene nueve apartados y cabe en dos páginas. Empieza con la pregunta de riesgo, escrita como pregunta. Sigue con el alcance, el equipo, el método y su escala, lo que se encontró, lo que se decidió con sus condiciones, el riesgo que queda, cuándo se revisa y qué firma quién.',
        'Dos apartados se suelen olvidar. El **riesgo residual**, que obliga a decir qué sigue existiendo después de las medidas. Y la **fecha de revisión**, que convierte el informe en algo vivo. Sin ella, el documento es un retrato de un día.',
        'Hay un apartado más que no todas las plantillas traen: **lo que no sabemos**. Dos renglones bastan. Es el que más agradece quien lea el informe dentro de dos años.',
        'La plantilla completa viene en una tabla de esta clase. Cópiala, quítale lo que no te sirva y ponle el logo de tu empresa. Es una propuesta, no un requisito.',
      ],
    },
    {
      titulo: 'Lo que te llevas',
      parrafos: [
        'Seis meses después volvió la auditoría. Matilde no sacó el cajón. Sacó la política, el procedimiento, el registro con cuarenta y dos renglones y tres informes del último trimestre. La auditora pidió uno al azar y buscó la fecha de revisión. Estaba.',
        'El programa no la hizo infalible. Hizo algo más modesto y más útil: que la empresa decida igual aunque cambie la persona. Un trabajo publicado propone precisamente eso, competencias de gestión de riesgos distintas según el rol, desde quien facilita una sesión hasta la alta dirección [4]. Nadie puede saberlo todo. Cada quien tiene que saber lo suyo.',
        'El último eslabón es la gerencia. La guía del sistema de calidad pide que la dirección revise el sistema de forma periódica, incluidas las autoevaluaciones con sus análisis de riesgo, las tendencias y las auditorías [5]. Un programa que nunca llega a esa mesa se queda sin presupuesto el año que vengan mal las cosas.',
        'Aquí termina el curso. Empezaste preguntando qué puede salir mal y a quién. Pasaste por las herramientas, por los límites de limpieza, por la norma colombiana, por una planta que casi se queda sin materia prima y por una decisión que tocó firmar con condiciones.',
        'Si te quedas con una sola frase, que sea esta: gestionar riesgos es decidir con lo que sabes, decir en voz alta lo que no sabes y dejarlo escrito para quien venga. Gracias por llegar hasta la última clase. El lunes tienes nueve hojas que empezar.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Tres niveles de formalidad y qué entrega cada uno',
      alt: 'Nivel bajo: un párrafo dentro de otro documento. Nivel medio: una evaluación corta con dos o tres áreas. Nivel alto: equipo de varias áreas, herramienta, facilitador e informe propio.',
      columnas: ['Nivel', 'Cuándo', 'Quién participa', 'Qué queda escrito'],
      filas: [
        ['Bajo', 'Se sabe bastante, el efecto es acotado y el asunto es sencillo', 'Quien hace el trabajo y su jefatura', 'Un párrafo dentro del documento que ya existe'],
        ['Medio', 'Dudas acotadas o un cambio que afecta a dos áreas', 'Dos o tres áreas, sin facilitador', 'Una evaluación corta con su tabla y su decisión'],
        ['Alto', 'Mucha incertidumbre, mucha importancia o mucha complejidad', 'Equipo de varias áreas, con alguien que facilite', 'Informe propio, con todas las partes del proceso'],
      ],
      nota: 'Los tres factores de la primera columna vienen de la guía [1]. El número de niveles y sus nombres los decide cada empresa.',
      fuente: 'elaboración propia a partir de ICH Q9(R1) [1].',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Plantilla de informe de evaluación de riesgos',
      alt: 'Nueve apartados: pregunta de riesgo, alcance, equipo, método y escala, hallazgos, decisión y condiciones, riesgo residual, revisión, y lo que no se sabe.',
      columnas: ['Apartado', 'Qué va ahí', 'Ejemplo en una línea'],
      filas: [
        ['1. Pregunta de riesgo', 'Qué puede salir mal, a quién y en qué parte', '¿Qué puede salir mal al cambiar el filtro del tanque, para quien tome el jarabe?'],
        ['2. Alcance', 'Qué entra y qué queda fuera, y por qué', 'Cubre el tanque 2. No cubre el envasado, que no cambia.'],
        ['3. Equipo y fecha', 'Cargos que participaron y cuándo se reunieron', 'Calidad, producción, mantenimiento. 14 de marzo.'],
        ['4. Método y escala', 'La herramienta, la escala y el umbral, con su fuente', 'AMEF, escala de 1 a 5 del procedimiento PR-14. Se actúa por encima de 40.'],
        ['5. Hallazgos', 'Los riesgos encontrados, con su valoración', 'Cinco riesgos. El más alto, 60: residuo en una esquina.'],
        ['6. Decisión y condiciones', 'Qué se decide, por qué, con qué condiciones, responsable y fecha', 'Se acepta con pieza exclusiva. Validación en tres lotes antes de vender.'],
        ['7. Riesgo residual', 'Qué sigue existiendo después de las medidas', 'Queda un 20 en la uniformidad de mezcla.'],
        ['8. Revisión', 'Cuándo se vuelve a mirar y qué evento la adelanta', 'En 6 meses, o antes si cambia el proveedor.'],
        ['9. Lo que no sabemos', 'La incertidumbre reconocida, en dos renglones', 'No hay datos propios de recuperación del hisopo en esa aleación.'],
      ],
      nota: 'Plantilla propuesta en esta clase, pensada para dos páginas. Adáptala a tu empresa y a tu procedimiento. Ningún apartado es obligatorio por norma.',
      fuente: 'elaboración propia.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'Un primer trimestre realista',
      alt: 'Mes uno: política y procedimiento. Mes dos: registro con los riesgos conocidos y primer tablero. Mes tres: dos informes con la plantilla y la primera revisión.',
      hitos: [
        { cuando: 'Semana 1 y 2', titulo: 'La política y los disparadores', texto: 'Una página firmada y la lista de situaciones que obligan a evaluar.', tono: 'bien' },
        { cuando: 'Semana 3 y 4', titulo: 'Los niveles de formalidad', texto: 'Tres niveles, con ejemplos de la propia planta para cada uno.', tono: 'bien' },
        { cuando: 'Mes 2', titulo: 'El registro y el tablero', texto: 'Vaciar lo que ya existe en el registro. Colgar el tablero y empezar los quince minutos.', tono: 'normal' },
        { cuando: 'Mes 3', titulo: 'Dos informes y la primera revisión', texto: 'Usar la plantilla de verdad. Corregirla con lo que moleste al usarla.', tono: 'normal' },
        { cuando: 'Mes 6', titulo: 'La mesa de la dirección', texto: 'Llevar cuatro indicadores a la revisión por la dirección y pedir lo que falte.', tono: 'alerta' },
      ],
      nota: 'Un calendario de ejemplo para una planta pequeña. Si tu empresa es grande, lo que cambia son los tiempos, no el orden.',
      fuente: 'elaboración propia.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'Una columna que casi nadie pone',
      texto: 'Agrega al registro cuánto sabes de cada riesgo. Un puntaje bajo con mucha ignorancia detrás no es una buena noticia: es un aviso.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'El equipo propone bajar la formalidad de una evaluación importante porque no hay gente disponible este mes. ¿Qué respondes?',
      opciones: [
        { texto: 'Que se baje la formalidad, y que el motivo quede anotado en el acta.', correcta: false, retro: 'Anotarlo es mejor que callarlo, pero el motivo no sirve. La guía dice que la falta de recursos no justifica menos formalidad.' },
        { texto: 'Que se corra la fecha o se consiga apoyo.', correcta: true, retro: 'Correcto. La formalidad se gradúa por incertidumbre, importancia y complejidad, no por la agenda.' },
        { texto: 'Que decida la gerencia, porque es un asunto de presupuesto.', correcta: false, retro: 'La gerencia consigue recursos, y eso ayuda. Pero el criterio para graduar la formalidad ya está escrito y no es económico.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Tu programa revisa los riesgos altos cada tres meses. Hoy, fuera de calendario, una desviación grave toca uno de ellos. ¿Qué haces?',
      opciones: [
        { texto: 'Esperar la revisión trimestral, que ya estaba programada en el calendario.', correcta: false, retro: 'El calendario es un piso, no un techo. Un evento que toca la decisión original pide volver sobre ella.' },
        { texto: 'Revisar ese riesgo ahora, antes de lo previsto.', correcta: true, retro: 'Así es. La guía pide revisar ante eventos planeados y no planeados, y la desviación es uno de ellos.' },
        { texto: 'Abrir una evaluación nueva desde cero y archivar la anterior.', correcta: false, retro: 'Empezar de cero pierde la historia. Se revisa la evaluación existente y se deja registro de qué cambió y por qué.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Lees un informe de hace dos años. Dice qué se decidió, pero no qué riesgo quedó ni cuándo se revisa. ¿Qué le falta?',
      opciones: [
        { texto: 'Nada grave: la decisión está, que es lo importante.', correcta: false, retro: 'La decisión sola no permite saber si sigue siendo válida hoy. Falta con qué compararla.' },
        { texto: 'El riesgo residual y la fecha de revisión.', correcta: true, retro: 'Exacto. Son los dos apartados que convierten un retrato en un documento vivo.' },
        { texto: 'Las firmas de todas las áreas que participaron.', correcta: false, retro: 'Las firmas importan, y seguramente estén. Lo que impide usar el informe hoy es otra cosa.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Dónde encaja este programa', texto: 'El programa de riesgos no vive solo. Este artículo explica en qué consiste un sistema de gestión de calidad y qué lo sostiene.', boton: 'Leer sobre el sistema de calidad', ruta: '/articulos/que-es-un-sistema-de-gestion-de-calidad' },
    { titulo: 'Cierra el curso poniéndote a prueba', texto: 'Mide lo que te llevas con el examen de asuntos regulatorios, que recorre lo que vimos en esta última unidad.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Graduar la formalidad de tres casos de la misma semana',
    enunciado: 'Matilde estrena sus reglas con tres asuntos que llegaron el mismo lunes. Uno: cambiar la marca de las bolsas de basura del área gris. Dos: un proveedor nuevo de un excipiente conocido. Tres: fabricar por primera vez una suspensión para niños en una línea de jarabes.',
    pasos: [
      { titulo: 'Mirar la incertidumbre', accion: 'Bolsas: se sabe todo. Excipiente: se conoce el material, no al proveedor. Suspensión: forma nueva, muchas dudas.', porque: 'Es el primer factor de la guía, y el que más rápido separa los casos.' },
      { titulo: 'Mirar la importancia', accion: 'Bolsas: no toca el producto. Excipiente: entra al producto. Suspensión: la toman niños, y la dosis depende de agitar bien.', porque: 'Cuanto más pesa la decisión para la calidad, más formalidad y menos incertidumbre se admite.' },
      { titulo: 'Mirar la complejidad', accion: 'Bolsas: una compra. Excipiente: una cadena de suministro. Suspensión: fórmula, equipos, limpieza y estabilidad a la vez.', porque: 'Un asunto con muchas piezas conectadas se escapa de una sola cabeza.' },
      { titulo: 'Asignar nivel y salida', accion: 'Bolsas: nivel bajo, un párrafo en el control de cambios. Excipiente: nivel medio, evaluación corta con compras y laboratorio. Suspensión: nivel alto, equipo, herramienta, facilitador e informe.', porque: 'La salida escrita es la diferencia visible entre los niveles.' },
    ],
    conclusion: 'Tres casos, tres respuestas, una sola regla. Lo importante no es coincidir con la clasificación de Matilde. Es que cualquiera en la planta llegue a la misma por el mismo camino.',
  },
  practica: {
    titulo: 'Tu primer renglón del registro', objetivo: 2,
    enunciado: 'Escoge un riesgo real de tu trabajo. Uno que te preocupe de verdad y que nadie haya escrito. Vas a convertirlo en un renglón del registro y en el esqueleto de un informe.',
    preguntas: [
      'Escríbelo como pregunta de riesgo, con el daño y la persona afectada.',
      'Dale un nivel de formalidad con los tres factores y justifícalo en una línea.',
      'Anota qué lo detecta hoy y qué medida falta, con responsable y fecha.',
      'Pon la fecha de revisión y lo que no sabes.',
    ],
    pistas: [
      'Si tu pregunta no nombra a nadie, todavía es una queja, no un riesgo.',
      'Incertidumbre, importancia y complejidad. Basta una palabra por factor.',
      'Detectar no es lo mismo que evitar. Pregunta quién se daría cuenta y cuándo.',
      'La fecha de revisión debe caber en un calendario real, no en una intención.',
    ],
    solucion: [
      '**La pregunta:** un ejemplo bien formulado sería este. ¿Qué puede salir mal si la balanza del pesaje se verifica una vez al mes, para quien tome el producto con el principio activo mal pesado?',
      '**El nivel:** incertidumbre media, porque hay historial. Importancia alta, porque afecta la dosis. Complejidad baja, porque es un equipo. Queda en **nivel medio**: evaluación corta con producción y metrología.',
      '**Detección y medida:** hoy lo detectaría la revisión del expediente, tarde. La medida que falta es una verificación diaria con pesas patrón, a cargo de metrología, con fecha.',
      '**Revisión e incertidumbre:** revisión a los seis meses, o antes si la balanza se desajusta otra vez. Lo que no sabemos: cuánto se desvía esa balanza entre dos verificaciones, porque nadie lo ha medido.',
    ],
  },
  caso: {
    titulo: 'El renglón que incomoda', objetivo: 3,
    contexto: 'En la revisión trimestral aparece un riesgo alto que lleva nueve meses con la misma medida pendiente y tres fechas incumplidas. Depende de una inversión que la gerencia no ha aprobado. Alguien propone bajarle el puntaje, con el argumento de que en nueve meses no ha pasado nada.',
    pregunta: '¿Qué haces con ese renglón?',
    opciones: [
      { texto: 'Lo dejo igual, anoto los nueve meses y lo llevo a la revisión por la dirección como decisión pendiente.', correcta: true, retro: 'Correcto. El puntaje describe el riesgo, no el presupuesto. Y la dirección es el lugar donde esa inversión se decide o se niega por escrito.' },
      { texto: 'Le bajo el puntaje, porque nueve meses sin incidentes son evidencia de que el riesgo era menor.', correcta: false, retro: 'Nueve meses sin incidentes pueden ser suerte. Si no cambió nada en el proceso, no hay razón técnica para mover el número.' },
      { texto: 'Lo saco del registro para que no siga afeando el indicador de medidas cumplidas.', correcta: false, retro: 'Eso mejora el indicador y empeora la planta. Un registro al que se le quitan los renglones incómodos deja de servir para decidir.' },
      { texto: 'Cierro la medida como no viable y doy el riesgo por aceptado, sin llevarlo a ninguna otra instancia.', correcta: false, retro: 'Aceptar un riesgo alto es una decisión legítima, y por eso mismo la toma quien tiene la autoridad y queda firmada. No se cierra por cansancio.' },
    ],
  },
  errores: [
    { error: 'Escribir el procedimiento y no los ejemplos.', correccion: 'Pon en cada nivel dos o tres casos de tu propia planta. Es lo que la gente va a mirar de verdad.' },
    { error: 'Un registro de riesgos que solo abre quien lo creó.', correccion: 'Déjalo donde todos lo vean y permite que cualquiera proponga un renglón. La validación la haces tú.' },
    { error: 'Revisar solo por calendario.', correccion: 'Agrega los eventos que obligan a revisar antes: desviaciones, cambios, quejas, auditorías [1].' },
    { error: 'Informes sin riesgo residual ni fecha de revisión.', correccion: 'Son los dos apartados que permiten usar el informe dentro de dos años. Ponlos aunque el informe sea corto.' },
    { error: 'Medir el programa con veinte indicadores.', correccion: 'Escoge cuatro o cinco y míralos seguido. Un tablero con veinte números no lo mira nadie [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tres factores propone la guía para graduar la formalidad?', respuesta: 'La incertidumbre, la importancia de la decisión para la calidad del producto y la complejidad del asunto.' },
    { objetivo: 1, pregunta: '¿Sirve la falta de recursos para aplicar menos formalidad?', respuesta: 'No. La guía lo dice expresamente. Se consiguen los recursos o se corre la fecha.' },
    { objetivo: 2, pregunta: 'Nombra tres características que debería tener un registro de riesgos.', respuesta: 'Que mire hacia adelante, que lo alimenten varias disciplinas y que sea transparente. También que sirva al propósito para el que se creó.' },
    { objetivo: 3, pregunta: '¿De qué depende la frecuencia con que se revisa un riesgo?', respuesta: 'Del nivel de riesgo. Lo alto se mira más seguido, y cualquier evento relevante adelanta la revisión.' },
    { objetivo: 4, pregunta: '¿Qué dos apartados del informe se olvidan más y por qué importan?', respuesta: 'El riesgo residual y la fecha de revisión. Sin ellos no se sabe qué sigue existiendo ni cuándo volver a mirarlo.' },
    { objetivo: 4, pregunta: '¿Qué gana un informe cuando dice lo que no se sabe?', respuesta: 'Honestidad y utilidad. Quien lo lea después sabrá dónde buscar primero y qué no dar por cierto.' },
  ],
  resumen: [
    'El criterio para decidir **cuánta formalidad** aplicar debe estar descrito en tu sistema de calidad [1].',
    'Gradúa por **incertidumbre, importancia y complejidad**. La falta de recursos no es criterio [1].',
    'Un **registro de riesgos** útil se revisa cada año, lo alimentan varias áreas y dice también lo que no se sabe [2].',
    'Revisa por **evento y por fecha**, y usa pocos indicadores en un tablero que se mire seguido [3].',
    'Tu informe necesita **riesgo residual, fecha de revisión** y un apartado para la incertidumbre.',
  ],
  referencias: [
    Q9('Secciones 4.1, 4.5, 4.6 y 5.1'),
    KOSTIRKO,
    WIRTZ,
    HADDAD,
    Q10('Sección 4.1, revisión por la dirección del sistema de calidad farmacéutico'),
  ],
  keywords: [
    'programa de gestión de riesgos farmacéutico', 'registro de riesgos de calidad', 'plantilla informe evaluación de riesgos', 'niveles de formalidad ICH Q9',
    'procedimiento de gestión de riesgos', 'revisión periódica de riesgos', 'indicadores de gestión de riesgos', 'riesgo residual en informes',
  ],
};
