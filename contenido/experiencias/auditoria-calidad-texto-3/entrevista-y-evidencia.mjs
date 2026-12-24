/**
 * Clase 16. Técnicas de entrevista y recolección de evidencia objetiva.
 *
 * Fuentes leídas: Resolución 1160 de 2016, Anexo 1, numerales 4.4, 4.11, 15.8, 15.46 y 15.48;
 * Anexo 3, numerales 15.11 y 15.55. Borgonje 2022, completo. Nahouli 2021, por apartados (método,
 * resultados y límites); Habtu 2026, resumen y observaciones. ISO 19011:2026: solo las definiciones visibles en su página pública.
 * El numeral 15.8 del manual tiene una errata en el texto oficial («cuando no se realizan las
 * acciones»); la guía de inspección, numeral 15.11, lo dice bien y es la que se explica.
 * Práctica propia: las formas de preguntar y las seis partes de una nota.
 * Cuentas del caso, inventadas: bomba vieja, 10 min x 30 L/min = 300 L; bomba nueva,
 * 6 min x 50 L/min = 300 L. Con la bomba nueva, 10 min serían 500 L.
 * Ejemplo resuelto: 9 filtros sacados y 7 cambios registrados; faltan 2.
 * El caso de Aguachica es inventado.
 */
import * as F from './fuentes.mjs';

export default {
  titulo: 'Técnicas de entrevista y recolección de evidencia objetiva',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. Si alguna vez le preguntaste a tu abuela la receta de los frijoles, ya conoces el tema de hoy. Ella dice «una pizca». Luego la ves cocinar y la pizca es media mano. No te mintió. Aprender a oír, a mirar y a comparar esas dos cosas es buena parte del oficio de auditar.' },
  objetivo: 'El objetivo de esta clase es que sepas hacer preguntas que la gente quiera contestar, y que conviertas lo que oyes, lo que ves y lo que lees en evidencia que otra persona pueda comprobar.',
  gancho: {
    titulo: 'Diez minutos que duraron seis',
    texto: 'Lisímaco lava tanques en una planta de suspensiones de Aguachica. Lleva once años en eso. Celina, que audita la planta, le pregunta cuánto dura el enjuague final. «Diez minutos», dice él, sin dudar. El procedimiento también dice diez. El registro de ayer dice diez, y el de anteayer. Celina pide permiso para quedarse. Lisímaco abre la llave y ella mira su reloj. A los seis minutos, él cierra. Escribe en la hoja: «Enjuague: 10 min». Firma y sonríe, contento de su tanque brillante. Celina tiene ahora tres diez y un seis. ¿A cuál le cree?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Una persona con bata muestra un frasco a otras cinco en una farmacia.',
      pie: 'Con un frasco en la mano, la explicación cambia. Cuando puedas, haz la pregunta frente al objeto y no en una oficina.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/manos-que-tapan-el-aire-limpio.webp', ancho: 732, alto: 509,
      alt: 'Cuatro fotos de manos enguantadas trabajando con humo. Flechas rojas señalan que el humo se corta o se enreda alrededor de los frascos.',
      pie: 'Preparación de medicamentos en una farmacia hospitalaria. El humo deja ver el aire limpio y las flechas marcan hacia dónde va. En estas cuatro posiciones, las manos le tapan el paso al aire justo en el punto que debe proteger [4]. Sin el humo, casi nadie lo notaría.',
      credito: { fuente: 'Borgonje PE, Wibier L, Noordman P, et al. Pharmacy (Basel). 2022;10(5):101, figura 2', url: 'https://doi.org/10.3390/pharmacy10050101', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/manos-que-dejan-pasar-el-aire-limpio.webp', ancho: 746, alto: 495,
      alt: 'Cuatro fotos de manos enguantadas sosteniendo frascos y jeringas. El humo pasa sin obstáculos y las flechas rojas lo acompañan.',
      pie: 'La misma tarea con las manos en otro lugar. Ahora el aire llega limpio al punto crítico [4]. Si preguntas «¿trabajan con buena técnica?», en los dos casos te dirán que sí. La diferencia está en unos centímetros, y hay que ir a verla.',
      credito: { fuente: 'Borgonje PE, Wibier L, Noordman P, et al. Pharmacy (Basel). 2022;10(5):101, figura 3', url: 'https://doi.org/10.3390/pharmacy10050101', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Antes de leer más: escribe dos explicaciones distintas para esos seis minutos, y que ninguna acuse a Lisímaco.',
      respuesta: 'Guárdalas. Si solo se te ocurre que tiene pereza, te falta información. Al final vas a poder comparar.',
    },
    {
      pregunta: '¿Cuánto dura una tarea que haces todos los días?',
      respuesta: 'Dilo y luego mídelo con reloj. Casi nadie acierta. Con esa sorpresa se entiende mejor a quien contesta de memoria.',
    },
  ],
  objetivos: [
    'Reconocer qué convierte un dato en evidencia objetiva.',
    'Hacer preguntas abiertas y tranquilas a quien realiza el trabajo.',
    'Comparar lo que se dice, lo que se hace y lo que queda escrito.',
    'Tomar notas que otra persona pueda comprobar sin haber estado allí.',
  ],
  conceptos: [
    { icono: 'FileSearch', termino: 'Evidencia de auditoría', definicion: 'Registros, afirmaciones de hechos u otra información que tiene que ver con lo que se audita y que se puede verificar [1].' },
    { icono: 'Ruler', termino: 'Evidencia objetiva', definicion: 'Datos que muestran que algo existe o es verdad. Se consiguen observando, midiendo, ensayando o por otros medios [1].' },
    { icono: 'MessageCircle', termino: 'Pregunta abierta', definicion: 'La que no se puede contestar con un «sí» o un «no». Suele empezar por cómo, qué, cuándo o quién.' },
    { icono: 'GitBranch', termino: 'Contraste', definicion: 'Poner lado a lado lo que te cuentan, lo que ves y lo que está escrito, para saber si dicen lo mismo.' },
  ],
  mapa: {
    centro: 'Conseguir evidencia',
    ramas: [
      { titulo: 'Preguntar', icono: 'MessageCircle', nodos: ['A quien hace el trabajo', 'Preguntas abiertas', 'Esperar la respuesta'] },
      { titulo: 'Mirar', icono: 'Eye', nodos: ['Sin estorbar', 'Medir lo que se pueda', 'Volver otro momento'] },
      { titulo: 'Leer', icono: 'FileText', nodos: ['El registro de ese lote', 'La hora y la firma', 'El procedimiento vigente'] },
      { titulo: 'Anotar', icono: 'PenLine', nodos: ['Hecho, cantidad y hora', 'Cargo, no nombre', 'Hecho aparte de opinión'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un dato que otra persona pueda ir a buscar',
      parrafos: [
        'La guía ISO 19011 llama evidencia a los registros, las afirmaciones de hechos y otra información que se pueda **verificar** [1]. Esa última palabra es la que manda. «El área se ve descuidada» es una impresión. «Había polvo blanco sobre la tapa del tanque 3 a las nueve y diez» es un hecho. Mañana alguien puede ir, mirar la tapa, buscar tu foto o preguntarle a quien estaba contigo.',
        'Lo que te cuentan también vale. A veces es lo único que tienes al principio. Pero una frase dicha en un pasillo es una pista, y las pistas se siguen. Cuando Lisímaco dijo «diez minutos», Celina ya tenía un dato. Le faltaba saber si aguantaba una mirada.',
        'La fuerza de una evidencia no depende del tono con que te la dicen. Depende de cuántos caminos distintos llegan a ella. Si te lo cuentan, lo ves y está escrito, puedes apoyarte ahí. Si un camino se desvía, encontraste algo que entender.',
      ],
    },
    {
      titulo: 'Pregunta como quien quiere aprender',
      parrafos: [
        'Hay preguntas que traen la respuesta puesta. «¿Usted siempre enjuaga diez minutos, cierto?». ¿Quién va a decir que no? Otras abren una puerta: «¿Cómo sabe que el tanque ya quedó enjuagado?». Con la primera obtienes un «sí». Con la segunda, once años de oficio.',
        'Habla con quien hace el trabajo. Su jefe te contará cómo debería ser, y eso ya lo leíste. ¿Recuerdas al personal de Noruega con el que abrimos la unidad, el que organiza medicamentos en las casas? Cumplía las normas, y en la jornada se guiaba sobre todo por acuerdos entre compañeros [2]. Acuerdos así no salen en ningún papel. A veces son un atajo peligroso y a veces son una buena idea que nadie ha escrito. Para saber cuál de los dos tienes enfrente, hay que preguntar.',
        'Empieza por algo que la persona domine y disfrute explicar. Luego usa la frase más útil de toda la auditoría: **«¿me muestra?»**. Muestre dónde lo anota. Muestre qué hace si la llave no abre. Las manos recuerdan detalles que la lengua se salta.',
        'Después de preguntar, espera. Esos cuatro segundos de silencio incomodan y dan ganas de rellenarlos con otra pregunta. Aguanta. Muchas veces la mejor parte llega después de «bueno, la verdad es que…».',
        'Y haz una sola pregunta a la vez. «¿Quién lava, con qué, cada cuánto y dónde lo registra?» son cuatro. La persona va a contestar la más fácil.',
      ],
    },
    {
      titulo: 'La confianza ayuda a recordar',
      parrafos: [
        'En Inglaterra, ochenta adultos vieron el video de un delito simulado. Al día siguiente los entrevistaron. Con unos, quien preguntaba fue cordial en los gestos: dio la mano, miró a los ojos, asintió. Con otros se mantuvo distante. El primer grupo recordó unos setenta detalles correctos. El segundo, unos sesenta y uno. Y los primeros no se equivocaron más [3].',
        'Hay un segundo resultado muy sabroso. La cordialidad puesta en las palabras no ayudó. En la parte en que la gente contaba con libertad, incluso bajó un poco la exactitud [3]. O sea que decir «tranquilo, esto es una charla» mientras miras el reloj no engaña a nadie.',
        'Ojo con el alcance. Eran testigos de un video, no operarios en su turno, y los gestos de confianza cambian de una región a otra. Aun así, cuesta poco. Saluda por el nombre, ponte al mismo nivel y no te cruces de brazos. Guarda el teléfono. Pregunta si es buen momento, porque quizá está midiendo algo que no puede soltar.',
      ],
    },
    {
      titulo: 'Quédate y mira',
      parrafos: [
        'En una farmacia hospitalaria de los Países Bajos filmaron humo mientras el personal preparaba medicamentos estériles. En varias posiciones, las manos le cerraban el paso al aire limpio. Eran personas formadas que querían hacerlo bien. Los autores recomiendan que haya dos observadores, porque a uno solo se le escapan cosas [4].',
        'Para mirar bien, primero acuerda dónde pararte. Pregunta: «¿desde aquí le estorbo?». Avisa que vas a tomar el tiempo y no lo hagas a escondidas. Mira el ciclo completo, desde que la persona empieza hasta que firma. Si puedes, míralo dos veces. Una sola vez puede ser un día raro.',
        'Mientras miras, cuenta. Minutos, litros, vueltas, bolsas. **Un número vale más que un adjetivo.** Celina no escribió «enjuague insuficiente». Escribió «seis minutos, medidos con reloj, tanque 3, de 9:14 a 9:20». Insuficiente es una conclusión, y todavía no tenía con qué sostenerla.',
      ],
    },
    {
      titulo: 'Decir, hacer y escribir',
      parrafos: [
        'Ahora se ponen las tres cosas en la mesa. Lo que se dice: diez. Lo que se hace: seis. Lo que se escribe: diez. Dos coinciden y una no, pero esto no es una votación.',
        'La guía de inspección pregunta si los registros se completan **cuando se realizan las acciones** [5]. Parece una formalidad hasta que ves un caso así. Lisímaco no anotaba lo que acababa de pasar. Anotaba lo que el procedimiento esperaba leer. Si mañana un lote sale con residuos y alguien revisa esa hoja, no encontrará nada raro. El registro habrá dejado de servir justo el día en que hacía falta.',
        '¿Quiso engañar? Todo indica que no. Llenó la casilla como quien firma la planilla de entrada, con la mano y sin la cabeza. Por eso conviene esperar antes de usar palabras grandes. Primero se entiende y después se nombra.',
        'Con el seis en la mano, Celina hizo la pregunta que cambió la mañana. No fue «¿por qué no cumple?». Fue: «¿Cómo sabe usted que ya está?». Lisímaco señaló un contador al lado de la tubería. «Cuando marca trescientos litros».',
      ],
    },
    {
      titulo: 'Las cuentas del tanque 3',
      parrafos: [
        'Trescientos litros. En marzo se dañó la bomba y pusieron otra, más potente. La vieja daba treinta litros por minuto. En diez minutos pasaban trescientos. La nueva da cincuenta. Esos mismos trescientos pasan en seis. A Lisímaco le habían enseñado a mirar el contador cuando entró, y siguió haciéndolo. Nadie le cambió la hoja, así que siguió escribiendo «diez».',
        '¿Entonces estaba bien? No lo sabemos. El tanque recibió la misma agua, con más fuerza y durante menos tiempo. Quizá limpia igual. Quizá no. Eso no lo decide quien audita ni quien lava. La norma pide que los cambios importantes en los equipos que puedan afectar el producto se califiquen y se validen, y le da un peso especial a la validación de la limpieza [5]. Aquí se cambió la bomba y nadie hizo esa pregunta.',
        'Mira cómo creció el asunto. Si Celina se hubiera quedado con la primera impresión, el informe diría que un operario no cumple el tiempo. Lo habrían capacitado por cuarta vez. La bomba, la hoja y la duda seguirían ahí.',
        'Celina le leyó a Lisímaco su nota antes de irse: la hora, los minutos, los litros, la fecha del cambio. «¿Así fue?». Él corrigió un detalle: el cambio fue el 11 de marzo, no el 10. Leer la nota en voz alta toma un minuto. Evita una discusión en el cierre, y le dice a la persona que lo que sabe cuenta.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'La misma duda, preguntada de dos maneras',
      alt: 'Cuatro preguntas cerradas y su versión abierta.',
      columnas: ['Si preguntas así…', '…oyes esto', 'Prueba con esta'],
      filas: [
        ['«¿Verifica el peso?»', '«Sí»', '«¿Me muestra cómo lo verifica y dónde queda?»'],
        ['«¿Lo capacitaron en esto?»', '«Sí, el año pasado»', '«Si yo entrara mañana, ¿qué me enseñaría primero?»'],
        ['«¿Por qué no siguió el paso 5?»', 'Una disculpa', '«Cuénteme qué hace después del paso 4»'],
        ['«¿Ha tenido problemas?»', '«No»', '«¿Qué es lo que más se daña aquí?»'],
      ],
      nota: 'Las preguntas cerradas sirven al final, para confirmar: «Entonces, ¿son trescientos litros?».',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Lo que recordó la gente según cómo la trataron',
      alt: 'Barras con el promedio de detalles correctos: 69,9 con gestos cordiales y 61,5 sin ellos.',
      eje: 'Detalles correctos recordados, en promedio',
      barras: [
        { etiqueta: 'Con gestos cordiales', valor: 69.9, rotulo: '69,9', tono: 'bien' },
        { etiqueta: 'Sin gestos cordiales', valor: 61.5, rotulo: '61,5', tono: 'normal' },
      ],
      nota: 'Ochenta adultos, un delito simulado en video y una entrevista al día siguiente. No se ha probado con operarios de una planta.',
      fuente: 'Nahouli y colaboradores, 2021 [3].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Cuando las tres cosas no coinciden',
      alt: 'Árbol de preguntas para comparar lo dicho, lo observado y lo escrito.',
      preguntas: [
        {
          pregunta: '¿Lo que ves coincide con lo que está escrito?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Anota las dos cosas. Mira otro caso antes de generalizar.', tono: 'bien' },
            { cuando: 'No', hacer: 'Mide otra vez y confirma que tienes el documento vigente.', tono: 'alerta', sigue: true },
          ],
        },
        {
          pregunta: '¿La persona sabe por qué lo hace así?',
          respuestas: [
            { cuando: 'Sí, y tiene una razón', hacer: 'Sigue la razón: una bomba, un turno, un material. Ahí suele estar la causa.', tono: 'normal' },
            { cuando: 'No, así se lo enseñaron', hacer: 'Averigua quién enseñó y desde cuándo. Pregunta si los demás turnos hacen igual.', tono: 'alerta' },
          ],
        },
      ],
      nota: 'Si en cualquier punto ves un riesgo para el producto, avisa de inmediato. No esperes a completar la comparación.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Cuidado con la palabra «falso»',
      texto: 'Decir que un registro es falso es acusar a alguien de querer engañar. Escribe lo que mediste y lo que dice la hoja, uno al lado del otro. Si después aparece intención, habrá que tratarla como tal, con quien corresponda y con pruebas.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Una nota que se puede comprobar',
      alt: 'Las seis partes de una nota de auditoría con el ejemplo del tanque 3.',
      columnas: ['Parte', 'En el cuaderno de Celina'],
      filas: [
        ['Cuándo y dónde', '14 de julio, 9:14 a 9:20 a. m., tanque 3, área de lavado'],
        ['Quién, por su cargo', 'Operario de lavado, turno de la mañana'],
        ['Qué vi y cuánto', 'Enjuague final de 6 minutos; contador en 300 litros'],
        ['Qué me dijeron', '«Cierro cuando marca trescientos»'],
        ['Qué dice el papel', 'Procedimiento vigente: 10 minutos. Registro del día: 10 minutos'],
        ['Qué falta averiguar', 'Si se evaluó el cambio de bomba del 11 de marzo'],
      ],
      nota: 'Fechas, tanque y cifras son inventados. La última fila separa lo que sabes de lo que sospechas.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Cuál de estas notas es evidencia que otra persona puede comprobar?',
      opciones: [
        { texto: '«El personal de lavado no tiene conciencia de calidad».', correcta: false, retro: 'Es un juicio sobre personas. No dice qué pasó ni permite ir a mirarlo.' },
        { texto: '«Tanque 3 sin rótulo de estado, 9:10 a. m., foto 4».', correcta: true, retro: 'Lugar, hecho, hora y prueba. Quien no estuvo allí puede reconstruirlo.' },
        { texto: '«La limpieza de los tanques parece poco controlada».', correcta: false, retro: '«Parece» y «poco» son opiniones. Puede ser una buena sospecha, pero hay que perseguirla.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una operaria contesta todo con «sí, señora». Está de pie y tú sentada con el portátil abierto. ¿Qué cambias primero?',
      opciones: [
        { texto: 'Le aclaro que no contestar bien también se registra.', correcta: false, retro: 'Con una amenaza vas a conseguir más «sí, señora» y menos información.' },
        { texto: 'Le repito la pregunta, más despacio y con la norma.', correcta: false, retro: 'El problema no es que no entendió. Leerle la norma lo hace sonar más a examen.' },
        { texto: 'Cierro el portátil y le pido que me muestre su puesto.', correcta: true, retro: 'Cambia el gesto y el lugar. En su puesto, ella es quien sabe, y hablar resulta más fácil.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'El registro dice 10, la persona dice 10 y tú mediste 6. ¿Qué escribes en este momento?',
      opciones: [
        { texto: 'Los tres datos, con su origen, y la duda que queda abierta.', correcta: true, retro: 'Todavía no sabes qué significa la diferencia. Con los tres datos podrás averiguarlo.' },
        { texto: 'Solo el 10, porque aparece en dos de las tres fuentes.', correcta: false, retro: 'Las fuentes no votan. Además, las dos podrían venir del mismo lugar: el procedimiento.' },
        { texto: 'Que el registro es falso y que la limpieza no cumple.', correcta: false, retro: 'Corres demasiado. «Falso» sugiere intención, y sobre la limpieza aún no sabes nada.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Entrena la conversación', texto: 'Preguntar sin que suene a interrogatorio se practica. El Curso de Comunicación Asertiva te da ejercicios para eso.', boton: 'Ver el curso', ruta: '/curso-de-comunicacion-asertiva' },
    { titulo: '¿Qué pasa después de encontrar algo así?', texto: 'La diferencia entre seis y diez minutos se convierte en una desviación por manejar. Este artículo cuenta cómo se hace.', boton: 'Leer sobre desviaciones', ruta: '/articulos/gestionar-no-conformidad' },
  ],
  ejemploResuelto: {
    titulo: 'De una frase suelta a un dato firme',
    enunciado: 'En la misma planta, una auxiliar le comenta a Celina: «A veces cambiamos el filtro del agua y no lo anotamos, porque la carpeta está en el otro edificio». Es una frase, dicha al pasar. Celina tiene cuarenta minutos y quiere saber si la puede usar.',
    pasos: [
      { titulo: 'Agradecer y precisar', accion: 'Pregunta: «¿Cuándo fue la última vez que pasó?». Ella recuerda que en mayo.', porque: '«A veces» no se puede buscar. Un mes, sí.' },
      { titulo: 'Buscar otro camino', accion: 'Pide en almacén la salida de filtros de abril a junio. Salieron nueve.', porque: 'El almacén no depende de la memoria de nadie. Tampoco sabe para qué se lo están preguntando.' },
      { titulo: 'Comparar', accion: 'Cuenta los cambios anotados en esos tres meses. Hay siete.', porque: 'Nueve menos siete son dos. La frase ya tiene tamaño.' },
      { titulo: 'Buscar la explicación inocente', accion: 'Mira si los dos filtros están guardados o si se devolvieron. No están.', porque: 'Antes de concluir hay que darle una oportunidad a la otra respuesta.' },
      { titulo: 'Escribir solo lo que sostiene', accion: '«De abril a junio salieron nueve filtros del almacén y hay siete cambios registrados. No se encontró el destino de dos».', porque: 'No dice quién lo contó. No hace falta: los números se defienden solos.' },
    ],
    conclusion: 'La norma pide registros del mantenimiento de los equipos críticos, con fecha y persona [5]. El hallazgo se sostiene con dos listas, y la auxiliar no quedó en medio.',
  },
  practica: {
    titulo: 'Arregla la entrevista', objetivo: [2, 4],
    enunciado: 'Un auditor le pregunta a quien opera la llenadora: «Usted sí revisa el volumen cada media hora y lo anota, ¿no?». La persona responde «claro». El auditor escribe: «Control de volumen: adecuado». El último dato del registro tiene la hora de las 10:00. Son las 11:20.',
    preguntas: [
      'Cambia la pregunta por una que muestre cómo se hace.',
      '¿Qué dato tenía el auditor enfrente y no usó?',
      'Escribe la nota de nuevo.',
    ],
    pistas: [
      '¿Qué le pedirías que te mostrara?',
      'Compara la hora del registro con la del reloj.',
      'Incluye hora, lugar, cargo, lo que viste y lo que falta averiguar.',
    ],
    solucion: [
      '**La pregunta:** «¿Me muestra el próximo control de volumen, desde que toma el frasco hasta que lo escribe?».',
      '**El dato:** si se anota cada media hora, a las 11:20 deberían estar las 10:30 y las 11:00. Faltan dos.',
      '**La nota:** «Llenadora 1, 11:20 a. m. Procedimiento: control cada 30 minutos. Último dato registrado: 10:00. Operador de llenado dice que los controles se hacen. Falta averiguar si se hicieron y no se anotaron, o si no se hicieron».',
      'Fíjate en que la nota no escoge entre las dos posibilidades. Todavía no se sabe.',
    ],
  },
  caso: {
    titulo: '«Eso no lo vaya a escribir»', objetivo: [3, 4],
    contexto: 'Un operario le dice a Celina en voz baja: «Cuando la balanza se demora, usamos el peso de la tanda anterior. Pero no lo vaya a escribir, que me echan». Es la última hora del día.',
    pregunta: '¿Qué hace Celina?',
    opciones: [
      { texto: 'Le promete silencio y no vuelve a tocar el tema.', correcta: false, retro: 'Un peso inventado puede cambiar la dosis de un medicamento. Esa promesa no se puede cumplir.' },
      { texto: 'Escribe la frase completa, con el nombre y el turno.', correcta: false, retro: 'Lo expone sin necesidad y se queda con una sola prueba: la palabra de alguien que ya tiene miedo.' },
      { texto: 'Le dice que debe verificarlo, sin nombrarlo, y busca pesos repetidos.', correcta: true, retro: 'Es honesta con él y con los pacientes. Dos pesos idénticos seguidos en los registros hablan solos. Si aparecen, se avisa ese mismo día.' },
      { texto: 'Reúne al turno y pregunta quién ha hecho eso alguna vez.', correcta: false, retro: 'Nadie va a levantar la mano, y todos van a mirar al que habló con ella.' },
    ],
  },
  errores: [
    { error: 'Preguntarle todo al jefe del área.', correccion: 'Él conoce el procedimiento. Quien hace el trabajo conoce los atajos, los daños y las razones.' },
    { error: 'Rellenar cada silencio con otra pregunta.', correccion: 'Espera unos segundos. Muchas personas empiezan por la respuesta oficial y luego cuentan la real.' },
    { error: 'Anotar conclusiones en lugar de hechos.', correccion: 'Escribe la hora, la cantidad y el lugar. La conclusión se escribe después, cuando tenga con qué sostenerse.' },
    { error: 'Medir a escondidas.', correccion: 'Avisa que vas a tomar el tiempo y para qué. Un dato conseguido con engaño cierra las demás conversaciones.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué palabra separa una evidencia de una impresión?', respuesta: 'Verificable: otra persona puede ir a comprobarla.' },
    { objetivo: 2, pregunta: '¿Cuál es la frase más útil al hablar con quien hace el trabajo?', respuesta: '«¿Me muestra?». Las manos recuerdan detalles que se olvidan al hablar.' },
    { objetivo: 3, pregunta: '¿Por qué Lisímaco cerraba la llave a los seis minutos?', respuesta: 'Porque miraba el contador. Con la bomba nueva, los trescientos litros pasaban en seis minutos.' },
    { objetivo: 3, pregunta: '¿Cuándo se debe llenar un registro?', respuesta: 'Cuando se realiza la acción, con lo que de verdad pasó.' },
    { objetivo: 4, pregunta: '¿Para qué se le lee la nota a la persona antes de irse?', respuesta: 'Para corregir errores a tiempo y evitar una discusión en el cierre.' },
  ],
  resumen: [
    'Evidencia es lo que **otra persona puede verificar** [1].',
    'Habla con quien hace el trabajo. Pregunta **«¿me muestra?»** y espera.',
    'Compara lo que se **dice**, lo que se **hace** y lo que se **escribe**. Si no coinciden, busca la razón antes que el culpable.',
    'Los registros se llenan **cuando ocurren las cosas** y con lo que ocurrió [5].',
    'Una buena nota tiene hora, lugar, cargo, cantidad y lo que falta averiguar.',
  ],
  referencias: [
    F.ISO19011('Definiciones de evidencia de auditoría y evidencia objetiva, visibles en la página pública'),
    F.R1160('Anexo 1, numerales 4.4, 4.11, 15.8, 15.46 y 15.48; Anexo 3, numerales 15.11 y 15.55'),
    F.NAHOULI,
    F.BORGONJE,
    F.HABTU,
  ],
  keywords: [
    'técnicas de entrevista en auditoría', 'evidencia objetiva', 'evidencia de auditoría', 'preguntas abiertas auditoría',
    'cómo entrevistar en una auditoría', 'notas de auditoría', 'validación de limpieza', 'control de cambios farmacéutico',
  ],
};
