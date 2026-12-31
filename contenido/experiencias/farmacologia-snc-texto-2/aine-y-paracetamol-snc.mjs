/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): Basbaum 2009, Mallet 2023, fichas de
 *     ibuprofeno y acetaminofén (DailyMed, Estados Unidos).
 *   Solo resumen: Ayoub 2021, Ghilardi 2004, Seybold 2003, Ashina 2023, Moore 2015 (dos
 *     revisiones Cochrane), da Costa 2021, CNT 2013, Chang 2017, Saragiotto
 *     2016, Maciá-Martínez 2024; Rogov 2015 y Tsuji (figuras).
 *
 * Puntos discutibles:
 *   - Cómo alivia el acetaminofén no está resuelto. La ficha dice que no se
 *     conoce; Mallet 2023 defiende la vía del AM404 (varios de sus autores
 *     estudian el fármaco); Ayoub 2021 revisa la de la COX y no la descarta.
 *   - La acción de los AINE en la médula se mostró sobre todo en ratas.
 *   - Los NNT vienen de una sola dosis después de cirugía, casi siempre dental.
 *   - Metamizol y agranulocitosis: en Maciá-Martínez 2024 el riesgo relativo es
 *     alto y el absoluto, muy bajo; el análisis principal no fue significativo.
 * Las personas son ficticias. Cuenta propia (100 entre el NNT): 1,6 da 63; 1,8
 * da 56; 2,1 da 48; 2,5 da 40. Acetaminofén de Camilo: 2 tabletas de 500 mg
 * cada 6 horas son 4.000 mg al día; 4 sobres de 500 mg suman 2.000 más.
 */
import {
  ASHINA, AYOUB, BASBAUM, CHANG, CNT, DACOSTA, FAPAP, FIBU, FITZ, GHILARDI, MACIA, MALLET,
  MOOREDOSIS, MOOREOTC, ROGOV, SARAG, SEYBOLD, SOLIMAN, TSUJI,
} from './fuentes.mjs';

export default {
  titulo: 'AINE y paracetamol en el manejo del dolor: visión desde el SNC',
  estiloCitas: 'vancouver',
  duracion: 24,

  bienvenida: {
    texto: 'Llevas años vendiendo un medicamento y todavía nadie sabe del todo cómo funciona. Está en cada casa, en cada cartera, en cada botiquín. Es el acetaminofén. Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Hoy vamos a mirar los analgésicos de todos los días, pero desde un lugar raro: el cerebro y la médula. Te vas a sorprender de cuánto pasa allá adentro.',
  },
  objetivo: 'Vas a poder explicar dónde actúan los antiinflamatorios y el acetaminofén, combinarlos bien, y detectar cuándo una persona está tomando dos veces lo mismo sin saberlo.',
  gancho: {
    titulo: 'La bolsa de Camilo',
    texto: 'Ayer le sacaron dos cordales a Camilo. Tiene 26 años, vive en Sogamoso y llega con la cara como un balón. Pone una bolsa sobre el mostrador. Trae el ibuprofeno que le mandó la odontóloga, el acetaminofén de la casa, un ketorolaco que le regaló la tía y unos sobres para la gripa. «He tomado de todo y nada», dice. «¿No será que necesito tramadol?». Camilo es inventado. La bolsa, no: la has visto mil veces. ¿Qué sacas primero?',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/ulcera-gastrica-por-aine-endoscopia.webp', ancho: 768, alto: 576,
      credito: { fuente: 'Rogoveanu OC, Streba CT, Vere CC, et al. J Med Life. 2015;8(4):458–61, figura 3', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4656952/', licencia: 'CC BY 2.0', cambios: '' },
      alt: 'Vista por endoscopia de la pared rosada del estómago con una úlcera de fondo blanquecino.',
      pie: 'Una úlcera en el estómago, vista con una cámara. La persona tomaba antiinflamatorios hacía mucho tiempo y tenía además la bacteria Helicobacter pylori [1]. No se puede saber cuánta culpa tuvo cada uno. Muchas úlceras así no duelen hasta que sangran.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/higado-de-rata-acetaminofen-necrosis.webp', ancho: 793, alto: 540,
      credito: { fuente: 'Tsuji Y, Kuramochi M, Golbar HM, et al. Int J Mol Sci. 2020;21(23):8998, figura 2', url: 'https://doi.org/10.3390/ijms21238998', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A a D.' },
      alt: 'Cuatro cortes de hígado de rata. El primero es parejo; en el tercero hay zonas pálidas de células muertas.',
      pie: 'Hígado de ratas que recibieron una dosis enorme de acetaminofén. A es una rata sana. C, un día después: las zonas pálidas son células muertas. D, a los dos días, con inflamación [11]. En una persona pasa algo parecido, y al comienzo casi no se siente nada. La dosis de la rata no se traduce a la tuya.',
    },
  ],

  activacion: [
    { pregunta: '¿Por qué un antiinflamatorio para la rodilla también baja la fiebre?', respuesta: 'Porque la fiebre se regula en el cerebro, y allá también hay prostaglandinas. Si el fármaco baja la fiebre, es que algo de él llega adentro.' },
    { pregunta: '¿El acetaminofén desinflama?', respuesta: 'Muy poco. Baja la fiebre y alivia el dolor, pero una cara hinchada no se le nota. Eso ya es una pista de que trabaja en otra parte.' },
  ],

  objetivos: [
    'Explicar qué hacen las prostaglandinas en el tejido y en la médula.',
    'Describir lo que se sabe y lo que no se sabe del acetaminofén.',
    'Escoger una combinación de analgésicos sencilla para un dolor agudo.',
    'Reconocer a quién no le conviene un antiinflamatorio.',
    'Detectar una duplicación de analgésicos y calcular la dosis total del día.',
  ],

  conceptos: [
    { icono: 'Factory', termino: 'Ciclooxigenasa', definicion: 'La enzima que fabrica las prostaglandinas. Hay dos formas conocidas, la COX-1 y la COX-2.' },
    { icono: 'Flame', termino: 'Prostaglandina E2', definicion: 'La que vuelve más sensibles las puntas de los nervios y también las neuronas de la médula [2].' },
    { icono: 'Pill', termino: 'AINE', definicion: 'Antiinflamatorio no esteroide. Frena la ciclooxigenasa. Ibuprofeno, naproxeno, diclofenaco, ketorolaco.' },
    { icono: 'Target', termino: 'Coxib', definicion: 'Un AINE que frena sobre todo la COX-2. Maltrata menos el estómago, no el corazón.' },
    { icono: 'FlaskConical', termino: 'AM404', definicion: 'Lo que el cerebro fabrica a partir del acetaminofén. Para varios investigadores, es el que alivia.' },
  ],

  mapa: {
    centro: 'Analgésicos de todos los días',
    ramas: [
      { titulo: 'AINE', icono: 'Pill', nodos: ['En el tejido', 'En la médula', 'Estómago', 'Riñón y corazón'] },
      { titulo: 'Acetaminofén', icono: 'Snowflake', nodos: ['En el cerebro', 'Casi no desinflama', 'Hígado', 'Escondido en muchos sobres'] },
      { titulo: 'Juntos', icono: 'Puzzle', nodos: ['Suman bien', 'Dosis bajas', 'Pocos días'] },
      { titulo: 'Nunca', icono: 'XCircle', nodos: ['Dos AINE a la vez', 'Dos fuentes de acetaminofén'] },
    ],
  },

  secciones: [
    {
      titulo: 'El ibuprofeno también sube a la médula',
      parrafos: [
        'Lo que te enseñaron es cierto. En la encía de Camilo hay una fábrica de prostaglandinas trabajando horas extra. El ibuprofeno le cierra la puerta a la enzima, y el nervio deja de estar tan sensible.',
        'Pero falta la mitad de la historia. En la médula también hay esa enzima, y no espera a que la llamen. En ratas, las neuronas de la médula ya tienen COX-2 antes del golpe. Al bloquearla ahí adentro, el dolor de después fue menor [3].',
        '¿Qué hace la prostaglandina en la médula? Le quita el freno a las neuronas del dolor. Es como si alguien soltara el pedal en una bajada [2]. Por eso duele el cachete entero y no solo el hueco de la muela.',
        'Eso explica algo que ves a diario. Un antiinflamatorio puede aliviar un poco aunque no haya mucha hinchazón. No trabaja solo en la encía. Trabaja también en la oficina de correos de la que hablamos en la primera clase.',
      ],
    },
    {
      titulo: 'El misterio del acetaminofén',
      parrafos: [
        'Ahora el raro de la familia. Lo tomaba tu abuela y lo toma un bebé con fiebre. Se usa hace más de un siglo, y una revisión todavía lo llama un fármaco conocido con un mecanismo sin explicar [4]. La ficha dice casi lo mismo: no se sabe con certeza, y se piensa que actúa sobre todo en el cerebro [5].',
        'La idea vieja es que frena la ciclooxigenasa, pero dentro del sistema nervioso y no en el tejido. Eso cuadra con que baje la fiebre y casi no desinflame.',
        'La idea nueva es más curiosa. El hígado le quita un pedazo. Ese pedazo viaja al cerebro y allá se convierte en AM404. El AM404 toca un sensor llamado TRPV1, en una zona que manda bajar el volumen del dolor [6]. Es el mismo sensor del ají. Lo que en la lengua arde, en ese rincón del cerebro alivia.',
        'Casi todo eso se vio en ratones y ratas. Puede que haya varios caminos a la vez. Así que, si un cliente te pregunta cómo funciona, la respuesta honesta es corta: «Actúa más en el cerebro que en la herida, y todavía lo están estudiando».',
      ],
    },
    {
      titulo: 'Juntos alivian más que subir uno solo',
      parrafos: [
        'Si uno trabaja en el tejido y en la médula, y el otro en el cerebro, juntarlos tiene sentido. Y funciona. En dolor de muela operada, una dosis de 200 miligramos de ibuprofeno con 500 de acetaminofén logró que casi siete de cada diez personas tuvieran buen alivio [7]. Con dosis bajas.',
        '¿Y contra un opioide? En una sala de urgencias compararon esa pareja, en dosis más altas, con tres combinaciones de opioide y acetaminofén. A las dos horas, el dolor había bajado parecido en los cuatro grupos [8]. Eran golpes y fracturas de brazos y piernas. Una sola dosis, no un tratamiento de semanas. Aun así, sirve para contestarle a Camilo: no necesita tramadol, necesita ordenar lo que ya tiene.',
        'Pero no le pidas milagros a ninguno. En el dolor reciente de cintura, el acetaminofén no ganó frente al placebo [9]. En la artrosis, el diclofenaco en gel salió bien parado y con muy pocos efectos adversos [10]. A veces la mejor opción se frota, no se traga.',
      ],
    },
    {
      titulo: 'Lo que cobran a cambio',
      parrafos: [
        'La prostaglandina que duele en la encía es la que protege el estómago y le abre el paso a la sangre en el riñón. Si la apagas, la apagas en todas partes. Con todos los antiinflamatorios sube el riesgo de sangrado o úlcera, y se duplica el de falla del corazón [13].',
        'No todos cobran igual. Los coxibs y el diclofenaco suben los infartos. El naproxeno no los subió, pero castiga más el estómago [13]. No hay uno bueno para todos. Hay uno menos malo para cada quien, en la dosis más baja que sirva y por el menor tiempo posible.',
        'Por eso, antes de entregar, busca a los que pierden: úlcera o sangrado previo, falla renal, falla del corazón, embarazo, asma con aspirina. Y a quien toma un anticoagulante, o un diurético junto con una pastilla de la presión. A quien usa aspirina en dosis baja por el corazón, el ibuprofeno le puede estorbar ese efecto [14].',
        'El acetaminofén es más amable, hasta que se pasa la raya. El máximo de la ficha para un adulto de más de 50 kilos son 4 gramos al día, sumando todo lo que lo contenga [5]. Y con hígado enfermo, alcohol o desnutrición, hay que ser más prudente. El problema casi nunca es la tableta. Es la suma.',
        'Y la suma se esconde. Está en el sobre de la gripa, en el jarabe para la tos, en la tableta para el cólico y en la que trae codeína. Cada caja tiene su nombre bonito adelante. El acetaminofén va atrás, en letra pequeña.',
      ],
    },
    {
      titulo: 'Cuando ninguno de los dos es la respuesta',
      parrafos: [
        '¿Te acuerdas de doña Carmenza y sus pies ardiendo? Tomó ibuprofeno tres meses y no le sirvió. En el dolor de un nervio dañado la primera línea es otra: ciertos antidepresivos y los gabapentinoides [15]. Cambiar de antiinflamatorio ahí es cambiar de color la misma llave.',
        'Tampoco alcanzan en la fibromialgia [16]. Y hay un caso que confunde: la persona con migraña que toma analgésicos casi todos los días. Al final, el exceso de analgésicos le mantiene el dolor de cabeza [17]. Si alguien te compra la misma caja cada semana, esa caja ya te está hablando.',
        'Así que ponle fecha de salida a todo analgésico que entregues. Unos pocos días para una muela, algo más para un esguince. Si pasa la fecha y el dolor sigue, la conversación cambia. Ya no es cuál, sino por qué.',
      ],
    },
    {
      titulo: 'De vuelta a la bolsa',
      parrafos: [
        'La farmacéutica volteó la bolsa y armó tres montones. «Estos dos son primos hermanos», dijo, y juntó el ibuprofeno con el ketorolaco. «Tomarlos juntos no alivia el doble. Sangra el doble». Era una forma de hablar, pero Camilo entendió. El ketorolaco se fue.',
        'Después leyó en voz alta el sobre de la gripa. Acetaminofén, 500 miligramos. Camilo tomaba dos tabletas de la casa cada seis horas y, encima, cuatro sobres al día. La cuenta dio 6 gramos. «¿Eso es mucho?», preguntó. Era mucho. La ficha habla de 4 como máximo [5].',
        'No lo dejó ir con un regaño. Le preguntó desde cuándo: desde ayer al mediodía. Sin náusea, sin alcohol, sin problemas de hígado. Aun así llamó a la línea de toxicología, porque esa decisión no se toma a ojo. Le dijeron qué vigilar y a dónde ir si aparecía algo.',
        'Salió con dos cajas y un papel. Ibuprofeno con comida, acetaminofén aparte, las horas escritas, tres días. Sin sobres. Sin tramadol. Y una línea al final: si el dolor aumenta al tercer día, si hay fiebre o no puede abrir la boca, vuelva donde la odontóloga. Una muela que empeora no necesita otro analgésico. Necesita que la miren.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Dónde trabaja cada uno',
      alt: 'Tres lugares: el tejido, la médula y el cerebro, con lo que hacen el antiinflamatorio y el acetaminofén en cada uno.',
      origen: 'Una muela recién sacada',
      nodos: [
        { icono: 'Flame', titulo: 'El tejido', efecto: 'AINE: mucho', texto: 'Baja las prostaglandinas y la hinchazón. El acetaminofén aquí hace poco.', tono: 'alerta' },
        { icono: 'Filter', titulo: 'La médula', efecto: 'AINE: también', texto: 'Le devuelve el freno a las neuronas del dolor. Se ha visto sobre todo en ratas.', tono: 'normal' },
        { dibujo: 'cerebro', titulo: 'El cerebro', efecto: 'Acetaminofén', texto: 'Baja la fiebre y refuerza la orden de bajar el volumen. El detalle sigue en estudio.', tono: 'bien' },
      ],
      resultado: 'Dos caminos distintos: por eso se suman.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Una sola dosis después de una cirugía',
      alt: 'De cada 100 personas, 63 logran buen alivio gracias a ibuprofeno con acetaminofén, 56 con etoricoxib, 48 con diclofenaco potásico y 40 con ibuprofeno 400.',
      eje: 'Personas de cada 100 con buen alivio, por encima del placebo',
      barras: [
        { etiqueta: 'Ibuprofeno 200 + acetaminofén 500', valor: 63, rotulo: '63 de 100', tono: 'bien' },
        { etiqueta: 'Etoricoxib 120', valor: 56, rotulo: '56 de 100', tono: 'normal' },
        { etiqueta: 'Diclofenaco potásico 50', valor: 48, rotulo: '48 de 100', tono: 'normal' },
        { etiqueta: 'Ibuprofeno 400', valor: 40, rotulo: '40 de 100', tono: 'normal' },
      ],
      nota: 'Dosis en miligramos. Cuenta de esta clase: 100 dividido entre el NNT publicado. Buen alivio es bajar el dolor a la mitad o más. No los compararon entre sí, y no habla del dolor de todos los días.',
      fuente: 'Moore 2015 [12].',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Antes de entregar un antiinflamatorio',
      alt: 'Tabla con cinco situaciones, por qué preocupan y qué hacer en cada una.',
      columnas: ['Si te dice', 'Por qué importa', 'Qué haces'],
      filas: [
        ['«Tuve una úlcera»', 'Todos suben el sangrado digestivo [13]', 'No lo entregas por tu cuenta. Propones otra opción o consulta'],
        ['«Me dio un infarto»', 'Coxibs y diclofenaco suben el riesgo [13]', 'Hablas con el médico'],
        ['«Tomo aspirina para el corazón»', 'El ibuprofeno puede estorbarla [14]', 'Preguntas al médico por otra alternativa'],
        ['«Tengo siete meses de embarazo»', 'Puede dañar al bebé: evitar desde la semana 30 [14]', 'No, y remites para tratar el dolor'],
        ['«Con la aspirina me da asma»', 'Puede haber una reacción grave [14]', 'Ningún antiinflamatorio de esta familia'],
      ],
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'Tres montones sobre el mostrador',
      texto: 'Pide ver todo lo que está tomando. Un montón para los antiinflamatorios, otro para lo que tenga acetaminofén, otro para el resto. Si un montón tiene dos cajas, ahí está el problema.',
    },
  ],

  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un estudiante te dice: «El acetaminofén es un antiinflamatorio suave». ¿Qué le aclaras?',
      opciones: [
        { texto: 'Que tiene razón, porque frena la misma enzima en el tejido, solo que con menos fuerza.', correcta: false, retro: 'En el tejido hace muy poco. Por eso no baja la hinchazón de un tobillo.' },
        { texto: 'Que actúa sobre todo en el sistema nervioso, y que el mecanismo aún se discute.', correcta: true, retro: 'Hay dos ideas fuertes, la enzima dentro del cerebro y el AM404. Puede que las dos tengan algo de cierto.' },
        { texto: 'Que en realidad es un opioide débil que perdió el efecto sobre la respiración.', correcta: false, retro: 'No se une a los receptores opioides. Es otra familia.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Una mujer de 70 años con falla cardíaca pide naproxeno para la rodilla «porque ese no daña el corazón». ¿Qué le dices?',
      opciones: [
        { texto: 'Que es cierto y que puede tomarlo si lo acompaña con un protector del estómago.', correcta: false, retro: 'No subió los infartos, pero la falla cardíaca sí empeora con todos. El protector no arregla eso.' },
        { texto: 'Que todos pueden empeorar su falla cardíaca, y le muestras un gel para la rodilla.', correcta: true, retro: 'En gel pasa mucho menos a la sangre. Aun así, confirmas con su médico y miras qué más toma.' },
        { texto: 'Que mejor tome un coxib, porque es más moderno y solo actúa donde hay inflamación.', correcta: false, retro: 'Los coxibs suben los infartos y también la falla cardíaca.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 4, titulo: 'Cuando la suma se pasó', texto: 'Una persona que tomó demasiado acetaminofén sin darse cuenta. Decide qué haces en los primeros minutos.', boton: 'Resolver el caso', ruta: '/casos-clinicos/intoxicacion-por-acetaminofen' },
    { titulo: 'Mira el ibuprofeno completo', texto: 'Dosis, interacciones y a quién no se le entrega, en una sola página.', boton: 'Abrir el vademécum', ruta: '/vademecum/ibuprofeno' },
  ],

  ejemploResuelto: {
    titulo: 'Olga y la inyección de dipirona',
    enunciado: 'Olga, de 44 años, tiene un cólico y pide en Malambo que le apliquen dipirona, que también se llama metamizol. Su hermana le dijo por teléfono que «eso está prohibido porque mata la sangre». Olga no toma nada más y nunca ha tenido problemas en la sangre. La historia es inventada.',
    pasos: [
      { titulo: 'Reconoce lo cierto', accion: 'La dipirona puede causar agranulocitosis: el cuerpo se queda sin un tipo de defensas.', porque: 'Negarlo sería mentir. Por eso algunos países no la venden.' },
      { titulo: 'Ponle tamaño', accion: 'Le cuentas que es muy rara: unos 14 casos por cada 10 millones de semanas de uso, en un estudio español.', porque: 'El riesgo salió varias veces mayor que con los antiinflamatorios. Pero el punto de partida es bajísimo, y el cálculo tiene mucha incertidumbre [18].' },
      { titulo: 'Busca los impedimentos', accion: 'Preguntas por alergias, problemas en la sangre y si ya le había pasado algo con ella. Pides la fórmula.', porque: 'Una reacción previa cambia por completo la respuesta.' },
      { titulo: 'Deja la señal de alarma', accion: '«Si en estos días le da fiebre, llagas en la boca o un dolor fuerte de garganta, no tome más y vaya a urgencias».', porque: 'Así se descubre a tiempo. La fiebre después de la dipirona no se trata con más dipirona.' },
    ],
    conclusion: 'Ni prohibida ni inofensiva. Con el tamaño del riesgo y una señal de alarma, Olga y su médico pueden decidir.',
  },

  practica: {
    titulo: 'Suma y decide', objetivo: [3, 5],
    enunciado: 'Teresa pesa 62 kilos y tiene un esguince. Toma acetaminofén de 500 miligramos, dos tabletas cada ocho horas. Le sumó un jarabe para la tos con 500 miligramos por toma, tres veces al día, y naproxeno en la mañana. Su vecino le ofrece diclofenaco para la noche. Es un caso inventado.',
    preguntas: ['¿Cuántos gramos de acetaminofén lleva al día?', '¿Qué está duplicado o a punto de duplicarse?', 'Escríbele un plan de tres líneas.'],
    pistas: ['Suma por separado las tabletas y el jarabe.', 'El naproxeno y el diclofenaco van en el mismo montón.'],
    solucion: [
      '**La suma:** 3 gramos de las tabletas más 1,5 del jarabe son 4,5 gramos. Se pasa del máximo de 4.',
      '**La duplicación:** acetaminofén en dos envases. Y si acepta el diclofenaco, dos antiinflamatorios a la vez.',
      '**El plan:** «Deje el jarabe. Siga con sus tabletas, sin pasar de tres tomas. Un solo antiinflamatorio, con comida y pocos días».',
      '**Lo que falta preguntar:** estómago, riñón, corazón, presión, embarazo y qué más toma. Y si lleva días pasada de dosis o toma alcohol, consulta.',
    ],
  },

  caso: {
    titulo: 'La nuca tiesa', objetivo: 1,
    contexto: 'Vanesa, de 29 años, tiene lupus. Desde hace tres días toma ibuprofeno para los dolores de las articulaciones. Hoy llega a una farmacia de Arauca con fiebre, dolor de cabeza fuerte y el cuello rígido. Pide algo más potente para la cabeza.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le cambio el ibuprofeno por naproxeno, que dura más y también sirve para la fiebre.', correcta: false, retro: 'Es de la misma familia. Y el cuello rígido con fiebre no se trata en el mostrador.' },
      { texto: 'Le explico que el lupus da dolor de cabeza y que descanse en un cuarto oscuro.', correcta: false, retro: 'Podría ser una meningitis por una bacteria. Esperar puede costarle la vida.' },
      { texto: 'La mando a urgencias ya, con el dato del lupus y del ibuprofeno por escrito.', correcta: true, retro: 'Primero se descarta una infección. El ibuprofeno puede, rara vez, inflamar las meninges, y más con lupus. Ese dato ayuda a los médicos.' },
      { texto: 'Le sumo acetaminofén al ibuprofeno para cubrir los dos caminos del dolor.', correcta: false, retro: 'La pareja sirve para una muela. Aquí taparías la fiebre, que es una señal que urgencias necesita ver.' },
    ],
  },

  errores: [
    { error: 'Decir que los AINE actúan «afuera» y el acetaminofén «adentro», y ya.', correccion: 'Los antiinflamatorios también trabajan en la médula. El reparto no es tan limpio [19].' },
    { error: 'Juntar dos antiinflamatorios porque uno solo no alcanzó.', correccion: 'Suben los daños y casi no sube el alivio. Se combina con acetaminofén, que va por otro camino.' },
    { error: 'Preguntar «¿está tomando acetaminofén?» y quedarse con el no.', correccion: 'Mucha gente no sabe que el sobre de la gripa lo trae. Pide ver las cajas.' },
    { error: 'Decir que el acetaminofén es inofensivo.', correccion: 'Pasado de dosis puede destruir el hígado, y el primer día puede no sentirse nada.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Qué hace la prostaglandina E2 en la médula?', respuesta: 'Le quita el freno a las neuronas del dolor, y la señal pasa con más facilidad.' },
    { objetivo: 2, pregunta: '¿Cómo alivia el acetaminofén?', respuesta: 'No se sabe del todo. Se cree que actúa sobre todo en el sistema nervioso, quizá por la ciclooxigenasa de allá o por el AM404.' },
    { objetivo: 3, pregunta: '¿Por qué ibuprofeno y acetaminofén se pueden juntar?', respuesta: 'Porque van por caminos distintos. Se suman, y permite usar dosis bajas.' },
    { objetivo: 4, pregunta: 'Nombra cuatro personas a las que no les entregas un antiinflamatorio por tu cuenta.', respuesta: 'Con úlcera previa, falla renal, falla cardíaca, embarazo avanzado o asma con la aspirina.' },
    { objetivo: 5, pregunta: '¿Cuál es el máximo de acetaminofén al día para un adulto sano de más de 50 kilos?', respuesta: 'Cuatro gramos, sumando todas las tabletas, sobres y jarabes.' },
  ],

  resumen: [
    'Los antiinflamatorios trabajan en el tejido y también en la médula.',
    'El acetaminofén actúa más en el cerebro, y su mecanismo todavía se discute [4].',
    '**Ibuprofeno más acetaminofén, en dosis bajas, es una pareja muy eficaz en el dolor agudo** [7].',
    'Nunca dos antiinflamatorios. Nunca dos fuentes de acetaminofén sin sumar.',
    'Pide ver las cajas. La duplicación casi nunca la cuentan, porque no la saben.',
  ],

  referencias: [
    ROGOV, BASBAUM, GHILARDI, AYOUB, FAPAP, MALLET, MOOREOTC, CHANG, SARAG, DACOSTA, TSUJI,
    MOOREDOSIS, CNT, FIBU, SOLIMAN, FITZ, ASHINA, MACIA, SEYBOLD,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'mecanismo del acetaminofén', 'paracetamol', 'AINE',
    'AM404', 'COX-2 en la médula', 'ibuprofeno con acetaminofén', 'duplicación terapéutica', 'dipirona agranulocitosis', 'dosis máxima de acetaminofén',
  ],
};
