/**
 * Fuentes abiertas el 22-dic-2026.
 *
 * Texto completo en PubMed Central (entero o las partes que se citan): Davies 2027 (consenso
 * ADA-EASD de 2026, metas), Battelino 2019 (tiempo en rango), Gong 2026 (reproduce en su
 * tabla 2 las metas de la ADA 2026 para personas mayores), Wascher 2026 (guía austriaca de lípidos, en alemán, reproduce los riesgos y
 * metas de la ESC 2025) y Biscetti 2021 (solo la figura).
 * Solo el resumen: ACCORD 2008, UKPDS 91 y BPROAD 2025.
 *
 * NO se pudieron abrir: las secciones 6, 10 y 13 de los Standards of Care de la ADA 2026.
 * Lo que se dice de la ADA 2026 en personas mayores viene de Gong, y así se cita.
 *
 * Donde las fuentes no dicen lo mismo:
 * - Presión: menos de 130/80 para la mayoría y máxima menor de 120 si el riesgo es alto
 *   (consenso). Otras guías aceptan menos de 140/90 en personas mayores.
 * - LDL: el consenso habla de actuar si sigue en 70 mg/dL o más con estatina; la ESC, de llegar
 *   a menos de 55 en riesgo muy alto.
 * - Tiempo en rango: 70 % equivale más o menos a 7 % en el consenso; en Dunn 2024 (leído, no
 *   citado), personas sin insulina con 7 % estaban en rango 84 % del tiempo.
 *
 * Cálculos: 70 % de 24 horas = 16 h 48 min; 4 % = 58 min; 1 % = 14 min; 9 % = 2 h 10 min.
 * Gráfico: UKPDS informa reducciones de 10 % (2 a 17) y 20 % (5 a 32); se dibujan como
 * razones de 0,90 (0,83 a 0,98) y 0,80 (0,68 a 0,95). Las personas de los casos son inventadas.
 */
export default {
  titulo: 'Metas glucémicas individualizadas: HbA1c, tiempo en rango y metas de riesgo cardiovascular',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. «¿Y en cuánto la debo tener?» Esa pregunta te la van a hacer mil veces. Lo cómodo sería responder siete, y seguir con el próximo de la fila. Hoy vas a ver por qué ese número le queda bien a una persona y le puede hacer daño a otra. Hablaremos de glucosa, de presión y de colesterol, porque las tres viajan juntas.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar qué meta le conviene a cada persona, por qué es esa y qué señales obligan a revisarla.',
  gancho: {
    titulo: 'El mismo siete',
    texto: 'Mauricio y Stella son vecinos en Manizales y vienen juntos. A los dos les salió la hemoglobina glicosilada en 7,0 %. Están felices, y con razón: les dijeron que esa era la meta. Mauricio tiene 48 años y toma metformina. Stella tiene 76, usa insulina dos veces al día y lleva unos días despertándose con la almohada mojada de sudor. Su nieta le puso un sensor de glucosa hace dos semanas. Stella te pasa el celular: «Mire a ver qué dice esto». El siete es el mismo. Las noches, no.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer mayor y una mujer adulta miran juntas una tableta en la mesa de la casa, con un cuaderno y un pastillero.',
      pie: 'Una meta que nadie en la casa entiende no se cumple. Se conversa con la persona y con quien la acompaña.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/cadera-fracturada-tras-una-caida.webp', ancho: 600, alto: 562,
      alt: 'Radiografía de la cadera izquierda. Una flecha negra señala el cuello del fémur, donde el hueso está partido.',
      pie: 'La cadera izquierda de una mujer de 89 años que se cayó. La flecha negra señala el cuello del fémur, partido. Ella no tenía diabetes, así que aquí no hay una hipoglucemia de por medio. La mostramos por lo que está en juego: en una persona mayor, una sola caída puede cambiarlo todo. Por eso una meta que provoca bajas de glucosa le cuesta más.',
      credito: { fuente: 'Huang Y, Kim S, Dharia A, et al. J Med Case Rep. 2013;7:65, figura 1', url: 'https://doi.org/10.1186/1752-1947-7-65', licencia: 'CC BY 2.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/placa-en-arteria-del-cuello.webp', ancho: 892, alto: 672,
      alt: 'Corte de arteria al microscopio, en tonos rosados y morados, con la pared muy engrosada.',
      pie: 'Un pedazo de arteria del cuello de una persona con diabetes, visto al microscopio. Todo ese grosor rosado es placa. La franja compacta que la cubre la mantiene estable; cuando se rompe, se forma un coágulo. La glucosa ayuda a que crezca, pero la presión y el colesterol también. Por eso no basta con una sola meta.',
      credito: { fuente: 'Biscetti F, Tinelli G, Rando MM, et al. Cardiovasc Diabetol. 2021;20:114, figura 1', url: 'https://doi.org/10.1186/s12933-021-01304-8', licencia: 'CC BY 4.0', cambios: 'Recorte: panel a.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Dos personas tienen la misma glicosilada. ¿Pueden haber vivido semanas completamente distintas?',
      respuesta: 'Sí. La glicosilada se comporta como un promedio. Alguien que pasa el día entre 120 y 180 puede dar lo mismo que alguien que va de 45 a 280. El promedio no muestra los extremos.',
    },
    {
      pregunta: 'Si bajar el azúcar es bueno, ¿por qué no bajarla al máximo en todo el mundo?',
      respuesta: 'Porque bajar tiene un costo: hipoglucemias, más medicamentos, más peso a veces. Hay personas que ganan años con ese esfuerzo y personas que solo reciben el daño.',
    },
  ],
  objetivos: [
    'Explicar qué muestra y qué esconde una hemoglobina glicosilada.',
    'Escoger una meta razonable según la edad, la salud, los medicamentos y lo que la persona quiere.',
    'Interpretar los datos principales de un sensor: tiempo en rango y tiempo por debajo.',
    'Integrar las metas de presión y de colesterol LDL en el mismo plan.',
    'Reconocer cuándo una meta quedó demasiado exigente y a quién avisar.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Meta individualizada', definicion: 'El valor que se busca en una persona concreta, según lo que puede ganar, lo que puede perder y lo que ella prefiere [1].' },
    { icono: 'Timer', termino: 'Tiempo en rango', definicion: 'Parte del día con la glucosa entre 70 y 180 mg/dL. Se mide con un sensor [2].' },
    { icono: 'AlertTriangle', termino: 'Tiempo por debajo', definicion: 'Parte del día con menos de 70 mg/dL. Por debajo de 54 mg/dL se cuenta aparte, porque el riesgo es mayor [2].' },
    { icono: 'Waves', termino: 'Variabilidad', definicion: 'Cuánto sube y baja la glucosa alrededor del promedio. La glicosilada no la muestra [2].' },
    { icono: 'Scale', termino: 'Sobretratamiento', definicion: 'Un control más estricto de lo que la persona necesita. Es frecuente en personas mayores que usan insulina o sulfonilureas [3].' },
  ],
  mapa: {
    centro: '¿En cuánto la debe tener?',
    ramas: [
      { titulo: 'Glucosa', icono: 'Droplet', nodos: ['HbA1c: el promedio', 'Tiempo en rango: el día', 'Hipoglucemia: el límite'] },
      { titulo: 'Más estricta si', icono: 'Target', nodos: ['Diabetes reciente', 'Muchos años por delante', 'Medicamentos sin hipoglucemia'] },
      { titulo: 'Más flexible si', icono: 'Leaf', nodos: ['Fragilidad o demencia', 'Enfermedad avanzada', 'Hipoglucemias'] },
      { titulo: 'Las otras dos', icono: 'Activity', nodos: ['Presión', 'Colesterol LDL'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que un promedio no cuenta',
      parrafos: [
        'Dicen que uno se puede ahogar en un río que tiene un metro de profundidad promedio. Con la glicosilada pasa igual. Resume los últimos dos o tres meses en un solo número. Es barata, no necesita ayuno y es la que mejor se ha estudiado para predecir el daño de los años. Pero no dice nada de las subidas ni de las bajadas [2].',
        'Abramos entonces el celular de Stella. Durante el día, su glucosa sube hasta 260. En la madrugada baja a 50 casi todas las noches. Entre la subida y la bajada, el promedio queda precioso: **siete**.',
        'Mauricio también aceptó ponerse un sensor por dos semanas. Su línea parece una loma suave. Nunca baja de 80 y rara vez pasa de 190. Mismo resultado, otra vida.',
        '¿Ves por qué no alcanza con felicitar? A Mauricio sí. A Stella hay que preguntarle por **la almohada mojada**.',
      ],
    },
    {
      titulo: '¿Y si la bajamos todo lo posible?',
      parrafos: [
        'La idea suena bien, y alguien la puso a prueba. En el estudio ACCORD participaron más de diez mil personas con diabetes de varios años y el corazón en riesgo. A la mitad la trataron para llevar la glicosilada **por debajo de 6 %**. A la otra mitad, para dejarla entre 7 y 7,9 %.',
        'Lo detuvieron antes de tiempo. En el grupo estricto murieron 257 personas, y en el otro, 203. Hubo más hipoglucemias graves y más aumento de peso [4]. Nadie esperaba eso.',
        'Ahora mira la otra cara. El estudio británico UKPDS trató temprano y con más intensidad a personas **recién diagnosticadas**. Las siguieron hasta 24 años después de terminar el ensayo. Quienes recibieron ese buen comienzo todavía tenían menos muertes y menos infartos [5].',
        '¿Se contradicen? No. Hablan de personas distintas. El beneficio de bajar la glucosa se demora años en llegar. El daño de una hipoglucemia llega esa misma noche [1]. Así que la pregunta útil no es cuál es la meta de la diabetes. Es **qué puede ganar esta persona, y qué puede perder**.',
      ],
    },
    {
      titulo: 'Cómo se escoge el número',
      parrafos: [
        'Partamos de la mayoría. Para un adulto que no está en embarazo y tiene por lo menos diez años de vida por delante, el consenso de 2026 considera razonable una glicosilada **entre 6,5 y 7 %, o menos** [1].',
        '¿Quién puede apuntar a 6,5 %? Quien la logra con hábitos o con medicamentos que no causan hipoglucemia. También las personas que empezaron con diabetes antes de los 40, porque van a convivir con ella muchos años [1]. Mauricio encaja casi perfecto: es joven, solo toma metformina y no tiene otras enfermedades.',
        '¿Y quién necesita más holgura? Las guías de personas mayores miran menos la cédula y más la vida diaria. ¿Se baña sola? ¿Recuerda si ya se aplicó la insulina? ¿Cuántas enfermedades tiene? Una persona mayor sana puede buscar menos de 7 a 7,5 %. Si tiene varias enfermedades o ya necesita ayuda, menos de 8 %. Y con demencia avanzada o una enfermedad terminal se deja de perseguir el número. Ahí lo que importa es **que no baje de más y que no tenga síntomas** [3].',
        'Fíjate en que aflojar no es rendirse. Es otra manera de cuidar.',
      ],
    },
    {
      titulo: 'Leer un sensor sin perderse',
      parrafos: [
        'Un reporte de sensor trae muchos colores y muchos números. Empieza siempre por el mismo sitio: **lo bajo**. ¿Cuánto tiempo pasa por debajo de 70? Lo recomendado es menos del 4 % del día, que son unos 58 minutos. En personas mayores o frágiles, menos del 1 %, unos 14 minutos [2].',
        'Después mira el centro. Para la mayoría se busca que **más del 70 %** del día esté entre 70 y 180. Eso son casi diecisiete horas. Si la persona es mayor o tiene alto riesgo, con más de la mitad del día alcanza [2].',
        'Y al final, lo alto. Eso preocupa, pero se corrige con calma. El orden no es casual. Si alguien arregla primero lo alto, sube la dosis, y empeora lo bajo.',
        'Dos cuidados más. Para confiar en el reporte hacen falta unos catorce días, con el sensor activo al menos el 70 % del tiempo [2]. Y conviene saber que estas metas las fijó un grupo de expertos. No hay ensayos largos que demuestren que tratar por tiempo en rango evita infartos o ceguera [2].',
        'Vuelve a Stella. Su reporte dice 58 % en rango. Para ella está bien. Pero también dice **9 % por debajo de 70**. Son más de dos horas cada noche. Ahí estaba el sudor.',
      ],
    },
    {
      titulo: 'La glucosa no viaja sola',
      parrafos: [
        'Muchas personas con diabetes no mueren por el azúcar. Mueren del corazón. Por eso, en la misma conversación entran la presión y el colesterol.',
        'La **presión**. La meta general es menos de 130 la máxima y menos de 80 la mínima. Cuando el riesgo del corazón o del riñón es alto, el consenso anima a buscar una máxima menor de 120 [1]. Eso viene de estudios como BPROAD, con más de doce mil personas con diabetes tipo 2. Con la meta de 120 hubo menos infartos, derrames y fallas del corazón. También hubo más mareos por presión baja y más potasio alto [6]. No es para todos, ni sin controles.',
        'El **colesterol LDL**. Después de los 40 años, a la mayoría se le recomienda una estatina, aunque el examen se vea normal [1]. ¿Hasta dónde bajarlo? Depende del riesgo. En riesgo alto, menos de 70. Si ya hubo un infarto, o hay daño del riñón o de la retina, la guía europea pide menos de 55 [7].',
        'Aquí las guías no usan las mismas palabras. El consenso de 2026 no exige un número único. Dice que, si el LDL sigue en 70 o más con la estatina, puede sumarse otro medicamento [1]. En la práctica apuntan al mismo lado: **mientras más riesgo, más bajo**.',
      ],
    },
    {
      titulo: 'La meta se conversa, no se entrega',
      parrafos: [
        'Una meta que la persona no entiende es un número en un papel. En personas mayores, las recomendaciones actuales piden empezar por una pregunta: **qué es lo que más le importa** [3]. A Stella no le preocupa la glicosilada. Le da miedo caerse y que la lleven a vivir a otra parte. Con esa respuesta ya sabes hacia dónde apuntar.',
        '¿Qué haces con ella hoy? Le enseñas a medirse si despierta sudando y a tratar la hipoglucemia. Le preguntas si cena y a qué hora se aplica la insulina. Y llamas al médico con los datos completos: 7,0 % de glicosilada, 9 % del tiempo por debajo de 70, siempre de madrugada. Propones revisar la dosis de la noche. **No la cambias tú**.',
        '¿Y Mauricio? Le das la buena noticia completa. Va muy bien, podría apuntar a 6,5 % sin peligro, y ahora hay que mirarle la presión y el LDL, que nadie le ha pedido desde hace año y medio.',
        'Tres semanas después volvieron los dos. A Stella le habían bajado la insulina de la noche. Su glicosilada quizá suba un poco. Pero duerme seca, y su nieta también duerme. **Eso era estar en la meta.**',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Dos sietes que no se parecen',
      alt: 'Mauricio y Stella tienen la misma hemoglobina glicosilada, pero Stella pasa más de dos horas al día con la glucosa baja.',
      origen: 'HbA1c de 7,0 % en los dos',
      nodos: [
        { icono: 'LineChart', titulo: 'Mauricio, 48 años, metformina', efecto: 'Loma suave', texto: 'Entre 80 y 190 casi todo el día. Nada por debajo de 70.', tono: 'bien' },
        { icono: 'Waves', titulo: 'Stella, 76 años, insulina', efecto: 'Montaña rusa', texto: 'Hasta 260 de día y cerca de 50 en la madrugada.', tono: 'alto' },
      ],
      resultado: 'El promedio es igual. El riesgo, no.',
    },
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Control intenso y muerte: depende de a quién y cuándo',
      alt: 'En ACCORD, el control muy estricto aumentó las muertes; en UKPDS, tratar con intensidad desde el diagnóstico las redujo a largo plazo.',
      eje: 'Riesgo de morir con control intenso frente al habitual. La línea es el intervalo del 95 %.',
      barras: [
        { etiqueta: 'ACCORD: años de diabetes y corazón en riesgo', valor: 1.22, min: 1.01, max: 1.46, rotulo: '1,22 (1,01–1,46)', tono: 'alto' },
        { etiqueta: 'UKPDS: recién diagnosticados, sulfonilurea o insulina', valor: 0.9, min: 0.83, max: 0.98, rotulo: '0,90 (0,83–0,98)', tono: 'bien' },
        { etiqueta: 'UKPDS: recién diagnosticados, metformina', valor: 0.8, min: 0.68, max: 0.95, rotulo: '0,80 (0,68–0,95)', tono: 'bien' },
      ],
      referencia: { valor: 1, texto: 'La línea punteada marca 1: el mismo riesgo en los dos grupos.' },
      nota: 'Son estudios de épocas, personas y metas diferentes. No se comparan entre sí: muestran que el momento importa. En UKPDS se cuenta el seguimiento posterior.',
      fuente: 'ACCORD [4] y UKPDS 91 [5].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Una meta para cada situación',
      alt: 'La meta de hemoglobina glicosilada va de 6,5 % en personas jóvenes y sanas hasta dejar de perseguir un número en personas muy frágiles.',
      columnas: ['Persona', 'HbA1c que se busca', 'Lo que más se cuida'],
      filas: [
        ['Menor de 40 al diagnóstico, o sin medicamentos que causen hipoglucemia', '6,5 % o menos', 'Que el buen control dure muchos años'],
        ['La mayoría de los adultos', '6,5 a 7 %, o menos', 'Prevenir daño en ojos, riñón y nervios'],
        ['Persona mayor sana e independiente', 'Menos de 7 a 7,5 %', 'Beneficio sin hipoglucemia'],
        ['Persona mayor con varias enfermedades o que necesita ayuda', 'Menos de 8 %', 'Caídas, confusión, hipoglucemia'],
        ['Demencia avanzada o enfermedad terminal', 'Sin número', 'Comodidad: ni hipoglucemia ni síntomas de azúcar alta'],
      ],
      nota: 'En el embarazo hay otras metas. Ninguna fila reemplaza la conversación con la persona.',
      fuente: 'consenso ADA-EASD de 2026 [1] y metas de la ADA 2026 para personas mayores, reproducidas por Gong [3].',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Las metas del sensor',
      alt: 'La mayoría busca más de 70 % del día en rango y menos de 4 % por debajo; las personas frágiles, más de 50 % y menos de 1 %.',
      columnas: ['Glucosa', 'La mayoría de los adultos', 'Personas mayores o de alto riesgo'],
      filas: [
        ['Menos de 70 mg/dL', 'Menos del 4 %', '**Menos del 1 %**'],
        ['Menos de 54 mg/dL', 'Menos del 1 %', 'El consenso no fija un número'],
        ['De 70 a 180 mg/dL', 'Más del 70 %', 'Más del 50 %'],
        ['Más de 180 mg/dL', 'Menos del 25 %', 'El consenso no fija un número'],
        ['Más de 250 mg/dL', 'Menos del 5 %', 'Menos del 10 %'],
      ],
      nota: 'Se lee en orden: primero las filas de glucosa baja. Los porcentajes son del día completo.',
      fuente: 'consenso internacional de tiempo en rango [2].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Una glicosilada muy buena también se investiga',
      texto: 'Si la persona es mayor, usa insulina o una sulfonilurea y tiene la glicosilada en 6 y algo, no la felicites todavía. Pregunta por sudor, confusión, caídas y noches raras.',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: '¿La meta que tiene le queda bien?',
      alt: 'Las hipoglucemias obligan a revisar la meta pronto; si no hay, se decide según la fragilidad y los medicamentos.',
      preguntas: [
        { pregunta: '¿Ha tenido hipoglucemias, caídas, confusión o sudor nocturno?', respuestas: [
          { cuando: 'Sí', hacer: 'Avisar al médico hoy con horas y valores. Si perdió el conocimiento, urgencias.', tono: 'alto' },
          { cuando: 'No', hacer: 'Mirar cómo es su vida diaria.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Necesita ayuda para vestirse, comer o tomar sus medicamentos?', respuestas: [
          { cuando: 'Sí', hacer: 'Proponer una meta más flexible y un esquema más simple.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Mirar con qué se trata.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Solo usa medicamentos que no causan hipoglucemia?', respuestas: [
          { cuando: 'Sí', hacer: 'Puede apuntar a 6,5 % si lo tolera bien.', tono: 'bien' },
          { cuando: 'No', hacer: 'Alrededor de 7 %, con atención a las bajas.', tono: 'normal' },
        ] },
      ],
      fuente: 'elaborado con las referencias 1, 2 y 3.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un hombre de 38 años, recién diagnosticado y sin otras enfermedades, toma solo metformina. Le dijeron que con 7,8 % «está bien, no se ponga estricto». ¿Qué opinas?',
      opciones: [
        { texto: 'Que es correcto, porque ACCORD mostró que ser estricto aumenta las muertes.', correcta: false, retro: 'ACCORD estudió personas con años de diabetes, corazón en riesgo y una meta por debajo de 6 %. Él no se les parece.' },
        { texto: 'Que se queda corto: tiene mucho por ganar y poco riesgo de hipoglucemia.', correcta: true, retro: 'Es joven, reciente y usa un medicamento que no causa hipoglucemia. Una meta de 6,5 % es razonable si la tolera.' },
        { texto: 'Que hace falta insulina de inmediato para llegar lo antes posible a 6 %.', correcta: false, retro: 'No hay ninguna señal de que la necesite ya, y una meta de 6 % no es lo que se propone. Primero se revisa el tratamiento actual.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Don Lázaro, de 81 años, usa insulina. Su sensor muestra 55 % en rango, 41 % por encima y 4 % por debajo de 70. ¿Qué te preocupa más?',
      opciones: [
        { texto: 'El 41 % por encima, porque es el número más grande del reporte.', correcta: false, retro: 'Es alto, pero no es lo urgente. Si se corrige subiendo la insulina, las bajas empeoran.' },
        { texto: 'El 55 % en rango, porque la meta es más del 70 % para todos.', correcta: false, retro: 'Para él la meta es más del 50 %. En ese punto cumple.' },
        { texto: 'El 4 % por debajo, porque a su edad debería ser menos del 1 %.', correcta: true, retro: 'Son casi 58 minutos diarios. En un adulto joven estaría en el límite. En él es demasiado, y se avisa.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Una mujer de 59 años con diabetes tuvo un infarto el año pasado. Glicosilada de 6,7 %, presión de 128/76 y LDL de 96 con atorvastatina. ¿Dónde está la mayor oportunidad?',
      opciones: [
        { texto: 'En el LDL: después de un infarto, 96 sigue siendo muy alto.', correcta: true, retro: 'Su riesgo es muy alto y la guía europea pide menos de 55. Se pregunta si toma la estatina a diario y se propone al médico ajustar.' },
        { texto: 'En la glicosilada: hay que bajarla de 6 % para proteger el corazón.', correcta: false, retro: 'Ese fue el camino de ACCORD, y no protegió. Su glicosilada ya está bien.' },
        { texto: 'En ninguna parte: los tres resultados se ven cerca de lo normal.', correcta: false, retro: 'Lo normal de un laboratorio no es la meta de alguien que ya tuvo un infarto.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Repasa la presión con un caso', texto: 'Mira cómo se fija la meta de presión y cómo se escoge el tratamiento, paso por paso.', boton: 'Abrir el caso', ruta: '/casos-clinicos/hipertension-arterial' },
    { titulo: 'Aprende a manejar una hipoglucemia', texto: 'Un caso para practicar qué hacer en el momento y qué cambiar después.', boton: 'Resolver el caso', ruta: '/casos-clinicos/hipoglucemia' },
  ],
  ejemploResuelto: {
    titulo: 'La meta de doña Oliva',
    enunciado: 'Doña Oliva tiene 79 años. Vive sola en Popayán, cocina, va a misa y lleva sus cuentas. Tiene diabetes hace doce años, presión alta controlada y nada más. Toma metformina y linagliptina. Su glicosilada es de 7,3 %. Su hijo está molesto: leyó que debe estar en 6,5 %. Una vecina le dijo lo contrario, que a esa edad «hasta 8,5 está bien». ¿Quién tiene razón?',
    pasos: [
      { titulo: 'Mira la vida, no solo la edad', accion: 'Vive sola, se vale por sí misma, piensa con claridad y tiene pocas enfermedades.', porque: 'Es una persona mayor sana. La ADA 2026 propone para ella menos de 7 a 7,5 % [3].' },
      { titulo: 'Revisa el riesgo de hipoglucemia', accion: 'Metformina y linagliptina casi no la causan. No ha tenido síntomas.', porque: 'Si usara insulina o una sulfonilurea, el mismo 7,3 % habría que leerlo con más cuidado.' },
      { titulo: 'Compara con lo que tiene', accion: '7,3 % está dentro de lo razonable. No falta un medicamento ni sobra uno.', porque: 'Agregar algo para llegar a 6,5 % sumaría molestias y costo, con poco por ganar.' },
      { titulo: 'Completa el cuadro', accion: 'Preguntas por la presión, el LDL y los controles de ojos, pies y riñón.', porque: 'En ella, proteger el corazón y no caerse pesa más que dos décimas de glicosilada.' },
      { titulo: 'Díselo a los dos', accion: 'Le explicas al hijo por qué ese número está bien, y qué cambiaría la decisión: una caída, un olvido, una hospitalización.', porque: 'La meta se revisa cuando la vida cambia. Si solo lo sabe el médico, nadie avisará a tiempo.' },
    ],
    conclusion: 'Ni 6,5 ni 8,5 %. Doña Oliva está bien donde está. El hijo se fue más tranquilo, y ella salió con dos tareas: el examen de los ojos y el LDL, que tenía pendientes.',
  },
  practica: {
    titulo: 'Dos meses después de la hospitalización', objetivo: [2, 5],
    enunciado: 'Don Evelio tiene 83 años. Antes de una fractura de cadera vivía solo y su meta era menos de 7,5 %. Ahora está en casa de su hija, necesita ayuda para bañarse y olvida si ya comió. Sigue con insulina glargina y glibenclamida. Su glicosilada es de 6,8 %. La hija dice que por las tardes «se pone necio y sudoroso, y con un jugo se le pasa».',
    preguntas: [
      '¿Qué cambió en su vida que obliga a cambiar la meta?',
      '¿Qué es ese «se pone necio»?',
      '¿Qué le escribes al médico y con cuánta prisa?',
    ],
    pistas: [
      'Mira qué actividades necesita que le ayuden y qué pasa con su memoria.',
      'Sudor y cambio de carácter que se quitan con azúcar tienen nombre.',
      'Dos medicamentos de su lista pueden bajar demasiado la glucosa.',
    ],
    solucion: [
      '**Lo que cambió.** Ya no es independiente, y su memoria falla. La meta de antes no le sirve. Ahora se busca menos de 8 % o, si la dependencia es mayor, solo evitar extremos [3].',
      '**El mal humor de la tarde** es una hipoglucemia hasta que se demuestre otra cosa. Que se quite con un jugo casi lo confirma. Le pides a la hija que le mida la glucosa cuando pase, sin demorar el jugo.',
      '**La nota sale hoy, con llamada.** «Hombre de 83 años, dependiente, olvida si comió. HbA1c de 6,8 % con glargina y glibenclamida. Sudor e irritabilidad casi todas las tardes, que mejoran con azúcar. Propongo suspender la glibenclamida y revisar la glargina». Decide el médico.',
      'Mientras responde, la hija sabe reconocer la hipoglucemia, sabe tratarla y sabe que, si no puede tragar o no despierta, **se llama a urgencias**. Si pensaste en felicitarla por el 6,8 %, vuelve a la sección del promedio.',
    ],
  },
  caso: {
    titulo: 'El reporte de colores', objetivo: [3, 5],
    contexto: 'Yamile tiene 44 años y diabetes tipo 2. Usa metformina e insulina en la noche. Su médico le puso un sensor por catorce días, pero solo lo tuvo activo cinco, porque se le despegó. El reporte dice 74 % en rango, 1 % por debajo y 25 % por encima. Ella pregunta si ya puede bajarse la insulina.',
    pregunta: '¿Qué respuesta es la más acertada?',
    opciones: [
      { texto: 'Que sí, porque pasó del 70 % en rango y casi no tiene bajas.', correcta: false, retro: 'Los datos son de cinco días, muy pocos para decidir. Y la insulina no se baja desde el mostrador.' },
      { texto: 'Que los datos no alcanzan: hay que repetir el registro y llevarlo al médico.', correcta: true, retro: 'Se necesitan unos catorce días con el sensor activo al menos el 70 % del tiempo. Le ayudas a que esta vez no se despegue.' },
      { texto: 'Que no, porque tener 25 % por encima obliga a subir la dosis.', correcta: false, retro: 'Ese 25 % está en el límite, y con cinco días tampoco sirve para subir. La decisión necesita datos completos.' },
      { texto: 'Que ignore el sensor y se guíe solo por la glicosilada de cada año.', correcta: false, retro: 'El sensor le puede mostrar noches que la glicosilada esconde. Y una vez al año es muy poco para alguien que usa insulina.' },
    ],
  },
  errores: [
    { error: 'Decir «la meta es siete» a todo el mundo.', correccion: 'Siete sirve para muchos adultos. A otros les conviene 6,5, menos de 8 o ningún número [1,3].' },
    { error: 'Felicitar por una glicosilada baja sin preguntar por hipoglucemias.', correccion: 'Con insulina o sulfonilurea, un número muy bueno puede esconder bajas peligrosas.' },
    { error: 'Mirar primero el tiempo por encima en el reporte del sensor.', correccion: 'Primero lo bajo. Corregir lo alto sin mirar las bajas puede causar un daño grave [2].' },
    { error: 'No revisar el LDL porque «el laboratorio lo reportó normal».', correccion: 'El rango del laboratorio no es la meta. La meta depende del riesgo de la persona [7].' },
    { error: 'Pensar que una meta más flexible es abandonar a la persona.', correccion: 'Es elegir lo que más la protege. Se explica así, con esas palabras.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué no muestra la glicosilada?', respuesta: 'Las subidas y las bajadas. Dos personas con el mismo valor pueden tener riesgos muy distintos.' },
    { objetivo: 2, pregunta: '¿Qué enseñan juntos ACCORD y UKPDS?', respuesta: 'Que el buen control temprano deja beneficios por años, y que forzarlo tarde, en personas de alto riesgo, puede hacer daño.' },
    { objetivo: 2, pregunta: '¿Qué meta propone la ADA 2026 para una persona mayor con varias enfermedades?', respuesta: 'Menos de 8 %. En las muy frágiles se deja de perseguir un número.' },
    { objetivo: 3, pregunta: '¿Cuáles son las dos metas básicas del sensor en la mayoría de los adultos?', respuesta: 'Más del 70 % del día entre 70 y 180 mg/dL, y menos del 4 % por debajo de 70.' },
    { objetivo: 4, pregunta: '¿Cuál es la meta general de presión en diabetes?', respuesta: 'Menos de 130/80 mm Hg. Con alto riesgo del corazón o del riñón se busca una máxima menor de 120, si se tolera.' },
    { objetivo: 4, pregunta: '¿A quién se le recomienda una estatina?', respuesta: 'A la mayoría de las personas con diabetes tipo 2 mayores de 40 años. Antes, si hay otros factores de riesgo.' },
    { objetivo: 5, pregunta: 'Nombra dos señales de que la meta quedó muy exigente.', respuesta: 'Hipoglucemias, sudor nocturno, caídas o confusión. También una glicosilada muy baja en alguien frágil que usa insulina.' },
  ],
  resumen: [
    'La glicosilada es un **promedio**: no muestra las bajas. Hay que preguntar por ellas.',
    'Para muchos adultos sirve **6,5 a 7 % o menos**. En personas mayores depende de su independencia y de sus enfermedades.',
    'En el sensor se mira primero **lo que está por debajo de 70**, después el rango y al final lo alto.',
    'La **presión** y el **LDL** son parte de la misma meta. Mientras más riesgo, más bajo.',
    'Una meta se revisa cuando cambia la vida: una caída, una hospitalización, un olvido.',
  ],
  referencias: [
    { cita: 'Davies MJ, Aroda VR, Bajaj M, ElSayed NA, Giorgino F, Green J, et al. Management of type 2 diabetes, 2026. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2027;70(1):60-116.', url: 'https://doi.org/10.1007/s00125-026-06855-7' },
    { cita: 'Battelino T, Danne T, Bergenstal RM, Amiel SA, Beck R, Biester T, et al. Clinical targets for continuous glucose monitoring data interpretation: recommendations from the International Consensus on Time in Range. Diabetes Care. 2019;42(8):1593-603.', url: 'https://doi.org/10.2337/dci19-0028' },
    { cita: 'Gong Y, Yan K, Su L, Xiao H. Prioritizing the Geriatric 5Ms in the care of older adults with diabetes. J Diabetes. 2026;18(12):e70295.', url: 'https://doi.org/10.1111/1753-0407.70295' },
    { cita: 'Gerstein HC, Miller ME, Byington RP, Goff DC, Bigger JT, Buse JB, et al. Effects of intensive glucose lowering in type 2 diabetes. N Engl J Med. 2008;358(24):2545-59.', url: 'https://doi.org/10.1056/NEJMoa0802743' },
    { cita: 'Adler AI, Coleman RL, Leal J, Whiteley WN, Clarke P, Holman RR. Post-trial monitoring of a randomised controlled trial of intensive glycaemic control in type 2 diabetes extended from 10 years to 24 years (UKPDS 91). Lancet. 2024;404(10448):145-55.', url: 'https://doi.org/10.1016/S0140-6736(24)00537-3' },
    { cita: 'Bi Y, Li M, Liu Y, Li T, Lu J, Duan P, et al. Intensive blood-pressure control in patients with type 2 diabetes. N Engl J Med. 2025;392(12):1155-67.', url: 'https://doi.org/10.1056/NEJMoa2412006' },
    { cita: 'Wascher TC, Paulweber B, Toplak H, Saely CH, Drexel H, Föger B, et al. Lipide: Diagnostik und Therapie bei Diabetes mellitus (Update 2026). Wien Klin Wochenschr. 2026;138(Suppl 4):196-9.', url: 'https://doi.org/10.1007/s00508-025-02652-1' },
  ],
  keywords: [
    'metas de HbA1c', 'tiempo en rango', 'metas individualizadas en diabetes', 'diabetes en el adulto mayor', 'meta de presión en diabetes',
    'meta de LDL en diabetes', 'sensor de glucosa', 'ACCORD', 'sobretratamiento en diabetes',
  ],
};
