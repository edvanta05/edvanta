/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026.
 *   texto completo en PubMed Central: Tisdale 2013 (escala de riesgo de QT),
 *     Tiver 2022 (caso de las imágenes), criterios de Beers 2023 y Garg 2026
 *     (la escala en atención primaria).
 *   solo resumen en PubMed: Trinkley 2013 (umbrales y conducta).
 *   fichas del vademécum del sitio para las náuseas del tramadol y su riesgo de
 *     síndrome serotoninérgico; no van numeradas.
 *
 * Gildardo es un personaje inventado. Las cifras de su caso no son de una
 * persona real.
 *
 * Límites que la clase cuenta: la escala se hizo con personas hospitalizadas en
 * cuidado coronario; en atención primaria casi nadie sale con riesgo alto y no
 * se pudo comprobar que prediga bien. Por eso se usa para ordenar los datos y no
 * como regla para decidir en casa.
 *
 * Cálculos propios. Gildardo: 1 (edad) + 1 (furosemida) + 2 (potasio 3,2) + 2
 * (QTc 472) + 3 (falla cardíaca) + 3 (un fármaco) + 3 (dos o más) = 15. Sin los
 * dos antieméticos, 12; con el potasio corregido, 10. Zunilda: 1 + 1 + 2 + 2 + 3
 * + 3 = 12; sin domperidona, 9; con el potasio corregido, 7.
 */
import { TIVER, TRINKLEY, TISDALE13, GARG, BEERS } from './fuentes.mjs';

export default {
  titulo: 'Caso clínico: adulto mayor con náuseas, polifarmacia y prolongación del QT',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Con esta clase cierras la unidad, y lo haces fuera de la farmacia: en una visita a domicilio. Te esperan un señor que lleva cinco días con náuseas, una esposa con una libreta y nueve cajas sobre el comedor. Todo lo que aprendiste sobre antieméticos cabe en esa mesa. Lo primero será resistir las ganas de agregar una caja más.' },
  objetivo: 'El objetivo de esta clase es que analices un caso completo: encuentres la causa de las náuseas, calcules el riesgo de un QT largo y propongas un plan claro a quien formula.',
  gancho: {
    titulo: 'La libreta de Rosalba',
    texto: 'La casa queda en Buga, a tres cuadras de la basílica. Abre Rosalba, con el tensiómetro en una mano y una libreta de colegio en la otra. Gildardo, su esposo, tiene setenta y nueve años y falla cardíaca. Está en la mecedora, pálido, con un balde al lado. «Anoche lo llevé a urgencias y nos mandaron con dos cosas para el vómito», dice ella. «Las tomó y sigue igual. Y hace un rato se paró y casi se me va al piso». Te entrega la libreta. Apunta todo: la presión, el peso, las pastillas. En algún renglón está la respuesta, y ella todavía no lo sabe.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/presion-arterial-en-casa.webp', ancho: 1440, alto: 811,
      alt: 'Una pareja mayor mide la presión en la mesa de su casa; ella anota el resultado en una libreta.',
      pie: 'Una libreta escrita todos los días puede decir más que una historia clínica: tiene fechas, y las fechas señalan causas.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/qt-muy-largo-antes-del-paro.webp', ancho: 707, alto: 330,
      alt: 'Electrocardiograma con intervalos QT muy largos, ondas T que cambian de forma y rachas de latidos rápidos.',
      pie: 'Una mujer de 51 años llegó a urgencias por vómito. Tomaba fluoxetina y le pusieron ondansetrón y metoclopramida. Tenía el potasio en 2,5 y el magnesio bajo. Este es su corazón poco antes de detenerse: el QT corregido medía 680 milisegundos [1].',
      credito: { fuente: 'Tiver KD, Dharmaprani D, Quah JX, et al. J Med Case Rep. 2022;16:9, figura 1', url: 'https://doi.org/10.1186/s13256-021-03204-7', licencia: 'CC BY 4.0', cambios: 'Recorte: borde inferior.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/qt-despues-de-la-reanimacion.webp', ancho: 784, alto: 282,
      alt: 'Electrocardiograma con ritmo regular y un intervalo QT que todavía se ve largo.',
      pie: 'La misma mujer después de treinta segundos de reanimación. El ritmo volvió y el QT seguía largo. Se normalizó en unos días, al retirar los medicamentos y reponer las sales. Al año estaba bien [1].',
      credito: { fuente: 'Tiver KD, Dharmaprani D, Quah JX, et al. J Med Case Rep. 2022;16:9, figura 2', url: 'https://doi.org/10.1186/s13256-021-03204-7', licencia: 'CC BY 4.0', cambios: 'Recorte: borde inferior.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Una persona mayor empieza a vomitar. Antes de pensar en un virus o en el estómago, ¿qué conviene revisar?',
      respuesta: 'Lo que empezó a tomar en los últimos días. En alguien con muchas cajas, un medicamento nuevo es una de las primeras causas que se buscan.',
    },
    {
      pregunta: '¿Qué relación tiene el vómito con el riesgo de arritmia?',
      respuesta: 'El vómito saca potasio y magnesio. Con esas sales bajas el corazón tarda más en recargarse, y justo entonces se suele dar un antiemético que lo demora otro poco.',
    },
  ],
  objetivos: [
    'Construir una línea de tiempo para encontrar el medicamento que causa las náuseas.',
    'Calcular el riesgo de prolongación del QT con una escala y explicar sus límites.',
    'Comparar los antieméticos disponibles para una persona mayor con falla cardíaca.',
    'Comunicar una propuesta por teléfono en menos de un minuto, con datos y con una petición clara.',
  ],
  conceptos: [
    { icono: 'CalendarClock', termino: 'Línea de tiempo farmacológica', definicion: 'Lista de medicamentos con la fecha en que empezó cada uno, puesta al lado de la fecha de los síntomas.' },
    { icono: 'Shuffle', termino: 'Cascada de prescripción', definicion: 'Un medicamento produce un síntoma, el síntoma se toma por enfermedad nueva y se agrega otro medicamento para tratarlo.' },
    { icono: 'Calculator', termino: 'Escala de Tisdale', definicion: 'Suma de puntos que calcula el riesgo de que el QT se alargue. Va de 0 a 21.' },
    { icono: 'Pill', termino: 'Diurético de asa', definicion: 'Medicamento como la furosemida, que elimina agua y también potasio y magnesio.' },
  ],
  mapa: {
    centro: 'Gildardo, 79 años: cuatro preguntas',
    ramas: [
      { titulo: '¿Qué empezó primero?', icono: 'CalendarClock', nodos: ['Tramadol: hace 7 días', 'Náuseas: hace 5 días', 'Dos antieméticos: anoche'] },
      { titulo: '¿Cómo está el corazón?', icono: 'Activity', nodos: ['QTc de 472 ms', 'Potasio de 3,2', '15 puntos: riesgo alto'] },
      { titulo: '¿Qué antiemético le sirve?', icono: 'Search', nodos: ['Todos tienen un problema', 'El mejor es quitar la causa'] },
      { titulo: '¿Qué le digo a la médica?', icono: 'Target', nodos: ['Quién, qué pasa, qué propongo', 'Casi se desmaya: hoy a urgencias'] },
    ],
  },
  secciones: [
    {
      titulo: 'Leer la libreta de atrás para adelante',
      parrafos: [
        'Te sientas al lado de Rosalba y le pides que busquen juntas el último día en que Gildardo desayunó con ganas. Fue el martes. Las náuseas empezaron el miércoles. Entonces pasas una hoja hacia atrás. El lunes, con letra apretada, dice: «Pastilla nueva para la rodilla. Una cada ocho horas».',
        'Es **tramadol**. Náusea y vómito están entre sus efectos más frecuentes, y suelen aparecer en los primeros días. Miras la nevera, donde está pegada la lista de siempre: furosemida, carvedilol, enalapril, espironolactona, atorvastatina y fluoxetina desde que murió su hermano. Hay otro problema. El tramadol y la fluoxetina suben la serotonina los dos. Juntos pueden causar temblor, sudor, agitación y fiebre. Le miras las manos: no tiembla. Lo anotas de todos modos.',
        'Anoche, en urgencias, vieron a un señor que vomitaba y trataron el vómito. Le agregaron ondansetrón y metoclopramida. Nadie preguntó por la rodilla. Esto tiene nombre: **cascada de prescripción**. Un medicamento causa un síntoma y el síntoma trae dos medicamentos más.',
        'Lo que sigue es lo que hace peligrosa esta cascada. Hay un caso publicado que se parece demasiado: vómito, fluoxetina, ondansetrón y metoclopramida. Terminó en un paro cardíaco [1].',
      ],
    },
    {
      titulo: 'Los papeles de urgencias',
      parrafos: [
        'Rosalba guarda todo. En una carpeta están el electrocardiograma y los exámenes de anoche. El QT corregido marca cuatrocientos setenta y dos milisegundos. El potasio, tres coma dos. Nadie pidió magnesio. En la libreta el peso bajó tres kilos en cinco días.',
        'Cada número cuenta una parte. Los tres kilos son agua. Gildardo vomita, casi no bebe y sigue tomando la furosemida todas las mañanas. **La furosemida saca agua, potasio y magnesio; el vómito saca lo mismo.** Son dos llaves abiertas sobre el mismo balde.',
        'El potasio bajo demora la recarga del corazón. Un corazón que ya falla se recarga peor. Encima llegan los fármacos que la alargan. Los factores que se repiten en la literatura están todos en esta sala: edad, falla cardíaca, potasio bajo y varios medicamentos a la vez [2].',
        '¿Y el mareo de hace un rato? Puede ser la presión baja por falta de agua. También puede ser una arritmia corta que se detuvo sola. En una sala no hay cómo distinguirlas. Esa duda, sin nada más, ya decide dónde debe estar Gildardo esta tarde.',
      ],
    },
    {
      titulo: 'Ponerle número a una corazonada',
      parrafos: [
        'Hay una escala que ordena estos datos. James Tisdale, un farmacéutico de Indiana, y su equipo siguieron a novecientas personas hospitalizadas por el corazón y miraron a quiénes se les alargaba el QT. De ahí salieron diez preguntas con puntos.',
        'Gildardo suma quince de veintiuno. Desde once, el riesgo es alto. Cuando probaron la escala en otro grupo, el QT se alargó en **setenta y tres de cada cien personas con riesgo alto**. Con riesgo bajo, en quince [3].',
        'Ahora viene la parte que casi nadie cuenta. Esa escala nació en una unidad de cuidado coronario, con gente muy enferma y conectada a un monitor. Hace poco la probaron en consultorios de medicina familiar. Casi todos salieron con riesgo bajo, y hubo tan pocos casos que no se pudo saber si predice bien [4].',
        'Entonces, ¿para qué la usas en Buga? Para no olvidar nada y para que otra persona te entienda rápido. «Tengo un mal presentimiento» no mueve a nadie. «Quince puntos, potasio de tres coma dos y casi se desmaya» sí.',
      ],
    },
    {
      titulo: '¿Y entonces qué le damos para el vómito?',
      parrafos: [
        'Rosalba hace la pregunta natural. «Lo que sea, pero algo le tienen que dar». Entiendes la angustia: lleva cinco noches sin dormir. Vas nombre por nombre, como en una rueda de reconocimiento.',
        'El **ondansetrón** alarga el QT y ya está adentro. La **metoclopramida** también se ha relacionado con ese problema, y en personas mayores los criterios de Beers piden evitarla por los movimientos que puede dejar [5]. La **domperidona** está contraindicada en falla cardíaca, como viste en su clase. El **dimenhidrinato** no parece del corazón, pero está en la misma lista de Beers. En alguien de setenta y nueve años puede traer confusión, retención de orina y caídas [5].',
        'Los autores del caso de la mujer de cincuenta y un años lo resumen así: todos los antieméticos de uso común se han relacionado, en alguna medida, con el QT [1]. No hay uno inocente. Hay situaciones en las que vale la pena y se vigila.',
        'Esta no parece una de esas. **El mejor antiemético de Gildardo es dejar de tomar lo que lo hace vomitar.** No está escrito en ninguna caja, y es lo único que ataca la causa. El dolor de la rodilla se puede tratar de otra manera; de eso se encarga quien lo formula, con tu propuesta en la mano.',
      ],
    },
    {
      titulo: 'Cuarenta segundos de teléfono',
      parrafos: [
        'Llamas a la doctora del programa de falla cardíaca. Antes de marcar escribes cuatro renglones, porque los nervios borran los datos.',
        '«Doctora, le hablo de Gildardo, setenta y nueve años, falla cardíaca. Lleva cinco días de vómito que empezaron dos días después de iniciar tramadol. Anoche le agregaron ondansetrón y metoclopramida; él ya toma fluoxetina. Tiene QTc de cuatrocientos setenta y dos y potasio de tres coma dos, sin magnesio medido. Bajó tres kilos y hace una hora casi se desmaya. **Le propongo que vaya ya a urgencias con monitor, sin más dosis de esos tres medicamentos, y que le revisen el magnesio y la furosemida**. ¿Está de acuerdo?».',
        'Fíjate en lo que no dijiste. No diste un discurso, no culpaste a nadie y no suspendiste nada por tu cuenta. Pusiste los datos en orden y terminaste con una pregunta que se contesta con un sí.',
        'Contesta que sí. Agrega que dejará avisado. Si el QTc llega a quinientos o sube sesenta sobre el de antes, el protocolo es claro: suspender lo que lo alarga, corregir las sales y repetir el electrocardiograma cada pocas horas [2]. Un mareo con casi desmayo, en alguien así, no espera cita.',
      ],
    },
    {
      titulo: 'Un renglón nuevo',
      parrafos: [
        'Vuelves el viernes de la semana siguiente. Gildardo abre la puerta. Huele a arepa.',
        'En el hospital le encontraron el magnesio bajo. Se lo repusieron, junto con el potasio, y le bajaron la furosemida por unos días. No le dieron otro antiemético. Las náuseas se fueron a los dos días de la última tableta de tramadol. El electrocardiograma de salida marcó cuatrocientos cuarenta y uno. La fluoxetina siguió, porque la necesita y es de las que menos alargan el QT [1]. Para la rodilla le dejaron acetaminofén y terapia física.',
        'Rosalba te muestra la libreta. Agregó una columna. Antes decía fecha, presión, peso y pastillas. Ahora la última dice: **«¿Qué empezó?»**.',
        '«Es que usted encontró la respuesta en mi letra», te dice. Lo dice sin orgullo, casi con pena, como si hubiera debido verla antes. Le aclaras que ella hizo lo más difícil: escribir todos los días. Leer es más fácil. Estaba en el renglón del lunes, y llevaba una semana esperando que alguien lo leyera.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1, titulo: 'La semana de Gildardo',
      alt: 'Línea de tiempo: lunes tramadol, miércoles náuseas, sábado menos tres kilos, domingo urgencias con dos antieméticos y lunes casi desmayo.',
      hitos: [
        { cuando: 'Lunes', titulo: 'Empieza el tramadol', texto: 'Una tableta cada ocho horas para la rodilla. Ya tomaba fluoxetina.', tono: 'alerta' },
        { cuando: 'Miércoles', titulo: 'Primeras náuseas', texto: 'Deja de desayunar. Sigue con la furosemida.', tono: 'alerta' },
        { cuando: 'Sábado', titulo: 'Tres kilos menos', texto: 'Es agua, y con ella se van el potasio y el magnesio.', tono: 'alto' },
        { cuando: 'Domingo en la noche', titulo: 'Urgencias', texto: 'QTc de 472 y potasio de 3,2. Salen con ondansetrón y metoclopramida.', tono: 'alto' },
        { cuando: 'Lunes', titulo: 'Casi se desmaya', texto: 'Es el día de tu visita.', tono: 'alto' },
      ],
      nota: 'Es un caso inventado para la clase.',
      fuente: 'Elaboración propia.',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Escala de Tisdale: las diez preguntas y las respuestas de Gildardo',
      alt: 'Tabla con los diez factores de la escala, sus puntos y los que suma Gildardo, que en total son 15.',
      columnas: ['Factor', 'Puntos', 'Gildardo'],
      filas: [
        ['68 años o más', '1', '1'],
        ['Sexo femenino', '1', '0'],
        ['Diurético de asa', '1', '1'],
        ['Potasio de 3,5 o menos', '2', '2'],
        ['QTc de 450 ms o más al ingreso', '2', '2'],
        ['Infarto agudo', '2', '0'],
        ['Sepsis', '3', '0'],
        ['Falla cardíaca', '3', '3'],
        ['Un fármaco que alarga el QT', '3', '3'],
        ['Dos o más: se suman', '3', '3'],
        ['Total', '21', '15'],
      ],
      nota: 'Bajo: hasta 6. Moderado: 7 a 10. Alto: 11 o más. Se hizo con personas hospitalizadas en cuidado coronario.',
      fuente: 'Tisdale et al., 2013.',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'A cuántas personas se les alargó el QT según la escala',
      alt: 'Gráfico de barras: 15 % con riesgo bajo, 37 % con riesgo moderado y 73 % con riesgo alto.',
      eje: 'Personas hospitalizadas con QT prolongado, %',
      barras: [
        { etiqueta: 'Riesgo bajo', valor: 15, rotulo: '15 %', tono: 'bien' },
        { etiqueta: 'Riesgo moderado', valor: 37, rotulo: '37 %', tono: 'alerta' },
        { etiqueta: 'Riesgo alto', valor: 73, rotulo: '73 %', tono: 'alto' },
      ],
      nota: 'Un QT prolongado no es una arritmia: es la condición que la facilita. La arritmia es mucho menos frecuente.',
      fuente: 'Tisdale et al., 2013, grupo de validación.',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Vómito en una persona mayor con muchas cajas',
      alt: 'Flujo de tres preguntas: desmayo o palpitaciones, medicamento nuevo y factores de riesgo para el QT.',
      preguntas: [
        { pregunta: '¿Se desmayó, casi se desmaya o siente palpitaciones?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias ahora, con la lista de medicamentos.', tono: 'alto' },
          { cuando: 'No', hacer: 'Seguir.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Empezó o subió algún medicamento en las últimas dos semanas?', respuestas: [
          { cuando: 'Sí', hacer: 'Llamar a quien formuló: puede ser la causa. Seguir revisando.', sigue: true, tono: 'alerta' },
          { cuando: 'No', hacer: 'Seguir.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Tiene falla cardíaca, diurético, potasio bajo u otro fármaco que alargue el QT?', respuestas: [
          { cuando: 'Sí', hacer: 'Ningún antiemético sin electrocardiograma ni sales recientes.', tono: 'alto' },
          { cuando: 'No', hacer: 'Hidratar y consultar si pasa de un día.', tono: 'bien' },
        ] },
      ],
      nota: 'Es una guía de orientación. No reemplaza la valoración.',
      fuente: 'Elaborado con Trinkley et al., 2013, y Tisdale et al., 2013.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea', titulo: 'Antes de agregar, busca qué quitar',
      texto: 'Si un síntoma aparece pocos días después de una caja nueva, la caja es sospechosa hasta que se demuestre lo contrario. Tratar el síntoma sin mirarla es el comienzo de una cascada.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué dato de la libreta señala con más fuerza al tramadol?',
      opciones: [
        { texto: 'Que es un opioide y todos hacen vomitar', correcta: false, retro: 'Lo hace posible, no probable. Mucha gente lo toma sin vomitar.' },
        { texto: 'Que las náuseas llegaron dos días después', correcta: true, retro: 'Eso es. La secuencia en el tiempo es la mejor pista. Se confirma si mejora al suspenderlo.' },
        { texto: 'Que es el medicamento más fuerte de la lista', correcta: false, retro: 'La fuerza no indica la causa. Un antibiótico común habría sido igual de sospechoso con esa fecha.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Rosalba propone darle dimenhidrinato, «que es para el mareo y no necesita fórmula». ¿Qué le explicas?',
      opciones: [
        { texto: 'Que a su edad puede confundirlo y hacerlo caer', correcta: true, retro: 'Correcto. Está entre los medicamentos que los criterios de Beers piden evitar en personas mayores.' },
        { texto: 'Que puede dárselo, porque no afecta el corazón', correcta: false, retro: 'Que no sea del corazón no lo vuelve seguro. Ya está mareado, y esto suma sueño y confusión.' },
        { texto: 'Que le dé la mitad, por si le cae pesado', correcta: false, retro: 'La mitad de un medicamento que no conviene sigue sin convenir, y sigue sin tocar la causa.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Pon a prueba lo que sabes del corazón',
      texto: 'Preguntas de nivel avanzado sobre arritmias, electrolitos y medicamentos que alargan el QT.',
      boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-cardiologia-aguda',
    },
    {
      titulo: 'Sigue con la enfermedad de Gildardo',
      texto: 'Un caso de falla cardíaca para revisar diuréticos, potasio y adherencia.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/insuficiencia-cardiaca',
    },
  ],
  ejemploResuelto: {
    titulo: 'Bajar los puntos de Gildardo, uno por uno',
    enunciado: 'Gildardo tiene 15 puntos. Quieres mostrarle a la doctora cuánto baja con cada cambio que propones. Recuerda: la edad, la falla cardíaca y el QTc con que ingresó no se pueden cambiar hoy.',
    pasos: [
      { titulo: 'Separa lo fijo', accion: 'Edad 1 + falla cardíaca 3 + QTc de ingreso 2 = 6 puntos.', porque: 'Ahí no hay nada que proponer, así que no gastes en eso la llamada.' },
      { titulo: 'Quita los dos antieméticos', accion: 'Queda solo la fluoxetina: un fármaco y no varios. 15 − 3 = 12.', porque: 'Los tres puntos de «dos o más» desaparecen; los de «un fármaco» siguen.' },
      { titulo: 'Corrige el potasio', accion: 'Si pasa de 3,5, baja 2 puntos: 12 − 2 = 10.', porque: 'Es riesgo moderado. El límite del alto es 11.' },
      { titulo: 'Mira la furosemida', accion: 'Si la suspenden unos días, 10 − 1 = 9. No lo propones tú solo: puede hincharse o ahogarse.', porque: 'Un punto menos no compensa una descompensación. Esa decisión es de cardiología.' },
      { titulo: 'Busca lo que no tiene puntos', accion: 'El magnesio no aparece en la escala. Lo pides igual.', porque: 'Que un dato no sume no significa que no importe. Con vómito y furosemida, es probable que esté bajo.' },
    ],
    conclusion: 'Con dos cambios pasó de alto a moderado, y uno de ellos fue quitar cajas. Lo que cambió no fue el corazón de Gildardo, sino lo que le estaba cayendo encima.',
  },
  practica: {
    titulo: 'El turno de Zunilda', objetivo: 2,
    enunciado: 'Zunilda tiene 70 años y está hospitalizada en Florencia por una neumonía, sin sepsis. Recibe levofloxacina, que alarga el QT. En su bolso encuentras domperidona, que compra hace veinte días y sigue tomando sin que nadie lo sepa. Su potasio es de 3,4 y su QTc al ingreso, de 455 milisegundos. No tiene falla cardíaca ni toma diuréticos.',
    preguntas: [
      '¿Cuántos puntos tiene?',
      '¿Cuánto baja si se suspende la domperidona? ¿Y si además se corrige el potasio?',
      '¿Qué le dices a ella y qué escribes en la historia?',
    ],
    pistas: [
      'Es mujer y pasa de 68 años.',
      'Con dos fármacos se suman los puntos de «uno» y los de «dos o más».',
      'La levofloxacina la necesita; la otra no la está viendo nadie.',
    ],
    solucion: [
      'Edad 1, mujer 1, potasio 2, QTc 2, un fármaco 3 y dos o más 3. Total: 12. Riesgo alto.',
      'Sin domperidona, 12 − 3 = 9. Con el potasio corregido, 9 − 2 = 7. Queda en riesgo moderado.',
      'A ella, que no la regañas por la domperidona: que ahora se cruza con el antibiótico y que guarde la caja para mostrarla.',
      'En la historia: el hallazgo, la fecha de inicio, los puntos y la propuesta de suspenderla, reponer potasio, medir magnesio y repetir el electrocardiograma.',
    ],
  },
  caso: {
    titulo: 'La llamada de Popayán', objetivo: [3, 4],
    contexto: 'Ofelia, de 81 años, toma furosemida y sertralina. Hace tres días tiene gastroenteritis y su hija le consiguió ondansetrón, que ya tomó cuatro veces. La hija te llama: «Está más calmada del vómito, pero dos veces ha dicho que se le va la luz y que siente el corazón como un pájaro. Le dura unos segundos y se le pasa».',
    pregunta: '¿Qué le indicas?',
    opciones: [
      { texto: 'Suspender el ondansetrón y volver a llamar si mañana le repite', correcta: false, retro: 'Suspenderlo es correcto y no alcanza. Esos episodios pueden ser arritmias que se detienen solas, y la próxima podría no detenerse.' },
      { texto: 'Cambiarlo por metoclopramida, que es más segura para el corazón', correcta: false, retro: 'También se ha relacionado con el QT, y a su edad se evita. Además, ya casi no vomita: el problema es otro.' },
      { texto: 'Darle suero oral y acostarla, porque es la presión baja por la diarrea', correcta: false, retro: 'Podría ser. Pero las palpitaciones con casi desmayo, el diurético y el ondansetrón obligan a descartar primero lo que mata.' },
      { texto: 'Llevarla ya a urgencias, sin otra dosis y con todas las cajas en la mano', correcta: true, retro: 'Correcto. Necesita un electrocardiograma y sales en la sangre ahora. Las cajas le ahorran al equipo media hora de preguntas.' },
    ],
  },
  errores: [
    { error: 'Tratar las náuseas sin preguntar qué medicamento empezó.', correccion: 'Se hace la línea de tiempo antes de abrir otra caja. Quitar la causa suele ser el mejor antiemético.' },
    { error: 'Combinar dos antieméticos en quien ya toma algo que alarga el QT.', correccion: 'Cada uno suma. Primero electrocardiograma, potasio y magnesio.' },
    { error: 'Usar la escala como si fuera un veredicto.', correccion: 'Se hizo en cuidado coronario. En casa ordena los datos; un casi desmayo manda más que cualquier puntaje.' },
    { error: 'Suspender por tu cuenta la furosemida o el antidepresivo.', correccion: 'Se propone con datos a quien los formuló. Quitarlos de golpe puede descompensar el corazón o el ánimo.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué es una cascada de prescripción y dónde estaba en el caso?', respuesta: 'Tratar con otro medicamento el efecto de uno anterior. El tramadol causó las náuseas, y por ellas se agregaron ondansetrón y metoclopramida.' },
    { objetivo: 2, pregunta: '¿Qué factores le dieron 15 puntos a Gildardo?', respuesta: 'Edad, diurético de asa, potasio bajo, QTc de 472, falla cardíaca y varios fármacos que alargan el QT.' },
    { objetivo: 2, pregunta: '¿Cuál es el límite más importante de esa escala?', respuesta: 'Que se construyó con personas hospitalizadas en cuidado coronario. En atención primaria no se ha podido comprobar que prediga bien.' },
    { objetivo: 3, pregunta: '¿Por qué ninguno de los antieméticos comunes le convenía?', respuesta: 'Ondansetrón, metoclopramida y domperidona se relacionan con el QT, y la domperidona está contraindicada en falla cardíaca. El dimenhidrinato puede causar confusión y caídas a su edad.' },
    { objetivo: 4, pregunta: '¿Qué debe tener una llamada útil a quien formula?', respuesta: 'Quién es la persona, qué pasa y desde cuándo, los datos que preocupan y una propuesta concreta que se pueda aceptar o rechazar.' },
  ],
  resumen: [
    'Náusea nueva en una persona mayor: primero se busca qué medicamento empezó.',
    'El vómito y el diurético bajan potasio y magnesio, y el antiemético alarga el QT: tres golpes en el mismo punto.',
    'La escala de Tisdale ordena los datos; desde 11 puntos el riesgo es alto, pero se hizo en cuidado coronario.',
    'Ningún antiemético común es inocente en una persona mayor con falla cardíaca. Quitar la causa va primero.',
    'Casi desmayo o palpitaciones: urgencias ya, con todas las cajas. A quien formula se le llama con datos y una propuesta.',
  ],
  referencias: [TIVER, TRINKLEY, TISDALE13, GARG, BEERS],
  keywords: ['caso clínico', 'prolongación del QT', 'polifarmacia', 'cascada de prescripción', 'escala de Tisdale', 'ondansetrón', 'tramadol', 'adulto mayor con náuseas'],
};
