/**
 * Fuentes consultadas el 22-dic-2026 en PubMed y PubMed Central (ver fuentes.mjs).
 *
 * Texto completo: Fontana 2023 (AASLD), Ghallab 2019. Las partes que se citan: Godoy
 * 2013, Järvinen 2022, Jaeschke 2021. Solo el resumen: Zanger 2013 y Verbeeck 2008.
 * No se abrió ninguna ficha técnica de acetaminofén: el límite de 4 g en 24 horas
 * sale de la guía de la AASLD.
 *
 * Los experimentos de Ghallab son en ratones y así se dice en la clase.
 *
 * Cálculos propios: Domitila, 2 × 500 mg × 4 tomas = 4.000 mg, más 3 sobres × 500 mg
 * = 1.500 mg; total 5.500 mg al día. Fabricio, 650 × 4 + 325 × 6 = 4.550 mg al día.
 * Ejemplo resuelto: 1.000 × 3 = 3.000 mg; con 2 sobres de 500 mg, 4.000 mg.
 *
 * Domitila y las demás personas son ficticias.
 */
import { GODOY, VERBEECK, ZANGER, JARVINEN, GHALLAB, JAESCHKE, AASLD } from './fuentes.mjs';

export default {
  titulo: 'Introducción: el hígado como órgano de biotransformación',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Hasta aquí hemos seguido a los medicamentos por el tubo digestivo. Hoy cruzamos la pared del intestino y llegamos al hígado. Vas a acompañar a una tableta de acetaminofén desde la boca hasta la orina. Al final sabrás qué responderle a quien te pide algo para limpiarse el hígado.' },
  objetivo: 'El objetivo de esta clase es que entiendas cómo el hígado transforma y despacha un fármaco, por qué dos personas lo hacen a distinto ritmo, y cuándo ese mismo trabajo termina fabricando un tóxico.',
  gancho: {
    titulo: 'Un jugo para limpiar el hígado',
    texto: 'Falta poco para el carnaval y Domitila, modista en Pasto, cose hasta la madrugada. Hace cuatro días le duele una muela. Toma acetaminofén a horario y, como además tiene gripa, se ayuda con unos sobres de limón caliente. Hoy entra a tu farmacia con la boca amarga y casi sin haber comido. «Véndame uno de esos jugos para limpiar el hígado», te dice. «Con tanta pastilla debe estar sucio». Tiene razón en preocuparse por su hígado. Pero el problema no es la mugre, y el jugo no lo va a resolver. ¿Qué le preguntarías antes de venderle cualquier cosa?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicamentos.webp', ancho: 1920, alto: 815,
      alt: 'Un farmacéutico de bata blanca lee la caja de un medicamento frente a una estantería.',
      pie: 'Leer el componente activo de cada caja es el primer paso para saber cuánto acetaminofén toma una persona en realidad.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/enzimas-alrededor-de-venas-centrales.webp', ancho: 723, alto: 347,
      alt: 'Reconstrucción en tres dimensiones del hígado de dos ratones: las enzimas, en amarillo, rodean las venas centrales, en rojo, y se alejan de las venas porta, en verde.',
      pie: 'Dos hígados de ratón reconstruidos por computador. En rojo, las venas centrales. En verde, las venas porta. En amarillo, una enzima CYP, la 2E1. A la izquierda, un hígado sano: el amarillo forma parches anchos alrededor de lo rojo. A la derecha, el de un ratón que recibió un tóxico durante seis meses: los parches se adelgazan. Es un experimento en animales. Sirve para ver dónde trabajan las enzimas, no para calcular una dosis.',
      credito: { fuente: 'Ghallab A, Myllys M, H. Holland C, et al. Cells. 2019;8(12):1556, figura 5', url: 'https://doi.org/10.3390/cells8121556', licencia: 'CC BY 4.0', cambios: 'Recorte de dos paneles, sin rótulos.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/vena-central-y-bilis-en-el-higado.webp', ancho: 750, alto: 563,
      alt: 'Tejido de hígado humano al microscopio. Una punta de flecha señala una vena central y una flecha señala depósitos pardos de bilis entre las células.',
      pie: 'Hígado humano al microscopio. La punta de flecha marca una vena central. La flecha marca manchas pardas: es bilis que no pudo salir. La muestra es de un hombre de 51 años que perdió conductos biliares, y los autores lo atribuyeron al infliximab. Un solo caso no dice cuánto riesgo hay. Muestra qué ocurre cuando una de las dos salidas se cierra.',
      credito: { fuente: 'Eiswerth MJ, Heckroth MA, Ismail A, et al. Cureus. 2022;14(2):e21940, figura 2', url: 'https://doi.org/10.7759/cureus.21940', licencia: 'CC BY 3.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Por qué crees que una tableta tragada puede llegar a la sangre en menor cantidad que la misma dosis inyectada?',
      respuesta: 'Porque lo que se absorbe en el intestino pasa primero por el hígado, y allí una parte se transforma antes de circular. Lo verás en la sección 1.',
    },
    {
      pregunta: 'Cuando el hígado transforma un fármaco, ¿el resultado es siempre inofensivo?',
      respuesta: 'No siempre. Casi todo sale inactivo, pero algunos fármacos producen un intermediario que daña la célula. El acetaminofén es el mejor ejemplo, y lo verás en la sección 5.',
    },
  ],
  objetivos: [
    'Explicar el efecto de primer paso y el recorrido de un fármaco dentro del hígado.',
    'Diferenciar las reacciones de fase I y de fase II, y las dos salidas de sus productos.',
    'Explicar cómo una dosis alta de acetaminofén se vuelve tóxica.',
    'Calcular el acetaminofén total de varios productos y decidir cuándo remitir.',
  ],
  conceptos: [
    { icono: 'Microscope', termino: 'Hepatocito', definicion: 'La célula que hace casi todo el trabajo del hígado. Transforma fármacos y fabrica la mayoría de las proteínas de la sangre, entre ellas la albúmina [1].' },
    { icono: 'Filter', termino: 'Primer paso', definicion: 'La parte de una dosis oral que el hígado retira antes de que llegue al resto del cuerpo. Si la sangre se desvía y no pasa por él, queda más fármaco circulando [2].' },
    { icono: 'Wrench', termino: 'Citocromos P450 (CYP)', definicion: 'Familia de enzimas que modifica fármacos. El ser humano tiene 57, pero cerca de una docena se encarga de la mayoría de los medicamentos [3].' },
    { icono: 'Package', termino: 'Conjugación', definicion: 'Unir el fármaco a una molécula que lo hace soluble en agua, como el ácido glucurónico o el sulfato. Lo que resulta suele quedar inactivo [4].' },
  ],
  mapa: {
    centro: 'Un fármaco en el hígado',
    ramas: [
      { titulo: 'Entra', icono: 'Route', nodos: ['Del intestino, por la vena porta', 'Primer paso', 'Lobulillo'] },
      { titulo: 'Se transforma', icono: 'Wrench', nodos: ['Fase I: CYP', 'Fase II: conjugación', 'Genes, enfermedad y otros fármacos'] },
      { titulo: 'Sale', icono: 'Waves', nodos: ['A la orina', 'A la bilis', 'Puede reabsorberse'] },
      { titulo: 'Puede dañar', icono: 'AlertTriangle', nodos: ['Acetaminofén en exceso', 'NAPQI', 'Glutatión agotado'] },
    ],
  },
  secciones: [
    {
      titulo: 'El peaje entre el intestino y el cuerpo',
      parrafos: [
        'Domitila imagina el hígado como un colador que se llena de mugre. Si fuera así, tendría sentido lavarlo. Pero un colador solo retiene, y el hígado hace algo distinto: **transforma**. Toma una sustancia y la convierte en otra que el cuerpo puede botar.',
        'Para eso está en el lugar justo. La sangre que sale del intestino no va directo al corazón. Pasa antes por la vena porta, que desemboca en el hígado. Es como un peaje obligatorio: todo lo que Domitila traga y absorbe tiene que cruzarlo.',
        'Algunos fármacos dejan casi toda la dosis en ese peaje. Los llamamos de **alta extracción**. Tragados, llega poco a la sangre; inyectados, llega todo. Por eso la dosis oral y la intravenosa de un mismo medicamento pueden ser tan distintas. Y por eso, si aparece un atajo que evita el hígado, esos fármacos suben de golpe [2]. En la próxima clase verás que la cirrosis abre justamente esos atajos.',
        'El acetaminofén cruza mejor el peaje, pero no se libra: tarde o temprano, casi todo termina transformado aquí. Entremos con él.',
      ],
    },
    {
      titulo: 'Un millón de manzanas iguales',
      parrafos: [
        'Mira el hígado desde un avión y parece liso. Bájate al microscopio y encontrarás una ciudad muy ordenada. Está hecha de manzanas de seis lados llamadas **lobulillos**. Miden cerca de un milímetro de ancho y son alrededor de un millón [1].',
        'En las esquinas de cada manzana llega la sangre, por una rama de la vena porta y otra de la arteria. En el centro hay un desagüe: la **vena central**. Entre la esquina y el centro la sangre avanza despacio, por callecitas muy finas. A lado y lado de esas calles viven los hepatocitos, que la tocan por ambas caras [1]. Ninguna molécula pasa sin tener una célula al lado.',
        'No todas las células de la calle hacen lo mismo. Las de la esquina reciben la sangre con más oxígeno. Las del centro la reciben al final, con menos oxígeno, y guardan muchas de las enzimas que transforman fármacos [1]. En ratones se ve con claridad: varias de esas enzimas rodean la vena central [5].',
        'Ese detalle explica algo que te servirá más adelante. Si una enzima convierte un fármaco en veneno, el daño aparece donde está la enzima. Cuando el acetaminofén mata células, empieza alrededor del centro de la manzana [6].',
      ],
    },
    {
      titulo: 'Primer taller: cambiarle una pieza',
      parrafos: [
        'La tableta de Domitila ya es una molécula dentro del hepatocito. ¿Por qué no sale tal cual por la orina? Porque muchos fármacos son amigos de la grasa. Eso les ayuda a atravesar el intestino, pero también a quedarse. Para despacharlos hay que volverlos amigos del agua.',
        'El trabajo suele hacerse en dos talleres. En el primero, llamado **fase I**, se le cambia una pieza a la molécula. A veces basta con eso para apagarla. Otras veces queda activa todavía, y hay fármacos que solo empiezan a funcionar después de este cambio.',
        'Los operarios más conocidos de este taller son los **citocromos P450**, o CYP. Hay 57 en el ser humano, pero trabajan muy desigual. Cerca de una docena, de las familias 1, 2 y 3, se encarga de entre el 70 y el 80 % de los medicamentos que usamos. En el hígado abundan sobre todo el CYP3A4 y el 2C9 [3].',
        'Que tantos fármacos dependan de tan pocas enzimas trae un problema: se forman filas. Si dos medicamentos necesitan la misma, uno puede frenar al otro. También hay fármacos que hacen fabricar más enzima. Y algunas personas nacen con una versión lenta o rápida de ciertas CYP. La edad y la enfermedad también cambian el ritmo [3]. Por eso la misma tableta no dura lo mismo en dos cuerpos.',
      ],
    },
    {
      titulo: 'Segundo taller y dos puertas de salida',
      parrafos: [
        'En la **fase II** no se cambia una pieza: se pega otra. Es como ponerle a la molécula una etiqueta de envío. La etiqueta más usada es el ácido glucurónico. La sigue el sulfato. El resultado casi siempre es inactivo y se disuelve bien en agua [4].',
        'Los números de estos talleres sorprenden. La unión con glucurónico es la vía principal de cerca del 12 % de los fármacos, y la unión con sulfato, de apenas el 1 %. No todo pasa por los dos talleres, ni en ese orden. Algunas moléculas van directo al segundo [4].',
        'El acetaminofén es de esos. La mayor parte de una dosis normal recibe su etiqueta de una vez, sin pasar por las CYP [7].',
        'Ya etiquetada, la molécula necesita una puerta. Como ahora le cuesta atravesar la membrana, unas proteínas transportadoras la sacan [4]. Hay dos salidas. Una da a la sangre y termina en el riñón y la orina. La otra da a un canal finísimo que lleva a la **bilis** y de ahí al intestino.',
        'La segunda puerta tiene una curiosidad. En el intestino, el fármaco puede perder la etiqueta y absorberse otra vez [4]. Vuelve por la vena porta y repite la vuelta. Se llama **circulación enterohepática** y explica por qué algunos medicamentos duran más de lo esperado.',
      ],
    },
    {
      titulo: 'El día que el taller fabrica un veneno',
      parrafos: [
        'Sigamos con Domitila. De cada dosis normal, entre un 5 y un 10 % del acetaminofén no recibe etiqueta. Lo toma una CYP, sobre todo la 2E1, y lo convierte en **NAPQI**, una molécula agresiva. En dosis normales no pasa nada, porque la célula tiene un extintor: el **glutatión**. Se pega al NAPQI y lo apaga [7].',
        'Ahora sube la dosis. Las etiquetas alcanzan hasta cierto punto; el sobrante se va por la CYP y aparece más NAPQI. El glutatión se gasta más rápido de lo que se repone. Cuando se acaba, el NAPQI se pega a las proteínas de la propia célula, incluidas las de sus centrales de energía, y la célula muere [7].',
        'Fíjate en lo que esto significa. El hígado de Domitila no está sucio: está trabajando de más y se le puede estar acabando el extintor. Hay otro detalle que pesa: lleva días casi sin comer. El ayuno y la desnutrición bajan las reservas de glutatión. El alcohol y algunos fármacos, por su parte, aumentan la producción de NAPQI [6].',
        'La guía estadounidense pone el límite de alarma en más de 4 gramos en 24 horas, o dosis excesivas durante varios días. Y advierte algo que verás en el mostrador: muchas sobredosis no son intencionales. Aparecen con el dolor de varios días o con la gripa, cuando la persona toma varios productos sin saber que todos traen lo mismo [6].',
      ],
    },
    {
      titulo: 'Lo que Domitila se lleva a cambio del jugo',
      parrafos: [
        'Le pides que te muestre todo lo que toma. Saca una caja de tabletas de 500 miligramos: dos cada seis horas. Eso suma **4 gramos** al día. Luego saca los sobres de limón. Tú lees la letra pequeña: cada uno trae otros 500 miligramos de acetaminofén, y se toma tres. Son 1,5 gramos más. En total, **5,5 gramos** diarios durante cuatro días, con el estómago casi vacío.',
        'Aquí no hay jugo que valga. Le explicas que los dos productos traen el mismo analgésico, que no debe tomar ni una dosis más de ninguno, y que necesita una valoración médica hoy mismo, por urgencias. Allá le medirán las enzimas del hígado y la coagulación. Existe un antídoto, la N-acetilcisteína, que protege mucho mejor cuando empieza pronto [6]. Por eso no conviene esperar a que se ponga amarilla.',
        '¿Y si solo tuviera la boca amarga? Tampoco le venderías la limpieza. El hígado no guarda los fármacos como mugre: los transforma y los despacha por la orina y la bilis. Lo que sí lo cuida es no pasarse de dosis, no juntar productos repetidos y contar siempre qué suplementos toma, porque algunos también lo lesionan [6].',
        'Domitila guarda los sobres y llama a su sobrina para que la acompañe. Tú te quedas con una idea para toda esta unidad: si el hígado es un taller, hay que preguntar dos cosas. Qué pasa con los fármacos cuando el taller está dañado, que es el tema de las próximas dos clases. Y qué pasa cuando es el fármaco el que daña el taller, que viene después.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Los dos talleres y las dos salidas',
      alt: 'La fase I modifica la molécula, la fase II le une otra que la hace soluble en agua, y los transportadores la llevan a la orina o a la bilis.',
      columnas: ['Etapa', 'Qué le hace al fármaco', 'Quién lo hace', 'Cómo queda'],
      filas: [
        ['Fase I', 'Le cambia una pieza', 'Sobre todo las CYP [3,4]', 'Inactivo, activo o, a veces, tóxico'],
        ['Fase II', 'Le une glucurónico o sulfato', 'Las enzimas UGT y SULT [4]', 'Casi siempre inactivo y soluble en agua'],
        ['Salida a la sangre', 'Lo saca del hepatocito', 'Proteínas transportadoras [4]', 'Termina en la orina'],
        ['Salida a la bilis', 'Lo saca por el otro lado', 'Proteínas transportadoras [4]', 'Va al intestino y puede reabsorberse'],
      ],
      nota: 'UGT y SULT son las siglas en inglés de las enzimas que unen glucurónico y sulfato.',
      fuente: 'Zanger y Schwab 2013 [3]; Järvinen y colaboradores 2022 [4].',
    },
    {
      tipo: 'esquema', despuesDe: 5,
      titulo: 'Los caminos del acetaminofén',
      alt: 'El acetaminofén se etiqueta y sale en su mayor parte; una fracción pequeña se vuelve NAPQI, que el glutatión apaga mientras alcance.',
      origen: 'Acetaminofén en el hepatocito',
      nodos: [
        { icono: 'Package', titulo: 'Etiqueta directa', efecto: 'La mayor parte', texto: 'Se une a glucurónico o sulfato y sale sin hacer daño [7].', tono: 'bien' },
        { icono: 'Flame', titulo: 'Paso por la CYP2E1', efecto: '5 a 10 %', texto: 'Se convierte en NAPQI, un intermediario agresivo [7].', tono: 'alerta' },
        { icono: 'ShieldCheck', titulo: 'Glutatión', efecto: 'El extintor', texto: 'Apaga el NAPQI. Baja con el ayuno y la desnutrición [6,7].', tono: 'normal' },
        { icono: 'AlertTriangle', titulo: 'Glutatión agotado', efecto: 'Muerte celular', texto: 'El NAPQI se pega a las proteínas de la célula [7].', tono: 'alto' },
      ],
      resultado: 'La misma tableta es segura o tóxica según la dosis y el glutatión disponible.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Sin síntomas no significa sin daño',
      texto: 'Tras una sobredosis única, las náuseas aparecen en las primeras 12 a 24 horas y lo peor llega cerca del tercer día [6]. Quien se siente bien hoy puede estar enfermo mañana. Una dosis excesiva se remite el mismo día, aunque la persona no tenga molestias.',
    },
    {
      tipo: 'grafico', despuesDe: 6,
      titulo: 'La cuenta de Domitila en un día',
      alt: 'Las tabletas suman 4 gramos y los sobres 1,5; el total de 5,5 gramos pasa el límite de 4 gramos.',
      eje: 'Gramos de acetaminofén en 24 horas',
      barras: [
        { etiqueta: 'Tabletas', valor: 4, rotulo: '4,0 g', tono: 'alerta' },
        { etiqueta: 'Sobres para la gripa', valor: 1.5, rotulo: '1,5 g', tono: 'normal' },
        { etiqueta: 'Total', valor: 5.5, rotulo: '5,5 g', tono: 'alto' },
      ],
      referencia: { valor: 4, texto: 'Límite de alarma: 4 g' },
      nota: 'Caso ficticio. Cada sobre del ejemplo trae 500 mg; el contenido cambia entre marcas y hay que leerlo.',
      fuente: 'Cálculo propio. Límite: guía de la AASLD 2023 [6].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un fármaco de alta extracción se da por la boca a alguien cuya sangre intestinal evita el hígado por un atajo. ¿Qué esperas?',
      opciones: [
        { texto: 'Que llegue menos fármaco a la sangre general.', correcta: false, retro: 'Sería al revés. El hígado era quien retiraba buena parte de la dosis; si la sangre lo evita, se retira menos.' },
        { texto: 'Que llegue más fármaco a la sangre general.', correcta: true, retro: 'Al saltarse el peaje se pierde el efecto de primer paso y sube la cantidad que circula [2].' },
        { texto: 'Que el fármaco no se absorba en el intestino.', correcta: false, retro: 'La absorción ocurre en la pared del intestino, antes del atajo. Lo que cambia es lo que pasa después.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: '¿Para qué sirve unirle ácido glucurónico a un fármaco?',
      opciones: [
        { texto: 'Para que se disuelva en agua y pueda salir.', correcta: true, retro: 'La etiqueta lo hace soluble y casi siempre lo inactiva. Luego un transportador lo lleva a la orina o a la bilis [4].' },
        { texto: 'Para que cruce mejor la pared del intestino.', correcta: false, retro: 'Es lo contrario: unido al glucurónico le cuesta cruzar membranas y necesita transportadores.' },
        { texto: 'Para que las CYP lo reconozcan más rápido.', correcta: false, retro: 'La unión es una vía aparte. Muchos fármacos, como el acetaminofén, la usan sin pasar por las CYP.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Por qué el ayuno de Domitila empeora su riesgo?',
      opciones: [
        { texto: 'Porque el estómago vacío impide absorber la tableta.', correcta: false, retro: 'La tableta se absorbe. El problema está después, dentro del hepatocito.' },
        { texto: 'Porque el ayuno apaga las enzimas CYP del hígado.', correcta: false, retro: 'Si se apagaran, habría menos NAPQI. Lo que falta es con qué neutralizarlo.' },
        { texto: 'Porque queda menos glutatión para apagar el NAPQI.', correcta: true, retro: 'El ayuno y la desnutrición bajan las reservas del extintor [6]. Con menos glutatión, una dosis menor puede hacer daño.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Revisa la monografía del acetaminofén', texto: 'Mira las presentaciones, las dosis y las advertencias. Fíjate en cuántos productos combinados lo incluyen.', boton: 'Ver la monografía', ruta: '/vademecum/acetaminofen' },
    { titulo: 'Practica con una intoxicación', texto: 'Un caso clínico completo de sobredosis de acetaminofén, para decidir paso a paso.', boton: 'Resolver el caso', ruta: '/casos-clinicos/intoxicacion-por-acetaminofen' },
  ],
  ejemploResuelto: {
    titulo: 'La lista de Olmedo',
    enunciado: 'Olmedo repara acordeones y tiene una lumbalgia. Toma una tableta de acetaminofén de 1.000 mg cada ocho horas. Come bien, no bebe alcohol y no tiene enfermedades. Hoy amaneció con gripa y quiere llevar unos sobres que traen 500 mg de acetaminofén cada uno. Piensa tomarse dos al día. ¿Se los vendes?',
    pasos: [
      { titulo: 'Suma lo que ya toma', accion: '1.000 mg por tres tomas son **3.000 mg** al día.', porque: 'La cuenta se hace por día completo, no por toma.' },
      { titulo: 'Suma lo que quiere agregar', accion: 'Dos sobres de 500 mg son 1.000 mg. El total sería de **4.000 mg**.', porque: 'Queda justo en el límite. Un sobre más lo pasaría [6].' },
      { titulo: 'Mira lo que baja su defensa', accion: 'Come bien, no bebe y no toma otros fármacos.', porque: 'El ayuno, el alcohol y algunos medicamentos hacen peligrosa una dosis menor [6]. Con gripa podría dejar de comer.' },
      { titulo: 'Busca una salida más simple', accion: 'Ofrécele tratar los síntomas de la gripa con un producto **sin acetaminofén**.', porque: 'La tableta que ya toma le cubre el malestar y la fiebre. Repetirla solo le quita margen.' },
    ],
    conclusion: 'No necesitas prohibirle nada ni asustarlo. Le muestras la cuenta, le explicas que el sobre repite lo que ya toma, y le das una regla: antes de abrir cualquier producto para la gripa, busca la palabra acetaminofén en la caja.',
  },
  practica: {
    titulo: 'La bolsa de Fabricio', objetivo: [3, 4],
    enunciado: 'Fabricio es celador nocturno y tiene una migraña que no cede. En los últimos dos días ha tomado acetaminofén de 650 mg cada seis horas. Además, un producto para la migraña con 325 mg de acetaminofén por tableta: seis al día. Bebe varias cervezas casi todas las noches. Se siente cansado, nada más. Te pide otra caja.',
    preguntas: [
      '¿Cuánto acetaminofén toma en 24 horas?',
      '¿Qué dato de su historia aumenta el peligro, y por qué?',
      '¿Qué haces: vendes, cambias o remites?',
    ],
    pistas: [
      'Cuenta primero cuántas tomas caben en un día si son cada seis horas.',
      'Recuerda qué hace el alcohol con la producción de NAPQI.',
      'Compara el total con el límite de la guía y piensa cuántos días lleva.',
    ],
    solucion: [
      '**La cuenta.** 650 mg por 4 tomas son 2.600 mg. 325 mg por 6 tabletas son 1.950 mg. En total, **4.550 mg al día**, por encima de los 4 gramos.',
      '**El alcohol.** El consumo de alcohol aumenta la producción de NAPQI [6]. Su margen es menor que el de otra persona con la misma dosis.',
      '**Remites hoy.** Lleva dos días pasado del límite y tiene un factor que empeora el riesgo. El cansancio solo no lo descarta ni lo confirma: hacen falta exámenes. No debe tomar más acetaminofén mientras lo valoran.',
      'Anota los nombres, las dosis y las horas, para que en urgencias no empiecen de cero.',
    ],
  },
  caso: {
    titulo: 'La mamá de un compañero', objetivo: [1, 4],
    contexto: 'Un compañero te escribe. Su mamá, sana y de 60 años, empezó un «té depurativo» de varias plantas para limpiar el hígado. Lo tomará durante un mes. Toma además un medicamento para la presión. Pregunta si el té le hace daño o si le hace bien.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que lo siga tomando: si es de plantas, al menos no le hará daño al hígado.', correcta: false, retro: 'Que sea de plantas no lo hace inofensivo. Hay productos herbales que lesionan el hígado, y las mezclas son difíciles de evaluar [6].' },
      { texto: 'Que lo suspenda y averigüen qué plantas trae, porque el hígado no se limpia.', correcta: true, retro: 'No hay beneficio que esperar y sí un riesgo posible. Con la lista de plantas podrás buscar toxicidad e interacciones con su medicamento.' },
      { texto: 'Que lo tome separado dos horas de su medicamento para que no se junten.', correcta: false, retro: 'Separar las horas no evita que compartan las mismas enzimas del hígado, que siguen ocupadas mucho después.' },
      { texto: 'Que suspenda el medicamento de la presión durante el mes que dure el té.', correcta: false, retro: 'Dejaría un tratamiento necesario por un producto sin beneficio demostrado. El orden es al revés.' },
    ],
  },
  errores: [
    { error: 'Creer que el hígado guarda los fármacos como basura.', correccion: 'Los transforma y los envía a la orina o a la bilis. No hay un depósito que lavar.' },
    { error: 'Pensar que la fase I siempre va antes que la fase II.', correccion: 'Muchos fármacos van directo a la conjugación. El acetaminofén lo hace en su mayor parte [7].' },
    { error: 'Contar el acetaminofén por producto y no por día.', correccion: 'Suma todas las cajas y todos los sobres de las últimas 24 horas. La sobredosis no intencional suele venir de productos repetidos [6].' },
    { error: 'Esperar a que aparezca la piel amarilla para remitir.', correccion: 'El antídoto protege más cuando empieza temprano [6]. La ictericia llega tarde.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué es el efecto de primer paso?', respuesta: 'La parte de una dosis oral que el hígado transforma antes de que el fármaco llegue al resto del cuerpo.' },
    { objetivo: 1, pregunta: '¿Por qué el daño por acetaminofén empieza cerca de la vena central?', respuesta: 'Porque allí están muchas de las enzimas que lo convierten en NAPQI.' },
    { objetivo: 2, pregunta: 'Explica con tus palabras la diferencia entre fase I y fase II.', respuesta: 'En la fase I se modifica la molécula, casi siempre con las CYP. En la fase II se le une otra, como el ácido glucurónico, para que se disuelva en agua.' },
    { objetivo: 2, pregunta: '¿Qué es la circulación enterohepática?', respuesta: 'El fármaco sale por la bilis, pierde la etiqueta en el intestino y se absorbe otra vez. Eso alarga su efecto.' },
    { objetivo: 3, pregunta: '¿Cuáles son las tres condiciones que acercan al acetaminofén a la toxicidad?', respuesta: 'Dosis altas, poco glutatión por ayuno o desnutrición, y más producción de NAPQI por alcohol o algunos fármacos.' },
    { objetivo: 4, pregunta: 'Una persona toma 1.000 mg cada seis horas y un sobre de 500 mg al día. ¿Cuánto suma?', respuesta: 'Cuatro tomas de 1.000 mg son 4.000 mg, más 500 mg: 4.500 mg al día. Pasa el límite.' },
  ],
  resumen: [
    'El hígado **transforma**, no filtra mugre. Lo que se absorbe en el intestino pasa primero por él.',
    'La **fase I** cambia la molécula y la **fase II** le pone una etiqueta soluble. Sale por la **orina** o por la **bilis**.',
    'El acetaminofén daña cuando hay más **NAPQI** que **glutatión**: por dosis altas, ayuno o alcohol [6,7].',
    'Suma el acetaminofén de **todos los productos del día**. Más de 4 gramos en 24 horas se remite, aunque no haya síntomas [6].',
  ],
  referencias: [GODOY, VERBEECK, ZANGER, JARVINEN, GHALLAB, AASLD, JAESCHKE],
  keywords: [
    'biotransformación hepática', 'metabolismo de fármacos en el hígado', 'fase I y fase II', 'citocromo P450', 'CYP3A4', 'glucuronidación',
    'efecto de primer paso', 'circulación enterohepática', 'acetaminofén hepatotoxicidad', 'NAPQI glutatión', 'detox hígado', 'limpiar el hígado',
    'lobulillo hepático', 'farmacología gastrointestinal',
  ],
};
