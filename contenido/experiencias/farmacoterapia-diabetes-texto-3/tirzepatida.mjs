/**
 * Fuentes: ver fuentes.mjs. En esta clase, completos: Vázquez 2024 (uso práctico),
 * Min 2025 (interacciones), Nuako 2023 (anticoncepción), el análisis posterior de
 * SURPASS-CVOT en JAMA Cardiology, la revisión perioperatoria y el consenso 2026.
 * Solo el resumen: SURPASS-CVOT, SURPASS-2, 5 y 6, SURMOUNT-2 y 5, SUMMIT y el
 * análisis renal de SURPASS-CVOT.
 *
 * SURPASS-CVOT está publicado completo (NEJM). Conclusión: no inferior a dulaglutida
 * en eventos cardiovasculares; la superioridad no se alcanzó (P = 0,09). El consenso
 * 2026 informa que después recibió una aprobación regulatoria para reducir eventos;
 * la clase lo dice como un dato que depende del país.
 *
 * El caso de la ecografía y la endoscopia es con semaglutida, no con tirzepatida: el
 * pie lo dice.
 */
import { surpass2, min, consenso, vazquez, surmount2, surmount5, surpass5, surpass6, surpassCvot, postHocTirz, renalTirz, summit, nuako, perioperatorio } from './fuentes.mjs';

export default {
  titulo: 'Tirzepatida: agonista dual GIP/GLP-1, titulación, seguridad y alertas',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Bienvenida, bienvenido a otra clase del Curso de Farmacoterapia de la Diabetes. Esta es para la tirzepatida, la más nueva y la que más baja la glucosa y el peso de todas las que hemos visto. Con un medicamento tan potente, los detalles pesan. Vamos a hablar de una interacción con las pastillas anticonceptivas que casi nadie menciona, de qué contar antes de una cirugía, y de lo que se sabe y lo que falta por saber sobre el corazón.' },
  objetivo: 'El objetivo de esta clase es que puedas acompañar el inicio y la subida de la tirzepatida, interpretar con justicia sus estudios, y hacer las tres preguntas que evitan un problema serio: anticonceptivos, insulina y cirugía.',
  gancho: {
    titulo: 'La pregunta que nadie le hizo',
    texto: 'Emma tiene 29 años, diabetes tipo 2 y mucha disciplina. Con tirzepatida ha perdido seis kilos, y viene feliz por la caja nueva: la semana entrante pasa de 2,5 a 5 miligramos. Mientras buscas la caja, ella pide otra cosa. «Y me das mis pastillas de planificar, las de siempre». Son anticonceptivos orales combinados. Los toma juiciosa, a la misma hora, sin saltarse un día. Está convencida de que está protegida. En las próximas cuatro semanas, puede que no lo esté tanto. Nadie se lo dijo: ni en la consulta, ni en la farmacia, ni en el grupo donde comparten recetas. ¿Qué le explicas, y qué le propones?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Una farmacéutica de bata blanca muestra un pastillero a cuatro personas sentadas alrededor de una mesa.',
      pie: 'Con la tirzepatida, revisar qué otros medicamentos se toman por la boca es parte de la entrega.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/estomago-lleno-en-ecografia.webp', ancho: 750, alto: 697,
      alt: 'Ecografía del estómago en tonos grises. La cavidad está abierta y ocupada por material claro e irregular.',
      pie: 'El estómago de una adolescente de 14 años justo antes de una endoscopia, visto con ecografía. Llevaba 32 horas sin sólidos y 12 días sin su inyección, y todavía tenía líquido y comida. En los rótulos, «Liver» es el hígado y «Stomach», el estómago. Usaba semaglutida, no tirzepatida. Ambas vuelven lento el estómago.',
      credito: { fuente: 'Lookabaugh M, Strupp KM, Webb L. Cureus. 2025;17(12):e99731, figura 1', url: 'https://doi.org/10.7759/cureus.99731', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/estomago-con-restos-en-endoscopia.webp', ancho: 750, alto: 648,
      alt: 'Vista por endoscopia del interior del estómago, con un charco de líquido turbio y restos de alimento.',
      pie: 'El mismo estómago, minutos después, visto por dentro. Las flechas señalan restos sólidos y gotas de grasa. Se aspiraron más de 200 mililitros. Como el equipo lo sabía de antemano, protegió la vía aérea y no hubo complicaciones. Avisar fue lo que cambió el final.',
      credito: { fuente: 'Lookabaugh M, Strupp KM, Webb L. Cureus. 2025;17(12):e99731, figura 2', url: 'https://doi.org/10.7759/cureus.99731', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si el estómago se vacía más despacio, ¿a qué otros medicamentos les puede pasar algo?',
      respuesta: 'A los que se toman por la boca y necesitan llegar a tiempo o en cantidad exacta. El ejemplo más importante es la pastilla anticonceptiva, y es el caso de Emma.',
    },
    {
      pregunta: 'Un estudio dice que un medicamento «no fue inferior» a otro. ¿Eso es una buena noticia, una mala o un empate?',
      respuesta: 'Depende de contra quién compitió. No es lo mismo empatar con un placebo que con un medicamento que ya protege el corazón.',
    },
  ],
  objetivos: [
    'Explicar cómo actúa la tirzepatida y en qué se diferencia de un agonista del GLP-1.',
    'Acompañar la titulación y prevenir la hipoglucemia en quien usa insulina o sulfonilurea.',
    'Interpretar lo que demostraron sus estudios de glucosa, peso y corazón, sin prometer de más.',
    'Reconocer las alertas propias de su uso: anticonceptivos orales, anestesia, retina y contraindicaciones.',
  ],
  conceptos: [
    { icono: 'Split', termino: 'GIP', definicion: 'Hormona del intestino, como el GLP-1. También estimula la insulina después de comer. Su nombre completo es polipéptido insulinotrópico dependiente de glucosa.' },
    { icono: 'Puzzle', termino: 'Agonista dual', definicion: 'Una sola molécula capaz de activar dos receptores. La tirzepatida activa el del GIP y el del GLP-1.' },
    { icono: 'Scale', termino: 'No inferioridad', definicion: 'Diseño que pregunta si un tratamiento nuevo es, como mínimo, aceptablemente parecido a otro que ya funciona. Demostrarla no equivale a ser mejor.' },
    { icono: 'Filter', termino: 'Vaciamiento gástrico', definicion: 'Paso de la comida del estómago al intestino. Con estos medicamentos se hace más lento, sobre todo al empezar y al subir la dosis.' },
  ],
  mapa: {
    centro: 'Tirzepatida',
    ramas: [
      { titulo: 'Cómo se sube', icono: 'Route', nodos: ['2,5 mg para adaptarse', '5 mg para tratar', 'Hasta 15 mg', 'Cuatro semanas por paso'] },
      { titulo: 'Qué logra', icono: 'Target', nodos: ['Gran baja de glucosa', 'Gran baja de peso', 'Corazón: no inferior'] },
      { titulo: 'Qué preguntar', icono: 'ClipboardList', nodos: ['Anticonceptivos orales', 'Insulina o sulfonilurea', 'Cirugía o endoscopia'] },
      { titulo: 'Quién no', icono: 'XCircle', nodos: ['Cáncer medular de tiroides', 'Neoplasia múltiple tipo 2', 'Con gliptina, no'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un control remoto para dos aparatos',
      parrafos: [
        'Hasta ahora hemos hablado de medicamentos que imitan una hormona. La tirzepatida imita dos: el GLP-1, que ya conoces, y el **GIP**, su compañero en el intestino. Es como el control remoto que prende el televisor y también el equipo de sonido.',
        'Las dos hormonas le piden insulina al páncreas cuando llega comida y la glucosa sube. Si no sube, se quedan quietas. El GLP-1, además, frena el estómago y quita el hambre. ¿Y qué agrega el GIP? Todavía se discute. Lo que sí se ve con claridad es el resultado de sumarlos.',
        'En una comparación directa, tres dosis de tirzepatida se enfrentaron a 1 miligramo de semaglutida. La hemoglobina glicosilada bajó entre 2 y 2,3 puntos con tirzepatida y 1,9 con semaglutida. El peso cayó entre 1,9 y 5,5 kilos más [1]. Un matiz justo: la semaglutida tiene hoy dosis mayores que no estuvieron en esa competencia.',
        'Su vida media es de unos **cinco días** [2]. Suficiente para inyectarla una vez por semana.',
      ],
    },
    {
      titulo: 'De 2,5 en 2,5, y sin correr',
      parrafos: [
        'La cuenta es fácil de recordar porque todo va en pasos de 2,5. Se empieza con **2,5 miligramos semanales durante cuatro semanas**, y de ahí a 5 [4].',
        'Los 5 miligramos ya son una dosis de tratamiento. Mucha gente se queda ahí, y está bien. Si falta control, se sube de 2,5 en 2,5, con **al menos cuatro semanas** en cada escalón, hasta un máximo de 15 [4].',
        'Las molestias son las de la familia: náuseas, diarrea, vómito, estreñimiento. Aparecen al subir y suelen ceder. Los trucos también son los mismos, porciones pequeñas y paciencia.',
        '¿Cuánto peso se pierde? En personas con diabetes, entre el 13 y el 15 % en poco menos de año y medio, con las dosis más altas [5]. Sin diabetes, la pérdida es mayor. En una comparación directa llegó al 20 %, contra casi 14 % con semaglutida [6]. Es mucho, y también tiene letra pequeña: **si se suspende, buena parte del peso regresa** [3]. Conviene decirlo el primer día, porque cambia la decisión de quien piensa usarla «solo hasta diciembre».',
        'Hay otro riesgo que se mira menos. Cuando alguien come muy poco durante meses, pierde grasa y **también músculo**. Proteína en cada comida y ejercicio de fuerza dos o tres veces por semana ayudan a cuidarlo [3]. En una persona mayor, esa recomendación vale tanto como la dosis.',
      ],
    },
    {
      titulo: 'Si ya usa insulina, la cuenta cambia',
      parrafos: [
        'La tirzepatida sola rara vez produce hipoglucemia. Con una sulfonilurea, la tuvieron entre 10 y 14 de cada 100 personas. Con insulina basal, entre 14 y 19 [4].',
        'Por eso, **antes de la primera dosis**, se habla con el médico sobre bajar la sulfonilurea o la insulina. En el estudio que la agregó a la insulina glargina, quienes ya tenían 8 % o menos de hemoglobina glicosilada empezaron con un 20 % menos de insulina [4].',
        'Con ese cuidado, la combinación funciona muy bien. Agregada a la glargina, la hemoglobina glicosilada bajó más de 2 puntos; con placebo, 0,9 [7].',
        'Otro estudio hizo una pregunta muy práctica. A quien no se controla con insulina basal, ¿qué conviene sumarle: insulina en cada comida, o tirzepatida? La tirzepatida controló mejor la glucosa. El peso bajó 9 kilos con ella y **subió 3 con la insulina**. Y las hipoglucemias fueron diez veces menos [8]. Una inyección semanal, en vez de tres pinchazos diarios. Eso sí: la insulina basal **no se retira de un tirón**. Se baja poco a poco, mirando los registros, y hay personas que la van a necesitar siempre.',
      ],
    },
    {
      titulo: 'El corazón: contra quién compitió',
      parrafos: [
        'Aquí hay mucha confusión, así que vamos despacio. La mayoría de estos estudios compara el medicamento con un placebo. El de la tirzepatida, llamado **SURPASS-CVOT**, fue más valiente. Puso a competir la tirzepatida con la dulaglutida, que ya había demostrado proteger el corazón.',
        'Participaron 13.299 personas con diabetes y enfermedad cardiovascular. Tuvieron infarto, ataque cerebrovascular o muerte cardiovascular el 12,2 % con tirzepatida y el 13,1 % con dulaglutida [9].',
        'Es como correr al lado de la campeona y llegar medio paso adelante. Se demostró que la tirzepatida **no es peor**. Que sea mejor no se pudo afirmar, porque una diferencia tan pequeña pudo ser azar.',
        'Después vinieron análisis más amplios, que sumaron otros desenlaces y fueron favorables [10,11]. Son alentadores, pero se hicieron para explorar, no para decidir. Con todo ese conjunto, según el consenso de 2026, ya hay una aprobación para reducir eventos cardiovasculares en diabetes de alto riesgo [3]. Eso depende de cada país. Antes de decirlo en el mostrador, revisa la indicación aprobada donde trabajas.',
        'Hay otro terreno en el que sí se vio una ventaja frente a placebo: la insuficiencia cardíaca con **fracción de eyección conservada y obesidad**. En SUMMIT empeoró el 8 % con tirzepatida y el 14,2 % con placebo [12]. No hay una prueba equivalente cuando la fracción está baja.',
      ],
    },
    {
      titulo: 'Tres preguntas antes de entregar',
      parrafos: [
        '**¿Planifica con pastillas?** Al empezar, la tirzepatida frena tanto el estómago que el anticonceptivo se absorbe menos. Con una dosis de 5 miligramos, la concentración máxima del estrógeno cayó 59 % y la cantidad total, 21 % [2]. La recomendación es usar un **método no oral**, o sumar una barrera como el condón, durante cuatro semanas al iniciar y otras cuatro después de cada aumento [13]. El implante, el dispositivo intrauterino y la inyección no pasan por el estómago.',
        '**¿Tiene programada una cirugía o una endoscopia?** El estómago puede conservar comida aunque la persona haya cumplido el ayuno, y bajo anestesia ese contenido puede irse al pulmón. Las primeras recomendaciones pedían suspenderla antes de toda cirugía programada; las más recientes prefieren decidir según los síntomas y el riesgo de cada persona [14]. En lo que sí coinciden es en **avisar con anticipación al anestesiólogo**. Él decide si se suspende, si hace falta dieta líquida o una ecografía del estómago.',
        '**¿Cáncer medular de tiroides en ella o en su familia?** Entonces no se usa. Tampoco en la neoplasia endocrina múltiple tipo 2 [13].',
        'Suma dos cuidados. Los estudios dejaron por fuera a quienes tenían retinopatía avanzada [4], así que ahí primero opina oftalmología. Y un dolor abdominal intenso y continuo se trata como una posible pancreatitis: se suspende y se consulta.',
      ],
    },
    {
      titulo: 'La conversación con Emma',
      parrafos: [
        'La apartaste un momento de la fila. Le contaste que el problema no era ella ni su puntualidad. **La pastilla se queda esperando en el estómago**, y llega tarde y menguada a la sangre.',
        'Le ofreciste dos caminos. Seguir con sus pastillas y usar condón durante cuatro semanas, y repetirlo cada vez que suba la dosis. O pedir cita para cambiar a un método que no dependa del estómago. Emma va a tener varias subidas por delante, y prefirió el implante. Mientras llega la cita, condón.',
        'Le dijiste algo más que pocos dicen. La obesidad dificulta el embarazo [13]. Al perder peso, la **fertilidad puede volver**, justo cuando la pastilla protege menos. Y si algún día quiere un embarazo, debe hablarlo antes, porque este medicamento no se recomienda durante la gestación [13].',
        '«¿Y por qué no me lo había dicho nadie?», preguntó. Es una buena pregunta. Desde hoy, en tu farmacia, alguien lo va a decir.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Dos receptores, varios efectos',
      alt: 'La tirzepatida activa los receptores de GIP y GLP-1; aumenta la insulina cuando hay glucosa, frena el estómago y reduce el apetito, con pérdida de grasa y algo de músculo.',
      origen: 'GIP y GLP-1 a la vez',
      nodos: [
        { dibujo: 'pancreas', titulo: 'Páncreas', efecto: 'Más insulina tras comer', texto: 'Solo cuando sube la glucosa. Por eso, sola, casi no causa hipoglucemia.', tono: 'bien' },
        { dibujo: 'cerebro', titulo: 'Cerebro', efecto: 'Menos hambre', texto: 'La persona se siente llena antes.', tono: 'bien' },
        { dibujo: 'intestino', titulo: 'Estómago', efecto: 'Se vacía más despacio', texto: 'Ayuda a la glucosa, pero trae náuseas y retrasa otros medicamentos.', tono: 'alerta' },
        { dibujo: 'musculo', titulo: 'Cuerpo', efecto: 'Baja la grasa y algo de músculo', texto: 'Se cuida con proteína y ejercicio de fuerza [3].', tono: 'alerta' },
      ],
      resultado: 'El freno del estómago explica casi todas las alertas de esta clase.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'Las cuentas de cuatro semanas',
      alt: 'La tirzepatida sube de 2,5 a 5 mg a las cuatro semanas y luego de 2,5 en 2,5; cada subida abre cuatro semanas de protección extra con anticonceptivos orales.',
      hitos: [
        { cuando: 'Semanas 1 a 4', titulo: '2,5 mg', texto: 'Adaptación. Con pastillas anticonceptivas, barrera adicional.', tono: 'alerta' },
        { cuando: 'Semanas 5 a 8', titulo: '5 mg', texto: 'Primera dosis de tratamiento. De nuevo, cuatro semanas de barrera.', tono: 'alerta' },
        { cuando: 'Desde la semana 9', titulo: 'Quedarse en 5 mg', texto: 'Si el control y la tolerancia son buenos, no hay que subir.', tono: 'bien' },
        { cuando: 'Si falta control', titulo: '7,5 mg y hasta 15', texto: 'De 2,5 en 2,5, cada cuatro semanas o más [4]. Cada paso reinicia la barrera.', tono: 'normal' },
      ],
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Pastilla anticonceptiva más tirzepatida',
      texto: 'Cuatro semanas de protección adicional al empezar, y cuatro más en cada aumento de dosis [13]. O un método que no pase por el estómago.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Qué preguntó cada estudio y qué contestó',
      alt: 'La tirzepatida superó a semaglutida de 1 mg y a insulina en glucosa y peso; en eventos cardiovasculares no fue inferior a dulaglutida, y en insuficiencia cardíaca con fracción conservada y obesidad superó al placebo.',
      columnas: ['Pregunta', 'Contra quién', 'Respuesta'],
      filas: [
        ['¿Baja más la glucosa?', 'Semaglutida 1 mg', 'Sí. Hasta 0,4 puntos más [1]'],
        ['¿Sirve en lugar de insulina en cada comida?', 'Insulina lispro', 'Sí. Más control, menos peso y menos hipoglucemia [8]'],
        ['¿Cuánto peso, con diabetes?', 'Placebo', 'De 12,8 a 14,7 % en 72 semanas; placebo, 3,2 % [5]'],
        ['¿Protege las arterias?', 'Dulaglutida', 'No es peor. No se demostró que sea mejor [9]'],
        ['¿Ayuda en insuficiencia cardíaca con obesidad?', 'Placebo', 'Sí, si la fracción de eyección está conservada [12]'],
      ],
      nota: 'En el estudio de insuficiencia cardíaca hubo 8 muertes cardiovasculares con tirzepatida y 5 con placebo. Son muy pocas para sacar conclusiones.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Qué pasó con el peso al sumar cada opción a la insulina basal',
      alt: 'Al agregar tirzepatida a la insulina basal el peso bajó 9 kilos; al agregar insulina lispro en las comidas subió 3,2 kilos.',
      eje: 'Kilos de cambio en un año, sin importar el signo. Lee el rótulo de cada barra.',
      barras: [
        { etiqueta: 'Con tirzepatida', valor: 9.0, rotulo: 'bajó 9,0 kg', tono: 'bien' },
        { etiqueta: 'Con insulina lispro', valor: 3.2, rotulo: 'subió 3,2 kg', tono: 'alerta' },
      ],
      nota: 'La hemoglobina glicosilada bajó 2,1 puntos con tirzepatida y 1,1 con lispro.',
      fuente: 'SURPASS-6, referencia 8.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Fidel lleva tres meses con 5 mg. Su hemoglobina glicosilada está en meta y no tiene molestias. Pregunta si ya le toca subir a 7,5. ¿Qué le dices?',
      opciones: [
        { texto: 'Que sí, porque hay que llegar a 15 mg para que el medicamento funcione de verdad.', correcta: false, retro: 'Quince es el máximo, no la meta. Subir sin necesidad solo suma molestias y costo.' },
        { texto: 'Que sí, porque después de cuatro semanas el efecto de cada dosis se agota.', correcta: false, retro: 'Las cuatro semanas son el tiempo mínimo para adaptarse, no la duración del efecto.' },
        { texto: 'Que no necesariamente: si está en meta y se siente bien, 5 mg puede ser su dosis.', correcta: true, retro: 'Es una dosis de mantenimiento válida. Se sube solo si falta control.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Alguien afirma: «Está demostrado que la tirzepatida protege el corazón más que la dulaglutida». ¿Qué respondes?',
      opciones: [
        { texto: 'Que es falso, porque la tirzepatida tuvo más infartos que la dulaglutida.', correcta: false, retro: 'Tuvo algo menos de eventos, no más. La diferencia no bastó para declararla mejor.' },
        { texto: 'Que se demostró que no es inferior; la superioridad no se alcanzó.', correcta: true, retro: 'Fueron 12,2 y 13,1 % de eventos. La dulaglutida ya protegía, así que igualarla tiene valor.' },
        { texto: 'Que es cierto, porque los análisis posteriores encontraron una diferencia.', correcta: false, retro: 'Esos análisis son exploratorios. Sirven para generar preguntas, no para cerrar la discusión.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Raquel usa tirzepatida y tiene una endoscopia en diez días. ¿Cuál es tu mejor consejo?',
      opciones: [
        { texto: 'Que avise desde hoy al servicio de endoscopia y al anestesiólogo, y siga lo que ellos indiquen.', correcta: true, retro: 'Las guías difieren en cuándo suspenderla. Con diez días hay tiempo para planear, que es lo importante.' },
        { texto: 'Que no diga nada para que no le cancelen el examen, y cumpla bien el ayuno.', correcta: false, retro: 'El ayuno habitual puede no bastar. Callarlo la expone a una aspiración durante la sedación.' },
        { texto: 'Que se aplique la dosis doble hoy y así no tenga que ponérsela la otra semana.', correcta: false, retro: 'Doblar la dosis aumenta el efecto sobre el estómago justo antes del examen.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Revisa la ficha de la tirzepatida', texto: 'Los escalones de dosis, en un vistazo, para cuando tengas a la persona enfrente.', boton: 'Ver tirzepatida', ruta: '/vademecum/tirzepatida' },
    { titulo: 'Mide lo que ya sabes', texto: 'Un examen sobre diabetes y las enfermedades que la acompañan. Te dice qué tema repasar.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-diabetes-y-comorbilidades' },
  ],
  ejemploResuelto: {
    titulo: 'Horacio, la glargina y los números de la mañana',
    enunciado: 'Horacio tiene 59 años y diabetes tipo 2. Usa 40 unidades de insulina glargina en la noche, metformina y glimepirida de 4 mg. Su hemoglobina glicosilada es de 7,8 % y en ayunas marca entre 95 y 120 mg/dL. El médico le formuló tirzepatida de 2,5 mg semanales y escribió «continuar lo demás igual». ¿Qué le comentas al médico antes de entregar?',
    pasos: [
      { titulo: 'Mide el margen', accion: 'Con 7,8 % y ayunos de 95 a 120, hay poco espacio para bajar.', porque: 'Si algo más empuja la glucosa, la madrugada es la hora peligrosa.' },
      { titulo: 'Quita la sulfonilurea', accion: 'Propones suspender la glimepirida al iniciar.', porque: 'Tiene tres medicamentos que pueden sumar hipoglucemia. Esta es la que menos aporta.' },
      { titulo: 'Ajusta la basal', accion: 'Sugieres bajar 20 %: de 40 a 32 unidades.', porque: 'Es lo que hizo el estudio con insulina glargina en quienes tenían 8 % o menos [4].' },
      { titulo: 'Verifica la cuenta', accion: 'El 20 % de 40 es 8. Cuarenta menos ocho son 32.', porque: 'Una insulina mal calculada hace daño la misma noche.' },
      { titulo: 'Acuerda la vigilancia', accion: 'Glucosa en ayunas todos los días y llamada a la semana.', porque: 'La tirzepatida sigue subiendo de nivel durante las primeras semanas y la dosis de insulina puede necesitar otro ajuste.' },
    ],
    conclusion: 'El médico aceptó los dos cambios. A las cinco semanas, Horacio estaba en 5 mg de tirzepatida y 28 unidades de glargina, sin un solo bajón. Nunca se le quitó toda la insulina.',
  },
  practica: {
    titulo: 'Elvira y su cirugía de vesícula', objetivo: [4, 2],
    enunciado: 'Elvira tiene 44 años, usa tirzepatida de 7,5 mg los sábados y gliclazida. Planifica con pastillas. El miércoles de la próxima semana la operan de la vesícula. En la clínica le preguntaron «¿qué toma?», y ella contestó: «nada, solo una inyección para adelgazar, pero esa no cuenta». Hace dos semanas subió de 5 a 7,5 y desde entonces tiene náuseas y llenura toda la tarde.',
    preguntas: [
      '¿Qué tres datos de esta historia debe conocer el anestesiólogo?',
      '¿Qué otro riesgo tiene, que no se relaciona con la cirugía?',
      '¿Qué le dices sobre la dosis de este sábado?',
    ],
    pistas: [
      'Piensa en qué aumenta la probabilidad de que el estómago no esté vacío.',
      'Subió la dosis hace dos semanas y toma anticonceptivos.',
      'Hay una decisión que no te corresponde tomar sola o solo.',
    ],
    solucion: [
      '**Los tres datos.** Usa tirzepatida, acaba de subir la dosis y tiene síntomas digestivos ahora. Los tres aumentan el riesgo de estómago lleno [14].',
      '**El otro riesgo.** Está dentro de las cuatro semanas posteriores al aumento. Sus pastillas pueden protegerla menos: necesita condón u otro método.',
      '**La dosis del sábado.** No la decides tú. Llamas hoy a la clínica con ella para que cirugía y anestesia lo indiquen por escrito. También deben decir qué hacer con la gliclazida el día del ayuno.',
      'Y una frase para que la guarde: «una inyección semanal sí cuenta como medicamento».',
    ],
  },
  caso: {
    titulo: 'Tres diagnósticos en una fórmula', objetivo: [4, 3],
    contexto: 'Una mujer de 50 años trae una fórmula de tirzepatida de 2,5 mg. Tiene diabetes tipo 2, hemoglobina glicosilada de 8,9 % y obesidad. Toma metformina, linagliptina y losartán. No usa anticonceptivos orales. Al preguntarle por la familia, cuenta que a su hermano lo operaron de un «carcinoma medular de tiroides» y que a ella le recomendaron un estudio genético que nunca se hizo.',
    pregunta: '¿Cuál es la conducta más adecuada?',
    opciones: [
      { texto: 'Entregarla y pedirle una ecografía de tiroides cada año mientras la use.', correcta: false, retro: 'Un control anual no elimina la contraindicación. Con un hermano afectado, no se inicia.' },
      { texto: 'Entregarla sin la linagliptina, porque el problema de la fórmula es esa duplicación.', correcta: false, retro: 'La gliptina sobra, es cierto. Pero hay algo más grave que impide usar la tirzepatida.' },
      { texto: 'Entregarla, porque los tumores de células C solo se vieron en roedores.', correcta: false, retro: 'No se ha demostrado el riesgo en personas, y justo por esa duda se evita en familias con ese cáncer.' },
      { texto: 'No entregarla, llamar al médico y recordarle a ella el estudio genético pendiente.', correcta: true, retro: 'El antecedente familiar la contraindica, igual que a todos los agonistas del GLP-1. Un iSGLT2 puede ser una opción para conversar.' },
    ],
  },
  errores: [
    { error: 'Entregar tirzepatida sin preguntar por anticonceptivos orales.', correccion: 'Cuatro semanas de protección adicional al inicio y con cada aumento [13], o un método no oral.' },
    { error: 'Subir a 15 mg como si fuera la meta de todos.', correccion: 'La dosis correcta es la menor que logra el objetivo. Para muchas personas, 5 mg.' },
    { error: 'Decir que «no sirvió para el corazón».', correccion: 'No fue inferior a dulaglutida, que ya protegía. Lo que no se demostró es que sea superior.' },
    { error: 'Agregarla a insulina y sulfonilurea sin tocar nada.', correccion: 'Se avisa al médico para suspender la sulfonilurea y revisar la insulina desde el primer día.' },
    { error: 'Cambiar de semaglutida a tirzepatida y usar las dos «mientras hace efecto».', correccion: 'Comparten el receptor del GLP-1. Nunca se aplican juntas.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos receptores activa?', respuesta: 'El del GIP y el del GLP-1.' },
    { objetivo: 2, pregunta: '¿Con cuánto se empieza y cuándo se sube?', respuesta: 'Con 2,5 mg por semana. A las cuatro semanas, 5 mg. Después, de 2,5 en 2,5 si hace falta.' },
    { objetivo: 2, pregunta: '¿Qué se revisa si la persona usa insulina glargina y tiene 7,6 %?', respuesta: 'La dosis de insulina. En el estudio se bajó 20 % al iniciar, con vigilancia cercana.' },
    { objetivo: 3, pregunta: '¿Qué concluyó SURPASS-CVOT?', respuesta: 'Que la tirzepatida no es inferior a la dulaglutida en eventos cardiovasculares. No demostró ser superior.' },
    { objetivo: 3, pregunta: '¿En qué tipo de insuficiencia cardíaca se estudió con buen resultado?', respuesta: 'En la de fracción de eyección conservada con obesidad.' },
    { objetivo: 4, pregunta: '¿Por qué falla la pastilla anticonceptiva?', respuesta: 'Porque el estómago se vacía más lento y se absorbe menos estrógeno, sobre todo al empezar y al subir la dosis.' },
    { objetivo: 4, pregunta: '¿Qué debe saber el anestesiólogo?', respuesta: 'Que la usa, desde cuándo, si subió la dosis hace poco y si tiene náuseas o llenura.' },
  ],
  resumen: [
    'Activa **dos receptores**, GIP y GLP-1, y logra las mayores bajas de glucosa y peso del grupo.',
    '**2,5 mg** cuatro semanas, luego **5 mg**. Se sube solo si hace falta, hasta 15.',
    'En el corazón **no fue inferior** a dulaglutida. La superioridad no se demostró.',
    'Con **pastillas anticonceptivas**, protección adicional cuatro semanas al iniciar y en cada aumento.',
    'Antes de una **cirugía o endoscopia**, el anestesiólogo debe saberlo con días de anticipación.',
  ],
  referencias: [surpass2, min, consenso, vazquez, surmount2, surmount5, surpass5, surpass6, surpassCvot, postHocTirz, renalTirz, summit, nuako, perioperatorio],
  keywords: [
    'tirzepatida dosis', 'tirzepatida titulación', 'tirzepatida anticonceptivos orales', 'SURPASS-CVOT resultados',
    'tirzepatida anestesia cirugía', 'tirzepatida insulina', 'agonista dual GIP GLP-1', 'tirzepatida contraindicaciones',
  ],
};
