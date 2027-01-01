/**
 * Fuentes abiertas el 26-dic-2026.
 *
 * Fichas técnicas en CIMA: Bupivacaína Physan 5 mg/ml (4.4 y 4.9: secuencia de la toxicidad
 * sistémica, tiempos y tratamiento). Texto en PubMed Central: Ayaz 2025 (caso de toxicidad en
 * un lactante tras bloqueo caudal) y Bilvanisi 2024 (revisión de emulsión lipídica intravenosa).
 *
 * NO se abrieron: las recomendaciones de la ASRA ni de la AHA; las dosis de emulsión lipídica
 * no se dan en la clase, solo el principio de tratamiento.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Anestésicos locales: mecanismo, tipos y toxicidad',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Los anestésicos locales son de los medicamentos más usados y de los que menos respeto suelen inspirar: están en el odontólogo, en urgencias, en la sala de partos y hasta en una crema. Hoy vas a ver cómo funcionan, por qué unos duran más que otros y qué ocurre cuando llegan a la sangre en la cantidad equivocada.' },
  objetivo: 'El objetivo de esta clase es que expliques cómo actúan los anestésicos locales y reconozcas los primeros signos de su toxicidad sistémica.',
  gancho: {
    titulo: 'Se me durmió la lengua',
    texto: 'Un odontólogo llama a la farmacia del hospital, con la voz apurada. Infiltró a un paciente para una extracción difícil y, a los dos minutos, el hombre le dijo que sentía la lengua dormida y un zumbido en los oídos. Ahora está inquieto y ve borroso. El odontólogo pregunta si eso es ansiedad. No lo es. Esa secuencia, en ese orden y en ese tiempo, es el aviso de algo que puede terminar en convulsiones y en un paro cardíaco.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/fibras-de-musculo-muertas-con-simvastatina.webp', ancho: 473, alto: 347,
      alt: 'Músculo visto al microscopio con varias fibras muertas marcadas con asteriscos y dos tinciones más del mismo tejido.',
      pie: 'Esta imagen no es de un anestésico local: es músculo dañado por una interacción entre dos medicamentos. La traemos porque recuerda lo que hoy vamos a repetir: la dosis que es segura en un sitio y en una persona puede no serlo en otra.',
      credito: { fuente: 'Frydrychowicz C, Pasieka B, Pierer M, et al. J Med Case Rep. 2017;11:8, figura 1', url: 'https://doi.org/10.1186/s13256-016-1169-z', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/electrocardiograma-en-toxicidad-por-anestesico.webp', ancho: 600, alto: 745,
      alt: 'Tres electrocardiogramas de la misma persona: el primero normal, el segundo con complejos anchos y deformados, y el tercero de nuevo normal.',
      pie: 'Una mujer de 95 años con bupivacaína en infusión epidural. En A, su trazo al llegar. En B, durante el episodio: los complejos se ensanchan y se deforman. En C, después del tratamiento con emulsión lipídica. Esto es lo que hace un anestésico local cuando llega al corazón.',
      credito: { fuente: 'Cao TAT, Nguyen TT. Case Rep Anesthesiol. 2026;2026:2604746, figura 1', url: 'https://doi.org/10.1155/cria/2604746', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/kit-de-emulsion-lipidica.webp', ancho: 782, alto: 440,
      alt: 'Fotografía de un kit listo para usar: dos jeringas de 50 mililitros, un filtro, dos agujas y una bolsa de emulsión lipídica al 20 por ciento.',
      pie: 'Así se ve un kit de emulsión lipídica preparado para una urgencia: jeringas, filtro, agujas y la bolsa. Tenerlo armado y saber dónde está es la diferencia entre tratar en dos minutos o buscar en el depósito mientras alguien se deteriora.',
      credito: { fuente: 'Radcliffe KG, Adler T, Petersen J, et al. J Am Coll Emerg Physicians Open. 2025;6(3):100102, figura 2', url: 'https://doi.org/10.1016/j.acepjo.2025.100102', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Si un anestésico local se inyecta en la encía, ¿cómo puede causar un problema en el corazón?', respuesta: 'Porque desde ahí pasa a la sangre. Si entra demasiado rápido o en demasiada cantidad, actúa en el cerebro y en el corazón, que también tienen canales de sodio.' },
    { pregunta: '¿Por qué muchas presentaciones traen adrenalina?', respuesta: 'Para cerrar los vasos del sitio, retener el anestésico donde se necesita y así alargar su efecto y reducir lo que pasa a la sangre.' },
  ],
  objetivos: [
    'Explicar cómo bloquea el dolor un anestésico local.',
    'Diferenciar los principales anestésicos locales por duración y riesgo.',
    'Reconocer la secuencia de síntomas de la toxicidad sistémica.',
    'Describir qué se hace ante una sospecha de toxicidad y cómo prevenirla.',
  ],
  conceptos: [
    { icono: 'Zap', termino: 'Canal de sodio', definicion: 'Puerta por la que entra sodio para que un nervio transmita la señal. El anestésico local la bloquea.' },
    { icono: 'Timer', termino: 'Duración de acción', definicion: 'Cuánto dura el bloqueo. Depende de la molécula, de la dosis y de si lleva vasoconstrictor.' },
    { icono: 'AlertTriangle', termino: 'Toxicidad sistémica', definicion: 'Efectos en el cerebro y el corazón cuando el anestésico alcanza concentraciones altas en sangre [1].' },
    { icono: 'Droplet', termino: 'Emulsión lipídica intravenosa', definicion: 'Tratamiento que actúa como un «sumidero de grasa» y retira el anestésico de los tejidos [2].' },
  ],
  mapa: {
    centro: 'Anestésicos locales',
    ramas: [
      { titulo: 'Cómo actúan', icono: 'Zap', nodos: ['Bloquean canales de sodio', 'Primero el dolor', 'Después el tacto y el movimiento'] },
      { titulo: 'Cuáles hay', icono: 'List', nodos: ['Lidocaína', 'Bupivacaína', 'Ropivacaína', 'Con o sin adrenalina'] },
      { titulo: 'Qué sale mal', icono: 'AlertTriangle', nodos: ['Inyección en un vaso', 'Dosis alta', 'Niños y adultos mayores'] },
      { titulo: 'Qué se hace', icono: 'ShieldCheck', nodos: ['Suspender', 'Vía aérea y convulsiones', 'Emulsión lipídica', 'Reanimación prolongada'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cerrar la puerta del sodio',
      parrafos: [
        'Un nervio transmite información como un cable: una señal eléctrica que viaja. Esa señal existe porque se abren **canales de sodio** y el sodio entra en la célula.',
        'El anestésico local se mete en ese canal y lo bloquea. Sin entrada de sodio no hay señal, y sin señal no hay dolor.',
        'Las fibras no se bloquean todas al tiempo. Primero caen las más delgadas, que llevan el dolor y la temperatura. Después, las que llevan el tacto. Y de últimas, las gruesas, que mueven el músculo. Por eso alguien puede sentir que le tocan el brazo y no sentir el corte, o mover la pierna cuando ya no siente pinchazos.',
        'Los anestésicos locales son bases débiles, y ese detalle tiene una consecuencia muy práctica: en un **tejido inflamado o infectado**, que está más ácido, la molécula se ioniza y entra peor. Por eso un absceso duele aunque el odontólogo haya infiltrado bien.',
        'Y aquí viene la idea central de la clase. El canal de sodio no está solo en los nervios. Está en el cerebro y en el corazón. Si el anestésico llega allí en cantidad, hace exactamente lo mismo: bloquear. La imagen del electrocardiograma de esta clase muestra cómo se ve un corazón con esos canales bloqueados, aunque allí la causa fuera otro medicamento [3].',
      ],
    },
    {
      titulo: 'Cuáles hay y en qué se diferencian',
      parrafos: [
        'En Colombia vas a ver sobre todo **lidocaína**, **bupivacaína** y **ropivacaína**, y en odontología también otras de la misma familia.',
        'La **lidocaína** es la de uso general: empieza rápido, dura poco o moderado, y tiene el margen más amplio. Es la que está en cremas, geles y la que se usa en urgencias para suturar.',
        'La **bupivacaína** dura mucho más, lo que la hace ideal para bloqueos y para analgesia del parto. A cambio es la **más tóxica para el corazón**: su ficha describe que puede deprimir la conducción del miocardio y llegar al paro cardíaco [1].',
        'La **ropivacaína** se diseñó para conservar la duración con menos toxicidad cardíaca. Por eso en muchos bloqueos reemplazó a la bupivacaína.',
        'Muchas presentaciones llevan **adrenalina**. Cierra los vasos del sitio, lo que alarga el efecto y hace que pase menos anestésico a la sangre. No se usa en cualquier parte del cuerpo ni en cualquier persona, y esa decisión es de quien infiltra.',
        'Un dato que cambia la conducta. La ficha de la bupivacaína pide **precaución especial en niños de 1 a 12 años**, porque tienen más probabilidad de toxicidad sistémica. También en personas mayores o debilitadas, donde se recomiendan dosis más bajas [1].',
      ],
    },
    {
      titulo: 'La secuencia que hay que reconocer',
      parrafos: [
        'La toxicidad sistémica tiene un guion, y ese guion está escrito en la ficha técnica [1]. Vale la pena aprenderlo.',
        'Primero aparecen los síntomas del cerebro, y son sutiles: **hormigueo, entumecimiento de la lengua, mareo leve, zumbido en los oídos y oír más fuerte de lo normal** [1].',
        'Después vienen las señales importantes: **alteraciones de la visión y temblores musculares**, que anuncian la convulsión [1]. La ficha advierte algo que vale oro: estos signos **no deben confundirse con un comportamiento ansioso** [1].',
        'Luego pueden venir la pérdida de conciencia y una convulsión generalizada, que puede durar de segundos a minutos. Tras ella llegan la falta de oxígeno y el exceso de dióxido de carbono, porque el músculo consume mucho y la respiración se interrumpe. Y la acidosis que eso produce **aumenta la toxicidad** [1].',
        'Lo cardíaco llega después, o a veces de golpe: hipotensión, bradicardia, bloqueos, arritmias ventriculares y paro cardíaco [1]. Dos advertencias de la ficha: a veces el paro ocurre **sin síntomas previos del cerebro**, y en alguien sedado o bajo anestesia general **esos síntomas no se ven** [1].',
        'Los tiempos también importan. Si el anestésico entró por accidente en un vaso, los efectos aparecen en **uno a tres minutos**. Si fue una sobredosis por absorción, el pico puede tardar **veinte o treinta minutos** [1].',
      ],
    },
    {
      titulo: 'Qué se hace cuando ocurre',
      parrafos: [
        'Lo primero es **suspender la administración** de inmediato [1].',
        'Después, lo básico que sostiene la vida: oxígeno, vía aérea y, si hay convulsión, tratarla. La ficha insiste en que todos los medicamentos y el equipo necesarios estén disponibles **antes** de empezar cualquier bloqueo [1].',
        'Y luego está el tratamiento específico: la **emulsión lipídica intravenosa**. La idea es que las gotas de grasa en la sangre crean una fase donde el anestésico, que es liposoluble, se reparte y deja los tejidos. A eso se le llama el efecto de sumidero lipídico [2].',
        'Funciona. En el caso publicado de un lactante de dos meses que sufrió una fibrilación ventricular tras un bloqueo caudal con bupivacaína, la reanimación con adrenalina y emulsión lipídica restauró el ritmo [4]. Ese caso además ilustra lo que advierte la ficha: en niños el colapso cardiovascular puede aparecer **sin síntomas neurológicos previos** [4].',
        'La emulsión lipídica no es inofensiva. Se han descrito toxicidad pulmonar, triglicéridos muy altos, pancreatitis aguda, interferencia con los exámenes de laboratorio y alteración del hígado [2]. Es un tratamiento de urgencia, no un suplemento.',
        'Una última cosa que se olvida: la reanimación en estos casos puede ser **más larga de lo habitual**, porque hay que esperar a que el anestésico se redistribuya. Rendirse pronto es un error.',
      ],
    },
    {
      titulo: 'Prevenir, que es lo que de verdad funciona',
      parrafos: [
        'Casi todos los casos de toxicidad comparten tres ingredientes: dosis alta, inyección en el lugar equivocado y nadie vigilando.',
        'La **dosis máxima se calcula por peso**, y en niños eso no es opcional. La ficha lo subraya para la población pediátrica [1]. Convertir porcentajes a miligramos es una cuenta que al farmacéutico le toca saber: una solución al 2 por ciento tiene 20 miligramos por mililitro.',
        'La **técnica** reduce el riesgo: aspirar antes de inyectar, fraccionar la dosis, inyectar despacio y, cuando se puede, guiarse por ecografía [4]. Aspirar no garantiza nada, porque en el caso del lactante las aspiraciones fueron negativas [4], pero sigue siendo parte del procedimiento.',
        'La **vigilancia** es tener a alguien pendiente de la persona durante y después, no solo del procedimiento. Y preguntar en voz alta cómo se siente: así aparecen el zumbido y el sabor metálico.',
        'Un caso publicado muestra por qué el cálculo no basta. Una mujer de 95 años con bupivacaína en infusión epidural, a dosis dentro de lo recomendado, desarrolló toxicidad igual: con la edad cambian el hígado, el riñón y las proteínas que transportan el medicamento [4]. Su electrocardiograma es el de la imagen.',
        'Y la **preparación**: que la emulsión lipídica esté disponible y que el equipo sepa dónde. En una encuesta a casi 370 odontólogos, solo el 14 por ciento sabía que su institución tenía emulsión lipídica, y apenas el 3 por ciento tenía un plan de respuesta escrito [2]. Eso no es un problema de conocimiento individual: es de organización.',
        'Volvamos a la llamada del odontólogo. Le dices que no espere: que suspenda, que ponga oxígeno, que llame a emergencias y que no deje solo al paciente. Le preguntas qué anestésico usó, cuánto y a qué hora, y si el consultorio tiene emulsión lipídica. Y le explicas que la lengua dormida y el zumbido no fueron ansiedad: fueron el aviso, y llegó a tiempo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Los tres que más vas a ver',
      alt: 'La lidocaína dura poco y tiene margen amplio, la bupivacaína dura mucho y es la más tóxica para el corazón, y la ropivacaína busca un punto medio.',
      columnas: ['Anestésico', 'Duración', 'Qué tener en cuenta'],
      filas: [
        ['Lidocaína', 'Corta a intermedia', 'Uso general; también en cremas y geles'],
        ['**Bupivacaína**', 'Larga', '**La más tóxica para el corazón** [1]; cuidado en niños y adultos mayores'],
        ['Ropivacaína', 'Larga', 'Menos toxicidad cardíaca que la bupivacaína'],
        ['Con adrenalina', 'Más larga', 'Menos paso a la sangre; su uso lo decide quien infiltra'],
      ],
      nota: 'Las dosis máximas se calculan por peso y dependen de la presentación. Confirma siempre con el inserto aprobado por el INVIMA.',
      fuente: 'ficha técnica de la bupivacaína [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Lengua dormida y zumbido no son nervios',
      texto: 'Hormigueo alrededor de la boca, entumecimiento de la lengua, zumbido de oídos o sabor metálico tras una infiltración son el primer aviso de toxicidad sistémica. Se suspende, se pide ayuda y no se deja sola a la persona.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'Cómo avanza la toxicidad',
      alt: 'Primero hormigueo y zumbido, después alteraciones visuales y temblores, luego convulsión y por último efectos cardíacos.',
      hitos: [
        { cuando: '1 a 3 minutos, si entró en un vaso', titulo: 'Síntomas del cerebro', texto: 'Hormigueo, lengua dormida, mareo, zumbido [1].', tono: 'alerta' },
        { cuando: 'Enseguida', titulo: 'Señales de alarma', texto: 'Visión alterada y temblores musculares: anuncian la convulsión [1].', tono: 'alto' },
        { cuando: 'Minutos', titulo: 'Convulsión', texto: 'Después, falta de oxígeno y acidosis, que empeoran todo [1].', tono: 'alto' },
        { cuando: 'Puede ser lo primero', titulo: 'Efectos cardíacos', texto: 'Hipotensión, bradicardia, arritmias y paro, a veces sin aviso previo [1].', tono: 'alto' },
        { cuando: '20 a 30 minutos', titulo: 'Pico tardío', texto: 'Cuando fue por absorción y no por inyección directa [1].', tono: 'normal' },
      ],
      fuente: 'ficha técnica de la bupivacaína, secciones 4.4 y 4.9 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Sospecha de toxicidad tras una infiltración',
      alt: 'Se suspende, se busca ayuda, se sostienen vía aérea y oxígeno, y se usa emulsión lipídica si hay compromiso grave.',
      preguntas: [
        { pregunta: '¿Hay convulsión, pérdida de conciencia o alteración del ritmo cardíaco?', respuestas: [
          { cuando: 'Sí', hacer: 'Emergencias, reanimación y emulsión lipídica según protocolo [2].', tono: 'alto' },
          { cuando: 'No, pero hay zumbido, lengua dormida o visión alterada', hacer: 'Suspender, oxígeno, vigilar de cerca y pedir ayuda.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Se sabe qué anestésico, cuánta dosis y a qué hora?', respuestas: [
          { cuando: 'No', hacer: 'Reunir esos datos ya: cambian el pronóstico y el manejo.', tono: 'alerta', sigue: true },
          { cuando: 'Sí', hacer: 'Vigilar al menos durante la media hora siguiente.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Hay emulsión lipídica disponible y alguien sabe dónde está?', respuestas: [
          { cuando: 'No', hacer: 'Es un problema del servicio: hay que resolverlo antes del próximo procedimiento [2].', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Confirmar el protocolo escrito y las dosis con quien lo administra.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con la ficha técnica [1] y la revisión de emulsión lipídica [2].',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Dos minutos después de una infiltración dental, el paciente dice que tiene la lengua dormida y un zumbido. ¿Qué es lo más probable?',
      opciones: [
        { texto: 'Ansiedad por el procedimiento, que es muy frecuente.', correcta: false, retro: 'La ficha advierte justamente contra esa confusión: esos signos preceden a la convulsión [1].' },
        { texto: 'El primer aviso de toxicidad sistémica por el anestésico.', correcta: true, retro: 'Es la secuencia descrita, y el tiempo encaja con una inyección intravascular accidental [1].' },
        { texto: 'Una alergia al anestésico.', correcta: false, retro: 'La alergia verdadera es rara y se manifiesta distinto, con brote, hinchazón o broncoespasmo.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Un bebé sufre un paro cardíaco tras un bloqueo con bupivacaína, sin haber tenido antes ningún síntoma neurológico. ¿Es posible?',
      opciones: [
        { texto: 'No, porque siempre aparecen antes los síntomas del cerebro.', correcta: false, retro: 'La ficha señala que a veces el paro ocurre sin síntomas previos [1], y en niños es la presentación típica [4].' },
        { texto: 'Sí: en pediatría es lo habitual.', correcta: true, retro: 'Así ocurrió en el caso publicado de un lactante tras un bloqueo caudal [4].' },
        { texto: 'Solo si el anestésico estaba vencido.', correcta: false, retro: 'No tiene que ver con el estado del producto, sino con la dosis y la absorción.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Repasa un medicamento que bloquea sodio', texto: 'Cómo actúa y qué vigilar en un medicamento que también cierra canales de sodio del corazón.', boton: 'Consultar la ficha', ruta: '/vademecum/clonazepam' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas sobre farmacología general y seguridad del paciente, con respuestas razonadas.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'De porcentaje a miligramos',
    enunciado: 'Te preguntan cuántos miligramos hay en 10 mililitros de lidocaína al 2 por ciento, y si eso es mucho para un niño de 15 kilos. No tienes que decidir la dosis, pero sí dar los números correctos.',
    pasos: [
      { titulo: 'Traduce el porcentaje', accion: 'Al 2 por ciento son 2 gramos por 100 mililitros, es decir 20 miligramos por mililitro.', porque: 'Es la conversión que más errores causa en la práctica.' },
      { titulo: 'Calcula el total', accion: '10 mililitros por 20 miligramos son 200 miligramos.', porque: 'La dosis se compara siempre en miligramos, no en mililitros.' },
      { titulo: 'Relaciónalo con el peso', accion: '200 entre 15 kilos son algo más de 13 miligramos por kilo.', porque: 'Las dosis máximas de anestésicos locales se expresan por kilo.' },
      { titulo: 'Ubica el dato en su contexto', accion: 'Señalas que esa cifra supera con holgura los límites habituales y que en niños la ficha pide precaución especial [1].', porque: 'Los niños tienen más probabilidad de toxicidad sistémica [1].' },
      { titulo: 'Entrega el número, no la decisión', accion: 'Le das el cálculo a quien va a infiltrar y preguntas qué volumen tenía previsto.', porque: 'Tu papel es que nadie trabaje con cifras equivocadas.' },
    ],
    conclusion: 'Una conversión de treinta segundos puede ser la diferencia entre una extracción tranquila y una reanimación.',
  },
  practica: {
    titulo: 'La crema que se puso de más', objetivo: [2,3],
    enunciado: 'Una mujer de 34 años se aplicó una crema anestésica en casi todo el cuerpo antes de una depilación láser, la cubrió con plástico y la dejó varias horas. Llega mareada, con hormigueo en la boca y sabor metálico. Está consciente y orientada.',
    preguntas: ['¿Qué está pasando?', '¿Por qué una crema puede causar esto?', '¿Qué haces?'],
    pistas: ['Fíjate en los síntomas y en el orden.', 'Piensa en superficie, oclusión y tiempo.', 'Está estable, pero no es para esperar en casa.'],
    solucion: [
      '**Toxicidad sistémica por anestésico local.** El hormigueo perioral, el sabor metálico y el mareo son los primeros signos descritos [1].',
      '**Porque la piel absorbe.** Mucha superficie, el plástico que ocluye y varias horas aumentan el paso a la sangre. Aquí el pico puede ser tardío, a los 20 o 30 minutos o más [1].',
      '**La remites de inmediato** a un servicio de urgencias, con el envase. Le pides retirar la crema y lavar la zona. Explicas que no es alergia y que, aunque esté estable, el cuadro puede progresar.',
    ],
  },
  caso: {
    titulo: 'El bloqueo en el consultorio', objetivo: [3],
    contexto: 'Un consultorio quiere empezar a hacer bloqueos con bupivacaína para procedimientos menores. Te consultan como farmacéutico qué deben tener disponible. Tienen oxígeno y un desfibrilador.',
    pregunta: '¿Qué les dices que falta?',
    opciones: [
      { texto: 'Nada más, porque con el oxígeno y el desfibrilador ya están cubiertos.', correcta: false, retro: 'Falta el tratamiento específico de la toxicidad por anestésicos locales.' },
      { texto: 'Emulsión lipídica, con protocolo escrito.', correcta: true, retro: 'Es el tratamiento específico [2], y la ficha pide que todo esté disponible antes de iniciar un bloqueo [1].' },
      { texto: 'Un antídoto específico para la bupivacaína.', correcta: false, retro: 'No existe un antídoto que la neutralice; lo que hay es la emulsión lipídica y el soporte.' },
      { texto: 'Solo una ambulancia cerca.', correcta: false, retro: 'La ayuda externa es necesaria, pero los primeros minutos los resuelve quien está ahí.' },
    ],
  },
  errores: [
    { error: 'Confundir los primeros síntomas con ansiedad.', correccion: 'La ficha lo advierte expresamente: zumbido, lengua dormida y visión alterada preceden a la convulsión [1].' },
    { error: 'Pensar que una crema anestésica no puede dar toxicidad.', correccion: 'Mucha superficie, oclusión y tiempo aumentan la absorción.' },
    { error: 'Calcular dosis en mililitros.', correccion: 'Se calcula en miligramos por kilo. Al 2 por ciento son 20 miligramos por mililitro.' },
    { error: 'Confiar en que la aspiración negativa descarta todo.', correccion: 'En el caso del lactante las aspiraciones fueron negativas y hubo toxicidad [4].' },
    { error: 'Suspender la reanimación pronto.', correccion: 'En estos casos puede necesitarse más tiempo, mientras el anestésico se redistribuye.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué bloquea un anestésico local?', respuesta: 'Los canales de sodio del nervio, así que la señal no se transmite.' },
    { objetivo: 1, pregunta: '¿Por qué funcionan peor en un tejido infectado?', respuesta: 'Porque el medio ácido ioniza la molécula y entra peor a la célula.' },
    { objetivo: 2, pregunta: '¿Cuál es el más tóxico para el corazón?', respuesta: 'La bupivacaína. Por eso en muchos bloqueos se prefiere la ropivacaína.' },
    { objetivo: 3, pregunta: 'Nombra tres síntomas tempranos de toxicidad.', respuesta: 'Hormigueo o entumecimiento de la lengua, zumbido de oídos y mareo. También sabor metálico.' },
    { objetivo: 3, pregunta: '¿En cuánto tiempo aparecen si el anestésico entró en un vaso?', respuesta: 'Entre uno y tres minutos. Si fue por absorción, el pico puede tardar 20 o 30 minutos.' },
    { objetivo: 4, pregunta: '¿Cuál es el tratamiento específico?', respuesta: 'La emulsión lipídica intravenosa, además de suspender y dar soporte vital.' },
  ],
  resumen: [
    'Los anestésicos locales **bloquean canales de sodio**: primero el dolor, después el tacto y el movimiento.',
    'La **bupivacaína** dura más y es la más tóxica para el corazón; la ropivacaína busca el punto medio.',
    'La toxicidad tiene un guion: **lengua dormida y zumbido**, luego visión alterada y temblor, luego convulsión y corazón.',
    'El tratamiento es suspender, soporte vital y **emulsión lipídica**, con reanimación prolongada si hace falta.',
    'Lo que de verdad funciona es prevenir: dosis por peso, técnica, vigilancia y tener el tratamiento disponible.',
  ],
  referencias: [
{ cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Bupivacaína Physan 5 mg/ml solución inyectable [Internet]. Madrid: AEMPS [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/57110/FT_57110.html', url: 'https://cima.aemps.es/cima/dochtml/ft/57110/FT_57110.html' },
    { cita: 'Bilvanisi S, Gülen M, Sabak M, Demiryürek Ş, Demiryürek AT. Intravenous Lipid Emulsion Therapy in Drug Overdose and Poisoning: An Updated Review. Eurasian J Med. 2024;56(3):203-10.', url: 'https://doi.org/10.5152/eurasianjmed.2024.24510' },
    { cita: 'Akhigbe E, Ezeh E, Dao B, Okoro K, Okhumale P. The Unmasking Effect: Propofol-Induced Brugada Pattern in a Critically Ill Patient. Case Rep Cardiol. 2022;2022:9226861.', url: 'https://doi.org/10.1155/2022/9226861' },
    { cita: 'Ayaz F, Arafah O, Alshibi L, Abu Shaar B. Local Anesthetic Systemic Toxicity in an Infant Following a Caudal Block: A Case Report and Review of Literature. Cureus. 2025;17(1):e77586.', url: 'https://doi.org/10.7759/cureus.77586' },
  ],
  keywords: ['anestésicos locales', 'bupivacaína', 'lidocaína', 'toxicidad sistémica por anestésicos locales', 'emulsión lipídica', 'canales de sodio', 'bloqueo nervioso', 'dosis por peso'],
};
