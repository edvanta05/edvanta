/**
 * Clase 16. Fuentes leídas: ICH Q10 completa; ICH Q9(R1), secciones 3 a 5.3;
 * preguntas y respuestas de ICH (R5), apartado 5; Resolución 1160 de 2016,
 * Anexo 1 numerales 1, 2, 4 y 10; Regis 2021, métodos y resultados de aspecto
 * (PubMed Central). Solo el resumen: Takahashi 2023 y Charoo 2019.
 *
 * Gráfico: porcentajes de frascos con aspecto aceptable copiados de Regis 2021
 * (83,3 % sin tratar y 10,6 % siliconados, misma solución de sacarosa al 5 %).
 * No hay cálculos. La ficha de conocimiento, el caso de Yumbo y los ejemplos de
 * formalidad son elaboración nuestra.
 */
import { Q10, Q9, QA, R1160, TAKAHASHI_KM, CHAROO, REGIS } from './fuentes.mjs';

export default {
  titulo: 'Habilitadores del PQS: gestión del conocimiento y gestión de riesgos de calidad',
  estiloCitas: 'vancouver',
  duracion: 20,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Hoy vamos a hablar de lo que una empresa sabe y de lo que teme. Dicho en el idioma de la guía ICH Q10: gestión del conocimiento y gestión de riesgos de calidad. La guía los llama habilitadores, porque son los que hacen posible todo lo demás. Trae a la mente a esa persona de tu trabajo a la que todos llaman cuando algo no sale. Vamos a empezar por ella.' },
  objetivo: 'El objetivo de hoy es que aprendas a sacar el conocimiento de la cabeza de unas pocas personas y a usarlo para decidir mejor, con un esfuerzo que corresponda al riesgo.',
  gancho: {
    titulo: 'El último mes de Eugenia',
    texto: 'Eugenia opera el granulador de un laboratorio de Yumbo desde hace veintidós años. Sabe cuándo la mezcla está lista por el sonido del motor. Sabe que en los meses de lluvia hay que agregar menos agua. Se jubila en un mes. Arnulfo, el jefe de garantía de calidad, revisa el procedimiento: no dice nada del sonido ni de la lluvia. Esa misma semana, compras avisa que el proveedor de uno de los ingredientes cambió su proceso. «Es el mismo producto, cumple la misma especificación», dice el correo. Arnulfo tiene un mes, una libreta en blanco y dos decisiones por tomar. ¿Por dónde empieza?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un profesional con bata muestra un frasco a cinco compañeros de uniforme; una de ellas toma notas.',
      pie: 'Lo que alguien aprendió en años de oficio se conserva cuando se comparte y se escribe.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/manitol-en-dos-formas-cristalinas.webp', ancho: 735, alto: 420,
      alt: 'Seis fotos en gris de granos de manitol al microscopio electrónico: unos alargados, otros en bloque y otros redondeados.',
      pie: 'El mismo ingrediente, manitol, visto al microscopio electrónico. Las fotos a y c son dos polvos con la misma fórmula química, pero con los cristales organizados de forma distinta: delta el primero, beta el segundo. Las fotos b y d muestran esos polvos después de compactarlos, y las dos de la derecha, un manitol granulado por aspersión. En los círculos amarillos se marca la superficie más rugosa. Todos se llaman igual en la etiqueta. Saber que no se comportan igual en la máquina es conocimiento, y alguien tiene que guardarlo.',
      credito: { fuente: 'Mareczek L, Riehl C, Harms M, et al. Pharmaceutics. 2022;14(10):2128, figura 1', url: 'https://doi.org/10.3390/pharmaceutics14102128', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/liofilizados-aceptable-empanado-y-hervido.webp', ancho: 739, alto: 466,
      alt: 'Tres frascos de vidrio. El A tiene un bloque blanco parejo; el B, polvo pegado en la pared; en el C el producto subió por el vidrio.',
      pie: 'Tres frascos con la misma solución de azúcar, secada por congelación. El A tiene buen aspecto. En el B, un velo de polvo empañó la pared. En el C el líquido hirvió, subió por el vidrio y dejó el fondo casi vacío. ¿Qué cambió en el C? El interior del frasco: tenía una capa de silicona. Es un experimento, no un producto comercial. Muestra cómo un cambio que parece menor puede cambiarlo todo.',
      credito: { fuente: 'Regis F, Arsiccio A, Bourlès E, et al. Pharmaceutics. 2021;13(11):1766, figura 3', url: 'https://doi.org/10.3390/pharmaceutics13111766', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A, B y C.' },
    },
  ],
  activacion: [
    { pregunta: '¿Quién es la Eugenia de tu trabajo? ¿Qué dejaría de funcionar si mañana no llega?', respuesta: 'Lo primero que se te ocurrió es, casi seguro, lo primero que habría que escribir.' },
    { pregunta: 'Si no sabes qué puede salir mal con un cambio, ¿el riesgo es bajo o es desconocido?', respuesta: 'Es desconocido. No saber también cuenta: la guía de riesgos lo llama incertidumbre y pide más cuidado cuando es alta.' },
  ],
  objetivos: [
    'Explicar por qué el conocimiento y el riesgo hacen posible el resto del sistema.',
    'Captar un conocimiento de planta en cuatro pasos y dejarlo útil para otra persona.',
    'Aplicar los dos principios de la gestión de riesgos de calidad.',
    'Escoger cuánta formalidad necesita una evaluación de riesgo.',
  ],
  conceptos: [
    { icono: 'Puzzle', termino: 'Habilitador', definicion: 'Herramienta o proceso que da los medios para alcanzar un objetivo [1].' },
    { icono: 'BookOpen', termino: 'Gestión del conocimiento', definicion: 'Forma ordenada de adquirir, analizar, guardar y difundir lo que se sabe de productos, procesos y componentes [1].' },
    { icono: 'Scale', termino: 'Gestión de riesgos de calidad', definicion: 'Proceso ordenado para evaluar, controlar, comunicar y revisar los riesgos para la calidad de un medicamento durante toda su vida [1,2].' },
    { icono: 'Eye', termino: 'Incertidumbre', definicion: 'Lo que no se sabe sobre un peligro, un daño y su riesgo [2].' },
    { icono: 'Gauge', termino: 'Formalidad', definicion: 'Cuánta estructura se le pone a una evaluación: equipo, herramientas e informe. Va de poca a mucha, sin una frontera fija [2].' },
  ],
  mapa: {
    centro: 'Los dos habilitadores',
    ramas: [
      { titulo: 'Conocimiento', icono: 'BookOpen', nodos: ['Adquirir', 'Analizar', 'Guardar', 'Difundir'] },
      { titulo: 'Riesgo', icono: 'Scale', nodos: ['¿Qué puede salir mal?', '¿Qué tan probable es?', '¿Qué consecuencias tendría?'] },
      { titulo: 'Cómo se ayudan', icono: 'Repeat', nodos: ['Saber más reduce la incertidumbre', 'El riesgo señala qué falta por saber'] },
      { titulo: 'Límites', icono: 'AlertTriangle', nodos: ['No justifican incumplir', 'No exigen un software', 'El tamaño del esfuerzo sigue al riesgo'] },
    ],
  },
  secciones: [
    {
      titulo: 'Dos ayudas para todo el sistema',
      parrafos: [
        'Imagina que tu empresa ya tiene su política, sus procedimientos y su gente. ¿Qué necesita para tomar buenas decisiones cada día? Dos cosas: **saber** y **medir el peligro**. Eso son los habilitadores de Q10. La guía explica que usarlos permite aplicar el modelo con éxito, porque dan los medios para decidir con base en la ciencia y en el riesgo [1].',
        'Fíjate en los correos de la semana. ¿Aprobamos este cambio? ¿Investigamos a fondo o basta una corrección? ¿Cada cuánto auditamos a este proveedor? Ninguna de esas preguntas se contesta con un formato. Se contesta con lo que sabemos del proceso y con lo que podría pasarle al paciente.',
        'Un ejemplo corto. Dos plantas reciben la misma queja: una tableta partida en el blíster. En la primera, alguien recuerda que hace tres años pasó lo mismo por una guía desajustada, encuentra el informe y la revisa en una hora. En la segunda nadie sabe nada, y empiezan de cero. Las dos tienen el mismo procedimiento de quejas. La diferencia es lo que cada una **conserva**.',
        'Por eso no son un departamento ni un trámite más. Atraviesan todo: desde el desarrollo del producto hasta su descontinuación.',
      ],
    },
    {
      titulo: 'El conocimiento, en cuatro verbos',
      parrafos: [
        'Q10 define la gestión del conocimiento con cuatro verbos: **adquirir, analizar, guardar y difundir** [1]. Vamos a usarlos con Eugenia.',
        '**Adquirir.** Arnulfo se sienta con ella tres mañanas junto al granulador. No le pide que escriba un manual. Le pregunta: ¿en qué momento decides parar? ¿Qué oyes, qué ves, qué tocas? ¿Qué haces distinto cuando llueve? También junta los registros de lotes, las desviaciones y las quejas. El conocimiento está en las personas y también en papeles que nadie ha vuelto a leer.',
        '¿De dónde más se puede sacar? La ICH publicó una lista larga de ejemplos. Los estudios de desarrollo, las validaciones, la estabilidad, los informes de investigación, los datos de las materias primas y hasta la literatura científica. También los proveedores, que conocen su material mejor que nadie [3]. En una planta con años de historia, casi siempre falta tiempo para leer lo que ya está escrito. Datos hay de sobra.',
        '**Analizar.** Lo que dice Eugenia es una pista, y hay que probarla. El sonido del motor cambia porque la mezcla ofrece más resistencia, y eso se puede medir con el consumo de energía. Lo de la lluvia se compara con la humedad del ambiente en los últimos lotes. Si los datos lo confirman, la intuición se vuelve conocimiento. Si no, también se aprende.',
        '**Guardar.** En un lugar donde alguien lo encuentre sin preguntar. **Difundir.** Con quien lo necesita, en el momento en que lo necesita: en la capacitación, en el procedimiento, junto a la máquina. Lo que se guarda y nadie usa es memoria, no gestión.',
      ],
    },
    {
      titulo: 'No hace falta comprar un sistema',
      parrafos: [
        'Al oír hablar de gestión del conocimiento, muchas empresas piensan en un programa costoso. La ICH ya contestó esa duda. No exige un sistema informático dedicado, aunque reconoce que puede ayudar mucho. Tampoco dice cuál es la forma ideal de hacerlo: cada compañía decide [3].',
        '¿Y en una inspección? La respuesta oficial es que no hay un requisito de tener un sistema formal. Lo que sí se espera es que el conocimiento de los distintos procesos **se use** [3]. Es una diferencia fina e importante. Si tres desviaciones cuentan la misma historia y nadie las juntó, el problema no es que falte software.',
        'En Colombia, la Resolución 1160 no nombra la gestión del conocimiento. Pero pide cosas que la necesitan: capacitar al personal en sus labores, comprobar en la práctica que esa capacitación sirvió y evaluar con regularidad la calidad de los productos [4]. Así que organizar lo que sabes es una buena práctica que, además, te facilita cumplir.',
        'Del dicho al hecho hay trecho. En una encuesta a compañías farmacéuticas de Japón, el **94 %** de quienes respondieron reconocía el conocimiento como un habilitador de Q10. Y aun así, muchas contaron que les cuesta llevarlo a la práctica [5]. Saber que es importante no lo hace funcionar.',
      ],
    },
    {
      titulo: 'El riesgo, con dos principios',
      parrafos: [
        'Vamos al segundo habilitador. Tiene su propia guía, ICH Q9, y todo un curso por delante. Aquí nos quedamos con el corazón, que son **dos principios** [2].',
        'El primero: el riesgo se evalúa con conocimiento científico y siempre se conecta con la **protección del paciente**. También cuando el daño es que el medicamento falte. La pregunta final no es cuánto le cuesta a la planta, sino qué le pasa a quien lo toma.',
        'El segundo: el esfuerzo debe corresponder al riesgo. Cambiar el color de una carpeta y cambiar el proveedor de un principio activo no merecen la misma reunión.',
        'Para empezar a evaluar bastan tres preguntas. **¿Qué puede salir mal? ¿Qué tan probable es? ¿Qué consecuencias tendría?** [2]. Son tan sencillas que se suelen saltar. Hazlas en voz alta con dos personas de áreas distintas y vas a oír respuestas que no esperabas.',
        'Vas a notar algo más: las respuestas no coinciden. Quien opera la máquina ve un peligro; quien hace los análisis ve otro. La guía lo llama **subjetividad**. Reconoce que no se puede eliminar, y pide mantenerla bajo control con buenas preguntas, escalas bien definidas y datos [2]. Por eso ayuda tener en la misma mesa a producción, laboratorio y calidad. Un puntaje asignado a solas suele retratar a quien lo puso.',
        '¿Y cuánta estructura ponerle? La versión actual de la guía propone mirar tres cosas: cuánto **no sabemos**, qué tan **importante** es la decisión y qué tan **complejo** es el asunto [2]. Si las tres son altas, reúne un equipo, usa una herramienta y deja un informe. Si son bajas, unas líneas en el registro alcanzan. Y hay una excusa que la guía cierra: la falta de tiempo o de gente no justifica bajar la formalidad.',
      ],
    },
    {
      titulo: 'Cuando se sueltan la mano',
      parrafos: [
        'Los dos habilitadores se alimentan. **Lo que aprendes reduce la incertidumbre**, y lo que temes te dice qué te falta por aprender. ¿Qué pasa cuando se separan?',
        'En 2018 empezaron los retiros mundiales de valsartán y otros medicamentos para la presión. Contenían impurezas de la familia de las nitrosaminas, que pueden causar cáncer. Quienes estudiaron el caso encontraron el origen en un cambio del proceso de fabricación del principio activo. El fabricante **no evaluó bien el impacto** de ese cambio, y no consideró que pudiera formarse una impureza de ese tipo. La práctica habitual era vigilar las impurezas a partir de cierta cantidad, sin preguntarse antes cuáles podía crear la nueva ruta [6].',
        'Lee otra vez el correo que recibió Arnulfo: «Es el mismo producto, cumple la misma especificación». ¿Te suena? Una especificación solo encuentra lo que alguien pensó en buscar. Por eso, ante un cambio del proveedor, la pregunta útil es otra: ¿qué cambió exactamente y qué podría aparecer que hoy no medimos?',
        'Un último límite, y es firme. La gestión de riesgos **no sirve para justificar un incumplimiento** ni una práctica que de otro modo sería inaceptable [2]. Si la norma lo exige, se hace. El análisis te ayuda a decidir cómo, no si cumples.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Lo que sabe Eugenia, paso a paso',
      alt: 'El saber de una operaria se recoge, se comprueba con datos, se guarda en el procedimiento y se enseña a otra persona.',
      nodos: [
        { icono: 'Search', titulo: 'Adquirir', efecto: 'Preguntar y observar', texto: '«Cuando llueve le pongo menos agua». Se anota con sus palabras, junto a la máquina.', tono: 'normal' },
        { icono: 'LineChart', titulo: 'Analizar', efecto: 'Comprobar', texto: 'Se compara el agua usada con la humedad del ambiente en los lotes anteriores.', tono: 'alerta' },
        { icono: 'Archive', titulo: 'Guardar', efecto: 'Dejarlo donde se encuentre', texto: 'Entra al procedimiento como un intervalo de agua según la humedad.', tono: 'normal' },
        { icono: 'GraduationCap', titulo: 'Difundir', efecto: 'Que otra persona lo use', texto: 'Quien la reemplaza hace tres lotes con ella al lado antes de su despedida.', tono: 'bien' },
      ],
      resultado: 'El intervalo cambia el proceso: antes de aplicarlo pasa por el control de cambios.',
      fuente: 'ejemplo nuestro, con los cuatro verbos de ICH Q10 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: '¿Cuánta formalidad necesita esta decisión?',
      alt: 'Una decisión sencilla y conocida necesita pocas líneas; una importante, compleja y con dudas necesita equipo, herramienta e informe.',
      columnas: ['Decisión', 'Lo que no sabemos', 'Importancia', 'Complejidad', 'Qué hacer'],
      filas: [
        ['Cambiar el diseño de un formato interno', 'Bajo', 'Baja', 'Baja', 'Anotar el motivo en el control de cambios'],
        ['Ajustar el agua de granulación según la humedad', 'Medio', 'Alta', 'Media', 'Reunir a producción y calidad, revisar datos y dejar registro'],
        ['Aceptar el nuevo proceso del proveedor', '**Alto**', '**Alta**', '**Alta**', 'Equipo de varias áreas, herramienta de riesgo e informe'],
      ],
      nota: 'Es un ejemplo nuestro. El nivel de cada casilla se discute en equipo y se justifica.',
      fuente: 'criterios de ICH Q9(R1), sección 5.1 [2].',
    },
    {
      tipo: 'grafico', despuesDe: 5,
      titulo: 'Un solo cambio en el frasco',
      alt: 'Con la misma solución, 83 de cada 100 frascos sin tratar tuvieron buen aspecto; con silicona por dentro, solo 11 de cada 100.',
      eje: 'Porcentaje de frascos con aspecto aceptable después del secado.',
      barras: [
        { etiqueta: 'Vidrio sin tratar', valor: 83.3, rotulo: '83,3 %', tono: 'bien' },
        { etiqueta: 'Vidrio con silicona', valor: 10.6, rotulo: '10,6 %', tono: 'alto' },
      ],
      nota: 'Lotes de laboratorio de 200 frascos, con solución de sacarosa. Los autores también encontraron cómo evitar el defecto en otra fórmula.',
      fuente: 'estudio de Regis y colaboradores [7].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: '«Cumple la misma especificación» no cierra el tema',
      texto: 'La especificación mide lo que ya se conocía. Ante un cambio de proceso del proveedor, pregunta **qué cambió, por qué y qué impurezas o propiedades nuevas podrían aparecer**.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Eugenia cuenta que con cierto lote de lactosa «la masa se pone pegajosa». ¿Cuál es el paso que sigue?',
      opciones: [
        { texto: 'Escribirlo tal cual en el procedimiento, porque ella sabe.', correcta: false, retro: 'Su experiencia es valiosa, pero todavía es una pista. Antes de cambiar el proceso hay que comprobarla.' },
        { texto: 'Compararlo con los datos de los lotes hechos con esa lactosa.', correcta: true, retro: 'Eso es analizar. Si los registros lo confirman, ya puedes guardarlo como conocimiento y decidir qué hacer con él.' },
        { texto: 'Dejarlo por fuera, porque una impresión no es un dato.', correcta: false, retro: 'Perderías justo lo que se va con ella. Una impresión repetida durante años merece, al menos, que la compruebes.' },
      ],
    },
    {
      despuesDe: 4, objetivo: [3, 4],
      pregunta: 'El equipo está corto de personal y propone evaluar el cambio del proveedor con una línea en el formato. ¿Qué respondes?',
      opciones: [
        { texto: 'Que sí, porque la guía permite adaptar el esfuerzo a cada caso.', correcta: false, retro: 'Se adapta al riesgo, no a la disponibilidad de gente. Aquí la duda, la importancia y la complejidad son altas.' },
        { texto: 'Que no, porque toda evaluación de riesgo exige un equipo completo.', correcta: false, retro: 'No toda. Un cambio sencillo y conocido puede resolverse con un registro breve. Este no lo es.' },
        { texto: 'Que no, porque la falta de gente no justifica bajar la formalidad.', correcta: true, retro: 'Así lo dice la guía [2]. Si hay que ganar tiempo, se aplaza otra cosa o se pide apoyo a la dirección.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Conoce el medicamento del caso', texto: 'La monografía del valsartán te recuerda para qué se usa y a cuántas personas podría afectar un retiro como el de 2018.', boton: 'Ver la monografía', ruta: '/vademecum/valsartan' },
    { titulo: 'Practica con preguntas de riesgo', texto: 'El examen incluye decisiones sobre proveedores, desviaciones y riesgos. Contesta pensando en las tres preguntas de esta clase.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La respuesta de Arnulfo al proveedor',
    enunciado: 'El correo dice que el fabricante del aglutinante, el ingrediente que une los gránulos, cambió un solvente y que el producto cumple la misma especificación. Compras quiere aprobarlo hoy. Arnulfo aplica los dos habilitadores antes de contestar.',
    pasos: [
      { titulo: 'Reunir lo que ya se sabe', accion: 'Busca el historial del aglutinante, los lotes hechos con él y las quejas. Le pregunta a Eugenia cuándo le ha dado problemas.', porque: 'El conocimiento previo es la primera fuente [1]. Encuentra que un cambio de lote ya había alterado la dureza.' },
      { titulo: 'Hacer las tres preguntas', accion: '¿Qué puede salir mal? Residuos del solvente nuevo y gránulos más débiles. ¿Qué tan probable es? **No se sabe.** ¿Qué consecuencias tendría? Una impureza o una tableta que no se disuelve igual.', porque: 'Reconocer un «no se sabe» vale más que escribir «bajo» para avanzar [2].' },
      { titulo: 'Definir la formalidad', accion: 'Convoca a producción, control de calidad, compras y asuntos regulatorios. Deja la evaluación por escrito.', porque: 'La duda es alta y la decisión toca al paciente [2].' },
      { titulo: 'Pedir lo que falta', accion: 'Le pide al proveedor el detalle del cambio, los residuos esperados y muestras de tres lotes.', porque: 'Cada dato que llega reduce la incertidumbre y puede bajar o subir el riesgo.' },
    ],
    conclusion: 'La respuesta fue: «Recibido. No aprobamos por ahora. Para evaluarlo necesitamos el detalle del cambio, el perfil de residuos y muestras de tres lotes. Mientras tanto, seguimos con el material anterior, que nos alcanza para once semanas». Prudente, clara y con fecha.',
  },
  practica: {
    titulo: 'La ficha de lo que no está escrito', objetivo: [1, 2],
    enunciado: 'A Eugenia le quedan dos semanas. En una de las mañanas le dice a Arnulfo: «Cuando el motor suena más ronco, yo paro, aunque el reloj diga que falta un minuto. Si uno se pasa, las tabletas salen duras y se demoran en deshacerse». El procedimiento dice: mezclar durante ocho minutos. El granulador tiene un medidor de consumo de energía que nadie registra.',
    preguntas: [
      'Escribe en una frase qué sabe Eugenia que el procedimiento no dice.',
      '¿Cómo comprobarías que tiene razón?',
      '¿Dónde lo guardarías y cómo se lo enseñarías a quien la reemplaza?',
    ],
    pistas: [
      'Separa la señal, la decisión y la consecuencia.',
      'El sonido ronco tiene una medida que la máquina ya entrega.',
      'Recuerda que cambiar cómo se termina la mezcla es cambiar el proceso.',
    ],
    solucion: [
      '**La frase.** «El punto final de la mezcla se reconoce por el esfuerzo del motor, y pasarse produce tabletas duras que se desintegran lento». Tiene señal, decisión y consecuencia.',
      '**La comprobación.** Registrar el consumo de energía en varios lotes, junto con el momento en que ella para. Luego comparar esos valores con la dureza y la desintegración. Si coinciden, hay un criterio medible.',
      '**El lugar.** El resultado va al procedimiento, pero pasa antes por el control de cambios y por la evaluación de si hay que validar de nuevo: en Colombia los cambios significativos del proceso se califican y validan [4].',
      '**La enseñanza.** Quien la reemplaza hace lotes con ella al lado, mirando el medidor mientras oye el motor. Después se comprueba en la práctica que lo hace bien.',
      'Tu frase puede ser distinta. Revisa que otra persona pueda actuar con ella sin llamar a Eugenia.',
    ],
  },
  caso: {
    titulo: 'El análisis que llegó hecho', objetivo: [3],
    contexto: 'Un lote quedó con un control en proceso sin registrar. El supervisor le entrega a Arnulfo una evaluación de riesgo de tres páginas. Concluye que el riesgo es bajo y que, por lo tanto, «no es necesario reportar la desviación». La puntuación es impecable y la firmaron dos personas.',
    pregunta: '¿Qué hace Arnulfo con esa evaluación?',
    opciones: [
      { texto: 'La acepta, porque el riesgo bajo permite reducir la documentación.', correcta: false, retro: 'El riesgo ayuda a decidir qué tan profunda es la investigación. No permite dejar de reportar lo que la norma pide reportar.' },
      { texto: 'La devuelve para que aumenten la puntuación y quede en riesgo medio.', correcta: false, retro: 'El problema no está en los números. Aunque el puntaje fuera otro, la desviación tendría que reportarse igual.' },
      { texto: 'Reporta la desviación y usa el análisis para decidir su profundidad.', correcta: true, retro: 'Así es. La Resolución 1160 pide reportar, investigar y registrar las desviaciones [4]. El riesgo define cuánto esfuerzo lleva la investigación, no si existe [2].' },
      { texto: 'La archiva sin usarla, porque los análisis de riesgo no aplican aquí.', correcta: false, retro: 'Sí aplican, y este puede servir. Lo que no puede hacer es reemplazar una obligación.' },
    ],
  },
  errores: [
    { error: 'Confundir gestión del conocimiento con guardar archivos.', correccion: 'Faltan tres verbos: adquirir, analizar y difundir. Si nadie lo usa para decidir, no hay gestión.' },
    { error: 'Escribir «riesgo bajo» cuando en realidad no se sabe.', correccion: 'Escribe «no se sabe» y qué dato hace falta. La incertidumbre alta pide más formalidad, no menos [2].' },
    { error: 'Usar el análisis de riesgo para saltarse un requisito.', correccion: 'La guía es clara: no reemplaza el cumplimiento de la norma [2].' },
    { error: 'Esperar a que la persona experta entregue su carta de renuncia.', correccion: 'Escoge hoy los tres saberes que más dolería perder y empieza por uno.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué ICH Q10 los llama habilitadores?', respuesta: 'Porque dan los medios para decidir con ciencia y con riesgo, y así hacen posible alcanzar los objetivos del sistema.' },
    { objetivo: 2, pregunta: '¿Cuáles son los cuatro verbos de la gestión del conocimiento?', respuesta: 'Adquirir, analizar, guardar y difundir.' },
    { objetivo: 2, pregunta: '¿Se exige un software o un sistema formal de gestión del conocimiento?', respuesta: 'No. La ICH aclara que no hay ese requisito. Lo que se espera es que el conocimiento se use de verdad.' },
    { objetivo: 3, pregunta: 'Di los dos principios de la gestión de riesgos de calidad.', respuesta: 'La evaluación se basa en el conocimiento científico y se conecta con la protección del paciente. El esfuerzo corresponde al nivel de riesgo.' },
    { objetivo: 4, pregunta: '¿Qué tres cosas miras para decidir cuánta formalidad usar?', respuesta: 'La incertidumbre, la importancia de la decisión y la complejidad del asunto.' },
    { objetivo: 3, pregunta: '¿Qué enseñó el retiro del valsartán sobre los cambios de proceso?', respuesta: 'Que cumplir la especificación de siempre no basta: hay que preguntarse qué impurezas nuevas puede formar el proceso modificado.' },
  ],
  resumen: [
    'El **conocimiento** y el **riesgo** sostienen todas las decisiones del sistema.',
    'El conocimiento se **adquiere, analiza, guarda y difunde**. No se exige un software.',
    'El riesgo se evalúa **pensando en el paciente** y con un esfuerzo proporcional.',
    'Lo que no se sabe también es riesgo: pide **más cuidado**, no menos.',
    'Ninguno de los dos sirve para **saltarse la norma**.',
  ],
  referencias: [
    Q10('Secciones 1.6, 1.6.1, 1.6.2 y glosario'),
    Q9('Secciones 1, 3, 4.3, 4.4 y 5.1 a 5.3'),
    QA('Apartado 5, preguntas 1 a 5'),
    R1160('Anexo 1, numerales 1.2, 4.4 y 10.1 a 10.2'),
    TAKAHASHI_KM,
    CHAROO,
    REGIS,
  ],
  keywords: ['gestión del conocimiento farmacéutico', 'habilitadores ICH Q10', 'gestión de riesgos de calidad', 'ICH Q9 R1', 'formalidad en gestión de riesgos', 'valsartán nitrosaminas', 'cambio de proveedor farmacéutico', 'PQS', 'conocimiento tácito en planta', 'curso gestión de calidad'],
};
