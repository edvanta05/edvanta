/**
 * Fuentes abiertas el 26-dic-2026.
 *
 * Texto en PubMed Central: Awdishu 2025 (resumen de la guía KDIGO 2024 para farmacéuticos),
 * Bajpai 2023 (hipertensión del embarazo) y van de Vusse 2022 (farmacocinética de metildopa,
 * labetalol y nifedipino en el embarazo). Fichas técnicas en CIMA: Atorvastatina Cinfa y
 * Trangorex. Las imágenes vienen de Kohagura 2024 y Huang 2013.
 *
 * NO se abrieron: el texto original de KDIGO 2024, los criterios de Beers ni las guías de
 * manejo perioperatorio; lo perioperatorio se limita a lo que dicen las fichas y a conducta
 * general de servicio farmacéutico, sin cifras.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Fármacos cardiovasculares en ERC, embarazo, adulto mayor y perioperatorio',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Cardiovascular. Hasta ahora viste los medicamentos en condiciones normales. Hoy toca lo contrario: las situaciones donde el mismo medicamento cambia de significado. Un riñón que filtra poco, un embarazo, una persona de 85 años y una cirugía programada. Son cuatro escenarios distintos con una misma pregunta: qué se queda, qué se ajusta y qué se suspende.' },
  objetivo: 'El objetivo de esta clase es que reconozcas qué cambia en el tratamiento cardiovascular cuando hay enfermedad renal, embarazo, edad avanzada o una cirugía cerca.',
  gancho: {
    titulo: 'Cuatro personas en la misma mañana',
    texto: 'Un martes cualquiera. Llega Ubaldina, de 58 años, con enfermedad renal y una fórmula de ibuprofeno para la espalda. Llega Yurani, de 29, embarazada de ocho semanas, que toma enalapril desde hace dos años por la presión. Llega don Anacleto, de 85, mareado desde que le subieron el antihipertensivo. Y llama un hijo: a su mamá la operan de la cadera el jueves y le dijeron «suspenda todo». Cuatro situaciones, cuatro respuestas distintas. Ninguna es «siga igual».',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/rinon-con-nefroesclerosis.webp', ancho: 368, alto: 243,
      alt: 'Corte de riñón al microscopio con filtros de tamaños muy distintos; algunos están convertidos en cicatriz.',
      pie: 'Un riñón desgastado por los años y la presión alta. Los círculos son filtros: deberían parecerse entre sí. Aquí unos se volvieron cicatriz y otros se agrandaron para suplirlos. Ese riñón elimina distinto, y por eso cambian las dosis.',
      credito: { fuente: 'Kohagura K, Zamami R, Oshiro N, et al. Hypertens Res. 2024;47(12):3383–96, figura 1', url: 'https://doi.org/10.1038/s41440-024-01916-z', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/cadera-fracturada-tras-una-caida.webp', ancho: 600, alto: 562,
      alt: 'Radiografía de una cadera; una flecha negra señala el cuello del fémur partido.',
      pie: 'La cadera de una mujer de 89 años que se cayó. La flecha señala el hueso partido. Su caso no fue por la presión, pero muestra lo que está en juego: en una persona mayor, un mareo al levantarse puede terminar así.',
      credito: { fuente: 'Huang Y, Kim S, Dharia A, et al. J Med Case Rep. 2013;7:65, figura 1', url: 'https://doi.org/10.1186/1752-1947-7-65', licencia: 'CC BY 2.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Si un medicamento sale por el riñón y el riñón filtra la mitad, ¿qué pasa con la dosis de siempre?', respuesta: 'Se acumula. La misma tableta deja una cantidad mayor en el cuerpo, y lo que antes era una dosis correcta puede volverse tóxica.' },
    { pregunta: '¿Por qué una mujer joven con presión alta debe avisar si planea un embarazo?', respuesta: 'Porque algunos antihipertensivos muy usados dañan al bebé y deben cambiarse antes, no cuando ya hay un embarazo en curso.' },
  ],
  objetivos: [
    'Ajustar la mirada al tratamiento cardiovascular cuando la función renal está baja.',
    'Identificar los medicamentos que deben cambiarse antes o durante un embarazo.',
    'Reconocer los riesgos propios del adulto mayor con varios medicamentos.',
    'Saber qué se suspende y qué se mantiene antes de una cirugía.',
  ],
  conceptos: [
    { icono: 'Filter', termino: 'Filtración glomerular estimada', definicion: 'Cálculo de cuánto filtra el riñón. Se usa para ajustar dosis y en algunos casos se mejora midiendo cistatina C [1].' },
    { icono: 'ShieldAlert', termino: 'Cuidado de los nefrotóxicos', definicion: 'Revisar y evitar lo que daña el riñón. Los antiinflamatorios encabezan la lista [1].' },
    { icono: 'CalendarClock', termino: 'Plan de días de enfermedad', definicion: 'Instrucciones para suspender ciertos medicamentos durante vómito, diarrea o fiebre, y evitar una falla renal aguda [1].' },
    { icono: 'Baby', termino: 'Antihipertensivos del embarazo', definicion: 'Labetalol, metildopa y nifedipino son los de elección [2].' },
    { icono: 'AlertTriangle', termino: 'Hipotensión ortostática', definicion: 'Caída de la presión al ponerse de pie. En el adulto mayor es una causa frecuente de caídas.' },
  ],
  mapa: {
    centro: 'La misma receta, otro contexto',
    ramas: [
      { titulo: 'Riñón', icono: 'Filter', nodos: ['Ajustar por filtración', 'Evitar antiinflamatorios', 'Vigilar potasio', 'Plan de días de enfermedad'] },
      { titulo: 'Embarazo', icono: 'Baby', nodos: ['Fuera IECA y ARA II', 'Fuera estatinas', 'Labetalol, metildopa, nifedipino'] },
      { titulo: 'Adulto mayor', icono: 'Users', nodos: ['Presión de pie', 'Riesgo de caídas', 'Menos es más'] },
      { titulo: 'Cirugía', icono: 'Scissors', nodos: ['El betabloqueador sigue', 'Anticoagulante: lo decide quien opera', 'Nada se suspende solo'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cuando el riñón filtra menos',
      parrafos: [
        'Empecemos por Ubaldina. Tiene enfermedad renal y le formularon un antiinflamatorio. Ahí hay dos problemas, y el segundo es el grave.',
        'El primero es de dosis. Muchos medicamentos del corazón salen por el riñón, y cuando filtra menos se acumulan. Por eso las guías piden calcular bien la filtración antes de dosificar, y en ciertos casos usar la **cistatina C** además de la creatinina, sobre todo cuando ese número decide una dosis [1].',
        'El segundo es de daño. La guía KDIGO de 2024 insiste en algo que llama cuidado de los nefrotóxicos: revisar sistemáticamente lo que puede empeorar el riñón [1]. Los **antiinflamatorios** son el ejemplo clásico, y se consiguen sin fórmula.',
        'Hay tres medicamentos que confunden. Los **IECA y ARA II** suelen subir un poco la creatinina al empezar, y eso no significa daño: a largo plazo protegen el riñón, y la guía los recomienda para tratar la presión y la proteinuria [1]. Lo que sí hay que vigilar es el potasio, porque la hiperpotasemia es la razón más común para quitarlos cuando no habría que hacerlo [1].',
        'La tercera pieza es el **plan de días de enfermedad**: qué suspender cuando hay vómito, diarrea o fiebre alta. Con deshidratación, la combinación de diurético, IECA y antiinflamatorio puede detener un riñón en 48 horas. Enseñar eso es trabajo del servicio farmacéutico [1].',
        'Así que a Ubaldina no se le entrega el ibuprofeno sin hablar con quien lo formuló. No porque esté prohibido para siempre, sino porque hay alternativas y porque su riñón ya está trabajando a media máquina.',
      ],
    },
    {
      titulo: 'Embarazo: lo que sale y lo que entra',
      parrafos: [
        'Yurani lleva dos años con enalapril y tiene ocho semanas de embarazo. Esta es la situación más urgente de la mañana.',
        'Los **IECA, los ARA II y los inhibidores directos de la renina** se asocian con alteraciones renales del bebé, sobre todo en la segunda mitad del embarazo, y se han descrito malformaciones cardíacas y del sistema nervioso [2]. No son medicamentos para seguir «mientras consigue cita».',
        'Las **estatinas** tampoco se usan en el embarazo. Y la **amiodarona** se evita: su ficha la contraindica en el embarazo, salvo circunstancias especiales, porque afecta la tiroides del bebé [3].',
        '¿Qué queda? Los de elección son el **labetalol**, la **metildopa** y el **nifedipino** [2]. El labetalol suele ser el primero porque conserva mejor la circulación hacia la placenta; la metildopa tiene la trayectoria más larga, aunque actúa despacio y da sueño; el nifedipino es muy usado [2]. El **atenolol está contraindicado**, por su asociación con bajo crecimiento del bebé [2].',
        'Una revisión reciente encontró que, pese a décadas de uso, los estudios de farmacocinética de estos tres en el embarazo son pocos y muy heterogéneos [4]. Es decir: son los mejores que tenemos, pero no los conocemos tan bien como creeríamos.',
        'Después del parto la historia sigue. Hasta 1 de cada 5 mujeres tiene presión alta en las seis semanas siguientes, y los antiinflamatorios pueden contribuir [2]. En la lactancia, el prospecto y la revisión coinciden en opciones compatibles como el nifedipino, el labetalol, el metoprolol y el lisinopril [2].',
        'Con Yurani haces dos cosas: la contactas hoy mismo con su médico y no esperas a que se acabe la caja. Y le explicas que no hizo nada mal, que el enalapril era correcto para ella antes y que ahora hay opciones seguras.',
      ],
    },
    {
      titulo: 'El adulto mayor y la lista que creció sola',
      parrafos: [
        'Don Anacleto tiene 85 años y está mareado desde que le subieron la dosis. Su caso parece menor y es el que más veces termina en una fractura.',
        'Con los años cambian tres cosas. El riñón filtra menos aunque la creatinina se vea normal, y por eso las guías piden estimar bien la filtración cuando ese número decide una dosis [1]. El cuerpo tiene menos agua y más grasa, lo que cambia dónde se guardan los medicamentos. Y los reflejos que sostienen la presión al pararse responden más lento.',
        'Por eso la **hipotensión ortostática** es tan frecuente. Se mide fácil: presión acostado o sentado, y otra vez de pie al minuto y a los tres minutos. Casi nadie la mide, y es el dato que explica el mareo.',
        'La otra cara es la polifarmacia. Un antihipertensivo, un diurético, algo para dormir, algo para el dolor. Cada uno tiene sentido por separado; juntos, bajan la presión y enturbian el equilibrio.',
        'La imagen de esta clase muestra el desenlace que se quiere evitar. Una caída en una persona mayor puede significar una cadera rota, cirugía y, muchas veces, no volver a caminar igual.',
        'Con don Anacleto: le tomas la presión sentado y de pie, le preguntas si se mareó al levantarse de la cama, revisas toda la lista y llamas al médico. Casi siempre la respuesta no es un medicamento nuevo, es uno menos.',
      ],
    },
    {
      titulo: 'Antes de una cirugía',
      parrafos: [
        'Queda la llamada del hijo: operan a su mamá el jueves y le dijeron «suspenda todo». Esa frase hace daño.',
        'La regla general es la contraria: la mayoría de los medicamentos cardiovasculares **se mantienen**. Suspender un betabloqueador de golpe antes de una cirugía puede desencadenar angina, arritmias o un infarto, y la ficha del sotalol advierte justo de eso: tras la retirada brusca se han descrito angina, arritmias y algunos infartos [5].',
        'Hay tres grupos que sí requieren decisión. Los **anticoagulantes y antiagregantes**: cuándo suspenderlos y cuándo reiniciarlos depende del procedimiento y del motivo por el que se toman. En alguien con stent reciente, suspender la antiagregación puede causar una trombosis. Esa decisión es del equipo que opera, nunca del paciente.',
        'Los **IECA y ARA II**: a veces se omite la dosis de la mañana por el riesgo de hipotensión durante la anestesia. A veces se mantienen. Depende de para qué los toma.',
        'Los **diuréticos**: con frecuencia se omite la dosis del día, por el ayuno y el riesgo de deshidratación.',
        'Lo que tú haces es concreto: le pides al hijo la lista completa, le dices que no suspenda nada por su cuenta y que lleve esa lista a la consulta preanestésica, con los nombres y las dosis. Si no hay consulta programada, que llame hoy al cirujano. Y una pregunta que casi nadie hace: ¿tiene stent?, ¿desde cuándo?',
      ],
    },
    {
      titulo: 'Una pregunta para los cuatro casos',
      parrafos: [
        'Las cuatro situaciones parecen distintas y se resuelven con la misma secuencia.',
        'Primero: **¿cambió algo en la persona?** Un riñón que empeoró, un embarazo, un año más, una cirugía. Ese cambio es el que vuelve inadecuado un tratamiento que antes servía.',
        'Segundo: **¿qué de lo que toma se vuelve peligroso ahora?** No toda la lista: uno o dos medicamentos. Un antiinflamatorio cuando el riñón ya está enfermo [1], un IECA cuando aparece un embarazo [2].',
        'Tercero: **¿qué se puede medir hoy?** La filtración, el potasio, la presión de pie, la fecha de la cirugía. Datos, no impresiones.',
        'Cuarto: **¿con quién hablo?** El médico tratante, el obstetra, el anestesiólogo. Tu aporte no es decidir, es llegar con el dato antes de que algo pase.',
        'Volvamos al martes. Ubaldina se va sin el ibuprofeno y con una llamada hecha. Yurani sale con cita para hoy y sin culpa. Don Anacleto se va con su presión medida de pie y con una nota para su médico. Y el hijo entendió que «suspenda todo» no era la indicación. Cuatro conversaciones de cinco minutos.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Qué cambia en cada situación',
      alt: 'En el riñón se ajustan dosis y se evitan antiinflamatorios; en el embarazo salen IECA, ARA II y estatinas; en el adulto mayor se vigila la presión de pie; antes de cirugía casi todo se mantiene.',
      columnas: ['Situación', 'Lo que sale o se ajusta', 'Lo que se vigila'],
      filas: [
        ['Enfermedad renal', 'Dosis según filtración; **evitar antiinflamatorios** [1]', 'Potasio, creatinina y plan de días de enfermedad'],
        ['Embarazo', '**Fuera IECA, ARA II y estatinas** [2]', 'Presión, crecimiento del bebé, proteinuria'],
        ['Adulto mayor', 'Menos medicamentos y dosis más bajas', 'Presión de pie, mareo y caídas'],
        ['Antes de cirugía', 'Casi todo **se mantiene**; se deciden anticoagulantes, IECA y diuréticos', 'Tipo de cirugía, stent y fecha'],
      ],
      nota: 'Ninguna de estas decisiones se toma en el mostrador. Lo que sí se hace es detectarlas y avisar.',
      fuente: 'resumen de KDIGO 2024 para farmacéuticos [1] y revisión de hipertensión del embarazo [2].',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'alerta',
      titulo: 'Embarazo con IECA o ARA II',
      texto: 'No es una conversación para la próxima cita. Se contacta hoy a quien formuló. Estos medicamentos se asocian con daño renal del bebé, sobre todo en la segunda mitad del embarazo.',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Presión alta en el embarazo',
      alt: 'Labetalol, metildopa y nifedipino son de elección; atenolol está contraindicado; IECA y ARA II se evitan.',
      columnas: ['Medicamento', 'Lugar en el embarazo', 'Detalle'],
      filas: [
        ['**Labetalol**', 'De elección', 'Conserva mejor la circulación hacia la placenta [2]'],
        ['**Metildopa**', 'De elección', 'Mucha trayectoria; actúa despacio y da sueño [2]'],
        ['**Nifedipino**', 'De elección', 'Muy usado; también se emplea en crisis [2]'],
        ['Atenolol', '**Contraindicado**', 'Se asocia con bajo crecimiento del bebé [2]'],
        ['IECA, ARA II, inhibidores de la renina', '**Se evitan**', 'Daño renal del bebé y malformaciones descritas [2]'],
        ['Estatinas', 'Se suspenden', 'No se usan durante el embarazo'],
      ],
      nota: 'Durante la lactancia hay opciones compatibles, como nifedipino, labetalol, metoprolol y lisinopril [2]. Confirma con el inserto del INVIMA y con el obstetra.',
      fuente: 'revisión de Bajpai y colaboradores [2]; la farmacocinética de los tres primeros, en van de Vusse y colaboradores [4].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Detectar la situación antes de entregar',
      alt: 'Se pregunta por embarazo, por función renal y por cirugía próxima, y en cada caso se avisa antes de entregar.',
      preguntas: [
        { pregunta: '¿Hay embarazo, lactancia o planes de embarazo?', respuestas: [
          { cuando: 'Sí, y toma IECA, ARA II o estatina', hacer: 'Contactar hoy a quien formuló.', tono: 'alto' },
          { cuando: 'No', hacer: 'Preguntar por la función del riñón.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Tiene enfermedad renal o un examen reciente alterado?', respuestas: [
          { cuando: 'Sí', hacer: 'Revisar dosis y nefrotóxicos; enseñar el plan de días de enfermedad.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Seguir con la edad y la cirugía.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Tiene más de 80 años, se marea o lo operan pronto?', respuestas: [
          { cuando: 'Sí', hacer: 'Medir la presión de pie y coordinar con quien lo atiende antes de cambiar nada.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Entregar y dejar las alarmas por escrito.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con las fuentes de la clase [1,2].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una persona con enfermedad renal empieza enalapril y su creatinina sube un poco en el control. ¿Qué significa?',
      opciones: [
        { texto: 'Que el medicamento le está dañando el riñón y hay que suspenderlo ya mismo.', correcta: false, retro: 'Una subida pequeña al comenzar es esperable y no indica daño; a largo plazo estos medicamentos protegen el riñón [1].' },
        { texto: 'Que es una respuesta esperable, y lo que hay que vigilar de cerca es el potasio.', correcta: true, retro: 'La hiperpotasemia es la razón más frecuente para retirarlos, muchas veces sin necesidad [1].' },
        { texto: 'Que debe tomar más líquido y repetir el examen en seis meses.', correcta: false, retro: 'Seis meses es demasiado para un control de inicio, y el líquido no es la respuesta.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Un hombre de 84 años dice que se marea al pararse desde que le subieron el antihipertensivo. ¿Qué haces primero?',
      opciones: [
        { texto: 'Le dices que es normal con la edad y que se levante despacio.', correcta: false, retro: 'Levantarse despacio ayuda, pero no es un hallazgo que se deba dejar pasar: puede terminar en una caída.' },
        { texto: 'Le tomas la presión sentado y de pie, y avisas a su médico con esos números.', correcta: true, retro: 'Es el dato que casi nunca se mide y el que explica el mareo. Con él, el médico puede ajustar.' },
        { texto: 'Le sugieres tomar media tableta hasta la próxima cita.', correcta: false, retro: 'Cambiar la dosis no es decisión del mostrador, y deja la presión sin control ni seguimiento.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Practica con una paciente renal', texto: 'Un caso de enfermedad renal crónica con ajustes de dosis y medicamentos que conviene evitar.', boton: 'Resolver el caso', ruta: '/casos-clinicos/enfermedad-renal-cronica' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de nivel avanzado sobre los medicamentos del corazón, con respuestas razonadas.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: 'La gastroenteritis de doña Facunda',
    enunciado: 'Doña Facunda, de 72 años, tiene enfermedad renal moderada, toma losartán, hidroclorotiazida y metformina. Lleva dos días con vómito y diarrea. Su hija llama para preguntar si le puede dar un antiinflamatorio por el dolor de cuerpo.',
    pasos: [
      { titulo: 'Reconoce la combinación peligrosa', accion: 'Anotas diurético más losartán más deshidratación.', porque: 'Juntos pueden precipitar una falla renal aguda [1].' },
      { titulo: 'Di que no al antiinflamatorio', accion: 'Explicas que es justo el tercer elemento que falta para completar el problema.', porque: 'Los antiinflamatorios encabezan la lista de nefrotóxicos a evitar [1].' },
      { titulo: 'Aplica el plan de días de enfermedad', accion: 'Le dices que consulte hoy si debe suspender temporalmente el diurético y el losartán.', porque: 'Ese plan existe precisamente para estos días [1].' },
      { titulo: 'Vigila lo urgente', accion: 'Le pides que observe si orina poco, si hay confusión o si no puede retener líquidos.', porque: 'Son las señales de que ya no basta con esperar en casa.' },
      { titulo: 'Deja la reanudación por escrito', accion: 'Anotas que los medicamentos se reinician cuando vuelva a comer y beber con normalidad, según indique su médico.', porque: 'Suspender es fácil; lo que suele olvidarse es retomar.' },
    ],
    conclusion: 'La llamada era por un analgésico. Lo que se evitó fue un ingreso por falla renal, y nada de eso necesitó un examen.',
  },
  practica: {
    titulo: 'Dos semanas antes de la cirugía', objetivo: [3],
    enunciado: 'Don Aristóbulo, de 68 años, será operado de la rodilla en quince días. Tiene un stent puesto hace cinco meses y toma aspirina, clopidogrel, bisoprolol, atorvastatina y enalapril. En el hospital le dijeron que «llegue sin tomar nada». Viene a preguntarte qué suspende.',
    preguntas: ['¿Qué grupo exige una decisión médica urgente?', '¿Qué no se debe suspender de golpe?', '¿Qué haces hoy?'],
    pistas: ['Piensa en lo que protege el stent.', 'Hay un medicamento cuya suspensión brusca puede causar angina o arritmias.', 'Hay una consulta que existe para esto.'],
    solucion: [
      '**La antiagregación.** Con un stent de cinco meses, suspender aspirina y clopidogrel puede causar una trombosis del stent. Esa decisión la toman el cardiólogo y el equipo quirúrgico, no el paciente.',
      '**El bisoprolol.** Los betabloqueadores no se suspenden de golpe: puede aparecer angina, arritmia o infarto.',
      '**Lo contactas con la consulta preanestésica hoy**, con la lista completa escrita y la fecha del stent. Le explicas que «no tomar nada» no es una indicación válida para su caso y que no suspenda nada mientras tanto.',
    ],
  },
  caso: {
    titulo: 'Una prueba de embarazo positiva', objetivo: [2],
    contexto: 'Yurani, de 29 años, toma enalapril hace dos años. Hoy te muestra una prueba de embarazo positiva de esta mañana. Calcula unas ocho semanas. Tiene cita de control en tres semanas y pregunta si puede esperar hasta entonces.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le dices que espere la cita: el riesgo mayor es en la segunda mitad del embarazo.', correcta: false, retro: 'Es cierto que el daño renal del bebé se describe sobre todo en la segunda mitad, pero hay reportes de malformaciones y no hay razón para esperar tres semanas [2].' },
      { texto: 'Le dices que suspenda el enalapril hoy y que no tome nada hasta la cita.', correcta: false, retro: 'Quedarse sin tratamiento tampoco es seguro: la presión alta no controlada también daña el embarazo.' },
      { texto: 'La contactas hoy con su médico para cambiar a un antihipertensivo compatible con el embarazo.', correcta: true, retro: 'Hay opciones de elección, como labetalol, metildopa o nifedipino [2]. El cambio se hace ya, no en tres semanas.' },
      { texto: 'Le cambias tú el enalapril por metildopa, que es de elección.', correcta: false, retro: 'La molécula y la dosis las define quien formula. Tu papel es que esa decisión ocurra hoy.' },
    ],
  },
  errores: [
    { error: 'Entregar un antiinflamatorio a alguien con enfermedad renal sin avisar.', correccion: 'Encabezan la lista de lo que se evita, y muchas veces se compran sin fórmula [1].' },
    { error: 'Retirar un IECA porque la creatinina subió un poco al empezar.', correccion: 'Es esperable. Lo que obliga a actuar es el potasio alto [1].' },
    { error: 'Dejar un IECA o un ARA II durante el embarazo «hasta la próxima cita».', correccion: 'Se contacta hoy a quien formuló y se cambia a un medicamento de elección [2].' },
    { error: 'Interpretar un mareo del adulto mayor como algo de la edad.', correccion: 'Se mide la presión de pie. Una caída puede costar una cadera.' },
    { error: 'Aceptar un «suspenda todo» antes de una cirugía.', correccion: 'La mayoría se mantiene. Lo que se decide caso por caso son anticoagulantes, IECA y diuréticos.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué medicamentos encabezan la lista de nefrotóxicos a evitar?', respuesta: 'Los antiinflamatorios. Además se revisan las dosis según la filtración.' },
    { objetivo: 1, pregunta: '¿Para qué sirve el plan de días de enfermedad?', respuesta: 'Para saber qué suspender durante vómito, diarrea o fiebre y evitar una falla renal aguda.' },
    { objetivo: 2, pregunta: '¿Cuáles son los antihipertensivos de elección en el embarazo?', respuesta: 'Labetalol, metildopa y nifedipino. El atenolol está contraindicado.' },
    { objetivo: 2, pregunta: '¿Qué pasa con las estatinas y la amiodarona en el embarazo?', respuesta: 'Las estatinas se suspenden y la amiodarona se evita por el efecto sobre la tiroides del bebé.' },
    { objetivo: 3, pregunta: '¿Cómo se detecta la hipotensión ortostática?', respuesta: 'Midiendo la presión acostado o sentado y luego de pie, al minuto y a los tres minutos.' },
    { objetivo: 4, pregunta: '¿Qué medicamento no se suspende de golpe antes de una cirugía?', respuesta: 'El betabloqueador: su retirada brusca puede causar angina, arritmias o infarto.' },
  ],
  resumen: [
    'Cuando el **riñón filtra menos**, se ajustan dosis, se evitan los antiinflamatorios y se enseña el plan de días de enfermedad.',
    'En el **embarazo** salen IECA, ARA II y estatinas, y entran labetalol, metildopa o nifedipino.',
    'En el **adulto mayor**, mide la presión de pie: el mareo es la antesala de una caída.',
    'Antes de una **cirugía**, casi todo se mantiene; lo que se decide es la antiagregación, los IECA y los diuréticos.',
    'La secuencia es siempre la misma: qué cambió, qué se vuelve peligroso, qué se puede medir y con quién hablo.',
  ],
  referencias: [
{ cita: 'Awdishu L, Maxson R, Gratt C, Rubenzik T, Battistella M. KDIGO 2024 clinical practice guideline on evaluation and management of chronic kidney disease: A primer on what pharmacists need to know. Am J Health Syst Pharm. 2025;82(12):e600-13.', url: 'https://doi.org/10.1093/ajhp/zxaf044' },
    { cita: 'Bajpai D, Popa C, Verma P, Dumanski S, Shah S. Evaluation and Management of Hypertensive Disorders of Pregnancy. Kidney360. 2023;4(10):1512-25.', url: 'https://doi.org/10.34067/KID.0000000000000228' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Trangorex 200 mg comprimidos [Internet]. Madrid: AEMPS; 2022 [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/48048/FT_48048.html', url: 'https://cima.aemps.es/cima/dochtml/ft/48048/FT_48048.html' },
    { cita: 'van de Vusse D, Mian P, Schoenmakers S, Flint RB, Visser W, Allegaert K, et al. Pharmacokinetics of the most commonly used antihypertensive drugs throughout pregnancy methyldopa, labetalol, and nifedipine: a systematic review. Eur J Clin Pharmacol. 2022;78(11):1763-76.', url: 'https://doi.org/10.1007/s00228-022-03382-3' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Sotalol Sandoz 80 mg comprimidos EFG [Internet]. Madrid: AEMPS [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/89413/FT_89413.html', url: 'https://cima.aemps.es/cima/dochtml/ft/89413/FT_89413.html' },
  ],
  keywords: ['fármacos cardiovasculares en enfermedad renal', 'antihipertensivos en el embarazo', 'labetalol embarazo', 'IECA y embarazo', 'adulto mayor polifarmacia', 'hipotensión ortostática', 'manejo perioperatorio de medicamentos', 'nefrotóxicos'],
};
