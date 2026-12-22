/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026.
 *   texto completo en PubMed Central: Fife 2019 (cambios que pidió la EMA y su
 *     cumplimiento), Biewenga 2015, Junqueira 2023, Patel 2019 y Umapathi 2020
 *     (los dos últimos, para las imágenes).
 *   solo resumen en PubMed: Boyce 2012, Ou 2021, van Noord 2010, Marzi 2015,
 *     Januel 2025 y Trinkley 2013.
 *
 * No se pudieron abrir los documentos de la EMA, la FDA ni el INVIMA; lo que se
 * les atribuye sale del artículo citado.
 *
 * Dos desacuerdos que la clase cuenta. Uno: los estudios en voluntarios
 * (Biewenga, pagado por el fabricante) no ven efecto de la domperidona sola en
 * el QT, y los de observación sí ven más muerte súbita. Dos: Januel presenta
 * los 60 años como límite de edad de la EMA; Fife, que resume los mismos
 * cambios, no lo menciona. Marzi encuentra más riesgo por encima de esa edad.
 *
 * Cálculos propios: 4,2 + 9,2 = 13,4 ms, menos que los 15,9 ms de la
 * combinación. 10 mg cuatro veces al día = 40 mg. Niño de 28 kg: no se calcula
 * dosis, porque no cumple el peso ni la edad.
 */
import { TRINKLEY, PATEL, FIFE, JUNQUEIRA, JANUEL, MARZI, BOYCE, BIEWENGA, OU, VANNOORD, UMAPATHI } from './fuentes.mjs';

export default {
  titulo: 'Domperidona: riesgo de prolongación del QT e interacciones con inhibidores del CYP3A4',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. La domperidona llegó como la prima tranquila de la metoclopramida: calma el estómago y casi no toca el cerebro. Durante años se vendió sin hacer preguntas. Hoy las preguntas existen, y casi todas apuntan al corazón. En esta clase vas a aprender a hacerlas en dos minutos, con una bolsa de medicamentos sobre el mostrador.' },
  objetivo: 'El objetivo de esta clase es que detectes cuándo la domperidona deja de ser inocente: por la dosis, por los días, por el corazón de quien la toma o por el otro medicamento que viene en la misma bolsa.',
  gancho: {
    titulo: 'Dos fórmulas correctas en la misma bolsa',
    texto: 'Elvia vende flores en la plaza de mercado de Tunja. Tiene sesenta y siete años y la presión alta, controlada. Hace dos meses un médico le formuló domperidona para la llenura, diez miligramos antes de cada comida, y ella la siguió comprando. Ayer otro médico le encontró una bacteria en el estómago y le mandó tres medicamentos por catorce días. Uno es claritromicina. Cada fórmula, mirada sola, tiene sentido. Elvia las trae juntas, en una bolsa con olor a eucalipto, y te pregunta si se las puede tomar con agua de panela. ¿Le contestas lo del agua de panela o le pides que espere un momento?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una profesional de bata blanca señala un pastillero mientras un hombre mayor la escucha con atención.',
      pie: 'Las interacciones se encuentran mirando todos los medicamentos juntos, y casi siempre el único lugar donde se juntan es la farmacia.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/torsades-tras-ondansetron.webp', ancho: 627, alto: 326,
      alt: 'Electrocardiograma con seis trazos: latidos lentos y separados al comienzo y, luego, ondas rápidas que crecen y se encogen.',
      pie: 'Este trazo no es de domperidona, sino de ondansetrón, otro antiemético que alarga el QT. La persona tenía el corazón lento y el magnesio en 1,7. Dos horas después de una tableta de 4 mg apareció esta arritmia, que gira sobre sí misma y se llama torsades de pointes. Se detuvo con magnesio en la vena. Un caso así es raro; sirve para saber qué se quiere evitar [2].',
      credito: { fuente: 'Patel E, Rosemond D, Afzal A. Clin Case Rep. 2019;7(8):1557–8, figura 1', url: 'https://doi.org/10.1002/ccr3.2251', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/qt-antes-y-despues-de-magnesio.webp', ancho: 578, alto: 370,
      alt: 'Dos electrocardiogramas de la misma persona, A y B: en A hay ondas T invertidas y el QT es más largo que en B.',
      pie: 'La misma mujer de 19 años, con enfermedad renal y diálisis. En A, el QT corregido llegó a 505 milisegundos, con el magnesio bajo. En B, bajó a 483 después de corregirlo. También le suspendieron dos medicamentos que alargan el QT, así que la mejoría no se debe solo al magnesio [11].',
      credito: { fuente: 'Umapathi KK, Lee S, Jacobson J, et al. Cureus. 2020;12(7):e9132, figura 1', url: 'https://doi.org/10.7759/cureus.9132', licencia: 'CC BY 3.0', cambios: 'Recorte: paneles A y B.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si la domperidona casi no entra al cerebro, ¿se acabaron los problemas de la metoclopramida?',
      respuesta: 'Se acabó buena parte de los del movimiento. Pero cada fármaco trae su propia cuenta: la de la domperidona se paga en el corazón.',
    },
    {
      pregunta: '¿Cómo puede un antibiótico cambiar la cantidad de domperidona en la sangre sin tocar la tableta?',
      respuesta: 'Ocupando la enzima que la elimina. La persona toma la misma dosis de siempre, pero sale menos y se acumula. Lo verás en la sección 3.',
    },
  ],
  objetivos: [
    'Explicar con palabras sencillas qué es el intervalo QT y por qué alargarlo es peligroso.',
    'Aplicar los límites de dosis, de días y de edad de la domperidona.',
    'Reconocer los inhibidores del CYP3A4 y los fármacos que alargan el QT que no van con ella.',
    'Interpretar por qué los estudios sobre su riesgo no dicen todos lo mismo.',
    'Saber qué síntomas y qué personas se remiten de inmediato.',
  ],
  conceptos: [
    { icono: 'Activity', termino: 'Intervalo QT', definicion: 'En el electrocardiograma, el tiempo que tarda el ventrículo en contraerse y volver a cargarse. Se mide en milisegundos.' },
    { icono: 'Calculator', termino: 'QTc', definicion: 'El QT corregido según la frecuencia del corazón. Permite comparar a alguien que va a 60 latidos con alguien que va a 100.' },
    { icono: 'Waves', termino: 'Torsades de pointes', definicion: 'Arritmia rápida del ventrículo que aparece cuando el corazón tarda demasiado en recargarse. Puede causar desmayo o muerte súbita.' },
    { icono: 'Filter', termino: 'CYP3A4', definicion: 'Enzima del intestino y del hígado que elimina muchos medicamentos, entre ellos la domperidona.' },
    { icono: 'Lock', termino: 'Inhibidor potente', definicion: 'Fármaco que bloquea esa enzima y hace que otros se acumulen. La claritromicina y el ketoconazol son dos ejemplos.' },
  ],
  mapa: {
    centro: 'Domperidona',
    ramas: [
      { titulo: 'Qué ofrece', icono: 'CheckCircle2', nodos: ['Bloquea la dopamina fuera del cerebro', 'Alivia náuseas y vómitos', 'Pocos trastornos del movimiento'] },
      { titulo: 'Sus límites', icono: 'Timer', nodos: ['10 mg, hasta 3 veces al día', 'No más de 7 días', 'Cautela después de los 60 años'] },
      { titulo: 'Lo que la hace subir', icono: 'Filter', nodos: ['Claritromicina y eritromicina', 'Ketoconazol', 'Ritonavir'] },
      { titulo: 'El corazón que no la tolera', icono: 'AlertTriangle', nodos: ['QT ya largo o arritmias', 'Falla cardíaca', 'Potasio o magnesio bajos'] },
    ],
  },
  secciones: [
    {
      titulo: 'Entre latido y latido, el corazón se recarga',
      parrafos: [
        'Un obturador de cámara antigua no puede disparar dos veces seguidas. Primero hay que correr el rollo. Al corazón le pasa algo así: después de cada latido, sus células tienen que recargarse antes de responder al siguiente.',
        'El electrocardiograma muestra ese tiempo. **Se llama intervalo QT**, y va desde que el ventrículo empieza a contraerse hasta que termina de recargarse. Como cambia con la velocidad del pulso, se corrige, y entonces se escribe QTc.',
        'Si el QT se alarga, el corazón queda más rato a medio cargar. Una chispa que cae en ese momento puede desordenarlo todo. La arritmia que resulta tiene nombre de ballet, *torsades de pointes*, y puede terminar en desmayo o en muerte. Con un QTc de 500 milisegundos o más, el fármaco sospechoso se suspende y la persona queda vigilada [1].',
        'La domperidona puede frenar esa recarga. Con dosis normales y en gente sana, el efecto es tan pequeño que cuesta medirlo. El asunto es que a la farmacia no llegan voluntarios sanos: llegan Elvia, su presión alta y su bolsa.',
      ],
    },
    {
      titulo: 'Diez, tres y siete',
      parrafos: [
        'La Agencia Europea de Medicamentos, la EMA, revisó la domperidona en 2013 y le recortó las alas. Quedó aprobada solo para náuseas y vómitos. Quedó también con tres números fáciles de recordar: **diez miligramos por toma, hasta tres tomas al día, durante no más de siete días** [3].',
        'La llenura, el reflujo y la gastroparesia salieron de la etiqueta europea. En los niños el recorte fue mayor. Un ensayo no encontró que les sirviera a la dosis aprobada, y Europa les quitó la indicación [3]. No aliviaba y sí podía hacer daño: esa cuenta no necesita calculadora.',
        'Estados Unidos fue por otro camino. Allá la domperidona no está aprobada, y solo se consigue por un programa especial, por las arritmias [4]. En otros países se vende con facilidad. Como la regla cambia de frontera en frontera, mira siempre qué autoriza el registro del producto que tienes en la mano.',
        'Hay un detalle con la edad. Un grupo francés resume la decisión europea con un tope de sesenta años [5]. Otro artículo que describe los mismos cambios no menciona ninguna edad [3]. Lo que sí se ha visto en los estudios es que el riesgo sube después de los sesenta [6]. No lo tomes como una prohibición. Tómalo como una razón para preguntar más.',
      ],
    },
    {
      titulo: 'La puerta de salida bloqueada',
      parrafos: [
        'Casi toda la domperidona se elimina por una enzima, el **CYP3A4**. Imagina la salida de un parqueadero con una sola talanquera. Los carros entran al mismo ritmo de siempre, pero alguien se atraviesa en la salida. En una hora no cabe nadie.',
        'Eso hace un inhibidor potente. En un estudio con voluntarios jóvenes, el ketoconazol **triplicó** la domperidona en la sangre [7]. Nadie cambió la dosis: diez miligramos se comportaron como treinta.',
        'Y viene lo peor. El ketoconazol también alarga el QT por su cuenta, y la claritromicina hace lo mismo. Así que el corazón recibe dos golpes a la vez: el del antibiótico y el de una domperidona multiplicada. En los hombres de ese estudio, la domperidona sola alargó el QT unos cuatro milisegundos, y el ketoconazol solo, nueve. Juntos llegaron a dieciséis [7].',
        'En las mujeres del mismo ensayo no se vio el cambio, y los autores reconocen que no saben por qué [7]. No te tranquilices con eso. Ser mujer es uno de los factores conocidos de riesgo para las torsades [1].',
        'La contraindicación europea junta las dos cosas: ni fármacos que alarguen el QT ni fármacos que suban la domperidona [3]. La bolsa de Elvia trae uno que hace ambas.',
      ],
    },
    {
      titulo: '¿Y si el riesgo no fuera para tanto?',
      parrafos: [
        'Alguien te lo va a decir, y con un estudio en la mano. Conviene que lo conozcas primero.',
        'En 2015 se probó la domperidona en voluntarios sanos, con dosis incluso mayores que la permitida. El QT no cambió de forma importante [8]. El trabajo está bien hecho, y varios de sus autores eran empleados del fabricante. Ellos mismos recomiendan no juntarla con inhibidores potentes que alargan el QT.',
        'Del otro lado están los registros de la vida real. Al reunir ocho estudios, con más de cuatrocientas ochenta mil personas, quienes la usaban tuvieron **un 69 % más de arritmias graves o muerte súbita** [9]. En uno holandés, el riesgo se disparó con más de treinta miligramos al día [10]. Ese cálculo se hizo con muy pocos casos, así que el tamaño exacto es incierto.',
        '¿Quién tiene la razón? Es posible que los dos. Un voluntario de veinticinco años, sin otros fármacos y con el potasio perfecto aguanta el empujón. Una persona de setenta con falla cardíaca y tres medicamentos más, quizá no. Los estudios de observación, además, no prueban causa: quien toma domperidona suele estar más enfermo. **El riesgo de una persona sana es mínimo, y casi nadie que la usa durante meses está sano.**',
      ],
    },
    {
      titulo: 'Las cuatro preguntas del mostrador',
      parrafos: [
        'Cuando en Europa les preguntaron a unos mil ochocientos médicos, la mayoría sabía la dosis y los días. Solo uno de cada cuatro acertó los fármacos prohibidos. Las enfermedades prohibidas las acertaron cuatro de cada cien [3]. Ahí hay un hueco, y es exactamente de tu tamaño.',
        'Con cuatro preguntas lo cubres. **¿Desde cuándo la toma? ¿Qué más está tomando, incluidos antibióticos y pastillas para hongos? ¿Le han encontrado algo en el corazón o en el hígado? ¿Se ha desmayado?** La tercera importa porque está contraindicada en falla cardíaca, en arritmias, con el QT ya largo y con daño hepático moderado o grave [3].',
        'Falta mirar las sales de la sangre. El potasio y el magnesio bajos alargan el QT [1], y bajan justo cuando alguien vomita, tiene diarrea o toma diuréticos. Fíjate en la ironía: el vómito que lleva a pedir domperidona es también lo que prepara el terreno para que haga daño.',
        'Palpitaciones, mareo, sensación de irse a apagar o un desmayo mandan a la persona a urgencias, sin esperar cita [1].',
      ],
    },
    {
      titulo: 'El agua de panela puede esperar',
      parrafos: [
        'Elvia sigue ahí, con su bolsa. Le pides un minuto y repasas. Sesenta y siete años. Dos meses de un fármaco pensado para siete días. Toma hidroclorotiazida para la presión, y nadie le ha medido el potasio este año. Y desde esta noche, claritromicina.',
        'No hay que elegir entre curar la bacteria y cuidar el corazón. La claritromicina hace falta por catorce días. La domperidona ya se pasó de su tiempo y era para llenura, que ni siquiera está en la etiqueta europea [3]. **De las dos, la que sobra es clara.** Aun así, la decisión la toma quien formula, y tú se la llevas hecha: «Paciente de 67 años con domperidona hace dos meses. Hoy inicia claritromicina. Propongo suspender la domperidona y pedir potasio, porque usa un diurético. ¿Está de acuerdo?».',
        'El médico acepta en menos de un minuto. A Elvia se lo dices así: «Estas dos no se pueden encontrar en el cuerpo. Una hace que la otra se le suba, y la que sufre es el corazón. Mientras toma el antibiótico, esta se queda en el cajón». Le anotas los síntomas por los que debe ir a urgencias.',
        'Y sí, con agua de panela se los puede tomar. Se lo dices al final, cuando ya sabe lo importante. Ella te deja un ramo de astromelias en el mostrador.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 3, titulo: 'Cómo la claritromicina golpea dos veces',
      alt: 'La claritromicina bloquea la enzima que elimina la domperidona y además alarga el QT por su cuenta; los dos efectos se suman.',
      origen: 'Domperidona de siempre más claritromicina nueva',
      nodos: [
        { dibujo: 'higado', titulo: 'CYP3A4 ocupado', efecto: 'La domperidona no sale', texto: 'Sube en la sangre sin cambiar la dosis.', tono: 'alerta' },
        { dibujo: 'comprimido', titulo: 'Efecto propio del antibiótico', efecto: 'También alarga el QT', texto: 'Lo hace aunque no haya domperidona.', tono: 'alerta' },
        { dibujo: 'corazon', titulo: 'El corazón', efecto: 'Tarda más en recargarse', texto: 'Recibe los dos efectos a la vez.', tono: 'alto' },
      ],
      resultado: { titulo: 'Combinación contraindicada', texto: 'El riesgo crece si además hay potasio bajo, falla cardíaca o edad avanzada.', tono: 'alto' },
      fuente: 'Elaborado con Boyce et al., 2012, y Fife et al., 2019.',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Cuánto se alargó el QTc en hombres sanos',
      alt: 'Gráfico de barras: 4 milisegundos con domperidona, 9 con ketoconazol y 16 con los dos juntos.',
      eje: 'Milisegundos más que con placebo',
      barras: [
        { etiqueta: 'Domperidona, 10 mg cuatro veces al día', valor: 4.2, rotulo: '4,2 (0,8 a 7,6)', tono: 'normal', min: 0.77, max: 7.63 },
        { etiqueta: 'Ketoconazol, 200 mg dos veces al día', valor: 9.2, rotulo: '9,2 (5,9 a 12,6)', tono: 'alerta', min: 5.85, max: 12.63 },
        { etiqueta: 'Los dos juntos', valor: 15.9, rotulo: '15,9 (12,5 a 19,3)', tono: 'alto', min: 12.47, max: 19.33 },
      ],
      nota: 'Eran catorce hombres jóvenes. En las diez mujeres del estudio el cambio no fue significativo y no se sabe por qué.',
      fuente: 'Boyce et al., 2012.',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Lo que no va con la domperidona',
      alt: 'Tabla con cuatro grupos de fármacos y condiciones que contraindican la domperidona y la pregunta que los descubre.',
      columnas: ['Qué', 'Ejemplos', 'Cómo lo preguntas'],
      filas: [
        ['Inhibidores potentes del CYP3A4', 'Claritromicina, eritromicina, ketoconazol, ritonavir', '¿Está tomando algún antibiótico o algo para hongos?'],
        ['Otros que alargan el QT', 'Haloperidol, amiodarona, ondansetrón', '¿Toma algo para el ritmo del corazón o para los nervios?'],
        ['Corazón enfermo', 'Falla cardíaca, arritmias, QT largo', '¿Se ha desmayado? ¿Lo ve cardiología?'],
        ['Hígado enfermo', 'Daño moderado o grave, cirrosis', '¿Le han dicho que tiene el hígado malo?'],
      ],
      nota: 'La lista de fármacos no es completa. Ante la duda, revisa la ficha del producto y un verificador de interacciones.',
      fuente: 'Elaborado con Fife et al., 2019, y Biewenga et al., 2015.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato', dato: '10 · 3 · 7',
      titulo: 'Los tres números de la domperidona',
      texto: '10 mg por toma, hasta 3 tomas al día, no más de 7 días. Si la persona se sale de cualquiera de los tres, se conversa antes de entregar.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Alguien toma domperidona hace cinco días y hoy le formulan ketoconazol. ¿Qué pasa con la domperidona?',
      opciones: [
        { texto: 'Baja, porque los dos compiten por absorberse', correcta: false, retro: 'La interacción no ocurre al entrar, sino al salir. El ketoconazol bloquea la enzima que la elimina.' },
        { texto: 'Sube cerca de tres veces, sin cambiar la dosis', correcta: true, retro: 'Correcto. Eso midieron en voluntarios. Y el ketoconazol además alarga el QT por su lado.' },
        { texto: 'No cambia, si se toman con seis horas de diferencia', correcta: false, retro: 'Separarlas no sirve. La enzima sigue bloqueada todo el día mientras dure el tratamiento.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Un colega dice: «Hay un estudio que probó que la domperidona no toca el QT». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que se hizo en gente sana y sin otros fármacos', correcta: true, retro: 'Eso es. El estudio vale para quien probó. No responde por alguien mayor, enfermo del corazón o con un inhibidor.' },
        { texto: 'Que el estudio es falso porque lo pagó el fabricante', correcta: false, retro: 'Quién paga se tiene en cuenta, pero no convierte un estudio en falso. Lo que limita la conclusión es a quién probaron.' },
        { texto: 'Que entonces se puede usar sin límite de días', correcta: false, retro: 'El ensayo duró pocos días y no buscó muertes ni arritmias. No sirve para quitar el límite.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: 'Compara la bolsa con la ficha',
      texto: 'Contraindicaciones, edad y peso mínimos e interacciones de la domperidona, para revisar mientras la persona espera.',
      boton: 'Ver la domperidona', ruta: '/vademecum/domperidona',
    },
    {
      titulo: 'Detecta la señal y repórtala',
      texto: 'Pon a prueba lo que sabes de reacciones adversas, causalidad y notificación con el examen de farmacovigilancia.',
      boton: 'Presentar el examen', ruta: '/examenes/examen-de-farmacovigilancia',
    },
  ],
  ejemploResuelto: {
    titulo: 'Revisar una domperidona en cinco pasos',
    enunciado: 'Armando tiene 59 años, repara bicicletas en Duitama y tiene falla cardíaca. Toma furosemida, enalapril y espironolactona. Desde hace tres días vomita por un virus. Trae una fórmula de domperidona: 10 mg tres veces al día por cinco días. Pregunta si le va a quitar las náuseas.',
    pasos: [
      { titulo: 'Compara con los tres números', accion: '10 mg, tres veces al día, cinco días.', porque: 'Está dentro de 10, 3 y 7. Si te quedas aquí, la entregas.' },
      { titulo: 'Busca al que la sube', accion: 'Ni la furosemida, ni el enalapril, ni la espironolactona bloquean el CYP3A4.', porque: 'Tampoco hay interacción por acumulación. La fórmula sigue pareciendo limpia.' },
      { titulo: 'Pregunta por el corazón', accion: 'Tiene falla cardíaca.', porque: 'Es una contraindicación por sí sola, con la dosis que sea [3]. Aquí se detiene la entrega.' },
      { titulo: 'Mira las sales', accion: 'Tres días de vómito más furosemida: el potasio y el magnesio pueden estar bajos.', porque: 'Los dos alargan el QT. Aunque no hubiera domperidona, necesita un examen de sangre.' },
      { titulo: 'Llama con una propuesta', accion: '«Falla cardíaca, furosemida y tres días de vómito. La domperidona está contraindicada. ¿Lo valoran hoy, con electrolitos?».', porque: 'El vómito en alguien con falla cardíaca y diuréticos ya es motivo de consulta. La domperidona solo hizo que lo vieras.' },
    ],
    conclusion: 'La dosis estaba perfecta y la persona no era para ese fármaco. Los números se revisan de primeros porque es fácil, pero no son lo que decide.',
  },
  practica: {
    titulo: 'Tres renglones y una edad', objetivo: [2, 3, 5],
    enunciado: 'Graciela, de 72 años, tiene enfermedad de Parkinson. Toma levodopa y, desde hace un año, domperidona de 10 mg cuatro veces al día. Hoy trae una fórmula de eritromicina por diez días para una infección de la piel. Te cuenta de paso que la semana pasada se le fueron las luces en el baño.',
    preguntas: [
      '¿Qué límites de la domperidona se están pasando?',
      '¿Qué agrega la eritromicina?',
      '¿Qué dato de la conversación cambia la urgencia y qué haces?',
    ],
    pistas: [
      'Multiplica las tomas y mira cuánto lleva. No olvides la edad.',
      'La eritromicina bloquea la misma enzima que la claritromicina.',
      'Uno de los síntomas de alarma del QT largo está escondido en el enunciado.',
    ],
    solucion: [
      '4 × 10 = 40 mg al día, por encima de 30. Lleva un año, no siete días. Y tiene más de 60, la edad en la que el riesgo sube.',
      'La eritromicina frena la salida de la domperidona y alarga el QT por sí misma. La combinación está contraindicada.',
      'Que se le fueran las luces puede ser un desmayo por arritmia. Eso no espera: necesita un electrocardiograma hoy, antes de cualquier antibiótico.',
      'No la suspendas por tu cuenta sin avisar. En Parkinson hay pocas opciones para las náuseas, y la metoclopramida no es una de ellas. Quien la trata debe decidir con el electrocardiograma en la mano.',
    ],
  },
  caso: {
    titulo: 'Para que le baje más leche', objetivo: [2, 3, 5],
    contexto: 'Yuliana tiene 26 años y un bebé de tres semanas. Una conocida le dijo que la domperidona aumenta la leche y quiere comprar dos cajas. Es sana. Desde ayer toma fluconazol por una candidiasis, que le formularon en el control. De niña se desmayaba en educación física y a un tío suyo se le paró el corazón a los treinta años.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le vendes una sola caja, porque es joven y sana', correcta: false, retro: 'Joven sí; sana no se sabe. Los desmayos con ejercicio y un tío con muerte súbita obligan a buscar un QT largo de nacimiento.' },
      { texto: 'Le explicas que la espere hasta terminar el fluconazol', correcta: false, retro: 'Quitar la interacción ayuda, pero deja sin mirar lo más grave: sus antecedentes.' },
      { texto: 'No se la vendes y la remites para un electrocardiograma', correcta: true, retro: 'Correcto. Desmayos con el ejercicio y una muerte súbita en la familia van primero. Y con la lactancia le ayuda más la asesoría que un fármaco sin esa indicación.' },
      { texto: 'Le recomiendas media tableta al día para probar', correcta: false, retro: 'Media tableta no resuelve ni la falta de indicación ni el riesgo que nadie ha estudiado.' },
    ],
  },
  errores: [
    { error: 'Decir que la domperidona es segura porque no causa temblores.', correccion: 'Entra poco al cerebro, y por eso mueve menos los músculos. Su riesgo está en el corazón.' },
    { error: 'Separar las horas de la domperidona y la claritromicina para evitar la interacción.', correccion: 'La enzima queda bloqueada todo el día. No se separan: no se usan juntas.' },
    { error: 'Revisar solo la dosis de la fórmula.', correccion: 'Una dosis correcta está contraindicada en falla cardíaca, con el QT largo o con daño hepático importante.' },
    { error: 'Dar domperidona a un niño porque «en la casa siempre se ha usado».', correccion: 'Europa retiró esa indicación al ver que no servía a la dosis aprobada. En niños pequeños, el vómito se maneja con hidratación y vigilancia.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué mide el intervalo QT?', respuesta: 'El tiempo que tarda el ventrículo en contraerse y volver a cargarse para el siguiente latido.' },
    { objetivo: 2, pregunta: '¿Cuáles son la dosis máxima al día y la duración máxima en Europa?', respuesta: 'Treinta miligramos al día, repartidos en tres tomas de diez, y no más de siete días.' },
    { objetivo: 3, pregunta: '¿Por qué la claritromicina golpea dos veces?', respuesta: 'Porque bloquea el CYP3A4, con lo que la domperidona se acumula, y porque también alarga el QT por su cuenta.' },
    { objetivo: 4, pregunta: '¿Por qué los estudios en voluntarios y los de la vida real no coinciden?', respuesta: 'Los voluntarios eran sanos y no tomaban nada más. En la vida real hay edad, corazón enfermo, sales bajas e interacciones. Además, los de observación no prueban causa.' },
    { objetivo: 5, pregunta: '¿Qué síntomas mandan a urgencias a alguien que toma domperidona?', respuesta: 'Palpitaciones, mareo fuerte, sensación de desmayo o un desmayo.' },
  ],
  resumen: [
    'La domperidona quita náuseas y casi no mueve los músculos, pero puede alargar el QT.',
    'En Europa: 10 mg, hasta 3 veces al día, no más de 7 días, solo para náuseas y vómitos.',
    'No va con inhibidores potentes del CYP3A4 ni con otros fármacos que alargan el QT.',
    'Está contraindicada en falla cardíaca, arritmias, QT largo y daño hepático moderado o grave.',
    'Un desmayo en alguien que la toma es una urgencia, no una anécdota.',
  ],
  referencias: [TRINKLEY, PATEL, FIFE, JUNQUEIRA, JANUEL, MARZI, BOYCE, BIEWENGA, OU, VANNOORD, UMAPATHI],
  keywords: ['domperidona', 'intervalo QT', 'CYP3A4', 'claritromicina y domperidona', 'torsades de pointes', 'interacciones de la domperidona', 'domperidona siete días', 'muerte súbita'],
};
