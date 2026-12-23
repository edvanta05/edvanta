/**
 * Bertilda, Teódulo y la droguería de Zipaquirá son ficticios, armados para estudiar. También el ejemplo resuelto,
 * la práctica y el caso corto.
 *
 * Fuentes abiertas el 23-dic-2026. Leída por secciones la guía británica NOGG de 2024, publicada en 2025: de allí
 *   salen las cantidades de calcio y vitamina D, las pautas y la técnica de toma de cada bisfosfonato, los límites
 *   renales, la duración y las cifras de osteonecrosis de los maxilares y de fractura femoral atípica. Leídos
 *   completos: Lamy 2025 y los dos informes de caso que se citan.
 *
 * Decisiones:
 *   Las cantidades de calcio y vitamina D son las del Reino Unido, porque es la guía que se abrió. Se dice así en
 *     el texto para no presentarlas como una cifra universal.
 *   Las dos horquillas de fractura femoral atípica no coinciden. Se muestran las dos con el nombre de su fuente,
 *     como pide el encargo.
 *   No se menciona cobertura ni registro en Colombia: no se abrió ninguna fuente oficial que lo respalde.
 */
import { nogg25, francioni25, lamy25, hamahashi20, watanabe21 } from './fuentes.mjs';

export default {
  titulo: 'Calcio, vitamina D y bisfosfonatos',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Hoy toca la base del tratamiento del hueso. Y vas a ver que en esta clase la técnica de toma pesa tanto como la molécula.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar para qué sirven el calcio y la vitamina D, enseñar la toma correcta de un bisfosfonato oral y reconocer a tiempo sus dos efectos raros y graves.',
  gancho: {
    titulo: 'Un tinto, dos pastillas y un sofá',
    texto: 'Bertilda tiene 68 años y vive en Zipaquirá. Durante veinte años guio turistas por la catedral de sal, bajando y subiendo esas rampas sin cansarse. En marzo se fracturó la muñeca al resbalar en el andén. Desde entonces toma alendronato los lunes. Hoy viene a la droguería a reclamar su calcio y le cuenta a Teódulo cómo lo hace. Se levanta, se prepara el tinto, se toma el alendronato con el último sorbo, se toma el calcio enseguida para no olvidarlo y se recuesta otro rato en el sofá porque es temprano. Teódulo escucha y no interrumpe. Cuando ella termina, él sabe que Bertilda lleva siete meses tomando un medicamento que casi no le está llegando.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/empleo-farmaceutico.webp', ancho: 1440, alto: 811,
      alt: 'Un hombre joven, sentado a una mesa con un computador portátil, lee una hoja impresa. A su lado hay un pocillo azul y una planta pequeña.',
      pie: 'Una hoja y un pocillo en la misma mesa. Con los bisfosfonatos orales, el orden de esos dos objetos decide cuánto medicamento se absorbe.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/munecas-con-raquitismo-en-radiografia.webp', ancho: 616, alto: 422,
      credito: { fuente: 'Francioni A, Simone V, Laschi E, et al. Front Pediatr. 2025;13:1627190, figura 2', url: 'https://doi.org/10.3389/fped.2025.1627190', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Radiografías de las dos muñecas de un niño. Los extremos de los huesos del antebrazo se ven irregulares y deshilachados, y el espacio claro del cartílago de crecimiento aparece ensanchado.',
      pie: 'Las dos muñecas de un lactante con raquitismo. Los extremos del radio y el cúbito están irregulares y el cartílago de crecimiento, ensanchado. La radiografía muestra qué pasa cuando el hueso se queda sin la materia prima que necesita.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/linea-negra-en-el-femur-antes-de-la-fractura.webp', ancho: 550, alto: 589,
      credito: { fuente: 'Hamahashi K, Noguchi T, Uchiyama Y, et al. Case Rep Orthop. 2020;2020:8824756, figura 2', url: 'https://doi.org/10.1155/2020/8824756', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Radiografías de los dos muslos. En cada fémur, dentro de un círculo marcado, se ve una línea oscura y transversal que cruza en parte el hueso desde el borde externo.',
      pie: 'Los dos fémures de la misma persona, con dolor en ambos muslos. Dentro de los círculos hay una línea oscura que cruza el hueso desde el borde externo. Es una fractura atípica incompleta, y suele aparecer en los dos lados.',
    },
  ],
  activacion: [
    {
      pregunta: 'Si echas una cucharada de sal y una pastilla en el mismo vaso de agua, ¿cuál de las dos se queda pegada a la otra?',
      respuesta: 'Se influyen. Esa es la idea del día: lo que acompaña a un bisfosfonato en el estómago decide cuánto entra a la sangre.',
    },
  ],
  objetivos: [
    'Explicar qué aportan el calcio y la vitamina D a un tratamiento del hueso.',
    'Enseñar la técnica de toma de un bisfosfonato oral y justificar cada paso.',
    'Reconocer las contraindicaciones y los límites renales de los bisfosfonatos.',
    'Detectar a tiempo la osteonecrosis de los maxilares y la fractura femoral atípica.',
  ],
  conceptos: [
    { icono: 'Package', termino: 'Materia prima', definicion: 'Calcio y vitamina D. Sin ellos, los demás medicamentos del hueso trabajan a medias [1].' },
    { icono: 'Pill', termino: 'Bisfosfonato', definicion: 'Molécula que se fija al mineral del hueso y frena a la célula que excava [1].' },
    { icono: 'Timer', termino: 'Ventana de ayuno', definicion: 'Los minutos entre la toma y el primer alimento del día. Sin ella el medicamento no se absorbe [1].' },
    { icono: 'Gauge', termino: 'Filtrado glomerular', definicion: 'Cuánto filtra el riñón. Marca cuáles bisfosfonatos se pueden usar y cuáles no [1].' },
    { icono: 'AlertTriangle', termino: 'Fractura atípica', definicion: 'Rotura del fémur por debajo de la cadera, precedida por dolor en el muslo [1].' },
  ],
  mapa: {
    centro: 'La base del tratamiento del hueso',
    ramas: [
      { titulo: 'Materia prima', icono: 'Package', nodos: ['Calcio de la dieta primero', 'Vitamina D a diario', 'Nada de dosis gigantes espaciadas'] },
      { titulo: 'Toma correcta', icono: 'Timer', nodos: ['En ayunas', 'Con agua sola', 'Erguida media hora'] },
      { titulo: 'Quién no puede', icono: 'XCircle', nodos: ['Calcio bajo', 'Esófago que no vacía', 'Riñón por debajo del límite'] },
      { titulo: 'Vigilar', icono: 'Eye', nodos: ['Boca y dientes', 'Dolor en el muslo', 'Reevaluar a los años pactados'] },
    ],
  },
  secciones: [
    {
      titulo: 'Siete meses de pastillas que no llegaron',
      parrafos: [
        'Teódulo le pide permiso a Bertilda para desarmar su mañana paso por paso. Ella accede, divertida.',
        'El primer problema es el tinto. El alendronato se toma tras el ayuno de la noche y **al menos 30 minutos antes** del primer alimento, de la primera bebida y de cualquier otro medicamento del día [1]. El café cuenta como bebida.',
        'El segundo problema es el calcio. Ese «para no olvidarlo» es justamente lo que no debe hacerse: el suplemento de calcio entra en la lista de cosas que esperan esos 30 minutos [1].',
        'Y el tercero es el sofá. La indicación dice tragar la tableta entera, con un vaso de agua, sentada o de pie, y **no acostarse durante 30 minutos** [1].',
        'Bertilda se queda callada un momento. «¿O sea que llevo siete meses tomándome un pedacito de la pastilla?», pregunta. Teódulo prefiere no exagerar la cifra, porque nadie midió cuánto absorbió. Pero la respuesta honesta es que sí: muy poco de ese alendronato llegó a su hueso.',
        'Lo bueno es que no hay nada que corregir hacia atrás. Solo hacia adelante, y empieza el lunes.',
      ],
    },
    {
      titulo: 'Primero la materia prima',
      parrafos: [
        'Antes de los bisfosfonatos hay que hablar de lo que el hueso necesita para rellenar. Sin calcio y sin vitamina D, la cuadrilla que rellena trabaja con las manos vacías.',
        'La guía británica de 2024 toma como referencia una ingesta de **700 miligramos de calcio al día** en personas de 19 años o más, y la primera fuente es la comida [1]. El suplemento entra cuando la dieta no alcanza.',
        'Para la vitamina D, esa misma guía recoge una recomendación general de **400 unidades internacionales al día**, y señala que en una persona con osteoporosis pueden ser apropiadas **de 800 a 2000 unidades al día** [1]. Son cifras del Reino Unido; cada país publica las suyas.',
        'Ahora, lo que cada cosa hace. Calcio y vitamina D juntos reducen la fractura de cadera y la no vertebral. La vitamina D sola apenas reduce fracturas, aunque puede reducir las caídas [1]. No son lo mismo y conviene no venderlos como equivalentes.',
        'Hay dos advertencias que se olvidan. La primera: los suplementos de calcio y vitamina D pueden aumentar los cálculos renales, aunque no se les ha visto aumentar enfermedad cardiovascular ni cáncer [1]. La segunda: **no se aconsejan las dosis intermitentes grandes**, de 60 000 unidades o más de vitamina D [1]. La ampolla mensual de rescate no es mejor por ser más grande.',
        'Para ver qué significa quedarse sin esta materia prima, mira la radiografía de esta clase. Son las muñecas de un lactante con raquitismo, que llegó al hospital con vómito y calcio bajo [2]. En un niño el hueso se deforma mientras crece. En un adulto la falta no se ve: se acumula.',
      ],
    },
    {
      titulo: 'La media hora que decide todo',
      parrafos: [
        'Los bisfosfonatos orales se absorben mal por diseño. Cualquier cosa en el estómago los secuestra. Por eso su indicación de toma es tan estricta y por eso Bertilda no estaba tratada.',
        'El **alendronato de 70 miligramos** se toma una vez por semana. Agua sola, un vaso de unos 200 mililitros, la tableta entera, erguida, y 30 minutos de espera [1]. Hay presentaciones efervescentes que se disuelven en al menos 120 mililitros de agua [1].',
        'El **risedronato de 35 miligramos** también es semanal. Pide al menos 120 mililitros de agua y los mismos 30 minutos [1].',
        'El **ibandronato** se usa de dos maneras: 150 miligramos por boca una vez al mes, o 3 miligramos intravenosos cada 3 meses [1]. La forma oral es la más exigente de las tres: una hora de espera antes y después, con 180 a 240 mililitros de agua [1].',
        'Esa diferencia de exigencia viene acompañada de una diferencia de resultado. El alendronato reduce fracturas vertebrales, no vertebrales y de cadera. El risedronato reduce vertebrales y no vertebrales, y en mujeres mayores redujo también las de cadera. Del ibandronato solo está demostrada la reducción de fracturas vertebrales [1].',
        'Ese dato cambia la conversación en el mostrador. Cuando alguien pregunta cuál es mejor, la respuesta no es un orden de precios: es qué fracturas evita cada uno.',
      ],
    },
    {
      titulo: 'Quién no puede tomarlos, y por qué',
      parrafos: [
        'Hay tres contraindicaciones que valen para todos los bisfosfonatos: calcio bajo sin corregir, alergia al medicamento y embarazo o lactancia [1].',
        'A las formas orales se suman dos propias. No se usan si hay una alteración del esófago que retrasa su vaciamiento, ni en quien no puede permanecer erguido entre 30 y 60 minutos [1]. Las dos vienen del mismo riesgo: una tableta que se queda detenida en el esófago.',
        'Después viene el riñón, y aquí los límites no son iguales. El zoledronato está contraindicado con un filtrado de 35 mililitros por minuto o menos. El risedronato, con 30 o menos. El alendronato pide precaución por debajo de 35 y el ibandronato por debajo de 30 [1].',
        'El **zoledronato** merece párrafo propio porque es el único que no depende del desayuno. Son 5 miligramos al año, por vena, en 100 mililitros de solución y en **al menos 15 minutos** [1]. Reduce fracturas vertebrales, no vertebrales y de cadera. Tras una fractura de cadera se asoció además a menos fracturas clínicas y a menor mortalidad a los 3 años [1].',
        'Tiene dos cosas que hay que anticipar. La primera es la reacción de fase aguda: fiebre y malestar, sobre todo después de la primera infusión, que se puede mitigar con paracetamol [1]. Si nadie avisa, la persona cree que el medicamento le hizo daño y no vuelve.',
        'La segunda es el calcio. Antes de poner un zoledronato hay que calcular el filtrado y corregir una hipocalcemia por falta de vitamina D, por ejemplo con 100 000 a 300 000 unidades por boca repartidas [1]. El regulador británico recomienda además medir el aclaramiento de creatinina en mayores de 75 años y en personas con un índice de masa corporal por debajo de 18 o por encima de 40 [1].',
      ],
    },
    {
      titulo: 'Cuánto tiempo, y qué vigilar mientras tanto',
      parrafos: [
        'Un bisfosfonato no se toma para siempre sin mirar. Tampoco se suspende a los dos años porque sí.',
        'La guía británica propone al menos **5 años** de bisfosfonato oral y después reevaluar. Ese plazo sube a **10 años** en cuatro situaciones. Tener 70 años o más al empezar. Haber tenido una fractura de cadera o vertebral. Recibir 7,5 miligramos diarios de prednisolona o más. O haberse fracturado durante los primeros 5 años [1].',
        'Con zoledronato los plazos son otros: al menos **3 años**, y al menos 6 con esos mismos criterios [1]. Si se suspende sin fractura nueva, el riesgo se vuelve a calcular a los 18 meses con risedronato o ibandronato, a los 2 años con alendronato y a los 3 con zoledronato [1]. Las vacaciones terapéuticas de rutina no tienen respaldo [1].',
        'Mientras tanto hay dos efectos raros y graves que conviene explicar sin asustar. El primero es la **osteonecrosis de los maxilares**. Con bisfosfonatos para osteoporosis se estima entre 10 y 100 casos por cada 100 000 pacientes-año [1]; una revisión reciente da una cifra dentro de ese rango, cercana a 25 [3]. Lo que se recomienda con fuerza es higiene oral, revisiones dentales de rutina y avisar si aparece un diente que se mueve, dolor o hinchazón en la encía [1].',
        'El segundo es la **fractura femoral atípica**, que ocurre por debajo de la cadera, en la parte alta o media del fémur. La guía británica calcula entre 3,2 y 50 casos por cada 100 000 pacientes-año [1]. Una revisión de 2025 recoge cifras mayores, de 0,6 a 13,1 por cada 10 000 pacientes-año, y las liga a la duración del tratamiento, desde menos de 3 años hasta más de 8 [3]. Las dos coinciden en que el riesgo sube con el tiempo de uso y baja al suspender [1,3].',
        'Lo que sí hay que saber de memoria es el aviso. Esas fracturas suelen ser **bilaterales** y van precedidas de dolor en el muslo, la ingle o la cadera, días, semanas o meses antes [1]. En la radiografía de esta clase se ven las dos líneas, una en cada fémur, antes de que el hueso terminara de partirse [4]. En el microscopio, ese hueso acumula microgrietas [5]. Si alguien que lleva años con un bisfosfonato consulta por dolor de muslo, eso se estudia con una imagen del fémur, y si hay fractura atípica se mira también el otro lado y se suspende el medicamento [1].',
        'Teódulo le escribió a Bertilda una tarjeta para la nevera. Lunes, apenas se levante. Agua sola, un vaso lleno. Media hora de pie o sentada, sin tinto y sin el calcio. El calcio, al almuerzo. Y una línea al final: si le duele un muslo sin haberse golpeado, consultar.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 4, titulo: 'Antes de entregar un bisfosfonato',
      alt: 'Flujo de tres preguntas antes de entregar un bisfosfonato: si la persona puede permanecer erguida, cómo está el riñón y si el calcio está corregido.',
      preguntas: [
        {
          pregunta: '¿Puede quedarse erguida entre 30 y 60 minutos tras la toma?',
          respuestas: [
            { cuando: 'Sí, sin problema', hacer: 'La vía oral es viable. Pasa a revisar el riñón.', sigue: true, tono: 'normal' },
            { cuando: 'No, o tiene un esófago que no vacía bien', hacer: 'La vía oral está contraindicada. Se consulta la alternativa por vena.', tono: 'alto' },
          ],
        },
        {
          pregunta: '¿Cómo está el filtrado glomerular?',
          respuestas: [
            { cuando: 'Por encima de 35 mililitros por minuto', hacer: 'No hay límite renal para las opciones habituales.', sigue: true, tono: 'bien' },
            { cuando: 'Entre 30 y 35', hacer: 'Zoledronato contraindicado. Alendronato con precaución.', tono: 'alerta' },
            { cuando: 'Por debajo de 30', hacer: 'Se suman risedronato contraindicado e ibandronato con precaución.', tono: 'alto' },
          ],
        },
        {
          pregunta: '¿El calcio está corregido?',
          respuestas: [
            { cuando: 'Sí, y toma vitamina D', hacer: 'Se puede empezar, con la técnica de toma explicada.', tono: 'bien' },
            { cuando: 'No, o no se ha medido', hacer: 'La hipocalcemia se corrige antes. Es contraindicación de todos.', tono: 'alto' },
          ],
        },
      ],
      nota: 'El filtrado se calcula antes de una infusión de zoledronato, no después.',
      fuente: 'Guía NOGG del Reino Unido, 2024 [1].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5, titulo: 'Cuánto dura y cuándo se vuelve a mirar',
      alt: 'Línea de tiempo del tratamiento con bisfosfonatos: inicio, mínimos de 3 y 5 años, prolongación a 6 y 10 años en riesgo alto y reevaluación después de suspender.',
      hitos: [
        { cuando: 'Inicio', titulo: 'Se empieza con calcio y vitamina D asegurados', texto: 'Y con el filtrado glomerular calculado.', tono: 'normal' },
        { cuando: 'Año 3', titulo: 'Mínimo del zoledronato', texto: 'Tres infusiones anuales antes de plantear una pausa.', tono: 'normal' },
        { cuando: 'Año 5', titulo: 'Mínimo de los orales', texto: 'Cinco años y reevaluación del riesgo.', tono: 'normal' },
        { cuando: 'Año 6', titulo: 'Zoledronato prolongado', texto: 'Si hubo fractura previa, edad alta al empezar o corticoides.', tono: 'alerta' },
        { cuando: 'Año 10', titulo: 'Oral prolongado', texto: 'Con los mismos criterios de riesgo alto.', tono: 'alerta' },
        { cuando: 'Tras suspender', titulo: 'Se recalcula el riesgo', texto: 'A los 18 meses, a los 2 años o a los 3, según cuál se usó.', tono: 'bien' },
      ],
      fuente: 'Guía NOGG del Reino Unido, 2024 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Los bisfosfonatos, uno por uno',
      alt: 'Tabla con pauta, agua y espera, y fracturas que reduce cada bisfosfonato.',
      columnas: ['Medicamento', 'Pauta', 'Agua y espera', 'Fracturas que reduce'],
      filas: [
        ['Alendronato 70 mg', 'Semanal, por boca', 'Un vaso de unos 200 mL; 30 minutos erguida', 'Vertebral, no vertebral y de cadera'],
        ['Risedronato 35 mg', 'Semanal, por boca', 'Al menos 120 mL; 30 minutos erguida', 'Vertebral y no vertebral'],
        ['Ibandronato 150 mg', 'Mensual, por boca', 'De 180 a 240 mL; una hora antes y después', 'Vertebral'],
        ['Ibandronato 3 mg', 'Cada 3 meses, por vena', 'No depende del ayuno', 'Vertebral'],
        ['Zoledronato 5 mg', 'Anual, por vena', 'En 100 mL, al menos 15 minutos de infusión', 'Vertebral, no vertebral y de cadera'],
      ],
      nota: 'La columna de fracturas resume lo demostrado en ensayos, no lo que se supone por mecanismo.',
      fuente: 'Guía NOGG del Reino Unido, 2024 [1].',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'alerta', titulo: 'El calcio no acompaña al bisfosfonato',
      texto: 'El suplemento de calcio espera esos 30 minutos igual que el desayuno. Tomarlos juntos es la forma más común de anular el tratamiento.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea', titulo: 'Dolor de muslo sin golpe',
      texto: 'En alguien que lleva años con un bisfosfonato, un dolor de muslo, ingle o cadera sin trauma se estudia con una imagen del fémur.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una persona toma risedronato de 35 miligramos los martes. Pregunta si puede tomarlo con el jugo de naranja del desayuno para que no le caiga mal.',
      opciones: [
        { texto: 'Sí, cualquier líquido claro sirve para pasar la tableta sin molestias', correcta: false, retro: 'Solo agua. Cualquier otra bebida cuenta como el primer líquido del día.' },
        { texto: 'No: agua sola, al menos 120 mililitros, y el jugo después de 30 minutos', correcta: true, retro: 'Exacto. El jugo entra en la lista de cosas que esperan la media hora.' },
        { texto: 'Sí, siempre que se mantenga de pie el resto de la mañana completa', correcta: false, retro: 'La postura no compensa. Lo que falla es la absorción en el estómago.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Llega una orden de zoledronato para una persona con un filtrado glomerular de 32 mililitros por minuto. ¿Qué haces?',
      opciones: [
        { texto: 'Preparo la infusión más lenta, en dos horas, para proteger el riñón', correcta: false, retro: 'Alargar la infusión no levanta una contraindicación.' },
        { texto: 'Aviso al médico: con 35 o menos, el zoledronato está contraindicado', correcta: true, retro: 'Correcto. Ese es el límite de la guía, y por eso el filtrado se calcula antes.' },
        { texto: 'La paso igual y pido control de creatinina a la semana siguiente', correcta: false, retro: 'El control posterior no sustituye la decisión previa.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 2, titulo: 'Calcio y cálculos renales',
      texto: 'Los suplementos pueden aumentar los cálculos. Mira cómo se maneja ese problema de cerca.',
      boton: 'Abrir el caso clínico', ruta: '/casos-clinicos/calculos-renales',
    },
    {
      titulo: 'Entrega y consejo, medidos',
      texto: 'La técnica de toma es atención farmacéutica pura. Mira cómo te va en el examen.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica',
    },
  ],
  ejemploResuelto: {
    titulo: 'Rearmar la mañana de Bertilda',
    enunciado: 'Bertilda se levanta a las 5 y 30. Toma alendronato de 70 miligramos los lunes, un suplemento de calcio con vitamina D todos los días, levotiroxina todos los días y un antiácido cuando le arde el estómago.',
    pasos: [
      { titulo: 'Ubica el alendronato', accion: 'Lunes, al levantarse, con agua sola y la tableta entera.', porque: 'Es el primer medicamento del día y necesita el estómago vacío.' },
      { titulo: 'Fija la postura', accion: 'Sentada o de pie durante 30 minutos, sin volver al sofá.', porque: 'Reduce el riesgo de que la tableta se detenga en el esófago.' },
      { titulo: 'Mueve el calcio', accion: 'El calcio pasa al almuerzo o a la comida.', porque: 'El suplemento de calcio es de lo que más interfiere con la absorción.' },
      { titulo: 'Resuelve la levotiroxina', accion: 'Los lunes compiten las dos por el mismo momento. Se consulta con quien formuló.', porque: 'No es decisión de la farmacia reordenar un tratamiento; sí lo es detectar el choque.' },
      { titulo: 'Guarda el antiácido', accion: 'El antiácido nunca va en esa media hora.', porque: 'Es otro producto que atrapa el bisfosfonato en el estómago.' },
    ],
    conclusion: 'La mañana queda con un solo medicamento en la primera media hora. Todo lo demás se corre hacia la mitad del día.',
  },
  practica: {
    titulo: 'Tres órdenes de la misma semana', objetivo: [1, 3, 4],
    enunciado: 'Teódulo recibe tres órdenes. La primera: ibandronato oral mensual para una señora con antecedente de fractura de cadera. La segunda: zoledronato anual para un hombre de 79 años, sin estudios recientes. La tercera: alendronato semanal para una mujer que lleva ocho años con el mismo medicamento y consulta por dolor en el muslo derecho desde hace un mes.',
    preguntas: [
      '¿Qué objetarías de la primera orden, y con qué argumento?',
      '¿Qué falta por hacer antes de pasar la segunda?',
      '¿Qué es lo primero que hay que descartar en la tercera?',
    ],
    pistas: [
      'Fíjate en qué fracturas ha demostrado reducir cada molécula.',
      'Antes de una infusión hay dos cosas que se miran siempre.',
    ],
    solucion: [
      'Del ibandronato solo está demostrada la reducción de fracturas vertebrales [1]. En alguien con fractura de cadera previa, conviene que el médico revise si es la mejor opción.',
      'Calcular el filtrado glomerular y corregir una hipocalcemia por falta de vitamina D antes de la infusión [1]. Por la edad, el regulador británico recomienda además el aclaramiento de creatinina [1].',
      'Una fractura femoral atípica. Ocho años de bisfosfonato y dolor de muslo sin golpe se estudian con una imagen del fémur, y suelen ser bilaterales [1,4].',
    ],
  },
  caso: {
    titulo: 'La ampolla grande', objetivo: [1],
    contexto: 'Un cliente pide una ampolla de 100 000 unidades de vitamina D para tomarla una vez al mes. Dice que así no se le olvida y que «rinde más» que la gota diaria. Toma alendronato desde hace un año.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que la dosis mensual grande equivale a la diaria y es más cómoda de recordar', correcta: false, retro: 'La guía británica no aconseja las dosis intermitentes de 60 000 unidades o más [1].' },
      { texto: 'Que las dosis intermitentes grandes no se aconsejan y conviene consultar la pauta diaria', correcta: true, retro: 'Correcto. Se desaconsejan a partir de 60 000 unidades, y la pauta la ajusta quien formula [1].' },
      { texto: 'Que mientras tome el alendronato no necesita vitamina D de ninguna manera', correcta: false, retro: 'Al contrario: calcio y vitamina D son la base sobre la que trabaja el bisfosfonato [1].' },
    ],
  },
  errores: [
    { error: 'Entregar el bisfosfonato y el calcio para tomarlos al mismo tiempo.', correccion: 'El calcio espera los mismos 30 minutos que el desayuno [1]. Juntos, el tratamiento se pierde.' },
    { error: 'Tratar calcio y vitamina D como intercambiables.', correccion: 'Juntos reducen fractura de cadera y no vertebral. La vitamina D sola apenas reduce fracturas, aunque puede reducir caídas [1].' },
    { error: 'Pasar un zoledronato sin mirar el riñón ni el calcio.', correccion: 'Está contraindicado con filtrado de 35 mililitros por minuto o menos, y la hipocalcemia se corrige antes [1].' },
    { error: 'Oír «me duele el muslo» y pensar solo en artrosis.', correccion: 'En alguien con años de bisfosfonato, ese dolor puede anunciar una fractura atípica, que suele ser bilateral [1,4].' },
    { error: 'Suspender el tratamiento a los dos años porque «ya es mucho tiempo».', correccion: 'Los mínimos son 5 años por boca y 3 por vena, y suben con riesgo alto [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué reducen el calcio y la vitamina D cuando se usan juntos?', respuesta: 'La fractura de cadera y la no vertebral. La vitamina D sola apenas reduce fracturas, aunque puede reducir caídas.' },
    { objetivo: 2, pregunta: 'Enumera los cuatro pasos de la toma de alendronato.', respuesta: 'En ayunas, con agua sola, la tableta entera, erguida y sin comer ni tomar nada más durante 30 minutos.' },
    { objetivo: 3, pregunta: '¿Desde qué filtrado glomerular está contraindicado el zoledronato?', respuesta: 'Con 35 mililitros por minuto o menos.' },
    { objetivo: 3, pregunta: 'Nombra dos contraindicaciones propias de los bisfosfonatos orales.', respuesta: 'Una alteración del esófago que retrasa su vaciamiento y no poder permanecer erguido de 30 a 60 minutos.' },
    { objetivo: 4, pregunta: '¿Qué síntoma precede a una fractura femoral atípica?', respuesta: 'Dolor en el muslo, la ingle o la cadera, días, semanas o meses antes, y sin golpe que lo explique.' },
  ],
  resumen: [
    'Calcio y vitamina D son la base; juntos reducen fractura de cadera y no vertebral, y las dosis grandes espaciadas no se aconsejan.',
    'Un bisfosfonato oral se toma en ayunas, con agua sola, erguido y sin nada más durante 30 minutos.',
    'Alendronato y zoledronato reducen los tres tipos de fractura; del ibandronato solo está demostrada la vertebral.',
    'La hipocalcemia y el filtrado glomerular bajo se revisan antes de empezar, y el zoledronato se contraindica con 35 mililitros por minuto o menos.',
    'Dolor de muslo sin golpe en alguien con años de tratamiento se estudia con una imagen del fémur.',
  ],
  referencias: [nogg25, francioni25, lamy25, hamahashi20, watanabe21],
  keywords: ['calcio', 'vitamina D', 'bisfosfonatos', 'alendronato', 'risedronato', 'zoledronato', 'osteonecrosis de los maxilares', 'fractura femoral atípica'],
};
