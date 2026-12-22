/**
 * Fuentes: ver fuentes.mjs (qué se leyó completo y qué solo en resumen).
 * En esta clase: completos, LEADER, Gorgojo-Martínez 2022, Min 2025, el consenso
 * 2026 y la tabla de dosis de Jain 2021. Solo el resumen: SCALE (los dos), STEP 8,
 * FIGHT y LIVE.
 *
 * NO se abrió la ficha técnica de la liraglutida. La subida para diabetes sale de
 * Jain 2021. Para obesidad se comprobó que se llega a 3,0 mg en cuatro semanas
 * (STEP 8) y las presentaciones de 0,6 a 3,0 mg (Min 2025); por eso la clase no da
 * el calendario semana a semana ni qué hacer con dosis olvidadas.
 *
 * Cálculos: LEADER, vesícula, 145 / 4.668 = 3,1 % y 90 / 4.672 = 1,9 % (son los del
 * artículo). NNT de 66 en tres años: es el que da el artículo.
 */
import { cambioGlp1, min, consenso, step8, gorgojo, leader, scaleObesidad, scaleDiabetes, fight, live } from './fuentes.mjs';

export default {
  titulo: 'Liraglutida: mecanismo, esquemas de titulación y evidencia en diabetes tipo 2 y obesidad',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Bienvenida, bienvenido al Curso de Farmacoterapia de la Diabetes. La clase de hoy es sobre la liraglutida, la inyección diaria. Hay quien la da por superada porque ya existen las semanales. Pero sigue en los estantes, tiene uno de los estudios más importantes de toda la diabetes, y mucha gente llega a la farmacia con ella. Además, si aprendes a titular la liraglutida, casi todo lo que sigue en la unidad te va a resultar conocido.' },
  objetivo: 'El objetivo de esta clase es que puedas enseñarle a alguien a empezar la liraglutida sin sufrirla, que sepas qué logró en corazón y peso, y que distingas un miedo razonable de un rumor.',
  gancho: {
    titulo: 'La profesora que quiso ganar tiempo',
    texto: 'Estela da clases de sociales, tiene 48 años y diabetes tipo 2. Empezó liraglutida el lunes. Como la pluma permite girar el selector hasta 1,8, pensó que para qué perder dos semanas con dosis de juguete. El miércoles ya se había puesto 1,8 miligramos. Hoy es viernes: vomitó dos veces en el salón, no aguanta el olor de la cafetería y quiere devolver la caja. Y antes de irse suelta la segunda preocupación. Su prima le dijo que «eso da cáncer de tiroides», y a una tía suya le quitaron la tiroides hace años por un cáncer. No sabe cuál. Son dos conversaciones distintas, y las dos valen la pena.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicamentos.webp', ancho: 1920, alto: 815,
      alt: 'Farmacéutico joven, de bata blanca, lee la etiqueta de una caja junto a un estante con medicamentos.',
      pie: 'En una pluma, la dosis se elige con un selector. Que un número aparezca no significa que sea el de hoy.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/vesicula-con-calculos-en-ecografia.webp', ancho: 535, alto: 245,
      alt: 'Ecografía del abdomen en blanco y negro. Se ve la vesícula, una bolsa oscura, con varias manchas claras en su interior.',
      pie: 'Una vesícula vista por ecografía. La bolsa oscura es la bilis. Las manchas claras del fondo son cálculos y barro. La paciente, de 68 años, no tomaba este medicamento; la imagen muestra qué se busca cuando alguien con liraglutida tiene dolor bajo las costillas del lado derecho.',
      credito: { fuente: 'Saggaf AM, Nagi AM, Al Atat RM, et al. J Med Life. 2025;18(10):979–83, figura 1', url: 'https://doi.org/10.25122/jml-2025-0095', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/celulas-c-de-tiroides.webp', ancho: 785, alto: 275,
      alt: 'Tres fotos de tiroides con fluorescencia. En las dos primeras casi todas las células brillan en rojo; en la tercera hay unas pocas células rojas entre folículos redondos y oscuros.',
      pie: 'Las células C de la tiroides brillan en rojo porque contienen calcitonina. En la foto C, de tejido normal, son poquitas y están entre los folículos, marcados con F. En A y B, de un cáncer medular, lo llenan todo. Es una mujer de 54 años a quien se lo encontraron por casualidad; el reporte no lo relaciona con ningún medicamento.',
      credito: { fuente: 'Minuto M, Varaldo E, Marcocci G, et al. Diseases. 2018;6(2):25, figura 2', url: 'https://doi.org/10.3390/diseases6020025', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Por qué crees que la liraglutida se empieza con una dosis que casi no baja la glucosa?',
      respuesta: 'Porque la dosis inicial no busca bajar el azúcar. Busca que el estómago y el cerebro se acostumbren. Quien se la salta, como Estela, paga con náuseas.',
    },
    {
      pregunta: '¿Todos los cánceres de tiroides importan igual aquí?',
      respuesta: 'No. El que contraindica la liraglutida es el medular, que nace en las células C y puede ser hereditario. Por eso lo primero es averiguar cuál tuvo la tía.',
    },
  ],
  objetivos: [
    'Explicar qué hace la liraglutida en el cuerpo y por qué se aplica todos los días.',
    'Guiar la titulación y decidir cuándo esperar antes de subir la dosis.',
    'Resumir lo que mostró en eventos cardiovasculares, peso e insuficiencia cardíaca.',
    'Diferenciar las molestias esperables de las señales de alarma, incluida la pregunta por el cáncer medular de tiroides.',
  ],
  conceptos: [
    { icono: 'Activity', termino: 'Agonista del receptor de GLP-1', definicion: 'Molécula que ocupa el receptor de la hormona GLP-1 y lo activa. La liraglutida se parece en un 97 % a la hormona humana, pero dura mucho más [1].' },
    { icono: 'Clock', termino: 'Vida media', definicion: 'Tiempo en el que la cantidad de medicamento en la sangre cae a la mitad. La del GLP-1 natural es de unos 2 minutos; la de la liraglutida, de 13 horas [2].' },
    { icono: 'Route', termino: 'Titulación', definicion: 'Subir la dosis por escalones, dejando tiempo para que el cuerpo tolere cada uno.' },
    { icono: 'Bug', termino: 'Cáncer medular de tiroides', definicion: 'Tumor poco común que nace en las células C, las que producen calcitonina. A veces es hereditario y forma parte de la neoplasia endocrina múltiple tipo 2.' },
    { icono: 'AlertTriangle', termino: 'Cólico biliar', definicion: 'Dolor fuerte en la parte alta del abdomen, sobre todo a la derecha, que suele aparecer después de comer. Lo causa un cálculo que estorba la salida de la bilis.' },
  ],
  mapa: {
    centro: 'Liraglutida',
    ramas: [
      { titulo: 'Cómo actúa', icono: 'Activity', nodos: ['Insulina si hay glucosa alta', 'Estómago más lento', 'Menos apetito'] },
      { titulo: 'Cómo se sube', icono: 'Route', nodos: ['0,6 mg', '1,2 mg', '1,8 mg', 'Con náuseas no se sube'] },
      { titulo: 'Qué logró', icono: 'Target', nodos: ['LEADER: menos eventos', 'Peso: moderado', 'Corazón débil: sin beneficio'] },
      { titulo: 'Qué vigilar', icono: 'Eye', nodos: ['Náuseas y líquidos', 'Vesícula', 'Páncreas', 'Tiroides medular'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una hormona que aprendió a quedarse',
      parrafos: [
        'El GLP-1 que fabrica el intestino es como un mensajero que toca la puerta y se va corriendo. En unos **2 minutos** ya casi no queda [2]. Si lo inyectáramos tal cual, habría que hacerlo a toda hora.',
        'La liraglutida es casi el mismo mensajero, con un cambio ingenioso. Le agregaron una cadena de grasa que se agarra de la albúmina, la proteína que más abunda en la sangre. Prendida de ella, viaja protegida y dura unas **13 horas** [2]. Suficiente para una inyección al día, pero no para una a la semana.',
        '¿Qué hace mientras está ahí? Le pide insulina al páncreas, solo cuando la glucosa está alta. Frena el glucagón. Vuelve más lento el estómago, y le avisa al cerebro que ya hay suficiente comida [3]. Por eso baja a la vez la glucosa, el apetito y el peso.',
        'Y por eso también marea. El mismo freno del estómago que ayuda a comer menos es el que produce náuseas cuando se aplica de golpe.',
      ],
    },
    {
      titulo: 'Subir la escalera sin saltarse peldaños',
      parrafos: [
        'En diabetes se empieza con **0,6 miligramos al día** durante una semana. Luego se pasa a 1,2. Si hace falta más control, después de otra semana se sube a 1,8 [1]. Son tres peldaños, y el primero no es una dosis de tratamiento. Es la dosis de presentación.',
        'Para manejar el peso se llega más lejos, a **3 miligramos diarios**. En los estudios esa subida se repartió en cuatro semanas [4]. Ojo con esto en el mostrador, porque son productos distintos, con plumas y nombres diferentes, y no se pueden intercambiar por cuenta propia.',
        'Ese calendario es el camino más rápido, no una obligación. Los expertos en efectos digestivos recomiendan **no subir mientras haya náuseas**. Se puede quedar en el mismo peldaño dos o cuatro semanas más, o volver al anterior [5]. Llegar tarde a la dosis no es un fracaso. Abandonar en la segunda semana, sí.',
        'Ayuda mucho la forma de comer. Porciones pequeñas, despacio, y **parar cuando aparece la llenura**, no cuando se acaba el plato. Menos grasa y menos frituras los primeros días. No acostarse recién comido. Y si hay vómito, sorbos de líquido durante el día [5].',
        'La mayoría mejora sola. La náusea suele durar unos ocho días y se concentra en las primeras cuatro o cinco semanas, cuando la dosis va subiendo [5].',
      ],
    },
    {
      titulo: 'LEADER, el estudio que le dio un lugar',
      parrafos: [
        'En 2016 se publicó LEADER. Participaron 9.340 personas con diabetes tipo 2 y riesgo cardiovascular alto, seguidas casi cuatro años. La mitad se aplicó liraglutida y la otra mitad, placebo, encima de su tratamiento habitual [6].',
        'El infarto, el ataque cerebrovascular o la muerte de causa cardiovascular ocurrieron en el 13 % con liraglutida y en el 14,9 % con placebo. Parece poca diferencia. Traducida a personas, hay que tratar a **66 durante tres años** para evitar uno de esos eventos [6]. También murió menos gente: 8,2 % contra 9,6 %.',
        'Lo interesante es lo que no explica ese resultado. La hemoglobina glicosilada bajó apenas 0,4 puntos más que con placebo, y el peso, 2,3 kilos [6]. Son diferencias modestas. Es otra prueba de que estos medicamentos hacen algo más que bajar el azúcar.',
        'Hubo un detalle para anotar: el pulso subió en promedio tres latidos por minuto [6]. En la mayoría no se siente. En alguien con el corazón débil puede importar, y enseguida vas a ver por qué.',
      ],
    },
    {
      titulo: 'El peso, con expectativas honestas',
      parrafos: [
        '¿Cuánto adelgaza la gente? Depende de la dosis y de si tiene diabetes. Sin diabetes, con 3 miligramos diarios y un plan de alimentación y ejercicio, se perdieron 8,4 kilos en poco más de un año. Con el mismo plan y placebo, 2,8 [7].',
        'Con diabetes cuesta más. En el estudio SCALE Diabetes, la dosis de 3 miligramos bajó un 6 % del peso y la de 1,8, un 4,7 %. El placebo logró un 2 % [8]. Para una persona de 90 kilos, el 6 % son unos cinco kilos y medio. Decirlo antes evita la decepción del tercer mes.',
        'También conviene ser franco con la comparación que todos preguntan. En un estudio directo, en personas sin diabetes, la semaglutida semanal bajó 15,8 % del peso y la liraglutida diaria, 6,4 %. Además, dejaron el tratamiento 27,6 % con liraglutida y 13,5 % con semaglutida [4].',
        'Entonces, ¿para qué sirve hoy? Para quien ya la usa y le va bien. Para quien no consigue o no puede pagar otra. Y para quien prefiere un medicamento que **sale del cuerpo en pocos días** si algo anda mal. Un control a los tres meses ayuda a decidir si vale la pena seguir.',
      ],
    },
    {
      titulo: 'Las señales que cambian el plan',
      parrafos: [
        'Empecemos por la **vesícula**, que es la complicación menos comentada. En LEADER, los problemas de cálculos aparecieron en el 3,1 % con liraglutida y en el 1,9 % con placebo [6]. Un dolor intenso bajo las costillas derechas, con fiebre o con la piel amarilla, va a urgencias.',
        'Sigue el **páncreas**. Mucha gente llega asustada con esto. En LEADER hubo 18 casos de pancreatitis aguda con liraglutida y 23 con placebo [6], así que el estudio no confirmó el temor. Aun así, un dolor fuerte y continuo en la boca del estómago que se va a la espalda obliga a suspenderla y a consultar de inmediato. Es la recomendación para todo el grupo [3].',
        'Ahora, la **tiroides**. En roedores, estos medicamentos aumentaron los tumores de las células C. En personas no se ha demostrado. En LEADER hubo un solo caso de cáncer medular, y fue en el grupo placebo [6]. Como un estudio así no alcanza para descartar algo tan raro, se eligió la prudencia. No se usan en quien tuvo **cáncer medular de tiroides**, en quien tiene familiares con él, ni en la neoplasia endocrina múltiple tipo 2 [3].',
        'Y falta el corazón cansado. Dos estudios probaron liraglutida en insuficiencia cardíaca con **fracción de eyección baja**. En uno no sirvió [9]. En el otro subió el pulso y hubo más eventos cardíacos graves: 10 % contra 3 % [10]. En esa persona no se empieza liraglutida sin que opine el cardiólogo.',
        'De la hipoglucemia ya sabes el patrón. Sola, casi no la causa. Con sulfonilurea o insulina sí, y son esas las que se revisan.',
      ],
    },
    {
      titulo: 'Lo que Estela se llevó a casa',
      parrafos: [
        'La primera conversación fue sobre la dosis. Estela no es intolerante a la liraglutida. Se saltó dos peldaños. Llamaste a su médico, y acordaron que descansara hasta dejar de vomitar y volviera a empezar en 0,6, con calma. Le mostraste en la pluma el número correcto y anotaron en un calendario el día de cada cambio, **con lápiz**, por si tocaba esperar.',
        'También le preguntaste si estaba orinando bien y si podía retener líquidos. El vómito que no cede deshidrata, y una persona deshidratada puede terminar con el riñón lesionado.',
        'La segunda conversación necesitó una llamada a la familia. La tía había tenido un cáncer **papilar**, el más común de la tiroides, que no nace en las células C. Ese antecedente no contraindica el medicamento. Si hubiera sido medular, la respuesta habría sido otra: no se aplica más, y se avisa al médico [3].',
        'Si no se logra saber qué cáncer fue, no se adivina. Se le cuenta al médico antes de la siguiente dosis, y él decide.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'La subida en diabetes, con permiso para esperar',
      alt: 'La liraglutida se inicia con 0,6 mg al día por una semana, sigue con 1,2 mg y, si hace falta y se tolera, llega a 1,8 mg.',
      hitos: [
        { cuando: 'Semana 1', titulo: '0,6 mg al día', texto: 'Para que el estómago se acostumbre. Casi no baja la glucosa, y así debe ser [1].', tono: 'normal' },
        { cuando: 'Semana 2', titulo: '1,2 mg al día', texto: 'Si la tolera. Para muchas personas es la dosis definitiva.', tono: 'bien' },
        { cuando: 'Semana 3 o después', titulo: '1,8 mg al día', texto: 'Solo si falta control. Fue la meta en LEADER, o la máxima que cada uno toleró [6].', tono: 'bien' },
        { cuando: 'Con náuseas o vómito', titulo: 'Quedarse o bajar', texto: 'Esperar de dos a cuatro semanas más en el mismo peldaño, o volver al anterior [5].', tono: 'alerta' },
      ],
      nota: 'Los pasos hasta 3 mg, en manejo de peso, dependen del producto. Síguelos en su ficha técnica.',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Qué tan frecuentes son las molestias',
      alt: 'Las náuseas son la molestia más común con liraglutida, y todas las molestias digestivas son más frecuentes con 3 mg que con 1,8 mg.',
      columnas: ['Molestia', 'Con 1,8 mg en diabetes', 'Con 3 mg en obesidad'],
      filas: [
        ['Náuseas', '10 a 40 %', '27 a 48 %'],
        ['Vómito', '4 a 17 %', '7 a 23 %'],
        ['Diarrea', '8 a 19 %', '16 a 26 %'],
        ['Estreñimiento', '11 %', '12 a 30 %'],
      ],
      nota: 'Son rangos entre varios estudios. La forma de preguntar cambió de uno a otro, y por eso son tan amplios.',
      fuente: 'recopilación de Gorgojo-Martínez y colaboradores [5].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'dato', dato: '66',
      titulo: 'Personas tratadas durante tres años para evitar un evento',
      texto: 'Es el número que calculó LEADER para infarto, ataque cerebrovascular o muerte cardiovascular, en gente con diabetes tipo 2 y riesgo alto [6].',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Cuánto peso se pierde, según quién y con qué dosis',
      alt: 'En personas con diabetes, la liraglutida de 3 mg baja 6 % del peso; en personas sin diabetes, la semaglutida semanal baja 15,8 % y la liraglutida 6,4 %.',
      eje: 'Porcentaje del peso inicial que se perdió en poco más de un año.',
      barras: [
        { etiqueta: 'Con diabetes: placebo', valor: 2.0, rotulo: '2,0 %', tono: 'normal' },
        { etiqueta: 'Con diabetes: liraglutida 1,8 mg', valor: 4.7, rotulo: '4,7 %', tono: 'bien' },
        { etiqueta: 'Con diabetes: liraglutida 3 mg', valor: 6.0, rotulo: '6,0 %', tono: 'bien' },
        { etiqueta: 'Sin diabetes: liraglutida 3 mg', valor: 6.4, rotulo: '6,4 %', tono: 'bien' },
        { etiqueta: 'Sin diabetes: semaglutida 2,4 mg semanal', valor: 15.8, rotulo: '15,8 %', tono: 'bien' },
      ],
      nota: 'Las tres primeras barras vienen de un estudio y las dos últimas de otro. Compara dentro de cada pareja, no entre estudios.',
      fuente: 'SCALE Diabetes, referencia 8, y STEP 8, referencia 4.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Antes de la primera pluma',
      alt: 'El cáncer medular de tiroides propio o familiar impide usar liraglutida; la insuficiencia cardíaca con fracción baja y la pancreatitis previa se consultan; la sulfonilurea o la insulina se ajustan.',
      preguntas: [
        { pregunta: '¿Tú o alguien de tu familia tuvo cáncer medular de tiroides o neoplasia endocrina múltiple tipo 2?', respuestas: [
          { cuando: 'Sí', hacer: 'No usarla. Avisar al médico para buscar otra opción.', tono: 'alto' },
          { cuando: 'Hubo cáncer de tiroides, no sé cuál', hacer: 'Averiguar antes de empezar.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Preguntar por el corazón y el páncreas.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Insuficiencia cardíaca con fracción baja, o pancreatitis alguna vez?', respuestas: [
          { cuando: 'Sí', hacer: 'Llamar al médico antes de entregar.', tono: 'alto' },
          { cuando: 'No', hacer: 'Mirar con qué otros medicamentos se combina.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Toma glibenclamida, glimepirida o insulina?', respuestas: [
          { cuando: 'Sí', hacer: 'Proponer un ajuste y enseñar a reconocer la hipoglucemia.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Enseñar la pluma, la escalera y las señales de alarma.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con las referencias 3, 9 y 10.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Don Álvaro termina hoy su primera semana con 0,6 mg y todavía tiene náuseas casi todo el día. ¿Qué le propones?',
      opciones: [
        { texto: 'Subir a 1,2 mg como está previsto, porque el cuerpo se adapta más rápido con más dosis.', correcta: false, retro: 'Subir con síntomas los empeora. Es la forma más segura de que abandone el tratamiento.' },
        { texto: 'Quedarse en 0,6 mg hasta que cedan, revisar cómo está comiendo y avisar al médico.', correcta: true, retro: 'El calendario marca el paso más rápido posible, no el obligatorio. Esperar unas semanas es válido.' },
        { texto: 'Suspenderla del todo, porque tener náuseas la primera semana indica alergia.', correcta: false, retro: 'Las náuseas son un efecto esperable del grupo, no una alergia. Casi siempre ceden.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una mujer con diabetes tipo 2 que pesa 100 kilos pregunta cuánto perdería con la dosis de 3 mg. ¿Qué es lo más honesto?',
      opciones: [
        { texto: 'Alrededor de seis kilos en un año, sumando alimentación y ejercicio.', correcta: true, retro: 'Es el promedio de SCALE Diabetes: 6 % del peso. Unas personas pierden más y otras menos.' },
        { texto: 'Unos dieciséis kilos, que es lo que se logra con estas inyecciones.', correcta: false, retro: 'Ese resultado es de la semaglutida semanal, y en personas sin diabetes.' },
        { texto: 'Nada, porque en diabetes estos medicamentos solo bajan la glucosa.', correcta: false, retro: 'Sí se pierde peso. Con diabetes suele ser menos que sin ella.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Cuál de estos relatos te hace enviar a la persona a urgencias?',
      opciones: [
        { texto: 'Náuseas suaves después del almuerzo, desde que subió a 1,2 mg.', correcta: false, retro: 'Es la molestia esperable de una subida. Se maneja con porciones pequeñas y paciencia.' },
        { texto: 'Estreñimiento de cuatro días, sin dolor y con el abdomen blando.', correcta: false, retro: 'Es frecuente. Se trabaja con líquidos, fibra y movimiento, y se consulta si persiste.' },
        { texto: 'Dolor intenso en la boca del estómago que se le va a la espalda.', correcta: true, retro: 'Puede ser pancreatitis. Se suspende la liraglutida y se consulta de inmediato.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Consulta la ficha de la liraglutida', texto: 'Úsala al entregar una pluma: dosis, precauciones y consejos en un solo lugar.', boton: 'Ver liraglutida', ruta: '/vademecum/liraglutida' },
    { titulo: 'Ponte en los zapatos de quien quiere bajar de peso', texto: 'Un caso de obesidad en el que tienes que hablar de metas reales, no de milagros.', boton: 'Resolver el caso', ruta: '/casos-clinicos/obesidad' },
  ],
  ejemploResuelto: {
    titulo: 'Tres semanas con Fredy',
    enunciado: 'Fredy, de 55 años, tiene diabetes tipo 2 y tuvo un infarto hace dos años. Su fracción de eyección es normal. Toma metformina y glimepirida de 4 mg. Le formularon liraglutida. Va en la tercera semana, con 1,2 mg, y su hemoglobina glicosilada inicial era de 8,1 %. Llama porque ayer, antes del almuerzo, tembló, sudó y se midió 58 de glucosa. ¿Cómo lo piensas?',
    pasos: [
      { titulo: 'Atiende primero la hipoglucemia', accion: 'Confirmas que tomó azúcar, que volvió a medir y que hoy está bien.', porque: 'Una glucosa de 58 con síntomas se trata en el momento. Las explicaciones vienen después.' },
      { titulo: 'Busca al responsable', accion: 'Señalas la glimepirida, no la liraglutida.', porque: 'La liraglutida pide insulina solo si la glucosa está alta. La sulfonilurea la pide siempre.' },
      { titulo: 'Propón el ajuste', accion: 'Llamas al médico para reducir o suspender la glimepirida.', porque: 'Al agregar un medicamento que baja la glucosa con fuerza, la sulfonilurea es la primera que sobra.' },
      { titulo: 'Defiende lo que protege', accion: 'Le explicas a Fredy por qué no debe dejar la liraglutida.', porque: 'Con un infarto previo, es de las que redujo eventos cardiovasculares [6].' },
      { titulo: 'Decide el siguiente peldaño', accion: 'Acuerdan no subir a 1,8 mg hasta ver los registros de dos semanas sin glimepirida.', porque: 'Si cambias dos cosas a la vez, no sabrás cuál funcionó.' },
    ],
    conclusion: 'El médico suspendió la glimepirida. Fredy no volvió a tener bajones y conservó la inyección que lo protege. Casi pierde el medicamento bueno por culpa del viejo.',
  },
  practica: {
    titulo: 'La llamada de Fanny', objetivo: [2, 4],
    enunciado: 'Fanny tiene 61 años y usa liraglutida de 1,8 mg desde hace cinco meses. Ha bajado nueve kilos y está feliz. Anoche, después de una bandeja paisa, le dio un dolor fuerte bajo las costillas derechas que le duró tres horas. Hoy amaneció con fiebre de 38,4 y sin apetito. Pregunta si puede pasar a la dosis de su cuñada, que usa la de 3 mg, «ya que esta la tolera tan bien».',
    preguntas: [
      '¿Qué sospechas y qué dos cosas de su historia aumentan ese riesgo?',
      '¿Qué le dices que haga hoy?',
      '¿Qué le respondes sobre la dosis de la cuñada?',
    ],
    pistas: [
      'Mira dónde está el dolor, cuándo empezó y qué se agregó hoy.',
      'Bajar de peso con rapidez también favorece los cálculos.',
      'Dos plumas de liraglutida pueden no ser el mismo producto.',
    ],
    solucion: [
      '**La sospecha.** Un cálculo que se complicó, posiblemente una colecistitis. Aumentan el riesgo la liraglutida [6] y haber perdido peso rápido.',
      '**Hoy.** Urgencias. Dolor bajo las costillas derechas con fiebre no se maneja con antiespasmódicos. Que lleve la pluma y no se aplique la dosis hasta que la valoren.',
      '**La dosis de la cuñada.** No. La presentación de 3 mg es otro producto y otra indicación. Subir la dosis es una decisión médica, y este no es el momento.',
      'Fíjate en el orden: primero la urgencia, después la pregunta que ella traía.',
    ],
  },
  caso: {
    titulo: 'Una recomendación para el doctor', objetivo: [3],
    contexto: 'Arturo tiene 63 años, diabetes tipo 2 y obesidad. Hace dos meses estuvo hospitalizado por insuficiencia cardíaca, con fracción de eyección de 27 %. Su pulso en reposo es de 92. Toma metformina, carvedilol y sacubitrilo con valsartán. Su médico te dice: «Quiero agregarle liraglutida, porque en LEADER protegió el corazón». Todavía no recibe un iSGLT2.',
    pregunta: '¿Qué le comentas?',
    opciones: [
      { texto: 'Que es buena idea, porque LEADER incluyó a muchas personas con el corazón enfermo como él.', correcta: false, retro: 'LEADER mostró menos eventos por arterias. En fracción de eyección baja hay dos estudios específicos, y no fueron favorables.' },
      { texto: 'Que es buena idea si empieza en 0,6 mg y sube cada dos semanas para no acelerar el pulso.', correcta: false, retro: 'Subir despacio ayuda con las náuseas. No cambia lo que se vio en la insuficiencia cardíaca con fracción baja.' },
      { texto: 'Que con esa fracción no mostró beneficio y hubo una señal de daño; propones un iSGLT2.', correcta: true, retro: 'En FIGHT no sirvió [9] y en LIVE hubo más eventos cardíacos graves [10]. El iSGLT2 es lo que le falta.' },
      { texto: 'Que mejor use sitagliptina, porque actúa por la misma vía y no acelera el pulso.', correcta: false, retro: 'No acelera el pulso, pero tampoco protege. Deja a Arturo sin el grupo que más le sirve.' },
    ],
  },
  errores: [
    { error: 'Pasar directo a 1,2 o 1,8 mg «porque la pluma lo permite».', correccion: 'Se empieza en 0,6 mg y se sube cada semana, o más despacio. Muéstrale el número en el selector.' },
    { error: 'Subir la dosis por calendario, aunque siga vomitando.', correccion: 'Con síntomas no se sube. Se espera de dos a cuatro semanas o se vuelve al peldaño anterior [5].' },
    { error: 'Contraindicarla por cualquier antecedente de tiroides.', correccion: 'El que importa es el cáncer medular, propio o familiar, y la neoplasia endocrina múltiple tipo 2. El hipotiroidismo no cuenta.' },
    { error: 'Usar dos plumas distintas de liraglutida como si fueran la misma.', correccion: 'Las presentaciones para diabetes y para peso tienen dosis máximas e indicaciones diferentes.' },
    { error: 'Recomendarla para «el corazón» sin preguntar por la fracción de eyección.', correccion: 'Redujo eventos de las arterias. En fracción de eyección baja no ayudó y dejó una señal de alerta [9,10].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué se aplica cada día y no cada semana?', respuesta: 'Porque su vida media es de unas 13 horas. Mucho más que el GLP-1 natural, pero corta para una inyección semanal.' },
    { objetivo: 2, pregunta: 'Di los tres peldaños en diabetes.', respuesta: '0,6 mg al día una semana, luego 1,2 mg y, si hace falta y se tolera, 1,8 mg.' },
    { objetivo: 2, pregunta: '¿Qué haces si le toca subir y sigue con náuseas?', respuesta: 'Esperar en la misma dosis, revisar la alimentación y los líquidos, y volver a la anterior si no mejora.' },
    { objetivo: 3, pregunta: '¿Qué redujo la liraglutida en LEADER?', respuesta: 'El conjunto de infarto, ataque cerebrovascular y muerte cardiovascular, de 14,9 a 13 %. También la muerte por cualquier causa.' },
    { objetivo: 3, pregunta: '¿Qué pasó en insuficiencia cardíaca con fracción baja?', respuesta: 'No hubo beneficio en FIGHT, y en LIVE hubo más eventos cardíacos graves.' },
    { objetivo: 4, pregunta: 'Una clienta tiene hipotiroidismo y toma levotiroxina. ¿Puede usar liraglutida?', respuesta: 'Sí. El hipotiroidismo no la contraindica. Lo que se busca es un antecedente de cáncer medular.' },
    { objetivo: 4, pregunta: 'Dolor bajo las costillas derechas y fiebre con liraglutida: ¿qué piensas?', respuesta: 'En la vesícula. Va a urgencias.' },
  ],
  resumen: [
    'La liraglutida copia al GLP-1 y dura **13 horas**: por eso es una inyección diaria.',
    'Se sube por peldaños: **0,6, 1,2 y 1,8 mg**. Con náuseas no se sube.',
    'En LEADER redujo **eventos cardiovasculares y muertes**. En el corazón con fracción de eyección baja **no ayudó**.',
    'Baja el peso de forma moderada: cerca del **6 %** en diabetes con la dosis de 3 mg.',
    'Vigila **vesícula y páncreas**, y pregunta siempre por **cáncer medular de tiroides** propio o familiar.',
  ],
  referencias: [cambioGlp1, min, consenso, step8, gorgojo, leader, scaleObesidad, scaleDiabetes, fight, live],
  keywords: [
    'liraglutida dosis', 'titulación de liraglutida', 'LEADER liraglutida', 'liraglutida 3 mg obesidad',
    'liraglutida náuseas', 'liraglutida cáncer medular de tiroides', 'liraglutida vesícula', 'agonista GLP-1 diario',
  ],
};
