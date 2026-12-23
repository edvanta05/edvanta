/**
 * Clase 1. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: Du 2021 (brote por gel anestésico) y las partes citadas de la
 * Resolución 1160, la OMS TRS 986, el Decreto 335, ICH Q10 e ICH Q9(R1).
 * Leído por partes: Yu 2025 (introducción, métodos y figura 1).
 *
 * ISO 19011:2026 no se leyó: solo sus páginas públicas en el buscador.
 *
 * El numeral 15.8 de la 1160 trae un error de traducción («cuando no se realizan»).
 * Por eso la regla de registrar en el momento se cita de la OMS, de donde viene.
 *
 * El caso de Itagüí y sus cifras son inventados.
 */
import { ISO19011, R1160, D335, Q10, DU, YU, OMS, Q9 } from './fuentes.mjs';

export default {
  titulo: 'Introducción al curso: la auditoría como herramienta de calidad farmacéutica',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. Si la palabra auditoría te hace pensar en alguien con una lista buscando culpables, esta clase es para ti. Vamos a ver qué hace una auditoría, qué descubre que un análisis no puede ver y por qué se parece más a una revisión médica que a un juicio. Al final sabrás en qué se diferencia de una visita del INVIMA.' },
  objetivo: 'El objetivo de esta clase es que entiendas para qué sirve una auditoría de calidad, qué recorrido sigue desde lo que se observa hasta lo que se corrige y en qué se diferencia de una inspección de la autoridad.',
  gancho: {
    titulo: 'Treinta días escritos con el mismo esfero',
    texto: 'Leandro trabaja en aseguramiento de calidad, en un laboratorio de geles de Itagüí. Es su primera autoinspección. Los últimos doce lotes cumplieron todas sus especificaciones, y en producción le dicen que será un trámite. Llega al cuarto del agua y pide el registro de limpieza del tanque. Son treinta casillas diarias, todas llenas. La letra es idéntica y la tinta también. La casilla de mañana ya está firmada. Nadie se ha quejado de un solo producto. ¿Hay algo que reportar?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Cinco profesionales de salud e industria conversan alrededor de una mesa mientras miran una tableta.',
      pie: 'Una buena auditoría se parece a esto: varias personas miran juntas lo mismo y buscan entenderlo.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/curva-de-un-brote-por-gel-contaminado.webp', ancho: 796, alto: 487,
      alt: 'Gráfico de barras con los casos de cada mes de 2018. Suben desde marzo, siguen altos mientras se señalan tres medidas y bajan a cero al final.',
      pie: 'Las barras cuentan los casos de infección de cada mes en el hospital, desde marzo de 2018. Las flechas señalan momentos de la investigación. Fíjate en lo que pasa después de las primeras: la limpieza mejora y los casos siguen. Las barras desaparecen cuando se retira el gel [5].',
      credito: { fuente: 'Du M, Song L, Wang Y, et al. Antimicrob Resist Infect Control. 2021;10:1, figura 1', url: 'https://doi.org/10.1186/s13756-020-00855-x', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/colonias-de-burkholderia-en-medio-selectivo.webp', ancho: 477, alto: 224,
      alt: 'Ocho placas de cultivo en dos filas. En las de arriba el medio es anaranjado y rosado; en las de abajo es rojo. Se ven colonias pequeñas y claras.',
      pie: 'Así se busca esa bacteria en un laboratorio farmacéutico. Cada círculo es una placa de cultivo, y cada punto claro es una colonia. Las dos filas comparan dos medios que frenan a otros microbios. Un medio así solo sirve si alguien decidió buscarla, y esa decisión también se audita [6].',
      credito: { fuente: 'Yu M, Wang S, Zhong Y, et al. Front Microbiol. 2025;16:1631983, figura 1', url: 'https://doi.org/10.3389/fmicb.2025.1631983', licencia: 'CC BY 4.0', cambios: 'Recorte: panel A.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Los doce lotes cumplieron. ¿Eso prueba que el tanque se limpió?',
      respuesta: 'No. El resultado habla de las muestras que se analizaron. El registro habla de la limpieza, y ese registro no es creíble: tiene firmada una casilla que todavía no ocurre.',
    },
    {
      pregunta: '¿Qué te gustaría preguntarle a quien llenó las casillas, antes de sacar conclusiones?',
      respuesta: 'Una buena pregunta es abierta: «cuéntame cómo haces esta limpieza un día normal». Quizá falta tiempo, el formato está en otra sede o nadie explicó para qué sirve. La causa se busca con curiosidad.',
    },
  ],
  objetivos: [
    'Explicar por qué un producto que cumple sus análisis puede salir de un sistema que falla.',
    'Describir el recorrido de una auditoría, desde el criterio y la evidencia hasta la corrección comprobada.',
    'Diferenciar la autoinspección, la auditoría de calidad y la inspección de la autoridad.',
    'Decidir qué hacer ante un hallazgo de registros, sin culpar y sin ocultar.',
  ],
  conceptos: [
    { icono: 'Search', termino: 'Auditoría', definicion: 'Un examen ordenado e independiente. Reúne evidencia objetiva y la compara con un criterio para saber hasta dónde se cumple [1].' },
    { icono: 'Scale', termino: 'Criterio de auditoría', definicion: 'La regla con la que se compara: una norma, un procedimiento, un contrato o una especificación [1].' },
    { icono: 'ClipboardCheck', termino: 'Autoinspección', definicion: 'La revisión que el propio fabricante hace de sus buenas prácticas de manufactura. En Colombia es obligatoria [2].' },
    { icono: 'Landmark', termino: 'Inspección de la autoridad', definicion: 'La visita con la que el INVIMA verifica si un establecimiento cumple para recibir o conservar su certificado [3].' },
    { icono: 'RefreshCw', termino: 'Acción correctiva y preventiva', definicion: 'Lo que se hace para que una falla no vuelva, o para que no llegue a ocurrir, después de buscar su causa raíz [4].' },
  ],
  mapa: {
    centro: 'La auditoría como herramienta',
    ramas: [
      { titulo: 'Para qué sirve', icono: 'Target', nodos: ['Ver el sistema detrás del producto', 'Encontrar la falla antes que el paciente', 'Aprender y mejorar'] },
      { titulo: 'Cómo funciona', icono: 'Workflow', nodos: ['Criterio', 'Evidencia', 'Hallazgo', 'Informe', 'Corrección comprobada'] },
      { titulo: 'Quién mira', icono: 'Eye', nodos: ['El propio fabricante', 'Especialistas independientes', 'La autoridad sanitaria'] },
      { titulo: 'Qué no es', icono: 'AlertTriangle', nodos: ['Buscar culpables', 'Repetir el análisis del producto', 'Llenar papeles para la visita'] },
    ],
  },
  secciones: [
    {
      titulo: 'El producto cumple y el sistema falla',
      parrafos: [
        'Empecemos por una historia real, ocurrida en un hospital de China. En marzo de 2018, un paciente tuvo fiebre después de un examen de la vejiga. En su orina apareció una bacteria, *Burkholderia cepacia*. Luego llegó otro caso, y otro más. En total fueron **71 personas** [5].',
        'El equipo sospechó de los instrumentos. Reforzó la limpieza y siguieron los casos. Empezó a esterilizarlos todos los días y siguieron los casos. Cerró la sala tres días para desinfectarla a fondo, y nada cambió. En noviembre miraron por fin un producto que se usaba siempre y del que nadie dudaba: el gel anestésico. Un lote venía contaminado de fábrica. Lo retiraron y no hubo más infecciones. Todas las personas se recuperaron [5].',
        '¿Qué falló? Varias cosas, y casi ninguna se ve en un frasco. Los autores apuntan al agua de producción como origen posible. En el hospital, los lotes del gel estaban mezclados y nadie anotaba cuál se usó. Además, otros hospitales ya habían avisado y el fabricante estaba retirando el gel, pero se olvidó de notificarle a este [5]. Agua, trazabilidad y retiro: tres piezas de un sistema.',
        'Imagina ahora una auditoría interna en ese hospital, un mes antes del primer caso. Alguien abre el armario de la sala, toma un gel y pregunta: «¿qué lote usaron ayer, y en quién?». Nadie sabe responder. Esa pregunta no habría limpiado el gel, pero habría dejado lista la pista que faltó durante ocho meses.',
        'Por eso las buenas prácticas de manufactura no confían solo en el análisis final. Un análisis mira unas pocas unidades. El sistema las toca todas. La Resolución 1160 dice que esas prácticas buscan bajar los riesgos propios de fabricar, y nombra dos: la **contaminación cruzada** y las **mezclas** [2].',
      ],
    },
    {
      titulo: 'Qué hace, en realidad, quien audita',
      parrafos: [
        'Piensa en el control médico de alguien que se siente bien. No hay síntomas, y aun así se mide la presión y se compara con un valor de referencia. Una auditoría hace lo mismo con un proceso.',
        'Tiene tres piezas. La primera es el **criterio**: lo que debería pasar, escrito antes de llegar. La segunda es la **evidencia**: lo que pasa, visto en un registro, en una entrevista o en el sitio. La tercera es el **hallazgo**, que sale de comparar las dos [1].',
        'Vuelve al tanque de Itagüí. ¿Cuál es el criterio? Un registro se llena cuando se hace la actividad, de manera que se pueda seguir el rastro de lo que ocurrió [7]. ¿La evidencia? Una casilla firmada para mañana. No hace falta discutir si el operario es ordenado o descuidado. Basta poner las dos cosas juntas.',
        'Falta algo que no se ve en la hoja: quién mira. Leandro no trabaja en el cuarto del agua. Si tuviera que revisar su propio turno, le costaría ver lo que ya le parece normal. Por eso quien audita necesita distancia con lo que revisa. Distancia no es frialdad. Es poder contar lo que hay sin defenderlo.',
        'Ese detalle cambia el ambiente de la visita. Un hallazgo describe un hecho frente a una regla. **No describe a una persona.** Cuando la gente lo entiende, deja de esconder y empieza a contar. Y quien cuenta casi siempre conoce la causa.',
      ],
    },
    {
      titulo: 'De mirar a corregir',
      parrafos: [
        'Una auditoría que termina en un archivo no protegió a nadie. La parte que sirve viene después.',
        'La Resolución 1160 pide ese recorrido completo en la autoinspección. Primero, un reporte con los resultados, las conclusiones y las acciones recomendadas. Luego, un seguimiento efectivo. Y pone a las directivas en la escena: ellas deben evaluar el reporte y también las acciones [2]. No basta con firmar que lo recibieron.',
        'También dice cuándo hacerla. Es una tarea de rutina, no un evento. Y conviene repetirla en momentos especiales: cuando hubo un retiro, cuando los rechazos se repiten o cuando la autoridad anuncia su visita [2]. Fíjate en los dos primeros. Son señales de que algo del sistema se movió y todavía nadie sabe qué.',
        'Para corregir hay que encontrar la causa. La guía ICH Q10 pide buscar la **causa raíz** y ajustar el esfuerzo al riesgo [4]. Una firma olvidada en una lista de asistencia no merece el mismo estudio que un tanque de agua sin limpiar.',
        'Y falta el último paso, el que más se olvida. Hay que volver y comprobar que la corrección funcionó. Capacitar es una acción. Saber que el registro se llena bien tres meses después es el resultado.',
      ],
    },
    {
      titulo: 'Tres visitas que se confunden',
      parrafos: [
        'En la planta suelen llamar auditoría a cualquier visita con lista. Conviene separarlas desde hoy, porque las consecuencias son distintas.',
        'La **autoinspección** la hace el propio fabricante. Es obligatoria y revisa todos los aspectos de producción y control de calidad. Quienes miran pueden ser de la casa o de fuera, pero tienen que evaluar con objetividad [2].',
        'La **auditoría de calidad** es un complemento. Examina todo el sistema o una parte, con el propósito de mejorarlo. Usualmente la hacen especialistas externos o independientes, o un equipo que la administración designa para eso [2].',
        'La **inspección** la hace la autoridad. En medicamentos es el INVIMA quien visita, emite un concepto y lo deja en un acta. De ese concepto depende el certificado de la empresa [3]. Aquí ya no hablamos de recomendaciones.',
        'Una manera sencilla de reconocerlas es preguntar qué pasa si algo sale mal. En la autoinspección, la empresa se corrige. En la auditoría de calidad, recibe un consejo experto. En la inspección, puede quedarse sin el certificado que le permite fabricar.',
        'Las dos primeras existen, en buena parte, para que la tercera no traiga sorpresas. Pero no son un ensayo teatral. Si solo se ordena la casa cuando viene visita, el riesgo sigue ahí los otros días.',
      ],
    },
    {
      titulo: 'Dónde mirar primero',
      parrafos: [
        'Nadie puede revisarlo todo a la vez. Entonces, ¿por dónde se empieza? Por donde una falla haría más daño. La guía ICH Q9 propone decidir la frecuencia y la profundidad con datos: el historial de cumplimiento, los defectos y retiros, los cambios grandes y lo que mostraron las auditorías anteriores [8].',
        'Hay un piso que no se negocia. En Colombia, la autoinspección se hace **por lo menos una vez al año** [2]. La Organización Mundial de la Salud es más flexible y dice que preferiblemente sea anual [7]. Aquí manda la norma colombiana. El riesgo sirve para mirar más seguido, no para mirar menos.',
        'Volvamos con Leandro. Sí hay algo que reportar. Él fotografía la hoja, anota la fecha y la hora, y le pregunta al operario cómo limpia el tanque. La respuesta aclara mucho: el formato se guarda en otra bodega, y lo llenan una vez al mes para no caminar. Los doce lotes cumplieron, y aun así nadie puede demostrar cuándo se limpió el agua que llevan dentro.',
        'De esto trata el curso. En esta unidad aprenderás las reglas con las que se compara. Después vendrán el programa, la visita, los hallazgos y la preparación para recibir al INVIMA.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1,
      titulo: 'Un brote que duró hasta que alguien miró el gel',
      alt: 'De marzo a noviembre de 2018 se tomaron tres medidas sobre los instrumentos y los casos siguieron; al retirar el gel, el brote terminó.',
      hitos: [
        { cuando: 'Marzo', titulo: 'Primer caso', texto: 'Infección urinaria tras un examen de la vejiga.', tono: 'alerta' },
        { cuando: 'Agosto', titulo: 'Más limpieza', texto: 'Se refuerzan la limpieza y la higiene de manos. Los casos siguen.', tono: 'normal' },
        { cuando: 'Septiembre', titulo: 'Esterilización diaria', texto: 'La investigación se amplía a todo el hospital y se confirma el brote. Los casos siguen.', tono: 'normal' },
        { cuando: 'Octubre', titulo: 'Sala cerrada', texto: 'Tres días de desinfección a fondo. Los casos siguen.', tono: 'normal' },
        { cuando: 'Noviembre', titulo: 'Se retira el gel', texto: 'La bacteria aparece en un lote del gel. Se retira y no hay casos nuevos.', tono: 'bien' },
      ],
      nota: 'Todas las medidas eran razonables. Lo que faltaba era preguntar qué tenían en común los 71 pacientes.',
      fuente: 'investigación del brote publicada por Du y colaboradores [5].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea',
      titulo: 'La pregunta que ordena todo',
      texto: 'Antes de escribir un hallazgo, complétalo así: «según esta regla debería pasar esto, y lo que vi fue esto otro». Si no puedes llenar una de las dos partes, todavía no tienes un hallazgo.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Autoinspección, auditoría de calidad e inspección',
      alt: 'La autoinspección la hace el fabricante y es obligatoria; la auditoría de calidad complementa; la inspección la hace el INVIMA y de ella depende el certificado.',
      columnas: ['Pregunta', 'Autoinspección', 'Auditoría de calidad', 'Inspección'],
      filas: [
        ['Quién la hace', 'El fabricante, con equipo propio o de fuera', 'Especialistas externos o independientes, o un equipo designado', 'El INVIMA'],
        ['Para qué', 'Detectar fallas en las buenas prácticas de manufactura', 'Mejorar todo el sistema o una parte', 'Verificar si se cumple'],
        ['¿Es obligatoria?', '**Sí**, al menos una vez al año', 'La norma la presenta como un complemento útil', '**Sí**, para obtener y renovar el certificado'],
        ['En qué termina', 'Reporte, acciones y seguimiento', 'Informe para la empresa', '**Acta con un concepto**'],
      ],
      nota: 'La auditoría a un proveedor es otra historia, y la verás en la clase 3.',
      fuente: 'Resolución 1160 de 2016, Anexo 1 [2], y Decreto 335 de 2022 [3].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'En el brote del gel, ¿por qué limpiar mejor los instrumentos no detuvo los casos?',
      opciones: [
        { texto: 'Porque la bacteria resiste cualquier tipo de esterilización.', correcta: false, retro: 'La investigación no dice eso. El problema es que el origen estaba en otro lado, y ninguna limpieza de los instrumentos podía tocarlo.' },
        { texto: 'Porque el personal no aplicó las medidas de limpieza.', correcta: false, retro: 'Las medidas se aplicaron y se fueron endureciendo. Eran correctas, pero apuntaban al lugar equivocado.' },
        { texto: 'Porque el origen era el gel, y no los instrumentos.', correcta: true, retro: 'Así es. Se corrigió con esfuerzo algo que no era la causa. Buscar la causa antes de actuar ahorra tiempo y daño.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una consultora independiente revisa tu planta en marzo, contratada por la gerencia para mejorar el sistema. ¿Qué es?',
      opciones: [
        { texto: 'Una auditoría de calidad, que complementa la autoinspección.', correcta: true, retro: 'Correcto. La hace gente independiente y busca mejorar. No reemplaza la visita del INVIMA ni entrega un certificado.' },
        { texto: 'Una inspección, porque quien la hace no es de la empresa.', correcta: false, retro: 'Ser de fuera no la convierte en inspección. La inspección la hace la autoridad y termina en un concepto con efectos legales.' },
        { texto: 'Una visita previa del INVIMA, porque prepara la certificación.', correcta: false, retro: 'El INVIMA no contrata consultoras para eso. Que la visita sea útil para prepararte no le da carácter oficial.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: '¿Primera vez con el tema?', texto: 'Este artículo cuenta el paso a paso de una auditoría en cualquier empresa. Sirve como complemento de lo que acabas de leer.', boton: 'Leer el artículo', ruta: '/articulos/que-es-una-auditoria-y-como-se-realiza' },
    { titulo: 'Mide con qué base llegas', texto: 'El examen de calidad farmacéutica es corto y te muestra qué temas conviene repasar mientras avanzas en el curso.', boton: 'Hacer el examen de calidad', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'De la hoja del tanque a un hallazgo bien escrito',
    enunciado: 'Leandro tiene la foto del registro: treinta casillas llenas y la de mañana ya firmada. Su primer borrador dice: «El operario del tanque es irresponsable y falsifica los registros». Su jefa le pide que lo escriba de nuevo.',
    pasos: [
      { titulo: 'Quitar a la persona', accion: 'Leandro borra «irresponsable» y «falsifica».', porque: 'No vio a nadie falsificar. Vio una hoja. Además, una acusación hace que la próxima persona calle.' },
      { titulo: 'Escribir el criterio', accion: 'Anota la regla: los registros se completan cuando se realiza la actividad [7]. Agrega el numeral del procedimiento de limpieza de su empresa.', porque: 'Sin regla solo hay una opinión. El procedimiento propio es un criterio tan válido como la norma.' },
      { titulo: 'Escribir la evidencia', accion: 'Anota qué registro vio, de qué equipo, en qué fecha y hora, y que la casilla del día siguiente ya tenía firma.', porque: 'Otra persona debe poder ir, buscar esa hoja y llegar a la misma conclusión.' },
      { titulo: 'Decir por qué importa', accion: 'Explica que no se puede demostrar cuándo se limpió el tanque de agua que se usa en los geles.', porque: 'El riesgo le dice a la dirección qué tan rápido hay que actuar.' },
    ],
    conclusion: 'El hallazgo queda así: «El registro de limpieza del tanque de agua estaba completo hasta el día siguiente a la visita. No es posible demostrar la fecha real de las limpiezas». Nadie queda señalado, y nadie puede mirar para otro lado.',
  },
  practica: {
    titulo: 'La balanza que nadie anotó', objetivo: 2,
    enunciado: 'En la misma planta, el procedimiento dice que la balanza se verifica cada día antes de la primera pesada y que el resultado se anota en su cuaderno. Leandro revisa el cuaderno a las once de la mañana. La última anotación es de anteayer. En la mesa hay tres materias primas recién pesadas. La operaria le dice: «La verifiqué, pero se me pasó escribirlo».',
    preguntas: [
      '¿Cuál es el criterio?',
      '¿Cuál es la evidencia? Separa lo que se vio de lo que contaron.',
      '¿Qué harías hoy mismo con las tres materias primas pesadas?',
    ],
    pistas: [
      'El criterio ya está escrito en el enunciado. No tienes que buscar una ley.',
      'Lo que la operaria cuenta es información útil, pero no demuestra que la verificación se hizo.',
      'Piensa qué podría pasar con el lote si la balanza estuviera descalibrada.',
    ],
    solucion: [
      '**Criterio:** el procedimiento de la planta pide verificar cada día, antes de la primera pesada, y anotarlo.',
      '**Evidencia:** la última anotación es de anteayer y hoy ya se pesaron tres materias primas. Lo que dice la operaria se anota como declaración, con respeto y sin calificarla.',
      '**Hoy mismo:** se avisa al responsable del área. Se verifica la balanza ahora. Si está dentro de lo permitido, esa verificación ayuda a respaldar las pesadas. Si no lo está, las tres quedan retenidas y se abre una desviación.',
      'No se llena la casilla de ayer. Un registro tardío se escribe como tardío, con la fecha real y la explicación.',
    ],
  },
  caso: {
    titulo: 'La reunión de cierre en Itagüí', objetivo: 4,
    contexto: 'Leandro presenta el hallazgo del tanque. El jefe de producción se molesta: «Llevamos doce lotes sin un solo rechazo. Si escribes eso, el INVIMA lo va a leer. Mejor corregimos el formato hoy y lo dejamos entre nosotros». La gerente pregunta qué recomienda Leandro.',
    pregunta: '¿Qué debería recomendar?',
    opciones: [
      { texto: 'Aceptar el arreglo verbal, porque el formato queda corregido hoy y los lotes ya habían cumplido sus análisis.', correcta: false, retro: 'Corregir el papel no aclara qué pasó con el agua. Y sin reporte no hay causa, ni responsable, ni manera de comprobar que mejoró.' },
      { texto: 'Dejarlo en el reporte, evaluar el agua y los lotes, acercar el formato al tanque y volver a revisar en unas semanas.', correcta: true, retro: 'Eso cierra el recorrido: hecho escrito, riesgo evaluado, causa atendida y corrección comprobada. Una empresa que encuentra y corrige sus fallas demuestra que su sistema funciona.' },
      { texto: 'Dejarlo en el reporte y pedir una sanción para el operario, porque firmar por adelantado es una falta grave.', correcta: false, retro: 'La causa era un formato guardado lejos. Si se sanciona a la persona y el formato sigue lejos, el problema vuelve, y la próxima vez nadie lo contará.' },
      { texto: 'Rechazar los doce lotes de inmediato, porque ningún registro de limpieza del mes se puede creer ya.', correcta: false, retro: 'Primero se evalúa. Hay que saber qué muestran los análisis del agua y del producto antes de decidir sobre los lotes. Actuar rápido no es actuar sin datos.' },
    ],
  },
  errores: [
    { error: 'Pensar que un análisis conforme demuestra que el proceso está bien.', correccion: 'El análisis habla de unas unidades. El proceso se demuestra con controles, registros y revisión.' },
    { error: 'Preparar la planta solo para la fecha de la visita.', correccion: 'La autoinspección es rutinaria [2]. Si todo cambia el día anterior, lo que se muestra no es el sistema real.' },
    { error: 'Escribir hallazgos sobre personas.', correccion: 'Describe el hecho y la regla. La causa se investiga después, y muchas veces está en el formato, en el tiempo o en el espacio.' },
    { error: 'Cerrar un hallazgo con una charla y una lista de asistencia.', correccion: 'La charla puede ayudar. El hallazgo se cierra cuando alguien vuelve y comprueba que la falla ya no aparece.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué puede mostrar una auditoría que el análisis de un lote no muestra?', respuesta: 'Cómo se trabaja todos los días: la limpieza, el agua, los registros, la trazabilidad y los retiros. El análisis solo mira unas unidades de un lote.' },
    { objetivo: 2, pregunta: '¿Cuáles son las tres piezas que necesita un hallazgo?', respuesta: 'Un criterio, una evidencia y la comparación entre las dos.' },
    { objetivo: 2, pregunta: '¿Cuándo termina de verdad una auditoría que encontró una falla?', respuesta: 'Cuando se corrigió la causa y alguien volvió a comprobar que la corrección funciona.' },
    { objetivo: 3, pregunta: 'Una planta quiere hacer su autoinspección cada dos años porque nunca ha tenido retiros. ¿Puede?', respuesta: 'No. En Colombia se hace por lo menos una vez al año. El buen historial sirve para decidir en qué áreas profundizar.' },
    { objetivo: 4, pregunta: 'Encuentras una casilla firmada por adelantado. ¿Qué haces primero?', respuesta: 'Dejar evidencia de lo que viste, con fecha y hora, y preguntar con calma cómo se hace la tarea. Después se evalúa el riesgo y se busca la causa.' },
  ],
  resumen: [
    'Una auditoría compara lo que **debería pasar** con lo que **pasa**. Necesita un criterio escrito y una evidencia que otra persona pueda revisar [1].',
    'El análisis mira unidades. La auditoría mira **el sistema que las produce**.',
    'La **autoinspección** es obligatoria y anual como mínimo. La **auditoría de calidad** la complementa [2].',
    'La **inspección** es de la autoridad, termina en un acta y de ella depende el certificado [3].',
    'Un hallazgo habla de un hecho, no de una persona. Se cierra cuando **se comprueba** que la corrección sirvió.',
  ],
  referencias: [
    ISO19011('Vista previa pública: términos y definiciones. La norma completa es de pago'),
    R1160('Anexo 1, numerales 1.2, 2.1 y 8.1 a 8.7'),
    D335('Artículos 5, 6 y 9'),
    Q10('Numeral 3.2.2'),
    DU,
    YU,
    OMS('Numerales 8.4 y 15.8'),
    Q9('Anexo II, apartado II.1, auditoría e inspección'),
  ],
  keywords: [
    'auditoría de calidad farmacéutica', 'qué es una auditoría farmacéutica', 'autoinspección BPM', 'auditoría interna laboratorio farmacéutico',
    'diferencia entre auditoría e inspección', 'Resolución 1160 autoinspección', 'inspección INVIMA', 'hallazgo de auditoría',
  ],
};
