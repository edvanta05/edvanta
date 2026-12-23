/**
 * El caso de Bohórquez y el grupo de cuarenta personas son ficticios.
 *
 * Fuentes abiertas el 22-dic-2026, desde PubMed y PubMed Central:
 *   texto completo: resumen oficial de GINA 2026 (Reddel 2026), resumen de GOLD
 *     2026 (Cazzola 2026) y Xie 2026.
 * Solo resumen: Nathan 2004, Schatz 2009, Kon 2014, Nwaru 2020, Tinelli 2018,
 *   Tommelein 2014 (PHARMACOP) y Machado-Duque 2022.
 * De Henry 2026 se leyó el caso completo y se usa la figura 2.
 *
 * Diferencias entre fuentes: la revisión de Xie encontró menos urgencias y
 * hospitalizaciones con seguimiento farmacéutico, y ningún cambio en los
 * cuestionarios de EPOC ni de calidad de vida. PHARMACOP coincide. La clase
 * cuenta las dos cosas. El CAT de EPOC se llama ahora CAAT en GOLD 2026; el
 * cambio mínimo de dos puntos se midió con el CAT, en personas con EPOC.
 *
 * Cálculos propios: ACT de Bohórquez 4+4+5+4+4 = 21. Entregas de budesonida: 5
 * de 12 = 42 %. Ocho frascos de salbutamol en doce meses. Grupo de 40 personas:
 * técnica observada 14/40 = 35 %; dos o más crisis, 6/40 = 15 %; tres o más
 * frascos, 18/40 = 45 %; ACT de 20 o más, 9/12 = 75 % de los que lo tenían y
 * 9/40 = 23 % del total. Práctica: 24/60 = 40 %, 45/60 = 75 %, 15/60 = 25 %,
 * 9/60 = 15 %.
 */
import { NATHAN, GOLD, SCHATZ, KON, TINELLI, GINA, NWARU, MACHADO_ASMA, HENRY, PHARMACOP, XIE } from './fuentes.mjs';

export default {
  titulo: 'Seguimiento farmacoterapéutico en asma y EPOC: herramientas e indicadores',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Una nota que dice «paciente estable, se dan recomendaciones» no le sirve a nadie. Ni a la persona, ni al médico, ni a ti dentro de tres meses. Bienvenida, bienvenido a la clase de seguimiento del Curso de Farmacoterapia del Asma y la EPOC. Vas a aprender a escoger pocos datos, a leerlos juntos y a escribir una nota que el siguiente pueda usar.' },
  objetivo: 'El objetivo de esta clase es que sepas hacer el seguimiento de alguien con asma o EPOC con herramientas sencillas, que descubras cuándo un buen puntaje está escondiendo un problema, y que puedas medir con unos pocos indicadores si tu trabajo está sirviendo.',
  gancho: {
    titulo: 'La planilla de la ruta que siempre llega',
    texto: 'Bohórquez despacha buses en Soacha. Anota a qué hora sale cada uno y a qué hora vuelve. Con esa hoja sabe quién se varó sin moverse de la silla. Tiene cuarenta y seis años y asma. Hoy contestó el cuestionario de la farmacia y sacó veintiuno, que es buen puntaje. Ya va a irse cuando ves dos fórmulas de prednisolona en su historia. Una de marzo y otra de agosto. «Ah, eso», dice. «Eso ya pasó».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer y un hombre revisan un computador portátil y toman notas en una mesa, junto a una biblioteca.',
      pie: 'El seguimiento también se hace en equipo. Una nota clara evita que cada uno empiece la historia de cero.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/tapa-de-esfero-dentro-del-bronquio.webp', ancho: 750, alto: 335,
      alt: 'Dos vistas redondas por dentro de un bronquio. En la A se ve tejido rojo e inflamado. En la B, un objeto amarillento con puntas blancas atraviesa el conducto.',
      pie: 'Bronquio de un muchacho de quince años con asma y ocho meses de tos. En A, detrás del tejido rojo, asoma algo. En B se ve mejor: es la tapa de un esfero. Se había atorado con ella a los siete años.',
      credito: { fuente: 'Henry N, Benzon HA, Boyne KL, et al. Cureus. 2026;18(3):e104568, figura 2', url: 'https://doi.org/10.7759/cureus.104568', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A y B.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/tapa-de-esfero-retirada-del-bronquio.webp', ancho: 750, alto: 335,
      alt: 'A la izquierda, una pinza metálica sujeta el objeto dentro del bronquio. A la derecha, una tapa de esfero negra y mordida sobre una gasa blanca.',
      pie: 'La misma tapa, agarrada con una pinza y después sobre una gasa. El muchacho mejoró. Es un caso muy raro. Sirve para recordar que, cuando los datos no cuadran con el asma, hay que volver a preguntar desde el comienzo.',
      credito: { fuente: 'Henry N, Benzon HA, Boyne KL, et al. Cureus. 2026;18(3):e104568, figura 2', url: 'https://doi.org/10.7759/cureus.104568', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles C y D.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Mira el último recibo de la luz de tu casa. ¿Te dice si hubo un corto el mes pasado?',
      respuesta: 'No. Te dice cuánto gastaste, y no lo que pasó. Un cuestionario de asma tiene el mismo límite: responde una pregunta y calla las demás.',
    },
    {
      pregunta: '¿Qué escribirías hoy de una persona con asma para que otro colega siga su caso en tres meses?',
      respuesta: 'Guarda tu respuesta. Al final de la clase compárala con la nota de Bohórquez y mira qué le faltaba.',
    },
  ],
  objetivos: [
    'Aplicar los cuestionarios de asma y EPOC y leer cuándo un cambio importa.',
    'Juntar puntaje, crisis y entregas antes de decir que alguien está bien.',
    'Fijar cuándo volver a ver a una persona, sobre todo después de una crisis.',
    'Calcular indicadores sencillos y no dejarse engañar por ellos.',
  ],
  conceptos: [
    { icono: 'ClipboardCheck', termino: 'ACT', definicion: 'Prueba de control del asma. Son cinco preguntas que contesta la persona sobre sus últimas semanas [1]. Mientras más alto, mejor.' },
    { icono: 'Ruler', termino: 'CAT y CAAT', definicion: 'Cuestionario de cuánto pesa la EPOC en la vida diaria. GOLD 2026 lo nombra CAAT [2]. Mientras más alto, peor.' },
    { icono: 'Target', termino: 'Cambio que importa', definicion: 'La diferencia más pequeña que la persona alcanza a notar. Son tres puntos en el ACT [3] y dos en el CAT [4].' },
    { icono: 'BarChart3', termino: 'Indicador', definicion: 'Una cuenta que se repite igual cada cierto tiempo. Tiene un número de arriba, uno de abajo y una fecha.' },
    { icono: 'FileText', termino: 'Nota de seguimiento', definicion: 'El registro de lo que encontraste, lo que acordaron, quién hace qué y cuándo se vuelve a mirar.' },
  ],
  mapa: {
    centro: 'La planilla completa',
    ramas: [
      { titulo: 'Cómo se siente', icono: 'ClipboardCheck', nodos: ['ACT en asma', 'CAAT en EPOC'] },
      { titulo: 'Qué le ha pasado', icono: 'AlertTriangle', nodos: ['Cursos de prednisolona', 'Urgencias y hospital'] },
      { titulo: 'Qué está usando', icono: 'Package', nodos: ['Entregas de mantenimiento', 'Frascos de salbutamol'] },
      { titulo: 'Cómo lo usa', icono: 'Eye', nodos: ['Técnica vista', 'Adherencia'] },
      { titulo: 'Qué sigue', icono: 'CalendarClock', nodos: ['Acuerdo', 'Responsable', 'Fecha'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un veintiuno que tranquiliza demasiado',
      parrafos: [
        'Le pides que se siente otra vez. Vas a usar su propio idioma. «Si una ruta llega bien toda esta semana, ¿ya sabe que el bus está bueno?». Niega con la cabeza. «Yo miro el mes. Y miro el taller. Hay buses que llegan puntuales y han estado dos veces en el taller».',
        'Eso es exactamente lo que acabas de ver en su historia. El puntaje es bueno, y ha pasado dos veces por el taller.',
        'La prueba que contestó se llama ACT. Sus cinco preguntas miran las últimas semanas [1]. Desde veinte puntos, el asma se considera controlada [5]. Pero GINA lo advierte: son herramientas de corto plazo, y **no existe una validada para mirar más allá de cuatro semanas**. También dice que quien tiene pocos síntomas puede sufrir una crisis grave [6].',
        'Así que el veintiuno es verdad, y no es toda la verdad. Es una sola columna de la planilla. Le dices eso mismo, con esas palabras, y se vuelve a sentar bien en la silla.',
      ],
    },
    {
      titulo: 'Cinco columnas y ninguna más',
      parrafos: [
        'La tentación es medirlo todo. No hace falta. Con cinco columnas se arma casi cualquier seguimiento.',
        '**Cómo se siente.** El ACT en el asma, el CAAT en la EPOC. En la EPOC también se pregunta cuánto se ahoga al caminar. GOLD considera que hay muchos síntomas desde diez puntos en el CAAT, o cuando la persona camina más despacio que otros de su edad [2].',
        '**Qué le ha pasado.** Cursos de prednisolona, urgencias, hospitalizaciones. Con fecha. **Qué está usando.** Cuántos envases de mantenimiento y cuántos de salbutamol retiró. **Cómo lo usa.** La técnica que viste con tus ojos. Y **qué sigue**, con fecha y responsable.',
        'Los frascos de alivio merecen su propia mirada. En Suecia, al seguir a la población con asma, quienes retiraban más salbutamol y parecidos tenían más crisis y morían más [7]. GINA pone la primera alarma en tres frascos al año, y una mucho más grave en once [6]. Nadie tiene que medir nada para saberlo. El dato ya está en la farmacia.',
        'Y pasa aquí. En una base colombiana con más de diez mil personas con asma, los de doce años en adelante recibían más el inhalador de alivio que el corticoide inhalado, que es el que las protege [8].',
      ],
    },
    {
      titulo: '¿Mejoró, o fue el día?',
      parrafos: [
        'Un puntaje que sube un punto no dice nada. Uno que sube cinco, sí. Para no adivinar, alguien midió cuál es el cambio más pequeño que importa.',
        '**En el ACT son tres puntos.** Una diferencia de ese tamaño se acompañó de más crisis en el año siguiente [3]. **En la EPOC son dos puntos** del cuestionario [4]. Y recuerda que van al revés: en el asma se quiere subir, en la EPOC se quiere bajar.',
        'Hay otra forma de medir, con un tubito que registra con cuánta fuerza sale el aire. Se llama flujo pico. Cuesta poco y tiene una trampa: entre dos aparatos distintos, la medida de una misma persona puede variar hasta veinte por ciento. Por eso se usa siempre el mismo, y **se anota el mejor de tres soplos** [6].',
        'La regla es la misma para todo. Una medida suelta es una foto. Dos medidas hechas igual ya son una historia. Por eso conviene repetir la misma prueba, con las mismas preguntas y sin ayudar a contestar.',
      ],
    },
    {
      titulo: 'Cuando las columnas se contradicen',
      parrafos: [
        'Llenas la planilla con ella. Puntaje, veintiuno. Crisis con prednisolona, dos. Budesonida, cinco envases de doce. Salbutamol, ocho frascos.',
        'Bohórquez mira la hoja como mira las suyas. «Aquí hay una ruta que no salió», dice, y pone el dedo en la budesonida. Se la aplica solo cuando se siente apretada, como si fuera de alivio. Y como el salbutamol le quita el ahogo rápido, contesta que está bien. **El alivio le estaba maquillando el puntaje.**',
        'Cuando dos columnas se contradicen, no se promedian. Se pregunta. Casi siempre aparece la adherencia, la técnica o un malentendido. A veces aparece otra enfermedad. Y muy rara vez, algo que nadie imaginaba, como en el muchacho de las fotos. Tenía asma y llevaba ocho meses tosiendo. La respuesta estaba en una visita a urgencias de ocho años antes, cuando se atoró con la tapa de un esfero [9]. Apareció porque alguien preguntó por toda la historia.',
        'No esperes encontrar más tapas. Espera encontrar cosas simples que nadie había puesto una al lado de la otra.',
      ],
    },
    {
      titulo: 'Volver a verse, y escribirlo',
      parrafos: [
        '¿Cuándo la citas? Depende de lo que acaba de pasar. Después de una crisis de asma que necesitó urgencias, GINA pide ver al adulto **entre dos y siete días**, y al niño entre dos y cinco [6]. Después de una hospitalización por EPOC, GOLD propone una visita en el primer mes y otra entre las doce y las dieciséis semanas [2]. Son semanas delicadas, justo cuando la persona se siente mejor y deja de ir. Por eso la cita se consigue antes de que salga, y no se le deja como tarea.',
        'La nota cabe en cinco renglones. Qué encontré. Qué significa. Qué acordamos. Quién lo hace. Cuándo lo miramos otra vez. Sin «se educa al paciente». **Si no dice qué hizo la persona al final, nadie sabe si aprendió.**',
        'La suya va para su médica, hoy, porque lleva dos crisis y está casi sin tratamiento de fondo. No propones un cambio como si fuera tuyo. Le cuentas los datos, en ese orden, y le haces una pregunta: ¿se puede simplificar el esquema con un inhalador que alivie y a la vez trate la inflamación? GINA lo prefiere en adultos porque trae menos crisis graves [6]. La decisión es de ella y de Bohórquez.',
      ],
    },
    {
      titulo: 'La planilla de todos',
      parrafos: [
        'Hasta aquí, una persona. ¿Y si acompañas a cuarenta? Entonces la pregunta cambia. ¿Está sirviendo lo que hago?',
        'Se contesta con indicadores, y conviene tener de dos clases. Unos cuentan **lo que haces**: a cuántos les viste la técnica. Otros cuentan **lo que les pasa**: cuántos tuvieron una crisis. Si solo mides lo primero, puedes estar muy ocupado y no ayudar a nadie. Si solo mides lo segundo, no sabrás por qué cambió.',
        '¿Qué se puede esperar? En Bélgica, ciento setenta farmacias enseñaron técnica y adherencia a personas con EPOC durante tres meses. Hubo nueve hospitalizaciones en ese grupo y treinta y cinco en el otro. En el ahogo y en la calidad de vida no hubo diferencia [10]. Una revisión de dieciocho ensayos encontró lo mismo: menos urgencias, menos hospital, mejor control del asma, y los cuestionarios de EPOC sin moverse [11].',
        'Guárdate esa lección. **Si solo hubieran mirado el cuestionario, habrían creído que no sirvió.**',
        'Bohórquez dobla su hoja y la guarda con las otras. En la casilla de observaciones escribió, con su letra de despachadora: «Budesonida: sale 5:40 a. m. y 8 p. m. No se admiten retrasos». Y debajo, en más pequeño: «Próximo control, el miércoles».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'La planilla de Bohórquez',
      alt: 'Tabla con cinco columnas de seguimiento, el dato encontrado en Bohórquez y lo que significa cada uno.',
      columnas: ['Qué se mira', 'Su dato', 'Qué dice'],
      filas: [
        ['Síntomas, últimas 4 semanas', 'ACT de 21', 'Se siente bien'],
        ['Crisis en 12 meses', '2 cursos de prednisolona', 'Riesgo alto de otra'],
        ['Mantenimiento retirado', '5 envases de 12', 'Lo usa menos de la mitad del tiempo'],
        ['Alivio retirado', '8 frascos en 12 meses', 'Más del doble de la primera alarma'],
        ['Técnica', 'Correcta, vista hoy', 'El problema no está ahí'],
      ],
      nota: 'Un renglón dice que está bien y tres dicen que no. Ninguno sobra.',
      fuente: 'Datos del caso. Los límites vienen de GINA 2026 [6] y de Tinelli et al. [5].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5, titulo: 'Después de una crisis, cuándo mirar otra vez',
      alt: 'Línea de tiempo con las citas después de una crisis: entre 2 y 7 días en el asma, en el primer mes y entre las 12 y las 16 semanas en la EPOC.',
      hitos: [
        { cuando: 'Antes de salir', titulo: 'Asma o EPOC', texto: 'Inhalador de mantenimiento en la mano, técnica vista, plan escrito y cita con fecha.', tono: 'normal' },
        { cuando: '2 a 7 días', titulo: 'Asma, adultos', texto: 'En niños de 6 a 11 años, entre 2 y 5 días. Revisar por qué ocurrió la crisis [6].', tono: 'alerta' },
        { cuando: 'Primer mes', titulo: 'EPOC', texto: 'Técnica, tratamiento nuevo y remisión a rehabilitación pulmonar [2].', tono: 'alerta' },
        { cuando: '12 a 16 semanas', titulo: 'EPOC, segunda visita', texto: 'Volver a medir los síntomas y revisar el tratamiento [2].', tono: 'normal' },
      ],
      fuente: 'GINA 2026 [6] y GOLD 2026 [2].',
    },
    {
      tipo: 'grafico', despuesDe: 6, titulo: 'Lo que cambió con el farmacéutico',
      alt: 'Gráfico de barras: 9 hospitalizaciones en el grupo con seguimiento farmacéutico y 35 en el grupo con atención habitual.',
      eje: 'Hospitalizaciones en tres meses',
      barras: [
        { etiqueta: 'Con seguimiento (371 personas)', valor: 9, rotulo: '9', tono: 'bien' },
        { etiqueta: 'Atención habitual (363 personas)', valor: 35, rotulo: '35', tono: 'alto' },
      ],
      nota: 'Personas con EPOC en 170 farmacias de Bélgica. El ahogo y la calidad de vida no cambiaron. Las hospitalizaciones no eran el resultado principal del estudio, así que conviene confirmarlo.',
      fuente: 'Tommelein et al., 2014 [10].',
    },
    {
      tipo: 'tabla', despuesDe: 6, titulo: 'Cuarenta personas, cuatro indicadores',
      alt: 'Tabla de cuatro indicadores para un grupo ficticio de cuarenta personas con asma, con la cuenta, el resultado y la pregunta que abre cada uno.',
      columnas: ['Indicador', 'La cuenta', 'Resultado', 'Qué preguntar'],
      filas: [
        ['Técnica vista en 6 meses', '14 de 40', '35 %', '¿Qué pasa en la entrega que no alcanza el tiempo?'],
        ['Tres o más frascos de alivio al año', '18 de 40', '45 %', '¿Quiénes son? Empezar por ellos'],
        ['Dos o más crisis al año', '6 de 40', '15 %', '¿Ya los vio el médico?'],
        ['ACT de 20 o más', '9 de 12 que lo contestaron', '75 %', '¿Y los otros 28?'],
      ],
      nota: 'El último parece el mejor y es el más engañoso. Del grupo completo, solo se sabe que 9 de 40 están controlados.',
      fuente: 'Grupo ficticio, con cuentas propias. El límite de tres frascos es de GINA 2026 [6].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'dato', titulo: 'Pregunta siempre por el número de abajo',
      texto: '«Setenta y cinco por ciento controlados» suena muy bien. ¿Setenta y cinco por ciento de quiénes? Los que contestan un cuestionario suelen ser los que volvieron. Los que faltan son, muchas veces, los que están peor.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una persona con asma tiene ACT de 23 y ha retirado seis frascos de salbutamol en el año. ¿Qué anotas?',
      opciones: [
        { texto: 'Controlada, porque el puntaje pasa de veinte puntos', correcta: false, retro: 'El puntaje mira cuatro semanas. Los frascos miran un año, y son el doble de la primera alarma.' },
        { texto: 'Pocos síntomas hoy y una señal de riesgo que hay que aclarar', correcta: true, retro: 'Correcto. La nota lleva las dos cosas y una pregunta pendiente: quién usa esos seis frascos y para qué.' },
        { texto: 'Mal controlada, porque los frascos valen más que el puntaje', correcta: false, retro: 'Todavía no lo sabes. Quizá los reparte entre la casa y el trabajo. Primero se pregunta.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 1,
      pregunta: 'En EPOC, el cuestionario de alguien pasó de 18 a 15 puntos en tres meses. ¿Cómo lo lees?',
      opciones: [
        { texto: 'Empeoró, porque el puntaje bajó tres puntos', correcta: false, retro: 'En la EPOC el cuestionario va al revés que en el asma: menos puntos es mejor.' },
        { texto: 'No cambió, porque hacen falta tres puntos o más', correcta: false, retro: 'Tres puntos es para el ACT. En la EPOC bastan dos, y además aquí hubo tres.' },
        { texto: 'Mejoró, y el cambio es lo bastante grande para notarse', correcta: true, retro: 'Correcto. Faltan las demás columnas para saber si también bajó su riesgo.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'Un hombre de 35 años salió ayer de urgencias por una crisis de asma. ¿Para cuándo procuras que lo vean?',
      opciones: [
        { texto: 'En esta semana, entre dos y siete días', correcta: true, retro: 'Correcto. Se revisa el tratamiento de fondo, la técnica y el plan escrito mientras todavía recuerda el susto.' },
        { texto: 'En tres meses, cuando ya esté recuperado', correcta: false, retro: 'Para entonces quizá ya tuvo otra. El riesgo es más alto justo después.' },
        { texto: 'Cuando se le termine el inhalador que le dieron', correcta: false, retro: 'Eso deja la fecha en manos del azar, y más si lo está usando mal.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Practica con dos columnas que no cuadran',
      texto: 'Entra al caso de asma. Antes de responder, arma la planilla de cinco renglones y marca los que se contradicen.',
      boton: 'Ir al caso de asma', ruta: '/casos-clinicos/asma',
    },
    {
      titulo: 'Pon a prueba lo que sabes de las dos enfermedades',
      texto: 'El examen avanzado mezcla asma y EPOC. Fíjate en los datos que te dan sobre crisis y entregas, además de los síntomas.',
      boton: 'Ir al examen avanzado', ruta: '/examenes/examen-avanzado-de-asma-y-epoc',
    },
  ],
  ejemploResuelto: {
    titulo: 'Una nota que sí se puede usar',
    enunciado: 'Un exminero de 71 años con EPOC salió del hospital hace tres semanas. Usa un inhalador con dos broncodilatadores. Hace dos meses tenía 22 puntos en el CAAT; hoy tiene 21. Retiró todos sus envases. Al mostrarte la técnica, sopla dentro del aparato. Nadie lo ha visto desde que salió.',
    pasos: [
      { titulo: 'Lee el puntaje', accion: 'De 22 a 21: un punto. No hubo un cambio que importe.', porque: 'En la EPOC el cambio mínimo es de dos puntos [4]. Y desde diez puntos ya hay muchos síntomas [2].' },
      { titulo: 'Mira qué le ha pasado', accion: 'Una hospitalización hace tres semanas. Sube al primer lugar de la lista.', porque: 'GOLD pide una visita en el primer mes [2]. Le queda una semana.' },
      { titulo: 'Compara uso y técnica', accion: 'Entregas completas, y sopla adentro. Recibe el envase y pierde parte de la dosis.', porque: 'Las entregas dicen que cumple. Sus manos dicen que el polvo no le llega.' },
      { titulo: 'Actúa', accion: 'Le enseñas, lo repite tres veces bien y le consigues la cita esta semana.', porque: 'Cambiarle el medicamento sin corregir esto sería tapar el problema.' },
      { titulo: 'Escribe', accion: '«Hospitalizado hace 3 semanas, sin control posterior. CAAT 21. Soplaba en el aparato; hoy lo hace bien 3 veces. Cita el jueves. Lo llamo el lunes para repasar».', porque: 'Tiene dato, hallazgo, resultado, responsable y fecha.' },
    ],
    conclusion: 'La nota cabe en tres renglones. Quien la lea el jueves sabrá qué revisar primero.',
  },
  practica: {
    titulo: 'El informe del trimestre', objetivo: [2, 4],
    enunciado: 'Acompañas a sesenta personas con asma. En el trimestre viste la técnica a 24. De las sesenta, 15 retiraron tres o más frascos de salbutamol en el año y 9 tuvieron una crisis grave. Respondieron el ACT 20 personas, y 15 sacaron veinte puntos o más. Tu jefe quiere escribir: «45 de cada 60 pacientes están controlados».',
    preguntas: [
      'Calcula los porcentajes de técnica vista, frascos de más y crisis.',
      '¿Es correcta la frase del jefe?',
      '¿A quiénes llamarías primero el próximo trimestre?',
    ],
    pistas: [
      'Todos los porcentajes necesitan el mismo número abajo: sesenta.',
      'El jefe tomó un 75 % y se lo aplicó a gente que nadie midió.',
      'Busca a quienes aparecen en dos listas a la vez.',
    ],
    solucion: [
      'Técnica vista: 24 de 60, un 40 %. Frascos de más: 15 de 60, un 25 %. Crisis grave: 9 de 60, un 15 %.',
      'No. Son 15 de 20 los que contestaron y están controlados. De los otros 40 no se sabe nada. Lo correcto es: «Contestó un tercio; de ellos, 15 de 20 tienen buen puntaje».',
      'Primero, los nueve con crisis, y dentro de ellos los que también retiran muchos frascos. Después, los demás de los quince. Luego, los que no contestaron.',
      'Una meta posible para el siguiente trimestre: ver la técnica de 36 personas, un 60 %, y tener el ACT de todos los que tuvieron crisis.',
    ],
  },
  caso: {
    titulo: 'La meta que se cumplió', objetivo: 4,
    contexto: 'Una farmacia puso como meta registrar «técnica educada» en el 90 % de las personas con EPOC. Lo logró en dos meses. Las hospitalizaciones siguen igual. Al revisar, ves que la casilla se marca al entregar una hoja con dibujos.',
    pregunta: '¿Qué propones?',
    opciones: [
      { texto: 'Subir la meta al cien por ciento, para que se note en los resultados', correcta: false, retro: 'Se repartirían más hojas. El número sube y las manos siguen igual.' },
      { texto: 'Dejar de medir la técnica, porque quedó claro que no sirve de nada', correcta: false, retro: 'Lo que no sirvió fue la casilla. Enseñar técnica y adherencia sí se acompañó de menos hospitalizaciones en el ensayo belga.' },
      { texto: 'Contar solo a quienes mostraron la técnica bien, y revisarla otra vez', correcta: true, retro: 'Correcto. El indicador debe contar lo que la persona sabe hacer. Al comienzo el número va a bajar, y será más honesto.' },
    ],
  },
  errores: [
    { error: 'Escribir «controlado» con un solo puntaje.', correccion: 'El cuestionario mira cuatro semanas. Se agregan las crisis del año y los frascos retirados [6].' },
    { error: 'Celebrar que el ACT subió un punto.', correccion: 'Un cambio que importa es de tres puntos [3]. Se sigue mirando.' },
    { error: 'Comparar dos medidas de flujo pico hechas con aparatos distintos.', correccion: 'Pueden variar hasta veinte por ciento sin que haya cambiado nada [6]. Siempre el mismo aparato.' },
    { error: 'Reportar un porcentaje sin decir de cuántos.', correccion: 'Se escriben los dos números. «9 de 12» y «9 de 40» cuentan historias distintas.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Desde qué puntaje del ACT se considera controlada el asma?', respuesta: 'Desde veinte puntos. Habla de las últimas semanas, y no del riesgo de una crisis.' },
    { objetivo: 1, pregunta: '¿Qué cambio importa en el ACT y cuál en el cuestionario de EPOC?', respuesta: 'Tres puntos en el ACT y dos en el de EPOC. En el asma se quiere subir; en la EPOC, bajar.' },
    { objetivo: 2, pregunta: '¿Qué cinco cosas lleva la planilla?', respuesta: 'Cómo se siente, qué le ha pasado, qué está usando, cómo lo usa y qué sigue.' },
    { objetivo: 3, pregunta: '¿Cuándo se vuelve a ver a alguien hospitalizado por EPOC?', respuesta: 'En el primer mes, y otra vez entre las doce y las dieciséis semanas.' },
    { objetivo: 4, pregunta: '¿Por qué conviene medir lo que haces y también lo que les pasa?', respuesta: 'Lo primero dice si trabajaste. Lo segundo, si sirvió. Uno sin el otro engaña.' },
    { objetivo: 4, pregunta: 'En el estudio belga, ¿qué cambió y qué no?', respuesta: 'Bajaron las hospitalizaciones y mejoraron la técnica y la adherencia. El ahogo y la calidad de vida siguieron igual.' },
  ],
  resumen: [
    'Un buen puntaje habla de las últimas semanas. El riesgo se mira en las crisis del año y en los frascos de alivio.',
    'Cinco columnas bastan: cómo se siente, qué le pasó, qué usa, cómo lo usa y qué sigue.',
    'El cambio que importa es de tres puntos en el ACT y de dos en el cuestionario de EPOC.',
    'Después de una crisis la cita es pronto: en días para el asma, en el primer mes para la EPOC.',
    'Un indicador necesita dos números y una pregunta: ¿de quiénes?',
  ],
  referencias: [NATHAN, GOLD, SCHATZ, KON, TINELLI, GINA, NWARU, MACHADO_ASMA, HENRY, PHARMACOP, XIE],
  keywords: ['seguimiento farmacoterapéutico', 'ACT asma', 'CAAT EPOC', 'cambio mínimo importante', 'indicadores de atención farmacéutica', 'flujo pico', 'seguimiento después de una crisis', 'uso excesivo de salbutamol'],
};
