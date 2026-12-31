/**
 * Unidad 3, clase 8. Interferón frente a mitomicina C y 5-fluorouracilo.
 *
 * Leídos en el texto completo de PMC: Alvarado-Castillo y otros, 2023, ensayo
 * aleatorizado y figuras 2 y 3; Corgiolu y otros, 2025, secciones de cada
 * medicamento y tabla 1; Kozma y otros, 2022, resultados y discusión;
 * Greenfield y otros, 2024, resultados; Alvarez y otros, 2021, costos y
 * almacenamiento. Monroy y otros, 2023, y Kato y otros, 2024, por su resumen
 * en PubMed. San Román y otros, 2021, ya se leyó para la unidad 2.
 *
 * Los costos publicados son de Estados Unidos y España: no se trasladan a
 * Colombia ni se inventa un precio local.
 */
import { ALVARADO, CORGIOLU, KOZMA, MONROY, GREENFIELD_2024, ALVAREZ, SAN_ROMAN, KATO } from './fuentes.mjs';

export default {
  titulo: 'Interferón frente a mitomicina C y 5-fluorouracilo',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la octava clase del Curso de interferón alfa-2b en colirio para visitadores médicos. En la clase anterior aprendiste a leer la evidencia. Hoy la usas para comparar el interferón con las otras dos gotas que usa el oftalmólogo: la mitomicina C y el fluorouracilo. Vas a ver en qué se parecen, en qué se diferencian y cómo hablar de ellas sin desacreditar a ninguna.',
  },
  objetivo: 'Al terminar vas a poder comparar la eficacia, la tolerancia y el costo de las tres opciones tópicas.',
  gancho: {
    titulo: '«¿Y por qué no uso mitomicina, que es más rápida?»',
    texto: 'Una oftalmóloga de Envigado escucha a Andrés y le hace una pregunta directa: «Si la mitomicina resuelve en la mitad del tiempo, ¿por qué usaría interferón?». Tiene razón en el dato: en un ensayo mexicano, la mitomicina tardó unos dos meses y el interferón, casi cinco [1]. Andrés puede responder bien o mal. Para responder bien necesita ver la comparación completa.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/antes-y-despues-con-mitomicina-c-e-interferon-alfa-2b.webp', ancho: 650, alto: 805,
      credito: { fuente: 'Alvarado-Castillo B, Santa Cruz-Pavlovich FJ, Gonzalez-Castillo C, et al. BMC Ophthalmol. 2023;23:335, figura 2', url: 'https://doi.org/10.1186/s12886-023-03092-z', licencia: 'CC BY 4.0' },
      alt: 'Cuatro filas de fotos de ojos. En la columna izquierda, cada ojo tiene una lesión rosada o gelatinosa en la superficie. En la columna derecha, el mismo ojo se ve limpio después del tratamiento.',
      pie: 'Cuatro pacientes del ensayo mexicano. Las filas A y B recibieron mitomicina C y las filas C y D, interferón alfa-2b. La columna izquierda, «Basal» en el original, muestra la lesión al inicio. La derecha, «After topical chemotherapy», muestra el ojo al terminar. Con mitomicina, las lesiones desaparecieron en 84 y 56 días. Con interferón, en 98 y 126 días. Las cuatro se resolvieron [1].',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/tiempo-hasta-la-resolucion-con-mitomicina-c-e-interferon.webp', ancho: 669, alto: 470,
      credito: { fuente: 'Alvarado-Castillo B, Santa Cruz-Pavlovich FJ, Gonzalez-Castillo C, et al. BMC Ophthalmol. 2023;23:335, figura 3', url: 'https://doi.org/10.1186/s12886-023-03092-z', licencia: 'CC BY 4.0' },
      alt: 'Gráfico con dos curvas escalonadas que bajan desde cien hasta cero. La de rayas baja entre las semanas 4 y 14. La punteada baja entre las semanas 16 y 34.',
      pie: 'Cada curva muestra cuántos pacientes seguían con la lesión, semana a semana. El eje vertical, en inglés, dice porcentaje de pacientes con neoplasia; el horizontal, semanas. La línea de rayas es la mitomicina C y la punteada, el interferón. Con mitomicina, la mitad había resuelto hacia la semana 10; con interferón, hacia la semana 20. Las dos curvas llegan a cero: al final, todos los pacientes analizados resolvieron [1].',
    },
  ],
  activacion: [
    { pregunta: '¿Cuál de las tres gotas crees que resuelve más rápido la lesión?', respuesta: 'La mitomicina C. En el ensayo mexicano tardó en promedio unos 59 días; el interferón, unos 144 [1].' },
    { pregunta: '¿Y cuál crees que molesta menos el ojo?', respuesta: 'El interferón. Las revisiones lo consideran la opción más suave, con el fluorouracilo en un punto intermedio [2,7].' },
  ],
  objetivos: [
    'Describir en términos simples cómo actúan la mitomicina C, el fluorouracilo y el interferón.',
    'Comparar la eficacia publicada de las tres opciones tópicas.',
    'Contrastar la rapidez y la tolerancia de cada opción.',
    'Comparar el costo, el almacenamiento y el esquema de uso.',
    'Presentar la comparación con equilibrio, sin desacreditar alternativas.',
  ],
  conceptos: [
    { icono: 'Flame', termino: 'Mitomicina C', definicion: 'Antineoplásico que frena la síntesis del material genético de las células que se dividen. Actúa rápido, pero es el más tóxico de los tres [2,3].' },
    { icono: 'XCircle', termino: 'Fluorouracilo', definicion: 'Antimetabolito que bloquea una enzima necesaria para fabricar ADN. Se usa en ciclos de una semana con pausas [2,4].' },
    { icono: 'ShieldCheck', termino: 'Interferón alfa-2b', definicion: 'Proteína que estimula las defensas contra el tumor. Se usa sin pausas y suele ser el mejor tolerado [2].' },
    { icono: 'Timer', termino: 'Tiempo hasta la resolución', definicion: 'Días o semanas que tarda la lesión en desaparecer con el tratamiento [1].' },
    { icono: 'CalendarClock', termino: 'Ciclo con pausa', definicion: 'Una semana de gotas seguida de semanas sin ellas. Antes del siguiente ciclo se espera a que el ojo esté blanco y tranquilo [5].' },
  ],
  mapa: {
    centro: 'Tres gotas para la misma enfermedad',
    ramas: [
      { titulo: 'Eficacia', icono: 'Target', nodos: ['Rangos parecidos', 'Ocho a diez de cada diez', 'Pocos estudios directos'] },
      { titulo: 'Rapidez', icono: 'Timer', nodos: ['Mitomicina: semanas', 'Interferón: meses', 'Fluorouracilo: intermedio'] },
      { titulo: 'Tolerancia', icono: 'Eye', nodos: ['Mitomicina: la más tóxica', 'Fluorouracilo: intermedio', 'Interferón: el más suave'] },
      { titulo: 'Costo y logística', icono: 'Tag', nodos: ['Interferón: el más caro', 'Fluorouracilo: el más barato', 'Casi siempre magistrales'] },
      { titulo: 'En la visita', icono: 'Scale', nodos: ['Cada uno tiene su lugar', 'Sin desacreditar', 'Decide el médico'] },
    ],
  },
  secciones: [
    {
      titulo: 'Tres gotas, tres maneras de actuar',
      parrafos: [
        'El oftalmólogo tiene tres medicamentos tópicos para la neoplasia escamosa de la superficie ocular. En muchos lugares, los tres se elaboran como preparaciones magistrales [2,5]. Pero actúan de forma muy distinta.',
        'La mitomicina C y el fluorouracilo son quimioterápicos. Atraviesan el epitelio y frenan la síntesis del material genético de las células que se dividen [3]. El fluorouracilo lo hace bloqueando una enzima clave para fabricar ADN [4]. Por eso actúan sobre las células del tumor, pero también sobre las células sanas que se renuevan en la superficie del ojo.',
        'El interferón funciona de otra manera. Como viste en la unidad 2, estimula las defensas y frena la multiplicación de las células anormales [2]. No es un veneno celular. Esa diferencia explica casi todo lo que sigue: por qué es más lento y por qué irrita menos.',
      ],
    },
    {
      titulo: 'La eficacia: más parecida de lo que se cree',
      parrafos: [
        'Una revisión de 2025 resume un análisis de 35 estudios con 1.571 ojos tratados con gotas [2]. La resolución fue de 81 a 100 % con interferón, de 82 a 100 % con fluorouracilo y de 79 a 100 % con mitomicina [2]. La recurrencia fue de 0 a 20 % con interferón, de 0 a 11 % con fluorouracilo y de 0 a 15 % con mitomicina [2]. Los rangos se superponen casi por completo.',
        'Las comparaciones directas son pocas. En un estudio citado por el metaanálisis de 2022, el fluorouracilo resolvió 96 de cada 100 lesiones y el interferón, 81. Pero la recurrencia fue menor con interferón: 5 frente a 11 de cada 100 [3]. En otro, con interferón frente a mitomicina, se resolvieron 23 de 26 y 23 de 25 pacientes [3].',
        'Las concentraciones también cambian los resultados. En Brasil, el fluorouracilo al 0,5 %, más diluido que el habitual al 1 %, resolvió 70 de cada 100 lesiones [6]. Por eso conviene comparar siempre el mismo esquema.',
      ],
    },
    {
      titulo: 'La rapidez: aquí gana la mitomicina',
      parrafos: [
        'El dato de la oftalmóloga de Envigado es cierto. En el ensayo mexicano, la mitomicina resolvió la lesión en unos 59 días en promedio y el interferón, en unos 144 [1]. La mitad de los pacientes con mitomicina había resuelto hacia la semana 10; con interferón, hacia la semana 20 [1]. Es una diferencia real y significativa.',
        'Las revisiones muestran lo mismo. La mitomicina responde en unas cuatro a seis semanas, el fluorouracilo en cuatro a ocho y el interferón en ocho a dieciséis [2]. Para un paciente con una lesión extensa o agresiva, esa rapidez puede pesar mucho [2].',
        'Pero rápido no significa mejor en todo. En el mismo ensayo, todos los pacientes analizados resolvieron con ambos medicamentos [1]. Eran lesiones intraepiteliales localizadas; uno que no respondía al interferón tenía un carcinoma invasor y se excluyó [1]. Hubo una recurrencia con mitomicina y ninguna con interferón en dos años de seguimiento [1]. Con 17 pacientes, ninguna de esas diferencias permite sacar conclusiones firmes.',
        'Hay una forma de acelerar el interferón. Las inyecciones bajo la conjuntiva pueden lograr una resolución más rápida en algunos pacientes, a costa de más síntomas parecidos a la gripe y más molestias [2].',
      ],
    },
    {
      titulo: 'La tolerancia: aquí gana el interferón',
      parrafos: [
        'En el ensayo mexicano, el 77 % de los pacientes con mitomicina tuvo al menos un efecto adverso, frente al 50 % con interferón [1]. La diferencia no fue significativa, pero los efectos fueron distintos. Con mitomicina hubo 16 efectos: sensación de cuerpo extraño, pérdida del epitelio, alergia y un caso de estrechez del punto lagrimal [1]. Con interferón hubo 5: sobre todo conjuntivitis folicular y microquistes en la córnea [1]. Ninguno fue grave [1].',
        'Las revisiones confirman ese orden. La mitomicina es la más tóxica: puede estrechar el punto lagrimal, causar lagrimeo crónico, defectos que no cierran y daño de las células madre del limbo [2]. En el metaanálisis, el enrojecimiento llegó al 44 % de los pacientes con mitomicina [3]. El fluorouracilo queda en un punto intermedio: enrojecimiento, irritación y queratitis superficial, casi siempre leves [2,6].',
        'Hay un dato más del metaanálisis. La queratopatía, un daño de la superficie de la córnea, apareció en 12 de cada 100 pacientes con mitomicina y en 9 de cada 100 con fluorouracilo [3]. Con interferón, la revisión de 2025 describe un daño mínimo de la superficie, porque no actúa como veneno celular [2].',
        'Un grupo de Miami lo resume así: el interferón y el fluorouracilo son las opciones más suaves y suelen ir primero. La mitomicina, aunque eficaz, la reservan para cuando las otras fallan [7].',
      ],
    },
    {
      titulo: 'El costo, la nevera y el calendario',
      parrafos: [
        'Aquí el interferón pierde. En Estados Unidos, un grupo de Miami estimó unos 800 dólares al mes para el interferón, de 100 a 190 por la mitomicina y unos 50 por ciclo de fluorouracilo [5]. En Madrid, como tratamiento después de cirugía, el interferón costó unos 1.025 euros y el fluorouracilo, unos 166 [8]. Son precios de otros países. En Colombia dependen de quien prepara cada fórmula.',
        'El almacenamiento también cuenta. El grupo de Miami recomienda refrigerar las tres preparaciones [5]. Pero el fluorouracilo puede tolerar la temperatura ambiente, lo que lo vuelve práctico en lugares con pocos recursos [2,5].',
        'El calendario es distinto. El interferón se aplica cuatro veces al día sin pausas hasta que la lesión desaparece. La mitomicina al 0,02 % suele usarse cuatro veces al día una semana, con dos semanas de descanso. El fluorouracilo al 1 %, una semana de gotas y tres de descanso [4]. Para algunos pacientes, las pausas son un alivio; para otros, una fuente de confusión.',
        'El acceso tampoco es igual. En la encuesta internacional, 79 de cada 100 especialistas podían conseguir mitomicina, 77 fluorouracilo y solo 62 interferón [4]. En Estados Unidos, el interferón dejó de venderse cuando su fabricante lo retiró del mercado, y hoy se obtiene por preparación magistral [2].',
        'En una encuesta internacional, el 86 % de los especialistas consideró caro el interferón, frente al 19 % para cada una de las otras dos [4]. Aun así, el interferón fue el preferido como primera opción, por 55 de cada 100 [4]. Al elegir, los especialistas pusieron primero la toxicidad, luego el acceso, después el costo y, al final, el esquema [4].',
      ],
    },
    {
      titulo: 'Cómo presentar la comparación',
      parrafos: [
        'Ninguna de las tres gotas es la mejor en todo. Una revisión de 2025 propone un lugar para cada una [2]. La mitomicina, para lesiones extensas o que vuelven, en ojos con superficie sana. El fluorouracilo, para lesiones intermedias o cuando el costo pesa. El interferón, para lesiones iniciales o en ojos con superficie frágil [2].',
        'Con eso, Andrés puede responder a la oftalmóloga de Envigado. Le reconoce que la mitomicina es más rápida [1]. Le explica que el interferón suele molestar menos y que, según la literatura, sus recurrencias son bajas [2]. Y le recuerda que la decisión depende del paciente, de la lesión y del acceso, algo que solo ella puede valorar [3].',
        'También es útil saber qué pasa cuando la primera gota no basta. En la encuesta, la mayoría de los especialistas pasa a cirugía con gotas como complemento, 73 de cada 100; solo 12 prueban una segunda gota [4]. En Brasil, los pacientes con respuesta parcial al fluorouracilo recibieron cirugía, mitomicina o interferón como complemento [6]. Las tres gotas, entonces, no compiten solo entre sí: muchas veces se suman.',
        'Lo que Andrés no hace es decir que la mitomicina «quema el ojo» o que el fluorouracilo «no sirve». Esas frases son falsas y le quitan credibilidad. El oftalmólogo conoce las tres opciones y respeta al visitador que también las conoce.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Las tres gotas lado a lado',
      alt: 'Tabla que compara la mitomicina C, el fluorouracilo y el interferón en resolución, tiempo de respuesta, efectos adversos, almacenamiento, costo y esquema.',
      columnas: ['Aspecto', 'Mitomicina C', 'Fluorouracilo', 'Interferón alfa-2b'],
      filas: [
        ['Resolución publicada [2]', '79 a 100 %', '82 a 100 %', '81 a 100 %'],
        ['Tiempo de respuesta [2]', '4 a 6 semanas', '4 a 8 semanas', '8 a 16 semanas'],
        ['Efectos más vistos [2]', 'Queratopatía punteada, punto lagrimal estrecho', 'Enrojecimiento, queratitis superficial', 'Enrojecimiento, conjuntivitis folicular'],
        ['Toxicidad [2,7]', 'La más alta', 'Intermedia', 'La más baja'],
        ['Almacenamiento [2,5]', 'Nevera', 'Puede tolerar temperatura ambiente', 'Nevera'],
        ['Costo en Estados Unidos [5]', '100 a 190 dólares', 'Unos 50 dólares por ciclo', 'Unos 800 dólares al mes'],
        ['Esquema habitual [4]', 'Una semana sí, dos no', 'Una semana sí, tres no', 'Sin pausas'],
      ],
      nota: 'Los costos son de Estados Unidos y no se trasladan a Colombia.',
      fuente: 'Corgiolu 2025; Monroy 2023; Alvarez 2021; Greenfield 2024.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'Más lento no es lo mismo que menos eficaz',
      texto: 'El interferón tarda más en resolver la lesión, pero en el ensayo mexicano todas las lesiones analizadas, intraepiteliales y localizadas, resolvieron con ambos medicamentos [1].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Qué destacar según lo que pregunta el oftalmólogo',
      alt: 'Flujo con tres preguntas frecuentes del oftalmólogo y la respuesta equilibrada para cada una.',
      preguntas: [
        {
          pregunta: '¿Pregunta por la rapidez?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Reconoce que la mitomicina es más rápida y que el interferón tarda meses [1,2].', tono: 'normal' },
            { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'normal' },
          ],
        },
        {
          pregunta: '¿Le preocupa la superficie del ojo?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Comenta que, según la literatura, el interferón es el mejor tolerado [2,7].', tono: 'bien' },
            { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'normal' },
          ],
        },
        {
          pregunta: '¿Le preocupa el costo?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Reconoce que el interferón es el más caro y no inventes precios locales [4,5].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Resume las tres opciones y deja la decisión en sus manos.', tono: 'bien' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 2,
      pregunta: '¿Qué muestra la revisión de 35 estudios sobre la resolución con las tres gotas?',
      opciones: [
        { texto: 'Que el interferón resuelve el doble.', correcta: false, retro: 'Los rangos son casi iguales: de 79 a 100 % según el medicamento [2].' },
        { texto: 'Que los rangos son muy parecidos.', correcta: true, retro: 'Correcto. Los tres se superponen casi por completo [2].' },
        { texto: 'Que la mitomicina casi no funciona.', correcta: false, retro: 'Al contrario, es muy eficaz. Su problema es la toxicidad [2].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Qué ventaja y qué desventaja mostró el interferón frente a la mitomicina?',
      opciones: [
        { texto: 'Más lento, pero con menos efectos adversos.', correcta: true, retro: 'Exacto. Tardó más, pero causó 5 efectos leves frente a 16 [1].' },
        { texto: 'Más rápido, pero con más efectos adversos.', correcta: false, retro: 'Es al revés: la mitomicina fue más rápida y más irritante [1].' },
        { texto: 'Igual de rápido e igual de tolerado.', correcta: false, retro: 'Hubo diferencias claras en tiempo y en tipo de efectos [1].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿Cuál de las tres gotas suele ser la más económica y la más fácil de almacenar?',
      opciones: [
        { texto: 'El interferón alfa-2b.', correcta: false, retro: 'Es el más caro y necesita nevera [5].' },
        { texto: 'La mitomicina C.', correcta: false, retro: 'Cuesta más que el fluorouracilo y se refrigera [5].' },
        { texto: 'El fluorouracilo.', correcta: true, retro: 'Correcto. Es barato y puede tolerar la temperatura ambiente [2,5].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Repasa el fluorouracilo', texto: 'Conoce mejor el mecanismo y los efectos del fluorouracilo antes de compararlo en la visita.', boton: 'Ver en el vademécum', ruta: '/vademecum/fluorouracilo' },
    { titulo: 'Ponte a prueba con los antineoplásicos', texto: 'La mitomicina C y el fluorouracilo son antineoplásicos clásicos. Comprueba lo que sabes de su farmacología.', boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-farmacologia-oncologica' },
  ],
  ejemploResuelto: {
    titulo: 'Andrés arma su respuesta sobre la rapidez',
    enunciado: 'La oftalmóloga de Envigado insiste: «La mitomicina tarda la mitad. ¿Qué me dices?». Andrés organiza su respuesta en cuatro pasos [1,2].',
    pasos: [
      { titulo: 'Reconocer el dato', accion: 'Le da la razón: en el ensayo mexicano, la mitomicina tardó unos 59 días y el interferón, unos 144.', porque: 'Negar un dato correcto destruye la confianza [1].' },
      { titulo: 'Completar el cuadro', accion: 'Añade que todos los pacientes analizados, con lesiones localizadas, resolvieron con ambos y que hubo una recurrencia con mitomicina y ninguna con interferón.', porque: 'La rapidez es solo una parte del resultado [1].' },
      { titulo: 'Hablar de tolerancia', accion: 'Explica que, según las revisiones, el interferón es el mejor tolerado de los tres.', porque: 'La mitomicina puede dañar el punto lagrimal y el limbo [2].' },
      { titulo: 'Devolver la decisión', accion: 'Cierra diciendo que cada opción tiene su lugar según la lesión y el ojo del paciente.', porque: 'La elección es de la médica, no del visitador [2,3].' },
    ],
    conclusion: 'La oftalmóloga recibe un dato honesto, una comparación completa y el respeto a su criterio.',
  },
  practica: {
    titulo: 'El paciente con ojo seco',
    objetivo: [3, 5],
    enunciado: 'Un oftalmólogo le comenta a Andrés que tiene un paciente con ojo seco intenso y una lesión pequeña. Duda entre mitomicina e interferón [2].',
    preguntas: [
      '¿Qué dice la literatura sobre la mitomicina en ojos con superficie frágil?',
      '¿Qué opción describen las revisiones para ojos con superficie frágil?',
      '¿Cómo debería expresarlo Andrés?',
    ],
    pistas: [
      'Piensa en las contraindicaciones relativas de la mitomicina.',
      'Recuerda el lugar que propone la revisión de 2025 para cada gota.',
      'Usa «según la literatura» y deja la decisión al médico.',
    ],
    solucion: [
      'La revisión de 2025 la considera menos adecuada en ojo seco o con daño previo del limbo [2].',
      'El interferón, para lesiones iniciales o en ojos con superficie frágil [2].',
      '«Según la literatura, el interferón suele ser la opción mejor tolerada en superficies frágiles. Usted conoce mejor al paciente.»',
    ],
  },
  caso: {
    titulo: 'La comparación injusta',
    objetivo: [5],
    contexto: 'Un compañero nuevo le cuenta a Andrés que en sus visitas dice que la mitomicina «quema el ojo» y que el fluorouracilo «es una opción vieja». Le pregunta si lo está haciendo bien [2,7].',
    pregunta: '¿Qué debería responderle Andrés?',
    opciones: [
      { texto: 'Que esas frases funcionan para vender más.', correcta: false, retro: 'Pueden parecer útiles, pero son exageradas y dañan la confianza del médico.' },
      { texto: 'Que cambie esas frases por datos con su fuente.', correcta: true, retro: 'Correcto. La mitomicina es eficaz pero más tóxica, y el fluorouracilo se usa cada vez más [2,4].' },
      { texto: 'Que no hable nunca de las otras opciones.', correcta: false, retro: 'El médico espera una comparación. Evitarla también resta credibilidad.' },
    ],
  },
  errores: [
    { error: 'Negar que la mitomicina es más rápida.', correccion: 'Es un dato real: unos 59 días frente a unos 144 en el ensayo mexicano [1].' },
    { error: 'Decir que el interferón resuelve muchas más lesiones que las otras gotas.', correccion: 'Los rangos de resolución de las tres son muy parecidos [2].' },
    { error: 'Esconder que el interferón es el más caro.', correccion: 'Los estudios lo muestran como el más costoso; callarlo es dar información incompleta [4,5].' },
    { error: 'Desacreditar a la mitomicina o al fluorouracilo con frases exageradas.', correccion: 'Cada una tiene su lugar según la lesión, el ojo y el acceso [2].' },
    { error: 'Citar precios de otros países como si fueran colombianos.', correccion: 'Los costos publicados son de Estados Unidos y España [5,8].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En qué se diferencia el modo de acción del interferón del de los otros dos?', respuesta: 'La mitomicina y el fluorouracilo frenan la síntesis del material genético; el interferón estimula las defensas.' },
    { objetivo: 2, pregunta: '¿Qué rangos de resolución reporta la revisión de 35 estudios?', respuesta: 'De 81 a 100 % con interferón, de 82 a 100 % con fluorouracilo y de 79 a 100 % con mitomicina.' },
    { objetivo: 3, pregunta: '¿Cuánto tardó en promedio cada medicamento en el ensayo mexicano?', respuesta: 'Unos 59 días la mitomicina y unos 144 el interferón.' },
    { objetivo: 3, pregunta: '¿Qué efectos causó el interferón en ese ensayo?', respuesta: 'Sobre todo conjuntivitis folicular y microquistes en la córnea, todos leves.' },
    { objetivo: 4, pregunta: '¿Cuál de las tres gotas puede tolerar la temperatura ambiente?', respuesta: 'El fluorouracilo.' },
    { objetivo: 4, pregunta: '¿Qué factor pusieron primero los especialistas al elegir una gota?', respuesta: 'La toxicidad, seguida del acceso, el costo y el esquema.' },
    { objetivo: 5, pregunta: '¿Para qué tipo de ojo propone la revisión de 2025 el interferón?', respuesta: 'Para lesiones iniciales o en ojos con superficie frágil.' },
  ],
  resumen: [
    'Las tres gotas logran resolver la lesión en ocho a diez de cada diez pacientes, con rangos casi iguales [2].',
    'La mitomicina es la más rápida, pero también la más tóxica para la superficie del ojo [1,2].',
    'El interferón es el más lento y el más caro, pero el mejor tolerado [1,2,5].',
    'El fluorouracilo queda en medio: barato, práctico de almacenar y con toxicidad intermedia [2,5].',
    'Una comparación honesta reconoce las ventajas de cada opción y deja la decisión al médico [2,3].',
  ],
  referencias: [ALVARADO, CORGIOLU, KOZMA, GREENFIELD_2024, ALVAREZ, KATO, MONROY, SAN_ROMAN],
  keywords: ['interferón frente a mitomicina C', 'interferón frente a fluorouracilo', 'quimioterapia tópica ocular', 'mitomicina C en colirio', 'fluorouracilo en colirio', 'costo del interferón en colirio', 'neoplasia escamosa de la superficie ocular', 'visitador médico', 'comparación de tratamientos tópicos'],
};
