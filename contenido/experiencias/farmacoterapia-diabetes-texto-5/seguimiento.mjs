/**
 * Fuentes consultadas el 22-dic-2026 en PubMed.
 *
 * Solo el resumen: Valladales-Restrepo 2026 (Colombia, método Dáder), Amariles 2012
 * (EMDADER-CV), Al-Babtain 2022, Armando 2005, Fontana Raspanti 2003, Presley 2019
 * y Dziewierz 2026.
 *
 * NO SE PUDIERON ABRIR las normas colombianas del servicio farmacéutico (Decreto 780
 * de 2016, Resolución 1403 de 2007 y Resolución 3100 de 2019): los sitios del
 * Ministerio, la Función Pública y el INVIMA no abren desde el entorno de trabajo.
 * Por eso la clase no cita artículos, plazos ni requisitos, y pide consultar el
 * texto vigente. El calendario de seguimiento y el modelo de nota son propuestas
 * de esta clase, no exigencias de una norma.
 *
 * Los casos son inventados.
 */
export default {
  titulo: 'Seguimiento farmacoterapéutico de la persona con diabetes en el servicio farmacéutico colombiano',
  estiloCitas: 'vancouver',
  duracion: '14 minutos de lectura',
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. Hasta aquí has aprendido qué medicamento sirve, a quién y con qué cuidado. Falta algo que ninguna caja trae escrito: saber si le está sirviendo a esa persona. De eso trata esta clase. Vamos a montar un seguimiento que se pueda hacer un martes cualquiera, con fila en el mostrador y el teléfono sonando. Trae a la mente a alguien que atiendes todos los meses. Lo vas a necesitar.' },
  objetivo: 'Quiero que salgas de aquí sabiendo a quién ofrecerle seguimiento, qué preguntarle, cómo escribirle al médico y con qué demostrar que valió la pena.',
  gancho: {
    titulo: 'La paciente que nunca da problemas',
    texto: 'Nubia tiene 63 años y viene el día cinco de cada mes. Recibe metformina, insulina glargina y enalapril, sonríe, firma y se va. En su registro no hay una sola queja. Hoy, mientras busca la cédula, se le cae un examen al piso. Se lo alcanzas y lo ves sin querer: hemoglobina glicosilada de **9,2 %**. Retira todo, todos los meses, desde hace un año. Entonces, ¿a dónde se están yendo esos medicamentos?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer mayor y una joven miran una tableta. En la mesa hay un pastillero y una libreta.',
      pie: 'Casi todo lo que necesitas para un buen seguimiento está en una mesa como esta: el pastillero, una libreta y alguien que ayuda.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/ulcera-en-la-planta-del-pie.webp', ancho: 750, alto: 444,
      alt: 'Tres imágenes: la planta de un pie con una herida abierta, una radiografía del mismo pie con una flecha amarilla y una resonancia con otra flecha.',
      pie: 'El pie de una mujer de 59 años con diabetes. La herida está en la planta, donde uno no se mira. En la radiografía, la flecha señala el **hueso que sobresale** y que la causó desde adentro. La resonancia lo muestra otra vez. Por eso la entrevista incluye una pregunta por los pies.',
      credito: { fuente: 'Elhaddad M, Carrillo-Kashani A, Tavakalyan K, et al. Cureus. 2025;17(3):e81484, figura 1', url: 'https://doi.org/10.7759/cureus.81484', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/ulceras-de-estomago-por-antiinflamatorio.webp', ancho: 750, alto: 281,
      alt: 'Dos imágenes del interior del estómago vistas con una cámara. Unas flechas negras señalan dos heridas en la pared.',
      pie: 'El estómago por dentro, visto con una cámara. Las flechas señalan dos **úlceras**. Es de una mujer de 85 años que vomitó sangre después de cinco días de ibuprofeno, comprado sin fórmula. Por eso se pregunta también por lo que nadie formuló.',
      credito: { fuente: 'Vemulakonda SHP, Dutta S, Jain A, et al. Cureus. 2022;14(7):e27490, figura 1', url: 'https://doi.org/10.7759/cureus.27490', licencia: 'CC BY 3.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Piensa en esa persona que atiendes todos los meses. ¿Podrías decir hoy su última glicosilada, su presión y qué toma sin fórmula?',
      respuesta: 'Si solo puedes decir qué retira y cuándo, tienes un historial de entregas. Es un buen comienzo. El seguimiento le agrega lo que falta: qué se toma de verdad y cómo le está yendo.',
    },
  ],
  objetivos: [
    'Diferenciar la dispensación del seguimiento farmacoterapéutico y escoger a quién ofrecérselo primero.',
    'Realizar una primera entrevista que muestre lo que la persona usa de verdad.',
    'Clasificar un problema con medicamentos según sea de necesidad, efectividad, seguridad o uso.',
    'Escribir al médico una nota breve con un dato, un problema y una propuesta.',
    'Medir si la intervención cambió algo.',
  ],
  conceptos: [
    { icono: 'PackageCheck', termino: 'Dispensación', definicion: 'Entrega del medicamento con la información para usarlo bien. Ocurre **en un momento** y termina cuando la persona se va.' },
    { icono: 'Repeat', termino: 'Seguimiento farmacoterapéutico', definicion: 'Acompañamiento **en el tiempo** para encontrar, prevenir y resolver problemas con los medicamentos. Tiene registro, metas y una próxima cita.' },
    { icono: 'AlertTriangle', termino: 'Problema relacionado con medicamentos', definicion: 'Situación que hace que el tratamiento falle o cause daño. En un programa colombiano lo tenían **6 de cada 10 personas** [1].' },
    { icono: 'ClipboardList', termino: 'Método Dáder', definicion: 'Forma ordenada de hacer seguimiento, nacida en España y usada también en Argentina y Colombia. Recoge datos, los ordena en una hoja, los estudia, interviene y revisa el resultado [2].' },
  ],
  secciones: [
    {
      titulo: 'Retirar no es tomar',
      parrafos: [
        'Nubia es puntual, y la puntualidad engaña. El registro de la farmacia dice qué salió de la bodega. No dice qué entró en su cuerpo. Para saberlo hay que preguntar, y para preguntar hay que sentarse. Ahí termina la **dispensación** y empieza el **seguimiento**.',
        'No es una idea importada ni un lujo. En Colombia se analizó un programa con más de 18.000 personas. Tres de cada diez tenían diabetes. En el **61 %** apareció al menos un problema con los medicamentos, y el más común fue la interacción entre ellos [1].',
        '¿Y sirve? En España compararon el seguimiento con la atención habitual en 714 personas con riesgo cardiovascular. A los ocho meses, el 37 % de quienes tuvieron seguimiento logró la meta de presión y la de colesterol a la vez. Sin seguimiento, el 22 % [3]. En diabetes, la revisión de medicamentos hecha en la farmacia bajó la glicosilada unas **seis décimas** [4]. Es una bajada parecida a la de algunos antidiabéticos, y se logró revisando lo que ya tomaban.',
        'No puedes ofrecérselo a todos el lunes. Empieza por quien más tiene que perder: quien toma diez medicamentos o más, los mayores de 65 y quien usa anticoagulantes. En el programa colombiano, ellos tenían más problemas [1]. Agrega tú a quien usa insulina, a quien acaba de salir del hospital y a quien, como Nubia, retira todo y sigue mal.',
      ],
    },
    {
      titulo: 'Veinte minutos y una bolsa',
      parrafos: [
        'La invitas así: «Doña Nubia, quiero revisar con usted si estos medicamentos le están funcionando. Tráigame el jueves todo lo que toma, también lo que no es de fórmula, y las cajas que le sobren». La última parte es la que más dice. **Lo que sobra** cuenta la historia.',
        'El jueves llega con la bolsa. Empiezas con una pregunta abierta: «¿Cómo hace usted con sus medicamentos un día normal?». Luego te quedas callado. El silencio incomoda un poco, y es ahí donde la gente cuenta.',
        'Nubia cuenta. La metformina le daña el estómago, así que toma una de las tres. La insulina se la pone siempre en el mismo sitio, al lado del ombligo, «porque ahí ya no duele». Desde marzo le duele el hombro y compra naproxeno en la tienda. Los pies, dice, están bien. ¿Se los ha mirado por debajo? No. **No alcanza a verlos**.',
        'Fíjate en lo que no hiciste: no la corregiste en cada frase. Primero se recogen los datos y después se opina, en ese orden [2]. Si la primera respuesta honesta recibe un regaño, no habrá una segunda. Anota, agradece y sigue. Las correcciones vienen después, y vienen de a una. Tampoco llenes el computador mientras habla. Un papel doblado en dos alcanza, y ella ve que la estás mirando a ella.',
      ],
    },
    {
      titulo: 'Las preguntas que se le hacen a cada caja',
      parrafos: [
        'Ahora ordenas. El método Dáder revisa cada medicamento con tres miradas [2]. **Necesidad**: ¿hace falta, o falta alguno que no está? **Efectividad**: ¿está logrando lo que se buscaba? **Seguridad**: ¿le está haciendo daño, o puede hacérselo? A esas tres conviene sumarles una cuarta, que en la práctica va primero: ¿**lo usa como debe**?',
        'La metformina no fracasó. Nubia toma la tercera parte, porque le da diarrea. Es un problema de seguridad que se volvió un problema de uso. Si alguien mira solo el 9,2 y le sube la insulina, estará tratando el dato equivocado.',
        'La insulina tampoco fracasó. Le palpas el abdomen con su permiso y hay un **bulto blando** donde siempre se inyecta. Ese tejido la absorbe mal, como viste en la clase de técnica. Por eso «ya no duele», y por eso no rinde.',
        'El naproxeno sube la presión, puede dañar el riñón y puede herir el estómago. Hoy la presión está en 146 sobre 88 con enalapril, y nadie lo había relacionado con el hombro. Y falta algo que no está en la bolsa: nadie le ha pedido la albúmina en orina, ni le ha preguntado por una estatina.',
      ],
    },
    {
      titulo: 'Una nota que el médico alcance a leer',
      parrafos: [
        'Unas cosas las resuelves tú con ella. Cambiar el sitio de la inyección, revisar los pies con un espejo, dejar el naproxeno. Otras necesitan al médico. En un programa de farmacias en Argentina, una de cada cuatro se resolvió con la persona y **tres de cada cuatro** pidieron la participación del médico. Él aceptó la propuesta en el 75 % de los casos [5].',
        'Ese 75 % no llega solo. Llega cuando la nota se lee en un minuto. Tiene cuatro renglones: quién es, qué encontraste, qué propones y cuándo la vuelves a ver. Con **números** y sin adjetivos. «La paciente está muy descompensada» no ayuda. «HbA1c de 9,2 %, toma 850 miligramos de los 2.550 formulados, por diarrea» sí.',
        'Propones, no ordenas. «Solicito valorar metformina de liberación prolongada» abre una conversación. «Cambiar la metformina» la cierra. Y cuidado al mover la insulina a un sitio sano. Se va a absorber mejor, así que pregunta **si hay que bajar la dosis** ese mismo día.',
        'Lo que hablaste con Nubia es confidencial. La nota va al médico tratante, con el consentimiento de ella, y el registro queda guardado. No va al grupo de mensajes de la farmacia, ni siquiera sin apellido.',
      ],
    },
    {
      titulo: 'Tres meses después',
      parrafos: [
        'Un seguimiento sin segunda cita es una buena conversación. En el programa colombiano, de quienes volvieron al menos una vez, uno de cada tres tuvo resuelto el problema [1]. Es para celebrarlo y también para tener paciencia: las dos terceras partes siguen necesitando trabajo.',
        'Decide desde el primer día **qué vas a medir**. Una cosa clínica, como la presión o la glicosilada. Una de uso, como las dosis que tomó esta semana. Y una que le importe a ella. Nubia escogió la suya: dormir sin levantarse cuatro veces al baño.',
        'Lo que más funciona, según 59 estudios en diabetes, es la educación, el material escrito y la práctica en grupo [6]. Traducido al mostrador: enseñar una cosa, dejarla por escrito y pedirle que te la muestre. Ten en cuenta el bolsillo. Con las inyecciones semanales, donde la gente las paga de su cuenta, **menos de una de cada diez** personas sigue al cumplir un año. Una revisión reciente pone a Colombia en ese grupo [7].',
        'A los tres meses, la glicosilada de Nubia es de 7,9 % y la presión, de 132 sobre 80. Toma la metformina completa, en otra presentación. Rota la insulina con un mapa que ella misma dibujó. Se levanta una vez. Todavía no está en la meta, y ya tiene fecha para la próxima cita. Ese día, el cinco, volvió a firmar. Pero antes se sentó.',
        'Una última cosa. Quién puede hacer el seguimiento, con qué requisitos y qué debe quedar escrito lo definen las **normas del servicio farmacéutico**, y cambian. Antes de abrir un programa, consulta el texto vigente en la página del Ministerio de Salud y pregunta a tu entidad territorial. Un regente o un auxiliar que detecta el problema y lo remite bien ya hizo una parte enorme del trabajo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 1,
      titulo: 'Qué cambia cuando alguien hace seguimiento',
      alt: 'Con seguimiento, 52,5 por ciento logró la meta de presión y 37,1 logró presión y colesterol a la vez. Sin seguimiento, 43,0 y 21,8 por ciento.',
      eje: 'Personas que alcanzaron la meta a los ocho meses, de cada 100',
      barras: [
        { etiqueta: 'Presión, con seguimiento', valor: 52.5, rotulo: '52,5 %', tono: 'bien' },
        { etiqueta: 'Presión, atención habitual', valor: 43, rotulo: '43,0 %', tono: 'normal' },
        { etiqueta: 'Presión y colesterol, con seguimiento', valor: 37.1, rotulo: '37,1 %', tono: 'bien' },
        { etiqueta: 'Presión y colesterol, atención habitual', valor: 21.8, rotulo: '21,8 %', tono: 'normal' },
      ],
      nota: 'El estudio se hizo en farmacias de España, con personas que tenían enfermedad cardiovascular o riesgo de tenerla. No todas tenían diabetes.',
      fuente: 'elaborado con el ensayo EMDADER-CV, de 714 personas [3].',
    },
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'El recorrido completo, en cinco pasos',
      alt: 'El seguimiento empieza con la entrevista, sigue con ordenar los datos en una hoja, estudiar cada medicamento, intervenir y medir el resultado, y después vuelve a empezar.',
      origen: 'La persona acepta el seguimiento',
      nodos: [
        { icono: 'Users', titulo: 'Escuchar', efecto: 'Unos 20 minutos', texto: 'La bolsa completa, lo que sobra y un día normal.', tono: 'normal' },
        { icono: 'ClipboardList', titulo: 'Ordenar', efecto: 'Una sola hoja', texto: 'Enfermedad, medicamento, meta y último dato, en el mismo renglón.', tono: 'normal' },
        { icono: 'Search', titulo: 'Estudiar', efecto: 'Caja por caja', texto: 'Uso, necesidad, efectividad y seguridad.', tono: 'alerta' },
        { icono: 'FileText', titulo: 'Intervenir', efecto: 'De a una cosa', texto: 'Con la persona o con el médico, según el problema.', tono: 'bien' },
        { icono: 'CalendarClock', titulo: 'Medir y volver', efecto: 'Con fecha puesta', texto: 'Si el número no cambió, se revisa el plan, no a la persona.', tono: 'bien' },
      ],
      resultado: 'La segunda cita es la que convierte una charla en un seguimiento.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'La hoja de Nubia',
      alt: 'Los hallazgos de Nubia clasificados por tipo de problema, con la acción y quién la resuelve.',
      columnas: ['Lo que encontraste', 'Tipo de problema', 'Qué se propone', 'Con quién'],
      filas: [
        ['Metformina: toma una de tres por diarrea', 'Seguridad que afecta el uso', 'Liberación prolongada y subida lenta', 'Médico'],
        ['Glargina siempre en el mismo sitio, con un bulto', 'Uso', 'Rotar, dejar descansar la zona, revisar la dosis', 'Nubia y médico'],
        ['Naproxeno por su cuenta, presión de 146/88', 'Seguridad', 'Suspenderlo y tratar el hombro de otra forma', 'Nubia y médico'],
        ['Sin albúmina en orina ni estatina', 'Necesidad', 'Pedir el examen y valorar la estatina', 'Médico'],
        ['No se mira la planta de los pies', 'Uso y autocuidado', 'Espejo en el piso y examen del pie', 'Nubia y enfermería'],
      ],
      nota: 'Cinco hallazgos no son cinco tareas para el mismo día. Se empezó por la insulina y el naproxeno.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5,
      titulo: 'El calendario de Nubia',
      alt: 'Las citas del seguimiento: entrevista, llamada a la semana, control al mes con glucosas y presión, y evaluación a los tres meses con hemoglobina glicosilada.',
      hitos: [
        { cuando: 'Día 1', titulo: 'Entrevista', texto: 'Bolsa, un día normal, pies, sitio de inyección. Nota al médico el mismo día.', tono: 'alerta' },
        { cuando: 'Semana 1', titulo: 'Llamada corta', texto: '¿Alguna glucosa menor de 70 desde que cambió de sitio? ¿Dejó el naproxeno?', tono: 'alerta' },
        { cuando: 'Mes 1', titulo: 'Diez minutos', texto: 'Presión, registro de glucosa, tolerancia de la nueva metformina.', tono: 'normal' },
        { cuando: 'Mes 3', titulo: 'Evaluación', texto: 'HbA1c, presión, dosis tomadas en la semana y la meta que ella escogió.', tono: 'bien' },
      ],
      nota: 'Es una propuesta de esta clase. Los tiempos se ajustan al riesgo: si hay hipoglucemias, la llamada es al día siguiente.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea',
      titulo: 'Cuatro renglones que sí se leen',
      texto: '**Quién:** Nubia R., 63 años, diabetes tipo 2. **Qué encontré:** HbA1c 9,2 %; toma 850 de 2.550 mg de metformina por diarrea. **Qué propongo:** valorar liberación prolongada. **Cuándo la veo:** control en un mes, le envío glucosa y presión.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Quieres saber si un hombre toma bien su medicamento. ¿Qué pregunta te va a contar más?',
      opciones: [
        { texto: '«¿Cuántas veces lo olvidó en la última semana?»', correcta: true, retro: 'Da por hecho que a todos se nos olvida, y pide un número. Es fácil responderla con la verdad.' },
        { texto: '«Usted se lo toma todos los días, ¿cierto?»', correcta: false, retro: 'La respuesta ya viene en la pregunta. Casi todos dirán que sí.' },
        { texto: '«¿Por qué no se está tomando el medicamento?»', correcta: false, retro: 'Acusa antes de saber. Cierra la conversación en la primera frase.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una mujer toma glimepirida puntualmente, tal como se la formularon. Tiene hipoglucemias dos tardes por semana. ¿Qué tipo de problema es?',
      opciones: [
        { texto: 'De uso, porque algo debe de estar haciendo mal.', correcta: false, retro: 'La toma como se la formularon. No todo problema es culpa de quien toma el medicamento.' },
        { texto: 'De efectividad, porque la glucosa no está en la meta.', correcta: false, retro: 'Efectividad sería que no bajara lo suficiente. Aquí baja de más.' },
        { texto: 'De seguridad, porque le está causando un daño.', correcta: true, retro: 'La dosis o el medicamento no le convienen. Se avisa al médico el mismo día.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿Cuál de estas notas tiene más posibilidades de que el médico responda?',
      opciones: [
        { texto: '«Paciente mal controlada y poco adherente. Favor reforzar.»', correcta: false, retro: 'No trae un dato, no explica la causa y no propone nada.' },
        { texto: '«Glucosas de 58 y 61 en la tarde con glimepirida. Solicito valorar dosis. La llamo el lunes.»', correcta: true, retro: 'Dato, problema, propuesta y fecha. Se lee en diez segundos y se contesta en otros diez.' },
        { texto: '«Suspender hoy mismo la glimepirida e iniciar otro medicamento que sea más seguro.»', correcta: false, retro: 'Ordena en lugar de proponer, y no muestra las glucosas que lo justifican.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Entrena las cuatro miradas', texto: 'Un caso de diabetes con varios medicamentos para clasificar problemas antes de ver la respuesta.', boton: 'Abrir el caso', ruta: '/casos-clinicos/diabetes-tipo-2' },
    { titulo: 'Mide tu atención farmacéutica', texto: 'Preguntas sobre dispensación, seguimiento y problemas con medicamentos, con explicación.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'De una bolsa a una nota: el caso de Edilma',
    enunciado: 'Edilma tiene 70 años y diabetes tipo 2. Toma metformina, sitagliptina y dulaglutida semanal, además de amlodipino y omeprazol. Su HbA1c es de 7,4 %. En la entrevista cuenta que no le encuentra gusto a la comida, que en cuatro meses ha bajado seis kilos sin buscarlo y que el omeprazol se lo dieron «hace años, por una gastritis».',
    pasos: [
      { titulo: 'Uso', accion: 'Pregunta por la última semana: tomó todo y se aplicó la inyección. **No hay problema de uso.**', porque: 'Si lo hubiera, lo demás cambiaría de sentido. Por eso va primero.' },
      { titulo: 'Necesidad', accion: 'La sitagliptina con la dulaglutida **no suma**. El omeprazol ya no tiene un motivo claro.', porque: 'Las dos primeras actúan por la misma vía, como viste con los inhibidores de la DPP-4. Un medicamento sin motivo solo deja riesgo y costo.' },
      { titulo: 'Efectividad', accion: 'HbA1c de 7,4 % a los 70 años: **está bien**.', porque: 'No hay prisa por bajarla más. Permite retirar algo sin angustia.' },
      { titulo: 'Seguridad', accion: 'Bajó seis kilos **sin buscarlo** y no tiene apetito.', porque: 'La dulaglutida quita el hambre. A los 70 años, perder peso así puede ser perder músculo, y también puede ser otra enfermedad.' },
      { titulo: 'La nota', accion: '«Edilma, 70 años. Bajó 6 kg en cuatro meses, sin apetito, con dulaglutida. HbA1c 7,4 %. Solicito valorar la pérdida de peso, la continuidad de dulaglutida y de sitagliptina, y el motivo del omeprazol. La veo en dos semanas con peso.»', porque: 'Pone el peso de primero porque es lo que no puede esperar.' },
    ],
    conclusion: 'La glicosilada estaba bien y aun así había un problema serio. Quien solo mira la glucosa habría felicitado a Edilma y le habría dado la cita para el año siguiente.',
  },
  practica: {
    titulo: 'Clasifica antes de actuar', objetivo: [3, 4],
    enunciado: 'Cuatro hallazgos de una misma mañana. **Uno:** un hombre guarda la insulina en la puerta del congelador y amanece en 240. **Dos:** una mujer con un infarto y diabetes nunca ha recibido estatina. **Tres:** un hombre con TFG de 27 toma metformina de 850 miligramos dos veces al día. **Cuatro:** una mujer toma bien la metformina en dosis máxima desde hace un año y su HbA1c sigue en 8,6 %.',
    preguntas: [
      '¿Qué tipo de problema es cada uno?',
      '¿Cuál llamas al médico primero?',
      'Escribe la nota de ese caso en menos de 40 palabras.',
    ],
    pistas: [
      'Hay uno de cada tipo. Empieza por preguntar si lo usa como debe.',
      'De los cuatro, uno tiene un medicamento contraindicado en este momento.',
    ],
    solucion: [
      '**Uno: uso.** La insulina que se congeló no sirve. Se reemplaza la pluma y se busca otro lugar de la nevera.',
      '**Dos: necesidad.** Falta un medicamento que protege. Se propone la estatina.',
      '**Tres: seguridad.** Por debajo de 30 la metformina no se usa. **Es la primera llamada.**',
      '**Cuatro: efectividad.** Lo toma bien y no alcanza. Un año así ya es mucho esperar: se propone agregar otro medicamento.',
      '**La nota del caso tres:** «Hombre con diabetes tipo 2, TFG de 27, recibe metformina 1.700 mg al día. Solicito suspenderla y definir reemplazo hoy. Le confirmo la glucosa en ayunas en tres días.» Son menos de 40 palabras y no sobra ninguna.',
    ],
  },
  caso: {
    titulo: 'Un solo cupo esta tarde', objetivo: [1],
    contexto: 'Tienes tiempo para una sola entrevista de seguimiento esta tarde. Cuatro personas con diabetes aceptaron. Las cuatro son amables, las cuatro tienen ganas y a tres tendrás que darles cita para otro día.',
    pregunta: '¿A quién ves hoy?',
    opciones: [
      { texto: 'Mujer de 48 años con metformina sola, HbA1c de 6,6 % y ninguna molestia.', correcta: false, retro: 'Va muy bien. Dale cita en unos meses y dile lo que está haciendo bien.' },
      { texto: 'Hombre de 77 años que salió ayer del hospital con once medicamentos, insulina y warfarina.', correcta: true, retro: 'Reúne casi todo: edad, más de diez medicamentos, anticoagulante, insulina y un cambio reciente. En los primeros días en casa es cuando se confunden las cajas viejas con las nuevas.' },
      { texto: 'Hombre de 55 años con HbA1c de 7,8 % que quiere aprender a contar carbohidratos.', correcta: false, retro: 'Su motivación vale oro y merece una cita pronto, quizá con nutrición. No corre peligro esta tarde.' },
      { texto: 'Mujer de 60 años que pide revisar si puede cambiar su tableta por una genérica.', correcta: false, retro: 'Es una buena pregunta de mostrador. Se responde en la entrega y no necesita el cupo.' },
    ],
  },
  errores: [
    { error: 'Creer que quien retira todo se lo toma todo.', correccion: 'Pide que traiga lo que sobra. Las cajas llenas cuentan lo que la persona no se atreve a decir.' },
    { error: 'Pedir que suban la dosis sin preguntar por el uso.', correccion: 'Primero se confirma cuánto toma y cómo. Si no, la dosis nueva puede causar daño el día que la tome completa.' },
    { error: 'Corregir seis cosas en la primera cita.', correccion: 'Escoge una o dos, empezando por la que puede hacer daño. Las demás tienen fecha.' },
    { error: 'Guardar los hallazgos en la memoria.', correccion: 'Sin registro no hay seguimiento. Dato, problema, propuesta, respuesta y fecha.' },
    { error: 'Citar una norma de memoria para montar el servicio.', correccion: 'Los requisitos cambian. Consulta el texto vigente y la orientación de tu entidad territorial de salud.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En qué se diferencian la dispensación y el seguimiento?', respuesta: 'La dispensación ocurre en la entrega. El seguimiento acompaña en el tiempo, con registro, metas y próxima cita.' },
    { objetivo: 2, pregunta: '¿Qué le pides que traiga a la primera entrevista?', respuesta: 'Todo lo que toma, con fórmula y sin ella, y las cajas que le sobran.' },
    { objetivo: 3, pregunta: 'Una persona con infarto no recibe estatina. ¿Qué tipo de problema es?', respuesta: 'De necesidad: le falta un medicamento que debería tener.' },
    { objetivo: 4, pregunta: '¿Qué cuatro cosas lleva la nota al médico?', respuesta: 'Quién es la persona, qué encontraste con números, qué propones y cuándo la vuelves a ver.' },
    { objetivo: 5, pregunta: '¿Qué tres medidas conviene escoger desde el primer día?', respuesta: 'Una clínica, una de uso y una que le importe a la persona.' },
  ],
  mapa: {
    centro: 'Seguimiento en la farmacia',
    ramas: [
      { titulo: 'A quién', icono: 'Users', nodos: ['Diez medicamentos o más', 'Mayores de 65', 'Insulina o anticoagulante', 'Salida reciente del hospital'] },
      { titulo: 'La entrevista', icono: 'Search', nodos: ['La bolsa y lo que sobra', 'Un día normal', 'Pies y sitio de inyección'] },
      { titulo: 'Cuatro miradas', icono: 'ClipboardCheck', nodos: ['Uso', 'Necesidad', 'Efectividad', 'Seguridad'] },
      { titulo: 'La nota', icono: 'FileText', nodos: ['Quién y qué dato', 'Una propuesta', 'Fecha de control'] },
      { titulo: 'El resultado', icono: 'Target', nodos: ['Una medida clínica', 'Una de uso', 'Una que le importe'] },
    ],
  },
  resumen: [
    'El registro de entregas no dice qué se tomó la persona. Para saberlo hay que preguntar y mirar lo que sobra.',
    'El seguimiento mejora la presión, el colesterol y la glicosilada. Empieza por quien tiene más riesgo.',
    'A cada caja, cuatro preguntas: ¿la usa bien?, ¿la necesita?, ¿le sirve?, ¿le hace daño?',
    'Al médico, una nota con un dato, un problema, una propuesta y una fecha.',
    'Sin segunda cita no hay seguimiento, y los requisitos del servicio se consultan en la norma vigente.',
  ],
  referencias: [
    { cita: 'Valladales-Restrepo LF, Delgado-Araujo AC, Oyuela-Gutiérrez MC, López-Rincón JA, Gaviria-Mendoza A, Machado-Duque ME, et al. Pharmacotherapeutic monitoring and drug-related problems in a group of patients from Colombia: cross-sectional study, 2023-2024. Pharmacoepidemiol Drug Saf. 2026;35(4):e70366.', url: 'https://doi.org/10.1002/pds.70366' },
    { cita: 'Fontana Raspanti D, Solá Uthurry N. [Pharmacotherapeutic follow-up in hospitalised paediatric patients: adapting Dáder methodology]. Farm Hosp. 2003;27(2):78-83.', url: 'https://pubmed.ncbi.nlm.nih.gov/12717562/' },
    { cita: 'Amariles P, Sabater-Hernández D, García-Jiménez E, Rodríguez-Chamorro MÁ, Prats-Más R, Marín-Magán F, et al. Effectiveness of Dader Method for pharmaceutical care on control of blood pressure and total cholesterol in outpatients with cardiovascular disease or cardiovascular risk: EMDADER-CV randomized controlled trial. J Manag Care Pharm. 2012;18(4):311-23.', url: 'https://doi.org/10.18553/jmcp.2012.18.4.311' },
    { cita: 'Al-Babtain B, Cheema E, Hadi MA. Impact of community-pharmacist-led medication review programmes on patient outcomes: A systematic review and meta-analysis of randomised controlled trials. Res Social Adm Pharm. 2022;18(4):2559-68.', url: 'https://doi.org/10.1016/j.sapharm.2021.04.022' },
    { cita: 'Armando P, Semería N, Tenllado M, Sola N. [Pharmacotherapeutic follow-up of patients in community pharmacies]. Aten Primaria. 2005;36(3):129-34.', url: 'https://doi.org/10.1157/13077478' },
    { cita: 'Presley B, Groot W, Pavlova M. Pharmacy-led interventions to improve medication adherence among adults with diabetes: A systematic review and meta-analysis. Res Social Adm Pharm. 2019;15(9):1057-67.', url: 'https://doi.org/10.1016/j.sapharm.2018.09.021' },
    { cita: 'Dziewierz A, Siudak Z. Adherence and persistence with GLP-1-based therapies: international real-world evidence and the role of nutritional and lifestyle support: a narrative review. Nutrients. 2026;18(11):1761.', url: 'https://doi.org/10.3390/nu18111761' },
  ],
  keywords: ['seguimiento farmacoterapéutico', 'atención farmacéutica', 'método Dáder', 'problemas relacionados con medicamentos', 'PRM', 'adherencia', 'dispensación', 'servicio farmacéutico', 'químico farmacéutico', 'regente de farmacia', 'diabetes tipo 2', 'entrevista farmacéutica', 'intervención farmacéutica', 'lipohipertrofia', 'polifarmacia', 'Colombia'],
};
