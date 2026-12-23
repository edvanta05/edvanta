/**
 * Alcibíades, Serafina y el hospital de Apartadó son ficticios, armados para estudiar. También el ejemplo resuelto,
 * la práctica y el caso corto.
 *
 * Fuentes abiertas el 23-dic-2026. Leídos completos: Kumar 2025, Lamy 2025 y los informes de caso citados. Leída
 *   por secciones la guía británica NOGG de 2024, publicada en 2025: de allí salen pautas, duraciones máximas,
 *   contraindicaciones y la comprobación de calcio antes de cada dosis. Solo resumen: Saag 2017, que no está en
 *   PMC, y Cheng 2025. De esos dos se afirma únicamente lo que su resumen dice con todas sus letras.
 *
 * Decisiones:
 *   El riesgo cardiovascular del romosozumab se cuenta con las dos caras: las cifras del ensayo ARCH y el
 *     metaanálisis en red de 2025, cada una con su nombre, como pide el encargo.
 *   El rebote al suspender denosumab se nombra aquí y se desarrolla entero en la clase siguiente.
 *   La imagen de osteonecrosis de los maxilares viene de un caso atribuido a otro medicamento. El pie describe
 *     solo lo que se ve en la radiografía.
 */
import { nogg25, kumar25, lamy25, francioni25, sakkas21, saag17, cheng25, kashii20 } from './fuentes.mjs';

export default {
  titulo: 'Denosumab, teriparatida y romosozumab',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Hoy entran los tres inyectables del hueso. Dos de ellos tienen fecha de caducidad en el tratamiento, y el tercero tiene una fecha que no se puede pasar.' },
  objetivo: 'El objetivo de esta clase es que distingas denosumab, teriparatida y romosozumab por su pauta, su duración y lo que hay que comprobar antes de cada aplicación.',
  gancho: {
    titulo: 'La cita que se corrió tres semanas',
    texto: 'Alcibíades tiene 74 años y vive en Apartadó. Trabajó treinta años en una finca bananera y todavía camina rápido. Lleva dos años con denosumab, una inyección cada seis meses, y nunca ha fallado. Esta vez la cita le quedó un jueves de puente y la corrió. Luego hubo paro en la vía y la corrió otra vez. Cuando llega al servicio farmacéutico, Serafina mira la fecha de la última aplicación y hace la cuenta: han pasado seis meses y tres semanas. Alcibíades no entiende el gesto. «Son tres semanitas», dice. Para casi cualquier otro medicamento del hueso, tendría razón. Para este, no.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/estudio-en-linea.webp', ancho: 1440, alto: 811,
      alt: 'Una profesional de la salud con uniforme azul escribe en un cuaderno, rodeada de libros, marcadores, una tableta y un modelo molecular.',
      pie: 'Tres inyectables, tres lógicas distintas. Conviene estudiarlos juntos justamente para no confundirlos.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/qt-largo-por-hipocalcemia-y-su-correccion.webp', ancho: 710, alto: 617,
      credito: { fuente: 'Francioni A, Simone V, Laschi E, et al. Front Pediatr. 2025;13:1627190, figura 1', url: 'https://doi.org/10.3389/fped.2025.1627190', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos trazados de electrocardiograma uno encima del otro. En el de arriba el intervalo entre latidos aparece más largo; en el de abajo, tras el tratamiento, se ve más corto.',
      pie: 'El mismo paciente antes y después de recibir gluconato de calcio. Arriba, un QT corregido de 470 milisegundos; abajo, de 430. El calcio bajo no es un número de laboratorio: se ve en el electrocardiograma.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/osteonecrosis-de-los-maxilares-en-panoramica.webp', ancho: 778, alto: 426,
      credito: { fuente: 'Sakkas A, Heil S, Kargus S, et al. GMS Interdiscip Plast Reconstr Surg DGPW. 2021;10:Doc03, figura 2', url: 'https://doi.org/10.3205/iprs000153', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Radiografía panorámica de los dientes y los maxilares. Unas flechas señalan zonas del hueso donde hubo extracciones y el alvéolo sigue abierto, con bordes irregulares.',
      pie: 'Radiografía panorámica de un caso de osteonecrosis de los maxilares. Las flechas marcan alvéolos de extracciones que no se cerraron, con el hueso alrededor irregular. Por eso la boca se revisa antes y no después.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/cinco-vertebras-nuevas-en-cuatro-meses.webp', ancho: 660, alto: 471,
      credito: { fuente: 'Kashii M, Ebina K, Kitaguchi K, et al. Bone Rep. 2020;13:100288, figura 2', url: 'https://doi.org/10.1016/j.bonr.2020.100288', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Tres radiografías laterales de la columna de la misma persona, tomadas en momentos distintos. En las dos últimas varios cuerpos vertebrales aparecen aplastados en forma de cuña.',
      pie: 'La misma columna antes de empezar romosozumab, a los dos meses y a los cuatro. Entre una imagen y otra aparecieron cinco vértebras aplastadas, después de haber suspendido denosumab. El medicamento nuevo no alcanzó a frenarlo.',
    },
  ],
  activacion: [
    {
      pregunta: 'Si un dique contiene un río y se retira sin construir otro aguas abajo, ¿qué pasa con el agua acumulada?',
      respuesta: 'Sale toda de golpe. Guarda la imagen: explica por qué una inyección atrasada no es lo mismo en todos los medicamentos.',
    },
  ],
  objetivos: [
    'Describir la pauta y los resultados del denosumab.',
    'Enumerar las comprobaciones previas a cada dosis de denosumab.',
    'Diferenciar teriparatida, abaloparatida y romosozumab por pauta y duración.',
    'Explicar la discusión sobre el riesgo cardiovascular del romosozumab.',
  ],
  conceptos: [
    { icono: 'Syringe', termino: 'Denosumab', definicion: 'Anticuerpo contra RANKL, 60 miligramos bajo la piel cada 6 meses [1].' },
    { icono: 'Layers', termino: 'Teriparatida', definicion: 'Fragmento de hormona paratiroidea que estimula la formación de hueso [1].' },
    { icono: 'Shuffle', termino: 'Romosozumab', definicion: 'Anticuerpo contra la esclerostina. Sube la formación y baja la resorción [1].' },
    { icono: 'Repeat', termino: 'Rebote', definicion: 'Salida brusca del recambio óseo cuando se levanta el bloqueo de RANKL [2].' },
    { icono: 'CalendarClock', termino: 'Ventana de dosis', definicion: 'El margen alrededor de los 6 meses dentro del cual debe ponerse la inyección [1].' },
  ],
  mapa: {
    centro: 'Los tres inyectables del hueso',
    ramas: [
      { titulo: 'Denosumab', icono: 'Syringe', nodos: ['Cada 6 meses', 'Calcio antes de cada dosis', 'No se deja caer sin plan'] },
      { titulo: 'Teriparatida', icono: 'Layers', nodos: ['Diaria', 'Máximo 24 meses', 'Calcio alto contraindica'] },
      { titulo: 'Romosozumab', icono: 'Shuffle', nodos: ['Mensual', 'Máximo 12 meses', 'Infarto o ictus previos contraindican'] },
      { titulo: 'Antes de aplicar', icono: 'ClipboardCheck', nodos: ['Calcio', 'Riñón', 'Boca y dientes'] },
    ],
  },
  secciones: [
    {
      titulo: 'Dos inyecciones al año',
      parrafos: [
        'El denosumab se aplica bajo la piel, **60 miligramos cada 6 meses** [1]. Esa comodidad explica buena parte de su popularidad.',
        'Lo que consigue está bien medido. Reduce los tres tipos de fractura, la vertebral, la no vertebral y la de cadera, y mantiene su efecto hasta los 10 años [1].',
        'Los números del ensayo que lo registró ayudan a dimensionarlo. A los 3 años, la densidad mineral ósea subió cerca de **9 %** en la columna lumbar y **6 %** en la cadera total. Las fracturas vertebrales bajaron un 68 %, las de cadera un 40 % y las no vertebrales un 20 % [2].',
        'Serafina le cuenta a Alcibíades otro dato que le gusta usar en el mostrador. Por cada fractura femoral atípica que ocurre con denosumab se estima que se evitan **281 fracturas clínicas**, y por cada osteonecrosis de los maxilares, 40 [2]. El balance es claramente favorable.',
        'Hay un matiz que la guía británica deja escrito y conviene no pasar por alto. Antes de empezar denosumab en una mujer posmenopáusica joven o en un varón hay que pensárselo mucho [1]. El motivo no es la eficacia. Es lo que pasa cuando el tratamiento se detiene, y eso lo vamos a ver en detalle.',
        'Por ahora, basta con una idea. Este no es un medicamento que se empieza a ver qué tal. Es un medicamento que se empieza sabiendo cómo se va a terminar.',
      ],
    },
    {
      titulo: 'El calcio, antes de cada dosis',
      parrafos: [
        'El denosumab está contraindicado con hipocalcemia y con hipersensibilidad, y no se recomienda en el embarazo ni en menores de 18 años [1].',
        'La comprobación que más se salta en la práctica es la del calcio. La ficha del producto pide **comprobar el calcio antes de cada dosis**, no solo antes de la primera [1]. Si el aclaramiento de creatinina está por debajo de 35 mililitros por minuto, se mide además a las dos semanas de la primera aplicación [1].',
        'Esa insistencia tiene una razón de peso. En personas en diálisis, una serie comparó denosumab con bisfosfonato oral y encontró hipocalcemia en el **41 %** frente al **2 %** [3]. En enero de 2024, la agencia estadounidense añadió al producto una advertencia en recuadro por hipocalcemia grave en enfermedad renal avanzada [3].',
        'Y el calcio bajo no es un número de papel. Alarga el intervalo QT, como se ve en el electrocardiograma de esta clase, donde pasó de 470 a 430 milisegundos al corregirlo [4]. En su forma grave produce espasmos musculares, convulsiones y arritmia.',
        'Por eso, cuando llega una orden de denosumab, la pregunta de Serafina no es si hay nevera. Es si hay un calcio reciente y si la persona está tomando vitamina D.',
        'Los demás efectos frecuentes son más llevaderos: celulitis, eccema y flatulencia aparecen en la lista del producto [1]. Se mencionan porque explican consultas, no porque obliguen a suspender.',
      ],
    },
    {
      titulo: 'La boca y el calendario',
      parrafos: [
        'Dos cosas se preparan antes y no durante: la boca y las fechas.',
        'La **osteonecrosis de los maxilares** es rara, pero cuando aparece es un problema largo. En la radiografía panorámica de esta clase se ven alvéolos de extracción que no cerraron, con el hueso irregular alrededor [5]. Lo que se recomienda con fuerza es higiene oral, revisiones dentales de rutina y avisar ante un diente que se mueve, dolor o hinchazón [1].',
        'Con denosumab hay un dato concreto sobre procedimientos dentales. Una serie encontró que el riesgo tras una extracción es **7,7 veces mayor** que con un bisfosfonato oral [3]. En esa misma serie, los 76 pacientes a los que se les hizo la extracción entre el sexto y el séptimo mes desde la última dosis no desarrollaron osteonecrosis [3]. La ventana existe y se puede planear.',
        'Ahora, el calendario, que es lo que trajo a Alcibíades. Las inyecciones van cada 6 meses, con un margen de más o menos dos semanas [3]. Y el efecto del denosumab se va atenuando al final del intervalo: el marcador de resorción cae 72 % tras la primera dosis y solo 47 % tras la octava [3].',
        'El dato que convence es el siguiente. Un retraso en la inyección se asocia a un riesgo de fractura vertebral **cuatro veces mayor** [3]. Y la misma fuente añade una regla práctica: si el tratamiento lleva más de 3 años, no conviene pasar de los 6 meses [3].',
        'Serafina no regaña a Alcibíades. Le explica el dique y el río, llama al consultorio y consigue que lo atiendan esa misma tarde. Después le anota las fechas del próximo año en el reverso del carné, con dos semanas de margen marcadas a lápiz.',
      ],
    },
    {
      titulo: 'Teriparatida: construir en lugar de frenar',
      parrafos: [
        'La teriparatida cambia de bando. No frena a la cuadrilla que excava: empuja a la que rellena.',
        'Se aplica bajo la piel, **20 microgramos al día**, durante un **máximo de 24 meses** [1]. Está aprobada en mujeres posmenopáusicas, en varones y en osteoporosis por glucocorticoides [1]. Hay biosimilares disponibles [1].',
        'Sus resultados en columna son superiores a los del alendronato, y un metaanálisis encontró también menos fracturas de cadera, con una razón de probabilidades de **0,44** y un intervalo de 0,22 a 0,87 [1].',
        'Las contraindicaciones piden atención porque son varias y distintas de las de los demás. Hipercalcemia, insuficiencia renal grave, enfermedad maligna del hueso, radioterapia previa sobre el esqueleto, embarazo y lactancia, y otras enfermedades metabólicas del hueso [1]. Además, la hormona paratiroidea debe ser normal antes de empezar [1].',
        'Los efectos que más se consultan son cefalea, náusea, mareo, hipotensión al ponerse de pie y dolor en la pierna. También puede haber elevaciones leves y pasajeras del calcio [1].',
        'Su prima, la **abaloparatida**, se aplica igual de diario, 80 microgramos, con un máximo de **18 meses** [1]. Frente a la teriparatida, resultó superior para las fracturas no vertebrales, con una razón de 0,87 y un intervalo de 0,80 a 0,95 [1]. Antes de empezarla se evalúan la presión arterial, el estado del corazón y un electrocardiograma [1].',
      ],
    },
    {
      titulo: 'Romosozumab: dos efectos y una discusión abierta',
      parrafos: [
        'El romosozumab se aplica una vez al mes: **210 miligramos** repartidos en dos inyecciones de 105 [1]. El tratamiento dura **12 meses como máximo** y está reservado a mujeres posmenopáusicas con osteoporosis grave y riesgo muy alto [1].',
        'Tiene una contraindicación que hay que saber de memoria: **antecedente de infarto de miocardio o de ictus** [1]. Produce además hipocalcemia pasajera, así que el calcio se corrige antes de empezar [1].',
        'Esa contraindicación viene de un ensayo concreto. En ARCH, que comparó romosozumab con alendronato en mujeres con osteoporosis y una fractura previa, las fracturas vertebrales nuevas a los 24 meses fueron **6,2 %** frente a 11,9 %, y las de cadera, 2,0 % frente a 3,2 % [6]. Durante el primer año, los eventos cardiovasculares graves fueron **2,5 %** con romosozumab y 1,9 % con alendronato [6].',
        'Aquí las fuentes no coinciden, y vale la pena decirlo con nombre propio. Un metaanálisis en red publicado en 2025 en Drug Safety, con 25 ensayos y casi 25 000 participantes, no encontró diferencias significativas en mortalidad cardiovascular ni en eventos cardiovasculares mayores frente a placebo [7]. Sus autores concluyen que la preocupación parece menos relevante de lo sugerido, y piden datos de vida real [7]. La contraindicación de la ficha sigue vigente mientras tanto.',
        'Queda un punto que explica la imagen de esta clase. El romosozumab pierde fuerza cuando llega después de denosumab. A los 12 meses, la densidad lumbar subió **18,2 %** en mujeres no tratadas antes y solo **6,4 %** en quienes venían de denosumab; en el cuello femoral, 4,9 % frente a 0,7 % [3].',
        'El caso de la radiografía lo muestra sin estadística. Una persona suspendió denosumab, empezó romosozumab y aun así aparecieron cinco vértebras aplastadas en cuatro meses [8]. No sirve como relevo de rescate cuando el rebote ya arrancó.',
        'Esa es la puerta de la clase siguiente. Un caso que junta dos cosas que se dan la mano más de lo que parece: los corticoides que debilitan el hueso y un denosumab que se suspende sin plan.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 3, titulo: 'Antes de aplicar una dosis de denosumab',
      alt: 'Flujo de tres preguntas antes de aplicar denosumab: fecha de la dosis anterior, calcio reciente y estado de la boca.',
      preguntas: [
        {
          pregunta: '¿Cuánto hace de la dosis anterior?',
          respuestas: [
            { cuando: 'Entre 5 meses y medio y 6 y medio', hacer: 'Está dentro de la ventana. Sigue con el calcio.', sigue: true, tono: 'bien' },
            { cuando: 'Más de 6 meses y medio', hacer: 'Avisa al prescriptor hoy mismo y no dejes pasar más tiempo.', tono: 'alto' },
          ],
        },
        {
          pregunta: '¿Hay un calcio reciente?',
          respuestas: [
            { cuando: 'Sí, y está normal', hacer: 'Se puede aplicar. Confirma que toma vitamina D.', sigue: true, tono: 'bien' },
            { cuando: 'Está bajo o no se ha medido', hacer: 'Se corrige antes. La hipocalcemia es contraindicación.', tono: 'alto' },
            { cuando: 'Aclaramiento por debajo de 35 y es la primera dosis', hacer: 'Programa además un control de calcio a las dos semanas.', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Hay algo pendiente en la boca?',
          respuestas: [
            { cuando: 'Nada pendiente, con revisión al día', hacer: 'Adelante, y recuerda avisar ante dolor o un diente que se mueva.', tono: 'bien' },
            { cuando: 'Hay una extracción programada', hacer: 'El momento se planea con el odontólogo y con quien prescribe.', tono: 'alerta' },
          ],
        },
      ],
      nota: 'La ventana de más o menos dos semanas y el control de calcio antes de cada dosis son lo que más se olvida.',
      fuente: 'Guía NOGG del Reino Unido, 2024 [1]; Lamy et al., 2025 [3].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Los tres inyectables, lado a lado',
      alt: 'Tabla con pauta, duración máxima y comprobación principal de denosumab, teriparatida, abaloparatida y romosozumab.',
      columnas: ['Medicamento', 'Pauta', 'Duración', 'Lo que se comprueba antes'],
      filas: [
        ['Denosumab 60 mg', 'Cada 6 meses, bajo la piel', 'Sin tope definido, hasta 10 años de datos', 'Calcio antes de cada dosis y estado de la boca'],
        ['Teriparatida 20 mcg', 'Diaria, bajo la piel', 'Máximo 24 meses', 'Calcio normal y hormona paratiroidea normal'],
        ['Abaloparatida 80 mcg', 'Diaria, bajo la piel', 'Máximo 18 meses', 'Presión arterial, corazón y electrocardiograma'],
        ['Romosozumab 210 mg', 'Mensual, en dos inyecciones', 'Máximo 12 meses', 'Que no haya infarto ni ictus previos; calcio corregido'],
      ],
      nota: 'El denosumab no tiene tope de duración, pero sí una condición: planear desde el inicio cómo se va a suspender.',
      fuente: 'Guía NOGG del Reino Unido, 2024 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'ARCH a los 24 meses',
      alt: 'Gráfico de barras con el porcentaje de participantes con fractura vertebral nueva y con fractura de cadera a los 24 meses, en el grupo que empezó con romosozumab y en el que empezó con alendronato.',
      eje: 'Participantes con fractura a los 24 meses, en porcentaje',
      barras: [
        { etiqueta: 'Vertebral: empezó con romosozumab', valor: 6.2, rotulo: '6,2 %', tono: 'bien' },
        { etiqueta: 'Vertebral: empezó con alendronato', valor: 11.9, rotulo: '11,9 %', tono: 'alerta' },
        { etiqueta: 'Cadera: empezó con romosozumab', valor: 2.0, rotulo: '2,0 %', tono: 'bien' },
        { etiqueta: 'Cadera: empezó con alendronato', valor: 3.2, rotulo: '3,2 %', tono: 'alerta' },
      ],
      fuente: 'Saag et al., 2017 [6].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'Tres semanas sí importan',
      texto: 'Un retraso en la inyección de denosumab se asocia a un riesgo de fractura vertebral cuatro veces mayor. La cita se reprograma el mismo día.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'dato', dato: '12 meses', titulo: 'El tope del romosozumab',
      texto: 'Doce meses y se acaba. Igual que la teriparatida a los 24 y la abaloparatida a los 18, siempre hay que pensar qué viene después.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Llega una orden de denosumab para una persona en diálisis. El último calcio es de hace cuatro meses y estaba en el límite bajo. ¿Qué haces?',
      opciones: [
        { texto: 'La aplico y pido el calcio en el control del mes siguiente', correcta: false, retro: 'El calcio se comprueba antes de cada dosis, no después [1].' },
        { texto: 'Pido calcio actual antes de aplicar y aviso del riesgo en enfermedad renal', correcta: true, retro: 'Correcto. En diálisis la hipocalcemia es mucho más frecuente, y hay advertencia en recuadro [3].' },
        { texto: 'La aplico a media dosis, que en el riñón se ajusta por filtrado', correcta: false, retro: 'El denosumab no se ajusta por filtrado, y partir la dosis no es una opción.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una mujer lleva 24 meses con teriparatida y pregunta si puede seguir un año más porque le fue muy bien.',
      opciones: [
        { texto: 'Sí, mientras tolere bien el medicamento y el calcio siga normal', correcta: false, retro: 'El tope de 24 meses no depende de la tolerancia: es el máximo autorizado [1].' },
        { texto: 'No: 24 meses es el máximo, y ahora se decide qué tratamiento sigue', correcta: true, retro: 'Eso es. Tras un anabólico siempre hay que planear lo que viene detrás [1].' },
        { texto: 'Sí, si se cambia a la dosis de 40 microgramos para el segundo ciclo', correcta: false, retro: 'Esa dosis no corresponde a la pauta aprobada, y no amplía el tope.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Alguien te dice que el romosozumab «está prohibido por el corazón». ¿Cómo lo matizas?',
      opciones: [
        { texto: 'Tiene razón: el metaanálisis de 2025 confirmó el exceso de eventos cardiovasculares', correcta: false, retro: 'Ese metaanálisis no encontró diferencias significativas frente a placebo [7].' },
        { texto: 'Está contraindicado tras infarto o ictus, aunque un metaanálisis de 2025 no halló exceso', correcta: true, retro: 'Correcto. La ficha mantiene la contraindicación y la discusión sigue abierta [1,7].' },
        { texto: 'No hay ninguna restricción cardiovascular en ninguna fuente actual', correcta: false, retro: 'La guía británica contraindica su uso tras infarto o ictus [1].' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 2, titulo: 'El riñón, de cerca',
      texto: 'La hipocalcemia por denosumab pesa sobre todo en enfermedad renal avanzada. Repasa ese terreno.',
      boton: 'Abrir el caso clínico', ruta: '/casos-clinicos/enfermedad-renal-cronica',
    },
    {
      titulo: 'Notificar lo raro y lo grave',
      texto: 'Osteonecrosis, fractura atípica, hipocalcemia grave. Mide cómo tienes la farmacovigilancia.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacovigilancia',
    },
  ],
  ejemploResuelto: {
    titulo: 'Cuatro órdenes, cuatro comprobaciones',
    enunciado: 'En una mañana llegan cuatro órdenes. A: denosumab para alguien con calcio de hace una semana, normal. B: teriparatida para un hombre con cáncer de próstata y metástasis óseas. C: romosozumab para una mujer de 71 años con infarto hace dos años. D: abaloparatida para una mujer sin estudios cardiológicos.',
    pasos: [
      { titulo: 'Resuelve A', accion: 'Se puede aplicar, y se confirma que toma vitamina D.', porque: 'El calcio reciente y normal es la comprobación clave antes de cada dosis.' },
      { titulo: 'Resuelve B', accion: 'La enfermedad maligna del hueso contraindica la teriparatida. Se devuelve al prescriptor.', porque: 'Es una de sus contraindicaciones explícitas.' },
      { titulo: 'Resuelve C', accion: 'El antecedente de infarto contraindica el romosozumab.', porque: 'La ficha lo contraindica tras infarto o ictus, pese a la discusión abierta.' },
      { titulo: 'Resuelve D', accion: 'Faltan presión arterial, valoración del corazón y electrocardiograma antes de empezar.', porque: 'Esa evaluación previa es parte de la pauta de abaloparatida.' },
      { titulo: 'Cierra la mañana', accion: 'Una se aplica, tres vuelven a consulta con la objeción por escrito.', porque: 'Detectar la contraindicación es trabajo del servicio farmacéutico; cambiar el tratamiento, no.' },
    ],
    conclusion: 'Tres de las cuatro comprobaciones de esta clase se hacen antes de abrir la caja, no después.',
  },
  practica: {
    titulo: 'La agenda de Serafina', objetivo: [1, 2, 3],
    enunciado: 'Serafina organiza el seguimiento de tres personas. Primera: lleva 4 años con denosumab y le programaron una extracción de dos molares. Segunda: termina sus 12 meses de romosozumab en marzo y nadie ha hablado de lo que sigue. Tercera: empieza denosumab la próxima semana y tiene un aclaramiento de creatinina de 28 mililitros por minuto.',
    preguntas: [
      '¿Qué hay que coordinar en la primera, y con quién?',
      '¿Qué pregunta hay que hacer antes de marzo en la segunda?',
      '¿Qué control adicional necesita la tercera, y cuándo?',
    ],
    pistas: [
      'Hay una ventana descrita para los procedimientos dentales con denosumab.',
      'Los anabólicos tienen tope; lo que viene después se decide antes de que llegue.',
    ],
    solucion: [
      'Hay que hablar con el odontólogo y con quien prescribe para ubicar la extracción en el momento acordado. En una serie, las extracciones hechas entre el sexto y el séptimo mes desde la última dosis no produjeron osteonecrosis [3].',
      'Qué tratamiento sigue al terminar los 12 meses. El romosozumab tiene tope y lo ganado necesita un relevo planeado [1].',
      'Además del calcio previo, un control de calcio a las dos semanas de la primera dosis, porque el aclaramiento está por debajo de 35 mililitros por minuto [1].',
    ],
  },
  caso: {
    titulo: 'El relevo que llegó tarde', objetivo: [4, 1],
    contexto: 'Una mujer de 68 años suspendió denosumab hace cinco meses por una mudanza. Empezó romosozumab hace ocho semanas. Consulta por dolor de espalda intenso que apareció al levantar una maleta, y en la radiografía hay dos vértebras aplastadas.',
    pregunta: '¿Qué explica mejor lo que ocurrió?',
    opciones: [
      { texto: 'El romosozumab le provocó las fracturas por su efecto sobre el hueso', correcta: false, retro: 'El romosozumab aumenta la formación de hueso. No produce fracturas vertebrales.' },
      { texto: 'El bloqueo de RANKL se levantó y el romosozumab no alcanzó a contenerlo', correcta: true, retro: 'Correcto. Es el patrón descrito: tras denosumab, el romosozumab rinde mucho menos [3,8].' },
      { texto: 'Las fracturas son antiguas y solo ahora se hicieron visibles en la placa', correcta: false, retro: 'El dolor de inicio brusco y el contexto apuntan a fracturas recientes.' },
    ],
  },
  errores: [
    { error: 'Aplicar denosumab sin un calcio reciente.', correccion: 'La ficha pide comprobarlo antes de cada dosis, y a las dos semanas de la primera si el aclaramiento está por debajo de 35 [1].' },
    { error: 'Tratar un retraso de dos o tres semanas como algo sin importancia.', correccion: 'El retraso se asocia a un riesgo de fractura vertebral cuatro veces mayor [3]. Se reprograma el mismo día.' },
    { error: 'Prolongar teriparatida o romosozumab más allá de su tope.', correccion: 'Son 24 y 12 meses. Lo que importa es tener decidido el relevo antes de llegar al final [1].' },
    { error: 'Usar romosozumab como rescate cuando el rebote ya empezó.', correccion: 'Tras denosumab su efecto cae mucho, y hay casos con fracturas pese al cambio [3,8].' },
    { error: 'Dar por cerrada la discusión cardiovascular del romosozumab.', correccion: 'La ficha lo contraindica tras infarto o ictus; un metaanálisis de 2025 no halló exceso frente a placebo [1,7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuál es la pauta del denosumab y qué fracturas reduce?', respuesta: '60 miligramos bajo la piel cada 6 meses. Reduce fractura vertebral, no vertebral y de cadera.' },
    { objetivo: 2, pregunta: '¿Qué se comprueba antes de cada dosis de denosumab?', respuesta: 'El calcio. Y si el aclaramiento está por debajo de 35, se repite a las dos semanas de la primera dosis.' },
    { objetivo: 2, pregunta: '¿Qué margen tiene la cita de denosumab?', respuesta: 'Cada 6 meses, con más o menos dos semanas. Un retraso multiplica por cuatro el riesgo de fractura vertebral.' },
    { objetivo: 3, pregunta: 'Di la duración máxima de teriparatida, abaloparatida y romosozumab.', respuesta: '24 meses, 18 meses y 12 meses.' },
    { objetivo: 4, pregunta: '¿Qué antecedente contraindica el romosozumab?', respuesta: 'Haber tenido un infarto de miocardio o un ictus.' },
  ],
  resumen: [
    'El denosumab se pone cada 6 meses y reduce los tres tipos de fractura, pero exige calcio comprobado antes de cada dosis.',
    'Un retraso en esa inyección se asocia a un riesgo de fractura vertebral cuatro veces mayor.',
    'La teriparatida construye hueso, dura un máximo de 24 meses y pide hormona paratiroidea normal al empezar.',
    'El romosozumab dura un máximo de 12 meses y está contraindicado tras infarto o ictus, aunque un metaanálisis de 2025 no halló exceso de eventos.',
    'Después de denosumab, el romosozumab rinde mucho menos y no sirve para contener un rebote ya iniciado.',
  ],
  referencias: [nogg25, kumar25, lamy25, francioni25, sakkas21, saag17, cheng25, kashii20],
  keywords: ['denosumab', 'teriparatida', 'abaloparatida', 'romosozumab', 'RANKL', 'esclerostina', 'hipocalcemia', 'osteonecrosis de los maxilares'],
};
