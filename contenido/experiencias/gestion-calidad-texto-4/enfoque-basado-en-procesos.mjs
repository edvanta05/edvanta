/**
 * Clase 23. Fuentes leídas: Resolución 1403 de 2007, artículo 17; Decreto 780 de
 * 2016, artículos 2.5.3.10.12 y 2.5.3.10.14; ICH Q10 completa; Aceves-Gonzalez 2024
 * (resumen, método y resultados principales). ISO: solo extractos públicos.
 *
 * El caso de Cúcuta, su tabla y sus cifras son inventados. Cálculos rehechos aparte:
 *   ejemplo: 40 pedidos, 28 completos a tiempo (70 %); de los 12 tardíos, 9 llegaron
 *   a la farmacia después de la hora acordada (75 %) y 3 no (25 %).
 *
 * Aceves-Gonzalez 2024 estima probabilidades de error con ocho profesionales de
 * enfermería en un escenario simulado. No midió errores reales, y así se dice.
 */
import { Q10, R1403, D780, ISO_USO, ISO_PROCESOS, ACEVES, WEIR, revista } from './fuentes.mjs';

export default {
  titulo: 'Enfoque basado en procesos: entradas, salidas, interacciones y dueños',
  estiloCitas: 'vancouver',
  duracion: 20,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Hoy vamos a desarmar un proceso como quien desarma un reloj. Tiene cuatro piezas: lo que entra, lo que sale, con quién se conecta y quién responde. Son palabras de reunión, lo sé. Por eso las vamos a buscar en un error como los que pasan un martes cualquiera en un hospital.' },
  objetivo: 'La meta de hoy es que tomes un error de tu servicio y puedas decir en qué entrada nació, por qué puertas pasó sin que nadie lo viera y quién debía tener la autoridad para frenarlo.',
  gancho: {
    titulo: 'El frasco que casi se aplica',
    texto: 'Hospital de Cúcuta, turno de la tarde. Nayibe, de enfermería, abre la bolsa que mandó la farmacia para un paciente con neumonía. Espera un frasco de ceftriaxona. Lee la etiqueta una vez. La vuelve a leer. Dice penicilina benzatínica, que se aplica en el músculo y nunca por la vena [1]. Llama a la farmacia y contesta Florelia, que dirige el servicio. La bolsa la armó Deiby, un auxiliar cuidadoso, con ocho años en el puesto. Florelia siente el impulso de siempre: hablar con Deiby y pedirle más atención. Antes de bajar al depósito, se detiene. Va al estante y mira los dos frascos juntos. Y entiende que el error no empezó esa tarde.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Tres personas de un servicio farmacéutico revisan cajas con un lector de código y una tableta; otra acomoda un estante.',
      pie: 'Recibir, guardar, preparar y entregar. Cuatro momentos, y lo que sale de uno es lo que entra en el otro.',
    },
    revista('ampollas-con-etiquetas-parecidas', 1,
      'Una fila de ampollas de vidrio con letras azules casi iguales y, al lado, dos frascos blancos de tapa amarilla que cuesta distinguir.',
      'Medicamentos inyectables con etiquetas parecidas. A la izquierda, una fila de ampollas con letras azules del mismo estilo. A la derecha, dos frascos de tapa amarilla: uno es penicilina G benzatínica y el otro, ceftriaxona. Intenta saber cuál es cuál de un vistazo. Eso mismo intentó Deiby.'),
    revista('ampollas-con-etiquetas-diferenciadas', 5,
      'Las mismas ampollas y frascos con etiquetas nuevas: cada medicamento lleva su color y su nombre en letras grandes.',
      'Los mismos productos con etiquetas rediseñadas. Ahora cada nombre va grande y con su propio color. En un estudio con ocho profesionales de enfermería de hospitales de Bogotá, la probabilidad estimada de error bajó más de un 40 % con este diseño. Es un cálculo en un escenario simulado, no un conteo de errores en pacientes.'),
  ],
  activacion: [
    { pregunta: '¿De qué depende que tu trabajo salga bien, y no controlas tú?', respuesta: 'Eso que nombraste es una entrada. Si nadie acordó cómo debe llegar, tu proceso trabaja a ciegas.' },
    { pregunta: 'Si mañana cambia algo en tu área que afecta a otra, ¿quién le avisa?', respuesta: 'Si la respuesta es «el que se acuerde», acabas de encontrar una interacción sin dueño.' },
  ],
  objetivos: [
    'Describir una entrada y una salida con las condiciones que deben cumplir.',
    'Seguir un error hacia atrás hasta la entrega donde nació.',
    'Reconocer una interacción que nadie está cuidando.',
    'Escoger al dueño de un proceso por su autoridad, no por su cargo.',
  ],
  conceptos: [
    { icono: 'DoorOpen', termino: 'Entrada', definicion: 'Lo que el proceso necesita para trabajar. Puede ser material, como un frasco, o información, como una fórmula [2].' },
    { icono: 'PackageCheck', termino: 'Salida', definicion: 'El resultado que el proceso entrega. Tiene sentido solo si se acordó con quien lo recibe.' },
    { icono: 'Network', termino: 'Interacción', definicion: 'La conexión entre dos procesos: la salida de uno es la entrada del siguiente.' },
    { icono: 'UserCheck', termino: 'Dueño del proceso', definicion: 'La persona que responde por el resultado completo y tiene autoridad para cambiarlo.' },
    { icono: 'Eye', termino: 'Medicamentos de aspecto parecido', definicion: 'Productos distintos que se confunden por el envase o la etiqueta. Son un riesgo conocido de error [3].' },
  ],
  mapa: {
    centro: 'Las cuatro piezas de un proceso',
    ramas: [
      { titulo: 'Entradas', icono: 'DoorOpen', nodos: ['Material o información', 'Condición escrita', 'Quién la entrega'] },
      { titulo: 'Salidas', icono: 'PackageCheck', nodos: ['Quién la espera', 'Cómo sabe que está bien', 'Cuándo la necesita'] },
      { titulo: 'Interacciones', icono: 'Network', nodos: ['Avisar los cambios', 'Hora acordada', 'Camino de vuelta'] },
      { titulo: 'Dueño', icono: 'UserCheck', nodos: ['Un nombre', 'Autoridad real', 'Responde por el resultado'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un error que empezó tres días antes',
      parrafos: [
        'Acompaña a Florelia por el camino de vuelta. Empieza en la bolsa y retrocede.',
        'En la preparación, Deiby tomó el frasco del lugar donde siempre estaba la ceftriaxona. Ese día había dos productos en ese lugar. ¿Por qué? Porque en almacenamiento guardaron el pedido nuevo donde cabía. ¿Y nadie notó que se parecían? En recepción revisaron cantidad, lote y fecha de vencimiento. Todo coincidía. **Nadie preguntó si el frasco se confundía con otro**, porque la lista de chequeo no lo pedía.',
        'Un paso más atrás está compras. El lunes, el proveedor habitual no tenía ceftriaxona. Compraron la de otro laboratorio, con buen criterio y a buen precio. El frasco nuevo venía con tapa amarilla y letras del mismo tono que la penicilina. Compras lo sabía. **No se lo contó a nadie.**',
        'Cuatro personas hicieron bien su parte. Y el frasco equivocado llegó a la cama de un paciente. Lo frenó Nayibe, que leyó dos veces. El sistema tuvo suerte.',
        'Mirar así se llama enfoque basado en procesos. Y en un servicio farmacéutico colombiano no es opcional. La Resolución 1403 pide que su sistema de calidad funcione de esa manera, con la secuencia y la interacción de los procesos identificadas [4]. El Decreto 780 obliga a todo servicio y establecimiento farmacéutico a tener ese sistema, mantenerlo y mejorarlo [5].',
      ],
    },
    {
      titulo: 'Las entradas: qué exiges antes de empezar',
      parrafos: [
        'Una entrada es lo que tu proceso necesita para arrancar. Hasta aquí, fácil. La parte que se olvida es la segunda: **en qué condiciones debe llegar**.',
        'Comparemos dos formas de escribirla. «Medicamentos» es una entrada pobre. «Medicamentos recibidos, identificados y ubicados en su lugar, con aviso si cambió el laboratorio o la presentación» es una entrada con la que se puede trabajar. La segunda permite decir que no. Y un proceso que no puede rechazar una entrada mala termina arreglándola a la carrera.',
        'La Resolución 1403 empuja en esa dirección. Pide criterios para que cada proceso funcione bien y **puntos de control** donde el riesgo sea más probable o más grave [4]. Una entrada bien descrita es justo eso: un control puesto en la puerta, antes de que el problema siga su camino.',
        'Ojo, que las entradas no son solo cajas. La fórmula médica es una entrada. El inventario también. Y la información se daña igual que un producto: llega tarde, llega incompleta o no llega. En Cúcuta, el frasco estaba perfecto. Lo que faltó fue **un aviso**.',
        'Prueba con tu propio trabajo. Escribe tus entradas y, frente a cada una, contesta dos cosas. ¿Quién me la entrega? ¿Cómo sé que está bien? Donde no puedas contestar, hay un riesgo esperando.',
      ],
    },
    {
      titulo: 'Las salidas: quién las espera',
      parrafos: [
        'Del otro lado está la salida. ¿Qué entrega el proceso de preparación de la farmacia? La respuesta rápida es «bolsas». La respuesta útil es más larga: «el medicamento correcto, con la dosis formulada, rotulado, en el piso antes de la hora de administración».',
        'Esa descripción no se inventa en una oficina. **Se le pregunta a quien la recibe.** Florelia subió a hablar con Nayibe y descubrió algo que no estaba en ningún papel. A enfermería le servía que los inyectables parecidos vinieran en bolsas separadas y con el nombre en grande. Nadie lo había pedido, porque nadie había preguntado.',
        'La Resolución 1403 va por ahí: pide conocer a los usuarios y qué tan satisfechos están [4]. El usuario final es el paciente, claro. Pero en el camino hay otros, y cada uno sabe qué le complica el turno.',
        'Con esto se entiende la regla que sostiene todo el enfoque. **La salida de un proceso es la entrada del siguiente.** Lo que recepción entrega, almacenamiento lo recibe. Si las dos partes no se han puesto de acuerdo en cómo debe llegar, cada una cree que la otra lo está revisando.',
      ],
    },
    {
      titulo: 'Las interacciones: el lugar donde se pierden las cosas',
      parrafos: [
        'Piensa en una carrera de relevos. Los equipos entrenan mucho el momento de pasar el testigo, porque ahí se cae. Con los procesos ocurre igual. Dentro de cada área hay oficio, costumbre y alguien mirando. En la entrega, no siempre.',
        'Hay tres cosas que conviene acordar en cada entrega. La primera, **qué se avisa**: un cambio de proveedor, un equipo dañado, un producto que se agotó. La segunda, **a qué hora**: la fórmula que llega después de las cuatro ya no alcanza la ronda de las seis. La tercera, **cómo se devuelve**: qué hace quien recibe algo mal, a quién llama y dónde queda escrito.',
        'Hagamos el ejercicio con el frasco. ¿Qué se debía avisar? Que la ceftriaxona venía de otro laboratorio. ¿A qué hora? Antes de que llegara a recepción. ¿Y si alguien veía dos frascos casi iguales? Detenerse y llamar a Florelia. Tres frases. Cabían en un mensaje de teléfono.',
        'La tercera es la que más enseña. Si enfermería corrige en silencio lo que llega mal, la farmacia cree que todo sale bien. Una devolución registrada no es una acusación. Es la única forma de que el proceso de atrás se entere.',
        'ICH Q10 trata este tema en la industria. Pide a la dirección que las funciones y la relación entre las áreas estén definidas, y que la información importante llegue a tiempo al nivel que debe decidir [6]. La guía no obliga a tu hospital. La idea le sirve igual.',
      ],
    },
    {
      titulo: 'El dueño: un nombre con autoridad',
      parrafos: [
        'Queda la pieza más incómoda. Cuando Florelia preguntó quién debía decidir qué hacer con un frasco parecido a otro, hubo silencio. Compras dijo que eso era técnico. Recepción dijo que ellos solo revisan documentos. Almacenamiento dijo que guarda lo que le dan.',
        'ISO, en su guía de uso de la norma 9001, propone preguntarlo proceso por proceso: **quién es responsable** [7]. Parece simple. Se complica cuando la respuesta es un área, un comité o «entre todos». Un comité puede opinar. Responder, responde una persona.',
        '¿Y quién debe ser? No tiene que ser quien más sabe, ni quien más trabaja en él. Hazte una pregunta: si mañana el proceso falla, ¿esta persona puede **cambiar algo sin pedir permiso** para todo? Si no puede, tiene una carga, no un proceso.',
        'En Cúcuta lo resolvieron en una tarde. Florelia quedó como dueña de la ruta completa, de la compra a la entrega en el piso. Compras le avisa cuando cambia un laboratorio o una presentación. Recepción agregó una casilla: «¿se confunde con otro producto del servicio?». Si la respuesta es sí, el frasco no se guarda hasta que ella decida dónde y con qué marca.',
        'Deiby siguió en su puesto. Le propuso a Florelia guardar los dos frascos en estantes separados, y así quedó. Era quien mejor conocía el problema. Hasta ese día, nadie le había preguntado.',
        'La próxima clase toma estas cuatro piezas y las pone en un papel: el mapa de la empresa y la caracterización de un proceso, casilla por casilla.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Cuatro puertas que el frasco cruzó',
      alt: 'Compras, recepción, almacenamiento y preparación revisaron algo, pero ninguna revisó si el frasco nuevo se confundía con otro.',
      columnas: ['Proceso', 'Qué revisó', 'Qué no se preguntó'],
      filas: [
        ['Compras', 'Precio, registro sanitario y disponibilidad', '¿Cambia el aspecto? ¿A quién le aviso?'],
        ['Recepción', 'Cantidad, lote, vencimiento', '¿Se parece a otro que ya tenemos?'],
        ['Almacenamiento', 'Que hubiera espacio', '¿Qué tiene al lado?'],
        ['Preparación', 'La fórmula y el lugar del estante', '¿Es el mismo frasco de siempre?'],
        ['Enfermería', '**La etiqueta, dos veces**', 'Aquí se detuvo el error.'],
      ],
      nota: 'La última revisión funcionó porque una persona estaba atenta. Un proceso no puede depender solo de eso.',
      fuente: 'caso construido para la clase.',
    },
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'La salida de uno es la entrada del otro',
      alt: 'Compras entrega pedido y aviso de cambios; recepción, producto verificado; almacenamiento, producto ubicado; preparación, la bolsa correcta.',
      origen: 'Se necesita un medicamento',
      nodos: [
        { icono: 'ClipboardList', titulo: 'Compras', efecto: 'Entrega pedido y aviso', texto: 'Dice si cambió el laboratorio o la presentación.', tono: 'alerta' },
        { icono: 'PackageCheck', titulo: 'Recepción', efecto: 'Entrega producto verificado', texto: 'Revisa documentos, condiciones y aspecto.', tono: 'normal' },
        { icono: 'Warehouse', titulo: 'Almacenamiento', efecto: 'Entrega producto ubicado', texto: 'Separa lo que se puede confundir.', tono: 'normal' },
        { icono: 'Hand', titulo: 'Preparación', efecto: 'Entrega la bolsa correcta', texto: 'Con dosis, rótulo y hora acordados con el piso.', tono: 'bien' },
      ],
      resultado: 'El paciente recibe lo que le formularon, a la hora que era.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'La preparación de medicamentos, descrita por sus piezas',
      alt: 'Cada entrada y cada salida del proceso de preparación lleva una condición, quién la entrega o recibe y qué pasa si no se cumple.',
      columnas: ['Pieza', 'Qué es', 'Condición acordada', 'Si no se cumple'],
      filas: [
        ['Entrada', 'Fórmula médica', 'Completa y antes de las 4 p. m.', 'Se llama al piso y se anota'],
        ['Entrada', 'Medicamento ubicado', 'En su lugar, con marca si se confunde', 'No se usa hasta aclararlo'],
        ['Entrada', 'Aviso de cambios', 'El mismo día de la compra', 'Se reporta a la dueña del proceso'],
        ['Salida', 'Bolsa por paciente', 'Producto, dosis, vía y hora correctos', 'Enfermería la devuelve con registro'],
        ['Salida', 'Lista de pendientes', 'Con motivo y hora estimada', 'El piso llama y se corrige la lista'],
      ],
      nota: 'Las horas y condiciones son de este caso. En tu servicio se acuerdan con quien recibe.',
      fuente: 'ejemplo nuestro, hecho para la clase.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: '¿Esta persona puede ser la dueña del proceso?',
      alt: 'Quien es dueño del proceso debe ser una sola persona, responder por el resultado completo y poder cambiar algo.',
      preguntas: [
        { pregunta: '¿Es una persona, con nombre?', respuestas: [
          { cuando: 'No, es un comité o un área', hacer: 'Que el grupo opine y que una persona responda.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Mira hasta dónde responde.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Responde por el resultado completo o solo por su tramo?', respuestas: [
          { cuando: 'Solo por su tramo', hacer: 'Es responsable de una actividad. Sigue buscando.', tono: 'alerta' },
          { cuando: 'Por el resultado completo', hacer: 'Mira qué puede cambiar.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Puede cambiar el proceso sin pedir permiso para todo?', respuestas: [
          { cuando: 'No', hacer: 'Dale autoridad por escrito o elige a otra persona.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Escribe su nombre en la caracterización y cuéntaselo a los demás.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaboración nuestra. ISO sugiere definir un responsable por proceso [7]; las tres preguntas son nuestras.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Corregir en silencio también es un riesgo',
      texto: 'Si arreglas lo que llega mal y no lo registras, el proceso anterior cree que va bien y el próximo error viene en camino.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Cuál de estas entradas está mejor descrita para el proceso de recepción?',
      opciones: [
        { texto: 'Pedido completo, con factura y registro de temperatura del viaje.', correcta: true, retro: 'Dice qué llega y en qué condiciones. Con eso, quien recibe sabe cuándo aceptar y cuándo no.' },
        { texto: 'Los medicamentos que manda el proveedor cada semana al servicio.', correcta: false, retro: 'Nombra la entrada y no dice cómo debe llegar. Cualquier cosa que venga en la caja la cumpliría.' },
        { texto: 'Productos de buena calidad, enviados por un proveedor confiable.', correcta: false, retro: '«Buena calidad» y «confiable» no se pueden verificar en la puerta. Falta una condición que se pueda revisar.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Enfermería lleva meses reacomodando las bolsas que llegan mezcladas. La farmacia no lo sabe. ¿Qué haces primero?',
      opciones: [
        { texto: 'Felicitar a enfermería, porque el paciente nunca se vio afectado.', correcta: false, retro: 'Se agradece el cuidado, pero la farmacia sigue enviando bolsas mezcladas. El problema continúa escondido.' },
        { texto: 'Acordar cómo se devuelve y se registra una bolsa que llega mal.', correcta: true, retro: 'Con ese camino, la farmacia se entera y puede corregir la causa. Hoy la señal se pierde en el piso.' },
        { texto: 'Pedir a la farmacia que ponga más atención al armar las bolsas.', correcta: false, retro: 'Pedir atención sin saber qué falla no cambia nada. Primero hay que ver cuándo y cómo se mezclan.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Sigue en el servicio farmacéutico', texto: 'Esta lectura muestra cómo medir lo que entrega un servicio farmacéutico, desde sus recursos hasta el resultado en el paciente.', boton: 'Leer sobre indicadores', ruta: '/articulos/indicadores-servicio-farmaceutico' },
    { titulo: 'Ponte a prueba con casos de calidad', texto: 'El examen de calidad farmacéutica trae situaciones como la de Cúcuta, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Las bolsas que llegan tarde',
    enunciado: 'Un piso del hospital se queja de que la farmacia entrega tarde. Florelia revisa 40 pedidos de una semana. 28 llegaron completos y a tiempo; 12, tarde. De esos 12, en 9 la fórmula llegó a la farmacia después de la hora acordada. ¿Dónde está el problema?',
    pasos: [
      { titulo: 'Mide la salida', accion: '28 de 40 pedidos a tiempo: el 70 %. Tarde, 12: el 30 %.', porque: 'La queja es cierta. Empezar por negarla rompe la conversación con el piso.' },
      { titulo: 'Mira la entrada de los que fallaron', accion: '9 de los 12 tardíos, el 75 %, partieron de una fórmula que llegó tarde.', porque: 'Si la entrada llega tarde, la salida casi no tiene opción. Apurar a la farmacia no lo arregla.' },
      { titulo: 'No escondas lo propio', accion: 'Quedan 3 pedidos tardíos con la fórmula a tiempo. Esos sí son de la farmacia.', porque: 'El enfoque por procesos no sirve para pasar la culpa. Sirve para saber qué le toca a cada uno.' },
      { titulo: 'Averigua por qué la entrada llega tarde', accion: 'Preguntas en el piso. La ronda médica termina a las 4 y 30, y la hora acordada es a las 4.', porque: 'El acuerdo era imposible de cumplir. Nadie lo había revisado desde que cambió el horario de la ronda.' },
      { titulo: 'Arregla la interacción', accion: 'Farmacia y piso acuerdan las 5 como hora límite, y la farmacia mueve su última entrega a las 7.', porque: 'La decisión la toman los dos procesos juntos, con la dueña de la ruta en la mesa.' },
    ],
    conclusion: 'Tres de cada cuatro retrasos nacieron en una hora mal acordada. La siguiente medición dirá si el cambio funcionó, y queda pendiente revisar los tres pedidos que sí fallaron en la farmacia.',
  },
  practica: {
    titulo: 'Los pendientes que nadie llama', objetivo: [1, 2, 4],
    enunciado: 'En la droguería de la misma EPS, cuando falta un medicamento se le entrega al paciente un papel de pendiente. El plazo es de dos días. Ventanilla anota el pendiente en un cuaderno. Bodega recibe el producto y lo guarda. Al paciente no lo llama nadie, así que vuelve tres y cuatro veces. Ventanilla dice que bodega no avisa. Bodega dice que no sabe quién espera qué.',
    preguntas: [
      '¿Qué salida de bodega le falta a ventanilla?',
      '¿Cómo describirías esa entrada para que se pueda verificar?',
      '¿A quién propondrías como dueño del proceso de pendientes y qué debería poder decidir?',
    ],
    pistas: [
      'Bodega entrega un producto guardado. Piensa qué información tendría que viajar con él.',
      'Una buena descripción dice qué, cuándo y cómo se sabe que está bien.',
      'Busca a alguien que responda desde que se entrega el papel hasta que el paciente recibe el medicamento.',
    ],
    solucion: [
      '**La salida que falta.** El aviso de que llegó un producto que alguien espera. El medicamento sí llega. La información se queda en bodega.',
      '**La entrada descrita.** «Lista de pendientes recibidos, con nombre del paciente y teléfono, entregada a ventanilla el mismo día del ingreso». Se puede revisar: o está ese día o no está.',
      '**El dueño.** Una persona que responda por todo el recorrido, por ejemplo quien coordina la droguería. Debe poder cambiar el cuaderno por una lista compartida y asignar quién llama, sin depender de dos jefes.',
      'Si propusiste que ventanilla y bodega «se comuniquen mejor», vas bien orientado, pero todavía falta decir qué se comunica, cuándo y quién responde.',
    ],
  },
  caso: {
    titulo: 'El informe que piden para mañana', objetivo: [2, 3],
    contexto: 'El gerente del hospital de Cúcuta se enteró del frasco equivocado. Le pide a Florelia un informe corto con «la causa y la medida tomada». Sugiere escribir que el auxiliar no leyó la etiqueta y que se le hará una capacitación. El informe se archivará en la historia del servicio.',
    pregunta: '¿Qué debería escribir Florelia?',
    opciones: [
      { texto: 'La falta de lectura del auxiliar y la capacitación, porque es lo que ocurrió al final.', correcta: false, retro: 'Describe el último eslabón. El frasco seguirá en el mismo lugar y otra persona podrá confundirse mañana.' },
      { texto: 'El cambio de laboratorio en compras, con un llamado de atención a esa oficina.', correcta: false, retro: 'Compras también cumplió. Cambiar un culpable por otro no crea el aviso que faltaba.' },
      { texto: 'El recorrido del frasco, el aviso que faltó y los cambios en compras, recepción y estante.', correcta: true, retro: 'Muestra dónde nació y por qué nadie lo vio. Y cada cambio cierra una puerta concreta, con responsable.' },
      { texto: 'Que fue un hecho aislado, porque enfermería lo detectó y el paciente no recibió nada.', correcta: false, retro: 'Que no hubiera daño es una oportunidad de aprender sin costo. Llamarlo aislado, sin revisar, la desperdicia.' },
    ],
  },
  errores: [
    { error: 'Escribir entradas como «medicamentos» o «información».', correccion: 'Agrega la condición: completa, a qué hora, con qué documento. Si no se puede verificar, no sirve.' },
    { error: 'Definir la salida sin preguntarle a quien la recibe.', correccion: 'Ve y pregunta. En el caso, enfermería sabía qué necesitaba y nadie se lo había consultado.' },
    { error: 'Nombrar dueño a un comité.', correccion: 'El comité asesora. Responde una persona, con autoridad para cambiar algo.' },
    { error: 'Buscar la causa en la última persona que tocó el producto.', correccion: 'Retrocede entrega por entrega. El error de Cúcuta nació tres días antes, en un cambio sin aviso.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué le falta a la entrada «fórmula médica» para ser útil?', respuesta: 'La condición: que llegue completa y antes de una hora acordada. Así se sabe cuándo aceptarla.' },
    { objetivo: 1, pregunta: '¿La información puede ser una entrada?', respuesta: 'Sí. Un aviso de cambio, una orden o un inventario son entradas, y también pueden llegar tarde o mal.' },
    { objetivo: 2, pregunta: 'Encuentras un error al final. ¿Hacia dónde miras?', respuesta: 'Hacia atrás, entrega por entrega, hasta la primera donde alguien pudo haberlo visto o avisado.' },
    { objetivo: 3, pregunta: '¿Qué tres acuerdos necesita una entrega entre dos procesos?', respuesta: 'Qué se avisa, a qué hora se entrega y cómo se devuelve lo que llega mal.' },
    { objetivo: 4, pregunta: '¿Cuál es la prueba más corta para escoger al dueño de un proceso?', respuesta: 'Preguntar si puede cambiar algo del proceso sin pedir permiso para todo.' },
  ],
  resumen: [
    'Una **entrada** sirve cuando dice qué llega, en qué condiciones y quién la entrega.',
    'Una **salida** se define con quien la recibe, no desde el escritorio.',
    'La salida de un proceso es la entrada del siguiente. **En esa entrega se pierden las cosas.**',
    'El **dueño** es una persona que responde por todo el resultado y puede cambiarlo.',
    'En los servicios farmacéuticos de Colombia, trabajar por procesos es una **obligación**.',
  ],
  referencias: [
    ISO_USO,
    ISO_PROCESOS,
    ACEVES,
    R1403('Artículo 17'),
    D780('Artículos 2.5.3.10.12 y 2.5.3.10.14'),
    Q10('Numerales 2.1 y 2.5'),
    WEIR,
  ],
  keywords: ['entradas y salidas de un proceso', 'dueño del proceso', 'interacción de procesos', 'servicio farmacéutico', 'Resolución 1403 de 2007', 'medicamentos de aspecto parecido', 'enfoque basado en procesos'],
};
