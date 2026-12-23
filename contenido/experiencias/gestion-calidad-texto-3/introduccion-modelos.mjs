/**
 * Clase 14. Fuentes leídas: ICH Q10 completa; preguntas y respuestas de ICH
 * (R5), apartado 3; OMS TRS 986 Anexo 2, sección 1; Resolución 1160 de 2016,
 * artículos 1 a 11 y Anexo 1 numerales 1 a 10; Resolución 1403 de 2007,
 * artículos 1 y 17; Decreto 780 de 2016, artículos 2.5.3.10.2 y 2.5.3.10.12.
 * De ISO 9001:2026 solo se dice lo que muestran las páginas públicas de iso.org
 * (extractos del buscador; el sitio no abrió). No hay cálculos.
 * Los tres casos del grupo de Cali y el flujo de decisión son elaboración nuestra.
 */
import { R1160, R1403, D780, Q10, QA, OMS, ISO_PAGINA, ISO_USO } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: modelos de SGC aplicables al sector farmacéutico',
  estiloCitas: 'vancouver',
  duracion: 20,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Con esta clase abrimos la unidad de los modelos. Vas a oír tres nombres muchas veces: buenas prácticas de manufactura, ICH Q10 e ISO 9001. Suelen mencionarse juntos, como si fueran lo mismo, y no lo son. Uno es ley en Colombia, otro es una recomendación y otro es una decisión de cada empresa. Hoy los ponemos en su sitio, con calma y sin memorizar numerales.' },
  objetivo: 'El objetivo de hoy es que, cuando alguien te pregunte qué sistema de calidad necesita su empresa, puedas responder con argumentos: qué le exige la norma, qué le conviene sumar y qué puede esperar.',
  gancho: {
    titulo: 'Tres correos con la misma pregunta',
    texto: 'Es lunes en Cali. Duván trabaja en el área de calidad de un grupo de tres empresas y encuentra tres correos en su bandeja. El primero es del laboratorio que fabrica tabletas: un cliente del exterior pregunta si cumplen con ICH Q10. El segundo es de la bodega que distribuye medicamentos: para entrar a una licitación les piden un certificado ISO 9001. El tercero es de la droguería, y es el más corto: «Nosotros somos pequeños, no necesitamos sistema de calidad, ¿cierto?». Los tres piden respuesta para hoy. Y uno de los tres parte de una idea equivocada que le puede salir cara. ¿Cuál?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/instituciones.webp', ancho: 1000, alto: 667,
      alt: 'Una mujer señala gráficos en una pantalla ante un grupo reunido alrededor de una mesa.',
      pie: 'Elegir un modelo de gestión es una decisión de toda la empresa, no del área de calidad sola.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/tableteadora-que-aparta-las-defectuosas.webp', ancho: 554, alto: 556,
      alt: 'Tableteadora con rótulos en inglés. A la derecha, dos rampas metálicas llevan las tabletas a dos cajas plásticas distintas.',
      pie: 'Una tableteadora experimental que decide por dónde sale cada tableta. A la derecha están las dos rampas: una lleva a la caja de las normales, rotuladas en inglés como «normal tablets», y la otra a la de las defectuosas, «defective tablets». La máquina mide y separa. Pero no decide qué se considera defecto, quién investiga ni si el lote se libera. De eso se ocupa el sistema de calidad.',
      credito: { fuente: 'Kim SH, Han SH. Pharmaceutics. 2025;17(4):406, figura 10', url: 'https://doi.org/10.3390/pharmaceutics17040406', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles B y C.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/hidrocortisona-preparada-en-farmacia.webp', ancho: 712, alto: 378,
      alt: 'Tres formas de hidrocortisona: tabletas de gel, trociscos y películas delgadas, dentro de su blíster y fuera de él.',
      pie: 'Hidrocortisona para niños, preparada con impresión 3D en la farmacia de un sistema de salud. De izquierda a derecha: tabletas de gel, trociscos y películas que se deshacen en la boca. No salió de una fábrica, y aun así alguien tuvo que definir la dosis, revisar el aspecto y decidir si se entregaba. La calidad también se gestiona en un servicio farmacéutico. Es un estudio de otro país: no indica qué se puede preparar en Colombia.',
      credito: { fuente: 'Bernhardt MB, Shokraneh F, Hrizanovska L, et al. Pharmaceutics. 2025;17(6):762, figura 7', url: 'https://doi.org/10.3390/pharmaceutics17060762', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    { pregunta: 'Piensa en una empresa farmacéutica que conozcas. ¿Tiene un sistema de calidad o solo tiene documentos de calidad?', respuesta: 'Los documentos son una parte. Hay sistema cuando alguien decide con ellos: detiene un lote, cambia un proveedor, corrige una causa y comprueba que funcionó.' },
    { pregunta: 'Si una empresa tiene el certificado de buenas prácticas de manufactura, ¿ya no gana nada con ICH Q10 o ISO 9001?', respuesta: 'Puede ganar bastante. Las buenas prácticas cuidan sobre todo la fabricación. Los otros dos modelos añaden dirección, mejora y etapas que la manufactura no cubre. Lo vemos en la sección 4.' },
  ],
  objetivos: [
    'Distinguir qué es ley, qué es recomendación y qué es voluntario entre los tres modelos.',
    'Explicar qué aporta cada modelo y en qué se apoya en los otros.',
    'Elegir por dónde empezar según el tipo de empresa.',
    'Responder con argumentos a quien pide un certificado o cree que no necesita un sistema.',
  ],
  conceptos: [
    { icono: 'Network', termino: 'Sistema de gestión de la calidad (SGC)', definicion: 'La forma organizada en que una empresa dirige y controla lo que afecta la calidad: responsables, procesos, recursos y decisiones. Las siglas SGC lo abrevian.' },
    { icono: 'Gavel', termino: 'Buenas prácticas de manufactura (BPM)', definicion: 'La parte del sistema que asegura que un medicamento se produce y controla siempre igual, con la calidad que su uso pide. En Colombia son obligatorias para fabricar [1].' },
    { icono: 'Pill', termino: 'ICH Q10', definicion: 'Guía internacional que describe un modelo de sistema de calidad para la industria farmacéutica, desde el desarrollo del producto hasta su retiro definitivo [2].' },
    { icono: 'Globe', termino: 'ISO 9001', definicion: 'Norma internacional de gestión de la calidad para cualquier organización, de cualquier sector. Certificarse es voluntario [3].' },
    { icono: 'Layers', termino: 'Modelo', definicion: 'Un plano para construir el sistema. Dice qué piezas necesita y cómo se conectan; cada empresa lo construye a su tamaño.' },
  ],
  mapa: {
    centro: 'Tres modelos, un sistema',
    ramas: [
      { titulo: 'Ley colombiana', icono: 'Gavel', nodos: ['BPM: quien fabrica', 'Modelo del servicio farmacéutico: quien dispensa o distribuye', 'Se inspecciona'] },
      { titulo: 'ICH Q10', icono: 'Pill', nodos: ['Recomendación', 'Todo el ciclo de vida', 'No se certifica'] },
      { titulo: 'ISO 9001', icono: 'Globe', nodos: ['Decisión de la empresa', 'Cualquier sector', 'Se certifica'] },
      { titulo: 'Para elegir', icono: 'Route', nodos: ['¿Qué me obliga?', '¿Qué me falta?', '¿Quién lo pide?'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un sistema es más que una carpeta',
      parrafos: [
        'Empecemos por lo básico. ¿Qué tiene una empresa cuando dice que tiene un sistema de calidad? Muchas veces señala un archivador. Pero la definición habla de otra cosa. ICH Q10 lo describe como el sistema con el que una compañía farmacéutica se **dirige y se controla** en lo que toca a la calidad [2]. Dirigir y controlar son verbos. Los hacen personas, no carpetas.',
        'Piensa en un lote que sale con las tabletas un poco blandas. El documento dice cuánto deben resistir. El sistema es lo que pasa después: quién se entera, quién lo detiene, quién busca la causa y quién consigue la plata para arreglar el equipo. Si nada de eso está claro, hay papel, pero no hay sistema.',
        'Hay una prueba sencilla para distinguirlos. Pregúntale a alguien de planta qué haría si encuentra algo raro a las once de la noche. Si te contesta con un nombre, un teléfono y un primer paso, el sistema existe, aunque los formatos sean modestos. Si te contesta que mañana busca el procedimiento, lo que existe es la carpeta.',
        'Construir eso desde cero sería agotador. Por eso existen los **modelos**. Un modelo es como el plano de una casa: te dice qué piezas hacen falta y cómo se conectan. No te dice de qué color pintar la sala. Tú lo ajustas a tu tamaño y a lo que haces.',
        'En nuestro sector vas a encontrar tres planos una y otra vez. Vamos a conocerlos.',
      ],
    },
    {
      titulo: 'El que obliga: las buenas prácticas',
      parrafos: [
        'El primero no es opcional. Si una empresa fabrica medicamentos que se venden en Colombia, la **Resolución 1160 de 2016** la obliga a cumplir las buenas prácticas de manufactura. Da igual si la planta queda en Cali o en otro continente. El INVIMA lo verifica y expide el certificado [1].',
        '¿Y qué piden esas buenas prácticas en materia de gestión? Más de lo que se suele creer. Piden una política de calidad autorizada por la alta dirección. Piden investigar las desviaciones, aprobar los cambios antes de hacerlos y evaluar con regularidad la calidad de cada producto. Y dejan escrito que alcanzar el objetivo de calidad es responsabilidad de la alta dirección [1].',
        'Fíjate en lo que eso significa. Las buenas prácticas ya traen gestión por dentro. No son una lista de paredes lavables y uniformes limpios. Una empresa que las cumple de verdad tiene hecha una buena parte del sistema, y vale la pena empezar por reconocerlo.',
        '¿Qué pasa con quien no fabrica? Un error frecuente es creer que entonces no hay obligación. La hay, pero en otra norma. Todo servicio o establecimiento farmacéutico tiene la responsabilidad de desarrollar y mantener un sistema de gestión de la calidad. Lo dicen el Decreto 780 de 2016 y la Resolución 1403 de 2007, y cubren a quien almacena, distribuye o dispensa [4,5]. La norma no hace excepción por tamaño. ¿Ya sabes cuál de los tres correos partía de una idea equivocada?',
      ],
    },
    {
      titulo: 'El que recomienda: ICH Q10',
      parrafos: [
        'El segundo plano lo escribieron las autoridades y la industria de varias regiones, reunidas en el Consejo Internacional de Armonización, que todos conocen por sus siglas en inglés: ICH. Es de 2008 y se llama **ICH Q10**. Describe un sistema de calidad pensado para medicamentos, y le da un nombre propio: **sistema de calidad farmacéutico** [2].',
        '¿Qué trae que no tuvieran las buenas prácticas? Dos cosas grandes. La primera es el recorrido completo. Q10 acompaña al producto desde que se desarrolla hasta que se deja de fabricar. Las buenas prácticas no cubren de forma expresa todas esas etapas [2]. La segunda es el papel de la gerencia, que aquí deja de ser una frase y se vuelve una lista de tareas.',
        'Ahora, lo que muchos confunden. **ICH Q10 es una recomendación.** La propia guía aclara que no crea exigencias nuevas y que lo que añade a las buenas prácticas es opcional [2]. Tampoco existe un programa para certificarse en Q10; la ICH lo responde sin rodeos en sus preguntas frecuentes [6]. Si alguien te ofrece ese certificado, desconfía.',
        'Entonces, ¿por qué importa? Porque señala hacia dónde va el sector. En 2014, la Organización Mundial de la Salud reescribió su guía de buenas prácticas y puso en el primer capítulo un sistema de calidad farmacéutico con las mismas ideas [7]. Un cliente del exterior va a hablar ese idioma. Conviene entenderlo.',
      ],
    },
    {
      titulo: 'El que se elige: ISO 9001',
      parrafos: [
        'El tercer plano sirve para una fábrica de zapatos, un colegio o un laboratorio. **ISO 9001** es la norma de gestión de la calidad más general de las tres, y por eso mismo la más conocida fuera del sector. La edición vigente es la de septiembre de 2026, que reemplazó a la de 2015 [3].',
        'Aquí la relación es distinta. Nadie en el sector sanitario te obliga a tenerla. La empresa decide si la usa y, aparte, decide si se certifica. La certificación la da un organismo independiente, no la propia ISO [3,8]. A veces la pide un cliente, un hospital o una licitación. Es una razón comercial válida, pero conviene llamarla por su nombre.',
        '¿Y tenerla mejora los resultados? Depende de para qué se busque. La propia ISO recuerda que muchas organizaciones aprovechan la norma sin certificarse nunca [8]. El provecho está en ordenar el trabajo. El diploma solo lo muestra hacia afuera.',
        '¿Se pelean los tres? No. **Se apoyan.** Q10 dice que se construyó sobre los conceptos de calidad de ISO y que incluye las buenas prácticas que apliquen en cada región [2]. Imagínalo así: las buenas prácticas son el piso que la ley te exige. Q10 levanta las paredes de una casa farmacéutica. ISO 9001 ofrece una estructura que cualquier visitante reconoce, aunque no sepa nada de medicamentos.',
        'Cuidado con una consecuencia de esa imagen: **una pared no reemplaza al piso**. Un certificado ISO 9001 no autoriza a fabricar. Para eso hace falta el certificado de buenas prácticas [1].',
      ],
    },
    {
      titulo: 'Por dónde empezar',
      parrafos: [
        'Volvamos al escritorio de Duván, con sus tres correos. ¿Cómo decidir sin perderse? Con tres preguntas, siempre en este orden. Una: **¿qué me obliga?** Dos: **¿qué me falta para trabajar bien?** Tres: **¿quién me está pidiendo algo más, y para qué?**',
        'El orden importa. Hay empresas que empiezan por la tercera. Persiguen un certificado para una licitación mientras tienen desviaciones sin investigar. Consiguen el diploma y conservan el problema. Si respondes primero lo que obliga, el resto se apoya en algo firme.',
        'La segunda pregunta también evita gastar de más. Q10 pide que el sistema sea proporcionado al tamaño y a la complejidad de la empresa [2]. Una droguería de barrio no necesita el manual de un laboratorio con cuatro plantas. Necesita saber quién hace qué, qué puede salir mal y cómo se corrige.',
        '¿Cómo se ve eso en la droguería del grupo? Una hoja con las funciones de cada persona. Un cuaderno donde se anotan los reclamos y lo que se hizo con cada uno. Una revisión mensual de vencimientos con fecha y firma. Y media hora al mes para mirar esos registros y decidir qué cambia. Es poco, cabe en una tarde de trabajo y ya es un sistema.',
        'En las próximas clases vamos a recorrer cada plano. Primero Q10: sus objetivos, lo que lo hace posible y sus cuatro elementos. Después ISO 9001: el contexto, el liderazgo y los riesgos. Y al final los ponemos lado a lado para armar **un solo sistema**, no tres carpetas.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'Cómo llegaron los tres modelos hasta aquí',
      alt: 'ICH Q10 aparece en 2008, la OMS adopta sus ideas en 2014, Colombia actualiza sus BPM en 2016 e ISO 9001 se renueva en 2026.',
      hitos: [
        { cuando: '2007', titulo: 'Resolución 1403', texto: 'Colombia pide un sistema de gestión de la calidad a servicios y establecimientos farmacéuticos.', tono: 'alerta' },
        { cuando: '2008', titulo: 'ICH Q10', texto: 'Nace el modelo de sistema de calidad farmacéutico.', tono: 'normal' },
        { cuando: '2014', titulo: 'OMS, Serie 986', texto: 'La guía mundial de BPM abre con un sistema de calidad farmacéutico.', tono: 'normal' },
        { cuando: '2016', titulo: 'Resolución 1160', texto: 'Colombia renueva sus BPM, con base en guías anteriores de la OMS.', tono: 'alerta' },
        { cuando: '2026', titulo: 'ISO 9001', texto: 'Se publica la edición que reemplaza a la de 2015.', tono: 'bien' },
      ],
      fuente: 'normas y guías citadas [1,2,3,5,7].',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Los tres modelos, frente a frente',
      alt: 'Las BPM obligan y se inspeccionan; ICH Q10 recomienda y no se certifica; ISO 9001 es voluntaria y sí se certifica.',
      columnas: ['Pregunta', 'BPM (Resolución 1160)', 'ICH Q10', 'ISO 9001'],
      filas: [
        ['¿Obliga en Colombia?', '**Sí**, a quien fabrica', 'No. Es recomendación', 'No. Es voluntaria'],
        ['¿Para quién es?', 'Fabricantes de medicamentos', 'Industria farmacéutica y de principios activos', 'Cualquier organización'],
        ['¿Qué cubre mejor?', 'Fabricación y control de calidad', 'Todo el ciclo de vida del producto', 'La gestión de toda la empresa'],
        ['¿Quién lo comprueba?', 'INVIMA', 'Se puede evaluar en una inspección', 'Un organismo de certificación'],
        ['¿Da certificado?', 'Sí, de cumplimiento de BPM', '**No existe**', 'Sí, si la empresa lo busca'],
      ],
      nota: 'Quien dispensa, almacena o distribuye se rige por el Decreto 780 de 2016 y la Resolución 1403 de 2007.',
      fuente: 'elaborada con la norma y las guías citadas [1,2,3,4,5,6].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Un certificado no reemplaza al otro',
      texto: 'ISO 9001 **no autoriza a fabricar medicamentos**. Para eso la norma colombiana pide el certificado de cumplimiento de BPM [1]. Y «certificado en ICH Q10» es una frase sin respaldo: ese programa no existe [6].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Tres preguntas para saber por dónde empezar',
      alt: 'Primero se identifica la norma que obliga, luego lo que falta para trabajar bien y al final quién pide algo adicional.',
      preguntas: [
        { pregunta: '¿Qué hace tu empresa con los medicamentos?', respuestas: [
          { cuando: 'Los fabrica', hacer: 'Empieza por la Resolución 1160: BPM vigentes y sin hallazgos abiertos.', tono: 'alerta', sigue: true },
          { cuando: 'Los almacena, distribuye o dispensa', hacer: 'Empieza por la Resolución 1403: el sistema de gestión de la calidad es obligatorio.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Cumples lo obligatorio, pero los problemas se repiten?', respuestas: [
          { cuando: 'Sí', hacer: 'Usa ICH Q10 como plano para lo que falta. A tu tamaño.', tono: 'normal', sigue: true },
          { cuando: 'No', hacer: 'Mantén lo que funciona y sigue.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Un cliente o una licitación pide un certificado?', respuestas: [
          { cuando: 'Sí', hacer: 'Evalúa ISO 9001 y constrúyela sobre el sistema que ya tienes.', tono: 'normal' },
          { cuando: 'No', hacer: 'Certificarte es opcional. Decide si te aporta algo.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaboración nuestra, con base en la norma y las guías citadas [1,2,3,5].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 4,
      pregunta: 'La droguería del grupo le escribe a Duván que, por ser pequeña, no necesita sistema de calidad. ¿Qué le responde?',
      opciones: [
        { texto: 'Que tiene razón, porque el sistema solo se le exige a quien fabrica.', correcta: false, retro: 'A quien fabrica lo obliga la Resolución 1160. A quien dispensa lo obliga otra norma, y no lo exime el tamaño.' },
        { texto: 'Que la norma se lo exige, y que puede ser sencillo y a su medida.', correcta: true, retro: 'Así es. El Decreto 780 y la Resolución 1403 incluyen a todo establecimiento farmacéutico [4,5]. Lo que cambia con el tamaño es la complejidad.' },
        { texto: 'Que le conviene, pero solo si piensa certificarse en ISO 9001.', correcta: false, retro: 'Son dos asuntos separados. El sistema es obligatorio; la certificación ISO es una decisión voluntaria.' },
      ],
    },
    {
      despuesDe: 4, objetivo: [1, 2],
      pregunta: 'Un gerente dice: «Saquemos ISO 9001 y con eso cubrimos las buenas prácticas». ¿Qué falla en su razonamiento?',
      opciones: [
        { texto: 'Que ISO 9001 no trata la calidad, sino la parte comercial.', correcta: false, retro: 'Sí trata la gestión de la calidad. Lo que no hace es ocuparse de lo específico de un medicamento ni autorizar su fabricación.' },
        { texto: 'Que primero tendría que certificarse en ICH Q10.', correcta: false, retro: 'No existe un programa de certificación en ICH Q10 [6]. Se usa como guía.' },
        { texto: 'Que ISO es voluntaria y no reemplaza lo que exige la ley.', correcta: true, retro: 'Eso es. Las BPM son obligatorias y las verifica el INVIMA [1]. ISO 9001 puede sumarse, pero no ocupa su lugar.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Mide lo que ya sabes de la norma', texto: 'Antes de seguir con los modelos voluntarios, comprueba qué tan firme está tu base en regulación con diez preguntas y sus respuestas.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
    { titulo: 'Prueba tu punto de partida en calidad', texto: 'Este examen recorre desviaciones, acciones correctivas y riesgos. Hazlo ahora y repítelo al cerrar la unidad: así verás qué cambió.', boton: 'Practicar calidad farmacéutica', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La respuesta de Duván al laboratorio',
    enunciado: 'El laboratorio de Cali fabrica tabletas y tiene vigente su certificado de BPM. Un cliente del exterior pregunta por escrito: «¿Su compañía cumple con ICH Q10? Adjunte el certificado». La gerente propone contestar que no, porque no tienen ese papel. Veamos cómo lo resuelve Duván.',
    pasos: [
      { titulo: 'Separar la pregunta en dos', accion: 'El cliente pregunta si **trabajan** según Q10 y, además, pide un **certificado**.', porque: 'La primera parte tiene respuesta. La segunda pide algo que no existe [6].' },
      { titulo: 'Mirar lo que obliga', accion: 'Confirma que el certificado de BPM está vigente y anota su fecha de vencimiento.', porque: 'Es la base de cualquier respuesta. Sin ella, hablar de Q10 no tiene sentido [1].' },
      { titulo: 'Comparar con el modelo', accion: 'Revisa cuatro cosas: seguimiento de procesos y productos, acciones correctivas y preventivas, control de cambios y revisión por la gerencia.', porque: 'Son los cuatro elementos que Q10 describe [2]. Encuentra evidencia de los tres primeros. El cuarto se hace, pero sin acta.' },
      { titulo: 'Contestar sin exagerar', accion: 'Redacta una respuesta que diga qué tienen, con qué evidencia y qué están completando.', porque: 'Afirmar un cumplimiento total sería falso y se cae en la primera auditoría del cliente.' },
    ],
    conclusion: 'La carta quedó así: «ICH Q10 es una guía y no tiene programa de certificación. Adjuntamos nuestro certificado de BPM. Nuestro sistema aplica los cuatro elementos del modelo; estamos formalizando los registros de la revisión por la dirección, con fecha de cierre definida». Es más corta que un certificado y dice mucho más.',
  },
  practica: {
    titulo: 'El correo de la bodega', objetivo: [3, 4],
    enunciado: 'La bodega del grupo recibe, almacena y distribuye medicamentos de terceros. Quiere entrar a una licitación que da puntos por tener ISO 9001. Duván la visita y encuentra que no hay registro de los reclamos de los clientes. Las entregas equivocadas se corrigen por teléfono, y nadie revisa por qué ocurren. La gerente pregunta si contrata ya al organismo de certificación.',
    preguntas: [
      '¿Qué norma le aplica hoy, antes de hablar de ISO?',
      '¿Qué problema debe resolver primero y por qué?',
      '¿Qué le responderías sobre el certificado?',
    ],
    pistas: [
      'Vuelve a la segunda sección: ¿qué dice la norma sobre quien almacena y distribuye?',
      'Busca lo que se repite sin que nadie lo investigue.',
      'No es un no. Es un orden: qué va antes y qué va después.',
    ],
    solucion: [
      '**La norma.** El Decreto 780 de 2016 y la Resolución 1403 de 2007 alcanzan a los establecimientos que almacenan y distribuyen medicamentos, y les piden un sistema de gestión de la calidad [4,5].',
      '**El problema.** Las entregas equivocadas se corrigen, pero no se registran ni se investigan. La Resolución 1403 pide medir los procesos y conocer la satisfacción de los usuarios [5]. Sin registro no hay cómo hacerlo.',
      '**El certificado.** Puede buscarlo, y tiene una razón comercial clara. Pero conviene que primero ponga a funcionar el registro de reclamos y el análisis de causas. Con eso cumple la norma y, de paso, tiene con qué mostrar un sistema real.',
      'Si tu respuesta fue contratar la certificación de inmediato, piensa qué vería una persona auditora al preguntar por el último reclamo.',
    ],
  },
  caso: {
    titulo: 'La reunión del viernes', objetivo: [1, 3],
    contexto: 'El viernes, el laboratorio recibe una oferta. Una consultora promete «certificarlos en ICH Q10 en tres meses» y asegura que con eso «ya no se preocupan por la próxima visita del INVIMA». La gerente está entusiasmada y le pide a Duván su concepto antes de firmar.',
    pregunta: '¿Qué concepto le da Duván?',
    opciones: [
      { texto: 'Firmar, porque Q10 incluye las buenas prácticas y así quedan cubiertas las dos.', correcta: false, retro: 'Q10 incluye las BPM que apliquen, pero la inspección se hace contra la Resolución 1160. Y el certificado que ofrecen no existe.' },
      { texto: 'No firmar, porque Q10 es opcional y no le aporta nada al laboratorio.', correcta: false, retro: 'Es opcional, pero sí aporta: ordena el papel de la gerencia y cubre etapas que las BPM no detallan. El problema está en la oferta, no en la guía.' },
      { texto: 'No firmar esa oferta y usar Q10 como guía para mejorar lo que ya tienen.', correcta: true, retro: 'Eso es. No hay programa de certificación en Q10 [6] y nada reemplaza el cumplimiento de las BPM [1]. La guía es pública y gratuita: se puede empezar por comparar.' },
      { texto: 'Pedir que cambien el certificado de Q10 por uno de ISO 9001 y firmar.', correcta: false, retro: 'ISO 9001 sí se certifica, pero tampoco reemplaza la inspección del INVIMA. Y nadie ha dicho para qué la necesita el laboratorio.' },
    ],
  },
  errores: [
    { error: 'Decir que una empresa está «certificada en ICH Q10».', correccion: 'Q10 es una guía sin programa de certificación [6]. Lo correcto es decir que el sistema se diseñó siguiendo ese modelo.' },
    { error: 'Pensar que solo los laboratorios necesitan un sistema de calidad.', correccion: 'La norma se lo pide también a quien almacena, distribuye o dispensa medicamentos [4,5].' },
    { error: 'Presentar una recomendación de ICH o de la OMS como si fuera ley colombiana.', correccion: 'Di siempre de dónde viene la exigencia. Si está en la Resolución 1160, obliga. Si está solo en la guía, se recomienda.' },
    { error: 'Armar un sistema aparte para cada modelo.', correccion: 'Los tres se apoyan entre sí. Un solo proceso bien hecho puede responder a los tres.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'De los tres modelos, ¿cuál obliga a quien fabrica medicamentos para Colombia?', respuesta: 'Las buenas prácticas de manufactura, adoptadas por la Resolución 1160 de 2016. ICH Q10 se recomienda e ISO 9001 es voluntaria.' },
    { objetivo: 2, pregunta: '¿Qué añade ICH Q10 a las buenas prácticas?', respuesta: 'El recorrido completo del producto, desde el desarrollo hasta el fin de su fabricación, y tareas concretas para la dirección.' },
    { objetivo: 2, pregunta: '¿Sobre qué está construida ICH Q10?', respuesta: 'Sobre los conceptos de calidad de ISO y las buenas prácticas de manufactura que apliquen en cada región.' },
    { objetivo: 3, pregunta: '¿Cuáles son las tres preguntas para empezar y por qué en ese orden?', respuesta: '¿Qué me obliga? ¿Qué me falta? ¿Quién pide algo más? Primero lo obligatorio, para que lo demás se apoye en algo firme.' },
    { objetivo: 4, pregunta: 'Un cliente te pide el certificado de ICH Q10. ¿Qué le envías?', respuesta: 'Una explicación breve de que ese programa no existe, el certificado de BPM vigente y la evidencia de los elementos que ya aplicas.' },
  ],
  resumen: [
    'Un sistema de calidad **dirige y controla**. Los documentos lo apoyan, pero no lo reemplazan.',
    'Las **BPM obligan** a quien fabrica. A quien almacena, distribuye o dispensa lo obligan el **Decreto 780 y la Resolución 1403**.',
    '**ICH Q10 recomienda** y no se certifica. Aporta el ciclo de vida completo y el papel de la dirección.',
    '**ISO 9001 es voluntaria** y sirve para cualquier sector. No autoriza a fabricar.',
    'Para elegir: **qué me obliga, qué me falta y quién pide algo más**, en ese orden.',
  ],
  referencias: [
    R1160('Artículos 2, 3 y 5; Anexo 1, numerales 1.2, 1.3 y 2.1'),
    Q10('Secciones 1.1 a 1.3, 1.7, 3.2 y glosario'),
    ISO_PAGINA,
    D780('Artículos 2.5.3.10.2 y 2.5.3.10.12'),
    R1403('Artículos 1 y 17'),
    QA('Apartado 3, pregunta 4'),
    OMS('Numerales 1.1 a 1.7'),
    ISO_USO,
  ],
  keywords: ['sistema de gestión de calidad farmacéutico', 'modelos de SGC', 'ICH Q10', 'ISO 9001:2026', 'buenas prácticas de manufactura', 'Resolución 1160 de 2016', 'Resolución 1403 de 2007', 'sistema de calidad droguería', 'certificado ICH Q10', 'curso gestión de calidad farmacéutica'],
};
