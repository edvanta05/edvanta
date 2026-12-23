/**
 * Cleotilde, Hilario y el taller de Tuluá son ficticios, armados para estudiar. Las cifras que se citan sí son de
 * las fuentes abiertas.
 *
 * Fuentes abiertas el 23-dic-2026. Leídos completos: Kumar 2025, Lamy 2025 y los dos informes de caso de las
 *   imágenes. Leída por secciones la guía británica NOGG de 2024, publicada en 2025, incluido su apartado de
 *   osteoporosis por glucocorticoides. Solo resumen: la guía del American College of Rheumatology de 2022 y la
 *   guía latinoamericana de la IOF de 2022, ninguna de las dos disponible en PMC. De ellas se afirma únicamente
 *   lo que su resumen dice con todas sus letras.
 *
 * Decisiones:
 *   Los umbrales de las dos guías no coinciden y se cuentan los dos con su nombre, como pide el encargo.
 *   Lo mismo con el riesgo de fractura vertebral de rebote: Kumar lo sitúa hasta en el 10 % y Lamy lo estima
 *     cercano al 20 %. Se dan las dos cifras.
 *   De la guía latinoamericana solo se dice lo que su resumen afirma: que existe, a quién va dirigida, en qué
 *     periodo de literatura se basó y cuántas recomendaciones emitió. No se le atribuye ningún umbral.
 */
import { nogg25, acr22, iof22, kumar25, drejer23, lamy25, dupont22 } from './fuentes.mjs';

export default {
  titulo: 'Caso: osteoporosis inducida por glucocorticoides y discontinuación de denosumab',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Hoy no hay una lista de medicamentos: hay una historia con dos fallas encadenadas. Las dos se pudieron evitar y las dos son frecuentes.' },
  objetivo: 'El objetivo de esta clase es que sepas cuándo se empieza protección ósea junto a un corticoide, qué pasa cuando se suspende el denosumab sin plan y qué se hace cuando el rebote ya ocurrió.',
  gancho: {
    titulo: 'Una tabla de cedro y dos vértebras',
    texto: 'Cleotilde tiene 61 años y es ebanista en Tuluá. Hace muebles por encargo desde los veinte y conoce el peso de cada madera con solo mirarla. El martes levantó una tabla de cedro que ha levantado mil veces y sintió una punzada en la espalda que la dobló. Llegó al servicio de urgencias caminando despacio. En la radiografía hay dos vértebras dorsales aplastadas. Hilario, el químico farmacéutico del hospital, revisa su historia y encuentra dos cosas en el mismo renglón. Lleva tres años y medio con prednisolona por una artritis reumatoide. Y lleva ocho meses sin su inyección de denosumab.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Una profesional con bata blanca muestra un pastillero semanal a un grupo de personas mayores sentadas en círculo.',
      pie: 'La mayoría de las historias de esta clase se resuelven antes, en una conversación. El problema es que esa conversación muchas veces no se tiene.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/ocho-vertebras-rotas-tras-retrasar-la-inyeccion.webp', ancho: 725, alto: 417,
      credito: { fuente: 'Drejer LA, El-Masri BM, Ejersted C, et al. Bone Rep. 2023;19:101703, figura 1', url: 'https://doi.org/10.1016/j.bonr.2023.101703', licencia: 'CC BY 4.0', cambios: 'Recorte: fila inferior de la figura original.' },
      alt: 'Dos resonancias de la columna de la misma mujer, de perfil. En la segunda, varias vértebras aparecen aplastadas y señaladas con marcas.',
      pie: 'La columna de una mujer de 64 años. A la izquierda, tras la quinta inyección de denosumab. A la derecha, cuando la undécima se retrasó cuatro meses: múltiples vértebras aplastadas, marcadas una a una.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/columna-en-tres-momentos-tras-suspender-denosumab.webp', ancho: 758, alto: 430,
      credito: { fuente: 'Dupont J, Appermans W, Dejaeger M, et al. Bone Rep. 2022;16:101582, figura 1', url: 'https://doi.org/10.1016/j.bonr.2022.101582', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Tres resonancias de la columna lumbar de la misma persona, tomadas con años de diferencia. Unas flechas azules señalan vértebras con señal brillante, propia de fracturas recientes.',
      pie: 'La misma columna en 2014, en 2019 y en 2021. Las flechas azules marcan el edema de fracturas recientes: una vértebra en la primera imagen y tres en la última, después de suspender el tratamiento.',
    },
  ],
  activacion: [
    {
      pregunta: 'Si llevas tres años sosteniendo un portón con una viga y un día retiras la viga sin poner otra, ¿cuándo se nota?',
      respuesta: 'No el mismo día. Un poco después, y de golpe. Esa demora es la parte más engañosa de la historia de hoy.',
    },
  ],
  objetivos: [
    'Identificar cuándo se empieza protección ósea junto con un glucocorticoide.',
    'Contrastar los umbrales de la guía británica y los del colegio estadounidense de reumatología.',
    'Explicar el rebote tras suspender denosumab y reconocer sus factores de riesgo.',
    'Describir el plan de salida del denosumab y qué no hacer si el rebote ya ocurrió.',
  ],
  conceptos: [
    { icono: 'ShieldCheck', termino: 'Protección ósea', definicion: 'Tratamiento que se inicia junto al corticoide en quien cumple criterios, sin esperar densitometría [1].' },
    { icono: 'Gauge', termino: 'Umbral de intervención', definicion: 'El punto de riesgo calculado a partir del cual se trata. Cada guía fija el suyo [1,2].' },
    { icono: 'Scale', termino: 'Ajuste por dosis', definicion: 'La corrección del riesgo calculado según cuánta prednisolona diaria recibe la persona [1].' },
    { icono: 'Repeat', termino: 'Fractura de rebote', definicion: 'Fractura vertebral que aparece tras suspender denosumab, con frecuencia en varias vértebras [1].' },
    { icono: 'Route', termino: 'Plan de salida', definicion: 'El tratamiento que se pone detrás del denosumab para sostener lo ganado [1].' },
  ],
  mapa: {
    centro: 'Dos fallas encadenadas',
    ramas: [
      { titulo: 'El corticoide', icono: 'Pill', nodos: ['Protección desde el día uno', 'Ajustar el riesgo por dosis', 'Dos guías, dos umbrales'] },
      { titulo: 'El denosumab', icono: 'Syringe', nodos: ['Sostiene mientras se pone', 'Al parar, el recambio se dispara', 'Hace falta un relevo'] },
      { titulo: 'Si ya ocurrió', icono: 'AlertTriangle', nodos: ['Nada de vertebroplastia', 'Nada de anabólicos', 'Reanudar y sostener'] },
      { titulo: 'Si se puede evitar', icono: 'ClipboardCheck', nodos: ['Bisfosfonato detrás', 'Tiempos cortos', 'Seguimiento con marcador'] },
    ],
  },
  secciones: [
    {
      titulo: 'La historia completa, en orden',
      parrafos: [
        'Hilario reconstruye el caso con las fechas a la vista, porque en esta historia las fechas son el diagnóstico.',
        'Hace tres años y medio, Cleotilde tuvo un brote de artritis reumatoide y empezó prednisolona, 10 miligramos al día. La dosis bajó y volvió a subir varias veces, pero nunca llegó a cero. Nadie le indicó nada para el hueso en ese momento.',
        'Seis meses después, un médico pidió una densitometría. Salió con osteoporosis. Le empezaron denosumab, sin un bisfosfonato antes ni después.',
        'Cleotilde recibió seis inyecciones puntuales, una cada seis meses, durante tres años. Luego cambió de ciudad por un contrato grande de muebles, se le venció la autorización y la séptima no se puso. Han pasado ocho meses desde la última.',
        'Y el martes levantó la tabla de cedro.',
        'Hilario no tiene que adivinar nada. Tiene dos preguntas sobre la mesa, y cada una tiene respuesta en una guía. ¿Debió Cleotilde recibir protección ósea desde el primer día del corticoide [1]? ¿Y qué debió ponerse cuando el denosumab se detuvo?',
      ],
    },
    {
      titulo: 'La primera falla: protección que nunca empezó',
      parrafos: [
        'La guía británica de 2024 es explícita en algo que sorprende a mucha gente. En quien cumple criterios, la protección ósea se empieza **al mismo tiempo** que el glucocorticoide, sin esperar la densitometría [1].',
        'Los criterios son cuatro. Cualquier persona con una fractura por fragilidad previa. Las mujeres de 70 años o más. Las mujeres posmenopáusicas y los varones de 50 años o más que reciban dosis altas, definidas como **7,5 miligramos diarios de prednisolona o más durante 3 meses**. Y quienes superen el umbral de intervención calculado [1].',
        'Cleotilde tenía 58 años cuando empezó, era posmenopáusica y recibía 10 miligramos diarios. Entraba en el tercer criterio desde el primer trimestre. La densitometría a los seis meses no fue un acierto tardío: fue una confirmación de algo que ya estaba decidido.',
        'Hay otra pieza que casi nunca se aplica bien. El riesgo calculado se corrige según la dosis diaria. Con menos de 2,5 miligramos de prednisolona, el riesgo de fractura de cadera baja un 35 % y el de fractura mayor un 20 %. Entre 2,5 y 7,5 no se corrige. Con 7,5 o más, sube un 20 % y un 15 % [1]. Por encima de 20 miligramos diarios hace falta una corrección al alza mayor [1].',
        'Aquí las guías no dicen lo mismo, y conviene saberlo. La guía del American College of Rheumatology de 2022 pone el disparador mucho antes. Se aplica a quien vaya a recibir más de 3 meses de glucocorticoide a **2,5 miligramos diarios o más** [2]. Recomienda además evaluar el riesgo lo antes posible tras iniciarlo, con densitometría, valoración de fractura vertebral o radiografía de columna, y cálculo del riesgo desde los 40 años [2].',
        'La diferencia no es de fondo, sino de dónde se pone la línea. La guía estadounidense evalúa a más gente; la británica trata sin esperar a partir de una dosis más alta. En América Latina existe además una guía de la IOF, publicada en 2022, dirigida sobre todo a médicos generales y de atención primaria, construida sobre la literatura de 2012 a 2021, con cincuenta recomendaciones votadas [3].',
        'Lo que sí comparten las tres es la conclusión práctica. Cuando alguien empieza un corticoide para meses, el hueso entra en la conversación ese mismo día.',
      ],
    },
    {
      titulo: 'La segunda falla: una inyección sin relevo',
      parrafos: [
        'Mientras el denosumab está puesto, el bloqueo de RANKL sostiene el hueso. Cuando se levanta, no vuelve la situación anterior: llega algo peor.',
        'El marcador de resorción supera el valor inicial a los 3 meses de la última dosis, alcanza su pico a los 6, cerca de un 70 % por encima del punto de partida, y tarda unos 24 meses en normalizarse [4]. La densidad ganada se pierde en unos 12 meses [4].',
        'Las fracturas llegan detrás. En un análisis del ensayo original, la tasa anual de fractura vertebral pasó de 1,2 % a 7,1 % tras suspender [4]. Y lo más característico no es el número, sino la forma: entre quienes se fracturaron tras dejar denosumab, el 61 % tuvo **varias vértebras a la vez**, frente al 39 % de quienes dejaron placebo [4].',
        'La imagen de esta clase lo enseña mejor que cualquier tabla. Una mujer de 64 años con la undécima inyección retrasada cuatro meses, y una columna con múltiples vértebras aplastadas señaladas una por una [5].',
        'Sobre cuánto riesgo hay exactamente, las fuentes no coinciden y vale la pena decirlo. Una revisión de 2025 en el Journal of Bone and Mineral Research sitúa el límite superior en torno al **10 %** cuando no se pone un bisfosfonato detrás [4]. Otra revisión del mismo año, en Aging Clinical and Experimental Research, lo estima probablemente cercano al **20 %** en mujeres posmenopáusicas [6]. Las dos coinciden en que es un riesgo alto y evitable.',
        'Los factores que lo agravan explican por qué Cleotilde estaba en el peor grupo. Llevar más de dos o tres años de tratamiento, no haber recibido un bisfosfonato antes, tener la densidad basal baja y llevar mucho tiempo fuera de tratamiento [4]. También pesan la enfermedad renal con filtrado por debajo de 60 y el antecedente de fractura de cadera en los padres, que duplican el riesgo cada uno [4].',
        'Un detalle de cronología cierra el cuadro. Las fracturas de rebote pueden aparecer a los 8 o 9 meses de la última dosis [4], y con tratamientos largos incluso antes, a los 5 [6]. Cleotilde está exactamente en esa ventana.',
      ],
    },
    {
      titulo: 'Qué se hace cuando ya ocurrió',
      parrafos: [
        'Hilario entra a la junta con tres cosas anotadas, y todas son cosas que **no** se hacen.',
        'La primera: no se hace vertebroplastia. En las fracturas vertebrales de rebote está contraindicada [6].',
        'La segunda: no se empieza teriparatida ni romosozumab en ese momento. Los dos están contraindicados en esta situación [6]. Pasar de denosumab a teriparatida exagera aún más el recambio y produce una pérdida rápida, sobre todo de hueso cortical [4].',
        'La tercera: no se deja a la persona sin tratamiento mientras se decide. Lo que proponen los autores de ese protocolo es reanudar el denosumab durante al menos un año y sostenerlo [6].',
        'Y hay una cuarta cosa, que no está en ninguna tabla. A Cleotilde hay que explicarle qué pasó sin culparla por una autorización vencida. La falla no fue suya: fue de un tratamiento que se dejó caer sin que nadie hubiera escrito qué hacer el día que eso ocurriera.',
        'La segunda imagen de esta clase muestra la historia natural de ese descuido en tres momentos. Una vértebra con edema en la primera resonancia y tres más en la última, años después de haber dejado el tratamiento [7].',
        'Todo lo que viene a partir de aquí ya no es rescate. Es lo que debió existir desde el principio.',
      ],
    },
    {
      titulo: 'El plan de salida, escrito desde el primer día',
      parrafos: [
        'La idea central es una sola. El denosumab no se suspende: se **releva**. Y el relevo es un bisfosfonato.',
        'Lo que se gana con eso está medido. En una serie de 120 personas, poner un bisfosfonato detrás redujo las fracturas vertebrales del **21,1 % al 5,5 %** [4]. En otra de 282, las fracturas tras suspender fueron del **2,1 %** con un tratamiento corto y del **2,4 %** con uno de duración media. Subieron al **7,4 %** cuando el denosumab había sido largo [4].',
        'El relevo depende de cuánto duró el tratamiento. Si fue de dos años y medio o menos, una infusión de zoledronato o el alendronato semanal mantienen la densidad; el risedronato conserva alrededor de la mitad y el raloxifeno rinde claramente peor [4].',
        'Si fue de tres años o más, una sola dosis de zoledronato conserva como mucho la mitad de lo ganado [4]. Y conviene no esperar: en un estudio que comparó ponerlo a los 6 meses, a los 9 o guiado por el marcador de recambio, la pérdida fue parecida en los tres casos, de un 3 a un 4 % [4]. Retrasarlo más allá del sexto mes no aporta nada.',
        'Hay un protocolo publicado que sirve de modelo. Alendronato semanal a los 4 meses de la última dosis, marcador de recambio en ayunas cada uno o dos meses, y zoledronato de 5 miligramos cuando ese marcador supera el 60 % del límite superior normal de mujeres premenopáusicas. Si el límite del laboratorio es 600, el disparador son 400 [6]. Después, control cada 3 meses el primer año y cada 6 el segundo, con densitometría anual [6].',
        'Ese mismo protocolo tiene una versión para cuando no hay marcador disponible, que es lo habitual en muchos lugares. Alendronato a los 4 meses y zoledronato de 5 miligramos a los 7 y a los 12 meses [6].',
        'Cleotilde salió de la junta con un plan de un año y una tarjeta con tres fechas. Hilario le escribió además una frase que no estaba en ninguna guía. «Si se vence la autorización, llame antes de que se venza». Es una recomendación de logística, y en este medicamento la logística es farmacología [1,4].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1, titulo: 'La historia de Cleotilde, mes a mes',
      alt: 'Línea de tiempo del caso: inicio de prednisolona, densitometría a los seis meses, tres años de denosumab, ocho meses sin inyección y fractura.',
      hitos: [
        { cuando: 'Mes 0', titulo: 'Empieza prednisolona 10 mg al día', texto: 'Sin ninguna protección ósea indicada.', tono: 'alto' },
        { cuando: 'Mes 6', titulo: 'Densitometría con osteoporosis', texto: 'Se inicia denosumab, sin bisfosfonato previo.', tono: 'alerta' },
        { cuando: 'Meses 6 a 42', titulo: 'Seis inyecciones puntuales', texto: 'Tres años de tratamiento sin fallos.', tono: 'bien' },
        { cuando: 'Mes 42', titulo: 'Se vence la autorización', texto: 'La séptima inyección no se pone y nadie lo detecta.', tono: 'alto' },
        { cuando: 'Mes 50', titulo: 'Dos vértebras aplastadas', texto: 'Ocho meses después de la última dosis, al levantar una tabla.', tono: 'alto' },
      ],
      nota: 'La cronología es la del caso. Los criterios de inicio son los de la guía británica.',
      fuente: 'Guía NOGG del Reino Unido, 2024 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Cómo se sale del denosumab',
      alt: 'Flujo para decidir el relevo tras denosumab según la duración del tratamiento y la disponibilidad de marcador de recambio óseo.',
      preguntas: [
        {
          pregunta: '¿Cuánto duró el tratamiento con denosumab?',
          respuestas: [
            { cuando: 'Dos años y medio o menos', hacer: 'Una infusión de zoledronato o alendronato semanal mantienen la densidad.', sigue: true, tono: 'bien' },
            { cuando: 'Tres años o más', hacer: 'Una sola dosis de zoledronato conserva como mucho la mitad. Hace falta seguimiento.', sigue: true, tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Hay marcador de recambio óseo disponible?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Alendronato a los 4 meses y zoledronato cuando el marcador supere el disparador pactado.', tono: 'bien' },
            { cuando: 'No', hacer: 'Alendronato a los 4 meses y zoledronato a los 7 y a los 12 meses.', tono: 'normal' },
          ],
        },
      ],
      nota: 'Retrasar el zoledronato más allá del sexto mes no mejora el resultado.',
      fuente: 'Kumar et al., 2025 [4]; Lamy et al., 2025 [6].',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Dos guías, dos líneas de salida',
      alt: 'Tabla que compara la guía británica de 2024 y la del American College of Rheumatology de 2022 en el disparador de evaluación y el inicio de tratamiento ante glucocorticoides.',
      columnas: ['Qué se compara', 'Guía británica NOGG, 2024', 'American College of Rheumatology, 2022'],
      filas: [
        ['A quién se aplica', 'Personas que reciben glucocorticoide prolongado', 'Más de 3 meses con 2,5 mg diarios o más'],
        ['Evaluación inicial', 'Riesgo calculado, ajustado por la dosis diaria', 'Lo antes posible tras iniciar, con densitometría y columna'],
        ['Cuándo tratar sin esperar', 'Fractura previa, mujeres de 70 o más, o 7,5 mg diarios en posmenopáusicas y varones de 50 o más', 'Riesgo medio, alto o muy alto, con recomendación fuerte'],
        ['Primera línea', 'Alendronato o risedronato por boca, o zoledronato por vena', 'Elección compartida entre bisfosfonato, denosumab o análogo de paratohormona'],
        ['Anabólicos', 'Teriparatida de primera línea en riesgo muy alto', 'Recomendados de forma condicional como inicio en riesgo alto y muy alto'],
      ],
      nota: 'La guía latinoamericana de la IOF de 2022 va dirigida sobre todo a medicina general y reunió cincuenta recomendaciones votadas.',
      fuente: 'Guía NOGG del Reino Unido, 2024 [1]; Humphrey et al., 2023 [2]; Messina et al., 2022 [3].',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Fracturas vertebrales tras suspender denosumab',
      alt: 'Gráfico de barras con el porcentaje de fracturas vertebrales tras suspender denosumab según si el tratamiento previo fue corto, medio o largo.',
      eje: 'Personas con fractura vertebral tras suspender, en porcentaje',
      barras: [
        { etiqueta: 'Tratamiento corto', valor: 2.1, rotulo: '2,1 %', tono: 'bien' },
        { etiqueta: 'Tratamiento de duración media', valor: 2.4, rotulo: '2,4 %', tono: 'normal' },
        { etiqueta: 'Tratamiento largo', valor: 7.4, rotulo: '7,4 %', tono: 'alto' },
      ],
      fuente: 'Serie de 282 personas recogida por Kumar et al., 2025 [4].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea', titulo: 'El hueso entra el primer día',
      texto: 'Cuando alguien empieza un corticoide para meses, la protección ósea se decide ese mismo día, no después de la densitometría.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'Tres cosas que no se hacen',
      texto: 'Ante fracturas vertebrales de rebote: nada de vertebroplastia, nada de teriparatida ni romosozumab, y nada de dejar a la persona sin tratamiento.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un hombre de 54 años empieza prednisolona de 20 miligramos al día por una vasculitis, con tratamiento previsto de seis meses. La densitometría está pedida para dentro de tres semanas. ¿Qué corresponde?',
      opciones: [
        { texto: 'Esperar el resultado de la densitometría para decidir cualquier cosa', correcta: false, retro: 'La guía británica indica empezar protección sin esperar la densitometría en quien cumple criterios [1].' },
        { texto: 'Plantear protección ósea ya, porque cumple el criterio de dosis alta', correcta: true, retro: 'Correcto. Varón de 50 años o más con 7,5 miligramos diarios o más entra en el criterio [1].' },
        { texto: 'No hacer nada porque es un hombre y el riesgo solo aplica a mujeres', correcta: false, retro: 'El criterio incluye expresamente a varones de 50 años o más.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Han pasado siete meses desde la última dosis de denosumab de una persona que llevaba cuatro años con el medicamento. Está sin tratamiento. ¿Qué es lo que más preocupa?',
      opciones: [
        { texto: 'Que la densidad vuelva despacio al punto en que estaba antes de empezar', correcta: false, retro: 'No es una vuelta lenta al punto de partida: el recambio supera el valor inicial.' },
        { texto: 'Que aparezcan varias fracturas vertebrales a la vez, justo en esta ventana', correcta: true, retro: 'Eso es. El pico del recambio es a los 6 meses y las fracturas suelen ser múltiples [4].' },
        { texto: 'Que se acumule medicamento en el hueso y aparezca una fractura atípica', correcta: false, retro: 'El denosumab no se acumula en el hueso. Ese comportamiento es el de los bisfosfonatos.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Alguien propone pasar directamente de denosumab a teriparatida para «recuperar el hueso perdido» tras una fractura de rebote. ¿Qué respondes?',
      opciones: [
        { texto: 'Que es la mejor opción, porque la teriparatida construye hueso nuevo rápido', correcta: false, retro: 'En esta situación está contraindicada, y además exagera el recambio ya disparado [4,6].' },
        { texto: 'Que está contraindicada ahí y que lo propuesto es reanudar el denosumab', correcta: true, retro: 'Correcto. El protocolo publicado propone reanudar y sostener al menos un año [6].' },
        { texto: 'Que da igual el orden, siempre que se empiece algún tratamiento esta semana', correcta: false, retro: 'El orden importa mucho: pasar a teriparatida produce pérdida rápida de hueso cortical [4].' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 2, titulo: 'La prednisolona, con lupa',
      texto: 'Revisa la monografía y busca qué dice sobre el hueso. Compáralo con los umbrales de esta clase.',
      boton: 'Abrir la monografía', ruta: '/vademecum/prednisolona',
    },
    {
      titulo: 'La enfermedad de fondo',
      texto: 'Detrás de muchos corticoides prolongados hay una artritis reumatoide. Mira el caso completo.',
      boton: 'Abrir el caso clínico', ruta: '/casos-clinicos/artritis-reumatoide',
    },
  ],
  ejemploResuelto: {
    titulo: 'Rehacer la historia de Cleotilde, paso por paso',
    enunciado: 'Imagina que todo vuelve al mes cero, con los mismos datos: mujer de 58 años, posmenopáusica, prednisolona de 10 miligramos al día por artritis reumatoide, sin fractura previa.',
    pasos: [
      { titulo: 'Mes 0', accion: 'Se plantea protección ósea el mismo día que el corticoide.', porque: 'Es posmenopáusica y recibe 7,5 miligramos diarios o más [1].' },
      { titulo: 'Mes 0', accion: 'Se calcula el riesgo y se corrige al alza por la dosis.', porque: 'Con 7,5 o más, el riesgo sube 20 % para cadera y 15 % para fractura mayor [1].' },
      { titulo: 'Primera línea', accion: 'Se propone alendronato o risedronato por boca, o zoledronato por vena.', porque: 'Son la primera línea en osteoporosis por glucocorticoides [1].' },
      { titulo: 'Si se elige denosumab', accion: 'Se escribe desde el inicio cuál será el relevo y en qué mes.', porque: 'Es el único modo de que una autorización vencida no se convierta en una fractura.' },
      { titulo: 'Al suspender', accion: 'Alendronato a los 4 meses y zoledronato a los 7 y a los 12.', porque: 'Es el esquema propuesto cuando no hay marcador de recambio disponible [6].' },
    ],
    conclusion: 'Ninguno de los cinco pasos es caro ni complicado. Lo que falló en el caso real fue que nadie escribió el quinto antes de necesitarlo.',
  },
  practica: {
    titulo: 'Tres historias en el mismo turno', objetivo: [1, 3, 4],
    enunciado: 'Primera: mujer de 72 años que empieza prednisolona de 5 miligramos al día por polimialgia, sin fracturas previas. Segunda: hombre de 66 años que lleva 18 meses con denosumab y se va del país por un año. Tercera: mujer de 59 años con una fractura vertebral hace diez meses, que dejó denosumab hace un año tras cinco años de tratamiento.',
    preguntas: [
      '¿Entra la primera en los criterios de protección ósea sin esperar densitometría?',
      '¿Qué hay que dejar organizado en el segundo antes de que viaje?',
      '¿Qué está contraindicado en la tercera y qué se propone en su lugar?',
    ],
    pistas: [
      'Mira los cuatro criterios de la guía británica, no solo el de la dosis.',
      'Fíjate en cuánto duró el tratamiento para elegir el relevo.',
    ],
    solucion: [
      'Sí. Es mujer de 70 años o más, y ese es un criterio por sí solo, aunque la dosis esté por debajo de 7,5 miligramos [1].',
      'El relevo. Con 18 meses de tratamiento, una infusión de zoledronato o alendronato semanal mantienen la densidad, y conviene no pasar del sexto mes desde la última dosis [4].',
      'Están contraindicados la vertebroplastia, la teriparatida y el romosozumab. Lo propuesto es reanudar denosumab al menos un año y sostener [6].',
    ],
  },
  caso: {
    titulo: 'La autorización vencida', objetivo: [3],
    contexto: 'Una mujer de 65 años lleva cuatro años con denosumab y su última dosis fue hace cinco meses. Llama porque la autorización se venció y le dicen que el trámite tarda dos meses más. No tiene síntomas.',
    pregunta: '¿Qué hace el servicio farmacéutico?',
    opciones: [
      { texto: 'Esperar los dos meses, ya que no tiene síntomas ni dolor de espalda', correcta: false, retro: 'El pico del recambio llega a los 6 meses, y las fracturas aparecen sin aviso [4].' },
      { texto: 'Avisar hoy al prescriptor para que no se pase la ventana de los 6 meses', correcta: true, retro: 'Correcto. Con más de 3 años de tratamiento no conviene pasar de los 6 meses [6].' },
      { texto: 'Recomendarle calcio y vitamina D mientras llega la autorización', correcta: false, retro: 'Son la base, pero no sostienen el hueso frente a un rebote de recambio.' },
    ],
  },
  errores: [
    { error: 'Esperar la densitometría para decidir la protección ósea de alguien que ya empezó corticoides.', correccion: 'En quien cumple criterios, la protección se inicia al mismo tiempo que el glucocorticoide [1].' },
    { error: 'Usar el riesgo calculado sin corregirlo por la dosis diaria.', correccion: 'Con 7,5 miligramos o más sube un 20 % el riesgo de cadera y un 15 % el de fractura mayor [1].' },
    { error: 'Pensar que suspender denosumab simplemente devuelve a la situación previa.', correccion: 'El recambio supera el valor inicial, con pico a los 6 meses, y las fracturas suelen ser múltiples [4].' },
    { error: 'Dejar para después la decisión del relevo tras denosumab.', correccion: 'Se escribe al iniciar el tratamiento. Un bisfosfonato detrás bajó las fracturas vertebrales del 21,1 % al 5,5 % [4].' },
    { error: 'Responder a una fractura de rebote con teriparatida, romosozumab o vertebroplastia.', correccion: 'Los tres están contraindicados en esa situación. Se propone reanudar denosumab al menos un año [6].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Nombra dos de los cuatro criterios para iniciar protección ósea sin esperar densitometría.', respuesta: 'Tener una fractura por fragilidad previa y ser mujer de 70 años o más. También cuentan la dosis alta y superar el umbral calculado.' },
    { objetivo: 2, pregunta: '¿Desde qué dosis diaria se aplica la guía estadounidense de 2022?', respuesta: 'Desde 2,5 miligramos diarios, cuando el tratamiento va a durar más de 3 meses.' },
    { objetivo: 3, pregunta: '¿Cuándo alcanza su pico el recambio óseo tras suspender denosumab?', respuesta: 'A los 6 meses de la última dosis, cerca de un 70 % por encima del valor de partida.' },
    { objetivo: 3, pregunta: 'Menciona dos factores que aumentan el riesgo de fractura de rebote.', respuesta: 'Llevar más de dos o tres años de tratamiento y no haber recibido un bisfosfonato antes.' },
    { objetivo: 4, pregunta: '¿Qué tres cosas están contraindicadas ante fracturas vertebrales de rebote?', respuesta: 'La vertebroplastia, la teriparatida y el romosozumab.' },
  ],
  resumen: [
    'La protección ósea se inicia junto con el corticoide en quien cumple criterios, sin esperar densitometría.',
    'La guía británica trata desde 7,5 miligramos diarios en posmenopáusicas y varones de 50 o más; la estadounidense evalúa desde 2,5.',
    'Tras suspender denosumab el recambio supera el valor inicial, con pico a los 6 meses, y las fracturas vertebrales suelen ser múltiples.',
    'El relevo con un bisfosfonato bajó las fracturas vertebrales del 21,1 % al 5,5 % en una serie publicada.',
    'Ante una fractura de rebote no se hace vertebroplastia ni se usan anabólicos: se propone reanudar denosumab y sostener.',
  ],
  referencias: [nogg25, acr22, iof22, kumar25, drejer23, lamy25, dupont22],
  keywords: ['osteoporosis por glucocorticoides', 'prednisolona', 'denosumab', 'rebote', 'fractura vertebral', 'zoledronato', 'alendronato', 'plan de salida'],
};
