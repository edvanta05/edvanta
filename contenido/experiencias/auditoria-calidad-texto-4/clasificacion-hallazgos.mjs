/**
 * Clase 22. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Normas: Resolución 1160 de 2016: Anexo 3 y Anexo 4, criterios de calificación (hojas 69 y 106),
 *   preguntas 16.33 del Anexo 3, y 6.6 y 17.4 del Anexo 4; Anexo 2, numerales 4.25, 4.26, 11.9 y 13.8; Anexo 1, 15.8.
 *   ICH Q9(R1): 4.3, 5.2 y 5.3.
 * Resúmenes leídos: Boyd 2017, Stoimenova 2020, Felfeli 2026 y Jameel 2021 (con sus figuras).
 *   En Bulgaria, los 356 «otros» salen de restar: 460 − 2 − 102.
 *
 * Límites que la clase dice en voz alta:
 *   Las letras de la guía califican el incumplimiento de cada pregunta. La clase recomienda anotar
 *   la letra y explicar aparte la gravedad de lo ocurrido; coincide con la clase 4 del curso.
 *   Las tres preguntas para decidir son una propuesta apoyada en ICH Q9(R1), no un requisito.
 *   Boyd estudió hospitales ingleses, no plantas.
 *
 * Inventado: Senén, Roquelina, la planta de Malambo, los tres hallazgos y sus números.
 */
import { R1160, Q9, BOYD, STOIMENOVA, JAMEEL, FELFELI, revista } from './fuentes.mjs';

export default {
  titulo: 'Clasificación de hallazgos: crítico, mayor y menor',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Seguimos en el Curso de Auditoría de Calidad Farmacéutica, y esta vez te damos la bienvenida con una discusión. Dos personas sensatas miran el mismo hallazgo. Una lo llama grave y la otra dice que no es para tanto. Hoy vas a aprender a ponerte de acuerdo con alguien así, con razones y sin alzar la voz.' },
  objetivo: 'El objetivo de esta clase es que clasifiques un hallazgo como crítico, mayor o menor, y que expliques tu decisión pensando en la persona que va a usar el medicamento.',
  gancho: {
    titulo: 'Tres papeles y una caja de adhesivos',
    texto: 'En una sala de una planta de inyectables de Malambo hay tres hallazgos sobre la mesa y una caja de adhesivos redondos: rojos, amarillos y verdes. Senén y Roquelina acaban de terminar la autoinspección. Acuerdan pegar los colores por separado, sin mirarse. Rojo es crítico, amarillo es mayor, verde es menor. Cuando voltean los papeles, coinciden en uno. Senén se ríe. Roquelina no. «Si nosotros vimos lo mismo», dice, «¿por qué no vemos lo mismo?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/area-calidad.webp', ancho: 820, alto: 815,
      alt: 'Una persona con guantes morados sostiene un frasco pequeño a la altura de los ojos para mirarlo con atención.',
      pie: 'Detrás de cada adhesivo hay una pregunta: ¿qué le pasaría a quien reciba el contenido de este frasco?',
    },
    revista('particulas-en-cuatro-jeringas', 2,
      'Gráfico de barras con las partículas por mililitro que soltó cada jeringa. Una de las cuatro barras sobrepasa la línea roja del límite. Las demás quedan por debajo.',
      'Cuatro modelos de jeringa, el mismo líquido. Solo uno, el de la caja más alta, pasa la línea roja del límite de partículas para uso en el ojo [3]. En otra vía, el mismo número podría significar otra cosa. La gravedad depende de a dónde llega el producto.',
      'Recorte: solo el panel D.'),
    revista('torta-liofilizada-colapsada', 3,
      'Fotografía de un cartucho de vidrio. Dentro, el medicamento seco se ve encogido y roto, separado de la pared.',
      'Un medicamento liofilizado, es decir, secado en frío, que se encogió dentro del cartucho [4]. A la vista asusta. Para saber cuánto pesa hay que averiguar si conserva poca humedad y si se disuelve bien. La foto sola no contesta.'),
  ],
  activacion: [
    {
      pregunta: 'En una casa hay tres daños: una bombilla fundida, una gotera y olor a gas. ¿Por cuál empiezas?',
      respuesta: 'Por el gas, aunque sea lo más fácil de arreglar. No miraste el precio ni el tamaño. Miraste a quién le puede hacer daño.',
    },
    {
      pregunta: '¿Un hallazgo que ocurrió una sola vez puede ser crítico?',
      respuesta: 'Sí. Un frasco contaminado basta para que una persona se enferme. La frecuencia importa, pero no manda sola.',
    },
  ],
  objetivos: [
    'Explicar qué significan crítico, mayor y menor en la guía colombiana.',
    'Clasificar un hallazgo con tres preguntas sobre daño, alcance y detección.',
    'Separar la letra que trae la guía de la gravedad de lo que ocurrió.',
    'Resolver un desacuerdo de clasificación con definiciones y conversación.',
  ],
  conceptos: [
    { icono: 'AlertTriangle', termino: 'Crítico', definicion: 'Tiene un impacto alto en la calidad y puede poner en peligro a quien usa el medicamento [1].' },
    { icono: 'Flag', termino: 'Mayor', definicion: 'Tiene un impacto medio en la calidad y en la seguridad de quien lo usa [1].' },
    { icono: 'Tag', termino: 'Menor', definicion: 'Tiene un impacto bajo en la calidad y no afecta la seguridad [1].' },
    { icono: 'Droplets', termino: 'Simulación aséptica', definicion: 'Llenar envases con un caldo nutritivo en lugar del medicamento. Si algún microbio entró durante el trabajo, el caldo lo delata.' },
    { icono: 'Users', termino: 'Calibrar entre colegas', definicion: 'Clasificar por separado los mismos casos, comparar y hablar de las diferencias.' },
  ],
  mapa: {
    centro: '¿Cuánto pesa este hallazgo?',
    ramas: [
      { titulo: 'La persona', icono: 'UserCheck', nodos: ['¿Qué daño puede sufrir?', '¿Por qué vía lo recibe?'] },
      { titulo: 'El alcance', icono: 'Package', nodos: ['¿Cuántos lotes toca?', '¿Ya salieron?'] },
      { titulo: 'La detección', icono: 'Search', nodos: ['¿Otro control lo atrapa?', '¿O llega hasta el final?'] },
      { titulo: 'El acuerdo', icono: 'Users', nodos: ['Definiciones escritas', 'Clasificar entre dos', 'Anotar la razón'] },
    ],
  },
  secciones: [
    {
      titulo: 'Los tres papeles',
      parrafos: [
        'Léelos tú también antes de seguir. El **papel A** dice que la simulación aséptica de la línea 1 solo se ha hecho de día. Desde agosto, la línea también llena de noche. Van nueve lotes nocturnos.',
        'El **papel B** habla de la inspección visual de un producto liofilizado. En 4 de 20 lotes no quedó escrito cuántos frascos se retiraron por tener la torta encogida. Los frascos malos sí se sacaron. Falta el número.',
        'El **papel C** cuenta que 2 de 15 manómetros no tienen la etiqueta con la fecha de calibración. Senén buscó los certificados y están vigentes.',
        'Roquelina puso rojo, amarillo y verde. Senén puso amarillo, verde y verde. A él, el primero le pareció un papel atrasado. «Las nueve pruebas de esterilidad salieron bien», explicó. A ella, el mismo papel le quitó el hambre.',
        'Antes de discutir, buscaron las definiciones. La Resolución 1160 las trae en sus guías de inspección, y las tres hablan de lo mismo: **el producto y la persona que lo usa** [1]. Ninguna habla de cuánto cuesta arreglarlo, ni de si el jefe se va a molestar.',
      ],
    },
    {
      titulo: 'Tres preguntas que ordenan la discusión',
      parrafos: [
        'Una guía internacional sobre riesgos propone empezar por lo sencillo: qué puede salir mal, qué tan probable es y qué consecuencias tendría. Algunas herramientas agregan otra: si alguien se daría cuenta a tiempo [2]. Senén y Roquelina las volvieron tres preguntas para su mesa.',
        'La primera es por la persona. **¿Qué le puede pasar?** Un inyectable se salta la piel y el estómago, que son barreras contra los microbios. Si trae uno, entra directo a donde puede hacer más daño. En una crema para los pies, el mismo descuido tendría otro peso.',
        'La segunda es por el alcance. **¿Cuánto producto toca, y dónde está?** Un frasco encima de tu escritorio se detiene con la mano. Nueve lotes en camino a los hospitales, no.',
        'La tercera es por la detección. **¿Hay otro control que lo atrape antes de salir?** Aquí es donde Senén se quedó callado. La prueba de esterilidad abre unos pocos frascos de un lote de miles. Si la contaminación es rara, es muy posible que los frascos elegidos salgan limpios. Esa prueba no alcanza a respaldar lo que la simulación no mostró.',
        'Con la A, las tres respuestas son malas. Con la C, las tres son tranquilas. El adhesivo se decide solo.',
      ],
    },
    {
      titulo: 'La letra de la guía y lo que pasó',
      parrafos: [
        'Roquelina abre la guía de productos estériles y busca la pregunta. Está: ¿la simulación representa cada turno y cada cambio de turno? Al lado hay una **C**. El manual lo pide con las mismas palabras, y agrega que se debe repetir después de un cambio importante [1]. Rojo.',
        'Luego busca la de las etiquetas de calibración y encuentra una **M**, de mayor. Senén levanta las cejas. Los dos habían puesto verde. ¿Se equivocaron?',
        'No necesariamente. La letra dice cuánto pesa incumplir **esa pregunta**. Quien la escribió pensó en una planta donde nadie sabe si sus instrumentos miden bien. Aquí faltan 2 etiquetas de 15, y se comprobó que los instrumentos están al día. Una autoridad que inspecciona parte de la letra, y hace bien. En la autoinspección hay espacio para contar el resto.',
        'Decidieron algo prudente. En el informe va la letra de la guía y va su clasificación. **Cuando no coinciden, escriben por qué**. Quedó así: «La guía marca M. Lo clasificamos como menor porque los certificados están vigentes y el dato de presión fue confiable». Quien lo lea puede estar en desacuerdo, y tendrá con qué discutir.',
        'Una regla que se pusieron ellos: subir de categoría no pide permiso. Bajar, sí. Para bajar tienen que firmar los dos.',
      ],
    },
    {
      titulo: 'Por qué dos personas serias no coinciden',
      parrafos: [
        'Quedaba el papel B. Roquelina decía amarillo y Senén, verde. Él había trabajado en ese puesto y sabía que los frascos malos no salieron. Ella venía de investigar quejas. Sabía que, sin el número, nadie puede ver si el problema está creciendo. El manual le daba la razón en algo: cada inyectable se inspecciona uno por uno, y **los resultados se registran** [1]. La primera mitad se cumplió. La segunda, a ratos.',
        'No son ellos solos. En Inglaterra se les pidió a inspectores de hospitales que calificaran los mismos diez casos. **El acuerdo cambiaba mucho de un caso a otro**. La profesión de cada uno explicó apenas una parte muy pequeña de la diferencia. Más pesaba la duda sobre qué significaba cada categoría [5].',
        'El mismo trabajo trae la salida. Los grupos fueron más confiables que las personas solas. Y los autores recomiendan definir bien las categorías, entrenar en su uso y dar tiempo para hablar [5]. Eran hospitales, claro. Pero la mesa de Malambo se les parece bastante.',
        'La guía de riesgos lo dice sin adornos. La subjetividad **no se puede quitar del todo**. Se puede manejar si uno reconoce sus sesgos y usa datos [2]. Senén reconoció el suyo: «Yo hacía ese trabajo y me dolía que fuera mayor».',
        'Lo dejaron amarillo. Cuatro de veinte es un lote de cada cinco sin su dato. Cuando faltan tantos, ya nadie sabe si la torta encogida es una rareza o una costumbre. Senén pegó el adhesivo él mismo, y anotó debajo la razón con su letra.',
      ],
    },
    {
      titulo: 'Un rojo no espera al informe',
      parrafos: [
        'Eran las cuatro de la tarde. El informe estaba prometido para la semana siguiente. Roquelina ya tenía el teléfono en la mano. **Un hallazgo crítico se cuenta el mismo día**, a quien puede detener algo. Es una costumbre de la profesión, y cuesta encontrar un motivo para no seguirla.',
        'El director técnico no discutió. De los nueve lotes nocturnos, siete seguían en la bodega y quedaron retenidos. Dos ya habían salido. Esa noche no se llenó. Al otro día se programaron las simulaciones de ese turno. La norma pide tres corridas seguidas satisfactorias cuando se valida, y ellos no quisieron ahorrarse ninguna [1].',
        'Fíjate en lo que no hicieron. No buscaron un culpable de haber abierto el turno nocturno, y no esperaron a tener el texto perfecto. Dijeron lo que sabían, lo que no sabían y qué lotes tocaba. Con eso, alguien pudo decidir antes de irse a la casa.',
        'Tres semanas después, los envases con caldo salieron transparentes. Ni uno turbio. Alguien en el pasillo le dijo a Senén: «¿Vio? No era crítico». Él lo pensó antes de contestar. Sí lo era. Ese martes, **nadie en la planta podía asegurar que esos frascos estuvieran estériles**. La buena noticia llegó después, y llegó porque el rojo se tomó en serio.',
        'Que un día no aparezcan rojos tampoco debe extrañarte. En Bulgaria, la autoridad contó 460 deficiencias en 55 inspecciones a fabricantes. Solo 2 fueron críticas y 102, mayores [6]. Lo crítico es raro. Si todo te parece rojo, revisa tus definiciones. Si nada te lo parece, revísalas también.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 2,
      titulo: 'De la duda al adhesivo',
      alt: 'Tres preguntas en orden: si puede dañar a la persona, si otro control lo detecta y si afecta la confianza en el producto. Cada respuesta lleva a crítico, mayor o menor.',
      preguntas: [
        { pregunta: '¿Puede hacerle daño a quien usa el medicamento?', respuestas: [
          { cuando: 'Sí, y nada lo detendría antes', hacer: 'Crítico. Avisa hoy.', tono: 'alto' },
          { cuando: 'No lo sé', hacer: 'Trátalo como crítico mientras lo averiguas.', tono: 'alto' },
          { cuando: 'Es poco probable, o hay otro control que lo atrapa', hacer: 'Sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Hace dudar de la calidad de un lote o de un registro importante?', respuestas: [
          { cuando: 'Sí', hacer: 'Mayor. Mira cuántas veces ocurrió y desde cuándo.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Es un caso suelto o viene repitiéndose?', respuestas: [
          { cuando: 'Suelto, y comprobé que no hubo efecto', hacer: 'Menor. Se corrige igual.', tono: 'bien' },
          { cuando: 'Se repite', hacer: 'Piensa en mayor. Muchos menores iguales cuentan una historia más seria.', tono: 'alerta' },
        ] },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Cómo quedaron los tres papeles',
      alt: 'Tabla con los tres hallazgos de Malambo, la letra de la guía, la clasificación acordada y la razón.',
      columnas: ['Hallazgo', 'Letra de la guía', 'Quedó', 'La razón, en una frase'],
      filas: [
        ['A. Simulación aséptica solo de día', 'C', 'Crítico', 'No se puede asegurar la esterilidad de lo llenado de noche'],
        ['B. Sin contar los frascos retirados, 4 de 20 lotes', 'C para revisar frasco por frasco, y eso sí se hizo', 'Mayor', 'Falta el resultado escrito. Impide ver si el defecto crece'],
        ['C. Sin etiqueta de calibración, 2 de 15 manómetros', 'M', 'Menor', 'Los certificados están vigentes y la medida fue confiable'],
      ],
      nota: 'El caso es inventado. En una visita de la autoridad, quien clasifica es ella.',
      fuente: 'letras tomadas de las guías de inspección de la Resolución 1160 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 5,
      titulo: 'Lo crítico es raro: 55 inspecciones en Bulgaria',
      alt: 'Gráfico de barras: 2 deficiencias críticas, 102 mayores y 356 de otro tipo, de un total de 460.',
      eje: 'Número de deficiencias encontradas en 2016 y 2017',
      barras: [
        { etiqueta: 'Críticas', valor: 2, rotulo: '2', tono: 'alto' },
        { etiqueta: 'Mayores', valor: 102, rotulo: '102', tono: 'alerta' },
        { etiqueta: 'Las demás', valor: 356, rotulo: '356', tono: 'normal' },
      ],
      nota: 'Las categorías de la autoridad búlgara no son idénticas a las colombianas. El gráfico sirve para ver la proporción, no para comparar países.',
      fuente: 'Stoimenova y colaboradores [6]. Las demás se calcularon restando.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'No clasifiques por lo que salió bien después',
      texto: 'La gravedad se mide con lo que se sabía ese día y con lo que podía pasar. Si alguien cruza la calle con los ojos cerrados y llega al otro lado, sigue siendo una mala idea.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Un hallazgo es carísimo de arreglar, pero no afecta el producto ni a quien lo usa. Según la guía, ¿qué es?',
      opciones: [
        { texto: 'Crítico, por el dinero que implica.', correcta: false, retro: 'El costo no aparece en las definiciones. Le importará a la gerencia al planear, y está bien.' },
        { texto: 'Menor, porque no toca la seguridad.', correcta: true, retro: 'La guía mira el producto y a la persona. Un menor caro sigue siendo menor.' },
        { texto: 'Mayor, como punto intermedio.', correcta: false, retro: 'Mayor significa impacto medio en la calidad y la seguridad. Aquí no hay.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'La guía marca C en una pregunta. Encuentras un solo registro sin una hora, entre 300 completos. ¿Qué escribes?',
      opciones: [
        { texto: 'Crítico, y no explico nada más.', correcta: false, retro: 'Quien lea creerá que falló todo el sistema. Falta contar que fue uno entre 300.' },
        { texto: 'La letra C, lo que pasó y por qué lo clasifico así.', correcta: true, retro: 'Se ve que el tema es delicado y también que ocurrió una vez. Las dos cosas son verdad.' },
        { texto: 'Menor, y omito la letra para no alarmar a nadie.', correcta: false, retro: 'Esconder la letra quita información. Si alguien la descubre después, dudará de todo el informe.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Tú dices mayor y tu colega dice menor. ¿Qué hacen primero?',
      opciones: [
        { texto: 'Votar entre todos los presentes.', correcta: false, retro: 'El voto cuenta manos, no razones. Y quien pierde sigue sin saber por qué.' },
        { texto: 'Leer la definición y decir qué daño ve cada uno.', correcta: true, retro: 'Casi siempre la diferencia está ahí: uno piensa en un riesgo que el otro no conoce.' },
        { texto: 'Dejar siempre la más alta, para no equivocarse.', correcta: false, retro: 'Suena prudente, pero si todo sube, lo que de verdad es grave se pierde entre lo demás.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Gravedad, frecuencia y detección', texto: 'Si estas tres palabras te parecen nuevas, aquí están explicadas con herramientas para usarlas.', boton: 'Leer sobre riesgos', ruta: '/articulos/gestion-de-riesgos-en-calidad' },
    { titulo: 'Clasifica bajo presión', texto: 'En el examen de calidad farmacéutica no hay nadie para discutir. Decide, y después lee la explicación de cada respuesta.', boton: 'Presentar el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Un manómetro que sí preocupa',
    enunciado: 'Un mes después aparece otro manómetro sin etiqueta. Está entre el área de llenado y el pasillo. Senén busca el certificado: venció hace siete meses. Lo comparan con uno calibrado. Cuando el bueno marca 12 pascales, este marca 15. La norma pide de 10 a 15 pascales, aproximadamente, entre áreas de distinto grado [1]. El caso es inventado.',
    pasos: [
      { titulo: 'No copiar la respuesta anterior', accion: 'Se parece al papel C, pero se empieza de cero.', porque: 'La vez pasada era una etiqueta. Ahora el instrumento miente.' },
      { titulo: 'Calcular el error', accion: '15 menos 12 son 3 pascales de más.', porque: 'Una lectura de 12 en este aparato podría ser 9 en la realidad, por debajo de lo que pide el área.' },
      { titulo: 'Preguntar por la persona', accion: 'La presión evita que entre aire sucio al área donde se llena un inyectable.', porque: 'Si el aire entra, el daño posible es una infección.' },
      { titulo: 'Preguntar por el alcance', accion: 'Se revisan las lecturas de siete meses. 6 de 420 marcaron 12 o menos.', porque: 'Son 6 momentos en que la presión real pudo ser baja. Hay que ver qué lotes se llenaban entonces.' },
      { titulo: 'Preguntar por la detección', accion: 'Hay conteo de partículas y de microbios en esos turnos. Se buscan.', porque: 'Otro control puede mostrar si hubo problema. Mientras no se lean, no se sabe.' },
    ],
    conclusion: 'Lo tratan como crítico hasta leer esos conteos. Si salen limpios en los seis momentos, podrán bajarlo a mayor, con las dos firmas y la razón escrita. El mismo tipo de instrumento dio dos respuestas distintas, y las dos están bien.',
  },
  practica: {
    titulo: 'Tres hallazgos en una planta de jarabes', objetivo: [2, 3],
    enunciado: 'En una planta de jarabes para niños encuentras tres cosas. Uno: el procedimiento de lavado de manos está pegado en la pared en una versión anterior, con el mismo contenido y otro logotipo. Dos: en 3 de 12 lotes, el jarabe se envasó antes de que calidad liberara el granel. Los tres resultados salieron bien después. Tres: dos rollos de etiquetas de concentraciones distintas estaban juntos en la misma caja, al lado de la línea que iba a arrancar.',
    preguntas: [
      '¿Qué adhesivo le pones a cada uno?',
      'Escribe la razón de cada decisión en una frase.',
      '¿Cuál comunicas hoy mismo?',
    ],
    pistas: [
      'Piensa en el niño que recibe la cucharada.',
      'En el segundo, pregúntate qué habría pasado si un resultado sale mal.',
      'En el tercero, imagina que nadie abre la caja antes de las siete.',
    ],
    solucion: [
      'El primero es **menor**. El contenido es igual y nadie se lava distinto por el logotipo. Se cambia y ya.',
      'El segundo es **mayor**, por lo menos. Los resultados salieron bien, pero uno de cada cuatro lotes se saltó una barrera. Si además se despachó sin resultado, piensa en crítico.',
      'El tercero es **crítico**. Un niño podría recibir una dosis equivocada con una etiqueta que parece correcta, y nadie se daría cuenta en la casa.',
      'Se avisa el tercero de inmediato, **antes de que arranque la línea**. El segundo también merece una llamada ese día.',
    ],
  },
  caso: {
    titulo: 'Los trece verdes', objetivo: [2, 4],
    contexto: 'Al año siguiente, Senén revisa el informe de otro equipo. Hay trece hallazgos menores y ningún mayor. Los lee dos veces. Siete de los trece dicen casi lo mismo: un dato escrito después, copiado de un papelito. Son de siete áreas distintas. El equipo está orgulloso: «Trece menores. Nos fue muy bien».',
    pregunta: '¿Qué les propone Senén?',
    opciones: [
      { texto: 'Dejar los trece como están, porque cada uno por separado es pequeño.', correcta: false, retro: 'Por separado, sí. Juntos dicen que en media planta los datos no se anotan cuando ocurren.' },
      { texto: 'Reunir los siete en uno solo y volver a clasificarlo.', correcta: true, retro: 'La norma pide registrar en el momento [1]. Siete áreas con lo mismo ya no es un descuido. Hablan de una costumbre, y eso pesa como mayor.' },
      { texto: 'Subir los trece a mayor para que la gerencia reaccione.', correcta: false, retro: 'Los otros seis no tienen la culpa. Inflar la nota para llamar la atención solo funciona una vez.' },
    ],
  },
  errores: [
    { error: 'Clasificar según lo fácil que sea arreglarlo.', correccion: 'Un tornillo flojo en un ascensor se aprieta en un minuto y sigue siendo grave. Mira el daño posible, no el esfuerzo.' },
    { error: 'Bajar la gravedad porque el resultado final salió bien.', correccion: 'Lo que pudo pasar cuenta. Los resultados buenos ayudan a decidir qué hacer con los lotes, no a borrar el hallazgo.' },
    { error: 'Creer que la letra de la guía hace todo el trabajo.', correccion: 'Anota la letra y luego cuenta cuántas veces pasó, desde cuándo y con qué efecto.' },
    { error: 'Guardar un crítico para la reunión de cierre.', correccion: 'Si alguien puede salir lastimado, se dice de inmediato. La reunión lo repetirá después.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tienen en común las tres definiciones de la guía?', respuesta: 'Miran el impacto en la calidad del producto y en la seguridad de quien lo usa.' },
    { objetivo: 1, pregunta: '¿Qué separa un mayor de un crítico?', respuesta: 'El crítico tiene un impacto alto y puede poner en peligro a la persona. El mayor tiene un impacto medio.' },
    { objetivo: 2, pregunta: '¿Por qué la prueba de esterilidad no tranquilizó a Roquelina?', respuesta: 'Porque revisa unos pocos frascos de un lote grande. Una contaminación rara puede pasar sin que la prueba la vea.' },
    { objetivo: 3, pregunta: 'Tu clasificación no coincide con la letra. ¿Qué haces?', respuesta: 'Escribes las dos y la razón de la diferencia, con el dato que la respalda.' },
    { objetivo: 4, pregunta: '¿Qué ayuda a que dos auditores coincidan más?', respuesta: 'Definiciones claras, practicar con los mismos casos y conversar antes de decidir.' },
  ],
  resumen: [
    '**Crítico, mayor y menor** miran el producto y a la persona. No miran el costo ni el ánimo de nadie [1].',
    'Pregunta qué daño puede haber, **cuánto producto toca** y si otro control lo atraparía a tiempo.',
    'La letra de la guía se anota siempre. Lo que ocurrió **se explica aparte**.',
    'Un grupo que conversa, con definiciones claras, clasifica de forma **más pareja** que una persona sola [5].',
    'Un crítico **se avisa el mismo día**.',
  ],
  referencias: [
    R1160('Anexo 1, numeral 15.8; Anexo 2, numerales 4.25, 4.26, 11.9 y 13.8; Anexos 3 y 4, criterios de calificación y preguntas 16.33, 6.6 y 17.4'),
    Q9('Numerales 4.3, 5.2 y 5.3'),
    FELFELI,
    JAMEEL,
    BOYD,
    STOIMENOVA,
  ],
  keywords: [
    'clasificación de hallazgos', 'hallazgo crítico mayor y menor', 'criticidad Resolución 1160', 'simulación de proceso aséptico',
    'gravedad de un hallazgo', 'ICH Q9 subjetividad', 'auditoría de inyectables', 'guía de inspección BPM',
  ],
};
