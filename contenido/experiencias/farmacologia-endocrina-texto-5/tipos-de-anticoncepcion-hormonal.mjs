/**
 * El caso de Shirley es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 23-dic-2026 desde PubMed y PubMed Central.
 * Texto completo: Curtis 2024 (recomendaciones de práctica), Nguyen 2024 (criterios de elegibilidad).
 * Solo resumen: Winner 2012 (cohorte CHOICE), Sanders 2026 (HER Salt Lake), Genazzani 2025.
 *
 * Diferencias entre fuentes que la clase muestra:
 *   La autoaplicación de la inyección subcutánea está recomendada por las recomendaciones de práctica de 2024,
 *   mientras que la ficha aprobada por la agencia estadounidense dice que la aplica un profesional. El propio
 *   documento llama a ese uso «off-label» (Curtis 2024).
 *   Las cifras de falla de CHOICE y las de HER Salt Lake no coinciden: la segunda, con barreras de acceso
 *   retiradas, encontró fallas más bajas en los métodos de uso diario.
 *
 * Cálculo propio: de 4,55 a 0,27 fallas por cien años-persona en CHOICE es, redondeando, una de cada dieciséis.
 */
import { usspr, choice, hersaltlake, usmec, genazzani } from './fuentes.mjs';

export default {
  titulo: 'Tipos de anticoncepción hormonal',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida a la segunda clase de la quinta unidad del Curso de Farmacología Endocrina. Hoy estamos en un vivero de Jamundí, entre materas y manguera. Una auxiliar va a contarnos por qué su método «no le sirve».' },
  objetivo: 'El objetivo de esta clase es que puedas ordenar el catálogo de métodos hormonales. Cuáles hay, cada cuánto se usan y cuánto fallan de verdad. Y que sepas qué responder cuando alguien olvida una dosis.',
  gancho: {
    titulo: 'La que se acuerda a las once',
    texto: 'Shirley tiene veinticuatro años y riega plantas desde las seis de la mañana. Toma la píldora hace año y medio. «El problema es la alarma», dice. «Suena a las siete y yo estoy con las manos llenas de tierra. Me acuerdo a las once, o a veces al otro día». Llega a preguntar si eso le quita el efecto. Y, de paso, si existe algo que no se le olvide.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/grupo-de-apoyo-en-el-celular.webp', ancho: 998, alto: 998,
      alt: 'Dos personas miran juntas la pantalla de un celular durante una conversación de apoyo.',
      pie: 'Casi todas estas consultas empiezan en el celular, y casi nunca empiezan en la consulta.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/radiografias-del-implante-en-el-brazo.webp', ancho: 669, alto: 309,
      credito: { fuente: 'Fungtammasan S, Sinthuchai N, Pataradool K, et al. Contracept Reprod Med. 2023;8:57, figura 1', url: 'https://doi.org/10.1186/s40834-023-00257-5', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Fotografía de un brazo con dos marcas pegadas sobre la piel y, al lado, dos radiografías del mismo brazo en las que se ve una varilla delgada junto al hueso.',
      pie: 'Un implante de un solo tubito, visto en radiografía. En este caso quedó más profundo de lo debido y no se podía palpar. Por eso el implante lo pone y lo saca personal entrenado, no cualquiera.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/diu-fuera-del-utero-en-tomografia.webp', ancho: 708, alto: 503,
      credito: { fuente: 'Li Q, Qi D, Bi T, et al. Front Med (Lausanne). 2024;11:1455207, figura 1', url: 'https://doi.org/10.3389/fmed.2024.1455207', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Cuatro imágenes de tomografía de una pelvis. En tres de ellas se distingue un objeto metálico brillante fuera del contorno del útero; en la cuarta, una reconstrucción de los huesos lo muestra en el centro.',
      pie: 'Tomografía de una pelvis con un dispositivo intrauterino desplazado. Se ve brillante porque es metálico. No es lo que pasa de rutina: es la complicación que explica por qué se enseña a revisar los hilos.',
    },
  ],
  activacion: [
    {
      pregunta: 'En el vivero, ¿qué se riega mejor: lo que hay que regar todos los días o lo que se riega solo?',
      respuesta: 'Lo que se riega solo. No porque la planta sea mejor, sino porque no depende de que alguien se acuerde. Con los métodos pasa algo parecido.',
    },
    {
      pregunta: 'De la clase pasada: ¿cuál es el estrógeno de los anticonceptivos combinados?',
      respuesta: 'El etinilestradiol. Es de laboratorio y no se usa en la terapia de la menopausia.',
    },
  ],
  objetivos: [
    'Agrupar los métodos hormonales por vía y por cada cuánto se usan.',
    'Comparar cuánto falla cada método y de dónde salen esas cifras.',
    'Decir qué se hace ante un olvido de píldora o una inyección atrasada.',
    'Explicar cuándo hace falta protección adicional al empezar un método.',
    'Reconocer lo que ningún método hormonal hace.',
  ],
  conceptos: [
    { icono: 'CalendarCheck', termino: 'Uso típico', definicion: 'Lo que falla un método en la vida real, con olvidos incluidos. No es lo mismo que el uso perfecto [1].' },
    { icono: 'Timer', termino: 'Intervalo sin hormona', definicion: 'Los días de descanso o de placebo de un método combinado. Alargarlo es el momento de más riesgo [1].' },
    { icono: 'ShieldCheck', termino: 'Protección adicional', definicion: 'Abstenerse o usar condón unos días al empezar un método, mientras alcanza a hacer efecto [1].' },
    { icono: 'Syringe', termino: 'Larga duración reversible', definicion: 'Implante y dispositivos intrauterinos. Duran años y no dependen de la memoria [1].' },
    { icono: 'Droplets', termino: 'Sangrado irregular', definicion: 'Manchado o sangrado fuera de fecha. Es común en los primeros tres a seis meses de uso continuo [1].' },
  ],
  mapa: {
    centro: 'El catálogo hormonal',
    ramas: [
      { titulo: 'Combinados', icono: 'Pill', nodos: ['Píldora, parche y anillo', 'Llevan estrógeno y progestágeno'] },
      { titulo: 'Solo progestágeno', icono: 'Layers', nodos: ['Píldora de progestágeno solo', 'Inyección cada trece semanas'] },
      { titulo: 'Larga duración', icono: 'ShieldCheck', nodos: ['Implante de un tubito', 'Dispositivo con levonorgestrel'] },
      { titulo: 'De emergencia', icono: 'AlarmClock', nodos: ['Pastillas hasta cinco días', 'Dispositivo de cobre hasta cinco días'] },
      { titulo: 'Lo que ninguno hace', icono: 'AlertTriangle', nodos: ['No protegen de infecciones', 'El condón sí'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cuatro maneras de entrar',
      parrafos: [
        'El catálogo parece grande y en realidad son cuatro grupos. Vale la pena ordenarlos por lo que de verdad los distingue.',
        'El primer grupo son los **combinados**: píldora, parche y anillo. Llevan estrógeno y progestágeno. Se usan unos veintiuno a veinticuatro días seguidos, seguidos de cuatro a siete días sin hormona [1]. Esos días de descanso importan mucho, y ya verás por qué.',
        'El segundo grupo lleva **solo progestágeno**. Están las píldoras de noretindrona, norgestrel y drospirenona. Y está la inyección de medroxiprogesterona, que se aplica cada tres meses [1].',
        'El tercer grupo es el de **larga duración**: el implante y los dispositivos intrauterinos. El implante es un solo tubito con sesenta y ocho miligramos de etonogestrel, que va bajo la piel del brazo. Los dispositivos con levonorgestrel vienen en tres cargas distintas [1].',
        'El cuarto grupo es la **anticoncepción de emergencia**. Ahí hay pastillas y también el dispositivo de cobre, que se puede poner hasta cinco días después de la relación [1].',
        'Esa es toda la lista. Lo demás son marcas.',
      ],
    },
    {
      titulo: 'Cuánto falla cada uno, de verdad',
      parrafos: [
        'Aquí hay que tener cuidado, porque circulan cifras distintas y las dos son ciertas.',
        'Empecemos por el uso típico en el primer año. De cada cien personas que usan un dispositivo intrauterino, menos de una queda en embarazo. Lo mismo con el implante. Con la inyección son cerca de cuatro. Con los combinados y con las píldoras de progestágeno solo, alrededor de siete [1].',
        'Para comparar: con el método de días fijos del calendario son cerca de trece de cada cien [1].',
        'Una cohorte estadounidense de más de siete mil personas puso números a esa brecha. Entre quienes usaban píldora, parche o anillo hubo 4,55 fallas por cada cien años de uso. Entre quienes usaban implante o dispositivo, 0,27 [2]. Es una diferencia enorme. En menores de veintiún años, el riesgo con píldora, parche o anillo fue casi el doble que en las mayores [2].',
        'Pero hay otra lectura, y es nueva. Un estudio de 2026 siguió por tres años a más de cuatro mil personas a las que les quitaron las barreras de acceso. Les dieron asesoría centrada en ellas y el método que escogieron, el mismo día. Las fallas de los métodos de uso diario fueron más bajas que lo reportado antes: 1,6 por cada cien años-persona con píldora y 1,4 con anillo [3].',
        'Los autores lo dicen así: quitar barreras mejora el desempeño de los métodos que dependen de la persona [3]. **La cifra de un método no es solo del método.** También es del sistema que lo entrega.',
        'Ahora, la continuidad sigue siendo distinta. A los tres años seguía con su método el setenta y dos por ciento de quienes eligieron dispositivo con hormona, y el treinta y cinco por ciento de quienes eligieron píldora [3].',
        'Esa es la pregunta útil en el mostrador. No es cuál falla menos en un papel. Es cuál va a seguir usando esta persona dentro de tres años.',
      ],
    },
    {
      titulo: 'Se me olvidó una',
      parrafos: [
        'Volvamos a Shirley y a su alarma de las siete.',
        'Primero, el vocabulario. Una dosis está **tardía** si pasaron menos de veinticuatro horas. Está **olvidada** si pasaron veinticuatro horas o más [1]. Lo de Shirley a las once es tardío. Lo del día siguiente ya es olvido.',
        'El principio que lo ordena todo es este: se necesitan siete días seguidos de hormona para bloquear la ovulación de manera confiable [1]. Por eso el momento peligroso es alargar los días de descanso. Olvidar justo antes o justo después del placebo es lo que más preocupa [1].',
        'Con las píldoras de progestágeno solo el reloj es más corto. Para noretindrona y norgestrel, la dosis se considera olvidada si pasaron más de tres horas [1]. Ahí la puntualidad sí es el método.',
        'Vomitar o tener diarrea intensa se maneja como si se hubiera perdido la dosis [1]. Es una regla sencilla y poco conocida.',
        'Con la inyección hay margen. Se aplica cada trece semanas. Puede aplicarse hasta dos semanas tarde, es decir hasta las quince semanas, sin necesitar protección adicional [1]. Pasado ese punto, se puede aplicar si hay razonable certeza de que no hay embarazo, con siete días de protección adicional [1].',
      ],
    },
    {
      titulo: 'Los primeros siete días',
      parrafos: [
        'Hay una pregunta que se hace poco y que evita embarazos: desde cuándo protege.',
        'Depende del método y del día del ciclo. Si el dispositivo con levonorgestrel se pone dentro de los primeros siete días desde que empezó el sangrado, no hace falta nada más. Si se pone después, se necesitan siete días de protección adicional [1].',
        'Con el implante el corte son cinco días. Puesto dentro de los primeros cinco días desde que empezó el sangrado, protege de una. Después, siete días de condón o de abstinencia [1].',
        'Con las píldoras de progestágeno solo cambia según la molécula. Noretindrona y norgestrel, si se empiezan más tarde de cinco días, piden dos días de protección adicional. La de drospirenona pide siete [1]. Ese detalle se pasa por alto todo el tiempo.',
        'Y hay otra cosa que conviene desmontar. No hace falta pesar a nadie ni calcular su índice de masa corporal para decidir si puede usar un método. Todos se pueden usar con obesidad [4]. Medir el peso sirve para conversar después sobre cambios, no para dar permiso.',
      ],
    },
    {
      titulo: 'Lo que ninguno hace',
      parrafos: [
        'Falta la parte que no aparece en la caja.',
        'Antes, un apunte sobre la emergencia. El dispositivo de cobre es la opción más eficaz y se puede poner hasta cinco días después [1]. De las pastillas, el acetato de ulipristal y el levonorgestrel funcionan parecido en los primeros tres días. Entre el tercero y el quinto, el ulipristal se ha mostrado mejor [1]. Y con obesidad, el levonorgestrel podría perder eficacia [1].',
        'Ningún método hormonal protege de infecciones de transmisión sexual, el virus del sida incluido. Solo el condón, usado bien y siempre, baja ese riesgo [1]. Esto se dice en toda consulta, sin importar el método elegido.',
        'Tampoco conviene prometer ciclos perfectos. El manchado y el sangrado fuera de fecha son comunes en los primeros tres a seis meses de uso continuo o extendido [1]. No son peligrosos y suelen ceder. Advertirlo antes evita que la persona abandone el método en el segundo mes.',
        'Y hay un asunto de acceso. Las recomendaciones de práctica de 2024 dicen que la inyección subcutánea se debe ofrecer también para autoaplicación, porque mejora la continuidad [1]. La ficha aprobada por la agencia estadounidense dice que la aplica un profesional de salud. El propio documento reconoce esa distancia y llama a ese uso «off-label» [1]. Son dos fuentes y no coinciden: conviene contar las dos.',
        'A Shirley le propones llevar el asunto completo a su consulta. Le explicas lo de las tres horas y lo de los siete días. Le cuentas que hay métodos que no dependen de la alarma. Y le recuerdas que el condón sigue haciendo falta para lo otro.',
        'Los documentos de posición sobre planificación familiar insisten en el mismo punto: la elección es de la persona, informada y sin presión [5]. Tu trabajo es que tenga toda la información, no empujarla hacia un método.',
        'Dos semanas después vuelve. Le pusieron implante un viernes y usó condón siete días, como le dijeron. «Ya no tengo alarma», dice. «Ahora la alarma es dentro de tres años».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Embarazos en el primer año, por cada cien personas',
      alt: 'Tabla con los métodos hormonales, cuántos embarazos ocurren en el primer año con uso típico, cada cuánto se usan y qué conviene advertir.',
      columnas: ['Método', 'Embarazos en el primer año', 'Cada cuánto', 'Qué advertir'],
      filas: [
        ['Dispositivo intrauterino', 'Menos de 1 de cada 100', 'Años', 'Lo pone y lo retira personal entrenado'],
        ['Implante de etonogestrel', 'Menos de 1 de cada 100', 'Años', 'Debe quedar palpable bajo la piel'],
        ['Inyección de medroxiprogesterona', 'Cerca de 4 de cada 100', 'Trece semanas', 'Hay margen de dos semanas'],
        ['Combinados: píldora, parche, anillo', 'Cerca de 7 de cada 100', 'Diario o semanal', 'El riesgo está en alargar el descanso'],
        ['Píldora de progestágeno solo', 'Cerca de 7 de cada 100', 'Diario', 'Noretindrona y norgestrel: tres horas de margen'],
        ['Método de días fijos del calendario', 'Cerca de 13 de cada 100', 'Diario', 'No es hormonal; se incluye para comparar'],
      ],
      nota: 'Con barreras de acceso retiradas, un estudio de 2026 observó fallas más bajas en píldora y anillo.',
      fuente: 'Elaborada con las referencias [1,3].',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: '«Se me pasó la hora»',
      alt: 'Flujo para orientar a alguien que olvidó una dosis: primero se mira qué método usa, luego cuánto tiempo pasó y por último si hubo relaciones sin protección.',
      preguntas: [
        { pregunta: '¿Qué método usa?', respuestas: [
          { cuando: 'Píldora de progestágeno solo', hacer: 'El margen es de tres horas. Pasado eso, cuenta como olvido.', sigue: true, tono: 'alerta' },
          { cuando: 'Combinado, o inyección', hacer: 'El margen es más amplio. Mira cuánto pasó.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Cuánto tiempo pasó?', respuestas: [
          { cuando: 'Menos de veinticuatro horas en un combinado', hacer: 'La dosis está tardía. Se toma apenas se acuerde.', tono: 'bien' },
          { cuando: 'Veinticuatro horas o más, o cerca del descanso', hacer: 'Cuenta como olvido. Hacen falta siete días seguidos de hormona.', sigue: true, tono: 'alerta' },
          { cuando: 'Inyección entre trece y quince semanas', hacer: 'Se aplica sin protección adicional.', tono: 'bien' },
        ] },
        { pregunta: '¿Hubo relaciones sin protección?', respuestas: [
          { cuando: 'Sí, en los últimos cinco días', hacer: 'Se valora anticoncepción de emergencia ese mismo día.', tono: 'alto' },
          { cuando: 'No', hacer: 'Protección adicional y consulta para revisar si el método le sirve.', tono: 'normal' },
        ] },
      ],
      nota: 'Es una guía para conversar en el mostrador. Lo que se formula y lo que se cambia lo decide quien atiende.',
      fuente: 'Elaborado con la referencia [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'Siete días, el número que ordena todo',
      texto: 'Para bloquear la ovulación de manera confiable hacen falta siete días seguidos de hormona. Por eso el momento de más riesgo es alargar los días de descanso de un método combinado.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un compañero dice que la píldora falla siempre mucho más que el implante, pase lo que pase. ¿Qué le matizas?',
      opciones: [
        { texto: 'Que con barreras de acceso retiradas la brecha se achicó bastante', correcta: true, retro: 'Correcto. En el estudio de 2026, píldora y anillo rindieron mejor que las cifras clásicas de uso típico.' },
        { texto: 'Que la píldora en realidad falla menos que el implante', correcta: false, retro: 'No. El implante sigue entre los de menor falla y además se continúa más.' },
        { texto: 'Que las cifras de uso típico ya no sirven para nada', correcta: false, retro: 'Sí sirven. Describen lo que pasa cuando el acceso es el habitual.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una mujer toma píldora de noretindrona. La tomó cuatro horas tarde. ¿Cómo se maneja?',
      opciones: [
        { texto: 'Como un olvido, porque el margen es de tres horas', correcta: true, retro: 'Así es. En noretindrona y norgestrel, pasadas tres horas ya cuenta como olvido.' },
        { texto: 'Como una dosis tardía, porque no llegó a veinticuatro horas', correcta: false, retro: 'Esa regla es de los combinados. En estas píldoras el margen es de tres horas.' },
        { texto: 'No se hace nada, porque la toma fue el mismo día', correcta: false, retro: 'El mismo día no basta. Hay que seguir la recomendación de olvido.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'A una persona le ponen el implante el día doce de su ciclo. ¿Necesita algo más?',
      opciones: [
        { texto: 'Sí, siete días de condón o abstinencia', correcta: true, retro: 'Correcto. Pasado el quinto día desde que empezó el sangrado, se necesitan siete días de protección adicional.' },
        { texto: 'No, el implante protege de inmediato siempre', correcta: false, retro: 'Solo si se pone dentro de los primeros cinco días desde que empezó el sangrado.' },
        { texto: 'Sí, pero solo dos días', correcta: false, retro: 'Los dos días son para noretindrona y norgestrel. Para el implante son siete.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 2, titulo: 'El sangrado que sí importa',
      texto: 'Revisa el caso de anemia por falta de hierro. Te va a servir para saber cuándo un sangrado abundante deja de ser una molestia y pasa a ser un problema.',
      boton: 'Ver el caso', ruta: '/casos-clinicos/anemia-ferropenica',
    },
    {
      titulo: 'Practica la conversación',
      texto: 'El examen de atención farmacéutica mide cómo orientas sin invadir la decisión de quien formula. Encaja con lo de hoy.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica',
    },
  ],
  ejemploResuelto: {
    titulo: 'La caja que empezó un miércoles',
    enunciado: 'Una mujer de 29 años empezó ayer una píldora combinada. La empezó un miércoles, cuando su sangrado había comenzado el viernes anterior. Pregunta si ya está protegida y si debe esperar al próximo periodo para «empezar bien».',
    pasos: [
      { titulo: 'Ubica el día', accion: 'Del viernes al miércoles van cinco días desde que empezó el sangrado.', porque: 'La protección adicional se decide contando desde el inicio del sangrado, no desde la compra.' },
      { titulo: 'Decide la protección adicional', accion: 'Como arrancó después de los primeros días, conviene protección adicional por siete días.', porque: 'Se necesitan siete días seguidos de hormona para bloquear la ovulación con confianza.' },
      { titulo: 'Responde lo de esperar', accion: 'No hace falta esperar al próximo periodo.', porque: 'Esperar es una barrera innecesaria y deja días sin cobertura.' },
      { titulo: 'Anticipa el manchado', accion: 'Avísale que puede manchar los primeros meses y que suele ceder.', porque: 'Advertirlo antes evita que abandone el método.' },
      { titulo: 'Cierra con lo que falta', accion: 'Recuérdale que esto no protege de infecciones y que el condón sí.', porque: 'Se dice con todos los métodos, siempre.' },
    ],
    conclusion: 'La pregunta no es «cuándo empiezo», sino «desde cuándo protege». Con eso resuelves casi todas las consultas de inicio.',
  },
  practica: {
    titulo: 'La inyección de Vicenta', objetivo: [3, 1],
    enunciado: 'Vicenta, de 33 años, usa la inyección cada tres meses. Se le atrasó. Llega a la farmacia y, contando los días, han pasado catorce semanas desde la última. Dice que tuvo relaciones hace diez días sin condón. Pregunta si todavía «le sirve» ponérsela y si debe empezar de ceros.',
    preguntas: [
      '¿Catorce semanas está dentro del margen?',
      '¿Hace falta algo adicional por lo que cuenta?',
      '¿Qué le dices sobre empezar de ceros?',
    ],
    pistas: [
      'La inyección se aplica cada trece semanas y hay un margen definido.',
      'Las relaciones de hace diez días quedan fuera de la ventana de la anticoncepción de emergencia.',
      'Reiniciar un método no siempre es necesario y a veces deja huecos.',
    ],
    solucion: [
      'Sí. El margen llega hasta las quince semanas desde la última dosis. A las catorce sigue dentro, y en ese caso no se necesita protección adicional.',
      'La relación fue hace diez días, así que ya pasó la ventana de la anticoncepción de emergencia, que es de hasta cinco días. Lo que corresponde es que la valoren y descarten embarazo según lo que indique quien atiende.',
      'No empieza de ceros. Se retoma el esquema, se anota la fecha de la próxima y se busca una forma de recordarla.',
      'Y le recuerdas que la inyección no protege de infecciones de transmisión sexual.',
    ],
  },
  caso: {
    titulo: 'El audio del vivero', objetivo: [5, 2],
    contexto: 'En el grupo de las compañeras del vivero circula un audio: «el implante es mejor porque no da infecciones y uno queda cubierto de todo». Una compañera de Shirley te escribe para confirmar si es cierto.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que es cierto, porque los métodos de larga duración cubren más cosas', correcta: false, retro: 'Cubren mejor el embarazo, no las infecciones. Son dos riesgos distintos.' },
      { texto: 'Que el implante falla muy poco, pero no protege de infecciones', correcta: true, retro: 'Correcto. Ningún método hormonal protege de infecciones de transmisión sexual. Para eso está el condón.' },
      { texto: 'Que el audio exagera y que el implante falla igual que la píldora', correcta: false, retro: 'El implante está entre los de menor falla. El error del audio está en lo de las infecciones.' },
    ],
  },
  errores: [
    { error: 'Mandar a esperar el próximo periodo para empezar un método.', correccion: 'Se puede empezar en cualquier momento si hay razonable certeza de que no hay embarazo, con la protección adicional que corresponda [1].' },
    { error: 'Aplicar la regla de las veinticuatro horas a las píldoras de progestágeno solo.', correccion: 'En noretindrona y norgestrel el margen es de tres horas [1].' },
    { error: 'Pesar o calcular el índice de masa corporal para decidir si alguien puede usar un método.', correccion: 'No hace falta: todos los métodos se pueden usar con obesidad [4].' },
    { error: 'Prometer que un método hormonal protege de infecciones.', correccion: 'Ninguno lo hace. Solo el condón, usado bien y siempre, baja ese riesgo [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son los cuatro grupos de métodos hormonales?', respuesta: 'Combinados de píldora, parche y anillo; los de solo progestágeno, en píldora o inyección; los de larga duración, implante y dispositivo; y los de emergencia.' },
    { objetivo: 2, pregunta: '¿Por qué dos estudios dan cifras distintas de falla para la píldora?', respuesta: 'Porque miden contextos distintos. Cuando se quitan las barreras de acceso y se entrega el método el mismo día, los de uso diario fallan menos que las cifras clásicas.' },
    { objetivo: 3, pregunta: '¿Hasta cuándo se puede aplicar la inyección atrasada sin protección adicional?', respuesta: 'Hasta dos semanas tarde, es decir hasta las quince semanas desde la última dosis.' },
    { objetivo: 4, pregunta: '¿Cuántos días de protección adicional pide un implante puesto el día doce del ciclo?', respuesta: 'Siete días. El corte para no necesitar nada son los primeros cinco días desde que empezó el sangrado.' },
    { objetivo: 5, pregunta: '¿Qué hay que decir en toda consulta, sea cual sea el método?', respuesta: 'Que ningún método hormonal protege de infecciones de transmisión sexual y que el condón sí reduce ese riesgo.' },
  ],
  resumen: [
    'Son cuatro grupos: combinados, solo progestágeno, larga duración y emergencia.',
    'En uso típico, el implante y el dispositivo fallan en menos de una de cada cien personas al año.',
    'Hacen falta siete días seguidos de hormona. Alargar el descanso es el momento de más riesgo.',
    'La inyección tiene margen de dos semanas; las píldoras de progestágeno solo, tres horas.',
    'Ningún método hormonal protege de infecciones. Eso se dice siempre.',
  ],
  referencias: [usspr, choice, hersaltlake, usmec, genazzani],
  keywords: ['anticoncepción hormonal', 'implante de etonogestrel', 'inyección trimestral', 'olvido de píldora', 'anticoncepción de emergencia', 'uso típico', 'larga duración reversible'],
};
