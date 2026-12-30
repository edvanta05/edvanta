/**
 * Guion de audio de la unidad 4 de Gestión de Calidad Farmacéutica. Mismo tono
 * que las unidades 1 a 3: Andrea habla de tú, con voz estable y sin
 * exclamaciones; Laura hace a los personajes. Va lámina por lámina.
 *
 * Solo usa datos que ya están en la lectura. Una clase sin guion todavía no
 * aparece en GUIONES.
 */
import { leerExperiencia } from '../../../api/lib/experiencia.js';
import { partesDeClase } from '../../../api/lib/partes-de-clase.js';
import { CLASES } from '../../experiencias/gestion-calidad-texto-4/index.mjs';

export const VOCES = {
  andrea: { nombre: 'Andrea', id: 'qHkrJuifPpn95wK3rm2A', estabilidad: 0.6 },
  personaje: { nombre: 'Laura', id: 'Pl8gaBI339vz0ZMPYu2b', estabilidad: 0.6 },
};

const A = (texto, pausa) => ({ voz: 'andrea', texto, ...(pausa ? { pausa } : {}) });
const voz = (quien) => (texto, pausa) => ({ voz: 'personaje', quien, texto, ...(pausa ? { pausa } : {}) });
const eliana = voz('Eliana');
const produccion = voz('Producción');
const nayibe = voz('Nayibe');
const visitante = voz('La visitante');
const lizeth = voz('Lizeth');
const hilda = voz('Hilda');
const ludivia = voz('Ludivia');
const delcy = voz('Delcy');
const neida = voz('Neida');

/** Por clase, en orden: [id de la parte, líneas, música que entra]. */
const GUIONES = [
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Empezamos la cuarta unidad: gestionar la calidad con procesos y con datos.', 0.8),
      A('Rionegro, Antioquia. Eliana trabaja en planeación de un laboratorio de tabletas, y tiene un cliente molesto: el pedido va diez días tarde. Llama a las áreas, una por una.', 0.4),
      produccion('Nosotros comprimimos en un día, como siempre.', 0.4),
      A('Control de calidad analizó en dos días, dentro de la meta. Empaque, almacén, documentación: todos cumplieron. Eliana mira el calendario y hace una cuenta. Desde el pesaje hasta la liberación pasaron veintiséis días.', 0.4),
      eliana('¿Y dónde estuvo ese lote, si ningún área lo tuvo más de dos?', 1),
    ]],
    ['s1.1', [
      A('La respuesta ya estaba escrita. Eliana tomó el registro del lote y anotó, para cada paso, cuándo entró y cuándo salió. Sumó los días de trabajo: nueve. Los otros diecisiete, el lote estuvo quieto. Las áreas no mintieron. Cada una midió su tramo, y su tramo estaba bien. Pero el lote pasó casi dos terceras partes de su vida entre un área y otra. Y ese espacio no era de nadie.', 0.9),
    ]],
    ['f1', [
      A('Mira dónde esperó. La barra más larga es la del granulado: cinco días en un cuarto, hasta que se desocupara la tableteadora. No es solo un asunto de puntualidad. Un granulado que espera puede ganar o perder humedad, y eso se nota después en la tableta. Si nadie responde por la espera, nadie se pregunta cuánto puede durar.', 0.9),
    ], { pista: 'curiosa' }],
    ['s2.0', [
      A('Afinemos una palabra que usamos para todo. ¿Qué es un proceso? Un conjunto de actividades conectadas que toma unas entradas y entrega un resultado previsto. Una tableteadora no es un proceso: es un recurso. El área de producción tampoco: es un grupo de personas. Haz esta prueba. ¿Qué recibe? ¿Qué entrega? ¿Y quién lo está esperando? Si contestas las tres, tienes un proceso. La última es la que más se olvida.', 0.9),
    ]],
    ['s3.0', [
      A('¿Es obligatorio trabajar así? Depende de dónde estés. A los laboratorios, la Resolución 1160 les exige procesos de fabricación definidos y revisados. A los servicios farmacéuticos, la Resolución 1403 les pide un sistema de calidad basado en procesos, y dice que es obligatorio. ICH Q10 lo recomienda. E ISO 9001 obliga solo a quien decide adoptarla. [firm] Cuando alguien te diga que eso lo exige la norma, pide el nombre de la norma.', 0.9),
    ]],
    ['s4.0', [
      A('Volvamos a la llamada. Si Eliana dice que los lotes se demoran mucho, recibe cinco excusas. Dijo que el granulado esperó cinco días, y la conversación cambió. Eso hace un dato: quita la discusión sobre si hay problema, y abre la de qué hacer.', 0.9),
    ], { pista: 'calida' }],
    ['i2', [
      A('Pero un dato suelto también engaña. Mira estas tabletas: arriba, con defectos; abajo, sin ellos. Si te digo que la mitad de las fotos muestra defectos, ¿el producto es malo? No puedes saberlo. Los autores las reunieron así a propósito, para entrenar un programa, y muchos defectos los hicieron a mano. Antes de creerle a un número, pregunta sobre cuántos, y cómo se escogieron.', 0.9),
    ]],
    ['s5.2', [
      A('Para seguir un lote de principio a fin, usa seis pasos. Uno: escoge un lote ya liberado y su registro. Dos: anota cuándo entró y cuándo salió de cada paso. Tres: separa el trabajo de la espera. Cuatro: busca la espera más larga, y pregunta quién respondía por ese material. Cinco: revisa si se repite. El gerente quería comprar otra tableteadora esa misma tarde. Eliana pidió una semana y revisó diez lotes. En ocho, el motivo era el mismo: tres productos programados el mismo día, con una limpieza completa entre uno y otro. No faltaba una máquina. Y seis: lleva la entrega a quien decide.', 0.9),
    ]],
    ['f4', [
      A('Así quedó la hoja de Eliana. Mira la última columna: ¿quién respondía por la espera? Nadie, seis veces. Nombraron a una persona para el recorrido entero, con autoridad para mover el orden de los lotes y con un número para saber si funcionaba. La hoja está en Excel, debajo de la clase: escribes las fechas, y ella te marca la espera más larga.', 0.9),
    ]],
    ['resumen', [
      A('Quédate con esto: muchos problemas viven entre las áreas, donde nadie mide. En vez de preguntar quién falló, pregunta en qué entrega se perdió.', 0.6),
      A('Tu tarea: toma el registro de un lote y suma cuántos días estuvo quieto. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy abrimos un proceso y miramos sus piezas: qué entra, qué sale, cómo se entrega y quién responde.', 0.8),
      A('Hospital de Cúcuta, turno de la tarde. Nayibe, de enfermería, abre la bolsa que mandó la farmacia para un paciente con neumonía. Espera un frasco de ceftriaxona. Lee la etiqueta una vez. La vuelve a leer.', 0.4),
      nayibe('Aquí dice penicilina benzatínica. Esto va en el músculo. Nunca por la vena.', 0.5),
      A('La bolsa la armó Deiby, un auxiliar cuidadoso, con ocho años en el puesto. Florelia, que dirige el servicio, siente el impulso de pedirle más atención. [thoughtful] Antes, va al estante y mira los dos frascos juntos.', 1),
    ]],
    ['i1', [
      A('Mira los dos frascos de tapa amarilla, a la derecha. Uno es penicilina benzatínica. El otro, ceftriaxona. Intenta saber cuál es cuál, de un vistazo. Eso mismo intentó Deiby. Y tomó el frasco del lugar donde siempre estaba el correcto.', 0.9),
    ]],
    ['f0', [
      A('El error no empezó esa tarde. Empezó tres días antes. Compras cambió de laboratorio, con buen criterio, y sabía que el frasco era distinto. No se lo contó a nadie. Recepción revisó cantidad, lote y vencimiento. Todo coincidía. Almacenamiento lo guardó donde cabía. Cuatro personas hicieron bien su parte, y el frasco equivocado llegó a la cama de un paciente. Lo frenó Nayibe, porque leyó dos veces. El sistema tuvo suerte.', 0.9),
    ], { pista: 'curiosa' }],
    ['s2.1', [
      A('Primera pieza: la entrada. No basta con decir qué llega. Hay que decir en qué condiciones. Medicamentos es una entrada pobre. Medicamentos recibidos, identificados y en su lugar, con aviso si cambió el laboratorio: con eso se puede trabajar, porque permite decir que no. Y ojo: la información también es una entrada, y se daña igual que un producto. En Cúcuta el frasco estaba perfecto. Lo que faltó fue un aviso.', 0.9),
    ]],
    ['s3.1', [
      A('Segunda pieza: la salida. ¿Qué entrega la farmacia? La respuesta rápida es bolsas. La útil es más larga: el medicamento correcto, con la dosis formulada, rotulado y a tiempo. Eso no se inventa en una oficina. Se le pregunta a quien lo recibe. Florelia subió a hablar con Nayibe, y descubrió que le servía recibir los inyectables parecidos en bolsas separadas y con el nombre en grande. Nadie lo había pedido, porque nadie había preguntado.', 0.9),
    ]],
    ['s4.0', [
      A('Tercera pieza: la interacción. Piensa en una carrera de relevos. Los equipos entrenan mucho el momento de pasar el testigo, porque ahí se cae. Con los procesos ocurre igual. Acuerda tres cosas en cada entrega. Qué se avisa. A qué hora. Y cómo se devuelve lo que llega mal. La tercera es la que más enseña. [firm] Si enfermería corrige en silencio, la farmacia cree que todo sale bien.', 0.9),
    ], { pista: 'calida' }],
    ['s5.1', [
      A('Y la cuarta, la más incómoda: el dueño. Cuando Florelia preguntó quién decidía qué hacer con un frasco parecido a otro, hubo silencio. Un comité puede opinar. Responder, responde una persona. ¿Cuál? Hazte esta pregunta: si mañana el proceso falla, ¿puede cambiar algo sin pedir permiso para todo? Si no puede, tiene una carga, no un proceso.', 0.9),
    ]],
    ['s5.3', [
      A('Para acordar una entrega, seis pasos. Uno: dibuja la ruta. Dos: escribe qué llega y en qué condición. Tres: pregúntale a quien recibe. Cuatro: acuerda qué se avisa, a qué hora y cómo se devuelve. Revisa que la hora se pueda cumplir. En un piso pedían las fórmulas a las cuatro, y la ronda médica terminaba a las cuatro y media. Cinco: nombra a una persona dueña. Y seis: mide. De cuarenta pedidos, doce llegaron tarde, y en nueve la fórmula ya venía tarde. Los otros tres eran de la farmacia, y también se atienden.', 0.9),
    ]],
    ['f5', [
      A('Estos son los acuerdos de Cúcuta. Compras avisa el mismo día si cambió el laboratorio o la presentación. Recepción se hace una pregunta nueva: ¿se confunde con otro producto del servicio? Si la respuesta es sí, el frasco no se guarda hasta que Florelia decida dónde y con qué marca. Deiby siguió en su puesto, y propuso guardar los dos frascos en estantes separados. Nadie conocía mejor el problema. En el Excel puedes escribir tus acuerdos y contar una semana de pedidos.', 0.9),
    ]],
    ['resumen', [
      A('Recuerda la regla que sostiene todo: la salida de un proceso es la entrada del siguiente. En esa entrega se pierden las cosas.', 0.6),
      A('Tu tarea: pregúntale a quien recibe tu trabajo qué le complica el turno. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy ponemos los procesos en papel: el mapa de la empresa y la ficha de un proceso.', 0.8),
      A('Un laboratorio de tabletas en Soacha recibe la visita de una empresa que quiere contratarlo. Piden el mapa de procesos. Bibiana, de aseguramiento, abre una lámina muy bonita: gerencia en lo alto, las áreas más abajo, flechas de colores. La visitante señala el centro.', 0.4),
      visitante('Si el granulado sale con mucha humedad, ¿por dónde vuelve?', 0.5),
      A('Bibiana sigue las flechas con el dedo. Ninguna regresa. Eduin, que dirige compresión, cuenta lo que pasa de verdad: él llama por teléfono a granulación. [thoughtful] Eso, tan importante, no estaba en la lámina.', 1),
    ]],
    ['s1.1', [
      A('Aquella lámina tenía un problema de fondo. Era un organigrama: mostraba quién le reporta a quién. Un mapa de procesos muestra otra cosa: por dónde camina el producto, y qué pasa cuando algo sale mal. La Resolución 1160 no te exige un documento llamado mapa, pero sí procesos definidos con claridad. Prueba el tuyo. Señala un producto rechazado y sigue el dibujo. Si no encuentras el regreso, ese mapa cuenta solo los días buenos.', 0.9),
    ]],
    ['f0', [
      A('Lo rehicieron en una mañana, con papelitos en la pared. Primero, los extremos: quien pide y quien recibe, que es el paciente. Segundo, la ruta del producto, de compras a despacho. Incluye lo que haces por contrato, porque contratar no traslada la responsabilidad. Tercero, lo que sostiene esa ruta: mantenimiento, control de calidad, capacitación. Y cuarto, los regresos. Eduin dibujó la flecha de la humedad. Fue la primera vez que esa llamada existió en un papel.', 0.9),
    ], { pista: 'curiosa' }],
    ['f1', [
      A('A media mañana, la pared estaba llena. Había un papelito para cambiar punzones. ¿Eso es un proceso? Usa tres filtros. ¿Entrega un resultado propio? ¿Alguien distinto lo está esperando? ¿Una persona puede responder por él de principio a fin? Compresión pasó los tres. Cambiar punzones no pasó ninguno: es una actividad, y va dentro de la ficha. Si el mapa no cabe en una página que se lea sin lupa, está haciendo el trabajo de otro documento.', 0.9),
    ]],
    ['s4.1', [
      A('Ese otro documento es la caracterización. Escoge el proceso que más problemas te dé y llena su ficha. El objetivo dice para qué existe, y no repite el nombre. Los límites, qué hecho lo abre y cuál lo cierra. Las entradas y las salidas llevan una condición que alguien mide. Después van las actividades y los controles. Una sí la exige la norma colombiana: verificar el despeje de línea, y registrarlo. Y al final, el dueño, con lo que puede decidir.', 0.9),
    ], { pista: 'calida' }],
    ['f3', [
      A('Compara estas frases. Granulado en buen estado: nadie sabe qué significa. Granulado con humedad dentro del límite y resultado escrito: se puede medir. Controlar el peso con frecuencia: ¿cada cuánto? Pesar cada quince minutos y, si se sale, detener y separar. Y responsable, producción. Son cuarenta personas. [firm] Cuando responden cuarenta, no responde nadie.', 0.9),
    ]],
    ['s5.0', [
      A('Una ficha recién escrita describe lo que creemos que pasa. Falta comprobarlo. Bibiana la imprimió, fue a compresión un miércoles y la leyó en voz alta mientras miraba. La ficha decía que el granulado llegaba liberado. En la práctica, llenaban la tolva cuando el resultado ya casi estaba. Eso era un riesgo. También encontró una libreta donde los operarios anotaban qué punzones daban problemas. Eso era oro.', 0.9),
    ]],
    ['s5.2', [
      A('El recorrido completo, en seis pasos. Uno: pon los extremos. Dos: traza la ruta del producto. Tres: dibuja los regresos, con destino y plazo. Cuatro: escoge un proceso y llena su ficha. Cinco: escribe quién decide, y qué puede hacer sin consultar. En Soacha escribieron que puede detener la máquina y rechazar un granulado. Esa línea vale más que todo el diseño gráfico. Y seis: léela en la planta y corrígela. Si cambia un equipo, una condición o un dueño, cambia la ficha, con versión y fecha.', 0.9),
    ]],
    ['f5', [
      A('Aquí está lo que Bibiana encontró ese miércoles. A la izquierda, lo que decía el papel. En el centro, lo que pasaba. A la derecha, qué se hizo. El granulado ahora espera el resultado escrito. La libreta se volvió registro oficial. La llamada por teléfono tiene flecha, plazo y registro. Ninguna de esas diferencias se habría visto desde un escritorio. El Excel trae las tres partes: el mapa, la ficha y la prueba en planta.', 0.9),
    ]],
    ['resumen', [
      A('Dos meses después, la visitante volvió y repitió la pregunta de la humedad. Esta vez, Eduin puso el dedo en una flecha.', 0.6),
      A('Tu tarea: busca en el mapa de tu empresa por dónde vuelve un producto rechazado. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy diseñamos un indicador que diga la verdad.', 0.8),
      A('Neiva. Un operador logístico reparte medicamentos refrigerados por todo el Huila. En la cartelera, en verde, dice: cero excursiones de temperatura en el trimestre. La gerencia pagó un bono por ese resultado. Lizeth entrega su furgón y deja sobre la mesa el aparato que registra la temperatura.', 0.4),
      lizeth('Este casi nunca lo descargamos. Si sale algo raro, perdemos todos el bono.', 0.5),
      A('Rómulo, que dirige la parte técnica, mira la cartelera. Hubo mil doscientos despachos. [thoughtful] ¿De cuántos conoce de verdad la temperatura?', 1),
    ]],
    ['s1.0', [
      A('Pidió los registros y los contó. Setecientos ochenta tenían la temperatura descargada. Los otros cuatrocientos veinte no tenían nada. Si esos viajaron bien, hubo cero excursiones. Si viajaron mal, hubo un treinta y cinco por ciento. El indicador en verde no permitía saberlo. Y hay algo más. La Resolución 1403 pide registros que demuestren las condiciones durante el transporte. Un despacho sin registro ya era un incumplimiento, y nadie lo contaba.', 0.9),
    ]],
    ['s2.2', [
      A('Casi todos empezamos por la fórmula. Empieza por el objetivo: ¿qué decisión tomarías si no se logra? Si ningún resultado cambia lo que haces, no lo midas. Después, piensa en tres clases. Los de estructura miran con qué cuentas: furgones con registrador calibrado. Los de proceso, si se hizo lo que tocaba: despachos con la temperatura descargada. Y los de resultado, qué pasó: cuántos llegaron fuera de rango.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      A('Ahora sí, la fórmula. Son tres decisiones, y se escriben. Primera: qué cuentas. En Neiva, más de diez minutos seguidos por fuera de dos a ocho grados. Esa regla es para contar: cada excursión se evalúa igual, con los datos del fabricante. Segunda: sobre cuántos. Los despachos que sí tienen registro, porque de los otros no se sabe nada. Tercera: qué se deja por fuera, con motivo y cantidad. La prueba final es sencilla. Dos personas, los mismos registros, sin hablarse. Si llegan a números distintos, todavía no tienes un indicador.', 0.9),
    ]],
    ['i2', [
      A('Mira estas dos placas. Recogieron microbios del aire. En la A puedes contar las colonias. En la B crecieron hasta cubrirlo todo. Si tu indicador es el número de colonias, ¿qué anotas en la segunda? Hay que decidirlo antes, y dejarlo escrito. Si no, cada persona inventa su regla el día del problema.', 0.9),
    ]],
    ['s4.1', [
      A('¿Y la meta? ¿No debería ser cero? Como aspiración, sí. Como meta con premio, el cero tiene una trampa. Hay dos maneras de llegar a él. Una es que no ocurran excursiones. La otra es que nadie las cuente. La segunda es mucho más barata. Por eso la meta sale de mirar dónde estás hoy. Y agrega un límite de alerta: quién se entera, en cuánto tiempo y qué se revisa.', 0.9),
    ], { pista: 'calida' }],
    ['s5.0', [
      A('En la ficha van dos nombres, y conviene que sean distintos. Quien mide descarga, calcula y publica. Quien decide mira el resultado y actúa. Separarlos protege a los dos. El primero no carga con la presión. El segundo no puede decir que nadie le avisó. Y ten pocos. Si tu tablero tiene treinta indicadores, pregúntate cuáles cambiaron una decisión este año.', 0.9),
    ]],
    ['s6.3', [
      A('Seis pasos para diseñar el tuyo. Uno: escribe la pregunta y la decisión que permite tomar. Dos: define qué cuentas. Tres: define sobre cuántos, y qué se excluye. Cuatro: pruébalo con dos personas. Cinco: pon la meta y la alerta. Y seis: ponle un compañero. Pregunta si la meta se puede cumplir sin mejorar nada. Si la respuesta es sí, mide también cuánto se miró. Rómulo quitó el bono por el cero y puso otro indicador al lado: el porcentaje de despachos con registro. Uno vigila la temperatura. El otro, que nadie apague la luz.', 0.9),
    ]],
    ['f4', [
      A('Mira los dos trimestres. Las excursiones pasaron de cero a dos y medio por ciento. El gerente preguntó por qué habían empeorado. Pero baja a la fila de cobertura: antes se miraba el sesenta y cinco por ciento, y ahora el noventa y seis. No se puede decir que empeoró. [firm] Habían empezado a ver. Con esos datos, Rómulo encontró dos rutas de mediodía, y las pasó a la madrugada. El Excel calcula la cobertura y no te deja celebrar un cero que nadie miró.', 0.9),
    ]],
    ['resumen', [
      A('Desconfía del indicador que nunca cambia. Puede ser un proceso excelente. También puede ser un registro que nadie llena.', 0.6),
      A('Tu tarea: busca uno así en tu empresa, y pregunta sobre cuántos casos se calcula. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy leemos las métricas de un laboratorio: rechazos, quejas, desviaciones y acciones correctivas.', 0.8),
      A('Un laboratorio de Armenia cierra el año. Danilo, el gerente, tiene la cara larga: pasaron de cuarenta y dos quejas a cincuenta y siete. Hilda, que las coordina, hace una división en el tablero. Como vendieron mucho más, por cada millón de unidades hay menos quejas que antes. Danilo respira. Todos recogen sus cosas. Hilda no se levanta.', 0.4),
      hilda('Falta mirar una cosa. La tableta masticable para niños.', 1),
    ]],
    ['s1.0', [
      A('Antes de seguir, una aclaración. La Resolución 1160 pide investigar las desviaciones importantes. ICH Q10 nombra las quejas, las desviaciones y las acciones correctivas entre lo que conviene medir. Ninguno de los dos fija un valor bueno. No busques ahí el número mágico: no está. Una cifra es una señal para mirar de cerca, no una sentencia.', 0.9),
    ]],
    ['s2.1', [
      A('Empecemos por los rechazos. Tres lotes de ciento veinte: dos y medio por ciento. ¿Es mucho? Todavía no se puede saber. Pregunta qué se cuenta, un rechazo total o parcial. Pregunta cuándo, porque un lote de diciembre rechazado en enero necesita una regla. Y pregunta dónde están. Tres en productos distintos pueden ser mala suerte. Tres del mismo producto son un mensaje. [firm] Y nunca premies a nadie por rechazar menos. Rechazar un lote malo es el sistema funcionando.', 0.9),
    ], { pista: 'curiosa' }],
    ['f0', [
      A('Ahora, las quejas. Mira las dos primeras barras: el total baja, de catorce a doce por millón. Ahí se levantó todo el mundo. Baja a la cuarta. La tableta masticable pasó de seis a veinte. Más del triple. Un promedio mezcla productos muy distintos, y los que van bien tapan al que va mal. Hilda leyó las once quejas. Nueve decían casi lo mismo: la tableta llegó partida. Un niño que recibe un pedazo recibe menos dosis.', 0.9),
    ]],
    ['i2', [
      A('Antes de contar una queja, entiéndela. Unas hablan del producto: una tableta rota, un color raro. Otras, de cómo se presenta. Mira estas dos cajas casi iguales. En un hospital alemán, el cambio de una por otra llevó a dar menos dosis de la formulada. El medicamento estaba perfecto. Y hay una tercera pregunta, la más incómoda: ¿es tuyo? Puede ser una falsificación, y la norma colombiana pide mirarlo.', 0.9),
    ]],
    ['s5.3', [
      A('¿De dónde venían las tabletas partidas? A mitad de año habían cambiado el blíster por uno más delgado. Ese cambio se cerró a tiempo, sin pendientes. Nadie volvió a preguntar si las tabletas llegaban enteras. El papel estaba cerrado. El problema, abierto. Por eso, con las acciones correctivas hay dos preguntas. ¿Se cerró a tiempo? Esa la contesta un sistema. ¿Funcionó? Esa hay que ir a mirarla, meses después.', 0.9),
    ], { pista: 'calida' }],
    ['f4', [
      A('Esta es la tabla que Hilda llevó. Todo el portafolio: baja. La tableta masticable: más del triple, investigar ya. Los demás: bajaron más de lo que parecía. Fíjate en que da el conteo junto con la tasa. Con tres y con once quejas, los números son pequeños, y hay que decirlo. Lo que convence aquí es que casi todas digan lo mismo. En el Excel escribes quejas y unidades, y la hoja te señala el producto que más se movió.', 0.9),
    ]],
    ['s6.1', [
      A('Danilo tuvo una idea. Otro gerente le contó que su planta rechazaba solo el uno por ciento. Es la pregunta natural, y es una trampa. Una planta que hace un inyectable difícil no se compara con una que hace jarabes. Compárate contigo, hace un año, producto por producto. Y cuida lo que premias. Si pagas por tener pocas desviaciones, tendrás pocas desviaciones escritas.', 0.9),
    ]],
    ['s6.3', [
      A('Antes de opinar sobre una métrica, seis pasos. Uno: ponla sobre su total. Dos: fija las reglas, y no las cambies. Tres: separa por producto, por línea y por turno. Cuatro: lee cada caso. Cinco: pregunta si el arreglo sirvió. Y seis: informa con la duda incluida. Aquella tarde el laboratorio volvió al blíster anterior mientras investigaba, revisó los otros lotes y agregó una columna a su informe: producto que más se movió.', 0.9),
    ]],
    ['resumen', [
      A('Compara dos frases. Bajamos a doce por millón. O esta: en general vamos mejor, y tenemos un problema serio en un producto para niños. Con la segunda, una gerencia puede actuar.', 0.6),
      A('Tu tarea: separa por producto el último total que te tranquilizó. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Hoy vemos la revisión por la dirección: qué entra, qué sale y por qué a veces no sirve.', 0.8),
      A('Un laboratorio de cremas en Sincelejo hace su revisión anual. Ludivia, que dirige calidad, lleva ochenta y cuatro láminas para dos horas. En la setenta y uno dice que falta una persona en el laboratorio de análisis y que los lotes salen tarde. Samir, el gerente, ya miró el reloj dos veces. Dice que está muy completo, y felicita al equipo. De regreso en su oficina, Ludivia lee el acta.', 0.4),
      ludivia('Se presentó el informe y la gerencia quedó enterada. Y la del año pasado dice lo mismo.', 1),
    ]],
    ['s1.1', [
      A('¿Quién hace esta reunión? La dirección. ICH Q10 le pide revisar el sistema de calidad. No dice recibir un informe. En Colombia, la Resolución 1160 le pide asegurar recursos suficientes y evaluar la autoinspección. No encontramos ahí una reunión con ese nombre, pero sí las obligaciones que ayuda a cumplir. Calidad prepara, presenta y propone. Si el gerente manda un delegado que no puede decidir, el resultado será otra línea en un acta.', 0.9),
    ]],
    ['s2.0', [
      A('¿Qué se lleva? Primero, lo que casi siempre se olvida: qué pasó con lo que decidimos la vez pasada. Si hubieran empezado por ahí, la persona que falta habría aparecido en el minuto uno. Segundo, cómo va el sistema, con su tendencia y no con la foto de un mes. Tercero, lo que se mueve afuera: una norma nueva, un proveedor que cierra. Y cuarto, lo aprendido de los productos. No las cincuenta gráficas. Lo que aprendiste de ellas.', 0.9),
    ], { pista: 'curiosa' }],
    ['s3.0', [
      A('Muchas empresas hacen esta reunión por ISO 9001, en su apartado nueve punto tres. Aquí hay que ser claros: la norma se compra, y no la hemos leído completa. Lo que ISO sí publica es la base común de sus normas de gestión. La alta dirección revisa el sistema a intervalos planificados, con el estado de las acciones anteriores y los cambios, y sale con decisiones y evidencia escrita. Se parece mucho a Q10, y una misma reunión puede atender las dos. Para los requisitos completos, consulta la norma vigente.', 0.9),
    ]],
    ['s4.1', [
      A('Ochenta y cuatro láminas en dos horas dan menos de minuto y medio por lámina. Nadie decide nada en ese tiempo. Al año siguiente, Ludivia cambió tres cosas. Mandó los datos una semana antes. Abrió con las decisiones que necesitaba. Y llevó una sola hoja por tema, con cuatro frases: qué pasa, qué riesgo trae, qué opciones hay y qué propone. Samir hizo cuatro preguntas. En la lámina setenta y uno nunca había hecho ninguna.', 0.9),
    ], { pista: 'calida' }],
    ['s5.0', [
      A('Lo que sale de ahí son decisiones completas. Mejorar los tiempos de liberación suena bien, y no obliga a nadie. Una decisión contesta cinco preguntas. Qué: contratar un analista. Quién: la gerencia administrativa. Cuándo: antes del treinta de marzo. Con qué: el rubro aprobado ese día. Y cómo sabremos que funcionó: liberar en diez días o menos, medido en julio. [firm] Decir que no también es una decisión, y también se escribe.', 0.9),
    ]],
    ['f5', [
      A('Compara la lámina con la hoja nueva. Antes decía: indicador de liberación, diecisiete días. Ahora dice que pasó de nueve a diecisiete, con los mismos lotes. Dice a quién le duele: dos hospitales se quedaron sin una crema. Dice por qué, da tres opciones y propone una. La información ya estaba. Lo que faltaba era la pregunta. En el Excel tienes la agenda, la hoja y el acta. No da por completa una decisión que no conteste las cinco.', 0.9),
    ]],
    ['f2', [
      A('El ciclo, en seis pasos. Uno: cuatro semanas antes, reúne los datos. Dos: haz una hoja por tema y envíala una semana antes. Tres: abre con lo pendiente. Cuatro: escribe decisiones completas. Cinco: cuéntaselo a la gente, porque la planta casi nunca se entera de lo que se decidió. Y seis: sigue cada mes, y verifica en la fecha acordada. ¿Cada cuánto se hace? La OMS recomienda por lo menos una vez al año.', 0.9),
    ]],
    ['f3', [
      A('Pero hay cosas que no esperan la reunión. Usa estas tres preguntas. ¿Puede dañar a un paciente o terminar en un retiro? Sube hoy. ¿El área puede resolverlo con lo que tiene? Lo resuelve, lo registra y lo resume después. ¿Aguanta hasta la próxima revisión sin crecer? Entonces va a la agenda. Si no aguanta, pide una reunión corta esta semana. Deja escrito quién llama y a quién, antes de necesitarlo.', 0.9),
    ]],
    ['resumen', [
      A('En julio, la liberación iba en diez días. Ludivia abrió la siguiente revisión con esa cifra. El acta tenía dos páginas y siete decisiones.', 0.6),
      A('Tu tarea: busca la última acta de tu empresa y cuenta cuántas decisiones tienen responsable y fecha. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
  [
    ['bienvenida', [
      A('Hola, soy Andrea. Cerramos la unidad con un caso completo: la revisión por la dirección de un laboratorio de Rionegro.', 0.8),
      A('Es enero. Jeison, el gerente general, llega de buen ánimo. Las ventas subieron de seis a ocho millones de unidades, y las quejas bajaron por cada millón. Ya tiene listo un anuncio: en marzo lanzan un producto nuevo. Delcy, de la dirección técnica, le pasa la agenda. En la primera línea no está el lanzamiento.', 0.4),
      delcy('Una acción del año pasado no se hizo.', 0.5),
      A('Jeison sonríe. ¿Una sola? Vamos bien. [thoughtful] Es la que más caro le salió al laboratorio.', 1),
    ]],
    ['s1.1', [
      A('Eran cuatro acciones, y tres se cumplieron. La cuarta decía: llevar un registro de limpieza y uso de los punzones. No tenía responsable ni fecha. Mantenimiento creyó que era de producción. Producción creyó que era de mantenimiento. Los dos tenían razón. Una acción sin dueño es un deseo con número de acta. En cinco minutos, ese repaso mostró una debilidad que ningún indicador medía.', 0.9),
    ]],
    ['f0', [
      A('Ahora, los datos. Las quejas bajaron de catorce a doce por millón. Los lotes rechazados son el mismo dos y medio por ciento. Parece un buen año. Pero mira estas tres parejas. Las desviaciones que se repiten pasaron del veinte al treinta por ciento. Los resultados de laboratorio invalidados, del veintiuno al treinta y cinco. Y las acciones correctivas que funcionaron bajaron del setenta y cinco al sesenta. ¿Qué cuentan si las lees juntas?', 0.9),
    ], { pista: 'curiosa' }],
    ['f1', [
      neida('Vendemos un tercio más, y somos los mismos.', 0.5),
      A('Neida, de producción, lo dijo sin rodeos. Una sola persona investiga las desviaciones y además revisa cada lote. Con menos tiempo, encuentra la causa más a mano, casi siempre error del operario. El arreglo es otra capacitación. Y la falla vuelve, porque la causa seguía ahí. Cada área pensaba que era un mal año propio. En la mesa se vio que era el mismo problema.', 0.9),
    ]],
    ['s4.2', [
      A('Faltaba mirar los ocho rechazos. Cinco eran iguales: tabletas picadas, porque el polvo se pegó al punzón. Edwin, de mantenimiento, revisó los trescientos veinte lotes. En veinticuatro, la compresión arrancó menos de una hora después de limpiar los punzones. De ahí salieron cuatro de los cinco rechazos. En los otros doscientos noventa y seis hubo uno. Suena raro, porque uno espera menos problemas con el metal recién limpio. Pero un estudio de laboratorio vio algo parecido, con dos ingredientes comunes.', 0.9),
    ]],
    ['s4.3', [
      A('Aquí hay que ir despacio. Era otra prensa, y otros polvos. Así que Delcy separó tres columnas. Hecho: cinco lotes rechazados por la misma causa visible. Hipótesis: influye el tiempo entre limpiar y usar. Lo que falta: probarlo con un ensayo. Y dijo algo más. Esos veinticuatro lotes también se parecían en otra cosa: casi todos fueron urgentes. Tal vez la causa sea la prisa. Si tú lo callas, alguien lo preguntará en la mesa.', 0.9),
    ], { pista: 'calida' }],
    ['s5.1', [
      A('Entonces Jeison preguntó por marzo. Lanzar cumple un contrato firmado, pero suma lotes, limpiezas y análisis a la gente que hoy no alcanza a investigar. Mover a junio cuesta tres meses de ventas. Delcy lo dijo así.', 0.4),
      delcy('Si ponemos más carga sobre un sistema que ya está fallando, el próximo problema quizá no lo descubramos nosotros.', 0.5),
      A('Lo descubriría un paciente. Jeison llamó al cliente desde la misma sala. Aceptaron junio. Y quedó en el acta, con su nombre.', 0.9),
    ]],
    ['s6.0', [
      A('La reunión siguió seis pasos. Uno: revisa lo que quedó debiendo. Dos: lee los indicadores juntos. Tres: separa hecho, hipótesis y duda. Cuatro: compara los caminos, con su costo y su riesgo. Cinco: decide y firma, y anota también lo que se rechazó. Alguien propuso un bono por cerrar rápido las desviaciones, y se dijo que no. Un premio al número empuja a mejorar el número. Y seis: vuelve en la fecha.', 0.9),
    ]],
    ['f5', [
      A('En julio volvieron a sentarse. Se fijó un tiempo mínimo entre limpiar y usar, y en los cuarenta lotes siguientes no hubo ninguno con marcas. De diez acciones verificadas, ocho habían funcionado. El tiempo de cierre no bajó: siguió en treinta y ocho días. Delcy lo dijo primero, antes de que se lo preguntaran. Mira también la cuarta fila. El caso no dice qué pasó con las catorce invalidaciones. [firm] Es lo primero que deberías preguntar. El tablero y el seguimiento están en Excel.', 0.9),
    ]],
    ['resumen', [
      A('El producto nuevo salió en junio. Jeison dio su anuncio con una frase que no estaba en el borrador: salió cuando estábamos listos. Así cierras la unidad. Empezaste siguiendo un lote, y terminas llevando los números a la mesa donde se decide.', 0.6),
      A('Tu tarea: lee dos indicadores de tu área juntos, y busca si cuentan el mismo problema. Nos vemos en la próxima unidad.', 0.6),
    ]],
  ],
];

/** Huella del texto escrito con el que se revisó cada guion. */
const LECTURAS = ['50cd673a4ec80b8f', 'ba566fccd26d8abf', 'c3e8c1ea450d39fc', '4dcef7e6a26d4dca', '15ae98cfc076e5c2', '4176e2cfc34920ec', '1bd364261fe08581'];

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
