/**
 * Clase 28. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: Decreto 780 de 2016, arts. 2.5.3.10.9 a 2.5.3.10.19 y 2.5.3.10.24; Resolución 1403,
 * manual, Título I caps. II y III y Título II cap. II, numerales 3 a 5; Resolución 444, instrumento,
 * numeral 20.1; Resolución 3100, manual, numeral 11.3.2 (en su texto de 2019: ha tenido cambios).
 * Machado 2015, Cousein 2014, Frazier 2023, Taneja 2023 y Öblom 2019: resumen, figura y leyenda.
 *
 * Machado: los porcentajes son de los errores que sí ocurrieron (4.707) y suman 99,9 por redondeo.
 * Cousein: es un antes y después en una sola unidad de 40 camas, con robot y armario automático.
 *
 * La muestra de veinte dosis y el recorrido «a la inversa» son práctica nuestra, no norma.
 * La clase 5 ya trata recepción y almacenamiento: aquí solo se nombran. El caso es inventado.
 */
import { D780, R1403, R3100, R444, MACHADO, COUSEIN, FRAZIER, TANEJA, OBLOM, revista } from './fuentes.mjs';

export default {
  titulo: 'Auditoría al servicio farmacéutico hospitalario y ambulatorio',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Hola, te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. Hoy vamos a un hospital, y no vamos a empezar por la oficina. Vamos a empezar por una tableta. La seguiremos desde la fórmula hasta la cama, y ella nos irá mostrando qué preguntar en cada puerta. Después haremos lo mismo con quien recoge sus medicamentos y se los lleva a la casa.' },
  objetivo: 'El objetivo de esta clase es que puedas auditar un servicio farmacéutico siguiendo una dosis real, y que sepas qué comprobar en la distribución a los pisos, en las reservas y en la entrega a pacientes ambulatorios.',
  gancho: {
    titulo: 'La tableta que seguía ahí',
    texto: 'Son las siete de la mañana en un hospital de mediana complejidad de Chiquinquirá. Mireya, química farmacéutica, hace la auditoría interna. La acompaña Evaristo, el regente que alista las dosis. En el tercer piso abren el cajón de la cama catorce. Hay una tableta de warfarina, el anticoagulante, en su bolsita marcada. Era la dosis de anoche. Mireya mira el registro de enfermería: «Warfarina, seis de la tarde, administrada». Evaristo se rasca la cabeza. La paciente duerme.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'En una farmacia, un hombre de bata blanca muestra un frasco a tres personas con uniforme azul.',
      pie: 'Una dosis pasa por muchas manos antes de llegar a la cama. Quien la formula, quien la alista y quien la administra ven, cada uno, un pedazo distinto del recorrido.',
    },
    revista('sobre-de-dosis-unitaria-con-rotulo', 3,
      'Sobre de papel blanco con una dosis de warfarina de dos miligramos. En la etiqueta se leen el nombre, la cantidad, el lote y la fecha de vencimiento, en finés.',
      'Una dosis de warfarina de 2 miligramos preparada en la farmacia de un hospital de Finlandia. El rótulo está en finés, pero búscale lo esencial: el nombre arriba, la cantidad, el lote donde dice «Erä» y el vencimiento donde dice «Käyt. viim.». Aunque el sobre se separe del resto, sigue diciendo qué es [7].',
      'Recorte del panel D'),
    revista('preparacion-de-una-suspension-en-farmacia', 3,
      'Cinco fotos de la preparación de un jarabe: la mezcla en un recipiente, el paso a un frasco, la tapa con adaptador, la jeringa para uso oral y la medida de una dosis.',
      'Así se prepara una suspensión a partir de un medicamento que no viene líquido. En las fotos se mezcla, se pasa al frasco, se pone un adaptador y se mide la dosis con una jeringa para la boca. Eso ya es elaborar, y se audita con otras reglas. El medicamento del estudio es clofazimina, no el de nuestro caso [8].'),
    revista('cajon-del-carro-de-paro-antes-y-despues', 4,
      'El cajón de medicamentos de un carro de paro, antes y después de reorganizarlo. A la derecha, los nombres se leen mejor y los más usados quedan a la izquierda.',
      'Es el mismo cajón de un carro de paro pediátrico. A la izquierda, como estaba. A la derecha, después de reorganizarlo con quienes lo usan. La letra A señala los nombres, que ahora se leen de un vistazo. La letra B, los medicamentos más usados, juntos en un lado [9].',
      'Recorte de la franja superior'),
  ],
  activacion: [
    {
      pregunta: 'Encuentras una dosis en el cajón y el registro dice que ya se dio. ¿Qué haces primero?',
      respuesta: 'Avisar a enfermería para que revisen a la paciente. Hay una persona que quizá no recibió su anticoagulante. El hallazgo se escribe después, y con calma.',
    },
    {
      pregunta: '¿Por qué seguir una sola dosis, si el hospital entrega cientos al día?',
      respuesta: 'Porque atraviesa todas las áreas. Donde la dosis se detiene, se pierde o cambia de manos sin registro, hay algo que revisar. Después repites con otras para saber si fue un caso aislado.',
    },
  ],
  objetivos: [
    'Seguir una dosis desde la prescripción hasta el registro de enfermería y señalar dónde se rompe el recorrido.',
    'Comprobar si el servicio tiene la dirección, las áreas y los certificados que corresponden a lo que hace.',
    'Auditar la dosis unitaria, las reservas de piso y el carro de paro con pruebas que se puedan repetir.',
    'Evaluar una entrega ambulatoria por lo que la persona se llevó y por lo que entendió.',
  ],
  conceptos: [
    { icono: 'Route', termino: 'Distribución intrahospitalaria', definicion: 'El camino del medicamento desde la farmacia hasta el paciente hospitalizado, incluida la administración y las devoluciones [1].' },
    { icono: 'Package', termino: 'Dosis unitaria', definicion: 'Sistema que entrega cada dosis lista y marcada, para un paciente y una hora. Los hospitales de segundo y tercer nivel deben implementarlo [2].' },
    { icono: 'Boxes', termino: 'Reserva de piso', definicion: 'Pequeña cantidad de medicamentos que queda en un servicio para urgencias. Responde por ella enfermería, con una lista a la vista [1].' },
    { icono: 'Users', termino: 'Comité de Farmacia y Terapéutica', definicion: 'Grupo permanente que asesora a la institución sobre sus medicamentos. Allí deberían llegar los problemas que cruzan áreas [2].' },
  ],
  mapa: {
    centro: 'Seguir una dosis',
    ramas: [
      { titulo: 'Condiciones', icono: 'Building2', nodos: ['Quién dirige', 'Qué áreas hay', 'Qué certificados'] },
      { titulo: 'Dosis unitaria', icono: 'Package', nodos: ['Rótulo completo', 'Entrega firmada', 'Devolución con motivo'] },
      { titulo: 'Reservas', icono: 'Boxes', nodos: ['Lista y conteo', 'Vencimientos', 'Quién responde'] },
      { titulo: 'Ambulatorio', icono: 'Users', nodos: ['Entrega completa', 'Pendientes', 'Qué entendió'] },
      { titulo: 'Paciente', icono: 'Activity', nodos: ['Primero se avisa', 'Luego se escribe'] },
    ],
  },
  proceso: {
    titulo: 'Cómo seguir una dosis en una hora',
    intro: 'Es una práctica nuestra, no un requisito. Funciona mejor si empiezas por el cajón y devuelves el camino hasta la fórmula.',
    pasos: [
      { titulo: 'Elige una dosis que ya debió darse', detalle: 'Toma una de alto cuidado, como un anticoagulante, una insulina o un opioide.', icono: 'Crosshair', evidencia: 'Cama, medicamento y hora' },
      { titulo: 'Mira qué dice la bolsita', detalle: 'Compárala con la fórmula vigente, letra por letra.', icono: 'Eye', evidencia: 'Rótulo y prescripción' },
      { titulo: 'Busca quién la entregó y quién la recibió', detalle: 'Las dos personas deberían aparecer en el mismo registro.', icono: 'UserCheck', evidencia: 'Entrega firmada al piso' },
      { titulo: 'Comprueba qué pasó con ella', detalle: 'O se administró, o se devolvió. No hay una tercera opción buena.', icono: 'FileSearch', evidencia: 'Registro de enfermería o de devolución' },
      { titulo: 'Repite con otras', detalle: 'Cambia de piso, de turno y de medicamento.', icono: 'RefreshCw', evidencia: 'Lista de dosis seguidas y resultado de cada una' },
    ],
  },
  secciones: [
    {
      titulo: 'Primero, la paciente',
      parrafos: [
        'Mireya no escribió nada todavía. Llamó a la jefe de enfermería y le mostró la bolsita. Media hora después ya sabían que la paciente estaba bien, que nadie recordaba haberle dado la tableta y que el médico iba a pedir un examen de coagulación. Solo entonces abrió el cuaderno.',
        'Ese orden es la primera regla en un hospital. Si lo que encuentras puede afectar a alguien hoy, **avisas y después escribes**.',
        'Ahora sí, la tableta. En ella se cruzan cuatro momentos: alguien la formuló, alguien copió la orden, alguien la alistó y alguien debía administrarla. En un estudio con farmacias de hospitales de Colombia, casi tres de cada cuatro errores nacían al formular o al despachar. Muy pocos, cinco de cada cien, nacían al administrar [3].',
        '¿Entonces la administración preocupa menos? Al contrario. Un error al formular tiene varias personas delante que todavía lo pueden frenar. El de la cama ya no tiene a nadie. En ese mismo estudio, era unas cuarenta y cinco veces más probable que llegara al paciente [3].',
        'Por eso Mireya empieza por el cajón y camina hacia atrás.',
      ],
    },
    {
      titulo: 'Las puertas del servicio',
      parrafos: [
        'De regreso al primer piso, Mireya mira la casa donde vive la tableta. Empieza por una pregunta corta: **¿este servicio puede hacer lo que está haciendo?**',
        'Lo primero es quién dirige. En un hospital de mediana o alta complejidad debe ser un químico farmacéutico. En uno de baja complejidad también puede hacerlo un tecnólogo en regencia de farmacia [2]. Evaristo es tecnólogo y alista las dosis. La dirección, en este hospital, está en manos de otra persona, y así debe ser.',
        'Lo segundo son las áreas. Un servicio de este nivel necesita, por ejemplo, dónde recibir, dónde almacenar, un lugar independiente y seguro para los medicamentos de control especial, y dónde poner lo vencido o devuelto [1]. No basta con el letrero. Pide que te muestren qué hay adentro esta mañana.',
        'Lo tercero suele olvidarse. Si aquí se sacan tabletas del blíster y se vuelven a empacar, si se parten o si se prepara un jarabe, eso ya es elaborar. Hace falta el certificado de buenas prácticas de elaboración, del hospital o de quien le preste ese servicio [2,4]. Mireya pidió el papel y miró dos cosas: la fecha y **qué procesos cubre**. Uno puede estar vigente y no incluir lo que ves sobre la mesa.',
        'La norma de habilitación ha tenido ajustes desde 2019. Antes de cada auditoría, confirma que tienes el texto al día.',
      ],
    },
    {
      titulo: 'De la bolsita al tercer piso',
      parrafos: [
        'Volvamos a la bolsita de la cama catorce. Tenía el nombre del medicamento, la concentración, la vía y el lote. Le faltaba el vencimiento. El manual pide que cada dosis lleve esos datos [1], y se entiende por qué. Cuando una tableta sale de su caja, **el rótulo es lo único que le queda**.',
        'El segundo punto es la entrega. La farmacia no deja las dosis en el piso y se va. Las entrega a la jefe de enfermería, que las verifica [1]. El instrumento que usa el INVIMA para certificar estos procesos le da a esa verificación el nivel más alto: crítico [5]. Mireya pidió la entrega de ayer. Estaba firmada, con hora y con las dos personas.',
        'Entonces la tableta sí había llegado. ¿Y después?',
        'Aquí apareció el tercer punto, que casi nadie audita: **las devoluciones**. Una dosis que no se da tiene que volver a la farmacia con su motivo. Evaristo contó, un poco apenado, que cada mañana encuentra tabletas en los cajones. Las recoge y las guarda. No anota de quién eran ni por qué quedaron.',
        'Piensa en lo que se pierde ahí. Cada tableta que vuelve es un aviso: alguien no recibió algo. Pero si nadie lo escribe, el aviso termina en una caja de cartón.',
        'El sistema sirve, y hay con qué decirlo. Un hospital de Francia pasó de tener medicamentos sueltos en el piso a entregar dosis unitarias con equipos automáticos. Los errores al administrar bajaron a menos de la mitad [6]. Fue una sola unidad, y con un robot. La bolsita ayuda si alguien cierra el recorrido.',
      ],
    },
    {
      titulo: 'Lo que espera en el piso',
      parrafos: [
        'En ese mismo pasillo hay medicamentos que no van a nombre de nadie. Son la reserva del piso y el carro de paro. Están ahí para cuando no hay tiempo de bajar.',
        'La norma los permite, con condiciones. Debe haber una **lista visible** con los medicamentos y sus cantidades, los vencimientos al día y una persona responsable, que es de enfermería [1]. La prueba es sencilla: lees la lista, abres el cajón y cuentas.',
        'Mireya contó. La lista pedía diez ampolletas de adrenalina. Había ocho. Dos se usaron el domingo por la noche y nadie las repuso. Era miércoles.',
        '¿Eso es un problema de orden? No. En un paro, los minutos se cuentan con esas ampolletas. Se repusieron en ese momento, con ella delante.',
        'Hay otra prueba que no cuesta nada. Pídele a alguien del turno que encuentre un medicamento del carro mientras miras el reloj. En un hospital pediátrico reorganizaron los cajones con quienes los usan. Encontrar el equipo para poner una vía dentro del hueso pasó de cuarenta y seis segundos a veinticuatro [9]. No es una exigencia. Es una manera de saber si el carro funciona con manos nerviosas.',
      ],
    },
    {
      titulo: 'La ventanilla y el final de la historia',
      parrafos: [
        'Falta la otra mitad del servicio: la gente que se lleva sus medicamentos a la casa. Aquí la tableta no va a un cajón. Va a un bolso, y desde ahí ya no la ves.',
        'Por eso preguntas dos cosas. La primera, **¿se llevó todo?** El manual pide entregar la totalidad de lo formulado cuando la persona se presenta por primera vez [1]. Toma diez entregas de la semana pasada y busca los pendientes. Mira cuándo se prometieron y cuándo se cumplieron. Un pendiente sin fecha es una persona esperando.',
        'La segunda, **¿entendió?** Quien entrega debe explicar cómo guardar el medicamento, cómo medir la dosis y qué señales vigilar. Y si ve un posible error en la fórmula, no despacha: llama a quien la escribió [2]. Quédate cerca de la ventanilla diez minutos, sin interrumpir. Luego, con permiso, pregúntale a alguien cómo va a tomar lo que lleva.',
        'Ese miércoles, Mireya cerró la historia de la cama catorce. El programa de enfermería pintaba de rojo toda dosis sin marcar después de las seis. Para evitarlo, varias personas marcaban a las cinco y media, antes de pasar por las camas. Esa tarde, a la paciente la habían llevado a una ecografía. La marca se quedó puesta y la tableta también.',
        'El examen mostró la sangre menos anticoagulada de lo debido. El médico ajustó el tratamiento y no hubo daño. Mireya no escribió «la enfermera olvidó la dosis». Escribió que el programa **premiaba marcar antes de dar**, y que la farmacia recogía la señal cada mañana sin anotarla. Los dos asuntos llegaron al Comité de Farmacia, que es donde se sientan juntas las dos áreas.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 1,
      titulo: '¿En qué momento nacían los errores?',
      alt: 'Barras con el origen de los errores de medicación en hospitales de Colombia: treinta y siete por ciento al formular, treinta y siete al despachar, veintiuno al transcribir y cinco al administrar.',
      eje: 'De cada 100 errores que ocurrieron',
      barras: [
        { etiqueta: 'Al formular', valor: 37.3, rotulo: '37,3', tono: 'normal' },
        { etiqueta: 'Al despachar', valor: 36.9, rotulo: '36,9', tono: 'normal' },
        { etiqueta: 'Al transcribir', valor: 20.6, rotulo: '20,6', tono: 'normal' },
        { etiqueta: 'Al administrar', valor: 5.1, rotulo: '5,1', tono: 'alto' },
      ],
      nota: 'Son reportes voluntarios de 2008 a 2013. Muestran lo que se contó, no todo lo que pasó. Los de administración tenían muchas más probabilidades de llegar al paciente.',
      fuente: 'Machado y colaboradores, 2015: 4.707 errores en farmacias de hospitales de Colombia [3].',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Seis preguntas para la primera hora',
      alt: 'Tabla con seis preguntas sobre dirección, áreas, certificados, dosis unitaria, reservas y comité, con la prueba que las contesta.',
      columnas: ['Pregunta', 'Prueba que la contesta', 'Señal de alerta'],
      filas: [
        ['¿Quién dirige?', 'Título, contrato y horario', 'La persona firma, pero viene un día al mes'],
        ['¿Hay área para lo devuelto o vencido?', 'Abrirla y ver qué hay', 'El área existe y está vacía desde hace un año'],
        ['¿El certificado cubre lo que hacen?', 'Leer el alcance y mirar la mesa', 'Parten tabletas y el papel no lo incluye'],
        ['¿Cada dosis va marcada?', 'Tomar veinte bolsitas al azar', 'Falta el lote o el vencimiento'],
        ['¿La reserva coincide con su lista?', 'Contar', 'Nadie sabe quién repone'],
        ['¿El Comité decide?', 'Leer las tres últimas actas', 'Las actas solo aprueban compras'],
      ],
      nota: 'Formato nuestro. Las veinte bolsitas son un punto de partida, no un número que exija la norma.',
      fuente: 'Requisitos: Decreto 780 de 2016, Resolución 1403 de 2007 y Resolución 3100 de 2019 [1,2,4].',
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: 'Encontraste una dosis en el cajón, después de su hora',
      alt: 'Flujo de decisión: si la dosis debía haberse dado, primero se avisa a enfermería. Luego se mira si el registro dice administrada y si existe una devolución con motivo.',
      preguntas: [
        { pregunta: '¿La orden seguía vigente a esa hora?', respuestas: [
          { cuando: 'No, la suspendieron', hacer: 'Mira cuánto tardó la farmacia en enterarse y por qué la dosis subió.', tono: 'normal' },
          { cuando: 'Sí', hacer: 'Avisa a enfermería ya. La paciente va primero.', tono: 'alto', sigue: true },
        ] },
        { pregunta: '¿Qué dice el registro de enfermería?', respuestas: [
          { cuando: 'No administrada, con su motivo', hacer: 'Comprueba que la dosis vuelva a la farmacia con ese mismo motivo.', tono: 'bien' },
          { cuando: 'Administrada', hacer: 'Hay una contradicción. Averigua cuándo y por qué se marcó, sin suponer mala intención.', tono: 'alto' },
          { cuando: 'Nada', hacer: 'Busca en otras camas de ese turno. Puede ser el paso y no la persona.', tono: 'alerta' },
        ] },
      ],
      fuente: 'Propuesta nuestra, a partir de la distribución y las devoluciones del manual [1].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Si puede afectar a alguien hoy, se corrige hoy',
      texto: 'Ampolletas que faltan en el carro de paro, una dosis que no se dio o un vencido listo para usar no esperan al informe. Avisa, comprueba que se resolvió y luego escribe el hallazgo con la hora en que avisaste.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una clínica de mediana complejidad parte tabletas y las reempaca. Te muestra un certificado de elaboración vigente que solo menciona nutrición parenteral. ¿Qué concluyes?',
      opciones: [
        { texto: 'Que está en regla, porque el certificado sigue vigente y lo expidió el INVIMA.', correcta: false, retro: 'La fecha es la mitad de la pregunta. La otra es qué procesos cubre, y el reempaque no está ahí.' },
        { texto: 'Que el reempaque no está cubierto y es un hallazgo.', correcta: true, retro: 'Sí. El papel es bueno para otra cosa. Mientras lo resuelven, deberían usar a alguien que tenga certificado ese proceso.' },
        { texto: 'Que partir tabletas no se considera elaboración, así que no necesita certificado.', correcta: false, retro: 'Ajustar una dosis y volver a empacar están entre los procesos que se certifican.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Auditas la reserva de un piso. ¿Cuál de estas pruebas te dice más?',
      opciones: [
        { texto: 'Comprobar que la lista tenga fecha, firma y el logo del hospital.', correcta: false, retro: 'Eso dice que la lista existe. No dice si lo que hay en el cajón se le parece.' },
        { texto: 'Preguntarle a la jefe si la reserva se revisa todos los días.', correcta: false, retro: 'Su respuesta orienta, pero hay que verla en algo: un conteo, un registro, un cajón.' },
        { texto: 'Contar tres medicamentos y compararlos con la lista y su último consumo.', correcta: true, retro: 'Correcto. Es rápido, se puede repetir y muestra si alguien repone lo que se gasta.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa por qué esa tableta importaba', texto: 'Mira en el vademécum para qué se usa la warfarina, con qué interactúa y qué se vigila en quien la toma.', boton: 'Consultar la warfarina', ruta: '/vademecum/warfarina' },
    { titulo: 'Ponte del lado de la ventanilla', texto: 'Resuelve el examen de atención farmacéutica y piensa qué verías tú si auditaras cada respuesta.', boton: 'Resolver el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Veinte dosis y tres preguntas',
    enunciado: 'Con lo de la cama catorce, Mireya sigue veinte dosis más de esa semana, de dos pisos y tres turnos. Dieciséis hacen el recorrido completo. Dos no tienen vencimiento en el rótulo. Una volvió a la farmacia sin motivo anotado. Otra figura administrada media hora antes de que el piso la recibiera. Son números de este ejemplo.',
    pasos: [
      { titulo: 'Comprobar que la cuenta cierra', accion: 'Dieciséis, más dos, más una, más otra, son veinte. Ninguna quedó sin clasificar.', porque: 'Una dosis sin resultado es un hueco en tu propia auditoría.' },
      { titulo: 'Separar lo distinto', accion: 'No escribe «cuatro fallas de dosis unitaria». Escribe tres hechos: rótulo sin vencimiento, devolución sin motivo y registro anticipado.', porque: 'Cada uno tiene una causa y un responsable diferentes.' },
      { titulo: 'Preguntar si es la persona o el paso', accion: 'El registro anticipado ya había aparecido en la cama catorce, en otro piso y con otra persona. Busca qué tienen en común: el aviso rojo de las seis.', porque: 'Dos personas distintas con la misma falla casi siempre señalan el sistema.' },
      { titulo: 'Escribir el requisito al lado', accion: 'Al rótulo le pone el numeral del manual. A la devolución, el suyo. Al registro, el procedimiento de enfermería del hospital.', porque: 'Un hallazgo sin requisito es una opinión [1].' },
    ],
    conclusion: 'Veinte dosis no prueban cómo está todo el hospital. Alcanzan para saber dónde hay que mirar más, y para no culpar a la persona que estaba de turno.',
  },
  practica: {
    titulo: 'Una mañana en la entrega ambulatoria', objetivo: [3, 4],
    enunciado: 'En un hospital revisas diez entregas ambulatorias de la semana pasada. Siete salieron completas. De las tres restantes, una se completó a los dos días, otra tiene un pendiente anotado sin fecha y la tercera dice «completa», pero la persona llama a preguntar por una caja que no le dieron. En la ventanilla, alguien despacha un antibiótico sin explicar cuántos días se toma. También ves una fórmula con una dosis diez veces mayor de la habitual, ya lista para entregar.',
    preguntas: [
      '¿Qué atiendes antes de seguir con la auditoría?',
      '¿Cuál de las tres entregas incompletas te preocupa más, y por qué?',
      '¿Cómo compruebas si lo del antibiótico pasa siempre?',
    ],
    pistas: [
      'Busca lo que puede hacer daño dentro de una hora.',
      'Una es lenta, otra no tiene plazo y otra contradice su propio registro.',
      'Una observación no es una costumbre. ¿Cuántas necesitarías y a qué horas?',
    ],
    solucion: [
      '**La fórmula con la dosis diez veces mayor.** No se entrega. Se llama a quien la escribió. Es una obligación de quien dispensa, y tú avisas en ese momento.',
      '**La que dice «completa» y no lo está.** Las otras dos dejaron un rastro. Esta lo borró, y pone en duda las otras siete. Aun así, a las dos personas que siguen esperando se las llama hoy.',
      '**Observa varias entregas** en horas y con personas distintas, y pregúntales a algunos pacientes cómo lo van a tomar. Si se repite, el hallazgo es del proceso.',
    ],
  },
  caso: {
    titulo: 'El cajón de las tabletas huérfanas', objetivo: 1,
    contexto: 'Evaristo te lleva a la farmacia y te muestra una caja con unas sesenta tabletas recogidas de los cajones en el último mes. No sabe de qué camas eran. Algunas ya no tienen bolsita. «Las guardo para no botar plata», te dice. «Cuando falta una, saco de aquí».',
    pregunta: '¿Qué haces con esa caja?',
    opciones: [
      { texto: 'Pides que la boten hoy mismo, para que nadie la encuentre en la visita.', correcta: false, retro: 'Así desaparece la evidencia y no se arregla nada. Además, un medicamento no se desecha en la caneca.' },
      { texto: 'Pides que la separen e identifiquen, que no se use nada de ahí, y buscas por qué volvieron.', correcta: true, retro: 'Bien. Sin rótulo no se sabe qué son ni cómo se guardaron. Y sesenta en un mes es el dato más valioso que has visto hoy.' },
      { texto: 'La dejas igual, porque muestra que en esa farmacia se cuidan los recursos.', correcta: false, retro: 'La intención es buena. El resultado puede ser que alguien reciba una tableta que nadie sabe qué es.' },
      { texto: 'Pides que marquen solo las que se reconozcan a simple vista y las vuelvan a usar.', correcta: false, retro: 'Reconocer por color y forma es adivinar. Hay tabletas idénticas con dosis distintas.' },
    ],
  },
  errores: [
    { error: 'Auditar el hospital desde la oficina, con carpetas.', correccion: 'Empieza por una dosis en un piso y devuélvete. Las carpetas te servirán para explicar lo que viste.' },
    { error: 'Mirar solo la fecha de un certificado.', correccion: 'Lee qué procesos cubre y compáralo con lo que se hace en la mesa [2,4].' },
    { error: 'Olvidar las devoluciones.', correccion: 'Cada dosis que vuelve cuenta que alguien no la recibió. Pide el registro y el motivo [1].' },
    { error: 'Escribir «la enfermera no cumplió» con un solo caso.', correccion: 'Sigue más dosis, de otros turnos. Si se repite, busca qué empuja a la gente a hacerlo así.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué debe existir para toda dosis que sale de la farmacia?', respuesta: 'Un registro de que se administró, o una devolución con su motivo.' },
    { objetivo: 2, pregunta: '¿Quién puede dirigir un servicio farmacéutico de mediana complejidad?', respuesta: 'Un químico farmacéutico. El tecnólogo en regencia puede dirigir uno de baja complejidad.' },
    { objetivo: 3, pregunta: '¿Qué datos mínimos lleva el rótulo de una dosis unitaria?', respuesta: 'Nombre del medicamento, forma y vía, concentración, lote y vencimiento.' },
    { objetivo: 3, pregunta: '¿Cómo pruebas una reserva de piso en cinco minutos?', respuesta: 'Tomas la lista, abres el cajón y cuentas. Después preguntas quién repone lo que se gasta.' },
    { objetivo: 4, pregunta: '¿Qué dos preguntas te haces frente a una entrega ambulatoria?', respuesta: 'Si la persona se llevó todo lo formulado y si entendió cómo usarlo.' },
  ],
  resumen: [
    'Sigue una **dosis real**, desde el cajón hacia atrás. Ella te lleva a todas las áreas.',
    'Comprueba que el servicio pueda hacer lo que hace: **quién dirige, qué áreas tiene y qué cubre su certificado** [1,2,4].',
    'Toda dosis termina en una **administración o en una devolución con motivo** [1].',
    'En reservas y carro de paro, **cuenta**. En la ventanilla, mira si la persona se llevó todo y si entendió [1,2].',
  ],
  referencias: [
    R1403('Manual: Título I, capítulos II y III; Título II, capítulo II, numerales 3, 4 y 5'),
    D780('Artículos 2.5.3.10.9 a 2.5.3.10.19, 2.5.3.10.24 y 2.5.3.10.25'),
    MACHADO,
    R3100('Manual de inscripción y habilitación, numeral 11.3.2, servicio farmacéutico'),
    R444('Instrumento de verificación, numeral 20.1'),
    COUSEIN,
    OBLOM,
    TANEJA,
    FRAZIER,
  ],
  keywords: [
    'auditoría servicio farmacéutico hospitalario', 'dosis unitaria auditoría', 'carro de paro medicamentos', 'devolución de medicamentos hospital',
    'dispensación ambulatoria', 'errores de medicación Colombia', 'Resolución 1403 de 2007', 'Comité de Farmacia y Terapéutica',
  ],
};
