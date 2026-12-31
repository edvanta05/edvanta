/**
 * Fuentes abiertas el 27-dic-2026.
 *
 * Texto en PubMed Central: Cao 2026 (toxicidad por bupivacaína epidural en una mujer de 95 años,
 * con sus figuras), Cho 2025 (uso de dantroleno en Mayo Clinic entre 2010 y 2024, con la
 * prevalencia estimada de hipertermia maligna) y Gong 2021 (92 casos de hipertermia maligna en
 * China sin dantroleno disponible). Fichas técnicas en CIMA: Sevoflurano Baxter y Bupivacaína
 * Physan.
 *
 * NO se abrieron las recomendaciones de la ASRA ni los protocolos de la MHAUS: la clase no da
 * dosis de emulsión lipídica ni de dantroleno, solo la secuencia de actuación.
 *
 * Los personajes del caso son inventados; los datos citados provienen de los artículos.
 */
export default {
  titulo: 'Caso clínico: toxicidad sistémica por anestésicos locales e hipertermia maligna',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Esta es la última clase de la unidad. Hoy no hay tema nuevo: hay dos urgencias que comparten algo importante. Las dos son raras, las dos aparecen en un quirófano o en un consultorio, y en las dos el desenlace depende de que alguien las reconozca en los primeros minutos y de que el tratamiento esté disponible. Ese alguien puede ser el farmacéutico.' },
  objetivo: 'El objetivo de esta clase es que distingas estas dos urgencias, actúes en los primeros minutos y prepares el servicio para que no falte el tratamiento.',
  gancho: {
    titulo: 'Dos llamadas en la misma semana',
    texto: 'El lunes llaman de cirugía: un paciente operándose con sevoflurano, el dióxido de carbono subiendo sin explicación y el anestesiólogo preguntando dónde está el dantroleno. El jueves llama una clínica de día: a una señora mayor con infusión epidural de bupivacaína le empezó un temblor, está confusa y la presión bajó. Dos urgencias distintas, dos antídotos distintos y, en las dos, la misma pregunta: ¿cuánto tenemos y dónde está?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/rigidez-muscular-antes-y-despues-de-emulsion.webp', ancho: 600, alto: 510,
      alt: 'Dos fotografías de las piernas de una paciente en una camilla: en la primera están extendidas y rígidas, y en la segunda aparecen relajadas y flexionadas.',
      pie: 'Las piernas de una mujer de 95 años con toxicidad por bupivacaína epidural. Arriba, la rigidez durante el episodio. Abajo, después del tratamiento con emulsión lipídica. La mejoría de los síntomas neurológicos fue rápida.',
      credito: { fuente: 'Cao TAT, Nguyen TT. Case Rep Anesthesiol. 2026;2026:2604746, figura 3', url: 'https://doi.org/10.1155/cria/2604746', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/tendencia-de-lactato-y-funcion-cardiaca.webp', ancho: 600, alto: 481,
      alt: 'Gráfico de cuatro días con tres líneas: una hormona del corazón que sube, el lactato que baja tras una flecha marcada y la fracción de eyección que se recupera.',
      pie: 'La misma paciente, día a día. La flecha marca cuándo se puso la emulsión lipídica. El lactato, en rojo, baja después. La fracción de eyección, en verde, cae y luego se recupera. Es un solo caso: muestra el curso, no la eficacia general del tratamiento.',
      credito: { fuente: 'Cao TAT, Nguyen TT. Case Rep Anesthesiol. 2026;2026:2604746, figura 4', url: 'https://doi.org/10.1155/cria/2604746', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Las dos urgencias son raras. ¿Por qué hay que prepararse para algo que casi nunca pasa?', respuesta: 'Porque cuando pasa, el tiempo se mide en minutos y no hay margen para salir a buscar el medicamento. La preparación es el tratamiento.' },
    { pregunta: '¿Qué tienen en común un anestésico inhalado y uno local en estas urgencias?', respuesta: 'Nada en su mecanismo. Coinciden en que el aviso temprano es sutil y en que el desenlace depende de reconocerlo.' },
  ],
  objetivos: [
    'Diferenciar una hipertermia maligna de una toxicidad por anestésicos locales.',
    'Ordenar los primeros minutos de cada una.',
    'Calcular y verificar la disponibilidad de los dos tratamientos en un servicio.',
    'Explicar el seguimiento y lo que queda por hacer después de la urgencia.',
  ],
  conceptos: [
    { icono: 'Thermometer', termino: 'Hipertermia maligna', definicion: 'Reacción hipermetabólica del músculo desencadenada por anestésicos inhalados o succinilcolina en personas susceptibles [1].' },
    { icono: 'Syringe', termino: 'Dantroleno', definicion: 'Su tratamiento específico. Frena la liberación de calcio dentro de la célula muscular [1].' },
    { icono: 'AlertTriangle', termino: 'Toxicidad sistémica por anestésicos locales', definicion: 'Efectos en cerebro y corazón cuando el anestésico alcanza concentraciones altas en sangre [2].' },
    { icono: 'Droplet', termino: 'Emulsión lipídica', definicion: 'Tratamiento de esa toxicidad: retira el anestésico de los tejidos [3].' },
  ],
  mapa: {
    centro: 'Dos urgencias, dos antídotos',
    ramas: [
      { titulo: 'Hipertermia maligna', icono: 'Thermometer', nodos: ['Inhalados o succinilcolina', 'Sube el CO2', 'Dantroleno'] },
      { titulo: 'Toxicidad por local', icono: 'AlertTriangle', nodos: ['Bloqueo o infiltración', 'Zumbido y lengua dormida', 'Emulsión lipídica'] },
      { titulo: 'Lo común', icono: 'Clock', nodos: ['Aviso sutil', 'Minutos, no horas', 'Reanimación larga'] },
      { titulo: 'Lo del farmacéutico', icono: 'ClipboardCheck', nodos: ['Existencias', 'Ubicación', 'Fechas de vencimiento', 'Simulacros'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lunes: el CO2 que sube',
      parrafos: [
        'Empecemos por la llamada de cirugía. Un hombre de 34 años, apendicectomía, anestesia con sevoflurano. A los 50 minutos el dióxido de carbono espirado empieza a subir y no baja al ajustar la ventilación. El pulso se acelera. Todavía no hay fiebre.',
        'Ese orden importa: **el dióxido de carbono sube primero**. La ficha del sevoflurano describe el cuadro como hipercapnia con rigidez muscular, taquicardia, respiración rápida, cianosis, arritmias y presión inestable [1].',
        'Lo que sigue está en la misma ficha: **suspender el agente desencadenante, administrar dantroleno por vena y dar soporte**, con vigilancia posterior del riñón, porque puede aparecer falla renal [1].',
        'Y aquí entra la parte menos glamorosa: **¿hay dantroleno y cuántos frascos?** Esa es la pregunta que llega al servicio farmacéutico, y hay que poder responderla en segundos, no en diez minutos.',
        'Lo que ocurre cuando no lo hay está documentado. Una revisión reunió 92 casos publicados en China entre 1985 y 2020, la mayoría sin dantroleno disponible. En el periodo más antiguo murió más de la mitad de las personas, y entre 2011 y 2019 la mortalidad bajó, aunque seguía siendo alta [4]. En ese mismo trabajo, los casos que murieron tuvieron temperaturas y dióxido de carbono más altos y un pH más bajo [4].',
      ],
    },
    {
      titulo: 'Qué tan raro es, y por qué eso complica todo',
      parrafos: [
        'Conviene tener una idea del orden de magnitud, porque explica el problema de fondo.',
        'En una revisión de catorce años en una institución de Estados Unidos, se estimó una prevalencia de hipertermia maligna de aproximadamente **1 caso por cada 98.000 anestesias generales** [5]. De 118 personas que recibieron dantroleno en ese periodo, la mayoría lo recibió por boca para espasticidad crónica, no por una urgencia [5].',
        'Esa rareza tiene tres consecuencias. La primera: casi nadie ha visto un caso, así que el diagnóstico se retrasa. La segunda: el medicamento se vence sin usarse, y renovarlo cuesta. La tercera: cuando por fin ocurre, el equipo improvisa.',
        'Por eso la preparación no se juega en el momento: se juega antes. Un servicio preparado sabe cuántos frascos tiene, dónde están, cuándo vencen y quién los reconstituye, porque el dantroleno clásico exige disolverlo frasco por frasco y eso toma tiempo y manos.',
        'La misma lógica vale para la emulsión lipídica. En una encuesta a 369 odontólogos, el 45 por ciento no sabía si su institución tenía emulsión lipídica y el 41 por ciento dijo que no la tenía [3].',
      ],
    },
    {
      titulo: 'Jueves: la señora de la epidural',
      parrafos: [
        'La segunda llamada es distinta. Una mujer de 95 años, operada de una obstrucción intestinal, con analgesia epidural continua de bupivacaína. Después de varias horas aparecen temblor, rigidez, confusión y caída de la presión.',
        'Este es un caso real publicado [2]. Lo primero que hizo el equipo fue descartar otras causas: un ataque cerebral, una embolia pulmonar, un choque. La tomografía de cerebro no mostró nada agudo [2].',
        'El caso dejó además un registro útil de cómo evoluciona esto. El gráfico de esta clase muestra sus cuatro días: una hormona del corazón que sube, el lactato que baja después del tratamiento y la fuerza del corazón que primero cae y luego se recupera [2]. Es un solo paciente, pero deja ver que el daño cardíaco no se resuelve en una hora.',
        'Lo segundo fue reconocer el patrón. Toxicidad por anestésico local en una persona muy mayor, con **infusión prolongada** y con los cambios propios de la edad en hígado, riñón y proteínas de la sangre [2]. La dosis estaba dentro de lo recomendado. Aun así ocurrió.',
        'El tratamiento fue emulsión lipídica, y la mejoría neurológica fue rápida [2]. La imagen de esta clase es justamente eso: sus piernas rígidas durante el episodio y relajadas después.',
        'La ficha de la bupivacaína ya advierte de este escenario: pide dosis más bajas en personas de edad avanzada o debilitadas, porque la probabilidad de toxicidad es mayor [6]. Y recuerda que los síntomas pueden tardar: si el anestésico se absorbió en vez de inyectarse en un vaso, el pico llega a los 20 o 30 minutos [6].',
      ],
    },
    {
      titulo: 'Separarlas en treinta segundos',
      parrafos: [
        'Si llega el aviso por teléfono y hay que orientar rápido, tres preguntas bastan para distinguirlas.',
        '**¿Qué recibió?** Si fue un anestésico inhalado o succinilcolina, piensa en hipertermia maligna. Si fue un bloqueo, una infiltración o una infusión de anestésico local, piensa en toxicidad sistémica.',
        '**¿Qué está subiendo?** En la hipertermia maligna sube el dióxido de carbono espirado, luego el pulso y después la temperatura [1]. En la toxicidad por anestésicos locales el cuerpo no se calienta: aparecen zumbido, lengua dormida, visión alterada y convulsiones, y después lo cardíaco [6].',
        '**¿Hay rigidez muscular generalizada y fiebre?** Es de la hipertermia maligna. La rigidez de la toxicidad por anestésicos locales, como la del caso de la imagen, no viene acompañada de ese estado hipermetabólico.',
        'Hay una cuarta pregunta que no sirve para distinguirlas pero cambia el manejo: **¿cuánto lleva expuesta la persona?** Una infusión de horas o una crema puesta en mucha superficie producen cuadros tardíos, no inmediatos [2].',
        'Las dos comparten una regla: **se suspende lo que se está administrando** y se pide ayuda sin esperar a tener el diagnóstico. Y en las dos, la reanimación puede ser más larga de lo habitual.',
      ],
    },
    {
      titulo: 'Lo que el servicio farmacéutico deja listo',
      parrafos: [
        'Terminemos con lo que convierte esta clase en trabajo concreto. Son cinco cosas.',
        'Y conviene decir algo antes de la lista: nada de esto es un lujo de hospital grande. Un consultorio que infiltra anestésico local todos los días corre el riesgo todos los días.',
        '**Un inventario que alguien revisa.** Cuántos frascos de dantroleno, cuántas bolsas de emulsión lipídica, dónde están y cuándo vencen. Con fecha de la última revisión y un responsable.',
        '**Un kit armado.** Como el de la imagen de la clase anterior: jeringas, filtro, agujas y la bolsa, juntos. En urgencias nadie debe buscar piezas sueltas.',
        '**Instrucciones a la vista.** La secuencia de actuación pegada donde está el medicamento, no en una carpeta.',
        '**Un cálculo hecho de antemano.** Las dosis de los dos tratamientos se calculan por peso. Tener la tabla lista ahorra minutos.',
        '**Un simulacro al año.** Es la única manera de saber si el kit está donde se cree y si el equipo sabe usarlo. En la encuesta a odontólogos, casi la mitad no sabía si su institución tenía el tratamiento [3].',
        'Hay algo más que agradecen los equipos: dejar escrito **a quién se llama**. El número del anestesiólogo de turno, el de la central de mezclas y el del centro de toxicología. En una urgencia nadie recuerda dónde estaba esa lista si no está pegada junto al medicamento.',
        'Volvamos a las dos llamadas. El lunes pudiste decir cuántos frascos había y en qué piso, y eso ahorró minutos. El jueves recordaste que en una persona de 95 años la dosis correcta también puede intoxicar, y la clínica no perdió tiempo buscando un ataque cerebral. Ninguna de las dos cosas aparece en un examen. Las dos cambian desenlaces.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Cómo distinguirlas',
      alt: 'La hipertermia maligna la desencadenan inhalados o succinilcolina y sube el dióxido de carbono; la toxicidad por anestésicos locales empieza con síntomas neurológicos.',
      columnas: ['Qué se compara', 'Hipertermia maligna', 'Toxicidad por anestésicos locales'],
      filas: [
        ['Qué la desencadena', 'Anestésicos inhalados o succinilcolina [1]', 'Bloqueo, infiltración o infusión [6]'],
        ['Primer signo', '**Dióxido de carbono espirado que sube** [1]', '**Zumbido, lengua dormida, visión alterada** [6]'],
        ['Después', 'Taquicardia, rigidez, fiebre alta [1]', 'Convulsión y luego efectos cardíacos [6]'],
        ['Tratamiento específico', '**Dantroleno** por vena [1]', '**Emulsión lipídica** [3]'],
        ['Qué más se hace', 'Suspender el agente, enfriar, vigilar el riñón [1]', 'Suspender, soporte vital, reanimación prolongada [2]'],
      ],
      fuente: 'fichas técnicas del sevoflurano [1] y la bupivacaína [6], con los casos publicados [2,3].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'La pregunta que llega al servicio farmacéutico',
      texto: '«¿Hay dantroleno?» y «¿hay emulsión lipídica?» deben tener respuesta inmediata, con cantidad, ubicación y fecha de vencimiento. Si hay que averiguarlo en el momento, el servicio no está preparado.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'Los primeros minutos',
      alt: 'Se suspende lo que se administra, se pide ayuda, se da soporte, se administra el antídoto y se vigila después.',
      hitos: [
        { cuando: 'Minuto 0', titulo: 'Suspender', texto: 'Se detiene el agente desencadenante o el anestésico [1,6].', tono: 'alto' },
        { cuando: 'Enseguida', titulo: 'Pedir ayuda', texto: 'No se maneja en solitario; se activa el equipo.', tono: 'alto' },
        { cuando: 'En paralelo', titulo: 'Soporte vital', texto: 'Oxígeno, vía aérea y manejo de convulsiones o arritmias.', tono: 'alerta' },
        { cuando: 'Cuanto antes', titulo: 'El antídoto', texto: 'Dantroleno o emulsión lipídica, según el caso [1,3].', tono: 'bien' },
        { cuando: 'Después', titulo: 'Vigilar', texto: 'Riñón, músculo y recurrencia; el episodio no termina al estabilizar.', tono: 'normal' },
      ],
      fuente: 'fichas técnicas [1,6] y casos publicados [2].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Preparar el servicio',
      alt: 'Se verifica si hay dantroleno y emulsión lipídica, dónde están, cuándo vencen y si el equipo sabe usarlos.',
      preguntas: [
        { pregunta: '¿El servicio usa anestésicos inhalados, succinilcolina o hace bloqueos?', respuestas: [
          { cuando: 'Sí', hacer: 'Debe tener el tratamiento correspondiente disponible.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Confirmar igual qué procedimientos se hacen hoy.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Sabes cuántas unidades hay, dónde están y cuándo vencen?', respuestas: [
          { cuando: 'No', hacer: 'Hacer el inventario esta semana y asignar un responsable.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Revisar si el equipo sabe dónde están.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Hay instrucciones a la vista y un simulacro en el último año?', respuestas: [
          { cuando: 'No', hacer: 'Programarlo: es la parte que falla cuando llega el caso.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Dejar registrada la próxima revisión.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con las fuentes de la clase [1,3].',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 1,
      pregunta: 'Durante una cirugía con sevoflurano sube el dióxido de carbono espirado y el pulso, sin fiebre todavía. ¿Qué es lo primero?',
      opciones: [
        { texto: 'Esperar la temperatura para confirmar el diagnóstico.', correcta: false, retro: 'La fiebre llega tarde. Esperar es perder los minutos que cuentan.' },
        { texto: 'Suspender el sevoflurano y activar el protocolo.', correcta: true, retro: 'La ficha indica suspender el agente desencadenante y administrar dantroleno con soporte [1].' },
        { texto: 'Profundizar la anestesia, porque parece superficial.', correcta: false, retro: 'Es el error clásico: la hipercapnia inexplicada obliga a descartar hipertermia maligna primero.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Una mujer de 95 años con infusión epidural de bupivacaína se pone confusa y le baja la presión. La dosis está dentro de lo recomendado. ¿Qué piensas?',
      opciones: [
        { texto: 'Que no puede tratarse de una toxicidad, porque la dosis administrada es la correcta.', correcta: false, retro: 'El caso publicado muestra justamente lo contrario: ocurrió con dosis dentro de lo recomendado [2].' },
        { texto: 'Que puede ser toxicidad por acumulación.', correcta: true, retro: 'Con los años cambian el hígado, el riñón y las proteínas que transportan el medicamento [2,6].' },
        { texto: 'Que seguro es un ataque cerebral y hay que esperar la imagen.', correcta: false, retro: 'Hay que descartarlo, y en el caso se hizo, pero sin frenar el manejo de la sospecha de toxicidad [2].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Repasa un medicamento de urgencia', texto: 'Cómo se maneja un medicamento que exige cálculo por peso y disponibilidad inmediata.', boton: 'Consultar la ficha', ruta: '/vademecum/clonazepam' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de farmacología general y seguridad del paciente, con respuestas razonadas.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'La hoja de verificación del quirófano',
    enunciado: 'Te piden preparar la respuesta a estas dos urgencias en una clínica pequeña que opera con sevoflurano y hace bloqueos regionales. No hay presupuesto para todo de una vez y quieren saber por dónde empezar.',
    pasos: [
      { titulo: 'Haz el inventario primero', accion: 'Cuentas frascos de dantroleno y bolsas de emulsión lipídica, con ubicación y vencimiento.', porque: 'No se puede planear sin saber qué hay; muchas veces hay menos de lo que se cree [3].' },
      { titulo: 'Prioriza por lo que se hace a diario', accion: 'Si hay bloqueos todos los días y anestesia inhalada ocasional, la emulsión lipídica entra primero.', porque: 'El riesgo se corre cada día que se infiltra un anestésico local.' },
      { titulo: 'Arma los kits', accion: 'Reúnes en un solo sitio las jeringas, el filtro, las agujas y la bolsa.', porque: 'En urgencias no se buscan piezas sueltas.' },
      { titulo: 'Pega la secuencia', accion: 'Dejas por escrito los pasos y las dosis por peso junto al medicamento.', porque: 'La ficha pide que todo esté disponible antes de iniciar un bloqueo [6].' },
      { titulo: 'Agenda la revisión', accion: 'Fijas una fecha fija al año para inventario, vencimientos y simulacro.', porque: 'Es lo único que evita que el kit se vuelva decorativo.' },
    ],
    conclusion: 'El plan cabe en una página y no exige comprar todo el primer mes. Exige saber qué hay y revisarlo.',
  },
  practica: {
    titulo: 'La familia que pregunta después', objetivo: [4],
    enunciado: 'Un joven de 19 años tuvo una hipertermia maligna durante una cirugía y se recuperó. Su mamá y su hermana vienen a la farmacia con el resumen de egreso y preguntan qué deben hacer ahora, porque les dijeron «que es hereditario».',
    preguntas: ['¿Qué significa para la familia?', '¿Qué deben llevar a cualquier cirugía futura?', '¿Qué les dices hoy?'],
    pistas: ['La susceptibilidad se hereda.', 'Piensa en lo que el anestesiólogo necesita saber antes.', 'No es tu papel diagnosticar a los familiares.'],
    solucion: [
      '**Que los familiares de primer grado pueden ser susceptibles.** La susceptibilidad tiene base genética y por eso se estudia a la familia [1].',
      '**El resumen del episodio y la advertencia explícita.** Antes de cualquier anestesia deben contarlo, para planear la cirugía sin agentes desencadenantes y con dantroleno disponible.',
      '**Les explicas eso y los orientas** a consulta para valorar el estudio familiar. No haces diagnóstico ni los alarmas: dejas claro que, con el antecedente sobre la mesa, la anestesia se puede planear de otra manera.',
    ],
  },
  caso: {
    titulo: 'Un consultorio sin antídoto', objetivo: [3],
    contexto: 'Un centro de estética hace procedimientos con infiltración de anestésico local y crema anestésica en grandes superficies. Tienen oxígeno. No tienen emulsión lipídica y nadie sabe qué es. Te piden asesoría como farmacéutico.',
    pregunta: '¿Cuál es tu recomendación principal?',
    opciones: [
      { texto: 'Que con el oxígeno y una ambulancia cerca ya tienen lo necesario.', correcta: false, retro: 'Los primeros minutos los resuelve quien está ahí, y el tratamiento específico no lo trae la ambulancia necesariamente.' },
      { texto: 'Que dispongan de emulsión lipídica y protocolo escrito.', correcta: true, retro: 'Es el tratamiento específico [3], y la ficha pide tener todo disponible antes de infiltrar [6].' },
      { texto: 'Que cambien a bupivacaína, que dura más.', correcta: false, retro: 'Sería peor: la bupivacaína es la más tóxica para el corazón [6].' },
      { texto: 'Que limiten la crema anestésica y no hagan nada más.', correcta: false, retro: 'Limitar la superficie ayuda, pero no sustituye el tratamiento disponible.' },
    ],
  },
  errores: [
    { error: 'Esperar la fiebre para sospechar hipertermia maligna.', correccion: 'El dióxido de carbono espirado sube primero [1].' },
    { error: 'Descartar la toxicidad por anestésico local porque la dosis era correcta.', correccion: 'En personas mayores y en infusiones prolongadas ocurre con dosis recomendadas [2].' },
    { error: 'Tener el antídoto sin que nadie sepa dónde está.', correccion: 'La disponibilidad incluye ubicación conocida y personal entrenado [3].' },
    { error: 'Suspender la reanimación pronto.', correccion: 'En estos cuadros puede necesitarse más tiempo del habitual.' },
    { error: 'Pensar que el episodio termina al estabilizar.', correccion: 'Después se vigilan el riñón y el músculo, y la familia necesita orientación [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué desencadena una hipertermia maligna?', respuesta: 'Los anestésicos inhalados potentes y la succinilcolina, en personas susceptibles.' },
    { objetivo: 1, pregunta: '¿Cómo empieza una toxicidad por anestésico local?', respuesta: 'Con zumbido, lengua dormida, mareo y visión alterada; después vienen la convulsión y lo cardíaco.' },
    { objetivo: 2, pregunta: '¿Qué se hace primero en las dos?', respuesta: 'Suspender lo que se está administrando y pedir ayuda.' },
    { objetivo: 2, pregunta: '¿Cuál es el tratamiento específico de cada una?', respuesta: 'Dantroleno para la hipertermia maligna y emulsión lipídica para la toxicidad por anestésicos locales.' },
    { objetivo: 3, pregunta: '¿Qué debe saber el servicio farmacéutico en segundos?', respuesta: 'Cuántas unidades hay de cada antídoto, dónde están y cuándo vencen.' },
    { objetivo: 4, pregunta: '¿Qué se le dice a la familia tras una hipertermia maligna?', respuesta: 'Que la susceptibilidad es hereditaria y que deben informarla antes de cualquier anestesia.' },
  ],
  resumen: [
    'Dos urgencias raras, dos antídotos distintos: **dantroleno** y **emulsión lipídica**.',
    'En la hipertermia maligna, el **dióxido de carbono sube primero**; la fiebre llega después.',
    'La toxicidad por anestésicos locales puede ocurrir con **dosis correctas** en personas mayores o infusiones largas.',
    'En las dos: suspender, pedir ayuda, soporte y antídoto, con reanimación prolongada si hace falta.',
    'La preparación del servicio (existencias, kit, instrucciones y simulacro) **es parte del tratamiento**.',
  ],
  referencias: [
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Sevoflurano Baxter 100% líquido para inhalación del vapor [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/72200/FT_72200.html', url: 'https://cima.aemps.es/cima/dochtml/ft/72200/FT_72200.html' },
    { cita: 'Cao TAT, Nguyen TT. Local Anesthetic Toxicity in Epidural Analgesia for Elderly Patients: A Case Report. Case Rep Anesthesiol. 2026;2026:2604746.', url: 'https://doi.org/10.1155/cria/2604746' },
    { cita: 'Bakır EP, Salık M, Bakır Ş. Emergency Preparedness for Local Anesthetic Systemic Toxicity in Dental Practice: Dentists Knowledge, Awareness, and Institutional Availability of Lipid Emulsion Therapy. Healthcare (Basel). 2026;14(14):2033.', url: 'https://doi.org/10.3390/healthcare14142033' },
    { cita: 'Gong X. Malignant hyperthermia when dantrolene is not readily available. BMC Anesthesiol. 2021;21:119.', url: 'https://doi.org/10.1186/s12871-021-01328-3' },
    { cita: 'Cho D, Weingarten TN, Sprung J, Zodl A, Ryll MJ, Harrison TE. Dantrolene use across surgical and medical care at Mayo Clinic from 2010 to 2024: Indications, frequency, and value for identifying malignant hyperthermia. Biomol Biomed. 2025.', url: 'https://doi.org/10.17305/bb.2025.13340' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Bupivacaína Physan 5 mg/ml solución inyectable [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/57110/FT_57110.html', url: 'https://cima.aemps.es/cima/dochtml/ft/57110/FT_57110.html' },
  ],
  keywords: ['hipertermia maligna', 'dantroleno', 'toxicidad sistémica por anestésicos locales', 'emulsión lipídica', 'sevoflurano', 'bupivacaína', 'urgencias en quirófano', 'preparación del servicio farmacéutico'],
};
