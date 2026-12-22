/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Duggan 2026, Craciun 2026, Maharaj
 *     2017 y los casos de las imágenes (Patel 2023, Okan 2025).
 *   Solo el resumen: COPERNICUS, Kido 2015, Morgan 1994, Grunden 1994 y Maideen
 *     2021.
 *
 * NO se pudieron abrir las fichas técnicas ni la consulta del INVIMA.
 *
 * El dato que falta. Ninguna de las fuentes abiertas da un número de días sin
 * carvedilol a partir del cual haya que volver a la dosis inicial. El vademécum del
 * sitio habla de más de una semana. La clase dice que lo decide quien formula y que
 * no se retoma la dosis alta por cuenta propia.
 *
 * Kido es retrospectivo: quienes suspendieron podían estar más enfermos. Se cuenta
 * como señal, no como prueba.
 *
 * Diferencias entre fuentes. Pulso para no subir la dosis: menos de 55 (Duggan). En
 * la clase de betabloqueadores se detiene por debajo de 50 o con mareo. Son dos
 * decisiones distintas: no subir, y revisar.
 *
 * Cálculos propios: 25 ÷ 3,125 = 8, tres duplicaciones: 3,125 → 6,25 → 12,5 → 25.
 * Con dos semanas en cada escalón, seis semanas como mínimo. Diez días × 2 = 20
 * tabletas.
 */
import { COPERNICUS, CRACIUN, DUGGAN, GRUNDEN, KIDO, MAHARAJ, MAIDEEN, MORGAN, OKAN, PATEL } from './fuentes.mjs';

export default {
  titulo: 'Ficha: Carvedilol',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Llegas a la última ficha. Su protagonista se sube despacio, se toma con comida y tiene una regla que casi nadie explica al entregarlo: qué hacer si estuviste varios días sin él.' },
  objetivo: 'El objetivo de esta clase es que al entregar carvedilol sepas en qué escalón va la persona, detectes una interrupción y evites que alguien vuelva de golpe a una dosis alta.',
  gancho: {
    titulo: 'El cambio más duro',
    texto: 'Aquilino arregla bicicletas en Zipaquirá. Tiene sesenta y tres años, las uñas negras de grasa y una fracción de eyección de 31 %. Hoy por fin le entregaron el carvedilol. Llevaba diez días esperándolo. «Y mire que no me pasó nada», dice. «Hasta más liviano me sentí». Destapa la caja ahí mismo. Son tabletas de 25 miligramos. Le tomó dos meses llegar a esa dosis, dos veces al día. «Entonces sigo donde iba, ¿cierto?». Ya tiene una en la palma de la mano y te está pidiendo un vaso de agua.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/curso-hipertension.webp', ancho: 1920, alto: 815,
      alt: 'Una profesional de bata blanca le toma la presión en el brazo a un hombre mayor sentado.',
      pie: 'Pulso y presión, antes de responder. Con el carvedilol, dos minutos de medición valen más que cualquier consejo de memoria.',
    },
    {
      tipo: 'revista', despuesDe: 4,
      src: '/img/clases/pulso-lento-con-carvedilol-y-verapamilo.webp', ancho: 750, alto: 398,
      credito: { fuente: 'Patel K, Singh V, Bissonette A. Cureus. 2023;15(6):e40176, figura 1', url: 'https://doi.org/10.7759/cureus.40176', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Electrocardiograma con pocos latidos, muy separados entre sí, y ondas altas y puntiagudas en varias derivaciones.',
      pie: 'Mujer de cincuenta y seis años que tomaba verapamilo. Cuatro días antes le habían subido el carvedilol de 12,5 a 25 mg. Llegó con el pulso entre 30 y 40, y potasio de 6,4. Los latidos salen muy separados. Necesitó un marcapasos temporal y se recuperó [5].',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/pulmones-encharcados-con-pulso-lento.webp', ancho: 750, alto: 727,
      credito: { fuente: 'Okan T, Arastu A, Zarghami M, et al. Cureus. 2025;17(8):e90898, figura 2', url: 'https://doi.org/10.7759/cureus.90898', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Radiografía de tórax con el corazón grande y las bases de los pulmones blancas, señaladas con flechas rojas.',
      pie: 'Mujer de setenta años con enfermedad renal avanzada. Tomaba una dosis baja de carvedilol, 6,25 mg dos veces al día. Tenía el pulso entre 24 y 28 y un potasio de 7,9. Las flechas señalan líquido alrededor de los pulmones. Con diálisis, el pulso volvió a 68 [10]. El freno pesa más cuando el potasio está alto.',
    },
  ],
  activacion: [
    { pregunta: '¿Por qué el carvedilol no se empieza en la dosis que uno quiere alcanzar?', respuesta: 'Porque el corazón enfermo se apoya en la adrenalina. Si se le quita de golpe, puede fallar. Se le va quitando de a poco, y así se acomoda.' },
    { pregunta: 'Alguien deja el carvedilol y se siente con más energía. ¿Eso prueba que le hacía daño?', respuesta: 'No. Puede sentir menos cansancio los primeros días, mientras el corazón vuelve a recibir toda la adrenalina. El riesgo no se siente.' },
  ],
  objetivos: [
    'Ubicar el escalón de dosis en que va la persona y cuándo le toca el siguiente.',
    'Decidir qué se hace cuando alguien estuvo varios días sin carvedilol.',
    'Enseñar a tomarlo con comida, a pararse despacio y a contarse el pulso.',
    'Detectar frenos repetidos, daño del hígado y glucosa baja escondida.',
  ],
  conceptos: [
    { icono: 'Layers', termino: 'Escalón', definicion: 'Cada dosis del ascenso. En el carvedilol son cuatro: 3,125, 6,25, 12,5 y 25 mg, siempre dos veces al día [1].' },
    { icono: 'Settings', termino: 'Doble bloqueo', definicion: 'Frena el corazón y además abre los vasos. Por lo segundo, puede bajar la presión al ponerse de pie.' },
    { icono: 'RefreshCw', termino: 'Reinicio', definicion: 'Volver a empezar desde una dosis baja después de una interrupción. Lo decide quien formula.' },
    { icono: 'Eye', termino: 'Señal escondida', definicion: 'En personas con insulina o sulfonilureas, puede tapar avisos de una glucosa baja [1].' },
  ],
  mapa: {
    centro: 'Carvedilol: subir, seguir y volver',
    ramas: [
      { titulo: 'Subir', icono: 'LineChart', nodos: ['3,125 mg al empezar', 'Se dobla cada 2 semanas', '25 mg, dos veces al día'] },
      { titulo: 'No subir si', icono: 'XCircle', nodos: ['Pulso menor de 55', 'Sistólica menor de 95', 'Hinchazón o ahogo'] },
      { titulo: 'Tomarlo', icono: 'Clock', nodos: ['Con comida', 'Mañana y noche', 'Pararse despacio'] },
      { titulo: 'Si faltó', icono: 'RefreshCw', nodos: ['Contar los días', 'Medir pulso y presión', 'Llamar antes de retomar'] },
      { titulo: 'Se cruza con', icono: 'Shuffle', nodos: ['Verapamilo y diltiazem', 'Digoxina', 'Paroxetina y fluoxetina'] },
    ],
  },
  secciones: [
    {
      titulo: 'El vaso de agua',
      parrafos: [
        'No le das el agua todavía. Le pides la muñeca. Noventa y seis latidos por minuto. En su carné, el mes pasado, tenía sesenta y dos. La presión está en 138. También más alta que siempre. «¿Y no se me nota?», pregunta. Se nota ahí.',
        'Le explicas lo que ocurrió esos diez días. El carvedilol le tapaba los oídos al corazón para que no oyera tanta adrenalina. Al faltar, volvió a oírla toda. Por eso se siente liviano. Y por eso la suspensión brusca **puede empeorar la insuficiencia cardíaca** [2].',
        'Hay un estudio pequeño que revisó historias de personas con carvedilol. Hubo arritmias del ventrículo en sesenta y seis de cada cien de las que lo suspendieron. En las que siguieron igual, fueron quince [3]. No es una prueba limpia, porque quizá se lo quitaron a quienes estaban peor. Pero no invita a esperar.',
        'Así que tienes dos riesgos, uno a cada lado. Seguir sin él es malo. Volver de un golpe a veinticinco también. Aquilino mira la tableta. «O sea que ni me la tomo ni la dejo».',
      ],
    },
    {
      titulo: 'Los cuatro piñones',
      parrafos: [
        'Él mismo encuentra la comparación. «Es como arrancar en subida con el cambio más duro. Uno se para en los pedales y revienta la cadena». Exacto. Por eso hay escalones.',
        'Se empieza con 3,125 miligramos dos veces al día. Se dobla **cada dos semanas**, si se tolera, hasta llegar a veinticinco [1]. Son tres subidas. Seis semanas en el mejor de los casos. Aquilino tardó ocho, y está bien.',
        'Antes de cada subida se miran tres cosas. Pulso de cincuenta y cinco o más, presión sistólica de noventa y cinco o más, y nada de hinchazón nueva [1]. Si una falla, se queda en el mismo escalón. Quedarse no es fracasar. Un pulso de cincuenta y dos en alguien que se siente bien no obliga a quitar nada, solo a no subir.',
        '¿Vale la pena tanto trabajo? En personas con enfermedad grave, el carvedilol bajó las muertes en treinta y cinco por ciento [4]. Es de los números más grandes de este curso.',
      ],
    },
    {
      titulo: 'La cuenta de los días',
      parrafos: [
        'La pregunta de Aquilino es buena: ¿cuántos días sin tomarlo borran el camino? Te gustaría darle una cifra. **Ninguna de las fuentes de esta clase la da.** Dicen que no se suspenda de golpe, que se empiece bajo y que se suba con la persona estable [1,2]. El número exacto queda a criterio de quien formula.',
        'Entonces trabajas con dos extremos claros. Si olvidó una sola toma, sigue con la próxima a su hora, sin doblar. Si pasaron varios días, no se retoma la dosis alta sin hablar con el médico. Diez días son varios.',
        '¿Por qué tanto cuidado? Porque el cuerpo ya se desacostumbró. A esa dosis, de primera, puede caer la presión, bajar mucho el pulso o llenarse de líquido. El carvedilol además abre los vasos, y ese efecto se siente más en las primeras tomas.',
        'También te preguntas por qué faltó. No fue olvido. La entidad no lo tenía y le decían «venga el jueves». Eso se previene. Con una semana de tabletas en la casa, la persona avisa. Con tres días, tú ya estás llamando a otra sede. Y quien formula debe enterarse antes de que se acaben, no después.',
      ],
    },
    {
      titulo: 'Dos frenos en la misma rueda',
      parrafos: [
        'Le pides la lista completa. Además de lo del corazón, Aquilino trae una caja que no conocías: verapamilo. Se lo dieron la semana pasada en una consulta de urgencias, «porque tenía el pulso acelerado». Claro que lo tenía. **Le faltaba el carvedilol.**',
        'Ahí hay dos problemas. El verapamilo y el diltiazem debilitan un corazón con la fracción de eyección reducida, y por eso se evitan [2]. Y junto con el carvedilol frenan dos veces. A una mujer de cincuenta y seis años que tomaba los dos le subieron el segundo. A los cuatro días tenía el pulso en treinta y tantos y necesitó un marcapasos temporal [5].',
        'La digoxina también frena, y el carvedilol puede subirla un poco en la sangre. En veintidós personas el aumento fue pequeño y no concluyente [6]. Se pueden usar juntos, con el pulso vigilado.',
        'Quedan unos que no parecen del corazón. La paroxetina, la fluoxetina y la duloxetina estorban la enzima que elimina el carvedilol, y **el efecto puede crecer** [7]. Si empieza uno, o si lo quitan, se vuelve a contar el pulso. Ni se prohíben ni se ignoran.',
      ],
    },
    {
      titulo: 'Con el desayuno y con la cena',
      parrafos: [
        'La tableta se toma con comida. La razón es bonita. El alimento **la hace entrar más despacio** [8]. Si entra de a poco, la presión no se cae de un tirón. El que la toma en ayunas y se levanta rápido es el que termina sentado en el piso.',
        'Le cuentas el resto de la instrucción. Primero sentarse en la cama, después pararse. Si hay mareo, acostarse y subir las piernas. Al principio puede sentir más cansancio, y suele pasar. Si el mareo no pasa, si se desmaya o si el pulso baja de cincuenta con síntomas, se consulta.',
        'Preguntas por el hígado. No es rutina. El carvedilol se elimina por ahí, y con cirrosis llega mucho más a la sangre [8]. Un hombre de cincuenta y seis años con cirrosis tomó dos dosis de doce y medio. Llegó con presión de 80 sobre 45, pulso de 51 y glucosa de 40 [9]. No tomó de más. **Era demasiado para su hígado.** Con daño grave no se usa.',
        'Ese caso enseña otra cosa. El carvedilol puede esconder los avisos de una glucosa baja, como las palpitaciones [1]. Quien usa insulina o glibenclamida debe medirse aunque «no sienta nada». Y si alguien tiene asma, no se entrega sin confirmar que lo sabe el especialista.',
      ],
    },
    {
      titulo: 'Arrancar en plano',
      parrafos: [
        'Llamas a la cardióloga. «Estuvo diez días sin carvedilol por falta de entrega. Venía en veinticinco cada doce horas. Hoy tiene pulso de 96, presión de 138 y no está hinchado. Le formularon verapamilo en urgencias y no se ha tomado la de hoy». Ella suspende el verapamilo. Sobre el carvedilol, decide empezar otra vez en 3,125 y revisarlo en dos semanas [1].',
        'Aquilino hace una mueca. «Dos meses otra vez». Sí. O quizá menos, porque ella ya sabe que lo tolera. Le consigues la presentación baja y guardas con él la caja de veinticinco, marcada: «Todavía no». La va a necesitar.',
        'En una hoja escribe los cuatro escalones con la fecha posible de cada uno. Al lado, un espacio para el pulso. A las dos semanas marca setenta y ocho, sin mareo, y sube a 6,25. A las cuatro, setenta.',
        'La entidad volvió a fallar en marzo. Esta vez le quedaban cinco días y llamó. Le conseguiste la caja en Cajicá antes de que se acabara la última tira.',
        'Pasó a contártelo en una bicicleta vieja, recién pintada. Tenía cuatro piñones atrás. «Me quedó suavecita», dijo. «El secreto es no saltarse ninguno».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'Los cuatro escalones',
      alt: '3,125 mg al empezar, 6,25 mg a las dos semanas, 12,5 mg a las cuatro y 25 mg a las seis, siempre dos veces al día.',
      hitos: [
        { cuando: 'Día 1', titulo: '3,125 mg, dos veces al día', texto: 'Sin hinchazón, con pulso y presión medidos.', tono: 'normal' },
        { cuando: 'Semana 2', titulo: '6,25 mg, dos veces al día', texto: 'Solo si tolera el anterior.', tono: 'normal' },
        { cuando: 'Semana 4', titulo: '12,5 mg, dos veces al día', texto: 'Se repite la revisión: pulso, presión, peso.', tono: 'normal' },
        { cuando: 'Semana 6 o después', titulo: '25 mg, dos veces al día', texto: 'La meta para la mayoría [1]. Llegar más tarde también es llegar.', tono: 'bien' },
      ],
      nota: 'Es el ritmo más rápido. Muchas personas necesitan más tiempo en un escalón, y algunas se quedan en él.',
    },
    {
      tipo: 'grafico', despuesDe: 1,
      titulo: 'Arritmias del ventrículo según lo que pasó con el carvedilol',
      alt: 'Hubo arritmias en 65,6 % de quienes lo suspendieron, 33,7 % de quienes redujeron la dosis y 15,3 % de quienes siguieron igual.',
      eje: 'Porcentaje de personas con arritmia ventricular',
      barras: [
        { etiqueta: 'Lo suspendieron', valor: 65.6, rotulo: '65,6 %', tono: 'alto' },
        { etiqueta: 'Bajaron la dosis', valor: 33.7, rotulo: '33,7 %', tono: 'alerta' },
        { etiqueta: 'Siguieron igual', valor: 15.3, rotulo: '15,3 %', tono: 'bien' },
      ],
      nota: 'Se revisaron historias clínicas, no se sorteó a nadie. Tal vez se suspendió más en quienes estaban peor. Muestra una relación, no la causa.',
      fuente: 'Kido y colaboradores, referencia 3.',
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: 'Volvió la caja: ¿qué sigue?',
      alt: 'Según cuántas tomas faltaron y cómo está la persona, se continúa, se llama al médico o se va a urgencias.',
      preguntas: [
        {
          pregunta: '¿Hay ahogo en reposo, desmayo, dolor en el pecho o palpitaciones fuertes?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Urgencias, con las cajas', tono: 'alto' },
            { cuando: 'No', hacer: 'Contar cuántas tomas faltaron', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Cuántas tomas faltaron?',
          respuestas: [
            { cuando: 'Una', hacer: 'Seguir con la próxima, a su hora y sin doblar', tono: 'bien' },
            { cuando: 'Varios días', hacer: 'No retomar todavía. Medir y llamar', tono: 'alerta', sigue: true },
            { cuando: 'Algo intermedio o no sabe', hacer: 'Llamar también, con lo que recuerde', tono: 'alerta', sigue: true },
          ],
        },
        {
          pregunta: '¿Qué le cuentas a quien formula?',
          respuestas: [
            { cuando: 'De la pausa', hacer: 'Días sin tomarlo, dosis que traía y por qué faltó', tono: 'normal' },
            { cuando: 'De hoy', hacer: 'Pulso, presión, peso y otros medicamentos que frenan', tono: 'normal' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'La caja nueva no sabe que hubo una pausa',
      texto: 'Viene con la dosis de antes. Pregunta siempre: «¿cuándo te tomaste la última?».',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Carvedilol en insuficiencia cardíaca',
      alt: 'Resumen de dosis, condiciones para subir, forma de tomarlo, hígado, asma, glucosa, cruces, pausas y embarazo.',
      columnas: ['Qué necesitas saber', 'Respuesta corta'],
      filas: [
        ['Inicio y meta', 'De 3,125 a 25 mg, dos veces al día [1]'],
        ['Si pesa más de 85 kilos', 'En algunas personas la meta es 50 mg, dos veces al día [2]'],
        ['No subir con', 'Pulso menor de 55, sistólica menor de 95 o congestión [1]'],
        ['Con comida', 'Sí. Entra más despacio y marea menos'],
        ['Hígado', 'Con cirrosis se acumula. Con daño grave no se usa [9]'],
        ['Asma', 'Lo decide el especialista'],
        ['Insulina o glibenclamida', 'Medirse la glucosa: los avisos se esconden'],
        ['Otros frenos', 'Verapamilo y diltiazem, no. Digoxina, con vigilancia'],
        ['Varios días sin tomarlo', 'Llamar antes de retomar'],
        ['Embarazo', 'Se revisa el tratamiento completo. Suele cambiarse por otro más selectivo [2]'],
      ],
      nota: 'Las presentaciones vigentes en Colombia se confirman en la consulta de registros del INVIMA. Conseguir la de dosis baja puede tardar: pregúntalo antes.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una mujer lleva dos semanas con carvedilol de 6,25 mg, dos veces al día. Hoy le toca subir. Pulso de 64, sistólica de 112. Desde el lunes aumentó dos kilos y tiene los tobillos marcados. ¿Qué haces?',
      opciones: [
        { texto: 'Le entregas la de 12,5, porque el pulso y la presión lo permiten.', correcta: false, retro: 'Falta la tercera condición. Con líquido de más no se sube el betabloqueador.' },
        { texto: 'Avisas al médico antes de subir, porque hay líquido de más.', correcta: true, retro: 'Correcto. Primero se resuelve la congestión [1]. Mientras tanto suele seguir con 6,25, sin suspenderlo.' },
        { texto: 'Le dices que suspenda el carvedilol hasta que se deshinche.', correcta: false, retro: 'Quitarlo de golpe puede empeorarla. No subir y suspender son cosas muy distintas.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un hombre olvidó la toma de anoche de su carvedilol de 12,5 mg. Son las siete de la mañana y va a desayunar. ¿Qué le dices?',
      opciones: [
        { texto: 'Que tome dos ahora, para recuperar la que faltó.', correcta: false, retro: 'Doblar puede bajarle de golpe la presión y el pulso.' },
        { texto: 'Que no tome nada hasta que hable con su cardiólogo.', correcta: false, retro: 'Por una sola toma no hace falta. Así una toma perdida se convierte en varios días.' },
        { texto: 'Que tome la de esta mañana, con el desayuno, y siga normal.', correcta: true, retro: 'Eso es. Una sola toma no obliga a volver a empezar. Pregunta por qué la olvidó y busca con él una señal para la noche.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Busca los frenos repetidos', texto: 'Abre la monografía del carvedilol y localiza el verapamilo, la digoxina y los antidepresivos. Fíjate en qué se vigila con cada uno.', boton: 'Ver carvedilol', ruta: '/vademecum/carvedilol' },
    { titulo: 'Cuando el ritmo también cuenta', texto: 'Resuelve casos de personas con el pulso irregular que toman varios medicamentos para frenarlo.', boton: 'Resolver casos', ruta: '/casos-clinicos/fibrilacion-auricular' },
  ],
  ejemploResuelto: {
    titulo: 'Un antidepresivo nuevo',
    enunciado: 'Una mujer de cincuenta y nueve años toma carvedilol de 25 mg, dos veces al día, desde hace un año. Su pulso siempre está entre 60 y 64. Hoy trae una fórmula de paroxetina. Pregunta si las puede tomar juntas. Vive sola y hace un mes murió su esposo.',
    pasos: [
      { titulo: 'Reconoce el cruce', accion: 'La paroxetina estorba la enzima que elimina el carvedilol.', porque: 'El carvedilol puede quedarse más tiempo y frenar más [7].' },
      { titulo: 'Mide antes', accion: 'Pulso de 62 y sistólica de 118, sin mareo.', porque: 'Sin un valor de partida, dentro de dos semanas no sabrás si cambió.' },
      { titulo: 'No le quites ninguno', accion: 'Ni niegas la paroxetina ni le bajas el carvedilol.', porque: 'Necesita los dos. El riesgo se puede vigilar.' },
      { titulo: 'Avisa a los dos médicos', accion: '«Toma carvedilol y empieza paroxetina. Pulso de hoy, 62. ¿Prefiere otra opción, o la vigilamos?».', porque: 'Existen antidepresivos que estorban menos. Esa decisión es de ellos.' },
      { titulo: 'Deja un plan simple', accion: 'Pulso cada mañana por dos semanas. Si baja de 50, o hay mareo o desmayo, consulta.', porque: 'El efecto crece en días, cuando ya nadie está mirando.' },
    ],
    conclusion: 'Deciden vigilar. A los diez días el pulso está en 57, sin síntomas. Se queda con la misma dosis. Y contigo queda una cita para tomarse un café.',
  },
  practica: {
    titulo: 'La mañana de las cuatro cajas',
    objetivo: [1, 2, 3, 4],
    enunciado: 'Cuatro personas recogen carvedilol. **Rosmira** va en 12,5 mg desde hace dos semanas, con pulso de 53 y sin molestias. Hoy le toca la de 25. **Lisandro** se la toma en ayunas y se marea a los veinte minutos. **Eduvina** volvió de un viaje en el que estuvo dos semanas sin tomarla; la caja dice 25 mg. **Clodomiro** tiene cirrosis y es su primera fórmula, de 12,5 mg dos veces al día.',
    preguntas: ['¿Quién puede salir hoy solo con un consejo?', '¿Qué haces con el escalón de Rosmira?', '¿Qué tienen en común Eduvina y Clodomiro?'],
    pistas: ['Uno tiene un problema de comida.', 'El pulso para subir es de 55 o más.', 'La dosis de la caja puede ser alta para la persona que está enfrente.'],
    solucion: [
      'Lisandro. Que la tome con el desayuno y con la cena, y que se pare despacio. Le mides la presión, y si el mareo sigue en una semana, consulta.',
      'Rosmira se queda en 12,5 mientras hablas con su médico. Con 53 y sin síntomas no se le quita, pero tampoco se sube.',
      'A los dos les darían una dosis para la que no están preparados. Eduvina porque el cuerpo se desacostumbró, Clodomiro porque su hígado no la elimina bien.',
      'Con Eduvina y con Clodomiro llamas antes de que tomen la primera. En los dos casos lo esperable es que el médico empiece más abajo, y en Clodomiro quizá escoja otra cosa.',
    ],
  },
  caso: {
    titulo: 'La señora que ya no suda frío',
    objetivo: [3, 4],
    contexto: 'Una mujer de sesenta y seis años usa insulina y carvedilol de 12,5 mg. Entró a comprar algodón. La notas pálida y contesta despacio, como buscando las palabras. Su hija dice que «está así desde el mediodía, de mal genio». No siente palpitaciones ni temblor. «Cuando se me baja el azúcar yo me doy cuenta», alcanza a decir. Se puso la insulina y casi no almorzó. Su pulso es de 58.',
    pregunta: '¿Qué haces primero?',
    opciones: [
      { texto: 'Le crees: si fuera azúcar baja, sentiría palpitaciones.', correcta: false, retro: 'El carvedilol puede tapar justamente ese aviso. Lo que se ve es que piensa y habla distinto.' },
      { texto: 'Le mides la glucosa ya, y si está baja y puede tragar, le das azúcar.', correcta: true, retro: 'Correcto. Se mide enseguida; si no hay glucómetro, se trata igual. Se repite a los quince minutos. Si no puede tragar o no mejora, urgencias. Después se avisa al médico.' },
      { texto: 'Le pides que no tome más carvedilol, porque tiene el pulso bajo.', correcta: false, retro: 'Un pulso de 58 es aceptable. El problema de ahora no es ese, y quitarlo de golpe trae otro.' },
      { texto: 'Le recomiendas descansar y volver mañana con sus medidas de glucosa.', correcta: false, retro: 'Mañana puede ser tarde. Una glucosa baja que no se trata puede llegar a convulsión o a coma.' },
    ],
  },
  errores: [
    { error: 'Entregar la caja de 25 mg sin preguntar por la última toma.', correccion: 'Si pasaron varios días, no se retoma esa dosis. Se llama primero.' },
    { error: 'Quitar el carvedilol porque el pulso está en 53 y no hay síntomas.', correccion: 'Se deja en el mismo escalón y se avisa. No subir es distinto de suspender.' },
    { error: 'Tratar con verapamilo el pulso rápido de quien se quedó sin carvedilol.', correccion: 'Lo que falta es el carvedilol. El verapamilo debilita un corazón con fracción de eyección reducida [2].' },
    { error: 'Decir que se puede tomar a cualquier hora, con comida o sin ella.', correccion: 'Con comida entra más despacio y baja menos la presión al pararse.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son los cuatro escalones y cada cuánto se sube?', respuesta: '3,125, 6,25, 12,5 y 25 mg, dos veces al día. Se dobla cada dos semanas si se tolera.' },
    { objetivo: 2, pregunta: 'Alguien estuvo doce días sin carvedilol de 25 mg y se siente bien. ¿Qué le dices?', respuesta: 'Que no la tome todavía. Mides pulso, presión y peso, y llamas a quien formula para acordar desde qué dosis vuelve.' },
    { objetivo: 3, pregunta: '¿Por qué se toma con comida?', respuesta: 'Porque así entra más despacio y es menos probable que la presión se caiga al ponerse de pie.' },
    { objetivo: 4, pregunta: '¿Qué dos medicamentos del corazón no deben sumarse al carvedilol en alguien con fracción de eyección reducida?', respuesta: 'Verapamilo y diltiazem. Frenan de más y debilitan el corazón.' },
    { objetivo: 4, pregunta: '¿Qué le adviertes a quien usa insulina?', respuesta: 'Que una glucosa baja puede llegar sin palpitaciones. Debe medirse ante confusión, mal genio repentino, sudor o cansancio extraño.' },
  ],
  resumen: [
    'Se sube de 3,125 a 25 mg, dos veces al día, doblando cada dos semanas.',
    'Con pulso menor de 55, sistólica menor de 95 o hinchazón, no se sube.',
    'Después de varios días sin tomarlo no se vuelve a la dosis alta. Se llama.',
    'Va con el desayuno y con la cena. Pararse despacio.',
    'Verapamilo, diltiazem, cirrosis, asma e insulina se preguntan antes de entregar.',
  ],
  referencias: [DUGGAN, CRACIUN, KIDO, COPERNICUS, PATEL, GRUNDEN, MAIDEEN, MORGAN, MAHARAJ, OKAN],
  keywords: ['carvedilol insuficiencia cardíaca', 'carvedilol 3,125', 'carvedilol 25 mg', 'carvedilol dejar de tomar', 'carvedilol reiniciar', 'carvedilol con comida', 'carvedilol verapamilo', 'carvedilol cirrosis', 'carvedilol ficha'],
};
