/**
 * Clase 32. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1). Leído en lo que se cita: Resolución 1160 de 2016 (Anexo 1, 12.24,
 * 13.12, 16.11 a 16.13; guía de inspección, 12.55 y 12.55.1) y Decreto 335 de 2022 (art. 12).
 * Solo resumen: Khan Assir 2014, Imran 2016, Sehner 2024 y Boyapally 2026.
 * Kohlhaas 2025 y Puckhaber 2020: resumen y la figura con su leyenda.
 *
 * Lo que los resúmenes no dicen y la clase tampoco: cómo entró la pirimetamina al medicamento.
 *
 * TODO el caso de Sibaté es inventado: producto, exposición diaria permitida, lotes, dosis, superficies,
 * hisopos, puntajes, umbral, costos y tiempos. Las cuentas se comprobaron con un guion:
 *   límite por lote = exposición permitida x lote siguiente / masa máxima diaria del producto siguiente.
 *   A 0,02 x 100.000 / 4 = 500 mg. B 0,02 x 40.000 / 1 = 800 mg. C 0,02 x 150.000 / 7,5 = 400 mg.
 *   400 mg / 250.000 cm2 = 1,6 ug/cm2. Por hisopo de 25 cm2 = 40 ug.
 */
import { ASSIR, IMRAN, R1160, D335, Q9, SEHNER, BOYAPALLY, KOHLHAAS, PUCKHABER } from './fuentes.mjs';

export default {
  titulo: 'Caso integrador: introducción de un nuevo producto en una planta multiproducto',
  estiloCitas: 'vancouver',
  duracion: 32,
  bienvenida: { texto: 'Te damos la bienvenida a esta clase del Curso de Gestión de Riesgos en la Calidad Farmacéutica. Hoy no hay tema nuevo. Hay un caso completo, de los que en la vida real ocupan varios meses, y vas a usar casi todo lo que has aprendido: la pregunta, el límite, las herramientas, el proveedor, la norma y la decisión. Ten a mano papel y calculadora. Vas a terminar con una firma, y tendrás que poder defenderla.' },
  objetivo: 'El objetivo de esta clase es que recorras de principio a fin la evaluación de un producto nuevo en equipos compartidos, calcules un límite de residuo, compares opciones y justifiques una decisión con condiciones.',
  gancho: {
    titulo: 'Un miligramo que quiere entrar',
    texto: 'La sala de reuniones de una planta de Sibaté, Cundinamarca, huele a café recalentado. Abelardo, de desarrollo, pone sobre la mesa un frasco con tabletas pequeñas. Son de un miligramo. «Ya tenemos la fórmula», dice. «Solo falta un hueco en la línea tres». En esa línea se fabrican otros tres productos, con las mismas máquinas. Nubia, de calidad, toma una tableta y la pone en la palma de la mano. Casi no se ve. «Lo que me preocupa», contesta, «es justo eso. Que casi no se ve».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Cinco personas, dos con uniforme clínico y una con bata blanca, conversan alrededor de una tableta en una mesa de reuniones.',
      pie: 'Un producto nuevo se decide entre varios oficios. Desarrollo ve la fórmula. Limpieza ve los rincones.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/alimentadores-de-dos-tableteadoras-por-dentro.webp', ancho: 764, alto: 366,
      alt: 'Dibujo de dos piezas de tableteadora vistas por dentro. La primera, azul, tiene una rueda verde con varias aspas. La segunda, verde, tiene dos ruedas con aspas dobladas, una morada y otra lila.',
      pie: 'El alimentador es la pieza que empuja el polvo hacia los moldes de la tableteadora. Por dentro tiene una o varias ruedas con aspas. Cada aspa, cada eje y cada esquina es un sitio donde el polvo se puede quedar [8].',
      credito: { fuente: 'Puckhaber D, Eichler S, Kwade A, et al. Pharmaceutics. 2020;12(3):283, figura 1', url: 'https://doi.org/10.3390/pharmaceutics12030283', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/polvo-atascado-en-la-salida-de-un-alimentador.webp', ancho: 676, alto: 406,
      alt: 'Foto de cerca de una pieza metálica oscura con una abertura redonda. La abertura está tapada por polvo blanco apretado, con un pequeño hueco en el centro.',
      pie: 'Una foto real: polvo de celulosa atascado en la salida de un alimentador. La máquina puede verse impecable por fuera mientras esto sigue adentro [7].',
      credito: { fuente: 'Kohlhaas B, Finke JH. Int J Pharm X. 2025;10:100405, figura 6', url: 'https://doi.org/10.1016/j.ijpx.2025.100405', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Antes de cualquier cálculo, ¿qué tres cosas le preguntarías a Abelardo sobre esa tableta?',
      respuesta: 'Qué hace el principio activo en el cuerpo y a qué dosis, de qué tipo es y qué otros productos pasarán después por las mismas máquinas. Con eso ya sabes si vale la pena seguir.',
    },
    {
      pregunta: 'Si dejas un poco de residuo en la máquina, ¿quién lo termina tomando?',
      respuesta: 'La persona que usa el producto siguiente. Alguien que no tiene esa enfermedad, no espera ese medicamento y no sabrá explicar lo que siente.',
    },
  ],
  objetivos: [
    'Reconocer cuándo la norma ya decidió si un producto puede compartir instalaciones.',
    'Calcular un límite de residuo a partir de la exposición diaria permitida y elegir el peor caso.',
    'Comparar opciones con los mismos criterios antes de escoger.',
    'Justificar una decisión con condiciones, responsables y un criterio para detenerse.',
  ],
  conceptos: [
    { icono: 'Boxes', termino: 'Planta multiproducto', definicion: 'La que fabrica varios medicamentos en las mismas áreas o equipos. Lo que sale de uno puede llegar al siguiente si algo falla en el medio.' },
    { icono: 'Gauge', termino: 'Exposición diaria permitida', definicion: 'La cantidad de una sustancia que una persona podría recibir cada día, toda la vida, sin que se espere un daño. En inglés, PDE. La calcula alguien con formación en toxicología.' },
    { icono: 'Target', termino: 'Peor caso', definicion: 'La combinación más exigente entre las posibles. Si el control funciona ahí, se puede explicar por qué funcionará en las demás.' },
    { icono: 'Repeat', termino: 'Campaña', definicion: 'Fabricar varios lotes seguidos del mismo producto y limpiar a fondo al final. La norma la nombra entre las medidas para evitar la contaminación cruzada [1].' },
    { icono: 'Pipette', termino: 'Hisopo', definicion: 'Un palito con punta de tela. Se frota una zona medida del equipo y se analiza cuánto residuo recogió.' },
  ],
  mapa: {
    centro: 'Un producto nuevo en equipos compartidos',
    ramas: [
      { titulo: '¿Se puede?', icono: 'Gavel', nodos: ['Tipo de principio activo', 'Lo que exige la norma', 'La certificación vigente'] },
      { titulo: '¿Cuánto es mucho?', icono: 'Calculator', nodos: ['Exposición permitida', 'Producto siguiente', 'Límite por hisopo'] },
      { titulo: '¿Por dónde falla?', icono: 'Search', nodos: ['Rincones del equipo', 'Polvo en el aire', 'Mezcla y confusión', 'Lo que se deja de fabricar'] },
      { titulo: '¿Qué decidimos?', icono: 'CheckCircle2', nodos: ['Tres opciones', 'Condiciones', 'Cuándo parar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cincuenta miligramos que no debían estar ahí',
      parrafos: [
        'Nubia empezó la reunión con una historia. En Lahore, Pakistán, cientos de personas con problemas del corazón empezaron a llegar a los hospitales. Tomaban isosorbida, un medicamento conocido. Pero sus tabletas traían además unos **cincuenta miligramos de pirimetamina**, un antiparasitario [2].',
        'Lo que en malaria se usa a razón de veinticinco miligramos por semana, ellos lo estaban recibiendo dos veces al día [3]. Entre los seiscientos sesenta y cuatro pacientes que describe un hospital, murieron ciento cincuenta y uno. Existe un tratamiento para esa intoxicación. A quienes murieron no se lo dieron, porque nadie sabía todavía qué tenían [2].',
        'Los autores hablan de una contaminación accidental en la industria [2]. No dicen en qué paso ocurrió, y nosotros tampoco lo vamos a adivinar. Lo que sí sabemos es dónde terminó.',
        'Abelardo dejó de mover el frasco. «Pero lo nuestro es un miligramo», dijo. «Por eso», contestó Nubia. «Si un miligramo le hace efecto a quien lo necesita, muy poco le puede hacer efecto a quien no». Y escribió en el tablero la pregunta de riesgo: **¿qué puede salir mal si fabricamos esto en la línea tres?** Debajo puso a quiénes: a quien lo toma y a quien toma lo que se fabrica después.',
      ],
    },
    {
      titulo: 'La primera puerta la abre la norma',
      parrafos: [
        'Antes de sacar la calculadora hay que saber si la pregunta tiene respuesta escrita. Para algunos principios activos, la tiene. La Resolución 1160 pide instalaciones independientes y dedicadas para los materiales altamente sensibilizantes, como la **penicilina**. Y dice que otros muy activos, como los antibióticos, las hormonas y los citotóxicos, no deben hacerse en las mismas instalaciones. Solo en casos excepcionales admite la campaña, con precauciones y validaciones [1].',
        'Es una decisión con regla, de las que viste al comenzar la unidad. Si la tableta de Abelardo fuera una hormona, la reunión cambiaría de tema en ese momento. No lo es. Tampoco es sensibilizante ni citotóxica. Entonces la norma no cierra la puerta, pero deja dos tareas en el umbral.',
        'La primera: los equipos que se comparten se limpian con **procedimientos validados** [1]. La segunda está en el Decreto 335. Si la planta agrega áreas, procesos, formas farmacéuticas o tipos de producto, tiene que pedir la **ampliación** de su certificado [4]. Aquí la forma es la misma, tabletas. Pero podrían necesitar una cabina de pesaje nueva. Nubia no quiso suponer. Lo dejó como pregunta para asuntos regulatorios, con responsable y fecha.',
        'Mira el orden que lleva. Primero lo que obliga, después lo que se calcula y al final lo que se decide. Al revés, el cálculo termina buscando permiso para algo que ya estaba prohibido.',
      ],
    },
    {
      titulo: 'Cuánto es demasiado',
      parrafos: [
        'La toxicóloga que asesora a la planta entregó un número: **0,02 miligramos al día**. Esa es la exposición diaria permitida que usaremos. Es inventada, como todos los números de este caso. En la vida real no hay una lista oficial, y cada empresa calcula la suya. Un estudio comparó los valores de varias compañías para cinco principios activos y encontró diferencias de menos de diez veces [5]. O sea que el número trae juicio experto adentro. Hay que guardar cómo se obtuvo.',
        'Con ese dato se busca cuánto residuo puede quedar en toda la línea. La idea es sencilla. El residuo se reparte en el lote que sigue, y una persona se toma solo una parte de ese lote. Se multiplica la exposición permitida por el tamaño del **lote siguiente** y se divide entre los gramos de ese producto que alguien toma al día.',
        'En la línea tres hay tres vecinos. El producto A tiene lotes de cien kilos y se toman cuatro gramos al día. Da un límite de quinientos miligramos. El B es de cuarenta kilos, con un gramo al día: ochocientos. El C es de ciento cincuenta kilos y se toman siete gramos y medio: **cuatrocientos**.',
        'Abelardo habría apostado por el B, que es el lote más pequeño. El peor caso es el C, que es el más grande. Pesa más lo que la gente toma cada día. Por eso se calcula en vez de adivinar.',
        'Los cuatrocientos miligramos se reparten en la superficie que toca el producto: doscientos cincuenta mil centímetros cuadrados. Son 1,6 microgramos por cada uno. El hisopo frota veinticinco centímetros cuadrados, así que no puede recoger más de **cuarenta microgramos**. Ese ya es un número que un laboratorio puede medir. Escoger un peor caso ahorra mucho trabajo, pero exige una buena justificación escrita [6].',
      ],
    },
    {
      titulo: 'El rincón que el trapo no toca',
      parrafos: [
        'Hicieron un ensayo con un lote de prueba, sin vender nada. Limpiaron con el procedimiento de siempre y frotaron doce puntos. Once dieron menos de diez microgramos. El doce dio **cincuenta y dos**.',
        'El punto doce era la salida del alimentador de la tableteadora, la pieza que empuja el polvo hacia los moldes. El operario mostró la máquina: brillaba. Luego desarmó la pieza y apareció una costra blanca en una esquina, del tamaño de una lenteja.',
        'Unos investigadores alemanes que estudian cómo se llenan los moldes fotografiaron algo parecido: el polvo apretado tapando la salida de la pieza [7]. Ellos no estaban probando limpieza. Pero la foto explica por qué el promedio engaña. Si Nubia hubiera promediado los doce puntos, todo habría salido bien.',
        'Es como lavar la licuadora sin sacar la cuchilla. El vaso queda transparente. Mañana haces un jugo, y sabe a ajo.',
        'El riesgo ya tenía dirección exacta. No era «la limpieza de la línea tres». Era una esquina de una pieza que se desmonta con cuatro tornillos.',
      ],
    },
    {
      titulo: 'Tres caminos sobre la misma mesa',
      parrafos: [
        'El equipo hizo entonces el análisis de modos de falla que conoces. Usaron la escala de la casa: gravedad, ocurrencia y detección, de uno a cinco. Decidieron actuar por encima de cuarenta, y revisar además todo lo que tuviera gravedad cinco. Esas reglas son de esa planta. Las tuyas pueden ser otras, pero deben estar escritas **antes** de puntuar.',
        'Encontraron cinco riesgos. El residuo en el alimentador puntuó sesenta. El polvo que se escapa al pesar, cuarenta y cinco. Una mezcla poco uniforme, treinta. Confundir la tableta con la del producto B, treinta. Y uno que casi se les pasa: desplazar al producto C de la línea y que falte en las farmacias. Veinticuatro.',
        'Con eso compararon tres caminos. El primero, usar la línea **tal como está**, con más entrenamiento. El segundo, usarla en campaña, con un alimentador exclusivo para el producto nuevo y una cabina que encierre el pesaje. El tercero, mandarlo a fabricar a otra empresa.',
        'El primero era el más rápido y dejaba el sesenta en su sitio. El tercero alejaba el residuo, pero traía un contratista que nadie había evaluado y catorce meses de espera. El segundo tardaba cinco meses y bajaba el riesgo más alto a veinte. La guía internacional nombra esas dos ideas, dedicar equipos y planear campañas, entre los usos de la gestión de riesgos [9].',
        'Abelardo hizo la pregunta honesta: «¿Y si el veinte también es mucho?». Era el de la mezcla. En una tableta de un miligramo, repartir bien el principio activo no es fácil, y ninguna cabina lo arregla. Lo bajaron con una mezcla en dos etapas y más muestras por lote. No llegó a cero. Lo escribieron así.',
      ],
    },
    {
      titulo: 'Una firma con condiciones',
      parrafos: [
        'La decisión cupo en un párrafo. «Se acepta fabricar el producto en la línea tres, por campaña, con alimentador exclusivo y pesaje contenido. Se acepta porque el riesgo más alto baja de sesenta a veinte, porque el límite de residuo se puede medir y porque los pacientes del producto C no se quedan sin su medicamento».',
        'Debajo venían las condiciones. La validación de limpieza se haría con **tres lotes**, como pregunta la guía de inspección de la 1160 [1]. No se vendería nada antes de terminarla. Se fabricaría inventario del producto C para cubrir la campaña. Asuntos regulatorios confirmaría si la cabina exigía ampliar el certificado. Y cada condición tenía un nombre y una fecha.',
        'Faltaba el freno. «Si un solo hisopo pasa de cuarenta microgramos, se detiene la campaña y no se fabrica el producto siguiente hasta entender por qué». Abelardo quería que dijera «se evaluará». Nubia no cedió. Un criterio para parar se escribe cuando todos están tranquilos.',
        'Con el alimentador exclusivo guardado aparte, el punto doce pasó a ser el **asiento** donde encaja esa pieza. Los tres lotes dieron ahí nueve, once y siete microgramos. La norma pide comprobar cada cierto tiempo que las medidas siguen funcionando [1], así que la revisión quedó en el calendario. Seis meses después de aquella reunión, Abelardo volvió a poner un frasco sobre la mesa. Esta vez traía etiqueta.',
        'Nubia sacó una tableta y la puso en la palma de la mano. Seguía sin verse casi. Pero ahora sabían dónde buscarla.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'El peor caso no era el lote más pequeño',
      alt: 'Límite de residuo por lote según el producto siguiente: A, quinientos miligramos; B, ochocientos; C, cuatrocientos. El menor es el de C.',
      columnas: ['Producto siguiente', 'Tamaño del lote', 'Se toma al día', 'Límite por lote'],
      filas: [
        ['A', '100 kg', '4 g', '500 mg'],
        ['B', '40 kg', '1 g', '800 mg'],
        ['**C**', '150 kg', '7,5 g', '**400 mg**'],
      ],
      nota: 'Cuenta de C: 0,02 mg × 150.000 g ÷ 7,5 g = 400 mg. Luego, 400 mg ÷ 250.000 cm² = 1,6 µg por cm², y × 25 cm² = 40 µg por hisopo. Números inventados para practicar.',
      fuente: 'elaboración propia.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Un punto de doce',
      alt: 'El límite es cuarenta microgramos por hisopo. En el ensayo, el punto más alto de los otros once dio nueve y el alimentador dio cincuenta y dos. Con alimentador exclusivo, los tres lotes dieron nueve, once y siete.',
      eje: 'Microgramos por hisopo',
      barras: [
        { etiqueta: 'Ensayo: el más alto de los otros 11 puntos', valor: 9, rotulo: '9', tono: 'bien' },
        { etiqueta: 'Ensayo: salida del alimentador', valor: 52, rotulo: '52', tono: 'alto' },
        { etiqueta: 'Validación, lote 1', valor: 9, rotulo: '9', tono: 'bien' },
        { etiqueta: 'Validación, lote 2', valor: 11, rotulo: '11', tono: 'bien' },
        { etiqueta: 'Validación, lote 3', valor: 7, rotulo: '7', tono: 'bien' },
      ],
      referencia: { valor: 40, texto: 'Límite: 40' },
      nota: 'En la validación, el punto doce es el asiento donde encaja el alimentador, porque la pieza ya es exclusiva. Datos inventados.',
      fuente: 'elaboración propia.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Cinco riesgos, antes y después',
      alt: 'Puntajes antes y después de los controles: residuo de sesenta a diez, polvo de cuarenta y cinco a quince, mezcla de treinta a veinte, confusión de treinta a diez y desplazar a C de veinticuatro a ocho.',
      columnas: ['Riesgo', 'Antes', 'Qué se cambia', 'Después'],
      filas: [
        ['Residuo en el alimentador', '5 × 3 × 4 = **60**', 'Alimentador exclusivo', '5 × 1 × 2 = 10'],
        ['Polvo que se escapa al pesar', '5 × 3 × 3 = **45**', 'Cabina que encierra el pesaje', '5 × 1 × 3 = 15'],
        ['Mezcla poco uniforme', '5 × 3 × 2 = 30', 'Mezcla en dos etapas y más muestras', '5 × 2 × 2 = **20**'],
        ['Confusión con la tableta B', '5 × 2 × 3 = 30', 'Forma y color distintos', '5 × 1 × 2 = 10'],
        ['El producto C deja de fabricarse', '4 × 3 × 2 = 24', 'Inventario previo a la campaña', '4 × 1 × 2 = 8'],
      ],
      nota: 'Gravedad × ocurrencia × detección, de 1 a 5. La gravedad no baja: el daño posible es el mismo. La escala y el umbral de 40 son de esta planta inventada.',
      fuente: 'elaboración propia.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Las tres opciones con la misma vara',
      alt: 'La línea como está deja el riesgo en sesenta. La campaña con alimentador exclusivo lo baja a veinte en cinco meses. El tercero tarda catorce meses y exige evaluar a un contratista.',
      columnas: ['Criterio', 'Línea como está', 'Campaña y pieza exclusiva', 'Fabricar con un tercero'],
      filas: [
        ['Riesgo más alto que queda', '60', '20', 'Sin evaluar todavía'],
        ['Tiempo hasta el primer lote de venta', '3 meses', '5 meses', '14 meses'],
        ['Qué pasa con el producto C', 'Puede faltar', 'Cubierto con inventario', 'No se afecta'],
        ['Inversión', 'Baja', 'Media', 'Alta'],
        ['Decisión', 'Se descarta', '**Se acepta con condiciones**', 'Queda como plan B'],
      ],
      nota: 'El costo aparece, pero no decide solo. La opción más barata cayó por el riesgo que dejaba. Caso inventado.',
      fuente: 'elaboración propia.',
    },
    {
      tipo: 'flujo', despuesDe: 2,
      titulo: 'Tres puertas antes de calcular',
      alt: 'Primero se pregunta si la norma exige instalaciones separadas, luego si el certificado cubre el cambio y después si hay datos para fijar un límite.',
      preguntas: [
        { pregunta: '¿La norma pide instalaciones separadas para este principio activo?', respuestas: [
          { cuando: 'Sí', hacer: 'La línea compartida queda descartada. Busca otra planta u otra área.', tono: 'alto' },
          { cuando: 'No', hacer: 'Anota por qué y sigue.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Tu certificado cubre las áreas, el proceso, la forma y el tipo de producto?', respuestas: [
          { cuando: 'No, o no estás seguro', hacer: 'Pregunta a asuntos regulatorios y mete ese tiempo en el cronograma.', tono: 'alerta', sigue: true },
          { cuando: 'Sí', hacer: 'Guarda la prueba y sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Hay datos para calcular la exposición permitida?', respuestas: [
          { cuando: 'No', hacer: 'Detente. Sin ese número no puedes decir que está limpio.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Calcula el límite con cada producto siguiente.', tono: 'bien' },
        ] },
      ],
      nota: 'La ruta es nuestra. La primera puerta viene de la Resolución 1160 y la segunda, del Decreto 335.',
      fuente: 'elaboración propia a partir de [1] y [4].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'No promedies los rincones',
      texto: 'Una persona no toma el promedio de la máquina. Puede tomar la tableta que salió primero, la que arrastró la costra. Mira el punto más alto.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Te proponen fabricar una hormona en la misma línea de unas vitaminas. El área comercial ya hizo una matriz con riesgo bajo. ¿Qué miras primero?',
      opciones: [
        { texto: 'Si los puntajes de la matriz están bien calculados.', correcta: false, retro: 'Estás revisando la cuenta antes que la pregunta. La norma ya habla de las hormonas, y ningún puntaje la cambia.' },
        { texto: 'Qué dice la norma sobre compartir instalaciones.', correcta: true, retro: 'Eso va primero. La Resolución 1160 dice que las hormonas no deben hacerse en las mismas instalaciones, salvo casos excepcionales por campaña y con validaciones.' },
        { texto: 'Cuánto cuesta limpiar la línea entre productos.', correcta: false, retro: 'El costo llega después. Si la puerta está cerrada, no hay costo que comparar.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Llega un producto D a la línea, con lotes de 60 kg y 2 g al día. Con la misma exposición permitida de 0,02 mg, ¿cambia el peor caso?',
      opciones: [
        { texto: 'Sí, porque su lote es menor que el de C.', correcta: false, retro: 'El tamaño solo no alcanza. Haz la cuenta completa: 0,02 por 60.000 entre 2 da 600 mg.' },
        { texto: 'Sí, porque cualquier producto nuevo lo cambia.', correcta: false, retro: 'Hay que revisarlo cada vez, eso es cierto. Pero revisar no significa que siempre cambie.' },
        { texto: 'No: da 600 mg, y C sigue en 400.', correcta: true, retro: 'Exacto. El límite más exigente continúa siendo el de C. Deja escrita la cuenta para que se vea que lo revisaste.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'Después de los controles, la gravedad del residuo sigue en cinco. ¿Está mal puntuado?',
      opciones: [
        { texto: 'No, porque el daño posible es el mismo.', correcta: true, retro: 'Así es. El alimentador exclusivo hace que ocurra menos y que se detecte mejor. Si aun así ocurre, el daño sería igual de grave.' },
        { texto: 'Sí, porque ahora el riesgo es menor.', correcta: false, retro: 'El riesgo bajó por la ocurrencia y la detección. La gravedad describe el daño, y ese no cambió.' },
        { texto: 'Sí, porque todos los números deben bajar.', correcta: false, retro: 'Bajar los tres a la vez suele ser señal de que se puntuó para que cuadrara.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa las bases de la planta', texto: 'Áreas, equipos, limpieza y contaminación cruzada explicados desde cero en el curso de buenas prácticas de manufactura.', boton: 'Ver el curso de BPM', ruta: '/curso-de-buenas-practicas-de-manufactura-bpm' },
    { titulo: 'Ponte a prueba después del caso', texto: 'Si llegaste hasta la firma, el examen de calidad farmacéutica te va a resultar más familiar que la primera vez.', boton: 'Hacer el examen de calidad', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La cuenta del límite, renglón por renglón',
    enunciado: 'Nubia repite el cálculo con Abelardo para que quede en el informe. Usan el producto C, que es el peor caso. Exposición permitida: 0,02 mg al día. Lote: 150 kg. Se toman 7,5 g al día. Superficie compartida: 250.000 cm². Hisopo: 25 cm².',
    pasos: [
      { titulo: 'Poner todo en las mismas unidades', accion: 'Pasa 150 kg a gramos: 150.000 g.', porque: 'La cantidad diaria está en gramos. Mezclar kilos y gramos es el error que más caro sale aquí: cambia el resultado mil veces.' },
      { titulo: 'Calcular el límite del lote', accion: 'Multiplica 0,02 por 150.000 y divide entre 7,5. Da 400 mg.', porque: 'Es el residuo total que, repartido en el lote, deja a cada persona por debajo de lo permitido.' },
      { titulo: 'Repartirlo en la superficie', accion: 'Divide 400 mg entre 250.000 cm². Da 0,0016 mg, que son 1,6 microgramos por centímetro cuadrado.', porque: 'El laboratorio mide zonas pequeñas, no la máquina entera.' },
      { titulo: 'Llevarlo al hisopo', accion: 'Multiplica 1,6 por 25. Da 40 microgramos por hisopo.', porque: 'Es el número que se escribe en el protocolo y con el que se compara cada resultado.' },
      { titulo: 'Preguntar si se puede medir', accion: 'Confirma que el método detecta bastante menos de 40 microgramos y que se sabe qué parte del residuo recupera el hisopo.', porque: 'Un hisopo no recoge todo. Si recupera el ochenta por ciento y no lo corriges, vas a creer que hay menos de lo que hay.' },
    ],
    conclusion: 'El límite no salió de una costumbre. Salió de una persona que mañana se tomará otra pastilla. Esta fórmula es una de las que se usan en la industria. Tu empresa puede sumar otros criterios más exigentes, y debe escribir por qué.',
  },
  practica: {
    titulo: 'Llega el producto E', objetivo: 2,
    enunciado: 'Un año después, ventas quiere traer a la línea tres el producto E. Tiene lotes de 30 kg y se toman 2 g al día. La exposición permitida del producto de Abelardo sigue en 0,02 mg, la superficie en 250.000 cm² y el hisopo en 25 cm². Los últimos resultados del punto doce fueron 9, 11 y 7 microgramos.',
    preguntas: [
      'Calcula el límite por lote cuando el siguiente es E.',
      '¿Cambia el peor caso? Si cambia, calcula el nuevo límite por hisopo.',
      '¿Los resultados que ya tienes seguirían pasando?',
      '¿Qué hay que actualizar además del número?',
    ],
    pistas: [
      'Pasa los 30 kg a gramos antes de multiplicar.',
      'Compara con los 400 mg del producto C.',
      'Repite los dos últimos pasos del ejemplo resuelto.',
      'Piensa en el criterio para detenerse y en quién tiene que enterarse.',
    ],
    solucion: [
      '**Límite por lote:** 0,02 × 30.000 ÷ 2 = **300 mg**.',
      '**Peor caso:** cambia. Ahora es E, porque 300 es menor que 400. El límite por superficie pasa a 1,2 microgramos por centímetro cuadrado, y el del hisopo a **30 microgramos**.',
      '**Resultados:** 9, 11 y 7 siguen por debajo de 30. Es una buena noticia, y hay que dejarla escrita con la cuenta.',
      '**Qué actualizar:** el protocolo, el criterio para detener la campaña, que decía cuarenta, y la evaluación completa. También hay que mirar qué trae E a la línea: su propio residuo puede ser el problema de los demás.',
    ],
  },
  caso: {
    titulo: 'Cuarenta y tres', objetivo: 4,
    contexto: 'Segunda campaña. El hisopo del punto doce, en el asiento del alimentador, da 43 microgramos. El límite es 40. El producto C debe entrar mañana a la línea y el inventario alcanza para doce días. Abelardo dice: «Son tres microgramos. Con el error del método, eso es cuarenta».',
    pregunta: '¿Qué decides?',
    opciones: [
      { texto: 'Acepto el resultado, porque la diferencia es pequeña y el inventario del producto C no da mucha espera.', correcta: false, retro: 'El criterio se escribió para este día. Si tres microgramos se perdonan hoy, mañana serán seis. Y doce días sí dan un poco de espera.' },
      { texto: 'Repito el hisopo en el mismo punto hasta tener un resultado que quede por debajo del límite fijado.', correcta: false, retro: 'El primer hisopo ya se llevó parte del residuo, así que el segundo saldrá más bajo sin que nada haya mejorado. Repetir hasta que cumpla no es investigar.' },
      { texto: 'Detengo la línea, abro la investigación y uso los doce días para limpiar, volver a medir y decidir.', correcta: true, retro: 'Cumples lo que firmaste y todavía cuidas al paciente del producto C. El inventario previo existía justo para comprar ese tiempo.' },
      { texto: 'Cancelo el producto nuevo de forma definitiva, porque demostró que no puede compartir esta línea.', correcta: false, retro: 'Un resultado fuera de límite pide una causa, no una condena. Tal vez cambió el operario o se gastó una pieza. Primero se averigua.' },
    ],
  },
  errores: [
    { error: 'Empezar por la matriz sin revisar si la norma ya decidió.', correccion: 'Mira primero el tipo de principio activo. Para algunos, compartir instalaciones no está sobre la mesa [1].' },
    { error: 'Tomar el lote más pequeño como peor caso sin hacer la cuenta.', correccion: 'Calcula cada combinación. Lo que se toma al día puede pesar más que el tamaño del lote.' },
    { error: 'Olvidar el riesgo de lo que se deja de fabricar.', correccion: 'Un producto nuevo ocupa tiempo de línea. Pregunta qué paciente se queda esperando y prepara inventario.' },
    { error: 'Aceptar con un «se evaluará» en lugar de un criterio para parar.', correccion: 'Escribe el número y la consecuencia antes de empezar. Después habrá afán.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué principios activos menciona la Resolución 1160 cuando habla de instalaciones separadas?', respuesta: 'Los altamente sensibilizantes, como la penicilina, en instalaciones independientes. Y dice que los antibióticos, las hormonas y los citotóxicos no deben hacerse en las mismas instalaciones, salvo casos excepcionales por campaña.' },
    { objetivo: 2, pregunta: 'Con una exposición permitida de 0,05 mg, un lote siguiente de 80 kg y 4 g al día, ¿cuál es el límite por lote?', respuesta: 'Son 0,05 por 80.000 entre 4. Da 1.000 mg.' },
    { objetivo: 3, pregunta: '¿Por qué se descartó la opción más rápida?', respuesta: 'Porque dejaba el riesgo más alto donde estaba, en sesenta. El entrenamiento no cambiaba la esquina donde se quedaba el polvo.' },
    { objetivo: 4, pregunta: '¿Qué debe llevar una decisión de aceptar un riesgo, además del sí?', respuesta: 'La razón, las condiciones con responsable y fecha, el riesgo que queda y un criterio claro para detenerse.' },
    { objetivo: 2, pregunta: '¿Por qué no se promedian los hisopos?', respuesta: 'Porque el promedio esconde el punto más sucio, y de ese punto puede salir una tableta concreta que alguien se va a tomar.' },
  ],
  resumen: [
    'Primero la norma: para algunos principios activos **no se puede compartir** la planta, y ningún análisis lo cambia [1].',
    'El límite de residuo nace de la **exposición diaria permitida** y del producto siguiente. El peor caso **se calcula**.',
    'Mira el punto más alto, no el promedio. La máquina puede brillar y guardar una costra adentro.',
    'Compara opciones con los mismos criterios, incluido el paciente que toma **lo que se deja de fabricar**.',
    'Una buena aceptación dice por qué, con qué condiciones, qué riesgo queda y **cuándo se para**.',
  ],
  referencias: [
    R1160('Anexo 1, numerales 12.24, 13.12, 16.12 y 16.13; Anexo 3, guía de inspección, ítem 12.55.1'),
    ASSIR,
    IMRAN,
    D335('Artículo 12, numeral 12.1'),
    SEHNER,
    BOYAPALLY,
    KOHLHAAS,
    PUCKHABER,
    Q9('Secciones 4 y 5 y Anexo II, apartados II.4 y II.6'),
  ],
  keywords: [
    'introducción de producto nuevo planta farmacéutica', 'contaminación cruzada planta multiproducto', 'cálculo de límite de limpieza PDE', 'MACO peor caso validación de limpieza',
    'AMEF farmacéutico ejemplo resuelto', 'caso práctico gestión de riesgos', 'producción por campaña Resolución 1160', 'validación de limpieza tres lotes',
  ],
};
