/**
 * Clase 11. Fuentes leídas en su texto oficial el 22-dic-2026: OMS, Serie de Informes Técnicos
 * 986, Anexo 2 (introducción y capítulos 1 y 2; en inglés, parafraseada); Resolución 1160 de
 * 2016, Anexo 1 (numerales 1.2, 1.3, 2.1, 9.6, 9.11 a 9.14, 15.27 y 16.3). De Stranzinger 2019 y
 * Sakuda 2020, texto completo.
 *
 * Qué obliga y qué recomienda: en Colombia obliga el Anexo 1 de la 1160. El «sistema de calidad
 * farmacéutico» de la OMS de 2014 es recomendación, y así se dice en cada tabla.
 *
 * Cálculos: peso objetivo 350 mg y límite de 5 % (ejemplo nuestro) dan 332,5 a 367,5 mg, o sea
 * 17,5 mg por encima. La serie de promedios (351, 352, 354, 357, 361 y 364) es inventada.
 * De Stranzinger: con la lactosa más fina, el peso subió de 24,4 a 34,1 mg al aumentar la fuerza;
 * 34,1 / 24,4 = 1,40, un 40 % más. Tamaños y equipo no son los de este caso.
 * El detalle de ICH Q10 está en la Unidad 3 y no se adelanta aquí.
 */
import { res1160, trs986, stranzinger, sakuda } from './fuentes.mjs';

export default {
  titulo: 'Principios generales de BPM de la OMS y el sistema de calidad farmacéutico',
  estiloCitas: 'vancouver',
  duracion: 21,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Hoy vamos a pasar una noche en una planta, al lado de una máquina que llena cápsulas. Las buenas prácticas se explican mejor ahí que en un auditorio. Y al amanecer vas a ver por qué no alcanzan solas, y qué les agrega un sistema de calidad.' },
  objetivo: 'El objetivo de esta clase es que reconozcas los principios de las buenas prácticas en una tarea de todos los días, y que expliques qué cambia cuando esas prácticas viven dentro de un sistema que aprende.',
  gancho: {
    titulo: 'Las dos de la mañana, todo dentro del límite',
    texto: 'En una planta de Montería, Eider opera la encapsuladora del turno de noche. Cada media hora pesa veinte cápsulas y anota el promedio. El peso esperado es de trescientos cincuenta miligramos. A las once y media salió 351. Después, 352, 354 y 357. A la una y media, 361. A las dos, 364. El límite es 367,5, así que todas las casillas están en verde. Eider llama a la supervisora: «Esto está subiendo». Ella mira la hoja: «Pero está dentro. Sigue, que el lote sale a las seis». Eider se queda con la mano cerca del botón de parada. ¿Tú qué harías?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un profesional de bata muestra un frasco a un grupo que lo escucha alrededor de una mesa.',
      pie: 'Un procedimiento sirve cuando quien lo usa también entiende para qué existe.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/restos-de-insecto-dentro-del-empaque.webp', ancho: 764, alto: 328,
      alt: 'Interior de una caja de cartón con dos puntos oscuros en el fondo, y al lado una ampliación donde se ven los restos de un insecto partido en dos.',
      pie: 'Restos de un insecto dentro del empaque de una muestra de ciprofloxacino. La flecha lleva a la ampliación. La encontraron en un estudio sobre calidad de medicamentos en Myanmar [3]. Ningún análisis del principio activo la habría visto. No sabemos en qué momento entró. Es justo lo que las buenas prácticas intentan evitar: que haya que preguntárselo.',
      credito: { fuente: 'Sakuda M, Yoshida N, Takaoka T, et al. Pharmacy (Basel). 2020;8(1):45, figura 2', url: 'https://doi.org/10.3390/pharmacy8010045', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/lecho-de-polvo-con-orificios-de-dosificacion.webp', ancho: 787, alto: 583,
      alt: 'Vista superior de un anillo de polvo blanco con ocho orificios redondos; al lado, la punta metálica del dosificador y un detalle de dos orificios con grietas alrededor.',
      pie: 'Así se dosifica el polvo en un tipo de encapsuladora. En a, el lecho visto desde arriba, con los huecos que deja cada toma. En b, la punta que entra, aprieta el polvo y se lo lleva. En c, dos huecos de cerca, con grietas en el borde. Con este polvo muy fino, apretar más hizo subir el peso de 24,4 a 34,1 miligramos [4]. Es un equipo de investigación, distinto al del caso.',
      credito: { fuente: 'Stranzinger S, Faulhammer E, Li J, et al. Int J Pharm X. 2019;1:100004, figura 6', url: 'https://doi.org/10.1016/j.ijpx.2018.100004', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    { pregunta: 'Si todos los datos están dentro del límite, ¿hay algo que contar?', respuesta: 'Puede haberlo. El límite dice si el dato de hoy se acepta. El orden de los datos dice hacia dónde va el proceso.' },
    { pregunta: '¿Quién hace la calidad de una cápsula: quien la analiza o quien la llena?', respuesta: 'Quien la llena, y todo lo que hay detrás. El laboratorio la comprueba. No la puede agregar al final.' },
  ],
  objetivos: [
    'Explicar los dos riesgos que las buenas prácticas buscan controlar.',
    'Reconocer los principios de las buenas prácticas en una tarea concreta de planta.',
    'Distinguir entre un dato dentro del límite y un proceso bajo control.',
    'Señalar qué agrega el sistema de calidad farmacéutico y quién responde por cada decisión.',
  ],
  conceptos: [
    { icono: 'Shuffle', termino: 'Contaminación cruzada', definicion: 'Que un producto termine con algo de otro, o con un material que no debía tener. Es uno de los dos riesgos centrales de la producción [1].' },
    { icono: 'Tag', termino: 'Mezcla o confusión', definicion: 'Que lo correcto termine en el lugar equivocado. Por ejemplo, un envase bien hecho con la etiqueta de otro producto [1].' },
    { icono: 'LineChart', termino: 'Tendencia', definicion: 'Varios datos seguidos que se mueven en la misma dirección. Puede avisar antes de que alguno se salga del límite.' },
    { icono: 'Network', termino: 'Sistema de calidad farmacéutico', definicion: 'El conjunto que propone la OMS: buenas prácticas, gestión de riesgos, dirección comprometida y mejora continua, trabajando juntas [2].' },
    { icono: 'Stamp', termino: 'Persona autorizada', definicion: 'Quien responde por el cumplimiento técnico y regulatorio del producto terminado, y aprueba que el lote salga a la venta [1].' },
  ],
  mapa: {
    centro: 'De las buenas prácticas al sistema',
    ramas: [
      { titulo: 'Dos riesgos', icono: 'AlertTriangle', nodos: ['Contaminación cruzada', 'Confusiones'] },
      { titulo: 'Las buenas prácticas', icono: 'ClipboardList', nodos: ['Definir', 'Demostrar', 'Entrenar', 'Registrar', 'Rastrear'] },
      { titulo: 'Lo que agrega el sistema', icono: 'Network', nodos: ['Riesgo', 'Tendencias', 'Causa raíz', 'Mejora'] },
      { titulo: 'Quién decide', icono: 'Users', nodos: ['Quien opera avisa', 'Calidad investiga', 'La persona autorizada libera', 'La dirección responde'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que un análisis final no puede arreglar',
      parrafos: [
        'Un medicamento tiene una rareza: quien lo usa no puede saber si está bien hecho. Un pan viejo se nota. Una cápsula con otro principio activo se ve igual que la buena.',
        'Podríamos pensar que para eso está el laboratorio. Pero el laboratorio analiza unas cuantas unidades y las demás se van sin que nadie las abra. Por eso las buenas prácticas se concentran en lo que pasa **antes**: en reducir los riesgos propios de fabricar. El manual colombiano los resume en dos [1].',
        'Uno es la **contaminación cruzada**. Queda polvo del producto anterior, alguien pasa de un área a otra, una puerta no cierra. El otro es la **confusión**: todo está bien hecho, pero en el lugar equivocado. El blíster correcto en la caja de al lado.',
        'Si miras una planta con esos dos riesgos en la cabeza, las reglas dejan de parecer caprichos. La esclusa, el cambio de uniforme, el despeje de línea, la etiqueta en cada tambor. Cada una le cierra la puerta a uno de los dos.',
      ],
    },
    {
      titulo: 'Los principios, en una noche de trabajo',
      parrafos: [
        'La OMS y el manual colombiano enumeran los principios con palabras muy parecidas [1,2]. Vamos a buscarlos en la sala de Eider, que es donde existen de verdad.',
        '**El proceso está definido.** Hay una instrucción que dice a qué velocidad llenar y cada cuánto pesar. **Y está demostrado.** Alguien validó que, llenando así, las cápsulas salen bien. **Hay con qué hacerlo:** una balanza calibrada, un área adecuada, gente entrenada. **La instrucción se entiende.** El manual pide que se escriba en lenguaje claro y sin ambigüedades [1]. Si a las dos de la mañana hay que adivinar, está mal escrita.',
        '**Lo que se hace queda registrado** en el momento, con hora e iniciales [1]. No al final del turno, de memoria. **Y se puede rastrear.** Con el número de lote se reconstruye la historia completa. Por último, **hay cómo devolverse**: un sistema para retirar un lote del mercado y para investigar los reclamos [1].',
        'Fíjate que la lista empieza en el diseño y termina en la calle. Las buenas prácticas no son un control. Son una cadena, y se rompe por cualquiera de sus eslabones.',
      ],
    },
    {
      titulo: 'Un dato verde y un proceso que se mueve',
      parrafos: [
        'Volvamos a la hoja. La supervisora tiene razón en algo: 364 es menor que 367,5. Ese dato se acepta. Lo que está mirando es una foto.',
        'Eider está mirando la película. Seis promedios, y cada uno más alto que el anterior. Si el peso variara por azar, unas veces subiría y otras bajaría. Aquí algo empuja siempre hacia el mismo lado, y cada vez más rápido. A ese paso, la medida siguiente puede quedar fuera.',
        '¿Qué dice la norma? El manual colombiano pide que los registros muestren que la cantidad y la calidad son las esperadas, y que **cualquier variación** se registre y se investigue [1]. No dice «cuando se salga». La OMS lo expresa todavía más claro. Recomienda seguir el proceso, tener en cuenta los resultados al liberar un lote y usarlos para **prevenir** la próxima desviación [2].',
        'Entonces la pregunta correcta a las dos de la mañana no es «¿está dentro?». Es «¿qué está cambiando?». La primera se responde con una resta. La segunda, solo si alguien va a mirar la máquina.',
      ],
    },
    {
      titulo: 'Qué le agrega el sistema',
      parrafos: [
        'Hasta aquí, buenas prácticas. Eider tenía instrucción, balanza, registro y entrenamiento. Todo eso funcionó, y aun así el aviso estuvo a punto de perderse. Eso es lo que la OMS quiso resolver en 2014 cuando puso las buenas prácticas **dentro** de un sistema de calidad farmacéutico [2].',
        '¿Qué agrega? Primero, la **gestión del riesgo**. El esfuerzo se reparte según lo que puede dañar a un paciente, no según lo que siempre se ha revisado. Segundo, el **conocimiento**. Lo que se aprendió al desarrollar el producto le llega a quien lo fabrica. Tercero, la **causa raíz**. Ante una desviación se busca por qué ocurrió, se corrige y después se comprueba que la corrección funcionó [2].',
        'Cuarto, los cambios se evalúan **dos veces**: antes de aplicarlos y después, para ver si trajeron algo que nadie esperaba. Y quinto, la **dirección** se sienta al menos una vez al año a revisar cómo va el sistema, y pone los recursos [2].',
        'Una aclaración sobre su peso. En Colombia obliga la Resolución 1160, que ya pide investigar desviaciones, aprobar cambios y evaluar la calidad del producto con regularidad [1]. El sistema completo, con ese nombre y esas cinco piezas, es una recomendación de la OMS. Muchas empresas lo usan porque ordena lo que la norma ya exige.',
      ],
    },
    {
      titulo: 'Quién puede parar y quién puede liberar',
      parrafos: [
        'Un sistema también reparte el poder, y conviene saberlo antes de necesitarlo.',
        '**Quien opera** ve primero. Su tarea es registrar y avisar. En una buena planta también puede detener la máquina sin pedir permiso. Esto último es una práctica que recomendamos; la norma no lo dice así. **Producción** decide cómo seguir según el procedimiento. **Calidad** investiga, y aquí sí hay una regla: el jefe de producción y el de control de calidad deben ser **independientes** [1]. Si el que tiene afán por entregar también decide si está bien, ya sabemos qué va a decidir.',
        'La **persona autorizada** aprueba la salida del lote. Antes de hacerlo debe asegurarse de varias cosas. Que el proceso esté validado, que se hicieron los controles y que los cambios y las desviaciones se reportaron [1]. No firma un certificado de análisis. Firma una historia.',
        '¿Y el gerente? La OMS le pone la responsabilidad final de que el sistema exista y tenga recursos [2]. La norma colombiana dice que el objetivo de calidad es responsabilidad de la alta dirección [1]. Por eso la frase «el lote sale a las seis» no la inventó la supervisora. Alguien con más poder que ella le enseñó qué se premia.',
      ],
    },
    {
      titulo: 'Lo que apareció cuando alguien miró',
      parrafos: [
        'Eider paró. La supervisora no estaba contenta, pero anotó la hora: dos y siete. Separaron las cápsulas llenadas desde la una y las identificaron. Luego abrieron la máquina.',
        'El polvo se compacta con unas piezas que lo aprietan antes de pasarlo a la cápsula. Mantenimiento las había ajustado esa tarde. Una se estaba apretando sola, poco a poco. Con más fuerza cabe más polvo en el mismo espacio, y eso se ha medido en polvos muy finos [4]. La cápsula se ve igual y lleva más.',
        'Ajustar la pieza tomó veinte minutos. Lo importante vino por la mañana. ¿Por qué nadie en el turno sabía del ajuste? Porque mantenimiento lo consideró rutina y no lo reportó. ¿Por qué el formato no mostraba la subida? Porque pedía una marca de «cumple», no una gráfica. Ninguna de las dos respuestas era Eider.',
        'El lote se liberó en parte, tres días después. Lo separado se rechazó. El formato nuevo tiene una línea donde cada peso es un punto. Parece poca cosa. Es la diferencia entre una planta que cumple y una planta que **aprende**: la próxima vez, cualquiera va a poder ver lo que Eider vio.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Dos riesgos y las barreras que los frenan',
      alt: 'La contaminación cruzada se frena con separación, limpieza y aire; la confusión, con despeje de línea, etiquetas y conciliación.',
      origen: 'Fabricar un medicamento',
      nodos: [
        { icono: 'Wind', titulo: 'Contaminación cruzada', efecto: 'Lleva algo que no debía', texto: 'Se frena con áreas separadas, limpieza comprobada, control del aire y cambio de ropa.', tono: 'alto' },
        { icono: 'Shuffle', titulo: 'Confusión', efecto: 'Está donde no debía', texto: 'Se frena con el despeje de línea, la identificación de cada recipiente y el conteo de etiquetas.', tono: 'alerta' },
      ],
      resultado: 'Una buena práctica se entiende cuando sabes a cuál de los dos le cierra la puerta [1].',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Lo que Eider vio en la hoja',
      alt: 'El exceso de peso sube en cada control: 1, 2, 4, 7, 11 y 14 miligramos, cada vez más cerca del límite de 17,5.',
      eje: 'Miligramos por encima del peso esperado',
      barras: [
        { etiqueta: '11:30 p. m.', valor: 1, rotulo: '1 mg', tono: 'bien' },
        { etiqueta: '12:00 a. m.', valor: 2, rotulo: '2 mg', tono: 'bien' },
        { etiqueta: '12:30 a. m.', valor: 4, rotulo: '4 mg', tono: 'bien' },
        { etiqueta: '1:00 a. m.', valor: 7, rotulo: '7 mg', tono: 'alerta' },
        { etiqueta: '1:30 a. m.', valor: 11, rotulo: '11 mg', tono: 'alerta' },
        { etiqueta: '2:00 a. m.', valor: 14, rotulo: '14 mg', tono: 'alto' },
      ],
      referencia: { valor: 17.5, texto: 'Límite del ejemplo: 17,5 mg, el 5 % de 350 mg' },
      nota: 'Ninguna barra cruza la línea y, sin embargo, el proceso ya cambió. Son datos inventados, y el límite es solo del ejemplo.',
      fuente: 'elaboración nuestra.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'La misma noche con buenas prácticas y con sistema',
      alt: 'Las buenas prácticas registran, investigan y corrigen; el sistema de calidad además usa tendencias, comprueba la eficacia y revisa con la dirección.',
      columnas: ['Situación', 'Lo que la 1160 exige [1]', 'Lo que la OMS agrega como recomendación [2]'],
      filas: [
        ['El peso sube', 'Registrar e investigar la variación', 'Vigilar el proceso y actuar antes de la desviación'],
        ['Se ajusta una pieza', 'Un sistema para aprobar los cambios que afecten la calidad', 'Evaluar también después: ¿trajo algo inesperado?'],
        ['Se corrige la falla', 'Documentar la desviación', 'Buscar la causa raíz y seguir la eficacia de la acción'],
        ['Termina el año', 'Evaluar con regularidad la calidad del producto', 'Revisión por la dirección, al menos anual'],
      ],
      nota: 'La columna del medio se puede exigir en una inspección. La de la derecha es una buena guía para que la del medio funcione.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'clave',
      titulo: 'Tres puntos y una pregunta',
      texto: 'Cuando varios datos seguidos van hacia el mismo lado, pregunta qué cambió, aunque todos cumplan. Cuántos puntos justifican parar es una regla que tu planta debe definir antes, no a las dos de la mañana.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'La máquina avisa: ¿qué hago?',
      alt: 'Ante un aviso se mira si el dato está fuera del límite, si hay tendencia y si existe una causa conocida antes de seguir llenando.',
      preguntas: [
        { pregunta: '¿Algún dato está fuera del límite?', respuestas: [
          { cuando: 'Sí', hacer: 'Para. Separa lo producido desde el último dato bueno y avisa a calidad.', tono: 'alto' },
          { cuando: 'No', hacer: 'Mira los datos anteriores, no solo el último.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Van todos hacia el mismo lado?', respuestas: [
          { cuando: 'Sí', hacer: 'Avisa ahora, y para si se acerca al límite. Anota la hora y lo que viste.', tono: 'alerta', sigue: true },
          { cuando: 'No, suben y bajan', hacer: 'Sigue y registra. Es la variación normal.', tono: 'bien' },
        ] },
        { pregunta: '¿Se encontró la causa?', respuestas: [
          { cuando: 'Sí', hacer: 'Se corrige con autorización, se comprueba el peso y se reanuda. Queda escrito.', tono: 'bien' },
          { cuando: 'No', hacer: 'No se reanuda «a ver qué pasa». Decide calidad con producción.', tono: 'alto' },
        ] },
      ],
      fuente: 'elaboración nuestra. Es un ejemplo; tu procedimiento manda.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'En una línea de empaque sobran dieciocho etiquetas al terminar el lote. El operario las bota y sigue. ¿Qué riesgo quedó abierto?',
      opciones: [
        { texto: 'El de contaminación cruzada, porque las etiquetas traen polvo del área.', correcta: false, retro: 'Podría pasar, pero no es lo principal. Mira qué significa que sobren justo dieciocho.' },
        { texto: 'El de confusión, porque puede haber dieciocho cajas sin su etiqueta.', correcta: true, retro: 'O con otra. Por eso se cuentan las etiquetas entregadas, usadas y sobrantes. La cuenta que no cuadra es un aviso.' },
        { texto: 'Ninguno, porque las etiquetas que sobran no llegaron al paciente.', correcta: false, retro: 'El problema no son las que sobraron. Son las cajas donde faltaron.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Otro turno registra estos promedios: 352, 348, 351, 349, 353, 347. ¿Qué harías?',
      opciones: [
        { texto: 'Seguir y registrar, porque suben y bajan cerca de lo esperado.', correcta: true, retro: 'Así se ve un proceso que varía por azar. Parar aquí y ajustar la máquina podría desordenarla.' },
        { texto: 'Parar, porque ningún promedio fue exactamente de trescientos cincuenta.', correcta: false, retro: 'Ningún proceso da siempre el mismo número. Perseguir el valor exacto introduce más variación.' },
        { texto: 'Avisar a calidad, porque el último dato es el más bajo de todos.', correcta: false, retro: 'Alguno tiene que ser el más bajo. Lo que preocupa es una dirección sostenida, y aquí no la hay.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'La persona autorizada recibe un lote con análisis conformes y una desviación sin cerrar. El cliente llama cada hora. ¿Qué corresponde?',
      opciones: [
        { texto: 'Liberar con los análisis y cerrar la desviación la semana entrante.', correcta: false, retro: 'Los análisis no explican la desviación. Si la investigación encuentra algo, el producto ya estará en la calle.' },
        { texto: 'Pedirle a la gerencia que decida, porque el cliente es importante.', correcta: false, retro: 'La aprobación del lote es función de la persona autorizada. La gerencia pone recursos para investigar rápido; no firma por ella.' },
        { texto: 'Esperar la investigación y decidir con el efecto sobre ese lote.', correcta: true, retro: 'Antes de liberar debe asegurarse de que las desviaciones se reportaron y se evaluaron [1]. El teléfono no es un criterio.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Entrena el ojo con casos de planta', texto: 'Desviaciones, controles en proceso y liberación. Responde y mira por qué.', boton: 'Resolver el examen de calidad', ruta: '/examenes/examen-de-calidad-farmaceutica' },
    { titulo: 'Recuerda para quién es la cápsula', texto: 'Mira en el omeprazol por qué la forma en que se fabrica una cápsula cambia cómo actúa.', boton: 'Abrir el omeprazol', ruta: '/vademecum/omeprazol' },
  ],
  ejemploResuelto: {
    titulo: 'El cambio de producto del sábado',
    enunciado: 'En una planta de Bogotá, la misma tolva se usa para un antialérgico y luego para un suplemento de calcio. El sábado, el turno limpia y arranca. El lunes, calidad encuentra que la hoja de limpieza está firmada, pero falta la muestra que comprueba que no quedó residuo. Hay doscientos kilos ya mezclados. ¿Cómo se piensa esto?',
    pasos: [
      { titulo: 'Nombra el riesgo', accion: 'Contaminación cruzada: antialérgico en un suplemento que toma gente sana.', porque: 'Con el riesgo claro, la muestra que falta deja de ser «un papelito».' },
      { titulo: 'Separa lo que se hizo de lo que se demostró', accion: 'Hay prueba de que alguien limpió. No hay prueba de que quedó limpio.', porque: 'Las buenas prácticas piden las dos cosas: ejecutar y poder demostrarlo con registros [1].' },
      { titulo: 'Detén el producto', accion: 'Los doscientos kilos quedan en cuarentena con su etiqueta.', porque: 'Todavía es una pregunta. Si la mezcla se encapsula y se empaca, se vuelve un problema más grande y más caro.' },
      { titulo: 'Busca el dato que falta', accion: 'Se analiza la mezcla para buscar residuo del antialérgico y se revisa el equipo.', porque: 'Un resultado limpio ayuda, pero se toma de unas muestras. Se evalúa junto con cómo se limpió y cómo quedó validado ese lavado.' },
      { titulo: 'Pregunta por qué se saltó', accion: 'El laboratorio no trabaja los sábados, y el plan de producción no lo tuvo en cuenta.', porque: 'La causa no es el descuido de una persona. Es un plan que pedía algo imposible.' },
      { titulo: 'Corrige el sistema', accion: 'Se cambia la programación: los cambios de producto se hacen de lunes a viernes, o hay turno de laboratorio.', porque: 'Al mes se revisa si volvió a pasar. Sin esa revisión, nadie sabe si la corrección sirvió [2].' },
    ],
    conclusion: 'La decisión sobre los doscientos kilos la tomó la persona autorizada, con el informe completo. La lección quedó en el calendario de producción, que es donde había nacido el problema.',
  },
  practica: {
    titulo: 'La queja que llegó dos veces', objetivo: [2, 4],
    enunciado: 'Trabajas en calidad en un laboratorio de Villavicencio. Una droguería reporta un frasco de jarabe con la tapa floja. Producción revisa las muestras guardadas de ese lote y están bien. Alguien propone responder: «Caso aislado, posible mal manejo del cliente». Buscas en el archivo y encuentras otra queja igual, de hace cuatro meses, sobre otro lote. También se cerró como caso aislado.',
    preguntas: ['¿Qué principio de las buenas prácticas falló cuando se cerró la primera queja?', '¿Qué datos pides antes de contestar la segunda?', '¿Qué le agrega un sistema de calidad que no haría una respuesta rápida?'],
    pistas: ['Relee el último tramo de la cadena: lo que pasa cuando el producto ya está en la calle.', 'Piensa en la tapadora: su fuerza, sus ajustes, quién la revisa y cada cuánto.', 'Dos lotes, un mismo defecto. ¿Quién tendría que haber visto las dos quejas juntas?'],
    solucion: [
      '**Falló el aprendizaje.** El manual pide examinar los reclamos, investigar la causa del defecto y prevenir que se repita [1]. La primera queja se contestó, pero no se investigó.',
      '**Pides** los controles de cierre de los dos lotes, los ajustes de la tapadora en esas fechas, los cambios de proveedor de tapas y otras quejas del mismo envase. Si el defecto pudo alcanzar otros lotes, también se revisan.',
      '**El sistema junta las piezas.** Una queja sola parece mala suerte. Dos con el mismo defecto son una tendencia. La OMS recomienda revisar cada año, por producto, todas las quejas, las desviaciones y la eficacia de las acciones [2]. Ahí las dos habrían quedado en la misma página.',
      'A la droguería se le contesta la verdad: que se está investigando, qué debe hacer con las unidades que tiene y cuándo tendrá respuesta.',
    ],
  },
  caso: {
    titulo: 'La cuarta desviación por «error humano»', objetivo: [2, 4],
    contexto: 'En lo que va del año, una planta de Barranquilla tiene cuatro desviaciones por lotes pesados con una materia prima equivocada. En las cuatro, la causa escrita es «error humano» y la acción es «reentrenar al operario». Fueron cuatro operarios distintos. Te piden aprobar el cierre de la última, con la misma causa y la misma acción.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'La apruebas y pides que el reentrenamiento dure el doble de tiempo.', correcta: false, retro: 'Es la misma acción con más horas. Si ya falló tres veces, el dato dice que la causa está en otra parte.' },
      { texto: 'La devuelves y pides mirar qué tienen en común las cuatro pesadas.', correcta: true, retro: 'Cuatro personas y un mismo error apuntan al sitio: rótulos parecidos, bolsas vecinas, poca luz. Buscar la causa probable y comprobar la eficacia es lo que recomienda la OMS [2].' },
      { texto: 'La apruebas, pero le propones a la gerencia una sanción para los cuatro.', correcta: false, retro: 'La quinta desviación no va a desaparecer. Va a dejar de reportarse, y eso es peor.' },
      { texto: 'La devuelves hasta que producción cambie todos los rótulos de la bodega.', correcta: false, retro: 'Puede que el rótulo sea la causa, pero todavía no lo sabes. Es otra acción sin investigación detrás.' },
    ],
  },
  errores: [
    { error: 'Leer cada dato por separado y no la serie completa.', correccion: 'Una marca de «cumple» borra la dirección. Dibuja los puntos: la tendencia aparece sola.' },
    { error: 'Creer que las buenas prácticas son cosa del laboratorio de control.', correccion: 'Empiezan en el diseño del proceso y llegan hasta el retiro del mercado. El laboratorio es un eslabón [1].' },
    { error: 'Escribir «error humano» y cerrar.', correccion: 'Pregunta qué hizo fácil equivocarse. Ahí suele estar lo que sí se puede cambiar.' },
    { error: 'Presentar el sistema de calidad de la OMS como obligatorio en Colombia.', correccion: 'Obliga la Resolución 1160. La guía de 2014 recomienda, y ayuda a que lo exigido funcione [1,2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son los dos riesgos que las buenas prácticas buscan reducir?', respuesta: 'La contaminación cruzada y las mezclas o confusiones.' },
    { objetivo: 2, pregunta: '¿Por qué se registra en el momento y no al final del turno?', respuesta: 'Porque el registro debe demostrar lo que pasó. De memoria, a las seis de la mañana, se escribe lo que debió pasar.' },
    { objetivo: 2, pregunta: 'Un procedimiento existe, pero el turno no lo entiende. ¿Se cumple el principio?', respuesta: 'No. Las instrucciones deben ser claras y sin ambigüedades para quien las usa.' },
    { objetivo: 3, pregunta: '¿Puede un proceso estar cambiando si todos los datos cumplen?', respuesta: 'Sí. Varios datos seguidos en la misma dirección avisan antes de que alguno se salga.' },
    { objetivo: 4, pregunta: '¿Qué pregunta hace el sistema de calidad después de corregir?', respuesta: 'Si la corrección funcionó, y si el cambio trajo algo que nadie esperaba.' },
    { objetivo: 4, pregunta: '¿Por qué producción y control de calidad tienen jefes independientes?', respuesta: 'Para que quien debe entregar no sea el mismo que decide si está bien.' },
  ],
  resumen: [
    'Las buenas prácticas reducen dos riesgos: **contaminación cruzada** y **confusión**.',
    'Son una cadena: definir, demostrar, entrenar, registrar, rastrear y poder devolverse.',
    '**Dentro del límite** no es lo mismo que **bajo control**. Mira la serie, no solo el último dato.',
    'El sistema de calidad agrega riesgo, conocimiento, causa raíz y dirección. En Colombia es una **recomendación** sobre una base obligatoria.',
    'Quien opera avisa, calidad investiga y la **persona autorizada** libera.',
  ],
  referencias: [
    res1160('Anexo 1, numerales 1.2, 1.3, 2.1, 9.6, 9.11, 9.14 y 15.27'),
    trs986('Numerales 1.1 a 1.10 y 2.1'),
    sakuda,
    stranzinger,
  ],
  keywords: ['principios de BPM OMS', 'sistema de calidad farmacéutico OMS', 'contaminación cruzada y confusiones', 'tendencias en control de proceso', 'persona autorizada liberación de lotes', 'BPM en la planta farmacéutica'],
};
