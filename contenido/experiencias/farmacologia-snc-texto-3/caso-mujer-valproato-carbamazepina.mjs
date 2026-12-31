/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): fichas técnicas de Tegretol, Depakote y
 *     Keppra en DailyMed; ficha de Depakine Crono en CIMA (España); criterios
 *     de anticoncepción de los CDC 2024 (Nguyen); Mengstu 2024.
 *   Solo resumen: Davis 2011, Battino 2024, Pack 2024 (guía de la AAN), Atalar
 *     2021, Kalyanasundaram 2026, Morales-Plaza 2017, Machado-Alba 2016;
 *     Johnson 2019 (figura).
 *
 * Puntos discutibles:
 *   - El plan del caso (entrar levetiracetam, sacar valproato y después la
 *     carbamazepina) es uno de varios posibles. Lo decide neurología. No se dan
 *     dosis, porque dependen de cada persona.
 *   - Retirar valproato puede traer crisis: en un estudio recayeron 10 de 18;
 *     en otro, las epilepsias focales rara vez empeoraron. La clase da los dos.
 *   - La ficha de la carbamazepina avisa que el implante puede fallar; los CDC
 *     lo ponen en categoría 2. La clase prefiere la T y lo explica.
 *   - Las reglas europeas de dispensación del valproato se citan como modelo.
 * Todas las personas son ficticias. Cuentas propias: 10 de 18 = 56 %.
 */
import {
  ATALAR, BATTINO, DAVIS, FDEPAKINE, FDEPAKOTE, FKEPPRA, FTEGRETOL, JOHNSON, KALYANA, MACHADO2016,
  MENGSTU, MORALES, NGUYEN, PACK,
} from './fuentes.mjs';

export default {
  titulo: 'Caso clínico: mujer en edad fértil con valproato y carbamazepina',
  estiloCitas: 'vancouver',
  duracion: 27,

  bienvenida: {
    texto: 'Hoy cierras la unidad con una persona y una bolsa. Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central y a un caso donde todo se junta: el epóxido, la píldora, el embarazo y el miedo a volver a convulsionar. No hay medicamentos nuevos. Hay que mirar los de siempre todos a la vez.',
  },
  objetivo: 'Vas a poder revisar un tratamiento con valproato y carbamazepina en una mujer que piensa en tener hijos, ordenar lo urgente, hacer una llamada útil y acompañar un cambio que toma meses.',
  gancho: {
    titulo: 'Algo para regularme',
    texto: 'Mariluz tiene 29 años y un puesto de arepas en Soatá. Entra un martes y pide «algo para regularme, que vivo manchando». Mientras busca la plata, se agarra del mostrador. «Ando viendo doble», dice, como quien habla del clima. En la bolsa trae valproato, carbamazepina y una píldora de dosis baja. Hace cuatro años no convulsiona. Y antes de irse suelta otra cosa: «El otro año queremos un bebé». Es un caso ficticio. ¿Cuántos problemas contaste?',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/esclerosis-mesial-temporal-resonancia.webp', ancho: 750, alto: 916,
      credito: { fuente: 'Mengstu A, Chakko MN, Salisbury B, et al. Cureus. 2024;16(1):e52380, figura 5', url: 'https://doi.org/10.7759/cureus.52380', licencia: 'CC BY 4.0', cambios: 'Se recortó el borde de la figura.' },
      alt: 'Cuatro resonancias de frente del cerebro. En las dos de la parte inferior, el lado señalado en amarillo se ve más pequeño que el verde.',
      pie: 'Una zona del lóbulo temporal, normal en A y B. Tres meses después, en C y D, la del lado izquierdo se encogió. La señala la flecha amarilla [1]. Es de otra persona, con otra historia. Mariluz tiene una cicatriz parecida, y por eso su epilepsia es focal. Ese dato va a pesar.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/implante-anticonceptivo-radiografia-y-ecografia.webp', ancho: 800, alto: 394,
      credito: { fuente: 'Johnson TZ, Annis T, Kennedy A, et al. Cureus. 2019;11(1):e3835, figura 1', url: 'https://doi.org/10.7759/cureus.3835', licencia: 'CC BY 3.0', cambios: '' },
      alt: 'Radiografía, resonancia y ecografía de un brazo con una varilla delgada señalada por flechas.',
      pie: 'Un implante anticonceptivo de 4 centímetros que quedó dentro del músculo, y no bajo la piel. Así puede entregar menos hormona [9]. Si una mujer ya no lo siente al tocarse el brazo, que consulte. Con un inductor encima, con más razón.',
    },
  ],

  activacion: [
    { pregunta: 'Clase cinco: con valproato y carbamazepina juntos, ¿qué sube sin que el examen lo muestre?', respuesta: 'El epóxido de la carbamazepina. Da mareo y visión doble con un nivel que parece normal.' },
    { pregunta: 'Clase seis: ¿cuáles son las dos mitades de la frase si alguien con valproato queda en embarazo?', respuesta: 'No lo suspendas, y te ven esta semana.' },
  ],

  objetivos: [
    'Encontrar y ordenar los problemas de una bolsa con dos antiepilépticos.',
    'Escribir una llamada corta y completa para neurología.',
    'Orientar sobre anticoncepción cuando hay un inductor.',
    'Acompañar el retiro del valproato y reconocer cuándo se detiene el plan.',
  ],

  conceptos: [
    { icono: 'Shuffle', termino: 'Cambio cruzado', definicion: 'Entrar un medicamento nuevo antes de sacar el viejo, para no dejar huecos.' },
    { icono: 'Pill', termino: 'Monoterapia', definicion: 'Un solo antiepiléptico. En quien quiere un embarazo, es la meta cuando se puede.' },
    { icono: 'CalendarClock', termino: 'Consulta preconcepcional', definicion: 'La cita que se hace antes de buscar el bebé, no con la prueba en la mano.' },
    { icono: 'Droplets', termino: 'Manchado', definicion: 'Sangrado entre reglas. Con la píldora y un inductor, avisa que la hormona no alcanza.' },
  ],

  mapa: {
    centro: 'Mariluz',
    ramas: [
      { titulo: 'Lo que cuenta', icono: 'Users', nodos: ['Mancha', 'Ve doble', 'Quiere un bebé'] },
      { titulo: 'Lo que hay detrás', icono: 'Search', nodos: ['Píldora corta', 'Epóxido', 'Valproato'] },
      { titulo: 'Lo que se hace', icono: 'ClipboardCheck', nodos: ['Prueba de embarazo', 'Llamar', 'Cambiar de método'] },
      { titulo: 'Lo que se cuida', icono: 'ShieldCheck', nodos: ['Que no convulsione', 'Que no se corte nada'] },
    ],
  },

  secciones: [
    {
      titulo: 'Tres problemas en una bolsa',
      parrafos: [
        'La pareja de medicamentos no es rara. En Colombia, valproato con carbamazepina era la combinación de antiepilépticos más usada en un estudio de casi catorce mil personas [2]. Las vas a ver juntas muchas veces, y casi siempre nadie las ha mirado como pareja.',
        'Primero, el manchado. La carbamazepina acelera la salida de las hormonas. En el estudio que ya conoces, con una píldora de dosis baja como la de ella, ocho de diez mujeres mancharon y cinco de diez ovularon [3]. Mariluz no necesita que la regulen. Necesita saber que quizá no está protegida.',
        'Segundo, la visión doble. El valproato frena la enzima que limpia el epóxido. Con los dos juntos sube cerca de un 45 %, mientras la carbamazepina total baja un poco [4]. Su último nivel fue de 7. «Me dijeron que estaba perfecto», cuenta. El papel no mentía. Solo que nadie le preguntó por el epóxido.',
        'Tercero, el más serio y el que ella no mencionó como problema: valproato, sin una anticoncepción que sirva, y ganas de un bebé. Los tres se cruzan. Si arreglas solo el manchado con otra píldora, tapas la única alarma que estaba sonando.',
      ],
    },
    {
      titulo: 'Qué va primero',
      parrafos: [
        'Le ofreces la silla y bajas la voz. «¿Cuándo fue su última regla?». Hace cinco semanas, cree. Con tanto manchado, no sabe. Entonces lo primero está claro: una prueba de embarazo hoy. Todo lo demás depende de ese resultado.',
        'Sale negativa. Ella se ríe de los nervios. Le explicas que una prueba en orina muy temprana puede fallar, y que el médico quizá pida una en sangre. Mientras tanto, condón en todas las relaciones, además de la píldora. No la deja: algo aporta, y dejarla sin plan sería peor.',
        'Después le dices lo del valproato. Te sientas a su lado y lo dices sin prisa, sin bajar la mirada. De cada cien bebés expuestos, unos diez nacen con una malformación mayor [5]. Se queda callada. «¿Y por qué nadie me había dicho?». No culpes a nadie. «Se lo digo yo hoy, y hoy llamamos».',
        'Y enseguida, la otra mitad: que no suspenda nada esta noche. Lleva cuatro años sin crisis, y eso vale mucho. Un corte brusco puede traer un estado epiléptico [4]. Le pides que te lo repita con sus palabras. Lo repite bien.',
      ],
    },
    {
      titulo: 'Una llamada que sirve',
      parrafos: [
        'Un neurólogo con la sala llena te puede dar un minuto. Si empiezas por «mire, doctor, aquí hay una paciente que…», ya se fue la mitad. Prepara cuatro renglones antes de marcar: quién es, qué encontraste, qué te preocupa y qué pides.',
        'Suena así. «Mariluz, 29 años, epilepsia focal, cuatro años sin crisis, con valproato y carbamazepina. Mancha con una píldora de 20 microgramos y ve doble. Prueba negativa hoy. Quiere un embarazo el próximo año. ¿La puede ver esta semana? No le hemos cambiado nada».',
        'La última frase tranquiliza. La del centro abre la puerta, porque cambia la pregunta. Ya no es «¿cómo está el nivel?». Es «¿este es el tratamiento con el que queremos que empiece un embarazo?».',
        'La guía de neurología dice que esa conversación debe tenerse lo antes posible, y mucho antes de la concepción. Pide evitar el valproato si se puede, y considerar lamotrigina, levetiracetam u oxcarbazepina según el caso [6]. El doctor le abre un espacio el jueves.',
      ],
    },
    {
      titulo: 'Un método que no pase por el hígado',
      parrafos: [
        'Antes de tocar los antiepilépticos hay que cerrar la otra puerta. El cambio va a tomar meses, y en esos meses no puede haber sorpresas.',
        'Mariluz pregunta por el implante, porque a su hermana le fue bien. Es una buena pregunta. La ficha de la carbamazepina lo nombra entre los que pueden fallar [7]. Los criterios de los CDC lo dejan en un punto intermedio, y ponen sin restricción la T de cobre, la T con levonorgestrel y la inyección trimestral [8]. Si hay dónde ponerle una T, es más tranquilo.',
        'Hay un truco que circula y conviene atajar: tomar dos píldoras. No. Y otro: cambiarla por la de solo progestina. Tampoco, porque también queda corta [8].',
        'Ella escoge la T de cobre. Le da miedo que duela y se lo dices sin adornos: molesta, y pasa. La cita queda para la otra semana. Hasta ese día, píldora y condón. Se lo anotas en la misma hoja del neurólogo, para que los dos médicos sepan lo que hace el otro.',
      ],
    },
    {
      titulo: 'Entrar uno, sacar otro',
      parrafos: [
        'El jueves, neurología decide. Como la epilepsia de Mariluz es focal, hay buenas noticias: en un estudio con mujeres que dejaron el valproato, las epilepsias focales rara vez empeoraron [10]. En las generalizadas es más difícil. En otro grupo, con mayoría de generalizadas, 10 de 18 recayeron en el año [11]. Se lo cuentan con esas palabras. Ella decide que sí.',
        'El plan es un cambio cruzado. Entra levetiracetam y se deja subir. Cuando ya protege, el valproato baja por escalones. La carbamazepina se queda quieta mientras tanto. Un cambio a la vez, porque si algo sale mal hay que saber quién fue.',
        'Tú haces el calendario, en una hoja grande, con colores. Le explicas qué puede sentir. Al salir el valproato, el epóxido baja y la visión doble debería irse. Al entrar el levetiracetam, puede ponerse irritable. Le pides permiso para contárselo también a su esposo.',
        'Y acuerdan tres motivos para frenar y llamar: una crisis, un brote o una tristeza que no se va. No maneja la moto mientras dure el cambio, hasta que neurología diga. Eso le duele más que la T. La entiendes, y no lo negocias.',
      ],
    },
    {
      titulo: 'Lo que pasó después',
      parrafos: [
        'En la semana seis tuvo una crisis corta, de las que la dejan mirando al vacío. Lloró. «Mejor volvamos a lo de antes». La escuchas y llamas. Faltaba un escalón del levetiracetam, y dos noches se le había pasado la toma. En un estudio colombiano, la constancia se asoció con muchos menos fracasos [12]. Una alarma en el celular y un ajuste. No se devolvió.',
        'A los siete meses salió del valproato. Ya no ve doble. Después neurología empezó a retirar la carbamazepina, para dejarla con un solo medicamento. Ella ya toma ácido fólico. La T sigue ahí hasta que el plan termine, porque el anticonceptivo es lo último que se quita. No lo primero [13].',
        'Y ya saben lo que viene. En el embarazo el levetiracetam puede bajar en la sangre, más en los últimos meses [14]. Le tomaron un nivel ahora, que está bien, para tener con qué comparar. El mejor nivel es el de un buen día. ¿Te acuerdas?',
        'Pasó un año y medio desde aquel martes. Mariluz vuelve con las manos oliendo a maíz. No trae bolsa. Trae una arepa envuelta y una hoja de laboratorio. «Esta vez sí estaba planeado», dice. Y esta vez la frase que le dices es otra: felicitaciones. Luego, claro, le preguntas a qué hora tomó la de la mañana.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Lo que ella dice y lo que tú oyes',
      alt: 'Tabla con tres frases de Mariluz, lo que puede haber detrás y qué tan pronto se atiende.',
      columnas: ['Ella dice', 'Tú piensas', 'Cuándo'],
      filas: [
        ['«Vivo manchando»', 'La carbamazepina deja corta la píldora', 'Hoy: prueba de embarazo y condón'],
        ['«Ando viendo doble»', 'Epóxido alto por el valproato', 'Hoy: contarlo en la llamada'],
        ['«Queremos un bebé»', 'Valproato en quien planea embarazo', 'Esta semana: neurología'],
        ['Nada, pero lo ves tú', 'Miedo a convulsionar otra vez', 'Todo el tiempo'],
      ],
    },
    {
      tipo: 'flujo', despuesDe: 2,
      titulo: 'La prueba de embarazo manda',
      alt: 'Árbol: prueba positiva, prueba negativa con dudas y prueba negativa clara, con lo que se hace en cada caso.',
      preguntas: [
        { pregunta: '¿La prueba de hoy es positiva?', respuestas: [
          { cuando: 'Sí', hacer: 'No suspende nada. Llamas ya, y la ve el especialista cuanto antes.', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Pudo haberse hecho muy pronto?', respuestas: [
          { cuando: 'Sí', hacer: 'Condón desde hoy y prueba en sangre, o repetirla según diga el médico.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Tiene un método que funcione con carbamazepina?', respuestas: [
          { cuando: 'No', hacer: 'Remisión para una T u otro método, con condón mientras tanto.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Se confirma, y se pasa a planear el cambio de tratamiento.', tono: 'bien' },
        ] },
      ],
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5,
      titulo: 'El camino de Mariluz',
      alt: 'Cinco momentos: el primer día, la primera semana, los meses del cambio, la salida de la carbamazepina y la búsqueda del embarazo.',
      hitos: [
        { cuando: 'Día 1', titulo: 'Prueba y llamada', texto: 'Condón, nada se suspende, cita para el jueves.', tono: 'alto' },
        { cuando: 'Semanas 1 y 2', titulo: 'Cerrar la puerta', texto: 'T de cobre. Entra el levetiracetam.', tono: 'alerta' },
        { cuando: 'Meses 2 a 7', titulo: 'Sale el valproato', texto: 'Un escalón a la vez, con calendario y alarma.', tono: 'alerta' },
        { cuando: 'Meses 8 a 14', titulo: 'Sale la carbamazepina', texto: 'Se revisa lo que se ajustó con el inductor encima.', tono: 'normal' },
        { cuando: 'Después', titulo: 'Un solo medicamento', texto: 'Nivel de referencia, ácido fólico y, por último, la T.', tono: 'bien' },
      ],
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'idea',
      titulo: 'El anticonceptivo se quita de último',
      texto: 'Primero se llega al tratamiento con el que se quiere empezar el embarazo. Después se comprueba que protege. Y solo entonces se busca el bebé.',
    },
  ],

  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Por qué no basta con venderle a Mariluz algo para el manchado?',
      opciones: [
        { texto: 'Porque el manchado es la señal de que la píldora puede estar fallando.', correcta: true, retro: 'Si la callas, ella sigue sin protección y con valproato.' },
        { texto: 'Porque el manchado siempre quiere decir que hay un embarazo.', correcta: false, retro: 'No siempre. Pero obliga a descartarlo.' },
        { texto: 'Porque el valproato hace sangrar y hay que suspenderlo ya.', correcta: false, retro: 'Puede bajar las plaquetas, sí. Aquí hay una explicación más probable, y suspenderlo de golpe es peligroso.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'En el cambio, ¿por qué se deja quieta la carbamazepina mientras sale el valproato?',
      opciones: [
        { texto: 'Porque es la que menos riesgo tiene para un bebé.', correcta: false, retro: 'Tiene menos que el valproato, pero más que el levetiracetam.' },
        { texto: 'Porque, si algo sale mal, se sabe cuál cambio lo causó.', correcta: true, retro: 'Un cambio a la vez. Además, así siempre queda algo protegiéndola.' },
        { texto: 'Porque ayuda a que la píldora vuelva a funcionar.', correcta: false, retro: 'Al contrario. Mientras esté, la píldora queda corta.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 3, titulo: 'Entrena la entrevista', texto: 'Preguntas para afinar cómo se pregunta y cómo se remite.', boton: 'Presentar el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
    { titulo: 'Resuelve el caso de epilepsia', texto: 'Otra persona y otra bolsa. Prueba lo que aprendiste en la unidad.', boton: 'Resolver el caso', ruta: '/casos-clinicos/epilepsia' },
  ],

  ejemploResuelto: {
    titulo: 'La hoja que se lleva Mariluz',
    enunciado: 'Antes de que se vaya, escribes una hoja que sirva para los dos médicos y para ella. Así la armas. La persona es inventada.',
    pasos: [
      { titulo: 'Lo que toma', accion: 'Valproato, carbamazepina y píldora, con dosis y horas, copiadas de las cajas.', porque: 'La memoria falla justo en la consulta.' },
      { titulo: 'Lo que siente', accion: 'Visión doble desde hace dos meses. Manchado. Cuatro años sin crisis.', porque: 'Son los tres datos que orientan la decisión.' },
      { titulo: 'Lo que se hizo', accion: 'Prueba de embarazo negativa, con fecha. Condón desde hoy.', porque: 'Evita repetir, y muestra que el riesgo sigue abierto.' },
      { titulo: 'Lo que ella quiere', accion: '«Quiere un embarazo el próximo año». Con esas palabras.', porque: 'Sin esa frase, el tratamiento actual parece un éxito.' },
      { titulo: 'Lo que no debe pasar', accion: 'En letra grande: «No suspender nada sin hablar con neurología».', porque: 'La va a leer su mamá, su esposo y quien la atienda en urgencias.' },
    ],
    conclusion: 'Media página. Con eso, tres profesionales que no se conocen trabajan como si estuvieran en el mismo cuarto.',
  },

  practica: {
    titulo: 'Si la historia fuera otra', objetivo: [2, 3, 4],
    enunciado: 'Cambia una cosa. Mariluz tiene una epilepsia generalizada, con mioclonías, y ya fracasó con levetiracetam y con lamotrigina. Solo el valproato la controla. No quiere hijos por ahora. Sigue tomando carbamazepina, que le agregaron hace un año. Es ficticio.',
    preguntas: ['¿Qué te preocupa de la carbamazepina aquí?', '¿El valproato queda prohibido?', '¿Qué no puede faltar si lo sigue tomando?'],
    pistas: ['Vuelve a la clase dos y a las tazas de Yurley.', 'Las guías dicen «si es posible». A veces no lo es.'],
    solucion: [
      '**Carbamazepina:** puede empeorar una epilepsia con mioclonías y además le quita efecto a la anticoncepción hormonal. Se pregunta a neurología si todavía hace falta.',
      '**Valproato:** no queda prohibido. Si otros fallaron, puede ser el que toca, a la menor dosis que sirva y con una decisión compartida [6].',
      '**No puede faltar:** un método eficaz sin interrupciones, una revisión al menos cada año y saber a quién llamar si cambia de planes o tiene un retraso [13].',
    ],
  },

  caso: {
    titulo: 'La prueba del sábado', objetivo: 4,
    contexto: 'Imagina otro final. Es el tercer mes del cambio. Mariluz ya toma levetiracetam y le queda la mitad del valproato. No alcanzó a ponerse la T. El sábado te escribe: «Me salió positiva. Ya no me tomé la de anoche». El neurólogo atiende el lunes. Es ficticio.',
    pregunta: '¿Qué le contestas?',
    opciones: [
      { texto: 'Que hizo bien, porque el valproato es lo más peligroso para el bebé, y que espere al lunes.', correcta: false, retro: 'Una convulsión fuerte este fin de semana también es un peligro para los dos.' },
      { texto: 'Que se tranquilice, porque con media dosis de valproato ya no hay ningún riesgo.', correcta: false, retro: 'Menos dosis es menos riesgo. No es cero.' },
      { texto: 'Que no suspenda nada más, la llamas ya y buscas hoy a neurología o a urgencias para decidir qué sigue.', correcta: true, retro: 'La decisión no puede esperar al lunes ni la puede tomar ella sola. Tampoco tú. Le consigues con quién.' },
      { texto: 'Que tome doble dosis de levetiracetam y suspenda todo el valproato desde hoy.', correcta: false, retro: 'Eso es cambiarle el tratamiento por mensaje. No te corresponde.' },
    ],
  },

  errores: [
    { error: 'Celebrar los cuatro años sin crisis y no mirar nada más.', correccion: 'Estar sin crisis es la mitad de la meta. La otra es que el tratamiento le sirva para la vida que quiere.' },
    { error: 'Preguntar «¿está planificando?» y conformarse con un sí.', correccion: 'Pregunta con qué. Con carbamazepina, la píldora no cuenta como protegida.' },
    { error: 'Cambiar dos antiepilépticos al tiempo para acabar rápido.', correccion: 'Si hay una crisis, nadie sabrá por qué. Va uno a la vez.' },
    { error: 'Ver la crisis de la semana seis como un fracaso.', correccion: 'Se revisan las tomas y la dosis antes de devolverse. Puede ser un tropiezo.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Qué fue lo primero que se hizo con Mariluz y por qué?', respuesta: 'Una prueba de embarazo, porque el resultado cambia todo lo que sigue.' },
    { objetivo: 2, pregunta: '¿Qué cuatro cosas van en la llamada?', respuesta: 'Quién es, qué encontraste, qué te preocupa y qué pides.' },
    { objetivo: 3, pregunta: 'Con carbamazepina, ¿qué métodos se usan sin restricción según los CDC?', respuesta: 'La T de cobre, la T con levonorgestrel y la inyección trimestral.' },
    { objetivo: 4, pregunta: '¿Qué tres cosas hacen frenar el plan y llamar?', respuesta: 'Una crisis, un brote o una tristeza que no se va.' },
  ],

  resumen: [
    'Una frase suelta en el mostrador puede traer tres problemas. Óyela completa.',
    'Con un inductor, el manchado es una alarma. No se tapa.',
    'Valproato y ganas de un bebé: **se conversa antes y se planea por meses**.',
    'Un cambio a la vez, con calendario, y sin cortar nada de golpe.',
    'El anticonceptivo es lo último que se quita.',
  ],

  referencias: [
    MENGSTU, MORALES, DAVIS, FDEPAKOTE, BATTINO, PACK, FTEGRETOL, NGUYEN, JOHNSON, ATALAR, KALYANA,
    MACHADO2016, FDEPAKINE, FKEPPRA,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'caso clínico de epilepsia', 'valproato y carbamazepina juntos', 'epilepsia y embarazo planeado',
    'anticoncepción en epilepsia', 'retiro del valproato', 'consulta preconcepcional epilepsia', 'visión doble con carbamazepina', 'dispositivo intrauterino y carbamazepina',
  ],
};
