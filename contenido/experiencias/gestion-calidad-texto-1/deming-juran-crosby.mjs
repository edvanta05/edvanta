/**
 * Fuentes abiertas el 22 y 23-dic-2026.
 *
 * Texto completo: Taylor 2014 (PHEA y PHVA), Wagstaff 2017 (Deming), Alba 2021 (Juran),
 * ICH Q9(R1) sección 7, ICH Q10 sección 3.2 y Resolución 1403 de 2007 (artículos 15 y 17).
 * Solo el resumen: Harolds 2015, Balding 2021, Crosby 1989, Schmele 1989, Cooper 1995, Verhey 1996.
 * Imágenes: Elezaj 2022 y Ting 2020, pie y texto de la figura.
 *
 * NO se pudo comprobar en una fuente abierta, y por eso no está en la clase: los «cuatro absolutos»
 * de Crosby, que «calidad es cumplir los requisitos» sea una frase suya, la lista completa de los
 * 14 puntos de Deming y el porcentaje de fallas que suele atribuírsele al sistema.
 *
 * Origen del ciclo: Taylor cuenta que la forma PHVA apareció después de las enseñanzas de Deming
 * en Japón y que él la consideraba distinta de su ciclo. Harolds dice que Deming desarrolló el
 * suyo a partir de Shewhart. La clase lo dice así.
 *
 * Cálculos rehechos: 48/2.400, 42/2.100 y 30/1.500 = 2 %; 120/6.000 = 2 %; 54, 30, 18, 12 y 6 de
 * 120 = 45, 25, 15, 10 y 5 %; 120 × 4 min = 8 h; prueba 1/200 = 0,5 % frente a 54/6.000 = 0,9 %.
 * Práctica: 84, 56, 30, 20 y 10 de 200 = 42, 28, 15, 10 y 5 %.
 */
import * as F from './fuentes.mjs';

export default {
  titulo: 'Aportes de Deming, Juran y Crosby a la gestión de calidad farmacéutica',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. En esta clase vas a conocer a tres personas que cambiaron la manera de trabajar en medio mundo: William Edwards Deming, Joseph Juran y Philip Crosby. No los vamos a presentar como estatuas. Los vamos a sentar en el escritorio de un jefe de farmacia que está a punto de firmar un memorando, y cada uno le va a hacer una pregunta incómoda.' },
  objetivo: 'El objetivo de esta clase es que uses una idea de Deming, una de Juran y una de Crosby para analizar un error que se repite en tu trabajo, antes de decidir a quién se le llama la atención.',
  gancho: {
    titulo: 'Un memorando sin firmar',
    texto: 'Hospital de Pereira, servicio farmacéutico, final de mes. Tres personas reempacan tabletas en dosis unitaria: cada tableta sale en su sobre, con nombre, lote y fecha. Este mes se rechazaron ciento veinte sobres antes de subir a los pisos. Emiro, el jefe, ordena los rechazos por persona. Damaris encabeza la lista con cuarenta y ocho. El memorando ya está escrito y dice «falta de atención». Falta la firma. Emiro abre la carpeta para adjuntar el registro del mes y ve una columna que no había mirado: cuántas dosis preparó cada quien.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Cuatro personas trabajan en un servicio farmacéutico. Una lee el código de una caja con un lector, otra consulta una tableta y otra toma un medicamento del estante.',
      pie: 'El error aparece en las manos de alguien. La causa puede llevar semanas en la impresora, en el turno o en la forma de pedir.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/punzones-con-tableta-pegada.webp', ancho: 654, alto: 1042,
      alt: 'Dos fotos. En la primera, la cabeza metálica de una tableteadora con varias puntas cubiertas de polvo blanco pegado. En la segunda, un grupo de tabletas diminutas, blancas y con los bordes dañados.',
      pie: 'Una máquina que hace tabletas de dos milímetros. En la primera foto, el producto quedó pegado a los punzones. En la segunda se ven las tabletas que salieron así, con los bordes dañados. El equipo no lo arregló pidiendo más cuidado. Lo arregló cambiando la fórmula y la manera de preparar la mezcla. Es una sola fórmula de losartán en desarrollo, no una regla para todas [8].',
      credito: { fuente: 'Elezaj V, Lura A, Canha L, et al. Pharmaceutics. 2022;14(3):570, figura 2', url: 'https://doi.org/10.3390/pharmaceutics14030570', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles a y b.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/blisteres-que-una-maquina-confundio.webp', ancho: 778, alto: 327,
      alt: 'Ocho fotos de blísteres plateados sobre fondo verde, ordenados por parejas de aspecto muy parecido. Debajo de cada uno está escrito el nombre del medicamento.',
      pie: 'Parejas de blísteres que un programa de reconocimiento confundió en un hospital de Taiwán. Entre ellas, atenolol con dihidroergotoxina y alprazolam con clonazepam. Si una máquina entrenada para distinguirlos se equivoca, el parecido es parte del problema. La figura no dice cuántas veces se confundieron las personas [12].',
      credito: { fuente: 'Ting HW, Chung SL, Chen CF, et al. BMC Health Serv Res. 2020;20:312, figura 4', url: 'https://doi.org/10.1186/s12913-020-05166-w', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Damaris tiene el mayor número de rechazos. ¿Eso basta para decir que es quien más se equivoca?',
      respuesta: 'No. Falta saber cuántas dosis preparó. Quien más produce suele tener más errores en número, aunque se equivoque lo mismo que los demás, o menos.',
    },
    {
      pregunta: 'De los nombres Deming, Juran y Crosby, ¿cuál te suena y con qué lo relacionas?',
      respuesta: 'Es común relacionar a Deming con el ciclo de planear, hacer, verificar y actuar, a Juran con el ochenta veinte y a Crosby con los cero defectos. Las tres son buenas pistas, y las tres se suelen contar a medias.',
    },
  ],
  objetivos: [
    'Comparar tasas de error entre personas o turnos antes de atribuir la causa a alguien.',
    'Usar el principio de Pareto para escoger por dónde empezar, sin olvidar la gravedad.',
    'Explicar qué quiso decir Crosby con hacerlo bien la primera vez y qué riesgo tiene llevarlo al extremo.',
    'Relacionar las ideas de los tres autores con lo que pide un sistema de calidad farmacéutico.',
  ],
  conceptos: [
    { icono: 'Network', termino: 'Causa del sistema', definicion: 'La que está en la forma en que se organizó el trabajo: el equipo, el método, el material, el turno. Deming insistía en corregirla en lugar de culpar a los trabajadores [1].' },
    { icono: 'RefreshCw', termino: 'Ciclo PHVA', definicion: 'Planear, hacer, verificar y actuar. En su versión de aprendizaje, el tercer paso es estudiar: se prueba un cambio en pequeño, se compara con lo que se esperaba y se decide [2].' },
    { icono: 'Layers', termino: 'Trilogía de Juran', definicion: 'Planear la calidad, controlarla y mejorarla. Son tres trabajos distintos que se necesitan entre sí [3].' },
    { icono: 'BarChart3', termino: 'Principio de Pareto', definicion: 'Unas pocas causas suelen explicar la mayor parte de un problema. Juran lo llevó a la gestión de la calidad [1].' },
    { icono: 'Target', termino: 'Cero defectos', definicion: 'La meta de prevenir el error desde su origen, sin aceptar una cuota de fallas como normal. En salud se recomienda adaptarla con cautela [4].' },
  ],
  mapa: {
    centro: 'Tres preguntas antes de firmar',
    ramas: [
      { titulo: 'Deming', icono: 'Network', nodos: ['¿Es la persona o es el sistema?', 'Medir la variación', 'Probar en pequeño'] },
      { titulo: 'Juran', icono: 'BarChart3', nodos: ['¿Por dónde empezamos?', 'Planear, controlar, mejorar', '¿Le sirve a quien lo usa?'] },
      { titulo: 'Crosby', icono: 'Target', nodos: ['¿Cuánto cuesta repetirlo?', 'Prevenir en el origen', 'Meta de proceso, no amenaza'] },
      { titulo: 'En común', icono: 'Users', nodos: ['Mirar procesos', 'Datos', 'La dirección responde'] },
    ],
  },
  secciones: [
    {
      titulo: 'Quiénes eran',
      parrafos: [
        'Deming fue un estadístico y consultor estadounidense. Llevó a la industria japonesa un método para reducir la variación en los procesos, y muchos años después, en la década de los ochenta, trabajó con Ford en su propio país [5]. Juran, ingeniero, también viajó a Japón en los años cincuenta para asesorar a gerentes e ingenieros. Allá lo escucharon antes que en Estados Unidos [3].',
        'Crosby llegó por otro camino. Desarrolló sus ideas dentro de una gran empresa, la ITT, y en 1979 fundó su propia firma para enseñarlas. Diez años después habían pasado por ella cerca de novecientas compañías [6].',
        'No pensaban igual y a veces se contradecían. Pero una revisión de su influencia en salud encuentra un piso común: mirar los sistemas y los procesos más que el desempeño individual, trabajar con datos y pensar en quien recibe el resultado, dentro y fuera de la organización [7]. Con ese piso, volvamos al escritorio de Emiro.',
      ],
    },
    {
      titulo: 'Deming pregunta: ¿es ella o es el sistema?',
      parrafos: [
        'La columna que Emiro no había mirado dice que Damaris preparó dos mil cuatrocientas dosis. Sus dos compañeros hicieron dos mil cien y mil quinientas. Cuando divide los rechazos entre las dosis, los tres dan lo mismo: dos de cada cien. Damaris tiene más errores porque hace más trabajo.',
        'Si tres personas distintas, con experiencias distintas, se equivocan en la misma proporción, lo que comparten es sospechoso. Comparten la impresora, la mesa, el método y la luz. A eso se refería Deming cuando pedía corregir los problemas del sistema en lugar de culpar a los trabajadores [1].',
        'Su manera de pensar tenía cuatro patas: entender el sistema completo, entender la variación, entender a las personas y tener una forma ordenada de aprender [5]. Emiro acaba de usar la segunda. Todo proceso varía. La pregunta útil es si alguien se sale de esa variación o si el proceso entero está dando ese resultado.',
        'Cuidado con el otro extremo. Decir que siempre es culpa del sistema también es una manera de no mirar. Si Damaris tuviera seis de cada cien y los demás dos, habría que sentarse con ella. Quizá para ayudarle, quizá para descubrir que le toca la impresora vieja.',
      ],
    },
    {
      titulo: 'Y propone: pruébalo en pequeño',
      parrafos: [
        'Damaris tiene una sospecha. La cinta de la impresora se seca hacia el final del rollo y las etiquetas salen pálidas. Propone cambiarla a la mitad. Emiro podría comprar cintas para todo el año o descartar la idea por cara. Hay un camino intermedio: probar con doscientas dosis y contar.',
        'Ese es el famoso ciclo. Se planea el cambio y se escribe qué se espera. Se hace en pequeño. Se compara lo que pasó con lo esperado. Y se decide si se adopta, se ajusta o se abandona [2].',
        'Lo conoces como PHVA, planear, hacer, verificar y actuar. La historia trae un detalle curioso. Esa versión apareció después de las enseñanzas de Deming en Japón, y él llegó a advertir que era un proceso distinto del suyo, en el que el tercer paso era estudiar [2]. Verificar suena a revisar si cumplió. Estudiar obliga a preguntarse qué aprendiste. Úsalo con el nombre que quieras, pero no te saltes esa pregunta.',
        'Tampoco basta con hacer una vuelta. Una revisión de setenta y tres estudios en salud encontró que menos de la quinta parte documentó ciclos encadenados, en los que cada prueba alimenta la siguiente [2]. Muchos equipos dicen que usan el ciclo y en realidad hicieron un cambio y ya.',
      ],
    },
    {
      titulo: 'Juran pregunta: ¿por dónde empiezas y para quién?',
      parrafos: [
        'Emiro vuelve a ordenar los ciento veinte rechazos, ahora por motivo. Etiqueta ilegible, cincuenta y cuatro. Sello abierto, treinta. Los otros tres motivos se reparten el resto. Con dos causas explica el setenta por ciento. Eso es un Pareto, la herramienta que Juran llevó a la calidad: unas pocas causas pesan más que todas las demás juntas [1]. Eso sí, frecuente no quiere decir grave. El riesgo junta las dos cosas: qué tan probable es que algo ocurra y cuánto daño haría [9].',
        'Juran agregó una pregunta que evita muchos errores de escritorio. Definía la calidad como la aptitud para el uso, y también como la ausencia de deficiencias [3]. Aptitud para el uso significa que el producto le sirve a quien lo recibe. Una etiqueta puede pasar la revisión en la farmacia, con buena luz, y ser imposible de leer a las tres de la mañana, junto a la cama de un paciente dormido. La enfermera del turno de la noche es parte de la definición.',
        'También dividió el trabajo en tres: planear, controlar y mejorar [3]. La mayoría de los servicios vive en el segundo. Cuenta rechazos, llena formatos, reporta el porcentaje. Un estudio en hospitales australianos señala justo ese desequilibrio, el énfasis excesivo en controlar, y encontró más compromiso del personal donde se planeó la calidad como una estrategia de toda la organización [10]. Emiro llevaba un año controlando. No había mejorado nada.',
      ],
    },
    {
      titulo: 'Crosby pregunta: ¿cuánto cuesta hacerlo dos veces?',
      parrafos: [
        'Repetir un sobre toma unos cuatro minutos. Por ciento veinte, son ocho horas. Cada mes, el servicio paga una jornada completa por rehacer lo que ya había hecho, y nadie la ve porque está repartida en ratos.',
        'Ese es el punto de Crosby. Decía que la calidad es gratis, aunque no es un regalo. Lo que cuesta son las cosas sin calidad, todo lo que toca hacer porque no salió bien la primera vez [11]. No quería decir que mejorar no cueste dinero. Quería decir que ya lo estás pagando, y en la parte equivocada.',
        'De ahí viene su meta de cero defectos. Bien entendida, es una forma de diseñar: que el error no pueda ocurrir, o que salte a la vista antes de avanzar. Separar en estantes distintos dos blísteres casi iguales es más eficaz que pedirle a alguien que se fije mejor.',
        'Mal entendida, es una amenaza. Si en una cartelera pones cero errores y miras feo a quien reporta uno, vas a tener cero reportes. Una revisión sobre errores de medicación concluye que la idea de prevenir en el origen sirve, pero que en salud hay que adaptarla y tratarla con cautela [4]. La meta de cero se le pone al proceso. A la persona se le pide que avise.',
      ],
    },
    {
      titulo: 'Lo que quedó de los tres en tu trabajo',
      parrafos: [
        'Quizá nunca leas un libro de ellos, pero trabajas con sus ideas. La guía ICH Q10, que propone el sistema de calidad para la industria, pide vigilar el desempeño de los procesos, corregir y prevenir, controlar los cambios y hacer que la dirección revise los resultados [13]. En Colombia, la Resolución 1403 les pide a los servicios farmacéuticos seguir, analizar y medir sus procesos, y actuar para mejorarlos [14]. No los nombra. Se nota de dónde viene la conversación.',
        'Emiro rompió el memorando. En la prueba, cambiar la cinta a la mitad del rollo dejó una sola etiqueta ilegible en doscientas dosis. Antes salía casi una de cada cien. Es buena señal, todavía no una prueba, y por eso la van a repetir con más dosis antes de cambiar el procedimiento.',
        'A Damaris le quedó otra tarea. Desde ahora anota el motivo del rechazo, no el nombre de quien preparó el sobre. Fue la persona con más errores del mes. Resultó ser la que más sabía de la impresora.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Los mismos rechazos, con la columna que faltaba',
      alt: 'Damaris tuvo 48 rechazos en 2.400 dosis, y sus compañeros 42 en 2.100 y 30 en 1.500: los tres tienen una tasa del 2 %.',
      columnas: ['Quién preparó', 'Dosis', 'Rechazos', 'Tasa'],
      filas: [
        ['Damaris', '2.400', '48', '**2 %**'],
        ['Compañero 1', '2.100', '42', '**2 %**'],
        ['Compañero 2', '1.500', '30', '**2 %**'],
        ['Total', '6.000', '120', '**2 %**'],
      ],
      nota: 'La tasa es rechazos dividido entre dosis, por cien. Los datos son inventados para la clase.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Pareto de los 120 rechazos del mes',
      alt: 'La etiqueta ilegible causa el 45 % de los rechazos y el sello abierto el 25 %; entre las dos suman el 70 %.',
      eje: 'Número de sobres rechazados por motivo.',
      barras: [
        { etiqueta: 'Etiqueta ilegible', valor: 54, rotulo: '54 (45 %)', tono: 'alto' },
        { etiqueta: 'Sello abierto', valor: 30, rotulo: '30 (25 %)', tono: 'alto' },
        { etiqueta: 'Tableta partida', valor: 18, rotulo: '18 (15 %)', tono: 'normal' },
        { etiqueta: 'Lote sin anotar', valor: 12, rotulo: '12 (10 %)', tono: 'normal' },
        { etiqueta: 'Otros', valor: 6, rotulo: '6 (5 %)', tono: 'normal' },
      ],
      nota: 'Pareto dice qué es más frecuente. No dice qué es más grave: eso lo tienes que preguntar aparte.',
      fuente: 'datos inventados para el caso de esta clase.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Antes de llamarle la atención a alguien',
      alt: 'Primero comparas tasas, luego buscas la causa más frecuente o más grave y al final pruebas un cambio en pequeño.',
      preguntas: [
        { pregunta: '¿La tasa de esta persona se sale de la de los demás?', respuestas: [
          { cuando: 'No', hacer: 'Busca qué comparten todos: equipo, método, material, turno.', tono: 'bien', sigue: true },
          { cuando: 'Sí', hacer: 'Habla con ella y mira en qué se diferencia su puesto o su entrenamiento.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Hay un motivo que concentre los errores o que sea grave?', respuestas: [
          { cuando: 'Es grave, aunque ocurra poco', hacer: 'Atiéndelo primero.', tono: 'alto', sigue: true },
          { cuando: 'Es frecuente', hacer: 'Empieza por ese y calcula cuánto cuesta repetirlo.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿La causa que sospechas se puede probar en pequeño?', respuestas: [
          { cuando: 'Sí', hacer: 'Prueba, compara con lo esperado y decide.', tono: 'bien' },
          { cuando: 'No', hacer: 'Reúne más datos antes de cambiar el procedimiento.', tono: 'normal' },
        ] },
      ],
      nota: 'Guía nuestra. Combina una pregunta de cada autor.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Cero reportes no es cero errores',
      texto: 'Si los reportes caen de golpe después de una campaña, compáralos con otra fuente: devoluciones, quejas, inventario. Si esa otra fuente no bajó, la gente dejó de contar.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'En otro mes, el turno de la noche tuvo 20 rechazos en 500 dosis y el de la mañana 40 en 2.000. ¿Qué concluyes?',
      opciones: [
        { texto: 'Que la mañana necesita refuerzo, porque duplica los rechazos de la noche.', correcta: false, retro: 'Duplica el número, pero con cuatro veces más dosis. Su tasa es del 2 %.' },
        { texto: 'Que la noche tiene el doble de tasa y conviene mirar qué cambia ahí.', correcta: true, retro: 'Es 4 % contra 2 %. Eso no señala a nadie todavía. Puede ser la luz, el cansancio o que una sola persona atienda todo.' },
        { texto: 'Que los dos turnos se comportan igual y el problema es del equipo.', correcta: false, retro: 'Serían iguales si las tasas coincidieran. Aquí la noche se sale de lo que hace la mañana.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'En los «otros» hay un sobre con el medicamento equivocado. Uno solo en todo el mes. ¿Qué haces con él?',
      opciones: [
        { texto: 'Lo dejas para después, porque Pareto manda empezar por las etiquetas.', correcta: false, retro: 'Pareto ordena por frecuencia. Un medicamento equivocado puede hacer daño aunque ocurra una vez.' },
        { texto: 'Lo sumas a las etiquetas ilegibles, para que el gráfico lo muestre.', correcta: false, retro: 'Son errores distintos, con causas distintas. Mezclarlos esconde el más peligroso.' },
        { texto: 'Lo investigas aparte y ya, por lo que pudo causarle a un paciente.', correcta: true, retro: 'El riesgo combina qué tan probable es algo con qué tan grave sería. Un solo caso grave puede ir antes que cincuenta leves [9].' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'La gerencia dice: «Mejorar la calidad cuesta mucho». ¿Cómo respondería Crosby?',
      opciones: [
        { texto: 'Mostrando cuánto se gasta hoy en rehacer lo que salió mal.', correcta: true, retro: 'Ese era su argumento: lo que cuesta es no hacerlo bien la primera vez [11]. Las ocho horas al mes ya se están pagando.' },
        { texto: 'Diciendo que la calidad no necesita ninguna inversión.', correcta: false, retro: 'Es una lectura literal de «la calidad es gratis». Prevenir pide recursos. La idea es que cuesta menos que repetir.' },
        { texto: 'Proponiendo que se acepte un pequeño porcentaje de fallas.', correcta: false, retro: 'Es lo contrario de su meta. No quería una cuota de errores aceptada de antemano.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Practica del lado del paciente', texto: 'La aptitud para el uso se aprende hablando con quien usa el medicamento. Este examen te pone en situaciones de atención farmacéutica.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
    { titulo: 'De la idea a la acción correctiva', texto: 'Si quieres aprender a investigar causas y a cerrar acciones que duren, este curso trabaja desviaciones paso a paso.', boton: 'Ver el curso de CAPA', ruta: '/curso-de-gestion-de-desviaciones-y-capa' },
  ],
  ejemploResuelto: {
    titulo: 'Qué escribe Emiro en lugar del memorando',
    enunciado: 'Tienes los datos del mes: 6.000 dosis, 120 rechazos, la producción de cada persona y los motivos. La dirección pide un informe de media página con una sola propuesta. ¿Cómo llegas a ella?',
    pasos: [
      { titulo: 'Convierte números en tasas', accion: '48 ÷ 2.400 = 2 %. 42 ÷ 2.100 = 2 %. 30 ÷ 1.500 = 2 %.', porque: 'Sin la producción no puedes comparar. Con ella desaparece la única razón que tenía el memorando.' },
      { titulo: 'Busca dónde se amontonan', accion: 'Etiqueta ilegible y sello abierto: 54 + 30 = 84. Son el 70 % de 120.', porque: 'Una propuesta sobre dos causas se puede cumplir. Una sobre cinco se queda en el papel.' },
      { titulo: 'Revisa si algo raro es grave', accion: 'Lees uno por uno los 6 rechazos marcados como «otros».', porque: 'Ahí puede esconderse un medicamento equivocado. No va en la fila del Pareto, va primero.' },
      { titulo: 'Ponle precio a no hacer nada', accion: '120 × 4 minutos = 480 minutos, 8 horas al mes.', porque: 'La dirección entiende rápido una jornada perdida. Es el argumento de Crosby, con cifras del propio servicio [11].' },
      { titulo: 'Propón una prueba, no una compra', accion: 'Cambiar la cinta a la mitad del rollo en 200 dosis y comparar con el 0,9 % de etiquetas ilegibles del mes.', porque: '54 de 6.000 es 0,9 %. Escribir la meta antes de probar evita que después cualquier resultado parezca bueno [2].' },
    ],
    conclusion: 'El informe tiene una propuesta, un costo y una fecha para saber si funcionó. No tiene nombres propios. El memorando habría tenido uno, y la impresora seguiría igual.',
  },
  practica: {
    titulo: 'Las devoluciones de los pisos', objetivo: [1, 2],
    enunciado: 'Ahora mira lo que devuelven los pisos del mismo hospital. En el mes hubo 200 devoluciones: cantidad errada, 84; presentación cambiada, 56; dosis sin nombre del paciente, 30; entrega tarde, 20; otras, 10. Pediatría devolvió 40 de 800 dosis recibidas. Medicina interna devolvió 100 de 5.000.',
    preguntas: [
      '¿Qué dos motivos concentran el problema y qué porcentaje suman?',
      '¿Cuál atenderías primero, y por qué podría no ser el más frecuente?',
      '¿Qué servicio necesita que lo visites antes, pediatría o medicina interna?',
    ],
    pistas: [
      'Divide cada motivo entre 200. Los dos primeros son fáciles de sumar.',
      'Imagina cada error junto a la cama de un paciente. ¿Cuál puede terminar en la persona equivocada?',
      'No compares 40 con 100. Compara las tasas.',
    ],
    solucion: [
      '**Los más frecuentes.** Cantidad errada, 42 %, y presentación cambiada, 28 %. Suman el 70 %.',
      '**El que va primero.** La dosis sin nombre, aunque solo sea el 15 %. Puede llegarle a otro paciente. La frecuencia te dice dónde está el trabajo, la gravedad te dice dónde está el peligro [9].',
      '**El servicio.** Pediatría devolvió 40 de 800, el 5 %. Medicina interna, 100 de 5.000, el 2 %. Vas primero a pediatría, y vas a preguntar qué tienen de distinto sus pedidos, no a buscar quién falla.',
      'Fíjate en que usaste a los tres sin nombrarlos: comparaste tasas, ordenaste causas y pensaste en quien recibe.',
    ],
  },
  caso: {
    titulo: 'La cartelera de los cero errores', objetivo: [3, 4],
    contexto: 'La dirección del hospital lee sobre cero defectos y manda poner una cartelera en la farmacia: «Días sin error». Cada reporte la devuelve a cero, a la vista de todos. Al mes siguiente los rechazos registrados bajan de 120 a 18. Los pisos devuelven las mismas dosis que antes. La dirección felicita al equipo y quiere llevar la cartelera a otros servicios.',
    pregunta: '¿Qué le dices a la dirección?',
    opciones: [
      { texto: 'Que la cartelera funcionó y conviene llevarla ya a los demás servicios del hospital.', correcta: false, retro: 'Si los errores hubieran bajado, bajarían también las devoluciones. Lo que bajó fue el registro.' },
      { texto: 'Que se dejó de reportar, y que la meta de cero va en el proceso y no en la cara de la gente.', correcta: true, retro: 'Dos fuentes que no coinciden muestran el silencio. La idea de prevenir en el origen sirve, pero en salud pide adaptación y cautela [4].' },
      { texto: 'Que hay que sancionar a quien oculte errores, para que la cartelera vuelva a ser confiable.', correcta: false, retro: 'Agregaría una segunda razón para callar. Además, ya sabes que las tasas del equipo eran iguales.' },
      { texto: 'Que Crosby estaba equivocado y lo correcto es aceptar una cuota de errores al mes.', correcta: false, retro: 'Falló la manera de aplicarlo. Diseñar el trabajo para que el error no ocurra sigue siendo una buena meta.' },
    ],
  },
  errores: [
    { error: 'Comparar personas por el número de errores.', correccion: 'Divide siempre entre lo que cada una hizo. Después compara.' },
    { error: 'Atender solo la barra más alta del Pareto.', correccion: 'Antes de empezar, busca lo grave entre lo poco frecuente. El riesgo combina probabilidad y gravedad [9].' },
    { error: 'Llamar PHVA a cualquier cambio que se hizo una vez.', correccion: 'Hay ciclo cuando escribiste qué esperabas, lo comparaste con lo que pasó y eso cambió tu siguiente paso [2].' },
    { error: 'Usar «cero defectos» como lema para exigirle a la gente.', correccion: 'Es una meta para el diseño del proceso. A las personas se les pide que reporten sin miedo.' },
    { error: 'Citar «la calidad es gratis» para no invertir.', correccion: 'Crosby hablaba del dinero que ya se pierde al repetir el trabajo [11]. Prevenir sí necesita recursos.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Una auxiliar tiene 15 errores en 300 entregas y otra 25 en 1.000. ¿Con cuál hablas primero y para qué?', respuesta: 'Con la primera: 5 % frente a 2,5 %. Para entender en qué se diferencia su puesto, su entrenamiento o su turno. No para sancionarla.' },
    { objetivo: 2, pregunta: '¿Qué te dice un Pareto y qué no te dice?', respuesta: 'Te dice qué causas son más frecuentes. No te dice cuáles son más graves ni por qué ocurren.' },
    { objetivo: 3, pregunta: '¿Qué significa que «la calidad es gratis, pero no es un regalo»?', respuesta: 'Que prevenir se paga con lo que deja de gastarse en repetir, botar y corregir. No llega sola: hay que trabajarla.' },
    { objetivo: 4, pregunta: 'De la trilogía de Juran, ¿qué parte suele faltar cuando un servicio solo reporta porcentajes?', respuesta: 'La planeación y la mejora. Reportar es controlar: muestra dónde estás, pero no cambia nada por sí mismo.' },
    { objetivo: 4, pregunta: '¿Dónde ves hoy la huella de estos autores en una norma o guía farmacéutica?', respuesta: 'En la exigencia de medir los procesos, corregir y prevenir, controlar los cambios y llevar los resultados a la dirección.' },
  ],
  resumen: [
    'Deming: antes de señalar a alguien, compara tasas. Si todos fallan igual, la causa está en lo que comparten.',
    'El ciclo sirve cuando escribes qué esperas, pruebas en pequeño y aprendes de la diferencia.',
    'Juran: unas pocas causas explican casi todo, la calidad se mide en quien la usa y controlar no reemplaza a mejorar.',
    'Crosby: rehacer cuesta más que prevenir. La meta de cero es para el proceso, nunca una amenaza para quien reporta.',
    'Frecuente y grave son preguntas distintas. Haz las dos.',
  ],
  referencias: [
    F.harolds,
    F.taylor,
    F.alba,
    F.cooper,
    F.wagstaff,
    F.crosby,
    F.verhey,
    F.elezaj,
    F.q9('Sección 4, evaluación del riesgo, y sección 7, definición de riesgo'),
    F.balding,
    F.schmele,
    F.ting,
    F.q10('Sección 3.2'),
    F.res1403('Artículo 17'),
  ],
  keywords: [
    'aportes de Deming a la calidad', 'trilogía de Juran', 'Crosby cero defectos', 'principio de Pareto farmacia',
    'ciclo PHVA Deming', 'gestión de calidad farmacéutica', 'aptitud para el uso', 'errores de reempaque unidosis',
  ],
};
