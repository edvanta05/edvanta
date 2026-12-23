/**
 * Clase 29. Fuentes leídas: ICH Q10 completa; Resolución 1160 de 2016, Anexo 1,
 * numerales 1.2, 1.3 y 10; Decreto 780 de 2016, artículo 2.5.3.10.12; Resolución 1403
 * de 2007, artículos 17 y 19; OMS TRS 986 Anexo 2, numeral 1. Knudsen 2019 en texto
 * completo; Patel 2015 solo en resumen. De Yang 2019 y Basile 2024, lo que explica
 * las figuras y sus límites.
 *
 * El caso de Envigado, los tres papelitos y sus cifras son inventados. Cálculo propio:
 *   frascos descartados al arrancar los lunes, 31 antes y 6 después: 25 menos (81 %).
 */
import { Q10, R1160, R1403, D780, OMS, KNUDSEN, PATEL, YANG, BASILE, revista } from './fuentes.mjs';


export default {
  titulo: 'Introducción a la unidad: un SGC vivo que mejora, cambia de forma controlada y se apoya en las personas',
  estiloCitas: 'vancouver',
  duracion: 20,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Esta es la última unidad, y trata de lo que pasa después de que el sistema queda montado. Los manuales están firmados, los indicadores tienen dueño y la vida sigue: se jubila alguien, se daña una manguera, aparece una idea mejor. Hoy vas a mirar todo eso a través de tres papelitos pegados en una máquina.' },
  objetivo: 'Al terminar, vas a poder mirar cualquier arreglo informal de tu trabajo y decidir qué es: una mejora, un cambio, una falla o un conocimiento que alguien no ha contado. También sabrás a dónde llevarlo.',
  gancho: {
    titulo: 'Tres papelitos que nadie había leído',
    texto: 'Envigado, Antioquia. Marisol lleva la documentación de un laboratorio de jarabes. Baja a la llenadora con el procedimiento bajo el brazo, para renovar una firma. En la máquina hay tres papelitos con cinta. «Jarabe de niños: velocidad 3». «La manguera corta gotea, ponerle trapo». «Lunes: prender 20 minutos antes. Pregúntele a Adelmo». Marisol abre el procedimiento. Dice velocidad 5, no habla de goteos y no conoce a Adelmo. La auditoría interna de hace dos meses salió sin un solo hallazgo. ¿Cuál de los dos describe la planta: la carpeta o la cinta pegante?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Un grupo de profesionales de la salud, unos de bata y otros de uniforme, conversan mientras caminan por un pasillo.',
      pie: 'Lo que se cuenta en el pasillo rara vez llega al procedimiento. Esta unidad trata de cómo hacerlo llegar.',
    },
    revista('granulos-segun-temperatura', 3,
      'Quince fotos en tres filas. En la fila de menor temperatura se ven esferas separadas; en las otras dos aparecen deformadas y pegadas.',
      'Cinco materiales convertidos en gránulos, vistos con aumento. La fila (a) se trabajó a la temperatura de fusión. La (b), 15 °C más arriba, y la (c), 30 °C. Con más calor, el material tardó en endurecerse y se pegó consigo mismo [6]. Es un equipo experimental, distinto de una llenadora. La enseñanza sí viaja: mover una perilla puede mover el producto.'),
    revista('robot-dispensacion-farmacia', 5,
      'Cinco fotos de un robot de farmacia: la cabina, los estantes interiores, el brazo que toma las cajas, el computador y la rampa de salida.',
      'El robot que instaló una farmacia de Brasil. Guarda y busca cajas por código de barras. En las mediciones de sus autores, recibir mercancía tomó 70 % menos tiempo. Fue una sola farmacia, medida antes y después [8]. Los medicamentos de control especial y los refrigerados quedaron por fuera, y revisar la fórmula siguió en manos de personas.'),
  ],
  activacion: [
    { pregunta: '¿Qué papelito, truco o advertencia usas en tu trabajo que no está en ningún procedimiento?', respuesta: 'Casi todo el mundo tiene uno. No es señal de desorden personal. Es señal de que alguien aprendió algo y no encontró un camino fácil para contarlo.' },
    { pregunta: 'Si una auditoría termina sin hallazgos, ¿qué dos cosas pueden haber pasado?', respuesta: 'Que todo esté bien, o que nadie haya mirado donde estaba el problema. El informe se ve igual en los dos casos.' },
  ],
  objetivos: [
    'Reconocer las señales de un sistema de calidad que se quedó quieto.',
    'Distinguir una mejora, un cambio, una falla y un conocimiento sin compartir.',
    'Separar lo que la norma colombiana exige sobre mejora y cambios de lo que recomiendan las guías.',
    'Explicar por qué ni la mejora ni el control de cambios funcionan sin las personas.',
  ],
  conceptos: [
    { icono: 'RefreshCw', termino: 'Mejora continua', definicion: 'Trabajo repetido para aumentar la capacidad de cumplir los requisitos. En ICH Q10 es uno de los tres objetivos del sistema [1].' },
    { icono: 'GitBranch', termino: 'Gestión del cambio', definicion: 'Forma ordenada de proponer, evaluar, aprobar, poner en marcha y revisar un cambio [1].' },
    { icono: 'Gauge', termino: 'Estado de control', definicion: 'Situación en la que los controles dan una seguridad constante de que el proceso funciona y el producto sale bien [1].' },
    { icono: 'Lightbulb', termino: 'Conocimiento tácito', definicion: 'Lo que una persona sabe hacer y no está escrito en ninguna parte.' },
    { icono: 'Users', termino: 'Cultura de calidad', definicion: 'Lo que la gente hace con la calidad cuando nadie la está mirando.' },
  ],
  mapa: {
    centro: 'Un sistema vivo',
    ramas: [
      { titulo: 'Mejora', icono: 'RefreshCw', nodos: ['Ciclo PHVA', 'Kaizen y Lean', 'Datos antes y después'] },
      { titulo: 'Cambia con control', icono: 'GitBranch', nodos: ['Proponer y evaluar', 'Aprobar', 'Verificar el efecto', 'Trámite ante el INVIMA'] },
      { titulo: 'Se apoya en personas', icono: 'Users', nodos: ['Saber de oficio', 'Confianza para avisar', 'Ejemplo de quien dirige'] },
      { titulo: 'Se revisa', icono: 'Search', nodos: ['Lo escrito', 'Lo que se hace', 'La distancia entre los dos'] },
    ],
  },
  secciones: [
    {
      titulo: 'La carpeta estaba perfecta',
      parrafos: [
        'Marisol tomó una foto de los tres papelitos y subió a su oficina. Buscó el informe de la auditoría interna. Quien auditó había pedido el procedimiento, el registro del lote y la capacitación del operario. Las tres cosas coincidían. Nadie bajó a ver la máquina llenando.',
        'El registro decía «velocidad 5». La máquina llevaba meses en 3. ¿Mintió alguien? El operario le contestó sin problema: «Ahí hay que escribir 5, porque es lo que dice el papel». Para él, **el registro era un trámite y el papelito era el trabajo**.',
        'Esa distancia tiene remedio, pero primero hay que verla. El manual colombiano de buenas prácticas pide que las desviaciones importantes se registren e investiguen, y que exista un sistema para aprobar los cambios que puedan afectar la calidad [2]. Una velocidad distinta de la aprobada, usada durante meses, era una de las dos cosas. Nadie la había llamado por su nombre.',
        'Un sistema quieto casi nunca se ve desordenado. Se ve impecable. Tiene firmas al día, los indicadores en verde y ninguna sugerencia en el buzón. Lo delata **la cinta pegante**.',
      ],
    },
    {
      titulo: 'Qué significa que esté vivo',
      parrafos: [
        'La guía ICH Q10 le pone al sistema de calidad tres objetivos. Lograr el producto que se prometió. Mantener el proceso bajo control. Y facilitar la mejora continua [1]. Los dos primeros suenan a cuidar. El tercero suena a mover. Un buen sistema hace las tres cosas a la vez.',
        'Piensa en una bicicleta. Se sostiene porque avanza y porque alguien corrige el manubrio todo el tiempo. Si la dejas quieta para que no le pase nada, se cae.',
        'Ahora, ¿esto es obligatorio o es una buena intención? En Colombia obliga, con palabras distintas según dónde trabajes. A los fabricantes, la Resolución 1160 de 2016 les pide evaluar con regularidad la calidad de sus productos con el propósito de verificar que el proceso es consistente y asegurar su **mejora continua** [2]. A los servicios farmacéuticos, el Decreto 780 de 2016 les da cinco verbos: desarrollar, implementar, mantener, revisar y **perfeccionar** su sistema de gestión de calidad [3].',
        'Fíjate en los dos últimos. Si solo existieran los tres primeros, bastaría con montar el sistema y cuidarlo. Revisar y perfeccionar obligan a volver. La Resolución 1403 lo repite: el servicio debe tomar acciones para alcanzar lo que planeó y para mejorar de forma continua [4].',
        'Lo que ninguna de las tres dice es **con qué método**. No ordenan usar PHVA, Kaizen ni Lean. Esas son herramientas que uno escoge, y en las próximas clases vas a ver para qué sirve cada una.',
      ],
    },
    {
      titulo: 'Primer papelito: alguien cambió algo',
      parrafos: [
        '«Jarabe de niños: velocidad 3». Marisol preguntó de dónde había salido. De un sábado por la tarde. El jarabe infantil es más espumoso, y a velocidad 5 la espuma subía por el cuello y el frasco quedaba corto. Alguien bajó la perilla, dejó de derramarse y pegó el papel.',
        'La idea era buena. Lo que faltó fue todo lo demás. Nadie revisó si a esa velocidad el volumen seguía dentro de los límites durante el lote entero. Nadie pensó en que el jarabe pasaría más horas en el tanque. Nadie avisó a quien planea los turnos.',
        '**Una mejora sin evaluar es un cambio a ciegas.** Puede salir bien, y de hecho suele salir bien. El problema es que nadie lo sabe, y el día en que salga mal nadie va a sospechar del papelito.',
        'La Organización Mundial de la Salud pide aquí dos momentos. Antes de aplicar el cambio, evaluarlo y aprobarlo. Después, comprobar que se logró lo que se buscaba [5]. En la clase de gestión del cambio vas a recorrer ese camino paso a paso, y en la siguiente verás cuándo hay que avisar al INVIMA.',
      ],
    },
    {
      titulo: 'Segundo papelito: algo está fallando',
      parrafos: [
        '«La manguera corta gotea, ponerle trapo». Aquí no hay mejora ni ingenio. Hay una fuga, y hay un trapo húmedo junto a un medicamento abierto. El papelito había convertido **una falla en una costumbre**.',
        'Esto pasa en todas partes. La primera vez, el goteo molesta. A la semana hay trapo. Al mes el trapo tiene gancho propio. Nadie decidió aceptar la fuga. Simplemente dejó de sorprender.',
        'La ruta de este papel no es la de los cambios. Es la que ya conoces: registrar la desviación, evaluar qué producto pudo verse afectado, buscar la causa y corregirla. Una acción correctiva parte de algo que salió mal. Una mejora puede nacer cuando todo va bien.',
        '¿Y por qué importa separarlas? Porque si metes el goteo en el buzón de sugerencias, alguien lo estudiará en enero. Y si tratas como falla toda idea nueva, en dos meses nadie propone nada. La guía Q10 las mantiene como piezas distintas del mismo sistema, conectadas entre sí [1].',
      ],
    },
    {
      titulo: 'Tercer papelito: alguien sabe algo',
      parrafos: [
        '«Pregúntele a Adelmo». Adelmo es mecánico y lleva 22 años en la planta. Le explicó a Marisol, sin dejar de apretar una tuerca, que el fin de semana la bomba se enfría. El lunes, los primeros frascos salen bajos. Con veinte minutos de recirculación, salen bien. Lo sabía desde siempre. Se jubilaba en marzo.',
        'Q10 dice que el sistema se apoya en dos habilitadores: la gestión del riesgo y la **gestión del conocimiento** [1]. En la práctica, buena parte de ese conocimiento está en la cabeza de alguien como Adelmo, y se va por la puerta con la torta de despedida.',
        'Nadie le había preguntado. Y él tampoco lo había ofrecido, porque la última vez que propuso algo le pidieron llenar un formato de cuatro páginas. Ahí está la parte que no se resuelve con procedimientos. Una encuesta mundial en la industria farmacéutica encontró que ciertas prácticas suelen acompañar los buenos comportamientos: que la dirección repita que la calidad es de todos, que haya metas de mejora, que se hable de calidad en las reuniones generales [7]. Es una encuesta de opinión: muestra que van juntas, no que una cause la otra.',
        'Sirve de advertencia para quien espera que la tecnología arregle esto sola. Una máquina nueva también necesita a alguien que cuente cuándo se enfría.',
      ],
    },
    {
      titulo: 'Lo que hicieron con la cinta pegante',
      parrafos: [
        'Marisol llevó la foto a la reunión del jueves. El primer impulso del jefe de planta fue despegar los papelitos antes de la próxima visita. Ella pidió otra cosa: **leerlos en voz alta y ponerle ruta a cada uno**.',
        'La velocidad entró como solicitud de cambio, y mientras tanto se volvió a la aprobada. El goteo se registró como desviación y la manguera se cambió ese día. Lo de Adelmo se probó durante ocho lunes, con un protocolo aprobado por calidad. Antes descartaban unos 31 frascos al arrancar. Con la bomba recirculando, unos 6. Entonces se escribió, pasó por control de cambios y quedó en el procedimiento.',
        'No todo intento de mejora termina así de claro. En una revisión de 120 proyectos de mejora en salud, el 98 % contó que había mejorado. Solo el 27 % había fijado una meta con número y la alcanzó [9]. **Decir que algo mejoró es fácil. Mostrarlo cuesta un poco más**, y de eso se ocupa la próxima clase, con el ciclo PHVA.',
        'El recorrido que sigue es este. Primero, dos clases para aprender a mejorar. Después, dos para cambiar sin romper nada, dentro de la empresa y ante la autoridad. Luego, una sobre cultura, que es lo que decide si alguien habla o pega un papel. Y al final, una hoja de ruta que reúne el curso entero.',
        'En la llenadora de Envigado quedó un solo papel, impreso y plastificado. Dice: «¿Encontró una forma mejor? Cuéntela aquí». Y debajo, el nombre y la extensión de una persona.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Tres fuerzas que mantienen vivo el sistema',
      alt: 'El sistema de calidad se mantiene vivo cuando mejora, cambia con control y escucha a las personas; si falta una, las otras dos se dañan.',
      origen: 'Un sistema de calidad ya montado',
      nodos: [
        { icono: 'RefreshCw', titulo: 'Mejora', efecto: 'Encuentra una forma mejor', texto: 'Sin ella, el sistema envejece aunque las firmas estén al día.', tono: 'bien' },
        { icono: 'GitBranch', titulo: 'Control de cambios', efecto: 'Evita que la mejora dañe otra cosa', texto: 'Sin él, cada arreglo es una apuesta.', tono: 'normal' },
        { icono: 'Users', titulo: 'Personas', efecto: 'Ven lo que el papel no ve', texto: 'Sin ellas, las otras dos se quedan sin noticias.', tono: 'alerta' },
      ],
      resultado: 'Lo que está escrito y lo que se hace se parecen.',
      nota: 'Es una síntesis nuestra para ordenar la unidad. Q10 habla de cuatro elementos y dos habilitadores.',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Quién está obligado a qué',
      alt: 'La norma colombiana obliga a mejorar y a controlar los cambios en la planta, y a revisar y perfeccionar en el servicio; las guías recomiendan el cómo.',
      columnas: ['Documento', 'A quién aplica', 'Qué pide', 'Fuerza'],
      filas: [
        ['Resolución 1160 de 2016 [2]', 'Fabricantes de medicamentos', 'Evaluar los productos con regularidad y mejorar; aprobar los cambios que puedan afectar la calidad', '**Obliga**'],
        ['Decreto 780 de 2016 [3]', 'Servicios y establecimientos farmacéuticos', 'Revisar y perfeccionar el sistema de gestión de calidad', '**Obliga**'],
        ['Resolución 1403 de 2007 [4]', 'Servicios farmacéuticos', 'Tomar acciones para lograr lo planeado y mejorar; corregir los problemas detectados', '**Obliga**'],
        ['ICH Q10 [1]', 'Industria', 'Un modelo completo: vigilar, corregir, cambiar y revisar', 'Recomienda'],
        ['OMS, Informe 986 [5]', 'Industria', 'Evaluar el cambio antes y comprobarlo después', 'Recomienda'],
      ],
      nota: 'Es un resumen nuestro. Colombia adoptó un informe anterior de la OMS, el 37, por medio de la Resolución 1160.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: '¿Qué hago con este papelito?',
      alt: 'Si hay riesgo para el producto o el paciente se registra como desviación; si modifica algo aprobado, pide control de cambios; si es un saber, se escribe y se comparte.',
      preguntas: [
        { pregunta: '¿Tapa algo que está funcionando mal?', respuestas: [
          { cuando: 'Sí', hacer: 'Regístralo como desviación hoy mismo y revisa qué producto o paciente pudo verse afectado.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', sigue: true },
        ] },
        { pregunta: '¿Hace algo distinto de lo aprobado?', respuestas: [
          { cuando: 'Sí', hacer: 'Vuelve a lo aprobado, registra lo ocurrido y presenta la idea como solicitud de cambio.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', sigue: true },
        ] },
        { pregunta: '¿Explica algo que solo sabe una persona?', respuestas: [
          { cuando: 'Sí', hacer: 'Pruébalo, escríbelo con esa persona y llévalo al procedimiento y a la capacitación.', tono: 'bien' },
          { cuando: 'No', hacer: 'Pregunta a quien lo pegó. Algo quería decir.', tono: 'normal' },
        ] },
      ],
      nota: 'Es un ejemplo nuestro. Tu empresa puede tener otras rutas, y la suya es la que manda.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'idea',
      titulo: 'La pregunta de los lunes',
      texto: 'Camina hasta donde se hace el trabajo y busca un papelito, un truco o un «siempre se ha hecho así». Pregunta quién lo puso y qué pasaría sin él. Diez minutos ahí te dicen más que una carpeta sin hallazgos.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 3,
      pregunta: 'En una reunión alguien afirma: «La norma colombiana nos obliga a usar el ciclo PHVA». ¿Qué respondes?',
      opciones: [
        { texto: 'Que es cierto para los laboratorios, pero no para los servicios.', correcta: false, retro: 'Ninguna de las normas de esta clase impone ese método, ni en la planta ni en el servicio.' },
        { texto: 'Que obliga a revisar y a mejorar, y deja abierto el método.', correcta: true, retro: 'El deber es mejorar. PHVA es una manera ordenada de cumplirlo, y puedes elegir otra.' },
        { texto: 'Que mejorar es voluntario y solo lo pide la certificación ISO.', correcta: false, retro: 'Mejorar sí es un deber en Colombia, para fabricantes y para servicios farmacéuticos.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'En el cuarto de pesaje hay un aviso: «La balanza 2 marca de más, réstele medio gramo». ¿Qué es?',
      opciones: [
        { texto: 'Una mejora hecha por el equipo, que conviene agradecer y dejar escrita.', correcta: false, retro: 'Puede haber buena intención, pero el aviso oculta un equipo que mide mal. Escribirlo lo volvería oficial.' },
        { texto: 'Una falla escondida: se saca la balanza de uso y se registra.', correcta: true, retro: 'La balanza está dando un dato falso. Hay que retirarla, registrar la desviación y revisar qué se pesó con ella.' },
        { texto: 'Un cambio menor, que basta con avisar en la próxima reunión del área.', correcta: false, retro: 'Una balanza que mide mal afecta cada pesada. No puede esperar a una reunión ni tratarse como un ajuste.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Qué hacer con lo que falla', texto: 'El segundo papelito era una desviación. Si quieres aprender a investigarla y cerrarla bien, este curso va paso a paso.', boton: 'Ver el curso', ruta: '/curso-de-gestion-de-desviaciones-y-capa' },
    { titulo: 'Comprueba cómo llegas a la última unidad', texto: 'Resuelve el examen de calidad farmacéutica y anota en qué temas dudaste. Todavía te quedan seis clases para reforzarlos.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'El papelito de la velocidad, de la cinta al procedimiento',
    enunciado: 'La llenadora trabaja a velocidad 3 con el jarabe infantil desde hace meses. El procedimiento aprobado dice 5. El producto no ha tenido reclamos. ¿Qué haces hoy y qué haces después?',
    pasos: [
      { titulo: 'Di qué es', accion: 'Es un cambio que se aplicó sin aprobar. Como además se escribió un dato que no era, también hay una desviación.', porque: 'El nombre decide la ruta. Sin nombre, el asunto se queda en una charla de pasillo.' },
      { titulo: 'Protege lo que está en marcha', accion: 'Vuelves a la velocidad aprobada. Si la espuma no lo permite, paras y consultas con calidad.', porque: 'Seguir igual «mientras se aprueba» es repetir la decisión que nadie evaluó.' },
      { titulo: 'Mira hacia atrás', accion: 'Revisas los lotes llenados a velocidad 3: volumen de los frascos, tiempo en el tanque y resultados de control.', porque: 'Que no haya reclamos no prueba que todo esté bien. Un frasco con poco jarabe casi nadie lo reclama.' },
      { titulo: 'Convierte la idea en propuesta', accion: 'Presentas la solicitud: qué se quiere cambiar, por qué, qué podría salir mal y qué prueba lo aclararía.', porque: 'La persona que bajó la perilla tenía una razón. El sistema debe aprovecharla, no castigarla.' },
      { titulo: 'Comprueba después', accion: 'Si se aprueba, miras los primeros lotes y confirmas que la espuma bajó y que nada más empeoró.', porque: 'Un cambio aprobado es una promesa. Falta ver si se cumplió.' },
    ],
    conclusion: 'La idea del sábado tal vez termine en el procedimiento. La diferencia es que ahora se sabrá por qué, hasta dónde sirve y a quién se le avisó.',
  },
  practica: {
    titulo: 'Los papelitos de una droguería', objetivo: [1, 2, 4],
    enunciado: 'En una droguería de Envigado encuentras tres notas pegadas en el mostrador. A: «Si se cae el sistema, anotar las ventas en el cuaderno verde y pasarlas después». B: «La nevera no cierra bien, trancarla con la silla». C: «El losartán de la caja nueva se parece al de otra marca: mirar dos veces». El manual de la droguería no menciona ninguna. La última revisión interna dijo «sin novedad».',
    preguntas: [
      '¿Qué es cada nota: falla, cambio o conocimiento?',
      '¿Cuál atiendes primero y qué haces con ella hoy?',
      '¿Qué te dice este mostrador sobre la revisión interna?',
      '¿Cómo lograrías que la próxima advertencia llegue sin cinta pegante?',
    ],
    pistas: [
      'Pregúntate qué pasaría esta noche si nadie hiciera nada con cada nota.',
      'Una silla no conserva la cadena de frío.',
      'Compara lo que se revisó con lo que se ve al acercarse al mostrador.',
      'Piensa en lo que le pasó a Adelmo la última vez que propuso algo.',
    ],
    solucion: [
      '**A es un cambio de método sin aprobar.** Es razonable tener un plan para cuando se cae el sistema, pero falta decidir quién pasa los datos, cuándo y cómo se comprueba que no se perdió ninguno.',
      '**B es una falla y va primero.** Revisas la temperatura registrada, separas los productos que pudieron salirse de su rango hasta evaluarlos, y pides la reparación o usas otro equipo. La silla se retira cuando la nevera cierre, no antes.',
      '**C es conocimiento valioso.** Alguien notó dos cajas parecidas. Se comparte con todos, se separan en el estante y se deja escrito para quien llegue nuevo.',
      '**La revisión interna miró papeles.** Las tres notas estaban a la vista. No hace falta más tiempo de revisión: hace falta hacerla de pie, frente al mostrador.',
      '**Para que lleguen sin cinta:** un canal corto, una persona con nombre que responda y una respuesta rápida, aunque sea «todavía no». Si contar algo cuesta cuatro páginas, volverá la cinta.',
    ],
  },
  caso: {
    titulo: 'Mañana viene la visita', objetivo: [1, 2, 4],
    contexto: 'Faltan dos días para que un cliente visite la planta de Envigado. El jefe de producción pide despegar todos los avisos caseros de las máquinas «para que se vea ordenado». Marisol ya tiene fotos de once. No ha hablado con quienes los pusieron.',
    pregunta: '¿Qué le recomiendas a Marisol?',
    opciones: [
      { texto: 'Despegarlos todos hoy y volver sobre el tema cuando pase la visita.', correcta: false, retro: 'La planta se vería mejor y funcionaría igual. Además, el operario aprende que contar algo es un problema de imagen.' },
      { texto: 'Dejarlos puestos para mostrarle al cliente que hay participación.', correcta: false, retro: 'Entre los once puede haber fallas activas o parámetros sin aprobar. Exhibirlos no los resuelve.' },
      { texto: 'Clasificarlos hoy con quienes los pusieron y empezar por las fallas.', correcta: true, retro: 'En una hora sabrá cuáles tapan un problema. Esos se registran ya. Los demás tendrán ruta y responsable, que es justo lo que un buen cliente pregunta.' },
      { texto: 'Pasarlos a limpio en un formato y pegarlos otra vez con el logo.', correcta: false, retro: 'Una instrucción sin aprobar sigue sin aprobar, aunque tenga logo. Ahora parecería oficial, y eso es peor.' },
    ],
  },
  errores: [
    { error: 'Leer «sin hallazgos» como prueba de que todo marcha bien.', correccion: 'Pregunta si alguien vio el trabajo mientras se hacía. El papel puede coincidir con el papel.' },
    { error: 'Aplicar una buena idea y contarla después.', correccion: 'Evalúa y aprueba antes. La norma pide un sistema para los cambios que puedan afectar la calidad [2].' },
    { error: 'Meter las fallas en el buzón de sugerencias.', correccion: 'Lo que está fallando se registra hoy como desviación. Las ideas pueden esperar su turno.' },
    { error: 'Creer que con un procedimiento más largo se arregla.', correccion: 'Si la persona que sabe no tiene a quién contarle, el documento nuevo nacerá incompleto.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué señales te harían sospechar que un sistema de calidad está quieto?', respuesta: 'Avisos caseros, registros que copian el procedimiento, ninguna sugerencia y auditorías sin hallazgos que nunca bajaron al sitio.' },
    { objetivo: 2, pregunta: '¿En qué se diferencian una acción correctiva y una mejora?', respuesta: 'La correctiva parte de algo que salió mal. La mejora puede empezar cuando todo cumple.' },
    { objetivo: 3, pregunta: '¿Qué dos verbos del Decreto 780 obligan a un servicio farmacéutico a no quedarse quieto?', respuesta: 'Revisar y perfeccionar.' },
    { objetivo: 3, pregunta: '¿ICH Q10 es obligatoria por sí misma en Colombia?', respuesta: 'No. Es una guía. Lo que obliga a los fabricantes es la Resolución 1160 de 2016.' },
    { objetivo: 4, pregunta: '¿Qué se habría perdido cuando Adelmo se jubilara?', respuesta: 'La razón de los veinte minutos de los lunes, y con ella la forma de evitar los frascos bajos al arrancar.' },
  ],
  resumen: [
    'Un sistema quieto se ve impecable. **Lo delata lo que la gente hace por fuera del papel.**',
    'En Colombia, mejorar es un deber, tanto en la planta [2] como en el servicio farmacéutico [3]. El método lo eliges tú.',
    'Antes de actuar, **ponle nombre**: falla, cambio o conocimiento. Cada uno tiene su ruta.',
    'Una mejora sin evaluar es un cambio a ciegas, aunque salga bien.',
    'Quien hace el trabajo ve primero. El sistema vive si esa persona **tiene a quién contarle**.',
  ],
  referencias: [
    Q10('Numerales 1.5, 1.6, 2.1, 3.2 y 4.1 a 4.3'),
    R1160('Anexo 1, numerales 1.2 literales j a l, 1.3 y 10.1'),
    D780('Artículo 2.5.3.10.12'),
    R1403('Artículos 17 y 19'),
    OMS('Numeral 1.5, literales n, q y s'),
    YANG,
    PATEL,
    BASILE,
    KNUDSEN,
  ],
  keywords: ['mejora continua', 'gestión del cambio', 'sistema de gestión de calidad farmacéutico', 'ICH Q10', 'Resolución 1160 de 2016', 'Decreto 780 de 2016', 'cultura de calidad'],
};
