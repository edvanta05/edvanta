/**
 * Fuentes abiertas y leídas el 22-dic-2026, todas en PubMed / PubMed Central:
 *   texto completo: consenso ADA/EASD 2026, Lebovitz 2019, Sola 2015,
 *     Sherifali 2010, McIntosh 2011, Shi 2023 y
 *     GRADE 2022;
 *   resumen: ADOPT 2006, CAROLINA 2019 y Tsapas 2020.
 *
 * El cambio de 2026 se cita del consenso ADA/EASD, que se leyó completo. La
 * sección 9 de los Standards of Care 2026 no se pudo abrir en esta tarea y
 * por eso no está entre las referencias.
 *
 * Las reducciones de HbA1c del gráfico son las que Sherifali escribe con «∼»
 * en su texto: metformina 1 (hasta 1.500 mg), inhibidores de DPP-4 0,75
 * (100 mg o más), pioglitazona 1 (30 mg) y sulfonilureas 1,25 (glimepirida
 * de 8 mg o más). No trae intervalos por familia; por eso no se dibujan.
 * No hay más cálculos: las cifras se copiaron de cada fuente.
 */
export default {
  titulo: 'Introducción a la unidad: antidiabéticos orales clásicos y su lugar en 2026',
  estiloCitas: 'vancouver',
  duracion: 20,
  gancho: {
    titulo: 'Tres fórmulas en una mañana',
    texto: 'Nelson maneja taxi y viene por su glimepirida. A Amparo, que tiene insuficiencia cardíaca, le acaban de formular pioglitazona. Rodrigo tuvo un infarto el año pasado y recoge su metformina de siempre. Los tres medicamentos son conocidos, vienen en tabletas y bajan la glucosa. Sin embargo, una de esas fórmulas no debería salir de la farmacia sin una llamada, otra pide una pregunta y a la tercera le falta algo. Al terminar esta clase sabrás cuál es cuál.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un profesional de bata blanca muestra un frasco a cinco compañeros de uniforme en una farmacia; una de ellas toma notas.',
      pie: 'Conocer las familias permite que todo el equipo haga las mismas preguntas ante una fórmula.',
    },
    {
      tipo: 'lamina', despuesDe: 1, src: '/img/clases/introduccion-orales.svg', ancho: 600, alto: 640,
      alt: 'La metformina actúa en el hígado, la sulfonilurea en el páncreas, la pioglitazona en la grasa y el músculo, y el inhibidor de DPP-4 en las señales que van del intestino al páncreas.',
      pie: 'Al centro, la sangre con glucosa (hexágonos). El hígado la aporta y el músculo la retira. Las gotas son insulina y los puntos morados, las señales del intestino.',
    },
  ],
  activacion: [
    {
      pregunta: 'Si dos medicamentos bajan igual la HbA1c, ¿da lo mismo cuál tome la persona?',
      respuesta: 'No. Pueden diferir en hipoglucemia, peso, efecto sobre el corazón y el riñón, y costo. Esas diferencias suelen decidir más que la glucosa.',
    },
    {
      pregunta: 'Una persona con diabetes tuvo un infarto y su HbA1c está en la meta. ¿Hay algo que revisar en su tratamiento?',
      respuesta: 'Sí. Hay fármacos que reducen infartos, hospitalizaciones o muertes, y se recomiendan aunque la HbA1c esté bien. Lo verás en la sección 4.',
    },
  ],
  objetivos: [
    'Ubicar en qué órgano actúa cada una de las cuatro familias clásicas.',
    'Comparar cuánto bajan la HbA1c y qué hacen con la hipoglucemia y el peso.',
    'Explicar qué cambió en 2026 para quien tiene enfermedad del corazón o del riñón.',
    'Revisar cualquier fórmula de antidiabéticos con cinco preguntas.',
  ],
  conceptos: [
    { icono: 'Layers', termino: 'Las cuatro familias clásicas', definicion: 'Metformina, sulfonilureas (glibenclamida, gliclazida, glimepirida), pioglitazona e inhibidores de DPP-4 (los que terminan en «gliptina»). Todas se toman por la boca.' },
    { icono: 'Network', termino: 'Incretinas', definicion: 'Hormonas del intestino, como GLP-1 y GIP. Piden al páncreas más insulina solo cuando la glucosa está alta [1].' },
    { icono: 'Droplets', termino: 'Inhibidor de SGLT2 (iSGLT2)', definicion: 'Tableta que hace salir glucosa por la orina [1]. Es la familia que termina en «gliflozina».' },
    { icono: 'Syringe', termino: 'Agonista de GLP-1', definicion: 'Fármaco que imita a la incretina GLP-1, como la semaglutida. Casi todos se inyectan.' },
    { icono: 'Timer', termino: 'Durabilidad', definicion: 'Cuánto tiempo mantiene un fármaco la glucosa controlada antes de necesitar otro.' },
  ],
  mapa: {
    centro: 'Orales clásicos en 2026',
    ramas: [
      { titulo: 'Dónde actúan', icono: 'Target', nodos: ['Hígado: metformina', 'Páncreas: sulfonilureas', 'Incretinas: inhibidores de DPP-4', 'Grasa y músculo: pioglitazona'] },
      { titulo: 'Qué cuestan al cuerpo', icono: 'Scale', nodos: ['Hipoglucemia: sulfonilureas', 'Peso: sulfonilureas y pioglitazona', 'Líquidos: pioglitazona'] },
      { titulo: 'Qué va primero', icono: 'ShieldCheck', nodos: ['Corazón o riñón enfermos', 'iSGLT2 o agonista de GLP-1', 'Con o sin metformina'] },
      { titulo: 'Cuándo sirven', icono: 'CheckCircle2', nodos: ['Riesgo bajo', 'No tolera los nuevos', 'No puede conseguirlos'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cuatro familias, cuatro lugares del cuerpo',
      parrafos: [
        'En la diabetes tipo 2 la insulina no alcanza para vencer la resistencia del cuerpo [2]. Cada familia ataca ese problema por un lugar distinto. Si recuerdas el lugar, puedes deducir buena parte de sus efectos.',
        'La **metformina** trabaja sobre todo en el **hígado**: mejora allí la respuesta a la insulina y apenas cambia la de los demás tejidos [2]. No obliga al páncreas a trabajar más.',
        'Las **sulfonilureas** trabajan en el **páncreas**. Se unen a la célula beta y la hacen soltar insulina, **esté como esté la glucosa** [3]. Por eso necesitan un páncreas que todavía produzca insulina, y por eso pueden bajar la glucosa de más.',
        'Los **inhibidores de DPP-4** alargan la vida de las **incretinas**. El páncreas responde con más insulina y menos glucagón, pero solo cuando la glucosa está alta [1]. Es un empujón con freno incorporado.',
        'La **pioglitazona** empieza en la **grasa**. Guarda allí los lípidos que estorbaban en el hígado y en el músculo, y así la insulina propia vuelve a funcionar mejor [2].',
      ],
    },
    {
      titulo: 'Cuánto bajan la HbA1c y cuánto dura',
      parrafos: [
        'Una revisión de 61 ensayos comparó cada familia con placebo. La mayoría bajó la HbA1c entre **0,5 y 1,25 puntos**, y casi todo el efecto se vio en los primeros 3 a 6 meses [4]. Si a los tres meses la HbA1c no se movió, revisa la adherencia antes de culpar al fármaco.',
        'Las diferencias entre familias son menores de lo que se cree. Agregadas a metformina, todas bajaron entre 0,6 y 1,0 puntos, sin una ganadora clara [5]. También importa el punto de partida: quien empieza con la HbA1c más alta suele bajar más [4].',
        'El efecto tampoco es eterno. En el ensayo ADOPT, el control con un solo fármaco se perdió antes con glibenclamida que con metformina [6]. En GRADE, con más de 5.000 personas que ya tomaban metformina, **el 71 % no pudo mantener la HbA1c por debajo de 7 %** en cinco años, aunque recibió un segundo fármaco [7].',
        'Explícaselo así a la persona: necesitar otro medicamento con los años no significa que haya fallado. Es la evolución esperada de la enfermedad.',
      ],
    },
    {
      titulo: 'Hipoglucemia y peso: lo que la persona nota',
      parrafos: [
        'Aquí las familias sí se separan. Entre las clásicas, **las sulfonilureas son las que causan hipoglucemia** por sí solas [1]. En el ensayo CAROLINA la tuvo el 37,7 % de quienes tomaron glimepirida y el 10,6 % de quienes tomaron linagliptina, en unos seis años [8].',
        'Las hipoglucemias graves son mucho menos frecuentes, pero siguen el mismo patrón. En GRADE las tuvo el 2,2 % con glimepirida y el 0,7 % con sitagliptina [7]. El peligro crece en personas frágiles o mayores que viven solas [1]. También merece atención quien maneja o trabaja en alturas.',
        'Con el peso pasa algo parecido. Frente al tratamiento habitual, las personas con pioglitazona o rosiglitazona pesaron en promedio 2,8 kg más, y con sulfonilureas, 1,8 kg más [9]. La metformina y los inhibidores de DPP-4 son casi neutros [1]. Con pioglitazona, parte de ese aumento es líquido retenido [2].',
      ],
    },
    {
      titulo: 'Corazón y riñón: lo que cambió la elección',
      parrafos: [
        'Durante años la metformina fue el primer paso para casi todos: es eficaz, barata y rara vez causa hipoglucemia [1]. El consenso de 2026 de las asociaciones americana y europea de diabetes (**ADA y EASD**) cambió la primera pregunta. Ya no es «¿cuánto está la HbA1c?», sino «**¿qué órganos hay que proteger?**».',
        'Si la persona tiene **enfermedad cardiovascular, insuficiencia cardíaca o enfermedad renal crónica (ERC)**, van primero un **iSGLT2**, un **agonista de GLP-1** o los dos, elegidos entre los que demostraron beneficio. Se indican **tome o no metformina**, y aunque no necesite bajar más la glucosa [1]. En la insuficiencia cardíaca la prioridad es el iSGLT2 [1].',
        'La razón está en los resultados. En un análisis de 816 ensayos, las dos familias redujeron la mortalidad, y los iSGLT2 disminuyeron las hospitalizaciones por insuficiencia cardíaca y la falla renal [9]. Ninguna familia clásica reúne esos beneficios [1]. La pioglitazona, además, **aumentó** las hospitalizaciones por insuficiencia cardíaca [9].',
        'Queda una duda honesta. Que el beneficio no dependa de la metformina se dedujo de subgrupos, no de ensayos hechos para probarlo. Por eso el consenso acepta que algunos médicos prefieran conservarla [1]. **«Con o sin metformina» no quiere decir «hay que quitarla».**',
      ],
    },
    {
      titulo: 'Cuándo un clásico sigue siendo buena opción',
      parrafos: [
        'El consenso propone para la mayoría un iSGLT2 o un agonista de GLP-1 desde temprano. También reconoce que los clásicos, en especial la metformina, conservan su valor [1]. Hay tres situaciones frecuentes.',
        '**Riesgo bajo.** Con glucosa apenas elevada, poco exceso de peso y ningún órgano afectado, se puede avanzar paso a paso [1]. En personas con riesgo cardiovascular bajo, una comparación de cientos de ensayos no encontró diferencias entre fármacos en los desenlaces vasculares [10].',
        '**Los nuevos no se toleran o están contraindicados.** Entonces se elige entre los clásicos según eficacia y efectos adversos. Un inhibidor de DPP-4, por ejemplo, encaja en una persona mayor con glucosa levemente alta o con mucho riesgo de hipoglucemia [1].',
        '**No hay acceso.** Un fármaco excelente que no se consigue no protege a nadie. El consenso clasifica como de bajo costo la metformina, las sulfonilureas y la pioglitazona, y pide reservar los más caros, si no alcanzan para todos, a quienes tienen mayor riesgo [1]. Es una clasificación internacional: en Colombia confirma cobertura, disponibilidad y precio **antes** de proponer un cambio.',
      ],
    },
    {
      titulo: 'Cinco preguntas ante cualquier fórmula',
      parrafos: [
        'No necesitas memorizar todas las guías para detectar un problema. Necesitas hacer siempre las mismas preguntas, en el mismo orden. La primera busca lo que **falta** en la fórmula. Las tres siguientes, lo que **sobra** o hace daño. La última, lo que impide que funcione en la vida real.',
        'Tu papel es preguntar, registrar y contactar al médico con una propuesta concreta. No cambias la fórmula por tu cuenta, y nadie debería dejar un antidiabético sin tener claro qué lo reemplaza.',
        'En las próximas clases verás a fondo la dosis y la seguridad de la metformina, los inhibidores de DPP-4, y las sulfonilureas con la pioglitazona. La unidad cierra con un caso para aplicar las cinco preguntas. En todas ellas volverás a la tabla comparativa de esta clase [1].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Cuánto baja la HbA1c cada familia frente a placebo',
      alt: 'Todas bajan cerca de un punto de HbA1c: las sulfonilureas 1,25, la metformina y la pioglitazona 1, y los inhibidores de DPP-4 0,75.',
      eje: 'Puntos porcentuales de HbA1c que baja frente a placebo. Valores aproximados.',
      barras: [
        { etiqueta: 'Sulfonilureas', valor: 1.25, rotulo: 'cerca de 1,25', tono: 'normal' },
        { etiqueta: 'Metformina', valor: 1, rotulo: 'cerca de 1', tono: 'normal' },
        { etiqueta: 'Pioglitazona', valor: 1, rotulo: 'cerca de 1', tono: 'normal' },
        { etiqueta: 'Inhibidores de DPP-4', valor: 0.75, rotulo: 'cerca de 0,75', tono: 'normal' },
      ],
      nota: 'La cifra de las sulfonilureas viene de pocos ensayos y con glimepirida en dosis altas. No son comparaciones directas entre familias.',
      fuente: 'metanálisis de Sherifali y colaboradores [4].',
    },
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'A cuántas personas les dejó de alcanzar un solo fármaco',
      alt: 'A los cinco años, el tratamiento con un solo fármaco falló en el 34 % con glibenclamida, el 21 % con metformina y el 15 % con rosiglitazona.',
      eje: 'Porcentaje acumulado de personas en quienes falló el tratamiento a los 5 años.',
      barras: [
        { etiqueta: 'Glibenclamida', valor: 34, rotulo: '34 %', tono: 'alerta' },
        { etiqueta: 'Metformina', valor: 21, rotulo: '21 %', tono: 'normal' },
        { etiqueta: 'Rosiglitazona', valor: 15, rotulo: '15 %', tono: 'normal' },
      ],
      nota: 'La rosiglitazona es de la misma familia que la pioglitazona. El ensayo no estudió la pioglitazona.',
      fuente: 'ensayo ADOPT [6].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'Para no confundirlas',
      texto: 'Pregúntate si el fármaco obliga al páncreas a soltar insulina **aunque la glucosa esté baja**. Si la respuesta es sí, puede causar hipoglucemia por sí solo. Entre las cuatro familias, solo lo hacen las **sulfonilureas**.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Los cuatro clásicos frente a los dos que protegen',
      alt: 'Los cuatro clásicos bajan la HbA1c, pero solo los inhibidores de SGLT2 y los agonistas de GLP-1 protegen a la vez el corazón y el riñón.',
      columnas: ['Familia', 'Baja la HbA1c', 'Hipoglucemia', 'Peso', 'Corazón', 'Riñón'],
      filas: [
        ['Metformina', 'Mucho', 'No', 'Neutro o baja un poco', 'Posible beneficio', 'Neutra. **No usar con TFG menor de 30**'],
        ['Sulfonilureas', 'Mucho', '**Sí**', 'Sube', 'Neutras', 'Neutras. Evitar glibenclamida en ERC'],
        ['Pioglitazona', 'Mucho', 'No', 'Sube', 'Posible beneficio en eventos cardiovasculares. **Aumenta la insuficiencia cardíaca**', 'Neutra. Suele evitarse porque retiene líquidos'],
        ['Inhibidores de DPP-4', 'Medio', 'No', 'Neutro', 'Neutros. Cautela con saxagliptina en insuficiencia cardíaca', 'Neutros. Ajustar la dosis, salvo linagliptina'],
        ['iSGLT2', 'Medio a mucho', 'No', 'Baja', '**Protegen**, también en insuficiencia cardíaca', '**Protegen**'],
        ['Agonistas de GLP-1', 'Mucho o más', 'No', 'Baja', '**Protegen** varios de ellos', '**Protegen** varios de ellos'],
      ],
      nota: '«No» quiere decir que el riesgo es mínimo cuando se usa sin insulina ni sulfonilurea. TFG: tasa de filtración glomerular, en ml/min/1,73 m².',
      fuente: 'resumen de la tabla 1 del consenso ADA/EASD 2026 [1].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Pioglitazona e insuficiencia cardíaca no van juntas',
      texto: 'Las hospitalizaciones por insuficiencia cardíaca fueron más frecuentes con su familia que con el tratamiento habitual: razón de probabilidades de 1,54, con intervalo de 1,27 a 1,88 [9]. Si ves esa combinación, **llama antes de entregar**.',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: 'Las cinco preguntas, en orden',
      alt: 'Ante cualquier fórmula se pregunta por el corazón y el riñón, la filtración renal, el riesgo de hipoglucemia, los líquidos y los huesos, y el acceso.',
      preguntas: [
        { pregunta: '¿Tiene enfermedad cardiovascular, insuficiencia cardíaca o ERC?', respuestas: [
          { cuando: 'Sí', hacer: 'Busca un iSGLT2 o un agonista de GLP-1. Si no hay ninguno, pregunta al médico, sea cual sea la HbA1c.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Cuál es su TFG?', respuestas: [
          { cuando: 'Menos de 30', hacer: 'La metformina no se usa. Contacta al médico antes de entregar.', tono: 'alto' },
          { cuando: '30 a 44', hacer: 'Revisa la dosis de metformina y la de los demás fármacos.', tono: 'alerta', sigue: true },
          { cuando: '45 o más', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Una hipoglucemia sería peligrosa para esta persona?', respuestas: [
          { cuando: 'Sí: es frágil, vive sola o maneja', hacer: 'Si hay una sulfonilurea, propón al médico una alternativa.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Si hay una sulfonilurea, enseña a reconocer y tratar la hipoglucemia.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Hay insuficiencia cardíaca, hinchazón o fracturas?', respuestas: [
          { cuando: 'Sí', hacer: 'Con pioglitazona, llama al médico antes de entregar.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pasa a la última pregunta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Puede conseguirlo, pagarlo y tomarlo todos los días?', respuestas: [
          { cuando: 'No', hacer: 'Busca con el médico una opción que sí pueda sostener.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Entrega, explica y acuerda la fecha de la próxima HbA1c.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con el consenso ADA/EASD 2026 [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Lucía toma sitagliptina y su hermana toma glimepirida. Las dos se saltaron el almuerzo. ¿Por qué te preocupa más la hermana?',
      opciones: [
        { texto: 'Porque la glimepirida libera insulina aunque la glucosa ya esté baja.', correcta: true, retro: 'Eso es. Las dos familias terminan en el páncreas, pero la sitagliptina solo empuja cuando la glucosa está alta.' },
        { texto: 'Porque la sitagliptina actúa en el hígado y no toca la insulina.', correcta: false, retro: 'La que actúa sobre todo en el hígado es la metformina. La sitagliptina sí aumenta la insulina, pero según la glucosa.' },
        { texto: 'Porque la glimepirida retiene líquidos y la sitagliptina no lo hace.', correcta: false, retro: 'La retención de líquidos es propia de la pioglitazona. El problema de la glimepirida es la insulina que libera sin freno.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un hombre de 49 años tiene ERC con albúmina en la orina y TFG de 58. Toma metformina y su HbA1c es de 6,6 %. ¿Qué harías con su fórmula?',
      opciones: [
        { texto: 'Dejarla igual y revisarla cuando la HbA1c pase de 7 %.', correcta: false, retro: 'Esperar a la HbA1c es la regla antigua. Su riñón necesita protección hoy, aunque la glucosa esté bien.' },
        { texto: 'Proponer que cambien la metformina por una sulfonilurea.', correcta: false, retro: 'Con TFG de 58 la metformina se puede usar. La sulfonilurea no protege el riñón y agrega riesgo de hipoglucemia.' },
        { texto: 'Preguntar al médico por un iSGLT2, aunque esté en la meta.', correcta: true, retro: 'La ERC es una razón suficiente. El iSGLT2 se indica para proteger el riñón, con o sin metformina [1].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Conoce a uno de los que van primero', texto: 'La monografía de la semaglutida reúne indicaciones, dosis y precauciones de un agonista de GLP-1. Compárala con los clásicos de la tabla.', boton: 'Ver la monografía', ruta: '/vademecum/semaglutida' },
    { titulo: 'Practica un paso antes', texto: 'Óscar todavía no tiene diabetes, pero su cintura, su presión y su glucosa ya avisan. Resuelve su caso y decide qué hacer primero.', boton: 'Resolver el caso', ruta: '/casos-clinicos/sindrome-metabolico' },
  ],
  ejemploResuelto: {
    titulo: 'La fórmula de Rodrigo: ¿qué le falta?',
    enunciado: 'Rodrigo tiene 58 años y tuvo un infarto hace ocho meses. Toma metformina, la tolera bien y su HbA1c es de 6,8 %. Su TFG es de 82. No tiene insuficiencia cardíaca y nunca ha tenido hipoglucemias. Viene por su entrega mensual y dice: «Voy perfecto». Apliquemos las cinco preguntas.',
    pasos: [
      { titulo: 'Corazón y riñón', accion: 'Tiene **enfermedad cardiovascular** y en su fórmula no hay iSGLT2 ni agonista de GLP-1.', porque: 'Es el hallazgo principal. Con enfermedad cardiovascular se recomienda uno con beneficio demostrado, sin mirar la HbA1c [1].' },
      { titulo: 'TFG', accion: 'Con 82, la metformina **se puede mantener**.', porque: 'Está lejos de 45, donde se piensa en reducir la dosis, y de 30, donde se suspende [1].' },
      { titulo: 'Hipoglucemia, líquidos y huesos', accion: 'No toma sulfonilurea ni pioglitazona: **nada que retirar**.', porque: 'La metformina sola casi nunca causa hipoglucemia y no retiene líquidos.' },
      { titulo: 'Acceso', accion: 'Averigua si su EPS le cubre las opciones y si aceptaría una inyección.', porque: 'Llegar al médico con esa información evita una propuesta que después no se pueda cumplir.' },
    ],
    conclusion: 'La fórmula de Rodrigo no está mal: está incompleta. Le entregas la metformina y escribes al médico: «Infarto hace ocho meses, HbA1c 6,8 %, TFG 82, sin iSGLT2 ni agonista de GLP-1. ¿Considera agregar uno con beneficio cardiovascular?».',
  },
  practica: {
    titulo: 'La fórmula de Nelson', objetivo: [2, 4],
    enunciado: 'Nelson, el taxista, tiene 52 años. Toma metformina y glimepirida desde hace dos años. Su HbA1c es de 7,0 % y su TFG, de 91. No tiene enfermedad del corazón ni del riñón. Almuerza cuando puede. Cuenta que varias tardes le ha dado temblor y sudor frío al volante, y que subió dos kilos. Te pregunta si eso es «el azúcar alto».',
    preguntas: [
      '¿Qué fármaco explica mejor el temblor y el aumento de peso?',
      '¿Cuál de las cinco preguntas cambia más tu conducta?',
      '¿Qué haces hoy y qué le propones al médico?',
    ],
    pistas: [
      'Vuelve a la primera sección: uno de los dos libera insulina aunque no haya comida.',
      'Piensa en su oficio y en lo que pasa si el temblor llega en una avenida.',
      'La propuesta tiene dos partes: qué se retira y qué podría ocupar su lugar, según el acceso.',
    ],
    solucion: [
      '**La glimepirida.** Libera insulina aunque Nelson no haya almorzado, y su familia aumenta el peso [1,3]. Temblor y sudor frío hacen pensar en glucosa **baja**, no alta. Hay que confirmarlo con una glucometría durante el síntoma.',
      '**La tercera.** Una hipoglucemia al volante pone en peligro a Nelson y a otras personas. Las preguntas 1, 2 y 4 no muestran problemas, y la 5 servirá para escoger el reemplazo.',
      '**Hoy.** Mide la glucosa si tiene síntomas, explícale cómo reconocer y tratar una hipoglucemia y pídele que no maneje mientras los sienta. Comunícate con el médico el mismo día: los episodios se repiten.',
      '**La propuesta.** Reemplazar la glimepirida por una opción con riesgo mínimo de hipoglucemia. El consenso prefiere un iSGLT2 o un agonista de GLP-1; si no los puede conseguir, un inhibidor de DPP-4 no sube el peso [1].',
      'Si tu respuesta fue quitar la metformina, revisa la tabla: es la que no explica ninguno de los dos problemas.',
    ],
  },
  caso: {
    titulo: 'La fórmula de Amparo', objetivo: [3, 4],
    contexto: 'Amparo tiene 63 años, diabetes tipo 2 e insuficiencia cardíaca. Toma metformina y los medicamentos del corazón. Su HbA1c es de 8,2 % y su TFG, de 66. Le agregaron pioglitazona porque «es económica y no da hipoglucemia». Por las tardes se le hinchan los tobillos.',
    pregunta: '¿Qué haces con la fórmula de pioglitazona?',
    opciones: [
      { texto: 'Entregarla: no causa hipoglucemia, es económica y su HbA1c necesita bajar.', correcta: false, retro: 'Las tres razones son ciertas, pero falta la más importante. La pioglitazona retiene líquidos y aumenta el riesgo de insuficiencia cardíaca.' },
      { texto: 'Entregarla y pedirle que vuelva en un mes para mirar la hinchazón.', correcta: false, retro: 'Ya hay hinchazón e insuficiencia cardíaca. Vigilar un daño que se puede evitar no es un plan seguro.' },
      { texto: 'Sugerir glimepirida en su lugar, porque tampoco es costosa.', correcta: false, retro: 'Evita la retención de líquidos, pero suma hipoglucemia y peso, y no protege el corazón. Hay una opción mejor para ella.' },
      { texto: 'No entregarla aún y llamar al médico para proponerle un iSGLT2.', correcta: true, retro: 'Evitas el riesgo y propones lo que ella necesita. En la insuficiencia cardíaca el iSGLT2 es la prioridad, con o sin metformina [1]. Confirma antes si lo puede conseguir.' },
    ],
  },
  errores: [
    { error: 'Elegir el fármaco solo por cuánto baja la HbA1c.', correccion: 'Las familias se parecen en eso. Compara hipoglucemia, peso, corazón, riñón y acceso.' },
    { error: 'Creer que con la HbA1c en la meta no hay nada más que hacer.', correccion: 'Con enfermedad cardiovascular, insuficiencia cardíaca o ERC, el iSGLT2 o el agonista de GLP-1 se indica igual [1].' },
    { error: 'Entender «con o sin metformina» como una orden de suspenderla.', correccion: 'Solo significa que el beneficio de los otros no depende de ella. Si la tolera y su TFG lo permite, puede seguir [1].' },
    { error: 'Pensar que un medicamento económico es siempre peor.', correccion: 'Con riesgo bajo o sin acceso a otros, un clásico bien elegido es un buen tratamiento. Lo que no sirve es una fórmula que no se puede sostener.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En qué lugar del cuerpo actúa sobre todo cada familia clásica?', respuesta: 'La metformina, en el hígado. Las sulfonilureas, en el páncreas. Los inhibidores de DPP-4, en las incretinas del intestino. La pioglitazona, en la grasa, y con ello mejora el músculo y el hígado.' },
    { objetivo: 2, pregunta: '¿Cuánto baja la HbA1c un oral clásico y cuándo lo verás?', respuesta: 'Entre 0,5 y 1,25 puntos en promedio, con casi todo el efecto en los primeros 3 a 6 meses.' },
    { objetivo: 2, pregunta: '¿Cuál de las cuatro familias causa hipoglucemia por sí sola y cuáles suben de peso?', respuesta: 'Las sulfonilureas causan hipoglucemia. Suben de peso las sulfonilureas y la pioglitazona.' },
    { objetivo: 3, pregunta: 'Persona con insuficiencia cardíaca y HbA1c de 6,7 %: ¿necesita un iSGLT2?', respuesta: 'Se recomienda, porque la indicación es proteger el corazón. No depende de la HbA1c ni de que tome metformina.' },
    { objetivo: 4, pregunta: '¿Cuáles son las cinco preguntas?', respuesta: '¿Corazón o riñón enfermos? ¿Cuál es la TFG? ¿Una hipoglucemia sería peligrosa? ¿Hay insuficiencia cardíaca, hinchazón o fracturas? ¿Puede conseguirlo, pagarlo y tomarlo?' },
    { objetivo: 4, pregunta: 'Menciona tres situaciones en las que un clásico sigue siendo buena opción.', respuesta: 'Riesgo bajo y ningún órgano afectado, intolerancia o contraindicación a los nuevos, y falta de acceso a ellos.' },
  ],
  resumen: [
    'Cada familia actúa en un lugar: **hígado, páncreas, incretinas o grasa**. De ahí salen sus efectos.',
    'Bajan la HbA1c de forma parecida. Las separan la **hipoglucemia**, el **peso** y los **líquidos**.',
    'Con enfermedad cardiovascular, insuficiencia cardíaca o ERC van primero el **iSGLT2 o el agonista de GLP-1**, con o sin metformina.',
    'Los clásicos siguen siendo útiles con riesgo bajo, si los nuevos no se toleran o si no hay **acceso**.',
    'Ante cualquier fórmula, haz las **cinco preguntas** en el mismo orden.',
  ],
  referencias: [
    { cita: 'Davies MJ, Aroda VR, Bajaj M, ElSayed NA, Giorgino F, Green J, et al. Management of type 2 diabetes, 2026. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2027;70(1):60-116.', url: 'https://doi.org/10.1007/s00125-026-06855-7' },
    { cita: 'Lebovitz HE. Thiazolidinediones: the forgotten diabetes medications. Curr Diab Rep. 2019;19(12):151.', url: 'https://doi.org/10.1007/s11892-019-1270-y' },
    { cita: 'Sola D, Rossi L, Schianca GPC, Maffioli P, Bigliocca M, Mella R, et al. Sulfonylureas and their use in clinical practice. Arch Med Sci. 2015;11(4):840-8.', url: 'https://doi.org/10.5114/aoms.2015.53304' },
    { cita: 'Sherifali D, Nerenberg K, Pullenayegum E, Cheng JE, Gerstein HC. The effect of oral antidiabetic agents on A1C levels: a systematic review and meta-analysis. Diabetes Care. 2010;33(8):1859-64.', url: 'https://doi.org/10.2337/dc09-1727' },
    { cita: 'McIntosh B, Cameron C, Singh SR, Yu C, Ahuja T, Welton NJ, et al. Second-line therapy in patients with type 2 diabetes inadequately controlled with metformin monotherapy: a systematic review and mixed-treatment comparison meta-analysis. Open Med. 2011;5(1):e35-48.', url: 'https://pubmed.ncbi.nlm.nih.gov/22046219/' },
    { cita: 'Kahn SE, Haffner SM, Heise MA, Herman WH, Holman RR, Jones NP, et al. Glycemic durability of rosiglitazone, metformin, or glyburide monotherapy. N Engl J Med. 2006;355(23):2427-43.', url: 'https://doi.org/10.1056/NEJMoa066224' },
    { cita: 'GRADE Study Research Group. Glycemia reduction in type 2 diabetes — glycemic outcomes. N Engl J Med. 2022;387(12):1063-74.', url: 'https://doi.org/10.1056/NEJMoa2200433' },
    { cita: 'Rosenstock J, Kahn SE, Johansen OE, Zinman B, Espeland MA, Woerle HJ, et al. Effect of linagliptin vs glimepiride on major adverse cardiovascular outcomes in patients with type 2 diabetes: the CAROLINA randomized clinical trial. JAMA. 2019;322(12):1155-66.', url: 'https://doi.org/10.1001/jama.2019.13772' },
    { cita: 'Shi Q, Nong K, Vandvik PO, Guyatt GH, Schnell O, Rydén L, et al. Benefits and harms of drug treatment for type 2 diabetes: systematic review and network meta-analysis of randomised controlled trials. BMJ. 2023;381:e074068.', url: 'https://doi.org/10.1136/bmj-2022-074068' },
    { cita: 'Tsapas A, Avgerinos I, Karagiannis T, Malandris K, Manolopoulos A, Andreadis P, et al. Comparative effectiveness of glucose-lowering drugs for type 2 diabetes: a systematic review and network meta-analysis. Ann Intern Med. 2020;173(4):278-86.', url: 'https://doi.org/10.7326/M20-0864' },
  ],
  keywords: [
    'antidiabéticos orales', 'antidiabéticos orales clásicos', 'metformina 2026', 'consenso ADA EASD 2026', 'inhibidores de DPP-4',
    'sulfonilureas hipoglucemia', 'pioglitazona insuficiencia cardíaca', 'cuánto baja la HbA1c', 'tratamiento diabetes tipo 2 oral',
    'iSGLT2 con o sin metformina', 'curso farmacoterapia diabetes',
  ],
};
