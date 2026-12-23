/**
 * Clase 31. Fuentes leídas: ICH Q10 completa (no nombra Lean, Kaizen ni seis sigma;
 * búsqueda en el texto); Resolución 1160 de 2016, Anexo 1, numerales 1.2 y 2.1;
 * Resolución 1403 de 2007, artículos 17 a 19. En texto completo: Sallam 2024 (revisión de 73
 * estudios), Sallam 2024 (5S en Dubái), Lv 2025 y Shannon 2023. Solo el resumen:
 * Hammoudeh 2021. De Roostar 2025, lo que explica la figura 3.
 *
 * Ojo con la revisión de Sallam: sus porcentajes cuentan ESTUDIOS, no tamaño del efecto
 * (26 % de los estudios vieron menos tiempo de entrega).
 *
 * El caso de Valledupar y el de los pesos son inventados. Cálculos rehechos aparte:
 *   viajes: 52 de 80 = 65 %. Antes 52 × 28 m + 28 × 20 m = 1.456 + 560 = 2.016 m.
 *   Después 52 × 8 m + 560 = 416 + 560 = 976 m. Diferencia 1.040 m = 51,6 %.
 *   pesos: límites 250 ± 12,5 = 237,5 a 262,5 mg; de 250 a 256 se gastan 6 de 12,5 = 48 %.
 *   práctica: 12 × 4 = 48 min; 12 × 1 = 12 min; 36 min por día; × 22 días = 792 min = 13,2 h.
 *   Lv: 43,18 + 20,55 + 14,57 = 78,3 %.
 */
import { Q10, R1160, R1403, SALLAM_REV, SALLAM_5S, LV, HAMMOUDEH, SHANNON, ROOSTAR, revista } from './fuentes.mjs';


export default {
  titulo: 'Herramientas de mejora: Kaizen, Lean y mejora del desempeño del proceso (ICH Q10)',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Kaizen, Lean, 5S: palabras que suenan a consultoría cara y que, bien usadas, caben en una libreta. Hoy las aprendemos con un podómetro, unos zapatos gastados y una estantería que alguien movió con la mejor intención.' },
  objetivo: 'Al terminar, vas a poder encontrar el desperdicio en un recorrido de tu trabajo, proponer un arreglo pequeño y revisar que no cree un riesgo nuevo. También vas a distinguir ese trabajo del que pide ICH Q10: vigilar y reducir la variación del proceso.',
  gancho: {
    titulo: 'Dos kilómetros sin salir de la farmacia',
    texto: 'Valledupar, Cesar. A las siete de la mañana la fila del dispensario ya le da la vuelta a la esquina. La gerencia quiere contratar a otra persona. Farid, auxiliar de farmacia, tiene otra teoría y un podómetro en el celular. Durante un turno anota cada viaje al estante: qué fue a buscar y cuántos metros caminó. Al mediodía suma. Hizo 80 viajes y recorrió **2.016 metros**, en un local donde caben cuatro carros. Más de la mitad de los viajes fueron por los mismos diez medicamentos. Y los diez estaban al fondo. ¿Falta una persona, o sobra camino?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicamentos-800.webp', ancho: 800, alto: 615,
      alt: 'Estantería de una farmacia con cajas de medicamentos ordenadas en filas.',
      pie: 'Un estante ordenado por alfabeto se ve muy bien. La pregunta es para quién está ordenado.',
    },
    revista('farmacia-antes-despues-5s', 3,
      'Seis parejas de fotos de una farmacia, antes y después de ordenar. Después, las cajas aparecen agrupadas, en gavetas azules y con más espacio libre.',
      'Farmacia de un hospital de Dubái antes de aplicar las 5S, «Before», y después, «After». Su puntaje en la lista de chequeo pasó de 20 % a 90 %. Buscar un medicamento de consulta externa tomó la mitad del tiempo [2]. Es un solo hospital, seguido durante seis semanas.'),
    revista('balanza-tabletas-gel', 5,
      'Una balanza dentro de un equipo que fabrica tabletas de gel y, debajo, tres tabletas de distinto tamaño junto a una regla.',
      'Este equipo experimental hace tabletas de gel masticables encima de una balanza. Así puede pesar cada una mientras la fabrica. Debajo, tres tamaños para tres dosis de propranolol [6]. La idea sirve para cualquier proceso: medir mientras se hace, y no solo al final.',
      'Recorte: paneles B y C.'),
  ],
  activacion: [
    { pregunta: '¿Qué es lo que más caminas, buscas o esperas en un día de trabajo?', respuesta: 'Guarda esa respuesta. Es muy probable que ahí haya un desperdicio, y que lleves tanto tiempo haciéndolo que ya no lo ves.' },
    { pregunta: 'Si un medicamento se revisa dos veces antes de entregarlo, ¿la segunda revisión sobra?', respuesta: 'Depende de lo que atrape. Si detecta errores que la primera dejó pasar, está protegiendo a alguien. Lo veremos con cuidado, porque aquí se cometen los errores más caros.' },
  ],
  objetivos: [
    'Reconocer los ocho desperdicios en un servicio farmacéutico o en una planta.',
    'Aplicar las 5S y la idea de Kaizen a un problema pequeño y medible.',
    'Distinguir entre quitar desperdicio y reducir la variación de un proceso.',
    'Revisar el riesgo de una mejora antes de aplicarla.',
    'Explicar qué muestra y qué no muestra la evidencia sobre Lean en farmacia.',
  ],
  conceptos: [
    { icono: 'Zap', termino: 'Lean', definicion: 'Forma de trabajar que busca entregar lo que el usuario necesita y quitar lo que consume tiempo sin aportarle nada.' },
    { icono: 'Trash2', termino: 'Desperdicio', definicion: 'Actividad que gasta tiempo, espacio o dinero y que no agrega valor ni protege a nadie.' },
    { icono: 'Repeat', termino: 'Kaizen', definicion: 'Palabra japonesa para la mejora continua hecha con pasos pequeños y frecuentes, por las personas que hacen el trabajo.' },
    { icono: 'Boxes', termino: '5S', definicion: 'Cinco pasos para ordenar un puesto de trabajo: separar, ordenar, limpiar, estandarizar y sostener.' },
    { icono: 'LineChart', termino: 'Variación', definicion: 'Diferencia natural entre un resultado y el siguiente. Siempre existe. El trabajo es conocerla y reducirla.' },
  ],
  mapa: {
    centro: 'Mejorar un proceso',
    ramas: [
      { titulo: 'Quitar desperdicio', icono: 'Trash2', nodos: ['Lean', 'Recorridos y esperas', 'Las 5S'] },
      { titulo: 'Con pasos pequeños', icono: 'Repeat', nodos: ['Kaizen', 'Quien hace el trabajo propone', 'Medir antes y después'] },
      { titulo: 'Reducir variación', icono: 'LineChart', nodos: ['Vigilar el proceso', 'Buscar la causa', 'Actuar antes de fallar'] },
      { titulo: 'Sin crear riesgos', icono: 'ShieldCheck', nodos: ['¿Qué puede salir mal?', 'Conservar los controles'] },
    ],
  },
  secciones: [
    {
      titulo: 'Seguir los pasos, literalmente',
      parrafos: [
        'Farid dibujó el local en una hoja cuadriculada y trazó cada viaje con lapicero. El dibujo quedó como un plato de espaguetis. Así lo llaman, de hecho: **diagrama de espagueti**. Es la herramienta más barata de esta clase y una de las que más enseña.',
        'Sobre el plano se veía todo. Los medicamentos estaban por orden alfabético, muy prolijos. Losartán, metformina y omeprazol quedaban al fondo por una razón que no tenía nada que ver con los pacientes: su inicial.',
        'Nadie había hecho nada mal. El alfabeto es un orden cómodo para quien llega nuevo. Pero **el estante estaba pensado para guardar, no para entregar**. De eso trata Lean: de mirar el trabajo desde el lado de quien espera.',
        'La persona de la fila necesita su medicamento correcto, a tiempo y con una explicación. Todo lo demás, por normal que parezca, se puede cuestionar. La norma va en la misma dirección: la Resolución 1403 de 2007 pide evaluar el servicio por su eficiencia, su eficacia y su efectividad [1]. No basta con entregar. Cuenta también **cuánto cuesta lograrlo**.',
      ],
    },
    {
      titulo: 'Ocho formas de perder el día',
      parrafos: [
        'Lean clasifica el desperdicio en ocho tipos. Una farmacia de hospital los usó hace poco para ordenar su trabajo: errores, esperas, talento sin aprovechar, traslados, exceso de existencias, movimientos, tareas de más y papeleo de más [2]. Los caminos de Farid eran del tipo **movimiento**.',
        'La lista sirve para abrir los ojos. No es una lista de culpables. El inventario de sobra casi siempre nació de un susto: un día faltó algo y alguien decidió que nunca más.',
        'Ahora viene la parte delicada. En farmacia hay pasos que el paciente no ve, que toman tiempo y que **no son desperdicio**. La segunda revisión antes de entregar. El registro de temperatura. La limpieza entre un producto y otro. No agregan nada que se note. Protegen.',
        'Antes de quitar un paso, hazle una sola pregunta: ¿qué error atraparía? Si la respuesta es «ninguno», probablemente sobra. Si nadie sabe, averigua primero. Y si lo exige una norma, no se quita: se hace más fácil.',
      ],
    },
    {
      titulo: 'Kaizen: el arreglo que cabe en una tarde',
      parrafos: [
        'Kaizen es la parte humana del asunto. Dice que mejorar no es un proyecto con nombre y presupuesto. Es **una costumbre**: pasos pequeños, frecuentes y hechos por quienes conocen el trabajo.',
        'Kelis, la química farmacéutica a cargo, vio el dibujo y no convocó un comité. Preguntó: «¿Qué movemos primero?». Esa tarde llevaron los diez medicamentos de más salida a un estante junto a la ventanilla. Usaron las 5S como guía: separar lo que sobraba, darle un sitio a cada cosa, limpiar, acordar cómo se repone y quién lo revisa.',
        'Al día siguiente Farid volvió a contar. Los mismos 80 viajes sumaron **976 metros**. La mitad. La fila empezó a moverse y nadie tuvo que correr.',
        'De las cinco S, la última es la que mata los proyectos. Ordenar da gusto. Sostener el orden un martes cualquiera de noviembre, no tanto. Por eso el acuerdo de quién revisa y cada cuánto vale más que las gavetas nuevas.',
        '¿Obliga la norma a usar todo esto? No. La Resolución 1403 pide medir, corregir y mejorar, y deja que el servicio elija el método [1].',
      ],
    },
    {
      titulo: 'El jueves en que casi sale mal',
      parrafos: [
        'La primera semana hubo cuatro sustos. En cada uno, la caja que iba para la ventanilla era losartán de 100 mg y la fórmula decía 50. Los atrapó la revisión final. Ninguno llegó a un paciente.',
        '¿Qué cambió? En el orden viejo, las dos concentraciones estaban separadas por otras cajas. En el nuevo quedaron **una al lado de la otra**, del mismo laboratorio y con el mismo azul. El estante era más rápido y más fácil de equivocar.',
        'No es una rareza de este caso. Un hospital de China contó 2.978 errores internos de despacho en un año. La segunda causa más común, con el 20,55 %, fue tomar el medicamento vecino [3]. La cercanía ahorra pasos y también confunde.',
        'La solución tomó diez minutos. Separaron las concentraciones con otro producto en la mitad y marcaron la de 100. Lo que de verdad cambió fue la regla: desde entonces, **toda mejora pasa por una pregunta antes de aplicarse: ¿qué se puede confundir, romper u olvidar por culpa de esto?** Es gestión del riesgo, en una sola línea.',
        'Fíjate también en qué los salvó. Fue la segunda revisión, la misma que alguien habría podido llamar desperdicio.',
      ],
    },
    {
      titulo: 'Lo que pide Q10: conocer la variación',
      parrafos: [
        'Pasemos a la planta. Si buscas «Lean» o «Kaizen» en la guía ICH Q10, no aparecen. Lo que aparece es otra cosa: un sistema para **vigilar el desempeño del proceso y la calidad del producto** [4].',
        'Ese sistema hace tres trabajos. Confirma que el proceso sigue bajo control. Usa los datos para encontrar de dónde viene la variación. Y señala dónde vale la pena mejorar. En palabras llanas: no esperes a que un lote falle para interesarte por él. En la planta, un lote sano también tiene cosas que contar.',
        'Aquí hay dos enemigos distintos y conviene no mezclarlos. El **desperdicio** es lo que sobra: caminar, esperar, repetir. La **variación** es lo que baila: una tableta de 248 miligramos, otra de 253. Lean persigue al primero. La estadística, y métodos como seis sigma, persiguen a la segunda. Puedes tener un proceso rapidísimo que produce tabletas disparejas.',
        'En Colombia esto tiene piso legal. La Resolución 1160 de 2016 pide que los procesos se revisen de forma sistemática a la luz de la experiencia, y que se evalúe con regularidad la calidad de los medicamentos para asegurar su mejora continua [5]. No nombra la herramienta. El deber es mirar y mejorar.',
      ],
    },
    {
      titulo: 'Qué dicen los estudios, sin adornos',
      parrafos: [
        'En ese hospital de China, los errores internos bajaron de 3,46 a 0,27 por cada mil fórmulas en un año de gestión Lean [3]. Impresiona. Pero en el mismo año **también** cambiaron el programa de computador, compraron equipos, capacitaron al personal y premiaron a quien reportaba. No se sabe cuánto le corresponde a Lean.',
        'En un centro de cáncer de Jordania, la espera por menos de tres medicamentos pasó de 22,3 a 8,1 minutos [7]. Es una comparación de antes y después, en un solo lugar.',
        'Una revisión reunió 73 estudios en farmacias de hospital. El 26 % **de los estudios** encontró menos tiempo de entrega y el 9 %, menos errores [8]. Lee esa frase dos veces, porque suele citarse mal: no dice que el tiempo baje un 26 %. Dice cuántos trabajos vieron una mejora.',
        'En plantas hay menos todavía. Un estudio en una fábrica de principios activos reorganizó el mantenimiento, y las paradas por daños de **un equipo** bajaron 70 % en cuatro meses [9]. Un equipo, una planta.',
        '¿Entonces no sirve? Sí puede servir, y cuesta poco probarlo. Lo prudente es decir «a nosotros nos funcionó, y aquí está la cuenta». Farid tiene la suya pegada junto a la ventanilla: 2.016 metros tachado, 976 debajo. La gerencia no contrató a otra persona para caminar. Contrató a alguien para explicar los medicamentos.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Los ocho desperdicios, con ejemplos nuestros',
      alt: 'Cada desperdicio tiene una cara en la farmacia y otra en la planta: esperas, movimientos, traslados, existencias, errores, tareas de más, papeleo y talento sin usar.',
      columnas: ['Desperdicio', 'En la farmacia', 'En la planta'],
      filas: [
        ['Espera', 'La fórmula aguarda una autorización', 'El lote aguarda un resultado'],
        ['Movimiento', 'Caminar hasta el fondo por lo de siempre', 'Buscar la herramienta en otro cuarto'],
        ['Traslado', 'Llevar cajas de una bodega a otra', 'Mover el mismo tambor tres veces'],
        ['Existencias de más', 'Medicamentos que se vencen en el estante', 'Etiquetas de una versión vieja'],
        ['Errores', 'Preparar de nuevo un pedido', 'Reprocesar frascos mal etiquetados'],
        ['Tareas de más', 'Contar dos veces lo que nadie usará', 'Un ensayo que nadie pide ni revisa'],
        ['Papeleo de más', 'El mismo dato en tres formatos', 'Firmas que nadie sabe para qué son'],
        ['Talento sin usar', 'Nadie le pregunta al auxiliar', 'La idea del operario se queda en el vestier'],
      ],
      nota: 'La clasificación viene de Lean. Los ejemplos son nuestros. Un paso que exige la norma no es desperdicio, aunque sea lento.',
    },
    {
      tipo: 'esquema', despuesDe: 5,
      titulo: 'Dos enemigos, dos herramientas',
      alt: 'El desperdicio se ataca con Lean y 5S y se mide en tiempo o metros; la variación se ataca vigilando el proceso y se mide con la dispersión de los datos.',
      origen: 'Un proceso que se puede mejorar',
      nodos: [
        { icono: 'Trash2', titulo: 'Lo que sobra', efecto: 'Desperdicio: caminar, esperar, repetir', texto: 'Herramientas: Lean, 5S, diagrama de espagueti. Se mide en minutos, metros o pasos.', tono: 'normal' },
        { icono: 'LineChart', titulo: 'Lo que baila', efecto: 'Variación entre una unidad y otra', texto: 'Herramientas: gráficos de control, análisis de tendencias, seis sigma. Se mide con la dispersión.', tono: 'alerta' },
        { icono: 'ShieldCheck', titulo: 'Lo que protege', efecto: 'Controles que atrapan errores', texto: 'No se quitan. Se hacen más fáciles.', tono: 'bien' },
      ],
      resultado: 'Primero identifica cuál de los tres tienes al frente. Después elige la herramienta.',
      nota: 'Es una síntesis nuestra para no mezclar los términos.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Por qué se equivocaban al despachar',
      alt: 'La cantidad equivocada causó el 43,18 % de los errores internos, el medicamento vecino el 20,55 % y el olvido el 14,57 %; juntas suman el 78,3 %.',
      eje: 'Porcentaje de 2.978 errores internos, antes de la intervención.',
      barras: [
        { etiqueta: 'Cantidad equivocada', valor: 43.18, rotulo: '43,18 %', tono: 'alto' },
        { etiqueta: 'Tomó el medicamento vecino', valor: 20.55, rotulo: '20,55 %', tono: 'alto' },
        { etiqueta: 'Olvidó entregar uno', valor: 14.57, rotulo: '14,57 %', tono: 'alerta' },
        { etiqueta: 'Nombre parecido', valor: 7.42, rotulo: '7,42 %', tono: 'normal' },
        { etiqueta: 'Varias presentaciones', valor: 6.82, rotulo: '6,82 %', tono: 'normal' },
        { etiqueta: 'Caja parecida', valor: 4.2, rotulo: '4,20 %', tono: 'normal' },
        { etiqueta: 'Otros', valor: 3.26, rotulo: '3,26 %', tono: 'normal' },
      ],
      nota: 'Tres causas juntan el 78,3 %. Por eso conviene contar antes de decidir por dónde empezar.',
      fuente: 'Lv y colaboradores, 2025 [3]. Un hospital; errores reportados por el propio personal.',
    },
    {
      tipo: 'flujo', despuesDe: 2,
      titulo: '¿Este paso sobra?',
      alt: 'Un paso se conserva si lo exige la norma o si atrapa errores; si no cumple ninguna de las dos y no le sirve al usuario, se puede probar a quitarlo.',
      preguntas: [
        { pregunta: '¿Lo exige una norma?', respuestas: [
          { cuando: 'Sí', hacer: 'Se queda. Busca cómo hacerlo más fácil.', tono: 'bien' },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', sigue: true },
        ] },
        { pregunta: '¿Atrapa errores que nadie más ve?', respuestas: [
          { cuando: 'Sí', hacer: 'Se queda. Está protegiendo a alguien.', tono: 'bien' },
          { cuando: 'No se sabe', hacer: 'Cuenta durante un mes qué detecta. Después decides.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', sigue: true },
        ] },
        { pregunta: '¿Le sirve de algo a quien espera?', respuestas: [
          { cuando: 'Sí', hacer: 'Se queda, y tal vez se pueda acortar.', tono: 'normal' },
          { cuando: 'No', hacer: 'Prueba a quitarlo en pequeño y mide qué pasa.', tono: 'alerta' },
        ] },
      ],
      nota: 'Ejemplo nuestro. En la planta, quitar un paso de un proceso aprobado es un cambio y se evalúa como tal.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Más rápido no siempre es mejor',
      texto: 'Antes de aplicar una mejora, pregunta en voz alta: **¿qué se puede confundir, romper u olvidar por culpa de esto?** Si aparece una respuesta, resuélvela primero. Diez segundos de pregunta valen más que diez pasos ahorrados.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Cuál de estos tres pasos es el mejor candidato para eliminar?',
      opciones: [
        { texto: 'Anotar dos veces al día la temperatura de la nevera de vacunas.', correcta: false, retro: 'Protege la cadena de frío y deja la prueba. Se puede facilitar con un registrador, no quitar.' },
        { texto: 'Copiar en un cuaderno las ventas que ya guardó el sistema.', correcta: true, retro: 'Es el mismo dato por segunda vez. Antes de suprimirlo, confirma que nadie lo use para otra cosa.' },
        { texto: 'Comparar la caja con la fórmula antes de entregarla.', correcta: false, retro: 'Es la última oportunidad de atrapar un error. En el caso de Farid atrapó cuatro en una semana.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'Una línea empaca a tiempo, sin esperas ni reprocesos, pero el peso de las tabletas sube un poco en cada lote. ¿Qué tienes?',
      opciones: [
        { texto: 'Un desperdicio de tiempo, que se resuelve ordenando la línea con las 5S.', correcta: false, retro: 'La línea va bien de tiempo. Ordenar el puesto no le quita peso a la tableta.' },
        { texto: 'Nada que atender, mientras el peso siga dentro de los límites.', correcta: false, retro: 'Esperar a salirse es reaccionar tarde. Una tendencia avisa con tiempo, y ahí está su valor.' },
        { texto: 'Una variación con tendencia: toca buscar la causa ahora.', correcta: true, retro: 'Eso es lo que Q10 pide vigilar. Buscas de dónde viene y actúas antes de que un lote falle.' },
      ],
    },
  ],
  proceso: {
    titulo: 'Las 5S en un estante de farmacia',
    intro: 'Sirve para un estante, un cajón o un cuarto de herramientas. Empieza por uno solo.',
    pasos: [
      { titulo: 'Separar', detalle: 'Saca lo vencido, lo dañado y lo que no pertenece ahí. Lo vencido sigue su procedimiento: no se bota a la basura.', icono: 'Filter', evidencia: 'Lista de lo que salió y a dónde fue' },
      { titulo: 'Ordenar', detalle: 'Lo que más sale, más cerca. Aleja los nombres, las cajas y las concentraciones que se parecen.', icono: 'Boxes', evidencia: 'Plano del estante' },
      { titulo: 'Limpiar', detalle: 'Limpia y, de paso, mira: humedad, repisas flojas, etiquetas caídas.', icono: 'Search', evidencia: 'Registro de limpieza' },
      { titulo: 'Estandarizar', detalle: 'Acuerda cómo se repone y dónde va cada cosa. Que se entienda sin preguntar.', icono: 'ClipboardList', evidencia: 'Instrucción de una página' },
      { titulo: 'Sostener', detalle: 'Una persona con nombre lo revisa con una fecha fija. Si se desordena, pregunta por qué.', icono: 'CalendarClock', evidencia: 'Revisión mensual firmada' },
    ],
  },
  acciones: [
    { despuesDe: 5, titulo: 'Aprende a leer lo que baila', texto: 'Para vigilar un proceso necesitas buenos indicadores. Este artículo explica cómo elegirlos y cómo no engañarte con ellos.', boton: 'Leer el artículo', ruta: '/articulos/indicadores-kpi-calidad' },
    { titulo: 'Practica con preguntas de calidad', texto: 'El examen de calidad farmacéutica te ayuda a ver si estas ideas ya son tuyas o todavía suenan prestadas.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La tableta que engorda de a poco',
    enunciado: 'Una tableta debe pesar en promedio 250 mg y la planta acepta entre 237,5 y 262,5. Los últimos diez lotes promediaron 250, 250, 251, 251, 252, 253, 254, 254, 255 y 256. Todos cumplen. ¿Hay algo que mejorar?',
    pasos: [
      { titulo: 'Mira la serie, no el último dato', accion: 'Puestos en orden, los promedios nunca bajan. Van de 250 a 256.', porque: 'Un lote aislado dice «cumple». Diez en fila cuentan una historia.' },
      { titulo: 'Mide cuánto margen se gastó', accion: 'El límite superior está a 12,5 mg del centro. Ya se recorrieron 6. Es el 48 % del margen.', porque: 'Traduce la tendencia a una urgencia: queda más o menos la mitad.' },
      { titulo: 'Busca la fuente', accion: 'Con mantenimiento y producción revisas qué cambió desde el primer lote: desgaste, ajustes, densidad del granulado, proveedor.', porque: 'Q10 pide identificar de dónde viene la variación, y no solo registrarla.' },
      { titulo: 'Elige la acción', accion: 'Aparece desgaste en una pieza que regula el llenado. Se cambia y se acuerda revisarla cada cierto número de lotes.', porque: 'Es una acción preventiva: todavía no ha fallado ningún lote.' },
      { titulo: 'Comprueba', accion: 'Los tres lotes siguientes promedian 250, 251 y 250. Se siguen mirando.', porque: 'La mejora queda demostrada con los mismos datos que mostraron el problema.' },
    ],
    conclusion: 'No hubo desperdicio que quitar ni lote que rechazar. Hubo una variación con dirección, y alguien que la miró a tiempo.',
  },
  practica: {
    titulo: 'El cuarto donde nada aparece', objetivo: [1, 2, 4],
    enunciado: 'En el cuarto de insumos de una clínica de Valledupar, el personal hace 12 búsquedas al día. Cada una tarda unos 4 minutos. Hay jeringas en cinco sitios, sueros vencidos detrás de los vigentes y dos cajas casi iguales, una de solución salina y otra de cloruro de potasio, en la misma repisa. Un auxiliar propone poner todo por orden alfabético. Con un sitio fijo para cada cosa, calculan 1 minuto por búsqueda. El mes tiene 22 días de trabajo.',
    preguntas: [
      '¿Cuánto tiempo se recuperaría al mes?',
      '¿Qué desperdicios reconoces?',
      '¿Qué atiendes antes de pensar en el tiempo?',
      '¿Qué le dices sobre el orden alfabético?',
    ],
    pistas: [
      'Calcula los minutos de un día antes y después. La diferencia se multiplica por 22.',
      'Mira la lista de los ocho. Aquí hay al menos tres.',
      'Uno de esos productos puede matar si se confunde.',
      'Piensa en qué pasa con dos nombres o dos cajas que se parecen.',
    ],
    solucion: [
      '**El tiempo.** Antes, 12 × 4 = 48 minutos al día. Después, 12 × 1 = 12. Se recuperan 36 al día: 792 al mes, unas 13 horas.',
      '**Los desperdicios.** Movimiento, por las búsquedas. Existencias de más, por los sueros vencidos y las jeringas repartidas. Y un riesgo de error, que pesa más que los otros dos.',
      '**Primero, el potasio.** Se separa hoy, se identifica y queda con acceso controlado según las reglas de la clínica. Los vencidos salen del estante y siguen su procedimiento. Las 13 horas pueden esperar a mañana.',
      '**Sobre el alfabeto:** ayuda a encontrar, y también puede juntar nombres parecidos. Propones ordenar por uso, con lo que más sale al alcance, y separar lo que se confunde. Y le agradeces: es la primera persona que propuso algo.',
    ],
  },
  caso: {
    titulo: 'Cuarenta segundos por paciente', objetivo: [1, 4, 5],
    contexto: 'Animada por el estante nuevo, la gerencia del dispensario de Valledupar quiere ir más lejos. Propone eliminar la segunda revisión antes de entregar. Toma 40 segundos por paciente. «Es desperdicio», dice, «y hay un estudio en el que Lean bajó los errores doce veces». El mes pasado esa revisión detuvo 9 entregas equivocadas.',
    pregunta: '¿Qué le respondes a la gerencia?',
    opciones: [
      { texto: 'Aceptas, porque el estudio muestra que Lean también reduce los errores.', correcta: false, retro: 'En ese estudio, Lean llegó junto con otro programa, equipos nuevos y capacitación. Y nadie contó que se hubiera quitado una revisión.' },
      { texto: 'La conservas y buscas los 40 segundos en otra parte del recorrido.', correcta: true, retro: 'Nueve entregas detenidas en un mes son la prueba de que protege. El tiempo se busca en caminatas, esperas y datos repetidos.' },
      { texto: 'La quitas solo en las horas de más fila, para aliviar la presión.', correcta: false, retro: 'Es justo cuando hay más prisa y más riesgo de equivocarse. Si hay una hora para conservarla, es esa.' },
      { texto: 'La quitas un mes y comparas cuántos errores reclaman los pacientes.', correcta: false, retro: 'Probar es buena idea, pero no con errores que llegan a la casa de alguien. Además, muchos pacientes no notarían el cambio.' },
    ],
  },
  errores: [
    { error: 'Llamar desperdicio a todo lo que toma tiempo.', correccion: 'Pregunta qué error atrapa. Si protege al paciente o lo exige la norma, se queda.' },
    { error: 'Ordenar por velocidad y juntar lo que se parece.', correccion: 'Acerca lo que más sale y separa concentraciones y cajas similares. El medicamento vecino causó uno de cada cinco errores en un hospital [3].' },
    { error: 'Decir que Lean baja el tiempo de entrega un 26 %.', correccion: 'Ese número cuenta estudios: el 26 % de ellos encontró menos tiempo [8].' },
    { error: 'Buscar Kaizen o Lean en ICH Q10 para justificar un proyecto.', correccion: 'No están. Q10 pide vigilar el proceso y mejorar [4]. La herramienta la eliges tú.' },
    { error: 'Hacer las cuatro primeras S y tomar la foto.', correccion: 'Sin una persona y una fecha para la quinta, el estante vuelve a ser el de antes.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Da un ejemplo de talento sin usar.', respuesta: 'La auxiliar que sabe por qué se demora la fila y a quien nadie le ha preguntado.' },
    { objetivo: 2, pregunta: '¿Cuál de las 5S suele fallar y cómo la proteges?', respuesta: 'Sostener. Se protege con una persona responsable, una fecha fija y una revisión corta.' },
    { objetivo: 3, pregunta: '¿Qué diferencia hay entre desperdicio y variación?', respuesta: 'El desperdicio es lo que sobra en el recorrido. La variación es cuánto cambia el resultado de una vez a otra.' },
    { objetivo: 4, pregunta: '¿Qué pregunta haces antes de aplicar cualquier mejora?', respuesta: 'Qué se puede confundir, romper u olvidar por culpa de ella.' },
    { objetivo: 5, pregunta: '¿Por qué no se puede atribuir a Lean toda la caída de errores del hospital de China?', respuesta: 'Porque al mismo tiempo cambiaron el programa, los equipos, la capacitación y los incentivos, y no hubo grupo de comparación.' },
  ],
  resumen: [
    '**Lean quita lo que sobra. Kaizen lo hace de a poco**, con quienes conocen el trabajo.',
    'Un control que atrapa errores **no es desperdicio**, aunque tome tiempo.',
    'Toda mejora puede traer un riesgo nuevo. Pregunta **qué se puede confundir** antes de mover la primera caja.',
    'ICH Q10 pide vigilar el proceso y encontrar de dónde viene la **variación** [4]. En Colombia, revisar y mejorar es obligatorio para el fabricante [5].',
    'La evidencia sobre Lean en farmacia anima, pero es débil: **casi todo son comparaciones de antes y después en un solo lugar**.',
  ],
  referencias: [
    R1403('Artículos 17, 18 y 19'),
    SALLAM_5S,
    LV,
    Q10('Numerales 1.5, 3.2.1, 3.2.2 y 3.2.4'),
    R1160('Anexo 1, numerales 1.2 literal l y 2.1 literal a'),
    ROOSTAR,
    HAMMOUDEH,
    SALLAM_REV,
    SHANNON,
  ],
  keywords: ['Kaizen', 'Lean en farmacia', '5S', 'mejora de procesos farmacéuticos', 'ICH Q10', 'desperdicios Lean', 'variación del proceso'],
};
