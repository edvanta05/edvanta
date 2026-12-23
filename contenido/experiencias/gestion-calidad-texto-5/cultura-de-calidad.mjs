/**
 * Clase 34. Leído completo: ICH Q10, numerales 2.1 a 2.6. En la parte citada: Manual de la
 * Resolución 1403 de 2007 (título I, capítulo I, numeral 3) y Resolución 1160 de 2016,
 * Anexo 1, numerales 1.2 y 10. Solo el resumen: Hove 2026 (síntesis narrativa, no datos
 * nuevos), Patel 2015, Friedli 2018, Kerr 2026, Kwon 2023, Aboneh 2016, Karauda 2026,
 * Finn 2024 y Agbar 2023. Gómez de Quero 2025 y Franzé 2018: lo que explica cada figura.
 *
 * Lo que la evidencia NO permite decir: que una buena cultura cause mejores resultados
 * (Friedli es una correlación) ni que un taller la cambie (Agbar pierde significancia
 * al retirar estudios de baja calidad en una de sus comparaciones; I2 de 91 %).
 *
 * El caso de Riohacha y sus cifras son inventados. Cálculos propios:
 *   encuesta: 14 personas, 11 respuestas = 78,6 %. Una persona pesa 1/11 = 9,1 %.
 *   práctica: reportes 4 → 17; sin daño 3 → 16; con daño 1 → 1; 5 de 17 con respuesta = 29,4 %.
 *   lavado de manos: 36,7 % de 30 = 11; 66,7 % de 30 = 20.
 */
import { Q10, R1403, R1160, HOVE, PATEL, FRIEDLI, KERR, KWON, ABONEH, KARAUDA, FINN, AGBAR, GOMEZ, FRANZE, revista } from './fuentes.mjs';


export default {
  titulo: 'Cultura de calidad: liderazgo, comportamiento y medición',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Llevamos muchas clases hablando de procedimientos, datos y cambios. Falta lo que no cabe en ninguna carpeta: qué hace una persona a las tres de la mañana, sola, cuando nota algo raro. De esa decisión pequeña depende todo lo demás.' },
  objetivo: 'Al terminar, vas a poder reconocer señales de cultura en lo que la gente hace, responder a un reporte de forma que haya un segundo, y medir la cultura sin creerle de más a una encuesta.',
  gancho: {
    titulo: 'Noventa días sin errores',
    texto: 'Hospital de Riohacha, tres y diez de la mañana. En la pared del servicio farmacéutico hay un cartel con letras verdes: «90 días sin errores». Oneida, auxiliar del turno de noche, lo mira mientras acomoda un pedido. Ella conoce dos. El martes, dos ampollas casi iguales estaban en la misma gaveta y alcanzó a separarlas antes de que salieran. El jueves encontró un frasco de polvo con el contenido hundido y lo dejó aparte. No lo anotó. Mañana el gerente trae una torta para celebrar los noventa. Oneida piensa: **«Si digo algo, daño la fiesta»**.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un equipo de farmacia conversa reunido durante una jornada de capacitación.',
      pie: 'En una reunión se nota mucho de una cultura. Basta mirar quién habla, quién calla y qué pasa cuando alguien trae un problema.',
    },
    revista('liofilizados-colapso', 1,
      'Tres frascos de polvo liofilizado: a la izquierda el contenido se hundió por completo, en el centro en parte y a la derecha conserva su forma.',
      'Tres frascos de un producto liofilizado, es decir, secado en frío. A la izquierda, el contenido colapsó del todo; en el centro, en parte; a la derecha conserva la forma. Pasa cuando el producto se calienta de más en la primera etapa del secado [2]. Un frasco así no demuestra por sí solo que el medicamento esté dañado. Sí demuestra que **hay que preguntar**. La diferencia la hace quien decide mostrarlo.',
      'Recorte: panel A.'),
    revista('manos-luz-ultravioleta', 5,
      'Manos bajo luz ultravioleta. En las fotos A hay zonas oscuras que quedaron sin lavar; en las B casi toda la piel brilla.',
      'Manos de estudiantes de enfermería bajo luz ultravioleta. Lo que brilla quedó cubierto; lo oscuro, no. Antes de verse, 11 de 30 lograban limpiar al menos el 70 % de la superficie. Después de verse y repetir, 20 de 30. El segundo lavado tomó apenas 2,6 segundos más [14]. Nadie los regañó: **se vieron**. Es un estudio pequeño y sin grupo de comparación.'),
  ],
  activacion: [
    { pregunta: 'Piensa en la última vez que alguien contó un error en tu trabajo. ¿Cuál fue la primera frase que le dijeron?', respuesta: 'Esa frase enseñó más que cualquier capacitación. Quienes la oyeron ya decidieron si van a contar el próximo.' },
    { pregunta: 'De la clase de Deming, ¿recuerdas qué pasa cuando se ordena a la gente por número de errores?', respuesta: 'Bajan los reportes y los errores siguen igual. El problema suele estar en el proceso y no en la persona de turno.' },
  ],
  objetivos: [
    'Describir la cultura de calidad a partir de conductas que se pueden ver.',
    'Explicar tres razones por las que la gente deja de reportar.',
    'Responder a un reporte de una manera que invite al siguiente.',
    'Medir la cultura combinando encuesta, conducta y datos.',
    'Decir qué tan sólida es la evidencia sobre cultura y resultados.',
  ],
  conceptos: [
    { icono: 'Users', termino: 'Cultura de calidad', definicion: 'La manera en que un grupo se porta con la calidad todos los días, sobre todo cuando es incómodo.' },
    { icono: 'Hand', termino: 'Seguridad para hablar', definicion: 'Confianza en que contar un error o hacer una pregunta no te va a costar burla ni castigo. En los libros la llaman seguridad psicológica.' },
    { icono: 'AlertTriangle', termino: 'Normalizar el desvío', definicion: 'Acostumbrarse a algo que está mal porque hasta ahora no ha pasado nada.' },
    { icono: 'Eye', termino: 'Casi error', definicion: 'Falla que alguien detuvo antes de que llegara al paciente. Enseña lo mismo que un error y sale mucho más barata.' },
    { icono: 'ClipboardList', termino: 'Encuesta de cultura', definicion: 'Preguntas sobre lo que la gente percibe. Mide percepción. No mide lo que hace.' },
  ],
  mapa: {
    centro: 'Cultura de calidad',
    ramas: [
      { titulo: 'Se nota en', icono: 'Eye', nodos: ['Lo que se cuenta', 'Lo que se calla', 'Quién puede parar'] },
      { titulo: 'Se daña con', icono: 'XCircle', nodos: ['Miedo', 'Silencio de vuelta', 'Costumbre'] },
      { titulo: 'La mueve quien dirige', icono: 'UserCheck', nodos: ['Primera reacción', 'Tiempo y personal', 'Respuesta que vuelve'] },
      { titulo: 'Se mide con', icono: 'BarChart3', nodos: ['Encuesta', 'Conducta', 'Datos de reportes'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que el cartel no cuenta',
      parrafos: [
        'El cartel no miente. En noventa días nadie **anotó** un error. Lo que cambia es la pregunta: ¿no hubo, o nadie lo contó?',
        'Oneida ha oído las dos respuestas de siempre. Sobre las ampollas: «No pasó nada, para qué hacer lío». Sobre el frasco: «A veces vienen así». Nadie le prohibió hablar. Nadie tuvo que hacerlo.',
        'Una revisión reciente propone una idea que ayuda a verlo. Los procedimientos son el plano, y la cultura es **la forma en que ese plano se vive** [1]. Dos servicios pueden tener el mismo manual y portarse distinto. En uno, el frasco raro llega a la mesa de la mañana. En el otro, se queda en un rincón.',
        'Por eso la cultura se describe con verbos. «Somos una familia comprometida con la excelencia» no dice nada. «Quien ve algo raro lo deja anotado antes de irse, y al otro día le contestan» dice mucho. Se puede comprobar, incluso a las tres de la mañana.',
      ],
    },
    {
      titulo: 'Tres razones para quedarse callado',
      parrafos: [
        'La primera es el **miedo**. No hace falta un despido. Basta una ceja levantada o un «¿y tú dónde estabas?» delante de los demás.',
        'La segunda es la **inutilidad**. Hace un año Oneida llenó un formato completo sobre una nevera que no cerraba bien. Nunca supo qué pasó con él. La nevera sigue sin cerrar. ¿Para qué llenar otro?',
        'La tercera es la **costumbre**, y es la más traicionera. La primera vez que aparece un frasco hundido, sorprende. La quinta, ya es normal. La misma revisión señala esta normalización, junto con el miedo a hablar y las señales que dan los jefes, como fuerzas que debilitan un sistema bien escrito [1].',
        'Fíjate en que ninguna de las tres se arregla con un cartel. Tampoco con una charla sobre compromiso. A Oneida no le falta compromiso: está a las tres de la mañana preocupada por un frasco.',
        'La norma ayuda más de lo que parece. En los servicios farmacéuticos, los programas de mejoramiento deben incluir mecanismos de **motivación y comunicación efectiva** con el personal [3]. En la industria, las desviaciones se reportan, se investigan y se registran [4]. Un sitio donde nadie reporta tiene un problema de confianza, y además uno de cumplimiento.',
      ],
    },
    {
      titulo: 'Lo que hace quien dirige',
      parrafos: [
        'Oneida habló. Fue a las siete, en la entrega del turno, con la torta ya sobre la mesa. Contó lo de las ampollas y puso el frasco al lado del cuchillo.',
        'Hubo un silencio. Todos miraron a Jairzinho, el jefe del servicio. En esos tres segundos se decidió más que en un año de capacitaciones.',
        '«Gracias», dijo. «Muéstrame la gaveta».',
        'Q10 le pide a la dirección un apoyo a la calidad que sea **fuerte y visible**, recursos suficientes, y un camino para que los problemas suban a tiempo a quien puede resolverlos [5]. La palabra que cuenta es «visible». La gente no lee la política: mira la cara del jefe cuando llega una mala noticia.',
        'Una encuesta de la industria encontró cinco señales que suelen acompañar a los sitios con mejor cultura. Se dice que la calidad es de todos. Hay metas de mejora. La retroalimentación tiene criterios claros. El tema aparece en al menos la mitad de las reuniones generales. Y se mide lo que se previene, además de lo que falla [6].',
        'Hay otro dato de esa encuesta que conviene tener cerca. Los directivos tendían a ver la cultura **mejor** que el resto. La diferencia no fue concluyente [6], pero la pregunta sirve igual: si diriges, ¿a quién le has preguntado que no te deba el puesto?',
      ],
    },
    {
      titulo: 'Medir sin engañarse',
      parrafos: [
        'Jairzinho quiso saber qué tan solos estaban los demás y pasó una encuesta. Contestaron once de catorce personas. Casi todos dijeron que se ayudan entre sí. Solo cuatro dijeron que podían contar un error sin temor. Y apenas dos sabían qué había pasado con lo último que reportaron.',
        'No es raro. Una revisión de once encuestas en farmacias de diez países encontró algo parecido. Lo mejor calificado fue el trabajo en equipo y la consejería al paciente. Lo más débil, la falta de personal, la presión y el ritmo de trabajo [7].',
        '¿Se puede tomar una encuesta de internet y aplicarla? Con cuidado. La más usada en farmacias se diseñó con once temas. Cuando la probaron en Estados Unidos, las respuestas no se agruparon así [8]. En Polonia tampoco [9]. Otra herramienta, para la industria, funcionó bien en cuatro de sus cinco temas. ¿Adivinas cuál falló? **El compromiso de los líderes** [10]. Justo lo que más queríamos medir.',
        'Una encuesta sirve para abrir una conversación. Para saber lo que pasa hacen falta tres miradas: lo que la gente **dice**, lo que la gente **hace** y lo que muestran los **datos**. Si las tres cuentan la misma historia, créela. Si se contradicen, ahí está lo interesante.',
        'Y con grupos pequeños, dos cuidados. En un equipo de once, cada persona pesa nueve puntos: no digas «subimos 9 %», di «una persona más». Y nunca publiques resultados que permitan adivinar quién contestó qué.',
      ],
    },
    {
      titulo: '¿Se puede cambiar una cultura?',
      parrafos: [
        'Sí, aunque no tan fácil como lo venden. Una revisión de 42 estudios en hospitales vio mejores efectos cuando las acciones **duraban más** y la institución las respaldaba. La calidad de los estudios era muy desigual [11].',
        'Otra juntó 16 estudios sobre capacitación. Donde la cultura se midió en porcentaje, subió unos cinco puntos en promedio, con resultados muy distintos entre sí. Donde se midió con un puntaje, la mejora dejó de ser clara al retirar los trabajos más débiles [12]. O sea: un taller solo puede ayudar, y también puede quedarse en un buen almuerzo.',
        '¿Y la buena cultura trae mejores resultados? En la industria, los sitios con mejores comportamientos también tenían sistemas más maduros, y los de mejor desempeño puntuaban más alto en las dos cosas [13]. Van juntos. No sabemos quién empuja a quién: puede que un sitio ordenado haga más fácil portarse bien.',
        'Con esa honestidad por delante, hay un camino que cuesta poco y se puede empezar mañana. Que la gente **vea** el efecto de lo que hace. A los estudiantes que se miraron las manos bajo la luz nadie les dio un discurso.',
      ],
    },
    {
      titulo: 'Un cartel nuevo',
      parrafos: [
        'Las ampollas se separaron ese mismo día, en gavetas de color distinto. El frasco se apartó, se avisó al proveedor y se revisaron los demás del lote. A los ocho días, Jairzinho le contó a Oneida en qué había quedado todo. Tardó dos minutos.',
        'Después quitó el cartel. Puso otro, sin letras verdes: **«Este mes nos contaron 6 cosas. Ya arreglamos 4. Estas 2 van en camino»**.',
        'Al mes siguiente fueron once. El gerente se alarmó. ¿Estaban empeorando? Jairzinho le mostró la otra columna: casi todas las habían detenido antes de llegar al paciente. No había más fallas. Había más gente mirando.',
        'Q10 pide que la comunicación llegue a todos los niveles y que los problemas suban [5]. Ese cartel hace las dos cosas y cuesta una hoja. Lo único que exige es **contestar siempre**. Un tablero de reportes sin respuesta es la nevera de Oneida otra vez, ahora con marco.',
        'La torta, por cierto, se la comieron. Había algo que celebrar.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Cómo se apaga una voz',
      alt: 'Un reporte mal recibido lleva al silencio, el silencio a la costumbre y la costumbre a que la falla llegue al paciente sin que nadie la espere.',
      origen: 'Alguien cuenta algo raro',
      nodos: [
        { icono: 'XCircle', titulo: 'Mala respuesta', efecto: 'Regaño, burla o silencio', texto: 'La persona aprende qué pasa cuando habla.', tono: 'alerta' },
        { icono: 'Users', titulo: 'Los demás miran', efecto: 'Todos toman nota', texto: 'No hace falta que les pase a ellos.', tono: 'alerta' },
        { icono: 'Archive', titulo: 'Menos reportes', efecto: 'El tablero se ve muy bien', texto: 'La dirección cree que las cosas mejoran.', tono: 'alerta' },
        { icono: 'AlertTriangle', titulo: 'Costumbre', efecto: 'Lo raro se vuelve normal', texto: 'Nadie recuerda cómo debía ser.', tono: 'alto' },
      ],
      resultado: 'La falla llega al paciente y todos dicen: «No lo vimos venir».',
      nota: 'Dibujo nuestro, a partir de las ideas de Hove [1]. Muestra un riesgo. No es una secuencia medida en un estudio.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'La primera frase',
      alt: 'Ante el mismo reporte, unas frases cierran la conversación y otras la abren; las que abren agradecen, protegen al paciente y preguntan por el proceso.',
      columnas: ['Cuando alguien dice', 'Cierra la puerta', 'La deja abierta'],
      filas: [
        ['«Casi entrego la ampolla equivocada»', '«Hay que tener más cuidado»', '«Qué bueno que la viste. ¿Qué las hace parecerse tanto?»'],
        ['«Este frasco se ve raro»', '«A veces vienen así»', '«Apártalo. ¿Has visto otros?»'],
        ['«No alcanzamos a revisar todo»', '«Todos estamos cortos de tiempo»', '«¿Qué quedó sin revisar? Empecemos por ahí»'],
        ['«Me equivoqué yo»', '«¿Y tú dónde tenías la cabeza?»', '«Gracias por decirlo. Primero, ¿cómo está el paciente?»'],
      ],
      nota: 'Ejemplos nuestros. Agradecer no significa que todo dé igual: una falta deliberada se trata aparte y con el debido proceso.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Once respuestas en Riohacha',
      alt: 'De once personas, diez dicen que el equipo se ayuda, pero solo cuatro pueden contar un error sin temor y dos supieron qué pasó con su reporte.',
      eje: 'Personas que contestaron «sí», de 11',
      barras: [
        { etiqueta: 'Nos ayudamos entre compañeros', valor: 10, rotulo: '10 de 11', tono: 'bien' },
        { etiqueta: 'Hay tiempo para trabajar con cuidado', valor: 5, rotulo: '5 de 11', tono: 'alerta' },
        { etiqueta: 'Puedo contar un error sin temor', valor: 4, rotulo: '4 de 11', tono: 'alto' },
        { etiqueta: 'Supe qué pasó con lo que reporté', valor: 2, rotulo: '2 de 11', tono: 'alto' },
      ],
      nota: 'Se muestran personas y no porcentajes, porque el grupo es pequeño. La última barra es la más barata de arreglar.',
      fuente: 'datos inventados para la clase.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Tres miradas para no engañarse',
      alt: 'Encuesta, conducta y datos muestran partes distintas de la cultura, y cada una se puede malinterpretar si se usa sola.',
      columnas: ['Mirada', 'Qué puedes usar', 'Cómo engaña si va sola'],
      filas: [
        ['Lo que dicen', 'Encuesta corta y anónima, una o dos veces al año', 'La gente contesta lo que cree que se espera'],
        ['Lo que hacen', 'Mirar una entrega de turno. Ver si alguien para la línea', 'Todos se portan distinto cuando los miran'],
        ['Lo que queda escrito', 'Casi errores reportados, días hasta contestar, repetidos', 'Más reportes puede ser buena noticia o mala'],
      ],
      nota: 'Propuesta nuestra. Entre las normas y guías que usamos en esta clase no encontramos una que obligue a medir la cultura con una encuesta.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'Más reportes no es peor calidad',
      texto: 'Cuando un equipo empieza a confiar, los reportes **suben**. Antes de asustarte, mira la segunda columna: cuántos llegaron al paciente. Si los reportes suben y el daño no, están viendo lo que antes no veían.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un equipo dejó de reportar las goteras del cuarto de almacenamiento. «Siempre ha goteado ahí». ¿Qué está pasando?',
      opciones: [
        { texto: 'Se acostumbraron a algo que está mal.', correcta: true, retro: 'La gotera dejó de ser una señal y pasó a ser parte del paisaje. Hace falta alguien que la mire como la primera vez.' },
        { texto: 'Tienen miedo de que los culpen por la gotera.', correcta: false, retro: 'Podría ser, pero la frase no habla de temor. Habla de costumbre: «siempre».' },
        { texto: 'Les falta capacitación sobre almacenamiento.', correcta: false, retro: 'Seguramente saben que el agua y los medicamentos no se llevan. Lo que perdieron fue la sorpresa.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Alguien te cuenta que despachó una cantidad equivocada hace diez minutos. ¿Qué dices primero?',
      opciones: [
        { texto: '«Llena el formato y después hablamos con calma».', correcta: false, retro: 'El formato puede esperar un rato. Hay una persona afuera con la cantidad equivocada.' },
        { texto: '«Gracias por avisar. Ubiquemos a la persona».', correcta: true, retro: 'Dos cosas en una frase: reconoces que habló y atiendes al paciente. El porqué viene después.' },
        { texto: '«Tranquilo, eso le pasa a todo el mundo».', correcta: false, retro: 'Es amable, pero le quita importancia. Mañana, la misma frase explicará por qué no vale la pena contarlo.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 5,
      pregunta: 'Un proveedor ofrece un taller y promete: «Está demostrado que mejora la cultura y baja los errores». ¿Qué le contestas?',
      opciones: [
        { texto: 'Que sí, porque hay revisiones con resultados positivos.', correcta: false, retro: 'Los hay, pero los efectos son desiguales y muchos estudios son débiles. «Demostrado» es demasiado.' },
        { texto: 'Que no, porque la cultura no se puede cambiar.', correcta: false, retro: 'Tampoco. Hay señales de mejora, sobre todo con acciones largas y apoyo de la institución.' },
        { texto: 'Que puede ayudar, y qué harán después del taller.', correcta: true, retro: 'Esa es la pregunta útil. Lo que se sostiene en el tiempo tiene mejores señales que un evento de un día.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Practica la conversación difícil', texto: 'Recibir una mala noticia, o darla, se entrena. Este curso trabaja frases, tono y escucha en equipos de salud.', boton: 'Ver comunicación asertiva', ruta: '/curso-de-comunicacion-asertiva' },
    { titulo: 'Repasa cómo se cuida al paciente', texto: 'El examen de atención farmacéutica te pone en situaciones donde hablar a tiempo cambia el resultado.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Diez minutos con el jefe',
    enunciado: 'En la bodega del hospital, un auxiliar cuenta que dejó mal cerrada la nevera de vacunas. Estuvo así cuarenta minutos. Lo dice delante de tres compañeros y está pálido. Eres quien dirige. ¿Qué haces en los próximos diez minutos?',
    pasos: [
      { titulo: 'Agradece algo concreto', accion: '«Gracias por decirlo ahora y no a la salida».', porque: 'Los otros tres están aprendiendo de tu respuesta. Es la parte de la escena que van a repetir en el almuerzo.' },
      { titulo: 'Protege primero el producto y al paciente', accion: 'La nevera se cierra, las vacunas quedan apartadas y se saca el registro de temperatura.', porque: 'Todavía no sabes si se dañaron. Apartar no es botar.' },
      { titulo: 'Pregunta por el proceso', accion: '«¿Cómo se da uno cuenta de que quedó abierta?». La respuesta: no hay forma. No suena nada.', porque: 'Preguntaste por la nevera y no por la persona. Así apareció la causa que puedes arreglar.' },
      { titulo: 'Decide y di quién hace qué', accion: 'Pides una alarma de puerta y das una fecha. Mientras llega, el último en usarla revisa el cierre y lo anota.', porque: 'Un acuerdo sin fecha es un deseo.' },
      { titulo: 'Vuelve con la respuesta', accion: 'Dos días después le cuentas a él, y a los otros tres, qué pasó con las vacunas y cuándo llega la alarma.', porque: 'Es el paso que casi siempre falta. Y es el que decide si habrá un próximo reporte.' },
    ],
    conclusion: 'No le dijiste que no importaba. Tampoco lo culpaste. Trataste el hecho con seriedad y a la persona con respeto, que son cosas compatibles.',
  },
  practica: {
    titulo: 'El trimestre que asustó al gerente', objetivo: [1, 4],
    enunciado: 'En enero, el servicio de Riohacha recibió 4 reportes: 3 casi errores y 1 que alcanzó a molestar a un paciente. En marzo recibió 17: 16 casi errores y 1 con molestia. La cantidad de fórmulas fue la misma. De los 17, solo 5 personas recibieron respuesta. El gerente escribe: «Cuadruplicamos los errores. ¿Qué medidas van a tomar?».',
    preguntas: [
      '¿Es cierto que cuadruplicaron los errores?',
      '¿Qué dato te preocupa de verdad?',
      'Escribe la respuesta al gerente en tres frases.',
      '¿Qué observarías en una entrega de turno para saber si la confianza es real?',
    ],
    pistas: [
      'Separa lo que se reportó de lo que ocurrió.',
      'Divide las respuestas entre los reportes de marzo.',
      'Empieza por lo que al gerente le importa: los pacientes.',
      'Piensa en conductas: quién habla primero, qué cara ponen los demás.',
    ],
    solucion: [
      '**No se sabe, y no lo parece.** Se cuadruplicaron los **reportes**: de 4 a 17. Los que llegaron al paciente siguieron en 1. Con números tan pequeños no se puede jurar nada, pero la lectura más razonable es que antes no se contaban.',
      '**Lo preocupante** es que solo respondieron 5 de 17, cerca del 29 %. Si eso sigue así, en junio volverán a ser 4, y el tablero se verá precioso.',
      '**Una respuesta posible.** «Los casos que afectaron a un paciente siguen siendo uno por mes. Lo que subió fueron los avisos de fallas que detuvimos a tiempo, y eso era lo que buscábamos. Nuestra tarea ahora es contestarlos todos en máximo ocho días».',
      '**En la entrega de turno** miraría si alguien cuenta una falla sin que le pregunten, si quien escucha pregunta por el proceso y si se dice en qué quedó lo de ayer.',
      'Si tu respuesta al gerente empezó por «no se preocupe», cámbiala. Tiene derecho a preocuparse. Dale el dato que lo ayude a hacerlo por lo correcto.',
    ],
  },
  caso: {
    titulo: 'El comentario sin nombre', objetivo: [3, 4],
    contexto: 'La encuesta de Riohacha prometía ser anónima. Entre los comentarios hay uno duro: «Aquí se firma la temperatura de la nevera sin mirarla». El gerente lo lee y se indigna. Son catorce personas y cree reconocer la forma de escribir. «Averigua quién fue. Eso es gravísimo y hay que actuar».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Averiguas con discreción quién escribió, sin decirle al resto.', correcta: false, retro: 'Se va a saber. Y la próxima encuesta tendrá catorce respuestas perfectas y ninguna verdad.' },
      { texto: 'Cuidas el anonimato y revisas cómo se toma la temperatura.', correcta: true, retro: 'El gerente acierta en algo: es grave. Por eso se investiga el hecho y no a quien lo contó. Los registros, el equipo y una visita sin avisar dirán lo que falta.' },
      { texto: 'Descartas el comentario, porque sin nombre no hay pruebas.', correcta: false, retro: 'Un aviso sin nombre sigue siendo un aviso. Quien no firma suele tener una razón.' },
      { texto: 'Recuerdas en una circular que falsear registros es una falta.', correcta: false, retro: 'Es cierto, y llega tarde. La circular avisa que alguien habló y no averigua por qué nadie mira la nevera.' },
    ],
  },
  errores: [
    { error: 'Celebrar los días sin errores.', correccion: 'Celebra lo que se contó y se arregló. Contar días premia el silencio.' },
    { error: 'Creer que la cultura es buena porque la dirección la ve buena.', correccion: 'Pregunta abajo y de noche. Los directivos tienden a verla mejor que el resto [6].' },
    { error: 'Aplicar una encuesta ajena sin probarla.', correccion: 'Úsala con cuidado: la de farmacias comunitarias no se comportó como se esperaba en dos países [8,9].' },
    { error: 'Pedir reportes y no contestar.', correccion: 'Pon un plazo de respuesta y cúmplelo. Sin respuesta, el segundo reporte no llega.' },
    { error: 'Decir que la buena cultura causa buenos resultados.', correccion: 'Di que van juntas. Los estudios muestran relación y no permiten asegurar la causa [13].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Convierte «estamos comprometidos con la calidad» en algo que se pueda ver.', respuesta: 'Por ejemplo: quien encuentra un producto raro lo aparta y lo anota antes de irse, y recibe respuesta en máximo ocho días.' },
    { objetivo: 2, pregunta: 'Nombra las tres razones por las que Oneida podía callar.', respuesta: 'Miedo a la reacción, sensación de que no sirve de nada y costumbre.' },
    { objetivo: 3, pregunta: '¿Qué hizo bien Jairzinho en sus primeras palabras?', respuesta: 'Agradeció y pidió ver la gaveta. Miró el proceso y no buscó culpable.' },
    { objetivo: 4, pregunta: '¿Por qué no basta con una encuesta?', respuesta: 'Porque mide percepción. Hay que cruzarla con lo que la gente hace y con lo que muestran los reportes.' },
    { objetivo: 5, pregunta: '¿Qué se puede decir con honestidad sobre los talleres de cultura?', respuesta: 'Que pueden ayudar, que los estudios son desiguales y que parece funcionar mejor lo que dura y tiene respaldo.' },
  ],
  resumen: [
    'La cultura es lo que la gente **hace** cuando es incómodo. Descríbela con verbos.',
    'La gente calla por **miedo, por inutilidad o por costumbre**. Cada una se arregla distinto.',
    'La **primera frase** de quien dirige enseña más que un taller. Agradece, protege y pregunta por el proceso.',
    'Mide con **tres miradas**: lo que dicen, lo que hacen y lo que queda escrito.',
    'La evidencia es honesta pero modesta: cultura y buenos sistemas **van juntos**, sin que sepamos quién causa a quién [13].',
  ],
  referencias: [
    HOVE,
    FRANZE,
    R1403('Manual, título I, capítulo I, numeral 3'),
    R1160('Anexo 1, numerales 1.2 literal j, 1.3 y 10.2'),
    Q10('Numerales 2.1 a 2.6'),
    PATEL,
    KWON,
    ABONEH,
    KARAUDA,
    KERR,
    FINN,
    AGBAR,
    FRIEDLI,
    GOMEZ,
  ],
  keywords: ['cultura de calidad', 'cultura de seguridad del paciente', 'liderazgo en calidad farmacéutica', 'seguridad psicológica', 'reporte de errores', 'encuesta de cultura', 'normalización de la desviación'],
};
