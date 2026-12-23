/**
 * Clase 28. Fuentes leídas: ICH Q10 completa; OMS, Serie de Informes Técnicos 986,
 * Anexo 2, numeral 1.6; Resolución 1160 de 2016, Anexo 1, numerales 1.2, 1.3 y 8.6;
 * Fellows 2022, Agkavanaki 2026 y Tsosie 2026.
 *
 * El laboratorio de Rionegro, sus datos y su acta son inventados y van rotulados así.
 * Cálculos rehechos aparte:
 *   Lotes rechazados: 6/240 = 2,5 % y 8/320 = 2,5 % (80 lotes más, un tercio).
 *   Quejas por millón: 84/6 = 14,0 y 96/8 = 12,0.
 *   Desviaciones repetidas: 28/140 = 20 % y 45/150 = 30 %.
 *   Resultados fuera de especificación invalidados: 8/38 = 21,1 % y 14/40 = 35 %.
 *   CAPA eficaces: 21/28 = 75 % y 18/30 = 60 %. Cierre: 29 y 38 días (9 más).
 *   Adherencia: 4/24 = 16,7 % y 1/296 = 0,34 %; 24 + 296 = 320.
 *   Práctica: 45/50 = 90 %; 27/45 = 60 %. Seis meses después: 8/10 = 80 %.
 *
 * Tsosie 2026 es un estudio de laboratorio con cuatro polvos. Sirve para formular la
 * hipótesis del caso y no demuestra qué pasó en una planta.
 */
import { Q10, OMS, R1160, FELLOWS, AGKAVANAKI, TSOSIE, revista } from './fuentes.mjs';

export default {
  titulo: 'Caso: ejecutar la revisión por la dirección en un laboratorio colombiano',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Hoy cerramos la unidad con todo sobre la mesa: procesos, indicadores, métricas y una dirección que tiene que decidir. Vas a sentarte en una revisión de verdad complicada, porque los números traen buenas y malas noticias al mismo tiempo. Al final habrá un acta completa. La puedes usar de modelo para la tuya.' },
  objetivo: 'La meta es que puedas conducir una revisión por la dirección: ordenar los datos de un año, encontrar lo que cuentan juntos, sostener una decisión difícil y dejarla escrita en un acta que se pueda verificar.',
  gancho: {
    titulo: 'La noticia que el gerente quería dar',
    texto: 'Laboratorio de tabletas en Rionegro, segunda semana de enero. Jeison, el gerente general, llega de buen ánimo. Las ventas pasaron de seis a ocho millones de unidades y las quejas bajaron por cada millón. Ya tiene listo el anuncio: en marzo lanzan un producto nuevo. Delcy, de la dirección técnica, trae la agenda de la revisión anual. En la primera línea no está el lanzamiento. Dice: «Una acción del año pasado no se hizo». Jeison sonríe. «¿Una sola? Vamos bien». Delcy le pasa la hoja. Es la que más caro le salió al laboratorio.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/guias.webp', ancho: 1920, alto: 815,
      alt: 'Una persona de bata blanca escribe en unas hojas sobre un escritorio, junto a un computador portátil.',
      pie: 'El acta empieza a escribirse antes de la reunión, cuando alguien ordena los datos y prepara las preguntas.',
    },
    revista('tabletas-despicadas-y-enteras', 3,
      'Diez tabletas rosadas en dos filas. A las cinco de la primera fila les falta un pedazo del borde; las cinco de la segunda están enteras.',
      'Tabletas despicadas, en la primera fila, y enteras, en la segunda. Las fotos se usaron para poner a prueba un programa que aprende a distinguirlas. Mira cuánto cambia el tamaño del daño. Nadie las confunde así de cerca; el reto es verlas entre miles que pasan por una línea. No son las de Rionegro, y la foto no dice por qué se rompieron.'),
    revista('punzones-con-material-adherido', 4,
      'Cuatro fotos de la cara redonda de un punzón metálico, cada una con una cantidad distinta de polvo blanco pegado.',
      'La cara de un punzón después de comprimir una sola tableta, justo tras limpiarlo. Cada foto es un polvo distinto: dos excipientes, manitol y almidón, y dos medicamentos, ácido acetilsalicílico e ibuprofeno. El polvo pegado deja una marca en la siguiente tableta. Los cuadritos rojos son de los autores. Es una prensa de laboratorio: en una planta el resultado puede ser otro.',
      'Recorte: se conservan los cuatro primeros paneles de la figura original.'),
  ],
  activacion: [
    { pregunta: 'Las ventas crecen un tercio y el equipo de calidad es el mismo. ¿Qué esperas ver en los indicadores?', respuesta: 'Probablemente cierres más lentos, investigaciones más cortas y problemas que vuelven. Compáralo con los datos de Rionegro.' },
    { pregunta: '¿Cómo le dirías a tu gerente que un lanzamiento debe esperar?', respuesta: 'Con un dato, una causa, una alternativa y una fecha. «No estamos listos» invita a discutir. «Estaremos listos en junio si hacemos esto» invita a decidir.' },
  ],
  objetivos: [
    'Ordenar la agenda de una revisión para que las decisiones queden primero.',
    'Leer varios indicadores juntos y formular lo que cuentan.',
    'Separar un hecho, una hipótesis y una decisión.',
    'Escribir un acta completa, con decisiones que se puedan verificar.',
    'Defender una decisión que protege al paciente cuando compite con un plan comercial.',
  ],
  conceptos: [
    { icono: 'Files', termino: 'Acta de revisión', definicion: 'Documento que dice qué se revisó, qué se decidió, quién responde y cómo se comprobará.' },
    { icono: 'Beaker', termino: 'Resultado fuera de especificación', definicion: 'Un análisis que no cumple el límite. Se invalida solo si se demuestra un error de laboratorio.' },
    { icono: 'Layers', termino: 'Adherencia a punzones', definicion: 'Polvo que se pega a la pieza que forma la tableta y le deja marcas [1].' },
    { icono: 'Lightbulb', termino: 'Hipótesis', definicion: 'Una explicación posible que todavía hay que poner a prueba.' },
  ],
  mapa: {
    centro: 'La revisión de Rionegro',
    ramas: [
      { titulo: 'Lo pendiente', icono: 'Repeat', nodos: ['Tres acciones hechas', 'Una sin responsable'] },
      { titulo: 'Los datos', icono: 'BarChart3', nodos: ['Menos quejas por millón', 'Más fallas repetidas', 'Menos CAPA eficaces'] },
      { titulo: 'La señal', icono: 'Search', nodos: ['Cinco lotes con marcas', 'Punzones recién limpiados'] },
      { titulo: 'La decisión', icono: 'Scale', nodos: ['Reforzar el equipo', 'Mover el lanzamiento', 'Verificar en julio'] },
    ],
  },
  secciones: [
    {
      titulo: 'Empezar por lo que quedó debiendo',
      parrafos: [
        'La OMS recomienda hacer esta revisión por lo menos una vez al año y con la participación de la alta dirección [2]. En Rionegro están los que pueden decidir: Jeison por la gerencia, Delcy por la parte técnica, Neida por producción y Edwin por mantenimiento. Los datos se enviaron una semana antes. La agenda tiene cuatro puntos y el primero incomoda: **qué pasó con lo que acordamos hace un año**.',
        'Eran cuatro acciones. Tres se cumplieron. La cuarta decía: «Llevar un registro de limpieza y uso de los punzones». Nadie la hizo. ¿Por descuido? Delcy leyó el acta anterior en voz alta y se entendió enseguida. **No tenía responsable ni fecha.** Edwin creyó que era de producción. Neida creyó que era de mantenimiento.',
        'Nadie discutió. Los dos tenían razón. Una acción sin dueño es un deseo con número de acta.',
        'ICH Q10 pide dar seguimiento a lo que se decidió en revisiones anteriores [3]. Parece un trámite. Pero mira lo que hizo aquí: en cinco minutos mostró una debilidad del sistema que ningún indicador medía.',
      ],
    },
    {
      titulo: 'Un año en seis números',
      parrafos: [
        'Ahora sí, los datos. Las **quejas** bajaron de 14 a 12 por cada millón de unidades. Buena noticia. Los **lotes rechazados** fueron 6 de 240 y ahora 8 de 320. En los dos años, el 2,5 %. Parece que no pasó nada. Más adelante veremos **cuáles** fueron.',
        'Siguen las **desviaciones**. Fueron 140 y ahora 150, con muchos más lotes. Hasta ahí, bien. Pero las que se repiten pasaron de 28 a 45. **De una de cada cinco, a casi una de cada tres.**',
        'Luego, los resultados de laboratorio fuera de especificación. Fueron 38 y 40, casi lo mismo. Lo que cambió fue cuántos se invalidaron por error del laboratorio: de 8 a 14, el 35 %. Es una de las métricas que se usan para mirar cómo investiga una planta [4]. Un número alto deja dos posibilidades, y ninguna es cómoda. O el laboratorio comete muchos errores, o **se está culpando al laboratorio demasiado rápido**.',
        'Y las CAPA. De 28 verificadas, 21 habían funcionado: el 75 %. Este año, 18 de 30: el 60 %. Además, cerrar una desviación toma ahora 38 días. Antes, 29.',
        'Jeison mira la primera cifra. Delcy le pide que mire las demás. ¿Qué cuentan si las lees juntas?',
      ],
    },
    {
      titulo: 'Lo que los números dicen cuando se leen juntos',
      parrafos: [
        'Neida lo dijo sin rodeos. «Vendemos un tercio más y somos los mismos». Una sola persona investiga las desviaciones y además revisa el registro de cada lote. Este año fueron 80 lotes más. Con menos tiempo, las investigaciones se acortan. Una investigación corta encuentra la causa más a mano, casi siempre «error del operario». El arreglo es otra capacitación. **Y la falla vuelve, porque la causa seguía ahí.**',
        'Es una explicación razonable. También es una hipótesis, y Delcy la presentó como tal. Llevó una muestra para apoyarla: revisó 20 de las 45 desviaciones repetidas, y en 13 la acción anterior había sido «reentrenar».',
        'Esto se le escapa a cualquiera que mire los indicadores uno por uno. Cada área tenía el suyo y cada una pensaba que era un mal año propio. **En la mesa se vio que era el mismo problema.** Para eso se reúne la gente, y no solo se manda un archivo.',
        'La Resolución 1160 pide que las desviaciones importantes se investiguen para encontrar la causa y tomar acciones que eviten que se repitan. Y que el sistema tenga personal competente, con instalaciones y equipos suficientes [5]. Si casi un tercio se repite, esa parte no se está cumpliendo bien. Ya no es solo una cifra del tablero.',
      ],
    },
    {
      titulo: 'Cinco lotes con la misma marca',
      parrafos: [
        'Faltaba mirar los ocho rechazos. Tres eran casos distintos. **Los otros cinco eran iguales**: tabletas con la superficie picada, porque el polvo se pegó al punzón.',
        'Edwin había revisado los registros de los 320 lotes. En 24, la compresión arrancó menos de una hora después de limpiar los punzones. De esos salieron cuatro de los cinco rechazos. En los otros 296 lotes hubo uno.',
        '¿Tiene sentido? A primera vista, no: uno espera menos problemas con el metal recién limpio. Pero un estudio de laboratorio de 2026 encontró algo parecido. Con el punzón recién limpiado, dos excipientes comunes **se pegaban con más fuerza**. Con el almidón, el efecto se perdía en minutos. Con el manitol, en horas [1].',
        'Aquí hay que ir despacio. El estudio usó una prensa de laboratorio y polvos solos, no la fórmula de Rionegro. Cuatro lotes son pocos. Así que Delcy separó las tres cosas en el tablero. **Hecho:** cinco lotes rechazados por la misma causa visible. **Hipótesis:** influye el tiempo entre limpiar y usar. **Lo que falta:** probarlo con un ensayo.',
        'Edwin bajó la voz. El registro que nadie hizo el año pasado era, justamente, el que habría mostrado esto antes.',
      ],
    },
    {
      titulo: 'La decisión difícil',
      parrafos: [
        'Y entonces Jeison preguntó por marzo. El producto nuevo suma lotes, limpiezas, análisis y gente que entrenar. Es la misma gente que hoy no alcanza a investigar bien.',
        'Había tres caminos. Lanzar en marzo y contratar después. Mover el lanzamiento a junio y reforzar primero. O cancelarlo. Jeison defendió el primero con un argumento serio: hay un contrato firmado. Delcy defendió el segundo con otro: **si ponemos más carga sobre un sistema que ya está fallando, el próximo problema quizá no lo descubramos nosotros**. Lo descubriría un paciente.',
        'Alguien propuso un atajo. Un bono para el equipo que cierre las desviaciones en menos de 30 días. Delcy se opuso. Así bajarían los días y subirían los «errores humanos». Un premio al número empuja a mejorar el número, y **hay evidencia de que puede llevar a manipular lo que se informa** [6].',
        'Jeison tardó en contestar. Llamó al cliente desde la misma sala. Aceptaron junio. ICH Q10 dice que a la dirección le toca dar los recursos que el sistema necesita, y ponerlos donde hacen falta [3]. Ese día eso tuvo un costo: tres meses de ventas. **Quedó en el acta, con su nombre.**',
      ],
    },
    {
      titulo: 'El acta, y lo que pasó en julio',
      parrafos: [
        'El acta quedó en dos páginas. La primera dice qué se revisó y qué se concluyó. La segunda, cinco decisiones, cada una con responsable, fecha, recurso y forma de verificar. La tienes completa en las tablas de esta clase. Dos días después, Neida la contó en planta, turno por turno. Q10 también pide eso: que los resultados **se comuniquen a tiempo** [3].',
        'En julio volvieron a sentarse, una hora. El ensayo mostró que esperar más tiempo ayudaba con ese producto. Se fijó un tiempo mínimo entre limpieza y uso, y se aprobó con el procedimiento de cambios. En los 40 lotes siguientes no hubo ninguno con marcas. De las diez CAPA verificadas, ocho habían funcionado. El tiempo de cierre no bajó: siguió en 38 días. Delcy lo dijo primero, antes de que se lo preguntaran.',
        'El producto nuevo salió en junio. Jeison dio su anuncio con tres meses de retraso y una frase que no estaba en el borrador: «Salió cuando estábamos listos».',
        'Con esto cierras la unidad. Empezaste dibujando un proceso y terminas llevando sus números a la mesa donde se decide. La próxima unidad sigue el camino: cómo mejorar de forma continua, cómo cambiar sin romper lo que funciona y qué hace que la gente cuente la verdad.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Tres señales que se mueven juntas',
      alt: 'Subieron las desviaciones repetidas de 20 a 30 % y los resultados invalidados de 21 a 35 %, y bajaron las CAPA eficaces de 75 a 60 %.',
      eje: 'Porcentaje de cada total',
      barras: [
        { etiqueta: 'Desviaciones repetidas, año anterior', valor: 20, rotulo: '20 % (28 de 140)', tono: 'normal' },
        { etiqueta: 'Desviaciones repetidas, este año', valor: 30, rotulo: '30 % (45 de 150)', tono: 'alto' },
        { etiqueta: 'Resultados invalidados, año anterior', valor: 21.1, rotulo: '21 % (8 de 38)', tono: 'normal' },
        { etiqueta: 'Resultados invalidados, este año', valor: 35, rotulo: '35 % (14 de 40)', tono: 'alto' },
        { etiqueta: 'CAPA eficaces, año anterior', valor: 75, rotulo: '75 % (21 de 28)', tono: 'bien' },
        { etiqueta: 'CAPA eficaces, este año', valor: 60, rotulo: '60 % (18 de 30)', tono: 'alerta' },
      ],
      nota: 'En las dos primeras parejas conviene bajar. En la tercera, subir.',
      fuente: 'caso construido para la clase. Las cifras son inventadas.',
    },
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'La hipótesis que unió los indicadores',
      alt: 'Más producción con el mismo equipo lleva a investigaciones cortas, causas superficiales, arreglos débiles y fallas que regresan.',
      origen: 'Un tercio más de unidades, el mismo equipo',
      nodos: [
        { icono: 'Timer', titulo: 'Investigar rápido', efecto: 'Menos horas por caso', texto: 'Una persona para 150 desviaciones y 320 lotes.', tono: 'alerta' },
        { icono: 'Search', titulo: 'Causa a la mano', efecto: '«Error del operario»', texto: 'Se cierra con lo primero que aparece.', tono: 'alerta' },
        { icono: 'Repeat', titulo: 'Arreglo débil', efecto: 'Reentrenar otra vez', texto: '13 de las 20 repetidas que se revisaron.', tono: 'alto' },
        { icono: 'RefreshCw', titulo: 'La falla vuelve', efecto: 'Más trabajo', texto: 'Y el equipo tiene todavía menos tiempo.', tono: 'alto' },
      ],
      resultado: 'Un círculo que no se rompe pidiendo más velocidad.',
      fuente: 'hipótesis del caso, construida para la clase.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Acta de revisión por la dirección, página 1: qué se revisó',
      alt: 'La primera página del acta registra once puntos: datos de la reunión, acciones previas, indicadores, cambios de afuera y conclusión.',
      columnas: ['Punto', 'Lo que se presentó', 'Lo que se concluyó'],
      filas: [
        ['Reunión', '14 de enero, 8 a 10 a. m. Período: enero a diciembre. Asisten: gerencia general, dirección técnica, producción, mantenimiento.', 'Hay autoridad para decidir.'],
        ['Acciones anteriores', '3 de 4 cumplidas. Pendiente: registro de punzones.', 'No tuvo responsable ni fecha. Se retoma en la decisión 2.'],
        ['Quejas', '84 en 6 millones (14 por millón). Ahora 96 en 8 millones (12 por millón).', 'Mejora. Ningún producto subió por separado.'],
        ['Lotes rechazados', '6 de 240 (2,5 %). Ahora 8 de 320 (2,5 %). Cinco por adherencia.', 'La proporción no cambió. La causa repetida sí preocupa.'],
        ['Desviaciones', '28 repetidas de 140 (20 %). Ahora 45 de 150 (30 %). Cierre: de 29 a 38 días.', 'Las investigaciones no llegan a la causa.'],
        ['Fuera de especificación', '8 invalidados de 38 (21 %). Ahora 14 de 40 (35 %).', 'Revisar si cada invalidación tuvo prueba.'],
        ['CAPA', '21 eficaces de 28 (75 %). Ahora 18 de 30 (60 %).', 'Demasiadas acciones de «reentrenar».'],
        ['Autoinspección y visitas', 'Autoinspección de octubre: 9 hallazgos, 7 cerrados. Un cliente auditó en agosto, sin hallazgos críticos.', 'Los 2 abiertos vencen en febrero. Se mantienen.'],
        ['Contratistas', 'El laboratorio externo entregó 2 de 24 informes tarde.', 'Aceptable. Seguimiento trimestral.'],
        ['Cambios de afuera', 'Contrato para un producto nuevo, previsto para marzo.', 'Aumenta la carga del sistema. Ver decisión 3.'],
        ['Conclusión', '¿El sistema sigue siendo adecuado y eficaz?', '**Adecuado, con una debilidad seria:** no investiga al ritmo al que crece.'],
      ],
      fuente: 'ejemplo nuestro, hecho para la clase. Los datos son inventados.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Acta, página 2: qué se decidió',
      alt: 'Las cinco decisiones del acta llevan responsable, fecha, recurso y forma de verificar.',
      columnas: ['Decisión', 'Responsable', 'Fecha', 'Recurso', 'Cómo se verifica'],
      filas: [
        ['1. Contratar una persona para investigar desviaciones', 'Gerencia general', '28 de febrero', 'Cargo aprobado', 'Repetidas en 20 % o menos al cierre del año'],
        ['2. Registrar limpieza y uso de punzones, y ensayar el tiempo de espera', 'Mantenimiento, con producción', 'Registro: 1 de febrero. Ensayo: 30 de abril', 'Lotes de ensayo y analista', 'Cero lotes con marcas en los 40 siguientes al cambio'],
        ['3. Mover el lanzamiento de marzo a junio', 'Gerencia general', 'Hoy', 'Tres meses de ventas', 'Antes de lanzar: decisión 1 cumplida'],
        ['4. Revisar las 14 invalidaciones del año', 'Dirección técnica', '31 de marzo', 'Dos días de un analista', 'Cada una con causa demostrada, o se reabre'],
        ['5. No pagar bono por tiempo de cierre', 'Gerencia general', 'Hoy', 'No requiere', 'Se informa siempre el cierre junto con la eficacia'],
      ],
      nota: 'Siguen las firmas, la fecha de la próxima revisión y a quién se comunica. Seguimiento: primera semana de julio.',
      fuente: 'ejemplo nuestro, hecho para la clase. Los datos son inventados.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'Decir que no también se escribe',
      texto: 'La decisión 5 es un «no». Si queda en el acta, dentro de un año nadie tendrá que discutir otra vez el mismo bono sin saber por qué se rechazó.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'La acción pendiente no tenía responsable. ¿Qué haces con ella en esta reunión?',
      opciones: [
        { texto: 'La copias igual en el acta nueva, para que siga pendiente.', correcta: false, retro: 'Fallaría por la misma razón. Lo que hay que corregir es cómo está escrita.' },
        { texto: 'Preguntas si aún hace falta y le pones responsable y fecha.', correcta: true, retro: 'Puede que ya no se necesite. Si se necesita, sale con dueño, plazo y forma de verificar.' },
        { texto: 'Buscas quién debió hacerla y lo dejas anotado en el acta.', correcta: false, retro: 'El acta anterior no lo decía. Repartir culpas ahora no logra que se haga.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Jeison propone resumir el año así: «Las quejas bajaron, la calidad mejoró». ¿Qué respondes?',
      opciones: [
        { texto: 'Que es correcto, porque las quejas muestran lo que vive el paciente.', correcta: false, retro: 'Importan mucho, pero llegan tarde. Las fallas repetidas de hoy pueden ser las quejas de mañana.' },
        { texto: 'Que es falso, porque se rechazaron más lotes que el año pasado.', correcta: false, retro: 'La proporción es la misma: 2,5 %. La señal fuerte está en lo que se repite y en las acciones que no funcionan.' },
        { texto: 'Que las quejas bajaron, y otras señales muestran un sistema cargado.', correcta: true, retro: 'Dice las dos verdades. Una dirección necesita ambas para decidir bien.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Cuál de estas frases es una hipótesis?',
      opciones: [
        { texto: '«Cinco de los ocho lotes rechazados tenían la superficie picada».', correcta: false, retro: 'Es un hecho: se contó y se puede volver a contar.' },
        { texto: '«El tiempo entre limpiar y usar el punzón influye en las marcas».', correcta: true, retro: 'Explica los hechos y todavía hay que probarla. Por eso la decisión 2 incluye un ensayo.' },
        { texto: '«Mantenimiento hará un ensayo de tiempo de espera antes de mayo».', correcta: false, retro: 'Es una decisión: dice quién, qué y cuándo.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Un oficio que se aprende', texto: 'Leer una falla de compresión pide conocer cómo se fabrica. El curso de BPM te lleva por la planta, etapa por etapa.', boton: 'Ver el curso de BPM', ruta: '/curso-de-buenas-practicas-de-manufactura-bpm' },
    { titulo: 'Cierra la unidad con el examen', texto: 'Ya pasaste por procesos, indicadores y dirección. Mide cuánto te quedó y repasa solo lo que haga falta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Cómo preparó Delcy el tema de los punzones',
    enunciado: '8 lotes rechazados de 320. Cinco por adherencia. En 24 lotes la compresión arrancó menos de una hora después de limpiar; de ahí salieron 4 de los 5. Prepara el tema para la dirección.',
    pasos: [
      { titulo: 'Separa el grupo que se repite', accion: '5 de 8 rechazos, el 62,5 %, tienen la misma causa visible.', porque: 'El 2,5 % general no pide ninguna acción. Cinco casos iguales, sí.' },
      { titulo: 'Compara con y sin la condición', accion: 'Menos de una hora: 4 de 24, el 16,7 %. Los demás: 1 de 296, el 0,3 %.', porque: 'La diferencia es grande. Vale la pena estudiarla.' },
      { titulo: 'Busca si otros lo han visto', accion: 'Un estudio encontró más adherencia con el punzón recién limpiado, con dos excipientes [1].', porque: 'Le da sentido a la sospecha. No la demuestra, porque era otra prensa y otros polvos.' },
      { titulo: 'Di qué no sabes', accion: 'Son pocos lotes, y esos 24 también se parecen en otra cosa: casi todos fueron urgentes.', porque: 'Tal vez la causa sea la prisa. Si lo callas, alguien lo preguntará en la mesa.' },
      { titulo: 'Pide lo que hace falta', accion: 'Registro de limpieza y uso desde febrero, y un ensayo antes de mayo.', porque: 'La dirección no tiene que resolver el problema técnico. Tiene que dar el tiempo y los recursos para estudiarlo.' },
    ],
    conclusion: 'Un hecho, una hipótesis con apoyo, una duda reconocida y una petición concreta. Cabe en una hoja y se decide en diez minutos.',
  },
  practica: {
    titulo: 'Escribe tú la decisión 6', objetivo: [2, 4],
    enunciado: 'Al terminar, Edwin pone otro tema. El plan de mantenimiento preventivo tenía 50 trabajos y se hicieron 45. De esos 45, en 27 la máquina volvió a fallar por lo mismo antes de tres meses. El tablero del área dice: «Cumplimiento: 90 %», en verde. Jeison dice: «Con 90 % no hay nada que decidir».',
    preguntas: [
      '¿Qué dos indicadores saldrían de estos datos y cuánto dan?',
      '¿Qué hecho y qué hipótesis llevarías a la mesa?',
      'Escribe la decisión completa, lista para el acta.',
    ],
    pistas: [
      'Uno mide si el trabajo se hizo. El otro, si sirvió.',
      'El hecho se cuenta. La hipótesis explica: ¿qué puede estar pasando con las piezas, el tiempo o la causa?',
      'Qué, quién, cuándo, con qué y cómo se verifica.',
    ],
    solucion: [
      '**Los indicadores.** Cumplimiento: 45 ÷ 50 = 90 %. Trabajos seguidos de la misma falla: 27 ÷ 45 = 60 %. El primero está en verde. El segundo es el que preocupa.',
      '**Hecho:** en 6 de cada 10 trabajos la falla volvió. **Hipótesis:** el plan cambia piezas por calendario y no atiende lo que las daña.',
      '**La decisión.** «Mantenimiento analiza la causa de las 27 fallas, empezando por la tableteadora, y ajusta el plan antes del 31 de marzo, con un técnico dedicado dos semanas. Se verifica en septiembre: 20 % o menos con falla repetida».',
      'Si escribiste otra meta, está bien, siempre que puedas decir de dónde salió. Y si propusiste «hacer el 100 % de los trabajos», piénsalo: harías más de algo que no está funcionando.',
    ],
  },
  caso: {
    titulo: 'La frase que piden quitar', objetivo: [4, 5],
    contexto: 'El acta de Rionegro está lista para firmar. El área comercial la va a compartir con un cliente que visita la planta en febrero. Alguien le escribe a Delcy: «¿Podemos quitar la frase de la debilidad seria? Se ve mal. Lo demás está perfecto». Las decisiones no cambiarían.',
    pregunta: '¿Qué hace Delcy?',
    opciones: [
      { texto: 'Quita la frase, porque las decisiones siguen iguales y es lo que importa.', correcta: false, retro: 'El acta diría que se contrató gente y se movió un lanzamiento sin explicar la razón. Y dejaría de ser cierta.' },
      { texto: 'Hace dos versiones: una completa para la empresa y otra para el cliente.', correcta: false, retro: 'Dos versiones de un registro de calidad abren una duda mucho más grave que la frase.' },
      { texto: 'La deja, y prepara una explicación de la debilidad con lo que ya se hizo.', correcta: true, retro: 'Mostrar que encontraste un problema y actuaste habla bien del sistema. Qué se comparte con el cliente se acuerda aparte, sin alterar el acta.' },
      { texto: 'La cambia por «oportunidad de mejora», que dice lo mismo y suena mejor.', correcta: false, retro: 'No dice lo mismo. Le quita urgencia, y en un año nadie entenderá por qué se aplazó un lanzamiento.' },
    ],
  },
  errores: [
    { error: 'Abrir la reunión con los logros y dejar lo pendiente para el final.', correccion: 'Primero, las acciones anteriores. Después, lo que necesita decisión.' },
    { error: 'Presentar cada indicador por separado, un área tras otra.', correccion: 'Pregunta qué cuentan juntos. En Rionegro, cuatro indicadores hablaban de lo mismo.' },
    { error: 'Llevar una sospecha a la mesa como si fuera la causa.', correccion: 'Rotula: hecho, hipótesis, lo que falta por probar.' },
    { error: 'Resolver la demora premiando la velocidad.', correccion: 'Mide el cierre junto con la eficacia y pregunta qué le falta al equipo.' },
    { error: 'Suavizar el acta para que se vea bien.', correccion: 'El acta cuenta lo que se vio y se decidió. Su valor está en que sea cierta.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué la acción pendiente fue el primer punto?', respuesta: 'Porque mostró una debilidad del propio sistema: decisiones sin responsable ni fecha.' },
    { objetivo: 2, pregunta: '¿Qué contaban juntos los indicadores de Rionegro?', respuesta: 'Que el equipo creció menos que el trabajo: investigaciones cortas, arreglos débiles y fallas que vuelven.' },
    { objetivo: 2, pregunta: '¿Qué dos explicaciones tiene un porcentaje alto de resultados invalidados?', respuesta: 'Muchos errores de laboratorio, o una costumbre de culpar al laboratorio sin demostrarlo.' },
    { objetivo: 3, pregunta: '¿Por qué el estudio de los punzones no probaba la causa?', respuesta: 'Usó una prensa de laboratorio y otros polvos. Apoya la sospecha, y hacía falta un ensayo propio.' },
    { objetivo: 4, pregunta: '¿Qué cinco columnas tiene la página de decisiones?', respuesta: 'Decisión, responsable, fecha, recurso y cómo se verifica.' },
    { objetivo: 5, pregunta: '¿Con qué argumento se movió el lanzamiento?', respuesta: 'El sistema ya no alcanzaba a investigar bien. Más carga aumentaba el riesgo de que un problema llegara al paciente.' },
  ],
  resumen: [
    'Empieza por **lo que quedó pendiente**. Dice si las decisiones de esa mesa se cumplen.',
    'Lee los indicadores **juntos**. Un problema suele aparecer en varios a la vez.',
    'Separa **hecho, hipótesis y decisión**, y di lo que no sabes.',
    'El acta completa tiene **qué se revisó, qué se concluyó y qué se decidió**, con responsable, fecha, recurso y verificación.',
    'Proteger al paciente a veces **cuesta ventas**. Esa decisión también se firma.',
  ],
  referencias: [
    TSOSIE,
    OMS('Anexo 2, numeral 1.6'),
    Q10('Numerales 2.4, 2.6, 3.2.4 y 4.1 a 4.3'),
    FELLOWS,
    R1160('Anexo 1, numerales 1.2 y 1.3'),
    AGKAVANAKI,
  ],
  keywords: ['acta de revisión por la dirección', 'ejemplo de revisión por la dirección', 'laboratorio farmacéutico colombiano', 'desviaciones repetidas', 'adherencia a punzones', 'decisiones de la alta dirección', 'caso de gestión de calidad'],
};
