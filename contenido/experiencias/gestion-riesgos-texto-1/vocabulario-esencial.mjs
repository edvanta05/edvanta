/**
 * Clase 2. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1); sus definiciones de la sección 7 se explican con palabras
 * propias y sin comillas, porque el original está en inglés.
 * Leído en lo que se cita: OMS TRS 981 Anexo 2, Abeln 2022 (roturas de la jeringa),
 * Jakubowska 2021 (mecanismos de segregación) y Shebl 2012 (escalas de puntaje).
 * Solo resumen: Blossom 2008 (heparina contaminada).
 *
 * El caso de Facatativá, las escalas y todos los números de los ejemplos son inventados
 * y así se avisa en la clase.
 */
import { Q9, BLOSSOM, ABELN, JAKUBOWSKA, TRS981, SHEBL12 } from './fuentes.mjs';

export default {
  titulo: 'Vocabulario esencial: peligro, daño, riesgo, severidad, probabilidad y detectabilidad',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Bienvenida, bienvenido a otra clase del Curso de Gestión de Riesgos en la Calidad Farmacéutica. Hoy trabajamos con seis palabras que todo el mundo usa y que casi nadie usa igual. Parece un tema de diccionario, pero de aquí salen muchas peleas en las reuniones. Cuando termines, podrás escribir un riesgo en una sola frase y lograr que tres personas entiendan lo mismo.' },
  objetivo: 'El objetivo de esta clase es que distingas peligro, daño, riesgo, severidad, probabilidad y detectabilidad, y que sepas armar con ellas una frase clara.',
  gancho: {
    titulo: 'Tres personas y un acta',
    texto: 'En Facatativá, un laboratorio vende un jarabe para niños con una jeringa plástica para medir la dosis. Alguien descubre que las rayitas de la jeringa se borran cuando se limpian con alcohol. Hay reunión. El acta dice: «Riesgo alto». Teófilo, de producción, entiende que el riesgo es la tinta. Wilmar, de compras, entiende que es una lluvia de quejas. Fabiola, de calidad, piensa en un niño con el doble de la dosis. Los tres firman la misma acta. ¿Están de acuerdo?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Cinco profesionales conversan alrededor de una mesa mientras miran una tableta.',
      pie: 'Una reunión puede terminar con todos de acuerdo en una palabra y en desacuerdo sobre lo que significa.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/jeringa-dosificadora-rota.webp', ancho: 720, alto: 288,
      alt: 'A la izquierda, una jeringa dosificadora con el émbolo partido en dos. A la derecha, dos acercamientos del seguro azul que fija la dosis, con una pieza rota.',
      pie: 'Pasó en un estudio en el que madres y padres probaron en casa una jeringa para dar micropartículas a sus hijos. A la izquierda se partió el émbolo. A la derecha se rompió el seguro azul que fija la dosis: ya no se quedaba en su sitio y el volumen dejaba de ser exacto. Usaban un producto sin fármaco [3].',
      credito: { fuente: 'Abeln K, Cox K, Haggerty L, et al. Pharmaceutics. 2022;14(11):2524, figura 3', url: 'https://doi.org/10.3390/pharmaceutics14112524', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/tres-formas-de-separarse-una-mezcla-de-polvos.webp', ancho: 729, alto: 364,
      alt: 'Tres dibujos de recipientes con bolas azules grandes y rojas pequeñas. En el primero las rojas caen al fondo, en el segundo suben con el aire y en el tercero las azules ruedan más lejos.',
      pie: 'Una mezcla puede salir perfecta del mezclador y separarse después. Las bolas rojas son partículas pequeñas y las azules, grandes. Las pequeñas se cuelan hacia el fondo, vuelan con el aire o se quedan atrás cuando las grandes ruedan. Si solo tomas la muestra en el mezclador, no lo verás [4].',
      credito: { fuente: 'Jakubowska E, Ciepluch N. Pharmaceutics. 2021;13(11):1909, figura 1', url: 'https://doi.org/10.3390/pharmaceutics13111909', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'De las tres ideas, la tinta, las quejas y el niño, ¿cuál llamarías tú «el riesgo»?',
      respuesta: 'Ninguna sola. La tinta que se borra es el peligro. El niño que recibe el doble es el daño. Las quejas son una señal que llega tarde. El riesgo une las piezas.',
    },
  ],
  objetivos: [
    'Diferenciar un peligro de un daño en una situación real.',
    'Explicar el riesgo como la combinación de probabilidad y severidad del daño.',
    'Decidir si un control cambia la probabilidad, la severidad o la detección.',
    'Escribir un riesgo en una frase que lleve del peligro al paciente.',
  ],
  conceptos: [
    { icono: 'Zap', termino: 'Peligro', definicion: 'Una fuente posible de daño [1]. Puede ser una sustancia, una pieza, un procedimiento o una situación.' },
    { icono: 'Activity', termino: 'Daño', definicion: 'Lo que afecta la salud de una persona. Incluye lo que ocurre cuando un producto pierde calidad y también cuando deja de estar disponible [1].' },
    { icono: 'Scale', termino: 'Riesgo', definicion: 'La combinación de la probabilidad de que ocurra el daño y la severidad de ese daño [1].' },
    { icono: 'Gauge', termino: 'Severidad', definicion: 'La medida de las consecuencias posibles de un peligro [1]. Responde a «qué tan grave sería».' },
    { icono: 'Percent', termino: 'Probabilidad', definicion: 'Qué tan posible es que el daño llegue a ocurrir. Puede expresarse con un número o con palabras definidas de antemano [1].' },
    { icono: 'Eye', termino: 'Detectabilidad', definicion: 'La capacidad de descubrir que el peligro está ahí [1].' },
  ],
  mapa: {
    centro: 'Las seis palabras',
    ramas: [
      { titulo: 'De dónde viene', icono: 'Search', nodos: ['Peligro: la fuente', 'Situación: cómo llega a la persona'] },
      { titulo: 'A quién le pasa', icono: 'Activity', nodos: ['Daño a la salud', 'Daño por un medicamento que falta'] },
      { titulo: 'Cuánto importa', icono: 'Scale', nodos: ['Severidad', 'Probabilidad del daño', 'Riesgo: las dos juntas'] },
      { titulo: 'Si se nota', icono: 'Eye', nodos: ['Detectabilidad', 'Dónde se detecta', 'Quién lo detecta'] },
      { titulo: 'Cómo se escribe', icono: 'FileText', nodos: ['Si pasa esto', 'entonces ocurre aquello', 'y la persona podría sufrir'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una palabra que se estira demasiado',
      parrafos: [
        'La palabra riesgo aguanta todo. «El riesgo es la humedad». «El riesgo es que nos multen». «El riesgo es el operario nuevo». Suena bien en una frase y arruina una evaluación, porque cada quien sale a resolver algo distinto.',
        'En Facatativá pasó en la misma tarde. Teófilo pidió cotizar otra tinta. Wilmar redactó un mensaje para responder las quejas. Fabiola quiso retener el lote. Tres acciones razonables, tres problemas diferentes, una sola acta.',
        'La guía ICH Q9 reconoce esa dificultad desde su primera página. Dice que ponerse de acuerdo es complejo, porque cada parte imagina **daños distintos** y les da probabilidades y gravedades distintas [1]. No es terquedad. Es que nadie dijo en voz alta de qué daño estaba hablando.',
        'Pasa también fuera de la planta. Si le preguntas a tu mamá y a tu primo motociclista qué es un viaje arriesgado, tendrás dos respuestas y las dos serán sinceras. En la casa eso da para conversar. En una planta decide a qué se le pone plata y qué se deja para después.',
        'La salida es aburrida y funciona: usar cada palabra para una sola cosa. Vamos una por una, siempre con la jeringa en la mano.',
      ],
    },
    {
      titulo: 'El peligro es la fuente, el daño le pasa a alguien',
      parrafos: [
        'Un **peligro** es una fuente posible de daño [1]. La tinta que se borra es un peligro. Una esquirla de vidrio dentro de una ampolla también. Pueden existir durante meses sin que nadie se lastime.',
        'El **daño** aparece cuando hay una persona. Un niño que vomita, que se duerme demasiado o que no se cura. Haz una prueba sencilla: si puedes ponerle nombre de paciente, es un daño. Si puedes ponerle una etiqueta y guardarlo en un cajón, es un peligro.',
        'Un caso real ayuda a verlo. Entre noviembre de 2007 y enero de 2008, en Estados Unidos se registraron **152 reacciones** en 113 pacientes que recibieron heparina. A muchos les bajó la presión, tuvieron náuseas o sintieron que les faltaba el aire. Los frascos traían un contaminante que nadie esperaba encontrar [2]. El contaminante era el peligro. La presión que se cae es el daño.',
        'La versión nueva de la guía agregó algo que conviene no olvidar. También es daño lo que sufre una persona cuando el medicamento **no está disponible** [1]. Si Fabiola retiene el lote y no hay otro jarabe, algún niño se queda sin tratamiento. Ese también cuenta.',
        '¿Y las quejas de Wilmar? No son peligro ni daño a la salud. Son una señal, y llega cuando todo lo demás ya ocurrió. Importan para la empresa, pero no pueden ser el centro del análisis.',
      ],
    },
    {
      titulo: 'Qué tan grave y qué tan probable',
      parrafos: [
        'Ahora sí, el **riesgo**. Es la combinación de la probabilidad del daño y su severidad [1]. Necesitas las dos. Un meteorito es gravísimo y casi imposible. Un raspón es muy probable y no importa. Ninguno te quita el sueño.',
        'La **severidad** mira la consecuencia. Si el jarabe es para la fiebre, medir un poco de más quizá no pase de un malestar. Si es para las convulsiones, el doble puede mandar a un niño a urgencias. La jeringa es la misma. Cambió el medicamento, y con él la severidad.',
        'La **probabilidad** tiene una trampa. No preguntas qué tan probable es que se borre la tinta. Preguntas qué tan probable es que alguien **resulte dañado**. Entre una cosa y la otra hay varios pasos, y en cada uno la cadena se puede romper.',
        'Pongamos números de ejemplo. Se venden diez mil jeringas. En una de cada cien se borran las rayas: son cien. De esas cien familias, noventa se dan cuenta y piden otra. Diez miden a ojo. De esas diez, dos dan una dosis tan alta que el niño se enferma. La falla ocurrió cien veces. El daño, dos. Si confundes las dos cifras, exageras cincuenta veces.',
        'También puede pasar lo contrario. Si nadie notara que se borró, el daño sería mucho más frecuente. Por eso la cadena se escribe completa y no se adivina.',
        'Cuando no hay números se usan palabras: raro, ocasional, frecuente. Se puede, con una condición. La guía pide **definirlas con todo el detalle posible** [1]. «Frecuente» puede ser una vez al mes para Teófilo y una vez al año para Fabiola.',
      ],
    },
    {
      titulo: 'Detectar ayuda, pero depende de dónde',
      parrafos: [
        'La **detectabilidad** es la capacidad de descubrir que el peligro está ahí [1]. No forma parte de la definición de riesgo, aunque algunas herramientas la agregan como tercer ingrediente.',
        'Detectar no arregla la jeringa. Lo que hace es cortar el camino: si la encuentras a tiempo, nunca llega al niño. Así, un buen control de detección puede **bajar la probabilidad del daño** [1]. La severidad queda igual. Si una sola jeringa se escapa, el niño sufre lo mismo.',
        'Importa mucho quién detecta y en qué momento. Una cámara en la línea ve la jeringa antes de empacarla. Una mamá la ve a las dos de la mañana, con el niño llorando. Las dos «detectan». Solo una es un control tuyo. Contar con la otra es dejarle el trabajo a la persona que querías proteger.',
        'También importa el lugar. Los polvos de una tableta pueden salir bien mezclados y separarse camino a la máquina, porque las partículas pequeñas se cuelan entre las grandes [4]. Quien toma la muestra en el mezclador ve una mezcla perfecta. El problema nació dos metros después.',
        'Y hay una confusión clásica con los puntajes. En muchas escalas, un número **alto** en detectabilidad quiere decir que es **difícil** de detectar. Funciona al revés de lo que suena. Antes de escribir un nueve, lee qué significa el nueve en tu procedimiento.',
      ],
    },
    {
      titulo: 'La frase que puso de acuerdo a los tres',
      parrafos: [
        'Fabiola volvió a convocar a sus compañeros. Llevó una hoja con tres espacios en blanco: «Si pasa esto, entonces ocurre aquello, y la persona podría sufrir tal cosa». Prohibió la palabra riesgo durante diez minutos.',
        'La hoja quedó así: «Si las rayas de la jeringa se borran al limpiarla con alcohol, entonces quien cuida al niño mide a ojo, y el niño podría recibir el doble de la dosis y terminar en urgencias». Teófilo encontró su tinta al principio. Fabiola encontró a su niño al final. Wilmar leyó en silencio y borró su mensaje.',
        'Con la frase completa, las preguntas se volvieron fáciles. ¿Qué tan grave es? Bastante, porque el jarabe es para las convulsiones. ¿Qué tan probable es que llegue hasta el final? Pidieron datos: cuántas jeringas se borran, y qué hacen las familias cuando pasa.',
        'También vieron dónde podían romper la cadena. Con las rayas **grabadas en el plástico**, la primera parte de la frase deja de ocurrir. La OMS recomienda ese camino siempre que se pueda: sacar el riesgo desde el diseño, antes que confiar en que alguien lo note [5].',
        'Fíjate en lo que no cambió. El jarabe sigue siendo potente, así que la severidad sigue alta. Bajó la probabilidad, y con ella el riesgo. El acta nueva ya no dice «riesgo alto». Dice qué puede pasar, a quién y qué se decidió. Esta vez los tres firmaron lo mismo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'El camino desde la tinta hasta el niño',
      alt: 'La cadena empieza en las rayas que se borran, sigue con quien mide a ojo, pasa por una dosis equivocada y termina en el daño al niño. Se puede romper en cada paso.',
      origen: 'Jeringa con rayas impresas',
      nodos: [
        { icono: 'Droplets', titulo: 'Peligro', efecto: 'Las rayas se borran', texto: 'Se rompe aquí si van grabadas en el plástico.', tono: 'alerta' },
        { icono: 'Eye', titulo: 'Situación', efecto: 'Alguien mide a ojo', texto: 'Se rompe aquí si la familia lo nota y pide otra.', tono: 'alerta' },
        { icono: 'Activity', titulo: 'Daño', efecto: 'El niño recibe el doble', texto: 'Qué tan grave sea depende del medicamento.', tono: 'alto' },
      ],
      resultado: 'El riesgo mira la cadena entera: qué tan probable es llegar al final y qué tan grave es lo que hay allí.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Una escala con palabras que todos entienden igual',
      alt: 'Tres niveles de severidad y de probabilidad, cada uno con una descripción concreta para que no dependa de quien lo use.',
      columnas: ['Nivel', 'Severidad: qué le pasa a la persona', 'Probabilidad: cuántas personas resultan dañadas'],
      filas: [
        ['Bajo', 'Molestia que pasa sola', 'Menos de 1 por cada millón de unidades'],
        ['Medio', 'Necesita consulta o cambio de tratamiento', 'Entre 1 por cada millón y 1 por cada cien mil'],
        ['Alto', '**Hospitalización, secuela o muerte**', 'Más de 1 por cada cien mil'],
      ],
      nota: 'Es un ejemplo para esta clase. Con ella, los dos niños enfermos de cada diez mil jeringas quedan en probabilidad alta. Cada empresa define su escala y la deja escrita antes de evaluar.',
      fuente: 'elaboración propia; la idea de definir cada palabra es de ICH Q9 [1].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Detectar no baja la severidad',
      texto: 'Una cámara, un análisis o una revisión pueden evitar que el producto malo salga. No hacen menos grave lo que pasaría si sale. Cuando agregues un control de detección, cambia la probabilidad o la detectabilidad, nunca la severidad.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Seis palabras, una pregunta cada una',
      alt: 'Cada palabra del vocabulario con la pregunta que responde y su ejemplo en el caso de la jeringa.',
      columnas: ['Palabra', 'Pregunta que responde', 'En la jeringa'],
      filas: [
        ['Peligro', '¿Qué puede causar el daño?', 'Las rayas que se borran'],
        ['Daño', '¿Qué le pasa a la persona?', 'Un niño con el doble de la dosis'],
        ['Severidad', '¿Qué tan grave sería?', 'Alta: es un jarabe para convulsiones'],
        ['Probabilidad', '¿Qué tan posible es que el daño ocurra?', 'Dos de cada diez mil, en el ejemplo'],
        ['Detectabilidad', '¿Alguien puede notarlo a tiempo?', 'La familia, a veces'],
        ['Riesgo', '¿Cuánto debe preocuparnos?', 'Probabilidad y severidad juntas'],
      ],
      fuente: 'definiciones de ICH Q9, sección 7 [1]; el ejemplo es inventado.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'En una línea de inyectables aparece una esquirla de vidrio dentro de una ampolla. ¿Qué es la esquirla?',
      opciones: [
        { texto: 'Un daño, porque el vidrio puede lastimar a una persona.', correcta: false, retro: 'Puede lastimarla, pero todavía no lo ha hecho. El daño sería la lesión en el vaso o en el tejido.' },
        { texto: 'Un peligro, porque es una fuente posible de lesión.', correcta: true, retro: 'Correcto. Está ahí y puede causar algo. El daño aparece si llega a una persona.' },
        { texto: 'Un riesgo, porque el vidrio en una ampolla es grave.', correcta: false, retro: 'Para hablar de riesgo falta la probabilidad de que esa ampolla se aplique, junto con la gravedad de la lesión.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'La planta instala una cámara que rechaza las jeringas sin rayas. ¿Qué cambia?',
      opciones: [
        { texto: 'Baja la severidad, porque ahora el problema está vigilado.', correcta: false, retro: 'Vigilar no cambia lo que le pasaría a un niño con el doble de la dosis. La severidad sigue donde estaba.' },
        { texto: 'Desaparece el peligro, porque la cámara lo encuentra.', correcta: false, retro: 'La tinta se sigue borrando, y además se borra en la casa, donde no hay cámara. El peligro sigue ahí.' },
        { texto: 'Baja la probabilidad de que una jeringa mala llegue a una casa.', correcta: true, retro: 'Así es. La detección corta el camino antes del paciente. Pero mira el límite: la cámara no ve lo que se borra después, en la casa.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: '¿Y si el error es en la farmacia?', texto: 'Las mismas palabras sirven para los errores de medicación. Este artículo muestra cómo se gestionan esos riesgos con el paciente al frente.', boton: 'Leer sobre errores de medicación', ruta: '/articulos/seguridad-medicamento-prevencion-errores-gestion-riesgos' },
    { titulo: 'Pon a prueba el vocabulario', texto: 'El examen de calidad farmacéutica usa muchas de estas palabras. Hazlo ahora, que las tienes frescas.', boton: 'Ir al examen de calidad', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Una tapa que no cierra bien',
    enunciado: 'Una planta fabrica tabletas efervescentes en tubos. En algunos, la tapa queda un poco levantada. Las tabletas toman humedad, se ablandan y pierden parte del fármaco. Fabiola pide separar las palabras antes de discutir puntajes.',
    pasos: [
      { titulo: 'Buscar el peligro', accion: 'Anota: «La tapa no sella y deja entrar humedad».', porque: 'Es la fuente. Todavía no hay nadie afectado.' },
      { titulo: 'Seguir el camino', accion: 'Escribe: «La tableta pierde fármaco antes de que la persona la tome».', porque: 'Este paso del medio une la tapa con el paciente. Si falta, el análisis salta de una tapa a una tragedia.' },
      { titulo: 'Nombrar el daño', accion: 'Completa: «La persona recibe menos dosis y su dolor no mejora».', porque: 'Ya hay alguien. Si fuera un anticoagulante, el daño sería otro y mucho más grave.' },
      { titulo: 'Estimar la probabilidad del daño', accion: 'Con números de ejemplo: de 5.000 tubos, 50 quedan mal tapados. En 10 de ellos la tableta pierde tanto fármaco que se nota en la persona. La probabilidad del daño es 10 de 5.000, o sea, 2 de cada 1.000.', porque: 'No se usa el 50. Ese número cuenta tapas, no personas.' },
      { titulo: 'Preguntar por la detección', accion: 'Revisa quién puede notarlo. La persona ve una tableta blanda, y algunas la botarían.', porque: 'Es una detección tardía y no depende de la planta. No conviene contar mucho con ella.' },
    ],
    conclusion: 'La frase queda así: «Si la tapa no sella, la tableta pierde fármaco y la persona podría quedarse con dolor». Severidad baja, probabilidad de 2 en 1.000. Ahora sí se puede discutir. Todos los números son inventados.',
  },
  practica: {
    titulo: 'Desenreda esta acta', objetivo: 4,
    enunciado: 'Un acta de un depósito dice lo siguiente: «Se identificaron cinco riesgos: 1) el ventilador del cuarto frío está viejo; 2) las insulinas se congelan; 3) un paciente queda con el azúcar alto; 4) la alarma no suena los fines de semana; 5) nos pueden sancionar». Nadie sabe por cuál empezar.',
    preguntas: [
      '¿Cuál es el peligro, cuál es el paso intermedio y cuál es el daño?',
      '¿Cuál de las cinco habla de detección?',
      'Escribe una sola frase con la forma «si…, entonces…, y la persona podría…».',
    ],
    pistas: [
      'Busca primero a la persona. Ahí está el daño.',
      'La alarma no enfría ni calienta nada. ¿Para qué sirve?',
      'Una de las cinco no va en la frase, porque es una consecuencia para la empresa.',
    ],
    solucion: [
      '**Peligro:** el ventilador viejo, que puede fallar y dejar el cuarto demasiado frío. **Paso intermedio:** las insulinas se congelan y pierden efecto. **Daño:** la persona queda con el azúcar alto.',
      '**Detección:** la alarma que no suena los fines de semana. Hace más difícil descubrir la falla a tiempo.',
      '**La frase:** «Si el ventilador falla un fin de semana, entonces la insulina se congela sin que nadie lo note, y la persona podría quedar con el azúcar alto».',
      'La sanción es real, pero es una consecuencia para la empresa. No había cinco riesgos. Había uno, contado en pedazos.',
    ],
  },
  caso: {
    titulo: 'Bajar el número', objetivo: 2,
    contexto: 'Un equipo evalúa un anticoagulante cuya etiqueta puede quedar borrosa. Le pone severidad alta y probabilidad media. El resultado cae en rojo y obliga a frenar el lanzamiento. Un integrante propone: «Vamos a poner un inspector al final de la línea. Con eso bajamos la severidad a media y quedamos en amarillo». Te miran a ti.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Aceptas, porque un control nuevo mejora el proceso y eso debe reflejarse en alguno de los puntajes.', correcta: false, retro: 'Debe reflejarse, pero en el correcto. Un anticoagulante mal dosificado sigue siendo igual de grave con inspector o sin él.' },
      { texto: 'Rechazas al inspector, porque las personas se cansan y una revisión visual no sirve para controlar nada.', correcta: false, retro: 'Una revisión humana tiene límites, pero algo encuentra. El problema no es el inspector, es que quieran bajar con él la severidad.' },
      { texto: 'Dejas la severidad alta y revisas con datos cuánto baja la probabilidad de que una etiqueta borrosa salga.', correcta: true, retro: 'Eso respeta las palabras. La severidad la define el medicamento. El inspector actúa sobre la probabilidad, y hay que demostrar cuánto.' },
      { texto: 'Pides otra escala con más niveles, para que el resultado quede entre el rojo y el amarillo y permita avanzar.', correcta: false, retro: 'Cambiar la escala para obtener el color que hace falta es decidir primero y evaluar después. El peligro queda intacto.' },
    ],
  },
  errores: [
    { error: 'Llamar «riesgo» a un objeto: «el riesgo es la mezcladora».', correccion: 'La mezcladora puede ser un peligro. Pregunta qué falla en ella, qué llega al producto y qué le pasa a la persona.' },
    { error: 'Usar la probabilidad de la falla como si fuera la del daño.', correccion: 'Sigue la cadena. Entre una rayita borrada y un niño en urgencias hay varios pasos.' },
    { error: 'Multiplicar puntajes y creer que el resultado es una medida exacta.', correccion: 'Los puntajes son categorías con orden, no kilos ni metros. Un 8 no es el doble de un 4 [6].' },
    { error: 'Olvidar el daño por falta del medicamento.', correccion: 'La guía lo incluye en la definición de daño [1]. Retener un lote también tiene consecuencias, y hay que mirarlas.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Un piso mojado, ¿es un peligro o un daño?', respuesta: 'Un peligro. El daño sería la fractura de quien se resbala.' },
    { objetivo: 2, pregunta: '¿Con qué dos ingredientes se arma el riesgo?', respuesta: 'Con la probabilidad de que ocurra el daño y con la severidad de ese daño.' },
    { objetivo: 3, pregunta: 'Cambias la tinta por rayas grabadas en el plástico. ¿Qué bajaste?', respuesta: 'La probabilidad. El medicamento sigue siendo el mismo, así que la severidad no cambia.' },
    { objetivo: 3, pregunta: 'En tu escala, un 10 en detectabilidad, ¿es bueno o malo?', respuesta: 'Depende de tu procedimiento. En muchas escalas el 10 significa que casi no se puede detectar, y entonces es malo.' },
    { objetivo: 4, pregunta: 'Completa: «Si el sello del frasco se despega, entonces…».', respuesta: 'Una respuesta posible: «…el contenido se contamina, y la persona podría sufrir una infección».' },
  ],
  resumen: [
    'El **peligro** es la fuente. El **daño** le pasa a una persona, y puede venir de un producto malo o de uno que falta [1].',
    'El **riesgo** combina la probabilidad del daño con su severidad [1]. No basta con una de las dos.',
    'La probabilidad que importa es la de que **alguien resulte dañado**, no la de que algo falle.',
    'Detectar puede bajar la probabilidad del daño. **No baja la severidad.**',
    'Escríbelo así: **si pasa esto, entonces ocurre aquello, y la persona podría sufrir tal cosa.**',
  ],
  referencias: [
    Q9('Secciones 1, 4.3, 5 y 7'),
    BLOSSOM,
    ABELN,
    JAKUBOWSKA,
    TRS981('Secciones 3.4 y 3.5'),
    SHEBL12,
  ],
  keywords: [
    'diferencia entre peligro y riesgo', 'definición de daño ICH Q9', 'severidad probabilidad detectabilidad', 'vocabulario gestión de riesgos',
    'cómo redactar un riesgo', 'riesgo de calidad farmacéutica', 'detectabilidad qué es', 'escala de severidad y probabilidad',
  ],
};
