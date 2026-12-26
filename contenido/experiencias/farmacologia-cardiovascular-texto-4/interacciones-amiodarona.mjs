/**
 * Fuentes abiertas el 26-dic-2026.
 *
 * Secciones leídas en CIMA: Trangorex (4.5), Digoxina Kern Pharma (4.5), Ezetimiba/Simvastatina
 * Cinfamed (4.2, 4.4 y 4.5). Texto en PubMed Central: Șorodoc 2024 (apartado de interacciones),
 * Chiang 2020, Monoe 2020 y Rivosecchi 2025. De Michael 2025 y Fritz Hansson 2024 se citan los
 * resultados del resumen.
 *
 * NO se abrieron: los insertos aprobados por el INVIMA ni la guía europea de anticoagulantes
 * directos (EHRA 2021). El texto anterior citaba la ficha CIMA 38577, que ya no existe.
 *
 * Donde las fuentes no coinciden:
 *  - Digoxina: Șorodoc propone bajarla a la mitad; las fichas piden vigilar niveles y ajustar.
 *  - Atorvastatina: la ficha de amiodarona la pone en el grupo de riesgo junto con simvastatina.
 *  - Anticoagulantes directos: Michael encuentra más sangrado mayor (OR 1,22); los estudios son
 *    observacionales y muy distintos entre sí (I2 88 %).
 *  - Sofosbuvir: Monoe propone que la amiodarona frena la glicoproteína P; Rivosecchi lo plantea
 *    al revés. La clase dice que el mecanismo no está claro.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Interacciones de amiodarona con digoxina, estatinas y bradicardizantes',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Cardiovascular. En la clase anterior viste cómo la amiodarona se queda meses en el cuerpo. Hoy vas a ver qué les hace a sus vecinos de pastillero: la digoxina, las estatinas, los medicamentos que bajan el pulso y los anticoagulantes. Son combinaciones que verás a menudo en personas con fibrilación auricular. Casi todas se pueden manejar, si alguien las mira a tiempo.' },
  objetivo: 'El objetivo de esta clase es que reconozcas las interacciones más importantes de la amiodarona, sepas qué ajuste proponer en cada una y cuánto tiempo hay que seguir vigilando.',
  gancho: {
    titulo: 'La tableta número cinco',
    texto: 'Zoila tiene 74 años y vive en Quibdó. Lleva años con cuatro medicamentos: digoxina, bisoprolol, simvastatina de 40 miligramos y warfarina. Hace diez días le agregaron amiodarona. Nadie cambió nada más. Hoy llega al mostrador del brazo de su hija. Tiene náuseas, le duelen los muslos y le sangraron las encías al cepillarse. «Debe ser la edad», dice. Tú miras la bolsa de medicamentos sobre la mesa. ¿Por cuál empiezas?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/bloqueo-completo-con-digoxina-y-metoprolol.webp', ancho: 748, alto: 426,
      alt: 'Electrocardiograma de varias derivaciones con latidos ventriculares lentos y separados, mientras las aurículas se mueven a otro ritmo.',
      pie: 'El electrocardiograma de una mujer de 82 años que se desmayó. Las aurículas y los ventrículos laten cada uno por su lado: es un bloqueo completo. Tomaba digoxina y metoprolol a la vez, y el día anterior había vomitado. Se recuperó al suspenderlos. No recibía amiodarona. Muestra lo que puede pasar cuando se juntan varios medicamentos que frenan el corazón.',
      credito: { fuente: 'Bustea C, Radu AF, Vesa CM, et al. Life (Basel). 2025;15(2):215, figura 1', url: 'https://doi.org/10.3390/life15020215', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/pulso-de-treinta-por-digoxina-y-rinon.webp', ancho: 750, alto: 399,
      alt: 'Electrocardiograma con pocos latidos, muy separados entre sí.',
      pie: 'El electrocardiograma de una mujer de 73 años con enfermedad del riñón y digoxina de más en el cuerpo. El pulso le bajó a treinta. En su caso la causa fue un error: tomó tres tabletas creyendo que eran para el dolor. No tomaba amiodarona. La imagen muestra a dónde se puede llegar cuando la digoxina se acumula.',
      credito: { fuente: 'Williams JM, Reddy P. Cureus. 2025;17(11):e96841, figura 3', url: 'https://doi.org/10.7759/cureus.96841', licencia: 'CC BY 4.0' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/fibras-de-musculo-muertas-con-simvastatina.webp', ancho: 473, alto: 347,
      alt: 'Músculo al microscopio: fibras rosadas con varias muertas, marcadas con asteriscos, y otras dos tinciones del mismo daño.',
      pie: 'Músculo de un hombre de setenta años que tomaba simvastatina de 40 miligramos y recibió además colchicina. Cada asterisco marca una fibra muerta. Se recuperó con tratamiento. La pareja era otra, no la amiodarona, pero el daño que se quiere evitar es este.',
      credito: { fuente: 'Frydrychowicz C, Pasieka B, Pierer M, et al. J Med Case Rep. 2017;11:8, figura 1', url: 'https://doi.org/10.1186/s13256-016-1169-z', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'La dosis de digoxina de Zoila no cambió. ¿Cómo puede tener hoy más digoxina en la sangre?',
      respuesta: 'Porque cambió la salida, no la entrada. La amiodarona frena una de las bombas que sacan la digoxina del cuerpo. Con la misma tableta de siempre, el nivel sube.',
    },
    {
      pregunta: 'Si el médico suspende la amiodarona, ¿desaparecen las interacciones esa semana?',
      respuesta: 'No. Como sale de los tejidos muy despacio, puede seguir afectando a otros medicamentos durante varios meses.',
    },
  ],
  objetivos: [
    'Explicar por qué la amiodarona sube los niveles de tantos medicamentos.',
    'Proponer el ajuste y la vigilancia para la digoxina, la simvastatina y la warfarina.',
    'Reconocer las combinaciones que pueden bajar el pulso de forma peligrosa.',
    'Planear la vigilancia al empezar y al suspender la amiodarona.',
  ],
  conceptos: [
    { icono: 'Filter', termino: 'Glicoproteína P', definicion: 'Bomba que saca medicamentos de las células hacia el intestino y la orina. La amiodarona la frena [1].' },
    { icono: 'Cog', termino: 'CYP3A4 y CYP2C9', definicion: 'Enzimas del hígado que transforman medicamentos para poder eliminarlos. La amiodarona inhibe las dos [1].' },
    { icono: 'HeartPulse', termino: 'Bradicardizante', definicion: 'Medicamento que hace más lento el corazón, como un betabloqueador, el verapamilo o el diltiazem [1].' },
    { icono: 'Activity', termino: 'Rabdomiólisis', definicion: 'Destrucción grave de fibras musculares. Lo que sueltan puede dañar el riñón. Da dolor, debilidad y orina oscura.' },
    { icono: 'Droplet', termino: 'INR', definicion: 'Examen que mide cuánto tarda en coagular la sangre de quien toma warfarina. Si sube de más, aumenta el riesgo de sangrar.' },
  ],
  mapa: {
    centro: 'Amiodarona y sus vecinos',
    ramas: [
      { titulo: 'Digoxina', icono: 'HeartPulse', nodos: ['Se elimina menos', 'Bajar la dosis y medir niveles'] },
      { titulo: 'Estatinas', icono: 'Activity', nodos: ['Riesgo para el músculo', 'Simvastatina: máximo 20 mg', 'Mejor una que no use CYP3A4'] },
      { titulo: 'Pulso lento', icono: 'AlertTriangle', nodos: ['Betabloqueadores', 'Verapamilo y diltiazem', 'Sofosbuvir'] },
      { titulo: 'Anticoagulantes', icono: 'Droplet', nodos: ['Warfarina: más controles de INR', 'Directos: vigilar el sangrado'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un vecino que tapa las salidas',
      parrafos: [
        'Piensa en el cuerpo como un edificio. Cada medicamento entra, hace su trabajo y sale. Para salir hay varias puertas. Unas son enzimas del hígado, que transforman el medicamento. Otra es una bomba, la **glicoproteína P**, que lo empuja hacia el intestino y la orina.',
        'La amiodarona se para en varias de esas puertas a la vez. Frena la glicoproteína P y también varias enzimas: CYP3A4, CYP2C9, CYP2D6 y otras dos [1]. Su metabolito, que también dura meses, hace lo mismo.',
        'El resultado es fácil de imaginar. La persona toma la misma dosis de siempre, pero **sale menos medicamento del que entra**. El nivel sube sin que nadie haya cambiado la fórmula.',
        'Hay una segunda clase de choque, que no depende de las puertas. La amiodarona hace más lento el corazón. Si otro medicamento hace lo mismo, los dos efectos se suman [1]. Aquí los niveles en sangre pueden estar perfectos, y el pulso no.',
      ],
    },
    {
      titulo: 'Digoxina: los dos choques al tiempo',
      parrafos: [
        'Empecemos por la pareja más delicada. La digoxina sale por la glicoproteína P. Cuando llega la amiodarona, sale menos y se acumula [2]. Además, las dos hacen más lento el paso de la corriente por el corazón [1]. Es decir, chocan de las dos maneras.',
        'Y la digoxina no perdona. La dosis que ayuda está muy cerca de la que intoxica. Las señales tempranas parecen poca cosa: **falta de apetito, náuseas, vómito, cansancio y cambios en la visión**. Es fácil culpar a la comida o a la edad.',
        '¿Qué se propone? Una revisión de 2024 recomienda **bajar la digoxina a la mitad** al empezar la amiodarona, y medir su nivel [2]. La ficha técnica no da una cifra. Pide medir niveles, tomar electrocardiograma, buscar señales de intoxicación y ajustar si hace falta [1]. Las dos ideas se llevan bien. Lo que no se vale es no hacer nada.',
        'También conviene hacer una pregunta previa: ¿todavía necesita las dos? En Taiwán compararon a personas con fibrilación auricular que tomaban digoxina sola o con amiodarona. En el grupo de la combinación hubo más muertes [3]. Eso no prueba que la culpa sea de la mezcla, porque quizá eran personas más enfermas. Sí es una buena razón para que el médico revise si hacen falta ambas.',
      ],
    },
    {
      titulo: 'Estatinas: el músculo avisa',
      parrafos: [
        'La simvastatina, la lovastatina y la atorvastatina salen por la enzima CYP3A4. Con la amiodarona en esa puerta, su nivel puede subir, y con él el riesgo de daño muscular [1].',
        'Con la simvastatina hay un número que debes recordar. **No se pasa de 20 miligramos al día** si la persona toma amiodarona [4]. En un estudio con dosis de 80, seis de cada cien personas que tomaban las dos tuvieron daño muscular [4]. Zoila toma 40. Está en el doble del tope desde hace diez días.',
        'La otra salida es cambiar de estatina. La ficha de la amiodarona recomienda **una que no use CYP3A4** [1]. La revisión de 2024 prefiere la pravastatina antes que la simvastatina [2]. ¿Y la atorvastatina? Sigue en la lista de precaución. No tiene un tope escrito en esa ficha, así que el médico decide según la dosis y el riesgo.',
        'En el mostrador la pregunta es sencilla: «¿Le duelen los músculos sin haber hecho ejercicio?». Si hay dolor con **debilidad u orina oscura**, no se espera al control. Necesita valoración ese mismo día.',
        'Un cuidado más. No le digas a la persona que deje la estatina y ya. La necesita para proteger el corazón. Lo que se busca es la estatina y la dosis correctas para vivir con la amiodarona.',
      ],
    },
    {
      titulo: 'Cuando todos frenan el mismo carro',
      parrafos: [
        'Un carro con un freno se detiene bien. Con tres personas pisando el freno al mismo tiempo, se queda parado en la mitad de la vía. Algo parecido pasa con el pulso.',
        'La ficha técnica **no recomienda** combinar la amiodarona con betabloqueadores, ni con verapamilo o diltiazem [1]. La vida real es más complicada. Hay personas con el corazón débil que necesitan el betabloqueador, y el médico decide mantenerlo. Entonces la combinación no se prohíbe desde el mostrador. Se confirma que fue pensada, y se vigila.',
        'Vigilar quiere decir tomar el pulso y preguntar. ¿Se marea? ¿Se ha desmayado? ¿Se cansa más que antes? Un desmayo va a urgencias. No olvides **las gotas de timolol para el glaucoma**. También son un betabloqueador, y casi nadie las menciona.',
        'Hay un invitado inesperado: el sofosbuvir, para la hepatitis C. Un hombre de más de setenta años llevaba tres con amiodarona. Al segundo día de sofosbuvir se desmayó, una hora después de la tableta. Tenía el pulso en 38 [5]. En un grupo pequeño de trasplantados que recibió las dos cosas, siete de once tuvieron el pulso bajo. Seis de esos siete tomaban además un betabloqueador [6].',
        'Cómo ocurre todavía se discute. Qué hacer está más claro: buscar otro tratamiento para la hepatitis. Si no es posible, se empieza con **vigilancia del corazón** [1]. Por eso, ante una fórmula de sofosbuvir, pregunta siempre por la amiodarona. También por la que se dejó hace meses.',
      ],
    },
    {
      titulo: 'Anticoagulantes: la encía de Zoila',
      parrafos: [
        'Quien tiene fibrilación auricular suele tomar un anticoagulante. Por eso esta pareja la vas a encontrar muchas veces.',
        'La warfarina sale por CYP2C9, otra de las puertas ocupadas. Más de un tercio de las personas que empiezan amiodarona quedan demasiado anticoaguladas **en las primeras tres semanas** [2]. En promedio, la dosis de warfarina termina entre 25 y 33 por ciento menor [2]. Ese ajuste lo guía el INR, medido más seguido, tanto al empezar como después de suspender [1].',
        '¿Y los anticoagulantes directos, como el apixabán? Al reunir nueve estudios, quienes también tomaban amiodarona tuvieron algo más de sangrados mayores [7]. El aumento fue pequeño y los estudios eran muy distintos entre sí. En Suecia, con amiodarona de por medio, el apixabán y la warfarina tuvieron tasas parecidas de sangrado mayor [8].',
        'La conclusión práctica es prudente. No se suspende el anticoagulante por miedo, porque evita accidentes cerebrovasculares. Se revisan la dosis, el riñón y los otros medicamentos que hacen sangrar, como los antiinflamatorios. Con el dabigatrán puede hacer falta un ajuste [1].',
      ],
    },
    {
      titulo: 'Empezar, seguir y también soltar',
      parrafos: [
        'Ya tienes las piezas. Falta ordenarlas en el tiempo, porque una interacción de la amiodarona no ocurre un solo día.',
        '**Antes de la primera tableta** se mira la lista completa. Es el mejor momento para corregir la simvastatina, decidir qué pasa con la digoxina y programar el INR. **Durante las primeras semanas** se busca lo que cambió: pulso, músculos, sangrado, apetito y visión.',
        'La parte que más se olvida es la última. Al **suspender** la amiodarona, las puertas se abren poco a poco, a lo largo de meses [1]. La warfarina que se había bajado puede quedarse corta. La digoxina también. Si nadie vuelve a medir, la persona queda sin la protección que necesita.',
        'Volvamos a Zoila. ¿Por cuál empiezas? Por ella, no por la bolsa. Le tomas el pulso: 44. Náuseas con pulso lento, en alguien que toma digoxina, bisoprolol y amiodarona, es una urgencia. Le explicas a la hija que debe ir hoy mismo, con todas las cajas. Llamas al servicio de urgencias y escribes tres líneas: digoxina sin ajustar, simvastatina de 40 con dolor muscular, warfarina con sangrado y sin INR reciente. No era la edad. Eran cuatro vecinos viejos y una recién llegada.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Qué puerta tapa la amiodarona',
      alt: 'La amiodarona frena la glicoproteína P y las enzimas CYP3A4, CYP2C9 y CYP2D6, y sube los niveles de los medicamentos que salen por ellas.',
      columnas: ['Puerta', 'Medicamentos que se acumulan', 'Lo que puedes ver'],
      filas: [
        ['Glicoproteína P', 'Digoxina, dabigatrán', 'Náuseas y pulso lento; sangrado'],
        ['CYP3A4', 'Simvastatina, lovastatina, atorvastatina, ciclosporina, colchicina', 'Dolor muscular; toxicidad de cada uno'],
        ['CYP2C9', 'Warfarina, fenitoína', 'INR alto; mareo e inestabilidad'],
        ['CYP2D6', 'Flecainida', 'Alteraciones del ritmo'],
      ],
      fuente: 'ficha técnica de la amiodarona [1]. La última columna resume efectos conocidos de cada medicamento.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'Amiodarona, digoxina y náuseas',
      texto: 'No se trata como una indigestión. Se toma el pulso y se remite ese mismo día. Si hay pulso muy lento, desmayo, confusión o visión alterada, va a urgencias.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Qué proponerle al médico',
      alt: 'Digoxina a la mitad con niveles; simvastatina máximo 20 miligramos; warfarina con INR frecuente; betabloqueador solo con vigilancia; sofosbuvir, buscar alternativa.',
      columnas: ['Toma amiodarona y además…', 'Propón', 'Vigila'],
      filas: [
        ['Digoxina', 'Revisar si la necesita; bajarla a la mitad [2]', 'Nivel de digoxina, potasio, riñón, pulso y electrocardiograma'],
        ['Simvastatina', '**Máximo 20 mg al día** [4], o cambiar de estatina', 'Dolor o debilidad muscular; CK si hay síntomas'],
        ['Atorvastatina o lovastatina', 'Valorar una estatina que no use CYP3A4 [1]', 'Dolor o debilidad muscular'],
        ['Betabloqueador, verapamilo o diltiazem', 'Confirmar que la combinación fue pensada', 'Pulso, mareo y desmayos'],
        ['Warfarina', 'INR más seguido; suele bajar entre 25 y 33 % [2]', 'INR y sangrado, al empezar y al suspender'],
        ['Anticoagulante directo', 'Verificar dosis y función del riñón', 'Sangrado y otros medicamentos que lo aumentan'],
        ['Sofosbuvir', '**Buscar otra opción** o vigilar el corazón [1]', 'Pulso y desmayos desde la primera dosis'],
      ],
      nota: 'Los ajustes los decide quien formula. Confirma siempre con el inserto aprobado por el INVIMA y el protocolo de tu institución.',
      fuente: 'elaborado con las fichas técnicas [1,4] y una revisión de 2024 [2].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 6,
      titulo: 'La interacción dura más que la fórmula',
      alt: 'Antes de empezar se revisa la lista; en las primeras tres semanas sube el INR; en cada control se pregunta por cambios; al suspender, el efecto sigue varios meses.',
      hitos: [
        { cuando: 'Antes de empezar', titulo: 'Revisar la lista', texto: 'Digoxina, estatina, anticoagulante y todo lo que baje el pulso.', tono: 'bien' },
        { cuando: 'Primeras 3 semanas', titulo: 'Los cambios fuertes', texto: 'Más de un tercio de quienes toman warfarina queda con exceso de efecto.', tono: 'alto' },
        { cuando: 'En cada control', titulo: 'Volver a preguntar', texto: 'Medicamentos nuevos, pulso, músculos y sangrado.', tono: 'normal' },
        { cuando: 'Meses después de suspender', titulo: 'Soltar despacio', texto: 'Las dosis que se bajaron pueden quedarse cortas.', tono: 'alerta' },
      ],
      fuente: 'ficha técnica [1] y revisión de Șorodoc y colaboradores [2].',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: 'Llega una fórmula nueva de amiodarona',
      alt: 'Primero se descartan señales de alarma, después se busca digoxina, simvastatina o warfarina y al final otros medicamentos que bajen el pulso.',
      preguntas: [
        { pregunta: '¿Tiene desmayos, pulso muy lento, sangrado que no para u orina oscura con dolor muscular?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias, con la lista completa de medicamentos.', tono: 'alto' },
          { cuando: 'No', hacer: 'Revisar la lista de medicamentos.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Toma digoxina, warfarina o más de 20 mg de simvastatina?', respuestas: [
          { cuando: 'Sí', hacer: 'Llamar a quien formuló antes de entregar y proponer el ajuste.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Buscar medicamentos que bajen el pulso.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Usa betabloqueador, verapamilo, diltiazem, gotas de timolol o sofosbuvir?', respuestas: [
          { cuando: 'Sí', hacer: 'Confirmar con el médico que la combinación fue pensada y cómo se vigila. Con sofosbuvir, antes de entregar.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Entregar, explicar las señales de alarma y anotar el próximo control.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con las fichas técnicas [1,4].',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un hombre toma simvastatina de 40 miligramos y hoy le formularon amiodarona. No tiene síntomas. ¿Qué haces?',
      opciones: [
        { texto: 'Entregar las dos y pedirle que avise si le duelen los músculos.', correcta: false, retro: 'Avisar está bien, pero ya sabes que la dosis supera el tope de 20 miligramos. Se corrige antes.' },
        { texto: 'Llamar al médico para bajar la simvastatina o cambiar de estatina.', correcta: true, retro: 'El tope con amiodarona es de 20 miligramos al día. También sirve una estatina que no use CYP3A4.' },
        { texto: 'Decirle que suspenda la estatina mientras tome la amiodarona.', correcta: false, retro: 'Quedaría sin protección para el corazón durante meses. Se ajusta, no se abandona.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'A una mujer con warfarina le suspendieron la amiodarona ayer. Su INR está en rango. ¿Qué sigue?',
      opciones: [
        { texto: 'Volver hoy mismo a la dosis de warfarina que tomaba antes.', correcta: false, retro: 'La amiodarona sigue en los tejidos. Subir de golpe la dosis puede hacerla sangrar.' },
        { texto: 'Nada especial, porque el INR salió bien y ya la dejó.', correcta: false, retro: 'El INR de hoy todavía refleja la presencia de la amiodarona. Va a cambiar en los próximos meses.' },
        { texto: 'Mantener controles de INR frecuentes durante los próximos meses.', correcta: true, retro: 'El efecto se va despacio. La dosis de warfarina se sube poco a poco, según el INR.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Practica con un paciente completo', texto: 'Un caso de fibrilación auricular con preguntas y la explicación de cada respuesta.', boton: 'Resolver el caso', ruta: '/casos-clinicos/fibrilacion-auricular' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de nivel avanzado sobre los medicamentos del corazón, con respuestas razonadas.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: 'La lista de don Hernando',
    enunciado: 'Don Hernando tiene 69 años y fibrilación auricular. Hoy le formularon amiodarona. Ya toma warfarina, atorvastatina de 20 miligramos y unas gotas para el glaucoma. Se siente bien. Su pulso es de 66 y su último INR, de hace tres semanas, fue de 2,6.',
    pasos: [
      { titulo: 'Pregunta qué gotas son', accion: 'Son de timolol. Lo anotas en la lista y se lo cuentas al médico.', porque: 'Es un betabloqueador. Parte llega a la sangre y se suma al efecto de la amiodarona sobre el pulso.' },
      { titulo: 'Programa el INR', accion: 'Propones medirlo en los primeros días y repetirlo cada semana al comienzo.', porque: 'Más de un tercio de las personas queda con exceso de efecto en las primeras tres semanas [2].' },
      { titulo: 'Revisa la estatina', accion: 'Preguntas al médico si prefiere mantener la atorvastatina o cambiarla por una que no use CYP3A4.', porque: 'La ficha de la amiodarona la incluye entre las que aumentan el riesgo muscular [1].' },
      { titulo: 'Enseña las alarmas', accion: 'Le explicas qué hacer si sangra, se desmaya, o le duelen los músculos con debilidad u orina oscura.', porque: 'Entre un control y otro, él es quien primero nota el cambio.' },
      { titulo: 'Deja escrita la fecha', accion: 'Anotas el día en que empezó y pides que también se anote el día en que termine.', porque: 'La interacción continúa varios meses después de la última tableta [1].' },
    ],
    conclusion: 'Nada de lo que tomaba estaba prohibido. Lo que faltaba era un plan: un INR cercano, unas gotas que nadie había contado y una decisión consciente sobre la estatina.',
  },
  practica: {
    titulo: 'El tratamiento nuevo de Marleny', objetivo: [3, 4],
    enunciado: 'Marleny tiene 61 años. Le formularon sofosbuvir con velpatasvir para la hepatitis C. En su lista aparecen carvedilol y losartán. Le preguntas por medicamentos anteriores y recuerda: «Tomé amiodarona casi dos años, pero la dejé hace mes y medio». El médico que trata la hepatitis no lo sabe.',
    preguntas: ['¿Importa una amiodarona que ya dejó?', '¿Qué puede pasar al empezar el sofosbuvir, y qué lo empeora en su caso?', '¿Qué haces antes de entregar?'],
    pistas: ['Piensa en cuánto tarda en salir de los tejidos.', 'Mira la lista: hay otro medicamento que baja el pulso.', 'El tratamiento de la hepatitis es importante, pero puede esperar una llamada.'],
    solucion: [
      '**Sí importa.** A las seis semanas todavía puede quedar amiodarona, y sus interacciones duran varios meses [1].',
      '**Pulso muy lento.** Puede aparecer muy pronto. En un caso publicado, el desmayo ocurrió al segundo día [5]. El carvedilol también frena el corazón y empeora el panorama.',
      '**Antes de entregar.** Llamas al médico y le cuentas las fechas. Entre los dos valoran otro tratamiento o un comienzo con vigilancia del corazón. A Marleny le explicas que no perdió el tratamiento: solo se va a empezar de forma segura.',
    ],
  },
  caso: {
    titulo: 'Una digoxina «en el rango»', objetivo: [2, 3],
    contexto: 'Aristides tiene 77 años y falla cardíaca. Toma digoxina hace seis años. Empezó amiodarona hace tres semanas sin ajustar nada. Desde el lunes no quiere comer y ha vomitado dos veces. Su pulso es de 48. Su hija muestra un nivel de digoxina normal, pero es de hace dos meses.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Tranquilizarlos, porque el nivel de digoxina salió dentro del rango.', correcta: false, retro: 'Ese examen es anterior a la amiodarona. Ya no describe lo que tiene hoy en la sangre.' },
      { texto: 'Remitirlo hoy a urgencias con la sospecha escrita de exceso de digoxina.', correcta: true, retro: 'Vómito y pulso lento, tres semanas después de sumar amiodarona, obligan a descartarlo. Necesita nivel de digoxina, potasio, función del riñón y electrocardiograma.' },
      { texto: 'Recomendar la mitad de la digoxina desde mañana y un control en ocho días.', correcta: false, retro: 'Bajarla a la mitad es una medida para el comienzo, sin síntomas. Con vómito y pulso de 48 ya no alcanza.' },
      { texto: 'Darle algo para el vómito y pedirle que tome bastante líquido.', correcta: false, retro: 'Taparía la señal más temprana. Además, el vómito puede bajarle el potasio y empeorar todo.' },
    ],
  },
  errores: [
    { error: 'Mirar solo la fórmula nueva y no la lista completa.', correccion: 'La amiodarona afecta a medicamentos que llevaban años sin dar problemas. Se revisa todo, también las gotas.' },
    { error: 'Dejar la simvastatina en 40 miligramos porque «siempre la ha tolerado».', correccion: 'La toleraba sin amiodarona. Con ella, el tope es de 20 al día [4].' },
    { error: 'Confiar en un nivel de digoxina o un INR tomados antes de la amiodarona.', correccion: 'Esos resultados describen otra situación. Se repiten.' },
    { error: 'Suspender el anticoagulante por miedo a la interacción.', correccion: 'Protege de un accidente cerebrovascular. Se vigila y se ajusta con el médico.' },
    { error: 'Dar por terminada la interacción el día en que se suspende la amiodarona.', correccion: 'Puede seguir varios meses [1]. Al soltarla también hay que medir.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué sube la digoxina si nadie cambió su dosis?', respuesta: 'Porque la amiodarona frena la glicoproteína P, la bomba que ayuda a eliminarla.' },
    { objetivo: 2, pregunta: '¿Cuál es el tope de simvastatina con amiodarona?', respuesta: 'Veinte miligramos al día. La alternativa es una estatina que no use CYP3A4.' },
    { objetivo: 2, pregunta: '¿En qué momento sube más el riesgo con la warfarina?', respuesta: 'En las primeras tres semanas. Por eso el INR se mide más seguido desde el comienzo.' },
    { objetivo: 3, pregunta: '¿Qué gotas para los ojos pueden bajar el pulso?', respuesta: 'Las de timolol. Son un betabloqueador y una parte llega a la sangre.' },
    { objetivo: 3, pregunta: 'Te llega una fórmula de sofosbuvir. ¿Qué preguntas?', respuesta: 'Si toma amiodarona, o si la tomó en los últimos meses.' },
    { objetivo: 4, pregunta: '¿Qué se vigila al suspender la amiodarona?', respuesta: 'Lo mismo que al empezar. Las dosis que se bajaron pueden quedarse cortas con los meses.' },
  ],
  resumen: [
    'La amiodarona **tapa las salidas** de otros medicamentos y además hace más lento el corazón.',
    '**Digoxina:** se propone bajarla a la mitad y medir niveles. Náuseas con pulso lento son una alarma.',
    '**Simvastatina:** no más de 20 miligramos al día, o cambiar de estatina.',
    '**Pulso:** cuidado con betabloqueadores, verapamilo, diltiazem, gotas de timolol y, sobre todo, sofosbuvir.',
    '**Warfarina:** INR más seguido al empezar y también al suspender. La interacción dura meses.',
  ],
  referencias: [
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Trangorex 200 mg comprimidos [Internet]. Madrid: AEMPS; 2022 [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/48048/FT_48048.html', url: 'https://cima.aemps.es/cima/dochtml/ft/48048/FT_48048.html' },
    { cita: 'Șorodoc V, Indrei L, Dobroghii C, Asaftei A, Ceasovschih A, Constantin M, et al. Amiodarone Therapy: Updated Practical Insights. J Clin Med. 2024;13(20):6094.', url: 'https://doi.org/10.3390/jcm13206094' },
    { cita: 'Chiang JY, Chen PC, Yang YH, Chang CH, Chu FY, Chen JJ, et al. Digoxin-amiodarone Combination is Associated With Excess All-cause Mortality in Patients With Atrial Fibrillation. Sci Rep. 2020;10:4101.', url: 'https://doi.org/10.1038/s41598-020-61065-4' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Ezetimiba/Simvastatina Cinfamed 10 mg/20 mg comprimidos EFG [Internet]. Madrid: AEMPS; 2023 [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/82799/FT_82799.html', url: 'https://cima.aemps.es/cima/dochtml/ft/82799/FT_82799.html' },
    { cita: 'Monoe C, Shimizu H, Kitaguchi K, Funakoshi H. Severe Bradycardia Induced by Sofosbuvir and Amiodarone which Resolved after the Discontinuation of Both Drugs. Intern Med. 2020;59(20):2619-22.', url: 'https://doi.org/10.2169/internalmedicine.4488-20' },
    { cita: 'Rivosecchi RM, Sanchez PG, Sacha LM, Horn ET, Keebler M, Silveira FP. A single center experience of concomitant administration of sofosbuvir/velpatasvir and amiodarone after heart and lung transplantation. JHLT Open. 2025;9:100279.', url: 'https://doi.org/10.1016/j.jhlto.2025.100279' },
    { cita: 'Michael F, Quevillon T, Maisonneuve S, Jackevicius CA, Crystal E, Parkash R, et al. Risk of bleeding with the concurrent use of amiodarone and DOACs: a systematic review and meta-analysis. Eur Heart J Cardiovasc Pharmacother. 2025;11(3):241-50.', url: 'https://doi.org/10.1093/ehjcvp/pvae097' },
    { cita: 'Fritz Hansson A, Modica A, Renlund H, Christersson C, Held C, Batra G. Major bleeding in patients with atrial fibrillation treated with apixaban versus warfarin in combination with amiodarone: nationwide cohort study. Open Heart. 2024;11(1):e002555.', url: 'https://doi.org/10.1136/openhrt-2023-002555' },
  ],
  keywords: [
    'interacciones de amiodarona', 'amiodarona y digoxina', 'amiodarona y simvastatina', 'amiodarona y warfarina',
    'amiodarona y betabloqueadores', 'amiodarona y sofosbuvir', 'amiodarona y apixabán', 'amiodarona glicoproteína P',
  ],
};
