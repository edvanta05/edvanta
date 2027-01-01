/**
 * Fuentes abiertas el 27-dic-2026.
 *
 * Texto en PubMed Central: Liu 2026 (revisión amplia de epilepsia: prevalencia mundial,
 * patrones circadianos de las crisis, disfunción de canales iónicos y dianas de los
 * antiepilépticos; de ahí las dos imágenes) y Johannessen Landmark 2023 (aspectos
 * farmacológicos de los antiepilépticos, interacciones y monitorización).
 * Fichas técnicas en CIMA: Epanutin 100 mg (fenitoína) y Tegretol 200 mg (carbamazepina).
 *
 * NO se abrieron: las guías de la Liga Internacional contra la Epilepsia ni datos
 * colombianos de prevalencia.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Introducción a la unidad: epilepsia y principios del tratamiento antiepiléptico',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Empieza la unidad de los antiepilépticos, un grupo con dos rasgos que lo hacen especial: una sola dosis olvidada puede tener consecuencias graves, y varios de sus medicamentos cambian el efecto de casi todo lo demás. Aquí verás el marco antes de entrar en cada molécula.' },
  objetivo: 'El objetivo de esta clase es que expliques qué busca el tratamiento antiepiléptico y por qué la constancia es parte del medicamento.',
  gancho: {
    titulo: 'La caja que se quedó en el bus',
    texto: 'Lucía tiene 24 años, epilepsia desde la adolescencia y dos años sin crisis. Viajó a visitar a su familia y dejó la maleta con el medicamento en el bus. Decidió esperar tres días hasta volver, porque «total, hace dos años que no me pasa nada». Al cuarto día tuvo una crisis en la calle, se golpeó la cabeza y perdió la licencia de conducción por un año. El medicamento no falló: dejó de estar. Esta unidad trata, en buena parte, de eso.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/epilepsia-en-el-mundo-y-ritmo-circadiano.webp', ancho: 720, alto: 593,
      alt: 'Arriba, un mapamundi coloreado por intensidad; abajo, dos gráficos circulares de 24 horas con sectores de colores.',
      pie: 'Arriba, la prevalencia de epilepsia en el mundo, en inglés: los tonos más oscuros marcan las cifras más altas. Abajo, a qué hora del día ocurren distintos tipos de crisis y de epilepsia. Las crisis no se reparten al azar en las 24 horas, y por eso el horario del medicamento importa.',
      credito: { fuente: 'Liu J, Wu X, Yin T, et al. MedComm (2020). 2026;7(7):e70837, figura 1', url: 'https://doi.org/10.1002/mco2.70837', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/canales-ionicos-en-la-epilepsia.webp', ancho: 560, alto: 268,
      alt: 'Cuatro columnas, cada una con un canal de la membrana dibujado arriba y una cadena de consecuencias debajo.',
      pie: 'Los cuatro tipos de canal implicados en la epilepsia, en inglés: sodio, potasio, calcio y cloro. Cada columna muestra cómo una alteración del canal termina en la misma palabra, excitación. Ahí actúan buena parte de los antiepilépticos que verás en esta unidad.',
      credito: { fuente: 'Liu J, Wu X, Yin T, et al. MedComm (2020). 2026;7(7):e70837, figura 2', url: 'https://doi.org/10.1002/mco2.70837', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: '¿Por qué se dice «antiepiléptico» y no «curativo de la epilepsia»?', respuesta: 'Porque estos medicamentos suprimen las crisis mientras se toman; no corrigen la causa.' },
    { pregunta: 'Si alguien lleva dos años sin crisis, ¿puede dejar el tratamiento por su cuenta?', respuesta: 'No. La suspensión se decide y se hace de forma gradual, porque retirar de golpe puede desencadenar crisis.' },
  ],
  objetivos: [
    'Explicar qué es una crisis y qué es la epilepsia como enfermedad.',
    'Describir el objetivo del tratamiento y cómo se mide.',
    'Justificar por qué la adherencia es parte del efecto del medicamento.',
    'Reconocer qué hace especial a este grupo en la farmacia.',
  ],
  conceptos: [
    { icono: 'Zap', termino: 'Crisis epiléptica', definicion: 'Descarga excesiva y sincronizada de un grupo de neuronas, con manifestaciones según la zona afectada [1].' },
    { icono: 'Repeat', termino: 'Epilepsia', definicion: 'Enfermedad con tendencia duradera a generar crisis, no un episodio aislado [1].' },
    { icono: 'Target', termino: 'Objetivo del tratamiento', definicion: 'Cero crisis con los menores efectos adversos posibles, no solo bajar su número.' },
    { icono: 'ShieldAlert', termino: 'Epilepsia resistente', definicion: 'Crisis que persisten pese a dos tratamientos bien elegidos y bien tomados; cerca de un tercio de las personas [1].' },
  ],
  mapa: {
    centro: 'Tratar la epilepsia',
    ramas: [
      { titulo: 'Qué pasa en la neurona', icono: 'Zap', nodos: ['Canales de sodio', 'Canales de potasio', 'Canales de calcio', 'Equilibrio GABA y glutamato'] },
      { titulo: 'Qué busca el tratamiento', icono: 'Target', nodos: ['Cero crisis', 'Mínimos efectos adversos', 'Vida normal'] },
      { titulo: 'De qué depende', icono: 'CalendarCheck', nodos: ['Tomarlo todos los días', 'Horario estable', 'No cambiar sin aviso'] },
      { titulo: 'Qué vigilas tú', icono: 'Eye', nodos: ['Faltas de medicamento', 'Interacciones', 'Cambios de marca', 'Efectos adversos'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una crisis no es una epilepsia',
      parrafos: [
        'Una **crisis** es una descarga excesiva y sincronizada de un grupo de neuronas. Lo que se ve depende de dónde ocurra: puede ser una sacudida de un brazo, una ausencia de unos segundos o una crisis con pérdida de conciencia y movimientos de todo el cuerpo.',
        'Lo que la gente imagina al oír «crisis» suele ser solo una de sus formas. Hay crisis en las que la persona se queda unos segundos ausente, con la mirada fija, y quienes la acompañan creen que estaba distraída.',
        'Muchas personas tienen una crisis una vez en la vida, por fiebre alta, por falta de sueño extrema, por una intoxicación o por un trastorno metabólico. Eso **no es epilepsia**.',
        'La **epilepsia** es la tendencia duradera a generar crisis: el cerebro quedó predispuesto. Es una de las enfermedades neurológicas más frecuentes del mundo, como muestra el mapa que abre esta clase [1].',
        'Los segundos gráficos de esa imagen dicen algo que suele sorprender: las crisis **no se reparten al azar** en el día. Distintos tipos tienen horas de mayor frecuencia [1]. Por eso el horario de las tomas no es un detalle administrativo.',
        'Conviene además nombrar lo que no se ve en el mapa: el estigma. Muchas personas ocultan su diagnóstico en el trabajo o en la familia, y esa ocultación complica tomar el medicamento con regularidad y pedir ayuda cuando algo falla.',
        'Y un dato que marca toda la unidad: cerca de un tercio de las personas con epilepsia sigue con crisis pese al tratamiento [1]. No es poca cosa, y explica por qué se buscan medicamentos nuevos.',
      ],
    },
    {
      titulo: 'Qué hace un antiepiléptico',
      parrafos: [
        'El nombre lo dice y conviene decirlo claro: estos medicamentos **suprimen las crisis**; no curan la epilepsia.',
        'La segunda imagen resume dónde actúan. Cuando los canales de sodio dejan pasar corriente sostenida, la neurona dispara más. Cuando fallan los de potasio, no logra repolarizar. Cuando entra calcio de más, aparecen descargas en ráfaga. Y cuando se altera el cloro, la inhibición deja de funcionar [1].',
        'Los medicamentos de esta unidad trabajan en esos puntos: frenan canales, refuerzan la inhibición que da el GABA o reducen la liberación de glutamato, que es el neurotransmisor excitador.',
        'De ahí sale algo que verás en todas las clases: **sus efectos adversos son, en buena parte, su propio mecanismo**. Si el medicamento frena la excitabilidad del cerebro, también puede dar sueño, mareo o lentitud al pensar.',
        'Esa es también la razón de que el tratamiento empiece despacio. Subir poco a poco permite que el cerebro se acostumbre y evita que la persona abandone en la primera semana por sentirse aturdida.',
        'Por eso el tratamiento no busca la dosis más alta posible, sino la que logra cero crisis con la menor molestia. Esa combinación es distinta en cada persona.',
      ],
    },
    {
      titulo: 'La constancia es parte del medicamento',
      parrafos: [
        'En pocos grupos la adherencia pesa tanto. Un antihipertensivo olvidado un día casi no se nota; un antiepiléptico olvidado puede terminar en una crisis.',
        'Hay una razón farmacológica. Lo que protege no es la dosis, sino la **concentración sostenida** en sangre. Si baja, la protección se pierde aunque el tratamiento sea el correcto.',
        'Por eso importan tres cosas que tú puedes reforzar. El **horario estable**, porque el nivel depende del intervalo entre tomas. La **continuidad del suministro**, porque una semana sin medicamento es una semana sin protección. Y **no suspender nunca de golpe**: la ficha de la carbamazepina es explícita en que la retirada brusca puede precipitar crisis [2].',
        'Conviene además prever los días raros. Un viaje, una hospitalización por otra causa, un ayuno para un examen o una gastroenteritis pueden interrumpir las tomas sin que nadie lo note.',
        'El caso de Lucía ilustra lo primero y lo segundo. Dos años sin crisis no significan que la epilepsia se fue: significan que el tratamiento está funcionando.',
        'La ficha de la carbamazepina deja ver otra cara del problema: entre las razones para medir niveles en sangre menciona la verificación del cumplimiento del tratamiento [2]. Es decir, la falta de adherencia es tan frecuente que forma parte del seguimiento habitual.',
        'Hay además un efecto que no es médico y pesa mucho: una crisis puede costar el trabajo, la licencia de conducción o la autonomía. Cuando alguien entiende eso, la conversación sobre adherencia cambia de tono.',
      ],
    },
    {
      titulo: 'Lo que hace especial a este grupo',
      parrafos: [
        'Cuatro rasgos lo separan de casi todo lo demás que dispensas.',
        'Primero, varios de ellos son **inductores enzimáticos potentes**, es decir, aceleran la eliminación de otros medicamentos. La ficha técnica de la carbamazepina lo describe de forma explícita, y por eso tiene una clase entera en esta unidad [2].',
        'Segundo, algunos tienen **margen terapéutico estrecho y cinética difícil**. En la fenitoína, el sistema del citocromo que la metaboliza se satura, de modo que pequeños aumentos de dosis pueden alargar su vida media y elevar mucho los niveles [3].',
        'Tercero, tienen **riesgos específicos y graves** que se pueden anticipar: reacciones cutáneas severas con algunos, efectos sobre el embarazo con otros. Ambas cosas tienen clase propia.',
        'Cuarto, la monitorización de niveles en sangre sigue siendo una herramienta útil en este grupo, no una reliquia. La revisión sobre el tema la presenta como parte del tratamiento personalizado, junto con las pruebas genéticas donde corresponde [4].',
        'Hay un quinto rasgo que no es farmacológico: estas personas suelen llegar a la farmacia solas y con fórmulas largas, muchas veces sin haber podido preguntar nada en la consulta. El mostrador acaba siendo el lugar donde se resuelven dudas que nadie respondió.',
        'Súmale que muchas personas toman estos medicamentos durante años, y entenderás por qué el seguimiento farmacéutico aquí vale tanto.',
      ],
    },
    {
      titulo: 'Qué haces tú',
      parrafos: [
        'Cinco conductas concretas, y todas caben en una entrega.',
        'Antes de la lista conviene decir algo sobre el tono. Preguntar por crisis y por olvidos puede sonar a examen. Si la conversación empieza reconociendo que tomar un medicamento todos los días durante años es difícil, las respuestas son más honestas.',
        '**Garantiza la continuidad.** Pregunta cuánto medicamento le queda y cuándo es su próxima fórmula. Si va a quedarse sin, eso es una urgencia, no un trámite.',
        '**Refuerza el horario.** Pregunta a qué hora lo toma y si usa alarma. Un horario estable sostiene el nivel en sangre.',
        '**Avisa antes de cualquier cambio.** Si cambia la marca o la presentación, dilo en voz alta y vigila el efecto. En este grupo, los cambios no son neutros.',
        '**Revisa lo que se suma.** Antes de entregar cualquier otro medicamento, piensa en interacciones. Con los inductores, casi todo cambia [2].',
        '**Nunca propongas suspender.** Si hay efectos adversos, se consulta; no se abandona. La retirada brusca puede provocar crisis.',
        'A Lucía, hoy, le habrías dicho algo simple: que avise apenas pierda el medicamento, porque hay formas de resolverlo en un día, y que tres días sin tomarlo no son tres días de riesgo, sino de desprotección.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Crisis y epilepsia',
      alt: 'Una crisis es un evento; la epilepsia es la tendencia duradera a tenerlas.',
      columnas: ['Aspecto', 'Crisis aislada', 'Epilepsia'],
      filas: [
        ['Qué es', 'Un evento', 'Una enfermedad con tendencia duradera [1]'],
        ['Causas típicas', 'Fiebre, falta de sueño, tóxicos, trastornos metabólicos', 'Predisposición del cerebro, lesión previa, causa genética'],
        ['Tratamiento', 'Tratar la causa; no siempre medicamento crónico', '**Tratamiento sostenido** y seguimiento'],
      ],
      fuente: 'revisión de epilepsia de 2026 [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Nunca se suspende de golpe',
      texto: 'Retirar un antiepiléptico de forma brusca puede desencadenar crisis, incluso en personas que llevaban años estables. Si hay efectos adversos o dudas, la conducta es consultar, no abandonar.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Entregas un antiepiléptico',
      alt: 'Se confirma la continuidad del suministro, se revisa el horario y se verifican interacciones y cambios de presentación.',
      preguntas: [
        { pregunta: '¿Le alcanza el medicamento hasta la próxima fórmula?', respuestas: [
          { cuando: 'No', hacer: 'Resolverlo hoy: quedarse sin tratamiento es riesgo de crisis.', tono: 'alto', sigue: true },
          { cuando: 'Sí', hacer: 'Confirmar horario y si usa recordatorio.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Cambió la marca, la presentación o se sumó otro medicamento?', respuestas: [
          { cuando: 'Sí', hacer: 'Avisar y vigilar: en este grupo los cambios y las interacciones pesan [2].', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Preguntar por efectos adversos y por crisis recientes.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Está pensando en suspenderlo por su cuenta?', respuestas: [
          { cuando: 'Sí', hacer: 'Explicar el riesgo de la retirada brusca y remitir a consulta.', tono: 'alto' },
          { cuando: 'No', hacer: 'Dejar por escrito cuándo volver y qué vigilar.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con las fichas técnicas de carbamazepina [2] y fenitoína [3].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Alguien pregunta si el antiepiléptico «va curando» la epilepsia. ¿Qué respondes?',
      opciones: [
        { texto: 'Sí, y por eso con el tiempo se puede dejar solo.', correcta: false, retro: 'Suprime las crisis mientras se toma; la decisión de retirarlo es médica y gradual.' },
        { texto: 'No cura: suprime las crisis mientras se toma.', correcta: true, retro: 'Por eso la constancia es parte del efecto.' },
        { texto: 'Solo cura si se toma a dosis altas.', correcta: false, retro: 'Subir la dosis añade efectos adversos; no cambia la naturaleza del tratamiento.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una persona lleva tres días sin tomar su antiepiléptico porque perdió la caja. ¿Qué conducta corresponde?',
      opciones: [
        { texto: 'Esperar a la próxima cita: no ha pasado nada aún.', correcta: false, retro: 'Está sin protección; el riesgo de crisis existe aunque todavía no haya ocurrido.' },
        { texto: 'Resolver hoy el acceso al medicamento y avisar al equipo.', correcta: true, retro: 'La protección depende de mantener la concentración en sangre.' },
        { texto: 'Tomar dosis doble al reiniciar para compensar.', correcta: false, retro: 'Duplicar aumenta los efectos adversos; el reinicio lo indica quien trata.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa un medicamento emparentado', texto: 'Qué vigilar al entregar clonazepam y por qué no se suspende de golpe.', boton: 'Consultar la ficha', ruta: '/vademecum/clonazepam' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de farmacología general, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'Tres preguntas que previenen una crisis',
    enunciado: 'Un joven de 19 años recoge su carbamazepina. Viene con afán, no pregunta nada y se va a ir. Tienes dos minutos.',
    pasos: [
      { titulo: 'Pregunta hasta cuándo le alcanza', accion: 'Confirmas cuántos días cubre lo que lleva y cuándo tiene la próxima fórmula.', porque: 'Quedarse sin medicamento es la causa evitable más común de crisis.' },
      { titulo: 'Pregunta el horario', accion: 'Averiguas a qué hora lo toma y si se le olvida los fines de semana.', porque: 'La protección depende de mantener la concentración, no de la dosis aislada.' },
      { titulo: 'Pregunta qué más está tomando', accion: 'Incluyes anticonceptivos, antibióticos y productos naturales.', porque: 'La carbamazepina es un inductor enzimático potente y puede restar efecto a otros medicamentos [2].' },
      { titulo: 'Deja una alarma puesta', accion: 'Le propones programar el recordatorio en el celular, ahí mismo.', porque: 'Es la intervención más simple que sostiene la adherencia.' },
      { titulo: 'Cierra con una advertencia', accion: 'Le dices que nunca lo suspenda de golpe, aunque se sienta bien.', porque: 'La retirada brusca puede desencadenar crisis.' },
    ],
    conclusion: 'Dos minutos, cuatro preguntas y una alarma. Es la intervención con mejor relación entre esfuerzo y resultado de toda la unidad.',
  },
  practica: {
    titulo: 'Dos años sin crisis', objetivo: [2, 3],
    enunciado: 'Una mujer de 31 años lleva dos años sin crisis con su tratamiento. Dice que quiere dejarlo porque «ya está curada» y porque le molesta el sueño que le da por las mañanas.',
    preguntas: ['¿Qué le explicas?', '¿Qué haces con el efecto adverso?', '¿Qué no haces?'],
    pistas: ['Dos años sin crisis es un resultado, no una curación.', 'El sueño tiene manejo.', 'Hay una tentación clara.'],
    solucion: [
      '**Que estar sin crisis es la prueba de que el tratamiento funciona**, no de que la epilepsia desapareció. Suspenderlo es una decisión médica, y cuando se hace, se hace gradualmente.',
      '**Lo tomas en serio.** El sueño por la mañana puede manejarse ajustando el horario o revisando el medicamento con su neurólogo. Los efectos adversos son la razón real por la que mucha gente abandona.',
      '**No le propones suspender ni reducir por tu cuenta**, y no minimizas la molestia. Registras ambas cosas y la remites, dejando claro el riesgo de la retirada brusca.',
    ],
  },
  caso: {
    titulo: 'Un cambio de marca', objetivo: [4],
    contexto: 'A un paciente estable le entregan su antiepiléptico de un laboratorio distinto al habitual. Pregunta si eso importa o si «es lo mismo».',
    pregunta: '¿Qué respondes?',
    opciones: [
      { texto: 'Que es exactamente igual que el anterior y no hace falta decirle nada a nadie.', correcta: false, retro: 'En antiepilépticos los cambios no son neutros y conviene registrarlos y vigilarlos.' },
      { texto: 'Que conviene avisarlo y vigilar el efecto.', correcta: true, retro: 'Es la conducta prudente en un grupo donde pequeñas diferencias pueden notarse.' },
      { texto: 'Que no lo tome hasta hablar con el neurólogo.', correcta: false, retro: 'Dejar de tomarlo lo deja sin protección, que es el riesgo mayor.' },
      { texto: 'Que tome dosis doble los primeros días por si acaso.', correcta: false, retro: 'Eso solo añade efectos adversos.' },
    ],
  },
  errores: [
    { error: 'Tratar una crisis aislada como epilepsia.', correccion: 'La epilepsia es la tendencia duradera a tener crisis [1].' },
    { error: 'Dejar que alguien se quede días sin medicamento.', correccion: 'La protección depende de la concentración sostenida; resolverlo es urgente.' },
    { error: 'Sugerir suspender ante un efecto adverso.', correccion: 'La retirada brusca puede desencadenar crisis; se consulta.' },
    { error: 'Entregar otro medicamento sin pensar en interacciones.', correccion: 'Varios antiepilépticos son inductores potentes [2].' },
    { error: 'Cambiar presentación sin avisar.', correccion: 'En este grupo conviene registrarlo y vigilar el efecto.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué diferencia una crisis de la epilepsia?', respuesta: 'La crisis es un evento; la epilepsia es la tendencia duradera a tenerlas.' },
    { objetivo: 2, pregunta: '¿Qué hacen los antiepilépticos?', respuesta: 'Suprimen las crisis mientras se toman; no curan la enfermedad.' },
    { objetivo: 2, pregunta: '¿Por qué muchos dan sueño o lentitud?', respuesta: 'Porque reducen la excitabilidad del cerebro, que es su propio mecanismo.' },
    { objetivo: 3, pregunta: '¿Por qué importa tanto el horario?', respuesta: 'Porque la protección depende de la concentración sostenida en sangre.' },
    { objetivo: 4, pregunta: 'Menciona dos rasgos que hacen especial a este grupo.', respuesta: 'La inducción enzimática y el margen terapéutico estrecho de algunos.' },
    { objetivo: 4, pregunta: '¿Qué proporción sigue con crisis pese al tratamiento?', respuesta: 'Cerca de un tercio de las personas con epilepsia.' },
  ],
  resumen: [
    'Una crisis es un evento; la **epilepsia** es la tendencia duradera a tenerlas [1].',
    'Los antiepilépticos **suprimen crisis**, no curan: la constancia es parte del efecto.',
    'Actúan sobre **canales y neurotransmisores**, y de ahí vienen también sus efectos adversos [1].',
    'Cerca de **un tercio** sigue con crisis pese al tratamiento [1].',
    'Tu aporte: continuidad, horario, interacciones y **nunca suspender de golpe** [2].',
  ],
  referencias: [
    { cita: 'Liu J, Wu X, Yin T, Huang F, Kong M, Yang Y, et al. Epilepsy: Epidemiology, Molecular Pathogenesis, and Clinical Management. MedComm (2020). 2026;7(7):e70837.', url: 'https://doi.org/10.1002/mco2.70837' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Tegretol 200 mg comprimidos [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/39955/FT_39955.html', url: 'https://cima.aemps.es/cima/dochtml/ft/39955/FT_39955.html' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Epanutin 100 mg cápsulas duras [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/45695/FT_45695.html', url: 'https://cima.aemps.es/cima/dochtml/ft/45695/FT_45695.html' },
    { cita: 'Johannessen Landmark C, Eyal S, Burns ML, Franco V, Johannessen SI. Pharmacological aspects of antiseizure medications: From basic mechanisms to clinical considerations of drug interactions and use of therapeutic drug monitoring. Epileptic Disord. 2023;25(4):454-71.', url: 'https://doi.org/10.1002/epd2.20069' },
  ],
  keywords: ['epilepsia', 'antiepilépticos', 'crisis epiléptica', 'adherencia al tratamiento', 'epilepsia resistente', 'canales iónicos', 'retirada brusca', 'seguimiento farmacéutico'],
};
