/**
 * Emperatriz y las demás personas de los ejercicios son ficticias.
 *
 * Fuentes comprobadas en PubMed el 22-dic-2026.
 *   texto completo: Zeniodi 2026 (guías europeas ESC 2024 y ESH 2023), McCarthy 2025 (autores de
 *     ESC 2024), Giacona 2026 y Brown 2026 (AHA/ACC 2025; Jones presidió la guía), comentario
 *     renal europeo ERBP 2026, BPLTTC 2021, Lee 2024, aspectos destacados de la guía coreana 2026.
 * Los originales de ESC 2024 y AHA/ACC 2025 no se pudieron abrir.
 * Guías posteriores: la coreana de 2026 se leyó en sus aspectos destacados. La japonesa de 2025
 *   (10.1038/s41440-025-02462-y) solo se vio en su registro y no se cita.
 *
 * Donde las guías no coinciden: el nombre de 120-139 y el límite de la hipertensión (130/80
 *   frente a 140/90). La clase muestra las dos y no elige por el estudiante.
 *
 * Cálculos propios: Evangelista, (142+138+136+134)/4 = 137,5 y (88+86+84+82)/4 = 85.
 * Emperatriz, (136+132+134+134)/4 = 134 y (88+84+86+86)/4 = 86.
 */
import { bplttc, brown, erbp, giacona, ksh, lee, mccarthy, zeniodi } from './fuentes.mjs';

export default {
  titulo: 'Definición y clasificación de la presión arterial: ESC 2024 frente a AHA/ACC 2025',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. La clase de hoy ocurre a la orilla del río Magdalena, donde dos personas pintaron la raya de la creciente a alturas distintas. Al terminar vas a poder leer una misma presión con dos guías sin que ninguna te confunda.' },
  objetivo: 'El objetivo de esta clase es que clasifiques una presión con la guía europea de 2024 y con la estadounidense de 2025, que digas siempre cuál usaste y que expliques por qué una persona puede tener dos nombres para el mismo número.',
  gancho: {
    titulo: 'Dos papeles que no se ponen de acuerdo',
    texto: 'Emperatriz vende pescado en el puerto de Magangué. Llega con dos papeles y cara de pocos amigos. El primero es de una brigada de salud: 134 sobre 86, «presión elevada, no es hipertensión». El segundo lo imprimió su hija de una página de Estados Unidos: con ese mismo número, «hipertensión etapa 1». Los pone juntos sobre el mostrador. «Uno de los dos me está mintiendo. ¿Cuál?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/caso-presion.webp', ancho: 1280, alto: 714,
      alt: 'Una profesional de bata blanca le pone el brazalete del tensiómetro a un hombre sentado frente a una mesa.',
      pie: 'El tensiómetro entrega dos números y nada más. El nombre se lo pone después una guía, y no todas usan el mismo.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/clasificacion-europea-de-la-presion.webp', ancho: 768, alto: 340,
      alt: 'Tabla en inglés con las categorías de presión de la ESH 2023 y de la ESC 2024.',
      pie: 'Ni siquiera Europa tiene una sola tabla. La sociedad de hipertensión, ESH, conservó en 2023 varias categorías y tres grados. La de cardiología, ESC, dejó tres nombres en 2024. Las dos llaman hipertensión a partir de 140 sobre 90 [5].',
      credito: { fuente: 'Zeniodi ME, Tsaganos T, Menti A, et al. J Clin Med. 2026;15(2):859, figura 1', url: 'https://doi.org/10.3390/jcm15020859', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/presion-segun-donde-se-mide.webp', ancho: 1323, alto: 1601,
      alt: 'Esquema con los valores equivalentes de presión en consultorio, en casa, de día, en 24 horas y de noche.',
      pie: 'El mismo cuerpo da números distintos según dónde y cuándo se mida. Aquí, 130 sobre 80 en consultorio corresponde a 110 sobre 65 durante el sueño. Son las equivalencias de la guía estadounidense [4]. Una etiqueta sin decir cómo se midió queda a medias.',
      credito: { fuente: 'Kanbay M, Copur S, Sarafidis P, et al. Nephrol Dial Transplant. 2026;41(10):1909–18, figura 2', url: 'https://doi.org/10.1093/ndt/gfag055', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si dos personas pintan la raya de peligro de un río a alturas distintas, ¿cambia el río?',
      respuesta: 'No. Cambia el momento en que cada una empieza a mover los muebles. Una guía hace lo mismo: no inventa el riesgo, decide desde dónde avisar.',
    },
    {
      pregunta: 'Alguien te dice «tengo la presión en 134». ¿Qué te falta saber para clasificarla?',
      respuesta: 'El otro número, cuántas veces se midió, en qué días, dónde y con qué guía la vas a leer. Con un solo dato no se clasifica a nadie.',
    },
  ],
  objetivos: [
    'Clasificar una presión según la ESC 2024 y según la AHA/ACC 2025.',
    'Aplicar la regla de la categoría más alta cuando los dos números no coinciden.',
    'Explicar por qué dos guías ponen el límite en sitios distintos.',
    'Decidir qué falta para confirmar antes de poner una etiqueta.',
  ],
  conceptos: [
    { icono: 'Tag', termino: 'Presión elevada, ESC 2024', definicion: 'Sistólica de 120 a 139 o diastólica de 70 a 89 en consultorio. No es hipertensión, pero en algunas personas ya justifica tratamiento [1].' },
    { icono: 'Flag', termino: 'Hipertensión, ESC 2024', definicion: 'Sistólica de 140 o más, o diastólica de 90 o más, en consultorio [1].' },
    { icono: 'Layers', termino: 'Hipertensión etapa 1, AHA/ACC 2025', definicion: 'Sistólica de 130 a 139 o diastólica de 80 a 89. La etapa 2 empieza en 140 o en 90 [2].' },
    { icono: 'Eye', termino: 'Hipertensión de bata blanca', definicion: 'La presión sale alta en el consultorio y normal por fuera, en alguien sin tratamiento. La forma contraria, normal en consulta y alta por fuera, es la hipertensión enmascarada [3].' },
  ],
  mapa: {
    centro: 'Una presión, dos lecturas',
    ramas: [
      { titulo: 'ESC 2024', icono: 'Globe', nodos: ['No elevada', 'Elevada: 120 a 139', 'Hipertensión: 140 sobre 90'] },
      { titulo: 'AHA/ACC 2025', icono: 'Landmark', nodos: ['Normal', 'Elevada: 120 a 129', 'Etapa 1: 130 sobre 80', 'Etapa 2: 140 sobre 90'] },
      { titulo: 'Antes de clasificar', icono: 'ClipboardCheck', nodos: ['Promedia', 'Repite otro día', 'Mide por fuera'] },
      { titulo: 'Al escribirlo', icono: 'FileText', nodos: ['Los números', 'Dónde se midió', 'Qué guía usaste'] },
    ],
  },
  secciones: [
    {
      titulo: 'La raya del puerto',
      parrafos: [
        'Para contestarle a Emperatriz le pides que mire por la puerta. En la albarrada, el muro que separa el pueblo del río, hay dos rayas pintadas. La roja la puso la alcaldía. La amarilla, un palmo más baja, la pintaron las vendedoras de pescado.',
        '«¿Y cuál es la buena?», le preguntas. Ella ni lo piensa. «Las dos. Con la amarilla, nosotras subimos las neveras. Con la roja, la gente saca los colchones».',
        'Ahí está la respuesta. El río no miente y las rayas tampoco. **Cada raya avisa para algo.** La presión de Emperatriz es el agua: 134 sobre 86, se mire por donde se mire. Lo que cambia es la altura a la que cada guía decidió pintar.',
        'Las dos pinturas de hoy son la guía de la Sociedad Europea de Cardiología, de 2024, y la de las asociaciones estadounidenses de cardiología, de 2025. La primera se abrevia **ESC**. La segunda, **AHA** y **ACC**, casi siempre unidas por una barra. Europa llama hipertensión a partir de 140 sobre 90. Estados Unidos, a partir de 130 sobre 80 [4].',
      ],
    },
    {
      titulo: 'La raya europea',
      parrafos: [
        'La guía ESC simplificó. Dejó tres nombres, pensados para una sola pregunta: ¿a quién hay que bajarle la presión? [1].',
        '**No elevada**: menos de 120 y menos de 70. **Elevada**: de 120 a 139, o de 70 a 89. **Hipertensión**: desde 140, o desde 90. Fíjate en la «o», porque ahí se equivoca mucha gente. Basta con que uno de los dos números cruce.',
        'Lo llamativo es el piso de la diastólica. Una persona con 116 sobre 74 se iba antes con un «está perfecta». En esta tabla tiene la presión elevada por el número pequeño. No quiere decir que esté enferma ni que necesite pastillas. Quiere decir que se le mide cada año.',
        'La casilla de en medio tiene su razón. Ahí cabe mucha gente, y no toda corre el mismo peligro. La guía mira a esas personas de una en una: a unas les basta con cuidar los hábitos, a otras les conviene además un medicamento. Lo decide el riesgo, no el número.',
        'Hay otra sociedad europea, la de hipertensión, llamada **ESH**. Su guía es de 2023 y conserva los nombres de siempre: óptima, normal, normal alta y tres grados. Ambas coinciden en el límite de 140 sobre 90 [5]. Si en una historia lees «hipertensión grado 1», viene de ahí.',
      ],
    },
    {
      titulo: 'La raya de Estados Unidos',
      parrafos: [
        'La guía de 2025 no movió la suya. Conserva la tabla de 2017, con cuatro nombres [2].',
        '**Normal**: menos de 120 y menos de 80. **Elevada**: de 120 a 129, con el número pequeño por debajo de 80. **Etapa 1**: de 130 a 139, o de 80 a 89. **Etapa 2**: desde 140, o desde 90.',
        'Mira la trampa. La palabra «elevada» está en las dos tablas y no significa lo mismo. Para Estados Unidos, 134 ya no es elevada: es hipertensión etapa 1. Para Europa, elevada llega hasta 139. Si escribes «presión elevada» sin decir de quién, cada lector entiende otra cosa.',
        '¿Y cuando los números caen en casillas distintas? **Manda la más alta** [2]. Con 128 sobre 92, la sistólica suena tranquila. La diastólica decide: hipertensión en Europa, etapa 2 en Estados Unidos. Con 158 sobre 78 pasa al revés. A esa se le dice hipertensión sistólica aislada, y es la forma común en la vejez.',
      ],
    },
    {
      titulo: 'El río no tiene raya',
      parrafos: [
        'Emperatriz ya entendió las pinturas. Ahora pregunta lo difícil: «¿Y el agua a qué altura empieza a dañar?».',
        'Ojalá hubiera una altura exacta. Cuando se juntaron los datos de cuarenta y ocho ensayos, bajar cinco milímetros ayudó de manera parecida a quienes empezaban altos y a quienes no. **No apareció un piso** por debajo del cual dejara de servir, al menos hasta 120 [6]. El riesgo sube como una rampa, no como un escalón.',
        'Entonces la raya la pone la gente, con dos preguntas. Desde dónde el beneficio justifica tratar, y a cuánta gente vas a llamar enferma. Estados Unidos prefirió avisar antes. Europa prefirió guardar la palabra «hipertensión» para números más altos, y creó «elevada» para no perder de vista a los de en medio.',
        'Las rayas también se han corrido con los años. En 2014, un panel de Estados Unidos proponía empezar medicamento en mayores de sesenta desde 150 sobre 90. Tres años después, otra guía del mismo país bajó el límite del diagnóstico a 130 sobre 80 [2].',
        'Y seguirán moviéndose. La guía coreana salió en 2026, después de estas dos. Conserva el 140 sobre 90 y llama **prehipertensión** al tramo de 130 a 139 [7]. Por eso, más que memorizar una tabla, acostúmbrate a preguntar quién la firmó y de qué año es.',
      ],
    },
    {
      titulo: 'Antes de ponerle nombre',
      parrafos: [
        'Nadie saca los colchones por una ola. Se mira el río varias veces. Con la presión, igual: **se clasifica un promedio, no una lectura**.',
        'La guía estadounidense pide medir en al menos dos ocasiones, o confirmar fuera del consultorio [4]. La europea de cardiología prefiere que la confirmación se haga por fuera, y si no se puede, repetir en consulta. En las dos hay una excepción, cuando la presión está tan alta que esperar no tiene sentido [5].',
        'También cuenta el instrumento. El tensiómetro tiene que ser de brazo, con validación publicada y con un brazalete que le quede a esa persona [5]. Un número salido de un aparato dudoso no merece un nombre.',
        '¿Para qué tanto? Porque hay gente a la que se le sube al ver la bata. Y hay otra, más peligrosa por silenciosa, que en la consulta sale bien y en la casa está alta. A la primera la tratarías de más. A la segunda la dejarías ir. Las personas con hipertensión enmascarada tienen un riesgo parecido al de quienes la tienen alta en todas partes [4].',
        'Medir por fuera tiene sus propios límites, más bajos que los de consultorio. En la clase siguiente los vas a usar con un caso. Por ahora quédate con esto: 134 en la casa y 134 en la consulta no son el mismo dato.',
      ],
    },
    {
      titulo: 'Dos nombres, un mismo plan',
      parrafos: [
        'Vuelves con Emperatriz. Tiene cuarenta y nueve años, no fuma y no tiene diabetes. Le tomaron la presión dos días distintos, cuatro lecturas en total, y el promedio es ese 134 sobre 86.',
        'Le escribes las dos líneas en el mismo papel. «Según la guía europea de 2024: presión elevada. Según la estadounidense de 2025: hipertensión etapa 1». Y espera la pelea, pero la pelea no llega. Lo que quiere saber es qué hace mañana.',
        'Aquí viene la sorpresa. En alguien con riesgo bajo, **las dos guías empiezan por lo mismo**: sal, peso, movimiento, alcohol y volver a medir. La estadounidense propone medicamento si a los tres o seis meses sigue en 130 sobre 80 o más [8]. La europea lo reserva, en ese tramo, para quien tiene un riesgo alto [1]. La diferencia existe, y es más pequeña de lo que parecían los dos papeles.',
        'Distinto sería si tuviera diabetes, el riñón enfermo o un infarto previo. Ahí ambas se acercan al medicamento mucho más rápido. Ese es el tema de las clases cuatro y cinco.',
        'Emperatriz dobla los papeles y los guarda detrás de la balanza. «Entonces me agarró la raya amarilla», dice. «Voy subiendo las neveras».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'El mismo número en las dos tablas',
      alt: 'Tabla que compara el nombre de cada rango de presión en consultorio según la ESC 2024 y la AHA/ACC 2025.',
      columnas: ['En consultorio', 'ESC 2024', 'AHA/ACC 2025'],
      filas: [
        ['112/66', 'No elevada', 'Normal'],
        ['116/74', 'Elevada', 'Normal'],
        ['124/76', 'Elevada', 'Elevada'],
        ['134/86', 'Elevada', 'Etapa 1'],
        ['128/92', 'Hipertensión', 'Etapa 2'],
        ['146/84', 'Hipertensión', 'Etapa 2'],
      ],
      nota: 'En cada ejemplo, busca cuál de los dos números decide. En 116/74 es la diastólica, y solo para Europa. En 128/92 también, y para ambas. Son promedios, no lecturas sueltas.',
      fuente: 'Categorías de la ESC 2024 en McCarthy et al. [1] y de la AHA/ACC 2025 en Giacona y Vongpatanasin [2]. Los ejemplos son de esta clase.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'Las rayas se mueven',
      alt: 'De 2003 a 2026, distintas guías pusieron el límite en 140 sobre 90, luego algunas en 130 sobre 80, y otras lo mantuvieron.',
      hitos: [
        { cuando: '2003', titulo: 'JNC 7, EE. UU.', texto: 'Hipertensión desde 140/90. Aparece «prehipertensión» desde 120/80 [2].', tono: 'normal' },
        { cuando: '2014', titulo: 'Panel JNC 8', texto: 'No define etapas. Medicamento desde 150/90 en mayores de 60 años [2].', tono: 'normal' },
        { cuando: '2017', titulo: 'ACC/AHA', texto: 'El límite baja a 130/80 [2].', tono: 'alerta' },
        { cuando: '2023', titulo: 'ESH, Europa', texto: 'Conserva 140/90 y los tres grados [5].', tono: 'normal' },
        { cuando: '2024', titulo: 'ESC, Europa', texto: 'Conserva 140/90 y crea «presión elevada» desde 120/70 [1].', tono: 'bien' },
        { cuando: '2025', titulo: 'AHA/ACC', texto: 'Conserva 130/80 y cambia la forma de calcular el riesgo [2].', tono: 'bien' },
        { cuando: '2026', titulo: 'KSH, Corea', texto: 'Conserva 140/90 y llama prehipertensión a 130-139 u 80-89 [7].', tono: 'normal' },
      ],
      nota: 'Cuando leas un estudio o una historia antigua, mira el año. Una persona «sin hipertensión» en 2010 podría tenerla con la tabla de 2017.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: '«Elevada» no dice nada si no dices de quién',
      texto: 'Para la ESC, elevada llega hasta 139 u 89. Para la AHA/ACC, solo hasta 129 y con menos de 80. Escribe siempre los números, dónde se midió y la guía: «134/86 en consultorio, promedio de 2 visitas; ESC 2024: elevada».',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'De un número a un nombre',
      alt: 'Primero verificar que haya promedio de dos ocasiones, después mirar si llega a 140 sobre 90, luego si llega a 130 sobre 80 y por último si llega a 120 sobre 70.',
      preguntas: [
        {
          pregunta: '¿Tienes un promedio de al menos dos ocasiones?',
          respuestas: [
            { cuando: 'No', hacer: 'Todavía no clasifiques. Repite otro día o mide fuera del consultorio.', tono: 'alerta' },
            { cuando: 'Sí', hacer: 'Mira los dos números.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Sistólica de 140 o más, o diastólica de 90 o más?',
          respuestas: [
            { cuando: 'Sí', hacer: 'ESC: hipertensión. AHA/ACC: etapa 2.', tono: 'alto' },
            { cuando: 'No', hacer: 'Baja un escalón.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Sistólica de 130 o más, o diastólica de 80 o más?',
          respuestas: [
            { cuando: 'Sí', hacer: 'ESC: elevada. AHA/ACC: etapa 1.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Baja otro escalón.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Sistólica de 120 o más?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Elevada en las dos.', tono: 'alerta' },
            { cuando: 'No, y la diastólica está entre 70 y 79', hacer: 'ESC: elevada. AHA/ACC: normal.', tono: 'normal' },
            { cuando: 'No, y la diastólica es menor de 70', hacer: 'ESC: no elevada. AHA/ACC: normal.', tono: 'bien' },
          ],
        },
      ],
      nota: 'Con 160/100 o más no esperes a tener muchas mediciones para avisar.',
      fuente: 'Categorías de McCarthy et al. [1] y Giacona y Vongpatanasin [2]; confirmación según ERBP [4].',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: [1, 2],
      pregunta: 'Promedio de dos visitas: 126 sobre 84. ¿Cómo se llama?',
      opciones: [
        { texto: 'Elevada en las dos guías, porque la sistólica está en 126.', correcta: false, retro: 'Te quedaste con el número grande. Para Estados Unidos, una diastólica de 84 ya es etapa 1.' },
        { texto: 'Elevada para la ESC y etapa 1 para la AHA/ACC.', correcta: true, retro: 'En Europa los dos números caen en «elevada». En Estados Unidos manda la categoría más alta, y la pone la diastólica.' },
        { texto: 'Normal en las dos guías, porque no llega a 130.', correcta: false, retro: 'Ninguna de las dos llama normal a 126 sobre 84. Y falta mirar el segundo número.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'En la farmacia, un hombre marca 148 sobre 90 una sola vez. ¿Qué escribes?',
      opciones: [
        { texto: '«Hipertensión etapa 2, según la AHA/ACC».', correcta: false, retro: 'El número cae en esa casilla, pero es una lectura. Falta repetir y confirmar otro día o por fuera.' },
        { texto: '«Lectura única de 148/90. Repetir y confirmar».', correcta: true, retro: 'Describe lo que tienes y lo que falta. Esa frase le sirve a quien lo vea en consulta.' },
        { texto: '«Presión alterada por nervios. Sin conducta».', correcta: false, retro: 'Los nervios son posibles, pero así cierras la puerta sin haber mirado.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Practica con historias', texto: 'Clasifica la presión de otros casos con las dos tablas y compara tus respuestas.', boton: 'Ver casos', ruta: '/casos-clinicos/hipertension-arterial' },
    { titulo: 'Pon a prueba las categorías', texto: 'El examen trae preguntas donde los dos números no coinciden. Haz una ronda y fíjate en qué guía te piden.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-hipertension-arterial' },
  ],
  ejemploResuelto: {
    titulo: 'Cuatro lecturas de Evangelista',
    enunciado: 'Evangelista tiene 58 años y ningún diagnóstico. En la primera visita marcó 142/88 y 138/86. Una semana después, 136/84 y 134/82. ¿Tiene hipertensión?',
    pasos: [
      { titulo: 'No te quedes con la primera', accion: 'Dejas quieto el 142 y juntas las cuatro lecturas.', porque: 'La primera lectura suele ser la más alta. Si clasificas con ella, le pones un nombre que las otras tres no sostienen.' },
      { titulo: 'Promedia la sistólica', accion: '142 + 138 + 136 + 134 = 550. Entre 4 da 137,5.', porque: 'El promedio se parece más a su presión de todos los días que cualquier lectura suelta.' },
      { titulo: 'Promedia la diastólica', accion: '88 + 86 + 84 + 82 = 340. Entre 4 da 85.', porque: 'Se clasifica con los dos números, así que los dos se promedian.' },
      { titulo: 'Busca la casilla en cada guía', accion: 'ESC 2024: elevada. AHA/ACC 2025: hipertensión etapa 1.', porque: '137,5 no llega a 140 y 85 no llega a 90. Pero los dos pasan de 130 y de 80.' },
      { titulo: 'Pide la confirmación', accion: 'Propones una semana de presión en casa.', porque: 'Está a menos de tres puntos del límite europeo. Un par de lecturas más lo pueden mover de casilla.' },
    ],
    conclusion: 'Depende de la guía, y así se escribe: «137/85, promedio de dos visitas; ESC 2024: elevada; AHA/ACC 2025: etapa 1; pendiente medición en casa». Con la primera lectura lo habrías llamado hipertenso en las dos.',
  },
  practica: {
    titulo: 'Tres personas en la fila',
    objetivo: [1, 2, 3],
    enunciado: 'Tienes tres promedios de consultorio, cada uno de dos visitas. Aracelly, de 72 años: 158/78. Alirio, de 35 años: 118/84. Isolina, de 41 años: 114/72.',
    preguntas: [
      'Clasifica a cada persona con la ESC 2024 y con la AHA/ACC 2025.',
      '¿En cuál de las tres decide la diastólica?',
      'Alirio pregunta por qué en una tabla está enfermo y en la otra no. ¿Qué le respondes?',
    ],
    pistas: [
      'En cada tabla, la persona queda en la casilla más alta de sus dos números.',
      'En Europa, la presión elevada empieza en 70 para la diastólica.',
    ],
    solucion: [
      'Aracelly: hipertensión para la ESC y etapa 2 para la AHA/ACC. Es sistólica aislada, porque la diastólica está por debajo de 90.',
      'Alirio: elevada para la ESC y etapa 1 para la AHA/ACC. La sistólica de 118 parece tranquila, y la decide la diastólica de 84.',
      'Isolina: elevada para la ESC por la diastólica de 72, y normal para la AHA/ACC.',
      'La diastólica decide en Alirio, en las dos guías, y en Isolina, solo para la europea.',
      'A Alirio le dices que su presión es una sola. Lo que cambia es desde dónde avisa cada guía. Las dos le piden lo mismo por ahora: cuidar hábitos y volver a medir. Y que a los 35 años conviene averiguar por qué está subiendo.',
    ],
  },
  caso: {
    titulo: 'El informe del convenio',
    objetivo: [1, 3],
    contexto: 'Tu farmacia hace un informe para una empresa. De 200 trabajadores, 70 tienen un promedio entre 130/80 y 139/89, y 30 están en 140/90 o más. La gerencia quiere una sola cifra de «trabajadores con hipertensión».',
    pregunta: '¿Qué entregas?',
    opciones: [
      { texto: '50 %, porque con 130 sobre 80 ya hay riesgo.', correcta: false, retro: 'Es la cifra con la tabla de Estados Unidos. Sin decirlo, alguien la va a comparar con otra hecha con 140 sobre 90 y sacará una conclusión falsa.' },
      { texto: '15 % con la ESC 2024 y 50 % con la AHA/ACC 2025, con las dos definiciones escritas.', correcta: true, retro: 'Son 30 de 200 y 100 de 200. Con la definición al lado, quien lea puede comparar y decidir. Aclara también que falta confirmar por fuera.' },
      { texto: '15 %, sin más explicación, para no alarmar a la gerencia ni a los trabajadores de la empresa.', correcta: false, retro: 'El número sirve, pero escondes a 70 personas que las dos guías quieren seguir de cerca.' },
      { texto: 'Ninguna, hasta que todas las guías se pongan de acuerdo.', correcta: false, retro: 'Puede que nunca pase. Se trabaja diciendo qué definición usaste.' },
    ],
  },
  errores: [
    { error: 'Clasificar solo con la sistólica.', correccion: 'Mira los dos números. La persona queda en la categoría más alta [2].' },
    { error: 'Pensar que «elevada» significa lo mismo en las dos guías.', correccion: 'Para la ESC va de 120 a 139. Para la AHA/ACC, solo de 120 a 129 con diastólica menor de 80.' },
    { error: 'Creer que etapa 1 equivale a formular de inmediato.', correccion: 'La etiqueta y el tratamiento son dos decisiones. Con riesgo bajo, las dos guías empiezan por los hábitos.' },
    { error: 'Poner una etiqueta con una lectura del mostrador.', correccion: 'Escribe el número y pide confirmación. El nombre viene después del promedio.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Desde qué valores habla de hipertensión cada guía?', respuesta: 'La ESC 2024, desde 140 o desde 90. La AHA/ACC 2025, desde 130 o desde 80.' },
    { objetivo: 1, pregunta: '¿Cómo se llama 118 sobre 76 en cada tabla?', respuesta: 'Elevada para la ESC, por la diastólica. Normal para la AHA/ACC.' },
    { objetivo: 2, pregunta: 'Promedio de 138 sobre 94. ¿Qué número manda?', respuesta: 'La diastólica. Es hipertensión para la ESC y etapa 2 para la AHA/ACC.' },
    { objetivo: 3, pregunta: '¿Por qué no hay una raya «verdadera»?', respuesta: 'Porque el riesgo sube poco a poco. Cada guía decide desde qué punto vale la pena avisar o tratar, y a cuánta gente llamar enferma.' },
    { objetivo: 4, pregunta: '¿Qué necesitas antes de escribir una categoría?', respuesta: 'Un promedio de al menos dos ocasiones y, si se puede, mediciones fuera del consultorio. Además, decir dónde se midió y qué guía usaste.' },
  ],
  resumen: [
    'La ESC 2024 llama hipertensión desde 140 sobre 90 y elevada desde 120 sobre 70. La AHA/ACC 2025 llama etapa 1 desde 130 sobre 80 y etapa 2 desde 140 sobre 90.',
    'Si los dos números caen en casillas distintas, manda la más alta.',
    'El riesgo es una rampa. La raya es una decisión, y por eso cambia con la guía y con los años.',
    'Se clasifica un promedio de varias ocasiones. Escribe números, lugar y guía.',
  ],
  referencias: [mccarthy, giacona, lee, erbp, zeniodi, bplttc, ksh, brown],
  keywords: ['clasificación de la presión arterial', 'ESC 2024', 'AHA/ACC 2025', 'presión elevada', 'hipertensión etapa 1', 'hipertensión de bata blanca', 'hipertensión enmascarada'],
};
