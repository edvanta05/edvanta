/**
 * Efigenia, Yeferson y las demás personas de esta clase son ficticias.
 *
 * Fuentes abiertas el 22 y el 23-dic-2026 desde PubMed y PubMed Central.
 *   Texto completo: Zhou 2014 (simvastatina), Muhammad Hafiz 2024 (boca), Kanbay 2026 (guías).
 *   Solo el resumen: Gandhi 2013, Vincent 2000, Meredith 1992, Abernethy 1989, Makani 2011 (edema), Mito 2019,
 *     Ishikawa 2023, Aoki 2018 y Naito 2015.
 *   NO se pudieron abrir la ficha técnica, la consulta del INVIMA, LactMed ni los originales de ESC 2024 y AHA/ACC 2025. La
 *     dosis de inicio con el hígado enfermo sale de la monografía del vademécum del sitio.
 *
 * Donde las fuentes no coinciden:
 *   Toronja: la monografía pide evitarla o vigilar. El estudio de Vincent, en 20 hombres sanos, no encontró cambio en la
 *     sangre ni en la presión. La clase cuenta el estudio y sus límites.
 *   Semivida: 34 a 35 horas (Abernethy) o 40 a 50 (Meredith). En las dos basta una toma al día.
 *   Embarazo: la monografía lo deja para cuando no haya opción más segura. Dos estudios japoneses no vieron más
 *     malformaciones, con pocas mujeres expuestas (48 y 44). Las guías prefieren nifedipino, labetalol y metildopa.
 *   Lactancia: dosis relativa de 3,4 % (Aoki) y 4,2 % (Naito).
 *
 * Gandhi es un estudio de observación. Muestra asociación, no causa. Incluye varios calcioantagonistas; más de la mitad de
 *   las personas tomaba amlodipino. El artículo compara con azitromicina, que tiene sus propios riesgos.
 *
 * Cálculos propios: 0,44 − 0,22 = 0,22 %, unas 2 personas más por cada 1.000. Muerte: 1,02 − 0,59 = 0,43 %, unas 4 por 1.000.
 *   Amlodipino, semivida de 40 a 50 horas: a las 24 horas queda entre 66 y 72 % (0,5 elevado a 24/40 y a 24/50).
 *   A los cuatro días, entre 19 y 26 %.
 */
import { ABERNETHY, AOKI, EDEMA, GANDHI, HAFIZ, ISHIKAWA, KANBAY, MEREDITH, MITO, NAITO, VINCENT, ZHOU } from './fuentes.mjs';

export default {
  titulo: 'Ficha: Amlodipino (besilato)',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. El amlodipino tiene fama de tranquilo: una toma al día, sin exámenes de sangre y sin dieta. Hoy un muchacho llega preocupado por una fruta. La fruta resulta inocente. El problema venía en otra parte de la misma fórmula.' },
  objetivo: 'El objetivo de esta clase es que puedas entregar amlodipino con las dosis claras, separar los cruces que importan de los que solo asustan y reconocer molestias de los pies y de la boca que casi nadie relaciona con él.',
  gancho: {
    titulo: 'La culpa es de la toronja',
    texto: 'Yeferson estudia sistemas y cuida a su abuela los fines de semana, en Yarumal. Efigenia tiene setenta y siete años, una ruana gris y una bronquitis que no la deja dormir. Él pone sobre el mesón la fórmula de hoy: claritromicina, siete días. Al lado, el celular. «Ella toma amlodipino de diez, y aquí dice que con jugo de toronja es peligrosísimo. Y mi abuela se toma uno todas las mañanas». Efigenia lo mira de reojo. «Sesenta años tomando ese jugo», dice entre dos toses. «Ahora resulta que me va a matar la toronja».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer mayor y otra más joven revisan juntas una tableta electrónica, con un pastillero al lado.',
      pie: 'Quien busca en internet ya está haciendo una buena pregunta. Falta que alguien le ayude a ordenar la respuesta.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/mejilla-por-dentro-con-llagas-por-amlodipino.webp', ancho: 410, alto: 414,
      credito: { fuente: 'Muhammad Hafiz MP, Azidah AK, Zainab MY. Malays Fam Physician. 2024;19:17, figura 1', url: 'https://doi.org/10.51866/cr.531', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Interior de la mejilla con zonas rojas y rayas blancas. Aparecieron dos meses después de empezar amlodipino.',
      pie: 'El interior de la mejilla de una mujer de cuarenta y dos años que tomaba amlodipino. Hay zonas rojas, llagas y rayas blancas. El dolor le impedía hacer su rutina [7].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/misma-mejilla-sin-amlodipino.webp', ancho: 384, alto: 491,
      credito: { fuente: 'Muhammad Hafiz MP, Azidah AK, Zainab MY. Malays Fam Physician. 2024;19:17, figura 2', url: 'https://doi.org/10.51866/cr.531', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'La misma mejilla cuatro semanas después de dejar el amlodipino. Las llagas mejoraron.',
      pie: 'La misma mejilla, cuatro semanas después de suspender el amlodipino [7]. Es un caso, no una regla. Pero vale la pena preguntar.',
    },
  ],
  activacion: [
    { pregunta: 'Si dos cosas chocan con un medicamento por el mismo camino, ¿chocan igual de fuerte?', respuesta: 'No siempre. La toronja y la claritromicina tocan la misma enzima, y con el amlodipino solo una dio problemas.' },
    { pregunta: 'Alguien olvidó su amlodipino ayer. ¿Hoy toma dos?', respuesta: 'No. Queda más de la mitad en el cuerpo. Se toma la de hoy y ya.' },
  ],
  objetivos: [
    'Decir la dosis de amlodipino, por qué dura tanto y qué hacer con un olvido.',
    'Anticipar qué cambia en una persona mayor o con el hígado enfermo.',
    'Separar los cruces que obligan a llamar de los que no cambian nada.',
    'Reconocer el edema y las lesiones de la boca que pueden venir del amlodipino.',
    'Orientar a una mujer en embarazo o lactancia sin alarmarla ni improvisar.',
  ],
  conceptos: [
    { icono: 'Clock', termino: 'Semivida', definicion: 'El tiempo en que se va la mitad de lo que hay en el cuerpo. La del amlodipino es de casi dos días [1].' },
    { icono: 'Filter', termino: 'CYP3A4', definicion: 'Enzima del hígado y del intestino que destruye muchos medicamentos. Si algo la frena, lo demás se acumula.' },
    { icono: 'Droplets', termino: 'Edema por amlodipino', definicion: 'Tobillos hinchados porque los vasos se abren. No es agua de más, y por eso un diurético no lo arregla.' },
    { icono: 'Search', termino: 'Reacción liquenoide', definicion: 'Llagas y rayas blancas en la boca que imitan a otra enfermedad, el liquen plano, y que puede causar un medicamento.' },
  ],
  mapa: {
    centro: 'Amlodipino besilato',
    ramas: [
      { titulo: 'La toma', icono: 'Clock', nodos: ['5 mg al día', 'Máximo 10 mg', 'Un olvido no se dobla'] },
      { titulo: 'Más despacio', icono: 'Timer', nodos: ['Persona mayor', 'Hígado enfermo', 'Empezar bajo'] },
      { titulo: 'Sí importa', icono: 'AlertTriangle', nodos: ['Claritromicina', 'Simvastatina: máximo 20 mg'] },
      { titulo: 'No cambió nada', icono: 'ShieldCheck', nodos: ['Jugo de toronja', 'Comida'] },
      { titulo: 'Mirar', icono: 'Eye', nodos: ['Tobillos', 'Encías', 'Llagas en la boca'] },
    ],
  },
  secciones: [
    {
      titulo: 'El juicio a la toronja',
      parrafos: [
        'Yeferson tiene razón a medias, y eso merece una respuesta completa.',
        'La toronja frena una enzima que destruye medicamentos. Con algunos el efecto es serio. ¿Y con el amlodipino? Lo probaron. Veinte hombres sanos tomaron su dosis de diez miligramos con jugo de toronja o con agua, y siguieron con el jugo varios días. **La cantidad en la sangre no cambió. La presión tampoco** [2].',
        '¿Eso cierra el caso para una mujer de setenta y siete? No del todo. Eran hombres, eran sanos y tomaban un vaso al día. Por eso verás listas, incluida la monografía de este sitio, que piden evitarla o vigilar. Lo honesto es decir las dos cosas: hay una advertencia escrita por precaución y hay un estudio que no la confirmó.',
        'Para Efigenia, que lleva años con el jugo y la presión estable, no hay motivo para quitárselo hoy. «¿Oyó, mijo?», dice ella. Yeferson guarda el celular. Tú no guardas la fórmula. Todavía falta leer el otro renglón.',
      ],
    },
    {
      titulo: 'El renglón de la claritromicina',
      parrafos: [
        'La claritromicina frena la misma enzima, pero con mucha más fuerza. El amlodipino deja de destruirse al ritmo de siempre. Se acumula y los vasos se abren de más.',
        'En Canadá lo buscaron en personas mayores, con setenta y seis años en promedio, que tomaban un medicamento de esta familia. Más de la mitad tomaba amlodipino. A unas noventa y seis mil les formularon claritromicina. A noventa y cuatro mil, azitromicina, que **no frena esa enzima**. Después miraron un mes [3].',
        'Con claritromicina hubo el doble de hospitalizaciones por daño del riñón. También más por presión baja y más muertes. Ahora, el tamaño: en el riñón fueron unas dos personas más por cada mil. Es poco para una persona y mucho para un país.',
        'Es un estudio de observación. No demuestra que el cruce haya causado cada caso. Pero encaja con lo que sabemos: **si la presión se desploma, al riñón le llega menos sangre**. Y en alguien de setenta y siete años, un mareo al pararse puede terminar en una cadera rota.',
        '¿Entonces se cambia por azitromicina? No lo decides tú. La azitromicina tiene sus propios riesgos, por ejemplo en el ritmo del corazón. Lo que haces es llamar con el dato. A veces la respuesta es otro antibiótico. A veces, que esa bronquitis no necesita ninguno.',
      ],
    },
    {
      titulo: 'Un medicamento sin prisa',
      parrafos: [
        'Mientras contesta el médico, repasas la caja con Yeferson.',
        'La dosis usual es de **cinco miligramos al día**. La más alta, diez. Da lo mismo con comida o sin ella, de día o de noche, siempre que sea a la misma hora. Entra despacio: el punto más alto llega entre las seis y las ocho horas. Y sale todavía más despacio, porque su semivida va de cuarenta a cincuenta horas [1].',
        'Eso tiene tres consecuencias que se explican en un minuto. La primera: no sirve para bajar una presión alta de este momento. Quien se toma una extra en un susto no la va a sentir hoy, y mañana tendrá de más. La segunda: el efecto completo puede tardar **varias semanas** en verse, según la ficha técnica. La tercera: si un día se olvida, al otro toma una sola. Un día después todavía queda más de la mitad.',
        '¿Y en Efigenia? En personas mayores la semivida se alarga hasta unas cuarenta y ocho horas. En personas con cirrosis, hasta sesenta [4]. Cada tableta alcanza a encontrarse con más de la anterior. Por eso la ficha técnica pide empezar con la dosis más baja cuando el hígado está enfermo y subir con cuidado en los mayores. El riñón, en cambio, casi no opina.',
        'Anota esto: **mayor, diez miligramos y un antibiótico que lo frena**. Cada cosa sola se maneja. Las tres juntas son la razón de la llamada.',
      ],
    },
    {
      titulo: 'La compañera de las noches',
      parrafos: [
        '«¿Y qué más toma?». Yeferson lee del cuaderno: «Simvastatina de veinte, por la noche».',
        'Con el amlodipino hay un tope. La agencia de Estados Unidos fijó en **veinte miligramos** al día el máximo de simvastatina, porque los dos juntos hacen que esta suba casi al doble [5]. Efigenia está justo en el borde. Con atorvastatina o lovastatina no pusieron ese límite. No todos los expertos son tan estrictos, y eso lo viste en la unidad dos.',
        'Pero ahora mira lo que falta por sumar. La claritromicina también frena la salida de la simvastatina, y ahí no la dobla: en un estudio la **multiplicó por diez** [5]. El riesgo es que se dañe el músculo. Así que en esta fórmula hay dos cruces con el mismo antibiótico, no uno.',
        'Con esa pregunta sencilla, qué más toma, la llamada cambió de tamaño. Si la claritromicina se queda, el médico tiene que decidir también qué pasa con la simvastatina esos días. Si se va, se resuelven las dos cosas de una vez.',
        '¿Y al revés? También hay medicamentos que aceleran esa enzima y dejan al amlodipino sin fuerza. La monografía nombra la rifampicina y la hierba de San Juan, que se vende como un té para los nervios. Si la presión de alguien se sube de repente y sin explicación, pregunta por las matas.',
      ],
    },
    {
      titulo: 'De los pies a la boca',
      parrafos: [
        'Lo más común son los **tobillos hinchados**, sobre todo en la tarde y con diez miligramos. En los estudios le pasó a dieciséis de cada cien con dosis altas y a casi seis con dosis bajas [6]. No se trata con furosemida. Se le cuenta al médico, que puede bajar la dosis o sumarle otro medicamento.',
        'Lo menos conocido está en la boca. La encía puede crecer. Y hay algo más raro. En Malasia, una mujer de cuarenta y dos años tuvo llagas por dentro de la mejilla dos meses después de empezar amlodipino. La trataron con antibiótico y con corticoides. Nada. Fue el equipo de odontología el que sospechó del medicamento. A las cuatro semanas de dejarlo, había mejorado [7].',
        'Quédate con esa sospecha. Cuando alguien te compre el tercer enjuague del mes, mira su lista.',
        'Queda una duda frecuente: ¿se puede en el **embarazo**? Las guías prefieren nifedipino de liberación prolongada, labetalol y metildopa, que tienen más historia [8]. Sobre el amlodipino hay dos estudios de Japón en el primer trimestre. Ninguno vio más malformaciones [9,10]. Suman menos de cien mujeres expuestas, así que tranquilizan sin cerrar el tema. A quien se entera del embarazo tomándolo se le dice eso: que no lo suelte sola, y que llame hoy.',
        'En la **lactancia** pasa poco a la leche. Al bebé le llega entre tres y cuatro centésimas de la dosis de la mamá, ajustada por peso [11,12]. Lo decide con su médico, y se observa que el bebé coma y esté despierto.',
      ],
    },
    {
      titulo: 'Inocente',
      parrafos: [
        'El médico contesta al segundo intento. Le lees cuatro datos: setenta y siete años, amlodipino de diez, simvastatina de veinte y una fórmula de claritromicina por bronquitis. No le dices qué hacer. Le preguntas cómo quiere manejarlo.',
        'Hace una pausa. Pregunta por la fiebre. No tiene. Pregunta si respira rápido. Tampoco. «Entonces esperemos. Eso es un virus. Que no se la tome». Cambia la fórmula por acetaminofén, líquidos y tres señales para volver: **fiebre, ahogo o confusión**. De paso pide que le tomes la presión de pie. Ciento veintidós sobre setenta. Bien.',
        'Le haces a Yeferson una tarjeta para el cuaderno. Dice: «Amlodipino y simvastatina. Avisar antes de tomar claritromicina». Él le toma una foto y la sube a la nube, por si acaso. La abuela pregunta a cuál nube.',
        'Diez días después entra Efigenia sola, sin tos, con una bolsa de tela. Trae cuatro toronjas de su palo. «Para usted», dice, «ahora que ya la absolvieron». Te pide una cosa a cambio: que le escribas en un papel, grande, que el jugo no cambió la presión en ese estudio [2]. Lo va a pegar en la nevera. «Es que el muchacho me lo sigue escondiendo».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Hospitalizaciones por daño del riñón en el mes siguiente',
      alt: 'Con claritromicina fueron 4,4 de cada mil personas y con azitromicina 2,2. Es el doble, pero siguen siendo pocas.',
      eje: 'Por cada 1.000 personas mayores que tomaban un calcioantagonista',
      barras: [
        { etiqueta: 'Con azitromicina', valor: 2.2, rotulo: '2,2', tono: 'normal' },
        { etiqueta: 'Con claritromicina', valor: 4.4, rotulo: '4,4', tono: 'alto' },
      ],
      nota: 'Más de 190.000 personas en Canadá. Es una asociación. Más de la mitad tomaba amlodipino.',
      fuente: 'Gandhi y colaboradores, referencia 3.',
    },
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Qué pasa cuando el antibiótico cierra la salida',
      alt: 'La claritromicina frena la enzima, el amlodipino se acumula, la presión baja demasiado y al riñón le llega menos sangre.',
      origen: 'Claritromicina',
      nodos: [
        { icono: 'Lock', titulo: 'La enzima', efecto: 'Frenada', texto: 'Deja de destruir el amlodipino al ritmo usual.', tono: 'alerta' },
        { dibujo: 'vaso', titulo: 'Los vasos', efecto: 'Más abiertos', texto: 'Hay más amlodipino y la presión baja.', tono: 'alerta' },
        { dibujo: 'rinon', titulo: 'El riñón', efecto: 'Menos sangre', texto: 'Filtra menos, sobre todo en mayores.', tono: 'alto' },
      ],
      resultado: 'Mareo, caídas o daño del riñón en pocas personas. Se evita con una llamada.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: '¿Llamo o no llamo?',
      alt: 'Claritromicina y simvastatina de más de 20 mg obligan a llamar. La comida y la toronja no cambiaron el amlodipino.',
      columnas: ['Con amlodipino', 'Qué se sabe', 'Qué haces'],
      filas: [
        ['Claritromicina', 'Más daño del riñón y presión baja [3]', 'Llamar antes de entregar'],
        ['Simvastatina de 40 mg', 'Sube casi al doble [5]', 'Llamar: el tope es 20 mg'],
        ['Rifampicina, hierba de San Juan', 'Pueden quitarle efecto', 'Avisar y vigilar la presión'],
        ['Jugo de toronja', 'Sin cambio en 20 hombres sanos [2]', 'Explicar; no alarmar'],
        ['Azitromicina', 'No frena esa enzima [3]', 'Revisar sus otros riesgos'],
      ],
      nota: 'La rifampicina y la hierba de San Juan vienen de la monografía del vademécum del sitio.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'Lento para entrar, lento para salir',
      texto: 'No sirve para una presión alta de este momento, y un olvido no se compensa con dos tabletas.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Amlodipino de un vistazo',
      alt: 'Resumen de dosis, olvidos, cruces, molestias, embarazo y lactancia del amlodipino.',
      columnas: ['Qué necesitas saber', 'Respuesta corta'],
      filas: [
        ['Dosis', '5 mg al día. Máximo 10 mg [1]'],
        ['Olvido', 'Al día siguiente, una sola'],
        ['Mayores e hígado enfermo', 'Dura más; empezar bajo [4]'],
        ['Llamar antes', 'Claritromicina; simvastatina de más de 20 mg'],
        ['Toronja', 'No cambió la presión en un estudio pequeño [2]'],
        ['Molestia común', 'Tobillos hinchados. No es para furosemida'],
        ['Boca', 'Encía que crece o llagas que no sanan'],
        ['Embarazo', 'No soltarlo sola; llamar ese día'],
        ['Lactancia', 'Pasa poco a la leche [11,12]'],
        ['Urgencias', 'Desmayo, dolor en el pecho o ahogo'],
      ],
      nota: 'Las indicaciones y presentaciones vigentes se confirman en la consulta del INVIMA.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 1,
      pregunta: 'Un hombre se tomó la presión después de una discusión: 168 sobre 98. No tiene ningún síntoma. Quiere tomarse otra tableta de amlodipino «para que baje ya». ¿Qué le explicas?',
      opciones: [
        { texto: 'Que sí, porque diez miligramos es una dosis permitida al día.', correcta: false, retro: 'No la sentiría hoy, porque tarda horas en llegar a su punto alto. Y mañana tendría de más.' },
        { texto: 'Que no actúa tan rápido: que descanse, repita la medida y anote.', correcta: true, retro: 'Eso es. Si se repiten cifras así, se lleva el registro a la consulta. Con dolor en el pecho, ahogo o debilidad de un lado, va a urgencias.' },
        { texto: 'Que se la ponga debajo de la lengua para que le haga más rápido.', correcta: false, retro: 'No está hecha para eso, y bajar la presión de golpe puede hacer daño.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una mujer de 70 años con amlodipino de 5 mg trae hoy tres novedades. ¿Cuál te hace levantar el teléfono antes de entregar?',
      opciones: [
        { texto: 'Que empezó a desayunar con jugo de toronja.', correcta: false, retro: 'En el estudio no cambió ni la cantidad en la sangre ni la presión. Se explica y se sigue.' },
        { texto: 'Que ahora toma el amlodipino después de comer.', correcta: false, retro: 'La comida no lo cambia. Importa que sea a la misma hora.' },
        { texto: 'Que le formularon claritromicina por una sinusitis.', correcta: true, retro: 'Correcto. Es mayor y ese antibiótico frena la salida del amlodipino. El médico decide si hay otra opción.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Un hombre compra su tercer enjuague en un mes. Tiene llagas en la mejilla que no sanan. Empezó amlodipino hace diez semanas. ¿Qué haces?',
      opciones: [
        { texto: 'Le recomiendas un enjuague más fuerte y volver en quince días.', correcta: false, retro: 'Ya lleva un mes así. Una llaga que no sana necesita que alguien la vea.' },
        { texto: 'Le dices que deje el amlodipino hoy y mire si se le quitan.', correcta: false, retro: 'La sospecha es buena. Pero se quedaría sin tratamiento y con una lesión sin examinar.' },
        { texto: 'Lo remites a que le vean la boca y avisas la fecha del amlodipino.', correcta: true, retro: 'Eso es. La fecha ayuda a pensar en el medicamento. Y el examen descarta otras causas, incluidas las graves.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Busca la advertencia de la toronja', texto: 'Léela en la monografía y compárala con el estudio que viste en esta clase.', boton: 'Ver amlodipino', ruta: '/vademecum/amlodipino' },
    { titulo: 'Practica con el colesterol', texto: 'Resuelve un caso de dislipidemia y revisa qué más toma la persona antes de escoger.', boton: 'Resolver casos', ruta: '/casos-clinicos/dislipidemia' },
  ],
  ejemploResuelto: {
    titulo: 'El olvido del puente festivo',
    enunciado: 'Nabor tiene cincuenta y nueve años y toca el tiple en Támara. Se fue de puente y dejó el amlodipino de cinco en la casa. Lo tomó el viernes. No lo tomó sábado, domingo ni lunes. Es martes. «¿Me tomo las tres atrasadas, o ya se me salió todo y empiezo de cero?». Está en 146 sobre 88, sin síntomas.',
    pasos: [
      { titulo: 'Piensa en la semivida', accion: 'Casi dos días. En cuatro días le queda más o menos una cuarta parte.', porque: 'Por eso la presión subió un poco y no de golpe.' },
      { titulo: 'Descarta lo urgente', accion: 'No tiene dolor en el pecho, ahogo ni dolor de cabeza fuerte.', porque: 'Con síntomas, la conversación sería otra.' },
      { titulo: 'Responde lo que preguntó', accion: '«Hoy, una. Mañana, una. Las otras quedan en la caja».', porque: 'Tres juntas se acumulan, porque salen despacio.' },
      { titulo: 'Dale una fecha', accion: 'La presión se mide otra vez en diez días.', porque: 'El efecto completo tarda en volver.' },
      { titulo: 'Arregla la causa', accion: 'Guarda una tira en el estuche del tiple.', porque: 'El estuche nunca se le queda.' },
    ],
    conclusion: 'A los diez días está en 132 sobre 80. La respuesta era corta. Lo que evitó el próximo olvido fue preguntarle qué cosa no deja nunca.',
  },
  practica: {
    titulo: 'La mamá de tres semanas',
    objetivo: [4, 5],
    enunciado: 'Isaura tuvo un bebé hace tres semanas en Guaduas. Quedó con la presión alta y le formularon amlodipino de cinco. Le da pecho. Su suegra le dijo que botara la leche. Además se le hinchan los tobillos en la tarde, y una vecina le ofreció furosemida. Hoy está en 134 sobre 84. No tiene dolor de cabeza, no ve luces y no se ahoga.',
    preguntas: ['¿Qué le dices de la leche?', '¿Qué piensas de los tobillos?', '¿Y de la furosemida?', '¿Qué señales la mandan a urgencias?'],
    pistas: ['Recuerda cuánto le llega al bebé.', 'Hay dos explicaciones posibles: el medicamento y las semanas después del parto.', 'La presión alta después de un parto todavía puede complicarse.'],
    solucion: [
      'Que no la bote. En los estudios al bebé le llegó una fracción pequeña de la dosis. Confirma con su médico que siga así y observa que el bebé coma bien y despierte para comer.',
      'Puede ser el amlodipino, que hincha los tobillos en la tarde. También puede ser el embarazo reciente. No lo adivinas: le escribes al médico con la fecha en que empezó cada cosa.',
      'No. Si es por el amlodipino, no sirve, porque no es agua de más. Y tomarla por su cuenta puede deshidratarla mientras da pecho.',
      'Dolor de cabeza fuerte, luces en los ojos, dolor en la boca del estómago, ahogo, o una presión que vuelve a dispararse. Una sola basta, aunque el bebé ya haya nacido.',
    ],
  },
  caso: {
    titulo: 'El hígado de Rogelia',
    objetivo: [2],
    contexto: 'Rogelia, de sesenta y seis años, tiene cirrosis. Trae su primera fórmula de amlodipino: diez miligramos al día. Vive en Curumaní, a dos horas del especialista. Su presión es de 148 sobre 86. Hace un mes se mareó al levantarse y se cayó en el patio.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le entregas la de diez, porque es la dosis máxima permitida y no la pasa.', correcta: false, retro: 'Está permitida para otra persona. Con cirrosis dura más en el cuerpo y se acumula.' },
      { texto: 'Le dices que la tome un día sí y otro no, y así le queda en cinco.', correcta: false, retro: 'Es ingenioso, pero es cambiar la fórmula por tu cuenta. Y ella no sabría qué día va.' },
      { texto: 'Le sugieres esperar a la próxima cita con el especialista, en dos meses.', correcta: false, retro: 'Dos meses con la presión alta tampoco la cuidan.' },
      { texto: 'Llamas y propones empezar con menos, por la cirrosis y por la caída.', correcta: true, retro: 'Correcto. La semivida puede llegar a sesenta horas. La ficha técnica pide empezar con la dosis más baja. El médico decide, y dejas fecha para medirle la presión de pie.' },
    ],
  },
  errores: [
    { error: 'Discutir por la toronja y pasar por alto la claritromicina.', correccion: 'El antibiótico es el que pide una llamada, sobre todo en personas mayores.' },
    { error: 'Tomar una tableta extra en un pico de presión.', correccion: 'Tarda horas en actuar y días en salir. No resuelve hoy y sobra mañana.' },
    { error: 'Darle furosemida a quien tiene los tobillos hinchados por amlodipino.', correccion: 'No es agua de más. Se habla con el médico de la dosis o de otra combinación.' },
    { error: 'Vender enjuague tras enjuague sin mirar la lista de medicamentos.', correccion: 'Una llaga que no sana se remite, y se cuenta cuándo empezó el amlodipino.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Se le olvidó el amlodipino de ayer. ¿Qué hace hoy?', respuesta: 'Toma la de hoy y no dobla. Todavía le queda más de la mitad de la anterior.' },
    { objetivo: 2, pregunta: '¿Por qué se empieza bajo con cirrosis?', respuesta: 'Porque el hígado lo destruye más despacio. Su semivida puede llegar a sesenta horas, y se acumula.' },
    { objetivo: 3, pregunta: '¿Cuál es el tope de simvastatina con amlodipino?', respuesta: 'Veinte miligramos al día, según la agencia de Estados Unidos.' },
    { objetivo: 3, pregunta: '¿Qué pasó con el jugo de toronja cuando lo midieron?', respuesta: 'Nada importante, ni en la sangre ni en la presión. Eran veinte hombres sanos.' },
    { objetivo: 4, pregunta: '¿Qué dos partes del cuerpo miras en quien toma amlodipino?', respuesta: 'Los tobillos, por la hinchazón. Y la boca, por la encía que crece o las llagas que no sanan.' },
    { objetivo: 5, pregunta: 'Una mujer descubre que está embarazada y toma amlodipino. ¿Qué le dices?', respuesta: 'Que no lo suelte sola y que llame ese día. Los estudios no han visto más malformaciones, y el médico decide si lo cambia.' },
  ],
  resumen: [
    'Cinco miligramos al día, máximo diez, siempre a la misma hora. Un olvido no se dobla.',
    'Entra y sale despacio. En mayores y con cirrosis, más despacio todavía.',
    'Claritromicina: se llama. Simvastatina: máximo veinte. Toronja: no cambió nada en el estudio.',
    'Tobillos hinchados no piden furosemida. Llagas en la boca piden que alguien las vea.',
    'En embarazo no se suelta sin plan. En lactancia pasa poco a la leche.',
  ],
  referencias: [MEREDITH, VINCENT, GANDHI, ABERNETHY, ZHOU, EDEMA, HAFIZ, KANBAY, MITO, ISHIKAWA, AOKI, NAITO],
  keywords: ['amlodipino', 'amlodipino besilato', 'amlodipino 5 mg', 'amlodipino 10 mg', 'amlodipino dosis', 'amlodipino claritromicina', 'amlodipino toronja', 'amlodipino simvastatina', 'amlodipino embarazo', 'amlodipino lactancia', 'amlodipino hinchazón de pies', 'amlodipino llagas en la boca', 'olvidé tomar amlodipino'],
};
