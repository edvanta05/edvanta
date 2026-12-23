/**
 * El caso de Abigaíl y los del ejemplo y la práctica son ficticios.
 *
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o partes clave: Vouri 2019 (cascada con diurético), Triveni 2009
 *     (encías, imágenes), Kanbay 2026 (guías).
 *   Solo el resumen: Elliott 2011, Meredith 1992, Makani 2011 (los dos),
 *     Savage 2020, ALLHAT 2002, Wang 2026.
 *
 * NO se pudieron abrir la ficha técnica del amlodipino ni la guía ESC 2024. La dosis
 * de 5 a 10 mg sale de la monografía del vademécum del sitio, que resume la ficha.
 *
 * Diferencias entre fuentes: Makani encontró edema en 10,7 de cada 100 con
 * calcioantagonistas en ensayos y en 24 después de seis meses; la cifra depende de
 * cuánto se espere. La ventaja de sumar un IECA sobre un ARA-II para el edema viene
 * de una comparación indirecta: no se afirma en la clase.
 *
 * Cálculos propios: semividas de 48 horas, 2, 4, 6, 8 y 10 días dejan 50, 25, 12,5,
 * 6,25 y 3,1 %. Edema: 16,1 × 0,62 = 9,98; 16,1 − 5,7 = 10,4.
 */
import { ALLHAT, EDEMA, EDEMASRA, ELLIOTT, KANBAY, MEREDITH, SAVAGE, TRIVENI, VOURI, WANG } from './fuentes.mjs';

export default {
  titulo: 'Calcioantagonistas dihidropiridínicos y no dihidropiridínicos: amlodipino',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida a la clase del amlodipino, en el Curso de Farmacoterapia de la Hipertensión Arterial. Es una tableta pequeña que tiene fama de noble. Y lo es, con una maña: hincha los pies. Hoy vas a entender por qué, a separar dos familias que se llaman casi igual y a frenar una cadena de fórmulas que nadie planeó.' },
  objetivo: 'El objetivo de esta clase es que distingas los dos tipos de calcioantagonistas, uses bien el amlodipino y reconozcas la hinchazón que produce antes de que alguien la trate con otra pastilla.',
  gancho: {
    titulo: 'Las chanclas de la peluquera',
    texto: 'En La Dorada, a las cinco de la tarde, Abigaíl ya no cabe en sus sandalias. Es peluquera y pasa el día de pie. Hace dos meses le subieron el amlodipino de 5 a 10 miligramos. Hace un mes se le empezaron a hinchar los tobillos. En una consulta de afán le agregaron furosemida. Ahora orina cada rato, dejó a una clienta con el tinte puesto y ayer casi se cae al agacharse. Los pies siguen igual. «Vengo por otra caja del diurético», te dice, «porque este no me está sirviendo».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/presion-arterial-en-casa.webp', ancho: 1440, alto: 811,
      alt: 'Una pareja mayor se toma la presión en su casa; ella anota el resultado en una libreta.',
      pie: 'Al anotar la presión, vale la pena agregar una línea: «pies hinchados, sí o no». Esa nota sencilla muestra si la hinchazón llegó después de un cambio de dosis.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/encia-crecida-por-amlodipino.webp', ancho: 743, alto: 520,
      credito: { fuente: 'Triveni MG, Rudrakshi C, Mehta DS. J Indian Soc Periodontol. 2009;13(3):160–3, figura 1', url: 'https://doi.org/10.4103/0972-124X.60231', licencia: 'CC BY 2.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Encía abultada que crece entre los dientes de adelante y tapa parte de ellos.',
      pie: 'Encía de una mujer de cincuenta años que tomaba amlodipino, 5 miligramos al día. Mira cómo el tejido crece entre los dientes y los va cubriendo. Creció en tres meses. También había mala higiene, que empeora el cuadro. Es raro, y suele tratarse como un problema solo de la boca [5].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/encia-tres-meses-despues-del-cambio.webp', ancho: 744, alto: 521,
      credito: { fuente: 'Triveni MG, Rudrakshi C, Mehta DS. J Indian Soc Periodontol. 2009;13(3):160–3, figura 3', url: 'https://doi.org/10.4103/0972-124X.60231', licencia: 'CC BY 2.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'La misma boca tres meses después: la encía bajó y los dientes se ven casi completos.',
      pie: 'La misma persona, tres meses después. Su médico cambió el medicamento y le hicieron limpieza y enseñanza de cepillado. La encía cedió bastante; lo que quedó se retiró con una cirugía pequeña. Con las dos cosas a la vez no se puede saber cuánto aportó cada una [5].',
    },
  ],
  activacion: [
    { pregunta: 'Si abres del todo la llave que llena un lavaplatos y no tocas el desagüe, ¿qué pasa?', respuesta: 'El agua sube y termina en el piso. En los tobillos pasa lo mismo con el amlodipino: entra más sangre a los vasos pequeños y la salida sigue igual de estrecha.' },
    { pregunta: '¿Una hinchazón de pies siempre significa que sobra líquido en el cuerpo?', respuesta: 'No. A veces el líquido está en el lugar equivocado, no en exceso. Por eso un diurético puede sacar agua sin deshinchar los pies.' },
  ],
  objetivos: [
    'Distinguir un calcioantagonista dihidropiridínico de uno no dihidropiridínico por lo que hacen en el vaso y en el corazón.',
    'Explicar la dosis del amlodipino y por qué sus cambios tardan días en notarse.',
    'Reconocer la hinchazón por amlodipino y diferenciarla de otras que son urgentes.',
    'Detectar la cascada de amlodipino con diurético y proponer una salida al médico.',
  ],
  conceptos: [
    { icono: 'DoorOpen', termino: 'Canal de calcio tipo L', definicion: 'Puerta por la que entra calcio al músculo. Sin calcio, el músculo no se aprieta. Estos medicamentos la entornan.' },
    { icono: 'Waves', termino: 'Dihidropiridínicos', definicion: 'Los que terminan en «dipino». Actúan sobre todo en las arterias [1].' },
    { icono: 'Activity', termino: 'No dihidropiridínicos', definicion: 'Verapamilo y diltiazem. También frenan el pulso y la fuerza del corazón [1].' },
    { icono: 'Clock', termino: 'Semivida', definicion: 'Tiempo en que la cantidad en la sangre baja a la mitad. La del amlodipino es de 40 a 50 horas [2].' },
    { icono: 'Workflow', termino: 'Cascada de prescripción', definicion: 'Cuando el efecto de un medicamento se confunde con otra enfermedad y se trata con uno nuevo [3].' },
  ],
  mapa: {
    centro: 'Calcioantagonistas',
    ramas: [
      { titulo: 'Los «dipino»', icono: 'Waves', nodos: ['Relajan arterias', 'Amlodipino'] },
      { titulo: 'Los otros dos', icono: 'Activity', nodos: ['Verapamilo', 'Diltiazem', 'Frenan el pulso'] },
      { titulo: 'Amlodipino', icono: 'Pill', nodos: ['5 a 10 mg al día', 'Dura días'] },
      { titulo: 'Molestias', icono: 'AlertTriangle', nodos: ['Tobillos', 'Calor en la cara', 'Encías'] },
      { titulo: 'La salida', icono: 'Route', nodos: ['Bajar la dosis', 'Sumar IECA o ARA-II', 'No diurético'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una puerta para el calcio',
      parrafos: [
        'Aprieta el puño. Para que ese músculo se cierre, tuvo que entrar calcio a sus células. En la pared de las arterias también hay músculo, y también se aprieta con calcio. La puerta por donde entra se llama canal tipo L.',
        'Los calcioantagonistas dejan esa puerta entrecerrada. Entra menos calcio, el músculo se suelta y la arteria se ensancha. **Más espacio, menos presión** [1].',
        'Es un camino distinto al del enalapril y el losartán. No depende de la renina ni de la angiotensina. Funciona en personas jóvenes y mayores, y aunque se coma con sal [1]. Por eso combina tan bien con ellos: cada uno mueve una llave diferente.',
        'Hay una pregunta natural. Si el corazón también es músculo, ¿por qué no se afloja? Buena pregunta. La respuesta divide la familia en dos.',
      ],
    },
    {
      titulo: 'Los «dipino» y los otros dos',
      parrafos: [
        'La primera rama son los **dihidropiridínicos**. Un nombre larguísimo que puedes olvidar si recuerdas el final: amlodipino, nifedipino, lercanidipino. Los «dipino». Prefieren las arterias y casi no tocan el ritmo del corazón.',
        'La segunda rama son solo dos: **verapamilo y diltiazem**. También ensanchan arterias, pero además hacen más lento el pulso y le quitan fuerza al latido [1]. Eso sirve en algunas arritmias. En otras personas es un peligro.',
        'La situación que debes tener grabada es esta. Alguien toma metoprolol, que ya frena el corazón. Le formulan verapamilo. **Dos frenos sobre el mismo pedal.** El pulso puede bajar demasiado. Si ves esa pareja, preguntas el pulso, preguntas por desmayos y llamas antes de entregar.',
        'El verapamilo tiene además una molestia muy suya: el estreñimiento. Y los dos chocan con otros medicamentos, como la digoxina y la ciclosporina [1].',
        'Cuando las guías hablan de calcioantagonistas de primera línea en hipertensión, piensan en los «dipino» de acción larga [4]. El más conocido es el amlodipino. Tienen otra ventaja que vale la pena recordar: en el embarazo, donde un IECA o un ARA-II pueden hacer daño, los «dipino» están entre los preferidos. El que más se nombra es el nifedipino de liberación prolongada [4].',
      ],
    },
    {
      titulo: 'Un medicamento sin afán',
      parrafos: [
        'Según la monografía del vademécum, que resume la ficha técnica, la dosis usual del amlodipino es de **5 miligramos una vez al día y la máxima, de 10**. En personas mayores o con el hígado enfermo se empieza bajo y se sube despacio.',
        'Lo que lo hace especial es la calma. Llega a su punto más alto entre las seis y las ocho horas. Y tarda entre 40 y 50 horas en bajar a la mitad [2]. Eso tiene tres consecuencias que puedes contarle a cualquiera.',
        'Una: si se olvida una toma, no hay carreras. Todavía queda bastante en la sangre. Se toma cuando se acuerde y no se duplica al otro día. Dos: un cambio de dosis se juzga después de una semana larga, no al día siguiente. Tres: si se suspende, los efectos también se van despacio.',
        'Las molestias comunes vienen del mismo ensanchamiento. Dolor de cabeza, calor en la cara, palpitaciones y tobillos hinchados, sobre todo con dosis altas [1]. Hay una rara que casi nadie relaciona: **la encía crece**. Si alguien te cuenta que la encía le está tapando los dientes, mira su lista antes de recomendar un enjuague [5].',
        '¿Y eso importa tanto, si no es grave? Importa, porque la gente deja lo que le molesta y no siempre lo cuenta. Un análisis de 2026 reunió más de setecientos ensayos de medicamentos para la presión. Con los calcioantagonistas hubo más abandonos por molestias que con placebo. Cuando se combinaron con un ARA-II, hubo menos [6]. Guarda ese dato, porque nos va a servir en un momento.',
      ],
    },
    {
      titulo: 'El desagüe que nadie abrió',
      parrafos: [
        'Volvamos a los pies de Abigaíl. Imagina el lavacabezas de su peluquería. Abres más la llave y dejas igual el desagüe. El agua se acumula, rebosa y moja el piso.',
        'El amlodipino abre la entrada: ensancha las arterias más pequeñas. La salida, que son las venas, no se abre igual. La presión sube dentro de los capilares, y un poco de líquido **se escapa hacia el tejido** [7]. La gravedad hace el resto. Por eso son los tobillos, por eso los dos y por eso es peor en la tarde.',
        '¿Es frecuente? Mucho. En los ensayos, el tiempo lo fue sumando, y a los seis meses le había pasado a casi una de cada cuatro personas que tomaban un calcioantagonista. La dosis pesa. Con dosis altas se hincharon dieciséis de cada cien; con dosis bajas, cerca de seis [7].',
        'Ahora viene el error. Los pies hinchados parecen «retención de líquidos», y a la retención se le da diurético. Pero aquí no sobra líquido: está mal repartido. El diurético vacía los vasos, da ganas de orinar, marea, y **el tobillo sigue igual**. Un medicamento nuevo para tapar el efecto de otro. Eso es una cascada.',
        'No es una rareza de La Dorada. En Canadá, personas mayores que empezaban un calcioantagonista recibieron un diurético potente el doble de veces que quienes empezaban un IECA o un ARA-II [3]. En Estados Unidos, con más de un millón de personas, se vio lo mismo, y más con las dosis altas [8].',
      ],
    },
    {
      titulo: 'Abrir el desagüe',
      parrafos: [
        'Antes de culpar al amlodipino, descarta lo grave. ¿Se hinchó una sola pierna, con dolor y calor? Puede ser un coágulo. ¿Le falta el aire al acostarse, subió de peso en pocos días? Puede ser el corazón. **Las dos van a urgencias.** También se preguntan por el riñón, el hígado y el embarazo.',
        'Con Abigaíl nada de eso aparece. Son los dos pies, sin dolor, desde un mes después de subir la dosis. ¿Qué opciones le puedes proponer a su médico?',
        'La primera es bajar a 5 miligramos. Se gana mucho, porque la hinchazón depende de la dosis. La segunda es sumar un IECA o un ARA-II. Suena raro agregar otra pastilla, y sin embargo funciona. Estos medicamentos también ensanchan las venas pequeñas. Abren el desagüe. En los ensayos, la combinación redujo la hinchazón **en más de una tercera parte** [9]. Y baja la presión por otro camino.',
        'La tercera es cambiar de familia, si nada de eso alcanza. Lo que no ayuda es subir la furosemida. Tampoco se suspende el amlodipino de un día para otro y sin plan: es un buen medicamento. En un ensayo enorme protegió del infarto igual que un diurético, aunque con más insuficiencia cardíaca [10].',
        'Le escribiste al médico cuatro líneas: qué cambió, cuándo empezó, qué se agregó y qué propones. Dejó el amlodipino en 5, sumó un ARA-II en dosis baja y retiró la furosemida. Le avisaste a Abigaíl que los pies tardarían una o dos semanas, porque este medicamento no tiene afán. A la tercera semana entró con las sandalias que no se ponía desde agosto. «Vengo por la mitad de lo que venía antes», dijo. Y de paso te cortó el pelo, que ya hacía falta.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Dos ramas, dos comportamientos',
      alt: 'Los dihidropiridínicos actúan en las arterias y pueden hinchar los tobillos; verapamilo y diltiazem también frenan el corazón.',
      columnas: ['Punto', 'Los «dipino»', 'Verapamilo y diltiazem'],
      filas: [
        ['Dónde actúan más', 'Arterias', 'Arterias y corazón'],
        ['Pulso', 'Igual o algo rápido', 'Más lento'],
        ['Tobillos hinchados', '12 de cada 100', '3 de cada 100'],
        ['Molestia típica', 'Tobillos, calor en la cara', 'Estreñimiento, con verapamilo'],
        ['Con metoprolol', 'Se pueden combinar', 'Riesgo de pulso muy lento'],
      ],
      nota: 'Las cifras de hinchazón son de ensayos de distinta duración.',
      fuente: 'referencias 1 y 7.',
    },
    {
      tipo: 'esquema', despuesDe: 4,
      titulo: 'Por qué se hinchan los pies',
      alt: 'La arteria pequeña se ensancha, la vena no, sube la presión en el capilar y el líquido sale al tejido del tobillo.',
      origen: 'El amlodipino relaja las arterias pequeñas',
      nodos: [
        { dibujo: 'vaso', titulo: 'Entrada', efecto: 'Muy abierta', texto: 'Llega más sangre a los vasos más finos.', tono: 'normal' },
        { dibujo: 'vaso', titulo: 'Salida', efecto: 'Casi igual', texto: 'La vena pequeña no se abre al mismo ritmo.', tono: 'alerta' },
        { dibujo: 'celula', titulo: 'Tejido del tobillo', efecto: 'Se llena de líquido', texto: 'La gravedad lo empeora en la tarde.', tono: 'alto' },
      ],
      resultado: 'El líquido está mal repartido. Un IECA o un ARA-II abre la salida; un diurético, no.',
      fuente: 'referencias 7 y 9.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'La dosis pesa',
      alt: 'Se hincharon dieciséis de cada cien personas con dosis altas, seis con dosis bajas y tres con el grupo de comparación.',
      eje: 'Personas con hinchazón, de cada 100',
      barras: [
        { etiqueta: 'Sin calcioantagonista', valor: 3.2, rotulo: '3,2', tono: 'normal' },
        { etiqueta: 'Con dosis baja', valor: 5.7, rotulo: '5,7', tono: 'alerta' },
        { etiqueta: 'Con dosis alta', valor: 16.1, rotulo: '16,1', tono: 'alto' },
      ],
      nota: 'Dosis alta es más de la mitad de la máxima. Son 106 estudios y casi 100.000 personas.',
      fuente: 'Makani H, et al. J Hypertens. 2011;29(7):1270-80.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Esta hinchazón no espera',
      texto: 'Una sola pierna hinchada, caliente o con dolor. Hinchazón con ahogo, dolor en el pecho o aumento rápido de peso. Cara, labios o lengua hinchados. Ninguna es la hinchazón típica del amlodipino: van a urgencias hoy.',
      dato: 'Una sola pierna',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Llega una fórmula de verapamilo para alguien que ya toma metoprolol. ¿Qué haces primero?',
      opciones: [
        { texto: 'La entregas, porque los dos bajan la presión por caminos distintos.', correcta: false, retro: 'Se cruzan en el corazón: los dos hacen más lento el pulso. Esa pareja se confirma antes de entregarla.' },
        { texto: 'La entregas y le pides que separe las dos tomas doce horas.', correcta: false, retro: 'Los dos siguen actuando a lo largo del día. Separar las horas no quita el riesgo.' },
        { texto: 'Le tomas el pulso, preguntas por desmayos y llamas al médico.', correcta: true, retro: 'Correcto. A veces es una decisión consciente con vigilancia. Tu llamada confirma que lo sea.' },
      ],
    },
    {
      despuesDe: 4, objetivo: [3,4],
      pregunta: 'Un hombre con amlodipino 10 mg tiene los dos tobillos hinchados en la tarde, sin dolor ni ahogo. Le ofrecieron furosemida. ¿Qué piensas?',
      opciones: [
        { texto: 'Que va a sacar agua sin resolver la causa, y conviene revisar la dosis.', correcta: true, retro: 'Exacto. No sobra líquido, está mal repartido. Bajar la dosis o sumar un bloqueador de la angiotensina ataca el problema.' },
        { texto: 'Que es lo indicado, porque toda hinchazón se debe a exceso de líquido.', correcta: false, retro: 'Es la idea que inicia la cascada. Aquí el diurético puede marearlo y dejarle los pies igual.' },
        { texto: 'Que debe dejar el amlodipino hoy mismo y para siempre, por alergia.', correcta: false, retro: 'No es una alergia. Es un efecto que depende de la dosis y tiene varias salidas.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Confirma dosis e interacciones', texto: 'La monografía del amlodipino te muestra la dosis según la edad y el hígado, y con qué choca.', boton: 'Consultar amlodipino', ruta: '/vademecum/amlodipino' },
    { titulo: 'Usa lo aprendido en un caso de angina', texto: 'Aquí la rama del calcioantagonista sí cambia la decisión. Mira si escoges la correcta.', boton: 'Resolver el caso', ruta: '/casos-clinicos/angina-estable' },
  ],
  ejemploResuelto: {
    titulo: '¿Cuántos tobillos se salvan?',
    enunciado: 'En tu programa hay cien personas con amlodipino 10 mg. Quieres llevarle al médico dos ideas para la hinchazón: bajar la dosis o sumar un ARA-II. ¿Qué se puede esperar de cada una?',
    pasos: [
      { titulo: 'Punto de partida', accion: 'Con dosis alta se hinchan 16,1 de cada 100.', porque: 'Diez miligramos es la dosis máxima, así que entra en el grupo de dosis alta [7].' },
      { titulo: 'Si se baja la dosis', accion: 'Con dosis baja son 5,7. La diferencia es de 10,4 personas.', porque: 'Cinco miligramos es la mitad de la máxima, y ahí la hinchazón cae a la tercera parte.' },
      { titulo: 'Si se suma un bloqueador', accion: '16,1 por 0,62 da casi 10. Se evitan unas 6.', porque: 'La combinación deja el riesgo en 62 de cada 100 partes del original [9].' },
      { titulo: 'Mira el otro lado', accion: 'Bajar la dosis puede soltar la presión. Sumar otra familia la baja más.', porque: 'Deshinchar los pies y perder el control no es una mejoría.' },
      { titulo: 'Arma la propuesta', accion: 'Si la presión está cómoda, bajar. Si está justa, bajar y sumar un ARA-II en dosis baja.', porque: 'Son las dos salidas juntas, y cada una cubre la debilidad de la otra.' },
    ],
    conclusion: 'Bajar la dosis deshincha más; sumar un bloqueador protege la presión. Las cifras vienen de estudios distintos, así que orientan y no predicen.',
  },
  practica: {
    titulo: '¿Cuándo se van los efectos?',
    objetivo: 2,
    enunciado: 'A un hombre le suspendieron el amlodipino el lunes en la mañana porque se le hinchaban los pies. El miércoles vuelve molesto: «Ya llevo dos días sin eso y sigo igual». Toma la semivida como 48 horas.',
    preguntas: ['¿Cuánto medicamento le queda el miércoles?', '¿Y el lunes de la otra semana?', '¿Qué le explicas y qué vigilas?'],
    pistas: ['Cada 48 horas queda la mitad de lo que había.', 'Cuenta de dos en dos días: miércoles, viernes, domingo.', 'Mientras el medicamento sale, la presión también puede cambiar.'],
    solucion: [
      'El miércoles queda la mitad. Es normal que todavía tenga los pies hinchados.',
      'El viernes queda la cuarta parte; el domingo, 12,5 por ciento. El lunes queda menos del 10 por ciento.',
      'Le explicas que faltan varios días, y que la hinchazón puede tardar un poco más que el medicamento en irse.',
      'Le pides medir la presión en casa esa semana. Al salir el amlodipino puede subir, y el médico debe tener el reemplazo definido.',
    ],
  },
  caso: {
    titulo: 'La tercera pastilla',
    objetivo: [3,4],
    contexto: 'Una mujer de setenta y siete años toma amlodipino 10 mg y furosemida, que le agregaron por los pies. La semana pasada le formularon potasio, porque le salió bajo. Hoy trae una fórmula de tolterodina, porque «no aguanta las ganas de orinar». Su presión es de 118 sobre 66 y sigue con los tobillos hinchados.',
    pregunta: '¿Cuál es la mejor jugada?',
    opciones: [
      { texto: 'Entregar la tolterodina y recordarle que tome bastante agua durante todo el día.', correcta: false, retro: 'Sería la cuarta pastilla para un problema que empezó con la primera. La tolterodina suma boca seca y confusión a su edad.' },
      { texto: 'Mostrarle al médico la cadena completa y proponer empezar por el amlodipino.', correcta: true, retro: 'Correcto. Amlodipino, tobillos, furosemida, potasio, urgencia de orinar. Se desarma desde el comienzo, y la presión de 118 da margen para bajar la dosis.' },
      { texto: 'Suspender tú la furosemida y el potasio, y pedirle que vuelva en un mes.', correcta: false, retro: 'La idea va por buen camino, pero no te toca suspender. Además falta saber si la furosemida tiene otra indicación, como el corazón.' },
      { texto: 'Cambiar la furosemida por otro diurético más suave que no le dé tantas ganas.', correcta: false, retro: 'Sigue siendo un diurético para una hinchazón que no lo necesita. La cadena queda intacta.' },
    ],
  },
  errores: [
    { error: 'Dar un diurético para los tobillos que hinchó el amlodipino.', correccion: 'No sobra líquido. Se baja la dosis o se suma un IECA o un ARA-II, según decida el médico.' },
    { error: 'Tratar a todos los calcioantagonistas como si fueran iguales.', correccion: 'Verapamilo y diltiazem frenan el corazón. Los «dipino», casi nada.' },
    { error: 'Culpar al amlodipino de cualquier hinchazón.', correccion: 'Una sola pierna, ahogo o cara hinchada piden urgencias. Primero se descarta lo grave.' },
    { error: 'Juzgar un cambio de dosis al día siguiente.', correccion: 'Con una semivida de 40 a 50 horas, hay que esperar más de una semana [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué verapamilo con metoprolol preocupa y amlodipino con metoprolol no tanto?', respuesta: 'Porque el verapamilo también hace más lento el corazón, igual que el metoprolol. El amlodipino actúa sobre todo en las arterias.' },
    { objetivo: 2, pregunta: 'Alguien olvidó el amlodipino de ayer. ¿Qué le dices?', respuesta: 'Que tome el de hoy a su hora y no duplique. Todavía le queda bastante en la sangre, porque tarda unos dos días en bajar a la mitad.' },
    { objetivo: 3, pregunta: '¿Cómo es la hinchazón típica del amlodipino?', respuesta: 'En los dos tobillos, sin dolor, peor en la tarde, y aparece después de empezar o de subir la dosis. Si es de un solo lado, o hay ahogo, es otra cosa.' },
    { objetivo: 4, pregunta: '¿Por qué un ARA-II ayuda a deshinchar los pies?', respuesta: 'Porque también ensancha las venas pequeñas. La sangre sale mejor, baja la presión en los capilares y se escapa menos líquido.' },
    { objetivo: 4, pregunta: '¿Qué escribes cuando encuentras una cascada?', respuesta: 'Qué medicamento empezó, qué molestia apareció y cuándo, qué se agregó para taparla y qué propones cambiar. Cuatro líneas bastan.' },
  ],
  resumen: [
    'Los «dipino» relajan arterias. Verapamilo y diltiazem, además, frenan el corazón.',
    'El amlodipino se usa de 5 a 10 mg al día, y sus cambios se ven después de una semana.',
    'Los tobillos se hinchan porque entra más sangre de la que sale. La dosis alta lo empeora.',
    'El diurético no lo arregla. Bajar la dosis o sumar un IECA o un ARA-II, sí ayuda.',
    'Una sola pierna, ahogo o cara hinchada van a urgencias.',
  ],
  referencias: [ELLIOTT, MEREDITH, SAVAGE, KANBAY, TRIVENI, WANG, EDEMA, VOURI, EDEMASRA, ALLHAT],
  keywords: ['amlodipino', 'calcioantagonistas', 'dihidropiridínicos', 'verapamilo', 'diltiazem', 'edema por amlodipino', 'cascada de prescripción', 'hiperplasia gingival', 'canal de calcio tipo L', 'atención farmacéutica'],
};
