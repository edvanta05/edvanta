/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: GINA 2026 (resumen ejecutivo),
 *     Dal Negro 2017, Kale 2010, Leslie 2021, Schürmann 2023 y Warraich 2023.
 *   Solo el resumen: Novel START, Fullwood 2022, Holt 2005, Di Paolo 2015, Price
 *     2016, Parsons 2013 (guía ATS), Morales 2014, Cazzola 2013, Singhi 1996, Magee
 *     2018, Teelucksingh 2026 y Garne 2016. GOLD 2026, por la revisión de Cazzola.
 *
 * NO se pudieron abrir las fichas técnicas, la consulta del INVIMA ni LactMed.
 *
 * Dosis. La de una o dos inhalaciones de 100 µg a demanda es la del
 * vademécum del sitio. Se cita Novel START, donde el grupo de salbutamol usó dos
 * inhalaciones de 100 µg cuando tenía síntomas.
 *
 * Diferencia con otra página del sitio. La monografía de salbutamol dice que pesar
 * el envase no sirve para saber si está vacío. Di Paolo midió lo contrario en un
 * modelo suizo sin contador: 28,61 g lleno y 14,84 g tras 200 inhalaciones. La
 * clase explica que el peso solo vale si se conoce el de esa marca.
 *
 * Fullwood: el resumen dice 125 personas y 73,5 %, pero 125 de 157 serían 79,6 %.
 * La clase dice «casi tres de cada cuatro» y no da el número de personas.
 *
 * Price es un estudio de datos de seguros, pagado por un fabricante de inhaladores
 * con contador. Se cuenta como relación, no como prueba.
 *
 * Garne no pudo separar el efecto del medicamento del de la gravedad del asma.
 *
 * Cálculos propios: 28,61 − 14,84 = 13,77 g entre 200 = 0,069 g por inhalación.
 * (17 − 14,84) ÷ 0,069 = 31. Ocho al día por cinco días = 40. Tres partidos por
 * dos = 6 a la semana; 200 ÷ 6 = 33 semanas; 200 ÷ 10 = 20 a la semana.
 */
import { CAZZOLA13, DALNEGRO, DIPAOLO, FULLWOOD, GARNE, GINA, GOLD, HOLT, KALE, LESLIE, MAGEE, MORALES, NOVEL, PARSONS, PRICE, SCHURMANN, SINGHI, TEELUCKSINGH, WARRAICH } from './fuentes.mjs';

export default {
  titulo: 'Ficha: Salbutamol (sulfato), inhalado',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia del Asma y la EPOC. Abrimos las fichas con el inhalador más conocido del mostrador. Ya sabes cuándo se queda corto. Hoy te ocupas del aparato: cuánto le queda, cómo se dispara y con qué medicamento choca.' },
  objetivo: 'El objetivo de esta clase es que al entregar salbutamol inhalado sepas comprobar si el envase todavía tiene medicamento, enseñes a usarlo una inhalación a la vez y detectes lo que le quita efecto o exige consultar.',
  gancho: {
    titulo: 'El tarrito en el vaso',
    texto: 'La señora Ospino fríe carimañolas en una esquina de Ciénaga desde las cuatro de la mañana. Tiene cuarenta y ocho años y asma desde niña. Hoy llega a tu mostrador con un vaso de agua en la mano. Adentro flota, de medio lado, el tarrito metálico de su salbutamol. «Me enseñaron que si se hunde está lleno, y si flota está vacío», dice. «Este no se decide». Lo saca, lo seca en el delantal y lo sacude junto a tu oído. Suena. «¿Oye? Todavía tiene». Anoche lo usó tres veces y no le hizo nada.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicamentos.webp', ancho: 1920, alto: 815,
      alt: 'Un profesional de bata blanca lee la caja de un medicamento frente a una estantería.',
      pie: 'En la caja está el dato que hace falta para la cuenta: cuántas inhalaciones trae. Márcala con la fecha del día en que se empieza.',
    },
    {
      tipo: 'revista', despuesDe: 3,
      src: '/img/clases/quemadura-por-inhalador-pegado-a-la-piel.webp', ancho: 510, alto: 343,
      credito: { fuente: 'Kale A, Shackley F. Case Rep Med. 2010;2010:201809, figura 1', url: 'https://doi.org/10.1155/2010/201809', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dorso de la mano de un niño con una marca roja de forma rectangular, junto a una regla.',
      pie: 'Mano de un niño de nueve años. Días antes, su hermano le había disparado un salbutamol con la boquilla pegada a la piel, jugando. La marca mide lo mismo que la boquilla. Los autores no saben si fue el frío, el gas o el golpe del aerosol [11]. Con el uso normal esto no pasa.',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/electrocardiograma-antes-y-despues-de-salbutamol.webp', ancho: 537, alto: 684,
      credito: { fuente: 'Leslie E, Medenbach A, Pittman E. Clin Pract Cases Emerg Med. 2020;5(1):89–92, imagen', url: 'https://doi.org/10.5811/cpcem.2020.10.48716', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Tres electrocardiogramas de la misma mujer. En el segundo hay un recuadro ampliado que marca un intervalo QT largo.',
      pie: 'Mujer de cuarenta y cuatro años con asma. A es antes del salbutamol nebulizado. En B, después, el corazón tarda mucho más en recargarse. C es una hora más tarde, ya tratada. No fue solo el inhalado. Tenía una enfermedad del ritmo de nacimiento, sin diagnosticar, y el potasio bajo por un diurético que acababa de empezar [18]. Es un caso raro, no lo que le pasa a la mayoría.',
    },
  ],
  activacion: [
    { pregunta: '¿Cómo sabes en tu casa si a la pipeta de gas le queda poco?', respuesta: 'Moverla engaña. Lo que sirve es el peso, o anotar el día en que la cambiaste y saber cuánto te dura.' },
    { pregunta: 'Alguien dispara su inhalador al aire y sale una nube. ¿Eso prueba que tiene medicamento?', respuesta: 'No. Prueba que tiene gas. El gas puede seguir saliendo cuando el medicamento ya no alcanza.' },
  ],
  objetivos: [
    'Calcular cuánto le queda a un envase de salbutamol sin agitarlo ni ponerlo en agua.',
    'Enseñar la dosis a demanda, de a una inhalación y agitando antes de cada una.',
    'Detectar un betabloqueador que puede cerrar el bronquio y frenar el rescate.',
    'Distinguir los efectos esperables de las señales que piden urgencias.',
  ],
  conceptos: [
    { icono: 'Zap', termino: 'A demanda', definicion: 'Se usa cuando hay síntomas, y no a horas fijas.' },
    { icono: 'Wind', termino: 'Propelente', definicion: 'El gas que empuja el medicamento hacia afuera. Sigue haciendo nube cuando la dosis ya no es confiable.' },
    { icono: 'Calculator', termino: 'Contador de dosis', definicion: 'El número que baja con cada disparo. Muchos envases de salbutamol no lo traen.' },
    { icono: 'AlertTriangle', termino: 'Broncoespasmo paradójico', definicion: 'El pecho se cierra justo después de inhalar algo que debía abrirlo. Es raro y obliga a suspender y consultar.' },
  ],
  mapa: {
    centro: 'Salbutamol inhalado en el mostrador',
    ramas: [
      { titulo: 'Cuánto queda', icono: 'Calculator', nodos: ['Fecha en la caja', 'Contar inhalaciones', 'Peso, si conoces la marca'] },
      { titulo: 'Cómo se usa', icono: 'Wind', nodos: ['Cuando hay síntomas', 'De a una inhalación', 'Agitar antes de cada una'] },
      { titulo: 'Se cruza con', icono: 'Shuffle', nodos: ['Propranolol', 'Otros betabloqueadores', 'Lo que baja el potasio'] },
      { titulo: 'Puede sentirse', icono: 'Activity', nodos: ['Temblor en las manos', 'Palpitaciones', 'Pasa en poco rato'] },
      { titulo: 'Urgencias si', icono: 'AlertTriangle', nodos: ['No alivia o dura poco', 'No puede hablar de corrido', 'Cierra el pecho al usarlo'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que suena no es medicina',
      parrafos: [
        'Lo primero es la señora, no el tarrito. ¿Le falta el aire ahora? No. Habla de corrido y se ríe de su propio experimento. Entonces hay tiempo para la pregunta que trajo.',
        'Ese método del vaso anda de boca en boca hace años. No sirve. Y sacudirlo tampoco. Cuando se pidió a varias personas que calcularan agitando, creyeron que quedaban **unas cuarenta inhalaciones más** de las que había [1]. Lo que suena adentro no es una medida. Es un líquido con gas que se mueve.',
        'Tampoco es falta de cuidado de ella. En hospitales de Inglaterra mostraron un salbutamol vacío a niños con asma y a sus familias. Casi tres de cada cuatro dijeron que estaba lleno o a medias [2]. Se equivocan porque el aparato los engaña. Sigue haciendo ruido y sigue botando nube.',
        'Esa nube es el **propelente**, el gas que empuja el medicamento. Un envase que trae doscientas inhalaciones puede seguir soplando bastante después de la doscientos. En un estudio hubo quien lo usó hasta la doscientos ochenta y nueve [1]. Fueron casi noventa disparos sin garantía de que llevaran algo. Quizá los de anoche fueron de esos.',
      ],
    },
    {
      titulo: 'La cuenta de la pipeta',
      parrafos: [
        '«Señora Ospino, ¿usted cómo sabe que se le va a acabar el gas?». No duda. «La peso con los brazos. Y tengo apuntado el día en el calendario, porque a mí me dura dieciocho días». Ahí está todo. Con el salbutamol se hace lo mismo.',
        'La forma más segura es **mirar el contador**, si el envase lo tiene. En Estados Unidos, quienes usaban salbutamol con contador fueron menos a urgencias por problemas respiratorios que quienes lo usaban sin él [3]. El estudio lo apoyó un fabricante de esos inhaladores, y pudo haber otras diferencias. Pero la idea es sensata. Nadie quiere descubrir en plena crisis que está vacío.',
        'Si no hay contador, se cuenta. La mayoría trae doscientas inhalaciones [4]. Se escribe en la caja la fecha en que se empezó y se hace una raya por cada uso. Con dos inhalaciones, cien rayas y se cambia. Parece mucho trabajo. Quien lo usa solo de vez en cuando hace dos o tres rayas en un mes.',
        '¿Y pesarlo? En un hospital suizo pesaron el tarrito en una balanza de cocina. Lleno marcaba casi veintinueve gramos. Después de doscientas inhalaciones, **menos de quince** [5]. Funcionó, pero con ese modelo. Otra marca puede pesar distinto. Por eso el peso solo sirve si alguien pesó antes uno igual, nuevo.',
      ],
    },
    {
      titulo: 'De a una',
      parrafos: [
        'Le pides que te muestre cómo lo usa. Lo agita una vez, se lo mete en la boca y dispara tres seguidas. «Es que una sola no me hace nada».',
        'La dosis habitual cuando hay síntomas es de una o dos inhalaciones de cien microgramos. En un ensayo grande con adultos, dos fue lo que se indicó cada vez que hiciera falta [6]. Pero no se disparan juntas. **Se agita, se bota el aire, se dispara una y se aspira lento.** Se aguanta la respiración. Y se vuelve a agitar para la segunda [7].',
        'Ese detalle de agitar pesa más de lo que parece. El medicamento va suelto en el líquido y se separa rápido. Con algunos inhaladores, esperar medio minuto entre agitar y disparar cambia la dosis hasta en tres o cuatro veces [7]. Con una sola sacudida para tres disparos, nadie sabe qué recibió. Se agita y se dispara enseguida, cada vez.',
        'También le cuentas por qué insistes en el espaciador, el tubo que va entre el aparato y la boca. El disparo sale muy rápido. En una prueba de laboratorio, a cinco centímetros de la boquilla iba a más de sesenta metros por segundo [8]. A esa velocidad mucho se estrella en la garganta. El espaciador lo frena y le da tiempo de aspirar.',
        'Y antes de guardarlo, la tapa. A un hombre se le perdió la de su salbutamol y lo llevaba suelto en el bolsillo. Un gancho plástico para cables se metió en la boquilla. Con el siguiente disparo lo aspiró hasta el bronquio [9]. Así que se tapa siempre y se mira adentro antes de usarlo.',
        'Hay un uso más, y es con horario. Antes de hacer ejercicio, a quien se le cierra el pecho corriendo, la guía estadounidense lo recomienda [10]. Eso sí, si lo necesita antes de casi todo, falta tratamiento de fondo.',
      ],
    },
    {
      titulo: 'La otra caja del delantal',
      parrafos: [
        'Tres inhalaciones, y nada. Puede ser que el envase esté vacío. Pero no te quedas con la primera explicación. «¿Le mandaron algo nuevo?». Saca del delantal una tira de propranolol. Se la dieron hace dos semanas para el temblor de las manos, «porque se me caía la masa».',
        'El **propranolol** es un betabloqueador. Tapa los mismos receptores que el salbutamol necesita. En el corazón y en el temblor eso ayuda. En el bronquio estorba dos veces: puede cerrarlo y, además, deja al rescate empujando una puerta trancada.',
        'Se ha medido con cuidado. Al dar a personas con asma una dosis de un betabloqueador como ese, **a una de cada nueve se le cayó la función del pulmón** en una quinta parte o más. Y la respuesta al inhalador de rescate bajó un veinte por ciento [12]. Los que actúan sobre todo en el corazón, como el bisoprolol, molestan menos. No quedan en cero.',
        'Fíjate en la ironía. El temblor pudo venir del mismo salbutamol, que hace temblar las manos [13]. Más rescate, más temblor. Para el temblor, propranolol. Con propranolol, menos aire y más rescate. Nadie miró las dos cajas juntas hasta hoy.',
        'No le dices que lo bote. Un betabloqueador no se deja de golpe por cuenta propia. Le pides que no tome la siguiente hasta que hables con quien lo formuló, y lo llamas mientras ella espera.',
      ],
    },
    {
      titulo: 'Lo normal y lo que no',
      parrafos: [
        '¿Qué puede sentir con una dosis corriente? Temblor en las manos, el corazón más rápido, algo de inquietud [13]. Pasa solo en un rato. Si es la primera vez que lo usa, adviértele. Hay gente que lo abandona porque creyó que era un infarto.',
        'Con dosis altas y repetidas baja el potasio, un mineral que el corazón necesita para latir parejo. En niños tratados en urgencias con salbutamol nebulizado, **más de uno de cada tres terminó con el potasio bajo** [14]. Con dos inhalaciones en la casa eso no preocupa. Preocupa más en alguien que lleva toda la noche con el nebulizador y además toma un diurético como la furosemida.',
        'Y está lo raro. Un joven de veinticinco años se ahogaba justo después de cada inhalación, durante cuatro semanas. Lo comprobaron soplando: con salbutamol, sus bronquios se cerraban. Con otro tipo de broncodilatador, el ipratropio, mejoró [15]. Se llama **broncoespasmo paradójico**. Si alguien te dice «me lo pongo y me ahogo más», no se lo repitas. Se suspende y se consulta ese día.',
        'En el embarazo la duda es otra: el miedo. Una revisión reciente concluye que la mayoría de los tratamientos habituales del asma son seguros en el embarazo y la lactancia, y que el peligro es el asma mal controlada [16]. Un estudio grande encontró algunas malformaciones un poco más frecuentes con medicamentos para el asma, pero no pudo separar cuánto era del medicamento y cuánto de la enfermedad [17]. Traducido: nadie embarazada se queda sin su rescate.',
      ],
    },
    {
      titulo: 'Pesada y con fecha',
      parrafos: [
        'La doctora contesta al segundo intento. No sabía del asma. Suspende el propranolol, que la señora Ospino llevaba en dosis baja, y la cita mañana para mirar ese temblor. También quiere revisar el inhalador de fondo, porque anoche fueron tres disparos y antier dos.',
        'Le entregas un salbutamol nuevo. En la caja escribe la fecha con el marcador que usa para los pedidos. Tú le agregas la regla que GINA, la estrategia mundial del asma, pide que toda persona tenga por escrito: qué hacer si empeora [7]. Si dos inhalaciones no la alivian, si el alivio dura menos de lo de siempre o si no puede terminar una frase, no espera al amanecer. Se va a urgencias con el inhalador en la mano.',
        'El tarrito viejo se queda contigo, en el recipiente para medicamentos vencidos. No va al fogón ni se quema con la basura: tiene gas a presión.',
        'Vuelve el sábado con una bolsa de carimañolas todavía tibias. Ya no toma propranolol y la mano le tiembla menos, porque también usó menos salbutamol. En la caja hay cuatro rayas. «Mire que la pipeta me la cambiaron hoy», dice. «Y ahora las dos tienen fecha». Coge el vaso de agua que dejó la otra vez en el mostrador, se lo toma de un sorbo y se va.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Cuatro formas de saber cuánto queda',
      alt: 'Compara contador, cuenta con fecha, peso, y agua o agitar. Las dos últimas no sirven.',
      columnas: ['Método', '¿Sirve?', 'Lo que hay que saber'],
      filas: [
        ['Contador del envase', 'Sí', 'En cero se cambia, aunque siga soplando'],
        ['Fecha y rayas en la caja', 'Sí', 'Hay que sumar también los disparos de prueba'],
        ['Peso del tarrito', 'A veces', 'Solo con el peso conocido de esa marca [5]'],
        ['Agua o agitarlo', 'No', 'Hace creer que queda más [1]'],
      ],
      nota: 'El peso es del tarrito metálico, sin la carcasa de plástico. No se moja: el agua puede tapar la válvula.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Lo que hace un betabloqueador en el asma',
      alt: 'Con un betabloqueador no selectivo la función del pulmón bajó 10,2 % y la respuesta al rescate 20 %. Con uno selectivo, 6,9 % y 10,2 %.',
      eje: 'Porcentaje de caída, en promedio, tras la primera dosis',
      barras: [
        { etiqueta: 'Pulmón, con uno como el propranolol', valor: 10.2, min: 5.6, max: 14.7, rotulo: '10,2 %', tono: 'alerta' },
        { etiqueta: 'Rescate, con uno como el propranolol', valor: 20, min: 10.7, max: 29.4, rotulo: '20 %', tono: 'alto' },
        { etiqueta: 'Pulmón, con uno selectivo', valor: 6.9, min: 5.2, max: 8.5, rotulo: '6,9 %', tono: 'normal' },
        { etiqueta: 'Rescate, con uno selectivo', valor: 10.2, min: 6.4, max: 14, rotulo: '10,2 %', tono: 'alerta' },
      ],
      nota: 'Las líneas muestran el rango en que puede estar el valor real. Son estudios de una dosis, no de meses de uso.',
      fuente: 'Morales y colaboradores, referencia 12.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Se lo puso y no mejoró',
      alt: 'Primero se descartan señales graves; luego se revisa el envase, la técnica y los otros medicamentos.',
      preguntas: [
        {
          pregunta: '¿Le cuesta hablar, está morado o adormilado, o empeora rápido?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Urgencias ya. Mientras llega la ayuda, rescate con espaciador', tono: 'alto' },
            { cuando: 'No', hacer: 'Revisar el envase', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿El pecho se le cierra justo al inhalar?',
          respuestas: [
            { cuando: 'Sí', hacer: 'No repetir. Consulta hoy', tono: 'alto' },
            { cuando: 'No', hacer: 'Mirar fecha, contador y técnica', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Qué encontraste?',
          respuestas: [
            { cuando: 'Envase vacío', hacer: 'Uno nuevo y la fecha en la caja', tono: 'bien' },
            { cuando: 'Mala técnica', hacer: 'Practicar ahí mismo, de a una', tono: 'bien' },
            { cuando: 'Betabloqueador', hacer: 'Llamar a quien lo formuló', tono: 'alerta' },
            { cuando: 'Nada de eso', hacer: 'El asma se está saliendo de control: cita pronto', tono: 'alerta' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'alerta',
      titulo: 'Si sopla, todavía puede estar vacío',
      texto: 'La nube es gas. Cuenta las inhalaciones, no el ruido.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Salbutamol inhalado de un vistazo',
      alt: 'Resumen de para qué sirve, dosis, técnica, ejercicio, cruces, efectos, embarazo y cuándo consultar.',
      columnas: ['Qué necesitas saber', 'Respuesta corta'],
      filas: [
        ['Para qué', 'Aliviar el ahogo. No trata la inflamación'],
        ['Dosis a demanda', 'Una o dos inhalaciones de 100 µg, según la fórmula [6]'],
        ['Antes de disparar', 'Agitar cada vez. Mejor con espaciador [7]'],
        ['Ejercicio', 'Antes de empezar, si se lo indicaron [10]'],
        ['En la EPOC', 'Si lo pide más de dos o tres veces por semana, revisar [19]'],
        ['No juntar sin llamar', 'Propranolol y otros betabloqueadores'],
        ['Vigilar', 'Potasio, con dosis altas y diuréticos'],
        ['Embarazo y lactancia', 'Se mantiene. Lo peligroso es la crisis [16]'],
        ['Consultar pronto', 'Tres envases o más en un año [7]'],
        ['Guardar', 'Lejos del fogón y del sol. No perforar ni quemar'],
      ],
      nota: 'En una crisis la dosis es otra y la define el plan de acción o el equipo de urgencias. Las presentaciones vigentes se confirman en la consulta del INVIMA.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un vigilante trae un salbutamol sin contador, de doscientas inhalaciones. Lo empezó hace veinticinco semanas y cada semana usa ocho. Sale nube y suena. ¿Qué le dices?',
      opciones: [
        { texto: 'Que le queda la mitad, porque todavía suena al agitarlo.', correcta: false, retro: 'El sonido engaña. Haz la cuenta: ocho por veinticinco.' },
        { texto: 'Que ya completó las doscientas y necesita uno nuevo hoy.', correcta: true, retro: 'Correcto. Ocho por veinticinco son doscientas. Lo que sale ahora es sobre todo gas. Y ocho por semana ya pide revisar el tratamiento.' },
        { texto: 'Que lo siga usando hasta que deje de salir la nube.', correcta: false, retro: 'La nube puede durar decenas de disparos más, sin medicamento confiable.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'A un hombre con asma le acaban de formular propranolol para prevenir la migraña. Todavía no lo ha empezado. Usa salbutamol una vez al mes. ¿Qué haces?',
      opciones: [
        { texto: 'Llamas a quien formula antes de entregarlo y le cuentas del asma.', correcta: true, retro: 'Eso es. Hay otras opciones para prevenir la migraña, y esa decisión es del médico. Como no lo ha empezado, no hay nada que quitar de golpe.' },
        { texto: 'Lo entregas, porque casi nunca necesita el salbutamol.', correcta: false, retro: 'Un asma tranquila también puede cerrarse con una dosis. Y ese día el rescate le serviría menos.' },
        { texto: 'Lo entregas y le dices que duplique el salbutamol si se ahoga.', correcta: false, retro: 'Eso no resuelve el cruce. El receptor sigue tapado.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Compara con la monografía', texto: 'Busca en la monografía del salbutamol las advertencias y las interacciones. Fíjate en cuáles hablan del potasio.', boton: 'Ver salbutamol', ruta: '/vademecum/salbutamol' },
    { titulo: 'Ponlo a prueba', texto: 'Resuelve casos de personas con asma en los que el rescate dice más de lo que parece.', boton: 'Resolver casos', ruta: '/casos-clinicos/asma' },
  ],
  ejemploResuelto: {
    titulo: 'Solo para el fútbol',
    enunciado: 'Bermúdez tiene treinta y tres años, maneja un bus escolar en Duitama y juega fútbol tres veces por semana. Le indicaron dos inhalaciones de salbutamol antes de cada partido. «Lo uso solo para eso», dice. Empezó un envase de doscientas hace diez semanas y ya se acabó.',
    pasos: [
      { titulo: 'Calcula lo esperado', accion: 'Tres partidos por dos inhalaciones son seis a la semana.', porque: 'Con ese uso, doscientas alcanzan para más de treinta semanas.' },
      { titulo: 'Calcula lo real', accion: 'Doscientas entre diez semanas son veinte a la semana.', porque: 'Hay catorce inhalaciones semanales que no están en su relato.' },
      { titulo: 'Pregunta sin acusar', accion: '«¿Lo usa alguien más? ¿Lo dispara al aire para probarlo? ¿Y en las noches?».', porque: 'Puede prestarlo, gastarlo en pruebas o estar usándolo por síntomas.' },
      { titulo: 'Oye la respuesta', accion: 'Se despierta con tos dos noches por semana y se pone dos cada vez que sube al bus.', porque: 'Eso ya no es ejercicio. Es un asma sin controlar.' },
      { titulo: 'Conecta con quien formula', accion: 'Mandas la cuenta escrita: veinte por semana, dos despertares, sin inhalador de fondo.', porque: 'Si los síntomas siguen a pesar del salbutamol, la guía pide un tratamiento diario [10].' },
    ],
    conclusion: 'Sale con un envase nuevo, para no quedar desprotegido, y con cita el jueves. En la caja escribió la fecha y, debajo, «6 por semana». Si pasa de ahí, ya sabe que algo cambió.',
  },
  practica: {
    titulo: 'Cinco días en el páramo',
    objetivo: [1, 2, 4],
    enunciado: 'Lozano guía caminatas en el Cocuy. Mañana sale por cinco días y el puesto de salud más cercano queda a siete horas. Trae un salbutamol sin contador. Tú conoces el modelo: lleno pesa 28,6 gramos y con las doscientas usadas pesa 14,8. El suyo marca 17. En un mal día ha llegado a necesitar ocho inhalaciones. Usa además budesonida todos los días.',
    preguntas: ['¿Cuántas inhalaciones le quedan, más o menos?', '¿Le alcanzan para el viaje?', '¿Qué le dices antes de que salga?'],
    pistas: ['Primero averigua cuánto pesa una inhalación: divide la diferencia de peso entre doscientas.', 'Calcula el peor caso: cinco días malos seguidos.', 'Piensa en las siete horas de distancia, no solo en el inhalador.'],
    solucion: [
      'La diferencia es de casi catorce gramos. Entre doscientas, cada inhalación pesa unos siete centésimos de gramo. Le sobran un poco más de dos gramos, unas treinta inhalaciones.',
      'En el peor caso necesitaría cuarenta. No le alcanzan. Y esa cuenta es aproximada, así que no se viaja al límite.',
      'Lleva uno nuevo y deja el viejo en la casa. Lleva espaciador y su budesonida, que no se interrumpe por el viaje.',
      'Lo más útil es acordar cuándo devolverse. Si necesita el rescate varias veces en un día o se despierta ahogado, no sigue subiendo: baja mientras todavía puede caminar.',
    ],
  },
  caso: {
    titulo: 'Los inhaladores en el cajón',
    objetivo: [2, 4],
    contexto: 'Fandiño tiene veintiséis años y catorce semanas de embarazo. Es bordadora en Cartago. Tiene asma. Cuando supo del embarazo guardó en un cajón la budesonida y el salbutamol, «para no hacerle daño al bebé». Lleva cinco noches despertándose con el pecho apretado. Hoy le silba un poco, pero habla bien y no tiene los labios morados. Pregunta si le vendes un jarabe de hierbas.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le recomiendas aguantar sin inhaladores hasta el próximo control prenatal, por seguridad.', correcta: false, retro: 'Lleva cinco noches mal. Una crisis le quita oxígeno a ella y al bebé. Esperar es el riesgo.' },
      { texto: 'Usa ahora su salbutamol y llamas a su médico para que la vea hoy y retome la budesonida.', correcta: true, retro: 'Correcto. El asma descontrolada es más peligrosa que el inhalador. La mayoría de los tratamientos habituales del asma son seguros en el embarazo [16]. La valoran hoy, y se va con señales claras de urgencia.' },
      { texto: 'Le dices que use solo el salbutamol, tres veces al día, y que deje la budesonida.', correcta: false, retro: 'Al revés de lo que necesita. A horas fijas y sin corticoide, tapa los síntomas y deja la inflamación.' },
      { texto: 'Le vendes el jarabe de hierbas, que al ser natural no le hace nada.', correcta: false, retro: 'Natural no quiere decir seguro en el embarazo, y no abre un bronquio.' },
    ],
  },
  errores: [
    { error: 'Poner el envase en agua para ver si flota.', correccion: 'No mide nada y puede dañar la válvula. Se cuentan las inhalaciones desde la fecha de inicio.' },
    { error: 'Agitar una sola vez y disparar dos o tres seguidas.', correccion: 'Se agita antes de cada una y se inhalan por separado. Si no, la dosis cambia mucho.' },
    { error: 'Entregar propranolol a alguien con asma porque «es para el temblor».', correccion: 'Puede cerrar el bronquio y frenar el rescate. Se llama antes.' },
    { error: 'Repetir la dosis cuando el ahogo empieza justo después de inhalar.', correccion: 'Puede ser un broncoespasmo paradójico. Se suspende y se consulta ese día.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué no sirve agitar el envase para saber si está lleno?', respuesta: 'Porque el gas y el líquido que quedan siguen sonando. Las personas calculan de más.' },
    { objetivo: 1, pregunta: 'Un envase de doscientas, a razón de cuatro inhalaciones por semana, ¿cuánto dura?', respuesta: 'Cincuenta semanas, casi un año. Si se acaba antes, alguien está usando más.' },
    { objetivo: 2, pregunta: '¿Cómo se toman dos inhalaciones?', respuesta: 'Se agita, se inhala una, se aguanta la respiración, se vuelve a agitar y se inhala la otra.' },
    { objetivo: 3, pregunta: '¿Qué le hace el propranolol a quien tiene asma?', respuesta: 'Puede cerrarle el bronquio y hace que el salbutamol sirva menos.' },
    { objetivo: 4, pregunta: 'Nombra tres señales de urgencia aunque ya se haya puesto el rescate.', respuesta: 'No puede decir una frase completa, el alivio no llega o dura muy poco, o tiene los labios morados o mucho sueño.' },
  ],
  resumen: [
    'Que sople o suene no quiere decir que tenga medicamento. Se cuenta desde la fecha de inicio.',
    'Una o dos inhalaciones cuando hay síntomas, de a una y agitando antes de cada una.',
    'El propranolol cierra el bronquio y le quita fuerza al rescate.',
    'Temblor y palpitaciones pasan. Si el pecho se cierra al inhalar, se suspende y se consulta.',
    'En el embarazo no se suspende el tratamiento del asma por cuenta propia.',
  ],
  referencias: [HOLT, FULLWOOD, PRICE, WARRAICH, DIPAOLO, NOVEL, GINA, DALNEGRO, SCHURMANN, PARSONS, KALE, MORALES, CAZZOLA13, SINGHI, MAGEE, TEELUCKSINGH, GARNE, LESLIE, GOLD],
  keywords: ['salbutamol inhalador', 'salbutamol dosis', 'salbutamol para qué sirve', 'cómo saber si el inhalador está vacío', 'salbutamol cuántas inhalaciones', 'salbutamol propranolol', 'salbutamol embarazo', 'salbutamol efectos secundarios', 'broncoespasmo paradójico', 'salbutamol ficha'],
};
