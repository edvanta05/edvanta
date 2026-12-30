/**
 * Guion de audio de la unidad 1 de Gestión de Calidad Farmacéutica. Tono
 * profesional: Andrea habla de tú, con voz estable y sin exclamaciones; Laura
 * hace a los personajes. Va lámina por lámina, como el de servicio-al-cliente.
 *
 * Solo usa datos que ya están en la lectura. Una clase sin guion todavía no
 * aparece en GUIONES.
 */
import { leerExperiencia } from '../../../api/lib/experiencia.js';
import { partesDeClase } from '../../../api/lib/partes-de-clase.js';
import { CLASES } from '../../experiencias/gestion-calidad-texto-1/index.mjs';

export const VOCES = {
  andrea: { nombre: 'Andrea', id: 'qHkrJuifPpn95wK3rm2A', estabilidad: 0.6 },
  personaje: { nombre: 'Laura', id: 'Pl8gaBI339vz0ZMPYu2b', estabilidad: 0.6 },
};

const A = (texto, pausa) => ({ voz: 'andrea', texto, ...(pausa ? { pausa } : {}) });
const voz = (quien) => (texto, pausa) => ({ voz: 'personaje', quien, texto, ...(pausa ? { pausa } : {}) });
const olga = voz('Olga');
const esneda = voz('Esneda');
const damaris = voz('Damaris');
const libia = voz('Libia');

/** Por clase, en orden: [id de la parte, líneas, música que entra]. */
const GUIONES = [
  [
    ['bienvenida', [
      A('Te damos la bienvenida al curso de Gestión de Calidad Farmacéutica, de Edvanta. Soy Andrea. Empecemos con un caso.', 1.4),
      A('Laboratorio de tabletas, en Medellín. El lunes, compras recibe aluminio para blíster de otro proveedor, un poco más delgado. El miércoles, mantenimiento cambia una resistencia de la blistera y deja la temperatura de siempre. El viernes, producción pone en el turno a un operador que viene de otra línea. Y el sábado, la prueba de fuga: de veinte blísteres, tres pierden el sello. Olga, de garantía de calidad, revisa los registros de las tres áreas. Todos están en orden. [thoughtful] Nadie hizo nada mal. ¿Entonces, qué falló?', 1),
    ]],
    ['s1.0', [
      A('Definamos primero la calidad. Es el grado en que un producto cumple sus requisitos. Unos están escritos: en la especificación, en el registro sanitario, en una resolución. Otros los pone el paciente, que espera una tableta seca, entera y con la dosis que dice la caja. La guía ICH Q9 lo aclara: los requisitos no son solo los de la ley. [firm] Con esa definición, el sábado hubo tres registros en orden y un sello abierto. Los papeles cumplen. El producto, no.', 0.9),
    ]],
    ['s2.0', [
      A('Olga dibuja la semana en un tablero. Lunes, llega aluminio más delgado. Miércoles, se ajusta la blistera para el aluminio anterior. Viernes, turno con un operador nuevo, que no sabe de ninguno de los dos cambios. Sábado, fallan tres de veinte: el quince por ciento de la muestra. Cada cambio, solo, tal vez no habría pasado de un susto. Los tres juntos dejaron un sello débil.', 0.9),
    ], { pista: 'curiosa' }],
    ['s2.2', [
      A('La falla no estaba dentro de ningún área. Estaba entre ellas. La norma colombiana de manufactura, la Resolución 1160 de 2016, describe el sistema de calidad con cuatro piezas. La estructura dice quién tiene que enterarse. El procedimiento, cuándo y cómo se avisa. El proceso une la compra con el ajuste de la máquina. Y los recursos incluyen algo tan concreto como una noche de acompañamiento para el operador nuevo. [thoughtful] El formato de compra existía, y estaba bien diligenciado. Lo que faltó fue una pregunta:', 0.4),
      olga('¿A quién más le cambia el trabajo si traemos este aluminio?', 0.9),
    ]],
    ['f4', [
      A('Esa pregunta se responde con una matriz de impacto. Mira cómo se llena. Una fila por cada área a la que le cambia el trabajo. Con el aluminio, mantenimiento debe ajustar el sellado al espesor nuevo. Control de calidad verifica el espesor y programa la prueba de fuga. Garantía de calidad evalúa y aprueba el cambio. Y producción le muestra al turno cómo se ve un sello débil. Se suman la resistencia de la blistera y el operador de otra línea. Son seis avisos. Ahora lee la última columna, la del acuse. [firm] No, en las seis. Con una sola fila sin acuse, el material sigue bloqueado. La matriz está en Excel, debajo de la clase, con este ejemplo y un formato en blanco.', 0.9),
    ]],
    ['s3.0', [
      A('Hay cuatro nombres que se confunden a diario, y cada uno responde una pregunta distinta. Control de calidad: ¿este lote cumple? Encontró los tres blísteres. Las Buenas Prácticas de Manufactura: ¿se fabrica siempre igual y bajo control? Garantía de calidad: ¿está todo dispuesto para que salga bien? Aprueba el cambio e investiga la desviación. Y el sistema de gestión: ¿hacia dónde va la organización, y con qué recursos? Ahí decide la dirección. Por eso, si alguien propone resolver esto con más muestras, ya sabes qué responder. Verías más blísteres abiertos. Seguirías sin saber por qué se abren.', 0.9),
    ]],
    ['s4.0', [
      A('Esto también pasa en el mostrador. En un servicio farmacéutico se agota el amlodipino de cinco miligramos. Compras consigue el de diez, en una caja casi igual. Quien recibe lo guarda en el mismo cajón. Y quien dispensa por la tarde no estuvo cuando llegó el cambio. Otra vez, tres personas cumplidas y un enlace vacío. En Colombia, el Decreto 780 de 2016 le pide a todo servicio farmacéutico desarrollar y mantener su sistema de gestión de la calidad. Será más corto que el de una planta, pero no es opcional.', 0.9),
    ], { pista: 'calida' }],
    ['s5.0', [
      A('Vamos al procedimiento. Seis pasos para evaluar un cambio antes de usarlo. Uno: describe el cambio. Escribir «aluminio nuevo» no alcanza. Escribe de qué proveedor viene y que es más delgado que el aprobado. Eso sí se puede evaluar. Dos: lista las áreas afectadas. Tres: pregunta qué debe hacer cada una, y que responda quien hace el trabajo. Cuatro: recoge el acuse firmado. Un correo sin respuesta no es un acuse. Cinco: garantía de calidad decide, con la matriz completa. Y seis: comprueba el primer uso, con una prueba definida antes de empezar. Esta regla obliga a varias áreas. Por eso la tiene que respaldar la alta dirección.', 0.9),
    ]],
    ['resumen', [
      A('¿Qué hizo Olga? No sancionó a nadie. Retuvo el lote, abrió una desviación y cambió una regla: ningún material de empaque entra a la línea sin que mantenimiento y producción firmen que lo conocen. En el siguiente montaje, la prueba de fuga salió limpia. Quédate con esto: la calidad es cumplir requisitos, un sistema une las áreas, y su punto débil suele ser el paso de una a otra.', 0.6),
      A('Tu tarea: escoge un cambio reciente en tu trabajo, llena la matriz y cuenta cuántos acuses faltan. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy la historia de la calidad cabe en una caneca.', 0.8),
      A('Planta de jarabes, en Bucaramanga. Esneda lleva diecinueve años frente a una pantalla iluminada. Por delante le pasan diez mil frascos en cada lote. Los que quedan a medio llenar van a una caneca roja. Esta semana, una droguería devolvió dos que se escaparon. Fanor, el jefe de producción, ya tiene la solución: contratar a otra persona, para que revise después de Esneda. Ella solo pregunta:', 0.4),
      esneda('¿Alguien ha mirado, en todos estos años, lo que hay dentro de la caneca?', 1),
    ]],
    ['s1.0', [
      A('Durante mucho tiempo, cuidar la calidad fue mirar el producto terminado y separar el malo. Hagamos la cuenta con números redondos. En un lote de diez mil se fabrican cien frascos defectuosos. Con Esneda sola se retiran ochenta, y veinte se van a la calle. Con dos personas se retiran noventa y seis, y escapan cuatro. Mejora mucho para quien compra. Para la planta casi nada cambió: se fabrican los mismos cien, y ahora se pagan dos sueldos para encontrarlos. [firm] La inspección llega tarde. Cuando el defecto se ve, el jarabe, el frasco y la hora de máquina ya se gastaron.', 0.9),
    ]],
    ['s2.0', [
      A('En mil novecientos veinticuatro, Walter Shewhart les propuso a sus supervisores otra cosa: una gráfica para vigilar el proceso mientras ocurría. Hoy la llamamos gráfica de control. Piensa en una balanza de baño. Si te pesas todos los días, el peso sube y baja un poco. Eso es ruido: es normal, y no te asusta. Si un día aparecen tres kilos de más, algo pasó. Eso es una señal. Con una máquina funciona igual. La inspección pregunta si este frasco sirve. La gráfica pregunta si la máquina se está portando como siempre, y eso permite actuar antes del próximo frasco.', 0.9),
    ], { pista: 'curiosa' }],
    ['s2.2', [
      A('Volvamos a Bucaramanga. Esneda vacía la caneca sobre una mesa. Hay ochenta frascos, y cada uno trae marcada la boquilla que lo llenó. La llenadora tiene ocho. Los cuenta. De la boquilla cuatro salieron sesenta y cuatro. De las otras siete, dos o tres frascos cada una. Si fuera mala suerte, estarían repartidos. Ahí hay una señal, y llevaba años en la basura.', 0.9),
    ]],
    ['f4', [
      A('Ese conteo se llama estratificar. Mira la hoja. Tiene una fila por boquilla, con sus rechazos, su porcentaje y las veces que supera el promedio. Ochenta rechazos entre ocho boquillas dan un promedio de diez. La boquilla cuatro tiene sesenta y cuatro: el ochenta por ciento, más de seis veces lo que le tocaría. Esa se revisa primero. Las demás están por debajo del promedio, sin señal. Anota también los ceros. Un espacio vacío no dice si no hubo defectos, o si nadie contó. La hoja está en Excel, debajo de la clase, y marca sola el origen que concentra los rechazos.', 0.9),
    ]],
    ['s3.0', [
      A('La gráfica señala la boquilla cuatro. No explica por qué se dañó, ni evita que en seis meses se dañe la siete. Para eso hace falta un sistema. Un plan de mantenimiento. Un repuesto de buen proveedor. Alguien entrenado. Y un registro que otro turno pueda leer. A eso lo llamamos aseguramiento. En mil novecientos ochenta y siete, la organización ISO publicó la primera norma nueve mil uno, un modelo para asegurar la calidad. Pero aquí va un aviso: un certificado en la pared no arregla boquillas. No hay pruebas de que certificarse, por sí solo, mejore lo que se entrega.', 0.9),
    ]],
    ['s4.0', [
      A('Los medicamentos aprendieron de otra manera. En mil novecientos treinta y siete, en Estados Unidos, un jarabe se preparó con un disolvente tóxico, el dietilenglicol. Murieron ciento cinco personas. Al año siguiente, la ley empezó a exigir pruebas de seguridad. Después vino la talidomida, un sedante que muchas mujeres tomaron al comienzo del embarazo. Hubo más de diez mil niños afectados. El sobre de la foto decía que estaba libre de efectos indeseables. En mil novecientos sesenta y dos, la ley exigió también demostrar que el medicamento sirve. Esneda no habría detenido ninguno de los dos desastres: los frascos podían estar llenos hasta la marca. La respuesta mundial fueron las Buenas Prácticas de Manufactura, las BPM. La Organización Mundial de la Salud preparó el primer borrador en mil novecientos sesenta y siete.', 0.9),
    ], { pista: 'calida' }],
    ['s5.0', [
      A('Vamos al procedimiento. Seis pasos para estratificar tus rechazos, sin parar la línea. Uno: define el defecto. Si dos personas clasifican distinto el mismo frasco, la definición no sirve. Dos: identifica el origen de cada unidad. Puede ser una boquilla, un molde, un turno o un rollo. Tres: cuenta por origen, con los rechazos de un lote completo. Cuatro: compara con el reparto esperado. Cinco: corrige la causa. Cambia una sola cosa, y anota cuál fue. Y seis: vuelve a contar en los tres lotes siguientes. Si el número no baja, la causa era otra.', 0.9),
    ]],
    ['resumen', [
      A('Fanor cambió el empaque de la boquilla cuatro. Los defectos bajaron de cien a veinte por lote. Con Esneda sola se escapan cuatro, los mismos que con dos personas. La nueva plaza se abrió, pero en mantenimiento. Repasa el mapa. La inspección separa lo malo. El control estadístico mira el proceso. El aseguramiento prevé y documenta. La gestión total suma a todas las áreas. Y en los medicamentos, primero hubo que probar que son seguros, y después que sirven. Las etapas no se reemplazan. Se acumulan.', 0.6),
      A('Tu tarea: agrupa los rechazos de una semana por máquina, por turno o por proveedor, y mira si se amontonan. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Tres nombres aparecen en todos los libros de calidad: Deming, Juran y Crosby. Vamos a usarlos para resolver un caso.', 0.8),
      A('Hospital de Pereira, servicio farmacéutico, final de mes. Tres personas reempacan tabletas en dosis unitaria. Este mes, ciento veinte sobres rechazados terminaron en las bandejas rojas. Emiro, el jefe, ordena los rechazos por persona. Damaris encabeza la lista, con cuarenta y ocho. El memorando ya está escrito, y dice: falta de atención. Solo falta la firma. [thoughtful] Antes de firmar, Emiro abre el registro del mes, y ve una columna que no había mirado: cuántas dosis preparó cada quien.', 1),
    ]],
    ['s2.0', [
      A('Deming habría preguntado: ¿es ella, o es el sistema? Damaris preparó dos mil cuatrocientas dosis. Sus compañeros, dos mil cien y mil quinientas. Divide los rechazos entre las dosis, y los tres dan lo mismo: el dos por ciento. Damaris tiene más errores porque hace más trabajo. Si tres personas distintas se equivocan en la misma proporción, mira lo que comparten: la impresora, la mesa, el método y la luz. Cuidado con el otro extremo. Si Damaris tuviera seis de cada cien, y los demás dos, habría que sentarse con ella. Quizá para ayudarle. Quizá para descubrir que le toca la impresora vieja.', 0.9),
    ]],
    ['s3.0', [
      A('Damaris tiene una sospecha:', 0.3),
      damaris('La cinta de la impresora se seca hacia el final del rollo, y las etiquetas salen pálidas. ¿Y si la cambiamos a la mitad?', 0.5),
      A('Emiro podría comprar cintas para todo el año, o descartar la idea por cara. Hay un camino intermedio: el ciclo de mejora. Planea el cambio, y escribe qué esperas. Haz la prueba en pequeño, con doscientas dosis. Estudia lo que pasó, y compáralo con lo esperado. Y decide si lo adoptas, lo ajustas o lo abandonas. Muchos llaman al tercer paso verificar. Deming decía estudiar, porque obliga a preguntarse qué aprendiste. Y una vuelta no basta. En una revisión de setenta y tres estudios en salud, menos de la quinta parte documentó ciclos encadenados.', 0.9),
    ], { pista: 'curiosa' }],
    ['s4.0', [
      A('Juran hace otra pregunta: ¿por dónde empiezas? Emiro ordena los ciento veinte rechazos por motivo. Etiqueta ilegible: cincuenta y cuatro. Sello abierto: treinta. Tableta partida: dieciocho. Lote sin anotar: doce. Y otros: seis. Con dos causas se explica el setenta por ciento. Eso es un Pareto: unas pocas causas pesan más que todas las demás juntas.', 0.9),
    ]],
    ['s4.1', [
      A('Juran agregó otra idea: la calidad es aptitud para el uso. El producto le tiene que servir a quien lo recibe. Una etiqueta pálida puede pasar la revisión en la farmacia, con buena luz. A las tres de la mañana, junto a la cama de un paciente dormido, es imposible de leer. La enfermera del turno de la noche también define la calidad. Juran dividió el trabajo en tres: planear, controlar y mejorar. Emiro llevaba un año controlando: contaba, llenaba formatos y reportaba el porcentaje. No había mejorado nada.', 0.9),
    ]],
    ['f4', [
      A('Frecuente no quiere decir grave. Por eso la matriz de prioridad junta las dos cosas: multiplica los casos por la gravedad, de uno a tres. La etiqueta ilegible tiene cincuenta y cuatro casos y gravedad tres, porque puede llevar a dar otro medicamento. Su puntaje es ciento sesenta y dos, el más alto. El sello abierto llega a sesenta. La tableta partida, a treinta y seis. El lote sin anotar, a veinticuatro. Los otros seis no llevan puntaje: se leen uno por uno, porque un error raro puede ser el más grave. La matriz está en Excel, debajo de la clase, y calcula sola los porcentajes y el puntaje.', 0.9),
    ]],
    ['s5.0', [
      A('Crosby pregunta cuánto cuesta hacerlo dos veces. Repetir un sobre toma unos cuatro minutos. Repetir ciento veinte sobres son ocho horas cada mes: una jornada completa, repartida en ratos que nadie ve. De ahí viene su meta de cero defectos. Bien entendida, es una forma de diseñar. Los blísteres de la foto se parecen tanto que un programa de reconocimiento los confundió. Separa en estantes distintos los que son casi iguales. Eso es más eficaz que pedirle a alguien que se fije mejor. Mal entendida, es una amenaza. Si miras feo a quien reporta un error, vas a tener cero reportes. La meta de cero se le pone al proceso. A la persona se le pide que avise.', 0.9),
    ], { pista: 'calida' }],
    ['s6.0', [
      A('Vamos al procedimiento. Seis pasos para priorizar y probar una mejora. Uno: convierte los conteos en tasas. Compara tasas, nunca totales. Dos: agrupa por motivo, de mayor a menor. Tres: agrega la gravedad, según el daño posible al paciente. Cuatro: escribe qué esperas, el tamaño de la prueba y la fecha para decidir. Cinco: prueba en pequeño. Cambia una sola cosa y registra todo, también lo que salió mal. Y seis: estudia y decide. Si la muestra fue corta, repite con más.', 0.9),
    ]],
    ['resumen', [
      A('Emiro rompió el memorando. En la prueba, con la cinta cambiada a la mitad, salió una sola etiqueta ilegible en doscientas dosis. Antes salía casi una de cada cien. Es buena señal, todavía no una prueba. Por eso la van a repetir con más dosis. Repasa las tres preguntas. Deming: ¿es la persona, o es el sistema? Juran: ¿por dónde empezamos, y le sirve a quien lo usa? Crosby: ¿cuánto cuesta repetirlo? En común, los tres miran procesos y trabajan con datos.', 0.6),
      A('Tu tarea: toma un conteo de errores, divídelo entre lo que hizo cada quien, y mira si la lista cambia. Hasta la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy vas a leer un certificado de análisis, y a encontrar lo que no dice.', 0.8),
      A('Laboratorio de jarabes, en Santa Marta. Jaime, de compras, trae una buena noticia. Un distribuidor nuevo vende el propilenglicol, el disolvente que usan en casi todo, un treinta por ciento más barato. Viene en tambores nuevos, bien sellados. Viviana, jefe de control de calidad, lee el certificado dos veces. Trae pureza, densidad y contenido de agua. Y se da cuenta por lo que falta: nadie dice si buscaron dietilenglicol. Producción pregunta a qué hora puede empezar.', 1),
    ]],
    ['s1.0', [
      A('Un niño con fiebre recibe una cucharada de jarabe. En casi cualquier producto, quien compra puede revisarlo, y es el último control. En un medicamento, no. Su mamá miró la fecha y el sello, pero no puede ver si la dosis es correcta. Tampoco ve qué disolvente usaron. Y quien lo toma suele estar enfermo. Por eso la carga se pone del otro lado. En Colombia, el fabricante responde por que el medicamento sirva para su uso, cumpla su registro sanitario y no ponga a nadie en riesgo.', 0.9),
    ]],
    ['s2.0', [
      A('El dietilenglicol se usa en anticongelantes y líquidos de frenos. Es transparente, espeso y dulce, se parece al propilenglicol, y es más barato. En el cuerpo se transforma en sustancias que dañan el riñón. Los puntos que brillan en la foto son cristales en un riñón. Los autores sospecharon de un disolvente de este tipo, aunque no lo analizaron. En mil novecientos treinta y siete, un elixir mató a ciento cinco personas. En dos mil veintidós, los hospitales de Indonesia recibieron a muchos niños con daño en el riñón. Y en dos mil veintitrés, la Organización Mundial de la Salud hizo un llamado urgente: más de trescientas muertes en tres países, casi todas de niños menores de cinco años.', 0.9),
    ]],
    ['s2.3', [
      A('Lo que más enseña es el camino. El contaminante no suele entrar por el principio activo, que todo el mundo vigila. Entra por el disolvente. Del fabricante sale el tambor. Con un intermediario se cambia la etiqueta. Con otro se pierde un papel. Y al final, el laboratorio que hace el jarabe puede no saber lo que tiene. Por eso la Organización Mundial de la Salud pide dos cosas: comprar los excipientes a proveedores calificados, y analizarlos al recibirlos, antes de usarlos.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      A('Jaime propone algo razonable: fabricar el jarabe y analizarlo al final. Tiene dos huecos. El primero: un análisis solo encuentra lo que busca. Si nadie pide dietilenglicol, el resultado dirá que cumple. El segundo está en la gráfica. Supón que uno de cada cien frascos quedó mal tapado. Si revisas veinte frascos, la probabilidad de ver uno malo es del dieciocho por ciento. Con sesenta frascos, del cuarenta y cinco. Con ciento cincuenta, del setenta y ocho. Y con trescientos, del noventa y cinco. La guía ICH Q8 lo resume: la calidad no se le pone al producto analizándolo. Se construye desde el diseño.', 0.9),
    ]],
    ['s4.0', [
      A('Por eso hay controles que no dependen de que la empresa los considere convenientes. Los exige la norma colombiana, la Resolución 1160. El material puede no ser lo que dice: el proveedor se aprueba, y la identidad se comprueba en cada contenedor. El certificado puede callar algo: lee qué se analizó y qué no. El afán puede ganarle al criterio: producción y control de calidad tienen jefes independientes. La persona no puede juzgar el lote: alguien autorizado lo certifica antes de venderlo. Y el daño puede descubrirse tarde: tiene que haber trazabilidad, y una manera de retirar el producto del mercado. Cada regla tapa un agujero por el que alguna vez se coló algo.', 0.9),
    ]],
    ['s5.0', [
      A('El sistema no termina en la puerta del laboratorio. En Malaui, un equipo recogió veintiocho muestras de un tratamiento contra la malaria. En una, las tabletas eran otra cosa: paracetamol y un antibiótico. Mira la foto. A la izquierda, la tira original. A la derecha, la falsificada, con otras fechas. Tu servicio, por pequeño que sea, también es un control. Compra a quien está autorizado. Compara lote y fecha con la factura. Separa lo que no cuadra, y repórtalo.', 0.9),
    ], { pista: 'calida' }],
    ['s6.0', [
      A('Vamos al procedimiento para recibir un excipiente de riesgo. Uno: comprueba quién lo fabricó. El distribuidor no reemplaza al fabricante. Dos: inspecciona los contenedores: sellos, golpes y lote, tambor por tambor. Tres: rotula en cuarentena, antes de cualquier muestreo. Cuatro: lee el certificado contra los peligros. Busca dietilenglicol y etilenglicol por su nombre. Cinco: analiza una muestra de cada contenedor, porque la contaminación puede variar de un tambor a otro. Y seis: dictamina. Control de calidad libera, retiene o rechaza.', 0.9),
    ]],
    ['f4', [
      A('Así queda la matriz con los tambores de Santa Marta. Fabricante: solo aparece el distribuidor. Falta. Dietilenglicol: no informado. Falta. El criterio es no más de cero coma diez por ciento, el límite que reconoce la autoridad de Estados Unidos. Etilenglicol: tampoco informado. Falta. Identidad: sin analizar. Falta. La pureza cumple. La densidad y el agua cumplen. Los sellos y los rótulos cumplen. [firm] Pero un dato crítico que falta basta para retener. Dictamen: cuarentena. La matriz está en Excel, debajo de la clase.', 0.9),
    ]],
    ['resumen', [
      A('Viviana no acusó a nadie. Le preguntó al distribuidor quién fabricó el propilenglicol, en qué lote, y con qué método descartó los dos glicoles. A los seis días contestó que no conocía al fabricante. Los tambores se devolvieron cerrados. Nunca vamos a saber si estaban contaminados. Cuando este trabajo sale bien no pasa nada, y nadie da las gracias. Quédate con esto: quien usa un medicamento no puede juzgarlo, el daño no se devuelve, y una muestra no alcanza. Por eso los controles van antes.', 0.6),
      A('Tu tarea: busca el certificado de un material que uses, y anota qué pruebas trae y cuáles faltan. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy vas a conocer los siete principios de la gestión de la calidad, con un frasco que no abre.', 0.8),
      A('Don Belisario tiene setenta y ocho años, artrosis en las manos y un frasco de vitamina D en gotas que no puede abrir. Llama al laboratorio, en Tunja, y le contesta Noralba, de servicio al cliente. Ella registra la queja y la pasa a calidad. En dos días vuelve cerrada: no procede, la tapa cumple especificación. Antes de llamar a decírselo, Noralba busca la palabra tapa en el registro del trimestre. Aparecen treinta y una quejas. Todas cerradas. Todas con la misma frase.', 1),
    ]],
    ['s1.0', [
      A('En mayo de dos mil veintiséis, ISO publicó la quinta edición de la norma nueve mil, la que explica las ideas de fondo de la gestión de la calidad. Sus principios son siete. ¿Qué son? Criterios para decidir. Funcionan juntos, y su peso cambia con la situación. ¿Qué no son? No son una lista de tareas, ni etapas en orden, ni algo para memorizar. Los vas a reconocer por lo que preguntan. Una aclaración: el texto completo de la norma se compra. Aquí usamos lo que ISO publica abiertamente, y las normas farmacéuticas, que puedes leer gratis.', 0.9),
    ]],
    ['s2.0', [
      A('Primero, el enfoque al cliente: ¿a quién le sirve? La especificación de la tapa habla de diámetro y de fuerza de giro. No menciona las manos de don Belisario. En la foto, un equipo hizo lo contrario: mostró varios diseños de un blíster infantil a familias y personal de salud, y con sus comentarios lo mejoró. Segundo, el liderazgo: ¿qué está premiando la dirección? En Tunja, la gerencia medía la rapidez para cerrar quejas. Dos días era un gran resultado. Nadie había pedido que se cerraran mal. Bastó con premiar la velocidad, y no preguntar por lo demás.', 0.9),
    ]],
    ['s3.0', [
      A('Tercero, el compromiso de las personas: ¿quién sabe algo y no lo ha dicho? Noralba oía las llamadas desde hacía meses, y en su puesto solo se esperaba que tomara nota. Cuarto, el enfoque a procesos: ¿a dónde llega el resultado? Sigue la queja. Servicio al cliente registra y transfiere. Control de calidad mide la tapa. Garantía de calidad cierra en dos días. Cada paso está bien hecho. Pero desarrollo de empaques no se entera, y la dirección ve un buen indicador. El proceso termina en cerrada, no en resuelta. La Resolución 1160 pide justo lo que faltó: revisar las quejas cada cierto tiempo, para descubrir problemas que se repiten.', 0.9),
    ], { pista: 'curiosa' }],
    ['s4.0', [
      A('Quinto, la mejora: ¿qué va a cambiar? Responderle bien a don Belisario es corregir. Cambiar la tapa para todos es mejorar. Sexto, la evidencia: ¿cómo lo sabes? Invitaron a veinte personas mayores, y les pidieron abrir tres frascos, sin ayuda. La tapa actual la abrieron ocho al primer intento. La alternativa A, once. La alternativa B, quince. Son pocas personas, pero bastan para saber hacia dónde mirar.', 0.9),
    ]],
    ['f4', [
      A('Mira el tablero del trimestre. Es el mismo registro, leído dos veces. Quejas cerradas a tiempo: treinta y una de treinta y una. Eso mide rapidez, no solución. El mismo motivo, no pude abrir el frasco: treinta y una. Es un problema recurrente, y se investiga como tendencia. De personas mayores de sesenta y cinco años: veinticuatro, casi ocho de cada diez. Que llegaron a desarrollo de empaques: cero. Y la última fila es la más honesta. Personas que no llamaron: no se sabe. Ese límite también se escribe en el informe. El tablero está en Excel, debajo de la clase, y avisa cuando un motivo supera el umbral.', 0.9),
    ]],
    ['s5.0', [
      A('Séptimo, la gestión de las relaciones: ¿con quién más hay que contar? Primero, con el proveedor. El fabricante de las tapas tenía otro diseño, de aletas más anchas. Nadie le preguntó. Y advirtió algo importante: una tapa fácil para el abuelo no puede ser fácil para el nieto. Había que comprobar las dos cosas. Y también, con la autoridad sanitaria. Cambiar el envase de un medicamento no es cambiar el color de la papelería. Se evalúa su efecto en la calidad, y se revisa si hay que informar o pedir autorización.', 0.9),
    ], { pista: 'calida' }],
    ['s6.0', [
      A('Vamos al procedimiento para buscar tendencias en las quejas. Una vez al mes, seis pasos. Uno: reúne todas las quejas del periodo, también las cerradas y las que no proceden. Dos: clasifica con las palabras del usuario. Tres: cuenta por producto y motivo, y compara con un umbral fijado antes de contar. Cuatro: mira a quién le pasa. Cruza con edad, presentación, lote o ciudad. Cinco: lleva el dato a quien puede cambiarlo, con responsable y fecha. Y seis: responde a los usuarios, y vuelve a medir después del cambio.', 0.9),
    ]],
    ['resumen', [
      A('Noralba llamó por fin a don Belisario. No le leyó la frase. Le contó que había más personas con su problema, y que estaban probando otra tapa. Él le preguntó si podía ir a probarla. Fue el número veintiuno. Repasa el mapa. Para quién y hacia dónde: enfoque al cliente y liderazgo. Con quién y cómo: personas y procesos. Cómo se avanza: mejora y evidencia. Y con quién más: las relaciones. Cumplir la especificación es el comienzo. Falta saber si le sirve a quien lo usa.', 0.6),
      A('Tu tarea: ordena por motivo las quejas de un mes, y busca una que se repita. Hasta la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy vamos a ver cómo una sola palabra puede enredar una reunión.', 0.8),
      A('Programa de entrega de medicamentos a domicilio, en Medellín. Libia, que lo coordina, presenta el informe de abril:', 0.3),
      { ...libia('El proceso fue muy eficiente. Entregamos a tiempo el noventa y ocho por ciento, y no tuvimos no conformidades, solo ocho entregas tarde.', 0.6), toma: 2 },
      A('La dirección financiera entiende que ahora se gasta menos. La dirección médica entiende que los pacientes están mejor atendidos. Esa tarde, una persona pide recortar un mensajero, y la otra pide ampliar la ruta. Las dos citan el mismo informe.', 1),
    ]],
    ['s1.0', [
      A('Todo el vocabulario cuelga de una palabra: requisito. Es una necesidad o una expectativa. Puede estar escrito, como la hora que Libia le confirma a cada persona. Puede darse por entendido, como que la caja llegue cerrada y seca. Y puede ser obligatorio, porque lo pone una norma. ¿Cómo sabes si tienes un deseo o un requisito? Pregúntate cómo comprobarías que se cumplió. Entregar rápido es un deseo: no se puede comprobar. Entregar entre las ocho y las doce del día acordado es un requisito: eso sí se comprueba.', 0.9),
    ]],
    ['s2.0', [
      A('Con el requisito claro, lo siguiente casi se responde solo. Si se cumplió, hay conformidad. Si no se cumplió, hay una no conformidad. No es un insulto ni una sanción. Libia escribió que no hubo ninguna, solo ocho entregas tarde. La frase se contradice sola: son ocho. Un defecto es más específico: es una no conformidad que afecta el uso previsto. Y antes de escribir la palabra, revisa cómo mediste. En Nigeria, las dos metforminas de la foto se reportaron como no conformes, por la lectura de una placa. Un análisis más preciso mostró que cumplían.', 0.9),
    ]],
    ['f4', [
      A('Para escribir bien una no conformidad necesitas tres datos: qué se exigía, qué pasó y cómo lo sabes. Mira la matriz. Entregar en la franja confirmada: ocho de cuatrocientas entregas llegaron tarde, y la evidencia es la hora firmada. No conformidad. Llamar antes de salir: en una ruta acompañada no se hizo ninguna llamada. No conformidad. Caja cerrada y seca: una caja llegó mojada, con foto en la puerta. Es un defecto. Y un usuario pidió mensajes en vez de llamadas. Ahí no hay requisito escrito, así que es una observación. La matriz está en Excel, debajo de la clase.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      A('Proceso y procedimiento tampoco son lo mismo. El proceso es lo que ocurre. Entra una fórmula vigente, y sale una persona con su medicamento, su información y su firma. Si algo falla, la pregunta es en qué paso se perdió el resultado. El procedimiento es el documento que describe cómo se hace. Ahí la pregunta es si se siguió el papel. Si el documento dice que se llama antes de salir, y los mensajeros nunca llaman, el proceso real no incluye la llamada. Siete de las ocho entregas tarde eran del mismo barrio, en la última vuelta. Eso no estaba en ningún documento. Lo contó un mensajero.', 0.9),
    ]],
    ['s4.0', [
      A('Vamos a los números. Entregas programadas: cuatrocientas en marzo, y cuatrocientas en abril. Entregas a tiempo: trescientas setenta y seis en marzo, trescientas noventa y dos en abril. Horas de mensajería: de cuarenta y siete a setenta. Eficacia es qué tanto se logró lo planeado: noventa y cuatro por ciento en marzo, noventa y ocho en abril, con una meta de noventa y cinco. Eficiencia es lo que se logró frente a lo que se gastó: ocho entregas a tiempo por hora en marzo, menos de seis en abril. [firm] Abril fue más eficaz y menos eficiente. El informe usó la palabra equivocada.', 0.9),
    ]],
    ['s5.0', [
      A('¿Qué palabra necesitas? Si hablas de un caso, di conforme o no conforme, y frente a qué requisito. Si hablas del desempeño de un periodo, piensa con qué lo vas a comparar. Con la meta: eficacia. Con horas, dinero o material: eficiencia. Con lo que la gente necesitaba: efectividad, la palabra que agrega la Resolución 1403. Libia llamó a ochenta personas. A todas les había llegado a tiempo, y veinte dijeron que la franja de la mañana les cuesta medio día de trabajo. Y una trampa: en farmacología, eficacia es el efecto de un medicamento. Escríbelo completo.', 0.9),
    ], { pista: 'calida' }],
    ['s6.0', [
      A('Vamos al procedimiento para redactar una no conformidad. Uno: busca el requisito, con su documento y su numeral. Dos: escribe el hecho. Qué pasó, cuántas veces, dónde y cuándo. Sin adjetivos, sin causas y sin nombres de personas. Tres: señala la evidencia, con el código del registro. Cuatro: protege primero. Retén el producto, llama al usuario o corrige la entrega, sin esperar el análisis de causa. Cinco: calcula el indicador del periodo. Y seis: haz la prueba del lector. Si dos personas de áreas distintas entienden cosas diferentes, corrige el texto.', 0.9),
    ]],
    ['resumen', [
      A('Libia volvió a escribir el informe esa noche. Escucha la diferencia:', 0.3),
      libia('En abril fuimos más eficaces: entregamos a tiempo trescientas noventa y dos de cuatrocientas. Fuimos menos eficientes: pasamos de ocho a menos de seis entregas a tiempo por hora. Hubo ocho no conformidades, siete en el mismo barrio.', 0.6),
      A('Nadie puede salir de ahí con órdenes contrarias. Repasa el mapa. Requisito: ¿qué se exige? Conformidad: ¿se cumplió? Proceso: ¿qué entra y qué sale? Eficacia: ¿se logró? Eficiencia: ¿con cuánto? Efectividad: ¿le sirvió a la gente?', 0.5),
      A('Tu tarea: toma el último informe de tu área, y cambia cada palabra vaga por una comparación. Con esto terminas la primera unidad. En la próxima vas a ver qué requisitos pone la ley en Colombia.', 0.6),
    ]],
  ],
];

/** Huella del texto escrito con el que se revisó cada guion. */
const LECTURAS = ['0bb2e069c12bb980', 'cdcca32ec97dd162', 'dd441dcf825160be', '2c5388b6ea162845', '3ee0fc6be7d2c3d7', '32f32c8eccf84106'];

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
