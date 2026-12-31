/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): Löscher 2021 (tabla de mecanismos, espectro
 *     y farmacocinética), Wu 2023, Pidathala 2025; fichas técnicas de Depakote
 *     y Keppra en DailyMed.
 *   Solo resumen: Sills 2020, Lynch 2004, Genton 2000, Cerulli 2021.
 *
 * Puntos discutibles:
 *   - El curso conserva «antiepiléptico», que es el nombre del programa. La
 *     literatura reciente prefiere «medicamento anticrisis»; la clase lo dice.
 *   - Carbamazepina y epilepsia mioclónica juvenil: Genton 2000 vio empeorar a
 *     19 de 28 personas; Cerulli 2021, a 5 de 56. La clase da los dos datos y
 *     mantiene la señal de alerta, porque la dirección es la misma.
 *   - El mecanismo del valproato figura como mixto o desconocido en Löscher.
 * Todas las personas son ficticias. Cuentas propias: 19 de 28 = 68 %; 5 de 56 = 9 %.
 */
import {
  CERULLI, FDEPAKOTE, FKEPPRA, FVIMPAT, GENTON, LOSCHER, LYNCH, PIDATHALA, SILLS, WU,
} from './fuentes.mjs';

export default {
  titulo: 'Mecanismos de acción y clasificación de los antiepilépticos',
  estiloCitas: 'vancouver',
  duracion: 26,

  bienvenida: {
    texto: 'Bienvenido y bienvenida de nuevo al Curso de Farmacología del Sistema Nervioso Central. Hoy la lista larga de antiepilépticos se vuelve corta. Casi todos hacen una de cuatro cosas. Cuando las veas, vas a entender por qué uno que ayuda a una persona puede empeorar a otra.',
  },
  objetivo: 'Vas a poder ubicar cada antiepiléptico en su grupo, explicar en palabras simples qué hace y notar cuándo un medicamento no cuadra con el tipo de crisis.',
  gancho: {
    titulo: 'La taza que se le caía',
    texto: 'A Yurley, de 16 años, se le caen las cosas por la mañana. En Moniquirá la familia lo volvió chiste: ya van cuatro tazas. Un día convulsionó. En urgencias le formularon carbamazepina, que en su casa conocían porque la tomaba un tío. Tres semanas después se le caen más tazas que antes. La mamá viene por la segunda caja y suspira: «Será que no le hace». Es un caso ficticio. ¿Y si el problema no es que le falte, sino que no es el suyo?',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/canal-de-sodio-con-carbamazepina-y-lacosamida.webp', ancho: 700, alto: 270,
      credito: { fuente: 'Wu Q, Huang J, Fan X, et al. Nat Commun. 2023;14:3224, figura 1', url: 'https://doi.org/10.1038/s41467-023-38942-3', licencia: 'CC BY 4.0', cambios: 'Se recortó la fila inferior de la figura.' },
      alt: 'Estructura en cintas de un canal de sodio con tres medicamentos pequeños metidos en el mismo hueco, cerca de su base.',
      pie: 'Un canal de sodio humano visto con microscopio electrónico. La carbamazepina, en morado, y la lacosamida, en gris, caben en el mismo hueco que la bupivacaína, el anestésico local de la unidad pasada [1]. Tres medicamentos de vitrinas distintas y una misma cerradura.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/levetiracetam-dentro-de-sv2a.webp', ancho: 530, alto: 241,
      credito: { fuente: 'Pidathala S, Chen X, Dai Y, et al. Nat Commun. 2025;16:10748, figura 2', url: 'https://doi.org/10.1038/s41467-025-65781-1', licencia: 'CC BY 4.0', cambios: 'Se recortaron dos de los paneles.' },
      alt: 'Dos vistas de una proteína en cintas verdes y grises con una molécula naranja pequeña atrapada en el centro.',
      pie: 'La proteína SV2A vacía, en gris, y con levetiracetam adentro, en verde. El medicamento es la pieza naranja. Al entrar, hace que la cavidad se cierre a su alrededor [2].',
    },
  ],

  activacion: [
    { pregunta: '¿Dónde actuaban los anestésicos locales de la unidad anterior?', respuesta: 'En los canales de sodio del nervio. Hoy vuelven a salir, porque varios antiepilépticos usan esa misma puerta.' },
    { pregunta: 'Si una neurona está disparando de más, ¿qué se te ocurre hacer para calmarla?', respuesta: 'Puedes estorbar el disparo, darle más freno, quitarle acelerador o pedirle que suelte menos mensajeros. Acabas de nombrar los cuatro grupos.' },
  ],

  objetivos: [
    'Nombrar los cuatro grandes mecanismos de los antiepilépticos.',
    'Ubicar los medicamentos más usados en su grupo.',
    'Reconocer cuándo un antiepiléptico puede empeorar un tipo de crisis.',
    'Explicar el mecanismo a una familia con palabras simples.',
  ],

  conceptos: [
    { icono: 'Zap', termino: 'Canal de sodio', definicion: 'La puerta por donde entra la corriente que dispara la neurona. Después de cada disparo se atranca un instante.' },
    { icono: 'Hand', termino: 'GABA', definicion: 'El principal mensajero de freno del cerebro. Su nombre completo es ácido gamma-aminobutírico.' },
    { icono: 'Flame', termino: 'Glutamato', definicion: 'El principal mensajero de arranque. AMPA es uno de sus receptores.' },
    { icono: 'Package', termino: 'SV2A', definicion: 'Una proteína de las bolsitas donde la neurona guarda sus mensajeros. Ahí se une el levetiracetam [2].' },
    { icono: 'Target', termino: 'Espectro', definicion: 'Para cuántos tipos de crisis sirve un medicamento. Amplio cubre focales y generalizadas. Estrecho, solo algunas.' },
  ],

  mapa: {
    centro: 'Cómo calman',
    ramas: [
      { titulo: 'Estorbar el disparo', icono: 'Zap', nodos: ['Carbamazepina', 'Fenitoína', 'Lamotrigina'] },
      { titulo: 'Más freno', icono: 'Hand', nodos: ['Fenobarbital', 'Benzodiacepinas', 'Vigabatrina'] },
      { titulo: 'Menos acelerador', icono: 'Gauge', nodos: ['Perampanel'] },
      { titulo: 'Soltar menos', icono: 'Package', nodos: ['Levetiracetam', 'Gabapentina'] },
    ],
  },

  secciones: [
    {
      titulo: 'Cuatro maneras de calmar una neurona',
      parrafos: [
        'Una crisis es una multitud que grita al mismo tiempo. ¿Cómo la callas? Puedes ponerle una puerta que se atranca. Puedes traer a alguien que diga «cálmense». Puedes bajarle el volumen al que anima. O puedes quitarle el megáfono.',
        'Los antiepilépticos hacen eso. Unos modulan canales por donde entra o sale corriente. Otros aumentan el efecto del GABA, que es el freno. Otros reducen el del glutamato, que es el acelerador. Y otros actúan antes, en el momento en que la neurona suelta sus mensajeros [3].',
        'Hay algo que ninguno hace, al menos hasta donde se sabe: curar. No hay pruebas de que cambien el curso de la enfermedad [3]. Evitan crisis mientras están en la sangre. Por eso varios autores ya no dicen «antiepiléptico» sino «medicamento anticrisis». Vas a leer los dos nombres. Son los mismos frascos.',
        '¿Y de qué sirve clasificar, entonces? De mucho. Si sabes el grupo, te imaginas los efectos adversos antes de que lleguen. Sospechas qué pasa cuando alguien toma dos del mismo grupo. Y entiendes por qué el médico, cuando uno falla, a menudo busca otro que trabaje distinto.',
        'Esto le sirve a Yurley y a su mamá. Si les cuentas que la tableta es como un freno que hay que mantener pisado, entienden sin regaño por qué no se deja el fin de semana.',
      ],
    },
    {
      titulo: 'La puerta que se atranca',
      parrafos: [
        'Es el grupo más grande. Aquí están la fenitoína, la carbamazepina, la oxcarbazepina y la lamotrigina. Todas se pegan al canal de sodio cuando está atrancado y lo dejan así un poco más [4].',
        'La gracia está en a quién le estorban. Una neurona tranquila dispara de vez en cuando, y su canal casi siempre está listo. Una neurona en crisis dispara cientos de veces, y su canal se la pasa atrancado. El medicamento se pega sobre todo a la segunda. Frena a la que grita y deja conversar a las demás.',
        'La lacosamida usa la misma puerta con otro ritmo: favorece un cierre más lento [4]. Y el cenobamato, más nuevo, bloquea una corriente pequeña que se queda goteando, además de ayudar al GABA [4].',
        'También hay canales de calcio. La etosuximida calma los de tipo T, que marcan el ritmo de las crisis de ausencia. Es de primera elección en la epilepsia de ausencias [4], y casi no sirve para lo demás. Una llave para una sola cerradura.',
        'Fíjate en algo práctico. Si alguien toma dos bloqueadores del canal de sodio, los efectos se suman sobre la misma puerta. La ficha de la lacosamida pide cuidado especial con esa combinación, porque también puede hacer más lenta la conducción del corazón [5]. Un pulso lento, un desmayo o un mareo nuevo en esa persona no se dejan para después.',
        'De aquí salen los efectos que verás en el mostrador. Si el canal se frena de más en el cerebelo, la persona ve doble, se marea y camina como en un barco. Cuando oigas eso, piensa en dosis alta o en una interacción.',
      ],
    },
    {
      titulo: 'Más freno, menos acelerador',
      parrafos: [
        'El GABA abre una puerta que deja entrar cloruro, y la neurona se aquieta. Las benzodiacepinas y el fenobarbital hacen que esa puerta responda más. La tiagabina impide que el GABA se recoja. La vigabatrina impide que se destruya [4]. Cuatro caminos hacia el mismo freno.',
        'La diferencia entre ellos se nota en la vida diaria. Una benzodiacepina actúa rápido, y por eso se usa para cortar una crisis que está pasando. El fenobarbital se queda días en el cuerpo. La vigabatrina se reserva para pocas situaciones, como los espasmos del lactante, donde responde como casi ningún otro [4].',
        'El freno se siente en todo el cuerpo. Por eso el fenobarbital y las benzodiacepinas dan sueño, y por eso soltarlos de golpe es peligroso: el cerebro se había acostumbrado a tenerlos encima.',
        'Del lado del glutamato hay uno que actúa directo: el perampanel, que bloquea el receptor AMPA [4]. Es el que le baja el volumen al animador.',
        'Un aviso que ahorra errores. Gabapentina suena a GABA, y se inventó pensando en él, pero no actúa ahí. Se une a una pieza del canal de calcio llamada alfa-2-delta, igual que la pregabalina [4]. El apellido engaña.',
      ],
    },
    {
      titulo: 'Quitar el megáfono, y los que hacen de todo',
      parrafos: [
        'En 2004 se descubrió dónde se une el levetiracetam: a la SV2A, una proteína de las bolsitas que guardan mensajeros [6]. El medicamento ya se vendía. Se usó primero y se entendió después. Todavía falta saber bien qué hace esa proteína [2].',
        'Otros trabajan en varios frentes. El topiramato toca canales de sodio, GABA y glutamato, y además frena la anhidrasa carbónica, igual que la zonisamida y la acetazolamida [4]. Guarda ese dato. Explica los cálculos, la acidez de la sangre y el hormigueo en los dedos.',
        'Y está el valproato. Lleva décadas en uso y sirve para casi todos los tipos de crisis, pero su mecanismo sigue anotado como mixto o desconocido [4]. No pasa nada por decirlo así. Es más honesto que inventar una flecha en un dibujo.',
        'Hay otra manera de agruparlos que en la farmacia se usa todos los días: por dónde salen. Levetiracetam, lacosamida, gabapentina y pregabalina se van sobre todo por el riñón y tienen pocas interacciones [4]. Con ellos preguntas por la creatinina. La carbamazepina, la fenitoína, el fenobarbital y el valproato pasan por el hígado, y ahí se cruzan con medio botiquín. Con ellos preguntas qué más toma. De eso tratan las dos clases que siguen.',
        '¿Entonces se escoge por mecanismo? Ojalá fuera tan fácil. Lo que se sabe hoy no alcanza para casar cada mecanismo con cada tipo de crisis en humanos [4]. Se escoge por lo que mostró servir, por los efectos y por la persona.',
      ],
    },
    {
      titulo: 'Cuando el medicamento no es el suyo',
      parrafos: [
        'Casi todos los antiepilépticos sirven en las crisis focales. En las generalizadas la lista se achica: valproato, levetiracetam, lamotrigina, topiramato, zonisamida, perampanel y pocos más [4].',
        'Y aquí está lo de Yurley. Carbamazepina, oxcarbazepina y fenitoína pueden no servir en las epilepsias generalizadas, y a veces las empeoran [4]. Nadie sabe por qué unos bloqueadores de sodio ayudan y otros estorban.',
        'Se le cayeron cuatro tazas porque tenía mioclonías: sacudidas brevísimas, casi siempre al despertar. Con convulsiones encima, a esa edad, hacen pensar en epilepsia mioclónica juvenil. En un estudio con ese diagnóstico, la carbamazepina empeoró a 19 de 28 personas [9]. En otro más reciente fueron 5 de 56 [10]. Las cifras no se parecen, pero la señal apunta al mismo lado.',
        'Tú no haces el diagnóstico. Preguntas: «¿Las tazas se le caían antes de la convulsión? ¿A qué hora? ¿Ahora es peor?». Con esas tres respuestas llamas al médico que formuló. Y le pides a la mamá que no la suspenda por su cuenta mientras tanto, porque un corte brusco también trae crisis.',
        'La vieron en neurología esa semana. Le cambiaron el tratamiento poco a poco. Al mes, la mamá compró tazas nuevas. De vidrio, para más confianza.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Los cuatro grupos',
      alt: 'Cuatro cajas: canales, GABA, glutamato y liberación de mensajeros, con un medicamento de ejemplo en cada una.',
      origen: 'Una neurona que dispara de más',
      nodos: [
        { icono: 'Zap', titulo: 'Canales', efecto: 'La puerta se atranca', texto: 'Fenitoína, carbamazepina, lamotrigina. Calcio tipo T: etosuximida.', tono: 'normal' },
        { icono: 'Hand', titulo: 'GABA', efecto: 'Más freno', texto: 'Benzodiacepinas, fenobarbital, tiagabina, vigabatrina.', tono: 'bien' },
        { icono: 'Gauge', titulo: 'Glutamato', efecto: 'Menos acelerador', texto: 'Perampanel, sobre el receptor AMPA.', tono: 'alerta' },
        { icono: 'Package', titulo: 'Liberación', efecto: 'Suelta menos mensajeros', texto: 'Levetiracetam, brivaracetam, gabapentina, pregabalina.', tono: 'normal' },
      ],
      resultado: 'Menos neuronas disparando juntas. La causa de la epilepsia sigue ahí.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Del mecanismo a lo que oyes en el mostrador',
      alt: 'Tabla de cinco medicamentos con dónde actúan y qué efecto conviene vigilar.',
      columnas: ['Medicamento', 'Dónde actúa', 'Lo que puede contarte la persona'],
      filas: [
        ['Carbamazepina', 'Canal de sodio', '«Veo doble», «me tambaleo»'],
        ['Fenobarbital', 'Receptor de GABA', '«Vivo dormido»'],
        ['Topiramato', 'Varios, y anhidrasa carbónica', '«Se me duermen los dedos», «no me salen las palabras»'],
        ['Levetiracetam', 'SV2A', '«Ando de mal genio», y lo dice la familia [7]'],
        ['Valproato', 'Mixto o desconocido', '«Me tiemblan las manos», «engordé» [8]'],
      ],
      nota: 'Los mecanismos vienen de la revisión de Löscher y Klein [4].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Tres preguntas cuando «no le hace»',
      alt: 'Árbol: si la toma, si empeoró desde que empezó y si hay sacudidas o ausencias, con qué hacer en cada caso.',
      preguntas: [
        { pregunta: '¿La está tomando como se la formularon?', respuestas: [
          { cuando: 'No', hacer: 'Busca el porqué: costo, olvido, efectos. Y avisa si faltaron dosis.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Pasa a la siguiente.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Está peor desde que empezó?', respuestas: [
          { cuando: 'Sí', hacer: 'Llama hoy a quien formuló. No se suspende por cuenta propia.', tono: 'alto' },
          { cuando: 'Igual', hacer: 'Pasa a la siguiente.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Hay sacudidas al despertar o ratos en blanco?', respuestas: [
          { cuando: 'Sí', hacer: 'Remite pronto. Puede ser una epilepsia generalizada con un medicamento que no le va.', tono: 'alto' },
          { cuando: 'No', hacer: 'Control programado. Quizá la dosis todavía está subiendo.', tono: 'normal' },
        ] },
      ],
      nota: 'Es una guía de mostrador. No reemplaza la consulta.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'dato',
      titulo: 'Diecinueve de veintiocho',
      texto: 'En un estudio con epilepsia mioclónica juvenil, esa cantidad de personas empeoró con carbamazepina [9]. Es un grupo pequeño. Alcanza para que preguntes por las sacudidas de la mañana.',
    },
  ],

  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Por qué la carbamazepina no apaga a todas las neuronas por igual?',
      opciones: [
        { texto: 'Porque solo llega a la zona enferma del cerebro.', correcta: false, retro: 'Llega a todo el cerebro. La diferencia está en el estado del canal.' },
        { texto: 'Porque se pega más al canal atrancado, y ese abunda donde hay muchos disparos.', correcta: true, retro: 'Así es. Entre más dispara la neurona, más la frena.' },
        { texto: 'Porque las neuronas sanas la destruyen antes de que haga efecto.', correcta: false, retro: 'Quien la transforma es el hígado, no la neurona.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un estudiante de práctica dice que la gabapentina «aumenta el GABA». ¿Qué le aclaras?',
      opciones: [
        { texto: 'Que tiene razón, y que por eso se llama así.', correcta: false, retro: 'El nombre cuenta su historia, no su acción.' },
        { texto: 'Que se une a una pieza del canal de calcio, como la pregabalina.', correcta: true, retro: 'Esa pieza es la alfa-2-delta. Reduce la salida de mensajeros.' },
        { texto: 'Que bloquea los canales de sodio, igual que la fenitoína.', correcta: false, retro: 'Ese es otro grupo.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 3, titulo: 'Mira la gabapentina de cerca', texto: 'Usos, dosis por función renal y advertencias, para comparar con lo que acabas de leer.', boton: 'Ver la ficha', ruta: '/vademecum/gabapentina' },
    { titulo: 'Repasa los mecanismos', texto: 'Preguntas de farmacología para fijar receptores y canales.', boton: 'Presentar el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],

  ejemploResuelto: {
    titulo: 'Cómo se lo explicas a una familia',
    enunciado: 'Un papá te pregunta qué hace el levetiracetam «en la cabeza» de su hijo. Tienes un minuto y él no estudió ciencias. Es un guion inventado.',
    pasos: [
      { titulo: 'La imagen', accion: '«En una crisis, muchas neuronas gritan a la vez».', porque: 'Una imagen se recuerda. Una sigla, no.' },
      { titulo: 'Lo que hace', accion: '«Este medicamento hace que suelten menos señales, y así cuesta más que se contagie el grito».', porque: 'Es fiel a lo que se sabe: se une a la SV2A y modula esa liberación [3].' },
      { titulo: 'Lo que no hace', accion: '«No quita la epilepsia. Protege mientras lo toma».', porque: 'No hay pruebas de que modifiquen la enfermedad [3].' },
      { titulo: 'Lo que hay que mirar', accion: '«Si lo nota irritable o muy triste, me cuenta y llamamos al médico».', porque: 'La ficha advierte cambios de conducta y de ánimo [7].' },
      { titulo: 'La comprobación', accion: '«¿Cómo se lo contaría usted a la abuela?».', porque: 'Si lo puede contar, lo entendió.' },
    ],
    conclusion: 'Cinco frases, ninguna sigla y una puerta abierta para volver a preguntar.',
  },

  practica: {
    titulo: 'Tres cajas sobre el mostrador', objetivo: [2, 3, 4],
    enunciado: 'Una señora trae tres cajas de su casa: etosuximida de la nieta, fenitoína del esposo y perampanel de un sobrino. Quiere saber si «son lo mismo», porque todas dicen que son para la epilepsia, y si la nieta podría tomar la del esposo mientras le llega la suya. Son personajes inventados.',
    preguntas: ['¿En qué grupo pones cada una?', '¿Por qué la nieta no puede tomar la fenitoína?', '¿Qué haces para que no se quede sin tratamiento?'],
    pistas: ['La nieta seguramente tiene ausencias.', 'Dos de las tres actúan en canales, pero no en el mismo.'],
    solucion: [
      '**Grupos:** etosuximida, canal de calcio tipo T. Fenitoína, canal de sodio. Perampanel, receptor AMPA del glutamato.',
      '**Por qué no:** una ausencia es una crisis generalizada, y la fenitoína puede no servir o empeorarla [4]. Además la dosis de un adulto no es la de una niña.',
      '**Qué haces:** averiguas cuántas dosis le quedan, llamas a quien formuló y buscas dónde hay existencias. Quedarse sin tomas es urgente.',
    ],
  },

  caso: {
    titulo: 'El cambio que no ayudó', objetivo: 3,
    contexto: 'Un muchacho de 15 años empezó oxcarbazepina hace un mes, después de su primera convulsión. La toma completa. Ahora tiene sacudidas en los brazos cada mañana, y dos veces derramó el café. La familia quiere duplicar la dosis «para que coja fuerza». Es ficticio.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Les dices que un mes es muy poco tiempo y que esperen al control.', correcta: false, retro: 'Esperar serviría si estuviera igual. Está peor.' },
      { texto: 'Llamas a quien formuló, le cuentas las sacudidas de la mañana y pides que lo vean pronto.', correcta: true, retro: 'Ese detalle cambia el tratamiento. Mientras tanto no suben ni cortan nada.' },
      { texto: 'Apoyas subir la dosis, porque la oxcarbazepina se empieza bajita y quizá le falta.', correcta: false, retro: 'Si este medicamento no le va a su tipo de crisis, más dosis es más problema.' },
      { texto: 'Le pides que la suspenda hoy, ya que la oxcarbazepina parece estar causando las sacudidas.', correcta: false, retro: 'Cortarla de golpe puede desatar una convulsión. El cambio lo dirige el médico.' },
    ],
  },

  errores: [
    { error: 'Creer que «antiepiléptico» quiere decir que sirve para cualquier epilepsia.', correccion: 'La etosuximida casi solo sirve en ausencias, y la carbamazepina puede empeorar algunas generalizadas [4].' },
    { error: 'Pensar que dos medicamentos del mismo grupo se pueden cambiar entre sí.', correccion: 'La lamotrigina y la carbamazepina actúan en el canal de sodio, y su espectro es distinto.' },
    { error: 'Tomar el mareo y la visión doble como «algo normal al principio».', correccion: 'Pueden ser exceso de dosis o una interacción. Se pregunta y se avisa.' },
    { error: 'Explicar el valproato con un mecanismo inventado para quedar bien.', correccion: 'Se puede decir que tiene varios y que no están del todo claros. Eso también da confianza.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: 'Di los cuatro grupos sin mirar.', respuesta: 'Canales iónicos, más GABA, menos glutamato y menos liberación de mensajeros.' },
    { objetivo: 2, pregunta: '¿A qué proteína se une el levetiracetam?', respuesta: 'A la SV2A, que está en las bolsitas donde la neurona guarda sus mensajeros.' },
    { objetivo: 3, pregunta: '¿Qué tres medicamentos pueden empeorar una epilepsia generalizada?', respuesta: 'Carbamazepina, oxcarbazepina y fenitoína.' },
    { objetivo: 4, pregunta: '¿Cómo le dices a una mamá que el medicamento no cura?', respuesta: 'Que es como un freno: protege mientras está pisado. Por eso se toma todos los días.' },
  ],

  resumen: [
    'Cuatro caminos: canales, GABA, glutamato y liberación.',
    'Los que actúan en el canal de sodio frenan más a la neurona que más dispara.',
    'El mecanismo ayuda a entender, pero **no alcanza para escoger**. Mandan el tipo de crisis y la persona.',
    'Si empeora desde que empezó, o hay sacudidas al despertar, se llama al médico ese mismo día.',
  ],

  referencias: [
    WU, PIDATHALA, SILLS, LOSCHER, FVIMPAT, LYNCH, FKEPPRA, FDEPAKOTE, GENTON, CERULLI,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'mecanismo de acción de los antiepilépticos', 'clasificación de los antiepilépticos', 'canal de sodio y carbamazepina',
    'SV2A levetiracetam', 'epilepsia mioclónica juvenil', 'carbamazepina empeora crisis', 'medicamentos anticrisis', 'mioclonías al despertar',
  ],
};
