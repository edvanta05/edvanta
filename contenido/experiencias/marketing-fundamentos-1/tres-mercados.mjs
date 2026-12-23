/**
 * Unidad 1, clase 3. Tres mercados con reglas propias: prescripción, venta
 * libre y genéricos.
 *
 * Fuentes leídas completas en la compilación jurídica del INVIMA: Resolución
 * 886 de 2004; Decreto 334 de 2022, capítulo V; Resolución 1896 de 2023;
 * Decreto 677 de 1995, artículos 72 y 97; Decreto 2200 de 2005, artículos 16
 * y 20. Artículos leídos completos en PMC: Kaplan y otros, 2013, de cuya
 * tabla 2 salen las cuotas de Colombia; Maia y Liborio, 2026. Leído en el
 * resumen de PubMed: Vacca y otros, 2011.
 *
 * Las cuotas de mercado son de 2001 y 2011, en volumen de ventas al detal del
 * sector privado. No describen el mercado de hoy.
 *
 * Bastidas y los tres visitadores son ficticios.
 */
import { KAPLAN, RES1896, DEC2200, DEC334, RES886, MAIA, VACCA, DEC677 } from './fuentes.mjs';

export default {
  titulo: 'Tres mercados con reglas propias: prescripción, venta libre y genéricos',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la última clase de la primera unidad del Curso de Fundamentos del Marketing Farmacéutico. Ya sabes por qué el medicamento es distinto y quién decide. Hoy vas a ver que no hay un solo mercado farmacéutico, sino tres. Cada uno tiene su público, sus canales y sus prohibiciones. Al final vas a poder clasificar un producto y decir qué comunicación le corresponde.',
  },
  objetivo: 'Al terminar vas a poder clasificar un producto según su condición de venta y su tipo, y decidir qué comunicación le corresponde y cuál le está prohibida.',
  gancho: {
    titulo: 'Tres visitas antes del almuerzo',
    texto: 'Bastidas es regente de una droguería en Pasto. Un martes recibe tres visitas. La primera es de un laboratorio de antigripales de venta libre: por cada diez cajas vendidas, le ofrece un bono para él. La segunda es de un antihipertensivo de marca: le pide que, cuando llegue una fórmula con el nombre genérico, recomiende esa marca. La tercera es de un laboratorio de genéricos: ofrece a la droguería un mejor precio de compra si pide más volumen. Bastidas se queda pensando. Las tres suenan a negocio. ¿Son iguales?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/cuota-de-mercado-de-genericos-por-region.webp', ancho: 769, alto: 504,
      credito: { fuente: 'Kaplan WA, Wirtz VJ, Stephens P. PLoS One. 2013;8(9):e74399, figura 1', url: 'https://doi.org/10.1371/journal.pone.0074399', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de líneas en inglés con la participación de los genéricos en el volumen de ventas de 2001 a 2011 en América Latina y el Caribe, Asia, Oriente Medio con Sudáfrica y Estados Unidos.',
      pie: 'Participación de los genéricos, con y sin marca, en las unidades de medicamentos orales vendidas en el sector privado, o market share. LAC es América Latina y el Caribe: diez países, entre ellos Colombia. Entre 2001 y 2011, la región ganó cerca de un punto por año, y Estados Unidos, el comparador, creció más rápido [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/anuncio-de-aspirina-1919-lo-feo.webp', ancho: 600, alto: 876,
      credito: { fuente: 'Maia ACN, Liborio DDS. Hist Cienc Saude Manguinhos. 2026;33:e2026004, figura 4', url: 'https://doi.org/10.1590/S0104-59702026000100004', licencia: 'CC BY 4.0' },
      alt: 'Página de un anuncio de 1919 titulada lo feo, con una selva prehistórica oscura, reptiles y un texto que compara las enfermedades con criaturas que causan horror.',
      pie: 'Primera página de un anuncio de aspirina publicado en una revista brasileña en junio de 1919. Se titula «Lo feo». Compara las enfermedades con criaturas prehistóricas que causan horror. Hoy la norma colombiana prohíbe usar expresiones que generen miedo o angustia en la publicidad de venta libre.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/anuncio-de-aspirina-1919-lo-bonito.webp', ancho: 600, alto: 864,
      credito: { fuente: 'Maia ACN, Liborio DDS. Hist Cienc Saude Manguinhos. 2026;33:e2026004, figura 5', url: 'https://doi.org/10.1590/S0104-59702026000100004', licencia: 'CC BY 4.0' },
      alt: 'Página de un anuncio de 1919 titulada lo bonito, con mujeres que bailan en un prado y un texto que promete destruir los primeros síntomas con los comprimidos de aspirina.',
      pie: 'La página siguiente del mismo anuncio, «Lo bonito». Después del miedo llega la promesa: con los comprimidos «podemos destruir los primeros síntomas» y ser siempre felices. El esquema de miedo y salvación sigue apareciendo en anuncios de hoy.',
    },
  ],
  activacion: [
    { pregunta: '¿Has visto alguna vez en televisión un anuncio de un antibiótico o de un antihipertensivo?', respuesta: 'En Colombia no deberías. Los medicamentos con fórmula no pueden anunciarse en medios masivos ni en redes sociales. Lo que ves en televisión son productos de venta libre.' },
    { pregunta: 'Si un medicamento genérico y uno de marca tienen el mismo principio activo, ¿qué crees que compite entre ellos?', respuesta: 'El precio, la disponibilidad, la confianza y la presentación. Lo que no puede hacer ninguno es insinuar que el otro es inseguro sin pruebas.' },
  ],
  objetivos: [
    'Clasificar un producto según su condición de venta: con fórmula o de venta libre.',
    'Explicar qué criterios debe cumplir un medicamento para ser de venta libre en Colombia.',
    'Decidir qué comunicación corresponde a cada mercado y qué está prohibido en cada uno.',
    'Describir cómo compiten genéricos y marcas, y qué cambió en su peso en Colombia.',
  ],
  conceptos: [
    { icono: 'FileText', termino: 'Venta bajo fórmula facultativa', definicion: 'Condición de los medicamentos que solo se entregan con prescripción. Su publicidad se restringe a quienes pueden prescribir [2].' },
    { icono: 'Package', termino: 'Venta libre', definicion: 'Condición de los medicamentos que el consumidor puede comprar sin prescriptor, para síntomas leves que reconoce bien. Se pueden anunciar al público con requisitos [2].' },
    { icono: 'Tag', termino: 'Nombre genérico', definicion: 'La Denominación Común Internacional del principio activo. Toda prescripción se escribe con ella [3].' },
    { icono: 'BadgeCheck', termino: 'Medicamento innovador', definicion: 'El primero que se comercializó con un principio activo, casi siempre con marca propia [1].' },
    { icono: 'Boxes', termino: 'Genérico con marca y sin marca', definicion: 'Copias del principio activo de otro medicamento. Unas se venden con un nombre comercial; otras, solo con el nombre genérico [1].' },
  ],
  mapa: {
    centro: 'Tres mercados farmacéuticos',
    ramas: [
      { titulo: 'Con fórmula', icono: 'FileText', nodos: ['Solo a prescriptores', 'Canales restringidos', 'Sin promociones'] },
      { titulo: 'Venta libre', icono: 'Package', nodos: ['Anuncio al público', 'Leyendas obligatorias', 'Sin miedo ni exageración'] },
      { titulo: 'Genéricos', icono: 'Boxes', nodos: ['Nombre genérico visible', 'Compiten por precio y confianza', 'Sin desprestigiar al otro'] },
      { titulo: 'Quién la asigna', icono: 'Stamp', nodos: ['INVIMA', 'Registro sanitario', 'Criterios de seguridad'] },
      { titulo: 'En el mostrador', icono: 'Hand', nodos: ['Sin incentivos al que vende', 'Sin sustituir lo formulado', 'La regla real no siempre se cumple'] },
    ],
  },
  secciones: [
    {
      titulo: 'La condición de venta lo decide casi todo',
      parrafos: [
        'Antes de pensar en el mensaje, un profesional del marketing farmacéutico busca un dato en el registro sanitario: la condición de venta. El INVIMA la asigna, y de ella dependen la publicidad, la promoción y hasta la venta por internet [2].',
        'Hay dos condiciones. La primera es la venta bajo fórmula facultativa. Su publicidad solo puede circular en publicaciones restringidas a profesionales de la medicina y la odontología [4]. Está prohibida en medios masivos, plataformas digitales, mensajería instantánea y redes sociales [4].',
        'La segunda es la venta libre. Estos medicamentos sí pueden anunciarse al público, en cualquier medio masivo, si cumplen los principios de la resolución [2]. Cada pieza se informa antes al INVIMA, que la vigila después de publicada [2].',
        'La diferencia alcanza también a las promociones. Solo los productos de venta libre pueden tenerlas, y solo de ciertos tipos: más contenido en el empaque, cupones de descuento impresos en él, elementos para administrar el producto o recordatorios de marca [2]. Las promociones para incentivar la compra de medicamentos con fórmula no están permitidas [2].',
        'La condición de venta fija incluso cómo se ofrece el producto en internet. El sitio web de una droguería puede mostrar solo la foto de la cara principal, el registro sanitario y el precio en pesos [2]. No puede aludir a las indicaciones ni hacer publicidad de su consumo [2]. Y si el producto se vende con fórmula, solo aparece cuando el usuario lo busca [2].',
      ],
    },
    {
      titulo: 'Qué hace que un medicamento sea de venta libre',
      parrafos: [
        'La venta libre no es una etiqueta comercial. Es un permiso que se gana con seguridad. En Colombia, los criterios están en una resolución de 2004 [5].',
        'El medicamento debe tener eficacia probada y un margen de seguridad amplio: que una dosis alta tomada por cuenta propia no represente un peligro grave [5]. Debe llevar por lo menos cinco años en el mercado [5]. Tiene que servir para síntomas o enfermedades leves que los usuarios reconocen bien [5].',
        'Hay más exigencias. Sus efectos adversos deben ser poco frecuentes y leves. No debe producir dependencia ni perder efecto con el uso repetido. No debe ocultar los síntomas de una enfermedad seria ni acumularse en el cuerpo [5]. Y no puede ser inyectable [5].',
        'Ese origen explica las reglas de su publicidad. Si el producto es de venta libre porque el usuario lo puede manejar solo, la publicidad no debe empujarlo a usarlo de más. Por eso la norma exige que no induzca a su uso indiscriminado, innecesario o inadecuado [2]. El marketing de venta libre vende un producto seguro en condiciones normales. Exagerar rompe esas condiciones.',
      ],
    },
    {
      titulo: 'Venta libre: hablarle al público con reglas',
      parrafos: [
        'La publicidad de venta libre tiene una lista de requisitos. Debe ser objetiva y veraz, sin exagerar las propiedades del producto [2]. Las indicaciones van en castellano y en lenguaje claro [2]. No puede usar elementos que atraigan a los menores de edad para que consuman el producto [2].',
        'Debe llevar leyendas visibles y legibles. En los medicamentos son cinco: «Es un medicamento», «No exceder su consumo», el número del registro sanitario, «Leer indicaciones y contraindicaciones en la etiqueta» y «Si los síntomas persisten, consultar al médico» [2]. En la radio se dicen todas, de forma pausada [2].',
        'Hay una prohibición que choca con una vieja costumbre. No se pueden usar expresiones que generen miedo o angustia, ni sugerir que algo malo pasará si no se usa el producto [2]. Los dos anuncios de esta sección muestran esa costumbre. En 1919, una marca de aspirina comparó las enfermedades con criaturas prehistóricas que causan horror. En la página siguiente prometió destruir los primeros síntomas con sus comprimidos [6].',
        'Si un producto tiene varias indicaciones, la publicidad puede centrarse en una sola. Pero no puede presentarla como exclusiva, y debe hacerlo con moderación científica [2]. Y quien la difunda, sea un medio, un tercero o un influenciador, responde por ella [2]. En redes sociales y mensajería solo se puede publicitar desde los canales oficiales del titular, del fabricante o de los establecimientos autorizados [2].',
      ],
    },
    {
      titulo: 'Prescripción: el público es otro',
      parrafos: [
        'En un medicamento con fórmula, el público de la publicidad es quien prescribe. La norma exige que esa publicidad diga las acciones, indicaciones, contraindicaciones, efectos colaterales, riesgos de administración y de farmacodependencia, y las demás advertencias aprobadas [2]. Siempre debe citar la bibliografía y nombrar el principio activo por su nombre genérico [2].',
        'Los canales son tres: el envío individual por correo o mensaje, las plataformas con clave que identifican al profesional y el impreso que solo llega a quienes prescriben [2]. El titular informa antes al INVIMA qué medios usará [2]. Hay productos que no admiten publicidad alguna, como los medicamentos vitales no disponibles y las preparaciones magistrales [2].',
        'Al paciente no se le hace publicidad de un medicamento con fórmula. Sí se le puede dar información no publicitaria, por sitios oficiales o impresos, sobre la importancia de la prescripción, la adherencia y el uso seguro [2].',
        'En la práctica, la frontera se cruza. En 2011, en el 80,3 % de 263 droguerías de Bogotá se vendió antibiótico sin fórmula [7]. Un medicamento con fórmula también se juega en el mostrador. Por eso el marketing de prescripción no puede desentenderse de lo que pasa en la droguería.',
        'La diferencia se ve hasta en la caja. Las etiquetas de los medicamentos con fórmula no deben mostrar las indicaciones, aunque sí la posología, las advertencias y las contraindicaciones [8]. Quien quiera saber para qué sirve debe preguntarle a quien lo formuló.',
      ],
    },
    {
      titulo: 'Genéricos: cuando el nombre compite con la marca',
      parrafos: [
        'El tercer mercado no depende de la condición de venta. Depende de quién llegó primero. El medicamento innovador fue el primero con un principio activo. Después llegan las copias: algunas con marca propia y otras vendidas solo con el nombre genérico [1].',
        'La norma colombiana pone al nombre genérico en el centro. Toda fórmula se escribe con él [3]. El dispensador no puede inducir al paciente a comprar un producto que reemplace al formulado [3]. Toda etiqueta de un medicamento de marca debe mostrar su nombre genérico. Si es un medicamento esencial, el genérico debe ir del mismo tamaño que la marca [8]. Además, un medicamento esencial puede venderse con su nombre genérico usando el mismo registro sanitario del producto de marca, si tiene los mismos principios activos y presentaciones [8].',
        'Las ventas cuentan una historia. Un estudio midió el volumen de medicamentos orales vendidos en las droguerías privadas de diecinueve países. En Colombia, los genéricos sin marca pasaron del 38 % del volumen en 2001 al 57,7 % en 2011 [1]. Los innovadores bajaron del 23,5 % al 10,3 % [1]. Son datos viejos, pero muestran hacia dónde se movió el mercado. En Colombia, la amoxicilina y el diclofenaco fueron dos ejemplos de ese cambio: lo que perdía el innovador lo ganaba su genérico [1].',
        '¿Cómo se compite entonces? El genérico compite por precio, disponibilidad y confianza. La marca, por su respaldo y sus servicios. Ninguno puede hacer una comparación peyorativa con otras marcas [2]. Y si alude a un componente de otro medicamento, no puede insinuar que el otro es menos seguro [2].',
        'Vuelve Bastidas. El bono por vender antigripales es un incentivo al personal, y la norma lo prohíbe [2]. Recomendar una marca cuando la fórmula trae el genérico es inducir un cambio que el dispensador no puede hacer [3]. El mejor precio para la droguería es negociación comercial entre empresas. Es la única de las tres que puede aceptar, siempre que nadie le pida cambiar lo formulado.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 1, titulo: 'Clasificar un producto antes de comunicar',
      alt: 'Flujo de dos preguntas: qué condición de venta tiene el producto y si compite como innovador o como genérico.',
      preguntas: [
        {
          pregunta: '¿Qué condición de venta tiene en su registro sanitario?',
          respuestas: [
            { cuando: 'Bajo fórmula facultativa', hacer: 'Publicidad solo a prescriptores, completa y con bibliografía. Sin promociones ni redes sociales.', tono: 'alerta', sigue: true },
            { cuando: 'Venta libre', hacer: 'Anuncio al público con las cinco leyendas, informado antes al INVIMA. Promociones solo de los tipos permitidos.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Compite como innovador o como genérico?',
          respuestas: [
            { cuando: 'Innovador o genérico con marca', hacer: 'Nombre genérico visible en la etiqueta. Comparaciones solo veraces y sin desprestigiar.', tono: 'normal' },
            { cuando: 'Genérico sin marca', hacer: 'Compite por precio, disponibilidad y confianza. Tampoco puede insinuar que el otro es inseguro.', tono: 'bien' },
          ],
        },
      ],
      fuente: 'Decreto 334 de 2022 y Resolución 1896 de 2023 [2,4].',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Criterios para que un medicamento sea de venta libre en Colombia',
      alt: 'Tabla con ocho criterios de la Resolución 886 de 2004 y lo que significa cada uno.',
      columnas: ['Criterio', 'Qué significa'],
      filas: [
        ['Eficacia probada y margen amplio', 'Una dosis alta tomada por cuenta propia no es un peligro grave'],
        ['Trayectoria', 'Por lo menos cinco años en el mercado'],
        ['Problemas leves', 'Síntomas o enfermedades que el usuario reconoce bien'],
        ['Efectos adversos', 'Poco frecuentes y de escasa intensidad'],
        ['Sin dependencia', 'No genera dependencia ni pierde efecto con el uso repetido'],
        ['No enmascara', 'No oculta síntomas de enfermedades serias'],
        ['No se acumula', 'No se acumula en el organismo'],
        ['Vía', 'No es de administración parenteral'],
      ],
      fuente: 'Resolución 886 de 2004 [5].',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Volumen de medicamentos orales vendidos en droguerías privadas de Colombia',
      alt: 'Seis barras. Genéricos sin marca: 38 % en 2001 y 57,7 % en 2011. Genéricos con marca: 38,6 % y 32 %. Innovadores: 23,5 % y 10,3 %.',
      eje: 'Porcentaje del volumen vendido',
      barras: [
        { etiqueta: 'Genéricos sin marca, 2001', valor: 38, rotulo: '38 %', tono: 'normal' },
        { etiqueta: 'Genéricos sin marca, 2011', valor: 57.7, rotulo: '57,7 %', tono: 'bien' },
        { etiqueta: 'Genéricos con marca, 2001', valor: 38.6, rotulo: '38,6 %', tono: 'normal' },
        { etiqueta: 'Genéricos con marca, 2011', valor: 32, rotulo: '32 %', tono: 'normal' },
        { etiqueta: 'Innovadores, 2001', valor: 23.5, rotulo: '23,5 %', tono: 'normal' },
        { etiqueta: 'Innovadores, 2011', valor: 10.3, rotulo: '10,3 %', tono: 'alto' },
      ],
      nota: 'Volumen en unidades, no en dinero. No incluye las compras de las entidades de salud ni los hospitales.',
      fuente: 'Kaplan y otros, 2013, tabla 2 [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Sin miedo y con cinco leyendas',
      texto: 'Un anuncio de venta libre no puede generar miedo ni sugerir un daño si no se usa el producto. Y debe llevar las cinco leyendas obligatorias, legibles y fijas.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un laboratorio quiere que su nuevo jarabe, lanzado hace dos años, pase a venta libre. ¿Qué criterio de la norma no cumple todavía?',
      opciones: [
        { texto: 'El de tener por lo menos cinco años en el mercado.', correcta: true, retro: 'Eso es. La Resolución 886 de 2004 exige una trayectoria no menor de cinco años.' },
        { texto: 'El de venderse en una presentación líquida para niños.', correcta: false, retro: 'La norma no exige una forma farmacéutica. Excluye las vías parenterales.' },
        { texto: 'El de tener una marca registrada ante la autoridad.', correcta: false, retro: 'La marca no es un criterio para la venta libre.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un anuncio de radio de un antiácido de venta libre dice las leyendas tan rápido que no se entienden. ¿Qué requisito incumple?',
      opciones: [
        { texto: 'El de mencionar el precio del producto.', correcta: false, retro: 'El precio no es una leyenda obligatoria del anuncio.' },
        { texto: 'El de difundir los mensajes en forma clara y pausada.', correcta: true, retro: 'Correcto. En la radio, las leyendas se dicen todas y sin aceleración.' },
        { texto: 'El de dirigirse solo a profesionales de la salud.', correcta: false, retro: 'Ese límite es para los medicamentos con fórmula, no para los de venta libre.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Mira un medicamento de venta libre por dentro', texto: 'Abre la ficha de la loratadina y busca qué advertencias trae. Piensa si cumple los criterios de venta libre que acabas de leer.', boton: 'Ver loratadina', ruta: '/vademecum/loratadina' },
    { titulo: 'Repasa qué se juega en el mostrador', texto: 'Entra al caso de rinitis alérgica y decide qué le explicarías a quien llega a comprar sin fórmula.', boton: 'Ir al caso de rinitis', ruta: '/casos-clinicos/rinitis-alergica' },
  ],
  ejemploResuelto: {
    titulo: 'Tres productos, tres planes',
    enunciado: 'Una distribuidora lanza tres productos el mismo mes: un antigripal de venta libre, un anticoagulante innovador con fórmula y un genérico sin marca de metformina. El gerente pide decir qué comunicación corresponde a cada uno.',
    pasos: [
      { titulo: 'El antigripal de venta libre', accion: 'Anuncio al público en televisión y redes oficiales, con las cinco leyendas, sin miedo y sin superlativos. Se informa antes al INVIMA.', porque: 'La venta libre permite hablarle al público, con requisitos [2].' },
      { titulo: 'Su promoción', accion: 'Un empaque con contenido adicional del mismo producto. Nada de bonos para quien lo vende.', porque: 'Es uno de los tipos de promoción permitidos, y los incentivos al personal están prohibidos [2].' },
      { titulo: 'El anticoagulante con fórmula', accion: 'Material para médicos, por envío individual o plataforma con clave, con indicaciones, contraindicaciones, riesgos y bibliografía.', porque: 'La publicidad de prescripción se restringe a quienes prescriben y debe ser completa [2,4].' },
      { titulo: 'Sus pacientes', accion: 'Información no publicitaria en un sitio oficial sobre adherencia y uso seguro, sin marca ni mensajes de venta.', porque: 'Al paciente no se le hace publicidad de un medicamento con fórmula [2].' },
      { titulo: 'El genérico de metformina', accion: 'Oferta comercial a entidades y droguerías: precio, disponibilidad y calidad documentada. Sin desprestigiar a la marca.', porque: 'Compite como genérico, y la comparación peyorativa está prohibida [2].' },
    ],
    conclusion: 'El mismo mes, la misma empresa, tres planes distintos. Lo que los separa no es la creatividad: es la condición de venta y el tipo de producto.',
  },
  practica: {
    titulo: 'Las cuatro cajas del estante',
    objetivo: [1, 3],
    enunciado: 'En un estante hay cuatro productos: un ibuprofeno de venta libre, una amoxicilina, un genérico de losartán y un jarabe para la tos de venta libre que lleva un año en el mercado. El dueño de la droguería quiere hacer un volante con promociones para los cuatro.',
    preguntas: [
      '¿Qué condición de venta tiene cada producto?',
      '¿Cuáles pueden tener promoción y de qué tipo?',
      '¿Qué le dirías sobre la amoxicilina y el losartán?',
    ],
    pistas: [
      'La condición de venta está en el registro sanitario de cada uno.',
      'Las promociones solo se permiten en venta libre y de ciertos tipos.',
      'Revisa qué dice la norma sobre promociones de medicamentos con fórmula.',
    ],
    solucion: [
      'El ibuprofeno y el jarabe son de venta libre, según el enunciado. La amoxicilina y el losartán se venden con fórmula.',
      'Solo el ibuprofeno y el jarabe, con promociones de los tipos permitidos, como más contenido o cupones impresos en el empaque [2].',
      'Que no pueden ir en el volante. Las promociones para incentivar la compra de medicamentos con fórmula no están permitidas, y su publicidad no puede dirigirse al público [2,4].',
    ],
  },
  caso: {
    titulo: 'La respuesta de Bastidas',
    objetivo: [3, 4],
    contexto: 'Bastidas tiene que responder a las tres visitas antes del viernes. Su jefe le pide aceptar solo lo que no ponga en riesgo a la droguería ante el INVIMA.',
    pregunta: '¿Qué acepta?',
    opciones: [
      { texto: 'El bono por vender diez cajas de antigripal, porque es venta libre.', correcta: false, retro: 'Ser de venta libre no permite incentivos al personal que vende. La norma los prohíbe.' },
      { texto: 'Recomendar la marca cuando llegue el genérico, si el paciente acepta.', correcta: false, retro: 'Inducir la compra de un producto que reemplace al formulado está prohibido al dispensador.' },
      { texto: 'El mejor precio de compra del genérico para la droguería.', correcta: true, retro: 'Correcto. Es negociación comercial entre empresas, siempre que no venga atada a cambiar lo formulado.' },
    ],
  },
  errores: [
    { error: 'Planear una campaña sin mirar la condición de venta.', correccion: 'Es el primer dato. Decide si se le puede hablar al público, qué canales sirven y si caben promociones [2,4].' },
    { error: 'Usar el miedo para vender un producto de venta libre.', correccion: 'La norma prohíbe expresiones que generen miedo o angustia o que sugieran un daño si no se usa el producto [2].' },
    { error: 'Hacer promociones de medicamentos con fórmula.', correccion: 'No están permitidas. Solo los productos de venta libre admiten promociones, y de ciertos tipos [2].' },
    { error: 'Sugerir que un genérico es inseguro por ser más barato.', correccion: 'La comparación peyorativa está prohibida. Si hay una diferencia real, se demuestra con datos y se comunica con exactitud [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Quién asigna la condición de venta de un medicamento y dónde queda escrita?', respuesta: 'El INVIMA, en el registro sanitario del producto.' },
    { objetivo: 2, pregunta: 'Nombra tres criterios para que un medicamento sea de venta libre.', respuesta: 'Margen de seguridad amplio, cinco años o más en el mercado y uso para síntomas leves que el usuario reconoce. También: sin dependencia y no inyectable.' },
    { objetivo: 3, pregunta: '¿Cuáles son las cinco leyendas de la publicidad de un medicamento de venta libre?', respuesta: 'Es un medicamento; no exceder su consumo; registro sanitario número; leer indicaciones y contraindicaciones en la etiqueta; si los síntomas persisten, consultar al médico.' },
    { objetivo: 3, pregunta: '¿Por qué canales puede llegar la publicidad de un medicamento con fórmula?', respuesta: 'Envío individual a profesionales, plataformas con clave que los identifican e impresos que solo reciben quienes prescriben.' },
    { objetivo: 4, pregunta: '¿Qué tamaño debe tener el nombre genérico en la etiqueta de un medicamento esencial de marca?', respuesta: 'El mismo tamaño que la marca.' },
    { objetivo: 4, pregunta: '¿Qué pasó con los genéricos sin marca en las droguerías privadas de Colombia entre 2001 y 2011?', respuesta: 'Pasaron del 38 % al 57,7 % del volumen vendido, mientras los innovadores bajaron del 23,5 % al 10,3 %.' },
  ],
  resumen: [
    'La condición de venta del registro sanitario decide a quién se le habla, por dónde y si caben promociones.',
    'La venta libre se gana con seguridad: margen amplio, cinco años de trayectoria y uso para problemas leves.',
    'Al público, solo venta libre: sin miedo, sin exagerar y con cinco leyendas. A prescriptores, información completa y con bibliografía.',
    'La fórmula va con nombre genérico. Genéricos y marcas compiten sin desprestigiarse.',
  ],
  referencias: [KAPLAN, RES1896, DEC2200, DEC334, RES886, MAIA, VACCA, DEC677],
  keywords: ['condición de venta', 'medicamentos de venta libre', 'venta bajo fórmula médica', 'medicamentos genéricos', 'Resolución 886 de 2004', 'publicidad de venta libre'],
};
