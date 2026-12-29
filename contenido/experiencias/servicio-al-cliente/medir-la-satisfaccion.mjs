/**
 * Unidad 4, clase 2. Leído en resumen, métodos y resultados: Koladycz 2018,
 * Adams 2022, Taylor 2014 y Alghamdi 2025. Leído completo: artículo 18 y
 * numerales de quejas de la Resolución 1403 de 2007 y artículo 14 de la Ley
 * 1755 de 2015. Los números de la droguería del caso son inventados para
 * practicar el cálculo, y la lectura lo dice. Marcela es ficticia.
 */
import { KOLADYCZ, RES1403, ADAMS, ALGHAMDI, LEY1755, TAYLOR } from './fuentes.mjs';

export default {
  titulo: 'Cómo medir la satisfacción del cliente: NPS, CSAT, PQRS y mejora continua',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Bienvenido a la última clase del Curso de Servicio al Cliente y Comunicación con el Paciente. Hoy cambias el «yo creo que vamos bien» por un número y una decisión. Trae lápiz: vas a calcular, a elegir una causa y a probar un cambio.' },
  objetivo: 'Calcular dos indicadores de satisfacción, leer las quejas por causas y dirigir un ciclo de mejora de cuatro semanas en tu servicio.',
  gancho: {
    titulo: 'Un nueve de diez que no cuadra',
    texto: 'Marcela administra una droguería. El mes pasado puso una encuesta y le fue de maravilla: nueve sobre diez. Pero en la caja faltan clientes de siempre, y en el cuaderno hay catorce quejas por esperas. ¿Mienten los números o Marcela preguntó mal? Mira un detalle: la encuesta la entregaba la misma persona que atendía, y se quedaba al frente mientras respondían.',
  },
  ilustraciones: [
    { tipo: 'revista', despuesDe: 0, src: '/img/clases/servicio-encuesta-y-buzon.webp', ancho: 640, alto: 275, credito: { fuente: 'Koladycz R, Fernandez G, Gray K, et al. Glob Health Sci Pract. 2018;6(3):413–24, figura 2', url: 'https://doi.org/10.9745/GHSP-D-18-00068', licencia: 'CC BY 4.0' }, alt: 'Dos fotografías de clínicas de la India: una entrevista de salida entre dos mujeres y una caja de cartón marcada como buzón.', pie: 'Dos maneras de preguntar en clínicas de la India: entrevista de salida y buzón [1]. La forma de preguntar cambia lo que la gente se atreve a decir.' },
    { tipo: 'revista', despuesDe: 2, src: '/img/clases/servicio-escala-nps.webp', ancho: 640, alto: 337, credito: { fuente: 'Koladycz R, Fernandez G, Gray K, et al. Glob Health Sci Pract. 2018;6(3):413–24, figura 1', url: 'https://doi.org/10.9745/GHSP-D-18-00068', licencia: 'CC BY 4.0' }, alt: 'Escala NPS en inglés de cero a diez: de 0 a 6 detractores en rojo, 7 y 8 pasivos en naranja, 9 y 10 promotores en verde, y la resta entre promotores y detractores.', pie: 'La escala del NPS, en inglés [1]. Del 0 al 6, detractores. El 7 y el 8, pasivos. El 9 y el 10, promotores. Abajo está toda la cuenta.' },
    { tipo: 'revista', despuesDe: 4, src: '/img/clases/servicio-espera-por-mes.webp', ancho: 788, alto: 466, credito: { fuente: 'Alghamdi H, Alshihayb TS, Alharbi Y, et al. Explor Res Clin Soc Pharm. 2025;20:100672, figura 3', url: 'https://doi.org/10.1016/j.rcsop.2025.100672', licencia: 'CC BY 4.0' }, alt: 'Gráfico en inglés de octubre de 2022 a noviembre de 2023: la proporción de pacientes atendidos en 30 minutos o menos sube de cerca de 65 por ciento a casi 100 por ciento.', pie: 'Pacientes atendidos en 30 minutos o menos en una farmacia de Arabia Saudita, mes a mes, en inglés [4]. Las barras suben después de los cambios. La línea roja es la cantidad de turnos.' },
  ],
  activacion: [
    { pregunta: 'Si te preguntan «¿lo atendimos bien?» delante de quien te atendió, ¿qué contestas?', respuesta: 'Casi siempre, que sí. Por eso una encuesta puede salir perfecta en un servicio que pierde clientes. Hoy aprendes a preguntar sin empujar la respuesta.' },
  ],
  objetivos: [
    'Calcular e interpretar el NPS.',
    'Calcular el CSAT de un momento concreto.',
    'Agrupar las quejas por causa y encontrar la que más pesa.',
    'Dirigir un ciclo de mejora con meta, responsable y datos semanales.',
  ],
  conceptos: [
    { icono: 'Gauge', termino: 'NPS', definicion: 'Índice que mide si la gente te recomendaría. Es el porcentaje de promotores menos el de detractores, y va de menos cien a cien [1].' },
    { icono: 'CheckCircle2', termino: 'CSAT', definicion: 'Porcentaje de personas satisfechas con un momento concreto, por ejemplo la entrega de hoy.' },
    { icono: 'Target', termino: 'Indicador', definicion: 'Dato que se mide siempre igual y permite saber si algo mejora. La norma pide usarlos para evaluar el servicio farmacéutico [2].' },
    { icono: 'RefreshCw', termino: 'Ciclo PHVA', definicion: 'Planear, hacer, verificar y actuar: una forma de probar cambios pequeños y aprender de cada uno.' },
  ],
  mapa: {
    centro: 'Medir para mejorar',
    ramas: [
      { titulo: 'Preguntar bien', icono: 'Search', nodos: ['Una pregunta corta', 'Sin la persona al frente', 'Un porqué abierto'] },
      { titulo: 'NPS', icono: 'Gauge', nodos: ['¿Nos recomendaría?', '9 y 10 menos 0 a 6', 'Mira la relación'] },
      { titulo: 'CSAT', icono: 'CheckCircle2', nodos: ['¿Qué tan satisfecho?', 'Respuestas 4 y 5', 'Mira un momento'] },
      { titulo: 'PQRS', icono: 'ClipboardList', nodos: ['Agrupar por causa', 'Ordenar de mayor a menor', 'Tiempo de respuesta'] },
      { titulo: 'Mejorar', icono: 'RefreshCw', nodos: ['Planear', 'Hacer', 'Verificar', 'Actuar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Preguntar sin empujar la respuesta',
      parrafos: [
        'La encuesta de Marcela tenía un defecto de nacimiento. Quien atendía entregaba la hoja y miraba mientras la llenaban. ¿Quién va a poner un cuatro en esas condiciones? Antes de hablar de fórmulas, hay que cuidar la pregunta.',
        'Un equipo probó varias formas en clínicas de El Salvador, India, Kenia y Nigeria: entrevista de salida, buzón, tabletas y mensajes [1]. Cada una cambia lo que la gente se atreve a decir. Para una droguería, lo más simple es una tarjeta y un buzón, o un mensaje de texto al otro día. Que no la reciba quien atendió.',
        'Haz dos preguntas y nada más. Una con número y otra abierta: «¿Por qué?». El número te dice si algo cambió. El porqué te dice qué arreglar. Una encuesta de veinte preguntas la responde solo la gente con mucho tiempo o con mucha rabia.',
        'Decide también cuándo y a cuántos. Elige dos días distintos y dos horarios, el lleno y el tranquilo. Invita a todas las personas de esa franja y no solo a las que salen sonriendo. Y no pidas el nombre si no lo necesitas: así responden con más libertad y tú guardas menos datos.',
      ],
    },
    {
      titulo: 'NPS: la cuenta de la recomendación',
      parrafos: [
        'La pregunta del NPS es siempre la misma: «¿Qué tan probable es que nos recomiende a un amigo o familiar?», de cero a diez. Quienes marcan nueve o diez son promotores. Siete y ocho, pasivos. De cero a seis, detractores [1].',
        'Hagamos la cuenta con números inventados. Cien personas respondieron. Cincuenta y cinco son promotoras. Treinta son pasivas. Quince son detractoras. Restas cincuenta y cinco menos quince y te da más cuarenta. Los pasivos no se suman ni se restan, pero cuentan en el total. El resultado se escribe sin el signo de porcentaje, porque va de menos cien a cien.',
        'Ahora la letra pequeña. Una revisión de doce estudios en salud encontró opiniones divididas. A unos equipos les sirvió por ser fácil. Otros dudaron de la pregunta, porque muchos pacientes no eligen dónde los atienden, así que recomendar tiene menos sentido. En lo que sí coinciden es en el valor del comentario abierto [3].',
        'Entonces úsalo con cabeza. Compárate contigo, mes a mes, y no con un banco ni con una aerolínea. Con pocas respuestas el número salta mucho. Si contestan veinte personas, una sola que cambie de opinión puede mover el índice cinco o diez puntos. Mira la tendencia de varios meses antes de celebrar o de asustarte.',
      ],
    },
    {
      titulo: 'CSAT: qué tan bien salió este momento',
      parrafos: [
        'El NPS mira la relación completa. El CSAT mira un instante. «¿Qué tan satisfecho quedó con la explicación que recibió hoy?», del uno al cinco. Cuentas cuántas personas marcaron cuatro o cinco, divides entre el total y multiplicas por cien.',
        'Otro ejemplo inventado. Respondieron cincuenta personas. Treinta y seis marcaron cuatro o cinco. Treinta y seis dividido entre cincuenta es cero coma setenta y dos. El CSAT es setenta y dos por ciento. Así de corto.',
        'Lo útil es preguntar por el momento que estás trabajando. ¿Recuerdas el plano de la primera clase, con sus momentos en rojo? Si elegiste la entrega, pregunta por la entrega. Si elegiste la espera, pregunta por la espera. Un CSAT general de la droguería dice poco, porque mezcla todo.',
        '¿Y si solo puedes medir uno? Empieza por el CSAT del momento que quieres cambiar. Responde más rápido a lo que haces. El NPS puede esperar y tomarse cada tres meses, como quien se pesa.',
        'Anota cada resultado con su fecha, la franja y cuántas personas respondieron. Un setenta y dos por ciento de cincuenta respuestas no se lee igual que uno de seis. Esa libreta cumple además con algo que pide la norma: evaluar el servicio con indicadores [2].',
      ],
    },
    {
      titulo: 'Las quejas también son datos',
      parrafos: [
        'Las encuestas te dicen cómo vas. Las quejas te dicen dónde duele. Toma las de un mes y agrúpalas por causa, no por persona. Marcela lo hizo: catorce por esperas, cinco por pendientes, tres por trato y dos por cobros. Son veinticuatro en total, y las esperas solas pasan de la mitad.',
        'Cuando una causa se lleva la mayor parte, trabaja esa. No intentes las cuatro. Cruza las quejas con la hora y el día, y vas a ver un dibujo. En una farmacia de Arabia Saudita midieron la espera de cada turno durante más de un año. El problema se concentraba en la mañana, entre las nueve y las once [4]. Con ese dato movieron los descansos, reforzaron esa franja y adelantaron la preparación. La proporción de personas atendidas en treinta minutos o menos pasó de menos de tres de cada cuatro a casi todas.',
        'Agrega dos números más: cuántas quejas respondiste a tiempo y cuántas se repitieron. El primero cuida el plazo que fija la ley cuando se trata de una petición, quince días como regla general [5]. El segundo te dice si de verdad arreglaste algo. Una queja que vuelve es un cambio que no se hizo.',
        'Cuidado con una trampa: que las quejas bajen no siempre es buena noticia. A veces la gente se cansó de avisar. Por eso se mira junto al CSAT y a la cantidad de clientes que vuelven. Si las quejas bajan y el CSAT sube, celebra. Si bajan las dos cosas, sal a preguntar.',
      ],
    },
    {
      titulo: 'Cuatro semanas para cambiar una cosa',
      parrafos: [
        'Medir no mejora nada por sí solo. Mejora el cambio que pruebas después. El ciclo tiene cuatro partes: planear, hacer, verificar y actuar. En planear escribes una meta con número, un cambio, un responsable y una fecha. «Bajar las esperas de más de quince minutos, de diez a cuatro por día, moviendo el descanso de caja».',
        'En hacer, lo pruebas en pequeño: un turno, una semana. Anota también lo que salió mal, porque eso enseña más. En verificar, comparas con el dato de antes. En actuar, decides: se queda, se ajusta o se descarta. Y empieza otro ciclo.',
        'Suena obvio, pero casi nadie lo hace completo. Una revisión de proyectos de salud que decían usar este método encontró que menos de uno de cada cinco documentó varios ciclos seguidos. Y solo unos pocos usaron datos cada mes o con más frecuencia [6]. Es decir, muchos planearon una vez, hicieron una vez y no volvieron a mirar.',
        'Tu defensa es un tablero sencillo. Una hoja en la pared del equipo, con cuatro números y una fila por semana: CSAT del momento, esperas largas, quejas nuevas y promesas cumplidas. Lo llena siempre la misma persona, el mismo día. Diez minutos de reunión para mirar la hoja valen más que un informe de cuarenta páginas.',
        'Y cierra el círculo con quien te habló. «Usted nos dijo que esperaba mucho. Cambiamos el horario de caja». Un letrero así dice algo que ninguna encuesta logra: aquí vale la pena opinar.',
      ],
    },
  ],
  proceso: {
    titulo: 'Paso a paso: de la encuesta al cambio',
    intro: 'Hazlo con datos reales de tu servicio o con los del caso. Usa una hoja de cálculo o papel. Lo que construyas aquí es la base del proyecto final.',
    pasos: [
      { titulo: 'Elige un momento', icono: 'Target', detalle: 'Toma el momento rojo de tu plano de la primera clase. Escribe en una línea qué quieres saber de él.', evidencia: 'Momento y pregunta escritos.' },
      { titulo: 'Arma dos preguntas', icono: 'FileText', detalle: 'Una con escala del uno al cinco sobre ese momento y otra abierta: «¿Por qué?». Pruébala con dos personas y corrige lo que no se entienda.', evidencia: 'Tarjeta o mensaje listo.' },
      { titulo: 'Recoge sin influir', icono: 'Archive', detalle: 'Usa un buzón o un mensaje al otro día. Dos días y dos horarios. Mínimo treinta respuestas si tu servicio lo permite, sin nombres.', evidencia: 'Respuestas guardadas por fecha y franja.' },
      { titulo: 'Calcula', icono: 'Calculator', detalle: 'CSAT: respuestas de 4 y 5, divididas entre el total, por cien. NPS: porcentaje de 9 y 10 menos porcentaje de 0 a 6. Pide a otra persona que repita la cuenta.', evidencia: 'Dos resultados iguales de dos personas.' },
      { titulo: 'Agrupa las quejas', icono: 'BarChart3', detalle: 'Reúne las del último mes. Ponles una causa, cuéntalas y ordénalas de mayor a menor. Cruza la primera con la hora y el día.', evidencia: 'Lista ordenada con la causa principal.' },
      { titulo: 'Planea un cambio', icono: 'ClipboardList', detalle: 'Escribe meta con número, acción, responsable y fecha. Una sola causa. Guarda el dato de antes: sin él no podrás comparar.', evidencia: 'Plan de una línea y dato inicial.' },
      { titulo: 'Prueba y verifica', icono: 'RefreshCw', detalle: 'Aplica el cambio en un turno durante una semana. Mide igual que antes. Anota lo que salió distinto a lo esperado.', evidencia: 'Dato de antes y de después.' },
      { titulo: 'Decide y cuenta', icono: 'CheckCircle2', detalle: 'Se queda, se ajusta o se descarta. Actualiza el tablero y cuéntales a los clientes qué cambió gracias a ellos.', evidencia: 'Decisión escrita y aviso publicado.' },
    ],
  },
  figuras: [
    { tipo: 'esquema', despuesDe: 2, titulo: 'La cuenta del NPS en tres bloques', alt: 'Esquema del cálculo del NPS con cien respuestas inventadas: 55 promotores, 30 pasivos y 15 detractores dan un índice de más 40.', nodos: [
      { icono: 'CheckCircle2', titulo: 'Promotores: 55', efecto: 'Marcaron 9 o 10', texto: 'Suman.', tono: 'bien' },
      { icono: 'Users', titulo: 'Pasivos: 30', efecto: 'Marcaron 7 u 8', texto: 'Cuentan en el total, no en la resta.', tono: 'normal' },
      { icono: 'XCircle', titulo: 'Detractores: 15', efecto: 'Marcaron de 0 a 6', texto: 'Restan.', tono: 'alto' },
    ], resultado: '55 menos 15 da un NPS de más 40.' },
    { tipo: 'tabla', despuesDe: 3, titulo: 'NPS y CSAT, cada uno en lo suyo', alt: 'Tabla que compara NPS y CSAT: el primero mide la relación completa cada trimestre y el segundo un momento concreto cada semana.', columnas: ['Pregunta', 'NPS', 'CSAT'], filas: [
      ['¿Qué mira?', 'La relación completa', 'Un momento concreto'],
      ['¿Qué escala usa?', 'De 0 a 10', 'De 1 a 5'],
      ['¿Cómo se calcula?', 'Porcentaje de 9 y 10 menos porcentaje de 0 a 6', 'Respuestas de 4 y 5 entre el total, por cien'],
      ['¿Cómo se lee?', 'De menos 100 a 100, sin porcentaje', 'De 0 a 100 por ciento'],
      ['¿Cada cuánto?', 'Cada tres meses', 'Cada semana mientras pruebas un cambio'],
    ], nota: 'La frecuencia es una sugerencia para un equipo pequeño.' },
    { tipo: 'grafico', despuesDe: 4, titulo: 'Las 24 quejas de Marcela, por causa', alt: 'Gráfico de barras con datos inventados: de 24 quejas, 14 fueron por esperas, 5 por pendientes, 3 por trato y 2 por cobros.', eje: 'Número de quejas en un mes', barras: [
      { etiqueta: 'Esperas', valor: 14, rotulo: '14', tono: 'alto' },
      { etiqueta: 'Pendientes', valor: 5, rotulo: '5', tono: 'alerta' },
      { etiqueta: 'Trato', valor: 3, rotulo: '3', tono: 'normal' },
      { etiqueta: 'Cobros', valor: 2, rotulo: '2', tono: 'normal' },
    ], fuente: 'Datos didácticos del caso.', nota: 'La primera causa pasa de la mitad: por ahí se empieza.' },
    { tipo: 'linea_de_tiempo', despuesDe: 5, titulo: 'El ciclo de Marcela en cuatro semanas', alt: 'Línea de tiempo de cuatro semanas: medir el punto de partida, probar el cambio de descanso en un turno, verificar el resultado y decidir si se queda.', hitos: [
      { cuando: 'Semana 1', titulo: 'Planear', texto: 'Cuenta esperas de más de 15 minutos: diez por día. Meta: cuatro.', tono: 'normal' },
      { cuando: 'Semana 2', titulo: 'Hacer', texto: 'Mueve el descanso de caja, solo en el turno de la tarde.', tono: 'normal' },
      { cuando: 'Semana 3', titulo: 'Verificar', texto: 'Cuenta igual que antes: cinco por día. Mejoró, aunque no llegó a la meta.', tono: 'alerta' },
      { cuando: 'Semana 4', titulo: 'Actuar', texto: 'El cambio se queda. El próximo ciclo prueba turnos numerados.', tono: 'bien' },
    ] },
    { tipo: 'clave', despuesDe: 5, variante: 'idea', titulo: 'Sin el dato de antes no hay mejora', texto: 'Mide primero, cambia después y vuelve a medir igual. Lo demás es una impresión.' },
  ],
  pausas: [
    { despuesDe: 2, objetivo: 1, pregunta: 'De 50 respuestas, 30 son de 9 o 10, 10 son de 7 u 8 y 10 van de 0 a 6. ¿Cuál es el NPS?', opciones: [
      { texto: '60, porque 30 de 50 son promotores.', correcta: false, retro: 'Ese es solo el porcentaje de promotores. Falta restar los detractores.' },
      { texto: '40, porque 60 menos 20 da 40.', correcta: true, retro: 'Correcto. Promotores 60 por ciento, detractores 20 por ciento.' },
      { texto: '20, porque 30 menos 10 da 20.', correcta: false, retro: 'Restaste personas. La cuenta se hace con porcentajes.' },
    ] },
    { despuesDe: 3, objetivo: 2, pregunta: 'De 40 personas, 30 marcaron 4 o 5 en la entrega. ¿Cuál es el CSAT?', opciones: [
      { texto: '30 por ciento, por las treinta respuestas.', correcta: false, retro: 'Falta dividir entre el total.' },
      { texto: '80 por ciento, como promedio de la escala.', correcta: false, retro: 'El CSAT no es un promedio: es una proporción de personas satisfechas.' },
      { texto: '75 por ciento, porque son 30 de 40.', correcta: true, retro: 'Correcto. 30 entre 40 es 0,75, por cien.' },
    ] },
    { despuesDe: 4, objetivo: 3, pregunta: 'Este mes hubo la mitad de quejas. ¿Qué haces antes de celebrar?', opciones: [
      { texto: 'Reviso el CSAT y si los clientes siguen volviendo.', correcta: true, retro: 'Correcto. Puede que mejoraras, o que la gente dejara de avisar.' },
      { texto: 'Publico el resultado en las redes de la droguería.', correcta: false, retro: 'Todavía no sabes qué significa ese número.' },
      { texto: 'Suspendo la medición, porque el problema ya pasó.', correcta: false, retro: 'Justo ahora necesitas saber si el cambio se sostiene.' },
    ] },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Escribe bien tu indicador', texto: 'Lee cómo se define un indicador: nombre, fórmula, meta, responsable y frecuencia. Escribe el de tu CSAT con esos cinco datos.', boton: 'Leer sobre indicadores', ruta: '/articulos/indicadores-kpi-calidad' },
    { titulo: 'Manos a la obra: tu proyecto final', texto: 'Junta plano, encuesta, cálculos, causas, plan y tablero en un PDF. Graba un video de cinco minutos en el que se lo presentas a tu equipo. Es el cierre del curso y el resultado de todo lo que practicaste.', boton: 'Ponerte a prueba', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Marcela vuelve a preguntar',
    enunciado: 'Marcela retira la encuesta y empieza de nuevo. Ahora hay un buzón junto a la puerta y dos preguntas sobre la espera.',
    pasos: [
      { titulo: 'Mide sin presión', accion: 'Reúne sesenta tarjetas en dos días. Veintisiete marcan cuatro o cinco.', porque: 'Nadie mira mientras responden.' },
      { titulo: 'Calcula', accion: 'Veintisiete entre sesenta es cero coma cuarenta y cinco. El CSAT de la espera es 45 por ciento.', porque: 'El nueve sobre diez medía cortesía, no satisfacción.' },
      { titulo: 'Busca la causa', accion: 'Cruza las catorce quejas con la hora. Once ocurrieron entre las cinco y las siete, cuando una caja cierra por descanso.', porque: 'El dato señala una hora y no una persona.' },
      { titulo: 'Prueba un cambio', accion: 'Mueve el descanso a las cuatro durante una semana. Las esperas largas bajan de diez a cinco por día.', porque: 'Un cambio pequeño se puede comprobar y devolver.' },
      { titulo: 'Decide y repite', accion: 'Lo deja fijo, pone un letrero que cuenta el cambio y planea el ciclo de los turnos numerados.', porque: 'Los que mejoran no hacen un ciclo: hacen varios [6].' },
    ],
    conclusion: 'Los números no mentían: respondían otra pregunta. Al preguntar bien apareció la hora, y con la hora, la solución.',
  },
  practica: {
    titulo: 'La encuesta de la sede norte',
    objetivo: [1, 2, 3, 4],
    enunciado: 'Una sede recibió 80 respuestas de NPS: 36 de 9 o 10, 28 de 7 u 8 y 16 de 0 a 6. En el CSAT de la explicación, 52 de 80 marcaron 4 o 5. De 20 quejas, 11 dicen «no me explicaron», 6 hablan de esperas y 3 de precios.',
    preguntas: ['Calcula el NPS.', 'Calcula el CSAT.', '¿Qué causa trabajas y qué cambio pruebas primero?', '¿Qué vas a medir para saber si funcionó?'],
    pistas: ['Convierte cada grupo en porcentaje del total de 80.', 'Divide 52 entre 80.', 'Busca la causa más repetida y recuerda la técnica de enseñar de vuelta.', 'Mide lo mismo, de la misma forma.'],
    solucion: ['Promotores 45 por ciento, detractores 20 por ciento. NPS: 25.', '52 entre 80 es 0,65. CSAT: 65 por ciento.', '«No me explicaron», con 11 de 20. Por ejemplo: durante una semana, toda entrega de la tarde termina con «¿me cuenta cómo lo va a tomar?», a cargo de quien entrega.', 'El CSAT de la explicación en la misma franja y las quejas por esa causa, antes y después.'],
  },
  caso: {
    titulo: 'La meta imposible',
    objetivo: [4],
    contexto: 'La gerencia pide «mejorar el servicio un 100 por ciento este mes». El equipo se ríe, nadie se compromete y todo sigue igual.',
    pregunta: '¿Cómo reescribes esa meta?',
    opciones: [
      { texto: '«Vamos a dar un servicio excelente a todos los clientes».', correcta: false, retro: 'Suena bien, pero no se puede medir ni tiene responsable.' },
      { texto: '«Bajar las esperas largas de 10 a 4 al día antes del 30».', correcta: true, retro: 'Correcto. Tiene dato inicial, meta y fecha. Falta ponerle nombre al responsable.' },
      { texto: '«Reducir las quejas a cero desde la próxima semana».', correcta: false, retro: 'Invita a esconder quejas en vez de resolver causas.' },
    ],
  },
  errores: [
    { error: 'Pedir la opinión delante de quien atendió.', correccion: 'Usa un buzón o un mensaje posterior, sin nombres.' },
    { error: 'Comparar tu NPS con el de otra industria.', correccion: 'Compárate contigo mes a mes y lee los comentarios [3].' },
    { error: 'Trabajar todas las quejas a la vez.', correccion: 'Ordena por causa y empieza por la que más pesa.' },
    { error: 'Hacer un solo ciclo y dar por resuelto el tema.', correccion: 'Mide cada semana y encadena ciclos cortos [6].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cómo se calcula el NPS?', respuesta: 'Porcentaje de 9 y 10 menos porcentaje de 0 a 6. Va de menos cien a cien.' },
    { objetivo: 2, pregunta: '¿Qué mide el CSAT?', respuesta: 'La proporción de personas satisfechas con un momento concreto.' },
    { objetivo: 3, pregunta: '¿Cómo se agrupan las quejas?', respuesta: 'Por causa, ordenadas de mayor a menor, y cruzadas con la hora y el día.' },
    { objetivo: 4, pregunta: '¿Qué cuatro partes tiene el ciclo de mejora?', respuesta: 'Planear, hacer, verificar y actuar.' },
    { objetivo: 4, pregunta: '¿Qué cuatro datos lleva una buena meta?', respuesta: 'Un número, una acción, un responsable y una fecha.' },
  ],
  resumen: [
    'Pregunta poco, sin testigos y siempre con un «¿por qué?».',
    'NPS: promotores menos detractores, para mirar la relación [1].',
    'CSAT: respuestas de 4 y 5 entre el total, para mirar un momento.',
    'Agrupa las quejas por causa y trabaja la que más pesa.',
    'Encadena ciclos cortos: medir, cambiar, volver a medir y contar qué cambió.',
  ],
  referencias: [KOLADYCZ, RES1403, ADAMS, ALGHAMDI, LEY1755, TAYLOR],
  keywords: ['NPS en salud', 'CSAT', 'satisfacción del cliente', 'indicadores de servicio', 'ciclo PHVA', 'análisis de PQRS'],
};
