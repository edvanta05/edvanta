/**
 * Guion de audio de la unidad 5 de Gestión de Calidad Farmacéutica. Mismo tono
 * que las unidades 1 a 4: Andrea habla de tú, con voz estable y sin
 * exclamaciones; Laura hace a los personajes. Va lámina por lámina.
 *
 * Solo usa datos que ya están en la lectura. Una clase sin guion todavía no
 * aparece en GUIONES.
 */
import { leerExperiencia } from '../../../api/lib/experiencia.js';
import { partesDeClase } from '../../../api/lib/partes-de-clase.js';
import { CLASES } from '../../experiencias/gestion-calidad-texto-5/index.mjs';

export const VOCES = {
  andrea: { nombre: 'Andrea', id: 'qHkrJuifPpn95wK3rm2A', estabilidad: 0.6 },
  personaje: { nombre: 'Laura', id: 'Pl8gaBI339vz0ZMPYu2b', estabilidad: 0.6 },
};

const A = (texto, pausa) => ({ voz: 'andrea', texto, ...(pausa ? { pausa } : {}) });
const voz = (quien) => (texto, pausa) => ({ voz: 'personaje', quien, texto, ...(pausa ? { pausa } : {}) });
const operario = voz('El operario');
const adelmo = voz('Adelmo');
const aleida = voz('Aleida');
const farid = voz('Farid');
const kelis = voz('Kelis');
const nelcy = voz('Nelcy');
const bernabe = voz('Bernabé');
const lucinda = voz('Lucinda');
const oneida = voz('Oneida');
const jairzinho = voz('Jairzinho');
const ofir = voz('Doña Ofir');
const ciro = voz('Ciro');

/** Por clase, en orden: [id de la parte, líneas, música que entra]. */
const GUIONES = [
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Empieza la última unidad del curso: cómo se mantiene vivo un sistema de calidad.', 0.8),
      A('Envigado, Antioquia. Marisol lleva la documentación de un laboratorio de jarabes, y baja a la llenadora por una firma. En la máquina hay tres papelitos pegados con cinta. El primero dice: jarabe de niños, velocidad tres. El segundo: la manguera corta gotea, ponerle trapo. Y el tercero: los lunes, prender veinte minutos antes; pregúntele a Adelmo.', 0.4),
      A('Marisol abre el procedimiento. Dice velocidad cinco, no habla de goteos y no conoce a Adelmo. Y la auditoría interna de hace dos meses salió sin un solo hallazgo. ¿Cuál de los dos describe la planta: la carpeta, o la cinta pegante?', 1),
    ]],
    ['s1.1', [
      A('¿Por qué la auditoría no vio nada? Porque comparó el procedimiento, el registro y la capacitación, y las tres cosas coincidían. Nadie bajó a ver la máquina llenando. El registro decía cinco. La perilla llevaba meses en tres.', 0.4),
      operario('Ahí hay que escribir cinco, porque es lo que dice el papel.', 0.4),
      A('No quería engañar a nadie. Para él, el registro era un trámite, y el papelito era el trabajo. Un sistema quieto casi siempre se ve impecable. Lo delata la cinta.', 0.9),
    ]],
    ['f1', [
      A('¿Mejorar es obligatorio, o es una buena intención? En Colombia obliga. A los fabricantes, la Resolución 1160 les pide evaluar sus productos con regularidad para asegurar la mejora continua. A los servicios farmacéuticos, el Decreto 780 les da cinco verbos: desarrollar, implementar, mantener, revisar y perfeccionar. ICH Q10 y la Organización Mundial de la Salud lo recomiendan. Ninguna te impone un método con nombre propio.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.1', [
      A('Vamos papelito por papelito. La velocidad tres nació un sábado. El jarabe infantil hace más espuma, y a velocidad cinco los frascos quedaban cortos. Alguien bajó la perilla, y dejó de derramarse. La idea era buena. Faltó todo lo demás: nadie revisó el volumen durante el lote entero, ni avisó a quien planea los turnos. Una mejora sin evaluar es un cambio a ciegas.', 0.9),
    ]],
    ['s4.0', [
      A('El segundo no es una mejora. Es una fuga, con un trapo húmedo junto a un medicamento abierto. La primera vez, molesta. A la semana hay trapo. Al mes, el trapo tiene gancho propio. Nadie decidió aceptarla: dejó de sorprender. Esto va por la ruta de las desviaciones. Si lo metes en el buzón de ideas, alguien lo estudiará en enero.', 0.9),
    ]],
    ['s5.0', [
      A('Y el tercero era oro. Adelmo es mecánico, y lleva veintidós años en la planta.', 0.3),
      adelmo('El fin de semana la bomba se enfría. El lunes, los primeros frascos salen bajos. Con veinte minutos de recirculación, salen bien.', 0.4),
      A('Lo sabía desde siempre. Nadie le había preguntado, y se jubilaba en marzo. Lo probaron ocho lunes, con un protocolo aprobado por calidad. Antes descartaban unos treinta y un frascos al arrancar. Con la bomba recirculando, unos seis.', 0.9),
    ], { pista: 'calida' }],
    ['f2', [
      A('Para saber qué tienes en la mano, haz tres preguntas, en este orden. ¿Tapa algo que está funcionando mal? Es una falla, y se registra hoy. ¿Hace algo distinto de lo aprobado? Es un cambio: vuelve a lo aprobado y preséntalo. ¿Explica algo que solo sabe una persona? Es conocimiento: pruébalo y escríbelo con ella.', 0.9),
    ]],
    ['s6.0', [
      A('Hazlo así, en seis pasos. Uno: camina y busca, y toma foto sin despegar nada. Dos: pregunta quién lo puso, y qué pasaría sin él. Tres: ponle nombre. Cuatro: protege lo que ya está en marcha, y revisa hacia atrás. Cinco: dale ruta, dueño y fecha. Y seis: contesta, y vuelve un mes después. El jefe de planta quería despegar los papelitos antes de la próxima visita. Marisol pidió leerlos en voz alta.', 0.9),
    ]],
    ['f4', [
      A('Así terminaron. La velocidad volvió a cinco, y entró una solicitud de cambio con la revisión de esos lotes. La manguera se cambió ese mismo día. Y lo de Adelmo quedó en el procedimiento. Debajo de la clase tienes la hoja en Excel: contestas las tres preguntas, y ella te dice qué es y qué hacer hoy.', 0.9),
    ]],
    ['resumen', [
      A('Quédate con esto: un sistema vivo no es el que no tiene papelitos. Es el que los lee.', 0.6),
      A('Tu tarea: el lunes, camina diez minutos y busca uno. Pregunta quién lo puso, y por qué. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy vas a aprender a mejorar algo y a demostrarlo, con el ciclo PHVA: planear, hacer, verificar y actuar.', 0.8),
      A('Palmira, Valle del Cauca. Aleida, jefa de enfermería, pone una bolsa sobre el mostrador de la farmacia. Adentro hay medias tabletas para la presión. Unas parecen dos tercios. Otras, una cuarta parte.', 0.3),
      aleida('¿Cuál de estas es la mitad?', 0.4),
      A('Odilia, la regente, las partió anoche con los dedos. Pesa veinte. Trece se alejan más de un diez por ciento de lo que deberían pesar. Esa tarde encarga un cortador, y dice que el problema quedó resuelto. ¿Quedó resuelto?', 1),
    ]],
    ['s1.2', [
      A('El miércoles, la bolsa estaba otra vez en el mostrador. Se veían mejor. ¿Cuánto mejor? Nadie lo sabía, porque nadie había dicho qué era suficiente. El ciclo son cuatro preguntas en orden. Planear: ¿qué voy a probar, y qué espero? Hacer: ¿qué pasó, en pequeño? Verificar: ¿se parece a lo que esperaba? Y actuar: ¿lo adopto, lo ajusto o lo abandono? Ninguna norma te impone este método. Lo que sí piden es mejorar.', 0.9),
    ]],
    ['s2.1', [
      A('Odilia volvió a empezar, con una hoja. Punto de partida: trece de veinte. Meta: no más de dos de cada veinte, en dos semanas. Y luego, lo raro. Escribió: creo que con el cortador saldrán dos o menos, porque la cuchilla corta parejo. Eso es una predicción. Tiene un número y un motivo. Si no la escribes antes, después vas a creer que eso era lo que esperabas. En una revisión, solo cuatro de cuarenta y siete proyectos la habían escrito con claridad.', 0.9),
    ], { pista: 'curiosa' }],
    ['i1', [
      A('La idea del cortador no era un capricho. Esta foto es de un estudio con tabletas de lisinopril. A mano, treinta y siete de cuarenta mitades se alejaron del peso. Con cortador, tres de cuarenta. Era un solo producto, y una sola persona partía a mano. Y no toda tableta se puede partir. Confírmalo primero, con el inserto o con el fabricante.', 0.9),
    ]],
    ['s3.1', [
      A('Primera vuelta: cinco de veinte. Mucho mejor que trece, y más del doble de lo que había predicho. Ahí se abren dos caminos. Uno dice: mejoramos, listo. El otro pregunta: ¿por qué cinco, y no dos? Odilia revisó las cinco malas, y todas tenían lo mismo. La tableta había quedado torcida, con la ranura cruzada frente a la cuchilla. Alineó la ranura, volvió a probar, y salió una. Una predicción fallida enseña más que una acertada.', 0.9),
    ]],
    ['f1', [
      A('¿Ya podía escribir el procedimiento? Todavía no. Las dos pruebas las hizo la misma persona, de día y sin afán. En la tercera vuelta partió otra compañera, de noche, con las instrucciones pegadas al lado. Tres de cuarenta: dentro de la meta. Entonces sí. Capacitaron a los tres turnos, y acordaron pesar veinte mitades el primer lunes de cada mes.', 0.9),
    ], { pista: 'calida' }],
    ['s5.2', [
      A('En una planta, las cuatro etapas son las mismas. Cambia dónde se prueba. Un parámetro aprobado no se mueve, a ver qué pasa, con el lote que va para la venta. Se prueba con agua, con frascos vacíos, en un lote piloto o con un protocolo aprobado. Y actuar no es girar la perilla. Es presentar una solicitud de cambio, con los datos en la mano.', 0.9),
    ]],
    ['s5.3', [
      A('Llévalo en seis pasos. Uno: mide el punto de partida, con su total. Dos: escribe la meta y la predicción. Tres: decide dónde probar, y si toca al producto, consulta a calidad. Cuatro: prueba en pequeño, y anota también lo raro. Cinco: compara, y busca el porqué. Seis: decide, y encadena la siguiente vuelta. Si ajustas, cambia una sola cosa.', 0.9),
    ]],
    ['f5', [
      A('Mira una hoja de planta. Veinte frascos de cada quinientos salían con la etiqueta torcida. El equipo predijo cinco o menos con una guía nueva. Salieron nueve. Alguien había anotado que casi todos aparecían al final del rollo: la tensión cambia cuando se acaba. No alcanzaron la meta, y encontraron la segunda causa. Tienes la hoja en Excel. Si olvidas la predicción, te avisa.', 0.9),
    ]],
    ['resumen', [
      A('Quédate con esto: decir que algo mejoró es fácil. Mostrarlo pide una meta, una predicción y volver a probar.', 0.6),
      A('Tu tarea: antes de tu próxima mejora, escribe qué número esperas, y por qué. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy vemos cómo hacer un proceso más ágil sin volverlo más peligroso.', 0.8),
      A('Valledupar, Cesar. A las siete de la mañana, la fila del dispensario ya le da la vuelta a la esquina. La gerencia quiere contratar a otra persona. Farid, auxiliar de farmacia, tiene otra teoría y un podómetro en el celular.', 0.3),
      farid('Hice ochenta viajes al estante. Caminé dos mil dieciséis metros.', 0.4),
      A('Más de la mitad de los viajes fueron por los mismos diez medicamentos. Y los diez estaban al fondo. ¿Falta una persona, o sobra camino?', 1),
    ]],
    ['f0', [
      A('Lean es mirar el trabajo desde el lado de quien espera, y llama desperdicio a lo que sobra. Aquí tienes las ocho formas, con ejemplos de farmacia y de planta. Lo de Farid era movimiento. Los medicamentos estaban en orden alfabético, muy prolijos. El estante estaba pensado para guardar, no para entregar. Usa la lista para abrir los ojos, no para buscar culpables.', 0.9),
    ]],
    ['f3', [
      A('Ahora, la parte delicada. Hay pasos que toman tiempo, el paciente no los ve, y no son desperdicio: la segunda revisión, el registro de temperatura, la limpieza entre un producto y otro. Antes de quitar un paso, pregunta. ¿Lo exige una norma? Se queda, y lo haces más fácil. ¿Atrapa errores que nadie más ve? Se queda. ¿Nadie sabe? Cuenta durante un mes qué detecta, y después decides.', 0.9),
    ], { pista: 'curiosa' }],
    ['i1', [
      A('Kelis, la química farmacéutica a cargo, vio el dibujo de Farid y no convocó un comité.', 0.3),
      kelis('¿Qué movemos primero?', 0.4),
      A('Usaron las cinco eses: separar, ordenar, limpiar, estandarizar y sostener. Esta foto es de un hospital que hizo algo parecido. En seis semanas, su lista de chequeo pasó del veinte al noventa por ciento. Es un solo hospital. En Valledupar, al día siguiente, los mismos ochenta viajes sumaron novecientos setenta y seis metros.', 0.9),
    ]],
    ['s4.1', [
      A('Hasta ahí, un éxito. Pero la primera semana hubo cuatro sustos. La fórmula decía losartán de cincuenta, y la caja que iba para la ventanilla era de cien. En el orden viejo, las dos concentraciones estaban separadas. En el nuevo quedaron una al lado de la otra, con el mismo azul. El estante era más rápido, y más fácil de equivocar. Los atrapó la revisión final. La misma que alguien habría podido llamar desperdicio.', 0.9),
    ], { pista: 'calida' }],
    ['f2', [
      A('No es una rareza. Un hospital de China contó casi tres mil errores internos de despacho, y uno de cada cinco fue tomar el medicamento vecino. En Valledupar pusieron otro producto en la mitad, y marcaron la caja de cien. Y desde entonces, toda mejora pasa por una pregunta: ¿qué se puede confundir, romper u olvidar por culpa de esto?', 0.9),
    ]],
    ['f1', [
      A('En la planta aparece otro enemigo. El desperdicio es lo que sobra. La variación es lo que baila: una tableta de doscientos cuarenta y ocho miligramos, otra de doscientos cincuenta y tres. Lean persigue lo primero. La estadística, lo segundo. ICH Q10 no menciona a Lean. Pide vigilar el desempeño del proceso, sin esperar a que un lote falle.', 0.9),
    ]],
    ['s6.4', [
      A('Para ordenar un estante, sigue seis pasos. Uno: mide antes, durante un turno completo. Dos: separa lo que sobra. Tres: ordena, y pregunta qué se puede confundir. Cuatro: limpia, y mira qué está dañado. Cinco: acuerda cómo se repone. Y seis: mide otra vez, y pon a una persona a revisarlo en una fecha fija. Ordenar da gusto. Sostenerlo, un martes cualquiera, es lo difícil.', 0.9),
    ]],
    ['f5', [
      A('Esta es la cuenta de Farid. Mismos viajes, menos de la mitad del camino. Y anotado también lo que salió mal, con su arreglo. En el Excel sumas tus recorridos, y la hoja no te deja cerrar si dos productos parecidos siguen juntos. La gerencia no contrató a alguien para caminar. Contrató a alguien para explicar los medicamentos.', 0.9),
    ]],
    ['resumen', [
      A('Quédate con esto: quita lo que sobra, vigila lo que baila, y cuida lo que protege.', 0.6),
      A('Tu tarea: cuenta tus viajes durante una hora, y mira a dónde van. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy vas a llevar un cambio desde la idea hasta el cierre, sin sorpresas.', 0.8),
      A('Girardot, Cundinamarca. Nelcy, jefa de compras de un laboratorio de tabletas, tiene una buena noticia: un proveedor nuevo ofrece la lactosa con doce por ciento de descuento. Manda el correo un viernes.', 0.3),
      nelcy('Aprobado por mi lado. Es lactosa. ¿La pedimos el lunes?', 0.4),
      A('Producción dice que sí. Finanzas dice que sí. Bernabé, que lleva quince años en el cuarto de mezclas, abre la bolsa de muestra y mete la mano.', 0.3),
      bernabe('Esta no es la misma. Esta rueda.', 1),
    ]],
    ['i1', [
      A('Tenía razón, y no necesitó un equipo para saberlo. Mira las dos lactosas al microscopio. Arriba, molida, con filos y polvo fino. Abajo, secada por aspersión, con granos redondeados. En el certificado se llamaban igual, y las dos cumplían. Para compras era un producto con dos precios. Para la tableta eran dos polvos distintos. Puede llenar más parejo. También puede separarse, o tardar más en deshacerse.', 0.9),
    ]],
    ['s2.0', [
      A('¿Y qué puede pasar? En Brisbane, a finales de los años sesenta, cambió el excipiente de una cápsula de fenitoína. En el ochenta y siete por ciento de los pacientes estudiados había demasiado medicamento en la sangre. En dos mil dieciocho se retiraron lotes de valsartán con una impureza peligrosa. El fabricante había cambiado su proceso, y no evaluó bien el efecto. No hace falta imaginar mala fe. Basta una pregunta de menos.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.1', [
      A('El lunes no hubo pedido. Hubo reunión. Lo primero fue escribir para qué: el uno coma ocho por ciento de las tabletas se rechazaba por peso, y el objetivo quedó en uno por ciento o menos. Después, qué podía salir mal. Después, qué pasa si no cambiamos. Y ahí mismo, antes de fabricar nada, los límites: peso, uniformidad, dureza y disolución. Escribirlos antes evita correr la meta hasta donde cayó la pelota.', 0.9),
    ]],
    ['f0', [
      A('Mira quién estaba en la mesa, y qué preguntó cada uno. Producción preguntó si la mezcla se separa. Desarrollo, si se disuelve igual. Asuntos regulatorios, qué dice el expediente. Cada área responde algo distinto. Aprobar no es juntar firmas: una firma de quien no leyó es tinta.', 0.9),
    ]],
    ['s4.1', [
      A('La respuesta más útil no es sí ni no. Es sí, con condiciones. Aquí quedó así: tres lotes de validación, estabilidad en marcha, y ninguna venta hasta resolver el trámite del registro. En Colombia, los cambios significativos deben calificarse y validarse. Con los resultados en la mano, fijaron una fecha de corte, corrigieron los documentos, capacitaron a los dos turnos, y decidieron qué hacer con los once bultos viejos.', 0.9),
    ], { pista: 'calida' }],
    ['s5.2', [
      A('A los tres meses, alguien volvió a mirar. El rechazo había bajado a cero coma siete por ciento. Objetivo cumplido. Entonces Bernabé mostró otra cosa.', 0.3),
      bernabe('Los bultos viejos eran de veinticinco kilos. Los nuevos son de veinte, y la mezcla lleva cincuenta. Cada vez me sobran diez.', 0.4),
      A('Había cinco bultos a medio usar, cerrados con cinta. Uno, sin rótulo. Nadie había preguntado por el tamaño del bulto. Lo imprevisto rara vez viene del lado donde estás mirando.', 0.9),
    ]],
    ['s6.0', [
      A('Entonces, la ruta tiene seis pasos. Uno: propón con un objetivo que tenga número. Dos: evalúa con las áreas que saben, incluida la persona que toca el material. Tres: escribe los criterios. Cuatro: aprueba con condiciones. Cinco: pon fecha de corte. Y seis: verifica, meses después, y cierra. Un cambio que se cierra el día que se aplica se cierra sin saber si salió bien.', 0.9),
    ]],
    ['f5', [
      A('Esta es la ficha completa. Mira la última línea, la lección: en todo cambio de proveedor, preguntar por la presentación del empaque. Esa línea vale más que el descuento. El Excel trae la ficha, los límites y las tareas. Y si firmas los límites después del primer ensayo, te lo señala.', 0.9),
    ]],
    ['resumen', [
      A('Quédate con esto: el sistema de cambios no existe para frenar. Existe para hacer a tiempo la pregunta que falta.', 0.6),
      A('Tu tarea: busca un cambio que ya esté cerrado, y pregunta quién volvió a mirar. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Tu cambio ya se aprobó en la empresa. Hoy vemos qué pasa cuando también tiene que aprobarlo la autoridad.', 0.8),
      A('Sabaneta, Antioquia. Lucinda coordina los asuntos regulatorios de un laboratorio, y a una tableta hay que quitarle el colorante amarillo: el proveedor lo descontinúa en seis meses. El producto se vende en Colombia y en dos países más. Pregunta cuánto tarda el permiso, y recibe tres respuestas: tres meses, nueve meses y quince.', 0.4),
      lucinda('La planta tiene una sola línea. ¿De qué color sale la tableta el primero de marzo?', 1),
    ]],
    ['s2.0', [
      A('La guía ICH Q12 parte de una idea sencilla: a más riesgo, más control. Propone tres salidas. Los cambios que piden aprobación previa. Los que se notifican, antes o después de aplicarlos. Y los que no se reportan, pero se documentan y se muestran si llega una inspección. Te sirve para pensar mejor. No te sirve para saltarte un trámite: en Colombia, Q12 no reemplaza la norma.', 0.9),
    ]],
    ['f0', [
      A('La que manda aquí es el Decreto 334 de 2022, con los ajustes que le hicieron en 2023. Compáralos, y busca la fila que dice moderado. En Q12, un cambio de riesgo moderado puede ir por notificación. En Colombia exige aprobación previa. Es la misma palabra, y no significa lo mismo. Quien traduzca la política de su casa matriz palabra por palabra puede terminar vendiendo algo que aquí no está autorizado.', 0.9),
    ], { pista: 'curiosa' }],
    ['f4', [
      A('¿En qué peldaño cae quitar un colorante? No te lo voy a decir de memoria, y desconfía de quien lo haga. Está en la guía del INVIMA que corresponde a tu tipo de medicamento, en su versión vigente. Cada ficha tiene cuatro casillas: descripción, condiciones, información y procedimiento. La que se lee de afán es la segunda. Escribe junto a cada condición dónde está la prueba. Si una falla, esa ficha no es la tuya.', 0.9),
    ]],
    ['s5.1', [
      A('A Lucinda le llegó por correo una guía nueva. Tenía logo, tablas y sesenta y nueve páginas. Y una casilla que decía: código, equis equis equis. Era un borrador, publicado para comentarios. Se puede leer, y conviene. No se puede tramitar con él. Pregunta siempre quién lo firmó, con qué número y fecha, si algo posterior lo modificó, y desde cuándo rige. Cuando preparamos esta clase, en diciembre de 2026, no encontramos ese decreto firmado. Vuelve a comprobarlo.', 0.9),
    ]],
    ['s6.0', [
      A('Y falta el paciente. En Francia, en dos mil diecisiete, cambió la fórmula de un medicamento para la tiroides, por pedido de las autoridades. Cumplió el estudio de bioequivalencia. En los meses siguientes, miles de personas reportaron molestias. ¿Por qué? Los especialistas no se han puesto de acuerdo. Lo que sí queda claro es que el trámite estaba completo, y no bastó. Quien abre el frasco y ve otra tableta piensa que le dieron otra cosa.', 0.9),
    ], { pista: 'calida' }],
    ['s6.3', [
      A('El plan de Lucinda tuvo tres partes. El calendario: fabricaron suficiente tableta amarilla antes de que se acabara el colorante, para los dos países lentos. La separación: un código para cada versión, y una revisión del destino antes de cada despacho. Y el aviso, para médicos, farmacias y pacientes.', 0.3),
      lucinda('Desde junio, su tableta es blanca. Es el mismo medicamento, y la misma dosis.', 0.9),
    ]],
    ['s6.4', [
      A('Hazlo en seis pasos, y repítelos por cada país. Uno: comprueba qué guía rige. Dos: compara la descripción con tu cambio exacto. Tres: prueba cada condición. Cuatro: anota desde cuándo se puede aplicar. Con aprobación previa puedes fabricar para estudiar, pero no vender. Cinco: planea por país, con inventario y vida útil. Y seis: avisa a quien la toma.', 0.9),
    ]],
    ['f5', [
      A('Este es el plan, país por país. El colorante se acaba en el mes seis. El país A aprueba en el nueve, y el B en el quince. Los dos dependen de una reserva, y esa reserva envejece en la bodega. El Excel calcula las cajas, y te dice si al último envío le alcanza la vida útil.', 0.9),
    ]],
    ['resumen', [
      A('El primero de marzo salió amarilla. En junio salió la primera blanca. Durante un año convivieron las dos. A nadie le faltó el medicamento, y a nadie le llegó una sorpresa.', 0.6),
      A('Tu tarea: toma una guía de tu carpeta y comprueba si sigue vigente. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy hablamos de lo que decide si alguien avisa o se queda callado: la cultura de calidad.', 0.8),
      A('Hospital de Riohacha, tres y diez de la mañana. En la pared del servicio farmacéutico hay un cartel: noventa días sin errores. Oneida, auxiliar del turno de noche, conoce dos. Dos ampollas casi iguales en la misma gaveta. Y un frasco de polvo con el contenido hundido. No los anotó. Mañana el gerente trae una torta para celebrar.', 0.4),
      oneida('Si digo algo, daño la fiesta.', 1),
    ]],
    ['s2.0', [
      A('El cartel no miente: en noventa días, nadie anotó un error. ¿No hubo, o nadie lo contó? La gente calla por tres razones. Miedo: no hace falta un despido, basta una ceja levantada. Inutilidad: hace un año, Oneida reportó una nevera que no cerraba bien. Nunca supo qué pasó, y la nevera sigue sin cerrar. Y costumbre: el quinto frasco hundido ya parece normal. Ninguna se arregla con un cartel. A Oneida no le falta compromiso.', 0.9),
    ]],
    ['f1', [
      A('Oneida habló. A las siete, en la entrega del turno, con la torta ya sobre la mesa. Hubo un silencio. Todos miraron a Jairzinho, el jefe.', 0.4),
      jairzinho('Gracias. Muéstrame la gaveta.', 0.5),
      A('En esos tres segundos se decidió más que en un año de capacitaciones. Mira la tabla: la misma noticia, con una frase que cierra la puerta y otra que la deja abierta. Si alguien te dice: me equivoqué yo, empieza por agradecer. Y pregunta enseguida cómo está el paciente.', 0.9),
    ], { pista: 'calida' }],
    ['f2', [
      A('Jairzinho quiso saber qué tan solos estaban los demás. Contestaron once de catorce personas. Diez dijeron que se ayudan entre compañeros. Solo cuatro, que podían contar un error sin temor. Y apenas dos supieron qué pasó con lo que reportaron. Esa última barra es la más barata de arreglar. Con grupos pequeños, di personas, no porcentajes. Y nunca publiques algo que deje adivinar quién contestó qué.', 0.9),
    ]],
    ['f3', [
      A('Una encuesta sola también engaña. Hacen falta tres miradas: lo que la gente dice, lo que la gente hace, y lo que queda escrito. Si las tres cuentan la misma historia, créela. Si se contradicen, ve a mirar ahí. En Riohacha, los registros decían cero errores, y las personas decían que tenían miedo.', 0.9),
    ], { pista: 'curiosa' }],
    ['i2', [
      A('¿Y se puede cambiar? Estas son manos de estudiantes de enfermería, bajo luz ultravioleta. Lo que brilla quedó cubierto. Lo oscuro, no. Antes de verse, once de treinta lo lograban. Después de verse y repetir, veinte de treinta. Es un estudio pequeño, y sin grupo de comparación. Pero nadie los regañó. Se vieron.', 0.9),
    ]],
    ['s6.0', [
      A('Las ampollas se separaron ese mismo día, en gavetas de color distinto. El frasco se apartó, se avisó al proveedor, y se revisaron los demás del lote. Y a los ocho días, Jairzinho le contó a Oneida en qué había quedado todo. Tardó dos minutos.', 0.9),
    ]],
    ['s6.3', [
      A('Si diriges un turno, un servicio o una planta, haz esto. Uno: agradece algo concreto. Dos: protege al paciente y al producto. Tres: pregunta por el proceso, no por el culpable. Cuatro: di quién hace qué, y para cuándo. Cinco: vuelve con la respuesta, aunque sea: todavía no. Y seis: publica cuántas cosas contaron, y cuántas se arreglaron. Una falta deliberada se trata aparte, y con debido proceso.', 0.9),
    ], { pista: 'calida' }],
    ['f5', [
      A('Jairzinho cambió el cartel. El nuevo decía: este mes nos contaron seis cosas; ya arreglamos cuatro, y estas dos van en camino. Mira la tercera columna: todas contestadas en ocho días o menos. Al mes siguiente fueron once, y el gerente se alarmó. No había más fallas. Había más gente mirando. El Excel cuenta los días, y te escribe el cartel.', 0.9),
    ]],
    ['resumen', [
      A('Quédate con esto: la gente no lee la política. Mira tu cara cuando llega una mala noticia.', 0.6),
      A('Tu tarea: contesta hoy un aviso que se quedó sin respuesta. Nos vemos en la última clase del curso.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Esta es la última clase del curso, y reúne todo en una hoja de ruta que puedas usar.', 0.8),
      A('Florencia, Caquetá. Doña Ofir tiene tres droguerías y una bodega. Una clínica le ofrece un contrato grande, con una condición: sistema de calidad certificado. Ese día contrata a Jaider, químico farmacéutico.', 0.3),
      ofir('Usted sabe de eso. Lo necesito en tres meses.', 0.4),
      A('Encima del escritorio hay una cotización: cuarenta procedimientos listos, solo cambie el logo. Jaider se asoma a la bodega. Ciro, un auxiliar, parte tabletas con un cuchillo de cocina. ¿Por dónde empezarías tú?', 1),
    ]],
    ['s1.2', [
      A('Jaider hizo una pregunta: ¿qué certificado pide la clínica? Nadie estaba seguro. Es que hay tres cosas con nombres parecidos. Tener un sistema es una obligación. Cumplir es lo que comprueba la autoridad cuando visita. Y certificarse suele ser voluntario. ISO 9001 se puede certificar. ICH Q10, no: así lo aclara el consejo que la escribió. En tres meses se puede tener una carpeta. Un sistema necesita tiempo para equivocarse y corregir.', 0.9),
    ]],
    ['s2.3', [
      A('La primera semana, Jaider no abrió el computador. Siguió una caja, desde la moto hasta la bolsa del paciente. Después sí abrió la norma, e hizo una lista de cuarenta y ocho puntos. Doce no se cumplían. En vez de empezar por el primero, preguntó cuál podía lastimar a alguien esta semana. Salieron tres: la nevera sin registro de fin de semana, los vencidos junto a los buenos, y las tabletas partidas sin nombre ni lote. Se arreglaron antes de escribir la política.', 0.9),
    ], { pista: 'curiosa' }],
    ['f0', [
      A('Así fue el año completo. Un mes para mirar. Tres para decidir. Cinco para usar lo que se escribe. Después, revisarse, y volver a decidir. Es una propuesta nuestra: ninguna norma colombiana fija estos plazos. Y ojo: lo que ya es obligatorio, como la cadena de frío, no espera su turno en el calendario.', 0.9),
    ]],
    ['s3.1', [
      A('Muchos planes mueren de abundancia. Jaider le pidió a doña Ofir tres decisiones. Qué promete la empresa, en palabras que Ciro pueda repetir. Quién responde por cada proceso, con nombre. Y cuánto tiempo a la semana va a tener la gente para esto. La última fue la más difícil, y la que mostró si iba en serio. Escogieron cinco procesos y cuatro medidas. La norma pide indicadores. No pide cuarenta.', 0.9),
    ]],
    ['s4.1', [
      A('El primer procedimiento lo redactó quien recibe la mercancía, con una sola regla: máximo dos páginas. Lo usaron un mes, fallaron dos cosas, y salió la segunda versión. Así, uno tras otro, hasta nueve. En agosto llegó el desánimo, que es normal. Entonces mostraron una cuenta. En enero encontraban unos catorce vencidos al mes en el estante. En agosto, dos.', 0.9),
    ], { pista: 'calida' }],
    ['s6.4', [
      A('Esta es la hoja de ruta, para copiar. Uno: aclara para qué lo necesitas. Dos: camina el proceso. Tres: compara con la norma. Cuatro: arregla lo que lastima. Cinco: decide poco, y construye usando. Seis: revísate, y vuelve a empezar. La norma pide desarrollar, mantener, revisar y perfeccionar. No hay un día en que esto quede terminado. Hay un día en que empieza.', 0.9),
    ]],
    ['f3', [
      A('Y este es el curso entero, en cinco preguntas. ¿Alguien mira el conjunto, además de su parte? ¿Sabemos qué nos obliga, y qué solo se recomienda? ¿Un evento se registra una sola vez? ¿Cada número lleva a una decisión? ¿Quien avisa recibe respuesta? Contéstalas con tu equipo. Si dudas en la última, empieza por ahí: es lo más barato.', 0.9),
    ]],
    ['f5', [
      A('Fíjate en el punto treinta y uno. Decía: no hay evidencia de seguimiento a los próximos a vencer. Así, nadie sabe qué hacer el lunes. Jaider lo tradujo: algo se vence, y nos enteramos tarde. Y le puso una acción pequeña, un responsable y un registro. El Excel trae el diagnóstico, el plan y los doce meses. En diciembre llegó la visita, y le preguntaron a Ciro qué hacía si encontraba la nevera caliente.', 0.3),
      ciro('La cierro, aparto lo que hay, lo anoto y llamo. Y me contestan.', 0.9),
    ]],
    ['resumen', [
      A('Esa última frase valió el contrato. Eso es un sistema: una persona, sola, que sabe qué hacer, y confía en que alguien va a responder.', 0.6),
      A('Tu tarea: escoge una cosa. Una. Y empieza el lunes. Gracias por llegar hasta aquí.', 0.6),
    ]],
  ],
];

/** Huella de la lectura con la que se revisó cada guion (docs/PODCAST-DE-CLASES.md). */
const LECTURAS = ['3e289f64d1e15e41', '95f2162e78336b5c', '3d15cba5e074636f', 'c4074b2446b3d895', '88a1e527149f3786', 'c064e058ea3ca0c1', '4938c3be8d16f236'];

export const PODCAST = Object.fromEntries(GUIONES.map((partes, i) => {
  const { titulo, unidad: _u, ...exp } = CLASES[i];
  const ids = partesDeClase(leerExperiencia(exp)).map((p) => p.id);
  const inicios = partes.map(([id]) => ids.indexOf(id));
  return [titulo, {
    lectura: LECTURAS[i],
    partes: partes.map(([id, lineas, musica], j) => {
      const cubre = ids.slice(inicios[j] + 1, inicios[j + 1] ?? ids.length);
      return { id, ...(cubre.length ? { cubre } : {}), lineas, ...(j ? musica : { pista: 'calida', cortina: 1 }) };
    }),
  }];
}));
