/**
 * Fuentes abiertas el 22-dic-2026, todas en PubMed Central.
 *
 * Texto completo (entero o las partes que se citan): Davies 2027 (consenso ADA-EASD
 * de 2026), Köhler 2026 (guía austriaca de neuropatía y pie, en alemán), Mendivil 2023,
 * Jarocki 2019 (caso del talón), Alvis-Guzman 2024 (inercia en Colombia),
 * Nogueira 2020, Al Assaf 2022 y Coutureau 2022.
 *
 * NO se pudieron abrir y por eso no se citan: los Standards of Care de la ADA 2026 y 2027,
 * la Resolución 3280 de 2018 y los informes de la Cuenta de Alto Costo. Las cifras de
 * Colombia salen de artículos que analizan ese registro, no del informe oficial.
 *
 * Colombia: el registro cuenta 3,11 casos por 100 habitantes de todas las edades; las
 * encuestas citadas por el mismo artículo hablan de 7 a 9 %. No son la misma medida.
 * El 5,4 % de control triple y la menor mortalidad vienen de un estudio observacional.
 * Coutureau informa una diferencia estandarizada (-0,67), no puntos de HbA1c.
 *
 * Cálculos: ninguno propio. Magola y las demás personas de los casos son inventadas,
 * menos el señor del talón, que es el caso publicado por Jarocki.
 */
export default {
  titulo: 'Introducción al curso: la farmacoterapia de la diabetes en Colombia y el papel del QF',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. Antes de hablar de tabletas y de insulinas, quiero contarte por qué este curso existe. Vamos a mirar cómo se controla la diabetes en Colombia, qué cambió en el tratamiento y qué puedes hacer tú desde el servicio farmacéutico. No necesitas saber nada previo. Trae la curiosidad, porque hoy todo empieza con un talón.' },
  objetivo: 'El objetivo de esta clase es que mires una fórmula de diabetes y pienses en la persona completa: qué falta, qué sobra, qué preguntar y a quién avisar.',
  gancho: {
    titulo: 'Magola viene por lo de siempre',
    texto: 'Magola tiene 58 años y vive en Montería. Hace seis años le dijeron que tenía diabetes tipo 2. Hoy viene por su metformina, como todos los meses, y tiene afán. Mientras firma, dice que dejó la pastilla de la presión porque «ya la tenía normal». Su último examen de azúcar es de hace catorce meses. Y camina raro: el zapato le está tallando, pero no le duele. La fórmula está perfecta. ¿Se la entregas y ya?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/pacientes-taller.webp', ancho: 1200, alto: 800,
      alt: 'Profesional de bata blanca conversa con un grupo de personas adultas alrededor de una mesa.',
      pie: 'Una fórmula bien despachada puede esconder tres problemas. Casi siempre salen a la luz con una pregunta.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/talon-con-ulcera-abierta.webp', ancho: 596, alto: 427,
      alt: 'Talón con una herida ancha y profunda de fondo rojo, con bordes oscuros y piel gruesa alrededor.',
      pie: 'El talón derecho de un hombre de 76 años con diabetes tipo 2. Mira el borde grueso y el fondo rojo: la herida llegaba hasta el hueso. Medía unos cinco centímetros. Él no sentía el roce, porque había perdido la sensibilidad en las piernas.',
      credito: { fuente: 'Jarocki C, Schmidt BM, Holmes CM. Clin Diabetes Endocrinol. 2019;5:14, figura 1', url: 'https://doi.org/10.1186/s40842-019-0089-4', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/talon-con-ulcera-cerrada.webp', ancho: 596, alto: 401,
      alt: 'El mismo talón con la piel cerrada, seca y descamada, sin herida abierta.',
      pie: 'Es el mismo talón, seis meses después. La piel está seca, pero cerró. Hubo antibiótico, curaciones, un zapato especial y algo que nadie había pedido antes: dejar de manejar mientras sanaba. Es una sola persona, así que no prueba qué parte del tratamiento la curó.',
      credito: { fuente: 'Jarocki C, Schmidt BM, Holmes CM. Clin Diabetes Endocrinol. 2019;5:14, figura 3', url: 'https://doi.org/10.1186/s40842-019-0089-4', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si la fórmula de Magola no tiene errores, ¿qué te hace pensar que algo anda mal?',
      respuesta: 'Tres cosas que ella dijo de pasada: suspendió la pastilla de la presión, no se mide el azúcar hace más de un año y algo le talla el pie sin dolerle. Ninguna está escrita en la fórmula.',
    },
    {
      pregunta: '¿Una buena hemoglobina glicosilada garantiza que la diabetes está bien cuidada?',
      respuesta: 'No. Es un dato muy útil, pero no revisa los pies, los ojos, el riñón ni la presión. En un momento verás un caso real donde el número estaba bien y el pie no.',
    },
  ],
  objetivos: [
    'Explicar por qué una buena hemoglobina glicosilada no basta para decir que la diabetes está bien cuidada.',
    'Describir la situación del control de la diabetes en Colombia y dónde se rompe el seguimiento.',
    'Ubicar cada familia de medicamentos según lo que aporta, además de bajar la glucosa.',
    'Decidir, frente a un hallazgo, si educas, avisas al médico o remites el mismo día.',
  ],
  conceptos: [
    { icono: 'RefreshCw', termino: 'Inercia terapéutica', definicion: 'No ajustar el tratamiento cuando la persona no llega a su meta. También es inercia no reducirlo cuando está recibiendo de más [1].' },
    { icono: 'Repeat', termino: 'Persistencia', definicion: 'Seguir tomando un tratamiento con el paso del tiempo. La toma irregular o el abandono afecta a casi la mitad de las personas con diabetes tipo 2 [1].' },
    { icono: 'GraduationCap', termino: 'Educación para el automanejo', definicion: 'Enseñanza organizada sobre comida, medición, medicamentos y prevención de complicaciones. El consenso le da el mismo peso que a elegir el medicamento [1].' },
    { icono: 'Zap', termino: 'Neuropatía diabética', definicion: 'Daño de los nervios por la diabetes. Puede arder o doler, y también puede quitar la sensibilidad sin que la persona lo note [2].' },
    { icono: 'Landmark', termino: 'Cuenta de Alto Costo', definicion: 'Fondo del sistema de salud colombiano que maneja el registro nacional de personas con diabetes, hipertensión o enfermedad renal crónica [3].' },
  ],
  mapa: {
    centro: 'La persona detrás de la fórmula',
    ramas: [
      { titulo: 'Qué falla', icono: 'AlertTriangle', nodos: ['Exámenes que no se repiten', 'Pastillas que se abandonan', 'Pies que nadie mira'] },
      { titulo: 'Qué cambió', icono: 'Sparkles', nodos: ['Bajar la glucosa', 'Proteger corazón y riñón', 'Cuidar el peso'] },
      { titulo: 'Qué preguntas', icono: 'Search', nodos: ['¿Para qué lo toma?', '¿Le funciona?', '¿Le hace daño?', '¿Lo puede tomar?'] },
      { titulo: 'Qué haces', icono: 'Route', nodos: ['Educar', 'Avisar con una propuesta', 'Remitir hoy'] },
    ],
  },
  secciones: [
    {
      titulo: 'El azúcar estaba bien y el talón no',
      parrafos: [
        'Esta historia es real y está publicada. Un hombre de 76 años tenía diabetes tipo 2 y tomaba solo metformina. Su **hemoglobina glicosilada**, el examen que resume cómo estuvo la glucosa en los últimos meses, estaba en 5,6 %. Un número que cualquiera celebraría. Y sin embargo, llevaba más de cuatro meses en curaciones por una herida en el talón que no cerraba [4].',
        '¿Por qué no cerraba? Los médicos trataron la infección, le pusieron un zapato que descargaba el talón y le hicieron curaciones diarias. Pero además le preguntaron por su vida. Y ahí apareció la pista: manejaba muchísimo. El talón que se apoya junto al acelerador era justo el de la herida.',
        'Le pidieron que no manejara mientras sanaba. En seis meses la herida cerró. Un mes después, él manejó más de catorce horas en un par de días, y la herida volvió [4]. No sentía nada, porque los nervios de sus piernas ya no avisaban.',
        'Quédate con dos ideas de este caso. La primera: el azúcar puede estar bien y la diabetes, no. La segunda: a veces lo que cambia el resultado no es un medicamento. Es **una pregunta que nadie había hecho**.',
        'Por eso los pies se revisan desde el día del diagnóstico de la diabetes tipo 2, y después cada año [2]. También los ojos, el riñón y el corazón [1]. Ese chequeo no depende de que la persona se queje. El que no siente, no se queja.',
      ],
    },
    {
      titulo: 'Colombia: muchos diagnósticos, poco seguimiento',
      parrafos: [
        'Vamos a nuestro país. Colombia tiene algo que muchos quisieran: un registro nacional de personas con diabetes. Un grupo de investigadores siguió ahí a más de un millón trescientas mil, entre 2015 y 2019. Se preguntaron algo sencillo. ¿Cuántas mantienen controlados **al mismo tiempo** el azúcar, la presión y el colesterol malo?',
        'La respuesta duele: unas 5 de cada 100 [3]. Y quienes lo lograron murieron mucho menos durante el seguimiento. Aquí toca ser honestos. El estudio observa, no reparte tratamientos al azar. Es posible que esas personas ya fueran más sanas o tuvieran mejor acceso. Aun así, el mensaje es fuerte: las tres cosas pesan, no solo el azúcar.',
        'El segundo problema es quién no aparece. Entre 2020 y 2021 el registro contaba cerca de 1.600.000 personas, unas 3 de cada 100 habitantes. Otras publicaciones calculan entre 7 y 9 [5]. Las cuentas no se hacen igual, así que no se restan sin más. Pero la distancia sugiere que hay mucha gente con diabetes **que todavía no lo sabe**, o que nadie ha registrado.',
        'Y el tercero te toca de cerca. Otro equipo revisó 616 historias de personas recién diagnosticadas, de los regímenes contributivo y subsidiado. En 9 de cada 10 hubo algún retraso o un tratamiento distinto al que pedía la guía colombiana. ¿Qué falló en el seguimiento? Casi siempre lo mismo: **nadie repitió la hemoglobina glicosilada** entre los tres y los seis meses [5].',
        'Piénsalo un momento. No faltaba un medicamento carísimo. Faltaba un examen. Y la persona pasó por la farmacia cada mes.',
      ],
    },
    {
      titulo: 'De bajar el azúcar a proteger órganos',
      parrafos: [
        'Durante décadas el plan fue casi siempre igual. Metformina primero, y cuando no alcanzaba, se sumaba otra cosa. El éxito se medía en puntos de glicosilada.',
        'Eso cambió. En 2026, las asociaciones de diabetes de Estados Unidos y de Europa publicaron un consenso conjunto. Dice que el tratamiento de la diabetes tipo 2 tiene varios frentes a la vez: la glucosa, el peso, la presión, los lípidos y la protección directa del corazón y del riñón [1].',
        '¿Y con qué se protegen? Con dos familias. Los **inhibidores de SGLT2**, que hacen salir glucosa por la orina. Y los medicamentos **basados en GLP-1**, que imitan una hormona del intestino. El consenso dice que la mayoría se beneficiaría de alguna de las dos desde temprano, a veces desde el diagnóstico [1].',
        'Ojo, eso no jubila a la metformina, ni a la insulina, ni a las demás. Cada una tiene su lugar, su precio y sus riesgos. De eso trata el resto del curso. Lo que cambió es la primera pregunta. Ya no es solo cuánto baja el azúcar. También es **qué más necesita esta persona**.',
      ],
    },
    {
      titulo: '¿De verdad cambia algo que estés tú?',
      parrafos: [
        'Buena pregunta, y tiene respuesta medida. Un análisis reunió 15 ensayos con cerca de 2.300 personas con diabetes tipo 2. Unas recibieron acompañamiento de un farmacéutico y otras la atención de siempre. Con el farmacéutico, la glicosilada bajó cerca de **un punto más**, y la presión máxima, casi cinco milímetros [6].',
        'Un punto no es poco. Pero no lo vendas como una promesa. Los estudios eran muy distintos entre sí, y el resultado variaba de uno a otro. Otra revisión, solo en atención primaria, encontró lo mismo: la glicosilada mejora cuando el farmacéutico se involucra [7].',
        '¿Qué hacían esos farmacéuticos? Nada misterioso. En los 15 ensayos educaron a la persona. En casi todos hablaron con el médico. Buscaban problemas con los medicamentos y proponían cambios por escrito [6]. En las farmacias de barrio fue igual: lo más común fue educar y aconsejar [8].',
        '¿Y cómo se ve una buena propuesta? Compara estas dos. «Paciente con diabetes, favor revisar». O esta: «Glicosilada de 9 % en enero, sin control desde entonces; propongo repetirla esta semana y pedir creatinina». La primera obliga a adivinar. La segunda se responde con un sí.',
        'Hay países donde el farmacéutico formula, y el consenso reconoce que eso puede reducir la inercia [1]. En este curso trabajamos con otro límite. Tú detectas, explicas, propones y remites. **El cambio de tratamiento lo decide quien formula.** Tu fuerza está en llegar con el dato que faltaba.',
      ],
    },
    {
      titulo: 'Cuatro preguntas para una conversación corta',
      parrafos: [
        'Volvamos al mostrador. Magola sigue ahí, con afán. No tienes una hora. Tienes tres minutos, y te alcanzan para cuatro preguntas.',
        '**¿Para qué toma cada cosa?** Así descubres lo que sobra y lo que falta. Magola dejó la pastilla de la presión porque la vio normal. Estaba normal, justamente, porque la tomaba. Nadie se lo había explicado.',
        '**¿Le está funcionando?** Se responde con un resultado y una fecha. El de ella tiene catorce meses. Sin ese dato, nadie sabe si la metformina alcanza o si hace falta algo más.',
        '**¿Le está haciendo daño?** Aquí caben los mareos, los temblores, el malestar del estómago. Y también lo que no duele. Le pides permiso para hablar del pie, y te cuenta que desde ayer la media amanece manchada.',
        '**¿Lo puede tomar y conseguir?** Recuerda que casi la mitad deja el tratamiento o lo toma a saltos. A veces es miedo a que se baje el azúcar, a veces los efectos molestos, a veces no hay cómo ir por él [1]. Regañar no arregla ninguna de las tres.',
        'Con eso ya puedes decidir. La herida del pie no espera: alguien en Montería tiene que verla hoy. La presión y el examen atrasado van en una nota al médico, con una propuesta clara. Y lo que ella no entendía, se lo explicas tú antes de que salga. La fórmula estaba perfecta. **La persona, no**. Para eso es este curso.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Mantener el control y morir menos, en el registro colombiano',
      alt: 'Quienes mantuvieron controlados la presión, el colesterol malo y la glicosilada murieron menos, y la diferencia fue mayor en quienes lograron las tres cosas.',
      eje: 'Razón de probabilidades de morir por cualquier causa. La línea es el intervalo de confianza del 95 %.',
      barras: [
        { etiqueta: 'Presión máxima menor de 130', valor: 0.42, min: 0.41, max: 0.43, rotulo: '0,42 (0,41–0,43)', tono: 'normal' },
        { etiqueta: 'Colesterol LDL menor de 100', valor: 0.28, min: 0.27, max: 0.29, rotulo: '0,28 (0,27–0,29)', tono: 'normal' },
        { etiqueta: 'HbA1c menor de 7 %', valor: 0.25, min: 0.24, max: 0.26, rotulo: '0,25 (0,24–0,26)', tono: 'normal' },
        { etiqueta: 'Las tres a la vez', valor: 0.19, min: 0.18, max: 0.21, rotulo: '0,19 (0,18–0,21)', tono: 'bien' },
      ],
      referencia: { valor: 1, texto: 'La línea punteada marca 1: la misma probabilidad que quien no mantuvo esa meta.' },
      nota: 'Es un estudio observacional: muestra una asociación. No demuestra que controlar las tres cosas reduzca las muertes en esa proporción.',
      fuente: 'Mendivil y colaboradores, 1.352.846 adultos, 2015 a 2019 [3].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Las familias que vas a conocer en el curso',
      alt: 'Los inhibidores de SGLT2 y los fármacos basados en GLP-1 protegen órganos; las sulfonilureas y la insulina pueden causar hipoglucemia.',
      columnas: ['Familia', 'Peso', '¿Hipoglucemia?', 'Lo que hay que mirar', 'Dónde se estudia'],
      filas: [
        ['Metformina', 'Casi no cambia', 'No', 'Filtración del riñón y vitamina B12', 'Unidad 2'],
        ['Inhibidores de la DPP-4', 'No cambia', 'No', 'Ajuste por riñón en varios de ellos', 'Unidad 2'],
        ['Sulfonilureas', 'Sube', '**Sí**', 'Edad, comidas y función renal', 'Unidad 2'],
        ['Inhibidores de SGLT2', 'Baja', 'No', 'Infecciones genitales y cetoacidosis', 'Unidad 3'],
        ['Basados en GLP-1', 'Baja mucho', 'No', 'Molestias del estómago al empezar', 'Unidad 3'],
        ['Insulina', 'Sube', '**Sí**', 'Técnica, dosis y qué hacer si baja', 'Unidad 4'],
      ],
      nota: 'El «no» de hipoglucemia es cuando la familia se usa sola. Acompañada de una sulfonilurea o de insulina, el riesgo aparece.',
      fuente: 'tabla 1 del consenso ADA-EASD de 2026 [1].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'Los cuatro momentos en que no puede faltar la educación',
      alt: 'La educación se ofrece al diagnóstico, cada año, cuando aparece una complicación y cuando cambia quién atiende a la persona.',
      hitos: [
        { cuando: 'Al diagnóstico', titulo: 'Entender qué tiene', texto: 'Qué es la diabetes, para qué es cada medicamento y cuándo consultar.', tono: 'normal' },
        { cuando: 'Cada año', titulo: 'Revisar lo que cambió', texto: 'Medicamentos nuevos, hábitos y exámenes pendientes.', tono: 'normal' },
        { cuando: 'Si aparece una complicación', titulo: 'Volver a empezar', texto: 'El plan del año pasado quizá ya no sirve.', tono: 'alerta' },
        { cuando: 'Si cambia de servicio', titulo: 'No perder el hilo', texto: 'Al salir del hospital o cambiar de médico se confunden dosis y fórmulas.', tono: 'alerta' },
      ],
      nota: 'Los cuatro momentos son los del consenso de 2026 [1]. Los ejemplos son de esta clase.',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'idea',
      titulo: 'El que no siente, no se queja',
      texto: 'Una persona puede perder la sensibilidad de los pies sin darse cuenta [2]. Por eso no basta con preguntar si le duele. Pregunta si ha visto ampollas, heridas o manchas en la media.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: '¿Qué hago con lo que encontré?',
      alt: 'Una señal de peligro se remite hoy; un cambio de medicamento se propone al médico; una duda se resuelve con educación.',
      preguntas: [
        { pregunta: '¿Hay algo que no puede esperar, como una herida en el pie o una hipoglucemia grave?', respuestas: [
          { cuando: 'Sí', hacer: 'Remitir hoy, confirmar a dónde va y dejarlo escrito.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pasar a los medicamentos.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Hay que agregar, quitar o cambiar un medicamento o un examen?', respuestas: [
          { cuando: 'Sí', hacer: 'Avisar al médico con el dato, la fecha y una propuesta concreta.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Mirar qué no entendió o no pudo hacer.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Le falta información, práctica o acceso?', respuestas: [
          { cuando: 'Sí', hacer: 'Explicar, pedirle que lo repita con sus palabras y buscar cómo resolver el trámite.', tono: 'normal' },
          { cuando: 'No', hacer: 'Entregar y anotar la fecha del próximo examen.', tono: 'bien' },
        ] },
      ],
      fuente: 'orden de trabajo propuesto en este curso.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un señor te muestra orgulloso su glicosilada de 6,1 %. Dice que por eso ya no necesita que le revisen los pies ni los ojos. ¿Qué le dices?',
      opciones: [
        { texto: 'Que tiene razón: con ese resultado, el daño ya no puede avanzar.', correcta: false, retro: 'El señor del talón tenía 5,6 % y una herida hasta el hueso. El daño de años anteriores no se borra con un buen examen.' },
        { texto: 'Que es una gran noticia, y que el chequeo de pies y ojos sigue cada año.', correcta: true, retro: 'Se celebra el logro y se conserva el chequeo. Las complicaciones se buscan todos los años, sienta algo o no.' },
        { texto: 'Que ese número está muy bajo y que debería dejar la metformina ya.', correcta: false, retro: 'La metformina sola no suele causar hipoglucemia. Y suspender un tratamiento no se decide en el mostrador.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una señora con diabetes tipo 2 y enfermedad renal pregunta por qué le agregaron un inhibidor de SGLT2 si su azúcar «ya iba bien». ¿Qué respuesta es mejor?',
      opciones: [
        { texto: 'Porque ayuda a proteger el riñón, además de lo que hace con el azúcar.', correcta: true, retro: 'Esa es la idea nueva: el medicamento se elige también por lo que protege, no solo por lo que baja.' },
        { texto: 'Porque la metformina ya no le sirve y hay que ir reemplazándola.', correcta: false, retro: 'Una cosa no lleva a la otra. Muchas personas usan las dos, y la metformina se revisa según la filtración del riñón.' },
        { texto: 'Debe ser un error, porque solo se usa con la glicosilada muy alta.', correcta: false, retro: 'Con enfermedad renal o cardíaca, estos medicamentos se indican por la protección, aunque el azúcar esté cerca de la meta.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'De todo lo que contó Magola, ¿qué resuelves primero?',
      opciones: [
        { texto: 'El examen atrasado, porque sin él no se puede ajustar nada.', correcta: false, retro: 'Es importante y va en la nota al médico, pero puede esperar unos días. La herida, no.' },
        { texto: 'La pastilla de la presión, y que hoy mismo la vuelva a tomar.', correcta: false, retro: 'Se le explica por qué estaba normal y se avisa al médico. Reiniciar por tu cuenta, sin saber su presión de hoy, no te corresponde.' },
        { texto: 'El pie: buscar quién le vea la herida hoy y confirmar que vaya.', correcta: true, retro: 'Una media manchada en alguien que no siente dolor es una alarma. Se remite el mismo día y se verifica que llegó.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Mira de cerca uno que protege órganos', texto: 'La dapagliflozina es un inhibidor de SGLT2. Lee para qué está indicada, además de la diabetes, y qué hay que vigilar.', boton: 'Ver la monografía', ruta: '/vademecum/dapagliflozina' },
    { titulo: 'Mide con qué llegas al curso', texto: 'Resuelve el examen de diabetes tipo 2 antes de seguir. No es para acertar todo: es para saber qué clase te va a servir más.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-diabetes-tipo-2' },
  ],
  ejemploResuelto: {
    titulo: 'Tres minutos con don Ignacio',
    enunciado: 'Don Ignacio tiene 66 años y diabetes tipo 2 desde hace diez. Recibe metformina y glimepirida. Te cuenta que casi todas las tardes, antes de comer, le da un sudor frío y se toma un café con mucho azúcar. No se lo ha dicho a nadie. Su última glicosilada es de hace nueve meses. ¿Cómo ordenas la conversación?',
    pasos: [
      { titulo: 'Pregunta para qué toma cada cosa', accion: 'Dice que las dos son «para el azúcar». No sabe que una de ellas lo puede bajar de más.', porque: 'La glimepirida es una sulfonilurea, y esa familia sí causa hipoglucemia [1]. Si no lo sabe, no conecta la pastilla con el sudor.' },
      { titulo: 'Busca una señal de peligro', accion: 'Preguntas si se ha desmayado, si ha necesitado ayuda de alguien o si maneja a esa hora. Dice que no.', porque: 'Perder el conocimiento o necesitar a otra persona cambia todo: se remite el mismo día.' },
      { titulo: 'Enseña lo que sirve hoy', accion: 'Le explicas qué es una hipoglucemia y le pides que se mida la glucosa cuando aparezca el sudor, antes de tomar el café.', porque: 'Con el número en la mano, el médico puede decidir. Y él aprende a reconocerla y a tratarla.' },
      { titulo: 'Avisa con una propuesta', accion: 'Escribes al médico: hipoglucemias probables por la tarde, glimepirida, glicosilada de hace nueve meses. Propones revisar la dosis y pedir el examen.', porque: 'Un aviso con dato, fecha y propuesta se responde más fácil que un «revisar al paciente».' },
    ],
    conclusion: 'Al otro día don Ignacio volvió con un registro: 58 mg/dL a las cinco de la tarde. El médico bajó la glimepirida y pidió la glicosilada. Todo salió de preguntarle cómo se sentía por las tardes.',
  },
  practica: {
    titulo: 'La hija de doña Enriqueta trae dos bolsas', objetivo: [2, 4],
    enunciado: 'Doña Enriqueta tiene 73 años y salió del hospital hace cuatro días. Su hija llega con dos bolsas. En una está lo que tomaba antes: metformina, glibenclamida y losartán. En la otra, lo nuevo: metformina, insulina glargina y losartán. Está dándole todo. Doña Enriqueta amaneció rara, muy dormida, y está en la casa con un nieto.',
    preguntas: [
      '¿Qué es lo primero que haces, antes de mirar las bolsas?',
      '¿Qué error hay entre las dos bolsas?',
      '¿En cuál de los cuatro momentos de la educación está doña Enriqueta, y qué se hizo mal?',
    ],
    pistas: [
      'Una persona con diabetes que usa insulina y amanece muy dormida puede tener el azúcar muy bajo.',
      'Compara nombre por nombre. Hay dos medicamentos repetidos y uno que probablemente debía salir.',
      'Repasa la línea de tiempo: uno de los momentos es el cambio de servicio.',
    ],
    solucion: [
      '**Primero, la persona.** Le pides a la hija que llame a la casa ya. Que le midan la glucosa si hay con qué y que llamen a urgencias. Muy dormida, con insulina y glibenclamida, es una hipoglucemia grave mientras no se demuestre lo contrario. No se le da nada por la boca si no puede tragar.',
      '**Después, las bolsas.** La metformina y el losartán están dobles. Y la glibenclamida se sigue dando junto con la insulina nueva. El consenso dice que al empezar insulina se suspenda la sulfonilurea [1]. Quizá en el hospital la quitaron y nadie lo explicó.',
      '**El momento.** Es un cambio de servicio: salió del hospital. Faltó una lista única que dijera qué sigue, qué entra y qué sale. Llamas a la institución, confirmas la fórmula vigente y dejas en la casa una sola lista escrita.',
      'Si empezaste ordenando las cajas, el trabajo quedó bien hecho, pero en el orden equivocado.',
    ],
  },
  caso: {
    titulo: 'La nota que nadie responde', objetivo: [2, 4],
    contexto: 'Haces seguimiento a don Alcides, de 61 años, con diabetes tipo 2 desde hace ocho meses. Toma metformina de 850 mg dos veces al día, sin falta. Su glicosilada al diagnóstico fue de 8,9 % y no se ha repetido. Se siente bien. Hace un mes escribiste al médico: «Paciente con diabetes, favor revisar». No hubo respuesta.',
    pregunta: '¿Qué haces ahora?',
    opciones: [
      { texto: 'Esperar a la cita anual, porque don Alcides se siente bien y cumple con su tratamiento.', correcta: false, retro: 'Sentirse bien no dice cómo está la glucosa. Ocho meses sin repetir el examen es justo la falla que mostró el estudio colombiano [5].' },
      { texto: 'Aconsejarle que suba la metformina a tres veces al día mientras responden.', correcta: false, retro: 'Cambiar la dosis no te corresponde, y menos sin saber cómo está su filtración renal ni su glicosilada actual.' },
      { texto: 'Escribir de nuevo: glicosilada de 8,9 % hace ocho meses, sin control; propongo repetirla y pedir creatinina.', correcta: true, retro: 'Ahora el mensaje tiene dato, fecha y propuesta. Además le explicas a don Alcides qué examen le falta, para que él también lo pida.' },
      { texto: 'Decirle que cambie de médico, porque el actual no está haciendo bien su trabajo.', correcta: false, retro: 'Rompe la confianza y no resuelve el examen. La primera nota tampoco ayudaba: no decía qué pasaba ni qué se necesitaba.' },
    ],
  },
  errores: [
    { error: 'Creer que una buena glicosilada significa que no hay complicaciones.', correccion: 'Pies, ojos, riñón y corazón se revisan cada año, aunque el número esté bien [1,2].' },
    { error: 'Suspender la pastilla de la presión porque «ya la tengo normal».', correccion: 'Está normal porque la toma. Explícalo con esas palabras y avisa al médico si ya la dejó.' },
    { error: 'Pensar que la inercia es solo no agregar medicamentos.', correccion: 'También es inercia dejar a una persona mayor con un tratamiento que le baja demasiado el azúcar [1].' },
    { error: 'Enviar notas como «favor revisar al paciente».', correccion: 'Escribe qué encontraste, con qué fecha y qué propones. Una nota que obliga a adivinar no se responde.' },
    { error: 'Preguntar «¿se toma todo juicioso?».', correccion: 'Invita a decir que sí. Mejor: «¿Cuál es la que más se le olvida?».' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'El señor del talón tenía una glicosilada de 5,6 %. ¿Qué enseña su caso?', respuesta: 'Que el azúcar bien controlada no reemplaza el examen de los pies. Había perdido la sensibilidad, y la causa salió de preguntarle cuánto manejaba.' },
    { objetivo: 1, pregunta: '¿Desde cuándo se revisan los pies en la diabetes tipo 2?', respuesta: 'Desde el diagnóstico, y luego cada año.' },
    { objetivo: 2, pregunta: 'En el registro colombiano, ¿cuántas personas mantuvieron las tres metas a la vez?', respuesta: 'Unas 5 de cada 100. Las tres metas eran glicosilada, presión máxima y colesterol LDL.' },
    { objetivo: 2, pregunta: '¿Cuál fue la falla más común del seguimiento en los recién diagnosticados?', respuesta: 'No repetir la hemoglobina glicosilada entre los tres y los seis meses, o repetirla tarde.' },
    { objetivo: 3, pregunta: '¿Qué dos familias se eligen también por proteger el corazón y el riñón?', respuesta: 'Los inhibidores de SGLT2 y los medicamentos basados en GLP-1.' },
    { objetivo: 3, pregunta: '¿Qué dos familias pueden causar hipoglucemia aunque se usen solas?', respuesta: 'Las sulfonilureas y la insulina.' },
    { objetivo: 4, pregunta: '¿Qué tres datos lleva una buena nota al médico?', respuesta: 'Lo que encontraste, la fecha del dato y lo que propones.' },
  ],
  resumen: [
    'La glicosilada es un dato valioso, pero **no mira los pies, los ojos, el riñón ni la presión**.',
    'En Colombia, unas 5 de cada 100 personas del registro mantuvieron las tres metas a la vez. En los recién diagnosticados, lo que más faltó fue **repetir el examen**.',
    'El tratamiento ya no busca solo bajar el azúcar: también **protege órganos** y cuida el peso.',
    'El acompañamiento del farmacéutico mejora la glicosilada y la presión. Funciona con educación y con propuestas al médico, **no cambiando tratamientos por su cuenta**.',
    'Cuatro preguntas: para qué lo toma, si le funciona, si le hace daño y si lo puede tomar.',
  ],
  referencias: [
    { cita: 'Davies MJ, Aroda VR, Bajaj M, ElSayed NA, Giorgino F, Green J, et al. Management of type 2 diabetes, 2026. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2027;70(1):60-116.', url: 'https://doi.org/10.1007/s00125-026-06855-7' },
    { cita: 'Köhler G, Feder A, Hochfellner D, Eichner M. Diabetische Neuropathie und diabetischer Fuß (Update 2026). Wien Klin Wochenschr. 2026;138(Suppl 4):200-12.', url: 'https://doi.org/10.1007/s00508-025-02675-8' },
    { cita: 'Mendivil CO, Amaya-Montoya M, Hernández-Vargas JA, Ramírez-García N, Herrera-Parra LJ, Guatibonza-García V, et al. Impact of metabolic control on all-cause mortality in a nationwide cohort of patients with diabetes from Colombia. Front Endocrinol (Lausanne). 2023;14:1073833.', url: 'https://doi.org/10.3389/fendo.2023.1073833' },
    { cita: 'Jarocki C, Schmidt BM, Holmes CM. Vehicle ergonomics contributing to a diabetic foot ulcer. Clin Diabetes Endocrinol. 2019;5:14.', url: 'https://doi.org/10.1186/s40842-019-0089-4' },
    { cita: 'Alvis-Guzman N, Romero M, Salcedo-Mejia F, Carrasquilla-Sotomayor M, Gómez L, Rojas MM, et al. Clinical inertia in newly diagnosed type 2 diabetes mellitus among patients attending selected healthcare institutions in Colombia. Diabetol Metab Syndr. 2024;16:42.', url: 'https://doi.org/10.1186/s13098-023-01245-0' },
    { cita: 'Nogueira M, Otuyama LJ, Rocha PA, Pinto VB. Pharmaceutical care-based interventions in type 2 diabetes mellitus: a systematic review and meta-analysis of randomized clinical trials. Einstein (Sao Paulo). 2020;18:eRW4686.', url: 'https://doi.org/10.31744/einstein_journal/2020RW4686' },
    { cita: 'Coutureau C, Slimano F, Mongaret C, Kanagaratnam L. Impact of pharmacists-led interventions in primary care for adults with type 2 diabetes on HbA1c levels: a systematic review and meta-analysis. Int J Environ Res Public Health. 2022;19(6):3156.', url: 'https://doi.org/10.3390/ijerph19063156' },
    { cita: 'Al Assaf S, Zelko R, Hanko B. The effect of interventions led by community pharmacists in primary care for adults with type 2 diabetes mellitus on therapeutic adherence and HbA1c levels: a systematic review. Int J Environ Res Public Health. 2022;19(10):6188.', url: 'https://doi.org/10.3390/ijerph19106188' },
  ],
  keywords: [
    'farmacoterapia de la diabetes', 'diabetes en Colombia', 'papel del químico farmacéutico en diabetes', 'inercia terapéutica',
    'atención farmacéutica en diabetes', 'pie diabético en la farmacia', 'HbA1c buena y complicaciones', 'Cuenta de Alto Costo diabetes',
  ],
};
