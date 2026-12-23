/**
 * El caso de Tiberio y los del ejemplo y la práctica son ficticios.
 *
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o partes clave: Zhou 2014 (amlodipino y estatinas), Stroes 2015
 *     (músculo y estatinas), Hu 2023 (tos), Vouri 2019, Frydrychowicz 2017 y
 *     Nersesjan 2019 (casos de las imágenes), Chen 2021.
 *   Solo el resumen: Fuhrmann 2019, Schröder 2016, Makani 2011, Savage 2020,
 *     Neuvonen 2006.
 *
 * NO se pudieron abrir el comunicado de la FDA de 2011 ni las fichas técnicas. El tope
 * de 20 mg de simvastatina con amlodipino se cita como lo cuenta Zhou.
 *
 * Diferencias entre fuentes, dichas en la clase: la FDA pide no pasar de 20 mg de
 * simvastatina con amlodipino. Un grupo alemán (Schröder 2016, Fuhrmann 2019) no vio
 * más daño muscular y acepta hasta 40 mg si no hay síntomas. Con síntomas, los dos
 * lados coinciden en bajar o cambiar, y ese es el caso de Tiberio.
 *   Magnitud: con 5 mg de cada uno la exposición subió 28 %; con 10 y 40 mg, 1,8
 *   veces (Zhou, que cita a Nishio y a Son).
 *
 * Cálculos propios: 43,9 / 34,3 = 1,28. CK 684 / 190 = 3,6 veces; 2.470 / 190 = 13.
 */
import { CHEN, EDEMA, FRYDRYCHOWICZ, FUHRMANN, HU, NERSESJAN, NEUVONEN, SAVAGE, SCHRODER, STROES, VOURI, ZHOU } from './fuentes.mjs';

export default {
  titulo: 'Caso: tos por enalapril, edema por amlodipino e interacción con simvastatina',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Te damos la bienvenida al cierre de esta unidad del Curso de Farmacoterapia de la Hipertensión Arterial. Hoy no hay tema nuevo: hay una persona. Tres molestias, tres cajas y la tentación de cambiarlo todo de un golpe. Vas a trabajar el caso como lo haría un buen árbitro, revisando jugada por jugada antes de sacar una tarjeta.' },
  objetivo: 'El objetivo de esta clase es que practiques cómo se arma un caso real: ordenar las fechas, unir cada molestia con su causa, decidir qué va primero y escribir una propuesta que el médico pueda usar.',
  gancho: {
    titulo: 'El árbitro que ya no alcanza la jugada',
    texto: 'Tiberio pita fútbol aficionado en Apartadó. Ayer dejó de validar un gol porque no llegó a tiempo: las piernas no le respondieron. Entra a la farmacia cojeando y suelta la lista. Tose desde hace dos meses y el pito se le corta a la mitad. Los guayos no le cierran en la tarde. Y siente los muslos pesados, como si hubiera corrido dos partidos. «Estoy viejo», dice. Tiene cincuenta y nueve años. Trae enalapril de 20, amlodipino de 10 y simvastatina de 40. «Dígame cuál boto y ya».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/caso-presion.webp', ancho: 1280, alto: 714,
      alt: 'Una profesional de la salud le toma la presión a un hombre mientras conversan.',
      pie: 'Un caso empieza escuchando. Antes de mirar las cajas, conviene dejar que la persona cuente qué cambió y desde cuándo.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/fibras-de-musculo-muertas-con-simvastatina.webp', ancho: 473, alto: 347,
      credito: { fuente: 'Frydrychowicz C, Pasieka B, Pierer M, et al. J Med Case Rep. 2017;11:8, figura 1', url: 'https://doi.org/10.1186/s13256-016-1169-z', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Músculo al microscopio: fibras rosadas con varias muertas, marcadas con asteriscos, y otras dos tinciones del mismo daño.',
      pie: 'Músculo de un hombre de setenta años con enfermedad del riñón. Tomaba simvastatina de 40 hacía seis años y le agregaron colchicina. En los paneles A y B, cada asterisco marca una fibra muerta. C y D son otras tinciones del mismo tejido. El riñón se le detuvo y se recuperó con tratamiento. No tomaba amlodipino: muestra el daño, no esta pareja [11].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/resonancia-de-muslos-con-dano-muscular.webp', ancho: 709, alto: 346,
      credito: { fuente: 'Nersesjan V, Hansen K, Krag T, et al. BMC Neurol. 2019;19:247, figura 2', url: 'https://doi.org/10.1186/s12883-019-1490-4', licencia: 'CC BY 4.0', cambios: 'Recorte: bloque B, resonancias A, B y C.' },
      alt: 'Resonancia de los muslos cortados de lado a lado: varios músculos se ven brillantes en los dos lados.',
      pie: 'Muslos de una mujer de setenta y un años, vistos como dos rodajas. En B, lo brillante es músculo inflamado, y aparece en los dos lados. C los muestra de frente. Tomaba simvastatina de 40 hacía unos diez años, sin quejas. El daño llegó al agregar palbociclib, que frena la misma enzima del hígado. Es otro medicamento, con la misma lección: el recién llegado puede volver peligroso al de siempre [12].',
    },
  ],
  activacion: [
    { pregunta: 'Si un carro empieza a fallar después de tres reparaciones distintas, ¿qué dato necesitas para encontrar la causa?', respuesta: 'La fecha de cada reparación y la fecha de cada falla. Con una persona es igual. Lo primero es una línea de tiempo, no una lista de culpables.' },
    { pregunta: '¿Por qué no conviene cambiar tres medicamentos el mismo día?', respuesta: 'Porque si mejora, no sabes cuál fue. Y si empeora, tampoco. Cambiar con orden te deja aprender algo de cada paso.' },
  ],
  objetivos: [
    'Construir una línea de tiempo que una cada molestia con un medicamento.',
    'Reconocer la interacción entre amlodipino y simvastatina, y explicar en qué no están de acuerdo las fuentes.',
    'Distinguir un dolor muscular común de uno que necesita urgencias.',
    'Decidir qué cambio va primero y cuáles pueden esperar.',
    'Escribir al médico una propuesta corta con datos, causa y alternativa.',
  ],
  conceptos: [
    { icono: 'CalendarClock', termino: 'Relación temporal', definicion: 'La molestia aparece después de empezar o subir un medicamento, y cede al quitarlo. Es la pista más útil del mostrador.' },
    { icono: 'Filter', termino: 'CYP3A4', definicion: 'Enzima del intestino y el hígado que elimina muchos medicamentos. La simvastatina depende de ella [1].' },
    { icono: 'Activity', termino: 'CK', definicion: 'Creatina cinasa. Una proteína del músculo que pasa a la sangre cuando se daña. Se compara con el valor máximo del laboratorio [2].' },
    { icono: 'AlertTriangle', termino: 'Rabdomiólisis', definicion: 'Destrucción grave del músculo que puede tapar el riñón. Es muy rara y es una urgencia [2].' },
    { icono: 'FileText', termino: 'Intervención farmacéutica', definicion: 'La propuesta que le haces al médico: qué encontraste, por qué importa y qué sugieres.' },
  ],
  mapa: {
    centro: 'El caso de Tiberio',
    ramas: [
      { titulo: 'Tos', icono: 'Wind', nodos: ['Enalapril', 'Cambiar a ARA-II'] },
      { titulo: 'Pies', icono: 'Waves', nodos: ['Amlodipino 10', 'Bajar después'] },
      { titulo: 'Muslos', icono: 'Activity', nodos: ['Simvastatina 40', 'Pedir CK', 'Cambiar estatina'] },
      { titulo: 'El orden', icono: 'Route', nodos: ['Lo grave primero', 'Un síntoma, un cambio'] },
      { titulo: 'El cierre', icono: 'ClipboardCheck', nodos: ['Nota al médico', 'Fechas de control'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero, la repetición',
      parrafos: [
        '«¿Cuál boto?» es la pregunta equivocada. Un árbitro no saca tarjeta por el grito de la tribuna. Pide la repetición. La tuya es una hoja y cinco minutos.',
        'Le preguntas a Tiberio por cada caja: desde cuándo la toma y si le cambiaron la dosis. Después, por cada molestia: qué día la notó. Lo escribes en una sola línea.',
        'La simvastatina la toma hace tres años, sin problemas. El enalapril empezó hace tres meses. La tos llegó tres semanas después. El amlodipino estaba en 5 y se lo subieron a 10 hace siete semanas. Los pies se hincharon a las dos semanas de eso. Los muslos pesados empezaron hace un mes.',
        '¿Ya lo ves? Todo lo nuevo ocurrió después de un cambio. Casi todas las toses por esta familia aparecen en el primer mes [3]. La hinchazón sube con la dosis del amlodipino [4]. Y el dolor muscular de una estatina antigua puede despertar **cuando entra otro medicamento que choca con ella** [2].',
        'Tiberio no está viejo. Está mal combinado.',
      ],
    },
    {
      titulo: 'Jugada uno: el pito cortado',
      parrafos: [
        'La tos es seca, sin fiebre, sin flema, sin ahogo. No fuma. Le preguntas además lo que nunca se salta: ¿se le han hinchado los labios, la lengua o la cara? No. Si hubiera dicho que sí, el caso cambiaba de nombre y de urgencia.',
        'Hizo lo que hace casi todo el mundo: compró dos jarabes. No le sirvieron, y no le iban a servir. El arreglo es pasar a un ARA-II. Con esa familia la tos es unas tres veces menos frecuente [3], y protege el corazón de forma parecida [5].',
        'Guarda un detalle para más adelante. Ese mismo cambio puede ayudar con los guayos que no cierran. Los dos bloqueadores alivian la hinchazón, así que al pasar de uno a otro no se pierde ese apoyo.',
        'Y la instrucción completa tiene dos partes: empieza el nuevo y **sale el enalapril de la casa**.',
      ],
    },
    {
      titulo: 'Jugada dos: los guayos que no cierran',
      parrafos: [
        'Miras los tobillos. Son los dos, blandos, sin dolor ni color rojo. Peor en la tarde. No le falta el aire al acostarse y su peso no ha cambiado. Es la hinchazón típica del amlodipino.',
        'Con dosis altas le pasa a dieciséis de cada cien personas. Con dosis bajas, a unas seis [4]. Entonces, ¿bajamos hoy a 5? Espera. Su presión está en 136 sobre 84, justa. Y ya vas a mover otro medicamento de la presión.',
        'Si cambias el enalapril y bajas el amlodipino el mismo día, y la presión sube, ¿a quién le echas la culpa? Por eso esta jugada **se propone para el control que viene**. Sus pies son una molestia, no un peligro.',
        'Lo que sí haces hoy es cerrarle la puerta a la cascada. Le explicas que si alguien le ofrece un diurético por los pies, cuente primero que toma amlodipino. A mucha gente le pasa [6,7].',
      ],
    },
    {
      titulo: 'Jugada tres: los muslos pesados',
      parrafos: [
        'Esta es la que va primero. Tiberio la dejó de última, y es la única que puede ser grave.',
        'La simvastatina se elimina con una enzima que se llama **CYP3A4** [1]. Piensa en la única salida de un estadio. El amlodipino se para en la puerta y estorba. No la cierra, pero la gente sale más despacio y adentro se acumula. Con 10 miligramos de amlodipino y 40 de simvastatina, la cantidad de estatina en la sangre llegó a **casi el doble** [8].',
        'La autoridad de Estados Unidos dijo en 2011 que, con amlodipino, la simvastatina **no debe pasar de 20 miligramos al día** [8]. Tiberio toma el doble de eso.',
        '¿Están todos de acuerdo? No, y es honesto contarlo. Un grupo alemán revisó los datos de sesenta y siete mil personas y no encontró una señal clara de más daño muscular con la pareja [9]. Por eso considera aceptable llegar a 40 miligramos, **siempre que no haya molestias** [10]. Si las hay, piden bajar a 20 o cambiar de estatina. En nuestro caso hay molestias. Los dos lados llegan a la misma decisión.',
        '¿Y si toma una en la mañana y la otra en la noche? Es una idea razonable. En un estudio con diecisiete personas, separarlas cuatro horas dejó la acumulación en dos terceras partes [8]. Ayuda un poco. Pero se probó con 20 miligramos de simvastatina, y no reemplaza bajar la dosis en alguien que ya tiene molestias.',
        'Falta saber qué tan serio es. El dolor por estatinas suele ser parejo, en los dos lados, en muslos, nalgas, pantorrillas y espalda. Se mide la CK. Hasta cuatro veces el máximo del laboratorio, se maneja con calma. Más de diez veces obliga a suspender [2]. Y hay tres señales que no esperan examen: dolor intenso, debilidad que avanza y **orina oscura, como gaseosa de cola**.',
      ],
    },
    {
      titulo: 'Una tarjeta a la vez',
      parrafos: [
        'Ya tienes las tres jugadas. ¿En qué orden se pitan? Hay dos reglas sencillas.',
        'La primera: **lo que puede hacer más daño va adelante**. Músculo hoy, tos hoy, pies en el control. La segunda: dos cambios se pueden hacer al tiempo si cada uno responde a un síntoma distinto. Si muslos y tos mejoran, sabes por qué mejoró cada uno. En cambio, dos cambios sobre la presión se separan.',
        'La alternativa para la estatina no es dejarlo sin ella. Se puede bajar la simvastatina a 20, o pasar a otra que choque menos. En un caso muy parecido, el farmacéutico de un hospital propuso atorvastatina de 20 miligramos [8]. La rosuvastatina y la pravastatina casi no dependen de esa enzima [1]. La escoge el médico, con el riesgo de Tiberio y sus resultados de colesterol.',
        'Tú escribes la nota. Corta. Nadie lee una página completa entre dos consultas. Primero el hallazgo, luego la evidencia, luego la propuesta y al final la pregunta concreta.',
      ],
    },
    {
      titulo: 'El segundo tiempo',
      parrafos: [
        'Llamaste esa misma mañana. La orina de Tiberio era clara y tenía la fuerza completa: se levantó de la silla sin apoyarse. El médico pidió CK, creatinina y potasio para ese día y suspendió la simvastatina mientras llegaban. La CK salió en 684, con un máximo de 190. Alta, menos de cuatro veces. Sin daño del riñón.',
        'El enalapril salió y entró losartán de 50. A las dos semanas la tos era un recuerdo. A las tres, los muslos volvieron a ser suyos; las molestias suelen ceder unas semanas después de retirar la causa [2]. Con la CK normal, empezó atorvastatina.',
        'En el control del mes la presión estaba en 128 sobre 78. Ahí sí hubo espacio para la última jugada: amlodipino de vuelta a 5. **Nunca necesitó un diurético para los pies.**',
        'Cuenta las cajas. Entró con tres medicamentos y salió con tres. No se trataba de botar uno, como él pedía. Se trataba de mirar cómo jugaban juntos.',
        'El domingo volvió a pitar. Pasó el lunes a contarte que había expulsado a un defensa y que alcanzó a verlo todo. «Llegué a la jugada», dijo. Y pitó una sola vez, larga, sin toser, en la mitad de la farmacia.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1,
      titulo: 'La hoja de Tiberio',
      alt: 'Cada molestia apareció pocas semanas después de un cambio: la tos tras el enalapril, y pies y muslos tras subir el amlodipino.',
      hitos: [
        { cuando: 'Hace 3 años', titulo: 'Simvastatina 40 mg', texto: 'Sin molestias todo ese tiempo.', tono: 'normal' },
        { cuando: 'Hace 12 semanas', titulo: 'Enalapril 20 mg', texto: 'A las tres semanas empieza la tos.', tono: 'alerta' },
        { cuando: 'Hace 7 semanas', titulo: 'Amlodipino sube a 10 mg', texto: 'Es el cambio que importa para pies y muslos.', tono: 'alto' },
        { cuando: 'Hace 5 semanas', titulo: 'Pies hinchados', texto: 'Los dos, en la tarde, sin dolor.', tono: 'alerta' },
        { cuando: 'Hace 4 semanas', titulo: 'Muslos pesados', texto: 'En ambos lados, al subir gradas.', tono: 'alto' },
      ],
      nota: 'Es un caso ficticio. La hoja se arma con dos preguntas: qué cambió y cuándo.',
      fuente: 'elaboración propia.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Cuánta simvastatina de más',
      alt: 'El amlodipino sube la simvastatina en la sangre hasta casi el doble; la claritromicina, unas diez veces.',
      eje: 'Veces que aumenta la simvastatina en la sangre, frente a tomarla sola',
      barras: [
        { etiqueta: 'Con amlodipino 5 mg', valor: 1.28, rotulo: '1,3', tono: 'normal' },
        { etiqueta: 'Con amlodipino 10 mg', valor: 1.8, rotulo: '1,8', tono: 'alerta' },
        { etiqueta: 'Con claritromicina', valor: 10, rotulo: '10', tono: 'alto' },
      ],
      nota: 'Son tres estudios distintos, con dosis distintas. Sirven para comparar el tamaño del efecto, no para predecir el de una persona.',
      fuente: 'Zhou YT, et al. Ther Clin Risk Manag. 2014;10:17-26.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Tres jugadas, tres decisiones',
      alt: 'El músculo se atiende el mismo día, la tos también y la hinchazón se deja para el control.',
      columnas: ['Molestia', 'Causa probable', 'Propuesta', 'Cuándo'],
      filas: [
        ['Muslos pesados', 'Simvastatina 40 con amlodipino', 'CK y otra estatina o 20 mg', 'Hoy'],
        ['Tos seca', 'Enalapril', 'Pasar a un ARA-II', 'Hoy'],
        ['Pies hinchados', 'Amlodipino 10', 'Bajar a 5 mg', 'Al mes'],
      ],
      nota: 'Las propuestas son para el médico. Ninguna la ejecuta la farmacia por su cuenta.',
      fuente: 'referencias 3, 4 y 8.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Músculo que va a urgencias',
      texto: 'Dolor muscular intenso, debilidad que avanza u orina oscura en alguien que toma una estatina. No se manda a la casa con un analgésico, y menos con un antiinflamatorio, que carga más al riñón. Se suspende la estatina y se remite ese mismo día.',
      dato: 'Orina oscura',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Tiberio jura que la simvastatina no es, porque la toma hace tres años. ¿Qué le respondes?',
      opciones: [
        { texto: 'Que tiene razón: si nunca le hizo daño, ya no se lo puede hacer.', correcta: false, retro: 'El tiempo no lo descarta. Lo que cambió fue la compañía: el amlodipino subió a 10.' },
        { texto: 'Que lo nuevo no es la simvastatina, sino el amlodipino que sube su nivel.', correcta: true, retro: 'Exacto. Un medicamento viejo puede dar problemas cuando llega otro que interactúa con él [2].' },
        { texto: 'Que después de tres años toda estatina termina por dañar el músculo.', correcta: false, retro: 'No es así. La mayoría la toma por años sin problema. Asustarlo puede hacer que la deje.' },
      ],
    },
    {
      despuesDe: 4, objetivo: [2,3],
      pregunta: 'Una mujer toma simvastatina 40 y amlodipino 5. No tiene ninguna molestia y su colesterol está en meta. ¿Qué haces?',
      opciones: [
        { texto: 'Le pides suspender la simvastatina hoy y la mandas a urgencias por CK.', correcta: false, retro: 'Es una alarma de más. No tiene síntomas, y quedarse sin estatina también tiene un costo.' },
        { texto: 'No haces nada, porque un estudio alemán no encontró problemas con la pareja.', correcta: false, retro: 'Es un dato real, pero no borra la advertencia de la autoridad de Estados Unidos. El médico debe conocer las dos.' },
        { texto: 'Le avisas al médico sin urgencia y le enseñas las señales del músculo.', correcta: true, retro: 'Correcto. Se plantea bajar a 20 o cambiar de estatina en el próximo control, y ella queda sabiendo qué vigilar.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Por qué se deja el amlodipino para el control del mes?',
      opciones: [
        { texto: 'Porque ya se está moviendo otro medicamento de la presión.', correcta: true, retro: 'Así es. Si cambian dos a la vez y la presión sube, no sabrías cuál fue. La hinchazón, en su caso, puede esperar.' },
        { texto: 'Porque la hinchazón por amlodipino se quita sola al mes.', correcta: false, retro: 'No suele quitarse sola. Al contrario, con los meses se acumulan más casos [4].' },
        { texto: 'Porque bajar el amlodipino está prohibido con un ARA-II.', correcta: false, retro: 'No hay tal prohibición. Son una buena pareja. Es una cuestión de orden, no de choque.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Compara dos estatinas', texto: 'Mira en la monografía de la rosuvastatina por dónde se elimina y con qué interactúa. Verás por qué suele ser alternativa.', boton: 'Consultar rosuvastatina', ruta: '/vademecum/rosuvastatina' },
    { titulo: 'Otro caso, ahora sin ayuda', texto: 'Arma tu propia línea de tiempo con un caso de colesterol alto y compara tu orden de decisiones.', boton: 'Resolver el caso', ruta: '/casos-clinicos/dislipidemia' },
    { titulo: 'Cierra la unidad', texto: 'Un examen de hipertensión para ver qué quedó firme y qué conviene repasar.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-hipertension-arterial' },
  ],
  ejemploResuelto: {
    titulo: 'La nota de cuatro líneas',
    enunciado: 'Tienes que escribirle al médico de Tiberio. Sabes lo que encontraste, pero lo que se te ocurre primero es: «Doctor, el paciente tiene muchas interacciones, por favor revisar». Vamos a convertir eso en algo que sirva.',
    pasos: [
      { titulo: 'Hallazgo con dosis y fecha', accion: '«Toma simvastatina 40 y amlodipino 10 desde hace siete semanas. Hace cuatro tiene pesadez en ambos muslos».', porque: 'Con dosis y fechas, el médico puede pensar. «Muchas interacciones» no le dice nada.' },
      { titulo: 'Gravedad', accion: '«Orina clara, fuerza conservada, sin fiebre».', porque: 'Le dices de una vez que no parece una urgencia, y que lo revisaste.' },
      { titulo: 'Evidencia en una frase', accion: '«Con amlodipino, la FDA recomienda no pasar de 20 mg de simvastatina».', porque: 'Una fuente conocida pesa más que un «leí que» [8].' },
      { titulo: 'Propuesta con opciones', accion: '«Sugiero CK hoy y pasar a otra estatina, o bajar a 20. Además, tos seca desde que empezó enalapril: ¿lo cambiamos por losartán?».', porque: 'Dos opciones claras se responden en un minuto.' },
      { titulo: 'Cierre', accion: '«Lo cito en dos semanas. ¿Está de acuerdo? Quedo pendiente hoy hasta las cinco».', porque: 'Una pregunta y una hora consiguen respuesta.' },
    ],
    conclusion: 'Hallazgo, gravedad, evidencia, propuesta y pregunta. Es la misma llamada, pero ahora se puede contestar.',
  },
  practica: {
    titulo: 'El antibiótico para la tos',
    objetivo: [2,3],
    enunciado: 'Una mujer de sesenta y cinco años toma enalapril hace dos meses y simvastatina 40 hace años. Por una tos seca le formularon claritromicina hace seis días. Desde ayer le duelen mucho los muslos, no puede subir las gradas y la orina le salió oscura. En urgencias le miden la CK: 2.470, con un máximo de 190.',
    preguntas: ['¿Cuántas veces está la CK por encima del máximo?', '¿Qué hizo la claritromicina con la simvastatina?', '¿Cómo empezó todo, y qué se habría podido evitar?'],
    pistas: ['Divide el resultado por el máximo del laboratorio.', 'Recuerda la puerta del estadio: esta vez no estorba, casi la cierra.', 'Busca el primer medicamento de la historia, no el último.'],
    solucion: [
      '2.470 dividido entre 190 da 13. Pasa de diez veces: se suspende la estatina y se maneja en el hospital [2].',
      'La claritromicina frena con fuerza la CYP3A4. En un estudio, la simvastatina subió unas diez veces [8].',
      'Empezó con una tos por enalapril que se trató como infección. Es una cascada: enalapril, tos, antibiótico, músculo.',
      'Se habría evitado preguntando por la tos. Y si de verdad necesitaba ese antibiótico, la simvastatina se suspende mientras dura.',
    ],
  },
  caso: {
    titulo: 'El mensaje del viernes',
    objetivo: [4,5],
    contexto: 'Un hombre de sesenta y ocho años toma simvastatina 40, y hoy le formularon amlodipino 10 por primera vez. No tiene molestias. El consultorio ya cerró y el médico contesta mensajes los lunes. Él viaja mañana por dos semanas a una finca sin señal. Su presión es de 164 sobre 96.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'No le entregas el amlodipino hasta hablar con el médico el lunes, por seguridad.', correcta: false, retro: 'Lo dejas dos semanas con 164 sobre 96 y sin tratamiento. Ese riesgo es más grande que el de la pareja en quince días.' },
      { texto: 'Le entregas los dos y no comentas nada, para que no se asuste durante el viaje.', correcta: false, retro: 'Se va sin saber qué vigilar, a un lugar donde no puede preguntar. Callar no es tranquilizar.' },
      { texto: 'Buscas a quien esté de turno; si no hay, entregas con señales de alarma y dejas la nota.', correcta: true, retro: 'Correcto. Intentas resolverlo hoy. Si no se puede, el beneficio de tratar la presión pesa más. Le enseñas las señales del músculo y queda una cita a su regreso.' },
      { texto: 'Le bajas tú la simvastatina a 20, que es lo que recomienda la FDA con amlodipino.', correcta: false, retro: 'La idea es buena, y es la que vas a proponer. Pero cambiar la dosis le corresponde al médico.' },
    ],
  },
  errores: [
    { error: 'Buscar cuál medicamento botar.', correccion: 'Se busca qué cambió y cuándo. Muchas veces sobra una combinación, no una caja.' },
    { error: 'Cambiar todo el mismo día.', correccion: 'Primero lo que puede hacer más daño. Dos cambios sobre la misma medida se separan.' },
    { error: 'Descartar una estatina porque se toma hace años.', correccion: 'Se pregunta qué llegó después. Un recién llegado puede subir su nivel [12].' },
    { error: 'Suspender la estatina y no proponer reemplazo.', correccion: 'La persona sigue necesitando protección. La nota siempre lleva una alternativa.' },
    { error: 'Recomendar un antiinflamatorio para el dolor de los muslos.', correccion: 'Tapa la señal y carga el riñón. Primero se piensa en la estatina y se pide la CK.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos columnas necesita una línea de tiempo útil?', respuesta: 'Los cambios de medicamentos, con dosis y fecha, y las molestias, con el día en que se notaron. Al ponerlas juntas aparecen las parejas.' },
    { objetivo: 2, pregunta: '¿Cuánta simvastatina se acepta con amlodipino?', respuesta: 'La FDA dice que máximo 20 miligramos al día. Un grupo alemán acepta 40 si no hay síntomas. Con síntomas, los dos piden bajar o cambiar.' },
    { objetivo: 3, pregunta: '¿Qué tres señales musculares mandan a urgencias a quien toma una estatina?', respuesta: 'Dolor intenso, debilidad que avanza y orina oscura. No se espera el resultado de la CK para remitir.' },
    { objetivo: 4, pregunta: '¿Cuándo se pueden hacer dos cambios el mismo día?', respuesta: 'Cuando cada uno responde a un síntoma distinto y se puede saber cuál funcionó. Dos cambios sobre la presión es mejor separarlos.' },
    { objetivo: 5, pregunta: '¿Qué lleva una buena nota al médico?', respuesta: 'Hallazgo con dosis y fecha, gravedad, una frase de evidencia, una propuesta con opciones y una pregunta concreta.' },
  ],
  resumen: [
    'La línea de tiempo va antes que cualquier sospecha.',
    'Amlodipino con simvastatina: más de 20 mg se conversa con el médico, y con síntomas se cambia.',
    'El músculo va primero; la tos, el mismo día; la hinchazón puede esperar al control.',
    'Dolor intenso, debilidad u orina oscura con una estatina van a urgencias.',
    'La nota lleva hallazgo, evidencia, propuesta y pregunta.',
  ],
  referencias: [NEUVONEN, STROES, HU, EDEMA, CHEN, SAVAGE, VOURI, ZHOU, FUHRMANN, SCHRODER, FRYDRYCHOWICZ, NERSESJAN],
  keywords: ['caso clínico de hipertensión', 'tos por enalapril', 'edema por amlodipino', 'amlodipino y simvastatina', 'CYP3A4', 'miopatía por estatinas', 'rabdomiólisis', 'creatina cinasa', 'intervención farmacéutica', 'cascada de prescripción'],
};
