/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Beltrame 2026 (diagnóstico, ensayos y
 *     marco por saturación), Craciun 2026, Duggan 2026, el metanálisis de Anker 2025 y
 *     el consenso de seguridad de Saal-Bauernschubert 2026 (dosis máximas, tiempos,
 *     reacciones, extravasación y fosfato).
 *   Solo el resumen: Packer 2024, Sato 2026 y HEART-FID 2023.
 *
 * NO se pudieron abrir la guía ESC de 2026 ni las fichas técnicas. Que la guía apoya
 * la saturación por debajo de 20 % se toma de Sato. Las dosis máximas y los tiempos
 * salen del consenso; el intervalo entre infusiones no se da porque no se comprobó.
 *
 * Diferencias entre fuentes:
 *   Criterio: el clásico (ferritina < 100, o 100-299 con saturación < 20 %) lo mantiene
 *     Duggan 2026; Packer 2024 propone dejar solo la saturación, y Sato 2026 dice que
 *     la guía ESC de 2026 la apoya. Se cuentan los dos, con su fecha.
 *   Participantes con saturación < 20 % en AFFIRM-AHF: «cerca de 80 %» en Beltrame,
 *     83 % en Anker. En la gráfica se usan los de Anker (40, 68 y 83) y, para IRONMAN,
 *     el 76 % de Beltrame.
 *   El metanálisis encontró menos beneficio en mujeres (interacción con el sexo).
 *     Beltrame pide no negarles el tratamiento por eso. No se detalla en la lectura.
 *
 * Cálculos propios. Saturación = hierro ÷ capacidad × 100: Eutimio, 45 ÷ 340 = 13,2 %;
 * ejemplo, 52 ÷ 310 = 16,8 %. Riesgo relativo 0,72 = 28 % menos.
 */
import { BELTRAME, CRACIUN, DUGGAN, HEARTFID, META_HIERRO, PACKER_HIERRO, SAAL, SATO } from './fuentes.mjs';

export default {
  titulo: 'Déficit de hierro en IC: diagnóstico con ferritina y saturación de transferrina, y hierro intravenoso',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Una bodega puede estar llena y el barrio quedarse sin cemento. Basta con que los camiones no salgan. Esta clase trata de una bodega así, que llevamos todos por dentro, y de un hombre que descubrió el faltante antes que su propio examen.' },
  objetivo: 'El objetivo de esta clase es que puedas leer juntas la ferritina y la saturación de transferrina, saber a quién le puede servir el hierro intravenoso, y acompañar una infusión sin sustos ni promesas de más.',
  gancho: {
    titulo: 'El inventario dice que hay',
    texto: 'Eutimio tiene sesenta y siete años y maneja la bodega de un depósito de materiales en Soledad, Atlántico. Su fracción de eyección es de 36 %. La presión está bien, los tobillos también. Y no es capaz de subir la rampa del cargue sin sentarse en un bulto. Le dijeron que sus exámenes salieron buenos, que anemia no tiene. Él te pone la hoja al frente y señala un renglón con la uña. «Ferritina, ciento sesenta. Eso es lo guardado, ¿no? O sea que hierro hay». Se seca la frente. «Pero cuando mi inventario dice que hay, y el cliente jura que no le llegó nada, yo voy y miro».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/instituciones.webp', ancho: 1000, alto: 667,
      alt: 'Una mujer muestra unas gráficas en una pantalla a un grupo de personas sentadas alrededor de una mesa.',
      pie: 'Un número aislado convence rápido. Puesto al lado de otro, a veces cuenta una historia distinta.',
    },
    {
      tipo: 'revista', despuesDe: 1,
      src: '/img/clases/globulos-rojos-palidos-por-falta-de-hierro.webp', ancho: 750, alto: 750,
      credito: { fuente: 'Al Amri T, Al Mamari I, AlSawafi AS, et al. Cureus. 2024;16(6):e62175, figura 1', url: 'https://doi.org/10.7759/cureus.62175', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Glóbulos rojos vistos al microscopio. Muchos son pequeños y tienen el centro muy claro, casi vacío.',
      pie: 'Glóbulos rojos pequeños y con el centro casi vacío: así se ven cuando la falta de hierro ya llegó a la sangre. Es la muestra de una niña de 12 años con una anemia muy grave, sin insuficiencia cardíaca. En Eutimio esta imagen podría salir normal, porque el músculo y el corazón sienten la falta antes que la hemoglobina.',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/mancha-por-hierro-intravenoso-al-mes.webp', ancho: 750, alto: 737,
      credito: { fuente: 'Barez T, de Vries B, Burton A. Cureus. 2026;18(3):e105577, figura 2', url: 'https://doi.org/10.7759/cureus.105577', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Brazo con manchas de color café alrededor del pliegue del codo.',
      pie: 'Un mes después de que el hierro se saliera de la vena. La mancha café es el propio hierro, metido en la piel. Le pasó a una mujer embarazada en Australia, con otra presentación: hierro polimaltosa. No duele, pero nadie le puede prometer cuándo se irá.',
    },
    {
      tipo: 'revista', despuesDe: 6,
      src: '/img/clases/mancha-por-hierro-intravenoso-a-los-tres-anos.webp', ancho: 750, alto: 563,
      credito: { fuente: 'Barez T, de Vries B, Burton A. Cureus. 2026;18(3):e105577, figura 3', url: 'https://doi.org/10.7759/cureus.105577', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'El mismo brazo, sin manchas visibles.',
      pie: 'El mismo brazo, más de tres años después. La mancha se fue sola, y empezó a aclararse hacia el noveno mes. Es un caso con final feliz. No significa que todas se borren.',
    },
  ],
  activacion: [
    { pregunta: '¿Se puede tener falta de hierro con la hemoglobina normal?', respuesta: 'Sí, y en insuficiencia cardíaca es frecuente. El hierro sirve para mucho más que hacer glóbulos rojos: el músculo y el corazón lo usan para producir energía.' },
    { pregunta: '¿Por qué crees que no basta con comprar pastillas de hierro?', respuesta: 'Porque el cuerpo inflamado les cierra la entrada en el intestino. Cuando se probaron en insuficiencia cardíaca, no mejoraron la capacidad de esfuerzo.' },
  ],
  objetivos: [
    'Explicar qué mide la ferritina, qué mide la saturación de transferrina y por qué pueden contradecirse.',
    'Comparar el criterio clásico de déficit de hierro con el que se basa en la saturación.',
    'Decir qué se puede esperar del hierro intravenoso, qué no, y a quién se le estudió.',
    'Revisar una orden de hierro intravenoso y reconocer sus problemas más comunes.',
  ],
  conceptos: [
    { icono: 'Package', termino: 'Ferritina', definicion: 'Refleja el hierro guardado. También sube con la inflamación, así que un valor normal puede engañar [1].' },
    { icono: 'Route', termino: 'Transferrina', definicion: 'La proteína que lleva el hierro por la sangre hasta donde se necesita. Es el camión.' },
    { icono: 'Percent', termino: 'Saturación de transferrina (TSAT)', definicion: 'Qué parte de la carga que cabe en los camiones va ocupada. Por debajo de 20 %, está circulando poco hierro [1].' },
    { icono: 'Lock', termino: 'Hepcidina', definicion: 'Hormona que sube con la inflamación y cierra la salida del hierro: en el intestino y en los depósitos [1].' },
  ],
  mapa: {
    centro: 'Falta hierro, ¿dónde?',
    ramas: [
      { titulo: 'En la bodega', icono: 'Package', nodos: ['Ferritina baja', 'Pérdida de sangre o poca entrada'] },
      { titulo: 'En la carretera', icono: 'Route', nodos: ['Saturación menor de 20 %', 'Ferritina normal o alta', 'Inflamación'] },
      { titulo: 'Qué se hace', icono: 'Syringe', nodos: ['Hierro por la vena', 'Buscar la causa'] },
      { titulo: 'Qué se vigila', icono: 'Eye', nodos: ['La vena', 'Reacciones', 'Fosfato', 'Control en 4 a 6 semanas'] },
    ],
  },
  secciones: [
    {
      titulo: 'Ir a mirar los camiones',
      parrafos: [
        'Eutimio tiene razón en casi todo. La ferritina cuenta lo guardado, y ciento sesenta parece bastante. Pero ese número tiene un vicio: también sube cuando el cuerpo está inflamado. Y la insuficiencia cardíaca inflama [1]. Es como un inventario que suma bultos cada vez que hay desorden en la bodega.',
        'Buscas otro renglón, uno que nadie le señaló. Saturación de transferrina: trece por ciento. La transferrina es la flota. **La saturación dice cuánta carga va de verdad en los camiones** [1]. De cada cien espacios, ochenta y siete iban vacíos.',
        '¿Y quién cerró el portón? Una hormona que se llama hepcidina. Aumenta con la inflamación y deja el hierro encerrado en los depósitos. El cuerpo lo hace para defenderse, porque muchos microbios también viven de ese hierro. Le sirve contra una infección de pocos días. Contra una enfermedad de años, no.',
        'Le das vuelta a la hoja y le dibujas la bodega, el portón y la carretera. Él mira un rato. «Entonces yo tengo cemento y no tengo despacho», dice. Mejor explicado, imposible. **La hemoglobina de Eutimio es normal. Sus músculos son los que se quedaron sin pedido.**',
      ],
    },
    {
      titulo: 'Dos reglas para la misma bodega',
      parrafos: [
        'Aquí hay una discusión abierta, y conviene conocer los dos lados. La regla clásica viene de los pacientes de riñón. Dice que falta hierro si la ferritina baja de cien. O si está entre cien y doscientos noventa y nueve, con la saturación por debajo de veinte. Una revisión australiana de 2026 la sigue usando [2].',
        'El problema es a quién mete. Más de un tercio de los que la cumplen tiene la flota bien cargada, con más de veinte por ciento [1]. En 2024 un grupo de los propios investigadores del tema pidió cambiarla: **olvidarse de la ferritina y mirar solo la saturación** [3]. La guía europea de 2026 apoya ese camino [4].',
        '¿Es un pleito de oficina? No. Cuando se reúnen los ensayos, el hierro por la vena ayudó sobre todo a quienes tenían la saturación por debajo de veinte. En los demás no se vio diferencia. Falta algo, eso sí: un ensayo diseñado desde el principio para comprobarlo [1,4].',
        'Eutimio cumple las dos reglas, así que con él nadie discute. Pero en la oficina del depósito trabaja Zenaida, que lleva las cuentas y también tiene el corazón débil. Ferritina de setenta, saturación de veintisiete. Con la regla vieja, le falta hierro. Con la nueva, no. Si ves un caso como el de ella, escribe los dos números y la fecha de la regla que usaste.',
      ],
    },
    {
      titulo: 'Las pastillas en la reja',
      parrafos: [
        'La esposa de Eutimio ya había resuelto el asunto. Trae un frasco de sulfato ferroso, recomendado por la vecina. «Dos al día, con jugo de naranja». Es barato y suena lógico. ¿Por qué no?',
        'Piensa en el portón. La hepcidina también cierra la entrada del intestino. La pastilla llega, toca y se devuelve. Se probó en serio, con más de doscientas personas con el corazón débil y falta de hierro. Tomaron hierro oral en dosis altas durante dieciséis semanas. **No mejoraron su capacidad de esfuerzo** [1]. Lo que sí suele traer es estreñimiento.',
        'Por la vena, el hierro entra por otro lado y se salta la reja. Por eso, cuando en esta enfermedad se habla de tratar la falta de hierro, se habla de una infusión [5].',
        'No le quitas el frasco de la mano. Le preguntas a él otra cosa, la que haría cualquier bodeguero: ¿por dónde se está saliendo? Porque el hierro no se evapora. Eutimio se rasca la nuca. Le duele la espalda de tanto cargar. Se toma dos o tres ibuprofenos diarios, desde hace como un año.',
      ],
    },
    {
      titulo: 'Lo que se puede prometer',
      parrafos: [
        'Eutimio quiere saber si va a volver a subir la rampa. Merece una respuesta honrada. Seis ensayos, más de siete mil personas. En el primer año, **las hospitalizaciones y las muertes del corazón, sumadas, bajaron un veintiocho por ciento** [6]. La mayor parte fueron hospitalizaciones. Por separado, las muertes no bajaron de forma demostrada.',
        'Hay que contar también lo que no salió bien. El ensayo más grande, con tres mil personas, no alcanzó la meta que se había puesto [7]. ¿La explicación más probable? Seis de cada diez tenían los camiones bien cargados. Darle hierro a quien no le falta circulación es mandar bultos a una obra que no los pidió.',
        'En cuanto a la rampa: en uno de los primeros ensayos, caminaron unos treinta y cinco metros más en seis minutos [1]. Es una mejoría que se nota en la calle, y no todo el mundo la tiene.',
        'Y hay una frontera. Todo esto se estudió en personas con la fracción de eyección reducida o casi. **Cuando la fracción está conservada, solo hay dos ensayos pequeños, y no alcanzan para recomendarlo** [1]. Ahí el hierro se da por otras razones, como una anemia.',
      ],
    },
    {
      titulo: 'El día del cargue',
      parrafos: [
        'Le ordenaron carboximaltosa de hierro, mil miligramos, en una clínica de día. Llega con camisa de manga larga y cara de susto. Un primo le contó que «eso da un soponcio». Revisas la orden antes que la vena. Mil es **lo máximo de esa presentación en una sola infusión, y va en quince minutos**. La derisomaltosa admite hasta dos mil, en más tiempo [8]. Son dos hierros con reglas distintas, y confundirlos es un error clásico.',
        'Después, tres preguntas. ¿Alguna reacción antes con hierro? ¿Fiebre o antibiótico en estos días? Con una infección activa se espera. ¿Qué tan buena es la vena? Se escoge una firme, lejos del pliegue del codo, y se prueba con suero. Si el hierro se sale, tiñe la piel, y la mancha puede durar años.',
        'A los cuatro minutos se le pone la cara roja y siente el pecho apretado. No hay ronchas ni hinchazón, y la presión apenas baja. Casi siempre es una reacción leve a la velocidad. **Se para, se espera a que pase y se vuelve a empezar más despacio** [8]. No se le inyecta un antialérgico «por si acaso»: esa costumbre ayuda poco y puede enredar el cuadro.',
        'Si hubiera sido ahogo, ronchas o un desplome de la presión, la historia sería otra. Eso es anafilaxia. Se trata con adrenalina y ese hierro no se vuelve a poner. Por eso los primeros quince minutos no se le quita el ojo a nadie, y el carro de paro está cerca. Eutimio terminó sin problema. «¿Eso era todo?», preguntó, un poco decepcionado.',
      ],
    },
    {
      titulo: 'Cuadrar el inventario',
      parrafos: [
        'A las dos semanas llama. Se siente peor: flojo, con dolor en los huesos. ¿El hierro no sirvió? Antes de contestar piensas en el fosfato. La carboximaltosa lo baja en casi la mitad de las personas. Con la derisomaltosa pasa en cuatro de cada cien [8]. A menudo no se nota. Cuando se nota, se parece mucho a la misma falta de hierro. Por eso no se pide otra dosis: se pide un fosfato.',
        'El suyo estaba bajo, y se recuperó con seguimiento. A las seis semanas se repitieron los exámenes, que es el momento en que ya se pueden leer [1]. Ferritina, trescientos diez. Eso solo dice que llegó mercancía. Saturación, veintiséis. Ese era el número que importaba.',
        'Faltaba el hueco. Una endoscopia encontró tres úlceras pequeñas en el estómago, obra del ibuprofeno. Que, de paso, tampoco le conviene a su corazón. Lo dejó. Si nadie hubiera preguntado por la espalda, en un año estaría otra vez en cero.',
        'En noviembre subió la rampa. Despacio, pero de una. En el último metro no había nadie a quien contárselo. Entonces bajó, buscó la hoja de los exámenes y escribió al lado de la ferritina, con marcador de bodega: «OJO. Lo guardado no es lo despachado».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Cuatro hojas de examen, dos reglas',
      alt: 'Con saturación menor de 20 % las dos reglas coinciden si la ferritina es menor de 300; con ferritina baja y saturación normal, la regla clásica dice que falta hierro y la nueva que no.',
      columnas: ['Persona', 'Ferritina (µg/L)', 'Saturación', 'Regla clásica', 'Regla por saturación'],
      filas: [
        ['Eutimio', '160', '13 %', 'Le falta', 'Le falta'],
        ['Zenaida', '70', '27 %', 'Le falta', 'No le falta'],
        ['Alguien muy inflamado', '380', '14 %', 'No le falta', 'Le falta'],
        ['Alguien con reservas', '210', '31 %', 'No le falta', 'No le falta'],
      ],
      nota: 'Regla clásica: ferritina menor de 100, o de 100 a 299 con saturación menor de 20 %. Fíjate en la tercera fila. Casi todos los ensayos excluyeron a quien tenía 300 o más, así que en ella hay menos pruebas de que el hierro sirva.',
      fuente: 'referencias 1, 2, 4 y 6; valores inventados.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: '¿A cuántos les faltaba despacho en cada ensayo?',
      alt: 'En HEART-FID, el ensayo que no alcanzó su meta, solo 40 de cada 100 tenían saturación menor de 20 %; en los otros tres eran entre 68 y 83.',
      eje: 'Participantes con saturación menor de 20 %, de cada 100',
      barras: [
        { etiqueta: 'AFFIRM-AHF (2020)', valor: 83, rotulo: '83', tono: 'bien' },
        { etiqueta: 'IRONMAN (2022)', valor: 76, rotulo: '76', tono: 'bien' },
        { etiqueta: 'HEART-FID (2023)', valor: 40, rotulo: '40', tono: 'alerta' },
        { etiqueta: 'FAIR-HF2 (2025)', valor: 68, rotulo: '68', tono: 'bien' },
      ],
      nota: 'Ninguno de los cuatro cumplió con holgura su objetivo principal. La señal clara aparece al sumarlos. Comparar ensayos entre sí orienta, pero no prueba.',
      fuente: 'referencias 1 y 6.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: '¿Se discute el hierro por la vena?',
      alt: 'Se mira la fracción de eyección, luego la saturación y por último si hay una infección activa.',
      preguntas: [
        { pregunta: '¿La fracción de eyección es de 45 % o menos?', respuestas: [
          { cuando: 'No', hacer: 'No se da solo por el corazón. Se busca otra razón, como anemia', tono: 'normal' },
          { cuando: 'Sí', hacer: 'Mira la saturación', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿La saturación es menor de 20 %?', respuestas: [
          { cuando: 'No, y la ferritina es menor de 100', hacer: 'Zona de discusión: se decide en consulta, con los dos números', tono: 'alerta' },
          { cuando: 'No, y la ferritina es de 100 o más', hacer: 'No hay motivo para darlo', tono: 'normal' },
          { cuando: 'Sí', hacer: 'Revisa si es el momento', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Tiene una infección activa?', respuestas: [
          { cuando: 'Sí', hacer: 'Se trata primero y se aplaza la infusión', tono: 'alerta' },
          { cuando: 'No', hacer: 'Se propone la infusión y se busca por dónde se pierde el hierro', tono: 'bien' },
        ] },
      ],
      nota: 'Los ensayos usaron cortes de 40, 45 o 50 % según el caso.',
      fuente: 'referencias 1, 4, 6 y 8.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Lee el apellido del hierro',
      texto: 'Carboximaltosa: máximo 1.000 mg por infusión. Derisomaltosa: máximo 2.000 mg. Hierro sacarosa: máximo 500 mg, y en más de tres horas y media. Un número correcto en el producto equivocado es una sobredosis. Confirma con la ficha de lo que tienes en la mano [8].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer con fracción de 33 % tiene ferritina de 85 y saturación de 29 %. ¿Cómo lo reportas?',
      opciones: [
        { texto: 'Le falta hierro, porque la ferritina está por debajo de 100.', correcta: false, retro: 'Es lo que dice la regla clásica [2]. Pero omites que su saturación es normal, y ese es el grupo en el que el hierro por la vena no mostró diferencia.' },
        { texto: 'Cumple la regla clásica, pero no la de saturación: que se decida con ambos datos.', correcta: true, retro: 'Correcto. Pones los dos números sobre la mesa y dices de dónde sale cada regla. Eso le sirve más a quien decide que un sí o un no.' },
        { texto: 'No le falta hierro, porque la hemoglobina no aparece alterada en la hoja.', correcta: false, retro: 'La hemoglobina no decide aquí. Puede haber falta de hierro sin anemia [1].' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'A los cinco minutos de la infusión, una mujer siente calor en la cara y picazón leve. Respira bien y la presión es de 112. ¿Qué se hace?',
      opciones: [
        { texto: 'Se detiene la infusión y, si pasa, se reanuda más despacio.', correcta: true, retro: 'Eso es. Es una reacción leve, y así se maneja [8]. Se anota en la historia para la próxima vez.' },
        { texto: 'Se suspende para siempre y se marca como alergia al hierro.', correcta: false, retro: 'Con esa etiqueta podría perder un tratamiento que le sirve. Una reacción leve a la velocidad no es una anafilaxia.' },
        { texto: 'Se le aplica adrenalina y se sigue a la misma velocidad.', correcta: false, retro: 'La adrenalina es para la anafilaxia: ahogo, ronchas generalizadas, presión que se desploma. Y si hubo una reacción, la velocidad no se deja igual.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Otra forma de quedarse sin hierro', texto: 'Cuando la falta ya llegó a la hemoglobina, el camino es distinto y las pastillas sí tienen lugar. Practícalo con este caso.', boton: 'Ver el caso de anemia', ruta: '/casos-clinicos/anemia-ferropenica' },
    { titulo: 'Revisa el ibuprofeno', texto: 'Le hizo dos daños a Eutimio: uno en el estómago y otro en el corazón. Mira con qué más choca.', boton: 'Ver ibuprofeno', ruta: '/vademecum/ibuprofeno' },
  ],
  ejemploResuelto: {
    titulo: 'La orden de mil quinientos',
    enunciado: 'Una mujer de 71 años con fracción de 34 % trae esta orden: «carboximaltosa de hierro 1.500 mg por la vena, dosis única, en 15 minutos». En su hoja: hierro sérico de 52 µg/dL, capacidad total de transporte de 310 µg/dL, ferritina de 240 µg/L y hemoglobina de 11,1 g/dL. Terminó un antibiótico hace un mes. La saturación no viene calculada.',
    pasos: [
      { titulo: 'Calcula la saturación', accion: '52 dividido entre 310, por 100: 16,8 %.', porque: 'Muchos laboratorios entregan los dos valores y no el porcentaje. Sin él no puedes usar ninguna de las dos reglas.' },
      { titulo: 'Aplica las reglas', accion: 'Ferritina entre 100 y 299 con saturación menor de 20 %: cumple la clásica y la nueva.', porque: 'Cuando coinciden, no hay nada que discutir sobre el diagnóstico [1].' },
      { titulo: 'Revisa el momento', accion: 'Sin fiebre ni antibiótico desde hace un mes.', porque: 'La infusión se aplaza solo si hay una infección activa [8].' },
      { titulo: 'Compara la dosis con el producto', accion: 'Máximo de carboximaltosa por infusión: 1.000 mg. La orden pide 1.500.', porque: 'La dosis total puede estar bien calculada. Lo que no se puede es ponerla toda ese día con ese producto.' },
      { titulo: 'Llama y propone', accion: 'Que se reparta en dos visitas, según la ficha, o que se considere una presentación que admita esa dosis.', porque: 'Llegas con la solución y no solo con el problema. La decisión es de quien formula.' },
    ],
    conclusion: 'El diagnóstico está bien. La orden excede el máximo por infusión y se corrige antes de canalizar la vena.',
  },
  practica: {
    titulo: 'Tres personas en la sala de infusión',
    objetivo: [2, 4],
    enunciado: 'Es lunes y hay tres citas para hierro por la vena. Una: hombre de 59 años, fracción de 30 %, ferritina de 410, saturación de 12 %. Dos: mujer de 76 años, fracción de 60 %, ferritina de 90, saturación de 18 %, hemoglobina de 13,2 y ningún sangrado conocido. Tres: hombre de 64 años, fracción de 38 %, ferritina de 60, saturación de 11 %, con fiebre desde el sábado y amoxicilina.',
    preguntas: ['¿A quién le falta hierro según cada regla?', '¿Qué particularidad tiene cada caso?', '¿Qué propones para hoy?'],
    pistas: ['La ferritina de 410 no quiere decir abundancia.', 'Mira la fracción de eyección de la segunda.', 'Mira qué le empezó el sábado al tercero.'],
    solucion: [
      'Al primero, solo con la regla de saturación, porque su ferritina pasa de 299. A la segunda y al tercero, con las dos.',
      'El primero quedó por fuera de casi todos los ensayos por su ferritina alta. Se comenta con el cardiólogo antes de ponerlo, y se busca qué lo inflama.',
      'La segunda tiene la fracción conservada y no tiene anemia. En ese grupo no hay pruebas suficientes [1]. La cita se revisa con quien la ordenó.',
      'El tercero tiene la indicación más clara y el peor día. Se trata la infección y se reprograma.',
      'De tres citas, quizá hoy no se ponga ninguna. También eso es hacer bien el trabajo.',
    ],
  },
  caso: {
    titulo: 'La segunda bolsa',
    objetivo: [3, 4],
    contexto: 'Hace tres semanas una mujer de 69 años, con fracción de 35 %, recibió carboximaltosa de hierro. Era su tercera infusión del año. Ahora está más cansada que antes, le cuesta levantarse de la silla y le duelen las costillas. Su hija trae plata para «ponerle otra, que esa se le acabó».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le agendas la infusión, porque el cansancio indica que el hierro volvió a bajar.', correcta: false, retro: 'Tres semanas es poco para que se agote. Y otra dosis de la misma presentación podría empeorar lo que tiene.' },
      { texto: 'Le explicas que el hierro no le sirvió y que conviene dejarlo del todo.', correcta: false, retro: 'Todavía no se sabe. La respuesta se mide entre las cuatro y las seis semanas, y hay otra explicación más urgente.' },
      { texto: 'Le sugieres un multivitamínico con hierro mientras llega el control de rutina.', correcta: false, retro: 'El hierro oral no resuelve esto, y se pierde tiempo. Debilidad y dolor de huesos tras varias dosis tienen un sospechoso.' },
      { texto: 'La remites pronto para medir el fosfato, y le pides a su médico revisar el plan.', correcta: true, retro: 'Correcto. Varias dosis de carboximaltosa, debilidad y dolor óseo: hay que medir el fosfato [8]. Si está bajo, se corrige y se discute cambiar de presentación.' },
    ],
  },
  errores: [
    { error: 'Descartar la falta de hierro porque la hemoglobina es normal.', correccion: 'El músculo y el corazón pueden estar sin hierro mucho antes. Pide ferritina y saturación [5].' },
    { error: 'Leer una ferritina de 160 como «hierro de sobra».', correccion: 'La ferritina sube con la inflamación. Mira la saturación en la misma hoja [1].' },
    { error: 'Recomendar sulfato ferroso para el cansancio de la insuficiencia cardíaca.', correccion: 'El hierro oral no mejoró el esfuerzo en estas personas [1]. Si hay falta, se discute el de la vena.' },
    { error: 'Prometer que la infusión alarga la vida.', correccion: 'Lo demostrado es menos hospitalizaciones. La reducción de muertes por separado no se ha probado [6].' },
    { error: 'Pasar la dosis de una presentación de hierro a otra sin revisar.', correccion: 'Cada una tiene su máximo y su tiempo [8]. El nombre completo va en la orden, en la etiqueta y en la verificación.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué alguien puede tener ferritina normal y falta de hierro?', respuesta: 'Porque la inflamación sube la ferritina y encierra el hierro en los depósitos. Hay guardado, pero circula poco, y la saturación sale baja.' },
    { objetivo: 1, pregunta: 'Calcula la saturación: hierro de 48, capacidad de transporte de 320.', respuesta: '48 dividido entre 320, por 100: 15 %. Está por debajo de 20.' },
    { objetivo: 2, pregunta: '¿En qué se diferencian las dos reglas?', respuesta: 'La clásica acepta una ferritina menor de 100 aunque la saturación sea normal. La otra exige una saturación menor de 20 % y deja de lado la ferritina.' },
    { objetivo: 3, pregunta: '¿Qué le prometes, y qué no, a alguien que va a recibir hierro por la vena?', respuesta: 'Que puede bajar las hospitalizaciones y que quizá camine mejor. No que vivirá más. Y con fracción conservada, ni siquiera lo primero está probado.' },
    { objetivo: 4, pregunta: '¿Qué revisas antes de una infusión?', respuesta: 'El nombre completo del producto y su máximo, las reacciones previas, si hay infección activa y la calidad de la vena.' },
  ],
  resumen: [
    'La ferritina es lo guardado. La saturación es lo que va en los camiones.',
    'La regla clásica usa las dos; la guía europea de 2026 se inclina por la saturación menor de 20 % [4].',
    'En esta enfermedad las pastillas de hierro no funcionaron. El de la vena evita hospitalizaciones.',
    'Cada hierro tiene su dosis máxima y su tiempo. Lee el nombre completo [8].',
    'Reponer no basta: hay que encontrar por dónde se pierde.',
  ],
  referencias: [BELTRAME, DUGGAN, PACKER_HIERRO, SATO, CRACIUN, META_HIERRO, HEARTFID, SAAL],
  keywords: ['déficit de hierro', 'ferritina', 'saturación de transferrina', 'hierro intravenoso', 'carboximaltosa de hierro', 'derisomaltosa de hierro', 'hepcidina', 'hipofosfatemia', 'extravasación de hierro', 'insuficiencia cardíaca'],
};
