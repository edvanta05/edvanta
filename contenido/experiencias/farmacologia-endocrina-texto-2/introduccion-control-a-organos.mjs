/**
 * Los cuatro hermanos de Tibasosa son ficticios, construidos para estudiar. También los de la práctica y el caso corto.
 *
 * Texto completo: consenso ADA/EASD 2026, ADA-KDIGO 2022, Min 2025 (GLP-1), Martin 2017 (canal KATP), Yau 2022 (SGLT2).
 * Solo resumen: EMPA-REG OUTCOME, TECOS, DAPA-HF, SELECT, FLOW, Golightly 2012, Graham 2011, Jaakkola 2005.
 *
 * Diferencias entre fuentes:
 *   El consenso de 2026 pone a los inhibidores de SGLT2 y a las terapias basadas en GLP-1 como primera consideración, con o sin
 *   metformina. Aclara que esa independencia sale de análisis de subgrupos, no de un reparto al azar.
 *   Las razones de riesgo de la gráfica vienen de ensayos con desenlaces distintos: sirven para ver un patrón, no para comparar moléculas.
 */
import { consenso, min, tecos, empaReg, dapaHf, select, flow, sur1, yau, graham, adaKdigo, golightly, jaakkola, kasichayanula } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: del control glucémico al beneficio cardiorrenal',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida a la segunda unidad del Curso de Farmacología Endocrina. En las clases que vienen vas a conocer por dentro a los medicamentos para la diabetes tipo 2 que no son insulina, y a los que se usan para la obesidad. Hoy empezamos con una familia, un almuerzo y cuatro cajas distintas sobre la mesa.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar por qué dos personas con la misma hemoglobina glicosilada pueden necesitar medicamentos diferentes, y que aprendas a leer cualquier antidiabético con cinco preguntas: a qué se pega, qué orden da, cómo viaja, quién lo desarma y por dónde sale.',
  gancho: {
    titulo: 'Cuatro hermanos, cuatro cajas',
    texto: 'Es domingo en Tibasosa y huele a feijoa. Aura, de cincuenta y siete años, hace dulces con ella y siempre invita a sus hermanos. Después del almuerzo salen las cajas. Aura toma metformina. Floro toma dapagliflozina. Primitiva se aplica semaglutida una vez por semana. Odilio, el mayor, toma linagliptina. Comparan los exámenes por puro juego y se quedan callados: los cuatro tienen la hemoglobina glicosilada en 7,9. El lunes Aura llega a tu mostrador con las cuatro cajas en una bolsa. «Dígame la verdad», te pide. «¿A cuál de los cuatro le dieron la buena?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un equipo de farmacia escucha a un colega que muestra un frasco.',
      pie: 'Antes de comparar medicamentos hay que comparar personas. Esa conversación también es trabajo de farmacia.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/islotes-con-insulina-y-glucagon-tenidos.webp', ancho: 673, alto: 362,
      credito: { fuente: 'Rechsteiner MP, Floros X, Boehm BO, et al. PLoS One. 2014;9(6):e98932, figura 1', url: 'https://doi.org/10.1371/journal.pone.0098932', licencia: 'CC BY 4.0', cambios: 'Recorte: se muestra la parte A. Se convirtió a formato web.' },
      alt: 'Dos islotes de páncreas humano con luz fluorescente. En el primero brillan las células que guardan insulina. En el segundo se ven, mezcladas, las que guardan glucagón.',
      pie: 'Islotes de páncreas humano. «Insulin» marca las células beta y «glucagon», las alfa. Las otras dos imágenes son otra proteína de la célula beta y la suma de los colores. Las dos células viven juntas. Por eso un medicamento que llega al islote puede cambiar las dos hormonas. La imagen no muestra el efecto de ningún medicamento.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/higado-y-rinon-en-la-misma-ecografia.webp', ancho: 750, alto: 207,
      credito: { fuente: 'Yamaji T, Mizobuchi A, Goto C, et al. Cureus. 2025;17(12):e100180, figura 1', url: 'https://doi.org/10.7759/cureus.100180', licencia: 'CC BY 4.0', cambios: 'Recorte: se muestran las partes A y B. Se convirtió a formato web.' },
      alt: 'Ecografías de abdomen de una misma persona. El hígado y el riñón aparecen pegados. En A el hígado brilla mucho más que el riñón; en B, dos meses después, brilla menos.',
      pie: 'En una sola ecografía caben el hígado y el riñón, los dos órganos que más deciden el destino de un medicamento. La persona tenía hígado graso: en A, el hígado brilla más que el riñón. En B han pasado dos meses de ejercicio y cambio de alimentación, y la diferencia es menor. La mejoría no fue por un medicamento.',
    },
  ],
  activacion: [
    {
      pregunta: 'Si dos medicamentos bajan la glucosa lo mismo, ¿protegen lo mismo el corazón?',
      respuesta: 'No necesariamente. Hay medicamentos que bajan la glucosa y no cambian el número de infartos ni de hospitalizaciones. Otros sí lo cambian, incluso en personas sin diabetes.',
    },
    {
      pregunta: 'Antes de leer: ¿por qué le darían a un hermano una caja distinta si el examen salió igual?',
      respuesta: 'Porque el examen mide la glucosa, no a la persona. El corazón, el riñón, el peso, la edad y los otros medicamentos también deciden.',
    },
  ],
  objetivos: [
    'Explicar la diferencia entre bajar la glucosa y proteger un órgano.',
    'Usar cinco preguntas para describir cualquier antidiabético no insulínico.',
    'Reconocer qué familias pueden causar hipoglucemia por sí solas y por qué.',
    'Relacionar la vía de eliminación con el cuidado que pide cada familia.',
    'Orientar a quien compara su tratamiento con el de otra persona.',
  ],
  conceptos: [
    { icono: 'Percent', termino: 'Hemoglobina glicosilada', definicion: 'El porcentaje de hemoglobina con azúcar pegada. Resume la glucosa de los últimos meses. No dice nada del corazón ni del riñón.' },
    { icono: 'Target', termino: 'Diana', definicion: 'La pieza del cuerpo a la que se une el medicamento: un receptor, un canal, una enzima o un transportador.' },
    { icono: 'ShieldCheck', termino: 'Beneficio cardiorrenal', definicion: 'Menos infartos, hospitalizaciones por insuficiencia cardíaca, daño del riñón o muertes, comprobado en ensayos que contaron esos eventos [1].' },
    { icono: 'Gauge', termino: 'Efecto dependiente de glucosa', definicion: 'El medicamento empuja la insulina solo cuando la glucosa está alta. Si baja, el empujón se apaga [2].' },
    { icono: 'Route', termino: 'Eliminación', definicion: 'El camino de salida. Puede ser la orina, la bilis o el desarme en pedazos dentro del cuerpo.' },
  ],
  mapa: {
    centro: 'Elegir más allá de la glucosa',
    ramas: [
      { titulo: 'La persona', icono: 'Users', nodos: ['Corazón', 'Riñón', 'Peso', 'Edad y fragilidad'] },
      { titulo: 'La diana', icono: 'Target', nodos: ['Canal', 'Receptor', 'Enzima', 'Transportador'] },
      { titulo: 'La salida', icono: 'Route', nodos: ['Orina', 'Bilis', 'Desarme en pedazos'] },
      { titulo: 'El riesgo', icono: 'AlertTriangle', nodos: ['Hipoglucemia', 'Deshidratación', 'Líquido retenido'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un examen que no cuenta toda la historia',
      parrafos: [
        'Empecemos por lo que Aura tiene en la mano. La **hemoglobina glicosilada** dice cuánta azúcar ha circulado en los últimos meses. Es un buen termómetro. Pero un termómetro no dice de qué está enferma la casa.',
        'Pregúntale por cada hermano y verás. Aura no tiene más enfermedades. A Floro el corazón le bombea con poca fuerza, y ya estuvo hospitalizado por ahogo. Primitiva tuvo un infarto hace dos años y vive con obesidad. Odilio cumplió ochenta y tres, se ha caído dos veces, y sus riñones filtran 28 mililitros por minuto.',
        'El mismo 7,9 en los cuatro. Y cuatro peligros diferentes.',
        'Durante mucho tiempo se eligió por la glucosa: cuánto la baja, a qué precio, con cuántas pastillas. El consenso de 2026 de las asociaciones americana y europea cambió el orden de las preguntas. Primero se mira qué órgano hay que proteger, y para eso se cuenta con dos familias: los **inhibidores de SGLT2** y las terapias basadas en **GLP-1** [1]. La glucosa sigue importando. Dejó de ser la única.',
        'Un detalle honesto. El consenso dice que esas dos familias se consideran con o sin metformina de base. También reconoce que esa idea sale de analizar subgrupos, y no de repartir personas al azar para responder justo esa pregunta [1].',
      ],
    },
    {
      titulo: 'La pista que no era el azúcar',
      parrafos: [
        '¿Cómo se supo que proteger era distinto de bajar la glucosa? Comparando ensayos muy grandes.',
        'Mira el primero. Más de catorce mil personas con diabetes y enfermedad del corazón recibieron sitagliptina o placebo, además de lo que ya tomaban. Después de tres años, tuvieron un evento grave unas once de cada cien en los dos grupos [3]. La sitagliptina fue segura. No protegió más.',
        'Ahora el segundo. En otro ensayo, con personas parecidas, se probó la empagliflozina. Murieron por causa del corazón menos de cuatro de cada cien. Con placebo, casi seis [4]. Y los ingresos por insuficiencia cardíaca también bajaron.',
        'Podrías pensar: será que controló mejor el azúcar. Hay una prueba que complica esa explicación. La dapagliflozina se estudió en personas con insuficiencia cardíaca, tuvieran diabetes o no. A las dos les fue parecido: menos empeoramientos y menos muertes [5].',
        'Con la semaglutida pasó algo similar. En personas con enfermedad del corazón y exceso de peso, pero **sin diabetes**, los infartos, los derrames y las muertes cardiovasculares bajaron de ocho a seis y medio de cada cien [6].',
        'Si un medicamento protege a quien no tiene el azúcar alta, la protección tiene que venir de algo más. Ese «algo más» es el hilo de toda la unidad.',
      ],
    },
    {
      titulo: 'Cinco preguntas para una caja',
      parrafos: [
        'Vas a estudiar muchas moléculas. Para no perderte, hazles a todas el mismo interrogatorio, como quien llena una cédula.',
        '**Uno: ¿a qué se pega?** Las sulfonilureas se pegan a un canal de potasio de la célula beta [8]. La semaglutida, a un receptor. La linagliptina, a una enzima. La dapagliflozina, a un transportador del riñón [9].',
        '**Dos: ¿qué orden da?** Cerrar una puerta, encender una señal, dejar quieta una tijera. Aquí nacen el efecto que buscas y muchos de los que no quieres.',
        '**Tres: ¿cómo entra y cómo viaja?** Hay moléculas que cruzan solas el intestino. Otras necesitan que alguien las cargue. Algunas van pegadas a la albúmina, y por eso duran una semana.',
        '**Cuatro: ¿quién lo desarma?** A veces el hígado, con una enzima concreta. A veces nadie, y la molécula sale tal como entró.',
        '**Cinco: ¿por dónde sale?** Si es por la orina, el riñón manda en la dosis. Si es por la bilis, el riñón casi no cuenta.',
        'Con esas cinco respuestas puedes anticipar la mitad de lo que dice un inserto. Y puedes explicarlo sin leerlo.',
      ],
    },
    {
      titulo: 'El que empuja siempre y el que pide permiso',
      parrafos: [
        'Hagamos la prueba con el susto más conocido: la **hipoglucemia**.',
        'La sulfonilurea cierra el canal de potasio de la célula beta. La célula se despierta y suelta insulina, haya o no haya comida [8]. Empuja siempre. Por eso puede tumbar la glucosa ella sola.',
        'El GLP-1 trabaja diferente. Su señal amplifica la insulina cuando la glucosa ya está alta. Si la glucosa es normal, casi no hay nada que amplificar [2]. Pide permiso antes de empujar.',
        'La metformina, los inhibidores de SGLT2 y la pioglitazona ni siquiera aprietan el páncreas. El consenso los marca con riesgo bajo de hipoglucemia cuando van solos [1].',
        'Fíjate en esas dos palabras: «van solos». Si acompañan a una insulina o a una sulfonilurea, el riesgo vuelve. No lo pone el nuevo, lo pone el viejo. Y al bajar la glucosa entre los dos, se nota. Por eso, cuando alguien estrena una caja, tu pregunta es qué hay en las otras.',
      ],
    },
    {
      titulo: 'La puerta de salida',
      parrafos: [
        'La quinta pregunta parece un detalle de laboratorio. En realidad, evita accidentes.',
        'La **metformina** no se transforma. Sale entera por la orina, y casi toda por una bomba del riñón que la expulsa activamente [10]. Si el riñón se cansa, se acumula. Por eso se reduce y, con una filtración menor de 30, no se usa [11].',
        'La **linagliptina** hace lo contrario. Se va sobre todo por la bilis, y su dosis no cambia aunque el riñón filtre poco [12]. Ahí tienes una razón para la caja de Odilio.',
        'La **pioglitazona** la desarma una enzima del hígado llamada CYP2C8. Si otro medicamento frena esa enzima, la pioglitazona sube, y el riñón no tiene la culpa [13].',
        'La **semaglutida** es una cadena de aminoácidos. El cuerpo la corta en pedazos, como a cualquier proteína, sin gastar las enzimas del hígado que usan otros medicamentos [2].',
        'Y con los **inhibidores de SGLT2** ocurre algo curioso. Cuando el riñón filtra poco, bajan menos el azúcar, porque llega menos azúcar al filtro. Pero siguen protegiendo el riñón y el corazón [11]. Otra vez la misma pista: el beneficio no estaba solo en la glucosa.',
      ],
    },
    {
      titulo: 'La respuesta para la bolsa de Aura',
      parrafos: [
        'Vuelve al lunes. Aura espera con las cuatro cajas en el mostrador.',
        'Le propones un juego. Vas a tapar los nombres y a contarle la historia de cada hermano. Ella escoge. Empiezas por el que tuvo ahogo y un corazón débil. Señala la caja que protege el corazón y el riñón, la de Floro. Sigues con la que tuvo un infarto y vive con obesidad. Señala la de cada semana. Después, el mayor, con riñones cansados y dos caídas. Escoge la que no se acumula ni provoca bajones.',
        'Queda una caja y queda ella. «La mía es la barata», murmura.',
        'Le dices la verdad. La metformina baja bien la glucosa, no causa hipoglucemia sola, y su riñón está sano. Hoy cumple su trabajo. También le cuentas lo que cambió: el consenso anima a pensar pronto en los otros dos grupos, según el riesgo y los recursos de cada persona [1]. No es para salir corriendo. Es una pregunta para su próximo control, y se la anotas: «¿Mi riesgo del corazón y del riñón pide algo más?».',
        'Aura guarda las cajas, cada una con el nombre de su dueño en un papel. «Entonces no había una buena», dice. «Había cuatro». El domingo siguiente te manda un frasco de dulce con una nota: ya nadie compara.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2, titulo: '¿Protegió más que el comparador?',
      alt: 'Gráfico de barras con la razón de riesgo de cinco ensayos. La sitagliptina queda pegada a uno, sin diferencia. Empagliflozina, dapagliflozina, semaglutida sin diabetes y semaglutida en enfermedad renal quedan por debajo de uno: hubo menos eventos.',
      eje: 'Razón de riesgo frente a placebo',
      barras: [
        { etiqueta: 'Sitagliptina, corazón', valor: 0.98, min: 0.88, max: 1.09, rotulo: '0,98', tono: 'normal' },
        { etiqueta: 'Empagliflozina, corazón', valor: 0.86, min: 0.74, max: 0.99, rotulo: '0,86', tono: 'bien' },
        { etiqueta: 'Dapagliflozina, corazón débil', valor: 0.74, min: 0.65, max: 0.85, rotulo: '0,74', tono: 'bien' },
        { etiqueta: 'Semaglutida, sin diabetes', valor: 0.80, min: 0.72, max: 0.90, rotulo: '0,80', tono: 'bien' },
        { etiqueta: 'Semaglutida, riñón', valor: 0.76, min: 0.66, max: 0.88, rotulo: '0,76', tono: 'bien' },
      ],
      referencia: { valor: 1, texto: 'Sin diferencia' },
      nota: 'Cada ensayo contó eventos distintos en personas distintas. La gráfica enseña un patrón; no sirve para decir cuál medicamento es mejor.',
      fuente: 'Elaborado con las referencias [3-7].',
    },
    {
      tipo: 'esquema', despuesDe: 3, titulo: 'La cédula de un medicamento',
      alt: 'Esquema con las preguntas que se le hacen a cualquier antidiabético: a qué se pega, qué orden da, quién lo desarma y por dónde sale. Juntas anticipan el beneficio y el riesgo.',
      origen: 'Una caja que no conoces',
      nodos: [
        { icono: 'Target', titulo: 'Diana', efecto: '¿A qué se pega?', texto: 'Canal, receptor, enzima o transportador.', tono: 'normal' },
        { icono: 'Zap', titulo: 'Señal', efecto: '¿Qué orden da?', texto: 'Anticipa el efecto útil y el que molesta.', tono: 'bien' },
        { icono: 'Truck', titulo: 'Viaje', efecto: '¿Cómo entra y dura?', texto: 'Explica si va con comida, a diario o cada semana.', tono: 'normal' },
        { icono: 'Route', titulo: 'Salida', efecto: '¿Quién lo desarma y por dónde se va?', texto: 'Anticipa el ajuste por riñón y las interacciones.', tono: 'alerta' },
      ],
      resultado: 'Con esas respuestas puedes anticipar qué vigilar, incluso antes de abrir el inserto.',
      fuente: 'Propuesta de esta clase para estudiar la unidad.',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Seis familias en una mirada',
      alt: 'Tabla de seis familias de antidiabéticos con su diana, su salida y el riesgo que más se vigila. Solo la sulfonilurea causa hipoglucemia con facilidad cuando va sola.',
      columnas: ['Familia', 'Diana', 'Salida principal', 'Lo que más se vigila'],
      filas: [
        ['Metformina', 'Hígado e intestino; varias dianas en estudio', 'Orina, sin cambios', 'Filtración, vómito o diarrea, vitamina B12'],
        ['Sulfonilureas', 'Canal de potasio de la célula beta', 'Hígado y luego orina', 'Hipoglucemia y peso'],
        ['Pioglitazona', 'Receptor PPAR gamma', 'Hígado, CYP2C8', 'Hinchazón, corazón débil, fracturas'],
        ['Inhibidores de DPP-4', 'Enzima DPP-4', 'Orina; la linagliptina, bilis', 'Dosis según filtración'],
        ['Basados en GLP-1', 'Receptor de GLP-1; la tirzepatida, también el de GIP', 'Corte en pedazos', 'Náuseas, vómito, deshidratación'],
        ['Inhibidores de SGLT2', 'Transportador del túbulo renal', 'Hígado y luego orina', 'Infección genital, líquidos, cetoacidosis'],
      ],
      nota: 'Cada familia tiene su clase en esta unidad. Aquí solo está el mapa.',
      fuente: 'Elaborada con las referencias [1,2,8-10,12-14].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea', titulo: 'Mira las otras cajas',
      texto: 'Un medicamento con bajo riesgo de hipoglucemia deja de serlo cuando se suma a una insulina o a una sulfonilurea. La pregunta de seguridad es qué más toma la persona.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un medicamento baja la hemoglobina glicosilada y, en un ensayo de tres años, hubo los mismos infartos que con placebo. ¿Qué puedes decir?',
      opciones: [
        { texto: 'Que no sirve y que debería retirarse del tratamiento', correcta: false, retro: 'Sirve para bajar la glucosa, y eso también cuenta. Lo que no mostró fue protección adicional del corazón.' },
        { texto: 'Que baja la glucosa y no mostró protección del corazón', correcta: true, retro: 'Exacto. Son dos resultados distintos y se dicen por separado.' },
        { texto: 'Que con más años habría protegido igual que los otros', correcta: false, retro: 'Eso no se sabe. No se puede prometer un resultado que el ensayo no midió.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Cuatro personas estrenan caja y no toman nada más para la diabetes. ¿A cuál le insistes más en las señales de hipoglucemia?',
      opciones: [
        { texto: 'A la que empieza glimepirida', correcta: true, retro: 'Correcto. Es una sulfonilurea: cierra el canal y libera insulina aunque no haya comida.' },
        { texto: 'A la que empieza dapagliflozina', correcta: false, retro: 'Sola tiene riesgo bajo. A ella le hablas de líquidos, higiene genital y qué hacer si no puede comer.' },
        { texto: 'A la que empieza semaglutida', correcta: false, retro: 'Su efecto depende de la glucosa. Sola rara vez la baja de más. Le hablas de náuseas y de comer despacio.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'La filtración de una persona cayó de 65 a 27. ¿Qué antidiabético de su lista preocupa primero?',
      opciones: [
        { texto: 'La linagliptina, porque pierde su efecto', correcta: false, retro: 'Sale por la bilis. Su dosis no cambia con la filtración.' },
        { texto: 'La semaglutida, porque se acumula', correcta: false, retro: 'Se corta en pedazos como una proteína. No necesita ajuste por riñón.' },
        { texto: 'La metformina, porque sale por la orina', correcta: true, retro: 'Sí. Con menos de 30 está contraindicada. Se avisa el mismo día a quien la formula.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Llena tu primera cédula',
      texto: 'Abre la monografía de la dapagliflozina y búscale las respuestas: a qué se pega, qué orden da, quién la desarma y por dónde sale.',
      boton: 'Consultar la dapagliflozina', ruta: '/vademecum/dapagliflozina',
    },
    {
      titulo: 'Practica con una persona completa',
      texto: 'Resuelve el caso de diabetes tipo 2 y anota, antes de elegir, qué órgano necesita protección.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/diabetes-tipo-2',
    },
  ],
  ejemploResuelto: {
    titulo: 'La vecina que quiere cambiar de caja',
    enunciado: 'Un hombre de 60 años trae la foto de una caja de empagliflozina. «A mi compadre le bajó el azúcar y le cuidó el riñón. Yo quiero cambiarme». Toma metformina y glibenclamida. Su hemoglobina glicosilada es de 7,4. En su último examen, la orina tenía albúmina, y nadie se lo comentó.',
    pasos: [
      { titulo: 'Escucha la pregunta de fondo', accion: 'Le preguntas qué le preocupa. Responde que su padre terminó en diálisis.', porque: 'Detrás de la caja del compadre hay un miedo real. Merece una respuesta seria.' },
      { titulo: 'Busca el órgano en riesgo', accion: 'Le pides los exámenes y ves la albúmina en la orina.', porque: 'La albúmina que se escapa es una señal temprana de daño renal. No aparece en la hemoglobina glicosilada.' },
      { titulo: 'Interroga las cajas', accion: 'Anotas que la glibenclamida empuja la insulina siempre.', porque: 'Si se suma otro medicamento que baja la glucosa, el riesgo de hipoglucemia lo pone ella.' },
      { titulo: 'Lleva el dato a quien formula', accion: 'Escribes una nota corta: albúmina en orina, antecedente del padre, uso de glibenclamida, y la pregunta por un inhibidor de SGLT2.', porque: 'Con enfermedad renal y diabetes, esa familia tiene prioridad en las guías [11]. La decisión y las dosis son de quien formula.' },
    ],
    conclusion: 'Tenía razón en preguntar, aunque no por la razón que creía. No necesitaba la caja del compadre, sino que alguien leyera su examen de orina.',
  },
  practica: {
    titulo: 'Tres fichas sin nombre', objetivo: [2, 4],
    enunciado: 'Te llegan tres fichas incompletas. La primera: se pega a un transportador del riñón, y con filtración baja reduce menos la glucosa. La segunda: se pega a un canal de la célula beta y la desarma el hígado. La tercera: no se transforma y sale por la orina gracias a una bomba del túbulo.',
    preguntas: [
      '¿Qué familia hay detrás de cada ficha?',
      '¿Cuál puede causar hipoglucemia sola?',
      '¿Cuál se suspende con una filtración menor de 30 y por qué?',
    ],
    pistas: [
      'Empieza por la que menciona una célula: solo una familia trabaja ahí cerrando un canal.',
      'Piensa en cuál empuja aunque la glucosa esté normal.',
      'Busca la que no tiene otra puerta de salida.',
    ],
    solucion: [
      'La primera es un inhibidor de SGLT2. La segunda, una sulfonilurea. La tercera, la metformina.',
      'La sulfonilurea. Cierra el canal y libera insulina sin esperar a que la glucosa esté alta.',
      'La metformina. Sale entera por el riñón; si este filtra poco, se acumula.',
      'Ojo con la primera: que baje menos la glucosa con filtración baja no significa que deje de proteger.',
    ],
  },
  caso: {
    titulo: '«Suspéndamela, que no me baja el azúcar»', objetivo: [5, 1],
    contexto: 'Una mujer de 69 años tiene diabetes, insuficiencia cardíaca y una filtración de 34. Toma empagliflozina hace cinco meses. Su hemoglobina glicosilada pasó de 7,6 a 7,5. «Esa pastilla no hace nada», dice. No ha vuelto a hospitalizarse.',
    pregunta: '¿Cuál es la mejor respuesta?',
    opciones: [
      { texto: 'Que la deje de tomar, porque con ese riñón ya no le baja el azúcar', correcta: false, retro: 'Es cierto que baja poco la glucosa con esa filtración. Pero la toma por el corazón y el riñón. Suspenderla le quita justo esa protección.' },
      { texto: 'Que duplique la dosis unas semanas, para ver si por fin le baja', correcta: false, retro: 'Subir la dosis no arregla que llegue poca glucosa al filtro. Y ese cambio no se decide en el mostrador.' },
      { texto: 'Que la tome por su corazón y su riñón, no solo por el azúcar', correcta: true, retro: 'Eso es. Le explicas qué trabajo hace esa pastilla y le sugieres hablar de la glucosa con quien formula, si la meta no se cumple.' },
    ],
  },
  errores: [
    { error: 'Escoger el antidiabético solo por cuánto baja la hemoglobina glicosilada.', correccion: 'Primero se pregunta qué órgano está en riesgo. Dos medicamentos con el mismo efecto en la glucosa pueden dar resultados muy distintos [3,4].' },
    { error: 'Creer que lo más nuevo es lo mejor para todas las personas.', correccion: 'Alguien frágil, con filtración baja y caídas, puede estar mejor con algo sencillo que no se acumule ni cause hipoglucemia [1].' },
    { error: 'Suspender un inhibidor de SGLT2 porque «ya no baja el azúcar» cuando la filtración es baja.', correccion: 'El efecto en la glucosa se reduce, pero la protección del riñón y del corazón continúa [11].' },
    { error: 'Decir que un medicamento «no da hipoglucemia» sin mirar qué más toma la persona.', correccion: 'El riesgo es bajo cuando va solo. Con insulina o una sulfonilurea, sube [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dato mostró que la dapagliflozina no protege solo por bajar la glucosa?', respuesta: 'Que en personas con insuficiencia cardíaca funcionó parecido, tuvieran diabetes o no.' },
    { objetivo: 2, pregunta: 'Di las cinco preguntas de la cédula.', respuesta: '¿A qué se pega? ¿Qué orden da? ¿Cómo entra y viaja? ¿Quién lo desarma? ¿Por dónde sale?' },
    { objetivo: 3, pregunta: '¿Por qué una sulfonilurea puede causar hipoglucemia y el GLP-1, solo, casi no?', respuesta: 'La sulfonilurea cierra el canal y libera insulina siempre. El GLP-1 solo amplifica la señal cuando la glucosa está alta.' },
    { objetivo: 4, pregunta: '¿Por qué la linagliptina no se ajusta con la filtración?', respuesta: 'Porque se elimina sobre todo por la bilis y no por la orina.' },
    { objetivo: 5, pregunta: '«A mi hermana le dieron otra y tenemos el mismo examen». ¿Qué le respondes?', respuesta: 'Que el examen mide la glucosa, no el corazón, el riñón ni la edad. Le ayudas a preparar esa pregunta para su control.' },
  ],
  resumen: [
    'La hemoglobina glicosilada mide glucosa. No mide el riesgo del corazón ni del riñón.',
    'Hay medicamentos que bajan la glucosa sin cambiar los eventos, y otros que protegen incluso a personas sin diabetes.',
    'Cinco preguntas ordenan cualquier molécula: diana, señal, viaje, desarme y salida.',
    'La sulfonilurea empuja siempre. El GLP-1 pide permiso a la glucosa.',
    'La mejor caja es la que responde al riesgo de esa persona, no la del vecino.',
  ],
  keywords: ['antidiabéticos no insulínicos', 'beneficio cardiorrenal', 'hemoglobina glicosilada', 'diabetes tipo 2', 'inhibidores de SGLT2', 'agonistas de GLP-1', 'mecanismo de acción', 'farmacocinética', 'hipoglucemia', 'enfermedad renal crónica'],
  referencias: [consenso, min, tecos, empaReg, dapaHf, select, flow, sur1, yau, graham, adaKdigo, golightly, jaakkola, kasichayanula],
};
