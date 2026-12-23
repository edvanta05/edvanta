/**
 * Clase 10. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1), OMS TRS 981 Anexo 2, Kubota 2025, Yamaguchi 2022 y Tamura 2019.
 * Leído en lo que se cita: Resolución 1160, Anexo 1.
 *
 * Tamura midió la fricción sobre silicona, en gramos-fuerza: blíster común de PVC y PVDC,
 * 524; blando, 323,5; de puntas redondas, 288,7; bisturí, 922,7. El daño lo vio en
 * esófagos de cerdo. No es un ensayo en personas.
 *
 * El laboratorio de Copacabana, Azucena, el hospital, la escala y las cuentas son
 * inventados: 6 confusiones en 3 meses antes, 1 en 3 meses después; 400 tabletas
 * observadas, 22 entregadas con el plástico (5,5 %) y luego 2 de 400 (0,5 %).
 */
import { Q9, KUBOTA, YAMAGUCHI, TAMURA, TRS981, R1160 } from './fuentes.mjs';

export default {
  titulo: 'Control del riesgo: reducción y aceptación',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Riesgos en la Calidad Farmacéutica. Ya sabes encontrar un riesgo y medirlo. Queda lo que todo el mundo espera desde el principio: ¿y ahora qué hacemos? Hoy vas a escoger controles, a preguntarte qué problema nuevo trae cada uno y a decidir quién acepta lo que queda. El protagonista es un cuadrito de plástico que parece inofensivo.' },
  objetivo: 'El objetivo de esta clase es que sepas elegir cómo reducir un riesgo, revisar si el remedio trae un riesgo nuevo y dejar bien hecha la aceptación de lo que queda.',
  gancho: {
    titulo: 'La tijera de la enfermera',
    texto: 'Azucena hace los empaques de un laboratorio de Copacabana, en Antioquia. Hoy visita un hospital cliente y se queda mirando a una enfermera. Con una tijera, ella recorta los blísteres en cuadritos, uno por tableta, y los reparte en vasitos con el nombre de cada paciente. El nombre del medicamento quedó en un cuadrito. El lote, en otro. En cuatro, nada. «Si ustedes los mandaran ya separados y marcados, me salvarían la vida», dice la enfermera. Azucena vuelve feliz: tiene la solución. Todavía no sabe que la solución también se puede tragar.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Tres personas en un servicio farmacéutico revisan y escanean cajas de medicamentos.',
      pie: 'Un control se diseña en una oficina y se prueba en un lugar como este, con prisa y con las manos ocupadas.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/blister-con-tableta-en-el-esofago.webp', ancho: 643, alto: 568,
      alt: 'Vista por dentro del esófago. Un cuadrito de blíster plateado, con la tableta todavía adentro, está atascado entre las paredes rosadas.',
      pie: 'Esto es el esófago de una mujer de 66 años en Japón, visto con una cámara. El cuadrito plateado es un pedazo de blíster con su tableta adentro. Lo sacaron con una pinza y al otro día estaba bien [2]. No todos los casos terminan igual.',
      credito: { fuente: 'Kubota D, Tsuji Y, Hayakawa Y, et al. Clin J Gastroenterol. 2024;18(1):53–6, figura 3', url: 'https://doi.org/10.1007/s12328-024-02060-4', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/blister-cuadrado-blando-y-redondo.webp', ancho: 698, alto: 495,
      alt: 'Cuatro objetos marcados de la A a la D: un pedazo de blíster común, uno de material blando, uno de puntas redondeadas y una hoja de bisturí.',
      pie: 'Lo que comparó un equipo japonés: un blíster común, uno blando, uno de puntas redondas y, para tener una referencia, la hoja de un bisturí. El blando y el redondo rozaron menos y lastimaron menos [5]. Lo probaron en silicona y en esófagos de cerdo, no en personas.',
      credito: { fuente: 'Tamura T, Okamoto H, Suzuki T, et al. PeerJ. 2019;7:e6763, figura 1', url: 'https://doi.org/10.7717/peerj.6763', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Qué gana la enfermera con un blíster ya separado y marcado?',
      respuesta: 'Cada tableta conserva su nombre, su lote y su fecha de vencimiento. Es un beneficio real: baja el riesgo de confundir medicamentos.',
    },
    {
      pregunta: 'Piensa en una solución de tu trabajo que creó otro problema. ¿Alguien lo había anotado antes?',
      respuesta: 'Casi nunca se anota, porque el entusiasmo va adelante. La pregunta «¿qué riesgo nuevo trae esto?» se hace antes de comprar.',
    },
  ],
  objetivos: [
    'Escoger entre distintas maneras de reducir un riesgo y reconocer cuáles son más firmes.',
    'Revisar si una medida introduce un riesgo nuevo o empeora otro.',
    'Explicar qué necesita una aceptación del riesgo para ser una decisión informada.',
    'Comprobar con un dato que el control funciona.',
  ],
  conceptos: [
    { icono: 'ShieldCheck', termino: 'Reducción del riesgo', definicion: 'Lo que se hace para bajar la severidad o la probabilidad del daño. Mejorar la detección también puede ayudar [1].' },
    { icono: 'Hand', termino: 'Aceptación del riesgo', definicion: 'La decisión de aceptar el riesgo que queda. La toma alguien con autoridad y con la información completa.' },
    { icono: 'Layers', termino: 'Riesgo residual', definicion: 'Lo que queda después de poner los controles. Casi nunca es cero, y ICH Q9 lo reconoce [1].' },
    { icono: 'Shuffle', termino: 'Riesgo introducido', definicion: 'El que aparece por culpa de la solución. Obliga a volver a la evaluación y mirar de nuevo [1].' },
    { icono: 'Package', termino: 'Blíster', definicion: 'La lámina de plástico y aluminio con burbujas donde viene cada tableta. Se empuja por un lado y la tableta sale por el otro.' },
  ],
  mapa: {
    centro: 'Controlar un riesgo',
    ramas: [
      { titulo: 'Preguntar', icono: 'Search', nodos: ['¿Está por encima de lo aceptable?', '¿Qué lo baja?', '¿Vale lo que cuesta?', '¿Qué trae de nuevo?'] },
      { titulo: 'Reducir', icono: 'ShieldCheck', nodos: ['Quitar la causa', 'Cambiar el diseño', 'Detectar a tiempo', 'Avisar'] },
      { titulo: 'Volver a evaluar', icono: 'Repeat', nodos: ['El riesgo de antes', 'El riesgo nuevo'] },
      { titulo: 'Aceptar', icono: 'Hand', nodos: ['Quién decide', 'Qué queda', 'Con qué condición'] },
    ],
  },
  secciones: [
    {
      titulo: 'El cuadrito que viaja con la pastilla',
      parrafos: [
        'La idea de Azucena era buena. Un blíster con líneas de puntos, para separar cada tableta con la mano. Y en cada cuadrito, el nombre, el lote y la fecha. Ya nadie tendría que adivinar qué hay en un vasito.',
        'La llevó a la reunión del martes. Todos asintieron, menos el médico asesor. Sacó el celular y mostró una foto: un cuadrito igual al del dibujo, atascado en un esófago.',
        'Era de una mujer japonesa de 66 años que tenía dificultad para tragar. Quien la cuidaba recortaba las tabletas del blíster con tijera. Un día, después del almuerzo, se tragó una con todo y plástico. La radiografía no mostró nada y por poco la mandan a la casa. La encontraron con una tomografía [2].',
        'Ella se recuperó. Otras personas no tienen tanta suerte. A un hombre de 75 años un cuadrito le perforó el intestino [3]. En Japón, un registro nacional sumó 71 casos entre 2013 y 2020, y más de la mitad tenía setenta años o más [2].',
        'Las esquinas de un cuadrito recién cortado son duras y puntudas. El paciente mayor, con seis pastillas en la mano y poca vista, no se da cuenta. Azucena miró su dibujo. **La solución de un riesgo acababa de traer otro.**',
      ],
    },
    {
      titulo: 'Cuatro preguntas antes de comprar nada',
      parrafos: [
        'Controlar es decidir. Se decide qué hacer para bajar el riesgo y qué parte se acepta. ICH Q9 propone cuatro preguntas para ordenar esa conversación [1].',
        'La primera: ¿el riesgo está por encima de lo aceptable? Para las confusiones del hospital, sí. En tres meses hubo seis. La segunda: ¿qué se puede hacer para bajarlo o eliminarlo? Marcar cada tableta.',
        'La tercera es la del equilibrio entre beneficios, riesgos y recursos. No se trata de escoger lo más barato. La OMS lo dice sin rodeos: una medida que ahorra dinero y perjudica al paciente no es aceptable [4].',
        'La cuarta es la que casi se les escapa: **¿aparecen riesgos nuevos por controlar el primero?** Con las cuatro contestadas, el proyecto seguía vivo. Ya no era el mismo dibujo.',
        'También existe la opción de no seguir adelante. La OMS la incluye en su lista, junto con quitar la causa, cambiar la probabilidad o cambiar las consecuencias [4]. Dejar todo como estaba significaba seguir con la tijera, así que la descartaron. Y escribieron por qué.',
        'Cuando aparece un riesgo nuevo, la guía recomienda volver a la evaluación [1]. No es empezar de cero. Es sentarse otra vez con una pregunta distinta: ¿qué tan probable es que alguien se trague esto, y qué le pasaría?',
      ],
    },
    {
      titulo: 'No todos los controles pesan lo mismo',
      parrafos: [
        'El de mercadeo propuso lo primero que se nos ocurre a todos: imprimir un aviso. «No trague el empaque». Es barato y sale mañana. Azucena lo pensó un momento. ¿Quién lo va a leer? La persona que no ve bien. Justo esa.',
        'Hay controles que dependen de que alguien se acuerde. Otros funcionan aunque nadie esté pensando en ellos. **Entre más dependa de la memoria, más débil es.** Un aviso es de los primeros. Cambiar el diseño es de los segundos.',
        'Buscó qué habían hecho en Japón. Allá quitaron una de las dos líneas de puntos: el blíster se parte en tiras, pero no en cuadritos sueltos. ¿Se acabó el problema? No. La gente siguió separando las tabletas con tijera [3].',
        'Otro equipo probó materiales. Un blíster común rozaba bastante, y uno blando o de puntas redondas rozaba mucho menos. En esófagos de cerdo también hicieron menos daño [5]. Es una pista útil y conviene leerla con su límite: un esófago de laboratorio no es una persona tomándose sus pastillas.',
        'Fíjate en que cada idea ataca un lugar distinto. Quitar la línea de puntos baja la **probabilidad** de tener cuadritos sueltos. El material blando baja la **severidad**, si alguien se lo traga. Y sacar la tableta del plástico antes de entregarla corta el camino por completo.',
      ],
    },
    {
      titulo: 'La mezcla que escogieron',
      parrafos: [
        'Quedaron tres medidas. El blíster se parte en tiras de cuatro, nunca de una. Cada burbuja lleva impresos el nombre, el lote y la fecha, así que ni la tijera los borra. Y las puntas de cada tira van redondeadas.',
        'La cuarta medida no era de la planta. Azucena volvió al hospital y se la pidió a la enfermera: que la tira entera viaje en el carrito, con su nombre, y que la tableta salga del plástico delante del paciente. «¿Eso no me quita tiempo?», preguntó ella. Lo midieron. Cinco segundos por tableta, y ya no hay que recortar nada.',
        '¿Por qué no usaron el material blando? Porque nadie había comprobado que protegiera la tableta de la humedad tanto como el actual. Si no la protegía, cambiaban un riesgo de una persona por un riesgo de todas. Quedó anotado para estudiarlo. No todo lo que suena mejor lo es para tu producto.',
        'En Colombia, este cambio no se hace con entusiasmo y un correo. La Resolución 1160 exige un sistema para aprobar los cambios que puedan afectar la calidad [6]. Eso es **obligación**. La evaluación que hizo Azucena, con sus cuatro preguntas, es una **recomendación** de ICH Q9. Y la escala con que puntuaron es una **práctica propia**. Las tres caben en la misma carpeta, cada una con su nombre.',
      ],
    },
    {
      titulo: 'Quién firma lo que queda',
      parrafos: [
        '¿Quedó en cero? No. Habrá una nieta que recorte una tira en la casa. ICH Q9 lo reconoce: ni siquiera las buenas prácticas eliminan el riesgo del todo. En esos casos se puede acordar que se aplicó una buena estrategia y que el riesgo bajó hasta un nivel aceptable. Ese nivel se decide caso por caso [1].',
        'Eso es **aceptar**. Y aceptar tiene una forma correcta. Alguien con autoridad lo decide. Sabe qué queda y a quién le puede pasar. Sabe también qué se intentó y qué se descartó. Y pone una condición, con fecha.',
        'Compáralo con lo que ocurre a diario: el informe dice «riesgo residual bajo», nadie sabe quién lo leyó y la firma es de quien pasó por ahí. Eso no es una aceptación. Es un silencio con sello.',
        'La directora técnica firmó en un párrafo: «Acepto que alguna persona pueda recortar el blíster y tragarse un pedazo. Bajamos la probabilidad con las tiras y la severidad con las puntas redondas. Volveré a mirar esto en seis meses, o antes si llega un solo aviso».',
        'A los tres meses Azucena volvió al hospital a contar. Antes, seis confusiones en un trimestre. Ahora, una. De cada cuatrocientas tabletas observadas, veintidós llegaban antes a la mano del paciente dentro del plástico. Ahora, dos. No es cero. Pero ya se puede mostrar con un dato que los controles funcionan.',
        'La enfermera le devolvió la tijera de recuerdo. Azucena la guarda en su escritorio, al lado del primer dibujo. En la próxima clase veremos cómo se cuenta un riesgo a los demás, y qué pasa cuando una decisión bien aceptada se vuelve vieja de un día para otro.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Cinco ideas para el mismo cuadrito',
      alt: 'Cinco medidas con lo que bajan, su firmeza y el riesgo nuevo que traen: aviso impreso, tiras sin partir, puntas redondas, material blando y sacar la tableta antes de entregarla.',
      columnas: ['Medida', 'Qué baja', '¿Depende de la memoria?', 'Qué puede traer de nuevo'],
      filas: [
        ['Aviso «no trague el empaque»', 'Poco: la probabilidad', 'Sí, del todo', 'Creer que ya está resuelto'],
        ['Tiras que no se parten de a una', 'La probabilidad', 'En parte: queda la tijera', 'Que la gente recorte igual'],
        ['Puntas redondeadas', 'La severidad', 'No', 'Un corte nuevo en la máquina, por validar'],
        ['Material blando', 'La severidad', 'No', 'Que proteja menos de la humedad'],
        ['Sacar la tableta antes de entregarla', 'La probabilidad, casi por completo', 'Sí, pero se puede observar', 'Tocar la tableta sin guantes'],
      ],
      nota: 'La clasificación es nuestra, pensada para este caso. En otro producto, una misma medida puede ser más o menos firme.',
      fuente: 'elaboración propia.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Cuánto roza cada pedazo',
      alt: 'Fricción medida sobre silicona, en gramos-fuerza: puntas redondas 288,7; material blando 323,5; blíster común 524; bisturí 922,7.',
      eje: 'Fricción sobre silicona, en gramos-fuerza',
      barras: [
        { etiqueta: 'Blíster de puntas redondas', valor: 288.7, rotulo: '288,7', tono: 'bien' },
        { etiqueta: 'Blíster de material blando', valor: 323.5, rotulo: '323,5', tono: 'bien' },
        { etiqueta: 'Blíster común', valor: 524, rotulo: '524', tono: 'alerta' },
        { etiqueta: 'Bisturí, como referencia', valor: 922.7, rotulo: '922,7', tono: 'alto' },
      ],
      nota: 'Menos roce hace pensar en menos daño, y así se vio en esófagos de cerdo. No mide qué le pasaría a una persona.',
      fuente: 'datos de Tamura y colaboradores [5].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: '¿Ya se puede aceptar?',
      alt: 'Cuatro preguntas antes de aceptar: si se intentó reducir, si se buscaron riesgos nuevos, si quien firma tiene autoridad e información y si hay fecha para volver a mirar.',
      preguntas: [
        { pregunta: '¿Se intentó reducir primero?', respuestas: [
          { cuando: 'No', hacer: 'Vuelve a buscar medidas. Aceptar no es el atajo.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Se revisó si la medida trae un riesgo nuevo?', respuestas: [
          { cuando: 'No', hacer: 'Regresa a la evaluación con esa pregunta.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Quien firma tiene autoridad y conoce lo que queda?', respuestas: [
          { cuando: 'No', hacer: 'Llévaselo a quien sí la tiene, con el riesgo explicado en una frase.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Hay una fecha y un dato para volver a mirar?', respuestas: [
          { cuando: 'No', hacer: 'Agrégalos. Sin ellos nadie sabrá si funcionó.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Se puede aceptar y dejar escrito.', tono: 'bien' },
        ] },
      ],
      nota: 'Resumen nuestro para usar en una reunión.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'Una aceptación en una frase',
      texto: '«Acepto que pueda pasar esto, a estas personas, porque hicimos aquello. Lo vuelvo a mirar en esta fecha». Si no puedes completar los espacios, todavía no hay nada que firmar.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Para que nadie se corte con las ampollas, compras un abridor de plástico. ¿Qué preguntas antes de repartirlo?',
      opciones: [
        { texto: 'Si el abridor puede soltar pedacitos dentro de la ampolla.', correcta: true, retro: 'Es la cuarta pregunta: qué riesgo nuevo trae. El control protege a quien abre y podría afectar a quien recibe.' },
        { texto: 'Si el abridor viene en los colores de la institución.', correcta: false, retro: 'Puede ayudar a que lo usen, pero no dice si es seguro.' },
        { texto: 'Si otros hospitales de la ciudad ya lo compraron.', correcta: false, retro: 'Es un dato útil para saber cómo les fue. No reemplaza la pregunta sobre lo que puede salir mal.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 1,
      pregunta: 'Dos jarabes se confunden en el estante. ¿Qué control es más firme?',
      opciones: [
        { texto: 'Recordarles a todos en la reunión del lunes que lean bien la etiqueta.', correcta: false, retro: 'Depende de la memoria. Dura lo que dura la reunión.' },
        { texto: 'Pegar un cartel que diga «cuidado, nombres parecidos» al lado de los frascos.', correcta: false, retro: 'Ayuda los primeros días. Después el cartel se vuelve parte de la pared.' },
        { texto: 'Leer el código de barras y que el sistema frene si no es el pedido.', correcta: true, retro: 'Funciona aunque la persona esté cansada. Y también hay que preguntar qué pasa el día que se cae el sistema.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'Un informe dice «riesgo residual: bajo, aceptado» y no trae nada más. ¿Qué le falta?',
      opciones: [
        { texto: 'Un puntaje con decimales que respalde la palabra «bajo».', correcta: false, retro: 'Un decimal da apariencia de precisión. No dice quién decidió ni qué se está aceptando.' },
        { texto: 'Quién lo acepta, qué puede pasar todavía y cuándo se revisa.', correcta: true, retro: 'Con eso, cualquiera que lo lea dentro de un año entiende la decisión y puede discutirla.' },
        { texto: 'La firma de todas las áreas, para repartir la responsabilidad.', correcta: false, retro: 'Muchas firmas pueden esconder que nadie decidió. Hace falta una persona con autoridad y con la información.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'De la medida al plan de acción', texto: 'Este curso trabaja cómo se convierte una decisión en acciones con responsable, fecha y comprobación. Es el paso que sigue a escoger un control.', boton: 'Conocer el curso', ruta: '/curso-de-gestion-de-desviaciones-y-capa' },
    { titulo: 'Un dato que demuestre que funciona', texto: 'Azucena contó tabletas antes y después. En este artículo verás cómo se escoge un indicador y qué hacer con el resultado.', boton: 'Leer sobre indicadores', ruta: '/articulos/indicadores-kpi-calidad' },
  ],
  ejemploResuelto: {
    titulo: 'El polvo que hacía estornudar a la planta',
    enunciado: 'En una planta de cápsulas, el polvo de un antiinflamatorio se escapa y llega al pasillo. Un operario tuvo ronchas. Además, el pasillo comunica con la sala de otro producto, y alguien alérgico podría tomar una tableta con trazas. La valoración dio «no aceptable». Los datos son un ejemplo.',
    pasos: [
      { titulo: 'Poner las ideas en fila', accion: 'Salen cuatro: cambiar el tapabocas, limpiar el pasillo cada hora, mejorar la extracción de aire y mover el producto a una sala con aire separado.', porque: 'Primero se amplía la lista y después se escoge.' },
      { titulo: 'Preguntar cuál es más firme', accion: 'La sala separada quita el camino del polvo. La extracción lo reduce. Limpiar y el tapabocas dependen de las personas.', porque: 'Las dos primeras actúan aunque nadie se acuerde.' },
      { titulo: 'Buscar lo que traen de nuevo', accion: 'Con la extracción más fuerte, las cápsulas vacías se vuelan y la dosis podría variar. Se pide un ensayo de peso.', porque: 'El remedio puede tocar el producto. Se comprueba antes.' },
      { titulo: 'Escoger una mezcla', accion: 'La sala separada estará en ocho meses. Mientras tanto se detiene la otra línea cuando se trabaja el antiinflamatorio.', porque: 'Un riesgo no aceptable no espera ocho meses. Necesita una medida para hoy.' },
      { titulo: 'Aceptar lo que queda', accion: 'La dirección técnica acepta el resto durante esos ocho meses, con muestras del pasillo cada semana. Si aparece una positiva, se para.', porque: 'Tiene dueño, plazo y un dato que puede obligar a cambiar de idea.' },
    ],
    conclusion: 'La medida buena se demora y la rápida no alcanza sola. Un plan de control honesto dice cuál es cada una y qué protege a la gente mientras tanto.',
  },
  practica: {
    titulo: 'La nevera del segundo piso', objetivo: [1, 2, 3],
    enunciado: 'En una farmacia hospitalaria, la nevera de las insulinas quedó abierta dos veces este mes. Alguien propone cuatro cosas: un cartel en la puerta, una alarma que suene a los dos minutos, un brazo que cierre la puerta solo y una planilla para anotar cada apertura. Hay dinero para dos.',
    preguntas: [
      'Ordena las cuatro de la más firme a la más débil y explica por qué.',
      'Escoge dos y di qué riesgo nuevo podría traer cada una.',
      'Escribe la aceptación de lo que queda, en una o dos frases.',
    ],
    pistas: [
      '¿Cuál actúa aunque no haya nadie en la habitación?',
      'Imagina la alarma a las tres de la mañana, por décima vez.',
      'Usa los espacios: qué puede pasar, a quién, qué hicimos y cuándo se mira.',
    ],
    solucion: [
      '**De más firme a más débil:** brazo que cierra, alarma, planilla y cartel. El brazo no necesita a nadie. La alarma necesita que alguien acuda. La planilla y el cartel dependen de la memoria.',
      '**Una buena pareja:** el brazo y la alarma. Si falla el primero, avisa la segunda.',
      '**Riesgos nuevos:** el brazo puede dejar la puerta casi cerrada, con una rendija que nadie ve. La alarma puede sonar tanto que alguien la apague.',
      '**Una aceptación posible:** «Acepto que la puerta pueda quedar abierta unos minutos y que alguna insulina se caliente un poco. Pusimos cierre automático y alarma. Reviso el registro de temperatura el primer lunes de cada mes». La firma quien dirige el servicio.',
      'Si escogiste la planilla, piensa qué mide. Dice cuándo se abrió, no si se cerró.',
    ],
  },
  caso: {
    titulo: 'La firma del viernes', objetivo: [3, 4],
    contexto: 'Trabajas en calidad. Un viernes, el jefe de una línea te trae un informe: cambiaron el sellado de unos sobres y el riesgo de que entre humedad «quedó en bajo». Te pide que firmes la aceptación porque la directora está de viaje. Preguntas cómo comprobaron el cambio. «La máquina quedó como nueva», te dice.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Firmas, porque el informe ya dice que el riesgo quedó en bajo.', correcta: false, retro: 'El informe lo dice y nadie lo mostró. Tampoco es tu decisión si no tienes esa autoridad.' },
      { texto: 'Firmas con una nota que diga «pendiente de comprobar».', correcta: false, retro: 'Aceptar primero y comprobar después invierte el orden. Los sobres saldrían igual.' },
      { texto: 'Rechazas el cambio y pides volver al sellado de antes.', correcta: false, retro: 'Puede que el sellado nuevo sea mejor. Falta saberlo, y para eso hace falta un ensayo.' },
      { texto: 'Pides un ensayo de humedad y se lo llevas a quien puede decidir.', correcta: true, retro: 'Falta un dato y falta la persona. Con los dos, la aceptación tarda unos días y significa algo.' },
    ],
  },
  errores: [
    { error: 'Responder a todo riesgo con un aviso o una capacitación.', correccion: 'Pregunta primero si se puede quitar la causa o cambiar el diseño. El aviso acompaña, no reemplaza.' },
    { error: 'Celebrar la solución sin preguntar qué trae de nuevo.', correccion: 'Haz la cuarta pregunta antes de comprar. Si aparece algo, vuelve a la evaluación.' },
    { error: 'Aceptar un riesgo porque reducirlo cuesta trabajo.', correccion: 'Escribe qué se intentó y por qué se descartó. Si no se intentó nada, no es una aceptación.' },
    { error: 'Dar el control por bueno porque ya está instalado.', correccion: 'Mide antes y después lo mismo, de la misma manera. El número dice si sirvió.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué hace que un control sea más firme que otro?', respuesta: 'Que dependa menos de la memoria. Quitar la causa o cambiar el diseño pesa más que un aviso.' },
    { objetivo: 2, pregunta: '¿Cuáles son las cuatro preguntas del control?', respuesta: 'Si el riesgo está por encima de lo aceptable, qué lo baja, si hay equilibrio entre beneficios, riesgos y recursos, y qué riesgos nuevos aparecen.' },
    { objetivo: 2, pregunta: '¿Qué se hace si la medida trae un riesgo nuevo?', respuesta: 'Se vuelve a la evaluación y se mira ese riesgo como cualquier otro.' },
    { objetivo: 3, pregunta: '¿Qué debe tener una aceptación?', respuesta: 'Alguien con autoridad, lo que puede pasar todavía, a quién, qué se hizo y cuándo se vuelve a mirar.' },
    { objetivo: 4, pregunta: '¿Cómo supo Azucena que los controles funcionaban?', respuesta: 'Contó lo mismo antes y después: las confusiones por trimestre y las tabletas entregadas dentro del plástico.' },
  ],
  resumen: [
    'Controlar es **reducir y aceptar**, en ese orden [1].',
    'Un control es más firme cuando **no depende de que alguien se acuerde**.',
    'Toda solución se revisa con una pregunta: **¿qué riesgo nuevo trae?**',
    'Aceptar es una **decisión informada**, con nombre, razones y fecha. No es un silencio.',
    'Que funciona se demuestra **midiendo lo mismo antes y después**.',
  ],
  referencias: [
    Q9('Secciones 4.4 y 7'),
    KUBOTA,
    YAMAGUCHI,
    TRS981('Numerales 3.4 y 3.5'),
    TAMURA,
    R1160('Anexo 1, numeral 1.2, literal k, y numerales 4.4 y siguientes'),
  ],
  keywords: [
    'control del riesgo', 'reducción del riesgo ICH Q9', 'aceptación del riesgo', 'riesgo residual farmacéutico',
    'riesgo introducido por el control', 'jerarquía de controles', 'blíster dosis unitaria', 'ingestión de blíster',
  ],
};
