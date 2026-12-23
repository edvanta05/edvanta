/**
 * Clase 5. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Vigencias comprobadas:
 *   - El Decreto 2200 de 2005 quedó derogado y compilado en el Decreto 780 de 2016
 *     (arts. 2.5.3.10.1 a 2.5.3.10.28); la Resolución 1403 siguió vigente. Lo explica el
 *     concepto jurídico 201611602113111 de 2016 del Ministerio.
 *   - La Resolución 2955 de 2007 modificó tres numerales del manual de la 1403, sobre
 *     establecimientos farmacéuticos, distancia entre droguerías y su infraestructura.
 *
 * Se buscó en el texto completo de la 1403, la 2955 y el capítulo 10 del Decreto 780:
 * ninguna usa «auditoría interna» ni «autoinspección» para el servicio farmacéutico. Lo
 * que exigen es sistema de gestión de la calidad, evaluación, indicadores y corrección.
 * La clase lo dice así y presenta la auditoría interna como la forma de hacerlo.
 *
 * Leído completo: Resolución 1403, arts. 17 a 19 y 22, manual Título I cap. II num. 1.1 y
 * Título II cap. II num. 3; Billah 2017 y Wang 2021.
 * No se citan normas de habilitación de servicios de salud: no se abrió su texto oficial.
 *
 * El caso de Yopal es inventado.
 */
import { D780, R1403, CONCEPTO, R2955, BILLAH, WANG } from './fuentes.mjs';

export default {
  titulo: 'Decreto 780 de 2016 y Resolución 1403 de 2007: criterios para auditar el servicio farmacéutico',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Hoy el Curso de Auditoría de Calidad Farmacéutica sale de la fábrica y entra al hospital. Te damos la bienvenida a la farmacia, donde un medicamento bien hecho puede echarse a perder en un fin de semana. Vamos a caminar desde la puerta de recepción hasta la ventanilla. En cada parada sabrás qué pide la norma, qué evidencia buscar y qué preguntar para que te respondan con hechos.' },
  objetivo: 'El objetivo de esta clase es que audites un servicio farmacéutico con los criterios colombianos vigentes, siguiendo el camino del medicamento y pidiendo en cada parada una evidencia que se pueda comprobar.',
  gancho: {
    titulo: 'Los sábados no hay temperatura',
    texto: 'Reinel es enfermero y trabaja en la oficina de calidad de un hospital de Yopal. Le toca auditar la farmacia. Frente a la nevera de las insulinas cuelga una hoja con la temperatura, anotada dos veces al día, con buena letra. Todo está entre 2 y 8 grados. Reinel pasa el dedo por la hoja y se detiene. Hay unos espacios en blanco. Siempre en los mismos lugares: sábado, domingo, sábado, domingo. «Es que el fin de semana hay menos gente», le explican. Afuera hace 36 grados. La nevera, que se sepa, no descansa.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'En una farmacia, una mujer lee con un escáner la caja de un medicamento mientras otra la revisa y un hombre consulta una tableta. Al fondo, otra persona ordena un estante.',
      pie: 'La recepción es la primera parada. Lo que entra mal aquí sale mal por la ventanilla.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/temperatura-de-neveras-fuera-de-rango.webp', ancho: 755, alto: 285,
      alt: 'Dos gráficas de temperatura contra horas. En la primera, una línea se mantiene por encima de ocho grados. En la segunda, unas líneas pasan de ocho grados y otras bajan de dos.',
      pie: 'Neveras de vacunas que se salieron del rango mientras un registrador anotaba cada cinco minutos, en Bangladesh. A la izquierda, un depósito. A la derecha, centros de salud. Las líneas punteadas son 2 y 8 grados. Todas estas neveras tenían monitor y hoja de registro [5].',
      credito: { fuente: 'Billah MM, Zaman K, Estivariz CF, et al. J Infect Dis. 2017;216(Suppl 1):S114–21, figura 2', url: 'https://doi.org/10.1093/infdis/jiw591', licencia: 'CC BY 3.0', cambios: 'Recorte: neveras con temperatura fuera de rango.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/gabinete-con-varios-medicamentos-juntos.webp', ancho: 800, alto: 430,
      alt: 'Interior de un gabinete con cinco medicamentos distintos en dos entrepaños. Cada uno tiene una etiqueta, marcada con un círculo y un número.',
      pie: 'Cinco medicamentos dentro de un mismo gabinete automático, en un hospital de Taiwán. Cuando la puerta se abre, solo la lectura del nombre evita el error. Los autores relacionaron esta forma de guardar con confusiones de medicamento y de dosis [6].',
      credito: { fuente: 'Wang YC, Tsan CY, Chen MC. JMIR Form Res. 2021;5(9):e24542, figura 1', url: 'https://doi.org/10.2196/24542', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'La hoja de la nevera está en orden de lunes a viernes. ¿Qué sabes y qué no sabes de las insulinas?',
      respuesta: 'Sabes que diez veces por semana alguien vio una temperatura correcta. No sabes qué pasó en las horas del medio ni en los dos días en blanco. Para la insulina, esas horas también cuentan.',
    },
    {
      pregunta: '¿La norma colombiana le pide a una farmacia de hospital que haga auditorías internas?',
      respuesta: 'No con esa palabra. Le pide evaluar, medir y corregir, y eso hay que hacerlo de alguna manera. En la segunda parte de la clase lo verás con sus artículos.',
    },
  ],
  objetivos: [
    'Reconocer qué normas rigen hoy al servicio farmacéutico y cómo se relacionan.',
    'Explicar qué evaluación exige la norma y por qué una auditoría interna ayuda a cumplirla.',
    'Auditar recepción, almacenamiento y dispensación con una evidencia concreta en cada parada.',
    'Decidir si un medicamento devuelto puede volver al inventario.',
  ],
  conceptos: [
    { icono: 'Building2', termino: 'Servicio farmacéutico', definicion: 'El servicio de atención en salud que responde por los medicamentos y dispositivos médicos, desde su selección hasta su uso [1].' },
    { icono: 'BookOpen', termino: 'Decreto 780 de 2016', definicion: 'El decreto único del sector salud. Un capítulo reúne las reglas del servicio farmacéutico: requisitos, procesos, prescripción y dispensación [1].' },
    { icono: 'ClipboardList', termino: 'Resolución 1403 de 2007', definicion: 'Crea el modelo de gestión y trae un manual: las condiciones esenciales y los procedimientos de cada proceso [2].' },
    { icono: 'Thermometer', termino: 'Cadena de frío', definicion: 'Mantener refrigerado lo que debe estarlo, todo el tiempo y también cuando falla la energía [2].' },
  ],
  mapa: {
    centro: 'El camino del medicamento',
    ramas: [
      { titulo: 'Llega', icono: 'Truck', nodos: ['Comparar con el pedido', 'Lote y vencimiento', 'Cómo viajó', 'Acta de recepción'] },
      { titulo: 'Espera', icono: 'Warehouse', nodos: ['Temperatura y humedad', 'Sale primero lo que vence antes', 'Plan para cortes de luz'] },
      { titulo: 'Sale', icono: 'Pill', nodos: ['Fórmula completa', 'Consultar si hay duda', 'Informar a la persona'] },
      { titulo: 'Vuelve', icono: 'RefreshCw', nodos: ['Del paciente: nunca al estante', 'De un piso: solo si se demuestra'] },
      { titulo: 'Se evalúa', icono: 'Target', nodos: ['Indicadores', 'Correcciones', 'Autoridades que inspeccionan'] },
    ],
  },
  secciones: [
    {
      titulo: 'Tres nombres y una sola casa',
      parrafos: [
        'Si preguntas en una farmacia qué norma la rige, oirás tres respuestas: el 2200, el 780 y la 1403. Las tres tienen algo de razón. Conviene ordenarlas antes de escribir un criterio.',
        'El Decreto 2200 de 2005 creó las reglas del servicio farmacéutico. En 2016 el Gobierno juntó los decretos de salud en uno solo, el **Decreto 780**. Desde entonces, el 2200 se lee allí adentro. Citarlo por su número viejo es citar una casa que cambió de dirección [3].',
        'La **Resolución 1403 de 2007** no se perdió en la mudanza. El Ministerio aclaró que siguió vigente, porque su base pasó completa al decreto nuevo [3]. Su manual tiene dos partes. La primera trae las condiciones que hay que tener. La segunda, los procedimientos que hay que seguir [2].',
        'Falta un detalle para quien audita droguerías. Ese mismo año, la Resolución 2955 cambió algunos numerales del manual, sobre las droguerías, su local y la distancia entre ellas [4]. Si revisas una, abre también esa.',
        '¿Por qué tanto cuidado con un número? Porque la persona auditada va a buscarlo. Si abre el decreto que citaste y encuentra que ya no rige, dejará de leer. Un criterio bien escrito lleva norma, artículo y una frase que diga qué pide.',
      ],
    },
    {
      titulo: 'La norma no dice «auditoría», pero la necesita',
      parrafos: [
        'Aquí hay una diferencia con la fábrica. Al fabricante de medicamentos le ordenan hacer autoinspecciones con ese nombre. Al servicio farmacéutico, no. Buscamos la palabra en la 1403 y no está.',
        '¿Entonces es opcional? Mira lo que sí pide. El Decreto 780 obliga a desarrollar, mantener, **revisar y perfeccionar** un sistema de gestión de la calidad [1]. La Resolución 1403 pide identificar los puntos de control de los riesgos, evaluar el servicio con indicadores y corregir los problemas que afecten cualquier proceso [2].',
        'Nadie puede revisar y corregir sin salir a mirar. La auditoría interna es la manera más ordenada de hacerlo. Por eso, cuando escribas el informe, sé honesto con el criterio. «La norma exige auditoría interna» es falso. «La norma exige evaluar el servicio y no hay evidencia de esa evaluación» es exacto, y pesa más.',
        'La resolución también deja una libertad: cada servicio escoge el método que mejor le sirva para resolver sus problemas [2]. Un hospital pequeño no necesita copiar el programa de una planta de inyectables. Necesita uno que pueda cumplir.',
      ],
    },
    {
      titulo: 'Camina en el mismo orden que el medicamento',
      parrafos: [
        'Reinel podría empezar por la carpeta de procedimientos. Prefiere la puerta por donde entran las cajas. Quien sigue el camino del medicamento encuentra los huecos entre un proceso y el siguiente.',
        'Al **recibir**, la norma pide comparar lo que llegó con lo que se pidió. También hay que revisar lote, vencimiento, registro sanitario, empaque y condiciones del transporte. Al final queda un acta [2]. Reinel toma tres actas de la semana y busca esas cajas en el estante. Si el lote del papel no es el de la caja, ahí empieza una conversación.',
        'Al **almacenar**, pide tres cosas visibles. Que haya un registro permanente de temperatura y humedad. Que ninguna caja toque el piso. Y que salga primero lo que está más cerca de vencer [2]. Para la última no pregunta. Mete la mano al fondo del estante y compara la fecha con la de adelante.',
        'Al **dispensar**, la persona de la ventanilla debe comprobar que la fórmula tenga lo necesario y que se entregue justo lo prescrito. Si ve un posible error, no entrega. Llama a quien formuló [1]. Reinel pregunta: «¿Cuándo fue la última vez que llamaron?». Un servicio que nunca llama no es un servicio sin errores.',
        'Al terminar el recorrido, escoge un solo medicamento y hazlo de nuevo, esta vez hacia atrás. Toma una caja entregada hoy y pregunta de qué estante salió, qué día entró, quién la recibió y a qué proveedor se le compró. Si la cadena se rompe en algún punto, ya sabes dónde buscar el lunes.',
      ],
    },
    {
      titulo: 'La nevera también trabaja los domingos',
      parrafos: [
        'Vuelve la hoja con los espacios en blanco. La norma pide que un mecanismo registre la temperatura de lo refrigerado, y un plan de emergencia para cuando falle la energía [2]. No dice «de lunes a viernes».',
        'Lo de Yopal no es raro. En un estudio de vacunas en Bangladesh, los 23 centros de salud visitados anotaban la temperatura dos veces al día. En fines de semana y festivos, lo hacían 6 de cada 10. Además, los investigadores dejaron su propio registrador unas horas dentro de cada nevera. En 5 de las 23, la temperatura pasó de 8 grados por más de una hora [5].',
        'Fíjate en lo que eso enseña. Dos lecturas al día son dos fotos. **La temperatura es una película.** Una nevera puede estar bien a las ocho y a las cuatro, y calentarse al mediodía, cuando se abre veinte veces.',
        'Por eso conviene mirar los momentos difíciles antes que los normales. Un festivo largo. La noche de una tormenta. El día en que llegó el pedido grande y la puerta quedó abierta. Si el registro de esas horas existe y alguien reaccionó, el sistema está vivo.',
        'Reinel no se queda en la hoja. Pregunta qué pasó el último sábado que se fue la luz. Resulta que la planta eléctrica del hospital no alimenta la farmacia. El plan de emergencia existe, está firmado y dice «trasladar a la nevera del laboratorio». Esa nevera la dieron de baja en marzo.',
      ],
    },
    {
      titulo: 'Lo que vuelve y quién más mira',
      parrafos: [
        'En una esquina hay una bolsa con medicamentos que trajo la hija de un paciente. Están cerrados y sin vencer. Da pesar botarlos. Pero la norma es clara: lo que devuelve un paciente no regresa al inventario. Se destruye o se desnaturaliza [2]. La razón es simple. Nadie sabe si pasaron una semana al sol, en un carro.',
        'Distinto es lo que regresa de un piso del hospital. Puede volver al estante si está sin abrir, en su recipiente original y con vida útil suficiente. Además hay que demostrar que se guardó bien, y la dirección del servicio debe evaluarlo [2].',
        'La gente que guarda también cuenta. Si dos nombres parecidos comparten entrepaño, el error está servido, aunque el gabinete sea moderno. Mira la imagen de los cinco medicamentos y piensa en alguien que llega a las tres de la mañana.',
        'La auditoría de Reinel no es la única visita posible. A un servicio farmacéutico lo vigilan la secretaría de salud del territorio, la Superintendencia Nacional de Salud y el INVIMA, cada uno en lo suyo [1]. Cualquiera habría visto los sábados en blanco.',
        '¿Qué pasó en Yopal? La farmacia no contrató a nadie. Compró un registrador que guarda la temperatura cada diez minutos y avisa al celular del turno. Conectaron la nevera a la planta. Y cambiaron la última línea del plan de emergencia, la del laboratorio. Al mes siguiente, la alarma sonó un domingo a las dos de la tarde. Alguien había dejado la puerta mal cerrada. Se corrigió en nueve minutos.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Qué mirar en cada parada',
      alt: 'Tabla con cuatro momentos del servicio farmacéutico: recepción, almacenamiento, dispensación y evaluación, con lo que pide la norma y la evidencia que conviene buscar.',
      columnas: ['Parada', 'Qué pide la norma', 'Evidencia que puedes buscar'],
      filas: [
        ['Recepción', 'Comparar con el pedido, inspeccionar y dejar acta', 'Tres actas recientes y esas mismas cajas en el estante'],
        ['Almacenamiento', 'Registro permanente de temperatura y humedad', 'Un fin de semana, un festivo y la calibración del higrómetro'],
        ['Cadena de frío', 'Mecanismo que registre y plan para cortes de energía', 'El último corte: qué hicieron y a qué hora'],
        ['Dispensación', 'Fórmula completa, consultar dudas y entregar lo prescrito', 'Diez fórmulas ya entregadas y la última llamada a quien formuló'],
        ['Evaluación', 'Indicadores y corrección de los problemas', 'Un indicador que empeoró y lo que cambió después'],
      ],
      nota: 'La última columna es un ejemplo nuestro. La norma dice qué lograr, no cuántas actas mirar.',
      fuente: 'Decreto 780 de 2016 y Resolución 1403 de 2007 [1,2].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'dato', dato: '6 de cada 10',
      titulo: 'Los que también anotaban en fin de semana',
      texto: 'De lunes a viernes, todos los centros de salud del estudio anotaban la temperatura. En fines de semana y festivos, el 61 % [5]. Cuando audites una nevera, pide primero el domingo.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: '¿Este medicamento puede volver al estante?',
      alt: 'Flujo de cuatro preguntas para decidir si un medicamento devuelto regresa al inventario: si lo devuelve un paciente, si está sin abrir, si se demuestra cómo se guardó y si la dirección del servicio lo evaluó.',
      preguntas: [
        { pregunta: '¿Lo devuelve un paciente o su familia?', respuestas: [
          { cuando: 'Sí', hacer: 'No vuelve al inventario. Se separa para destruirlo o desnaturalizarlo.', tono: 'alto' },
          { cuando: 'No, viene de otra área o de otro servicio', hacer: 'Guárdalo aparte mientras se decide.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Está en su recipiente original, sin abrir y en buen estado?', respuestas: [
          { cuando: 'No', hacer: 'No vuelve.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Pregunta dónde estuvo.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Se puede demostrar que se guardó como indica el fabricante?', respuestas: [
          { cuando: 'No, o nadie está seguro', hacer: 'No vuelve. La duda se resuelve a favor del paciente.', tono: 'alto' },
          { cuando: 'Sí, hay registro', hacer: 'Mira cuánta vida útil le queda.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿La vida útil alcanza y la dirección del servicio lo evaluó?', respuestas: [
          { cuando: 'Falta alguna de las dos', hacer: 'Sigue separado hasta que se decida.', tono: 'alerta' },
          { cuando: 'Sí a las dos', hacer: 'Puede volver. Identifícalo y anótalo en los registros.', tono: 'bien' },
        ] },
      ],
      fuente: 'Resolución 1403 de 2007, manual, numeral 3.5 [2].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'En la farmacia no hay ningún registro de auditorías internas ni de otra evaluación. ¿Cuál hallazgo está mejor escrito?',
      opciones: [
        { texto: '«No hay evidencia de que el servicio se evalúe ni de que use indicadores de gestión».', correcta: true, retro: 'Correcto. Se apoya en lo que la norma sí exige, y otra persona puede comprobarlo.' },
        { texto: '«El servicio incumple la obligación de hacer una autoinspección anual».', correcta: false, retro: 'Esa obligación es del fabricante de medicamentos. A la farmacia se le exige evaluar, con otras palabras.' },
        { texto: '«El servicio no se interesa por la calidad y trabaja sin ningún control».', correcta: false, retro: 'Es un juicio sobre las personas. No dice qué faltó ni frente a cuál criterio.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Tienes cinco minutos frente a una nevera. ¿Qué evidencia te dice más?',
      opciones: [
        { texto: 'La temperatura que marca la pantalla en este mismo momento.', correcta: false, retro: 'Vale la pena mirarla, pero es una sola foto. Y todos sabían que venías.' },
        { texto: 'El procedimiento de cadena de frío, con su última firma de aprobación.', correcta: false, retro: 'Dice qué debería pasar. En Yopal estaba firmado y mandaba a una nevera que ya no existe.' },
        { texto: 'El registro del último festivo y lo que hicieron en el último corte de luz.', correcta: true, retro: 'Eso es. Busca el momento más débil del sistema. Si ahí funcionó, probablemente funciona el resto del tiempo.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: '¿Trabajas en una farmacia?', texto: 'Este curso recorre la operación diaria del servicio farmacéutico, de la recepción a la entrega. Es buena compañía para lo que ves hoy.', boton: 'Conocer el curso', ruta: '/curso-de-operacion-segura-del-servicio-farmaceutico' },
    { titulo: 'Comprueba lo aprendido', texto: 'Resuelve el examen de calidad farmacéutica y busca las preguntas de almacenamiento y dispensación.', boton: 'Resolver el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Escribir el hallazgo de la nevera',
    enunciado: 'Reinel tiene la hoja de octubre. Hay 23 días entre semana con dos lecturas y 8 días de fin de semana sin ninguna. Sabe además que hubo un corte de luz un sábado. Quiere escribir un hallazgo que la farmacia pueda usar.',
    pasos: [
      { titulo: 'Poner el criterio', accion: 'Escribe que la norma pide un mecanismo que registre la temperatura de lo refrigerado y un plan de emergencia para cortes de energía.', porque: 'Empezar por el criterio evita que el hallazgo suene a regaño [2].' },
      { titulo: 'Contar, no calificar', accion: 'Anota: «En octubre, 8 de 31 días no tienen registro. Todos son sábados o domingos».', porque: 'Un número con fecha se puede comprobar. «Registro deficiente» es una opinión.' },
      { titulo: 'Unir lo que va junto', accion: 'Agrega que el plan de emergencia envía a una nevera dada de baja en marzo.', porque: 'Las dos fallas se encuentran el mismo sábado: no se sabía la temperatura ni había adónde llevar las insulinas.' },
      { titulo: 'Decir el riesgo y la pregunta abierta', accion: 'Escribe: «No se puede demostrar que las insulinas de ese sábado se mantuvieran refrigeradas. Se deben separar y evaluar».', porque: 'El producto que todavía está en la nevera es lo más urgente. El papel puede esperar una hora.' },
    ],
    conclusion: 'Son cuatro frases y ningún adjetivo. La farmacia supo ese mismo día qué separar, a quién consultar y qué corregir.',
  },
  practica: {
    titulo: 'Diez fórmulas en una mesa', objetivo: [1, 3],
    enunciado: 'Sacas diez fórmulas ya entregadas. En siete está todo. En una, el medicamento aparece solo con su marca comercial. En otra falta la duración del tratamiento. En la última, la dosis de un antibiótico para una niña es diez veces la habitual, y se entregó. Recuerda que la norma pide el nombre genérico, la dosis, la frecuencia y la duración, entre otros datos [1].',
    preguntas: [
      '¿Cuál de las tres atenderías primero y qué harías hoy mismo?',
      '¿Qué obligación de quien dispensa se incumplió en esa?',
      '¿Puedes decir que «el 30 % de las fórmulas del hospital están mal»?',
    ],
    pistas: [
      'Dos fallas son de datos. Una puede estar pasando ahora en una casa.',
      'Piensa en lo que se debe hacer cuando se ve un posible error.',
      'Diez fórmulas escogidas de un montón, ¿representan a todo el mes?',
    ],
    solucion: [
      '**La de la niña.** Hoy mismo se avisa a la dirección del servicio y a quien formuló, para que contacten a la familia. La auditoría se detiene un momento cuando hay alguien en riesgo.',
      'Debía **no entregar y consultar** a quien formuló. Falta saber si nadie lo notó o si lo notaron y no supieron a quién llamar.',
      '**No.** Puedes decir que en 3 de las 10 fórmulas revisadas hubo fallas. Sirve para decidir que hace falta una revisión más grande, no para calificar al hospital.',
    ],
  },
  caso: {
    titulo: 'Seis insulinas de vuelta', objetivo: 4,
    contexto: 'Un mes después, una auxiliar baja de hospitalización con seis frascos de insulina sin abrir. «El paciente se fue de alta y sobraron», dice. Están en su caja, fríos al tacto y vencen en un año. En el piso hay una nevera, pero nadie anota la temperatura. La farmacia tiene pocas insulinas y el pedido llega el lunes.',
    pregunta: '¿Qué corresponde hacer con esos frascos?',
    opciones: [
      { texto: 'Guardarlos en el estante de la nevera y usarlos primero, porque están fríos y sin abrir.', correcta: false, retro: 'Fríos ahora no es fríos siempre. Falta demostrar cómo estuvieron, y eso no se nota con la mano.' },
      { texto: 'Separarlos en frío, averiguar cómo se guardaron y no usarlos si no se puede demostrar.', correcta: true, retro: 'Eso pide la norma. Con lo que se sabe hoy, no hay cómo demostrarlo, así que lo probable es que no vuelvan. Y queda otro hallazgo: la nevera del piso.' },
      { texto: 'Destruirlos de inmediato, porque nada que haya salido de la farmacia puede regresar.', correcta: false, retro: 'Esa regla es para lo que devuelve un paciente. Lo que viene de un piso se evalúa antes de decidir.' },
      { texto: 'Recibirlos con una nota firmada por la auxiliar que asegure que siempre estuvieron en la nevera.', correcta: false, retro: 'Una firma de buena fe no reemplaza un registro. Además carga sobre ella una falla que es del sistema.' },
    ],
  },
  errores: [
    { error: 'Citar el Decreto 2200 de 2005 como criterio.', correccion: 'Su contenido está hoy en el Decreto 780 de 2016. Cita el artículo de allí [3].' },
    { error: 'Pedirle a una farmacia de hospital que cumpla la Resolución 1160.', correccion: 'Esa norma es para fabricantes. Al servicio farmacéutico se le mide con el Decreto 780 y la Resolución 1403 [1,2].' },
    { error: 'Auditar solo en el escritorio.', correccion: 'La mitad de los hallazgos de esta clase estaban al fondo de un estante o en un domingo.' },
    { error: 'Devolver al inventario lo que trae un paciente porque está cerrado.', correccion: 'No se sabe cómo se guardó. Se destruye o se desnaturaliza [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Dónde lees hoy lo que decía el Decreto 2200 de 2005?', respuesta: 'En el Decreto 780 de 2016, en el capítulo del servicio farmacéutico. La Resolución 1403 lo complementa con su manual.' },
    { objetivo: 2, pregunta: '¿Qué exige la norma en lugar de decir «auditoría interna»?', respuesta: 'Un sistema de gestión de la calidad que se revise y mejore, indicadores para evaluar el servicio y corrección de los problemas.' },
    { objetivo: 3, pregunta: '¿Cómo compruebas que sale primero lo que vence antes?', respuesta: 'Comparando la fecha de la caja del fondo con la de adelante, no preguntando si lo hacen.' },
    { objetivo: 3, pregunta: '¿Por qué dos lecturas de temperatura al día pueden no bastar?', respuesta: 'Porque no muestran lo que pasa entre una y otra. Un registrador continuo sí lo muestra.' },
    { objetivo: 4, pregunta: '¿Qué hay que demostrar para que vuelva al estante un medicamento que viene de un piso?', respuesta: 'Que está sin abrir, que se guardó como indica el fabricante, que le queda vida útil suficiente y que la dirección del servicio lo evaluó.' },
  ],
  resumen: [
    'Los criterios vigentes son el **Decreto 780** y la **Resolución 1403**. El Decreto 2200 se lee dentro del primero [3].',
    'La norma no pide «auditoría interna». Pide **evaluar, medir y corregir**, y la auditoría es una buena forma de lograrlo [2].',
    'Sigue el **camino del medicamento** y busca la evidencia en el momento más débil: el festivo, el corte de luz, el fondo del estante.',
    'Lo que devuelve un paciente **no regresa** al inventario [2].',
    'Si encuentras a alguien en riesgo, primero **se actúa** y después se escribe.',
  ],
  referencias: [
    D780('Artículos 2.5.3.10.3, 2.5.3.10.8, 2.5.3.10.12 a 2.5.3.10.16, 2.5.3.10.18 y 2.5.3.10.28'),
    R1403('Artículos 17 a 19; Manual, Título I, capítulo II, numeral 1.1; Título II, capítulo II, numerales 3.2, 3.3, 3.5 y 3.6'),
    CONCEPTO('Páginas 1 a 3'),
    R2955('Artículos 1 a 3'),
    BILLAH,
    WANG,
  ],
  keywords: [
    'auditoría servicio farmacéutico', 'Decreto 780 de 2016 servicio farmacéutico', 'Resolución 1403 de 2007', 'Decreto 2200 de 2005 vigente',
    'cadena de frío farmacia', 'recepción de medicamentos', 'devolución de medicamentos', 'auditoría farmacia hospitalaria',
  ],
};
