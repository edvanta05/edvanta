/**
 * Unidad 2, clase 1. Leído completo: numeral 5.1.3 de la Resolución 1403 de
 * 2007. Leído en resumen y en los apartados citados: Talevski 2020, O'Mahony
 * 2023, Neves 2021, Jayasinghe 2026, Mourad 2023 e Ilardo 2020. De Kessels
 * 2003 se leyó la primera página en PMC, que trae el dato de memoria. El
 * estudio de Neves se hizo con estudiantes de farmacia: la lectura lo dice.
 * Yurani y Thiago son ficticios.
 */
import { NEVES, TALEVSKI, KESSELS, ILARDO, JAYASINGHE, MOURAD, OMAHONY, RES1403 } from './fuentes.mjs';

export default {
  titulo: 'Comunicación con el paciente: lenguaje sencillo y la técnica de enseñar de vuelta (teach-back)',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Bienvenido al Curso de Servicio al Cliente y Comunicación con el Paciente. Hoy tienes una sola misión: que la persona salga sabiendo qué hacer. Vas a aprender a hablar claro y a comprobarlo sin hacer sentir mal a nadie.' },
  objetivo: 'Explicar un tratamiento en palabras sencillas y comprobar, con la técnica de enseñar de vuelta, que la persona sabe qué hacer en su casa.',
  gancho: {
    titulo: 'Dijo que sí con la cabeza',
    texto: 'Yurani recibe un jarabe para su hijo Thiago, de dos años. El auxiliar le dice: «Cinco mililitros cada ocho horas, vía oral, agitar previamente». Ella asiente. En la casa abre el cajón de los cubiertos y mira tres cucharas de distinto tamaño. ¿Cuál es la de cinco? ¿Y qué era lo de agitar? El auxiliar está seguro de que explicó bien.',
  },
  ilustraciones: [
    { tipo: 'revista', despuesDe: 0, src: '/img/clases/servicio-medidores-de-jarabe.webp', ancho: 721, alto: 341, credito: { fuente: 'Neves I, Auxtero MD. Pharmaceutics. 2021;13(4):528, figura 1', url: 'https://doi.org/10.3390/pharmaceutics13040528', licencia: 'CC BY 4.0' }, alt: 'Fotografía de un vaso plástico, una cuchara doble blanca y una jeringa oral graduada sobre una mesa.', pie: 'Tres medidores que pueden venir en la misma caja [1]. El vaso es para mezclar el polvo con agua, no para dar la dosis. La jeringa marca la línea exacta.' },
    { tipo: 'revista', despuesDe: 2, src: '/img/clases/servicio-cucharas-caseras.webp', ancho: 700, alto: 429, credito: { fuente: 'Jayasinghe M, Madhushika H, Wijesekera K, et al. PLOS Glob Public Health. 2026;6(2):e0005841, figura 4', url: 'https://doi.org/10.1371/journal.pgph.0005841', licencia: 'CC BY 4.0' }, alt: 'Fotografía de decenas de cucharitas de metal y de plástico, de tamaños y colores distintos, ordenadas en filas.', pie: 'Cucharitas de cincuenta hogares de Sri Lanka [5]. Todas se llaman igual y casi ninguna mide lo mismo.' },
    { tipo: 'revista', despuesDe: 3, src: '/img/clases/servicio-pictogramas-ordenes.webp', ancho: 744, alto: 572, credito: { fuente: 'Mourad N, Younes S, Mourad L, et al. BMC Public Health. 2023;23:1926, figura 1', url: 'https://doi.org/10.1186/s12889-023-16856-5', licencia: 'CC BY 4.0' }, alt: 'Seis pictogramas verdes con su frase en inglés: tomar dos veces al día, tres veces al día, un día sí y uno no, guardar en la nevera, con el estómago vacío y con las comidas.', pie: 'Pictogramas para indicaciones de uso, en inglés [6]. Dos frascos con «12 horas» dicen «dos veces al día» sin una sola palabra.' },
  ],
  activacion: [
    { pregunta: 'Cuando preguntas «¿entendió?», ¿qué te responden casi siempre?', respuesta: 'Que sí. Lo dice quien entendió, quien no entendió y quien tiene vergüenza. Es una pregunta que no informa. Hoy vas a cambiarla por otra.' },
  ],
  objetivos: [
    'Cambiar palabras técnicas por palabras de todos los días.',
    'Dar la información en porciones de máximo tres ideas.',
    'Aplicar la técnica de enseñar de vuelta sin que parezca un examen.',
    'Elegir el apoyo que ayuda a medir y a recordar la dosis.',
  ],
  conceptos: [
    { icono: 'BookOpen', termino: 'Alfabetización en salud', definicion: 'Capacidad de encontrar, entender y usar información para cuidar la salud. Cambia con el cansancio, el dolor y el susto.' },
    { icono: 'Lightbulb', termino: 'Lenguaje sencillo', definicion: 'Decir lo mismo con palabras comunes, frases cortas y una acción clara en cada una.' },
    { icono: 'Repeat', termino: 'Enseñar de vuelta', definicion: 'Pedir a la persona que explique con sus palabras lo que acabas de decir, aclarar lo que falte y volver a comprobar [2].' },
    { icono: 'Layers', termino: 'Porción y comprobación', definicion: 'Dar pocas ideas, comprobar y solo entonces pasar a las que siguen.' },
  ],
  mapa: {
    centro: 'Que sepa qué hacer',
    ramas: [
      { titulo: 'Por qué no basta explicar', icono: 'AlertTriangle', nodos: ['Se olvida gran parte', 'La vergüenza calla dudas', 'Las palabras técnicas confunden'] },
      { titulo: 'Hablar sencillo', icono: 'Lightbulb', nodos: ['Palabra común', 'Tres ideas', 'Una acción por frase', 'Mostrar con la mano'] },
      { titulo: 'Enseñar de vuelta', icono: 'Repeat', nodos: ['Pedir que lo cuente', 'Escuchar sin corregir de afán', 'Aclarar distinto', 'Comprobar otra vez'] },
      { titulo: 'Apoyos', icono: 'Tag', nodos: ['Jeringa marcada', 'Pictograma', 'Nota escrita'] },
    ],
  },
  secciones: [
    {
      titulo: 'Explicar no es lo mismo que comunicar',
      parrafos: [
        'El auxiliar del caso dijo todo lo correcto. Dosis, frecuencia, vía y cuidado previo, en una frase de seis segundos. El problema es que hablaba para un colega, y delante tenía a una mamá que llevaba dos noches sin dormir.',
        'Fíjate en la diferencia. Explicar es algo que haces tú. Comunicar es algo que pasa en la otra persona. Puedes terminar tu parte y que del otro lado no haya quedado nada. Desde el mostrador no se nota, porque la gente es amable y dice que sí.',
        'La memoria también juega en contra. Una revisión clásica calcula que entre el 40 y el 80 por ciento de lo que dice un profesional de la salud se olvida de inmediato [3]. Y mientras más datos entregas, más se pierde. Así que hablar más no arregla el problema. Lo empeora.',
        'Hay una tercera razón, y es silenciosa. Muchas personas que no entienden lo ocultan. Dicen «se me quedaron las gafas», «eso lo leo en la casa» o «mi hija es la que sabe» [4]. Son frases educadas que esconden una dificultad. Como no siempre puedes adivinarlo, la salida es sencilla: habla claro con todo el mundo. A nadie le ofende entender rápido.',
      ],
    },
    {
      titulo: 'Cambiar las palabras y las medidas',
      parrafos: [
        'Empieza por traducir. «Vía oral» es «por la boca». «Agitar previamente» es «muévalo bien antes de cada toma». «Cada ocho horas» se entiende mejor con el reloj de esa familia: «A las seis de la mañana, a las dos de la tarde y a las diez de la noche». Una palabra común no le quita seriedad a lo que dices.',
        'Después revisa la medida. «Una cucharadita» parece claro, pero no lo es. En Sri Lanka midieron las cucharitas de cincuenta hogares. Unas recibían menos de tres mililitros y otras casi ocho [5]. Con la misma instrucción, un niño toma la mitad y otro toma de más.',
        'Por eso no hables de cucharas. Habla de la línea de la jeringa o del medidor que viene en la caja, y márcala con esfero delante de la persona. Y muestra el movimiento de agitar. En un estudio con cuarenta estudiantes de farmacia, la mayoría pasó por alto esa instrucción aunque estaba escrita en la etiqueta [1]. Si a ellos se les olvidó, a Yurani también se le puede olvidar.',
        'Cuidado con el vaso pequeño que traen algunos polvos. Sirve para medir el agua de la mezcla, no la dosis. El mismo estudio advierte que incluirlo en la caja se presta para esa confusión [1]. Si lo ves, tómalo en la mano y dilo: «Este es solo para preparar. Para darle el remedio se usa la jeringa».',
      ],
    },
    {
      titulo: 'Tres ideas y un dibujo',
      parrafos: [
        'Ahora recorta. De todo lo que sabes sobre el jarabe, ¿qué tres cosas tiene que recordar Yurani esta noche? Cuánto, cuándo y hasta cuándo. Eso va primero y va junto. Lo demás se dice después, o se entrega por escrito.',
        'Pon cada idea en una frase con una acción. «Muévalo bien». «Llene la jeringa hasta esta raya». «Déselo tres veces al día durante siete días». Fíjate que cada frase empieza con un verbo. Esa forma se recuerda mejor porque dice qué hacer con las manos.',
        'Usa también la vida de la persona. Pregunta a qué horas se levanta el niño, quién lo cuida en la tarde y dónde guardan los remedios. Con esas respuestas, «tres veces al día» se convierte en «cuando se levante, cuando llegue del jardín y antes de dormir». Si los horarios de la casa no cuadran con la fórmula, no los acomodes por tu cuenta: consulta al profesional a cargo.',
        'Un dibujo ayuda. En el Líbano compararon cómo entendían 1.848 personas las indicaciones de uso, con dibujos y sin ellos. Con pictogramas acertaron más, aunque la ventaja cambió según la edad y los estudios [6]. O sea, el dibujo suma, pero no reemplaza la conversación. En Colombia, la norma pide entregar los pictogramas previstos para el medicamento y explicar qué significan [7].',
      ],
    },
    {
      titulo: 'Enseñar de vuelta, sin examen',
      parrafos: [
        'Llega la parte que cambia todo. En lugar de preguntar si entendió, pide que te lo cuente. Se llama enseñar de vuelta, o teach-back en inglés. Escuchas, aclaras lo que faltó y compruebas otra vez, hasta que la explicación salga bien [2].',
        'La frase con la que empiezas decide si parece ayuda o examen. Pon la responsabilidad en ti: «Quiero asegurarme de que se lo expliqué bien. ¿Me cuenta cómo se lo va a dar esta noche?». Así, si algo falla, falló tu explicación. La persona no queda en ridículo y se atreve a mostrar la duda.',
        '¿Y si lo cuenta mal? No repitas la misma frase más despacio ni más duro. Cambia el camino: muestra la jeringa, usa un dibujo, pon un ejemplo con su horario. Luego vuelve a pedir que te lo cuente. A la segunda suele salir.',
        'Presta atención a cómo falla. Si olvidó un dato, bastaba con menos información. Si confundió dos datos, los dijiste muy juntos. Si hizo mal el movimiento, no lo vio bien. Cada error te dice qué cambiar en tu próxima explicación. Con el tiempo, vas a acertar desde la primera. Anota las confusiones que se repiten y compártelas con el equipo: son el mejor material para mejorar la frase que todos usan.',
        '¿Funciona? Una revisión reunió veinte estudios, casi todos de calidad moderada, y en diecinueve la técnica dio buenos resultados. Mejoró lo que las personas recordaban y, en algunos, bajó los reingresos al hospital [2]. En un hospital de Irlanda, los farmacéuticos que la probaron la consideraron posible en su trabajo diario, y casi todos los pacientes salieron con más confianza [8].',
      ],
    },
    {
      titulo: 'Preguntas que abren la puerta',
      parrafos: [
        'Queda un detalle pequeño y poderoso. «¿Tiene alguna pregunta?» invita a decir que no. Prueba con «¿qué preguntas tiene?». Cambia una palabra y da permiso, porque supone que las dudas son normales. Después de decirla, cuenta en silencio hasta cinco. Ese silencio es incómodo para ti y útil para la persona.',
        'Escucha con el cuerpo. Deja la caja en el mostrador, mira a los ojos y no completes las frases ajenas. Si hay dudas que pasan tu límite, dilo sin rodeos: «Esa pregunta se la responde la química farmacéutica, ya la llamo». Remitir también es comunicar bien.',
        'A veces quien necesita la explicación no está. Vino el vecino por el encargo. En ese caso explica igual, entrega la nota escrita y ofrece una llamada corta a la persona que va a dar el medicamento. La información tiene que llegar a las manos que llenan la jeringa.',
        '¿Todo esto alcanza con una fila detrás? En aquel hospital, la asesoría completa tomó unos veinticuatro minutos por persona, con casi tres medicamentos cada una [8]. En el mostrador no tienes ese tiempo. Por eso se trabaja con una versión corta: tres ideas y una sola comprobación. Úsala siempre con niños, con dosis nuevas y con aparatos que hay que aprender a manejar.',
      ],
    },
  ],
  proceso: {
    titulo: 'Paso a paso: la explicación de un minuto y medio',
    intro: 'Usa un frasco vacío y una jeringa oral. Trabaja en pareja: una persona explica y la otra hace de Yurani. Cronometra. La meta es que quien escucha lo demuestre con las manos.',
    pasos: [
      { titulo: 'Prepara tres ideas', icono: 'Target', detalle: 'Antes de hablar, responde para ti: cuánto, cuándo y hasta cuándo. Si hay un cuidado que cambia el resultado, como agitar, únelo a la primera idea.', evidencia: 'Tres ideas escritas, cada una con un verbo.' },
      { titulo: 'Traduce lo técnico', icono: 'BookOpen', detalle: 'Revisa tus frases y cambia cada palabra que no usarías con un familiar. «Vía oral» pasa a ser «por la boca».', evidencia: 'Ninguna palabra técnica sin explicar.' },
      { titulo: 'Muestra con las manos', icono: 'Hand', detalle: 'Agita el frasco, llena la jeringa con agua y marca la línea con esfero. Que la persona vea el movimiento completo una vez.', evidencia: 'Línea marcada en la jeringa.' },
      { titulo: 'Pasa el turno', icono: 'Repeat', detalle: 'Di: «Quiero saber si lo expliqué bien. ¿Me muestra cómo lo va a hacer en la casa?». Entrega el frasco y guarda silencio.', evidencia: 'La persona explica y hace el movimiento.' },
      { titulo: 'Aclara de otra forma', icono: 'Lightbulb', detalle: 'Si algo falló, no repitas igual. Usa un dibujo, un ejemplo o el reloj de su día. Corrige una sola cosa a la vez.', evidencia: 'Segundo intento sin el error.' },
      { titulo: 'Abre la puerta a las dudas', icono: 'DoorOpen', detalle: 'Pregunta: «¿Qué preguntas tiene?». Cuenta cinco segundos en silencio. Si la duda pasa tu límite, llama al profesional a cargo.', evidencia: 'Pausa de cinco segundos cumplida.' },
      { titulo: 'Entrega una nota corta', icono: 'FileText', detalle: 'Escribe cuánto, cuándo y hasta cuándo, con letra grande. Agrega el teléfono de la droguería y explica el pictograma si lo hay.', evidencia: 'Nota legible en manos de la persona.' },
    ],
  },
  figuras: [
    { tipo: 'grafico', despuesDe: 1, titulo: 'Lo que se olvida apenas termina la explicación', alt: 'Gráfico con dos barras: según una revisión, entre 40 y 80 por ciento de la información médica se olvida de inmediato.', eje: 'Porcentaje de información olvidada', barras: [
      { etiqueta: 'En el mejor de los casos', valor: 40, rotulo: '40 %', tono: 'alerta' },
      { etiqueta: 'En el peor de los casos', valor: 80, rotulo: '80 %', tono: 'alto' },
    ], fuente: 'Kessels, 2003 [3].', nota: 'Es el rango que da una revisión de estudios, no una medición en droguerías.' },
    { tipo: 'tabla', despuesDe: 2, titulo: 'Del lenguaje técnico al de todos los días', alt: 'Tabla de traducción con seis expresiones técnicas y su versión sencilla, como vía oral por la boca y cada ocho horas por tres horarios concretos.', columnas: ['En la fórmula dice', 'Tú dices'], filas: [
      ['Vía oral', 'Por la boca'],
      ['Cada 8 horas', 'A las 6, a las 2 y a las 10'],
      ['Agitar antes de usar', 'Muévalo así, hasta que no quede nada abajo'],
      ['En ayunas', 'Al levantarse, antes de comer algo'],
      ['Uso tópico', 'Se unta en la piel, no se toma'],
      ['Si persisten los síntomas', 'Si en dos días sigue igual o empeora'],
    ], nota: 'Los plazos y horarios concretos salen de la fórmula o del profesional a cargo.' },
    { tipo: 'flujo', despuesDe: 4, titulo: 'El ciclo de enseñar de vuelta', alt: 'Ruta del teach-back: explica tres ideas, pide que lo cuente, y según la respuesta aclara de otra forma y comprueba otra vez o llama al profesional a cargo.', preguntas: [
      { pregunta: '¿Lo contó completo y con sus palabras?', respuestas: [{ cuando: 'Sí', hacer: 'Agradece y pregunta qué dudas tiene.', tono: 'bien', sigue: true }, { cuando: 'Faltó una parte', hacer: 'Aclara solo esa parte, de otra manera, y vuelve a pedir que lo cuente.', tono: 'alerta' }, { cuando: 'Repitió tus palabras exactas', hacer: 'Pide que lo muestre con el frasco y la jeringa.', tono: 'alerta' }] },
      { pregunta: '¿Queda alguna duda que pase tu límite?', respuestas: [{ cuando: 'No', hacer: 'Entrega la nota y despide.', tono: 'bien' }, { cuando: 'Sí', hacer: 'Llama al químico farmacéutico o al tecnólogo en regencia.', tono: 'alerta' }] },
    ] },
    { tipo: 'clave', despuesDe: 4, variante: 'idea', titulo: 'La frase que cambia el ambiente', texto: '«Quiero asegurarme de que se lo expliqué bien». Si algo falla, falló la explicación y no la persona.' },
  ],
  pausas: [
    { despuesDe: 2, objetivo: 1, pregunta: '¿Cuál instrucción deja menos espacio al error?', opciones: [
      { texto: '«Dele una cucharadita bien llena tres veces al día».', correcta: false, retro: 'Las cucharitas de casa varían demasiado [5].' },
      { texto: '«Administre 5 mililitros por vía oral cada 8 horas».', correcta: false, retro: 'Es correcta para un colega, pero no para una mamá cansada.' },
      { texto: '«Llene la jeringa hasta esta raya, a las 6, a las 2 y a las 10».', correcta: true, retro: 'Correcto. Tiene medida visible y horarios concretos.' },
    ] },
    { despuesDe: 3, objetivo: 2, pregunta: 'Tienes un minuto con Yurani. ¿Qué dices primero?', opciones: [
      { texto: 'Cuánto darle, a qué horas y durante cuántos días.', correcta: true, retro: 'Correcto. Son las tres ideas que necesita esta noche.' },
      { texto: 'Cómo actúa el medicamento y qué bacterias ataca.', correcta: false, retro: 'Puede interesarle, pero no le dice qué hacer con el frasco.' },
      { texto: 'Todos los efectos no deseados que trae el inserto.', correcta: false, retro: 'Una lista larga se olvida y tapa lo esencial [3].' },
    ] },
    { despuesDe: 4, objetivo: 3, pregunta: '¿Qué frase inicia bien la técnica de enseñar de vuelta?', opciones: [
      { texto: '«A ver, repítame lo que le acabo de decir».', correcta: false, retro: 'Suena a regaño y produce respuestas de memoria.' },
      { texto: '«Quiero saber si lo expliqué bien: ¿cómo se lo va a dar?».', correcta: true, retro: 'Correcto. La responsabilidad queda en ti y la persona se relaja.' },
      { texto: '«Quedó claro, ¿cierto? Cualquier cosa me pregunta».', correcta: false, retro: 'Es una pregunta con la respuesta incluida. No comprueba nada.' },
    ] },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Traduce una monografía', texto: 'Abre la ficha de amoxicilina, elige tres datos para el cuidador de un niño y escríbelos sin una sola palabra técnica.', boton: 'Ver amoxicilina', ruta: '/vademecum/amoxicilina' },
    { titulo: 'Manos a la obra: tu video de enseñar de vuelta', texto: 'Graba tres minutos con un frasco vacío y una jeringa. Deben verse las tres ideas, la demostración y el momento en que la otra persona lo cuenta. Prepara también la nota de entrega en PDF. Las dos piezas van en la actividad de la unidad.', boton: 'Practicar con un caso', ruta: '/casos-clinicos/asma' },
  ],
  ejemploResuelto: {
    titulo: 'La misma mamá, otro minuto y medio',
    enunciado: 'Yurani vuelve al otro día por una jeringa. El auxiliar aprovecha y empieza de nuevo, ahora con los siete pasos.',
    pasos: [
      { titulo: 'Escoge tres ideas', accion: '«Muévalo bien. Llene hasta esta raya. Déselo tres veces al día por siete días».', porque: 'Pocas ideas se recuerdan mejor que una lista completa [3].' },
      { titulo: 'Marca la jeringa', accion: 'Pone una raya con esfero en los cinco mililitros y deja la cuchara fuera de la conversación.', porque: 'Las cucharas de la casa no miden lo mismo [5].' },
      { titulo: 'Le pasa el frasco', accion: '«Quiero saber si se lo expliqué bien. ¿Me muestra cómo lo hará esta noche?». Yurani llena la jeringa, pero no agita.', porque: 'El error aparece en el mostrador y no en la cocina.' },
      { titulo: 'Aclara de otra manera', accion: 'Pone el frasco a contraluz: «¿Ve lo blanco en el fondo? Ahí está el remedio. Si no lo mueve, Thiago toma pura agua». Ella lo repite bien.', porque: 'Cambió el camino en vez de repetir la frase [2].' },
    ],
    conclusion: 'El auxiliar tardó noventa segundos. La cuchara de cinco nunca existió: lo que faltaba era una raya en la jeringa y una pregunta distinta.',
  },
  practica: {
    titulo: 'El inhalador de don Anselmo',
    objetivo: [1, 2, 3, 4],
    enunciado: 'Don Anselmo recibe por primera vez un inhalador. Dice: «Se me quedaron las gafas, eso lo leo en la casa». La fórmula indica dos inhalaciones cada doce horas. La química farmacéutica está en el local.',
    preguntas: ['¿Qué te puede estar diciendo con lo de las gafas?', '¿Qué tres ideas le das?', '¿Cómo compruebas sin incomodarlo?'],
    pistas: ['Vuelve a las frases educadas que esconden una dificultad.', 'Piensa en cuánto, cuándo y cómo se maneja el aparato.', 'Con un aparato, ver vale más que oír.'],
    solucion: ['Que quizá le cuesta leer o entender el papel. No se lo preguntes: explícale todo de viva voz y con el aparato en la mano.', 'Dos inhalaciones, en la mañana y en la noche, y el movimiento correcto, que demuestra la química farmacéutica.', '«Quiero saber si se lo mostramos bien. ¿Lo hace usted una vez?». Si algo falla, se demuestra de nuevo y se repite.'],
  },
  caso: {
    titulo: 'Repitió perfecto',
    objetivo: [3],
    contexto: 'Le explicas a un cuidador cómo dar unas gotas. Él te devuelve la frase igual, palabra por palabra, mientras mira el celular.',
    pregunta: '¿Qué haces ahora?',
    opciones: [
      { texto: 'Le pides que te lo muestre con el gotero.', correcta: true, retro: 'Correcto. Repetir de memoria no prueba que sepa hacerlo. Mostrarlo sí.' },
      { texto: 'Lo das por entendido, porque lo dijo exacto.', correcta: false, retro: 'Repetir una frase es memoria de diez segundos.' },
      { texto: 'Vuelves a explicar todo desde el principio.', correcta: false, retro: 'Todavía no sabes qué falta. Primero pide que lo haga.' },
    ],
  },
  errores: [
    { error: 'Preguntar «¿entendió?» y seguir.', correccion: 'Pide que te lo cuente o te lo muestre. El sí con la cabeza no comprueba nada.' },
    { error: 'Usar cucharadas como medida.', correccion: 'Señala la línea de la jeringa o del medidor de la caja [5].' },
    { error: 'Repetir la misma frase más despacio.', correccion: 'Cambia el camino: dibujo, demostración o ejemplo con el horario de la persona [2].' },
    { error: 'Reservar el lenguaje sencillo para quien «parece» necesitarlo.', correccion: 'Mucha gente oculta la dificultad. Habla claro con todos [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cómo dirías «uso tópico» en palabras sencillas?', respuesta: '«Se unta en la piel, no se toma».' },
    { objetivo: 2, pregunta: '¿Cuáles son las tres ideas mínimas de un tratamiento?', respuesta: 'Cuánto, cuándo y hasta cuándo.' },
    { objetivo: 3, pregunta: '¿Qué haces si la persona lo cuenta mal?', respuesta: 'Aclaro de otra manera y vuelvo a pedir que lo cuente.' },
    { objetivo: 3, pregunta: '¿Por qué se dice «quiero saber si lo expliqué bien»?', respuesta: 'Porque pone la responsabilidad en quien explica y evita la vergüenza.' },
    { objetivo: 4, pregunta: '¿Para qué sirve el vaso que viene con algunos polvos?', respuesta: 'Para medir el agua de la mezcla. La dosis se mide con la jeringa.' },
  ],
  resumen: [
    'Entre el 40 y el 80 por ciento de lo que explicas puede olvidarse de inmediato [3].',
    'Da tres ideas, con palabras comunes y un verbo en cada frase.',
    'Marca la jeringa: las cucharas de casa no miden lo mismo [5].',
    'Pide que te lo cuenten, aclara de otra forma y comprueba otra vez [2].',
  ],
  referencias: [NEVES, TALEVSKI, KESSELS, ILARDO, JAYASINGHE, MOURAD, RES1403, OMAHONY],
  keywords: ['lenguaje sencillo', 'teach-back', 'enseñar de vuelta', 'alfabetización en salud', 'comunicación con el paciente', 'dosis de jarabe'],
};
