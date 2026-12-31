/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): fichas técnicas de Keppra, Lamictal,
 *     Topamax, Vimpat y Xcopri en DailyMed; Löscher 2021.
 *   Solo resumen: Marson 2021 (los dos ensayos SANAD II), Cheraghmakani 2022,
 *     Thananowan 2025, Herzog 2009, Reimers 2005, Wegner 2014, Yamamoto 2024,
 *     Krauss 2020, Odi 2021, Şulea 2025, Marcellino 2022.
 *
 * Puntos discutibles:
 *   - Piridoxina para la irritabilidad del levetiracetam: los dos ensayos no
 *     vieron diferencia en su medida principal; el de niños encontró una señal
 *     en un análisis secundario. La clase no la recomienda.
 *   - Dosis de inicio de lamotrigina: son las de la ficha de EE. UU. para
 *     mayores de 12 años con epilepsia. La ficha colombiana puede variar.
 *   - Lamotrigina con valproato y anticonceptivo: un estudio no vio el efecto
 *     del estrógeno cuando también hay valproato; la clase lo menciona.
 *   - No se comprobó si el cenobamato tiene registro en Colombia.
 * Todas las personas son ficticias. Sin cuentas propias.
 */
import {
  CHERAGHMAKANI, FDEPAKOTE, FKEPPRA, FLAMICTAL, FTOPAMAX, FVIMPAT, FXCOPRI, HERZOG, KRAUSS,
  LOSCHER, MARCELLINO, MARSON_FOC, MARSON_GEN, ODI, REIMERS, SULEA, THANANOWAN, WEGNER, YAMAMOTO,
} from './fuentes.mjs';

export default {
  titulo: 'Nuevos antiepilépticos: levetiracetam, lamotrigina y otros',
  estiloCitas: 'vancouver',
  duracion: 27,

  bienvenida: {
    texto: 'Bienvenido y bienvenida al Curso de Farmacología del Sistema Nervioso Central. Hoy toca la generación joven: levetiracetam, lamotrigina, topiramato, lacosamida y uno que apenas llega. Tienen menos pleitos con otros medicamentos. También tienen mañas propias, y casi todas se descubren conversando.',
  },
  objetivo: 'Vas a poder reconocer los cambios de ánimo del levetiracetam, cuidar la subida lenta de la lamotrigina, saber qué se la mueve y vigilar lo propio de los demás.',
  gancho: {
    titulo: 'Se me volvió otro',
    texto: 'Octavio tiene 33 años y maneja una buseta en Paipa. O manejaba, porque tuvo dos convulsiones. Desde hace tres semanas toma levetiracetam y no ha vuelto a tener ninguna. Viene Angélica, su esposa, sola. «Vengo a escondidas», dice. «Las crisis se le quitaron, pero se me volvió otro. Ayer le pegó un puño a la nevera porque el arroz estaba frío». Es un caso ficticio. ¿Qué le dices?',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/cenobamato-en-el-canal-de-sodio.webp', ancho: 778, alto: 318,
      credito: { fuente: 'Şulea TA, Draga S, Mernea M, et al. Int J Mol Sci. 2025;26(1):358, figura 2', url: 'https://doi.org/10.3390/ijms26010358', licencia: 'CC BY 4.0', cambios: 'Se recortaron los demás paneles de la figura.' },
      alt: 'Modelo por computador de un canal de sodio en cintas de colores, con un acercamiento a una molécula roja en su interior.',
      pie: 'El cenobamato, en rojo, dentro de un canal de sodio del corazón. No es una foto: es un modelo hecho por computador [1]. Así se buscan hoy pistas de por qué un antiepiléptico también puede tocar el ritmo cardíaco.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/taquicardia-por-sobredosis-de-lacosamida.webp', ancho: 750, alto: 497,
      credito: { fuente: 'Marcellino C, Ransom CC, Wijdicks EF. Cureus. 2022;14(9):e29547, figura 2', url: 'https://doi.org/10.7759/cureus.29547', licencia: 'CC BY 3.0', cambios: '' },
      alt: 'Trazado de monitor cardíaco con ondas anchas y muy rápidas que terminan en una línea casi plana.',
      pie: 'El monitor de una mujer que llegó con una sobredosis de lacosamida. El corazón late ancho y rápido hasta detenerse [19]. Es un caso extremo. Recuerda que el frasco también se guarda pensando en quien está triste.',
    },
  ],

  activacion: [
    { pregunta: '¿Dónde actúa el levetiracetam?', respuesta: 'En la SV2A, la proteína de las bolsitas de mensajeros. La viste hace dos clases.' },
    { pregunta: 'Si una persona cambia de carácter tres semanas después de empezar un medicamento, ¿a quién culpas primero?', respuesta: 'Al calendario. Lo que empezó cerca de un cambio merece que lo mires, aunque nadie lo haya relacionado.' },
  ],

  objetivos: [
    'Reconocer y manejar los cambios de conducta con levetiracetam.',
    'Explicar por qué la lamotrigina sube despacio y qué se hace ante un brote.',
    'Anticipar qué pasa con la lamotrigina si entra valproato o un anticonceptivo.',
    'Vigilar lo propio de topiramato, lacosamida y cenobamato.',
  ],

  conceptos: [
    { icono: 'Timer', termino: 'Titulación', definicion: 'Subir la dosis por escalones, con tiempo entre uno y otro.' },
    { icono: 'Filter', termino: 'Glucuronidación', definicion: 'La forma en que el hígado saca la lamotrigina: le pega un azúcar para que se vaya. El valproato la frena y los estrógenos la aceleran [2].' },
    { icono: 'AlertTriangle', termino: 'DRESS', definicion: 'Reacción grave con fiebre, brote, ganglios y daño de órganos. Aparece semanas después de empezar.' },
    { icono: 'Layers', termino: 'Terapia añadida', definicion: 'Sumar un antiepiléptico a otro que ya se toma, cuando uno solo no alcanzó.' },
  ],

  mapa: {
    centro: 'La generación joven',
    ramas: [
      { titulo: 'Levetiracetam', icono: 'Users', nodos: ['Mal genio y tristeza', 'Ajuste por riñón'] },
      { titulo: 'Lamotrigina', icono: 'CalendarClock', nodos: ['Subir lento', 'Brote', 'Valproato y estrógenos'] },
      { titulo: 'Topiramato', icono: 'Droplets', nodos: ['Palabras que se pierden', 'Cálculos', 'Dolor de ojo'] },
      { titulo: 'Lacosamida y cenobamato', icono: 'Activity', nodos: ['Ritmo del corazón', 'Titulación lenta'] },
    ],
  },

  secciones: [
    {
      titulo: 'Nuevos no quiere decir más fuertes',
      parrafos: [
        'Llegaron con una promesa: controlar mejor. La verdad es más modesta. La mayoría no ha mostrado ser más eficaz que los de siempre [3]. Lo que sí trajeron es menos enredos con otros medicamentos y opciones para quien no aguantaba los primeros.',
        'Lo sabemos bien por un ensayo del Reino Unido con 990 personas con epilepsia focal nueva. Ahí la lamotrigina siguió siendo la mejor primera opción. El levetiracetam no logró igualarla. Tuvieron reacciones adversas 33 % con lamotrigina, 44 % con levetiracetam y 45 % con zonisamida [4].',
        'En las epilepsias generalizadas, los mismos investigadores compararon levetiracetam y valproato. Ganó el valproato [5]. Pero hay un «pero» grande, del que hablaremos en la clase seis: en quien puede quedar en embarazo, esa victoria cambia de precio.',
        'Hay algo más que se olvida en la euforia de la primera semana sin crisis. Octavio maneja una buseta. Que las crisis hayan parado hace veinte días no significa que ya pueda volver al volante. Eso lo define su médico, con tiempo sin crisis y con las normas del momento. Tú puedes hacer la pregunta que nadie ha hecho: «¿ya habló de cuándo volver a manejar?».',
        'Entonces, ¿por qué se ve tanto levetiracetam? Porque es cómodo. Tiene pocas interacciones [3] y no obliga a pedir niveles a cada rato. La comodidad es una buena razón. No es la única que cuenta.',
      ],
    },
    {
      titulo: 'Levetiracetam: escucha a la familia',
      parrafos: [
        'Vuelve con Angélica. Lo que cuenta está en la ficha. Entre los adultos, 13 de cada cien tuvieron irritabilidad, rabia, ansiedad o tristeza, contra 6 de cada cien con placebo. Entre los niños fueron 38 contra 19 [6]. No es raro ni es «el carácter».',
        'Y casi nunca lo cuenta quien lo toma. Lo cuenta la esposa, la mamá, la profesora. Por eso conviene avisar desde el primer día, y a los dos: «si lo notas distinto, me llamas». Avisado, el cambio asusta menos.',
        'Hay una pregunta que cuesta y se hace: «¿Ha dicho que no quiere vivir?». Los antiepilépticos como grupo casi duplican el riesgo de pensamientos suicidas frente a placebo, aunque sigue siendo poco frecuente [6]. Preguntar no siembra la idea. Si la respuesta es sí, no se queda solo y se busca ayuda hoy.',
        '¿Y la vitamina B6? Seguro te la van a pedir, porque circula en redes. Dos ensayos la compararon con placebo, uno en adultos y otro en niños. En la medida principal no hubo diferencia [7,8]. Los niños mejoraron con vitamina y sin ella.',
        'A Angélica le dices que hizo bien en venir, que él no la suspenda y que van a llamar juntos al neurólogo. Se puede bajar la dosis o cambiar. Y si tiene el riñón lento, la dosis debía ser menor desde el principio, porque por ahí sale [6].',
      ],
    },
    {
      titulo: 'Lamotrigina: la que no admite afán',
      parrafos: [
        'El neurólogo decidió pasar a Octavio a lamotrigina, poco a poco. Él mira la caja y se queja: «¿Veinticinco miligramos? Eso no le hace ni a un gato». Aquí es donde te luces.',
        'La lamotrigina puede causar brotes graves, de los que desprenden la piel. En la ficha aparecen en 3 a 8 de cada mil niños, y en 0,8 a 3 de cada mil adultos [2]. El riesgo sube con tres cosas: empezar con mucho, subir rápido y tomarla con valproato. Las tres se pueden evitar.',
        'Por eso existe la escalera de seis u ocho semanas. No es desconfianza, es piel. Casi todos los casos graves salieron entre la segunda y la octava semana [2]. Ante el primer brote sin otra explicación clara se suspende y se consulta ese día, porque nadie puede adivinar cuál será leve [2].',
        'Un detalle que se escapa mucho: si dejó de tomarla varios días, no retoma donde iba. Cuando pasan más de cinco vidas medias, vuelve a empezar con la dosis inicial [2]. Así que ante un «se me acabó hace dos semanas», no entregues la caja de siempre sin llamar.',
        'Y mira bien el nombre. Lamotrigina se parece a lamivudina, y Lamictal se parece a Lamisil. La ficha dedica un aparte a los errores por nombres parecidos, porque ya han pasado [2]. Una persona con epilepsia que recibe un antifúngico se queda sin protección. Lee la caja en voz alta con quien la recibe. Suena a colegio y sirve.',
      ],
    },
    {
      titulo: 'Lo que le mueve el piso',
      parrafos: [
        'El valproato frena la salida de la lamotrigina. La vida media pasa de 26 a 70 horas [9]. En un estudio con 345 personas, el nivel subió más de una vez y media en las dos primeras semanas después de agregar valproato [10]. Por eso, con valproato, se empieza con la mitad: 25 miligramos un día sí y un día no.',
        'Los estrógenos hacen lo contrario: la sacan más rápido. Una mujer que empieza la píldora combinada puede perder cerca de un tercio de su nivel [11]. La ficha dice que quizá haya que doblar la dosis de mantenimiento, y bajarla hasta la mitad cuando deja la píldora [2].',
        'Piensa en la semana sin pastillas. El estrógeno se va, la lamotrigina sube, y esa semana ella se marea o ve doble. Si te cuenta que se siente mal «siempre los mismos días», ya tienes la pista. La progestina sola no hace eso [12]. Y cuando también hay valproato, un estudio no vio el efecto de la píldora [13].',
        'La pregunta, entonces, no es solo «¿qué toma?». Es «¿qué empezó o dejó en estas semanas?». Dejar una pastilla también es un cambio.',
      ],
    },
    {
      titulo: 'Los otros tres',
      parrafos: [
        'El **topiramato** quita el hambre y a veces las palabras. La gente dice «la tengo en la punta de la lengua». También puede dar cálculos, en cerca de 1,5 % de los adultos, así que se toma con agua. Y tiene una urgencia: dolor de ojo con visión borrosa, casi siempre en el primer mes. Puede ser un glaucoma agudo [14].',
        'La **lacosamida** es tranquila, salvo con el corazón. Puede hacer más lenta la conducción. Se pide electrocardiograma antes de empezar si la persona toma otros medicamentos que hagan lo mismo [15]. Desmayo o palpitaciones se consultan.',
        'El **cenobamato** es el recién llegado. En un ensayo con crisis focales rebeldes, más de la mitad de las personas con dosis medias y altas vio caer sus crisis al menos en 50 %. Con placebo lo logró una de cada cuatro [16]. Se sube muy lento por riesgo de DRESS, y puede restarle efecto a la píldora [17]. Antes de hablar de él en tu farmacia, confirma si tiene registro en Colombia.',
        '¿Y si el laboratorio cambia? Se revisaron 117 genéricos de estos medicamentos en Europa. Casi todos quedaron muy cerca del original [18]. Un genérico es buena opción. Lo que conviene es avisar que la tableta se verá distinta, para que nadie la tome doble o la deje por desconfianza.',
        'Dos meses después vuelve Octavio, ya con su esposa. Va por el último escalón y sin brotes. Ella señala la nevera nueva, en una foto. «La otra no aguantó», dice él, y por fin se ríen los dos.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'grafico', despuesDe: 1,
      titulo: 'Reacciones adversas en el ensayo británico',
      alt: 'Barras: 33 por ciento con lamotrigina, 44 con levetiracetam y 45 con zonisamida.',
      eje: 'Personas con al menos una reacción adversa, por ciento',
      barras: [
        { etiqueta: 'Lamotrigina', valor: 33, rotulo: '33 %', tono: 'bien' },
        { etiqueta: 'Levetiracetam', valor: 44, rotulo: '44 %', tono: 'alerta' },
        { etiqueta: 'Zonisamida', valor: 45, rotulo: '45 %', tono: 'alerta' },
      ],
      nota: 'Epilepsia focal recién diagnosticada, 990 personas. Todos sabían qué tomaban, y eso puede influir en lo que reportan.',
      fuente: 'Marson 2021 [4]',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Cómo empieza la lamotrigina según lo que ya toma',
      alt: 'Tabla con la dosis de las semanas 1 y 2, de las semanas 3 y 4 y de mantenimiento, en tres situaciones.',
      columnas: ['Ya toma', 'Semanas 1 y 2', 'Semanas 3 y 4', 'Mantenimiento usual al día'],
      filas: [
        ['Valproato', '25 mg un día sí y otro no', '25 mg cada día', '100 a 200 mg'],
        ['Ninguno que la mueva', '25 mg cada día', '50 mg cada día', '225 a 375 mg, en dos tomas'],
        ['Carbamazepina, fenitoína o fenobarbital, sin valproato', '50 mg cada día', '100 mg al día, en dos tomas', '300 a 500 mg, en dos tomas'],
      ],
      nota: 'Mayores de 12 años con epilepsia, según la ficha de Estados Unidos [2]. Es para verificar una fórmula, no para iniciarla.',
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: 'Brote en alguien que toma lamotrigina',
      alt: 'Árbol de dos preguntas: señales de gravedad y si hay otra causa clara, con lo que se hace en cada caso.',
      preguntas: [
        { pregunta: '¿Hay fiebre, llagas en la boca, ojos rojos, ampollas o piel que duele?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias ya, con la caja en la mano. No toma la siguiente dosis.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pasa a la siguiente.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿El brote tiene otra causa clarísima?', respuestas: [
          { cuando: 'No, o hay duda', hacer: 'Llama al médico hoy. La ficha pide suspender al primer brote.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Cuéntaselo igual al médico y revisen la piel en uno o dos días.', tono: 'alerta' },
        ] },
      ],
      nota: 'Si hay que suspender, el médico define cómo protegerlo de una crisis mientras tanto.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea',
      titulo: 'La lamotrigina es una báscula',
      texto: 'El valproato le pone peso y el estrógeno se lo quita. Cada vez que uno entra o sale, la dosis que servía deja de servir.',
    },
  ],

  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una mamá cuenta que su hijo de 9 años grita y pega desde que toma levetiracetam. ¿Qué le propones?',
      opciones: [
        { texto: 'Darle vitamina B6 y esperar un par de meses.', correcta: false, retro: 'En los ensayos no superó al placebo en la medida principal. Y dos meses así son muy largos.' },
        { texto: 'Llamar pronto al médico, sin suspenderlo.', correcta: true, retro: 'Es un efecto conocido y más común en niños. Hay opciones: bajar, subir más lento o cambiar.' },
        { texto: 'Dejar de darlo desde esta misma noche.', correcta: false, retro: 'Cortar de golpe puede traer crisis seguidas.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una joven dejó la lamotrigina hace tres semanas y quiere retomar sus 200 miligramos. ¿Qué haces?',
      opciones: [
        { texto: 'Se la entregas, porque esa dosis ya la toleraba.', correcta: false, retro: 'Ese permiso se vence. El riesgo de brote vuelve a contar desde cero.' },
        { texto: 'Llamas al médico, porque debe empezar otra vez con la dosis inicial.', correcta: true, retro: 'Pasaron más de cinco vidas medias. Y mientras sube, necesita un plan para no convulsionar.' },
        { texto: 'Le sugieres tomar 100 por unos días y luego volver a 200.', correcta: false, retro: 'Sigue siendo una subida muy rápida.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 2, titulo: 'Practica la pregunta difícil', texto: 'Un caso de depresión para ensayar cómo se pregunta por las ideas de muerte.', boton: 'Resolver el caso', ruta: '/casos-clinicos/depresion' },
    { titulo: 'Sigue con un caso de migraña', texto: 'Ahí también vas a encontrar topiramato y valproato, con otra indicación.', boton: 'Resolver el caso', ruta: '/casos-clinicos/migrana' },
  ],

  ejemploResuelto: {
    titulo: 'Verificar una fórmula de lamotrigina',
    enunciado: 'Llega una fórmula: lamotrigina de 50 miligramos cada día desde hoy. La persona tiene 28 años y toma valproato. Nunca ha usado lamotrigina. Es una situación inventada.',
    pasos: [
      { titulo: 'Preguntar qué más toma', accion: 'Valproato. Ese dato cambia toda la escalera.', porque: 'Frena la salida de la lamotrigina, y el nivel sube [10].' },
      { titulo: 'Buscar la fila', accion: 'Con valproato, las semanas 1 y 2 son de 25 miligramos un día sí y otro no.', porque: 'Es la dosis de inicio de la ficha [2].' },
      { titulo: 'Comparar', accion: '50 cada día es cuatro veces esa dosis.', porque: 'En dos días la ficha da 25 y la fórmula da 100.' },
      { titulo: 'Llamar', accion: '«Doctora, toma valproato y la fórmula dice 50 diarios. La ficha empieza con 25 en días alternos. ¿Cómo la dejamos?».', porque: 'Un dato, la fuente y una pregunta. Así se resuelve en un minuto.' },
      { titulo: 'Entregar con calendario', accion: 'Marcas en un almanaque los días que sí y explicas qué hacer si sale un brote.', porque: 'Un día sí y otro no se enreda fácil.' },
    ],
    conclusion: 'No cambiaste la fórmula. Hiciste que la revisara quien podía hacerlo, antes de la primera tableta.',
  },

  practica: {
    titulo: 'Mareada cada cuatro semanas', objetivo: [3, 4],
    enunciado: 'Dayana, de 25 años, toma lamotrigina y una píldora combinada de 21 días. Cada mes, en la semana sin pastillas, ve doble y se marea. Ahora quiere dejar la píldora. Además le formularon topiramato para la migraña. Es un personaje inventado.',
    preguntas: ['¿Por qué se marea justo esa semana?', '¿Qué puede pasar si deja la píldora?', '¿Qué le cuentas del topiramato?'],
    pistas: ['Piensa quién saca más rápido la lamotrigina.', 'El topiramato tiene una urgencia que empieza en el ojo.'],
    solucion: [
      '**La semana:** sin estrógeno, la lamotrigina sale más despacio y sube. Por eso el mareo y la visión doble [2].',
      '**Si la deja:** el nivel puede quedar alto. Quizá haya que bajar la dosis, hasta la mitad. Lo decide el médico, y conviene avisarle antes de dejarla.',
      '**Topiramato:** tomar agua, consultar ya si duele un ojo y hablar de anticoncepción, porque también tiene riesgos en el embarazo [14].',
    ],
  },

  caso: {
    titulo: 'El brote del jueves', objetivo: 2,
    contexto: 'Una mujer de 41 años empezó lamotrigina hace cuatro semanas. Hoy tiene manchas rojas en el pecho. No pican mucho. Le duelen los ojos y se siente como con gripa. Pregunta por una crema y un antialérgico. Es ficticio.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le vendes un antialérgico y le pides volver el lunes si el brote no mejora.', correcta: false, retro: 'De aquí al lunes hay cuatro días. En una reacción grave son demasiados.' },
      { texto: 'La envías hoy a urgencias con la caja y le explicas que no tome la siguiente dosis hasta que la vean.', correcta: true, retro: 'Brote, ojos y malestar en la cuarta semana son señal de alarma. Llamar para anunciar que va ayuda mucho.' },
      { texto: 'Le bajas la dosis a la mitad por unos días mientras consigue cita con el neurólogo.', correcta: false, retro: 'Media dosis no protege la piel, y tú no cambias dosis.' },
      { texto: 'Le aconsejas una crema con corticoide y cambiar de jabón, por si es una alergia de contacto.', correcta: false, retro: 'Los ojos y la «gripa» no los explica un jabón.' },
    ],
  },

  errores: [
    { error: 'Decir que un medicamento nuevo es mejor porque es nuevo.', correccion: 'La mayoría no es más eficaz [3]. Su ventaja suele estar en las interacciones y en cómo se tolera.' },
    { error: 'Atribuir el mal genio a la enfermedad o al matrimonio.', correccion: 'Si empezó con el levetiracetam, se avisa. A veces basta un ajuste.' },
    { error: 'Acelerar la lamotrigina porque «la dosis es muy bajita».', correccion: 'Esa lentitud protege la piel. Subir rápido es uno de los factores de riesgo de la ficha [2].' },
    { error: 'Revisar interacciones solo cuando entra un medicamento.', correccion: 'También cuando sale. Dejar la píldora o el valproato mueve la lamotrigina.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿A quién le preguntas por el genio de quien toma levetiracetam?', respuesta: 'A él y a quien vive con él. Muchas veces el cambio lo nota primero la familia.' },
    { objetivo: 2, pregunta: '¿Entre qué semanas salen casi todos los brotes graves con lamotrigina?', respuesta: 'Entre la segunda y la octava.' },
    { objetivo: 3, pregunta: 'Entra valproato: ¿sube o baja la lamotrigina? ¿Y si entra un estrógeno?', respuesta: 'Con valproato sube. Con estrógeno baja.' },
    { objetivo: 4, pregunta: '¿Qué síntoma con topiramato es una urgencia?', respuesta: 'Dolor de ojo con visión borrosa, sobre todo en el primer mes.' },
  ],

  resumen: [
    'Nuevo no quiere decir más fuerte. En epilepsia focal nueva, la lamotrigina sigue siendo una gran primera opción [4].',
    'Con levetiracetam se pregunta por el genio y por la tristeza, a él y a su familia.',
    'La lamotrigina sube lento. **Un brote sin causa clara se consulta el mismo día.**',
    'El valproato la sube y el estrógeno la baja. Cuenta lo que entra y lo que sale.',
  ],

  referencias: [
    SULEA, FLAMICTAL, LOSCHER, MARSON_FOC, MARSON_GEN, FKEPPRA, CHERAGHMAKANI, THANANOWAN, FDEPAKOTE,
    YAMAMOTO, HERZOG, REIMERS, WEGNER, FTOPAMAX, FVIMPAT, KRAUSS, FXCOPRI, ODI, MARCELLINO,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'levetiracetam irritabilidad', 'lamotrigina titulación', 'lamotrigina y valproato',
    'lamotrigina y anticonceptivos', 'brote por lamotrigina', 'topiramato efectos adversos', 'lacosamida electrocardiograma', 'genéricos de antiepilépticos',
  ],
};
