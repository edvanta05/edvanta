/**
 * Unidad 2, clase 3. Precio, promociones y percepción de valor.
 *
 * Fuentes leídas en esta tarea: Ley 1751 de 2015, artículo 23; Ley 1438 de
 * 2011, artículo 87; Resolución 1896 de 2023, artículos 3, 6 a 9 y 25, en la
 * compilación del INVIMA; Pisani y otros, 2023, precio y calidad de
 * medicamentos en Indonesia, con su figura 6; Groß y Seifert, 2025,
 * preparados de equinácea en Alemania, con su figura 6; Díaz-Lago y otros,
 * 2023, precio y eficacia percibida; Håkonsen y otros, 2020, genéricos de
 * venta libre en Suecia; Heikkilä y otros, 2011, ya leído para la unidad 1.
 *
 * Castaño y su droguería son ficticios.
 */
import { PISANI, LEY1751, LEY1438, RES1896, DIAZLAGO, GROSS, HEIKKILA, HAKONSEN } from './fuentes.mjs';

export default {
  titulo: 'Precio, promociones y percepción de valor',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la tercera clase de la unidad 2 del Curso de Marketing en Droguerías y Farmacias. El precio es la decisión comercial más visible de una droguería, y también la más delicada. En esta clase vas a ver cómo se regula, cómo influye en lo que el cliente cree y qué promociones permite la norma colombiana.',
  },
  objetivo: 'Al terminar vas a poder fijar precios y diseñar promociones en una droguería con criterio, sin engañar al cliente y dentro de lo que permite la Resolución 1896 de 2023.',
  gancho: {
    titulo: 'El cliente que desconfía de lo barato',
    texto: 'Castaño atiende una droguería en Neiva. Una clienta rechaza un genérico de acetaminofén: «si es tan barato, no debe servir». Minutos después, un proveedor propone una promoción de «lleve dos, pague uno» en un antigripal y un bono para quien más lo venda. Castaño tiene que decidir qué decirle a la clienta y qué responderle al proveedor.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/precio-del-mismo-medicamento-en-distintos-puntos-de-venta.webp', ancho: 777, alto: 563,
      credito: { fuente: 'Pisani E, Dewi A, Palagyi A, et al. Am J Trop Med Hyg. 2023;108(6):1287–99, figura 6', url: 'https://doi.org/10.4269/ajtmh.22-0692', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de puntos en inglés con el precio pagado por tableta en distintos puntos de venta para ocho productos idénticos, junto a su precio máximo de venta marcado con un triángulo.',
      pie: 'Cada fila es un mismo producto: igual medicamento, dosis y marca. Los círculos y rombos son el precio pagado en distintos puntos de venta, en rupias por tableta; los círculos son genéricos sin marca, o INN generic, y los rombos, productos de marca, o branded. El triángulo es el precio máximo de venta. Un mismo producto puede costar varias veces más según dónde se compre [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/precio-y-dosis-diaria-de-preparados-de-equinacea.webp', ancho: 690, alto: 420,
      credito: { fuente: 'Groß C, Seifert R. Naunyn Schmiedebergs Arch Pharmacol. 2024;398(5):5743–56, figura 6', url: 'https://doi.org/10.1007/s00210-024-03634-2', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de dispersión en inglés con el precio de la dosis diaria recomendada frente a la cantidad de planta por dosis diaria en preparados de equinácea.',
      pie: 'Cada punto es un preparado de equinácea vendido en Alemania. El eje vertical es el precio de la dosis diaria recomendada, en euros; el horizontal, la cantidad de planta que aporta esa dosis, en gramos, o drug equivalent. Los puntos no siguen ninguna tendencia: pagar más no significa recibir más producto [6].',
    },
  ],
  activacion: [
    { pregunta: '¿Crees que un medicamento más caro funciona mejor que uno más barato con el mismo principio activo?', respuesta: 'Mucha gente lo cree. Un experimento mostró que el precio alto aumenta la eficacia percibida incluso de un medicamento que no funciona.' },
  ],
  objetivos: [
    'Describir cómo se regulan los precios de los medicamentos en Colombia.',
    'Explicar por qué el precio no es un indicador de calidad ni de eficacia.',
    'Comunicar el valor de un genérico de forma veraz al cliente.',
    'Diseñar promociones de venta libre que cumplan la Resolución 1896 de 2023.',
  ],
  conceptos: [
    { icono: 'Scale', termino: 'Precio internacional de referencia', definicion: 'Tope para el precio de los medicamentos en Colombia, que se fija con base en comparaciones internacionales [2].' },
    { icono: 'Landmark', termino: 'Comisión de precios', definicion: 'La Comisión Nacional de Precios de Medicamentos y Dispositivos Médicos formula y regula la política de precios [3].' },
    { icono: 'Tag', termino: 'Promoción', definicion: 'Actividades informativas y de persuasión que buscan inducir la dispensación, la adquisición o el uso de un medicamento [4].' },
    { icono: 'Sparkles', termino: 'Efecto del precio', definicion: 'El precio alto de un medicamento aumenta su eficacia percibida, aunque no cambie su efecto real [5].' },
  ],
  mapa: {
    centro: 'Precio y promoción',
    ramas: [
      { titulo: 'Regulación', icono: 'Scale', nodos: ['Comparación internacional', 'Hasta el mayorista', 'Margen de distribución'] },
      { titulo: 'Variación', icono: 'BarChart3', nodos: ['Mismo producto, otro precio', 'Marca y genérico', 'Precio máximo'] },
      { titulo: 'Percepción', icono: 'Sparkles', nodos: ['Caro parece mejor', 'Calidad igual', 'Precio sin relación con dosis'] },
      { titulo: 'Cliente', icono: 'Users', nodos: ['Precio pesa', 'Conocer el principio activo', 'Confianza en genéricos'] },
      { titulo: 'Promociones', icono: 'Tag', nodos: ['Temporales y claras', 'Informadas al INVIMA', 'Sin incentivos al personal'] },
    ],
  },
  secciones: [
    {
      titulo: 'El precio de un medicamento tiene reglas',
      parrafos: [
        'En Colombia, el precio de los medicamentos no es del todo libre. La ley estatutaria de salud ordena una política farmacéutica nacional que incluya los mecanismos de regulación de precios [2]. Esa política debe basarse en criterios de necesidad, calidad, costo efectividad, suficiencia y oportunidad [2].',
        'La misma ley encarga al Ministerio de Salud regular los precios de los medicamentos para los principios activos [2]. Los precios se determinan con base en comparaciones internacionales y no pueden superar el precio internacional de referencia [2].',
        'La regulación llega hasta la salida del proveedor mayorista [2]. El margen de distribución y comercialización se regula cuando no refleja condiciones competitivas [2]. La Comisión Nacional de Precios de Medicamentos y Dispositivos Médicos tiene a su cargo formular y regular la política de precios [3].',
        'Si la droguería vende por su sitio web o plataforma digital, hay exigencias concretas. Debe indicar el precio del producto en pesos colombianos y el número del registro sanitario [4]. La regla aplica tanto a los productos de venta libre como a los de fórmula [4]. Además, solo puede mostrar una foto de la cara principal del producto y no puede aludir a sus indicaciones [4].',
      ],
    },
    {
      titulo: 'El mismo producto, precios muy distintos',
      parrafos: [
        'Un estudio en Indonesia recogió 204 muestras de cinco medicamentos para enfermedades cardiovasculares y diabetes, en centros de salud y puntos de venta [1]. Registró el precio de venta y el precio máximo impreso en el empaque, y analizó la calidad de cada muestra en laboratorio [1].',
        'Los precios variaron mucho. La mediana de la razón entre el precio pagado y el precio más bajo de un producto equivalente fue 5,1 [1]. Algunas marcas se vendían a más de 100 veces el precio mínimo [1].',
        'La variación no se limitó a marca frente a genérico. Un producto idéntico, con el mismo medicamento, dosis y marca, se conseguía a precios muy distintos según el punto de venta [1]. Según los autores, las farmacias fijaban precios para maximizar su ganancia [1]. Además, la mayoría de los fabricantes producía versiones con marca y sin marca del mismo medicamento [1].',
        'Además, el 21 % de las muestras de venta al público superaba el precio máximo impreso en el empaque [1]. Ocurrió más en medicamentos vendidos por médicos y parteras, con el 40,7 %, que en farmacias y tiendas de venta libre, con el 18,7 %, o en el hospital, con el 7,8 % [1].',
      ],
    },
    {
      titulo: 'Más caro no es mejor',
      parrafos: [
        'El hallazgo central del estudio de Indonesia fue otro. Todas las muestras cumplieron las especificaciones de calidad, incluidas las que se entregaban gratis en los centros públicos [1]. El precio alto no compraba más calidad.',
        'Algo parecido ocurre con la cantidad de producto. Un análisis de 22 preparados de equinácea vendidos en Alemania comparó el precio de la dosis diaria con la cantidad de planta que aporta [6]. No encontró una relación clara entre ambos [6]. La cantidad de planta por dosis diaria iba de 0,54 a 71,7 gramos [6]. Para el cliente, sin embargo, los productos se ven homogéneos en su presentación [6]. Y no son productos marginales: en 2021, cuatro preparados de equinácea estaban entre los diez medicamentos de venta exclusiva en farmacia más vendidos de Alemania [6].',
        'Pero la gente sí asocia precio con eficacia. En un experimento, 60 voluntarios evaluaron un medicamento ficticio que no funcionaba: el 72 % de los pacientes se curaba lo tomara o no [5]. A la mitad le dijeron que era caro y a la otra mitad, que era barato [5].',
        'Quienes creían que era caro lo juzgaron más eficaz [5]. Los autores relacionan este efecto con lo que se ha visto en los estudios de placebo, donde los placebos más caros parecen funcionar mejor [5]. La clienta de Castaño no está siendo irracional: responde a un sesgo muy común.',
      ],
    },
    {
      titulo: 'Cómo eligen los clientes',
      parrafos: [
        'El precio pesa en la decisión. En una encuesta en Finlandia con 1844 respuestas, el precio, la disponibilidad y la familiaridad fueron los tres factores más importantes al elegir un medicamento con fórmula [7]. Para quienes habían rechazado el cambio a un genérico, el factor más importante fue la familiaridad [7]. En cambio, el color, la forma de la tableta o la apariencia del empaque no fueron características importantes [7].',
        'En Suecia, un estudio encuestó a 209 adultos que compraban analgésicos de venta libre en farmacias [8]. Cuatro de cada cinco tenían una actitud positiva hacia las marcas más baratas, y el 69 % decía elegir genéricos más baratos [8]. Aun así, algunos consideraban inferiores los genéricos y seguían fieles a la marca original [8].',
        'Pero el conocimiento era desigual. Solo el 32 % relacionó al menos tres de cuatro principios activos con sus marcas, y el 24 % los relacionó todos [8]. Saber qué principio activo tiene cada marca se asoció con una actitud más positiva hacia los genéricos [8].',
        'Ahí está la oportunidad de la droguería. Explicar que dos productos tienen el mismo principio activo y la misma dosis ayuda al cliente a decidir por valor real y no por el precio como señal de calidad.',
      ],
    },
    {
      titulo: 'Las promociones que permite la norma',
      parrafos: [
        'La Resolución 1896 de 2023 regula las promociones de los medicamentos de venta libre. Las droguerías y farmacias que realicen actividades de promoción responden por su contenido [4]. Las promociones deben ser temporales y conocidas por la autoridad sanitaria y el consumidor [4].',
        'También deben expresar con claridad el beneficio y las condiciones de modo, lugar y tiempo para obtenerlo [4]. No pueden inducir a engaño ni aplicarse a productos cuya condición de venta esté prohibida o restringida [4].',
        'La norma enumera los tipos permitidos [4]. Empaques con contenido adicional del mismo producto. Cupones de descuento o el mensaje «ahorre» en el empaque. Elementos útiles para administrar el producto. Y recordatorios de marca sin referencia a la indicación [4]. Los elementos útiles deben buscar la adherencia al tratamiento y el uso racional [4]. Y la presentación promocionada debe ser una de las autorizadas en el registro sanitario [4].',
        'Hay prohibiciones claras. No se permiten promociones para incentivar la compra de medicamentos con fórmula [4]. Tampoco promociones con incentivos en dinero o en especie dirigidos al consumidor o al personal que vende el producto [4]. Y las promociones se informan al INVIMA antes de aplicarlas [4].',
      ],
    },
    {
      titulo: 'Construir valor sin engañar',
      parrafos: [
        'Ninguna promoción puede llevar frases, elementos gráficos o palabras que induzcan al uso inadecuado del producto [4]. Un «lleve dos» en un antigripal debe evaluarse con ese criterio: ¿empuja a usar más de lo necesario?',
        'La publicidad tampoco puede inducir a error sobre el precio, las ofertas o las garantías [4]. Y debe evitar sugerir que el producto retrasa o evita la consulta con un profesional [4].',
        'Con estas reglas, Castaño tiene respuestas. A la clienta le explica que el genérico tiene el mismo principio activo y la misma dosis, y que el precio no indica la calidad. Al proveedor le acepta solo una promoción permitida, sin bono para el personal y comunicada al INVIMA.',
        'El valor que percibe el cliente se construye con información veraz, precios coherentes y consejo. No con señales de precio que confunden ni con promociones que empujan a comprar de más.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Promociones de venta libre según la Resolución 1896 de 2023',
      alt: 'Tabla con tipos de promoción en droguería y si están permitidos según la Resolución 1896 de 2023.',
      columnas: ['Promoción', '¿Permitida?', 'Condición'],
      filas: [
        ['Empaque con contenido adicional', 'Sí', 'Del mismo producto y en presentación aprobada'],
        ['Cupón o mensaje «ahorre» en el empaque', 'Sí', 'Que el descuento llegue al consumidor'],
        ['Elemento útil para administrar el producto', 'Sí', 'Que favorezca la adherencia y el uso racional'],
        ['Bono al vendedor que más venda', 'No', 'Prohibidos los incentivos al personal'],
        ['Descuento en un medicamento con fórmula', 'No', 'No se promociona la compra con fórmula'],
      ],
      fuente: 'Elaborada a partir de la Resolución 1896 de 2023, artículos 6 y 7 [4].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Qué saben y qué eligen los compradores de analgésicos',
      alt: 'Barras con cuatro resultados de una encuesta a 209 compradores suecos: 80 % con actitud positiva hacia marcas baratas, 69 % que elige genéricos, 32 % que relaciona al menos tres principios activos y 24 % que relaciona los cuatro.',
      eje: 'Porcentaje de los 209 compradores encuestados',
      barras: [
        { etiqueta: 'Actitud positiva hacia marcas baratas', valor: 80, rotulo: 'Cuatro de cada cinco', tono: 'bien' },
        { etiqueta: 'Dice elegir genéricos más baratos', valor: 69, rotulo: '69 %', tono: 'bien' },
        { etiqueta: 'Relaciona al menos tres principios activos', valor: 32, rotulo: '32 %', tono: 'normal' },
        { etiqueta: 'Relaciona los cuatro principios activos', valor: 24, rotulo: '24 %', tono: 'alerta' },
      ],
      nota: 'Compradores de analgésicos de venta libre en una farmacia comunitaria de una de las tres ciudades más grandes de Suecia.',
      fuente: 'Håkonsen y otros, 2020 [8].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'El precio no es una prueba de calidad',
      texto: 'Medicamentos de precios muy distintos cumplieron por igual las especificaciones de calidad. Pero un precio alto hace que un medicamento parezca más eficaz.',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: '¿Esta promoción se puede hacer?',
      alt: 'Flujo de tres preguntas para revisar una promoción en droguería: condición de venta, tipo de promoción e incentivos al personal.',
      preguntas: [
        {
          pregunta: '¿El producto es de venta libre?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
            { cuando: 'No, requiere fórmula', hacer: 'No la hagas: no se promociona su compra [4].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Es uno de los tipos permitidos por la norma?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Replantéala con un tipo permitido [4].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Incluye premios al personal o mensajes que inducen a usar de más?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Quítalos antes de seguir [4].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Infórmala al INVIMA antes de aplicarla y comunícala con claridad.', tono: 'bien' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Con qué base se fijan los precios regulados de los medicamentos en Colombia?',
      opciones: [
        { texto: 'Con base en comparaciones internacionales.', correcta: true, retro: 'Correcto. No pueden superar el precio internacional de referencia [2].' },
        { texto: 'Con lo que cada droguería decida cobrar según su barrio.', correcta: false, retro: 'Hay una regulación hasta la salida del mayorista.' },
        { texto: 'Con el precio que proponga cada laboratorio al registrarlo.', correcta: false, retro: 'El tope lo define la regulación, no el laboratorio.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Qué mostró el experimento con un medicamento ficticio que no funcionaba?',
      opciones: [
        { texto: 'Que el precio no cambia lo que la gente cree sobre un medicamento.', correcta: false, retro: 'El precio sí cambió la eficacia percibida.' },
        { texto: 'Que lo juzgaron más eficaz cuando creían que era caro.', correcta: true, retro: 'Exacto. El precio alto aumentó la eficacia percibida [5].' },
        { texto: 'Que lo juzgaron más eficaz cuando creían que era barato.', correcta: false, retro: 'Ocurrió lo contrario.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Cuál de estas promociones está permitida para un medicamento de venta libre?',
      opciones: [
        { texto: 'Un bono en dinero para el vendedor que más venda.', correcta: false, retro: 'Los incentivos al personal están prohibidos.' },
        { texto: 'Un empaque con contenido adicional del mismo producto.', correcta: true, retro: 'Correcto. Es uno de los tipos permitidos [4].' },
        { texto: 'Un regalo en especie para cada cliente que compre.', correcta: false, retro: 'Los incentivos en especie al consumidor están prohibidos.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Compara principios activos', texto: 'Revisa la ficha del acetaminofén y anota cómo le explicarías a un cliente que dos marcas con el mismo principio activo y dosis son equivalentes.', boton: 'Ver la ficha', ruta: '/vademecum/acetaminofen' },
    { titulo: 'Repasa los asuntos regulatorios', texto: 'El examen de asuntos regulatorios te ayuda a afianzar las reglas sobre promoción y publicidad de medicamentos.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Castaño responde al proveedor',
    enunciado: 'El proveedor propone «lleve dos, pague uno» en un antigripal de venta libre y un bono en dinero para el vendedor que más unidades venda.',
    pasos: [
      { titulo: 'Condición de venta', accion: 'Confirma que el antigripal es de venta libre.', porque: 'No se permiten promociones de medicamentos con fórmula [4].' },
      { titulo: 'Tipo', accion: 'Propone cambiar el «lleve dos» por un empaque con contenido adicional o un cupón en el empaque.', porque: 'Son tipos de promoción permitidos [4].' },
      { titulo: 'Incentivos', accion: 'Rechaza el bono para el vendedor.', porque: 'Están prohibidos los incentivos al personal que vende el producto [4].' },
      { titulo: 'Mensaje', accion: 'Revisa que la pieza no invite a tomar más de lo necesario y que indique condiciones y vigencia.', porque: 'La promoción no puede inducir al uso inadecuado ni a engaño [4].' },
      { titulo: 'Aviso', accion: 'Pide al proveedor la constancia de que la promoción se informó al INVIMA.', porque: 'Las promociones se comunican antes de aplicarse [4].' },
    ],
    conclusion: 'La droguería mantiene la promoción, pero en una forma que la norma permite y que no empuja al cliente a usar de más.',
  },
  practica: {
    titulo: 'La vitrina del precio',
    objetivo: [2, 3, 4],
    enunciado: 'Una droguería pone en la vitrina: «Antialérgico premium: el más caro, el más efectivo». Al lado ofrece un genérico con el mismo principio activo y dosis a un tercio del precio, y un descuento en un antihipertensivo con fórmula.',
    preguntas: [
      '¿Qué problema tiene el mensaje del antialérgico?',
      '¿Cómo presentarías el genérico?',
      '¿Se puede mantener el descuento en el antihipertensivo?',
    ],
    pistas: [
      'Recuerda la relación entre precio y calidad.',
      'Piensa en lo que el cliente sabe de los principios activos.',
      'Revisa las promociones de productos con fórmula.',
    ],
    solucion: [
      'Sugiere que el precio indica eficacia, algo que la evidencia no respalda y que puede inducir a error [1,4].',
      'Explicando que tiene el mismo principio activo y dosis; conocerlo mejora la actitud hacia los genéricos [8].',
      'No: la norma no permite promociones que incentiven la compra de medicamentos con fórmula [4].',
    ],
  },
  caso: {
    titulo: 'La clienta del acetaminofén',
    objetivo: [3],
    contexto: 'La clienta insiste en que el genérico barato «no debe servir» y pide la marca más cara.',
    pregunta: '¿Qué le dice Castaño?',
    opciones: [
      { texto: 'Que tiene razón y que lo barato suele ser de menor calidad.', correcta: false, retro: 'La evidencia no muestra que el precio indique calidad.' },
      { texto: 'Que ambos tienen el mismo principio activo y la misma dosis.', correcta: true, retro: 'Correcto. Conocer el principio activo mejora la confianza [8].' },
      { texto: 'Que debe llevar las dos marcas para comparar en casa.', correcta: false, retro: 'Eso induce a comprar y usar de más.' },
    ],
  },
  errores: [
    { error: 'Creer que el precio de un medicamento es totalmente libre.', correccion: 'Se regula con base en comparaciones internacionales hasta la salida del mayorista [2].' },
    { error: 'Usar el precio alto como argumento de calidad.', correccion: 'Medicamentos de precios muy distintos cumplieron igual las especificaciones de calidad [1].' },
    { error: 'Ignorar el efecto del precio en lo que cree el cliente.', correccion: 'El precio alto aumenta la eficacia percibida, incluso de un medicamento que no funciona [5].' },
    { error: 'Premiar al vendedor que más venda una marca.', correccion: 'La norma prohíbe incentivos en dinero o en especie al personal que vende el producto [4].' },
    { error: 'Lanzar una promoción sin avisar.', correccion: 'Las promociones de venta libre se comunican al INVIMA antes de aplicarse [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Hasta qué punto de la cadena se regulan los precios de los medicamentos según la ley estatutaria?', respuesta: 'Hasta la salida del proveedor mayorista.' },
    { objetivo: 2, pregunta: '¿Qué proporción de las muestras del estudio de Indonesia cumplió las especificaciones de calidad?', respuesta: 'Todas, incluidas las que se entregaban gratis.' },
    { objetivo: 3, pregunta: '¿Qué se asoció con una actitud más positiva hacia los genéricos en Suecia?', respuesta: 'Saber qué principio activo tiene cada marca.' },
    { objetivo: 4, pregunta: 'Nombra dos tipos de promoción permitidos para venta libre.', respuesta: 'Empaque con contenido adicional y cupones o mensaje «ahorre» en el empaque.' },
  ],
  resumen: [
    'Los precios de los medicamentos se regulan con base en comparaciones internacionales y una comisión nacional formula la política [2,3].',
    'El mismo producto puede costar muy distinto, y el precio no indica calidad ni cantidad [1,6].',
    'El precio alto aumenta la eficacia percibida, y explicar el principio activo ayuda al cliente a decidir por valor [5,8].',
    'Las promociones de venta libre son temporales, de tipos definidos, sin incentivos al personal e informadas al INVIMA [4].',
  ],
  referencias: [PISANI, LEY1751, LEY1438, RES1896, DIAZLAGO, GROSS, HEIKKILA, HAKONSEN],
  keywords: ['precio de medicamentos', 'promociones', 'percepción de valor', 'genéricos', 'Resolución 1896 de 2023', 'droguería'],
};
