/**
 * Unidad 2, clase 4. Farmacología del interferón alfa-2b.
 *
 * Leídos en PMC: Vorona y otros, 2025, introducción, sección de señalización y
 * sección de efectos adversos; Wen y otros, 2025, la vía JAK-STAT y los genes
 * estimulados por interferón; Fenton y otros, 2021, las secciones de células
 * dendríticas, linfocitos, Treg y células tumorales con su figura 1; Yeoh y
 * otros, 2022, apartado 3.3.1; Ghaffari y otros, 2021, introducción; Corgiolu
 * y otros, 2025, sección 4; Shastri y otros, 2023, barreras oculares y
 * degradación de proteínas.
 *
 * El mecanismo viene de estudios de laboratorio y de revisiones. No demuestra
 * eficacia clínica: eso se ve en la clase 6. El uso en la neoplasia escamosa
 * de la superficie ocular se presenta siempre como «según la literatura».
 *
 * Sara es un personaje ficticio.
 */
import { VORONA, YEOH, GHAFFARI, WEN, FENTON, CORGIOLU, SHASTRI } from './fuentes.mjs';

export default {
  titulo: 'Farmacología del interferón alfa-2b',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la cuarta clase del Curso de interferón alfa-2b en colirio para visitadores médicos. Empiezas la segunda unidad y cambias de tema. Ya conoces la enfermedad; ahora vas a conocer la molécula. Al final vas a poder explicar, en lenguaje sencillo, qué hace el interferón dentro de una célula.',
  },
  objetivo: 'Al terminar vas a poder explicar los efectos antiviral, antiproliferativo e inmunomodulador del interferón alfa-2b, y justificar por qué el colirio se aplica cuatro veces al día.',
  gancho: {
    titulo: 'La pregunta de la oftalmóloga',
    texto: 'Sara lleva tres visitas hablando de la enfermedad. En la cuarta, la oftalmóloga la interrumpe con una pregunta corta: «¿y cómo actúa?». Sara responde que estimula las defensas. La especialista asiente y pregunta de nuevo: «¿contra qué, y por qué cuatro veces al día?». Esa segunda pregunta es la que separa a un visitador de un repartidor de folletos.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/interferon-senalizacion-jak-stat.webp', ancho: 730, alto: 377,
      credito: { fuente: 'Vorona K, Ryapolova A, Sokolova O, et al. Int J Mol Sci. 2025;26(23):11679, figura 3', url: 'https://doi.org/10.3390/ijms262311679', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Esquema de señalización. Arriba, el receptor IFNAR1 e IFNAR2 en la membrana, con JAK1 y TYK2. Debajo, parejas de proteínas STAT. A la izquierda, la ruta canónica con STAT1, STAT2 e IRF9 que llega al núcleo. A la derecha, rutas no canónicas con PI3K, STAT4, STAT5 y STAT6.',
      pie: 'La ruta canónica está a la izquierda: el trío de STAT1, STAT2 e IRF9 entra al núcleo y enciende los genes antivirales. A la derecha, las rutas alternas que activan otros programas de la célula [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/interferon-respuesta-antiviral.webp', ancho: 778, alto: 622,
      credito: { fuente: 'Wen C, Lan Q, Wang Y, et al. Mol Biomed. 2025;6:135, figura 3', url: 'https://doi.org/10.1186/s43556-025-00381-5', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos células. En la izquierda, infectada por un virus, los sensores celulares activan a IRF3, IRF7 y NF-kappa B y la célula produce interferón. En la derecha, el interferón se une a sus receptores, activa JAK y STAT y se expresan genes con efectores antivirales como OAS, MxA, ISG15 e IFIT.',
      pie: 'La célula infectada fabrica interferón y la célula vecina lo recibe. En la célula que recibe el mensaje se encienden los genes y aparecen los efectores antivirales [4].',
    },
  ],
  activacion: [
    { pregunta: 'Si el interferón actúa sobre las defensas, ¿qué pasa en alguien con las defensas debilitadas?', respuesta: 'Es esperable que responda menos, porque parte del efecto depende de células inmunes que funcionen.' },
    { pregunta: '¿Por qué una gota en el ojo necesita repetirse tantas veces al día?', respuesta: 'Porque la lágrima la diluye y la arrastra en pocos minutos, así que el contacto con la superficie es muy breve.' },
  ],
  objetivos: [
    'Describir qué es el interferón alfa-2b y cómo transmite su mensaje a la célula.',
    'Explicar el efecto antiviral y el efecto antiproliferativo con sus mediadores.',
    'Explicar el efecto inmunomodulador y por qué depende de las defensas del paciente.',
    'Justificar con la fisiología del ojo la frecuencia de cuatro aplicaciones al día.',
  ],
  conceptos: [
    { icono: 'Atom', termino: 'Citocina', definicion: 'Proteína que una célula libera para enviar instrucciones a otras células.' },
    { icono: 'GitBranch', termino: 'Vía JAK-STAT', definicion: 'Cadena de señales que lleva el mensaje del receptor hasta el núcleo y enciende genes.' },
    { icono: 'BookOpen', termino: 'Genes estimulados por interferón', definicion: 'Conjunto de genes que se transcriben tras la señal y producen los efectos del interferón.' },
    { icono: 'ShieldCheck', termino: 'Inmunomodulación', definicion: 'Cambio en el funcionamiento de las células de defensa, no en su número solamente.' },
    { icono: 'Droplets', termino: 'Biodisponibilidad ocular', definicion: 'Proporción de la gota que llega al tejido donde debe actuar.' },
  ],
  mapa: {
    centro: 'Cómo actúa',
    ramas: [
      { titulo: 'La molécula', icono: 'Atom', nodos: ['Citocina de tipo I', 'Recombinante', '166 aminoácidos'] },
      { titulo: 'La señal', icono: 'GitBranch', nodos: ['Receptor IFNAR', 'JAK1 y TYK2', 'ISGF3 al núcleo', 'Genes ISG'] },
      { titulo: 'Los efectos', icono: 'Layers', nodos: ['Antiviral', 'Antiproliferativo', 'Inmunomodulador'] },
      { titulo: 'En el ojo', icono: 'Droplets', nodos: ['La lágrima arrastra', 'Proteína frágil', 'Cuatro veces al día'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una proteína que lleva un mensaje',
      parrafos: [
        'El interferón alfa-2b es una citocina. Las citocinas son proteínas que las células usan para avisarse entre ellas de que hay un problema [2].',
        'Los interferones se agrupan según el receptor que usan. Los de tipo I reúnen trece subtipos de interferón alfa, además de beta, omega, épsilon y kappa. El interferón gamma es el único de tipo II [1].',
        'El que llega a una central de mezclas es recombinante. Se fabrica en laboratorio y no se extrae de donantes. El primer medicamento con interferón alfa-2b recibió aprobación en 1986, para melanoma, cáncer de riñón, linfoma folicular y varias leucemias [1].',
        'En la práctica clínica conviven dos formas muy parecidas: alfa-2a y alfa-2b. Se diferencian en un solo aminoácido, el número 23 [2]. Por eso el nombre completo de la molécula importa cuando hablas con un especialista.',
        'Es una proteína pequeña. Tiene 166 aminoácidos y lleva un azúcar unido a la treonina 106 [3]. Esa naturaleza proteica explica buena parte de lo que verás en la clase siguiente sobre su preparación.',
        'Queda un dato que conviene tener claro desde el inicio. Casi todas las células del cuerpo tienen receptores para el interferón alfa [1]. Cuando el medicamento se administra por vía sistémica, el mensaje llega a todas partes. Una gota en el ojo plantea una situación muy distinta.',
      ],
    },
    {
      titulo: 'El interruptor: la vía JAK-STAT',
      parrafos: [
        'El interferón no entra a la célula. Se queda afuera y se une a un receptor llamado IFNAR, que tiene dos piezas: IFNAR1 e IFNAR2 [1].',
        'Esa unión acerca dos enzimas que esperan del lado interno de la membrana, JAK1 y TYK2. Al activarse, las enzimas fosforilan a unas proteínas llamadas STAT [1].',
        'STAT1 y STAT2 fosforiladas se asocian con IRF9. Ese trío recibe el nombre de ISGF3, viaja al núcleo y se pega a una región del ADN llamada ISRE [1].',
        'Ahí ocurre lo importante. Se transcriben cientos de genes estimulados por interferón. Sus productos dejan a la célula en un estado antiviral y antiproliferativo [1].',
        'La misma señal puede tomar rutas alternas. STAT1 forma parejas consigo misma y enciende genes inflamatorios y de muerte celular programada. También participan las vías PI3K y MAPK [1].',
        'Un detalle que se olvida con frecuencia: la señal se apaga sola. El sistema tiene frenos que limitan su intensidad y su duración, para que una respuesta útil no se convierta en daño [4]. El interferón es un mensaje, no un interruptor trabado.',
      ],
    },
    {
      titulo: 'El efecto antiviral',
      parrafos: [
        'Entre los genes que se encienden hay tres muy estudiados: MX1, OAS y PKR [4]. Cada uno ataca un paso distinto de la multiplicación viral.',
        'OAS fabrica unas moléculas que activan a la RNasa L, y esa enzima degrada el ARN del virus. PKR fosforila un factor de inicio y frena la fabricación de proteínas. Las proteínas Mx impiden que la nucleocápside viral se desplace dentro de la célula [4].',
        'Fíjate en el segundo mecanismo. Frenar la traducción detiene al virus, pero también enlentece a la célula que lo alberga. Antiviral y antiproliferativo no son compartimentos separados: comparten herramientas.',
        'Ese efecto tiene interés aquí por una razón concreta. El virus del papiloma humano se considera un cofactor de la neoplasia escamosa de la superficie ocular [2].',
        'Aun así, cuidado con la conclusión fácil. Que el interferón tenga actividad antiviral no significa que el beneficio en esta enfermedad se explique solo por ahí. La evidencia clínica no separa los mecanismos.',
      ],
    },
    {
      titulo: 'El efecto antiproliferativo',
      parrafos: [
        'Una revisión del manejo de esta neoplasia resume tres acciones del interferón alfa-2b sobre el tumor: antiproliferativa, antiangiogénica y citotóxica [2].',
        'Las logra por varias vías a la vez. Cambia la expresión de genes, induce apoptosis, inhibe la síntesis de proteínas y favorece la vigilancia inmunitaria [2].',
        'En modelos de laboratorio, el interferón de tipo I actúa de forma directa sobre células premalignas y malignas. Induce muerte celular programada y detiene el ciclo celular. También aumenta la expresión de p53, un supresor tumoral [5].',
        'La acción antiangiogénica merece una frase aparte. Un tumor que crece necesita vasos nuevos. Si se forman menos vasos, el tejido anormal recibe menos oxígeno y nutrientes [2].',
        'Nada de esto es prueba de eficacia. Son mecanismos observados en laboratorio y recogidos en revisiones. Lo que sí demuestra resultados son las series clínicas, y esas las estudias en la clase 6. Ese orden importa cuando un médico pide datos: primero el resultado en pacientes y después la explicación biológica.',
      ],
    },
    {
      titulo: 'El efecto inmunomodulador',
      parrafos: [
        'La tercera acción es la que más se nombra y la que peor se explica. El interferón alfa-2b aumenta el reconocimiento del tumor por el huésped, porque mejora la presentación de antígenos a los linfocitos T [6].',
        'El detalle es más rico. El interferón de tipo I madura a las células dendríticas y mejora su capacidad de mostrar antígenos tumorales. Activa a las células asesinas naturales y favorece la expansión de los linfocitos T CD8 [5].',
        'También mueve el ambiente del tumor en la otra dirección. Disminuye la actividad supresora de los linfocitos T reguladores, que normalmente frenan la respuesta [5].',
        'En el plano de las señales, el interferón alfa-2b aumenta el ARN mensajero de la interleucina 2 y del interferón gamma, y reduce el de la interleucina 10 [2]. Son cambios que empujan hacia una respuesta más activa.',
        'La misma revisión añade una condición que no puedes omitir en la visita. Este efecto necesita un paciente inmunocompetente [2]. Si las defensas no responden, falta una parte del mecanismo.',
        'Y hay una advertencia adicional en la literatura básica. La exposición prolongada al interferón también induce efectos contrarios, como el agotamiento de linfocitos y la expresión de moléculas que frenan la respuesta [5]. La biología rara vez es una flecha en un solo sentido.',
      ],
    },
    {
      titulo: 'Por qué cuatro veces al día',
      parrafos: [
        'Ahora la segunda pregunta de la oftalmóloga. La respuesta no está en el tumor, sino en la superficie del ojo.',
        'Menos del 5 % de lo que se instila atraviesa hacia la cámara anterior. Más del 95 % se elimina por la vía nasolagrimal hacia el tubo digestivo, arrastrado por el recambio de lágrima [7].',
        'Para una molécula proteica hay un problema añadido. Las proteínas se degradan por enzimas y se desnaturalizan con cambios de temperatura, de pH o de sales [7]. El ojo no es un ambiente amable para ellas.',
        'En el plano sistémico, el interferón alfa tiene vida media corta. Por eso se desarrollaron las formas pegiladas, que mantienen concentraciones estables y se inyectan una vez por semana [1].',
        'En un colirio magistral no se puede pegilar nada. La única forma de sostener el contacto es repetir la gota. De ahí el esquema que verás descrito: cuatro veces al día, sin interrupciones, hasta uno o dos meses después de la resolución clínica [6].',
        'Esto cambia lo que dices en la visita. La frecuencia no es una costumbre, es una consecuencia de la fisiología. Saltarse una dosis de un colirio así no es igual que olvidar una tableta de un medicamento de vida media larga.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'Del receptor al gen',
      alt: 'Esquema de cuatro pasos: el receptor IFNAR recibe al interferón, JAK1 y TYK2 se activan, el trío ISGF3 entra al núcleo y se transcriben los genes estimulados por interferón.',
      nodos: [
        { icono: 'Target', titulo: 'Receptor IFNAR', efecto: 'Recibe', texto: 'El interferón se une por fuera a las dos piezas del receptor.', tono: 'normal' },
        { icono: 'Activity', titulo: 'JAK1 y TYK2', efecto: 'Activan', texto: 'Las enzimas del lado interno se encienden y fosforilan a las STAT.', tono: 'normal' },
        { icono: 'Shuffle', titulo: 'ISGF3', efecto: 'Traslada', texto: 'STAT1, STAT2 e IRF9 forman un trío que entra al núcleo.', tono: 'bien' },
        { icono: 'BookOpen', titulo: 'Genes ISG', efecto: 'Transcriben', texto: 'Se encienden cientos de genes estimulados por interferón.', tono: 'bien' },
      ],
      resultado: 'La célula queda en estado antiviral y antiproliferativo.',
      fuente: 'Vorona y otros, 2025 [1], y Wen y otros, 2025 [4].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Los tres efectos y sus mediadores',
      alt: 'Tabla de tres filas con el efecto antiviral, el antiproliferativo y el inmunomodulador, sus mediadores principales y lo que significan en la visita médica.',
      columnas: ['Efecto', 'Mediadores descritos', 'Qué significa en la visita'],
      filas: [
        ['Antiviral', 'MX1, OAS y PKR frenan la replicación y la traducción', 'El papiloma humano es cofactor de la enfermedad'],
        ['Antiproliferativo', 'Apoptosis, detención del ciclo, p53, menos vasos nuevos', 'Actúa sobre el tejido anormal, no solo sobre las defensas'],
        ['Inmunomodulador', 'Células dendríticas, asesinas naturales, CD8, menos actividad Treg', 'Necesita un paciente inmunocompetente'],
      ],
      fuente: 'Wen y otros, 2025 [4]; Fenton y otros, 2021 [5]; Yeoh y otros, 2022 [2], y Corgiolu y otros, 2025 [6].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Mecanismo no es eficacia',
      texto: 'Explicar cómo actúa una molécula no demuestra que funcione en pacientes. Si un médico te pide resultados, lleva las series clínicas, no la vía de señalización.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'dato',
      titulo: 'La cuenta de la gota',
      texto: 'Más del 95 % de lo instilado se va por la vía nasolagrimal. Esa cifra es el mejor argumento para explicar por qué el esquema publicado repite la dosis cuatro veces al día.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Qué hace el interferón alfa-2b al llegar a la célula?',
      opciones: [
        { texto: 'Entra al núcleo y modifica directamente el ADN de la célula.', correcta: false, retro: 'No entra. Se queda fuera y la señal la llevan otras proteínas.' },
        { texto: 'Se une al receptor IFNAR y activa la vía JAK-STAT.', correcta: true, retro: 'Correcto. De ahí sale el trío que viaja al núcleo [1].' },
        { texto: 'Destruye la membrana de las células anormales por contacto directo.', correcta: false, retro: 'Ese no es su mecanismo. Actúa por señalización.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Por qué se advierte que el paciente debe ser inmunocompetente?',
      opciones: [
        { texto: 'Porque el medicamento se inactiva en la sangre de esos pacientes.', correcta: false, retro: 'No es un problema de inactivación del producto.' },
        { texto: 'Porque parte del efecto depende de células de defensa que respondan.', correcta: true, retro: 'Correcto. Dendríticas, asesinas naturales y linfocitos T participan [2,5].' },
        { texto: 'Porque la enfermedad solo aparece en personas con defensas normales.', correcta: false, retro: 'Al contrario: la inmunosupresión es un factor de riesgo.' },
      ],
    },
    {
      despuesDe: 6, objetivo: 4,
      pregunta: '¿Cuál es el mejor argumento fisiológico para las cuatro aplicaciones diarias?',
      opciones: [
        { texto: 'Que la lágrima arrastra casi toda la dosis en poco tiempo.', correcta: true, retro: 'Correcto. Más del 95 % se va por la vía nasolagrimal [7].' },
        { texto: 'Que el interferón necesita acumularse dentro del globo ocular.', correcta: false, retro: 'El objetivo es la superficie, no el interior del ojo.' },
        { texto: 'Que así se reduce el riesgo de efectos adversos de la molécula.', correcta: false, retro: 'Más dosis no reducen los efectos adversos locales.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Refuerza las bases', texto: 'El examen de farmacología general repasa receptores, vías de administración y biodisponibilidad. Son los tres conceptos que sostienen esta clase.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacologia-general' },
    { titulo: 'Practica la explicación', texto: 'Explica en voz alta, en menos de un minuto, los tres efectos del interferón y la razón de las cuatro aplicaciones. Después revisa cómo se cuidan los efectos de los tratamientos oncológicos.', boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-oncologia-de-soporte' },
  ],
  ejemploResuelto: {
    titulo: 'Sara arma su respuesta de un minuto',
    enunciado: 'Sara quiere responder a la oftalmóloga sin leer un papel. Decide construir la explicación en cuatro pasos y practicarla antes de la visita.',
    pasos: [
      { titulo: 'Nombrar la molécula', accion: 'Dice que es una citocina recombinante de tipo I.', porque: 'Ubica al interferón entre las proteínas de señalización, no entre los citotóxicos [2].' },
      { titulo: 'Contar la señal', accion: 'Explica que se une al receptor de la membrana y activa la vía JAK-STAT.', porque: 'El trío de STAT1, STAT2 e IRF9 enciende los genes del interferón [1].' },
      { titulo: 'Separar los efectos', accion: 'Enumera el antiviral, el antiproliferativo y el inmunomodulador.', porque: 'Son tres acciones descritas, con mediadores distintos [2,4].' },
      { titulo: 'Poner el límite', accion: 'Añade que el efecto inmune requiere defensas que funcionen.', porque: 'La revisión lo exige de forma explícita [2].' },
      { titulo: 'Cerrar con la frecuencia', accion: 'Explica que la lágrima arrastra casi toda la gota.', porque: 'Menos del 5 % penetra, así que el contacto hay que repetirlo [7].' },
    ],
    conclusion: 'La respuesta dura cincuenta segundos y no promete nada. La oftalmóloga ya sabe que Sara leyó, y eso cambia el tono de la conversación siguiente.',
  },
  practica: {
    titulo: 'Corrige el argumento',
    objetivo: [1, 2, 3],
    enunciado: 'Un compañero propone esta frase para la visita: «El interferón alfa-2b entra a la célula tumoral, la destruye por contacto y sirve igual en cualquier paciente».',
    preguntas: [
      '¿Es cierto que entra a la célula?',
      '¿Destruye el tejido por contacto directo?',
      '¿Sirve igual en cualquier paciente?',
    ],
    pistas: [
      'Piensa dónde está el receptor.',
      'Revisa qué mediadores producen el efecto antitumoral.',
      'Recuerda la condición que pide la revisión.',
    ],
    solucion: [
      'No. Se une a un receptor de la membrana y la señal la llevan las proteínas JAK y STAT [1].',
      'No. El efecto viene de la expresión de genes, la apoptosis, la menor formación de vasos y la respuesta inmune [2,5].',
      'No. El efecto inmunomodulador requiere un paciente inmunocompetente [2].',
    ],
  },
  caso: {
    titulo: 'La pregunta del residente',
    objetivo: [2, 4],
    contexto: 'Un residente te dice que si el interferón es antiviral, bastaría con una aplicación diaria, como en algunos antivirales orales. Pide tu opinión antes de la junta.',
    pregunta: '¿Qué respuesta se apoya mejor en la literatura?',
    opciones: [
      { texto: 'Que una sola aplicación diaria basta, porque el efecto del interferón dura toda la jornada.', correcta: false, retro: 'Ningún estudio de esta enfermedad describe ese esquema.' },
      { texto: 'Que la lágrima elimina casi toda la dosis y el esquema descrito repite cuatro veces.', correcta: true, retro: 'Correcto. La fisiología ocular explica la frecuencia [6,7].' },
      { texto: 'Que el efecto antiviral es el único que importa en el manejo clínico de esta enfermedad.', correcta: false, retro: 'También actúan el efecto antiproliferativo y el inmunomodulador.' },
    ],
  },
  errores: [
    { error: 'Decir que el interferón entra a la célula y actúa sobre el ADN.', correccion: 'Se une al receptor IFNAR y la señal viaja por la vía JAK-STAT [1].' },
    { error: 'Resumir el mecanismo como «sube las defensas».', correccion: 'Son tres efectos: antiviral, antiproliferativo e inmunomodulador [2].' },
    { error: 'Presentar el mecanismo como prueba de eficacia.', correccion: 'La eficacia se discute con series clínicas, no con vías de señalización.' },
    { error: 'Omitir que el efecto inmune necesita defensas que respondan.', correccion: 'La revisión exige un paciente inmunocompetente [2].' },
    { error: 'Explicar la frecuencia como una costumbre del especialista.', correccion: 'Más del 95 % de la gota se elimina por la vía nasolagrimal [7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿A qué grupo de interferones pertenece el alfa-2b?', respuesta: 'A los de tipo I, que incluyen trece subtipos alfa además de beta, omega, épsilon y kappa.' },
    { objetivo: 1, pregunta: '¿Qué proteínas llevan la señal del receptor al núcleo?', respuesta: 'JAK1 y TYK2 activan a las STAT, y el trío de STAT1, STAT2 e IRF9 entra al núcleo.' },
    { objetivo: 2, pregunta: 'Nombra tres genes del efecto antiviral.', respuesta: 'MX1, OAS y PKR.' },
    { objetivo: 2, pregunta: '¿Qué acciones antitumorales se le describen?', respuesta: 'Antiproliferativa, antiangiogénica y citotóxica, con apoptosis y detención del ciclo celular.' },
    { objetivo: 3, pregunta: '¿Sobre qué células de defensa actúa?', respuesta: 'Dendríticas, asesinas naturales y linfocitos T CD8, y reduce la actividad supresora de los Treg.' },
    { objetivo: 3, pregunta: '¿Qué condición del paciente pide la literatura?', respuesta: 'Que sea inmunocompetente.' },
    { objetivo: 4, pregunta: '¿Qué proporción de la gota se pierde por la vía nasolagrimal?', respuesta: 'Más del 95 %.' },
  ],
  resumen: [
    'El interferón alfa-2b es una citocina recombinante de tipo I que actúa desde fuera de la célula [1].',
    'La señal viaja por la vía JAK-STAT y enciende los genes estimulados por interferón [1,4].',
    'Produce tres efectos: antiviral, antiproliferativo e inmunomodulador, y el último exige inmunocompetencia [2,5].',
    'La lágrima elimina más del 95 % de la gota, y por eso el esquema descrito repite cuatro veces al día [6,7].',
  ],
  referencias: [VORONA, YEOH, GHAFFARI, WEN, FENTON, CORGIOLU, SHASTRI],
  keywords: ['interferón alfa-2b', 'farmacología', 'JAK-STAT', 'inmunomodulación', 'biodisponibilidad ocular', 'neoplasia escamosa de la superficie ocular'],
};
