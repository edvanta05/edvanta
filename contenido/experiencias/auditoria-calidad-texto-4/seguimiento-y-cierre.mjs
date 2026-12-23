/**
 * Clase 25. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Normas: Resolución 1160, Anexo 1: 8.1 (implementar las recomendaciones, documentar y hacer
 *   seguimiento), 8.6 (seguimiento efectivo y directivas), 16.29 a 16.32 (impresión de lote y
 *   vencimiento, lectores electrónicos, información clara, controles en línea).
 *   OMS TRS 986 Anexo 2, 1.5 s; ICH Q10, 3.2.2 y tabla II; ICH Q9(R1), Anexo I.
 * Leído en texto completo: Peerally 2017, Mahmoud 2025 y Rodríguez-Rodríguez 2016.
 * Resúmenes leídos: Zerillo 2024, Hibbert 2018, Martin-Delgado 2020, Shah 2022 y Card 2017.
 *
 * Límites que la clase dice en voz alta:
 *   Los estudios sobre fuerza de las acciones son de hospitales, no de plantas.
 *   Ninguna herramienta para buscar causas garantiza encontrarlas. Las revisiones no coinciden.
 *   Los plazos y criterios de cierre del ejemplo son decisiones de la empresa, no de la norma.
 *
 * Inventado: Adalberto, Ruperto, la planta de Caucasia y sus datos. Cuentas: 19 de 23 = 83 %;
 *   23 de 4.000 = 5,8 por mil; 2 de 4.000 = 0,5 por mil.
 */
import { R1160, OMS, Q10, Q9, PEERALLY, CARD, HIBBERT, ZERILLO, MARTIN, SHAH, MONICOD, MAHMOUD, revista } from './fuentes.mjs';

export default {
  titulo: 'Seguimiento y cierre de hallazgos: evaluación de planes de acción y verificación de eficacia',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Esta es la clase donde se decide si la auditoría sirvió. Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica con una pregunta incómoda: ¿cuántas veces has visto «se capacitó al personal» como respuesta a un problema que volvió igualito? Hoy vamos a leer planes de acción con ojo crítico, y a comprobar si lo que se hizo cambió algo.' },
  objetivo: 'El objetivo de esta clase es que evalúes si un plan de acción ataca la causa, y que verifiques con datos comparables si el problema se fue antes de cerrar el hallazgo.',
  gancho: {
    titulo: 'El hombre más capacitado de la planta',
    texto: 'Ruperto maneja la impresora que pone el lote y la fecha de vencimiento en los estuches, en una planta de Caucasia. Ha recibido la misma capacitación tres veces este año. Cada vez que aparece un estuche con la fecha borrosa, el área responde que lo va a entrenar. Adalberto, que hace seguimiento a los hallazgos, abre la carpeta y encuentra el cuarto plan de acción. Lee: «Reentrenar al operario». Baja a la línea y le pregunta a Ruperto qué opina. «Que ya puedo dictar yo la charla», contesta.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Un grupo de profesionales de la salud mira junto la pantalla de una tableta.',
      pie: 'Un plan de acción se evalúa con quienes van a vivir con él.',
    },
    revista('codigo-de-vencimiento-con-poco-contraste', 1,
      'Cuatro versiones de la misma foto de un código impreso con fecha, hora y lote. En la primera casi no se ve. En las otras se fue aclarando con computador.',
      'Es el mismo código en las cuatro. En la primera imagen casi no se lee. El computador lo puede aclarar [4]. Una persona en su cocina, con la luz del bombillo, no tiene esa ayuda.'),
    revista('diagrama-de-causa-y-efecto', 2,
      'Diagrama en forma de espina de pescado. Cuatro ramas, personas, ambiente, métodos y equipos, apuntan a un recuadro con el resultado que se quiere mejorar.',
      'Diagrama de un hospital de Somalilandia que quería mejorar un equipo para ayudar a respirar a recién nacidos [9]. Cuatro ramas: personas, ambiente, métodos y equipos. Es una lista de dónde buscar. Todavía no dice qué falló.',
      'Recorte: solo el diagrama superior.'),
    revista('camara-sobre-una-linea-de-envase', 3,
      'Cámara instalada sobre una banda por donde pasan latas. Debajo, un aro de luz ilumina el fondo de cada lata.',
      'Una cámara lee la fecha de cada lata mientras pasa. En la prueba, 5 de cada 100 veces dio la alarma con un código que estaba bien [4]. Una máquina también se equivoca, y por eso se comprueba.'),
  ],
  activacion: [
    {
      pregunta: 'En tu casa, el mismo bombillo se funde cada mes. ¿Cambias otra vez el bombillo o miras otra cosa?',
      respuesta: 'Después del tercero, cualquiera revisa el cable. Con los hallazgos cuesta más, porque cambiar el bombillo se ve muy bien en un informe.',
    },
    {
      pregunta: 'Te dicen que la acción «se cumplió al 100 %». ¿Ya sabes si el problema se fue?',
      respuesta: 'No. Sabes que la tarea se hizo. Si sirvió es otra pregunta, y se contesta mirando el problema.',
    },
  ],
  objetivos: [
    'Explicar qué exige la norma después de que un hallazgo recibe un plan de acción.',
    'Distinguir una acción que cambia el trabajo de una que solo pide más cuidado.',
    'Evaluar un plan con preguntas sobre causa, responsable, fecha y medida.',
    'Verificar la eficacia comparando períodos iguales y decidir si se cierra.',
  ],
  conceptos: [
    { icono: 'Search', termino: 'Causa raíz', definicion: 'Lo que, si se corrige, hace que el problema deje de volver. Casi siempre hay más de una.' },
    { icono: 'Droplets', termino: 'Corrección', definicion: 'Arreglar lo que ya está mal: separar los estuches borrosos. Es urgente y no evita el próximo.' },
    { icono: 'Wrench', termino: 'Acción correctiva', definicion: 'Cambiar algo para que no se repita. Se decide después de buscar la causa.' },
    { icono: 'CheckCircle2', termino: 'Cumplimiento', definicion: 'La tarea se hizo en la fecha acordada.' },
    { icono: 'LineChart', termino: 'Eficacia', definicion: 'El problema disminuyó o desapareció, y se puede mostrar.' },
  ],
  mapa: {
    centro: 'Del plan al cierre',
    ramas: [
      { titulo: 'La causa', icono: 'Search', nodos: ['¿Cuándo pasa y cuándo no?', 'Más de una es normal'] },
      { titulo: 'La acción', icono: 'Wrench', nodos: ['¿Cambia el trabajo?', '¿O pide más cuidado?'] },
      { titulo: 'El plan', icono: 'ClipboardList', nodos: ['Quién y cuándo', 'Qué se medirá'] },
      { titulo: 'La comprobación', icono: 'LineChart', nodos: ['Mismo período', 'Misma forma de contar', 'Cerrar o reabrir'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cuatro respuestas idénticas',
      parrafos: [
        'Adalberto pone los cuatro planes uno al lado del otro. Marzo, mayo, agosto y octubre. Cambia la fecha y nada más. Los tres primeros están cerrados, con lista de asistencia y firma. Todo se cumplió. **Y todo volvió**.',
        'No es un problema pequeño. La fecha de vencimiento es lo único que tiene una persona en su casa para saber si ese jarabe todavía sirve. La norma pide que la información impresa sea clara y que no se borre. También pide verificar esa impresión y dejarlo registrado [1].',
        'Después de una autoinspección, a quien fabrica se le exige más que buena voluntad. **Las recomendaciones de acción correctiva deben implementarse**. Debe existir un seguimiento efectivo, y las directivas deben evaluar las acciones [1]. La Organización Mundial de la Salud recomienda dar un paso más: vigilar si esas acciones resultaron eficaces [2]. ICH dice algo parecido [3].',
        'Aquí había cumplimiento de sobra. Eficacia, ninguna. Son dos palabras distintas, y confundirlas es la forma más común de cerrar un hallazgo vivo.',
      ],
    },
    {
      titulo: 'Preguntarle al problema a qué horas viene',
      parrafos: [
        'En vez de rechazar el plan por escrito, Adalberto se sienta con Ruperto y con la mecánica del turno. Llevan los 23 estuches borrosos de las últimas cuatro semanas. No empiezan por el porqué. Empiezan por el cuándo: anotan la hora de cada uno sobre una tira de papel.',
        'El dibujo aparece solo. De los 23, **19 salieron en los primeros minutos después de una pausa**: el desayuno, el cambio de turno, un atasco. Mientras la línea corre, la impresora escribe perfecto. Ruperto suelta una carcajada corta. «La tinta se seca», dice. «Cuando paramos, la boquilla se tapa».',
        'Nadie se lo había preguntado. Las tres veces le explicaron a él cómo se usa la impresora.',
        'Hay herramientas para ordenar esta búsqueda. El diagrama de espina de pescado reparte las posibles causas en grupos, y una guía internacional lo incluye entre sus apoyos [5]. Preguntar «¿por qué?» varias veces también es muy popular. Sirve para arrancar, pero tiene críticas serias publicadas, incluso con ese título: **el problema de los cinco porqués** [6]. Es fácil seguir un solo hilo y quedarse con la primera respuesta que suena bien.',
        'Y ninguna herramienta trae garantía. Una revisión de 21 artículos sobre análisis de causa encontró solo dos que pudieran mostrar, hasta cierto punto, una mejora [7]. Otra, con diez estudios, contó que todos reportaban mejoras, aunque con métodos muy distintos [8]. No se ponen de acuerdo. Lo prudente es usarlas para pensar, y dejar que el resultado diga si acertaste.',
      ],
    },
    {
      titulo: 'Lo fácil se cumple, lo que sirve cuesta',
      parrafos: [
        'En un hospital le pusieron a un paciente un lente equivocado en el ojo. Investigaron con seriedad. Había dos lentes en la sala y falló la doble revisión. Salieron acciones: un protocolo, un entrenamiento, documentos nuevos y un afiche. Un año después, **en el mismo hospital, volvió a pasar** [10].',
        'Fíjate en las acciones. Todas le piden a la gente que se acuerde. Ninguna impide que haya dos lentes en la sala. A las primeras se les suele llamar débiles, porque dependen de la memoria y del ánimo. A las que cambian el equipo o el espacio se les llama fuertes. **Funcionan aunque ese día estés cansado**.',
        'En Australia, unos investigadores revisaron 1.137 recomendaciones nacidas de estos análisis. Solo 8 de cada 100 eran fuertes [11]. Otro hospital contó algo que explica mucho. De sus acciones débiles se completó casi la totalidad, el 97,6 por ciento. De las fuertes, el 73,3 [12]. Capacitar se organiza en una tarde. Cambiar una boquilla necesita presupuesto, un permiso y alguien que insista.',
        'Eso no vuelve inútil capacitar. Si alguien no sabe, enséñale. El problema es usarlo como respuesta automática, cuando la persona ya sabe más que quien la va a entrenar.',
        'Un detalle honesto: esos números vienen de hospitales. No tenemos unos iguales de plantas farmacéuticas. La idea se entiende sin ellos, pero no los cites como si fueran de tu línea.',
      ],
    },
    {
      titulo: 'Cómo leer un plan antes de aprobarlo',
      parrafos: [
        'El quinto plan lo escribieron entre los tres. La impresora hará una purga de tinta sola cada vez que la línea arranque. Los primeros veinte estuches se apartan y se revisan. Mantenimiento lo programa antes del día 15. Adalberto lo leyó con cuatro preguntas, las mismas que usa con todos.',
        '**¿Ataca la causa o la rodea?** La tinta se seca en las pausas, y la purga limpia después de cada pausa. Encaja. **¿Qué pasa si alguien se distrae?** Nada, porque la máquina lo hace sola. **¿Quién y cuándo?** Hay un nombre y un día. **¿Cómo sabremos que sirvió?** Esta última suele quedar vacía, y conviene llenarla antes de empezar.',
        'Alguien propuso comprar una cámara que lea cada fecha. Puede ser buena idea más adelante. La norma acepta esa ayuda, con una condición: comprobar que el lector **funciona de verdad** [1]. Ellos decidieron primero quitar la causa. Una cámara encuentra el estuche borroso. No evita que se imprima.',
        'Quien audita no diseña el plan ni lo firma como propio. Pregunta. Si lo inventas tú, después tendrás que evaluar tu propia idea, y a todos nos cuesta verle los defectos a lo que hicimos.',
        'Y mientras el plan arranca, lo urgente no espera. Los estuches borrosos se separan hoy, y se revisa si alguno ya salió hacia las farmacias. Eso es la corrección. **No arregla la causa, pero protege a la gente** mientras se arregla.',
      ],
    },
    {
      titulo: 'Volver con la misma regla',
      parrafos: [
        'Mantenimiento cumplió el día 12. Esa tarde llegó un correo: «Acción ejecutada. Favor cerrar». Adalberto respondió: «Ejecutada, sí. Nos vemos en cuatro semanas».',
        'Cuatro, porque los 23 estuches se habían contado en cuatro semanas. Revisó lo mismo que antes: 4.000 estuches, en los arranques y durante la marcha, de los mismos productos. Si hubiera mirado una semana, o solo las horas tranquilas, le habría salido un número precioso y falso. **La segunda medición se hace con la regla de la primera**.',
        'Encontró dos. Bajaron de 23 a 2. No cerró enseguida. Miró esos dos, y los dos venían de un arranque en que la purga estaba apagada por limpieza. Agregaron ese paso a la lista de arranque.',
        'Si el número no hubiera bajado, tampoco habría sido una vergüenza. Querría decir que la tinta seca no era la causa principal, y que tocaba volver a la tira de papel.',
        'También preguntó si algo había empeorado. En Somalilandia, un equipo que mejoraba el cuidado de recién nacidos puso avisos para que llenaran una lista. No sirvieron. Lo que ayudó fue que los médicos residentes echaran una mano [9]. **Probar, medir y cambiar de idea** también es seguimiento. Un plan que no funcionó y se corrigió vale más que uno perfecto que nadie midió.',
        'Cerró el hallazgo en diciembre, con las dos mediciones adjuntas y una nota para volver a mirar en junio. Ese día le contó a Ruperto que no habría quinta capacitación. «Qué lástima», dijo él. «Ya tenía lista la presentación». Y quedaron en algo mejor: va a entrenar a los nuevos.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'De qué estaban hechas 148 acciones',
      alt: 'Gráfico de barras: 84 acciones débiles, 36 intermedias, 15 fuertes y 13 sin información suficiente.',
      eje: 'Acciones propuestas después de 67 eventos en un hospital',
      barras: [
        { etiqueta: 'Débiles', valor: 84, rotulo: '84', tono: 'alerta' },
        { etiqueta: 'Intermedias', valor: 36, rotulo: '36', tono: 'normal' },
        { etiqueta: 'Fuertes', valor: 15, rotulo: '15', tono: 'bien' },
        { etiqueta: 'No se pudo clasificar', valor: 13, rotulo: '13', tono: 'normal' },
      ],
      nota: 'Más de la mitad, 84 de 148, dependían sobre todo de que las personas recordaran algo.',
      fuente: 'Zerillo y colaboradores [12].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'La misma falla, acciones de distinta fuerza',
      alt: 'Tabla con tres niveles de fuerza de una acción, de qué dependen y un ejemplo para la impresora de Caucasia.',
      columnas: ['Fuerza', 'De qué depende', 'Ejemplo con la impresora'],
      filas: [
        ['Débil', 'De que alguien se acuerde', 'Capacitar, poner un aviso, cambiar el texto del procedimiento'],
        ['Intermedia', 'De una ayuda que recuerda o revisa', 'Lista de arranque. Apartar y revisar los primeros veinte estuches'],
        ['Fuerte', 'Del diseño. Funciona sola', 'La impresora se purga en cada arranque. Si no lo hace, la línea no avanza'],
      ],
      nota: 'Un buen plan suele combinar. Los ejemplos son propios. Los tres niveles vienen de los estudios citados en esta clase.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: '¿Lo cierro?',
      alt: 'Cuatro preguntas para decidir si se cierra un hallazgo: si la acción se hizo, si se midió igual que antes, si el problema bajó y si apareció otro.',
      preguntas: [
        { pregunta: '¿La acción se hizo y lo comprobaste en el sitio?', respuestas: [
          { cuando: 'No', hacer: 'Sigue abierto. Pregunta qué la detuvo.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Está cumplida. Todavía no sabes si sirvió.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Mediste igual que la primera vez?', respuestas: [
          { cuando: 'No, o pasó muy poco tiempo', hacer: 'Espera y mide con la misma regla.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Compara.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿El problema bajó hasta lo que habían acordado?', respuestas: [
          { cuando: 'No', hacer: 'La causa era otra, o había más de una. Vuelvan a buscar.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Falta mirar alrededor.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿El cambio creó un problema nuevo?', respuestas: [
          { cuando: 'Sí', hacer: 'Atiéndelo antes de cerrar.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Ciérralo con las dos mediciones y una fecha para volver.', tono: 'bien' },
        ] },
      ],
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'alerta',
      titulo: 'Cumplido no quiere decir resuelto',
      texto: 'La lista de asistencia demuestra que hubo una charla. Si quieres saber si la fecha se lee, mira los estuches.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 3,
      pregunta: 'De los 23 estuches borrosos, 4 no salieron después de una pausa. ¿Qué haces con ellos?',
      opciones: [
        { texto: 'Los dejo de lado, porque son pocos y arruinan la explicación.', correcta: false, retro: 'Justo esos cuatro te avisan que puede haber otra causa.' },
        { texto: 'Los reviso aparte, porque pueden tener otra causa.', correcta: true, retro: 'Una causa explica 19. Las otras cuatro merecen su propia pregunta, aunque el plan arranque ya.' },
        { texto: 'Descarto la idea de la tinta, porque no explica todos.', correcta: false, retro: 'Explica 19 de 23, que es muchísimo. Una causa puede ser cierta sin ser la única.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Se confunden dos frascos parecidos en una bodega. ¿Cuál acción es la más fuerte?',
      opciones: [
        { texto: 'Un correo que pida leer la etiqueta dos veces antes de tomar el frasco.', correcta: false, retro: 'Depende de recordarlo cada vez, también a las cinco de la tarde de un viernes.' },
        { texto: 'Una charla sobre los nombres que se parecen, con evaluación al final.', correcta: false, retro: 'Ayuda a quien no sabía. A los tres meses, la mano vuelve a la costumbre.' },
        { texto: 'Guardarlos en estantes separados, con lector que rechace el que no es.', correcta: true, retro: 'El espacio y el lector trabajan solos. Eso sí, hay que comprobar cada tanto que el lector funcione.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Antes contaron las fallas de cuatro semanas. El área pide cerrar con una semana sin fallas. ¿Qué respondes?',
      opciones: [
        { texto: 'Que sí, porque una semana en cero es un gran resultado.', correcta: false, retro: 'Lo es, y puede ser suerte. Una semana tranquila también existía antes del cambio.' },
        { texto: 'Que esperamos a completar cuatro semanas, contadas igual.', correcta: true, retro: 'Así la comparación es justa. Y mientras tanto puedes contarles que van muy bien.' },
        { texto: 'Que no se cierra hasta tener un año completo sin fallas.', correcta: false, retro: 'Pedir de más también hace daño. El hallazgo se vuelve eterno y nadie lo vuelve a mirar.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Si quieres ir más despacio con las causas', texto: 'Este curso de desviaciones y acciones correctivas recorre la investigación completa, con más ejemplos de planta.', boton: 'Conocer el curso', ruta: '/curso-de-gestion-de-desviaciones-y-capa' },
    { titulo: 'Antes de la siguiente clase', texto: 'Responde el examen de calidad farmacéutica y fíjate en las preguntas sobre causa y seguimiento. Son las que más se confunden.', boton: 'Ir a las preguntas', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Las cuentas que cerraron el hallazgo',
    enunciado: 'Antes del cambio hubo 23 estuches borrosos en 4.000 revisados. Después, 2 en 4.000. Antes de empezar, el equipo había acordado cerrar si quedaba menos de 1 por cada mil. Los datos son inventados. ¿Se puede cerrar?',
    pasos: [
      { titulo: 'Pasar a la misma medida', accion: '23 ÷ 4.000 × 1.000 = 5,75. Son casi 6 por cada mil.', porque: 'Por mil se entiende mejor que 0,00575 y sirve aunque un mes se revisen más estuches.' },
      { titulo: 'Repetir la cuenta', accion: '2 ÷ 4.000 × 1.000 = 0,5 por cada mil.', porque: 'Mismos productos, mismas cuatro semanas, misma forma de escoger los estuches.' },
      { titulo: 'Comparar con lo acordado', accion: '0,5 es menor que 1. Se llegó a la meta.', porque: 'La meta se fijó antes de medir. Si se fija después, siempre se cumple.' },
      { titulo: 'Mirar lo que quedó', accion: 'Los dos casos salieron de un arranque con la purga apagada.', porque: 'Son pocos, pero señalan un hueco. Taparlo costó una línea en la lista de arranque.' },
      { titulo: 'Dejar una cita', accion: 'Nueva revisión en junio, con otros 4.000.', porque: 'Muchas mejoras se van aflojando cuando nadie mira.' },
    ],
    conclusion: 'Se cierra, con las dos mediciones, la meta escrita desde antes y la fecha para volver. Quien audite el año que viene no tendrá que creerle a nadie.',
  },
  practica: {
    titulo: 'Evalúa este plan', objetivo: [1, 2, 3, 4],
    enunciado: 'Hallazgo: en 6 de 40 pesadas de octubre no se registró la hora. Plan recibido: «1. Socializar con el personal la importancia del registro. 2. Actualizar el procedimiento. Responsable: área de producción. Fecha: a la mayor brevedad. Causa: descuido». Al visitar el cuarto de pesaje notas que el único reloj está afuera, en el pasillo.',
    preguntas: [
      '¿Qué le falta al plan?',
      'Propón una acción que no dependa de la memoria.',
      '¿Cómo y cuándo comprobarías que sirvió?',
    ],
    pistas: [
      'Pásale las cuatro preguntas de Adalberto, una por una.',
      '«Descuido» es una palabra para dejar de buscar. ¿Qué tendría que hacer hoy alguien para anotar la hora?',
      'Mira cuántas pesadas se contaron la primera vez.',
    ],
    solucion: [
      'Le falta casi todo: la causa es un juicio, las dos acciones son débiles, «el área» no es una persona y «a la mayor brevedad» no es una fecha. Tampoco dice **cómo se medirá**.',
      'Una intermedia: poner un reloj frente a la balanza. Una más fuerte: que la **balanza imprima la hora** con cada pesada.',
      'Se revisan otras 40 pesadas de un mes completo, escogidas igual. En octubre faltó en 6 de 40, el 15 %.',
      'La meta se acuerda antes, por ejemplo, ninguna o una. Si siguen faltando, el reloj no era el problema, o no era el único.',
    ],
  },
  caso: {
    titulo: 'El tablero en verde', objetivo: [1, 4],
    contexto: 'La planta muestra en la entrada un tablero con el indicador «hallazgos cerrados a tiempo: 100 %». La gerencia está feliz y ofrece un premio. Adalberto revisa diez hallazgos cerrados del año pasado. Cuatro volvieron a aparecer en la autoinspección de este año. En ninguno de los diez hay una segunda medición.',
    pregunta: '¿Qué le propone a la gerencia?',
    opciones: [
      { texto: 'Mantener el indicador, porque cerrar a tiempo es lo que pide la norma.', correcta: false, retro: 'La norma pide un seguimiento efectivo [1]. Cuatro de diez volvieron. A tiempo, sí. Efectivo, no.' },
      { texto: 'Agregar otro que cuente cuántos hallazgos cerrados volvieron.', correcta: true, retro: 'Los dos juntos cuentan la historia. Uno dice si se cumple y el otro, si sirve. Y el premio puede esperar al segundo.' },
      { texto: 'Reabrir los diez y sancionar a quienes los cerraron.', correcta: false, retro: 'Hicieron lo que el tablero premiaba. Conviene cambiar lo que se premia y reabrir los cuatro que volvieron.' },
    ],
  },
  errores: [
    { error: 'Escribir «error humano» como causa y terminar ahí.', correccion: 'Ahí empieza la búsqueda. ¿Qué hizo fácil equivocarse? ¿Le pasaría a otra persona en el mismo puesto?' },
    { error: 'Aprobar un plan sin preguntar cómo se va a medir.', correccion: 'La medida y la meta se acuerdan antes. Después, cualquiera encuentra un número que lo favorezca.' },
    { error: 'Comparar una semana buena con un mes malo.', correccion: 'Mismo tiempo, misma cantidad, misma forma de buscar. Si algo no se puede igualar, se dice.' },
    { error: 'Creer que con un buen diagrama la causa queda demostrada.', correccion: 'El diagrama ordena sospechas. La prueba llega cuando cambias algo y el problema se va.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué pide la 1160 después del reporte de autoinspección?', respuesta: 'Implementar las acciones correctivas recomendadas, hacer un seguimiento efectivo y que las directivas las evalúen.' },
    { objetivo: 2, pregunta: '¿Por qué un afiche se considera una acción débil?', respuesta: 'Porque solo funciona si alguien lo lee y se acuerda en el momento justo.' },
    { objetivo: 3, pregunta: '¿Qué cuatro preguntas le haces a un plan?', respuesta: 'Si ataca la causa, qué pasa si alguien se distrae, quién lo hace y cuándo, y cómo se sabrá que sirvió.' },
    { objetivo: 4, pregunta: '¿Qué diferencia hay entre cumplida y eficaz?', respuesta: 'Cumplida quiere decir que se hizo. Eficaz quiere decir que el problema bajó y lo puedes mostrar.' },
    { objetivo: 4, pregunta: 'Mediste y el problema sigue igual. ¿Fracasó el seguimiento?', respuesta: 'Al contrario, funcionó. Te avisó a tiempo que la causa era otra. Toca volver a buscar.' },
  ],
  resumen: [
    'La norma exige **implementar, hacer seguimiento y evaluar** las acciones correctivas [1].',
    'Antes de preguntar por qué, mira **cuándo ocurre y cuándo no**.',
    'Las acciones que cambian el equipo o el espacio aguantan mejor que las que piden cuidado. También **cuestan más y se terminan menos** [12].',
    'Un plan completo dice causa, acción, responsable, fecha **y cómo se va a medir**.',
    'Se cierra con una segunda medición hecha con **la misma regla** que la primera.',
  ],
  referencias: [
    R1160('Anexo 1, numerales 8.1, 8.6 y 16.29 a 16.32'),
    OMS('Numeral 1.5, literal s'),
    Q10('Numeral 3.2.2 y tabla II'),
    MONICOD,
    Q9('Anexo I, métodos básicos: diagramas de causa y efecto'),
    CARD,
    MARTIN,
    SHAH,
    MAHMOUD,
    PEERALLY,
    HIBBERT,
    ZERILLO,
  ],
  keywords: [
    'seguimiento de hallazgos', 'verificación de eficacia', 'plan de acción correctiva', 'causa raíz',
    'cierre de no conformidades', 'acciones débiles y fuertes', 'CAPA auditoría', 'impresión de lote y vencimiento',
  ],
};
