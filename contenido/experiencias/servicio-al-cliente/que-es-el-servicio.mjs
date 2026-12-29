/**
 * Unidad 1, clase 1. Leído completo: Holdford 2019, el Decreto 2200 de 2005 y
 * la Resolución 1403 de 2007. Leído en el resumen y en los apartados citados:
 * Masud 2026, Doyle 2013 y Chen 2024. Chen midió pacientes hospitalizados en
 * Shanghái, no droguerías: así se dice en la lectura. Nohemí Barrios y la
 * droguería del caso son ficticias.
 */
import { MASUD, DEC2200SF, HOLDFORD, DOYLE, CHEN, RES1403 } from './fuentes.mjs';

export default {
  titulo: 'Qué es el servicio al cliente en farmacia: de la venta a la experiencia del paciente',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Servicio al Cliente y Comunicación con el Paciente. Vas a practicar, paso a paso, cómo recibir, escuchar, explicar, resolver y medir. Hoy dibujas el recorrido completo de una persona en tu droguería.' },
  objetivo: 'Mapear el recorrido de un paciente en la droguería, encontrar el momento que más pesa y corregirlo con un cambio concreto.',
  gancho: {
    titulo: 'Nohemí no volvió',
    texto: 'Nohemí Barrios compró el losartán de su papá en la droguería de la esquina durante cuatro años. Un martes esperó veinte minutos, nadie la saludó y le entregaron la bolsa sin una palabra. Desde entonces camina seis cuadras más para comprar en otra. El precio es el mismo. ¿Qué se perdió ese martes y en qué momento exacto?',
  },
  ilustraciones: [
    { tipo: 'revista', despuesDe: 0, src: '/img/clases/servicio-mostrador-farmacia.webp', ancho: 606, alto: 348, credito: { fuente: 'Masud AA, Chowdhury KIA, Walpola RL, et al. Health Expect. 2026;29(4):e70822, fotografía 1', url: 'https://doi.org/10.1111/hex.70822', licencia: 'CC BY 4.0' }, alt: 'Fotografía de una farmacia de barrio en Bangladesh: una mujer habla con el dependiente a través de un mostrador con calculadora, y detrás hay estantes llenos de cajas de medicamentos.', pie: 'Una farmacia de barrio en Bangladesh [1]. El mostrador se parece al tuyo: estantes, una calculadora y una persona que espera algo más que una caja.' },
    { tipo: 'revista', despuesDe: 3, src: '/img/clases/servicio-plano-del-servicio.webp', ancho: 769, alto: 627, credito: { fuente: 'Holdford DA. Pharmacy (Basel). 2019;7(2):43, figura 2', url: 'https://doi.org/10.3390/pharmacy7020043', licencia: 'CC BY 4.0' }, alt: 'Plano de servicio en inglés con cuatro filas: acciones del cliente, acciones visibles del personal, acciones invisibles y procesos de apoyo, separadas por líneas negras.', pie: 'Plano de un servicio farmacéutico, en inglés [3]. La primera fila es lo que hace el paciente. La segunda es lo que ve de ti. Debajo de la línea de visibilidad está lo que ocurre sin que él lo note.' },
  ],
  activacion: [
    { pregunta: 'Piensa en la última vez que saliste molesto de un negocio. ¿Fue por el producto o por el trato?', respuesta: 'Casi siempre recordamos un instante: la espera sin explicación, la mirada que no llegó, la respuesta seca. Esta clase te enseña a encontrar ese instante en tu propio mostrador.' },
  ],
  objetivos: [
    'Explicar en qué se diferencia una venta de una dispensación.',
    'Dibujar el recorrido de un paciente en un plano de cuatro filas.',
    'Elegir el momento de verdad que más afecta la experiencia.',
    'Proponer un cambio concreto con responsable y forma de comprobarlo.',
  ],
  conceptos: [
    { icono: 'PackageCheck', termino: 'Dispensación', definicion: 'Entrega de un medicamento acompañada de información sobre su uso adecuado. La hace el químico farmacéutico o el tecnólogo en regencia, dentro de los límites de la norma [2].' },
    { icono: 'Users', termino: 'Experiencia del paciente', definicion: 'Lo que la persona vive y percibe en cada contacto con el servicio, antes, durante y después de la compra.' },
    { icono: 'Target', termino: 'Momento de verdad', definicion: 'Cada punto de contacto en el que la persona se forma una opinión de tu servicio [3].' },
    { icono: 'Workflow', termino: 'Plano del servicio', definicion: 'Dibujo que ordena lo que hace el cliente, lo que ve del personal, lo que no ve y lo que sostiene todo [3].' },
  ],
  mapa: {
    centro: 'El servicio en la droguería',
    ramas: [
      { titulo: 'Qué lo hace distinto', icono: 'ShieldCheck', nodos: ['Dispensar es entregar con información', 'La persona arriesga su salud', 'Hay obligaciones y prohibiciones'] },
      { titulo: 'El recorrido', icono: 'Route', nodos: ['Antes: buscar, preguntar, llegar', 'Durante: esperar, hablar, recibir', 'Después: usar, dudar, volver'] },
      { titulo: 'El plano', icono: 'Workflow', nodos: ['Lo que hace el cliente', 'Lo que ve de ti', 'Lo que no ve', 'Los apoyos'] },
      { titulo: 'La mejora', icono: 'RefreshCw', nodos: ['Un momento a la vez', 'Un responsable', 'Una medida simple'] },
    ],
  },
  secciones: [
    {
      titulo: 'Por qué entregar una caja no basta',
      parrafos: [
        'En una tienda de ropa, un mal servicio deja una camisa que no queda bien. En una droguería puede dejar a una persona tomando mal su medicamento. Esa es la primera diferencia, y la norma colombiana la recoge en una palabra: **dispensación**. Dispensar es entregar el medicamento e informar sobre su uso adecuado [2]. Si falta la información, hubo entrega, pero no hubo dispensación.',
        'La norma también dice de qué puedes hablar según tu formación. Cuando el servicio no lo dirige un químico farmacéutico ni un tecnólogo en regencia, la información se limita a cinco temas. Son las condiciones de almacenamiento, la forma de reconstituir los líquidos, la medición de la dosis, los cuidados al administrar y la importancia de cumplir el tratamiento [2]. Todo lo demás se remite. Conocer ese límite te da seguridad, porque sabes qué responder y qué pasar.',
        'Y hay una regla que cambia la idea de vender. Quien dispensa no puede recomendar medicamentos ni inducir a cambiar lo que la persona pidió [2]. Entonces, ¿qué te queda para destacarte? Te queda el servicio: el saludo, la escucha, la explicación clara y la puerta abierta para volver. Es bastante.',
        'Hay otra diferencia que casi nadie nombra: tu cliente muchas veces no eligió estar ahí. Llega con dolor, con afán o con miedo por alguien que quiere. No escogió el producto, porque lo escogió el médico. Y le cuesta juzgar si se lo diste bien. Por eso se fija en lo que sí puede juzgar: si lo miraste, si le explicaste y si le cumpliste.',
      ],
    },
    {
      titulo: 'Lo que la experiencia le hace a la salud',
      parrafos: [
        'Quizá pienses que el buen trato es un detalle amable. La evidencia dice que es más que eso. Una revisión reunió 55 estudios de hospitales y centros de atención primaria. Encontró que la mejor experiencia del paciente suele ir de la mano con más seguridad, mejores resultados y mayor cumplimiento del tratamiento [4].',
        'Conviene leer ese dato con cuidado. Los estudios muestran una asociación, no una prueba de que el buen trato cure. Pero el mensaje para el mostrador es claro: la persona que se siente escuchada pregunta más, y la que pregunta más entiende mejor lo que va a tomar.',
        'Volvamos a Nohemí. La droguería perdió una clienta de cuatro años. Su papá perdió algo menos visible: el lugar donde alguien conocía su historia y podía notar que un mes dejó de reclamar el losartán. Eso también es servicio.',
        'Piensa en la misma escena con un final distinto. La auxiliar levanta la vista y dice: «Ya la atiendo, tengo dos personas antes». Al entregar, agrega: «El losartán cambió de caja, es el mismo medicamento y la misma dosis». Son dos frases. No bajan el precio ni agrandan el local, pero contestan las dos dudas que Nohemí se llevó a la casa.',
      ],
    },
    {
      titulo: 'El recorrido visto como un plano',
      parrafos: [
        'Para mejorar un servicio hay que verlo completo. La herramienta más práctica es el **plano del servicio**. Es una hoja con cuatro filas. En la primera van las acciones del cliente: buscar la droguería, llegar, entregar la fórmula, esperar, recibir y salir. En la segunda, lo que él ve de tu equipo en cada paso. En la tercera, lo que ustedes hacen sin que él lo note, como buscar en la estantería. En la cuarta, los apoyos: el sistema, el inventario, el proveedor [3].',
        'Entre la segunda y la tercera fila hay una línea imaginaria. Se llama línea de visibilidad. Lo que está por encima construye tu imagen, y lo que está por debajo la sostiene. Si la clienta ve a dos personas conversando mientras espera, no sabe que una de ellas llama al proveedor. Solo ve que nadie la atiende.',
        'Cada acción del cliente que toca a tu equipo es un **momento de verdad**. Ahí se gana o se pierde la confianza [3]. El plano sirve para no discutir de memoria. En lugar de decir «aquí atendemos mal», el equipo señala con el dedo la casilla exacta donde se rompe el servicio.',
        'El recorrido, además, empieza antes de la puerta y termina después de ella. Antes está la llamada para saber si hay existencias. Después está la noche en que la persona abre la caja y no recuerda cuántas tomar. Agrega esos dos extremos a tu plano. Ahí suelen esconderse los problemas que el mostrador nunca ve.',
      ],
    },
    {
      titulo: 'Cuál momento pesa más',
      parrafos: [
        'No todos los momentos pesan igual. Un estudio en tres hospitales de Shanghái preguntó a 1.469 pacientes por su atención de enfermería. El apoyo emocional y el manejo del ingreso y de la salida fueron lo que mejor explicó su satisfacción general [5]. Fue en hospitales y no en droguerías, así que tómalo como una pista. La pista es buena: cómo recibes, cómo acompañas y cómo despides.',
        'En tu droguería, ¿cómo eliges? Hazte tres preguntas por cada casilla del plano. ¿Cuántas personas pasan por aquí al día? ¿Qué tan grave es que salga mal? ¿Puedo cambiarlo sin pedir permiso ni presupuesto? El momento que saque más puntos es el primero que vas a corregir.',
        'La seguridad manda en el desempate. Si dudas entre mejorar el saludo o mejorar la explicación de la dosis, empieza por la dosis. La norma pone en la entrega la obligación de informar sobre el uso adecuado, y un mal saludo no intoxica a nadie [2].',
        'Mira el ejercicio con la droguería del caso. La llegada sin saludo ocurre siempre y es fácil de cambiar, pero su gravedad es baja. El producto agotado es grave, aunque pasa poco y depende del proveedor. La entrega sin explicación ocurre siempre y puede causar daño. Por eso gana, aunque nadie la haya mencionado en la reunión.',
      ],
    },
    {
      titulo: 'Un cambio pequeño y comprobable',
      parrafos: [
        'La mejora más útil es la que puedes probar mañana. «Atender mejor» no sirve, porque nadie sabe si se cumplió. «Saludar y dar el tiempo de espera en cuanto la persona llega al mostrador» sí sirve. Tiene una acción, un momento y una forma de mirar si pasó.',
        'Escribe el cambio en una línea con cuatro datos: qué se hace, quién lo hace, desde cuándo y cómo se comprueba. Luego pruébalo una semana. El modelo de gestión colombiano pide que el servicio farmacéutico evalúe su desempeño con indicadores, y uno de los temas que nombra es el servicio [6]. Tu hoja de observación puede ser el primer registro.',
        'Al final de la semana compara. Si funcionó, se vuelve regla del equipo. Si no, cambia una sola cosa y prueba otra vez. Así trabajan los servicios que mejoran: con cambios pequeños, repetidos y anotados.',
        'Cuida también el tono con el que presentas el cambio. El plano busca la casilla que falla, no a la persona culpable. Si el equipo siente que lo vigilan, va a actuar bien solo cuando lo miran. Si siente que resuelve un problema propio, va a proponer el próximo cambio.',
      ],
    },
  ],
  proceso: {
    titulo: 'Paso a paso: dibuja el plano de tu servicio',
    intro: 'Hazlo hoy con una hoja, un lápiz y una visita real. Te toma cerca de 40 minutos. Al terminar tendrás un documento que puedes entregar como PDF en la actividad de la unidad.',
    pasos: [
      { titulo: 'Elige un solo motivo de visita', icono: 'Target', detalle: 'Toma el más frecuente en tu droguería, por ejemplo reclamar una fórmula de tensión arterial. No mezcles motivos: cada uno tiene su recorrido.', evidencia: 'Motivo escrito en el encabezado de la hoja.' },
      { titulo: 'Traza las cuatro filas', icono: 'Layers', detalle: 'Divide la hoja en cuatro franjas: cliente, lo que ve, lo que no ve y apoyos. Marca con una línea gruesa la división entre lo visible y lo invisible.', evidencia: 'Hoja con cuatro filas y línea de visibilidad.' },
      { titulo: 'Observa tres visitas reales', icono: 'Eye', detalle: 'Mira desde un punto que no estorbe. Anota cada acción del cliente en orden y la hora en que ocurre. No escribas nombres ni diagnósticos.', evidencia: 'Tres columnas de horas, sin datos personales.' },
      { titulo: 'Completa lo que hizo el equipo', icono: 'Users', detalle: 'Debajo de cada acción del cliente escribe qué vio él y qué pasó por dentro. Pregunta a tus compañeros lo que no alcanzaste a ver.', evidencia: 'Filas dos, tres y cuatro llenas.' },
      { titulo: 'Marca los momentos de verdad', icono: 'MapPin', detalle: 'Encierra en un círculo cada contacto entre el cliente y el equipo. Pinta de rojo aquellos en los que la persona esperó sin explicación, dudó o se fue sin preguntar.', evidencia: 'Momentos encerrados y rojos señalados.' },
      { titulo: 'Califica y elige uno', icono: 'BarChart3', detalle: 'Da de uno a tres puntos por frecuencia, gravedad y facilidad de cambio. Suma. Trabaja el puntaje más alto y, si hay empate, el que afecte la seguridad.', evidencia: 'Tabla de puntaje con un momento elegido.' },
      { titulo: 'Escribe el cambio y pruébalo', icono: 'ClipboardCheck', detalle: 'Redacta una línea con acción, responsable, fecha y comprobación. Pruébalo una semana y vuelve a observar tres visitas para comparar.', evidencia: 'Acuerdo firmado por el equipo y segunda observación.' },
    ],
  },
  figuras: [
    { tipo: 'tabla', despuesDe: 1, titulo: 'De la venta a la dispensación', alt: 'Tabla que compara vender y dispensar: vender entrega un producto y termina al pagar; dispensar entrega con información y termina cuando la persona sabe usar el medicamento.', columnas: ['Pregunta', 'Si solo vendes', 'Si dispensas'], filas: [
      ['¿Qué entregas?', 'Un producto', 'Un producto con información de uso [2]'],
      ['¿Cuándo termina?', 'Cuando la persona paga', 'Cuando la persona sabe cómo usarlo'],
      ['¿Qué haces si pide consejo?', 'Ofreces lo que más deja', 'Informas dentro de tu límite y remites'],
      ['¿Qué queda después?', 'Una factura', 'Confianza para volver a preguntar'],
    ], fuente: 'Elaboración propia con base en el Decreto 2200 de 2005.', nota: 'La información permitida depende de quién dirige el servicio.' },
    { tipo: 'clave', despuesDe: 2, variante: 'idea', titulo: 'La experiencia no es adorno', texto: 'En 55 estudios, la mejor experiencia del paciente se asoció con más seguridad y mejor cumplimiento [4].' },
    { tipo: 'linea_de_tiempo', despuesDe: 3, titulo: 'El martes de Nohemí, minuto a minuto', alt: 'Línea de tiempo de la visita: llega, espera sin saludo, entrega la fórmula, espera otra vez, recibe la bolsa sin explicación y se va; los puntos críticos son la espera sin saludo y la entrega muda.', hitos: [
      { cuando: 'Minuto 0', titulo: 'Entra', texto: 'Hay tres personas delante. Nadie la mira.', tono: 'alerta' },
      { cuando: 'Minuto 9', titulo: 'Entrega la fórmula', texto: 'La auxiliar la toma y se va hacia atrás sin hablar.', tono: 'alerta' },
      { cuando: 'Minuto 18', titulo: 'Sigue esperando', texto: 'No sabe si falta el producto o si la olvidaron.', tono: 'alto' },
      { cuando: 'Minuto 20', titulo: 'Recibe la bolsa', texto: 'La caja cambió de color y nadie le explica por qué.', tono: 'alto' },
      { cuando: 'Minuto 21', titulo: 'Sale', texto: 'No preguntó. Tampoco volvió.', tono: 'alto' },
    ] },
    { tipo: 'tabla', despuesDe: 4, titulo: 'Puntaje para elegir el momento', alt: 'Tabla de ejemplo con cuatro momentos calificados por frecuencia, gravedad y facilidad: la entrega sin explicación obtiene ocho puntos y es la prioridad.', columnas: ['Momento', 'Frecuencia', 'Gravedad', 'Facilidad', 'Total'], filas: [
      ['Llegada sin saludo', '3', '1', '3', '7'],
      ['Espera sin explicación', '3', '1', '2', '6'],
      ['Entrega sin explicación', '3', '3', '2', '8'],
      ['Producto agotado', '1', '3', '1', '5'],
    ], fuente: 'Ejemplo didáctico para la droguería del caso.', nota: 'Cada criterio vale de 1 a 3 puntos.' },
    { tipo: 'flujo', despuesDe: 5, titulo: '¿Tu cambio está listo para probarse?', alt: 'Ruta de decisión: si el cambio dice quién hace qué, si se puede empezar esta semana y si hay una forma simple de comprobarlo, se prueba; si falta algo, se ajusta.', preguntas: [
      { pregunta: '¿Dice quién hace qué?', respuestas: [{ cuando: 'Sí', hacer: 'Sigue a la próxima pregunta.', tono: 'bien', sigue: true }, { cuando: 'No', hacer: 'Reescribe con un verbo y un responsable.', tono: 'alerta' }] },
      { pregunta: '¿Puedes empezar esta semana?', respuestas: [{ cuando: 'Sí', hacer: 'Sigue a la próxima pregunta.', tono: 'bien', sigue: true }, { cuando: 'No', hacer: 'Busca una versión más pequeña del cambio.', tono: 'alerta' }] },
      { pregunta: '¿Hay una forma simple de comprobarlo?', respuestas: [{ cuando: 'Sí', hacer: 'Pruébalo una semana y compara.', tono: 'bien' }, { cuando: 'No', hacer: 'Define qué vas a contar u observar.', tono: 'alerta' }] },
    ] },
  ],
  pausas: [
    { despuesDe: 1, objetivo: 1, pregunta: 'Un auxiliar entrega un jarabe, cobra y se despide con amabilidad. ¿Dispensó?', opciones: [
      { texto: 'Sí, porque trató bien a la persona y entregó lo formulado.', correcta: false, retro: 'El trato ayuda, pero falta la información sobre el uso adecuado.' },
      { texto: 'No, porque faltó informar cómo se usa el medicamento.', correcta: true, retro: 'Correcto. Dispensar es entregar con información [2].' },
      { texto: 'Sí, porque la información completa solo la da el médico.', correcta: false, retro: 'La norma le asigna esa información al servicio farmacéutico [2].' },
    ] },
    { despuesDe: 3, objetivo: 2, pregunta: 'Mientras la clienta espera, tú buscas el medicamento en la bodega. ¿En qué fila del plano va esa acción?', opciones: [
      { texto: 'En la fila de lo que el cliente no ve.', correcta: true, retro: 'Correcto. Está debajo de la línea de visibilidad, por eso conviene avisarle.' },
      { texto: 'En la fila de las acciones del cliente.', correcta: false, retro: 'Esa fila es para lo que hace ella: llegar, entregar, esperar.' },
      { texto: 'En la fila de los procesos de apoyo.', correcta: false, retro: 'Los apoyos son el sistema, el inventario o el proveedor.' },
    ] },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa el medicamento del caso', texto: 'El papá de Nohemí toma losartán. Abre la monografía y anota tres datos de uso que ella debió recibir al llevarse la caja.', boton: 'Ver losartán', ruta: '/vademecum/losartan' },
    { titulo: 'Manos a la obra: tu plano en PDF', texto: 'Sigue los siete pasos con una visita real, fotografía la hoja y guárdala en PDF. Es la primera parte de la actividad de esta unidad. Antes, ponte a prueba con el examen.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La droguería corrige el martes de Nohemí',
    enunciado: 'La administradora dibuja el plano con las notas del equipo. Encuentra cuatro momentos rojos y solo puede cambiar uno esta semana.',
    pasos: [
      { titulo: 'Puntúa los cuatro momentos', accion: 'Califica frecuencia, gravedad y facilidad de cada uno.', porque: 'Así decide el puntaje y no quien hable más duro en la reunión.' },
      { titulo: 'Elige la entrega sin explicación', accion: 'Toma el momento con ocho puntos, por encima de la llegada sin saludo.', porque: 'Ocurre en todas las fórmulas y afecta el uso seguro del medicamento [2].' },
      { titulo: 'Escribe el cambio en una línea', accion: '«Desde el lunes, quien entrega dice qué es, cómo se toma y si cambió la caja. Lo comprueba la administradora en cinco entregas al día».', porque: 'Tiene acción, responsable, fecha y comprobación.' },
      { titulo: 'Compara a los siete días', accion: 'Observa otras tres visitas y cuenta cuántas tuvieron las tres frases.', porque: 'Sin una segunda observación no se sabe si el cambio funcionó.' },
    ],
    conclusion: 'El momento exacto que alejó a Nohemí fue la entrega muda: una caja de otro color y ninguna explicación. Corregirlo costó tres frases.',
  },
  practica: {
    titulo: 'El plano de la fórmula pendiente',
    objetivo: [2, 3, 4],
    enunciado: 'En otra droguería, un señor entrega una fórmula con dos medicamentos. Hay uno solo. El auxiliar revisa el sistema, llama al proveedor y vuelve a los diez minutos: «Venga mañana». El señor pregunta a qué hora y nadie sabe. Al otro día viaja cuarenta minutos y el producto no ha llegado.',
    preguntas: ['¿Qué acciones van por debajo de la línea de visibilidad?', '¿Cuál es el momento de verdad más grave?', '¿Qué cambio de una línea propones?'],
    pistas: ['Piensa en lo que el señor no pudo ver mientras esperaba.', 'Busca el instante en que recibió una promesa.', 'Incluye acción, responsable, fecha y comprobación.'],
    solucion: ['Revisar el sistema y llamar al proveedor. El señor solo vio que el auxiliar desapareció.', 'La promesa sin hora ni confirmación, porque deja un tratamiento incompleto y le cuesta un viaje inútil.', 'Por ejemplo: «Desde hoy, quien deja un pendiente anota teléfono y hora, y llama antes de que la persona salga de casa. La administradora revisa la lista cada tarde».'],
  },
  caso: {
    titulo: 'La reunión del lunes',
    objetivo: [3, 4],
    contexto: 'El equipo quiere mejorar y hay tres propuestas para esta semana. El plano muestra que siete de cada diez personas se van sin que nadie les explique cómo tomar el medicamento.',
    pregunta: '¿Por dónde empiezan?',
    opciones: [
      { texto: 'Por cambiar el letrero y pintar la entrada.', correcta: false, retro: 'Mejora la imagen, pero deja intacto el momento que afecta la seguridad.' },
      { texto: 'Por una charla general sobre la amabilidad.', correcta: false, retro: 'No tiene acción, responsable ni forma de comprobar si algo cambió.' },
      { texto: 'Por acordar tres frases que se dicen en cada entrega.', correcta: true, retro: 'Correcto. Ataca el momento más grave, se puede empezar hoy y se comprueba observando.' },
    ],
  },
  errores: [
    { error: 'Creer que servicio es sonreír más.', correccion: 'La sonrisa ayuda, pero en salud el servicio incluye informar sobre el uso adecuado [2].' },
    { error: 'Dibujar el recorrido de memoria en la oficina.', correccion: 'Observa visitas reales: la espera que tú no notas es la que el cliente recuerda.' },
    { error: 'Querer cambiar todo el mismo lunes.', correccion: 'Elige un momento, prueba una semana y compara antes de seguir con otro.' },
    { error: 'Dejar a la persona sola mientras trabajas por dentro.', correccion: 'Avisa qué vas a hacer y cuánto tardas: ella no ve lo que pasa detrás de la línea [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué convierte una entrega en dispensación?', respuesta: 'La información sobre el uso adecuado del medicamento.' },
    { objetivo: 2, pregunta: '¿Cuáles son las cuatro filas del plano?', respuesta: 'Acciones del cliente, lo que ve del personal, lo que no ve y los apoyos.' },
    { objetivo: 2, pregunta: '¿Qué separa la línea de visibilidad?', respuesta: 'Lo que el cliente ve de tu trabajo y lo que ocurre sin que lo note.' },
    { objetivo: 3, pregunta: '¿Con qué tres criterios eliges el momento por corregir?', respuesta: 'Frecuencia, gravedad y facilidad de cambio. En empate gana la seguridad.' },
    { objetivo: 4, pregunta: '¿Qué cuatro datos lleva un cambio bien escrito?', respuesta: 'Qué se hace, quién lo hace, desde cuándo y cómo se comprueba.' },
  ],
  resumen: [
    'Dispensar es entregar con información; sin ella solo hubo una venta [2].',
    'La experiencia del paciente se asocia con más seguridad y mejor cumplimiento [4].',
    'El plano de cuatro filas muestra el punto exacto donde se rompe el servicio [3].',
    'Elige un momento, escribe un cambio en una línea y compruébalo en una semana.',
  ],
  referencias: [MASUD, DEC2200SF, HOLDFORD, DOYLE, CHEN, RES1403],
  keywords: ['servicio al cliente en farmacia', 'experiencia del paciente', 'dispensación', 'momentos de verdad', 'plano del servicio', 'droguería'],
};
