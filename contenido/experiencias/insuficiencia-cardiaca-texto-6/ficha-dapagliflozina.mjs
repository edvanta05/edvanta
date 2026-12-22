/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Yau 2022, Craciun 2026, Duggan 2026,
 *     Dhillon 2019 y los casos de las imágenes (Suetani 2022, Alazemi 2026).
 *   Solo el resumen: DAPA-HF, DELIVER y Berg 2021.
 *
 * NO se pudieron abrir las fichas técnicas ni la consulta del INVIMA.
 *
 * Esta ficha es de la persona con insuficiencia cardíaca. La del curso de diabetes
 * tiene otro ángulo: glucosa, sulfonilurea, insulina y litio.
 *
 * Diferencias entre fuentes. Filtración para empezar: 20 (Yau), más de 25 (Duggan).
 * Cirugía: 2 a 3 días antes (Yau); otras recomendaciones llegan a 4. Se usa tres,
 * como en la clase de iSGLT2, y se dice que manda el equipo que opera.
 *
 * Cálculos propios: 21,2 − 16,3 = 4,9; 100 ÷ 4,9 = 20,4, que se redondea hacia
 * arriba a 21. Jueves menos tres días completos: última toma el domingo.
 * Creatinina de 1,1 a 1,3: 0,2 ÷ 1,1 = 18 %.
 */
import { ALAZEMI, BERG, CRACIUN, DAPAHF, DELIVER, DHILLON, DUGGAN, SUETANI, YAU } from './fuentes.mjs';

export default {
  titulo: 'Ficha: Dapagliflozina',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. De las cinco fichas, esta es la del medicamento más fácil de tomar y más fácil de olvidar en una lista. No sube de dosis, casi no se siente y nadie pregunta por él. Hasta que alguien tiene que entrar a cirugía.' },
  objetivo: 'El objetivo de esta clase es que sepas entregar la dapagliflozina a una persona con insuficiencia cardíaca, decirle en qué días no se toma y asegurarte de que la vuelva a empezar.',
  gancho: {
    titulo: 'Tres cruces en la orina',
    texto: 'Cenelia teje sombreros de paja toquilla en Sandoná, Nariño. Tiene setenta y un años y una fracción de eyección de 34 %. El jueves le sacan la vesícula. Hoy es lunes, son las ocho, y entra con dos papeles y cara de susto. El primero es un examen de orina: «glucosa, tres cruces». «Dicen que tengo diabetes y que nadie me avisó», dice. El segundo es el cuestionario de la clínica. En la pregunta cuatro, «¿toma medicamentos para la diabetes?», ella marcó que no. Le pides la bolsa de sus medicinas. En el fondo, debajo de una hebra de paja, está la dapagliflozina.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/guias.webp', ancho: 1920, alto: 815,
      alt: 'Una profesional de bata blanca revisa unos papeles en su escritorio, junto a un computador.',
      pie: 'Un examen y un cuestionario pueden contar dos historias distintas de la misma persona. Hay que leerlos juntos, y al lado de la bolsa de medicinas.',
    },
    {
      tipo: 'revista', despuesDe: 3,
      src: '/img/clases/rinon-hinchado-con-calculo-en-tomografia.webp', ancho: 630, alto: 410,
      credito: { fuente: 'Suetani Y, Arita Y, Iida Y, et al. Cureus. 2022;14(10):e30552, figura 1', url: 'https://doi.org/10.7759/cureus.30552', licencia: 'CC BY 3.0', cambios: 'Recorte: sin los márgenes de la figura.' },
      alt: 'Tomografía del abdomen: a la izquierda, un riñón grande con bordes borrosos señalado por una punta de flecha; a la derecha, un riñón más pequeño con un punto blanco señalado por una flecha.',
      pie: 'Mujer de sesenta y nueve años con insuficiencia cardíaca. Llevaba dos semanas con dapagliflozina. La punta de flecha señala un riñón hinchado, con la orina atrapada por un cálculo. Los puntos blancos son cálculos. Tuvo una infección grave [8]. También tomaba prednisolona y tacrolimus, que bajan las defensas: no se puede culpar a uno solo.',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/nodulos-en-el-brazo-por-dapagliflozina.webp', ancho: 460, alto: 750,
      credito: { fuente: 'Alazemi N, Ahmad A, Mosbeh A, et al. Cureus. 2026;18(6):e110647, figura 1', url: 'https://doi.org/10.7759/cureus.110647', licencia: 'CC BY 4.0', cambios: 'Recorte: el brazo.' },
      alt: 'Brazo y codo con varias placas rojas, redondas y abultadas, de distintos tamaños.',
      pie: 'Brazo de una mujer de cincuenta y cuatro años. Las placas dolían y aparecieron tres días después de empezar dapagliflozina de 5 mg por diabetes. Luego tuvo fiebre. Es una reacción muy rara, llamada síndrome de Sweet [9]. Sirve para recordar que toda lesión nueva en la piel, con fiebre, se consulta.',
    },
  ],
  activacion: [
    { pregunta: 'Alguien sin diabetes toma dapagliflozina y le sale glucosa en la orina. ¿Qué significa?', respuesta: 'Que la está tomando. El medicamento hace que el riñón deje salir azúcar por la orina, aunque la de la sangre sea normal. Para saber si hay diabetes se mide la sangre.' },
    { pregunta: '¿Por qué un ayuno largo puede ser un problema con este medicamento?', respuesta: 'Porque el cuerpo sigue perdiendo azúcar por la orina mientras no entra comida. Entonces quema grasa y produce cetonas. Si se acumulan demasiadas, la sangre se vuelve ácida.' },
  ],
  objetivos: [
    'Explicar para qué toma dapagliflozina una persona con insuficiencia cardíaca, tenga o no diabetes.',
    'Verificar dosis, filtración del riñón y diurético antes de entregar.',
    'Decidir en qué días se pausa y cuándo se vuelve a tomar.',
    'Responder las preguntas de la casa sobre orina, hongos, mareo y piel.',
  ],
  conceptos: [
    { icono: 'Droplets', termino: 'Glucosuria', definicion: 'Azúcar en la orina. Con este medicamento es un efecto buscado. Una persona sin diabetes elimina así entre 50 y 60 gramos al día [1].' },
    { icono: 'Flame', termino: 'Cetoacidosis', definicion: 'Exceso de cetonas que vuelve ácida la sangre. Con dapagliflozina puede ocurrir con la glucosa casi normal, y por eso se pasa por alto.' },
    { icono: 'CalendarClock', termino: 'Pausa con fecha', definicion: 'Suspender un medicamento por pocos días, dejando escrito quién decide y cuándo se retoma. Sin fecha, la pausa se vuelve abandono [2].' },
    { icono: 'ClipboardList', termino: 'Conciliación', definicion: 'Comparar lo que la persona toma de verdad con lo que está escrito en cada papel, y corregir las diferencias.' },
  ],
  mapa: {
    centro: 'Dapagliflozina cuando el problema es el corazón',
    ramas: [
      { titulo: 'Lo fijo', icono: 'Pill', nodos: ['10 mg al día', 'Con o sin comida', 'Sin aumentos'] },
      { titulo: 'Antes', icono: 'ClipboardCheck', nodos: ['Filtración del riñón', 'Dosis de diurético', 'Diabetes tipo 1'] },
      { titulo: 'Se pausa', icono: 'CalendarClock', nodos: ['Vómito o diarrea', 'Ayuno largo', 'Cirugía mayor'] },
      { titulo: 'Se retoma', icono: 'RefreshCw', nodos: ['1 a 2 días después de recuperarse', 'Con fecha escrita'] },
      { titulo: 'En la orina', icono: 'Droplets', nodos: ['Glucosa positiva', 'Hongos: se tratan y se sigue'] },
    ],
  },
  secciones: [
    {
      titulo: 'La pregunta mal hecha',
      parrafos: [
        'Cenelia no mintió en el cuestionario. Le preguntaron por la diabetes y ella no tiene. Su glucosa en sangre, tomada el mismo día, fue de noventa y cuatro. Lo que falló fue la pregunta. Buscaba un medicamento por el nombre de una enfermedad, y este ya no pertenece a una sola.',
        'Le cuentas de dónde salen las cruces. La dapagliflozina cierra en el riñón la puerta por la que el azúcar vuelve a la sangre. Lo que no vuelve, se va. En alguien sin diabetes son **cincuenta o sesenta gramos al día** [1]. El laboratorio los encontró porque ella está tomando bien su tableta.',
        'La cara le cambia. «¿Entonces no soy diabética?». Con esos exámenes, no. Y le das una frase para toda la vida: «Cuando me vean azúcar en la orina, digo que tomo dapagliflozina para el corazón». Así, con nombre y motivo.',
        'Vale la pena que sepa además por qué la toma. En personas con fracción de eyección reducida, con diabetes o sin ella, menos gente empeoró del corazón o murió por él: dieciséis de cada cien contra veintiuna, en año y medio [3]. El beneficio se notó a los veintiocho días [4]. Con la fracción de eyección más alta también hubo ganancia [5]. A una mujer que lleva cincuenta años contando hebras, esos números le gustan.',
      ],
    },
    {
      titulo: 'La etiqueta más corta del estante',
      parrafos: [
        'Diez miligramos, una vez al día, a cualquier hora, con comida o sin ella. **No hay segunda dosis esperando.** En la insuficiencia cardíaca la primera tableta es la definitiva [6]. Eso le quita trabajo a todo el mundo, y también quita ocasiones de revisar. Nadie llama para subirla.',
        'Lo que se mira es el riñón. Se puede empezar con una filtración de veinte o más [1]. Otras fuentes ponen el límite en veinticinco [6]. Si alguien está en la mitad, no hay que devolver la fórmula, pero sí confirmar que el médico conoce el número.',
        'El hígado tiene una excepción. Con daño grave se comienza en cinco miligramos y se pasa a diez si la tolera [7]. Y hay una puerta cerrada: en la diabetes tipo 1 no se usa para el corazón, por el riesgo de cetoacidosis [2].',
        'En el primer mes el examen puede salir un poco peor. La creatinina sube, y se acepta hasta **treinta por ciento** [1]. ¿Por qué? Porque el riñón deja de filtrar a presión. Es como aflojar la horma de un sombrero: al principio parece que perdió forma, y lo que perdió fue tensión.',
      ],
    },
    {
      titulo: 'Cuando se junta con la furosemida',
      parrafos: [
        'En la bolsa de Cenelia también hay furosemida. Cada una saca agua a su manera, y el efecto se suma [1]. A muchas personas eso les cae bien. A otras las deja secas, sobre todo si ya no tenían hinchazón.',
        'Las señales las conoces: mareo al pararse, sed, peso que baja y no se detiene. Si aparecen, lo primero que se revisa es **el diurético**, porque ese se puede reducir sin perder protección. Se lo planteas a quien formula. No se quita la dapagliflozina para salvar la furosemida.',
        'Con los líquidos hay un malentendido frecuente. A las personas con diabetes se les suele decir que tomen bastante agua. Cenelia tiene un límite que le puso su cardiólogo. El consejo general le haría daño. Pregunta primero si tiene restricción y de cuánto.',
        'Queda la conversación que da pena. El azúcar que sale alimenta hongos en los genitales: picazón, enrojecimiento, flujo. Pasa de dos a cuatro veces más que sin el medicamento, casi siempre al principio. Secarse bien ayuda. Si aparece, se trata, por lo general con una sola dosis, y la dapagliflozina sigue [1]. Las infecciones de la orina, en cambio, no aumentaron en los ensayos grandes. Eso sí, quien las tiene a repetición, usa sonda o toma medicinas que bajan las defensas necesita más cuidado [1].',
      ],
    },
    {
      titulo: 'Domingo, lunes, martes',
      parrafos: [
        'Vuelves al calendario. La cirugía es el jueves. ¿Cuál es el peligro? Una operación junta tres cosas: ayuno, estrés y a veces vómito. El cuerpo empieza a quemar grasa. Con la dapagliflozina todavía activa, **las cetonas pueden acumularse sin que la glucosa suba**. Quien recibe a la paciente mira un ciento veinte y se queda tranquilo.',
        'Por eso se suspende antes. Las recomendaciones van de dos a tres días [1]; algunas piden cuatro. Con tres días completos y cirugía el jueves, la última tableta habría sido la de ayer domingo. Son las ocho y Cenelia todavía no se la ha tomado. Llegó justo a tiempo.',
        'No le dices que la suspenda y ya. Llamas a la clínica y pides hablar con anestesia. «La paciente del jueves toma dapagliflozina para el corazón. En el cuestionario aparece que no toma nada para la diabetes, porque no la tiene. ¿La suspendemos desde hoy?». La anestesióloga se queda un segundo en silencio. «Desde hoy», contesta. «Y gracias. Yo no lo iba a ver».',
        'La misma regla sirve sin quirófano. Si hay vómito, diarrea o no puede comer, la tableta se guarda y se avisa. Náuseas que no paran, dolor de barriga, mucha sed o respiración agitada piden urgencias, **aunque el glucómetro marque bien**.',
      ],
    },
    {
      titulo: 'La mitad que se olvida',
      parrafos: [
        'Parar es la parte fácil. Lo que se pierde es el regreso. La persona sale operada, con una hoja nueva de analgésicos, y nadie escribe cuándo vuelve lo de antes. A los seis meses, el corazón lleva seis meses sin protección.',
        'La revisión que recoge la guía de 2026 lo dice de una manera que conviene copiar: hay que distinguir un «ahora no» de un **«nunca más»**, y dejar fecha para reconsiderar [2]. La vesícula de Cenelia es un «ahora no».',
        '¿Cuándo se retoma? Entre veinticuatro y cuarenta y ocho horas después de recuperarse, comiendo y bebiendo como siempre [1]. No es una fecha del calendario, es una condición. Se lo explicas con sus palabras: «El día que te termines el almuerzo sin asco, cuenta uno más. Al siguiente la vuelves a tomar, si en la clínica no te dijeron otra cosa».',
        'Hay otras cosas que se consultan sin esperar. Fiebre con dolor o hinchazón en los genitales va a urgencias. Una mancha o un nódulo nuevo en la piel, con fiebre, también se muestra. Son rarezas. Se mencionan una vez, con calma, y se escriben.',
      ],
    },
    {
      titulo: 'Un sombrero sin remate',
      parrafos: [
        'La operaron el jueves, sin contratiempos. El viernes comió sopa. El sábado, en la noche, se terminó el plato de arroz con pollo que le mandó la hermana. El lunes a las ocho te llama. «Ya me comí todo y no me dio asco. ¿Hoy sí?». Le preguntas si le dieron alguna otra indicación. No. Entonces hoy sí.',
        'También revisaste la hoja de la salida. Entre los nueve renglones no estaba la dapagliflozina. Nadie la había prohibido. Sencillamente **no aparecía**. Si Cenelia hubiera obedecido el papel al pie de la letra, la habría dejado para siempre. Llamaste al cardiólogo y quedó escrita de nuevo [2].',
        'Tres semanas después pasó a saludar. Traía un sombrero a medio hacer, con las puntas de la paja al aire. «Así quedan cuando uno suspende y no vuelve», dijo. «Se ven casi terminados, pero se desbaratan con la primera lluvia».',
        'En la copa, por dentro, donde va la talla, había pegado un papelito. «Dapagliflozina. Para el corazón. Avisar antes de operar».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Qué dice cada examen',
      alt: 'Con dapagliflozina la glucosa sale positiva en la orina, la de la sangre no cambia mucho en quien no tiene diabetes, y la creatinina puede subir un poco.',
      origen: 'La persona toma dapagliflozina y se hace exámenes',
      nodos: [
        { dibujo: 'rinon', titulo: 'Orina', efecto: 'Glucosa positiva', texto: 'Es el efecto del medicamento. No diagnostica diabetes.', tono: 'normal' },
        { dibujo: 'vaso', titulo: 'Sangre: glucosa', efecto: 'Dice si hay diabetes', texto: 'Este examen, y no el de orina, responde esa pregunta.', tono: 'bien' },
        { icono: 'LineChart', titulo: 'Sangre: creatinina', efecto: 'Sube un poco', texto: 'Hasta 30 % se acepta al comenzar. Si es más, se busca deshidratación [1].', tono: 'alerta' },
      ],
      resultado: 'Quien lee el examen necesita saber que la persona toma dapagliflozina.',
    },
    {
      tipo: 'grafico', despuesDe: 1,
      titulo: 'Empeorar del corazón o morir por él',
      alt: 'En 18 meses le ocurrió a 16,3 de cada 100 personas con dapagliflozina y a 21,2 con placebo.',
      eje: 'Personas por cada 100, en unos 18 meses',
      barras: [
        { etiqueta: 'Con dapagliflozina', valor: 16.3, rotulo: '16,3', tono: 'bien' },
        { etiqueta: 'Con placebo', valor: 21.2, rotulo: '21,2', tono: 'alerta' },
      ],
      nota: 'Casi cinco personas menos por cada cien. Dicho de otra forma, se trata a 21 para evitarle el problema a una. Todas tenían fracción de eyección de 40 % o menos.',
      fuente: 'ensayo DAPA-HF, referencia 3.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5,
      titulo: 'La semana de Cenelia, ida y vuelta',
      alt: 'Última toma el domingo, pausa desde el lunes, cirugía el jueves y regreso uno o dos días después de comer con normalidad.',
      hitos: [
        { cuando: 'Domingo', titulo: 'Última tableta', texto: 'Quedan lunes, martes y miércoles sin tomarla.', tono: 'normal' },
        { cuando: 'Lunes', titulo: 'Llamada a anestesia', texto: 'Se dice el nombre del medicamento, no el de la enfermedad.', tono: 'alerta' },
        { cuando: 'Jueves', titulo: 'Cirugía', texto: 'Ayuno y estrés. Ante malestar se piden cetonas, aunque la glucosa se vea bien.', tono: 'alto' },
        { cuando: 'Come y bebe normal', titulo: 'Empieza la cuenta', texto: 'La señal es la recuperación, no el día de la semana.', tono: 'normal' },
        { cuando: '24 a 48 horas después', titulo: 'Se retoma', texto: 'La misma dosis de 10 mg, si el equipo no indicó otra cosa [1].', tono: 'bien' },
      ],
      nota: 'Las recomendaciones para suspender van de dos a cuatro días. Manda la del equipo que opera.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Una glucosa normal no descarta la cetoacidosis',
      texto: 'Náuseas, vómito, dolor de barriga o respiración agitada en alguien que toma dapagliflozina: urgencias, con la caja en la mano. Que pidan cetonas.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Dapagliflozina en insuficiencia cardíaca, de un vistazo',
      alt: 'Resumen de dosis, inicio según el riñón, hígado, quién no la usa, controles, pausas, regreso y consejos de la casa.',
      columnas: ['Qué necesitas saber', 'Respuesta corta'],
      filas: [
        ['Dosis', '10 mg al día. No se sube [6]'],
        ['Hígado con daño grave', 'Empezar en 5 mg [7]'],
        ['Riñón, para empezar', 'Filtración de 20 o más. Entre 20 y 25, confirmar [1,6]'],
        ['No se usa', 'Diabetes tipo 1 ni embarazo [2]'],
        ['Se revisa en el primer mes', 'Creatinina, presión y peso, sobre todo con diurético'],
        ['Se pausa', 'Vómito, diarrea, ayuno largo y unos 3 días antes de cirugía mayor'],
        ['Se retoma', '24 a 48 horas después de recuperarse [1]'],
        ['En casa', 'Secarse bien. Preguntar por restricción de líquidos'],
        ['En el laboratorio', 'Avisar: la glucosa en orina saldrá positiva'],
      ],
      nota: 'Las presentaciones y los usos aprobados en Colombia se confirman en la consulta de registros del INVIMA.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un hombre con fracción de eyección de 30 % lleva un mes con dapagliflozina. Se siente bien. Su creatinina pasó de 1,1 a 1,3. Te pregunta si la deja. ¿Qué respondes?',
      opciones: [
        { texto: 'Que la deje unos días y repita el examen para comparar.', correcta: false, retro: 'Pararla crea un hueco en la protección y no hay motivo. El cambio está dentro de lo esperado.' },
        { texto: 'Que siga, porque subió 18 % y eso se acepta al comenzar.', correcta: true, retro: 'Correcto: 0,2 dividido entre 1,1 es 18 %. Hasta 30 % se acepta [1]. Avisas a su médico y preguntas por mareo o diarrea.' },
        { texto: 'Que tome la mitad de la dosis hasta el próximo control.', correcta: false, retro: 'La mitad no se usa para esto. La dosis de 5 mg es para empezar con un daño grave del hígado.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'A una mujer le hacen mañana una colonoscopia. Hoy no puede comer sólidos y tomará el laxante en la noche. Toma dapagliflozina para el corazón. ¿Qué haces?',
      opciones: [
        { texto: 'Le dices que la tome normal, porque no es una cirugía.', correcta: false, retro: 'No es cirugía mayor, pero hay ayuno y diarrea provocada. Son las condiciones que favorecen la deshidratación y las cetonas.' },
        { texto: 'Le dices que no la vuelva a tomar hasta su cita del otro mes.', correcta: false, retro: 'Un mes es demasiado. Se retoma uno o dos días después de comer y beber como siempre.' },
        { texto: 'Llamas a quien hace el examen para acordar la pausa y el regreso.', correcta: true, retro: 'Eso es. Quizá había que pausarla antes. Lo define el equipo, y tú aseguras que sepa que la toma y que haya fecha de vuelta.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Dos que sacan agua', texto: 'Abre la monografía de la dapagliflozina y busca qué dice del uso con diuréticos. Compáralo con lo que acabas de leer.', boton: 'Ver dapagliflozina', ruta: '/vademecum/dapagliflozina' },
    { titulo: 'La misma tableta, mirada desde el riñón', texto: 'Resuelve casos en los que la filtración decide si se empieza, se sigue o se espera.', boton: 'Resolver casos', ruta: '/casos-clinicos/enfermedad-renal-cronica' },
  ],
  ejemploResuelto: {
    titulo: 'Primera caja, primera conversación',
    enunciado: 'Un hombre de cincuenta y cinco años, sin diabetes, sale de consulta con dapagliflozina de 10 mg. Tiene fracción de eyección de 29 %, filtración de 47 y toma furosemida de 40 mg dos veces al día. Ya no tiene hinchazón. Su presión es de 102 sobre 64. Trabaja al sol.',
    pasos: [
      { titulo: 'Confirma el motivo', accion: 'Le dices: «Esta es para el corazón. En la caja vas a leer diabetes, y no es tu caso».', porque: 'Si lo descubre solo, puede pensar que hubo un error y no tomarla.' },
      { titulo: 'Mira el riñón', accion: 'Filtra 47. Puede empezar.', porque: 'El límite está en 20, o en 25 según la fuente [1,6].' },
      { titulo: 'Mira el agua', accion: 'Está seco, con la presión justa y ochenta miligramos de furosemida al día.', porque: 'Los dos efectos se suman, y él no tiene líquido de sobra que perder [1].' },
      { titulo: 'Llama con una pregunta', accion: '«Ya no tiene edema y su presión es de 102. ¿Reduce la furosemida al empezar?».', porque: 'Lo que se ajusta es el diurético. La dapagliflozina no tiene dosis para ajustar.' },
      { titulo: 'Enseña los días sin tableta', accion: 'Vómito, diarrea, ayuno largo o cirugía: no se toma y se avisa.', porque: 'Es la instrucción que más lo protege y la que menos se da.' },
    ],
    conclusion: 'El médico deja la furosemida en una toma. El hombre empieza al otro día, con balanza, una nota para los días de enfermedad y creatinina en un mes.',
  },
  practica: {
    titulo: 'El cuestionario que no preguntó',
    objetivo: [1, 3, 4],
    enunciado: 'Una clínica de tu ciudad te pide cambiar la pregunta cuatro de su cuestionario de cirugía. Hoy dice: «¿Toma medicamentos para la diabetes?». Te cuentan además tres casos de la última semana. **Uno:** a una señora sin diabetes le repitieron tres veces la glucosa porque la orina salía positiva. **Dos:** un señor suspendió la dapagliflozina para operarse la hernia en marzo; ya es agosto. **Tres:** otra señora dejó de tomarla porque le picaba.',
    preguntas: ['¿Cómo escribirías la pregunta cuatro?', '¿Qué le habría ahorrado los exámenes a la primera señora?', '¿Qué haces con el señor de la hernia y con la señora de la picazón?'],
    pistas: ['Pregunta por el nombre del medicamento, no por la enfermedad.', 'Piensa en el dato que le faltaba a quien leyó la orina.', 'Uno necesita que alguien decida el regreso. La otra, un tratamiento corto.'],
    solucion: [
      'Una buena versión: «¿Toma dapagliflozina, empagliflozina u otro medicamento terminado en gliflozina, para el corazón, el riñón o el azúcar? ¿Cuándo tomó la última?».',
      'Bastaba con que la orden dijera que toma dapagliflozina. La glucosa en la orina es el efecto esperado.',
      'Al señor lo pones en contacto con su médico esta semana. La cirugía pasó hace meses y nadie decidió retirarla: es una pausa que perdió la fecha.',
      'A la señora la animas a consultar para tratar los hongos. Por lo general no hace falta suspender. Si hubiera fiebre, dolor fuerte o hinchazón, iría a urgencias.',
    ],
  },
  caso: {
    titulo: 'Dos días de caldo',
    objetivo: [3, 4],
    contexto: 'La hija de un hombre de setenta y cuatro años te llama. Él tiene insuficiencia cardíaca, no tiene diabetes y toma dapagliflozina. Desde el sábado vomita y solo ha recibido caldo. Hoy, lunes, está muy cansado, le duele la barriga y «respira como si hubiera corrido». Ella le prestó un glucómetro: marca 138. «Con ese azúcar no puede ser nada grave, ¿cierto? Ya le di todas sus pastillas de hoy».',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que con 138 puede estar tranquila, y que le dé suero oral hasta mañana.', correcta: false, retro: 'El 138 es justamente lo que engaña. Con este medicamento puede haber cetoacidosis sin glucosa alta.' },
      { texto: 'Que suspenda la dapagliflozina y pida una cita médica para esta semana.', correcta: false, retro: 'Suspenderla está bien, pero no alcanza. Con dolor y esa respiración necesita urgencias hoy.' },
      { texto: 'Que vayan ya a urgencias, lleven la caja y digan que pueden faltarle cetonas por medir.', correcta: true, retro: 'Correcto. Vómito, dolor de barriga y respiración agitada con dapagliflozina obligan a buscar cetonas. Y no debe tomar más mientras tanto.' },
      { texto: 'Que le quite la furosemida por hoy y siga con las otras pastillas.', correcta: false, retro: 'El diurético también habrá que revisarlo, porque está deshidratado. Pero el problema de hoy no se resuelve en la casa.' },
    ],
  },
  errores: [
    { error: 'Preguntar «¿toma algo para la diabetes?» y conformarse con un no.', correccion: 'Pregunta por el nombre: dapagliflozina, empagliflozina. Mucha gente las toma por el corazón o el riñón.' },
    { error: 'Decirle a alguien que puede tener diabetes por la glucosa en la orina.', correccion: 'Es el efecto del medicamento [1]. La diabetes se busca en la sangre.' },
    { error: 'Suspenderla para una cirugía y no escribir cuándo vuelve.', correccion: 'Toda pausa lleva una condición de regreso y un responsable [2].' },
    { error: 'Quitar la dapagliflozina cuando alguien se marea con furosemida.', correccion: 'Se revisa primero el diurético. Es el que se puede bajar sin perder protección.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Una persona sin diabetes lee la palabra «diabetes» en la caja. ¿Cómo se lo explicas?', respuesta: 'Que el medicamento nació para eso y después se demostró que protege el corazón, con diabetes o sin ella. La suya es para el corazón.' },
    { objetivo: 2, pregunta: '¿Qué tres datos miras antes de la primera entrega?', respuesta: 'La filtración del riñón, la dosis de diurético junto con la presión, y si tiene diabetes tipo 1.' },
    { objetivo: 3, pregunta: '¿Cuándo se vuelve a tomar después de una gastroenteritis?', respuesta: 'Entre 24 y 48 horas después de recuperarse, cuando ya come y bebe con normalidad.' },
    { objetivo: 3, pregunta: 'La cirugía es un viernes y el equipo pide tres días completos sin ella. ¿Cuál es la última toma?', respuesta: 'La del lunes. Quedan martes, miércoles y jueves sin tomarla.' },
    { objetivo: 4, pregunta: '¿Hay que suspenderla por una infección por hongos?', respuesta: 'Por lo general, no. Se trata la infección y se sigue. Con fiebre, dolor intenso o hinchazón, urgencias.' },
  ],
  resumen: [
    'Son 10 mg al día, sin escalera, con diabetes o sin ella.',
    'La glucosa en la orina saldrá positiva. No es un diagnóstico.',
    'Con furosemida se suman: si hay mareo, se revisa primero el diurético.',
    'Se pausa con vómito, ayuno o cirugía mayor, y se retoma uno o dos días después de recuperarse.',
    'En hospitales y laboratorios se avisa con el nombre del medicamento y el motivo.',
  ],
  referencias: [YAU, CRACIUN, DAPAHF, BERG, DELIVER, DUGGAN, DHILLON, SUETANI, ALAZEMI],
  keywords: ['dapagliflozina insuficiencia cardíaca', 'dapagliflozina sin diabetes', 'dapagliflozina cirugía', 'dapagliflozina glucosa en orina', 'glucosuria', 'dapagliflozina furosemida', 'cetoacidosis con glucosa normal', 'dapagliflozina cuándo suspender', 'iSGLT2 ficha'],
};
