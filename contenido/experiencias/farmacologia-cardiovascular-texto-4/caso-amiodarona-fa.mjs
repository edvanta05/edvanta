/**
 * Fuentes abiertas el 26-dic-2026.
 *
 * Texto en PubMed Central: Merino 2025 (elección del antiarrítmico en fibrilación auricular,
 * seguimiento de la amiodarona, anticoagulación antes de revertir) y Frenkel 2024 (adherencia al
 * seguimiento). Ficha técnica en CIMA: Trangorex.
 *
 * Discrepancia: el consenso europeo aconseja radiografía de tórax, pruebas de función pulmonar y
 * examen de los ojos al empezar y cada año; la ficha española los pide sobre todo ante síntomas.
 * La clase lo dice así y no presenta una sola versión.
 *
 * NO se abrieron: los insertos aprobados por el INVIMA ni la guía europea de fibrilación auricular.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Caso: inicio de amiodarona en fibrilación auricular – plan de monitorización',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Cardiovascular. Esta es la última clase de la unidad y es un caso completo. Vas a acompañar a una persona desde la fórmula hasta el primer año de tratamiento. No hay información nueva que memorizar: vas a usar lo que ya sabes para armar un plan que se pueda escribir en una hoja y entregar.' },
  objetivo: 'El objetivo de esta clase es que construyas el plan de inicio y seguimiento de alguien que empieza amiodarona por una fibrilación auricular.',
  gancho: {
    titulo: 'La hoja en blanco de don Teodoro',
    texto: 'Don Teodoro tiene 72 años y vive en Montería. Hace dos meses le descubrieron una fibrilación auricular. Toma apixabán, carvedilol y losartán, y aun así se cansa al caminar dos cuadras. Hoy el cardiólogo le formuló amiodarona. Llega con la fórmula, la caja de siempre y una hoja de cuaderno doblada. «La doctora dijo que usted me ayuda a organizar los controles», te dice, y te pasa la hoja. Está en blanco. ¿Qué escribes?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/fibrilacion-auricular-con-eyeccion-conservada.webp', ancho: 1400, alto: 745,
      alt: 'Electrocardiograma con picos delgados separados por distancias desiguales y sin ondas regulares entre ellos.',
      pie: 'Mide con los ojos la distancia entre un pico y el otro: nunca es igual, y entre ellos no hay una onda regular. Eso es una fibrilación auricular. Es de un hombre de 94 años con la fracción de eyección en 70 por ciento. El trazo muestra el ritmo. No dice si el corazón se llena bien ni si hay coágulos.',
      credito: { fuente: 'Kurisu S, Fujiwara H. Cureus. 2026;18(9):e116676, figura 3', url: 'https://doi.org/10.7759/cureus.116676', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/trombo-en-orejuela-izquierda.webp', ancho: 800, alto: 938,
      alt: 'Ecografía en tres dimensiones del interior del corazón, con una masa que ocupa casi todo un rincón de la aurícula.',
      pie: 'Un coágulo llena casi por completo un rincón de la aurícula izquierda. Desde ahí puede soltarse un pedazo y viajar al cerebro. Es de una mujer de 50 años con fibrilación auricular y una válvula artificial. Don Teodoro no tiene válvula, así que su riesgo no es igual. El lugar donde se formaría, sí.',
      credito: { fuente: 'D’Angelo M, Manganaro R, Boretti I, et al. Medicine (Baltimore). 2021;100(23):e26137, figura 2', url: 'https://doi.org/10.1097/MD.0000000000026137', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Si la amiodarona puede devolver el ritmo normal, ¿se puede suspender el anticoagulante?', respuesta: 'No. Volver al ritmo normal no borra el riesgo de coágulos, y de hecho el momento de revertir es delicado. Esa decisión es del cardiólogo.' },
    { pregunta: '¿Por qué se piden exámenes antes de la primera tableta, si la persona se siente bien?', respuesta: 'Para tener con qué comparar después. Sin una foto inicial, un resultado alterado en un año no se sabe interpretar.' },
  ],
  objetivos: [
    'Explicar por qué se eligió amiodarona en una persona concreta.',
    'Armar la lista de exámenes iniciales y el calendario del primer año.',
    'Revisar las interacciones antes de entregar la primera caja.',
    'Enseñar las señales de alarma y lo que no debe suspenderse.',
  ],
  conceptos: [
    { icono: 'ClipboardList', termino: 'Foto inicial', definicion: 'Exámenes que se toman antes de empezar: tiroides, hígado, potasio, electrocardiograma y radiografía de tórax [1].' },
    { icono: 'HeartPulse', termino: 'Fracción de eyección', definicion: 'Porcentaje de sangre que el ventrículo expulsa en cada latido. Si está baja, cambia la elección del antiarrítmico [2].' },
    { icono: 'CalendarClock', termino: 'Estado estable', definicion: 'Momento en que la amiodarona llena sus depósitos. El electrocardiograma de control se toma entre el primer y el tercer mes [2].' },
    { icono: 'Droplet', termino: 'Anticoagulación', definicion: 'Tratamiento que evita que se formen coágulos en la aurícula. No se suspende porque el ritmo mejore [2].' },
  ],
  mapa: {
    centro: 'Plan de don Teodoro',
    ramas: [
      { titulo: 'Por qué esta', icono: 'Search', nodos: ['Corazón débil', 'Otras opciones descartadas', 'La más eficaz para el ritmo'] },
      { titulo: 'Antes de empezar', icono: 'ClipboardList', nodos: ['Tiroides e hígado', 'Potasio', 'Electrocardiograma', 'Radiografía de tórax'] },
      { titulo: 'Lo que ya toma', icono: 'Network', nodos: ['Apixabán', 'Carvedilol', 'Sin estatina hoy'] },
      { titulo: 'El calendario', icono: 'CalendarClock', nodos: ['1 a 3 meses: electrocardiograma', 'Cada 6 meses: tiroides e hígado', 'Cada año: pulmón y ojos'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero, entender la decisión',
      parrafos: [
        'Antes de organizar controles, conviene saber por qué se eligió este medicamento. Si no entiendes la decisión, no puedes explicarla, y don Teodoro va a preguntar.',
        'Él tiene fibrilación auricular y sigue con síntomas: se cansa al caminar dos cuadras, con el carvedilol puesto. Cuando bajar la frecuencia no alcanza, se intenta **recuperar el ritmo normal** [2].',
        '¿Y por qué amiodarona y no otra? Las opciones cambian según el corazón. Con un corazón sin daño se prefieren la flecainida, la propafenona o la dronedarona. **Cuando el corazón bombea poco, la amiodarona es de las pocas que quedan** [2].',
        'Conviene además distinguir dos metas. Bajar la frecuencia es hacer que los ventrículos vayan despacio aunque la aurícula siga desordenada. Recuperar el ritmo es otra cosa. Don Teodoro ya tiene lo primero, con el carvedilol, y sigue con síntomas. Por eso se pasa a lo segundo.',
        'Su eficacia es la mayor del grupo: más de 65 de cada 100 personas siguen en ritmo normal al año, por encima de la dronedarona, el sotalol y la propafenona [2]. El precio es su toxicidad, y de eso trata todo lo demás.',
        'Hay un detalle que no es tuyo pero debes conocer. Antes de intentar devolver el ritmo normal hay que asegurar la anticoagulación o descartar un coágulo en la aurícula [2]. Don Teodoro ya toma apixabán. Eso te dice que alguien pensó en ese paso.',
      ],
    },
    {
      titulo: 'La foto inicial que casi nadie toma',
      parrafos: [
        'La amiodarona puede afectar la tiroides, el hígado, el pulmón, los ojos y la piel. Todos esos órganos se vigilan. Pero vigilar sin un punto de partida no sirve de mucho.',
        'Imagina que en un año don Teodoro llega con una TSH alterada. ¿Fue el medicamento o ya estaba así? Sin el examen inicial, nadie lo sabe. Esa es la razón de la foto inicial.',
        'La ficha técnica pide **tiroides, hígado, potasio y electrocardiograma antes de empezar**, y corregir el potasio si está bajo [1]. El consenso europeo agrega **radiografía de tórax, pruebas de función pulmonar y una revisión de los ojos** al comienzo y cada año [2]. La ficha los reserva más para cuando hay síntomas. Pedir la radiografía inicial cuesta poco y evita dudas después.',
        'Lo que se sabe es que esta parte se cumple mal. En un estudio israelí con más de veinticuatro mil personas que tomaban amiodarona, solo **3 de cada 100** tenían todos los exámenes iniciales [3]. La radiografía se hizo en 1 de cada 5, y el electrocardiograma en menos todavía.',
        'El seguimiento posterior va mejor: alrededor de 7 de cada 10 cumplieron los controles de tiroides cada seis meses [3]. Es decir, el eslabón débil es el primer día. Justo el día en que don Teodoro está parado frente a ti.',
      ],
    },
    {
      titulo: 'La lista de medicamentos, antes de entregar',
      parrafos: [
        'Ya viste una clase entera de interacciones. Aquí la aplicas en treinta segundos, con la lista de él en la mano. La amiodarona frena varias de las puertas por donde salen otros medicamentos, y además hace más lento el corazón [4].',
        '**Apixabán.** Es un anticoagulante directo. Con amiodarona puede haber algo más de sangrado. No se suspende: se verifican la dosis y la función del riñón, y se vigilan las encías, la orina y las heces.',
        '**Carvedilol.** Baja el pulso, igual que la amiodarona. Le tomas el pulso hoy y anotas el número. Le explicas que, si se marea o se desmaya, hay que avisar.',
        '**Losartán.** No tiene un problema particular con la amiodarona, pero sí puede bajar la presión junto con el carvedilol. Entra en la misma toma de signos vitales.',
        'Hoy tampoco tiene digoxina. Si algún día se la agregan, conviene recordar que la amiodarona sube sus niveles, y que una revisión reciente propone bajar la digoxina a la mitad al empezar [4]. Lo mismo pasa con la simvastatina, que tiene un tope cuando se combina con amiodarona [4].',
        '**Lo que no está en la lista.** Esto es lo más importante. Hoy no tiene estatina, pero si mañana se la formulan, el médico debe saber que toma amiodarona. Lo mismo con un antibiótico, con una gota para los ojos o con un tratamiento para la hepatitis C. Se lo escribes en la hoja: **cada vez que alguien le formule algo nuevo, tiene que decir que toma amiodarona.** También durante los meses siguientes a dejarla.',
      ],
    },
    {
      titulo: 'El calendario del primer año',
      parrafos: [
        'Ahora sí, la hoja. Un calendario sirve si cabe en una página y si él entiende cada línea.',
        '**Entre el primer y el tercer mes: electrocardiograma.** La amiodarona tarda en llenar sus depósitos, así que el control se hace cuando ya está estable [2]. Después, una vez al año.',
        '**Cada seis meses: tiroides e hígado.** El consenso agrega potasio y magnesio dos veces al año [2]. La ficha española también pide vigilar las transaminasas: si pasan de tres veces el valor normal, se reduce o se suspende [2].',
        '**Cada año: pulmón y ojos.** Radiografía con pruebas de función pulmonar, y revisión oftalmológica [2]. Recuerda que la ficha española los pide sobre todo ante síntomas; con la radiografía inicial hecha, la comparación es más fácil.',
        '**Siempre que aparezcan síntomas:** tos seca nueva, ahogo al subir una loma, pérdida de peso, cambios en la visión, piel amarilla o palpitaciones. Eso no espera al control.',
        'Una advertencia práctica. La tiroides también se altera meses **después** de suspender la amiodarona [1]. Si algún día se la quitan, el calendario no termina ese día.',
      ],
    },
    {
      titulo: 'Lo que don Teodoro se lleva a casa',
      parrafos: [
        'Falta la parte que decide si todo lo anterior funciona: lo que él entiende y recuerda.',
        'Le explicas **para qué es**: no es para la presión ni para la circulación. Es para que el corazón recupere su ritmo y él vuelva a caminar sin cansarse.',
        'Le explicas **cuánto tarda en actuar**. La amiodarona no hace efecto el primer día: llena sus depósitos durante semanas, y por eso a veces se empieza con una dosis mayor que luego baja [1]. Si él espera un cambio inmediato y no lo ve, puede pensar que no sirve y dejarla.',
        'Le explicas **el sol**. La piel se vuelve muy sensible y pueden salir manchas. Sombrero, manga larga y protector, todos los días. En Montería, esto no es un consejo menor.',
        'Le explicas **lo que no debe hacer**: no suspender el apixabán, no dejar la amiodarona por su cuenta, no tomar jugo de toronja y no aceptar un medicamento nuevo sin mencionarla.',
        'Le explicas **las cinco alarmas**: tos seca o ahogo que no tenía, piel u ojos amarillos, cambios en la visión, desmayo o pulso muy lento, y sangrado que no para.',
        'Le explicas, por último, **por qué tantos controles**. No es desconfianza del medicamento: es la manera de usarlo durante años sin sorpresas. La tiroides, el hígado, el pulmón y los ojos pueden afectarse sin avisar, y detectarlo temprano suele bastar para corregirlo [1].',
        'Y escribes la hoja. Primero, los exámenes iniciales que faltan. Después, las fechas del año. Al final, las alarmas y un teléfono. Él se va con un plan, y tú con una fecha para preguntarle cómo le fue. Esa hoja, en el estudio israelí [3], fue la que le faltó a 97 de cada 100 personas.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Lo que se pide antes de la primera tableta',
      alt: 'Antes de empezar se piden tiroides, hígado, potasio, electrocardiograma y radiografía de tórax, cada uno con su razón.',
      columnas: ['Examen', 'Para qué sirve', 'Quién lo pide'],
      filas: [
        ['TSH y hormonas tiroideas', 'Punto de partida. La amiodarona trae yodo', 'Ficha técnica [1] y consenso [2]'],
        ['Transaminasas', 'Detectar daño del hígado y comparar después', 'Ficha técnica [1] y consenso [2]'],
        ['Potasio y magnesio', 'Si están bajos, se corrigen antes de empezar', 'Ficha técnica [1]'],
        ['Electrocardiograma', 'Ver el QT y el pulso de partida', 'Ficha técnica [1]'],
        ['Radiografía de tórax y función pulmonar', 'Con qué comparar si aparece tos', '**Consenso europeo** [2]; la ficha los enfoca en los síntomas'],
        ['Revisión de los ojos', 'Detectar depósitos y cambios', '**Consenso europeo** [2]'],
      ],
      nota: 'En un estudio con más de veinticuatro mil personas, solo el 3 % tenía todos los exámenes iniciales [3].',
      fuente: 'ficha técnica de la amiodarona [1], consenso europeo [2] y Frenkel y colaboradores [3].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'El primer año, mes a mes',
      alt: 'Antes de empezar se toma la foto inicial; entre el primer y el tercer mes, electrocardiograma; cada seis meses, tiroides e hígado; cada año, pulmón y ojos.',
      hitos: [
        { cuando: 'Día cero', titulo: 'Foto inicial', texto: 'Tiroides, hígado, potasio, electrocardiograma y radiografía.', tono: 'bien' },
        { cuando: 'Primeras semanas', titulo: 'Revisar lo que cambió', texto: 'Pulso, presión, sangrado y tolerancia.', tono: 'normal' },
        { cuando: '1 a 3 meses', titulo: 'Electrocardiograma', texto: 'Cuando el medicamento ya está estable.', tono: 'alerta' },
        { cuando: 'Cada 6 meses', titulo: 'Tiroides e hígado', texto: 'Con potasio y magnesio dos veces al año.', tono: 'normal' },
        { cuando: 'Cada año', titulo: 'Pulmón y ojos', texto: 'Radiografía con función pulmonar y revisión oftalmológica.', tono: 'alerta' },
        { cuando: 'Si se suspende', titulo: 'No se cierra el calendario', texto: 'La tiroides puede alterarse meses después.', tono: 'alto' },
      ],
      fuente: 'ficha técnica [1] y consenso europeo [2].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Tos seca nueva en alguien con amiodarona',
      texto: 'No se maneja como una gripa. Tos que no cede, ahogo al esfuerzo o pérdida de peso obligan a una valoración médica pronta, con radiografía de tórax.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Qué haces con la primera fórmula de amiodarona',
      alt: 'Se revisan los exámenes iniciales, después las interacciones y al final se entrega con el plan escrito.',
      preguntas: [
        { pregunta: '¿Tiene tiroides, hígado, potasio y electrocardiograma recientes?', respuestas: [
          { cuando: 'No', hacer: 'Pedir que se ordenen antes de empezar y avisar a quien formuló.', tono: 'alerta', sigue: true },
          { cuando: 'Sí', hacer: 'Mirar si el potasio está bajo.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Toma digoxina, warfarina, simvastatina o algo que baje el pulso?', respuestas: [
          { cuando: 'Sí', hacer: 'Llamar y proponer el ajuste antes de entregar.', tono: 'alto' },
          { cuando: 'No', hacer: 'Tomar el pulso y la presión, y anotarlos.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Sabe las alarmas y tiene fechas de control escritas?', respuestas: [
          { cuando: 'No', hacer: 'Escribir la hoja antes de que se vaya.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Entregar y acordar cuándo vuelve.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con la ficha técnica [1] y el consenso europeo [2].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Don Teodoro trae exámenes de hace tres semanas: TSH normal y transaminasas normales. No hay radiografía ni electrocardiograma. ¿Qué haces?',
      opciones: [
        { texto: 'Entregar: la tiroides y el hígado son lo más importante.', correcta: false, retro: 'Son importantes, pero el electrocardiograma inicial marca el punto de partida del QT y del pulso.' },
        { texto: 'Entregar y pedir que se hagan en el próximo control, en seis meses.', correcta: false, retro: 'Dentro de seis meses ya no serían una foto inicial: el medicamento habrá actuado.' },
        { texto: 'Avisas que faltan el electrocardiograma y la radiografía, y propones hacerlos ya.', correcta: true, retro: 'Es el momento de pedirlos. Después ya no sirven para comparar.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'A los ocho meses, don Teodoro cuenta que ya no se cansa y pregunta si puede dejar el apixabán. ¿Qué le dices?',
      opciones: [
        { texto: 'Que sí puede dejarlo, porque el corazón ya volvió a su ritmo normal.', correcta: false, retro: 'Sentirse mejor no elimina el riesgo de coágulos, y la fibrilación puede volver sin que él la sienta.' },
        { texto: 'Que lo tome día de por medio mientras consulta con su médico.', correcta: false, retro: 'Media protección no existe con un anticoagulante. Es una decisión médica completa.' },
        { texto: 'Que no lo suspenda y lo pregunte en su control.', correcta: true, retro: 'La anticoagulación se decide por el riesgo de accidente cerebrovascular, no por cómo se siente hoy.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Practica con el caso completo', texto: 'Un paciente con fibrilación auricular, con preguntas y la explicación de cada respuesta.', boton: 'Resolver el caso', ruta: '/casos-clinicos/fibrilacion-auricular' },
    { titulo: 'Cierra la unidad', texto: 'Preguntas de nivel avanzado sobre antiarrítmicos y seguridad del paciente.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: 'La hoja de don Teodoro, línea por línea',
    enunciado: 'Tienes cinco minutos y una hoja de cuaderno. Él trae la fórmula de amiodarona, el apixabán, el carvedilol y el losartán, y exámenes de tiroides e hígado de hace tres semanas, normales.',
    pasos: [
      { titulo: 'Escribe lo que falta hoy', accion: 'Anotas: electrocardiograma, potasio y radiografía de tórax.', porque: 'La ficha pide el electrocardiograma y corregir el potasio antes de empezar [1]; la radiografía deja con qué comparar [2].' },
      { titulo: 'Toma y anota sus signos', accion: 'Pulso y presión de hoy, con la fecha.', porque: 'El carvedilol y la amiodarona bajan los dos el pulso. Sin el número de hoy, no sabrás si cambió.' },
      { titulo: 'Escribe las fechas del año', accion: 'Electrocardiograma entre el primer y el tercer mes; tiroides e hígado a los seis; pulmón y ojos al año.', porque: 'Ese es el calendario del consenso europeo [2].' },
      { titulo: 'Escribe la frase clave', accion: '«Dígale a todo médico que toma amiodarona, también si la suspende».', porque: 'Las interacciones siguen varios meses después de la última tableta [1].' },
      { titulo: 'Escribe las alarmas y un teléfono', accion: 'Tos o ahogo nuevos, piel amarilla, cambios en la visión, desmayo y sangrado que no para.', porque: 'Entre un control y otro, él y su familia son la vigilancia.' },
    ],
    conclusion: 'La hoja no tiene nada sofisticado. Tiene lo que, según el estudio israelí, casi nunca se hace: el comienzo bien hecho.',
  },
  practica: {
    titulo: 'Catorce meses después', objetivo: [2, 4],
    enunciado: 'Don Teodoro vuelve. Cumplió los controles de tiroides e hígado, todos normales. Hoy cuenta que lleva un mes con tos seca y que se cansa más que antes al caminar. Perdió tres kilos. No tiene fiebre. Su última radiografía es la inicial, de hace catorce meses.',
    preguntas: ['¿Qué sospechas?', '¿Por qué sirve tanto la radiografía inicial?', '¿Qué haces hoy?'],
    pistas: ['Tos seca, ahogo y pérdida de peso, sin fiebre.', 'Piensa en lo que se puede comparar.', 'No es una urgencia de minutos, pero tampoco espera un mes.'],
    solucion: [
      '**Daño pulmonar por amiodarona.** Afecta a 1 o 2 de cada 100 personas y se presenta con tos, ahogo y pérdida de peso [2]. No se descarta solo porque la tiroides y el hígado estén bien.',
      '**Porque permite comparar.** Una radiografía nueva, al lado de la inicial, muestra si algo cambió. Sin la primera, un hallazgo dudoso se queda en duda.',
      '**Valoración médica pronta**, con radiografía de tórax y, si el médico lo considera, pruebas de función pulmonar. No le sugieres suspender la amiodarona por tu cuenta: esa decisión, y el reemplazo para su arritmia, son del cardiólogo. Si aparece ahogo en reposo, va a urgencias.',
    ],
  },
  caso: {
    titulo: 'El examen que nadie pidió', objetivo: [1, 2],
    contexto: 'Otra persona, Bertilda, de 66 años, llega con su primera fórmula de amiodarona. No trae ningún examen. Cuenta que hace años le dijeron que tenía «la tiroides lenta», pero no toma nada para eso y no recuerda cuándo se la revisaron. Se siente bien y tiene afán.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Entregar hoy y anotar que se haga la prueba de tiroides en su próximo control de rutina.', correcta: false, retro: 'Con un antecedente de tiroides, ese examen no es un control de rutina: es parte de la decisión de empezar.' },
      { texto: 'No entregar aún y hablar hoy con quien formuló sobre el antecedente de tiroides.', correcta: true, retro: 'La enfermedad de la tiroides está entre las contraindicaciones de la ficha [1]. El médico necesita ese dato y la TSH antes de empezar.' },
      { texto: 'Entregar media dosis mientras le hacen los exámenes.', correcta: false, retro: 'Partir la dosis no cambia el problema de fondo, y no es una decisión del mostrador.' },
      { texto: 'Decirle que la amiodarona no se puede usar nunca con problemas de tiroides.', correcta: false, retro: 'La ficha la contraindica en la disfunción tiroidea [1], pero quien valora el caso completo es el médico. Tu papel es que lo sepa.' },
    ],
  },
  errores: [
    { error: 'Empezar sin exámenes iniciales porque la persona se siente bien.', correccion: 'Son la referencia para interpretar todo lo que venga después [1].' },
    { error: 'Pensar que el control de tiroides reemplaza al del pulmón.', correccion: 'Son órganos distintos. La tos seca necesita radiografía, no una TSH.' },
    { error: 'Suspender el anticoagulante cuando vuelve el ritmo normal.', correccion: 'La anticoagulación se decide por el riesgo de accidente cerebrovascular [2].' },
    { error: 'Olvidar el consejo sobre el sol.', correccion: 'La fotosensibilidad es frecuente y las manchas tardan mucho en irse [1].' },
    { error: 'Cerrar el calendario el día en que se suspende la amiodarona.', correccion: 'La tiroides puede alterarse meses después [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué se prefirió amiodarona en don Teodoro?', respuesta: 'Porque su corazón bombea poco, y es de las pocas opciones seguras en esa situación.' },
    { objetivo: 2, pregunta: 'Nombra cuatro exámenes de la foto inicial.', respuesta: 'Tiroides, transaminasas, potasio y electrocardiograma. El consenso agrega radiografía de tórax y revisión de los ojos.' },
    { objetivo: 2, pregunta: '¿Cuándo se toma el electrocardiograma de control?', respuesta: 'Entre el primer y el tercer mes, cuando el medicamento ya está estable. Después, una vez al año.' },
    { objetivo: 3, pregunta: '¿Qué le dices a alguien que toma amiodarona y recibe una fórmula nueva?', respuesta: 'Que avise siempre que la toma, también durante los meses posteriores a suspenderla.' },
    { objetivo: 4, pregunta: 'Menciona tres señales de alarma.', respuesta: 'Tos seca o ahogo nuevos, piel u ojos amarillos y cambios en la visión. También desmayo o pulso muy lento.' },
    { objetivo: 4, pregunta: '¿Qué pasa con la tiroides al suspender la amiodarona?', respuesta: 'Puede alterarse meses después, así que los controles continúan.' },
  ],
  resumen: [
    'La amiodarona se eligió **porque el corazón está débil**: ahí quedan pocas opciones.',
    'La **foto inicial** es el paso que más se incumple y el que permite interpretar todo lo demás.',
    'El calendario: electrocardiograma entre el primer y el tercer mes, **tiroides e hígado cada seis meses**, pulmón y ojos cada año.',
    'El anticoagulante **no se suspende** porque el ritmo mejore.',
    'La persona se va con una hoja: exámenes, fechas, alarmas y la frase de avisar que toma amiodarona.',
  ],
  referencias: [
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Trangorex 200 mg comprimidos [Internet]. Madrid: AEMPS; 2022 [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/48048/FT_48048.html', url: 'https://cima.aemps.es/cima/dochtml/ft/48048/FT_48048.html' },
    { cita: 'Merino JL, Tamargo J, Blomström-Lundqvist C, Boriani G, Crijns HJGM, Dobrev D, et al. Practical compendium of antiarrhythmic drugs: a clinical consensus statement of the European Heart Rhythm Association of the European Society of Cardiology. Europace. 2025;27(8):euaf076.', url: 'https://doi.org/10.1093/europace/euaf076' },
    { cita: 'Frenkel A, Smadar Shneyour R, Shiloh A, Morad M, Shimoni-Rachmilev O, Dreiher J. Adherence to monitoring of patients treated with amiodarone: a nationwide study. Front Med (Lausanne). 2024;11:1408799.', url: 'https://doi.org/10.3389/fmed.2024.1408799' },
    { cita: 'Șorodoc V, Indrei L, Dobroghii C, Asaftei A, Ceasovschih A, Constantin M, et al. Amiodarone Therapy: Updated Practical Insights. J Clin Med. 2024;13(20):6094.', url: 'https://doi.org/10.3390/jcm13206094' },
  ],
  keywords: ['amiodarona en fibrilación auricular', 'monitorización de amiodarona', 'TSH y amiodarona', 'plan de seguimiento amiodarona', 'toxicidad pulmonar por amiodarona', 'anticoagulación en fibrilación auricular'],
};
