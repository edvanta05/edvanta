/**
 * Clase 22. Fuentes leídas: ICH Q10 completa; Resolución 1160 de 2016, Anexo 1,
 * numerales 1 y 2, y Anexo 3; Resolución 1403 de 2007, artículo 17; Agkavanaki 2026
 * en texto completo; Mahmood 2026 y Bahlmann 2025 en las partes citadas.
 * ISO: solo extractos de sus documentos públicos.
 *
 * El caso de Rionegro y sus cifras son inventados. Cálculos rehechos aparte:
 *   trabajo 1+1+1+1+2+2+1 = 9 días; espera 1+5+2+3+4+2 = 17; total 26.
 *   9/26 = 34,6 %; 17/26 = 65,4 %; 5/17 = 29,4 %; sin la espera de 5 días, 21 días.
 *   Práctica: trabajo 1+3+1 = 5; espera 2+5+2 = 9; total 14; 5/14 = 35,7 %; 9/14 = 64,3 %.
 *   Mahmood 2026: 92 + 228 = 320 fotos de tabletas defectuosas, de 640 (50 %).
 */
import { Q10, R1160, R1403, ISO_USO, ISO_PROCESOS, AGKAVANAKI, MANNION, MAHMOOD, revista } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: gestionar la calidad con procesos y datos',
  estiloCitas: 'vancouver',
  duracion: 20,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Empezamos una unidad muy práctica. En las próximas clases vas a hacer tres cosas con tus manos: caracterizar un proceso, escribir la ficha de un indicador y redactar el acta de una revisión por la dirección. Son documentos que casi toda empresa tiene, y que muchas veces nadie usa. Hoy vemos para qué sirven, con la historia de un lote que se perdió sin salir de la planta.' },
  objetivo: 'Al terminar, vas a poder mirar un problema de calidad como un recorrido completo, y no como la falla de un área. También sabrás qué dato pedir antes de proponer una solución.',
  gancho: {
    titulo: 'Todos cumplieron y el lote llegó tarde',
    texto: 'Rionegro, Antioquia. Eliana trabaja en planeación de un laboratorio de tabletas y tiene un cliente molesto en la línea: el pedido va diez días tarde. Llama a producción. «Nosotros comprimimos en un día, como siempre». Llama a control de calidad. «Analizamos en dos días, dentro de la meta». Llama a empaque, a almacén, a documentación. Todos cumplieron. Eliana cuelga, mira el calendario y hace una cuenta sencilla. Desde que se pesaron las materias primas hasta que el lote quedó liberado pasaron 26 días. ¿Dónde estuvo ese lote, si ningún área lo tuvo más de dos?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/casos-clinicos.webp', ancho: 1920, alto: 815,
      alt: 'Dos profesionales de bata blanca revisan juntos una hoja, de pie en un corredor iluminado.',
      pie: 'Cada área conoce su parte. La pregunta de esta unidad es quién mira el recorrido entero.',
    },
    revista('granulador-humedo-continuo-de-laboratorio', 2,
      'Dibujo del interior de un granulador, foto de su eje con paletas metálicas y foto del equipo completo, con un balde debajo de la salida.',
      'Un granulador pequeño, de laboratorio. Arriba a la izquierda, un dibujo de cómo trabaja: entra polvo, marcado con la letra S, y entra líquido, con la L; el motor es la M. Debajo, el eje con sus paletas. A la derecha, el equipo completo. Todo esto es un equipo, y un equipo no es un proceso. Le faltan la persona que lo opera, las condiciones acordadas, el granulado que cumple y alguien que lo reciba.'),
    revista('tabletas-con-defectos-y-sin-defectos', 4,
      'Diez tabletas de varios colores. Las cinco de arriba están partidas, manchadas, ásperas o agrietadas. Las cinco de abajo se ven enteras.',
      'Arriba, cinco tabletas con defectos visibles: una grieta, una mancha, una superficie áspera. Abajo, cinco que se ven bien. La foto muestra qué aspecto tiene un defecto. No dice cuántas tabletas defectuosas hay en un lote: los autores reunieron la mitad de sus 640 imágenes con defectos a propósito, y muchos los hicieron a mano. Tampoco dice si las de abajo cumplen por dentro.'),
  ],
  activacion: [
    { pregunta: 'Piensa en el último retraso o error de tu trabajo. ¿A quién se le preguntó primero: a un área o a todo el recorrido?', respuesta: 'Casi siempre se le pregunta a un área. Es natural, porque así está dibujada la empresa. El problema es que muchos errores nacen en la entrega de una a otra.' },
    { pregunta: '¿Qué dato de tu trabajo se reporta cada mes y nunca ha cambiado una decisión?', respuesta: 'Guárdalo. En la clase de indicadores vas a decidir si se corrige o se retira.' },
  ],
  objetivos: [
    'Distinguir un proceso de un área, un equipo y un procedimiento.',
    'Calcular qué parte de un recorrido es trabajo y qué parte es espera.',
    'Reconocer qué exige la norma colombiana sobre procesos y qué es recomendación.',
    'Elegir el dato que hace falta antes de proponer una solución.',
  ],
  conceptos: [
    { icono: 'Workflow', termino: 'Proceso', definicion: 'Actividades conectadas que toman unas entradas y entregan un resultado previsto [1].' },
    { icono: 'Building2', termino: 'Área', definicion: 'Grupo de personas dentro del organigrama. Un proceso suele cruzar varias.' },
    { icono: 'Gauge', termino: 'Indicador de desempeño', definicion: 'Valor medible que muestra si se logra un objetivo de calidad. En algunos países lo llaman métrica [2].' },
    { icono: 'Users', termino: 'Revisión por la dirección', definicion: 'Evaluación periódica en la que la alta dirección mira el sistema de calidad y decide [2].' },
    { icono: 'Timer', termino: 'Tiempo de ciclo', definicion: 'Lo que tarda un recorrido de principio a fin, con el trabajo y las esperas.' },
  ],
  mapa: {
    centro: 'Procesos y datos',
    ramas: [
      { titulo: 'Mirar', icono: 'Route', nodos: ['El recorrido completo', 'Entradas y salidas', 'Las entregas entre áreas'] },
      { titulo: 'Describir', icono: 'FileText', nodos: ['Mapa de procesos', 'Caracterización', 'Dueño con nombre'] },
      { titulo: 'Medir', icono: 'Gauge', nodos: ['Fórmula clara', 'Meta con sentido', 'Quién reacciona'] },
      { titulo: 'Decidir', icono: 'Users', nodos: ['Revisión por la dirección', 'Acta con acciones', 'Verificar el efecto'] },
    ],
  },
  secciones: [
    {
      titulo: 'Diecisiete días en ninguna parte',
      parrafos: [
        'Eliana hizo lo que nadie había hecho. Tomó el registro del lote y anotó, para cada paso, la fecha en que entró y la fecha en que salió. Ese papel ya existía. Solo faltaba leerlo de corrido.',
        'Sumó los días de trabajo: pesar, granular, comprimir, recubrir, empacar, analizar y revisar documentos. Le dieron **nueve días**. Los otros **diecisiete**, el lote estuvo quieto. La espera más larga fue la del granulado: cinco días en un cuarto, aguardando a que se desocupara la tableteadora.',
        'Ahí está el truco de la historia. Las áreas no mintieron. Cada una midió su propio tramo, y su tramo estaba bien. Pero el lote pasó casi dos terceras partes de su vida **entre** un área y otra. Y ese espacio no era de nadie.',
        'Tampoco es solo un asunto de puntualidad. Un granulado que espera puede ganar o perder humedad, y eso se nota después en la tableta. Si nadie es responsable de la espera, nadie se pregunta cuánto puede durar.',
        'La guía ICH Q10 apunta justo a ese lugar. Propone que la empresa identifique sus procesos, y también **su secuencia, sus conexiones y lo que depende de qué** [2]. No basta con tener buenas piezas. Hay que mirar cómo se tocan.',
      ],
    },
    {
      titulo: 'Qué es un proceso y qué no',
      parrafos: [
        'Usamos la palabra para todo, así que vamos a afinarla. ISO, la organización que publica la norma 9001, lo explica más o menos así: un proceso es un conjunto de actividades conectadas que **usa unas entradas para entregar un resultado previsto** [1]. Las entradas pueden ser cosas, como un granulado, o información, como una orden de producción.',
        'Con esa idea en la mano, descartemos tres confusiones. Una tableteadora no es un proceso: es un recurso. El área de producción tampoco: es un grupo de personas. Y un procedimiento escrito es la descripción de cómo se hace una parte del trabajo, no el trabajo.',
        'Hagamos una prueba rápida. Pregunta: ¿qué recibe, qué entrega y quién lo está esperando? Si puedes contestar las tres, tienes un proceso. Compresión pasa la prueba. Recibe un granulado aprobado, entrega tabletas sin recubrir, y la siguiente etapa las espera.',
        'Fíjate en la última pregunta, la de quién espera. Es la que más se olvida. Un proceso siempre trabaja **para alguien**. A veces es el paciente. La mayoría de las veces es un colega que está tres puertas más allá.',
        '¿Y de qué tamaño es un proceso? Del que te sirva para trabajar. «Fabricar tabletas» es un proceso, y «comprimir» también, dentro del primero. Es como un mapa: puedes ver el país o el barrio. Eliana necesitó las dos vistas. Con la grande encontró la espera. Con la pequeña entendió por qué ocurría.',
      ],
    },
    {
      titulo: 'Lo que la norma pide en Colombia',
      parrafos: [
        'Ahora, una distinción que te va a evitar discusiones. ¿Trabajar por procesos es obligatorio? Depende de dónde estés.',
        'Si trabajas en un laboratorio que fabrica medicamentos, te rige la Resolución 1160 de 2016. Su manual exige que los procesos de fabricación estén **claramente definidos y se revisen de forma sistemática**. También que la eficacia del sistema de calidad se vigile [3]. No te impone un mapa de procesos con ese nombre.',
        'Si trabajas en un servicio farmacéutico, la norma es más directa. La Resolución 1403 de 2007 dice que su sistema de calidad adopta un enfoque **basado en los procesos**. Pide identificar los que son estratégicos y críticos, su secuencia, cómo interactúan y cómo se miden. Y aclara que cumplirlo es obligatorio [4].',
        'Las guías internacionales van un paso más allá, pero como recomendación. ICH Q10 sugiere mapas y diagramas de flujo porque ayudan a que cualquiera entienda el sistema [2]. ISO invita a preguntarse, para cada proceso, qué debe lograr, qué recibe, qué entrega, con cuáles se conecta **y quién responde por él** [5].',
        'Así que, cuando alguien te diga «eso lo exige la norma», pide el nombre de la norma. A veces la exigencia existe. A veces es una buena idea que se volvió costumbre.',
      ],
    },
    {
      titulo: 'De la impresión al dato',
      parrafos: [
        'Volvamos a la llamada de Eliana. Si ella hubiera dicho «los lotes se demoran mucho», habría recibido cinco excusas. Dijo «el granulado esperó cinco días», y la conversación cambió. Eso hace un dato: **quita la discusión sobre si hay problema y abre la de qué hacer**.',
        'Pero un dato suelto también engaña. Imagina que te muestran fotos de tabletas y la mitad tiene defectos. ¿El producto es malo? No puedes saberlo. En un estudio reciente reunieron 640 fotos así, mitad y mitad, para entrenar un programa de computador. De las 320 defectuosas, 228 las hicieron farmacéuticos a mano [6]. Contaron muchos defectos porque los fabricaron.',
        'La lección sirve para cualquier informe. Antes de creerle a un número, pregunta **sobre cuántos** y **cómo se escogieron**. Cinco días de espera, ¿en un lote o en todos? ¿En el mes de mantenimiento o en uno normal?',
        'Por eso un indicador serio dice de dónde sale: qué se cuenta, sobre qué total, en qué período y qué se deja por fuera. Con eso, dos personas que miran los mismos registros llegan al mismo número [7]. En la cuarta clase de la unidad vas a escribir uno completo.',
      ],
    },
    {
      titulo: 'Del dato a la decisión',
      parrafos: [
        'Falta el último tramo, y es el que más se rompe. Muchas empresas tienen procesos dibujados e indicadores en colores. Lo que no tienen es **a alguien que decida** con ellos.',
        'Q10 lo resuelve con una pieza concreta: la revisión por la dirección. De forma periódica, quienes mandan miran los indicadores, los reclamos, las auditorías y los cambios. Y salen con decisiones: qué se mejora, con qué recursos y cómo se comunica [2]. Sin esa parte, medir es coleccionar números.',
        'Eliana lo vivió. Llevó su hoja a la reunión del mes. El gerente quiso comprar otra tableteadora esa misma tarde. Ella pidió una semana y revisó diez lotes. En ocho, la espera coincidía con el mismo motivo: tres productos distintos programados para el mismo día, con una limpieza completa entre uno y otro. No faltaba una máquina. **Faltaba alguien que programara mirando toda la ruta.**',
        'Nombraron a una persona responsable del recorrido entero. No le dieron un área nueva. Le dieron autoridad para mover el orden de los lotes, y un número para saber si estaba funcionando.',
        'Una advertencia antes de seguir. Medir también puede salir mal. Cuando un número se convierte en premio o en castigo, hay quien aprende a cuidar el número y no el trabajo. Está documentado en hospitales ingleses: metas que bajaron las listas de espera y, a la vez, **empujaron a algunos a maquillar los datos** [8]. En esta unidad vas a aprender a diseñar indicadores que no inviten a eso.',
        'Ese es el camino de la unidad. Primero vas a mirar el proceso, después a describirlo, luego a medirlo y al final a llevarlo a la mesa donde se decide. En la próxima clase abrimos la primera pieza: qué entra, qué sale y quién responde.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1,
      titulo: 'El recorrido del lote de Rionegro',
      alt: 'De los 26 días del lote, 9 fueron de trabajo y 17 de espera; la más larga, 5 días, fue antes de comprimir.',
      hitos: [
        { cuando: 'Días 1 y 2', titulo: 'Pesaje', texto: 'Un día de trabajo y uno de espera.', tono: 'bien' },
        { cuando: 'Día 3', titulo: 'Granulación y secado', texto: 'Un día de trabajo.', tono: 'bien' },
        { cuando: 'Días 4 a 8', titulo: 'Granulado quieto', texto: 'Cinco días esperando la tableteadora.', tono: 'alto' },
        { cuando: 'Días 9 a 11', titulo: 'Compresión', texto: 'Un día de trabajo y dos de espera.', tono: 'alerta' },
        { cuando: 'Días 12 a 15', titulo: 'Recubrimiento', texto: 'Un día de trabajo y tres de espera antes de empacar.', tono: 'alerta' },
        { cuando: 'Días 16 y 17', titulo: 'Empaque', texto: 'Dos días de trabajo.', tono: 'bien' },
        { cuando: 'Días 18 a 23', titulo: 'Laboratorio', texto: 'Cuatro días de espera en el estante de muestras y dos de análisis.', tono: 'alerta' },
        { cuando: 'Días 24 a 26', titulo: 'Documentos', texto: 'Dos días sobre un escritorio y uno de revisión. Lote liberado.', tono: 'alerta' },
      ],
      fuente: 'caso construido para la clase. Las cifras son inventadas.',
    },
    {
      tipo: 'grafico', despuesDe: 1,
      titulo: 'Dónde esperó el lote',
      alt: 'La espera más larga fue antes de comprimir, con 5 días, seguida de la del laboratorio, con 4.',
      eje: 'Días de espera antes de cada paso.',
      barras: [
        { etiqueta: 'Antes de granular', valor: 1, rotulo: '1 día', tono: 'normal' },
        { etiqueta: 'Antes de comprimir', valor: 5, rotulo: '5 días', tono: 'alto' },
        { etiqueta: 'Antes de recubrir', valor: 2, rotulo: '2 días', tono: 'normal' },
        { etiqueta: 'Antes de empacar', valor: 3, rotulo: '3 días', tono: 'normal' },
        { etiqueta: 'Antes de analizar', valor: 4, rotulo: '4 días', tono: 'alerta' },
        { etiqueta: 'Antes de revisar documentos', valor: 2, rotulo: '2 días', tono: 'normal' },
      ],
      nota: 'Suman 17 días. Ninguna de estas barras aparecía en los informes de las áreas.',
      fuente: 'caso construido para la clase. Las cifras son inventadas.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: '¿Obligación o recomendación?',
      alt: 'En Colombia el enfoque por procesos obliga a los servicios farmacéuticos; para los laboratorios se exigen procesos definidos y revisados.',
      columnas: ['Documento', 'A quién aplica', 'Qué dice sobre procesos', 'Fuerza'],
      filas: [
        ['Resolución 1160 de 2016 [3]', 'Laboratorios fabricantes', 'Procesos definidos con claridad y revisados; eficacia del sistema vigilada', '**Obliga**'],
        ['Resolución 1403 de 2007 [4]', 'Servicios farmacéuticos', 'Sistema de calidad basado en procesos: secuencia, interacción, medición', '**Obliga**'],
        ['ICH Q10 [2]', 'Industria farmacéutica', 'Identificar procesos y sus conexiones; mapas y flujos como ayuda', 'Recomienda'],
        ['ISO 9001 [5]', 'Cualquier organización', 'Trabajar con enfoque por procesos', 'Obliga solo a quien decide adoptarla'],
      ],
      nota: 'Es un resumen nuestro. Para responder en una inspección, lee el numeral completo.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'La pregunta que cambia la reunión',
      texto: 'En lugar de «¿quién falló?», pregunta «¿en qué entrega se perdió?». La primera busca una persona. La segunda encuentra el proceso.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'En una reunión alguien dice: «Nuestro proceso es la nevera de vacunas». ¿Qué le aclaras?',
      opciones: [
        { texto: 'Tiene razón, porque sin la nevera no habría forma de conservarlas.', correcta: false, retro: 'Que algo sea indispensable no lo vuelve proceso. La nevera es un recurso que el proceso usa.' },
        { texto: 'El proceso es conservarlas: recibe, vigila y entrega vacunas aptas.', correcta: true, retro: 'Hay entrada, actividades, resultado y alguien que lo espera. La nevera ayuda, pero no responde por nada.' },
        { texto: 'El proceso es el procedimiento donde está escrito cómo usar la nevera.', correcta: false, retro: 'El procedimiento describe el trabajo. Puedes tenerlo impecable y conservar mal las vacunas.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Te informan que «el 50 % de las tabletas revisadas tenía defectos». ¿Qué preguntas primero?',
      opciones: [
        { texto: 'Quién operaba la tableteadora ese día y en qué turno estaba.', correcta: false, retro: 'Todavía no sabes si el número representa al lote. Buscar a la persona antes que el dato suele terminar mal.' },
        { texto: 'Cuántas revisaron y cómo escogieron las que revisaron.', correcta: true, retro: 'Si apartaron las que se veían mal, el 50 % no dice nada del lote. Primero se entiende el dato y después se investiga.' },
        { texto: 'Cuánto cuesta el lote, para saber si vale la pena rechazarlo.', correcta: false, retro: 'El costo no cambia si el producto cumple o no. Y todavía falta saber qué representa ese porcentaje.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa el sistema antes de medirlo', texto: 'Si vienes directo a esta unidad, esta lectura te da el marco: qué es un sistema de gestión de calidad y qué piezas tiene.', boton: 'Leer el artículo', ruta: '/articulos/que-es-un-sistema-de-gestion-de-calidad' },
    { titulo: 'Mide con qué llegas a la unidad', texto: 'Resuelve el examen de calidad farmacéutica y guarda tu resultado. Al terminar las siete clases, lo repites y comparas.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La cuenta de Eliana, paso a paso',
    enunciado: 'El lote tuvo siete pasos de trabajo: pesaje, 1 día; granulación, 1; compresión, 1; recubrimiento, 1; empaque, 2; análisis, 2; revisión de documentos, 1. Entre ellos hubo seis esperas: 1, 5, 2, 3, 4 y 2 días. ¿Qué parte del recorrido fue trabajo y por dónde conviene empezar?',
    pasos: [
      { titulo: 'Suma el trabajo', accion: '1 + 1 + 1 + 1 + 2 + 2 + 1 = 9 días.', porque: 'Es lo que cada área ya medía, y por eso todas decían la verdad.' },
      { titulo: 'Suma las esperas', accion: '1 + 5 + 2 + 3 + 4 + 2 = 17 días. Total: 9 + 17 = 26.', porque: 'Este número no estaba en ningún informe. Aparece solo cuando miras el recorrido completo.' },
      { titulo: 'Conviértelo en proporción', accion: 'Trabajo: 9 de 26, el 34,6 %. Espera: 17 de 26, el 65,4 %.', porque: 'La proporción permite comparar este lote con otro que haya tardado distinto.' },
      { titulo: 'Busca la espera mayor', accion: 'Los 5 días antes de comprimir son el 29,4 % de toda la espera. Sin ellos, el lote habría salido en 21 días.', porque: 'Apurar la compresión, que ya dura un día, casi no cambia nada. Quitar la espera, sí.' },
      { titulo: 'Pregunta si es la regla o la excepción', accion: 'Revisas diez lotes antes de proponer una compra.', porque: 'Un lote cuenta una historia. Varios muestran si se repite.' },
    ],
    conclusion: 'Dos terceras partes del recorrido fueron espera, y la más larga tenía una causa de programación. La solución salió del dato completo, no de la primera impresión.',
  },
  practica: {
    titulo: 'Catorce días para liberar una materia prima', objetivo: [2, 4],
    enunciado: 'En la misma planta, una materia prima tarda 14 días desde que llega hasta que se puede usar. Tomar la muestra ocupa 1 día, analizarla 3 y revisar el resultado 1. Antes del muestreo esperó 2 días. La muestra esperó 5 días en el laboratorio. El resultado esperó otros 2 días la firma. Compras propone cambiar de proveedor porque «se demora mucho».',
    preguntas: [
      '¿Qué parte de los 14 días fue trabajo y qué parte fue espera?',
      '¿Por dónde empezarías a mirar?',
      '¿Qué le respondes a compras?',
    ],
    pistas: [
      'Suma por separado los días en que alguien hizo algo y los días en que la materia prima estuvo quieta.',
      'Compara cada espera con las demás, no con el tiempo de análisis.',
      'El reloj de esta cuenta empezó cuando el proveedor ya había entregado.',
    ],
    solucion: [
      '**La cuenta.** Trabajo: 1 + 3 + 1 = 5 días, el 35,7 %. Espera: 2 + 5 + 2 = 9 días, el 64,3 %.',
      '**Dónde mirar.** En los 5 días de la muestra en el laboratorio. Antes de proponer algo, revisas varias entregas para saber si se repite y por qué.',
      '**A compras.** El proveedor no aparece en esta demora: los 14 días corren desde que la materia prima llegó. Cambiarlo traería el trabajo de calificar uno nuevo y dejaría igual la espera.',
      'Si tu respuesta fue contratar otro analista, puede que aciertes, pero todavía no lo sabes. Primero averigua qué estaba haciendo la muestra esos cinco días.',
    ],
  },
  caso: {
    titulo: 'La compra que parecía obvia', objetivo: [3, 4],
    contexto: 'El gerente del laboratorio de Rionegro vio la hoja de Eliana y quiere comprar una segunda tableteadora. «La norma nos obliga a mejorar», dice, «y ya sabemos dónde está el problema». Solo han revisado un lote. La compra se lleva el presupuesto de calidad del año.',
    pregunta: '¿Qué le propones?',
    opciones: [
      { texto: 'Aprobar la compra, porque la espera más larga estuvo justo antes de comprimir.', correcta: false, retro: 'Sabes dónde esperó, pero no por qué. Si la causa es el orden de los lotes, la máquina nueva también esperará.' },
      { texto: 'Pedir a producción que comprima más rápido hasta que haya presupuesto.', correcta: false, retro: 'La compresión dura un día de 26. Acelerarla casi no mueve el total y puede traer defectos.' },
      { texto: 'Revisar varios lotes y sus motivos de espera antes de comprometer el dinero.', correcta: true, retro: 'Una semana de revisión cuesta poco y dice si falta una máquina o falta programación. Y la norma pide procesos definidos y revisados, no una compra concreta [3].' },
      { texto: 'Exigir que cada área baje su propio tiempo a la mitad durante el trimestre.', correcta: false, retro: 'Cada área ya cumple. Apretar los tramos deja intacto lo que pasa entre ellos, que es donde se fueron los 17 días.' },
    ],
  },
  errores: [
    { error: 'Creer que, si cada área cumple su meta, el proceso completo funciona.', correccion: 'Mide también las entregas. En el caso, dos tercios del tiempo se fueron entre un área y otra.' },
    { error: 'Llamar proceso a un equipo, a una oficina o a un documento.', correccion: 'Pregunta qué recibe, qué entrega y quién lo espera. Si falta una respuesta, es otra cosa.' },
    { error: 'Decir «lo exige la norma» sin saber cuál.', correccion: 'La 1403 obliga al servicio farmacéutico a trabajar por procesos [4]. ICH Q10 lo recomienda a la industria [2].' },
    { error: 'Proponer la solución con el dato de un solo lote.', correccion: 'Mira varios y busca el motivo que se repite.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tres preguntas te dicen si algo es un proceso?', respuesta: 'Qué recibe, qué entrega y quién espera lo que entrega.' },
    { objetivo: 1, pregunta: '¿Por qué un procedimiento no es un proceso?', respuesta: 'Porque describe cómo se hace una parte del trabajo. El proceso es el trabajo mismo, con su resultado.' },
    { objetivo: 2, pregunta: 'Un pedido tardó 10 días y solo 3 fueron de trabajo. ¿Qué porcentaje fue espera?', respuesta: 'El 70 %: 7 de 10 días. Por ahí conviene empezar a mirar.' },
    { objetivo: 3, pregunta: '¿En qué tipo de establecimiento colombiano es obligatorio el enfoque por procesos, con ese nombre?', respuesta: 'En los servicios farmacéuticos, por la Resolución 1403 de 2007.' },
    { objetivo: 4, pregunta: '¿Qué dos preguntas le haces a cualquier porcentaje?', respuesta: 'Sobre cuántos se calculó y cómo se escogieron.' },
  ],
  resumen: [
    'Un proceso **recibe, transforma y entrega** algo que alguien espera. No es un área, ni un equipo, ni un papel.',
    'Muchos problemas viven **entre las áreas**, donde nadie mide.',
    'En Colombia, los servicios farmacéuticos **deben** trabajar por procesos. Los laboratorios deben tenerlos definidos y revisados.',
    'Un dato sirve si dice **sobre cuántos** y cómo se obtuvo.',
    'Medir sin que nadie decida es coleccionar números. Para eso está la **revisión por la dirección**.',
  ],
  referencias: [
    ISO_PROCESOS,
    Q10('Numerales 1.8, 2.6, 4.1 y 4.3, y glosario'),
    R1160('Anexo 1, numerales 1.3 y 2.1; Anexo 3, numeral 1.6'),
    R1403('Artículo 17'),
    ISO_USO,
    MAHMOOD,
    AGKAVANAKI,
    MANNION,
  ],
  keywords: ['enfoque por procesos', 'gestión de calidad farmacéutica', 'procesos y datos', 'tiempo de ciclo de un lote', 'indicadores de calidad', 'Resolución 1403', 'ICH Q10'],
};
