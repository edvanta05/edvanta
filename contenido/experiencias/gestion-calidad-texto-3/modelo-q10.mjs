/**
 * Clase 15. Fuentes leídas: ICH Q10 completa; OMS TRS 986 Anexo 2, sección 1; Resolución 1160 de 2016,
 * Anexo 1 numerales 1, 7, 8 y 17, y Anexo 3 numerales 1.3 a 1.8; VanDuyse 2021
 * en texto completo (PubMed Central).
 *
 * Las cifras del gráfico se copiaron de VanDuyse 2021: puntajes medios de una
 * autoevaluación de 1 a 5, antes y después de publicarse Q10. No hay cálculos.
 * El caso de Manizales y la tabla de escalamiento son elaboración nuestra.
 */
import { R1160, Q10, OMS, VANDUYSE } from './fuentes.mjs';

export default {
  titulo: 'Modelo ICH Q10: objetivos, ciclo de vida y responsabilidad de la dirección',
  estiloCitas: 'vancouver',
  duracion: 20,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. En esta clase abrimos por fin la guía ICH Q10, la que describe cómo debería funcionar el sistema de calidad de una empresa farmacéutica. Es un documento corto, y casi todo cabe en tres preguntas. Qué queremos lograr. Durante cuánto tiempo. Y quién responde. La tercera suele incomodar un poco, porque apunta hacia la gerencia. Vamos a verla sin rodeos.' },
  objetivo: 'El objetivo de hoy es que puedas mirar un problema de planta y reconocer tres cosas: qué meta del sistema está fallando, en qué etapa de la vida del producto nació y qué parte de la solución le toca a la dirección.',
  gancho: {
    titulo: 'El secado que solo una persona entendía',
    texto: 'En un laboratorio de Manizales, Ingrid dirige la producción de unas tabletas que salieron al mercado hace un año. Los lotes cumplen, pero nadie está tranquilo. El tiempo de secado que dice el procedimiento nunca alcanza, y en cada turno lo alargan a ojo. Esta semana, un lote quedó con la humedad por fuera del límite. Ingrid busca al químico que desarrolló el producto. Renunció hace ocho meses. Busca su informe: dos páginas. Entonces sube a hablar con Rubiel, el gerente, que le contesta sin levantar la vista: «Eso es un tema de calidad, resuélvanlo ustedes». ¿Tiene razón Rubiel?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Cinco profesionales, unos de uniforme y otros de traje, miran juntos una tableta sobre una mesa.',
      pie: 'En el modelo Q10, la dirección participa en el sistema de calidad. No solo recibe el informe al final.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/granulador-y-secador-continuos.webp', ancho: 748, alto: 491,
      alt: 'Equipo de granulación y secado con rótulos en inglés, y dos fotos del granulado húmedo avanzando por el secador.',
      pie: 'Un equipo que granula y seca sin detenerse. Arriba a la derecha, el granulado húmedo cae y avanza por el secador. Abajo, el rótulo «current condition» marca el granulado que entra y «previous condition», el que ya iba adelante: casi no se mezclan. Los otros rótulos señalan el alimentador, el granulador y el secador. Este es el tipo de conocimiento que nace en el desarrollo. Si no llega por escrito a la planta, alguien tendrá que descubrirlo otra vez.',
      credito: { fuente: 'Forster SP, Dippold E, Haser A, et al. Pharmaceutics. 2023;15(9):2317, figura 1', url: 'https://doi.org/10.3390/pharmaceutics15092317', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/frascos-con-polvo-liofilizado.webp', ancho: 680, alto: 416,
      alt: 'Cinco frascos de vidrio en fila. En el fondo de cada uno hay un bloque de polvo blanco, parejo y de la misma altura.',
      pie: 'Cinco frascos con un medicamento secado por congelación. Mira la altura y la superficie del bloque blanco: son casi iguales en los cinco. Así se ve, por fuera, un proceso que se repite bien. Es una muestra de investigación. Para afirmar que un proceso está bajo control no basta el aspecto: hacen falta mediciones, lote tras lote.',
      credito: { fuente: 'Ogienko AG, Myz SA, Nefedov AA, et al. Pharmaceutics. 2022;14(3):495, figura 3', url: 'https://doi.org/10.3390/pharmaceutics14030495', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    { pregunta: 'En tu trabajo, cuando aparece un problema de calidad, ¿hasta qué nivel de la empresa llega la noticia? ¿Y cuánto se demora?', respuesta: 'Si la respuesta es «depende de quién esté», falta una regla. Q10 pide un camino definido para que los asuntos importantes suban a tiempo.' },
    { pregunta: '¿Cuándo empieza la calidad de un medicamento: al fabricarlo, al analizarlo o antes?', respuesta: 'Antes. Empieza cuando se diseña el producto y su proceso. Por eso el modelo arranca en el desarrollo.' },
  ],
  objetivos: [
    'Explicar los tres objetivos de ICH Q10 con ejemplos de planta.',
    'Ubicar un problema en la etapa de la vida del producto donde nació.',
    'Separar lo que responde la dirección de lo que responde el área de calidad.',
    'Proponer una regla para que los problemas importantes suban a tiempo.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Realización del producto', definicion: 'Lograr un medicamento con los atributos que necesitan pacientes, profesionales y autoridades [1].' },
    { icono: 'Gauge', termino: 'Estado de control', definicion: 'Situación en la que los controles dan confianza, de forma sostenida, en que el proceso y el producto se mantienen como deben [1].' },
    { icono: 'Repeat', termino: 'Ciclo de vida', definicion: 'Las cuatro etapas de un producto: desarrollo, transferencia de tecnología, fabricación comercial y descontinuación [1].' },
    { icono: 'Users', termino: 'Alta dirección', definicion: 'Las personas que dirigen la empresa o la planta y tienen autoridad para mover recursos [1].' },
    { icono: 'Signature', termino: 'Escalamiento', definicion: 'El camino acordado para llevar un problema al nivel que puede decidir sobre él.' },
  ],
  mapa: {
    centro: 'Modelo ICH Q10',
    ramas: [
      { titulo: 'Qué se busca', icono: 'Target', nodos: ['Realizar el producto', 'Mantener el control', 'Facilitar la mejora'] },
      { titulo: 'Durante cuánto', icono: 'Repeat', nodos: ['Desarrollo', 'Transferencia', 'Fabricación', 'Descontinuación'] },
      { titulo: 'Quién responde', icono: 'Users', nodos: ['Alta dirección: responsabilidad final', 'Unidad de calidad independiente', 'Todos los niveles'] },
      { titulo: 'Cómo se nota', icono: 'Eye', nodos: ['Recursos asignados', 'Problemas que suben a tiempo', 'Decisiones registradas'] },
    ],
  },
  secciones: [
    {
      titulo: 'Tres metas para un mismo sistema',
      parrafos: [
        'La guía empieza por el para qué. Un sistema de calidad farmacéutico tiene **tres objetivos** [1]. Vamos a decirlos en palabras de planta.',
        'El primero se llama **realización del producto**. Suena raro, pero la idea es sencilla: que el medicamento salga como lo necesitan quienes dependen de él. El paciente que lo toma, el profesional que lo formula y la autoridad que aprobó su registro.',
        'El segundo es **mantener un estado de control**. Aquí hay un matiz que vale oro. Un proceso bajo control no es el que hoy cumplió. Es aquel en el que tienes buenas razones para confiar en que mañana también va a cumplir. Los lotes de Ingrid cumplían, sí. Pero dependían de que alguien alargara el secado a ojo. Eso es suerte con uniforme.',
        'Y el tercero es **facilitar la mejora continua**: reducir la variación, corregir lo que estorba, incorporar lo que se aprende. No hace falta esperar a que algo falle. La guía propone buscar esas oportunidades, y usar el riesgo para decidir cuál va primero [1].',
        'Las tres metas se necesitan. Sin la primera no hay medicamento. Sin la segunda no hay confianza. Sin la tercera, el sistema envejece y nadie se da cuenta.',
      ],
    },
    {
      titulo: 'Una vida en cuatro etapas',
      parrafos: [
        'La segunda pregunta era durante cuánto tiempo. La respuesta de Q10 es larga: **toda la vida del producto**. La divide en cuatro etapas [1].',
        'La primera es el **desarrollo**. Se diseña la fórmula y también el proceso que la va a fabricar. La segunda es la **transferencia de tecnología**. Lo que se aprendió en el desarrollo pasa a la planta, o de una planta a otra. Ojo con lo que se transfiere: además de la receta, se entrega el conocimiento. Por qué ese tiempo de secado y no otro. Qué pasa si te quedas corto.',
        'La tercera es la **fabricación comercial**, la más larga y la que todos tenemos en la cabeza. La cuarta casi nunca se nombra: la **descontinuación**. Cuando un producto deja de fabricarse, todavía hay unidades en las casas de los pacientes. Alguien tiene que guardar los documentos y las muestras, terminar los estudios de estabilidad y atender las quejas que lleguen [1].',
        'Vuelve ahora al lote de Manizales. El problema se vio en la tercera etapa, pero no nació ahí. Nació en la segunda, cuando el proceso llegó a la planta con un informe de dos páginas. Esa distinción cambia la solución. Si solo corriges el lote, el secado va a seguir siendo un misterio.',
      ],
    },
    {
      titulo: 'Proporcional a la etapa',
      parrafos: [
        '¿Quiere decir que en el desarrollo se necesitan los mismos controles que en la fabricación? No. El modelo pide aplicar cada pieza de forma **apropiada y proporcionada** a la etapa [1]. En el desarrollo, cambiar es parte del trabajo: se prueba, se anota y se vuelve a probar. En la fabricación comercial, un cambio pasa por un sistema formal antes de tocar el proceso.',
        'Lo que sí debe cruzar todas las etapas es el aprendizaje. Lo que se midió en el laboratorio de desarrollo ayuda a decidir qué vigilar en la planta. Y lo que la planta descubre después de cien lotes sirve para diseñar mejor el siguiente producto.',
        'En Colombia, la norma toca una parte de este recorrido. La Resolución 1160 pide que los medicamentos se diseñen teniendo en cuenta las buenas prácticas, y que la garantía de calidad incorpore también el desarrollo [2]. Pero su detalle está en la fabricación. Para ordenar las otras etapas, la guía es una buena compañera, siempre como recomendación.',
      ],
    },
    {
      titulo: 'Lo que la dirección no puede delegar',
      parrafos: [
        'Llegamos a la pregunta incómoda. ¿Quién responde por todo esto? La guía lo dice sin adornos: la **responsabilidad final es de la alta dirección** [1]. La Organización Mundial de la Salud lo dice igual [3]. Y en Colombia no se queda en recomendación. La Resolución 1160 establece que alcanzar el objetivo de calidad es responsabilidad de la alta dirección, con la participación de todos los niveles [2].',
        'Eso no significa que el gerente firme liberaciones. Para eso existe una unidad de calidad independiente, con autoridad propia. Significa que hay cosas que solo puede hacer quien manda. Definir quién responde por qué. Aprobar la política de calidad. Conseguir la gente, los equipos y el tiempo. Mostrar apoyo cuando cuidar la calidad cuesta plata. Y revisar, con datos, si el sistema funciona [1].',
        'Mira otra vez la respuesta de Rubiel: «Eso es un tema de calidad». La investigación del lote, sí. Pero ¿quién aprueba contratar a una persona para rehacer el estudio de secado? ¿Quién autoriza parar una línea tres días? ¿Quién decidió, hace un año, recibir el producto con un informe de dos páginas? Esas decisiones viven en su oficina.',
        'El modelo tampoco permite escudarse en terceros. Si contratas la fabricación o compras un insumo, **sigues respondiendo** por asegurarte de que haya control [1]. Se evalúa al tercero antes de contratarlo, se deja un acuerdo escrito y se vigila lo que entrega.',
      ],
    },
    {
      titulo: 'Que las malas noticias suban',
      parrafos: [
        'Una dirección no puede decidir sobre lo que no sabe. Por eso Q10 le pide asegurar dos caminos de comunicación. Uno baja: la política, los objetivos, las prioridades. El otro sube, y es el que se atasca: los problemas de calidad que necesitan la decisión de un nivel superior, **a tiempo** [1].',
        '¿Por qué se atasca? Porque nadie quiere llevar malas noticias. Porque cada quien cree que el otro ya avisó. O porque no hay una regla que diga qué se avisa y cuándo. Las dos primeras razones se trabajan con cultura. La tercera se arregla esta semana, con una hoja.',
        'Una regla de escalamiento contesta tres cosas: qué situación se reporta, a quién y en cuánto tiempo. Por ejemplo, un resultado fuera de límite en un lote ya distribuido se avisa el mismo día. Un ajuste que se repite tres veces, en la reunión de la semana. Los tiempos los define cada empresa según su riesgo. Lo que no funciona es dejarlos a criterio de cada turno.',
        'Con una regla así, el secado de Manizales habría llegado a la gerencia al tercer ajuste. No al primer lote perdido.',
      ],
    },
    {
      titulo: '¿Sirve de algo aplicar el modelo?',
      parrafos: [
        'Es una duda sana. Un grupo de la Universidad de Georgia, en Estados Unidos, comparó las autoevaluaciones de más de trescientas plantas antes y después de que se publicara Q10. En conjunto, las prácticas que ayudan a la calidad quedaron mejor puntuadas después [4].',
        'Pero hubo una excepción que nos interesa. La parte de gestión directiva, que ya tenía el puntaje más alto, **casi no se movió**. Los autores lo leen como una señal de que esas responsabilidades no se describieron o no se aplicaron lo suficiente [4].',
        'Tomemos esos datos con cuidado. Las plantas se calificaron a sí mismas, y un antes y un después no prueba que la guía sea la causa. Aun así, el mensaje coincide con lo que se ve en muchas empresas. Es más fácil cambiar un procedimiento que cambiar una reunión de gerencia. Y es ahí donde el modelo pide más.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Las cuatro etapas y lo que cada una entrega',
      alt: 'El desarrollo entrega diseño y proceso; la transferencia, conocimiento; la fabricación, lotes consistentes; la descontinuación, cierre ordenado.',
      nodos: [
        { icono: 'FlaskConical', titulo: 'Desarrollo', texto: 'Diseña el producto y un proceso capaz de repetirlo. Entrega: las razones detrás de cada parámetro.', tono: 'normal' },
        { icono: 'Shuffle', titulo: 'Transferencia', texto: 'Pasa el conocimiento a la planta o entre plantas. Entrega: un proceso que la planta entiende.', tono: 'alerta' },
        { icono: 'Factory', titulo: 'Fabricación comercial', texto: 'Produce, vigila y mejora. Entrega: lotes consistentes y más conocimiento.', tono: 'bien' },
        { icono: 'Archive', titulo: 'Descontinuación', texto: 'Cierra con orden. Entrega: documentos, muestras, estabilidad y atención de quejas.', tono: 'normal' },
      ],
      resultado: 'En las cuatro, la misma pregunta: ¿qué aprendimos y quién más necesita saberlo?',
      fuente: 'elaborado con ICH Q10, secciones 1.2 y 3.1 [1]. En el caso de Manizales, el problema nació en la transferencia.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Quién decide qué ante el secado de Manizales',
      alt: 'Calidad investiga y decide sobre el lote; la dirección asigna recursos, tiempo y prioridades; producción registra y propone.',
      columnas: ['Decisión', 'Producción', 'Unidad de calidad', 'Alta dirección'],
      filas: [
        ['Registrar el ajuste y avisar', '**Lo hace**', 'Lo recibe', 'Se asegura de que exista el canal'],
        ['Investigar la causa', 'Aporta datos', '**La conduce**', 'Libera el tiempo de las personas'],
        ['Decidir qué pasa con el lote', 'Espera', '**Decide**', 'Respeta la decisión'],
        ['Rehacer el estudio de secado', 'Participa', 'Define qué debe demostrar', '**Aprueba personas, equipo y fechas**'],
        ['Exigir informes de transferencia completos', 'Los pide', 'Los revisa', '**Fija la regla para todos los productos**'],
      ],
      nota: 'Es un ejemplo nuestro. Cada empresa reparte las tareas y las deja escritas.',
      fuente: 'elaborada con ICH Q10, secciones 2.1 a 2.5 [1], y la Resolución 1160 [2].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea',
      titulo: 'Una prueba rápida de liderazgo',
      texto: 'Pregunta cuál fue la última vez que la gerencia **gastó dinero, detuvo algo o cambió una fecha** por una razón de calidad. Si nadie se acuerda, el compromiso todavía está en el papel.',
    },
    {
      tipo: 'grafico', despuesDe: 6,
      titulo: 'Qué cambió en las plantas después de ICH Q10',
      alt: 'El puntaje total y el de gestión de calidad subieron después de Q10; el de gestión directiva quedó casi igual.',
      eje: 'Puntaje medio de autoevaluación, de 1 a 5.',
      barras: [
        { etiqueta: 'Todas las prácticas, antes', valor: 3.297, rotulo: '3,30', tono: 'normal' },
        { etiqueta: 'Todas las prácticas, después', valor: 3.409, rotulo: '3,41', tono: 'bien' },
        { etiqueta: 'Gestión de la calidad, antes', valor: 3.299, rotulo: '3,30', tono: 'normal' },
        { etiqueta: 'Gestión de la calidad, después', valor: 3.591, rotulo: '3,59', tono: 'bien' },
        { etiqueta: 'Gestión directiva, antes', valor: 3.663, rotulo: '3,66', tono: 'normal' },
        { etiqueta: 'Gestión directiva, después', valor: 3.651, rotulo: '3,65', tono: 'alerta' },
      ],
      nota: 'Cada planta se calificó a sí misma. La comparación no demuestra que Q10 sea la causa del cambio.',
      fuente: 'encuesta de más de 330 plantas, de 2003 a 2018 [4].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un jarabe se fabrica sin problemas en Manizales. Al empezar a producirlo en una segunda planta, la viscosidad cambia y nadie sabe por qué. ¿En qué etapa conviene buscar primero?',
      opciones: [
        { texto: 'En la fabricación comercial, porque ahí apareció el cambio.', correcta: false, retro: 'Ahí se vio, pero antes de eso el proceso cambió de planta. Mira qué se entregó en ese paso.' },
        { texto: 'En la transferencia, porque el proceso pasó de una planta a otra.', correcta: true, retro: 'Eso es. Pasar un proceso entre plantas también es transferencia [1]. Pregunta qué conocimiento viajó y qué se quedó en la primera.' },
        { texto: 'En la descontinuación, porque la primera planta dejará de hacerlo.', correcta: false, retro: 'El producto sigue vivo: solo se fabrica en otro lugar. La descontinuación llega cuando deja de producirse.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Rubiel dice que él ya cumplió, porque nombró a una jefa de calidad muy competente. ¿Qué le falta?',
      opciones: [
        { texto: 'Firmar él mismo la liberación de los lotes con problemas.', correcta: false, retro: 'Eso le quitaría autoridad a la unidad de calidad, que debe ser independiente. No es lo que pide el modelo.' },
        { texto: 'Nada: delegar en una persona competente es su única tarea.', correcta: false, retro: 'Puede delegar tareas, pero la responsabilidad final sigue siendo suya. Así lo dicen la guía y la norma colombiana [1,2].' },
        { texto: 'Dar recursos, revisar los datos y decidir cuando haga falta.', correcta: true, retro: 'Justo eso. Nombrar a alguien es el comienzo. Sin tiempo, presupuesto ni decisiones, esa persona no puede hacer funcionar el sistema.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Pon a prueba lo que llevas', texto: 'Desviaciones, resultados fuera de límite y responsabilidades: diez preguntas para ver si ya distingues qué se investiga y quién decide.', boton: 'Resolver el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
    { titulo: 'Repasa la base antes de seguir', texto: 'La próxima clase entra en lo que hace posible el modelo. Si quieres afirmar las ideas de esta, el artículo sobre sistemas de gestión las cuenta desde el principio.', boton: 'Leer el artículo', ruta: '/articulos/que-es-un-sistema-de-gestion-de-calidad' },
  ],
  ejemploResuelto: {
    titulo: 'Ingrid prepara la conversación con Rubiel',
    enunciado: 'Ingrid decide volver a la gerencia, esta vez con una hoja. En los últimos doce lotes el secado se alargó nueve veces, entre diez y veinticinco minutos. Un lote quedó fuera del límite de humedad. El informe de transferencia no explica cómo se fijó el tiempo. ¿Cómo convierte esto en una decisión de la dirección?',
    pasos: [
      { titulo: 'Nombrar la meta que falla', accion: 'Escribe: «El proceso no está en **estado de control**. Cumplió once de doce veces porque lo ajustamos».', porque: 'Cambia la conversación. Ya no se habla de un lote malo, sino de un proceso que no da confianza [1].' },
      { titulo: 'Ubicar la etapa', accion: 'Señala que el vacío viene de la **transferencia**: falta la razón del tiempo de secado.', porque: 'Así la solución apunta al origen. Capacitar otra vez a los operarios no arreglaría nada.' },
      { titulo: 'Separar las tareas', accion: 'Calidad investiga el lote. Producción registra cada ajuste. A la gerencia le pide **una persona y tres días de línea** para rehacer el estudio.', porque: 'Rubiel no tiene que saber de secado. Tiene que decidir sobre recursos, y eso sí le corresponde [1,2].' },
      { titulo: 'Pedir una regla', accion: 'Propone que ningún producto se reciba sin las razones de sus parámetros críticos.', porque: 'Resuelve este caso y evita el siguiente. Esa regla solo la puede fijar quien dirige.' },
    ],
    conclusion: 'La hoja termina con una línea: «Necesito dos decisiones suyas antes del viernes». Rubiel las tomó en diez minutos. El problema no era que no le importara. Era que nadie le había mostrado qué parte le tocaba.',
  },
  practica: {
    titulo: 'El producto que se va', objetivo: [2, 4],
    enunciado: 'El mismo laboratorio decide dejar de fabricar una crema porque se vende poco. El último lote salió hace dos meses y vence en veintidós. La persona de almacén quiere desocupar el estante de las muestras de retención. En desarrollo proponen cancelar el estudio de estabilidad, «total, ya no existe». Y la semana pasada llegó una queja por cambio de color.',
    preguntas: [
      '¿En qué etapa está la crema y qué obligaciones siguen vivas?',
      '¿Qué respondes sobre las muestras y el estudio?',
      '¿Qué avisarías a la dirección, y con qué rapidez?',
    ],
    pistas: [
      'Piensa en quién tiene hoy un tubo de esa crema en su casa.',
      'La queja habla de un cambio de color. ¿Qué dos fuentes te ayudarían a saber si es real?',
      'Usa las tres partes de la regla: qué se reporta, a quién y cuándo.',
    ],
    solucion: [
      '**La etapa.** Está en descontinuación. Mientras queden unidades vigentes, hay que conservar documentos y muestras, terminar la estabilidad y atender quejas [1].',
      '**Las muestras y el estudio.** Se conservan. La muestra de retención permite comparar el color con la unidad reclamada. El estudio dice si el cambio era esperable. Sin ellos, la queja no tendría respuesta.',
      '**El aviso.** Una queja por aspecto en un producto que sigue en el mercado se investiga ya, y puede llevar a revisar otros lotes [2]. Avísale a la dirección el mismo día que la investigación apunte a un defecto real.',
      'Si pensaste que el sistema termina con el último lote, revisa el diagrama: la cuarta etapa existe por casos como este.',
    ],
  },
  caso: {
    titulo: 'La planta contratada', objetivo: [1, 3],
    contexto: 'Con el secado resuelto, el laboratorio decide encargar una parte de la producción a otra empresa. En el comité, Rubiel propone: «Ellos tienen su certificado de buenas prácticas. Si algo sale mal, responden ellos». Le piden a Ingrid su opinión antes de firmar.',
    pregunta: '¿Qué recomienda Ingrid?',
    opciones: [
      { texto: 'Evaluar a la otra empresa, firmar un acuerdo claro y vigilar lo que entrega.', correcta: true, retro: 'Así es. La responsabilidad de que exista control sigue siendo del laboratorio [1]. La norma colombiana también pide evaluar al contratista y tener un contrato escrito [2].' },
      { texto: 'Firmar, porque el certificado traslada la responsabilidad a la otra empresa.', correcta: false, retro: 'El certificado es un requisito para empezar, no un traslado de responsabilidad. El medicamento sigue saliendo con el nombre del laboratorio.' },
      { texto: 'No contratar, porque Q10 desaconseja fabricar por fuera de la planta propia.', correcta: false, retro: 'La guía no lo desaconseja. Pide evaluar antes, acordar por escrito y hacer seguimiento [1].' },
      { texto: 'Contratar y analizar cada lote al recibirlo, que con eso es suficiente.', correcta: false, retro: 'El análisis final detecta algunos problemas, pero llega tarde y no explica las causas. Falta evaluar al tercero y definir quién responde por qué.' },
    ],
  },
  errores: [
    { error: 'Creer que un proceso está bajo control porque los últimos lotes cumplieron.', correccion: 'Pregunta cómo cumplieron. Si hubo ajustes a ojo, todavía no hay razones para confiar en el siguiente.' },
    { error: 'Tratar la transferencia como el envío de un documento.', correccion: 'Se transfiere conocimiento: qué se probó, qué falló y por qué se fijó cada parámetro [1].' },
    { error: 'Pensar que la responsabilidad de la dirección es un tema de las guías extranjeras.', correccion: 'También está en la Resolución 1160, y la guía de inspección pregunta si la alta dirección encabeza esa tarea [2].' },
    { error: 'Dar por terminado el trabajo cuando se fabrica el último lote.', correccion: 'Faltan la estabilidad, las muestras, los documentos y las quejas, mientras haya producto en el mercado.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son los tres objetivos de ICH Q10?', respuesta: 'Lograr la realización del producto, establecer y mantener un estado de control, y facilitar la mejora continua.' },
    { objetivo: 1, pregunta: 'Doce lotes cumplen, pero en nueve se ajustó un parámetro a ojo. ¿Hay estado de control?', respuesta: 'No. Los controles no dan confianza en el próximo lote: el resultado depende del ajuste de alguien.' },
    { objetivo: 2, pregunta: '¿Qué se transfiere en una transferencia de tecnología?', respuesta: 'El conocimiento del producto y del proceso, además de las instrucciones. También cuando pasa de una planta a otra.' },
    { objetivo: 3, pregunta: 'Nombra tres tareas que la alta dirección no puede dejarle al área de calidad.', respuesta: 'Definir responsabilidades y autoridad, asignar recursos y revisar con datos si el sistema funciona. También aprobar la política de calidad.' },
    { objetivo: 4, pregunta: '¿Qué tres cosas contesta una regla de escalamiento?', respuesta: 'Qué situación se reporta, a quién y en cuánto tiempo.' },
  ],
  resumen: [
    'Q10 busca tres cosas: **realizar el producto, mantener el control y facilitar la mejora**.',
    'Acompaña al medicamento en **cuatro etapas**, desde el desarrollo hasta la descontinuación.',
    'En la transferencia viaja **conocimiento**, no solo una receta.',
    'La responsabilidad final es de la **alta dirección**. Lo recomienda la guía y lo exige la norma colombiana.',
    'Un problema importante necesita un **camino para subir**: qué, a quién y cuándo.',
  ],
  referencias: [
    Q10('Secciones 1.2, 1.5, 1.7, 2.1 a 2.7 y 3.1; glosario'),
    R1160('Anexo 1, numerales 1.1, 1.2, 1.3, 5.6, 7.5 y 7.11; Anexo 3, numeral 1.3.2'),
    OMS('Numeral 1.2'),
    VANDUYSE,
  ],
  keywords: ['ICH Q10', 'objetivos de ICH Q10', 'sistema de calidad farmacéutico', 'ciclo de vida del producto', 'responsabilidad de la alta dirección', 'transferencia de tecnología farmacéutica', 'estado de control', 'escalamiento de problemas de calidad', 'Resolución 1160 alta dirección', 'descontinuación de productos'],
};
