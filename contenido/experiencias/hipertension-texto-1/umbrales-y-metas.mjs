/**
 * Liborio, Agripina y las demás personas de los ejercicios son ficticios.
 *
 * Fuentes comprobadas en PubMed el 22-dic-2026.
 *   texto completo: McCarthy 2025 y Zeniodi 2026 (ESC 2024 y ESH 2023), Giacona 2026 y ERBP
 *     2026 (AHA/ACC 2025, KDIGO 2024), BPLTTC 2021, KDIGO para farmacéuticos (Awdishu 2025),
 *     guía coreana 2026 (aspectos destacados).
 *   solo resumen: SPRINT 2015, STEP 2021, ESPRIT 2024, BPROAD 2025.
 * Los originales de ESC 2024, AHA/ACC 2025 y KDIGO 2024 no se pudieron abrir.
 *
 * Donde las guías no coinciden:
 *   - Meta sistólica: ESC, 120 a 129; AHA/ACC, menos de 130 y animar a menos de 120; ESH, menos
 *     de 130 sin buscar menos de 120; KDIGO, menos de 120 con medición estandarizada.
 *   - Mayores de 80: ESH, 140 a 150 y 130 a 139 si se tolera; ESC individualiza desde los 85.
 *   - Umbral de 130 a 139 con riesgo bajo: AHA/ACC da medicamento si persiste a los 3 a 6
 *     meses; la ESC no, salvo riesgo alto.
 *
 * Cálculos propios. ESPRIT: 11,1 % - 9,7 % = 1,4 puntos, 14 de cada 1.000 en 3,4 años; síncope
 *   24/5.624 - 8/5.631 = 0,28 puntos, unos 3 de cada 1.000.
 * Agripina: 128 - 104 = 24 de caída al ponerse de pie.
 */
import { awdishu, bplttc, bproad, erbp, esprit, giacona, ksh, mccarthy, sprint, step, zeniodi } from './fuentes.mjs';

export default {
  titulo: 'Umbrales de tratamiento y metas de presión arterial',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. La clase de hoy va bajando el Alto de La Línea en una tractomula cargada. El que maneja sabe dos cosas: dónde empezar a frenar y a qué velocidad tomar la curva. Son las mismas dos preguntas que se hace una guía de presión.' },
  objetivo: 'El objetivo de esta clase es que distingas desde qué presión se empieza un medicamento y hasta dónde conviene bajarla, que sepas qué dice cada guía y que ajustes la meta a la persona que tienes al frente.',
  gancho: {
    titulo: '«Póngale la mía a mi mamá»',
    texto: 'Liborio maneja tractomula hace treinta años. Tiene sesenta y tres, un stent en el corazón y la presión en 142 sobre 84 con una sola tableta. Le acaban de decir que su meta es quedar entre 120 y 129. Le gustó tanto que trae a Agripina, su mamá, de ochenta y siete años. Ella está en 128 sobre 62 y se marea al levantarse. «Lo que es bueno para mí es bueno para ella», dice. «Póngale la misma meta. ¿O a ella para qué la dejan más alta?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/presion-arterial-en-casa.webp', ancho: 1440, alto: 811,
      alt: 'Un hombre se mide la presión en la mesa de su casa y una mujer anota el resultado en un cuaderno.',
      pie: 'Una meta solo sirve si alguien la persigue. El cuaderno de la casa dice si se está llegando y también si se está yendo la mano.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/umbrales-y-metas-en-cuatro-guias.webp', ancho: 1400, alto: 841,
      alt: 'Cuadro comparativo de umbrales y metas de presión en las guías ACC/AHA 2025, ESC 2024, ESH 2023 y KDIGO 2024.',
      pie: 'Cuatro guías lado a lado, comparadas por especialistas europeos del riñón. Busca primero en qué coinciden: casi todas quieren menos de 130 sobre 80 para la mayoría [3].',
      credito: { fuente: 'Kanbay M, Copur S, Sarafidis P, et al. Nephrol Dial Transplant. 2026;41(10):1909–18, figura 3', url: 'https://doi.org/10.1093/ndt/gfag055', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/eventos-al-bajar-la-presion.webp', ancho: 714, alto: 205,
      alt: 'Dos gráficos con curvas de eventos cardiovasculares: el grupo con tratamiento más fuerte queda por debajo del otro, con y sin enfermedad previa.',
      pie: 'Dos grupos de personas seguidas por años. En ambos, la curva de quienes recibieron más tratamiento va por debajo. Las líneas se separan poco a poco: el beneficio se acumula, no aparece en una semana [11].',
      credito: { fuente: 'Adler A. Lancet. 2021;397(10285):1625–36, figura 1', url: 'https://doi.org/10.1016/S0140-6736(21)00590-0', licencia: 'CC BY 4.0', cambios: "Autoría: Blood Pressure Lowering Treatment Trialists' Collaboration. Se recortaron las curvas; se convirtió a formato web." },
    },
  ],
  activacion: [
    {
      pregunta: 'En una bajada larga, ¿es lo mismo «empiece a frenar en el aviso» que «tome la curva a cuarenta»?',
      respuesta: 'No. Una frase dice dónde se empieza y la otra dónde hay que quedar. En hipertensión, la primera se llama umbral y la segunda, meta. Mucha gente las mezcla.',
    },
    {
      pregunta: '¿Qué le puede pasar a una persona de ochenta y siete años si le bajas la presión de más?',
      respuesta: 'Se marea, se cae y se puede romper la cadera. También puede fallarle el riñón. El beneficio existe a esa edad, y el margen para equivocarse es más corto.',
    },
  ],
  objetivos: [
    'Diferenciar un umbral de tratamiento de una meta.',
    'Aplicar los umbrales de la ESC 2024 y de la AHA/ACC 2025 según el riesgo.',
    'Comparar las metas de las guías y explicar de qué estudios vienen.',
    'Reconocer a quién le conviene una meta más suave.',
  ],
  conceptos: [
    { icono: 'Flag', termino: 'Umbral', definicion: 'La presión desde la cual se empieza un medicamento. Depende del número y del riesgo de la persona.' },
    { icono: 'Target', termino: 'Meta', definicion: 'La presión a la que se quiere llegar con el tratamiento, y donde conviene mantenerse.' },
    { icono: 'Ruler', termino: 'Medición estandarizada', definicion: 'Cinco minutos de reposo, técnica completa y promedio de varias tomas. La meta de menos de 120 de KDIGO, la guía mundial del riñón, solo vale medida así [1].' },
    { icono: 'Scale', termino: 'Tan baja como se pueda', definicion: 'Si no se tolera la meta, la guía ESC pide llegar tan bajo como sea razonablemente posible. En inglés se abrevia ALARA [2].' },
  ],
  mapa: {
    centro: 'Umbral y meta',
    ramas: [
      { titulo: 'Desde dónde', icono: 'Flag', nodos: ['140 sobre 90: todos', '130 sobre 80: riesgo alto', 'Riesgo bajo: primero hábitos'] },
      { titulo: 'Hasta dónde', icono: 'Target', nodos: ['ESC: 120 a 129', 'AHA/ACC: menos de 130', 'KDIGO: menos de 120'] },
      { titulo: 'De dónde salió', icono: 'BookOpen', nodos: ['SPRINT', 'STEP', 'ESPRIT', 'BPROAD'] },
      { titulo: 'Cuándo aflojar', icono: 'Hand', nodos: ['Mareo al pararse', 'Fragilidad', '85 años o más', 'Expectativa corta'] },
    ],
  },
  secciones: [
    {
      titulo: 'El aviso y la curva',
      parrafos: [
        'Le pides a Liborio que te explique la bajada. Se le ilumina la cara.',
        '«Al comienzo hay un aviso. Ahí toca empezar a frenar, aunque la curva no se vea. Más adelante está la curva, y esa se toma a cuarenta. Si uno confunde las dos cosas, se mata».',
        'Acaba de dictar la clase. El aviso es el **umbral**: desde qué presión se empieza un medicamento. La velocidad de la curva es la **meta**: en cuánto debe quedar. Son números distintos y contestan preguntas distintas.',
        'El enredo más común en el mostrador viene de ahí. Alguien oye «menos de 130» y cree que con 134 ya necesita pastilla. O alguien arrancó tratamiento en 160, bajó a 142 y piensa que ya llegó, porque pasó el aviso de 140. En las guías de ahora, la meta queda más baja que el umbral de 140 sobre 90 [3].',
        'Liborio está justo en ese segundo caso. Va en 142 con una tableta. Mejoró, y la curva sigue adelante.',
      ],
    },
    {
      titulo: 'Dónde está el aviso',
      parrafos: [
        'El primer aviso es fácil, porque ahí están de acuerdo. **Desde 140 sobre 90 confirmados**, medicamento y hábitos juntos, sin importar el riesgo. Lo dicen Europa y Estados Unidos [2,4].',
        'El segundo aviso está en 130 sobre 80, y ahí manda el riesgo. Es la razón de la clase anterior.',
        'Con riesgo alto, ambas tratan. Cambia el momento. La estadounidense empieza de una vez [4]. La europea da tres meses de hábitos y, si la presión sigue ahí, pasa al medicamento [2].',
        'Con riesgo bajo se separan un poco más. La estadounidense espera de tres a seis meses y, si sigue en 130 sobre 80 o más, propone medicamento [4]. La europea se queda con los hábitos y el control cada año [5].',
        'Fíjate en lo que comparten: nadie dice «espere a ver». Todos los caminos tienen una fecha. **Mandar a alguien a cambiar hábitos sin fecha de regreso es mandarlo a la casa.**',
        'Y con diabetes, enfermedad del riñón o un infarto, el aviso queda en 130 sobre 80 en las dos.',
      ],
    },
    {
      titulo: 'A cuánto se toma la curva',
      parrafos: [
        'Ahora la meta. Aquí las guías se parecen más de lo que se dice en los pasillos.',
        'La europea de cardiología pide una sistólica **de 120 a 129** para la mayoría, si la persona lo tolera. La diastólica, de 70 a 79, con menos certeza [2]. Es un rango, con piso y techo.',
        'La estadounidense pide **menos de 130 sobre 80**. Y anima a bajar de 120 cuando se puede y vale la pena [4].',
        'La otra sociedad europea, la ESH, pide menos de 130 sobre 80 hasta los setenta y nueve años, y no busca a propósito menos de 120 [3]. **KDIGO**, la guía del riñón, pide menos de 120 en la enfermedad renal, pero medida con toda la técnica [1].',
        'Hay una más nueva. Corea publicó la suya en 2026. Pide menos de 130 sobre 80 con riesgo alto y se conforma con menos de 140 sobre 90 cuando el riesgo es bajo o moderado [6].',
        'Si te quedas con un solo número para la mayoría, que sea **menos de 130 sobre 80**. En ese coinciden casi todas [3]. Lo demás se afina con la persona sentada al frente.',
      ],
    },
    {
      titulo: 'Quién probó el 120',
      parrafos: [
        '«¿Y eso quién lo probó?», pregunta Liborio. Buena pregunta para alguien que no le cree al velocímetro de otro.',
        'El primero fue **SPRINT**, con nueve mil personas de riesgo alto y sin diabetes. Un grupo buscó menos de 120 y el otro menos de 140. Los eventos graves bajaron **una cuarta parte**, y también las muertes. A cambio hubo más desmayos, más daño agudo del riñón y más problemas con el sodio y el potasio [7].',
        'Quedaba la duda de la gente mayor. En **STEP**, con personas de sesenta a ochenta años, quienes buscaron menos de 130 también tuvieron menos eventos [8].',
        'Quedaba la duda de la diabetes. La resolvieron dos ensayos en China. **ESPRIT** incluyó a personas con diabetes o con un derrame previo, y buscar menos de 120 volvió a ganar [9]. **BPROAD** se hizo solo con diabetes tipo 2: una quinta parte menos de eventos, con más presión baja y más potasio alto [10].',
        'Ponlo en personas, para no inflarlo. En ESPRIT, de cada mil tratadas con la meta baja durante poco más de tres años, unas **catorce** evitaron un evento. Unas **tres** tuvieron un desmayo grave de más [9]. Sale a favor, y no sale gratis.',
        'Hay un detalle que cambia todo. En SPRINT la presión se tomó con cinco minutos de reposo y promedio de tres tomas [4]. En un consultorio de afán el número sale más alto. Si persigues 120 con una toma mal hecha, terminas frenando de más.',
      ],
    },
    {
      titulo: 'Cuando se bloquean las llantas',
      parrafos: [
        '«Y si uno pisa el freno a fondo, ¿qué pasa?», le preguntas. Liborio mira a su mamá. «Se bloquean las llantas. Se va uno derecho».',
        'Le pides a Agripina que se siente cinco minutos y le tomas la presión: 128 sobre 62. Luego se para, y mides otra vez al minuto. **104 sobre 58.** Bajó veinticuatro puntos. Ella se agarra de la silla. «Así me pasa cuando voy al baño de noche», dice. Se cayó en marzo.',
        'Eso se llama **hipotensión ortostática**. Con síntomas, es una de las razones que las guías ponen para no perseguir la meta baja. Las otras son la fragilidad importante, una expectativa de vida corta y, para la europea, tener ochenta y cinco años o más [3].',
        'La sociedad europea de hipertensión pone números a la vejez. Después de los ochenta considera bien una sistólica de 140 a 150, y de 130 a 139 si se tolera [5]. La edad sola tampoco decide. Hay personas de ochenta y dos que suben lomas, y su meta puede ser la de cualquiera.',
        '¿Qué haces con Agripina? No le cambias la dosis en el mostrador. Le avisas a su equipo ese mismo día, con las dos presiones y la caída. Revisas qué toma: puede haber algo para dormir, para la próstata del esposo o para la tos que esté empujando hacia el piso. La persona frágil tiene su propia clase en la unidad cuatro.',
      ],
    },
    {
      titulo: 'Dos carros, dos velocidades',
      parrafos: [
        'Queda contestarle a Liborio. Lo haces con su oficio.',
        '«Usted lleva treinta toneladas y tiene buenos frenos. Le conviene entrar despacio a la curva, porque ya tuvo un aviso en el corazón. Su mamá va en un carro viejo, sin carga, por una calle mojada. Si le pisamos el freno igual que a usted, se va contra el andén».',
        'La meta de Liborio queda escrita: **de 120 a 129**, con la ESC. Con la estadounidense sería menos de 130, y no se contradicen. Está en 142, así que hace falta algo más que esperar. Primero revisas si se toma la tableta en carretera. Resulta que la deja los días de viaje, porque le dijeron que «hace orinar». Eso va en la nota para su médica, antes que cualquier dosis nueva.',
        'La de Agripina también queda escrita, y es una frase, no un número: «Que no se maree al pararse y que no se vuelva a caer. La cifra la define su médico esta semana». La guía ESC tiene una salida para esos casos: **tan baja como razonablemente se pueda** [2].',
        'Le entregas a cada uno su papel. Liborio los compara, y esta vez no pelea. «O sea que ella no está peor cuidada». No. Va a otra velocidad.',
        'Se demoran en llegar a la puerta. Él le da el brazo, espera a que se afirme, y solo entonces caminan.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Desde dónde se empieza el medicamento',
      alt: 'Tabla de umbrales de tratamiento según la presión en consultorio y el riesgo, en la ESC 2024 y la AHA/ACC 2025.',
      columnas: ['Presión en consulta', 'ESC 2024', 'AHA/ACC 2025'],
      filas: [
        ['140/90 o más', 'Medicamento y hábitos', 'Medicamento y hábitos'],
        ['130-139 u 80-89, riesgo alto', 'Hábitos 3 meses; si sigue, medicamento', 'Medicamento y hábitos'],
        ['130-139 u 80-89, riesgo bajo', 'Hábitos y control anual', 'Hábitos 3 a 6 meses; si sigue, medicamento'],
        ['120-129, sin más', 'Hábitos', 'Hábitos'],
      ],
      nota: 'El tramo de 130 a 139 es donde más se discute. Riesgo alto es enfermedad cardiovascular, diabetes, enfermedad renal o un cálculo por encima del límite de cada guía. Presiones confirmadas, no de una sola toma.',
      fuente: 'McCarthy et al. [2]; Zeniodi et al. [5]; Giacona y Vongpatanasin [4].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Hasta dónde se baja',
      alt: 'Tabla con la meta de presión de cinco guías y a quién se le aplica con cuidado.',
      columnas: ['Guía', 'Meta para la mayoría', 'Detalle'],
      filas: [
        ['ESC 2024', '120-129 / 70-79', 'Si se tolera'],
        ['AHA/ACC 2025', 'Menos de 130/80', 'Anima a menos de 120'],
        ['ESH 2023', 'Menos de 130/80', 'Desde los 80 años, 140-150'],
        ['KDIGO 2024', 'Sistólica menor de 120', 'Con enfermedad renal y técnica completa'],
        ['KSH 2026', 'Menos de 130/80', '140/90 si el riesgo es bajo o moderado'],
      ],
      nota: 'Lee el detalle antes de citar la meta. Casi toda discusión entre colegas viene de olvidar el detalle.',
      fuente: 'ERBP, 2026 [3]; Zeniodi et al. [5]; Awdishu et al. [1]; guía coreana, 2026 [6].',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Cuánto bajaron los eventos con la meta más exigente',
      alt: 'Barras de reducción relativa de eventos: STEP 26 %, SPRINT 25 %, BPROAD 21 % y ESPRIT 12 %.',
      eje: 'Reducción relativa de eventos cardiovasculares',
      barras: [
        { etiqueta: 'STEP, 60 a 80 años', valor: 26, rotulo: '26 %', tono: 'bien' },
        { etiqueta: 'SPRINT, sin diabetes', valor: 25, rotulo: '25 %', tono: 'bien' },
        { etiqueta: 'BPROAD, diabetes tipo 2', valor: 21, rotulo: '21 %', tono: 'bien' },
        { etiqueta: 'ESPRIT, riesgo alto', valor: 12, rotulo: '12 %', tono: 'normal' },
      ],
      nota: 'No es un concurso. STEP comparó menos de 130 con menos de 150; los otros, menos de 120 con menos de 140. Además, contaron eventos distintos. En los cuatro hubo más efectos adversos de algún tipo, sobre todo presión baja o desmayos.',
      fuente: 'SPRINT [7], STEP [8], ESPRIT [9] y BPROAD [10].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Antes de felicitar por un 118, pídele que se pare',
      texto: 'Mide sentado y luego de pie, al minuto y a los tres minutos. Si la sistólica cae 20 o más, o la diastólica 10 o más, hay hipotensión ortostática. Con mareo o caídas, avisa ese mismo día y no cambies la dosis por tu cuenta.',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: 'Una meta con nombre propio',
      alt: 'Primero se revisa si hay mareo, fragilidad o edad muy avanzada; luego si hay enfermedad renal; y si no, se usa la meta general.',
      preguntas: [
        {
          pregunta: '¿Se marea al pararse, es frágil, tiene 85 años o más, o una expectativa de vida corta?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Meta individual, acordada con su equipo. Tan baja como la tolere, sin mareo ni caídas.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Sigue.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Tiene enfermedad renal crónica?',
          respuestas: [
            { cuando: 'Sí, y se mide con técnica completa', hacer: 'KDIGO: sistólica menor de 120, si la tolera.', tono: 'bien' },
            { cuando: 'Sí, pero la medición es de rutina', hacer: 'Menos de 130 sobre 80.', tono: 'bien' },
            { cuando: 'No', hacer: 'ESC: 120 a 129. AHA/ACC: menos de 130, y menos de 120 si se puede.', tono: 'bien' },
          ],
        },
      ],
      nota: 'El embarazo tiene sus propios números y va en la unidad 4.',
      fuente: 'ERBP, 2026 [3]; Awdishu et al., 2025 [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: [1, 2],
      pregunta: 'Mujer de 45 años, promedio 136 sobre 84, riesgo bajo. Su compañera dice: «Pasó de 130, necesita pastilla ya». ¿Qué contestas?',
      opciones: [
        { texto: 'Que sí, porque la meta de las guías es quedar por debajo de 130.', correcta: false, retro: 'Está usando la meta como si fuera el umbral. Con riesgo bajo, 136 no obliga a empezar de una vez.' },
        { texto: 'Que empieza por los hábitos, con una fecha para volver a medir.', correcta: true, retro: 'En las dos guías. La estadounidense revisa a los tres o seis meses y ahí considera medicamento. La europea sigue con hábitos mientras el riesgo sea bajo.' },
        { texto: 'Que no haga nada hasta que marque 140 sobre 90.', correcta: false, retro: 'Hay mucho por hacer antes: sal, peso, actividad, alcohol y volver a medir. Y hace falta una fecha.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un colega quiere aplicar «menos de 120, como en SPRINT» con la presión que toman en la fila, de pie. ¿Cuál es el problema?',
      opciones: [
        { texto: 'Que en SPRINT la presión se tomó con reposo y promedio de tres.', correcta: true, retro: 'Con una toma de afán el número sale más alto. Persigues 120 y la persona, en realidad, puede estar en 108.' },
        { texto: 'Que SPRINT fue un estudio muy pequeño para sacar conclusiones.', correcta: false, retro: 'Tuvo más de nueve mil personas. El tamaño no es el problema.' },
        { texto: 'Que SPRINT no encontró ningún beneficio por debajo de 140.', correcta: false, retro: 'Sí lo encontró: una cuarta parte menos de eventos y menos muertes.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Un medicamento para esta conversación', texto: 'El amlodipino suele aparecer cuando falta un tramo para llegar a la meta. Repasa su ficha antes de la unidad 2.', boton: 'Abrir la ficha', ruta: '/vademecum/amlodipino' },
    { titulo: 'Decide tú', texto: 'Practica con casos: di primero el umbral, luego la meta, y después mira la respuesta.', boton: 'Ver casos', ruta: '/casos-clinicos/hipertension-arterial' },
  ],
  ejemploResuelto: {
    titulo: 'El umbral y la meta de Dagoberto',
    enunciado: 'Dagoberto tiene 58 años y diabetes tipo 2. Su promedio es 134/82, confirmado en la casa. No toma nada para la presión, no se marea y camina sin problema. ¿Necesita medicamento? ¿A cuánto debe llegar?',
    pasos: [
      { titulo: 'Ubica el riesgo', accion: 'Diabetes: riesgo alto en las dos guías.', porque: 'No hace falta calculadora. El umbral que le toca es 130 sobre 80, no 140 sobre 90.' },
      { titulo: 'Aplica el umbral', accion: 'AHA/ACC 2025: medicamento desde ya. ESC 2024: tres meses de hábitos y, si sigue en 130/80 o más, medicamento.', porque: 'Está por encima del aviso en las dos. Solo cambia cuándo se empieza a frenar.' },
      { titulo: 'Busca razones para aflojar', accion: 'Ni mareo, ni fragilidad, ni edad muy avanzada. Lo compruebas midiéndolo de pie.', porque: 'La meta exigente es para quien la tolera. Se revisa antes, no después de una caída.' },
      { titulo: 'Escribe la meta', accion: 'ESC: 120 a 129 sobre 70 a 79. AHA/ACC: menos de 130/80 y, si se puede, menos de 120.', porque: 'Con diabetes, el ensayo BPROAD respalda bajar más, con vigilancia del potasio y de la presión baja.' },
    ],
    conclusion: 'Necesita tratamiento según las dos guías, con tres meses de diferencia. Su umbral fue 130 sobre 80. Su meta es más baja que su umbral, y por eso «ya bajó de 130» no significa que se pueda suspender.',
  },
  practica: {
    titulo: 'Cuatro notas para cuatro personas',
    objetivo: [2, 3, 4],
    enunciado: 'Escribe umbral cumplido o no, y la meta, para cada persona. Uno: 52 años, promedio 152/94, riesgo bajo. Dos: 66 años, infarto hace un año, 132/78. Tres: 90 años, vive en un hogar geriátrico, se ha caído tres veces, 126/60 con dos medicamentos. Cuatro: 60 años, enfermedad renal, 128/76 medida con toda la técnica.',
    preguntas: [
      '¿A quién se le empieza medicamento sin discutir el riesgo?',
      '¿Quién está cerca y aun así pasa el aviso?',
      '¿Quién necesita que revisen si sobra tratamiento?',
      '¿En quién dos guías dan metas distintas?',
    ],
    pistas: [
      'Un solo número basta para cruzar el umbral.',
      'Pregúntate a quién se le están bloqueando las llantas.',
    ],
    solucion: [
      'Uno: pasa de 140 sobre 90. Medicamento y hábitos en las dos guías, aunque su riesgo sea bajo. Meta: 120 a 129 con la ESC, o menos de 130/80 con la AHA/ACC.',
      'Dos: con infarto previo el aviso está en 130 sobre 80, y basta con la sistólica de 132. La estadounidense trata ya; la europea, si sigue así después de tres meses. En la práctica, casi siempre toma ya algún medicamento por su corazón que también baja la presión: revisa cuál.',
      'Tres: 90 años, fragilidad y caídas. Meta individual. Se le mide de pie, se avisa a su equipo y se pregunta si algún medicamento sobra. No se busca bajarla más.',
      'Cuatro: la ESC lo daría por logrado, porque está entre 120 y 129. KDIGO pediría menos de 120 con esa misma medición, si lo tolera. Se conversa con su equipo: ya está cerca, y hay que mirar potasio, creatinina y mareo antes de sumar algo.',
    ],
  },
  caso: {
    titulo: 'La enfermera del hogar',
    objetivo: [3, 4],
    contexto: 'Una enfermera de un hogar geriátrico te consulta. Rudesindo, de 86 años, camina con ayuda y se marea en las mañanas. Sentado está en 134/70. De pie, en 108/62. Toma dos medicamentos para la presión. Un visitante leyó que «la meta nueva es menos de 130» y pide que le suban la dosis.',
    pregunta: '¿Qué recomiendas?',
    opciones: [
      { texto: 'Subir la dosis, porque 134 pasa de la meta de todas las guías actuales.', correcta: false, retro: 'Al ponerse de pie cae 26 puntos. Bajar más es buscar una fractura. Las guías hacen excepción para él.' },
      { texto: 'No subirla. Avisar hoy a su médico con las dos presiones y el mareo.', correcta: true, retro: 'Tiene edad avanzada, fragilidad y caída de la presión con síntomas. Lo que toca es revisar si sobra algo, y eso lo decide quien formula, con tus datos.' },
      { texto: 'Suspenderle los dos medicamentos desde esta noche.', correcta: false, retro: 'Quitar todo de golpe también tiene riesgo. Se ajusta con su médico y se vigila.' },
      { texto: 'Dejar todo igual, porque sentado se ve bien.', correcta: false, retro: 'Sentado se ve bien y de pie se cae. El problema está en la segunda medición.' },
    ],
  },
  errores: [
    { error: 'Usar la meta como umbral: «pasó de 130, necesita pastilla».', correccion: 'Entre 130 y 139 decide el riesgo. La meta es para quien ya está en tratamiento.' },
    { error: 'Suspender el tratamiento porque «ya bajó de 140».', correccion: 'Bajó gracias al tratamiento, y la meta queda más abajo. Se mantiene.' },
    { error: 'Perseguir menos de 120 con una toma apurada.', correccion: 'Esa meta viene de presiones medidas con reposo y promedio. Sin técnica, se frena de más [4].' },
    { error: 'Dejar alta la presión de alguien solo porque es mayor.', correccion: 'La edad sola no decide. Se mira si es frágil, si se marea y qué quiere. En STEP, personas de 60 a 80 años se beneficiaron [8].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Define umbral y meta en una frase cada uno.', respuesta: 'Umbral: la presión desde la que se empieza un medicamento. Meta: la presión a la que se quiere llegar y en la que conviene quedarse.' },
    { objetivo: 2, pregunta: '¿Desde qué valor tratan las dos guías a todo el mundo?', respuesta: 'Desde 140 sobre 90 confirmados. Con riesgo alto, ambas miran desde 130 sobre 80.' },
    { objetivo: 2, pregunta: 'Riesgo bajo y 134 sobre 84. ¿Qué cambia entre la ESC y la AHA/ACC?', respuesta: 'Las dos empiezan por los hábitos. La AHA/ACC propone medicamento si persiste a los tres o seis meses. La ESC sigue con hábitos y control cada año.' },
    { objetivo: 3, pregunta: '¿En qué meta coinciden casi todas las guías para la mayoría?', respuesta: 'En menos de 130 sobre 80. La ESC le pone piso en 120. La AHA/ACC anima a menos de 120.' },
    { objetivo: 4, pregunta: 'Nombra tres situaciones que piden una meta más suave.', respuesta: 'Hipotensión ortostática con síntomas, fragilidad importante, expectativa de vida corta. La ESC agrega tener 85 años o más.' },
  ],
  resumen: [
    'El umbral dice desde dónde se empieza. La meta dice dónde hay que quedar, y es más baja.',
    'Desde 140 sobre 90 se trata a todos. Desde 130 sobre 80, a quien tiene riesgo alto.',
    'La ESC busca de 120 a 129. La AHA/ACC, menos de 130 sobre 80, y menos de 120 si se puede.',
    'Bajar más protege más, con un precio: presión baja, desmayos, riñón y potasio.',
    'Mareo al pararse, fragilidad o 85 años o más piden una meta individual.',
  ],
  referencias: [awdishu, mccarthy, erbp, giacona, zeniodi, ksh, sprint, step, esprit, bproad, bplttc],
  keywords: ['meta de presión arterial', 'umbral de tratamiento', 'ESC 2024', 'AHA/ACC 2025', 'SPRINT', 'ESPRIT', 'BPROAD', 'hipotensión ortostática'],
};
