/**
 * Clase 3. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Primera, segunda y tercera parte: paráfrasis de la vista pública de ISO 19011:2026.
 * Esa vista ubica a las autoridades reguladoras en la tercera parte. La clase lo dice y
 * separa la inspección, porque en Colombia tiene consecuencias legales propias
 * (Decreto 335 de 2022 y Ley 9 de 1979, art. 576).
 *
 * Leído completo: Resolución 1160, Anexo 1, capítulos 7 y 8; ICH Q10, sección 2.7;
 * Billah 2017 (texto completo) y Sanni 2024 (resumen, introducción y figura 5).
 * Ojo: el estudio de Bangladesh es de vacunas y sus sitios se eligieron a propósito;
 * no representa a todo el país y la clase lo cuenta como lo que pasó en esos sitios.
 *
 * El caso de Barrancabermeja es inventado.
 */
import { ISO19011, R1160, D335, SANNI, Q10, BILLAH, Q9, LEY9 } from './fuentes.mjs';

export default {
  titulo: 'Tipos de auditoría: primera, segunda y tercera parte, autoinspección e inspección regulatoria',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Hola, y te doy la bienvenida a otra clase del Curso de Auditoría de Calidad Farmacéutica. Hoy vas a conocer cuatro visitas que se parecen mucho por fuera. Todas traen libreta, hacen preguntas y piden registros. Pero cada una tiene un dueño distinto y puede terminar de una manera distinta. Si sabes quién la pidió, ya sabes la mitad de lo que necesitas.' },
  objetivo: 'El objetivo de esta clase es que reconozcas quién pide cada tipo de auditoría, qué busca y qué puede pasar después, para que elijas la mirada correcta y te prepares sin confundir una con otra.',
  gancho: {
    titulo: 'Cuatro visitas en un mes',
    texto: 'Osvaldo coordina los despachos de un laboratorio de Barrancabermeja que fabrica óvulos. Deben viajar fríos, entre 2 y 8 grados. En octubre recibió a cuatro grupos. Primero, dos colegas de otras áreas. Después, una clínica que les compra. Luego, una entidad que certifica sistemas de calidad. Y al final, el INVIMA. Los cuatro le pidieron el registro de temperatura del cuarto frío. A la cuarta vez, Osvaldo ya lo tenía impreso y perfecto. Solo la clínica le hizo otra pregunta: «¿Y en el camión?». Osvaldo no supo qué contestar.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/instituciones.webp', ancho: 1000, alto: 667,
      alt: 'Un grupo de personas reunidas alrededor de una mesa revisa gráficos en una pantalla.',
      pie: 'Una reunión de apertura se ve igual en casi todas las visitas. Lo que cambia es quién la convocó.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/particulas-de-vidrio-con-dos-luces.webp', ancho: 708, alto: 233,
      alt: 'Dos imágenes de microscopio de una misma muestra. En la primera se ven láminas de vidrio de colores. En la segunda, un fondo gris donde esas láminas no se distinguen.',
      pie: 'Láminas de vidrio desprendidas de un frasco para inyectables. Las dos imágenes son de microscopio y muestran la misma muestra. A la izquierda, la luz cae de frente y el vidrio brilla en colores. A la derecha, la luz llega de lado y el vidrio casi desaparece [4]. Con las auditorías pasa algo parecido: lo que se ve depende de dónde se mira.',
      credito: { fuente: 'Sanni AM, Opalade AA, Shamirian A, et al. Appl Microsc. 2024;54:9, figura 5', url: 'https://doi.org/10.1186/s42649-024-00101-3', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles e y f.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/temperatura-de-cajas-frias-en-transporte.webp', ancho: 742, alto: 288,
      alt: 'Dos gráficas de temperatura contra horas de viaje. En la primera, tres líneas suben por encima de ocho grados. En la segunda, varias líneas bajan de dos grados.',
      pie: 'Cajas frías que se salieron del rango durante el viaje, en Bangladesh. Las líneas punteadas marcan 2 y 8 grados. A la izquierda, viajes largos que terminaron calientes. A la derecha, viajes cortos que, casi todos, bajaron de 2 grados [6]. Dentro de la nevera de donde salieron, nada de esto se veía.',
      credito: { fuente: 'Billah MM, Zaman K, Estivariz CF, et al. J Infect Dis. 2017;216(Suppl 1):S114–21, figura 3', url: 'https://doi.org/10.1093/infdis/jiw591', licencia: 'CC BY 3.0', cambios: 'Recorte: cajas con temperatura fuera de rango.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Tres de los cuatro grupos no preguntaron por el camión. ¿Hicieron mal su trabajo?',
      respuesta: 'No necesariamente. Cada uno vino con un encargo distinto. La clínica recibe las cajas y conoce el final del viaje, por eso preguntó. En la clase verás qué puede ver cada mirada y qué se le escapa.',
    },
    {
      pregunta: 'Una empresa contrata a una consultora para que haga su autoinspección. ¿Sigue siendo una revisión interna?',
      respuesta: 'Sí. Lo que cuenta es quién la pide y para quién es el resultado, no de dónde viene la persona que mira.',
    },
  ],
  objetivos: [
    'Clasificar una visita como de primera, segunda o tercera parte, según quién la pide y para qué.',
    'Explicar qué distingue a la inspección de la autoridad de las demás visitas.',
    'Decidir cuándo conviene auditar a un proveedor o contratista y qué preguntar.',
    'Reconocer qué riesgos puede dejar sin ver cada tipo de auditoría.',
  ],
  conceptos: [
    { icono: 'Users', termino: 'Primera parte', definicion: 'La empresa se mira a sí misma. Puede hacerlo con su gente o con alguien que actúe en su nombre [1].' },
    { icono: 'Truck', termino: 'Segunda parte', definicion: 'Mira alguien que tiene interés en el resultado, como un cliente que revisa a su proveedor [1].' },
    { icono: 'BadgeCheck', termino: 'Tercera parte', definicion: 'Mira una organización independiente, como la que otorga un certificado [1].' },
    { icono: 'ClipboardCheck', termino: 'Autoinspección', definicion: 'La revisión de primera parte que las buenas prácticas de manufactura exigen a los fabricantes de medicamentos [2].' },
    { icono: 'Landmark', termino: 'Inspección', definicion: 'La visita de la autoridad sanitaria. Termina en un acta con un concepto y puede tener consecuencias legales [3].' },
  ],
  mapa: {
    centro: '¿Quién está mirando?',
    ramas: [
      { titulo: 'Tú mismo', icono: 'Users', nodos: ['Primera parte', 'Autoinspección', 'Auditoría de calidad', 'También con ayuda externa'] },
      { titulo: 'Quien te compra', icono: 'Truck', nodos: ['Segunda parte', 'Clientes', 'Tú, cuando auditas a un proveedor'] },
      { titulo: 'Un independiente', icono: 'BadgeCheck', nodos: ['Tercera parte', 'Certifica un sistema de gestión'] },
      { titulo: 'La autoridad', icono: 'Landmark', nodos: ['Inspección', 'Acta y concepto', 'Medidas y sanciones'] },
    ],
  },
  secciones: [
    {
      titulo: 'La pregunta que ordena todo: ¿quién la pidió?',
      parrafos: [
        'Osvaldo llamó «auditoría» a las cuatro visitas. Es lo normal, porque se sienten igual. Para distinguirlas no sirve mirar la libreta ni el cargo de quien llega. Sirve preguntar **quién la pidió y para quién es el resultado**.',
        'La guía ISO 19011 usa tres nombres. Es de primera parte cuando la empresa se revisa a sí misma. Es de segunda parte cuando la revisa alguien con interés en ella, como un cliente. Es de tercera parte cuando la revisa una organización independiente [1].',
        'Esa guía ubica también a las autoridades en la tercera parte, porque son independientes de la empresa [1]. En este curso las vamos a tratar aparte. La razón es práctica. A una entidad certificadora puedes decirle que no quieres seguir. A la autoridad sanitaria, no.',
        'Mira la imagen del vidrio. La muestra es la misma y el microscopio también. Cambia la luz y cambia lo que aparece. Por eso ninguna de las cuatro visitas reemplaza a las otras.',
        'Saber de dónde viene la luz también te ayuda a prepararte. Cambia lo que vas a mostrar, quién debe estar en la sala y qué se puede acordar al final. Con un cliente se puede negociar un plazo. Con una norma obligatoria se cumple, o se explica por qué todavía no.',
      ],
    },
    {
      titulo: 'Primera parte: mirarse antes de que miren',
      parrafos: [
        'Los dos colegas de Osvaldo hicieron una **autoinspección**. Para un fabricante de medicamentos no es un gesto de buena voluntad. La Resolución 1160 pide instrucciones escritas, un equipo capaz de evaluar con objetividad, un reporte y un seguimiento de lo que se corrigió. Debe hacerse por lo menos una vez al año [2].',
        'Su gran ventaja es la confianza. Nadie esconde un registro a quien almuerza con él. Se puede preguntar con calma, volver al otro día y mirar un turno de noche.',
        'Su gran debilidad es la costumbre. Los colegas revisaron el cuarto frío, porque así decía la lista del año anterior. El camión no estaba en la lista. Nadie lo había notado, porque todos conocían la lista de memoria.',
        'La costumbre tiene remedios sencillos. Rota a las personas. Cambia el orden del recorrido. Deja en la lista un espacio en blanco para algo que nadie haya mirado antes. Y una vez al año, sigue un producto completo, desde la materia prima hasta la firma de quien lo recibe.',
        'Para refrescar los ojos, la misma resolución sugiere sumar una **auditoría de calidad**. La suelen hacer especialistas externos o un equipo que la administración designa. Su propósito es mejorar el sistema, no solo comprobarlo [2]. Aunque la persona venga de afuera, sigue siendo la empresa la que se mira.',
      ],
    },
    {
      titulo: 'Segunda parte: lo que haces por contrato también es tuyo',
      parrafos: [
        'La clínica compra óvulos y los guarda en su propia nevera. Si llegan tibios, el problema es suyo. Por eso preguntó por el camión. Fue una auditoría de **segunda parte**, y dio justo donde dolía.',
        'El laboratorio también puede ponerse de ese lado. El transporte lo hace una empresa contratada, y entregar la carga no es entregar la responsabilidad. La guía ICH Q10 lo dice sin rodeos: quien contrata sigue respondiendo. Le toca evaluar antes de firmar, dejar claras las responsabilidades por escrito y vigilar el desempeño [5].',
        'La norma colombiana va en la misma dirección. Cuando un fabricante contrata producción o análisis, el contrato debe permitirle auditar al contratista. Este no puede pasarle el trabajo a otro sin su permiso. Y las auditorías de calidad se extienden a proveedores y contratistas [2].',
        '¿Vale la pena preocuparse por un viaje? Un equipo lo midió en Bangladesh, con vacunas. En las neveras había monitores de temperatura en todos los casos. En las cajas y termos que salían a la calle, solo en uno de cada cinco. Cuando los investigadores pusieron sus propios sensores, varias cajas se habían calentado o congelado en el camino, y nadie lo sabía [6].',
        'No hay que auditar a todos los proveedores. Quien vende las cajas de cartón del archivo no necesita tu visita. La guía ICH Q9 propone decidirlo según el riesgo: qué tanto puede dañar el producto, qué historial tiene y qué ha cambiado [7].',
        'Cuando sí toca ir, hay preguntas que rinden más que otras. ¿Qué hacen cuando algo sale mal? ¿A quién avisan y en cuánto tiempo? ¿Qué parte del trabajo le pasan a otro? ¿Me pueden mostrar el último problema que tuvieron? Quien contesta la última con naturalidad suele tener las demás en orden.',
      ],
    },
    {
      titulo: 'Tercera parte: un certificado dice algo, no todo',
      parrafos: [
        'La tercera visita la hizo una entidad certificadora. No compra óvulos ni trabaja en la planta. Vino a comprobar si el sistema de gestión cumple una norma que la empresa escogió. Si todo sale bien, entrega un certificado que se puede mostrar a cualquiera.',
        'Ese papel tiene valor. Dice que un independiente miró y encontró un sistema ordenado. Pero no dice que un lote sea bueno. Tampoco reemplaza el **certificado de buenas prácticas de manufactura**. Ese lo tramita el fabricante ante el INVIMA, con requisitos y visita propios [3].',
        'Aquí suele aparecer un malentendido caro. Una persona de compras recibe un certificado bonito de un proveedor y lo archiva sin leerlo. Conviene mirar tres cosas: qué norma certifica, qué sede y qué actividades cubre. Un certificado de la oficina de Bogotá no habla de la bodega donde guardan tu materia prima. Mira también la fecha. Si algo no cuadra, llama a la entidad que lo expidió y pregunta.',
      ],
    },
    {
      titulo: 'La inspección: la única que puede cerrar la puerta',
      parrafos: [
        'La cuarta visita se veía igual y era de otra naturaleza. El INVIMA no fue invitado a opinar. Comprueba si se cumple una norma obligatoria. Al terminar deja un acta con su concepto, que puede ser cumple, cumple condicionado o no cumple [3].',
        'Ese concepto no es una sugerencia. Hay algo más. Si encuentra un riesgo para la salud, la autoridad puede suspender trabajos, decomisar productos o cerrar temporalmente un lugar. La Ley 9 de 1979 dice que esas medidas se aplican de inmediato [8]. Ningún cliente ni certificador tiene ese poder. Lo verás con detalle en la clase seis.',
        'De ahí sale un consejo para la vida diaria. A un colega le puedes contestar «creo que sí, déjame buscar». A la autoridad también le puedes decir que vas a buscar. Lo que no conviene, con ninguno de los cuatro, es adivinar.',
        '¿Y el camión de Barrancabermeja? Osvaldo no discutió con la clínica. Metió un registrador de temperatura en tres cajas del siguiente despacho. Dos llegaron bien. La tercera, que viajó pegada a la puerta, pasó una hora por encima de 9 grados. El laboratorio revisó qué hacer con esos óvulos, auditó a la transportadora y cambió la manera de cargar.',
        'Lo último que hizo Osvaldo fue agregar una línea a la lista de la autoinspección: «¿Qué pasa entre nuestra puerta y la del cliente?». Así, una pregunta que llegó de afuera se quedó adentro.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 1,
      titulo: '¿Qué visita es esta?',
      alt: 'Flujo de dos preguntas para reconocer una visita: si llega la autoridad es inspección; si el resultado es para la propia empresa es primera parte; si es para un cliente es segunda parte; si es para un certificador es tercera parte.',
      preguntas: [
        { pregunta: '¿Llega una autoridad sanitaria en ejercicio de sus funciones?', respuestas: [
          { cuando: 'Sí', hacer: 'Es una inspección. Pide la identificación, avisa a la dirección técnica y acompaña el recorrido.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pregunta para quién es el resultado.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Para quién es el informe?', respuestas: [
          { cuando: 'Para la misma empresa que se revisa', hacer: 'Primera parte. No importa si quien mira viene de afuera.', tono: 'normal' },
          { cuando: 'Para quien compra o contrata', hacer: 'Segunda parte. Averigua qué producto o servicio le interesa.', tono: 'normal' },
          { cuando: 'Para una entidad independiente que certifica', hacer: 'Tercera parte. Averigua qué norma, qué sede y qué actividades cubre.', tono: 'normal' },
        ] },
      ],
      nota: 'Es un ejemplo nuestro para ubicarse rápido en la puerta.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: '¿Quién llevaba un monitor de temperatura?',
      alt: 'Dos barras. En los sitios de almacenamiento, el cien por ciento de las neveras tenía monitor. En los recipientes de transporte, el veintiuno por ciento.',
      eje: 'Porcentaje de equipos con monitor de temperatura',
      barras: [
        { etiqueta: 'Neveras y congeladores', valor: 100, rotulo: '100 %', tono: 'bien' },
        { etiqueta: 'Recipientes de transporte', valor: 21, rotulo: '21 %: 14 de 66', tono: 'alto' },
      ],
      fuente: 'Billah y colaboradores, 2017, en sitios escogidos de Bangladesh [6].',
      nota: 'Una autoinspección que solo mira la nevera habría encontrado todo en orden.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Las cuatro visitas de octubre',
      alt: 'Tabla que compara autoinspección, auditoría de cliente, auditoría de certificación e inspección según quién la pide, qué busca, qué puede pasar y qué se le puede escapar.',
      columnas: ['Visita', 'Quién la pide', 'Qué puede pasar después', 'Qué se le puede escapar'],
      filas: [
        ['Autoinspección, primera parte', 'La propia empresa', 'Correcciones internas y seguimiento', 'Lo que ya nadie nota por costumbre'],
        ['Auditoría de un cliente, segunda parte', 'Quien compra o contrata', 'Sigue comprando, pide cambios o se va', 'Lo que no toca su producto'],
        ['Auditoría de certificación, tercera parte', 'La empresa, a una entidad independiente', 'Obtiene, mantiene o pierde el certificado', 'Lo que está fuera de la norma escogida'],
        ['Inspección de la autoridad', 'La autoridad, de oficio o porque se solicitó un trámite', 'Concepto en un acta, medidas o sanciones', 'Lo que no ocurre durante los días de visita'],
      ],
      nota: 'La última columna es experiencia de oficio, no texto de una norma.',
      fuente: 'ISO 19011:2026, Resolución 1160, Decreto 335 y Ley 9 [1,2,3,8].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea',
      titulo: 'De afuera no siempre es externa',
      texto: 'Si contratas a alguien para que te revise y el informe es para ti, es una auditoría de primera parte. La persona es externa. La auditoría, no.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un laboratorio contrata a una consultora de Medellín para revisar su área de pesaje. El informe es solo para la gerencia. ¿Qué tipo de auditoría es?',
      opciones: [
        { texto: 'De tercera parte, porque la consultora no pertenece al laboratorio.', correcta: false, retro: 'Ser externa no basta. La tercera parte es independiente de la empresa y no trabaja en su nombre.' },
        { texto: 'De primera parte, porque la consultora actúa en nombre del laboratorio.', correcta: true, retro: 'Correcto. La empresa se está mirando a sí misma, con ojos prestados.' },
        { texto: 'De segunda parte, porque hay un contrato entre las dos empresas.', correcta: false, retro: 'El contrato no la define. Sería de segunda parte si el laboratorio revisara a la consultora como proveedora.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 2,
      pregunta: '¿Qué distingue de verdad a una inspección del INVIMA de la auditoría de un cliente?',
      opciones: [
        { texto: 'Que revisa una norma obligatoria y puede tomar medidas de inmediato.', correcta: true, retro: 'Eso es. Un cliente puede dejar de comprar. La autoridad puede suspender trabajos o decomisar productos.' },
        { texto: 'Que hace preguntas más difíciles y pide una mayor cantidad de registros.', correcta: false, retro: 'Hay clientes mucho más minuciosos. La dificultad no cambia la naturaleza de la visita.' },
        { texto: 'Que siempre llega sin anunciarse y nadie sabe cuándo va a terminar.', correcta: false, retro: 'Las visitas para obtener un certificado se programan. Lo que cambia es el poder que tiene quien visita.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: '¿Se acerca una auditoría de certificación?', texto: 'Este artículo te lleva paso a paso por la preparación, desde los documentos hasta la conversación del último día.', boton: 'Ver cómo prepararse', ruta: '/articulos/como-preparar-auditoria-certificacion' },
    { titulo: 'Mide lo que ya sabes', texto: 'En el examen de calidad farmacéutica hay preguntas de proveedores, sistemas y autoinspección. Hazlo ahora, con las cuatro visitas frescas.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: '¿A cuál proveedor visitar primero?',
    enunciado: 'El laboratorio de Osvaldo tiene presupuesto para una sola visita este semestre. Los candidatos son tres. Un proveedor fabrica la base grasa de los óvulos y acaba de mudarse de planta. Otro vende guantes y lleva ocho años sin quejas. El tercero imprime las cajas y el año pasado mezcló dos referencias.',
    pasos: [
      { titulo: 'Preguntar qué toca al paciente', accion: 'La base grasa entra en cada óvulo. La caja lleva el nombre y la concentración. Los guantes no llegan al paciente.', porque: 'La naturaleza de lo que se compra es una de las dos cosas que la norma pide mirar antes de aprobar a un proveedor [2].' },
      { titulo: 'Mirar el historial', accion: 'Los guantes tienen ocho años limpios. La imprenta tiene una mezcla reciente. La base grasa no tenía problemas, pero eso fue en la planta anterior.', porque: 'El historial es la otra cosa que pide la norma. Un traslado deja parte de ese historial sin valor.' },
      { titulo: 'Buscar otra forma de vigilar', accion: 'La mezcla de cajas se puede atrapar con una revisión en la recepción. Un cambio en la base grasa quizá no se note en un análisis corriente.', porque: 'La visita se gasta donde el control propio llega menos lejos.' },
      { titulo: 'Decidir y escribirlo', accion: 'La visita es para la base grasa. A la imprenta se le pide su plan de corrección y se refuerza la recepción. Los guantes siguen igual.', porque: 'Dejar escrita la razón permite revisarla cuando algo cambie.' },
    ],
    conclusion: 'Un cambio grande pesó más que una falla conocida. No es una regla fija. Si la imprenta hubiera mezclado cajas tres veces, la respuesta podría ser otra.',
  },
  practica: {
    titulo: 'Ponle nombre a cada visita', objetivo: [1, 3],
    enunciado: 'Lee estas cuatro situaciones. Una: la jefa de calidad de una droguería mayorista visita la bodega de la empresa que le guarda productos. Dos: el regente de un hospital revisa con su equipo la recepción de medicamentos, para encontrar fallas antes de fin de año. Tres: una entidad revisa el sistema de gestión de un laboratorio para renovarle un certificado. Cuatro: funcionarios de la secretaría de salud llegan a una droguería a comprobar sus condiciones.',
    preguntas: [
      'Di de qué tipo es cada una y quién la pidió.',
      'En la primera, ¿qué preguntarías sobre lo que ocurre fuera del horario de visita?',
      '¿En cuál de las cuatro una mala respuesta puede terminar en un cierre temporal?',
    ],
    pistas: [
      'Olvida el lugar. Piensa a quién se le entrega el resultado.',
      'Una bodega también trabaja de noche, los domingos y cuando se va la luz.',
    ],
    solucion: [
      '**La primera** es de segunda parte: la mayorista revisa a quien contrató. **La segunda** es de primera parte.',
      '**La tercera** es de tercera parte. **La cuarta** es una inspección de la autoridad.',
      'En la bodega conviene preguntar quién recibe la alarma de temperatura un domingo, y pedir el registro de un fin de semana en vez del de ayer.',
      'El cierre temporal solo puede ordenarlo la autoridad, así que la respuesta es la cuarta.',
    ],
  },
  caso: {
    titulo: 'El camión que no era del contratista', objetivo: [3, 4],
    contexto: 'Un año después, Osvaldo audita a la transportadora. La oficina está ordenada, los registradores tienen calibración vigente y el contrato está firmado. Al salir ve que cargan sus cajas en un camión con el logo de otra empresa. «Es que en diciembre no damos abasto y le pasamos rutas a un aliado», le explican. El laboratorio no lo sabía.',
    pregunta: '¿Cuál es la mejor decisión de Osvaldo?',
    opciones: [
      { texto: 'Cerrar bien la auditoría, porque la empresa contratada mostró todo en regla y el aliado es asunto de ella.', correcta: false, retro: 'El producto viaja en el camión del aliado. Dejarlo fuera del informe es ocultar el riesgo más grande que vio.' },
      { texto: 'Terminar el contrato esa misma tarde y buscar otra transportadora antes de que empiece la temporada.', correcta: false, retro: 'Puede llegar a ser necesario, pero todavía no sabe cómo viajan esas cajas. Cambiar de afán también trae riesgos.' },
      { texto: 'Registrar el hallazgo, pedir los datos de esos viajes y exigir que ningún tercero transporte sin autorización.', correcta: true, retro: 'Primero averigua qué pasó con lo que ya viajó. Después corrige el acuerdo para que el próximo cambio se consulte antes.' },
      { texto: 'Pedir que le confirmen por correo que el aliado también cuida el frío y archivar esa respuesta.', correcta: false, retro: 'Una promesa no es evidencia. Faltan los datos de temperatura y una evaluación de quien transporta.' },
    ],
  },
  errores: [
    { error: 'Creer que un certificado de un proveedor evita evaluarlo.', correccion: 'El certificado es una pieza de la evaluación. También cuentan su historial y la naturaleza de lo que te vende [2].' },
    { error: 'Decir «autoinspección del INVIMA».', correccion: 'La autoinspección la hace la empresa. Lo del INVIMA es una inspección. Confundirlas hace que nadie se sienta responsable de la primera.' },
    { error: 'Preparar la misma carpeta para todas las visitas.', correccion: 'Pregunta antes quién viene y con qué criterio. A un cliente le importa su producto. A la autoridad, la norma completa.' },
    { error: 'Pensar que contratar un servicio traslada el riesgo.', correccion: 'Traslada el trabajo. Quien contrata sigue respondiendo por el resultado [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Un hospital revisa a la empresa que le fabrica nutriciones parenterales. ¿Qué tipo de auditoría es?', respuesta: 'De segunda parte: la hace quien contrata y tiene interés en el resultado.' },
    { objetivo: 2, pregunta: '¿Por qué tratamos la inspección aparte si la autoridad también es independiente?', respuesta: 'Porque verifica una norma obligatoria y puede tomar medidas y sancionar. Una certificación se escoge. Una inspección, no.' },
    { objetivo: 3, pregunta: '¿Qué dos cosas se miran antes de aprobar a un proveedor de materiales?', respuesta: 'Su historial y la naturaleza de lo que va a suministrar. Con eso se decide si hace falta una auditoría.' },
    { objetivo: 4, pregunta: '¿Qué debilidad típica tiene una autoinspección?', respuesta: 'La costumbre. Se revisa siempre lo mismo y se deja de notar lo que todos dan por normal.' },
    { objetivo: 4, pregunta: '¿Qué enseñó el estudio de Bangladesh a quien audita la cadena de frío?', respuesta: 'Que la nevera puede estar vigilada y el viaje no. Hay que seguir el producto hasta que llega.' },
  ],
  resumen: [
    'Para saber qué auditoría es, pregunta **quién la pidió** y para quién es el resultado [1].',
    'La **autoinspección** es obligatoria para los fabricantes, por lo menos una vez al año [2].',
    'Contratar un servicio no entrega la **responsabilidad**. Se evalúa antes, se acuerda por escrito y se vigila [5].',
    'Un certificado de un sistema de gestión **no reemplaza** el de buenas prácticas de manufactura [3].',
    'Solo la **autoridad** puede tomar medidas inmediatas que detengan el trabajo [8].',
  ],
  referencias: [
    ISO19011('Términos de la vista previa pública: auditorías de primera, segunda y tercera parte. La norma completa es de pago'),
    R1160('Anexo 1, numerales 7.3, 7.9 y 8.1 a 8.9'),
    D335('Artículos 2, 3, 5 y 6'),
    SANNI,
    Q10('Sección 2.7, actividades contratadas y materiales comprados'),
    BILLAH,
    Q9('Anexo II, apartado II.1, auditoría e inspección'),
    LEY9('Artículo 576'),
  ],
  keywords: [
    'tipos de auditoría', 'auditoría de primera parte', 'auditoría de segunda parte', 'auditoría de tercera parte',
    'autoinspección BPM', 'auditoría a proveedores farmacéuticos', 'inspección INVIMA', 'auditoría interna y externa',
  ],
};
