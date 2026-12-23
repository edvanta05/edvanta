/**
 * Clase 23. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Normas: Resolución 1403 de 2007, manual, título II, capítulo II, numeral 5.1.1, literal f
 *   (qué lleva la etiqueta de una preparación); Resolución 1160, Anexo 1, 8.5 y 8.6 (pide reporte
 *   y seguimiento; NO menciona una reunión de cierre); Decreto 335 de 2022, artículo 6 (acta y concepto).
 * Resúmenes leídos: Ivers 2026, Brehaut 2016, Larmené-Beld 2020 y Perez 2018 (con sus figuras).
 *
 * Límites que la clase dice en voz alta:
 *   La reunión de cierre es costumbre de la profesión y la trata la guía internacional de auditoría.
 *   De la ISO 19011 solo se afirma lo que muestra su índice público y la guía del Auditing Practices Group.
 *   El orden y los minutos de la agenda son una propuesta propia.
 *
 * Inventado: Enith, Dorian, Mayerly, la central de mezclas de La Dorada y sus datos.
 *   Cuentas: 3 de 25 = 12 %. Agenda: 5 + 5 + 20 + 10 + 5 = 45 minutos.
 */
import { R1160, R1403, D335, ISO19011, APG, IVERS, BREHAUT, LARMENE, PEREZ, revista } from './fuentes.mjs';

export default {
  titulo: 'La reunión de cierre',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: '¿Alguna vez esperaste en un pasillo a que te dijeran cómo te fue? Entonces ya conoces la mitad de esta clase. Te damos la bienvenida de nuevo al Curso de Auditoría de Calidad Farmacéutica. Hoy cambiamos de silla: la reunión de cierre se va a contar desde el lado de quien recibe los hallazgos.' },
  objetivo: 'El objetivo de esta clase es que prepares y conduzcas una reunión de cierre donde nadie se lleve sorpresas, los malentendidos se aclaren con evidencia y cada quien salga sabiendo qué sigue.',
  gancho: {
    titulo: 'La bolsa que no decía nada',
    texto: 'Enith dirige la central de mezclas de un hospital de La Dorada. Son las tres de la tarde y está sentada frente a Dorian, el auditor. Él proyecta una foto: una bolsa de noradrenalina con su funda oscura. Debajo se lee: «La mezcla no indica la vía ni la concentración». A Enith se le calienta la cara. Esa etiqueta la diseñó ella y se sabe de memoria cada línea. Abre la boca para contestar. La cierra. Se levanta y dice: «Denme dos minutos».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/instituciones.webp', ancho: 1000, alto: 667,
      alt: 'Una mujer de pie explica unos gráficos en una pantalla a varias personas sentadas alrededor de una mesa.',
      pie: 'Unos traen los hallazgos y otros conocen el proceso. Hacen falta los dos lados de la mesa.',
    },
    revista('etiquetas-de-mezclas-de-infusion', 2,
      'Dos etiquetas de hospital. La primera, rosada, es de noradrenalina y dice que es para infusión. La segunda, amarilla, es de midazolam y dice que es para inyección.',
      'Etiquetas de un hospital de los Países Bajos. La rosada dice «para infusión» y la amarilla, «para inyección». Las dos muestran la cantidad total y la concentración. Las mayúsculas de NORadrenaline ayudan a no confundirla con otro nombre parecido [6].',
      'Etiquetas separadas y puestas una debajo de la otra.'),
    revista('precipitado-en-una-linea-de-infusion', 3,
      'Fotografía de una llave de tres vías y una manguera transparente. En la unión se ve un polvo blanco pegado por dentro.',
      'Dos medicamentos que no se llevan bien se juntaron en la misma línea y formaron un polvo blanco [8]. Por eso se revisa la compatibilidad antes de preparar, y por eso se anota que se revisó.'),
  ],
  activacion: [
    {
      pregunta: 'Te muestran una falla de tu trabajo delante de tu jefe. ¿Qué quieres hacer en los primeros diez segundos?',
      respuesta: 'Defenderte. Le pasa a casi todo el mundo. Quien conduce la reunión debe contar con esa reacción y dejar espacio para que baje.',
    },
    {
      pregunta: 'Si fueras el auditor, ¿preferirías que Enith te corrija hoy o que lo haga por escrito dentro de un mes?',
      respuesta: 'Hoy. Un error aclarado en la mesa cuesta dos minutos. En un informe ya firmado cuesta la confianza.',
    },
  ],
  objetivos: [
    'Explicar para qué sirve la reunión de cierre y quién debe estar.',
    'Presentar un hallazgo con hechos y dejar espacio para que lo aclaren.',
    'Responder cuando el área no está de acuerdo, sin discutir y sin ceder por cansancio.',
    'Cerrar con acuerdos que tengan responsable y fecha.',
  ],
  conceptos: [
    { icono: 'Users', termino: 'Reunión de cierre', definicion: 'La conversación con la que termina la visita. Se cuentan los resultados a quienes tendrán que hacer algo con ellos.' },
    { icono: 'Eye', termino: 'Aclaración', definicion: 'Una evidencia que el equipo auditor no había visto y que puede cambiar un hallazgo. Debe existir desde antes de la reunión.' },
    { icono: 'Scale', termino: 'Desacuerdo', definicion: 'El área entiende el hallazgo y no lo comparte. Se escuchan sus razones y se dejan escritas.' },
  ],
  mapa: {
    centro: 'La reunión de cierre',
    ramas: [
      { titulo: 'Antes', icono: 'ClipboardList', nodos: ['Contar cada hallazgo al área', 'Ordenar por gravedad'] },
      { titulo: 'Durante', icono: 'Users', nodos: ['Decir lo que funciona', 'Mostrar hechos', 'Callar y escuchar'] },
      { titulo: 'Si no coinciden', icono: 'Scale', nodos: ['Mirar juntos la evidencia', 'Leer la regla', 'Anotar el desacuerdo'] },
      { titulo: 'Al final', icono: 'CalendarClock', nodos: ['Quién hace qué', 'Cuándo llega el informe'] },
    ],
  },
  secciones: [
    {
      titulo: 'Para qué sentarse, si ya viene el informe',
      parrafos: [
        'Es una pregunta razonable. La norma colombiana para fabricantes pide un reporte y un seguimiento. No menciona ninguna reunión [1]. Podrías cumplir mandando un correo.',
        'La reunión viene de la práctica de los auditores. Una guía del oficio **trata la apertura y el cierre como dos momentos de la visita** [2]. En el índice público de la ISO 19011 también aparecen la apertura y las conclusiones; el detalle está en la norma, que se compra [3]. Y tiene mucho sentido. Un papel no te ve la cara. No sabe que en la página tres dejaste de leer porque algo te pareció injusto.',
        'Hay datos que apuntan hacia el mismo lado. En los estudios que miden el efecto de contarle a alguien cómo va su trabajo, el resultado mejora más cuando se hace **de palabra y por escrito**, con posibilidad de responder [4]. La mayoría se hizo con médicos. Pero a nadie le gusta que le manden la nota por debajo de la puerta.',
        '¿Quién debe estar? Quien conoce el proceso y quien puede decidir. Si solo viene la gerencia, nadie sabrá aclarar. Si solo viene el turno, nadie podrá prometer un repuesto. Enith llevó a Mayerly, la auxiliar que prepara las mezclas de la mañana. Fue la mejor decisión de su día.',
      ],
    },
    {
      titulo: 'Los dos minutos de Enith',
      parrafos: [
        'Enith vuelve con una bolsa igual a la de la foto. Le quita la funda oscura y la pone sobre la mesa. Ahí está la etiqueta: vía, dosis, dilución, concentración, hora, nombre y firma. Es lo que pide la norma del servicio farmacéutico para estas preparaciones [5].',
        'Dorian mira la bolsa y mira su foto. Entiende enseguida. Ese medicamento se protege de la luz, así que viaja tapado. **Él fotografió la funda**. «Tiene razón», dice. «Retiro lo que escribí». No baja la voz para decirlo, y la sala entera respira.',
        'Pudo terminar ahí. Pero Mayerly, que no había hablado, pregunta algo: «¿Y en las habitaciones cómo la ven?». Silencio. En los pisos, a las dos de la mañana, alguien toma una bolsa tapada. Tiene enfrente lo mismo que vio Dorian. Nada.',
        'El hallazgo viejo desapareció y nació uno mejor. Ahora dice: «La funda de protección tapa la etiqueta. Para leer la vía y la concentración hay que destapar la bolsa». Todos lo dan por bueno, porque **lo encontraron entre todos**. Eso no lo logra un correo.',
        'Vale la pena mirar qué hizo Enith, por si un día te toca su silla. No dijo «eso es mentira». No explicó durante diez minutos cómo diseñó la etiqueta. Fue por la bolsa. **Cuando estás del lado de quien recibe, una prueba vale más que un discurso**, y ningún auditor sensato te negará dos minutos para buscarla.',
      ],
    },
    {
      titulo: 'Cómo se dice, para que se oiga',
      parrafos: [
        'Dorian no improvisa. La primera media hora de su reunión se decidió la tarde anterior. A cada área le contó su hallazgo **en el momento de encontrarlo**, de pie, junto al equipo. En el cierre nadie debería escuchar algo por primera vez. La foto de la bolsa fue su excepción, y mira cómo le fue.',
        'Empieza por recordar qué miró y qué no. Después dice lo que está bien, con un ejemplo concreto. «Revisé quince preparaciones y todas tenían doble verificación». Si solo dices «felicitaciones por el esfuerzo», la gente se queda esperando el pero.',
        'Luego van los hallazgos, del más serio al más leve. Usa siempre la misma forma: qué debía pasar, qué encontró, qué falta. Muestra la evidencia. Y entonces hace lo más difícil: **se calla**. Cuenta hasta cinco. En ese silencio aparecen las aclaraciones, y también las cosas que él no sabía. Al comienzo de su carrera lo llenaba con más explicaciones. Hoy sabe que esos segundos trabajan a su favor.',
        'El segundo hallazgo fue así. «Su procedimiento pide anotar que se revisó la compatibilidad de cada mezcla. En 3 de 25 no quedó escrito». Enith buscó en su carpeta y no encontró nada. Mayerly tampoco. «Lo hacemos», dijo Enith, «pero no lo puedo mostrar». Ese se quedó.',
        'Los consejos de quienes estudian estos mensajes van en la misma línea. Hay que hablar de acciones que dependan de quien escucha, y darlas de una manera que se entienda a la primera [7].',
      ],
    },
    {
      titulo: 'Cuando el área dice que no',
      parrafos: [
        'A veces no hay una bolsa que lo aclare todo. El área entiende el hallazgo y no lo acepta. Puede ser cansancio, puede ser miedo o puede ser que tenga razón. Al principio no sabes cuál de las tres es.',
        'Primero, **miren juntos la evidencia**. No la tuya de memoria. La hoja, la foto, el registro. Segundo, lean la regla en voz alta. Muchas peleas terminan ahí, porque uno recordaba una versión vieja del procedimiento. Tercero, pregunta: «¿Hay algo que yo no haya visto?».',
        'Si aparece una prueba nueva, revísala con calma. Fíjate en cuándo se hizo. En la preparación de mezclas, la norma pide registrar todo de manera clara y fidedigna [5]. Un registro completado durante el almuerzo no aclara nada y abre un problema más serio.',
        'Y si después de eso siguen en desacuerdo, está bien. El hallazgo se mantiene, y **el desacuerdo se escribe** con las razones del área. No se vota. Tampoco se cambia un mayor por un menor para poder irse a casa. La clasificación depende del riesgo, y el riesgo no baja porque sean las seis.',
        'Dorian recuerda una vez en que el área tenía razón y él no lo vio. Les había exigido una versión del procedimiento que aún no entraba en vigor. Dos personas se lo dijeron y él siguió leyendo. Lo descubrió en el bus, de regreso, y tuvo que llamar a disculparse. Desde entonces, cuando alguien insiste dos veces con lo mismo, **suelta el papel y pregunta de nuevo**.',
      ],
    },
    {
      titulo: 'Lo que cada uno se lleva',
      parrafos: [
        'Al final, Dorian escribe en el tablero tres columnas: qué, quién y cuándo. Para la funda, Enith tiene tres días. Va a hablar con las enfermeras antes de decidir. Para las revisiones de compatibilidad, un mes, porque primero hay que saber por qué faltan. **Hoy se acuerda la fecha del plan, no la solución**.',
        'Dice también cuándo llegará el informe y a quién. Y avisa que el informe dirá lo mismo que se habló. Si al escribir encuentra algo distinto, llamará antes de enviarlo.',
        'No confundas esta reunión con el final de una visita de la autoridad. Cuando el INVIMA verifica buenas prácticas para certificar, el concepto queda en un acta, y desde esa fecha corren plazos legales [9]. Allí conviene leer despacio antes de firmar y pedir que quede escrito lo que quieras aclarar.',
        'Una semana después, las fundas del hospital tenían una ventana transparente. Fue idea de una enfermera del turno de noche. Enith le mandó una foto a Dorian, esta vez con la etiqueta a la vista. Él contestó con una sola línea: «Ahora sí dice todo».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'Cuarenta y cinco minutos bien usados',
      alt: 'Línea de tiempo de una reunión de 45 minutos en cinco momentos: abrir, decir lo que funciona, presentar hallazgos, aclarar y acordar.',
      hitos: [
        { cuando: '5 minutos', titulo: 'Abrir', texto: 'Agradecer, recordar qué se miró y qué quedó por fuera.', tono: 'normal' },
        { cuando: '5 minutos', titulo: 'Lo que funciona', texto: 'Dos o tres cosas concretas, con su evidencia.', tono: 'bien' },
        { cuando: '20 minutos', titulo: 'Hallazgos', texto: 'Del más serio al más leve. Uno por uno, con una pausa después de cada uno.', tono: 'alerta' },
        { cuando: '10 minutos', titulo: 'Aclarar', texto: 'Dudas, pruebas que faltaban ver y desacuerdos.', tono: 'normal' },
        { cuando: '5 minutos', titulo: 'Acordar', texto: 'Quién responde, en qué fecha, y cuándo llega el informe.', tono: 'bien' },
      ],
      nota: 'Es una propuesta. Ninguna norma colombiana fija los minutos. Si hay un hallazgo crítico, empieza por él.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'La misma idea, dos maneras de decirla',
      alt: 'Tabla con cuatro frases que ponen a la gente a la defensiva y otra forma de decir lo mismo que invita a responder.',
      columnas: ['Cierra la conversación', 'La abre'],
      filas: [
        ['«Ustedes no revisan las mezclas»', '«En 3 de 25 no encontré la revisión. ¿Está en otro lugar?»'],
        ['«Eso ya lo discutimos»', '«Miremos otra vez la hoja y me dices qué ves tú»'],
        ['«La norma es clara»', '«Leamos el numeral juntos, a ver si lo entendemos igual»'],
        ['«Tranquilos, es una bobada»', '«Lo clasificamos como menor, y estas son las razones»'],
      ],
      nota: 'Fíjate en la última. Quitarle importancia para quedar bien también cierra la conversación.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea',
      titulo: 'Retirar un hallazgo no te quita autoridad',
      texto: 'Dorian se equivocó y lo dijo en voz alta. Desde ese minuto, la sala le creyó todo lo demás. Quien nunca corrige nada hace dudar de todo.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'La gerencia propone hacer el cierre solo con los directores, para no quitarles tiempo a los turnos. ¿Qué respondes?',
      opciones: [
        { texto: 'Que está bien, porque ellos toman las decisiones.', correcta: false, retro: 'Deciden, pero quizá no saben que la bolsa viaja tapada. Falta quien conoce el detalle.' },
        { texto: 'Que venga también alguien que haga el trabajo cada día.', correcta: true, retro: 'Quien prepara la mezcla puede aclarar en segundos lo que a otros les tomaría una semana.' },
        { texto: 'Que mejor asista todo el hospital, por transparencia.', correcta: false, retro: 'Con cincuenta personas nadie pregunta nada. Bastan quienes conocen y quienes deciden.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Acabas de presentar un hallazgo y nadie habla. Pasan cuatro segundos eternos. ¿Qué haces?',
      opciones: [
        { texto: 'Sigo con el próximo, porque callar es aceptar.', correcta: false, retro: 'Callar puede ser aceptar, no entender o estar buscando un papel. Todavía no lo sabes.' },
        { texto: 'Espero un poco más y pregunto si lo vieron igual.', correcta: true, retro: 'Ese espacio es parte del trabajo. Ahí apareció la bolsa de Enith.' },
        { texto: 'Lo explico de nuevo con más detalle.', correcta: false, retro: 'Llenas el silencio, que era justo lo que el otro necesitaba para hablar.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'El jefe del área acepta los hechos, pero dice que la regla le parece exagerada. ¿Qué haces con el hallazgo?',
      opciones: [
        { texto: 'Lo retiro, porque el experto en el proceso es él.', correcta: false, retro: 'Puede tener razón sobre la regla. Entonces se cambia la regla, por el camino que toca. Mientras tanto, rige.' },
        { texto: 'Lo mantengo y anoto lo que opina de la regla.', correcta: true, retro: 'Los hechos no cambiaron. Y su opinión puede servir para revisar el procedimiento.' },
        { texto: 'Lo cambio por una oportunidad de mejora, como punto medio.', correcta: false, retro: 'Hay una regla y no se cumplió. El punto medio deja contentos a los dos y no arregla nada.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Decir algo difícil sin herir', texto: 'Hablar claro y con respeto se entrena. Este curso de comunicación asertiva trae ejercicios que sirven dentro y fuera de una auditoría.', boton: 'Ver el curso', ruta: '/curso-de-comunicacion-asertiva' },
    { titulo: 'Un repaso antes del informe', texto: 'Lo que se dice en la mesa se escribe en la próxima clase. Prueba primero cuánto recuerdas de calidad farmacéutica.', boton: 'Responder el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Una objeción, paso por paso',
    enunciado: 'En otra reunión, Dorian presenta esto: «El 9 de noviembre no hay registro de temperatura de la nevera 1 entre las 2 y las 6 de la mañana». La jefa de turno responde: «Sí hay. Está en el sistema». El caso es inventado. ¿Qué hace él?',
    pasos: [
      { titulo: 'No contestar todavía', accion: '«Muéstrame, por favor».', porque: 'Son dos palabras de curiosidad. Cambian el tono y ahorran una discusión sobre nada.' },
      { titulo: 'Mirar la prueba', accion: 'La pantalla muestra lecturas cada diez minutos, de 2 a 6. Todas entre 3 y 5 grados.', porque: 'La evidencia existe. Falta saber si sirve.' },
      { titulo: 'Preguntar de cuándo es', accion: 'El sistema guarda la hora de cada lectura. Se hicieron esa madrugada.', porque: 'Un dato que ya existía aclara. Uno creado después, no.' },
      { titulo: 'Decir qué cambia', accion: '«El registro existe. Retiro el hallazgo».', porque: 'Se dice completo, delante de los mismos que oyeron el hallazgo.' },
      { titulo: 'Preguntar qué queda', accion: '«¿Por qué en el papel aparece vacío?». Resulta que usan los dos, y nadie sabe cuál es el oficial.', porque: 'Un malentendido suele tener una razón. A veces la razón vale más que el hallazgo original.' },
    ],
    conclusion: 'Sale una observación: hay dos registros de temperatura y el procedimiento no dice cuál es el válido. La jefa de turno la dictó ella misma.',
  },
  practica: {
    titulo: 'Conduce los últimos diez minutos', objetivo: [2, 3, 4],
    enunciado: 'Auditas una bodega de medicamentos. Hay un hallazgo mayor: 5 cajas devueltas estaban en el estante de producto disponible, sin revisar. El jefe de bodega se pone rojo y dice: «Eso fue el viernes, que tuvimos inventario. Nunca pasa». El gerente mira el reloj y propone: «Pongámoslo como menor y todos contentos». Quedan diez minutos.',
    preguntas: [
      '¿Qué le dices al jefe de bodega?',
      '¿Qué le respondes al gerente?',
      'Escribe el acuerdo con qué, quién y cuándo.',
    ],
    pistas: [
      'El jefe te dio una posible causa. No la botes, pero tampoco la des por cierta.',
      'Piensa en quién recibiría una de esas cajas.',
      'La fecha que se acuerda hoy es la del plan. La urgencia es otra cosa.',
    ],
    solucion: [
      'Al jefe: «Gracias, eso ayuda. **Anotemos que hubo inventario** y miremos si otros días pasó igual». Reconoces su dato sin aceptar todavía el «nunca».',
      'Al gerente: «La clasificación depende de lo que podría pasar. Una caja devuelta sin revisar puede haber estado al sol, y ya estaba lista para salir. Se queda en mayor».',
      'Lo urgente va primero: **las 5 cajas se separan hoy**, antes de terminar la reunión.',
      'El acuerdo: el jefe de bodega revisa los últimos tres inventarios y trae la causa y el plan en diez días. El informe llega el viernes.',
    ],
  },
  caso: {
    titulo: 'La hoja que apareció después del almuerzo', objetivo: [3],
    contexto: 'En la mañana, Dorian vio vacía la casilla de limpieza de la cabina del 17 de noviembre y le tomó una foto. En la reunión de la tarde, la supervisora le entrega la misma hoja, ahora con firma y fecha del 17. «Mira, sí estaba», dice. Hay seis personas en la sala y todas lo miran.',
    pregunta: '¿Qué hace Dorian?',
    opciones: [
      { texto: 'Acepta la hoja y retira el hallazgo, para no exponerla.', correcta: false, retro: 'Sería fingir que no vio lo que vio. La hoja cambió entre la mañana y la tarde.' },
      { texto: 'Pide una pausa y habla con ella y su jefe, con la foto.', correcta: true, retro: 'El asunto ya es otro: un registro firmado con una fecha que no es la real. Se trata con seriedad y sin público.' },
      { texto: 'Muestra la foto en la pantalla y pide una explicación ahí mismo.', correcta: false, retro: 'Tiene la prueba, pero una persona humillada delante de seis no explica nada. Y todavía no sabe qué pasó.' },
    ],
  },
  errores: [
    { error: 'Soltar en el cierre un hallazgo que el área no conocía.', correccion: 'Cuéntalo cuando lo encuentres, junto al equipo. En la reunión solo se confirma.' },
    { error: 'Discutir la solución en la mesa.', correccion: 'Aún no se sabe la causa. Acuerden cuándo traerán el plan y dejen que lo piensen con calma.' },
    { error: 'Bajar la clasificación para terminar en paz.', correccion: 'Mantén la que corresponde al riesgo y explica por qué. La paz de un viernes sale cara el lunes.' },
    { error: 'Decir en la reunión una cosa y escribir otra en el informe.', correccion: 'Si algo cambia mientras escribes, llama primero. Una sorpresa por correo borra toda la confianza ganada.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿La Resolución 1160 obliga a hacer una reunión de cierre?', respuesta: 'No la menciona. Pide un reporte y un seguimiento. La reunión es práctica de los auditores, y tu procedimiento puede volverla obligatoria.' },
    { objetivo: 2, pregunta: '¿Por qué conviene callarse después de cada hallazgo?', respuesta: 'Porque ahí aparecen las aclaraciones. Si sigues hablando, te enteras cuando el informe ya salió.' },
    { objetivo: 3, pregunta: '¿Qué revisas en una prueba que aparece en la reunión?', respuesta: 'Que responda a la duda y que existiera desde antes. La fecha y la hora importan tanto como el contenido.' },
    { objetivo: 3, pregunta: 'No hay acuerdo. ¿Cómo queda?', respuesta: 'El hallazgo sigue y se escribe el desacuerdo con las razones del área.' },
    { objetivo: 4, pregunta: '¿Qué tres datos necesita un acuerdo para no evaporarse?', respuesta: 'Qué se hará, quién responde y para qué fecha.' },
  ],
  resumen: [
    'La reunión de cierre es una **costumbre de la profesión**. Sirve para aclarar a tiempo lo que en un informe firmado ya sería una pelea.',
    'Contar los resultados **de palabra y por escrito** funciona mejor que mandar solo un papel [4].',
    'Di el hecho, muestra la evidencia y **deja un silencio**.',
    'Una prueba que ya existía puede retirar un hallazgo. **La simpatía y el cansancio, no**.',
    'Nadie se levanta sin saber **qué, quién y cuándo**.',
  ],
  referencias: [
    R1160('Anexo 1, numerales 8.5 y 8.6'),
    APG('Reuniones de apertura y de cierre. La guía es anterior a la edición de 2026'),
    ISO19011('Índice público: reunión de apertura y conclusiones de la auditoría'),
    IVERS,
    R1403('Manual, título II, capítulo II, numeral 5.1.1, literal f, y capítulo III, numerales 3.4, literal f, y 3.6'),
    LARMENE,
    BREHAUT,
    PEREZ,
    D335('Artículo 6'),
  ],
  keywords: [
    'reunión de cierre de auditoría', 'presentar hallazgos de auditoría', 'desacuerdo en auditoría', 'central de mezclas',
    'etiqueta de mezclas Resolución 1403', 'comunicación del auditor', 'acta de visita INVIMA', 'retiro de hallazgos',
  ],
};
