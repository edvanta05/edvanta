/**
 * Serafín, Saturia y las personas de la práctica y del caso son ficticios, construidos para estudiar.
 *
 * Texto completo: Martin 2017 (sitio de unión de la glibenclamida), Dujic 2018 (CYP2C9 y POR), Bełtowski 2013 (retención de líquidos),
 *   consenso ADA/EASD 2026. Solo resumen: Pearson 2006, Guan 2005, Vallon 2009, Jaakkola 2005, Itkonen 2016, Jönsson 1998, Lincoff 2007,
 *   Viscoli 2017, IRIS 2016, CAROLINA, van Dalem 2016.
 *
 * Diferencias entre fuentes:
 *   Guan 2005 atribuye la retención de líquidos de las glitazonas al canal ENaC del túbulo colector; Vallon 2009 no lo confirma.
 *   Los dos trabajos son en ratones. La lectura cuenta el desacuerdo.
 *   El ensayo de clopidogrel y pioglitazona fue con 10 voluntarios sanos y una sola dosis de 15 mg; no midió hinchazón.
 */
import { sur1, jaakkola, pearson, consenso, carolina, porCyp, jonsson, iris, viscoli, beltowski, guan, vallon, lincoff, itkonen } from './fuentes.mjs';

export default {
  titulo: 'Sulfonilureas y pioglitazona: eficacia, hipoglucemia, peso y riesgos',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Hoy vas a conocer dos medicamentos veteranos que trabajan en lugares opuestos de la célula. Uno cierra una puerta en la superficie y actúa en minutos. El otro entra hasta el núcleo y se toma semanas. Los dos bajan bien la glucosa, y los dos cobran por hacerlo.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar por qué una sulfonilurea causa hipoglucemia y por qué la pioglitazona hincha los tobillos, y que sepas encontrar la interacción que convierte una dosis tranquila en un problema.',
  gancho: {
    titulo: 'El zapatero al que no le entró el zapato',
    texto: 'Serafín tiene sesenta y seis años y arregla zapatos en Mariquita. Conoce su pie de memoria: calza cuarenta. Toma metformina y pioglitazona desde hace dos años, sin una sola molestia. Hace mes y medio tuvo un infarto. Le pusieron un stent y salió del hospital con tres pastillas nuevas. Hoy entra a la farmacia en chanclas. «Vea qué cosa», dice, medio riéndose. «El zapatero no se puede poner los zapatos». Tiene los tobillos hinchados, y ha subido cuatro kilos en tres semanas. La pioglitazona es la misma, y la dosis también. ¿Qué cambió?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/pacientes-taller.webp', ancho: 1200, alto: 800,
      alt: 'Una profesional conversa con un grupo de personas alrededor de una mesa.',
      pie: 'Un cambio en la talla del zapato o en el peso también es un dato clínico. Vale la pena enseñar a contarlo.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/glibenclamida-dentro-del-receptor-sur1.webp', ancho: 689, alto: 405,
      credito: { fuente: 'Martin GM, Kandasamy B, DiMaio F, et al. eLife. 2017;6:e31054, figura 6', url: 'https://doi.org/10.7554/eLife.31054', licencia: 'CC BY 4.0', cambios: 'Recorte: se muestran las partes A y B. Se convirtió a formato web.' },
      alt: 'Modelo del receptor de sulfonilurea hecho con microscopía electrónica. La glibenclamida, en amarillo, aparece metida entre las hélices que atraviesan la membrana.',
      pie: 'Así se ve la glibenclamida en su sitio. En amarillo, el medicamento, señalado como «GBC». Alrededor, las hélices del receptor que cruzan la membrana. No tapa el agujero por donde pasa el potasio: se mete en la pieza de al lado y desde ahí obliga al canal a quedarse cerrado. Es un modelo a partir de miles de imágenes, no una foto directa.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/coronaria-antes-y-despues-del-stent.webp', ancho: 750, alto: 375,
      credito: { fuente: 'Yamaguchi S, Shimabukuro M. Cureus. 2022;14(12):e32768, figura 1', url: 'https://doi.org/10.7759/cureus.32768', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos imágenes de una arteria del corazón con contraste. A la izquierda, el vaso se corta de repente. A la derecha, después de retirar el trombo y poner un stent, el contraste llega hasta el final.',
      pie: 'Una arteria del corazón antes y después. A la izquierda, un trombo corta el paso. A la derecha, ya con el stent, la sangre vuelve a llegar. Quien recibe un stent suele salir con dos medicamentos contra los trombos, y uno puede ser el clopidogrel. Es otra persona, no el paciente de la clase, y su artículo no trata sobre pioglitazona.',
    },
  ],
  activacion: [
    {
      pregunta: '¿Por qué un medicamento que no cambió de dosis puede empezar a causar un efecto adverso?',
      respuesta: 'Porque cambió lo que lo rodea. Otro medicamento puede frenar su desarme, o el órgano que lo soportaba puede haberse debilitado.',
    },
    {
      pregunta: 'Antes de leer: de las tres pastillas nuevas de Serafín, ¿cuál buscarías primero?',
      respuesta: 'Anota tu sospecha. Una pista: no es la más fuerte, es la que ocupa una enzima del hígado.',
    },
  ],
  objetivos: [
    'Explicar cómo una sulfonilurea libera insulina sin que haya glucosa alta.',
    'Relacionar los metabolitos y la enzima CYP2C9 con el riesgo de hipoglucemia.',
    'Describir por qué la pioglitazona tarda en actuar, hincha y afecta el hueso.',
    'Detectar las interacciones que elevan la pioglitazona.',
    'Decidir cuándo una hinchazón necesita atención el mismo día.',
  ],
  conceptos: [
    { icono: 'DoorOpen', termino: 'Canal de potasio sensible a ATP', definicion: 'Una puerta de la célula beta. Tiene dos piezas: el agujero, llamado Kir6.2, y el receptor de sulfonilurea, llamado SUR1 [1].' },
    { icono: 'Zap', termino: 'Secretagogo', definicion: 'Un medicamento que hace que el páncreas libere insulina.' },
    { icono: 'BookOpen', termino: 'PPAR gamma', definicion: 'Un receptor que vive en el núcleo. Cuando se activa, cambia los genes que la célula lee.' },
    { icono: 'FlaskConical', termino: 'CYP2C8', definicion: 'La enzima del hígado que más desarma la pioglitazona [2].' },
    { icono: 'Recycle', termino: 'Metabolito activo', definicion: 'Un pedazo del medicamento que todavía trabaja. Puede durar más que el original.' },
  ],
  mapa: {
    centro: 'Dos veteranos, dos lugares',
    ramas: [
      { titulo: 'Sulfonilurea', icono: 'DoorOpen', nodos: ['Cierra el canal', 'Actúa rápido', 'CYP2C9'] },
      { titulo: 'Lo que cobra', icono: 'AlertTriangle', nodos: ['Hipoglucemia', 'Peso', 'Efecto que se gasta'] },
      { titulo: 'Pioglitazona', icono: 'BookOpen', nodos: ['Entra al núcleo', 'Tarda semanas', 'CYP2C8'] },
      { titulo: 'Lo que cobra ella', icono: 'Droplets', nodos: ['Líquido', 'Peso', 'Fracturas'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cuarenta y nueve niños y una puerta trabada',
      parrafos: [
        'Para entender la sulfonilurea, primero una historia real.',
        'Hay bebés que nacen con diabetes. Durante años se les trató con insulina para toda la vida. Hasta que se descubrió que muchos tenían un defecto en una sola pieza: la puerta por donde sale el potasio de la célula beta. En ellos esa puerta quedaba **abierta**. Y con la puerta abierta, la célula no se entera de que hay azúcar.',
        'Alguien pensó: tenemos un medicamento viejo que cierra esa puerta. Lo probaron en cuarenta y nueve personas con ese defecto. Cuarenta y cuatro **dejaron la insulina** [3].',
        '¿Qué nos enseña eso? Que la sulfonilurea hace una cosa, y la hace muy bien. Normalmente, la célula beta quema glucosa, produce energía, y esa energía cierra la puerta. Entonces la célula se carga, entra calcio y sale insulina. La sulfonilurea se salta la primera parte. Se mete en la pieza vecina, el receptor SUR1, y **cierra la puerta sin preguntar si hay azúcar** [1].',
        'Para un bebé con la puerta trabada, es una maravilla. Para alguien que se tomó la pastilla y no almorzó, es una hipoglucemia.',
      ],
    },
    {
      titulo: 'Lo que cobra: bajones, kilos y un efecto que se gasta',
      parrafos: [
        'Las sulfonilureas bajan la glucosa con fuerza y cuestan poco. El consenso les reconoce alta eficacia. También dice que el efecto no dura tanto, y que traen hipoglucemia y aumento de peso [4].',
        'El peso tiene una explicación sencilla. La insulina guarda. Si circula más insulina, se guarda más energía. Y quien siente bajones come para que se le pasen.',
        'Para la hipoglucemia, un ensayo la dejó muy clara. Compararon glimepirida con linagliptina durante unos seis años. El corazón terminó igual en los dos grupos. Pero tuvieron hipoglucemia **casi treinta y ocho de cada cien con glimepirida, frente a once con linagliptina** [5].',
        'Ese dato trae dos mensajes. Uno tranquiliza: la glimepirida no dañó el corazón. El otro incomoda: los bajones son parte de su mecanismo, no mala suerte.',
      ],
    },
    {
      titulo: 'Por qué a unas personas las tumba más',
      parrafos: [
        'La misma dosis no pesa igual en todo el mundo. Mira quién la desarma.',
        'En el hígado trabaja una enzima llamada **CYP2C9**. Hay personas que nacen con una versión lenta. En un estudio de Escocia, tener esa versión casi triplicó la probabilidad de una hipoglucemia grave. Con una condición: solo si otra proteína, la que le pasa electrones a la enzima, era la común [6]. La genética rara vez es un interruptor único.',
        'No necesitas un examen de genes para cuidar a alguien. Pero esto explica algo que vas a oír: «A mí con media pastilla me tiembla todo». Puede ser cierto.',
        'La otra mitad está en los pedazos. La **glibenclamida** se convierte en metabolitos que siguen bajando el azúcar, y que salen por el riñón. Si el riñón está cansado, se quedan [7]. Por eso el consenso no la recomienda en enfermedad renal crónica [4].',
        'Y falta lo de siempre: comer menos, tomar alcohol, o recibir un antibiótico o un antifúngico que frene la enzima. Si dispensas una sulfonilurea, pregunta por la comida y por lo que se agregó esta semana.',
      ],
    },
    {
      titulo: 'La que entra al núcleo y se toma su tiempo',
      parrafos: [
        'Pasemos al otro veterano. La **pioglitazona** no toca el páncreas. Entra a la célula, llega al núcleo y activa un receptor llamado PPAR gamma. Es como cambiar el recetario de una cocina: no sale otro plato en cinco minutos, porque hay que cocinar distinto.',
        'Por eso tarda semanas. La célula de grasa empieza a guardar mejor los ácidos grasos. Circulan menos, y el músculo y el hígado vuelven a obedecer a la insulina. Eso se llama **mejorar la sensibilidad a la insulina**.',
        'Tiene méritos. Su efecto dura más que el de una sulfonilurea [4]. En personas que habían tenido un ataque cerebral y tenían resistencia a la insulina, bajó los infartos y los derrames, de casi doce a nueve de cada cien [8].',
        'Y cobra tres cuentas. La primera es el **hueso**: en ese mismo estudio hubo unas cinco fracturas más por cada cien personas en cinco años [9]. La segunda es el **peso**. La tercera es el agua, y esa es la de Serafín.',
      ],
    },
    {
      titulo: 'De dónde sale el agua de los tobillos',
      parrafos: [
        'PPAR gamma no vive solo en la grasa. También está en el riñón. Y ahí la pioglitazona hace que el cuerpo **retenga sal**. Detrás de la sal se queda el agua [10].',
        '¿En qué punto del riñón? Aquí hay una discusión bonita. Un grupo mostró, en ratones, que todo pasaba por un canal de sodio del final del túbulo [11]. Otro grupo quitó ese canal, también en ratones, y los animales se hincharon igual [12]. Hoy se piensa que participan varios tramos [10]. Lo que nadie discute es el resultado.',
        'En un corazón sano, un litro de más incomoda. En un corazón débil, puede ahogar. Al reunir diecinueve ensayos, la insuficiencia cardíaca grave fue más frecuente con pioglitazona, unas dos personas de cada cien, aunque hubo menos infartos y muertes en conjunto [13]. Por eso no se usa en quien ya tiene **insuficiencia cardíaca** [4].',
        'Falta la última pieza. A la pioglitazona la desarma la enzima **CYP2C8**. El gemfibrozilo, que se usa para los triglicéridos, la frena, y la pioglitazona sube a más del triple [2]. Y hay otro medicamento, mucho más común, que hace algo parecido: el **clopidogrel**. En un ensayo pequeño, la duplicó. Un día después de la toma quedaba en la sangre **cuatro veces y media** más que lo normal [14].',
      ],
    },
    {
      titulo: 'Zapatos cuarenta, otra vez',
      parrafos: [
        'Vuelve al hombre de las chanclas. Le pides la bolsa de las pastillas nuevas. Hay aspirina, atorvastatina y **clopidogrel**.',
        'Ahora la historia se arma sola. Durante dos años, su hígado desarmó la pioglitazona sin problema. Hace mes y medio, el clopidogrel ocupó la enzima. La misma tableta empezó a pesar como dos. Y todo eso le cayó a un corazón que acababa de perder músculo en un infarto.',
        'No le hablas de enzimas todavía. Le preguntas lo urgente: ¿se ahoga al caminar?, ¿duerme con más almohadas?, ¿se despierta sin aire? Se queda pensando. «Anoche dormí en la silla». Se te acaba la risa. Eso **no espera a la próxima cita**.',
        'Llamas a su médico con él delante. Le das los datos en cuatro frases: infarto hace seis semanas, clopidogrel nuevo, pioglitazona de siempre, cuatro kilos y ahogo de noche. Y adviertes algo que te importa mucho: el clopidogrel **no se toca**. Cuida el stent, y quitarlo por su cuenta puede tapar la arteria.',
        'Esa tarde lo valoran en urgencias. Tiene insuficiencia cardíaca. Le retiran la pioglitazona y le tratan el líquido. Más adelante el equipo escogerá otro medicamento para la diabetes, uno que ayude al corazón en vez de cargarlo. El consenso pone ahí, de primeros, a los inhibidores de SGLT2 [4]. A él se lo explicas con su propio oficio: el zapato era bueno, pero el pie cambió.',
        'Un mes después entra con zapatos. Cuarenta, de cuero, hechos por él. Su esposa, Saturia, que toma glimepirida, viene detrás con su propia bolsa. «Ahora revíseme las mías», dice.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 4, titulo: 'Dos caminos hacia menos glucosa',
      alt: 'Esquema comparativo: la sulfonilurea cierra el canal en la superficie de la célula beta y libera insulina en poco tiempo. La pioglitazona activa un receptor del núcleo en la grasa y en el riñón, y su efecto útil y su hinchazón vienen del mismo receptor.',
      origen: 'Dos medicamentos, dos lugares de la célula',
      nodos: [
        { dibujo: 'pancreas', titulo: 'Sulfonilurea, en la membrana', efecto: 'Cierra el canal y sale insulina', texto: 'Actúa aunque la glucosa esté normal.', tono: 'alerta' },
        { dibujo: 'grasa', titulo: 'Pioglitazona, en la grasa', efecto: 'Cambia los genes que se leen', texto: 'La insulina que ya existe trabaja mejor.', tono: 'bien' },
        { dibujo: 'rinon', titulo: 'Pioglitazona, en el riñón', efecto: 'Retiene sal y agua', texto: 'Mismo receptor, efecto que no se busca.', tono: 'alto' },
      ],
      resultado: 'El efecto adverso no es un accidente aparte: nace del mismo mecanismo que el beneficio.',
      fuente: 'Elaborado con las referencias [1,4,10].',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'La pioglitazona cuando le ocupan la enzima',
      alt: 'Gráfico de barras de la exposición a pioglitazona. Sola vale uno. Con clopidogrel sube a dos coma una veces y con gemfibrozilo a tres coma dos veces.',
      eje: 'Veces la exposición habitual',
      barras: [
        { etiqueta: 'Pioglitazona sola', valor: 1, rotulo: '1 vez', tono: 'normal' },
        { etiqueta: 'Con clopidogrel', valor: 2.1, rotulo: '2,1 veces', tono: 'alerta' },
        { etiqueta: 'Con gemfibrozilo', valor: 3.2, rotulo: '3,2 veces', tono: 'alto' },
      ],
      nota: 'Dos ensayos con 10 y 12 voluntarios sanos y una dosis única de 15 mg. Midieron concentraciones, no hinchazón.',
      fuente: 'Elaborado con las referencias [2,14].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Sulfonilurea y pioglitazona, frente a frente',
      alt: 'Tabla que compara las dos familias. La sulfonilurea causa hipoglucemia y se gasta con los años. La pioglitazona no la causa sola y dura más, pero retiene líquido, sube el peso y aumenta fracturas.',
      columnas: ['Pregunta', 'Sulfonilurea', 'Pioglitazona'],
      filas: [
        ['¿A qué se pega?', 'Receptor SUR1 del canal de potasio', 'PPAR gamma, en el núcleo'],
        ['¿Quién la desarma?', 'CYP2C9', 'CYP2C8 y, en menor parte, CYP3A4'],
        ['¿Hipoglucemia sola?', 'Sí, es su riesgo principal', 'No'],
        ['¿Peso?', 'Sube', 'Sube, en parte por agua'],
        ['¿Dura el efecto?', 'Menos', 'Más'],
        ['¿Dónde no va?', 'Glibenclamida en enfermedad renal crónica', 'Insuficiencia cardíaca'],
        ['¿Qué se pregunta?', 'Si comió y qué antibiótico toma', 'Peso, tobillos, ahogo, fracturas'],
      ],
      fuente: 'Elaborada con las referencias [1,2,4,6,9].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Hinchazón con ahogo no es «cosa de la edad»',
      texto: 'En quien toma pioglitazona, subir rápido de peso, hincharse, ahogarse o necesitar más almohadas pide valoración ese mismo día. Y el clopidogrel de un stent no se suspende sin el médico.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Alguien tomó su glimepirida a las siete, salió corriendo y no desayunó. A las once tiembla y suda. ¿Qué lo explica mejor?',
      opciones: [
        { texto: 'El canal se cerró por el medicamento, sin que hubiera comida', correcta: true, retro: 'Eso es. La célula beta soltó insulina porque la puerta se cerró, no porque hubiera azúcar.' },
        { texto: 'El receptor del núcleo se activó demasiado rápido esa mañana', correcta: false, retro: 'Ese receptor es de la pioglitazona, y tarda semanas en notarse.' },
        { texto: 'El riñón botó azúcar en la orina por culpa del medicamento', correcta: false, retro: 'Eso describe a los inhibidores de SGLT2, que son otra familia.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una mujer con filtración de 35 toma glibenclamida y tiene bajones de madrugada. ¿Qué parte de la farmacocinética sospechas?',
      opciones: [
        { texto: 'Que la glibenclamida no se está absorbiendo en el intestino', correcta: false, retro: 'Si no se absorbiera, la glucosa subiría. Aquí pasa lo contrario.' },
        { texto: 'Que sus metabolitos activos se acumulan por el riñón', correcta: true, retro: 'Correcto. Siguen bajando la glucosa horas después. Se reporta hoy a quien la formula.' },
        { texto: 'Que la enzima CYP2C8 está trabajando más de lo normal', correcta: false, retro: 'Esa enzima desarma la pioglitazona. La sulfonilurea depende de la CYP2C9.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Una persona estable con pioglitazona recibe una fórmula para los triglicéridos. ¿Cuál medicamento te hace llamar?',
      opciones: [
        { texto: 'Fenofibrato', correcta: false, retro: 'Es otro fibrato, pero el que frena con fuerza la enzima CYP2C8 en estos estudios es el gemfibrozilo.' },
        { texto: 'Atorvastatina', correcta: false, retro: 'No es la que triplica la pioglitazona. Se usa con frecuencia en estas mismas personas.' },
        { texto: 'Gemfibrozilo', correcta: true, retro: 'Sí. Triplica la exposición a pioglitazona. Vale la pena preguntar por una alternativa.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Revisa una sulfonilurea por dentro',
      texto: 'Abre la monografía de la gliclazida y busca dos cosas: quién la desarma y qué pasa con sus metabolitos.',
      boton: 'Consultar la gliclazida', ruta: '/vademecum/gliclazida',
    },
    {
      titulo: 'Practica un bajón de verdad',
      texto: 'Resuelve el caso de hipoglucemia y busca la causa, no solo el azúcar que la corrige.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/hipoglucemia',
    },
  ],
  ejemploResuelto: {
    titulo: 'La bolsa de Saturia',
    enunciado: 'Saturia tiene 64 años y toma metformina y glimepirida. Su filtración es de 74. Ayer le formularon fluconazol por siete días. Ha comido poco, porque le duele la boca. No ha tenido bajones.',
    pasos: [
      { titulo: 'Ubica la enzima', accion: 'Recuerdas que la glimepirida la desarma la CYP2C9 y buscas qué hace el fluconazol con ella.', porque: 'El fluconazol la frena. La monografía de la gliclazida, de la misma familia, lo nombra entre los que potencian la hipoglucemia.' },
      { titulo: 'Suma los riesgos', accion: 'Escribes tres: medicamento frenado, comida escasa y siete días por delante.', porque: 'Cada uno solo es manejable. Juntos hacen probable un bajón.' },
      { titulo: 'Avisa antes', accion: 'Llamas a quien formuló y planteas la pregunta: ¿se cambia el antifúngico, se ajusta la glimepirida o se vigila más?', porque: 'Son tres salidas razonables. La decisión es de quien formula, y necesita el dato a tiempo.' },
      { titulo: 'Prepara a la persona', accion: 'Repasas con ella las señales, le pides medirse la glucosa y acuerdan qué azúcar tener a la mano.', porque: 'La sulfonilurea dura muchas horas. Si hay un bajón, puede repetirse.' },
    ],
    conclusion: 'No había ningún síntoma, y ese era el mejor momento para actuar. La interacción se encontró en la bolsa y no en urgencias.',
  },
  practica: {
    titulo: 'Cuatro tobillos', objetivo: [3, 4, 5],
    enunciado: 'Todos toman pioglitazona. A: se hinchó un poco a la tercera semana, respira bien, no tiene enfermedad del corazón. B: se hinchó de repente en una sola pierna, con dolor. C: hinchazón en ambas y ahogo al subir la escalera; empezó gemfibrozilo hace un mes. D: no está hinchada, pero se fracturó la muñeca al caer de su altura.',
    preguntas: [
      '¿Quiénes necesitan valoración hoy mismo?',
      '¿Qué interacción hay y qué hace?',
      '¿Qué harías con A y con D?',
    ],
    pistas: [
      'Una pierna sola con dolor no se parece a una retención de líquidos.',
      'Busca la enzima CYP2C8.',
      'La lista de cuentas de la pioglitazona tiene tres renglones.',
    ],
    solucion: [
      'B y C. La hinchazón dolorosa de una sola pierna hace pensar en un coágulo. La de C, con ahogo, en insuficiencia cardíaca.',
      'El gemfibrozilo frena la CYP2C8 y triplica la exposición a la pioglitazona.',
      'A se comunica pronto a quien la formula: hay que pesarla, revisar el corazón y decidir si sigue.',
      'D también se reporta. La fractura por una caída leve cambia el balance del medicamento, aunque no duela nada más.',
    ],
  },
  caso: {
    titulo: 'La pastilla del corazón', objetivo: [5, 4],
    contexto: 'Un hombre con stent reciente leyó en internet que el clopidogrel «sube» su pioglitazona. Tiene los tobillos algo hinchados, respira bien y no ha subido de peso. «Entonces dejo el clopidogrel, ¿cierto?».',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que sí, y que vuelva a tomarlo cuando se deshinche', correcta: false, retro: 'Es peligroso. Interrumpirlo puede tapar el stent. La hinchazón tiene otra solución.' },
      { texto: 'Que siga con las dos, porque la hinchazón leve es normal', correcta: false, retro: 'No es urgente, pero tampoco se ignora. Hay una interacción conocida y un corazón que acaba de sufrir.' },
      { texto: 'Que no lo deje, y que hoy avisarán por la pioglitazona', correcta: true, retro: 'Correcto. El clopidogrel protege el stent. La que se puede cambiar es la pioglitazona, y lo decide su médico.' },
    ],
  },
  errores: [
    { error: 'Decir que la hipoglucemia por sulfonilurea ocurre «porque la persona se descuidó».', correccion: 'Está en el mecanismo: el canal se cierra haya o no haya comida [1]. Se educa sin culpar.' },
    { error: 'Esperar que la pioglitazona baje la glucosa en pocos días.', correccion: 'Actúa cambiando los genes que la célula lee. Hay que darle semanas antes de decir que no sirve.' },
    { error: 'Tratar la hinchazón por pioglitazona como un problema de sal en la comida.', correccion: 'El medicamento hace que el riñón retenga sal [10]. Hay que revisar el corazón, las interacciones y si debe continuar.' },
    { error: 'Buscar interacciones de la pioglitazona solo en los medicamentos para la diabetes.', correccion: 'Las que más pesan vienen de otras cajas: el gemfibrozilo y el clopidogrel [2,14].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué enseñan los niños con el canal abierto sobre las sulfonilureas?', respuesta: 'Que cierran la puerta del potasio por un camino que no depende de la glucosa. Por eso 44 de 49 dejaron la insulina.' },
    { objetivo: 2, pregunta: '¿Por qué se evita la glibenclamida en enfermedad renal crónica?', respuesta: 'Porque sus metabolitos siguen bajando la glucosa y salen por el riñón. Si este filtra poco, se acumulan.' },
    { objetivo: 3, pregunta: '¿Cuáles son las tres cuentas que cobra la pioglitazona?', respuesta: 'Retención de líquido, aumento de peso y fracturas.' },
    { objetivo: 4, pregunta: '¿Qué dos medicamentos frenan el desarme de la pioglitazona?', respuesta: 'El gemfibrozilo, que la triplica, y el clopidogrel, que la duplica.' },
    { objetivo: 5, pregunta: '¿Qué frase de Serafín cambió la prioridad?', respuesta: '«Anoche dormí en la silla». Necesitar dormir sentado sugiere que el corazón no está pudiendo con el líquido.' },
  ],
  resumen: [
    'La sulfonilurea cierra el canal de potasio y libera insulina aunque no haya comida.',
    'La enzima CYP2C9, el riñón, el ayuno y otros medicamentos deciden a quién le causa bajones.',
    'La pioglitazona trabaja en el núcleo: tarda en actuar, dura más y no causa hipoglucemia sola.',
    'Retiene sal y agua. No se usa en insuficiencia cardíaca.',
    'Clopidogrel y gemfibrozilo la elevan. El clopidogrel de un stent no se suspende por eso.',
  ],
  keywords: ['sulfonilureas', 'pioglitazona', 'glibenclamida', 'glimepirida', 'canal KATP', 'SUR1', 'CYP2C8', 'CYP2C9', 'clopidogrel', 'hipoglucemia', 'edema', 'PPAR gamma'],
  referencias: [sur1, jaakkola, pearson, consenso, carolina, porCyp, jonsson, iris, viscoli, beltowski, guan, vallon, lincoff, itkonen],
};
