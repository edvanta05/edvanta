/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): fichas de morfina, buprenorfina en parche,
 *     nalbufina, tapentadol y difelikefalina (DailyMed, Estados Unidos).
 *   Solo resumen: Zhuang 2022, Kliewer 2020, Gillis 2020, Stahl 2022, Moss 2022,
 *     Thakrar 2024, Medina 2026, Kantonen 2021 y Pathak 2013 (figuras).
 *
 * Puntos discutibles:
 *   - Agonismo sesgado: Gillis 2020 atribuye la mejor tolerancia de los fármacos
 *     nuevos a una eficacia baja; Stahl 2022 reanalizó los datos y no está de
 *     acuerdo. En la clase se dice que la discusión sigue.
 *   - El techo respiratorio de la buprenorfina se mide en voluntarios y en pocos
 *     pacientes tolerantes (Moss 2022: 14 y 8). No protege con benzodiacepinas.
 *   - Medina 2026 es observacional: el riesgo mayor de un opioide puede venir de
 *     a quién se le formula.
 *   - No se comprobó qué presentaciones de estos opioides hay hoy en Colombia.
 * Las personas son ficticias. Sin cálculos propios.
 */
import {
  FBUPRE, FDIFELI, FMORFINA, FNALBU, FTAPEN, GILLIS, KANTONEN, KLIEWER, MEDINA, MOSS, PATHAK,
  STAHL, THAKRAR, ZHUANG,
} from './fuentes.mjs';

export default {
  titulo: 'Receptores opioides, agonistas y agonistas parciales',
  estiloCitas: 'vancouver',
  duracion: 24,

  bienvenida: {
    texto: '¿Sumar dos opioides puede dejar a alguien con más dolor que antes? Sí, y pasa en hospitales de verdad. Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Esta clase trata de una cerradura, de varias llaves y de lo que sucede cuando dos llaves pelean por el mismo hueco. Si entiendes eso, vas a detectar en una fórmula un problema que a muchos se les pasa.',
  },
  objetivo: 'Vas a poder explicar qué hace cada opioide en su receptor y reconocer qué combinaciones quitan analgesia o provocan una abstinencia.',
  gancho: {
    titulo: 'La llamada de las dos de la mañana',
    texto: 'Suena el teléfono de la farmacia en un hospital de Apartadó. Es Kelly, la enfermera de cirugía. Don Ovidio, de 47 años, lleva tres semanas con morfina por una quemadura en la pierna. Esta noche tiene más dolor, y el médico de turno dejó nalbufina por vena. «Es opioide también, ¿no? Se la pongo encima y ya». La ampolla está en la mano de Kelly. El caso es ficticio, pero la duda no. ¿Qué le dices antes de que la aplique?',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/capsulas-de-amapola-con-latex.webp', ancho: 495, alto: 265,
      credito: { fuente: 'Pathak S, Lakhwani D, Gupta P, et al. PLoS One. 2013;8(5):e65622, figura 1', url: 'https://doi.org/10.1371/journal.pone.0065622', licencia: 'CC BY 4.0', cambios: 'Recorte: se quitaron la gráfica de alcaloides y el rótulo del panel.' },
      alt: 'Dos cápsulas verdes de amapola con un corte. De la primera sale un látex rojizo y de la segunda un látex blanco.',
      pie: 'Dos variedades de amapola del opio con un corte en la cápsula. Por ahí sale el látex, rojizo en una y blanco en la otra. En ese látex los autores midieron morfina, codeína y tebaína [1]. Una sola planta fabrica llaves distintas para la misma cerradura. El color no dice cuál tiene más morfina.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/receptores-opioides-mu-cerebro-pet-carfentanilo.webp', ancho: 698, alto: 270,
      credito: { fuente: 'Kantonen T, Karjalainen T, Pekkarinen L, et al. Transl Psychiatry. 2021;11:442, figura 1', url: 'https://doi.org/10.1038/s41398-021-01559-5', licencia: 'CC BY 4.0', cambios: 'Recorte: se dejó solo la fila de receptores mu.' },
      alt: 'Tres cortes de un cerebro en colores. Las zonas del centro se ven rojas y amarillas; la corteza, azul y verde.',
      pie: 'Mapa promedio de los receptores mu en el cerebro de 92 personas sanas. Rojo y amarillo es donde más hay; azul, donde menos [4]. Se concentran en el centro, en zonas de paso del dolor y de la recompensa. El mapa muestra dónde están los receptores. No muestra cuánto dolor siente nadie.',
    },
  ],

  activacion: [
    { pregunta: 'El fentanilo hace en microgramos lo que la morfina hace en miligramos. ¿Quiere decir que alivia más?', respuesta: 'No. Quiere decir que necesita menos cantidad para lograr lo mismo. Eso es potencia. Lo que puede lograr al máximo es otra cosa, y se llama eficacia.' },
    { pregunta: 'Si un opioide tiene «techo» para la respiración, ¿es seguro en cualquier dosis?', respuesta: 'No. El techo se pierde cuando se junta con otros sedantes. En la tercera parte verás el caso de la buprenorfina.' },
  ],

  objetivos: [
    'Describir qué efectos dependen del receptor mu y cuáles del receptor kappa.',
    'Distinguir afinidad, potencia y eficacia con ejemplos de opioides.',
    'Clasificar los opioides en agonistas completos, parciales y mixtos.',
    'Detectar combinaciones que quitan analgesia o precipitan una abstinencia.',
    'Reconocer los factores que suben el riesgo de una depresión respiratoria.',
  ],

  conceptos: [
    { icono: 'Lock', termino: 'Receptor mu', definicion: 'La cerradura principal de los opioides. De ella dependen el alivio, el estreñimiento, la pupila pequeña y el freno de la respiración.' },
    { icono: 'Magnet', termino: 'Afinidad', definicion: 'Qué tan fuerte se agarra un fármaco a su receptor. El que más se agarra le quita el puesto a los demás.' },
    { icono: 'Gauge', termino: 'Eficacia', definicion: 'Cuánto alcanza a encender el receptor cuando ya está sentado en él.' },
    { icono: 'Droplet', termino: 'Potencia', definicion: 'Cuánta cantidad se necesita para ver el efecto. Pocos microgramos es mucha potencia, no más alivio.' },
    { icono: 'AlertTriangle', termino: 'Abstinencia precipitada', definicion: 'Un síndrome de abstinencia que empieza en minutos porque un fármaco sacó al opioide del receptor.' },
  ],

  mapa: {
    centro: 'Opioide y receptor',
    ramas: [
      { titulo: 'Agonista completo', icono: 'Gauge', nodos: ['Morfina', 'Fentanilo', 'Oxicodona', 'Hidromorfona'] },
      { titulo: 'Agonista parcial', icono: 'Percent', nodos: ['Buprenorfina', 'Se agarra fuerte', 'Enciende a medias'] },
      { titulo: 'Mixto', icono: 'Shuffle', nodos: ['Nalbufina', 'Enciende kappa', 'Bloquea mu'] },
      { titulo: 'Lo que vigilas', icono: 'Eye', nodos: ['Sueño profundo', 'Respiración lenta', 'Mezclas'] },
    ],
  },

  secciones: [
    {
      titulo: 'Una cerradura para muchas cosas',
      parrafos: [
        'Tu cuerpo ya tenía receptores opioides antes de que existiera una farmacia. Son para sus propias sustancias, como las endorfinas. La morfina llegó después y le quedó buena a la cerradura.',
        'Hay varias. La más importante se llama mu, y se escribe con la letra griega. Cuando la morfina la enciende, baja el dolor. Pero la misma cerradura está en otras puertas. En el intestino, frena el movimiento. En el ojo, cierra la pupila. En el tallo del cerebro, vuelve al centro de la respiración menos sensible al dióxido de carbono [2].',
        'Por eso el estreñimiento no es una reacción rara. Tampoco es alergia, aunque muchos lo cuenten así. Es el mismo efecto en otra dirección. No hay una morfina que alivie y otra que estriña. Es una sola llave, abriendo varias puertas de la misma casa.',
        'La segunda cerradura que te conviene conocer es kappa. También alivia algo de dolor, pero trae sedación y a veces malestar. Tiene otros usos. Existe un fármaco que enciende kappa para calmar la rasquiña de las personas en hemodiálisis [3].',
      ],
    },
    {
      titulo: 'Entrar no es lo mismo que girar',
      parrafos: [
        'Piensa en tres llaves. La primera entra y gira toda la vuelta. Es un agonista completo, como la morfina o el fentanilo. La segunda entra, se queda atascada y gira media vuelta. Es un agonista parcial, como la buprenorfina. La tercera entra y no gira. Solo ocupa el hueco. Es un antagonista, como la naloxona.',
        'Aquí se confunden tres palabras. Afinidad es qué tanto se agarra la llave. Eficacia es cuánto gira. Potencia es cuántas llaves hacen falta para abrir la puerta.',
        'El fentanilo se dosifica en microgramos porque es muy potente. Pero no alivia más que la morfina bien ajustada. Los dos giran la vuelta entera. Es como el ají chivato y el ají dulce: de uno echas una pizca y del otro un puñado, pero la olla se puede llenar igual. Con la morfina no hay un techo para el alivio [2]. El límite lo ponen los efectos adversos, sobre todo el sueño y la respiración.',
        'Hoy sabemos hasta cómo se sientan. En 2022 se fotografiaron, átomo por átomo, la morfina y el fentanilo dentro del receptor. No se apoyan igual en las paredes [5]. Con ese plano, varios grupos buscan una llave que alivie sin apagar la respiración.',
      ],
    },
    {
      titulo: 'El techo que protege a medias',
      parrafos: [
        'La buprenorfina parece una contradicción. Se agarra más fuerte que casi todos los demás y, sin embargo, enciende menos. En la clínica eso trae una ventaja. Su efecto sobre la respiración llega a un punto y deja de crecer.',
        'Un estudio lo puso a prueba con fentanilo, en 14 voluntarios sanos y 8 personas acostumbradas a los opioides. En estas últimas, el fentanilo sin nada más llegó a apagar la respiración por completo. Con buprenorfina puesta antes, la mayor caída fue de la mitad [9]. La media vuelta le ocupó el puesto a la vuelta entera.',
        'Pero ese techo es de vidrio. Se rompe cuando aparece un segundo sedante: una benzodiacepina, un hipnótico, el alcohol. Y su ficha también advierte del corazón, porque en dosis altas alarga el QT [7]. Así que un parche de buprenorfina no es un parche de juguete.',
      ],
    },
    {
      titulo: 'Cuando uno más uno da menos',
      parrafos: [
        'Ahora viene lo que Kelly necesitaba saber. La nalbufina enciende kappa y, en mu, hace lo contrario: ocupa y no enciende [8]. Sola, en alguien que nunca ha tomado opioides, alivia. El problema es ponerla encima de otro.',
        'Imagina los receptores mu de don Ovidio llenos de morfina desde hace tres semanas. Entra la nalbufina, empuja a la morfina y se sienta. De golpe, su cuerpo se queda sin el opioide al que se había acostumbrado. Vuelve el dolor. Y llega la abstinencia: sudor, escalofrío, corazón rápido, cólicos, angustia. No en días. En minutos.',
        'Las fichas lo dicen sin adornos. En quien recibe un agonista completo hay que evitar los mixtos, como la nalbufina, y los parciales, como la buprenorfina [2]. Pueden quitar alivio y desatar la abstinencia.',
        'Con la buprenorfina el orden cambia todo. Si ya está puesta, protege. Si llega después, desplaza. En hospitales de Filadelfia, la abstinencia precipitada apareció en una de cada nueve personas que la empezaron para tratar una dependencia. Con fentanilo confirmado en la orina, en una de cada seis [10]. Por eso se empieza cuando ya hay síntomas claros de abstinencia, y con un equipo que sabe hacerlo.',
      ],
    },
    {
      titulo: 'La respiración avisa bajito',
      parrafos: [
        'Volvamos al efecto que más miedo da. Una sobredosis rara vez hace ruido. La persona se pone cada vez más dormida, respira más lento, ronca raro. Las pupilas quedan como puntas de alfiler. Ojo con eso: cuando falta mucho oxígeno, se pueden abrir [2].',
        'Un estudio inglés siguió a casi 33 mil personas hospitalizadas que recibieron opioides por dolores distintos del cáncer. El riesgo de una depresión respiratoria subió con la dosis. También subió cuando el opioide iba con gabapentina o pregabalina [11]. No es un experimento, así que no prueba la causa. Pero te dice dónde mirar.',
        'Durante años se creyó que había una salida elegante. La idea era que un camino dentro de la célula daba el alivio y otro, el de la arrestina, daba el peligro. Bastaba una llave que usara solo el primero. Tres laboratorios repitieron el experimento en ratones sin ese segundo camino, y la morfina les frenó la respiración igual [12].',
        'Un grupo piensa que los fármacos nuevos se toleran mejor solo porque giran menos la llave [13]. Otro revisó los mismos datos y no está de acuerdo [14]. La discusión sigue abierta. Mientras tanto, no hay opioide que alivie bien y no pueda frenar la respiración.',
      ],
    },
    {
      titulo: 'De vuelta a la llamada',
      parrafos: [
        '«Kelly, no se la pongas todavía. Guárdala y dame dos minutos». Esa fue la respuesta. Primero la frase corta, después la explicación.',
        'El farmacéutico llamó al médico de turno. Le contó que don Ovidio llevaba tres semanas con morfina y que la nalbufina se la iba a quitar del receptor, como advierte la ficha [8]. No le dijo que se había equivocado. Le dijo qué iba a pasar en los siguientes diez minutos.',
        'Revisaron la hoja juntos. La dosis de la noche se había pasado una hora, por un cambio de turno. Había además una curación nueva. El médico ordenó una dosis de rescate de la misma morfina y pidió revisar la herida. Antes, Kelly contó las respiraciones y miró si don Ovidio estaba despierto. Las dos cosas estaban bien. Si don Ovidio hubiera estado muy dormido, la respuesta habría sido otra: nada de rescate, y alguien al lado de la cama.',
        'A la mañana siguiente, el farmacéutico puso un aviso en el sistema. Cada vez que se formule nalbufina a alguien con morfina, metadona, oxicodona o fentanilo, la pantalla pregunta. No reemplaza a nadie. Pero a las dos de la mañana, una pregunta a tiempo vale mucho.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Qué llave es cada uno',
      alt: 'Tabla de cinco opioides con lo que hacen en el receptor mu, otro mecanismo y lo que se vigila.',
      columnas: ['Fármaco', 'En el receptor mu', 'Además', 'Qué vigilas'],
      filas: [
        ['Morfina, fentanilo, oxicodona', 'Agonistas completos', 'Sin techo para el alivio', 'Sueño, respiración, estreñimiento'],
        ['Tapentadol [6]', 'Agonista', 'Frena la recaptación de noradrenalina', 'Mezclas con antidepresivos'],
        ['Buprenorfina [7]', 'Agonista parcial', 'Bloquea kappa', 'Darla encima de un agonista completo'],
        ['Nalbufina [8]', 'Antagonista', 'Agonista kappa', 'Darla a quien ya toma opioides'],
        ['Naloxona', 'Antagonista', 'Es el antídoto', 'Dura menos que muchos opioides'],
      ],
    },
    {
      tipo: 'esquema', despuesDe: 4,
      titulo: 'Diez minutos en los receptores de don Ovidio',
      alt: 'Cuatro pasos: morfina en los receptores, llega la nalbufina, la morfina sale, aparece la abstinencia.',
      origen: 'Tres semanas de morfina',
      nodos: [
        { icono: 'Lock', titulo: 'Receptores ocupados', efecto: 'Hay alivio', texto: 'El cuerpo ya se acostumbró a tener morfina ahí.', tono: 'bien' },
        { icono: 'Shuffle', titulo: 'Entra la nalbufina', efecto: 'Desplaza', texto: 'Se agarra a mu y no lo enciende.', tono: 'alerta' },
        { icono: 'XCircle', titulo: 'Se pierde la señal', efecto: 'Vuelve el dolor', texto: 'La morfina sigue en la sangre, pero ya no tiene puesto.', tono: 'alto' },
        { icono: 'AlertTriangle', titulo: 'Abstinencia', efecto: 'En minutos', texto: 'Sudor, temblor, cólicos, corazón rápido, angustia.', tono: 'alto' },
      ],
      resultado: 'Más opioide en la hoja, menos alivio en la cama.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Fentanilo en personas ya acostumbradas a opioides',
      alt: 'La respiración cayó hasta 100 % con placebo y hasta 49 % con buprenorfina.',
      eje: 'Mayor caída de la respiración, en porcentaje',
      barras: [
        { etiqueta: 'Con placebo', valor: 100, rotulo: 'hasta 100 %', tono: 'alto' },
        { etiqueta: 'Con buprenorfina antes', valor: 49, rotulo: 'hasta 49 %', tono: 'alerta' },
      ],
      nota: 'Fueron solo 8 personas, en un laboratorio y con vigilancia. No autoriza a mezclar buprenorfina con fentanilo en la vida real.',
      fuente: 'Moss 2022 [9].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'La pregunta antes de la ampolla',
      texto: 'Antes de entregar nalbufina o buprenorfina, pregunta: ¿ya recibe otro opioide, cuál y desde cuándo? Si la respuesta es sí, llama antes de despachar.',
    },
  ],

  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un residente dice que el fentanilo «calma cien veces más» que la morfina porque se usa en microgramos. ¿Qué le aclaras?',
      opciones: [
        { texto: 'Que tiene razón, porque a menor cantidad de fármaco, mayor es el alivio máximo.', correcta: false, retro: 'Confunde potencia con eficacia. Menos cantidad no es más alivio.' },
        { texto: 'Que es más potente, pero los dos son agonistas completos y alivian parecido.', correcta: true, retro: 'Hace falta menos cantidad para el mismo efecto. Ajustada la dosis, el alivio posible es similar.' },
        { texto: 'Que es al revés, porque el fentanilo es un agonista parcial y tiene un techo.', correcta: false, retro: 'El agonista parcial es la buprenorfina. El fentanilo gira la llave completa y puede apagar la respiración.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Una mujer usa parche de fentanilo hace dos meses. Le formulan parche de buprenorfina «para reforzar». ¿Qué puede pasar?',
      opciones: [
        { texto: 'Se suman los dos y mejora, porque ambos actúan en el mismo receptor.', correcta: false, retro: 'Justo por compartir receptor es que compiten. La buprenorfina gana el puesto y enciende menos.' },
        { texto: 'No pasa nada, porque los parches entran por la piel y no llegan a competir.', correcta: false, retro: 'La vía no cambia el receptor. Los dos llegan a la sangre y de ahí al cerebro.' },
        { texto: 'Puede perder alivio y entrar en abstinencia, porque la buprenorfina lo desplaza.', correcta: true, retro: 'Se llama al médico. Si quieren cambiar de opioide, eso se planea. No se ponen uno encima del otro.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 5, titulo: 'Un paciente que ronca y se apaga', texto: 'Practica cómo reconocer a quien ya respira mal de noche antes de que le sumen un sedante.', boton: 'Resolver el caso', ruta: '/casos-clinicos/apnea-del-sueno' },
    { titulo: 'Mira la gabapentina por dentro', texto: 'Revisa la ficha y lo que cambia cuando va junto con un opioide.', boton: 'Abrir el vademécum', ruta: '/vademecum/gabapentina' },
  ],

  ejemploResuelto: {
    titulo: 'La señora Gladys y la orden doble',
    enunciado: 'Gladys, de 66 años, sale de una cirugía de rodilla en Barrancabermeja. Usa desde hace un año un parche de buprenorfina por la espalda, y lo tiene puesto. El cirujano ordena morfina para la noche. En la casa toma además clonazepam. Los personajes son inventados.',
    pasos: [
      { titulo: 'Lee quién llegó primero', accion: 'La buprenorfina ya está en el receptor. La morfina llega después.', porque: 'En este orden no se espera una abstinencia. El riesgo es otro: que la morfina alivie menos de lo previsto.' },
      { titulo: 'Anticipa la trampa', accion: 'Avisas que, si no alivia, la tentación será subir la morfina varias veces.', porque: 'Al quitar el parche, la buprenorfina sale despacio: su nivel tarda entre 10 y 24 horas en bajar a la mitad [7]. Entonces toda esa morfina encuentra puesto libre.' },
      { titulo: 'Suma los sedantes', accion: 'Señalas el clonazepam que toma en la casa.', porque: 'El techo de la buprenorfina se pierde con una benzodiacepina, y ahora habría tres frenos.' },
      { titulo: 'Propón, no decidas', accion: 'Llamas a anestesia o a clínica del dolor. Propones un analgésico sin opioide de base si puede tomarlo y vigilar sueño y respiración.', porque: 'Cambiar el parche o la morfina es una decisión del equipo que la trata.' },
    ],
    conclusion: 'La orden no estaba prohibida. Estaba incompleta. Le faltaba saber lo que Gladys ya llevaba pegado en la espalda.',
  },

  practica: {
    titulo: 'Cuatro órdenes en la mesa', objetivo: 3,
    enunciado: 'Llegan cuatro órdenes. A: nalbufina para una mujer en trabajo de parto que nunca ha tomado opioides. B: nalbufina para la rasquiña de un hombre con metadona diaria. C: buprenorfina para alguien con oxicodona desde hace seis semanas. D: morfina de rescate para alguien que ya toma morfina de larga acción.',
    preguntas: ['Clasifica cada fármaco: completo, parcial o mixto.', '¿Cuáles órdenes detienes para llamar?', '¿Qué dices en cada llamada, en una frase?'],
    pistas: ['Pregúntate siempre qué hay ya en el receptor.', 'Un agonista completo sobre otro completo se suma; no compite para apagar.'],
    solucion: [
      '**Clasificación:** la nalbufina es mixta, la buprenorfina es parcial, y la morfina, la metadona y la oxicodona son completas.',
      '**A y D no se detienen por competencia.** En la A no hay otro opioide. En la D son dos agonistas completos; lo que se revisa es la dosis total.',
      '**B se detiene:** «Doctora, él toma metadona a diario; la nalbufina lo puede poner en abstinencia. ¿Buscamos otra cosa para la rasquiña?».',
      '**C se detiene:** «Lleva seis semanas con oxicodona. Si entra la buprenorfina encima, la saca del receptor. ¿La idea es rotar?».',
    ],
  },

  caso: {
    titulo: 'La siesta de don Anselmo', objetivo: [1, 5],
    contexto: 'Don Anselmo, de 73 años, toma oxicodona desde ayer por una fractura de costillas. También toma pregabalina por una neuropatía. La hija entra a tu farmacia en Sahagún por pañales y comenta: «Ese viejo está de un dormido. Ronca raro y me toca sacudirlo para que conteste». Lo dejó en la casa con un nieto de once años.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'La tranquilizo: los primeros días dan sueño y es mejor que descanse del dolor.', correcta: false, retro: 'Un sueño del que hay que sacudirlo no es descanso. Con ronquido raro, puede ser que esté respirando mal.' },
      { texto: 'Le digo que esta noche no le dé la pregabalina y que mañana me cuente cómo sigue.', correcta: false, retro: 'Mañana es tarde. La mezcla importa, pero lo urgente es que alguien vea cómo respira ahora.' },
      { texto: 'Hago que llame ya a la casa, lo despierten y cuenten respiraciones, y pido ambulancia.', correcta: true, retro: 'Dormido, roncando raro y con dos fármacos que frenan la respiración, a los 73 años. Se actúa en ese minuto.' },
      { texto: 'Le recomiendo café cargado y sentarlo en una silla hasta que se le pase el efecto.', correcta: false, retro: 'El café no saca al opioide del receptor. Solo gasta un tiempo que don Anselmo puede no tener.' },
    ],
  },

  errores: [
    { error: 'Creer que dos opioides juntos siempre alivian más.', correccion: 'Depende de la llave. Un mixto o un parcial encima de uno completo puede quitar el alivio.' },
    { error: 'Tratar la nalbufina como «una morfina suave».', correccion: 'En el receptor mu es un antagonista. Su ficha advierte que puede desatar una abstinencia en quien depende de opioides [8].' },
    { error: 'Usar la pupila como única prueba.', correccion: 'La pupila pequeña orienta, pero con falta de oxígeno se puede abrir. Mira si contesta y cómo respira.' },
    { error: 'Pensar que el parche no cuenta como opioide porque «es pomada».', correccion: 'Pregunta siempre por parches. Mucha gente no los nombra cuando le piden la lista de medicamentos.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué la morfina estriñe?', respuesta: 'Porque enciende receptores mu en el intestino y frena su movimiento. Es la misma cerradura que da el alivio.' },
    { objetivo: 2, pregunta: 'La buprenorfina se agarra mucho y enciende poco. ¿Qué palabra describe cada cosa?', respuesta: 'Se agarra mucho: alta afinidad. Enciende poco: eficacia parcial.' },
    { objetivo: 3, pregunta: '¿Qué tipo de opioide es la nalbufina?', respuesta: 'Mixto: enciende el receptor kappa y bloquea el mu.' },
    { objetivo: 4, pregunta: '¿Por qué importa el orden entre buprenorfina y otro opioide?', respuesta: 'Si ya está puesta, ocupa el lugar y limita al otro. Si llega después, lo desplaza y puede causar una abstinencia.' },
    { objetivo: 5, pregunta: 'Nombra dos cosas que suben el riesgo de que un opioide frene la respiración.', respuesta: 'Una dosis alta y la mezcla con sedantes: benzodiacepinas, alcohol, gabapentina o pregabalina.' },
  ],

  resumen: [
    'Una sola cerradura, mu, da el alivio, el estreñimiento y el freno de la respiración.',
    'Afinidad es agarrarse, eficacia es girar, potencia es cuánto hace falta.',
    '**Un mixto o un parcial encima de un agonista completo puede quitar el alivio y precipitar una abstinencia** [2].',
    'El techo respiratorio de la buprenorfina se pierde con otros sedantes.',
    'Sueño del que cuesta despertar y respiración lenta: se actúa ya, no mañana.',
  ],

  referencias: [
    PATHAK, FMORFINA, FDIFELI, KANTONEN, ZHUANG, FTAPEN, FBUPRE, FNALBU, MOSS, THAKRAR, MEDINA,
    KLIEWER, GILLIS, STAHL,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'receptores opioides', 'receptor mu', 'agonista parcial',
    'buprenorfina', 'nalbufina con morfina', 'abstinencia precipitada', 'depresión respiratoria por opioides', 'potencia y eficacia', 'agonismo sesgado',
  ],
};
