/**
 * El caso de Nataly es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 23-dic-2026 desde PubMed y PubMed Central.
 * Texto completo: Nguyen 2024 (criterios de elegibilidad), Curtis 2024 (recomendaciones de práctica),
 *   Tepper 2016 (migraña y anticonceptivos), Nicolussi 2020 (hierba de San Juan).
 * Solo resumen: Pastori 2023 (factores de riesgo de trombosis venosa).
 * Solo la ficha de la publicación: la sexta edición de los criterios de la OMS, de noviembre de 2025.
 *
 * Qué no se pudo comprobar: el texto de esa sexta edición está alojado en iris.who.int y la red del
 * entorno bloquea ese servidor. De la página de la OMS se toma solo lo que la página dice: título,
 * edición, fecha, páginas e ISBN. Todas las categorías numéricas de esta clase son de la adaptación
 * estadounidense de 2024, que se leyó completa y que declara en su propio texto haber sido adaptada de
 * la guía mundial de la OMS. La clase lo dice así, con nombre propio, para no atribuirle a la OMS una
 * cifra que no se verificó.
 */
import { usmec, oms6, tepper, usspr, nicolussi, pastori } from './fuentes.mjs';

export default {
  titulo: 'Criterios médicos de elegibilidad OMS e interacciones',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: { texto: 'Te damos la bienvenida a la tercera clase de la quinta unidad del Curso de Farmacología Endocrina. Hoy estamos en Apartadó, en una farmacia frente a un taller de confección. La pregunta de hoy tiene una respuesta con número.' },
  objetivo: 'El objetivo de esta clase es que entiendas cómo funcionan las categorías de elegibilidad, del uno al cuatro. Y que sepas cuáles medicamentos le quitan efecto a un anticonceptivo hormonal y cuáles no.',
  gancho: {
    titulo: 'La pastilla que no se lleva con la otra',
    texto: 'Nataly tiene veintinueve años y trabaja en una confección. Toma carbamazepina desde los diecisiete por una epilepsia que está controlada. Hace tres meses empezó píldoras anticonceptivas que le dio una amiga. Llega preocupada: leyó en internet que «las dos no se pueden». Quiere saber si es verdad, y si debe dejar alguna.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Mostrador de un servicio farmacéutico con una persona siendo atendida.',
      pie: 'La consulta de hoy llega al mostrador con dos cajas y una duda de internet.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/hierba-de-san-juan-e-induccion-enzimatica.webp', ancho: 709, alto: 614,
      credito: { fuente: 'Nicolussi S, Drewe J, Butterweck V, et al. Br J Pharmacol. 2020;177(6):1212–26, figura 3', url: 'https://doi.org/10.1111/bph.14936', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Esquema de una célula en la que la hiperforina entra y activa receptores que encienden genes de enzimas y de transportadores de medicamentos.',
      pie: 'Cómo induce la hierba de San Juan. La hiperforina entra a la célula, activa un receptor que enciende genes, y la célula fabrica más enzimas que destruyen medicamentos y más transportadores que los sacan.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/factores-de-riesgo-de-trombosis-venosa.webp', ancho: 741, alto: 412,
      credito: { fuente: 'Pastori D, Cormaci VM, Marucci S, et al. Int J Mol Sci. 2023;24(4):3169, figura 2', url: 'https://doi.org/10.3390/ijms24043169', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Esquema con cajas de factores de riesgo de trombosis venosa que confluyen en mediadores de coagulación y daño del vaso, y terminan en un dibujo de un coágulo dentro de una vena.',
      pie: 'Los factores que empujan hacia una trombosis venosa: trombofilia, embarazo, cáncer, reposo o viajes largos, trauma o cirugía, obesidad y diabetes. Confluyen en coagulación aumentada, estancamiento de la sangre e inflamación del vaso.',
    },
  ],
  activacion: [
    {
      pregunta: 'Si un semáforo tuviera cuatro luces en vez de tres, ¿para qué serviría la cuarta?',
      respuesta: 'Para separar el «pase con cuidado» del «pase solo si no hay otra salida». Las categorías de elegibilidad hacen exactamente eso.',
    },
    {
      pregunta: 'De la clase pasada: ¿cuántos días seguidos de hormona hacen falta para bloquear la ovulación con confianza?',
      respuesta: 'Siete. Por eso alargar el descanso de un método combinado es el momento de más riesgo.',
    },
  ],
  objetivos: [
    'Explicar qué significa cada categoría de elegibilidad, de la uno a la cuatro.',
    'Decir qué documento publica la OMS y cuál es su adaptación estadounidense.',
    'Nombrar los medicamentos que reducen el efecto de un anticonceptivo hormonal.',
    'Reconocer los que no lo reducen, aunque la gente crea que sí.',
    'Decidir qué se hace en el mostrador con una interacción encontrada.',
  ],
  conceptos: [
    { icono: 'Scale', termino: 'Categoría 1', definicion: 'Condición en la que no hay restricción para usar el método [1].' },
    { icono: 'ThumbsUp', termino: 'Categoría 2', definicion: 'Las ventajas del método generalmente superan los riesgos teóricos o probados [1].' },
    { icono: 'AlertTriangle', termino: 'Categoría 3', definicion: 'Los riesgos suelen superar las ventajas. No se recomienda salvo que no haya otra opción, y exige seguimiento cercano [1].' },
    { icono: 'Ban', termino: 'Categoría 4', definicion: 'Riesgo de salud inaceptable si se usa el método [1].' },
    { icono: 'Zap', termino: 'Inductor enzimático', definicion: 'Medicamento que acelera la destrucción de otros. Varios de ellos pueden disminuir la efectividad de la anticoncepción hormonal [1].' },
  ],
  mapa: {
    centro: 'Elegibilidad e interacciones',
    ramas: [
      { titulo: 'Las cuatro categorías', icono: 'Scale', nodos: ['Uno y dos: se puede usar', 'Tres y cuatro: freno y alto'] },
      { titulo: 'Quién las publica', icono: 'Globe', nodos: ['La OMS, sexta edición de 2025', 'La adaptación estadounidense de 2024'] },
      { titulo: 'Le quitan efecto', icono: 'Zap', nodos: ['Varios anticonvulsivantes', 'Rifampicina y rifabutina'] },
      { titulo: 'No le quitan efecto', icono: 'ShieldCheck', nodos: ['Antibióticos de amplio espectro', 'Antimicóticos y antiparasitarios'] },
      { titulo: 'La salida segura', icono: 'Syringe', nodos: ['La inyección no pierde efecto', 'El dispositivo tampoco'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un número, no un sí o un no',
      parrafos: [
        'La pregunta de Nataly tiene una respuesta mejor que «sí» o «no». Tiene una respuesta con número. Y ese número no es una nota: es una instrucción sobre qué hacer.',
        'Los criterios médicos de elegibilidad ordenan cada combinación de método y condición en cuatro categorías. La categoría **uno** es una condición en la que no hay restricción para usar el método. La **dos** es una condición en la que las ventajas del método generalmente superan los riesgos teóricos o probados [1].',
        'La **tres** cambia el tono. Ahí los riesgos suelen pesar más que las ventajas. El método no se recomienda, salvo que no haya otros disponibles o aceptables. Y el documento pide valorar la gravedad de la condición, lo que hay a mano y qué tan aceptable resulta para la persona, con seguimiento cercano [1].',
        'La **cuatro** es un alto. Representa un riesgo de salud inaceptable si el método se usa [1].',
        'Hay un matiz práctico que conviene aprender de una vez. Las categorías tres y cuatro necesitan quien evalúe y decida. No se resuelven en el mostrador.',
        'Ahora, el nombre. La Organización Mundial de la Salud publicó la sexta edición de los criterios médicos de elegibilidad el 3 de noviembre de 2025, con 218 páginas [2]. La guía estadounidense de 2024, que es la que usaremos aquí por sus números, declara en su propio texto haber sido adaptada de la guía mundial de la OMS [1]. Son dos documentos emparentados, con nombres distintos. Cuando cites un número, di de cuál es.',
      ],
    },
    {
      titulo: 'El tabaco y la edad',
      parrafos: [
        'Antes de entrar a los medicamentos, mira cómo se usa la escala con algo cotidiano.',
        'Para quien fuma y tiene menos de treinta y cinco años, los combinados orales son categoría dos [1]. Se pueden usar, con la conversación correspondiente.',
        'A partir de los treinta y cinco cambia. Si fuma menos de quince cigarrillos al día, los combinados orales pasan a categoría tres, es decir, no se recomiendan salvo que no haya otra opción. Si fuma quince o más al día, pasan a categoría cuatro. El documento dice por qué: riesgo inaceptable, sobre todo de infarto de miocardio y de ataque cerebrovascular [1].',
        'Mira lo que acaba de pasar. La misma persona, el mismo método, y la respuesta cambió con dos datos: la edad y cuántos cigarrillos. Por eso estas preguntas no son impertinencia.',
        'Lo mismo ocurre con la migraña. Con aura, los combinados son categoría cuatro; sin aura, categoría dos [1]. En la próxima clase desarmamos un caso en el que el tabaco y el aura aparecen juntos, porque la evidencia muestra que se potencian [3].',
      ],
    },
    {
      titulo: 'Lo que sí le quita el efecto',
      parrafos: [
        'Ahora sí, el asunto de Nataly.',
        'Ciertos anticonvulsivantes son el ejemplo clásico. La fenitoína, la carbamazepina, los barbitúricos, la primidona, el topiramato y la oxcarbazepina quedan en categoría tres frente a los combinados [1]. La razón es que pueden bajar su efecto anticonceptivo.',
        'El documento añade una indicación práctica para cuando aun así se escoge una píldora combinada: debe usarse una preparación con un mínimo de treinta microgramos de etinilestradiol [1]. Ese detalle se olvida con frecuencia.',
        'La rifampicina y la rifabutina están en el mismo grupo: categoría tres frente a los combinados [1].',
        'Pero fíjate en lo interesante, que es la salida. Frente a esos mismos medicamentos, la inyección trimestral queda en **categoría uno**. El documento lo explica con todas las letras: su efectividad no disminuye [1]. El dispositivo con levonorgestrel también queda en uno [1].',
        'La píldora de progestágeno solo queda en dos y el implante en tres [1]. Es decir, dentro de los métodos de progestágeno la respuesta no es única.',
        'Hay un caso que va al revés y conviene tenerlo claro. Con lamotrigina en monoterapia, los combinados son categoría tres porque el anticonceptivo baja los niveles de lamotrigina. En un ensayo eso se tradujo en más actividad convulsiva [1]. Aquí el que sale perdiendo es el otro medicamento.',
        'Nataly, entonces, no tiene que dejar su carbamazepina. Lo que está en revisión es el método.',
      ],
    },
    {
      titulo: 'Lo que no se lo quita',
      parrafos: [
        'Esta parte desarma mitos y vale oro en el mostrador. Son las preguntas que más llegan y las que peor se responden.',
        'Los antibióticos de amplio espectro son categoría uno frente a los anticonceptivos hormonales [1]. Los antimicóticos, también uno. Los antiparasitarios, uno [1]. La creencia de que «el antibiótico le quita el efecto a la pastilla» está muy extendida y no se sostiene para los de amplio espectro.',
        'Ojo con un matiz. Si el antibiótico produce vómito o diarrea intensa, ahí sí se maneja como dosis perdida [4]. El problema no es la interacción: es que la pastilla no se quedó adentro.',
        'La hierba de San Juan es otra historia y tampoco es la que la gente imagina. Frente a los combinados queda en categoría dos, no en tres [1]. Frente a la píldora de progestágeno solo y al implante, dos; frente a la inyección, uno [1].',
        'Vale la pena entender el mecanismo, porque explica media farmacología. La hiperforina de la planta activa unos receptores del interior de la célula que encienden genes. La célula fabrica entonces más enzimas que destruyen medicamentos y más transportadores que los expulsan [5]. Y hay un dato fino: el grado de inducción se relaciona con la cantidad de hiperforina de la preparación [5]. Dos frascos de la misma planta no inducen igual.',
        'Esa misma revisión señala que la hierba de San Juan ha alterado el comportamiento de la ciclosporina, la digoxina, el tacrolimus, la warfarina y también de los anticonceptivos orales [5]. Es un producto de venta libre con consecuencias de receta.',
      ],
    },
    {
      titulo: 'Qué haces con esto en el mostrador',
      parrafos: [
        'Encontrar la interacción es la mitad del trabajo. La otra mitad es qué haces con ella. Aquí es donde se nota el oficio.',
        'Lo primero: no se suspende nada por cuenta propia. Suspender un anticonvulsivante por miedo a una interacción es peor que la interacción. Y suspender el anticonceptivo sin reemplazo deja un embarazo no planeado como desenlace posible.',
        'Lo segundo: se documenta. Qué medicamento, qué dosis, desde cuándo, y qué categoría le corresponde al método actual.',
        'Lo tercero: se remite. Las categorías tres y cuatro piden valoración y decisión de quien formula. Tu papel es que llegue con la información ordenada, no con el método cambiado.',
        'Y lo cuarto: mientras tanto, protección adicional si la situación lo amerita, y la conversación de siempre sobre infecciones.',
        'Conviene además mirar el resto de la persona. Las revisiones de trombosis venosa recuerdan que el riesgo se construye entre varias cosas a la vez: trombofilia, embarazo, cáncer, reposo prolongado o viajes largos, trauma, cirugía, obesidad y diabetes [6]. Una categoría se lee sobre ese fondo, no en el aire.',
        'Nataly se va con un papel. Dice su edad, su medicamento, su método actual, la categoría que le corresponde y las dos preguntas que debe hacer. Dos semanas después vuelve a contar que le ofrecieron dos alternativas que no pierden efecto con la carbamazepina. «Lo que me sirvió fue el papel», dice. «Yo sola no sabía ni qué preguntar».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Las cuatro categorías, en palabras',
      alt: 'Tabla con las cuatro categorías de elegibilidad, qué significa cada una y qué corresponde hacer.',
      columnas: ['Categoría', 'Qué significa', 'Qué corresponde hacer'],
      filas: [
        ['1', 'No hay restricción para usar el método', 'Se puede usar'],
        ['2', 'Las ventajas generalmente superan los riesgos', 'Se puede usar, con conversación y seguimiento corriente'],
        ['3', 'Los riesgos suelen superar las ventajas', 'No se recomienda salvo que no haya otra opción; requiere valoración y seguimiento cercano'],
        ['4', 'Riesgo de salud inaceptable', 'No se usa'],
      ],
      nota: 'Las categorías tres y cuatro no se resuelven en el mostrador.',
      fuente: 'Elaborada con la referencia [1].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Interacciones frecuentes, método por método',
      alt: 'Tabla que cruza medicamentos frecuentes con la categoría que les corresponde en los combinados, la píldora de progestágeno solo, la inyección y el dispositivo con levonorgestrel.',
      columnas: ['Medicamento', 'Combinados', 'Píldora de progestágeno solo', 'Inyección trimestral', 'Dispositivo con levonorgestrel'],
      filas: [
        ['Carbamazepina, fenitoína, topiramato, oxcarbazepina, barbitúricos, primidona', '3', '2', '1', '1'],
        ['Rifampicina o rifabutina', '3', '2', '1', '1'],
        ['Lamotrigina en monoterapia', '3', '1', '1', '1'],
        ['Hierba de San Juan', '2', '2', '1', '1'],
        ['Antibióticos de amplio espectro', '1', '1', '1', '1'],
        ['Antimicóticos y antiparasitarios', '1', '1', '1', '1'],
      ],
      nota: 'Con los inductores, el implante queda en categoría tres, a diferencia de la inyección.',
      fuente: 'Elaborada con la referencia [1].',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: '«Me mandaron un medicamento nuevo»',
      alt: 'Flujo para revisar si un medicamento nuevo afecta un anticonceptivo hormonal: primero se mira de qué grupo es, luego qué método usa la persona y por último qué corresponde hacer.',
      preguntas: [
        { pregunta: '¿De qué grupo es el medicamento nuevo?', respuestas: [
          { cuando: 'Anticonvulsivante inductor, rifampicina o rifabutina', hacer: 'Puede bajar el efecto de varios métodos. Sigue mirando.', sigue: true, tono: 'alerta' },
          { cuando: 'Antibiótico de amplio espectro, antimicótico o antiparasitario', hacer: 'No le quita efecto. Son categoría uno.', tono: 'bien' },
          { cuando: 'Hierba de San Juan u otro producto natural', hacer: 'Pregunta la marca y la dosis: la inducción depende de la preparación.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Qué método usa?', respuestas: [
          { cuando: 'Combinado oral, parche o anillo', hacer: 'Con inductores queda en categoría tres. Requiere valoración.', sigue: true, tono: 'alerta' },
          { cuando: 'Inyección trimestral o dispositivo con levonorgestrel', hacer: 'Categoría uno frente a los inductores.', tono: 'bien' },
          { cuando: 'Implante', hacer: 'Con inductores queda en categoría tres. Requiere valoración.', sigue: true, tono: 'alerta' },
        ] },
        { pregunta: '¿Qué haces tú?', respuestas: [
          { cuando: 'Hay categoría tres o cuatro', hacer: 'Documenta y remite. Nada se suspende por cuenta propia.', tono: 'alto' },
          { cuando: 'Todo queda en uno o dos', hacer: 'Explica, registra y refuerza el uso correcto.', tono: 'normal' },
        ] },
      ],
      nota: 'Sirve para ordenar la conversación. La decisión sobre el método es de quien formula.',
      fuente: 'Elaborado con la referencia [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'dato', titulo: 'La inyección no pierde el efecto',
      texto: 'Frente a los anticonvulsivantes inductores y frente a la rifampicina, la inyección trimestral queda en categoría uno. La guía lo dice así: su efectividad no disminuye. Es el dato que más resuelve en estos casos.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Un método queda en categoría tres para una persona. ¿Qué significa?',
      opciones: [
        { texto: 'Que no se recomienda salvo que no haya otra opción, y requiere valoración', correcta: true, retro: 'Correcto. Los riesgos suelen superar las ventajas y hace falta seguimiento cercano.' },
        { texto: 'Que el método está prohibido en cualquier circunstancia posible', correcta: false, retro: 'Esa es la categoría cuatro, el riesgo inaceptable.' },
        { texto: 'Que se puede usar sin ninguna conversación ni seguimiento', correcta: false, retro: 'Eso sería categoría uno o dos.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Alguien con rifampicina quiere seguir con un método hormonal. ¿Cuál no pierde efecto?',
      opciones: [
        { texto: 'La inyección trimestral, que queda en categoría uno', correcta: true, retro: 'Correcto. La guía dice que su efectividad no disminuye con rifampicina ni rifabutina.' },
        { texto: 'El implante, porque libera poco a poco', correcta: false, retro: 'El implante queda en categoría tres frente a esos inductores.' },
        { texto: 'La píldora combinada con dosis baja de estrógeno', correcta: false, retro: 'Los combinados quedan en tres, y si aun así se elige una píldora, debe tener al menos treinta microgramos de etinilestradiol.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Una mujer con amoxicilina por una infección dental pregunta si debe usar condón esos días por la pastilla.',
      opciones: [
        { texto: 'Que no le quitan efecto, pero el vómito o la diarrea sí cuentan', correcta: true, retro: 'Exacto. Son categoría uno. El riesgo real es no retener la dosis.' },
        { texto: 'Que sí, porque todos los antibióticos le quitan efecto a la pastilla', correcta: false, retro: 'Ese es el mito más común. Los de amplio espectro son categoría uno.' },
        { texto: 'Que no, y que además puede olvidar dosis sin problema esos días', correcta: false, retro: 'La primera parte es correcta; la segunda, no. Las reglas de olvido siguen iguales.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Mira el otro lado de la interacción',
      texto: 'Abre la monografía de la doxiciclina y fíjate en su sección de interacciones. Te va a servir para separar lo que está descrito de lo que es leyenda de mostrador.',
      boton: 'Ver la doxiciclina', ruta: '/vademecum/doxiciclina',
    },
    {
      titulo: 'El caso donde todo se cruza',
      texto: 'El caso de epilepsia reúne anticonvulsivantes, interacciones y decisiones de tratamiento. Es el complemento natural de esta clase.',
      boton: 'Ver el caso', ruta: '/casos-clinicos/epilepsia',
    },
  ],
  ejemploResuelto: {
    titulo: 'Tuberculosis y anticoncepción al mismo tiempo',
    enunciado: 'Una mujer de 31 años inicia tratamiento para tuberculosis con un esquema que incluye rifampicina. Usa píldoras combinadas desde hace dos años y no quiere quedar en embarazo durante el tratamiento. Pregunta qué hacer.',
    pasos: [
      { titulo: 'Identifica el inductor', accion: 'La rifampicina reduce el efecto de los combinados.', porque: 'Frente a ella, los combinados quedan en categoría tres.' },
      { titulo: 'Descarta la solución fácil', accion: 'No se suspende el tratamiento de la tuberculosis.', porque: 'Es el tratamiento que no se negocia. El que se ajusta es el método.' },
      { titulo: 'Busca lo que no pierde efecto', accion: 'La inyección trimestral y el dispositivo con levonorgestrel quedan en categoría uno.', porque: 'La guía señala expresamente que la efectividad de la inyección no disminuye.' },
      { titulo: 'Si insiste en píldora', accion: 'Anota que entonces debería usarse una con al menos treinta microgramos de etinilestradiol.', porque: 'Es la indicación del documento cuando aun así se elige un combinado.' },
      { titulo: 'Define quién decide', accion: 'Se remite con todo escrito y se acuerda protección adicional entretanto.', porque: 'Una categoría tres necesita valoración y seguimiento, no un cambio de mostrador.' },
    ],
    conclusion: 'El tratamiento manda y el método se acomoda. Saber cuáles métodos no pierden efecto convierte una alarma en una solución.',
  },
  practica: {
    titulo: 'Tres consultas en una mañana', objetivo: [3, 4],
    enunciado: 'En una misma mañana llegan tres personas. La primera toma carbamazepina y usa píldora combinada. La segunda empezó amoxicilina por tres días y usa anillo. La tercera compró cápsulas de hierba de San Juan para el ánimo y usa implante. Las tres preguntan si están desprotegidas.',
    preguntas: [
      '¿Qué categoría le corresponde al método de la primera y qué haces?',
      '¿Qué le dices a la segunda?',
      '¿Qué le dices a la tercera?',
    ],
    pistas: [
      'La carbamazepina está en el grupo de los anticonvulsivantes que reducen el efecto de los combinados.',
      'Revisa qué dice la guía sobre antibióticos de amplio espectro.',
      'La hierba de San Juan no cae en la misma categoría para todos los métodos.',
    ],
    solucion: [
      'Categoría tres para el combinado. Se documenta y se remite para valorar el cambio de método. Se le explica que la inyección y el dispositivo con levonorgestrel quedan en categoría uno frente a ese medicamento.',
      'Que los antibióticos de amplio espectro son categoría uno y no le quitan efecto al anillo. Que lo que sí cuenta como dosis perdida es el vómito o la diarrea intensa.',
      'Que frente al implante la hierba de San Juan es categoría dos, no uno. Que la inducción depende de la cantidad de hiperforina de la preparación, así que la marca importa. Y que conviene contarlo en la consulta, porque esa planta también interfiere con otros medicamentos.',
      'En los tres casos se deja registro escrito y no se suspende nada por cuenta propia.',
    ],
  },
  caso: {
    titulo: 'La hoja que llegó del taller', objetivo: [5, 2],
    contexto: 'La supervisora del taller de confección te manda una lista de seis trabajadoras y pide que les digas a todas «si pueden o no pueden» usar anticonceptivos, para organizar los permisos médicos.',
    pregunta: '¿Qué respondes?',
    opciones: [
      { texto: 'Que mandes la lista con un sí o un no al frente de cada nombre', correcta: false, retro: 'Eso sería decidir por cada persona sin valorarla, y además expone información de salud ante la empresa.' },
      { texto: 'Que la elegibilidad es individual y la decide quien atiende a cada persona', correcta: true, retro: 'Correcto. Las categorías se asignan por persona y por método, y las tres y cuatro requieren valoración clínica.' },
      { texto: 'Que todas pueden, porque los anticonceptivos son de venta libre', correcta: false, retro: 'La disponibilidad no es lo mismo que la elegibilidad. Hay condiciones de categoría tres y cuatro.' },
    ],
  },
  errores: [
    { error: 'Creer que los antibióticos de amplio espectro le quitan efecto a la anticoncepción hormonal.', correccion: 'Son categoría uno. Lo que cuenta como dosis perdida es el vómito o la diarrea intensa [1,4].' },
    { error: 'Tratar la categoría tres como una prohibición absoluta.', correccion: 'La tres significa que no se recomienda salvo que no haya otra opción, con valoración y seguimiento. La prohibición es la cuatro [1].' },
    { error: 'Suponer que todos los métodos de progestágeno se comportan igual frente a un inductor.', correccion: 'La inyección queda en categoría uno y el implante en tres [1].' },
    { error: 'Atribuirle a la OMS cifras que se tomaron de otro documento.', correccion: 'La sexta edición de la OMS es de noviembre de 2025; la adaptación estadounidense es de 2024 y declara basarse en la guía mundial. Cita cuál usaste [1,2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué separa la categoría tres de la cuatro?', respuesta: 'La tres dice que los riesgos suelen superar las ventajas y que el método no se recomienda salvo que no haya otra opción. La cuatro dice que el riesgo es inaceptable.' },
    { objetivo: 2, pregunta: '¿Cuál es la edición vigente de los criterios de la OMS y cuál es su adaptación estadounidense?', respuesta: 'La sexta edición de la OMS, publicada el 3 de noviembre de 2025. La adaptación estadounidense es de 2024 y declara haber sido adaptada de la guía mundial.' },
    { objetivo: 3, pregunta: 'Nombra los grupos que reducen el efecto de un anticonceptivo combinado.', respuesta: 'Varios anticonvulsivantes, como carbamazepina, fenitoína, topiramato, oxcarbazepina, barbitúricos y primidona. Y la rifampicina con la rifabutina.' },
    { objetivo: 4, pregunta: '¿Qué categoría tienen los antimicóticos y los antiparasitarios?', respuesta: 'Categoría uno frente a los métodos hormonales. No les quitan efecto.' },
    { objetivo: 5, pregunta: '¿Qué haces cuando encuentras una interacción de categoría tres?', respuesta: 'Se documenta, se remite para valoración y no se suspende nada por cuenta propia. Entretanto, protección adicional si corresponde.' },
  ],
  resumen: [
    'Las categorías van de uno a cuatro: de sin restricción a riesgo inaceptable.',
    'La sexta edición de la OMS es de 2025; los números de esta clase son de la adaptación estadounidense de 2024.',
    'Anticonvulsivantes inductores y rifampicina dejan los combinados en categoría tres.',
    'La inyección trimestral queda en categoría uno frente a esos inductores: su efectividad no disminuye.',
    'Antibióticos de amplio espectro, antimicóticos y antiparasitarios son categoría uno.',
  ],
  referencias: [usmec, oms6, tepper, usspr, nicolussi, pastori],
  keywords: ['criterios de elegibilidad', 'categorías 1 a 4', 'interacciones anticonceptivas', 'carbamazepina', 'rifampicina', 'hierba de San Juan', 'inductores enzimáticos', 'OMS'],
};
