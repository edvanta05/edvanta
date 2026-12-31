/**
 * Fuentes abiertas el 26-dic-2026.
 *
 * Fichas técnicas en CIMA: Propofol Fresenius 10 mg/ml (4.4, síndrome de infusión y límite de
 * 4 mg/kg/h durante más de 48 horas) y Sevoflurano Baxter (4.4, hipertermia maligna, QT,
 * hiperpotasemia y absorbentes de CO2 desecados). Texto en PubMed Central: Akhigbe 2022
 * (patrón de Brugada con propofol) y Paramsothy 2023 (efectos arrítmicos del propofol).
 *
 * NO se abrieron: guías de anestesia ni textos de farmacología; la clase se limita a lo que
 * dicen las fichas y los dos artículos citados.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Anestésicos generales inhalados e intravenosos',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Hoy vas a ver los medicamentos que apagan la conciencia: los que se respiran y los que entran por la vena. No vas a administrarlos, pero sí vas a prepararlos, custodiarlos y revisarlos, y en una unidad de cuidados intensivos puedes ser quien note a tiempo que algo va mal con una infusión.' },
  objetivo: 'El objetivo de esta clase es que distingas los anestésicos generales por vía y duración, y reconozcas sus riesgos más graves.',
  gancho: {
    titulo: 'Cuarto día de sedación',
    texto: 'En la unidad de cuidados intensivos hay un hombre de 21 años con convulsiones que no ceden. Lleva cuatro días sedado con propofol y han tenido que subir la dosis varias veces. Esta mañana la enfermera comenta, de paso, que el paciente está con el pulso bajo y que los gases muestran acidosis. Alguien dice que puede ser la infección. Tú tienes la hoja de infusiones en la mano y ves cuánto propofol lleva. ¿Qué dirías en esa conversación?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/patron-de-brugada-con-propofol.webp', ancho: 650, alto: 354,
      alt: 'Electrocardiograma de doce derivaciones con el segmento ST elevado y en forma de bóveda en las derivaciones V1 y V2.',
      pie: 'Mira las dos primeras derivaciones del pecho: el trazo sube y baja con forma de bóveda. Es el llamado patrón de Brugada, y apareció en un paciente crítico que recibía propofol en infusión. Diez horas después de suspenderlo, el trazo volvió a la normalidad.',
      credito: { fuente: 'Akhigbe E, Ezeh E, Dao B, et al. Case Rep Cardiol. 2022;2022:9226861, figura 1', url: 'https://doi.org/10.1155/2022/9226861', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/crisis-de-hipertermia-maligna-en-cirugia.webp', ancho: 779, alto: 495,
      alt: 'Gráfico con cuatro líneas durante una cirugía: el dióxido de carbono espirado y la frecuencia cardíaca suben de golpe, la presión cae y la temperatura sube.',
      pie: 'Una crisis de hipertermia maligna, minuto a minuto. Hasta los 80 minutos todo va plano. Después, el dióxido de carbono espirado y el pulso se disparan, la presión cae y la temperatura sube. Es de una adolescente operada de columna. Se recuperó con dantroleno y enfriamiento.',
      credito: { fuente: 'Kardm SM, Alsiddiky A, Alamri AJ, et al. Front Pediatr. 2025;13:1601801, figura 3', url: 'https://doi.org/10.3389/fped.2025.1601801', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: '¿Por qué un anestésico que se respira hace efecto tan rápido?', respuesta: 'Porque pasa del pulmón a la sangre y de la sangre al cerebro sin obstáculos: son moléculas muy liposolubles y muy pequeñas.' },
    { pregunta: 'Si un medicamento despierta a los pocos minutos de suspenderlo, ¿significa que ya salió del cuerpo?', respuesta: 'No. Muchas veces solo se repartió a otros tejidos. El cuerpo todavía lo tiene, y por eso una infusión larga se comporta distinto de una dosis única.' },
  ],
  objetivos: [
    'Diferenciar los anestésicos inhalados de los intravenosos y sus usos.',
    'Explicar por qué el despertar rápido no significa eliminación rápida.',
    'Reconocer el síndrome de infusión por propofol y sus señales tempranas.',
    'Identificar los riesgos propios de los inhalados, empezando por la hipertermia maligna.',
  ],
  conceptos: [
    { icono: 'Wind', termino: 'Anestésico inhalado', definicion: 'Se administra como vapor y se elimina sobre todo por el pulmón. El sevoflurano es el más usado [1].' },
    { icono: 'Syringe', termino: 'Anestésico intravenoso', definicion: 'Entra directo a la sangre. El propofol es el ejemplo principal [2].' },
    { icono: 'Repeat', termino: 'Redistribución', definicion: 'El medicamento sale del cerebro hacia otros tejidos. Explica el despertar rápido sin que el cuerpo lo haya eliminado.' },
    { icono: 'AlertTriangle', termino: 'Síndrome de infusión por propofol', definicion: 'Cuadro grave con acidosis, daño muscular, falla renal y del corazón, asociado a dosis altas y prolongadas [2].' },
    { icono: 'Thermometer', termino: 'Hipertermia maligna', definicion: 'Reacción hipermetabólica del músculo desencadenada por anestésicos inhalados en personas susceptibles [1].' },
  ],
  mapa: {
    centro: 'Dormir y despertar',
    ramas: [
      { titulo: 'Inhalados', icono: 'Wind', nodos: ['Sevoflurano', 'Salen por el pulmón', 'Riesgo de hipertermia maligna'] },
      { titulo: 'Intravenosos', icono: 'Syringe', nodos: ['Propofol', 'Inicio en segundos', 'Infusión prolongada: cuidado'] },
      { titulo: 'Qué vigilar', icono: 'Activity', nodos: ['Acidosis', 'CK y potasio', 'Triglicéridos', 'Electrocardiograma'] },
      { titulo: 'Urgencias', icono: 'Siren', nodos: ['Dióxido de carbono que sube', 'Rigidez muscular', 'Fiebre rápida'] },
    ],
  },
  secciones: [
    {
      titulo: 'Dos caminos para apagar la conciencia',
      parrafos: [
        'Los anestésicos generales hacen algo que todavía no se entiende del todo: apagan la conciencia de forma reversible. Lo que sí está claro es que casi todos potencian la señal que frena al cerebro y debilitan la que lo excita.',
        'Hay dos caminos. El **inhalado** entra por el pulmón como vapor, pasa a la sangre y de ahí al cerebro. El más usado hoy es el **sevoflurano** [1].',
        'El **intravenoso** entra directo a la sangre. El rey es el **propofol**, una emulsión blanca que se parece a la leche porque va disuelto en grasa [2].',
        'La gran ventaja del inhalado es que se puede medir: la concentración que entra y la que sale se vigilan en tiempo real, y la eliminación ocurre sobre todo por el mismo pulmón. La del intravenoso es que no depende de la vía aérea y produce menos náusea.',
        'Hay una diferencia que conviene tener clara desde ahora. Los inhalados se guardan en frascos para un vaporizador y nunca se inyectan. El propofol, en cambio, es una emulsión que se maneja como cualquier inyectable, con una exigencia extra de asepsia porque su base es grasa y favorece el crecimiento de microorganismos.',
        'En la práctica se combinan con otros medicamentos: analgésicos para el dolor, relajantes para que el músculo no interfiera y, a veces, benzodiacepinas. La anestesia no es un medicamento: es un conjunto.',
      ],
    },
    {
      titulo: 'Por qué se despierta tan rápido',
      parrafos: [
        'Aquí hay una idea que conviene entender bien, porque explica muchas decisiones.',
        'Cuando se inyecta propofol, llega al cerebro en el tiempo que tarda la sangre en ir del brazo a la cabeza. La persona se duerme en segundos. Si no se repite la dosis, despierta en minutos.',
        'Pero no despierta porque el cuerpo lo haya eliminado. Despierta porque el medicamento **se fue del cerebro hacia otros tejidos**, sobre todo al músculo y a la grasa. A eso se le llama redistribución.',
        'La diferencia importa muchísimo. En una dosis única, los tejidos están vacíos y se llevan el medicamento rápido. En una **infusión de días**, esos tejidos ya están llenos: no hay a dónde redistribuir, y el despertar se vuelve lento e impredecible.',
        'Con el sevoflurano pasa algo parecido y su ficha lo aprovecha: como se elimina sobre todo por el pulmón, la profundidad de la anestesia se ajusta cambiando lo que entra, y la recuperación empieza al cerrar el vaporizador [1].',
        'Lo mismo ocurre con los inhalados. En una cirugía corta, la persona despierta casi al cerrar el vaporizador. En una anestesia larga, el gas guardado en la grasa sigue saliendo durante horas.',
        'Hay otra consecuencia práctica. Si alguien pregunta cuánto tarda en «salir» una anestesia para poder manejar o firmar un documento, la respuesta no es «cuando despierte». Es bastante más tarde, y por eso después de una sedación se pide acompañante y se prohíbe conducir el resto del día.',
        'Esto, en el paciente del comienzo, tiene una consecuencia directa: cuatro días de infusión no son cuatro dosis. Son un depósito lleno.',
        'Por eso en cuidados intensivos la sedación se mide distinto. No basta con «está dormido»: se usan escalas, se baja la dosis a diario para ver cómo responde y se revisa si todavía hace falta. Una sedación que nadie cuestiona es la que termina en problemas.',
      ],
    },
    {
      titulo: 'El riesgo del propofol en infusión larga',
      parrafos: [
        'La ficha del propofol describe un cuadro que hay que conocer de memoria. Se llama **síndrome de infusión por propofol**.',
        'Es una combinación de **acidosis metabólica, destrucción muscular, potasio alto, hígado grande, falla renal, triglicéridos altos, arritmias y falla del corazón** que avanza rápido y que suele no responder a los medicamentos de soporte [2]. Puede causar la muerte.',
        'La ficha también dice quién está en riesgo: personas con lesiones neurológicas graves o sepsis, con poco aporte de oxígeno a los tejidos, y quienes reciben dosis altas de vasoconstrictores, corticoides, inotrópicos o del propio propofol. Y pone una cifra: **por lo general con más de 4 miligramos por kilo y hora durante más de 48 horas** [2].',
        'Entre los hallazgos descritos está un electrocardiograma con el segmento ST elevado en forma de bóveda, el llamado patrón de Brugada [2]. La imagen de esta clase es justo eso: apareció en un paciente crítico con propofol y se normalizó diez horas después de suspenderlo [4].',
        'El propofol además bloquea canales de sodio del corazón, lo que explica tanto efectos antiarrítmicos como proarrítmicos [3]. En personas con síndrome de Brugada conocido, suele evitarse.',
        'Lo que la ficha pide es sencillo y es donde entras tú: estar alerta y **considerar bajar la dosis o suspender ante los primeros signos** [2]. No hace falta esperar al cuadro completo.',
      ],
    },
    {
      titulo: 'Los riesgos de los inhalados',
      parrafos: [
        'El sevoflurano tiene su propia lista, y la encabeza la **hipertermia maligna**.',
        'En personas susceptibles, los anestésicos inhalados potentes desencadenan un estado hipermetabólico del músculo, con una demanda enorme de oxígeno [1]. La ficha describe el cuadro: **hipercapnia**, es decir, dióxido de carbono alto, y además rigidez muscular, taquicardia, respiración rápida, cianosis, arritmias y presión inestable [1]. Hay muertes descritas con sevoflurano [1].',
        'El tratamiento, según la misma ficha, es **suspender el agente desencadenante, administrar dantroleno por vena y dar soporte**; después puede aparecer falla renal, así que se vigila la orina [1].',
        'Mira el gráfico de la clase: todo plano hasta los 80 minutos y luego el dióxido de carbono y el pulso disparados. Ese es el aviso, y llega antes que la fiebre.',
        'Hay otros dos riesgos en la ficha que conviene conocer. Puede **alargar el intervalo QT**, con casos excepcionales de torsades de pointes [1]. Y se han descrito aumentos de potasio con arritmias y muertes, sobre todo en personas con enfermedad neuromuscular latente, a veces junto con succinilcolina [1].',
        'Un detalle técnico que es responsabilidad compartida con el servicio farmacéutico: la cal sodada del circuito, cuando se deseca, reacciona con el sevoflurano y la reacción es exotérmica [1]. Por eso los absorbentes se cambian según protocolo.',
      ],
    },
    {
      titulo: 'Qué hace el farmacéutico aquí',
      parrafos: [
        'Puede parecer que esta clase no es tuya. Lo es, en cinco puntos concretos.',
        '**Custodia y preparación.** El propofol es una emulsión lipídica sin conservantes potentes: se maneja con técnica estéril estricta y la jeringa no se guarda para después.',
        '**Cálculo y vigilancia de la dosis.** Convertir una velocidad de infusión a miligramos por kilo y hora es una cuenta que a veces nadie hace. Si supera 4 y lleva más de 48 horas, hay que decirlo [2].',
        '**Aporte de grasa.** El propofol lleva lípidos, y en nutrición parenteral eso se descuenta. La ficha pide vigilar los lípidos en sangre en pacientes con riesgo de sobrecarga [2].',
        '**Disponibilidad del antídoto.** El dantroleno es el tratamiento de la hipertermia maligna [1], y su disponibilidad en el quirófano no se improvisa. Saber dónde está y cuánto hay es gestión farmacéutica.',
        'Volvamos al muchacho de los cuatro días. Lo que dirías es esto: lleva más de 48 horas de infusión, hoy subió la dosis, y tiene acidosis con pulso bajo. Propones calcular la dosis exacta por kilo y hora, pedir CK, potasio, triglicéridos, función renal y un electrocardiograma, y plantear al equipo cambiar de sedante mientras se descarta el síndrome. No hace falta tener razón: hace falta que alguien lo nombre a tiempo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Inhalados e intravenosos, lado a lado',
      alt: 'El sevoflurano entra y sale por el pulmón y puede desencadenar hipertermia maligna; el propofol entra por la vena y su riesgo mayor es el síndrome de infusión.',
      columnas: ['Qué se compara', 'Inhalados (sevoflurano)', 'Intravenosos (propofol)'],
      filas: [
        ['Cómo entra', 'Vapor, por el pulmón', 'Directo a la vena'],
        ['Cómo sale', 'Sobre todo por el pulmón', 'Metabolismo hepático y redistribución'],
        ['Ventaja', 'Se mide en tiempo real', 'No depende de la vía aérea; menos náusea'],
        ['Riesgo mayor', '**Hipertermia maligna** [1]', '**Síndrome de infusión** [2]'],
        ['Otros riesgos', 'QT largo, potasio alto [1]', 'Hipotensión, dolor al inyectar, arritmias [2,3]'],
      ],
      fuente: 'fichas técnicas del propofol [2] y del sevoflurano [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Propofol más de 48 horas',
      texto: 'Con más de 4 miligramos por kilo y hora durante más de dos días, el riesgo del síndrome de infusión es real. Acidosis inexplicada, CK alta o un electrocardiograma raro obligan a replantear la sedación, sin esperar el cuadro completo.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'Una crisis de hipertermia maligna',
      alt: 'Primero sube el dióxido de carbono espirado y el pulso, después aparecen rigidez y fiebre, se suspende el agente, se pone dantroleno y se vigila el riñón.',
      hitos: [
        { cuando: 'Primero', titulo: 'Sube el CO2 espirado', texto: 'Es el signo más temprano y el más constante [1].', tono: 'alerta' },
        { cuando: 'Enseguida', titulo: 'Pulso rápido y respiración rápida', texto: 'El cuerpo intenta compensar el consumo de oxígeno.', tono: 'alerta' },
        { cuando: 'Después', titulo: 'Rigidez y fiebre', texto: 'La temperatura sube rápido; la rigidez puede faltar.', tono: 'alto' },
        { cuando: 'Tratamiento', titulo: 'Suspender y dantroleno', texto: 'Se retira el agente desencadenante y se administra dantroleno por vena [1].', tono: 'bien' },
        { cuando: 'Después de la crisis', titulo: 'Vigilar el riñón', texto: 'Puede aparecer falla renal; se controla la orina [1].', tono: 'normal' },
      ],
      fuente: 'ficha técnica del sevoflurano [1]; el gráfico de la clase, del caso de Kardm y colaboradores.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Revisas una sedación prolongada',
      alt: 'Se calcula la dosis por kilo y hora, se mira el tiempo de infusión y se buscan acidosis, CK alta o cambios del electrocardiograma.',
      preguntas: [
        { pregunta: '¿La infusión lleva más de 48 horas?', respuestas: [
          { cuando: 'Sí', hacer: 'Calcular miligramos por kilo y hora y anotarlo.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Vigilar igual los signos de alarma.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Supera 4 miligramos por kilo y hora?', respuestas: [
          { cuando: 'Sí', hacer: 'Plantear al equipo bajar la dosis o cambiar de sedante [2].', tono: 'alto' },
          { cuando: 'No', hacer: 'Revisar los exámenes recientes.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Hay acidosis, CK alta, triglicéridos altos o un electrocardiograma nuevo y raro?', respuestas: [
          { cuando: 'Sí', hacer: 'Nombrar la sospecha de síndrome de infusión hoy.', tono: 'alto' },
          { cuando: 'No', hacer: 'Dejar programado el control y el aporte de lípidos.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con la ficha técnica del propofol [2].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una persona despierta cinco minutos después de una dosis única de propofol. ¿Qué pasó con el medicamento?',
      opciones: [
        { texto: 'El hígado ya lo eliminó por completo.', correcta: false, retro: 'El hígado no alcanza a eliminarlo en cinco minutos. La eliminación completa tarda mucho más.' },
        { texto: 'Salió del cerebro hacia el músculo y la grasa.', correcta: true, retro: 'Es la redistribución, y explica por qué una infusión larga se comporta de otra manera.' },
        { texto: 'Nunca llegó realmente al cerebro.', correcta: false, retro: 'Sí llegó: por eso la persona se durmió en segundos.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Durante una cirugía con sevoflurano, el dióxido de carbono espirado sube rápido y el pulso se acelera. Todavía no hay fiebre. ¿Qué piensas?',
      opciones: [
        { texto: 'Que es una anestesia superficial y hay que profundizarla.', correcta: false, retro: 'Puede parecerlo, y por eso se pierde tiempo. La hipercapnia inexplicada obliga a descartar hipertermia maligna.' },
        { texto: 'Que puede ser el inicio de una hipertermia maligna.', correcta: true, retro: 'El dióxido de carbono que sube es el signo más temprano; la fiebre llega después [1].' },
        { texto: 'Que hay que esperar la temperatura para decidir.', correcta: false, retro: 'Esperar la fiebre es esperar demasiado.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa un medicamento de alto riesgo', texto: 'Qué se vigila en un medicamento que se infunde por horas y exige cálculo por kilo.', boton: 'Consultar la ficha', ruta: '/vademecum/clonazepam' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas sobre farmacología general y seguridad del paciente, con respuestas razonadas.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'La cuenta que nadie hizo',
    enunciado: 'Paciente de 70 kilos, sedado con propofol al 1 %, es decir 10 miligramos por mililitro. La bomba va a 35 mililitros por hora y lleva 60 horas de infusión. Te preguntan si esa velocidad es segura.',
    pasos: [
      { titulo: 'Pasa la velocidad a miligramos', accion: '35 mililitros por hora, a 10 miligramos por mililitro, son 350 miligramos por hora.', porque: 'La ficha razona en miligramos por kilo y hora, no en mililitros [2].' },
      { titulo: 'Divide por el peso', accion: '350 entre 70 son 5 miligramos por kilo y hora.', porque: 'Es la unidad que permite comparar con el umbral de la ficha.' },
      { titulo: 'Compara con el umbral', accion: 'Está por encima de 4, y la infusión ya pasó de 48 horas.', porque: 'La ficha señala ese escenario como el de mayor riesgo de síndrome de infusión [2].' },
      { titulo: 'Pide los exámenes que corresponden', accion: 'Gases arteriales, CK, potasio, triglicéridos, función renal y electrocardiograma.', porque: 'Son los componentes descritos del síndrome [2].' },
      { titulo: 'Propón una alternativa', accion: 'Planteas al equipo bajar la dosis o cambiar a otro sedante.', porque: 'La ficha pide considerar reducir o interrumpir ante los primeros signos [2].' },
    ],
    conclusion: 'La cuenta tomó treinta segundos. Lo difícil no era el cálculo: era que alguien lo hiciera y lo dijera en voz alta.',
  },
  practica: {
    titulo: 'La hija que pregunta por la anestesia', objetivo: [2,3],
    enunciado: 'A un niño de 7 años lo van a operar de las amígdalas. Su mamá cuenta, preocupada, que a un tío del niño «le dio fiebre altísima en una cirugía y casi se muere». No recuerda el nombre de nada. Te pregunta si debería decírselo a alguien.',
    preguntas: ['¿Qué sospechas?', '¿Por qué importa el antecedente familiar?', '¿Qué le dices?'],
    pistas: ['Fiebre muy alta durante una anestesia.', 'La susceptibilidad se hereda.', 'Hay una conversación que debe ocurrir antes de la cirugía, no después.'],
    solucion: [
      '**Una posible hipertermia maligna** en ese familiar. Es una reacción desencadenada por los anestésicos inhalados potentes y por la succinilcolina en personas susceptibles [1].',
      '**Porque la susceptibilidad es genética.** Si un familiar la tuvo, el equipo puede planear la anestesia sin agentes desencadenantes y tener preparado el dantroleno.',
      '**Que sí, que lo diga, y antes de la cirugía.** Le sugieres contarlo en la consulta preanestésica, con el mayor detalle posible, y preguntar a la familia si alguien más ha tenido problemas con anestesias. Es de los antecedentes que más cambian un plan quirúrgico.',
    ],
  },
  caso: {
    titulo: 'Acidosis en el cuarto día', objetivo: [4],
    contexto: 'Hombre de 21 años, sedado con propofol hace cuatro días por convulsiones que no ceden. Hoy tiene bradicardia, acidosis metabólica importante, CK muy alta y los triglicéridos elevados. La dosis se subió ayer. El equipo discute si es la sepsis.',
    pregunta: '¿Qué planteas?',
    opciones: [
      { texto: 'Que es sepsis y que hay que subir el soporte con inotrópicos.', correcta: false, retro: 'Puede haber sepsis, pero varios de esos inotrópicos están entre los factores de riesgo del síndrome de infusión [2].' },
      { texto: 'Que hay que descartar un síndrome de infusión por propofol y revisar la dosis.', correcta: true, retro: 'Acidosis, daño muscular, triglicéridos altos y bradicardia tras una infusión prolongada son el cuadro descrito en la ficha [2].' },
      { texto: 'Que se mantenga el propofol y se repitan los exámenes en 24 horas.', correcta: false, retro: 'El cuadro avanza rápido y suele no responder al soporte. Esperar un día es mucho.' },
      { texto: 'Que el problema es la nutrición parenteral.', correcta: false, retro: 'El aporte de lípidos importa, pero no explica la acidosis con CK alta y bradicardia.' },
    ],
  },
  errores: [
    { error: 'Creer que despertar rápido significa que el medicamento ya se eliminó.', correccion: 'Casi siempre es redistribución. En infusiones largas el despertar se vuelve lento.' },
    { error: 'Vigilar la dosis de propofol en mililitros por hora.', correccion: 'El umbral de riesgo está en miligramos por kilo y hora [2].' },
    { error: 'Esperar la fiebre para sospechar hipertermia maligna.', correccion: 'El dióxido de carbono espirado que sube es el aviso temprano [1].' },
    { error: 'Olvidar que el propofol aporta grasa.', correccion: 'Se descuenta del aporte nutricional y se vigilan los lípidos en sangre [2].' },
    { error: 'No saber dónde está el dantroleno.', correccion: 'Es el tratamiento de la hipertermia maligna [1] y su disponibilidad se planea antes, no durante.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cómo se elimina sobre todo un anestésico inhalado?', respuesta: 'Por el pulmón, el mismo camino por el que entró.' },
    { objetivo: 2, pregunta: '¿Qué es la redistribución?', respuesta: 'Que el medicamento sale del cerebro hacia músculo y grasa, y por eso la persona despierta.' },
    { objetivo: 3, pregunta: 'Menciona cuatro componentes del síndrome de infusión por propofol.', respuesta: 'Acidosis metabólica, destrucción muscular, potasio alto y falla cardíaca. También falla renal y triglicéridos altos.' },
    { objetivo: 3, pregunta: '¿Qué umbral señala la ficha del propofol?', respuesta: 'Más de 4 miligramos por kilo y hora durante más de 48 horas.' },
    { objetivo: 4, pregunta: '¿Cuál es el primer signo de una hipertermia maligna?', respuesta: 'La subida del dióxido de carbono espirado, antes que la fiebre.' },
    { objetivo: 4, pregunta: '¿Cómo se trata?', respuesta: 'Suspendiendo el agente desencadenante, con dantroleno por vena y soporte, y vigilando el riñón.' },
  ],
  resumen: [
    'Los **inhalados** entran y salen por el pulmón; los **intravenosos**, por la vena y el hígado.',
    'El despertar rápido es **redistribución**, no eliminación. En infusiones largas, eso cambia.',
    'El **síndrome de infusión por propofol** se asocia con más de 4 mg/kg/h por más de 48 horas.',
    'El primer signo de la **hipertermia maligna** es el dióxido de carbono espirado que sube.',
    'El trabajo farmacéutico está en el cálculo, la custodia, el aporte de grasa y la disponibilidad del dantroleno.',
  ],
  referencias: [
{ cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Sevoflurano Baxter 100% líquido para inhalación del vapor [Internet]. Madrid: AEMPS [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/72200/FT_72200.html', url: 'https://cima.aemps.es/cima/dochtml/ft/72200/FT_72200.html' },
{ cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Propofol Fresenius 10 mg/ml emulsión inyectable y para perfusión [Internet]. Madrid: AEMPS [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/62134/FT_62134.html', url: 'https://cima.aemps.es/cima/dochtml/ft/62134/FT_62134.html' },
    { cita: 'Paramsothy J, Gutlapalli SD, Ganipineni VDP, Mulango I, Okorie IJ, Arrey Agbor DB, et al. Propofol in ICU Settings: Understanding and Managing Anti-Arrhythmic, Pro-Arrhythmic Effects, and Propofol Infusion Syndrome. Cureus. 2023;15(6):e40456.', url: 'https://doi.org/10.7759/cureus.40456' },
    { cita: 'Akhigbe E, Ezeh E, Dao B, Okoro K, Okhumale P. The Unmasking Effect: Propofol-Induced Brugada Pattern in a Critically Ill Patient. Case Rep Cardiol. 2022;2022:9226861.', url: 'https://doi.org/10.1155/2022/9226861' },
  ],
  keywords: ['anestésicos generales', 'propofol', 'sevoflurano', 'síndrome de infusión por propofol', 'hipertermia maligna', 'dantroleno', 'redistribución', 'sedación prolongada'],
};
