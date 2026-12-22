/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Craciun 2026 (recoge la guía ESC de
 *     2026), Gori 2026 (diagrama de titulación y cifras de EVOLUTION-HF),
 *     RECOLFACA 2024 y el caso de Feng 2025, de donde salen las imágenes.
 *   Solo el resumen: CHAMP-HF, STRONG-HF, HEAAL, BIOSTAT-CHF y Schumacher 2021.
 *
 * NO se pudo abrir la guía ESC de 2026.
 *
 * Puntos para revisar: BIOSTAT-CHF es observacional; que quien alcanzó más de la
 * mitad de la dosis haya ido mejor no prueba que la dosis lo causara. Schumacher
 * no encontró menos muertes con la atención farmacéutica, y así se dice.
 *
 * Cálculos propios: 24 ÷ 97 = 0,25; 1,25 ÷ 10 = 0,125, o sea una octava parte;
 * 6,25 ÷ 25 = 0,25; 5 ÷ 10 = 0,5 y 5 ÷ 20 = 0,25. STRONG-HF: 23,3 − 15,2 = 8,1.
 */
import { BIOSTAT, CHAMP, CRACIUN, FENG, GORI, HEAAL, RECOLFACA, SCHUMACHER, STRONG } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: de la fórmula a la dosis óptima, implementación segura de la terapia fundamental',
  estiloCitas: 'vancouver',
  duracion: 21,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Ya conoces las cuatro familias que alargan la vida. Esta unidad trata de lo que pasa después, cuando la fórmula queda escrita y nadie la vuelve a mirar. Hoy conocerás a un hombre que lleva catorce meses en el primer escalón.' },
  objetivo: 'El objetivo de esta clase es que reconozcas un tratamiento detenido a mitad de camino, reúnas los datos que permiten moverlo sin riesgo y sepas a quién llevárselos.',
  gancho: {
    titulo: 'El afinador que ya no sube escaleras',
    texto: 'Ubaldo afina pianos en Bogotá. Tiene sesenta y dos años, un maletín de cuero y un oído que distingue lo que nadie más oye. Hoy viene por sus medicamentos del corazón, los mismos de los últimos catorce meses. La misma fórmula, los mismos miligramos, cinco sellos de renovación. «¿Cómo te has sentido?», le preguntas. «Muy bien, gracias a Dios». Guardas las cajas en la bolsa. Entonces suena su teléfono, y lo oyes decir en voz baja: «¿Tercer piso sin ascensor? No, señora, esos ya no los hago».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/presion-arterial-en-casa.webp', ancho: 1440, alto: 811,
      alt: 'Una persona se mide la presión en el brazo, sentada junto a una mesa en su casa.',
      pie: 'Una libreta con presión, pulso y peso vale más que la frase «me siento bien». Con esos datos sí se puede decidir.',
    },
    {
      tipo: 'revista', despuesDe: 4,
      src: '/img/clases/corazon-dilatado-al-ingreso-en-resonancia.webp', ancho: 663, alto: 313,
      credito: { fuente: 'Feng L, Su L, Ren J. Front Cardiovasc Med. 2025;12:1577680, figura 2', url: 'https://doi.org/10.3389/fcvm.2025.1577680', licencia: 'CC BY 4.0', cambios: 'Recorte: panel A.' },
      alt: 'Dos cortes de resonancia de un corazón muy grande, que ocupa buena parte del tórax, con el ventrículo izquierdo redondo.',
      pie: 'Un hombre de cincuenta y seis años con miocardiopatía dilatada. Llevaba cuatro años de hospitalizaciones. Su presión sistólica no pasaba de noventa, y por eso sus medicamentos seguían en dosis pequeñas [8].',
    },
    {
      tipo: 'revista', despuesDe: 4,
      src: '/img/clases/mismo-corazon-un-ano-despues-en-resonancia.webp', ancho: 663, alto: 311,
      credito: { fuente: 'Feng L, Su L, Ren J. Front Cardiovasc Med. 2025;12:1577680, figura 2', url: 'https://doi.org/10.3389/fcvm.2025.1577680', licencia: 'CC BY 4.0', cambios: 'Recorte: panel B.' },
      alt: 'Los mismos dos cortes del mismo hombre un año después: el corazón se ve más pequeño y el ventrículo, menos redondo.',
      pie: 'El mismo hombre, un año más tarde. Le implantaron un dispositivo que mejora la contracción. La presión subió un poco y las dosis se pudieron aumentar. Su fracción de eyección pasó de 15 a 48 % [8]. No se sabe cuánto se debe al dispositivo y cuánto a las dosis: es un solo caso.',
    },
  ],
  activacion: [
    { pregunta: 'Alguien toma las cuatro familias y dice que se siente bien. ¿Con eso basta para dejar la fórmula igual?', respuesta: 'No. Sentirse bien puede significar que el tratamiento sirve, o que la persona dejó de hacer lo que la cansaba. Hay que preguntar qué ha dejado de hacer y mirar si las dosis pueden subir.' },
    { pregunta: '¿Por qué estos medicamentos se empiezan con dosis tan pequeñas?', respuesta: 'Porque bajan la presión o el pulso, o cambian el potasio y el trabajo del riñón. La primera dosis sirve para ver cómo responde el cuerpo. No es la dosis con la que se demostró el mayor beneficio.' },
  ],
  objetivos: [
    'Reconocer en una fórmula repetida las señales de un tratamiento que se quedó en la dosis de inicio.',
    'Explicar qué se gana al subir las dosis y qué parte de esa evidencia es incierta.',
    'Reunir los cinco datos que se miran antes de cualquier cambio.',
    'Distinguir entre un obstáculo de hoy y una contraindicación permanente.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Dosis objetivo', definicion: 'La que se buscó en los ensayos que mostraron beneficio. Es una meta, no una obligación: cada persona llega hasta donde tolera [1].' },
    { icono: 'LineChart', termino: 'Titulación', definicion: 'Subir la dosis por pasos y revisar a la persona después de cada uno.' },
    { icono: 'Clock', termino: 'Inercia terapéutica', definicion: 'Dejar todo igual cuando había una razón para cambiar. Casi nunca es una decisión. Es una cita que nadie puso.' },
    { icono: 'RefreshCw', termino: 'Reintento', definicion: 'Volver a ofrecer un medicamento cuando ya pasó lo que obligó a quitarlo o a bajarlo.' },
  ],
  mapa: {
    centro: 'De la fórmula a la dosis que sirve',
    ramas: [
      { titulo: 'Detectar', icono: 'Search', nodos: ['Dosis de inicio por meses', 'Una familia que falta', 'Lo que la persona dejó de hacer'] },
      { titulo: 'Medir', icono: 'Gauge', nodos: ['Presión y pulso', 'Potasio y creatinina', 'Peso y líquido'] },
      { titulo: 'Proponer', icono: 'FileText', nodos: ['Un cambio a la vez', 'Fecha del control'] },
      { titulo: 'Anotar', icono: 'ClipboardList', nodos: ['¿No ahora o nunca?', 'Quién revisa y cuándo'] },
    ],
  },
  secciones: [
    {
      titulo: 'La cuerda a media tensión',
      parrafos: [
        'Un piano que lleva años sin tocarse no se afina de un tirón. Ubaldo te lo explica mientras busca los lentes. Si aprietas una cuerda floja hasta su nota de una sola vez, se puede reventar. Entonces la subes un poco, esperas, vuelves, y la subes otro poco. Tres visitas, a veces cuatro. «Lo que no se puede», dice, «es dejarla en la mitad y cobrar».',
        'Mira ahora su fórmula. Sacubitrilo con valsartán de veinticuatro con veintiséis, dos veces al día. Bisoprolol de 1,25. Espironolactona de veinticinco. Dapagliflozina de diez. Están las cuatro familias, y eso ya es un logro.',
        'Pero compárala con las dosis que se buscan [1]. La primera va en **la cuarta parte** de su meta. El bisoprolol, en **la octava parte**. La espironolactona ya está en su rango y la dapagliflozina no se titula. A Ubaldo le apretaron dos cuerdas y dejaron las otras dos flojas.',
        'Nadie se equivocó el primer día. Se empieza bajo por seguridad. El error llegó después, en silencio, cada vez que alguien renovó sin preguntar.',
      ],
    },
    {
      titulo: 'No es solo Ubaldo',
      parrafos: [
        'Podrías pensar que es un caso raro. Es lo más común.',
        'Un registro de Estados Unidos siguió a más de tres mil quinientas personas con fracción de eyección reducida. De quienes podían tomar las tres familias que entonces se usaban, apenas **una de cada cien** las recibía todas en la dosis buscada [2].',
        'En Colombia hay un registro propio, con sesenta centros. La mitad de la historia es buena: cerca de nueve de cada diez personas recibían un betabloqueador y siete de cada diez un IECA o un ARA-II. La otra mitad es que **menos de una tercera parte** había llegado a la dosis objetivo. Y daba igual si la veía internista o cardiología [3].',
        'Ese registro tiene datos de 2017 a 2019. La fórmula de Ubaldo es de otra época y tiene más familias. Aun así, un trabajo más reciente en varios países encontró lo mismo: al año, solo siete de cada cien personas estaban en la dosis objetivo del betabloqueador [4]. Ahora se empieza mejor. Se sigue subiendo poco.',
      ],
    },
    {
      titulo: 'Las razones que nadie escribe',
      parrafos: [
        'Cuando una dosis no sube, suele haber una de tres razones.',
        'La primera es verdadera: la persona se marea, el pulso está muy lento o el potasio ya está alto. Es un límite del cuerpo y se respeta. La clase dieciséis se ocupa de eso.',
        'La segunda es un susto viejo. Alguien anotó «no tolera» hace un año, durante una diarrea o una hospitalización. La diarrea pasó. La nota se quedó. La revisión que recoge la guía europea de 2026 pide separar dos frases que se confunden: **«ahora no» y «nunca»**. Y ponerle a la primera una fecha para volver a mirar [1].',
        'La tercera es la más frecuente y la más fácil de resolver: nadie quedó encargado. El que formuló cree que otro ajusta. El que renueva no quiere mover lo que «está funcionando». Esa misma revisión lo dice con franqueza: la inercia muchas veces refleja un seguimiento sin dueño, no una intolerancia real [1].',
        'Ubaldo no tiene ninguna nota de intolerancia. Tiene cinco sellos.',
      ],
    },
    {
      titulo: 'Lo que se gana, y lo que no se sabe',
      parrafos: [
        '¿Vale la pena el trabajo? El mejor ensayo salió en 2022. Personas recién hospitalizadas se repartieron en dos grupos. A unas se les subieron las dosis hasta el tope en dos semanas, con cuatro visitas en dos meses. A las otras se les cuidó como siempre. A los seis meses, habían muerto o vuelto al hospital por el corazón quince de cada cien en el primer grupo y veintitrés en el segundo [5]. **Ocho personas menos de cada cien.**',
        'Fíjate en la letra pequeña. No se probó solo la dosis. Se probó la dosis con visitas, examen y laboratorio. Hubo más efectos adversos, aunque los graves fueron parecidos. Subir rápido sin revisar a nadie es otro tratamiento, y ese no lo ha probado nadie.',
        'Con una sola familia la ganancia es más modesta. Un ensayo comparó losartán en dosis alta y baja. Murieron o se hospitalizaron por el corazón cuarenta y tres de cada cien con la alta y cuarenta y seis con la baja. A cambio, hubo más presión baja, más potasio alto y más problemas del riñón [6].',
        '¿Y quien no logra llegar? Un estudio europeo da un consuelo razonable. A quienes se quedaron por debajo de la mitad de la dosis les fue peor. A quienes pasaron de la mitad les fue parecido a quienes llegaron al final [7]. Es un estudio de observación, así que no prueba la causa: quizá los más enfermos eran justo los que no toleraban más. Pero ayuda a ordenar el esfuerzo. **El primer tramo parece ser el que más importa.** Ubaldo todavía no lo ha recorrido.',
      ],
    },
    {
      titulo: 'Cinco datos antes de mover nada',
      parrafos: [
        'Una cuerda se aprieta oyendo. Una dosis se sube midiendo. Estos son los cinco datos que acompañan toda la unidad.',
        'La presión, sentado y de pie, con la pregunta por el mareo. El pulso, contado durante un minuto. El potasio. La creatinina, comparada con la anterior. Y el líquido: peso, tobillos y si puede dormir acostado. En una persona estable, con sistólica de cien o más sin mareo, pulso de sesenta o más, potasio menor de cinco y buen seguimiento, casi siempre hay espacio para avanzar [1].',
        'Le mides la presión: ciento veintidós sobre setenta y seis, y no baja al pararse. El pulso, setenta y ocho. Trae un laboratorio de hace dos semanas, con potasio de 4,5 y creatinina igual a la del año pasado. No tiene los tobillos hinchados y pesa lo de siempre.',
        'Los cinco datos dicen lo mismo. Hay espacio. Falta el sexto, el que no sale en ninguna máquina. «¿Qué cosas has dejado de hacer este año?», le preguntas. Se queda mirando el maletín. «Los pianos de los edificios viejos», dice por fin. «Me dije que era por la rodilla».',
      ],
    },
    {
      titulo: 'A veces, cuatro visitas',
      parrafos: [
        'Escribes media página para su médica. Lo que toma, con la fracción de la meta en que va cada cosa. Los cinco datos con fecha. Lo de las escaleras. Y dos preguntas. ¿Se puede pasar el sacubitrilo con valsartán al segundo escalón? ¿Y después el bisoprolol, con control a las dos semanas?',
        'No subes nada tú. Pero sin esa hoja, la próxima consulta habría durado seis minutos y habría terminado en el sexto sello.',
        'Ese trabajo se ha estudiado. Al reunir veinticuatro ensayos, la atención farmacéutica mejoró la toma de los medicamentos, el conocimiento y la calidad de vida. **No logró demostrar menos muertes ni menos hospitalizaciones** [9]. Vale la pena saberlo. Lo que haces ayuda de verdad, y no hace falta exagerarlo.',
        'La médica contesta al otro día y pone cuatro citas en el calendario. En cada una sube una cosa y pide lo que corresponde. A los cuatro meses, Ubaldo está en la dosis completa del primero y en la mitad del segundo, sin mareos.',
        'Una tarde pasa sin fórmula, solo a saludar. Trae el maletín y la corbata torcida. Viene de La Candelaria, de una casa con un piano de cola al final de cuarenta y un escalones. Los contó. «Descansé en el veinte», aclara. «Pero el piano quedó en su tono».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Cuántas personas llegan a la dosis objetivo en un año',
      alt: 'Un año después de empezar, llegan a la dosis objetivo 28 de cada 100 con sacubitrilo con valsartán, 7 con betabloqueador y 5 con antagonista de la aldosterona.',
      eje: 'Personas en dosis objetivo a los 12 meses, por cada 100',
      barras: [
        { etiqueta: 'Sacubitrilo con valsartán', valor: 28.2, rotulo: '28,2', tono: 'normal' },
        { etiqueta: 'Betabloqueador', valor: 7.2, rotulo: '7,2', tono: 'alerta' },
        { etiqueta: 'Antagonista de la aldosterona', valor: 5.1, rotulo: '5,1', tono: 'alerta' },
      ],
      nota: 'Son datos de varios países, sin Colombia. Los iSGLT2 no aparecen porque tienen una sola dosis.',
      fuente: 'estudio EVOLUTION-HF, citado en la referencia 4.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Cinco datos y la clase que los explica',
      alt: 'Presión, pulso, potasio, creatinina y líquido: cada dato tiene un valor que deja avanzar, otro que obliga a parar y una clase en esta unidad.',
      columnas: ['Dato', 'Suele dejar avanzar', 'Obliga a parar y avisar', 'Se estudia en'],
      filas: [
        ['Presión sistólica', '100 o más, sin mareo', 'Mareo al pararse, caída o desmayo', 'Clase 16'],
        ['Pulso', '60 o más', 'Menos de 50 con síntomas', 'Clase 16'],
        ['Potasio', 'Menos de 5,0', 'Más de 5,5', 'Clases 19 y 21'],
        ['Creatinina', 'Estable', 'Sube más de 30 %', 'Clases 20 y 21'],
        ['Líquido', 'Peso estable, sin hinchazón', 'Dos kilos o más en dos días', 'Clases 17 y 18'],
      ],
      nota: 'Son valores de orientación para adultos con fracción de eyección reducida. No son un puntaje validado y no reemplazan el criterio de quien formula.',
      fuente: 'referencias 1 y 4.',
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: 'Una fórmula que llega igual por tercera vez',
      alt: 'Si falta una familia o la dosis sigue en el inicio sin una razón vigente, se reúnen los datos y se avisa a quien formula.',
      preguntas: [
        { pregunta: '¿Está cada una de las cuatro familias?', respuestas: [
          { cuando: 'Falta una', hacer: 'Pregunta por qué. Completar las familias va antes que subir una sola.', tono: 'alerta' },
          { cuando: 'Están todas', hacer: 'Compara cada dosis con su meta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Alguna sigue en la dosis de inicio?', respuestas: [
          { cuando: 'No', hacer: 'Entrega y confirma el próximo control.', tono: 'bien' },
          { cuando: 'Sí', hacer: 'Busca si hay una razón anotada.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Hay una razón, y todavía es cierta?', respuestas: [
          { cuando: 'Sí', hacer: 'Respétala y anota cuándo se vuelve a revisar.', tono: 'normal' },
          { cuando: 'No, o nadie sabe', hacer: 'Reúne los cinco datos y escríbele a quien formula.', tono: 'alerta' },
        ] },
      ],
      fuente: 'elaborado con las referencias 1 y 4.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'La pregunta que cambia la visita',
      texto: 'En lugar de «¿cómo te has sentido?», prueba con «¿qué has dejado de hacer?». Quien se cansa aprende a esquivar escaleras, y después dice con toda honestidad que está bien.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 4,
      pregunta: 'En la historia de una mujer dice «no tolera espironolactona». Fue hace once meses, cuando tuvo una gastroenteritis y el potasio le subió a 5,8. Hoy lo tiene en 4,4. ¿Qué haces con esa nota?',
      opciones: [
        { texto: 'La respetas, porque el medicamento ya le hizo daño una vez.', correcta: false, retro: 'El potasio subió durante una deshidratación, y eso ya pasó. Una nota sin fecha de revisión puede quitarle una familia para siempre.' },
        { texto: 'Le preguntas a su médico si es momento de volver a intentarlo.', correcta: true, retro: 'Así es. Era un «ahora no». Con el potasio en 4,4, quien formula puede reintentar con dosis baja y un control pronto [1].' },
        { texto: 'Le sugieres a ella que retome la caja que guardó en la casa.', correcta: false, retro: 'Reiniciar sin fórmula ni laboratorio repite el riesgo. El reintento se hace, pero con dosis, fecha y control definidos.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Un colega te dice: «Está demostrado que hay que llevar a todos al tope en dos semanas». ¿Qué le contestas?',
      opciones: [
        { texto: 'Que tiene razón, y que las visitas pueden esperar al tercer mes.', correcta: false, retro: 'El ensayo incluyó cuatro visitas en dos meses con examen y laboratorio [5]. Quitarle las visitas lo convierte en otra cosa.' },
        { texto: 'Que subir la dosis no sirve si la persona ya se siente bien.', correcta: false, retro: 'Sí sirve: hubo ocho personas menos por cada cien entre muertes y reingresos [5]. Sentirse bien no quiere decir que ya se alcanzó la protección.' },
        { texto: 'Que funcionó en un plan con visitas y laboratorio frecuentes.', correcta: true, retro: 'Correcto. Se probó un sistema de cuidado, no solo una dosis. En quien no puede volver a control, el ritmo es otro.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Compara una dosis con su meta', texto: 'Abre la ficha del carvedilol y busca la dosis de inicio y la que se persigue. Calcula en qué fracción va la próxima persona que atiendas.', boton: 'Ver carvedilol', ruta: '/vademecum/carvedilol' },
    { titulo: 'Mide lo que ya sabes', texto: 'Responde el examen de insuficiencia cardíaca antes de seguir con la unidad. Te mostrará dónde detenerte más.', boton: 'Ir al examen', ruta: '/examenes/examen-de-insuficiencia-cardiaca' },
  ],
  ejemploResuelto: {
    titulo: '¿Subir una dosis o completar lo que falta?',
    enunciado: 'Un hombre de setenta años con fracción de eyección de 33 % toma enalapril de 5 mg cada doce horas, carvedilol de 6,25 mg cada doce horas y espironolactona de 25 mg al día. Lleva diez meses igual. Presión de 116 sobre 70 sin mareo, pulso de 70, potasio de 4,7, creatinina estable y ningún edema.',
    pasos: [
      { titulo: 'Cuenta las familias', accion: 'Hay tres. Falta el inhibidor de SGLT2.', porque: 'Dosis bajas de las cuatro pueden proteger más que la dosis plena de una sola [1]. Lo que falta va primero.' },
      { titulo: 'Calcula en qué tramo va cada una', accion: 'Carvedilol: 6,25 entre 25 da la cuarta parte. Enalapril: su meta va de 10 a 20, así que está entre la cuarta parte y la mitad.', porque: 'Pasar de la mitad de la dosis se asoció con mejores resultados [7]. El carvedilol es el más atrasado.' },
      { titulo: 'Revisa los cinco datos', accion: 'Presión, pulso, potasio, creatinina y líquido: ninguno frena.', porque: 'Está dentro del perfil en el que casi siempre se puede avanzar [1].' },
      { titulo: 'Ordena la propuesta', accion: 'Primero, preguntar por el iSGLT2. En la misma nota, la subida del carvedilol como siguiente paso.', porque: 'El iSGLT2 no necesita escalones y casi no baja la presión. No estorba lo que viene después.' },
      { titulo: 'Pide una fecha', accion: 'Preguntas quién lo revisa y cuándo, y lo escribes en la nota.', porque: 'Sin responsable, la fórmula vuelve a quedarse quieta.' },
    ],
    conclusion: 'Primero se completa y luego se sube. Una sola nota puede llevar las dos cosas, en orden y con fecha.',
  },
  practica: {
    titulo: 'La nota para la doctora de Clemencia',
    objetivo: [1, 3],
    enunciado: 'Clemencia tiene cincuenta y nueve años y una fracción de eyección de 35 %. Desde hace ocho meses toma sacubitrilo con valsartán de 49 con 51 mg cada doce horas, metoprolol succinato de 25 mg, espironolactona de 25 mg y empagliflozina de 10 mg. Presión de 108 sobre 66 sin mareo, pulso de 82, potasio de 4,6, creatinina estable, sin edema. Dice que está bien, pero que ya no va a bailar.',
    preguntas: ['¿Qué medicamento está más lejos de su meta?', '¿Cuál de los cinco datos señala por dónde empezar?', 'Escribe la nota en cuatro líneas.'],
    pistas: ['La meta del metoprolol succinato es de 200 mg al día.', 'Uno de los datos está más alto de lo que esperarías con un betabloqueador bien dosificado.', 'Una buena nota trae qué toma, qué mediste, qué notaste y qué preguntas.'],
    solucion: [
      'El metoprolol succinato: 25 entre 200 es la octava parte. El sacubitrilo con valsartán va por la mitad.',
      'El pulso de 82. Deja espacio para subir el betabloqueador, y la presión de 108 invita a mover una sola cosa a la vez.',
      '«Clemencia, fracción de eyección de 35 %. Ocho meses con las mismas dosis; metoprolol succinato en 25 mg. Hoy: 108 sobre 66 sin mareo, pulso 82, potasio 4,6, sin edema. Dejó de bailar por cansancio. ¿Subimos el metoprolol y la controlamos en dos semanas?».',
      'La decisión es de la doctora. Tu nota hace que la tome con los datos en la mano.',
    ],
  },
  caso: {
    titulo: 'Tres kilos en cinco días',
    objetivo: [3, 4],
    contexto: 'Una mujer de sesenta y ocho años viene por su fórmula de siempre. Toma las cuatro familias en dosis de inicio, y pensabas escribirle a su médico para subir el betabloqueador. Presión de 112 sobre 70, pulso de 76, potasio de 4,6. En su libreta ves que subió tres kilos en cinco días. Tiene los tobillos hinchados y anoche durmió con tres almohadas.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Pides subir el betabloqueador, porque el pulso y la presión tienen espacio.', correcta: false, retro: 'Esos dos datos sí lo permiten, pero el quinto no. El betabloqueador no se sube mientras haya congestión [1].' },
      { texto: 'Esperas al próximo control, porque tres kilos pueden ser de la comida.', correcta: false, retro: 'Tres kilos en cinco días, con edema y ahogo al acostarse, son líquido hasta que se demuestre lo contrario. Esperar puede costarle una hospitalización.' },
      { texto: 'Avisas hoy mismo a su médico: primero hay que tratar el líquido acumulado.', correcta: true, retro: 'Correcto. Y si se ahoga en reposo, va a urgencias. La titulación no se cancela: queda para cuando esté seca, con fecha.' },
      { texto: 'Le recomiendas suspender el betabloqueador hasta que baje la hinchazón.', correcta: false, retro: 'Quitarlo de golpe puede empeorarla [1]. No se sube, pero tampoco se suspende por cuenta propia.' },
    ],
  },
  errores: [
    { error: 'Tomar la renovación de la fórmula como prueba de que todo va bien.', correccion: 'Una renovación solo dice que alguien firmó. Compara cada dosis con su meta y pregunta cuándo se movió por última vez.' },
    { error: 'Llevar una familia al tope mientras falta otra.', correccion: 'Primero se completan las cuatro en dosis que la persona tolere. Después se sube cada una [1].' },
    { error: 'Escribir «no tolera» sin decir qué pasó ni cuándo.', correccion: 'Anota el dato, la circunstancia y una fecha para revisar. Casi siempre es un «ahora no».' },
    { error: 'Ver la dosis objetivo como un examen que se aprueba o se pierde.', correccion: 'Es una meta. Quien llega a la mitad y la tolera ya recorrió un tramo importante [7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Alguien toma sacubitrilo con valsartán de 24 con 26 mg desde hace un año. ¿En qué tramo va?', respuesta: 'En la cuarta parte de la dosis objetivo, que es 97 con 103 mg dos veces al día. Hay que preguntar por qué no ha subido.' },
    { objetivo: 2, pregunta: '¿Qué mostró el ensayo de 2022 que subió las dosis en dos semanas?', respuesta: 'Ocho personas menos de cada cien entre muertes y reingresos por insuficiencia cardíaca a los seis meses. Fue con visitas y laboratorio frecuentes.' },
    { objetivo: 3, pregunta: 'Nombra los cinco datos que se miran antes de un cambio.', respuesta: 'Presión, sentado y de pie; pulso; potasio; creatinina comparada con la anterior; y líquido: peso, edema y ahogo al acostarse.' },
    { objetivo: 4, pregunta: '¿Cuál es la diferencia entre «ahora no» y «nunca»?', respuesta: 'La primera tiene una causa que puede pasar, como una diarrea, y necesita una fecha de revisión. La segunda es una contraindicación duradera, como el angioedema con sacubitrilo.' },
  ],
  resumen: [
    'Empezar no es lo mismo que tratar. La mayoría de las personas no llega a la dosis objetivo [2,3].',
    'Subir con visitas y laboratorio evitó ocho muertes o reingresos por cada cien personas en seis meses [5].',
    'Antes de cada cambio: presión, pulso, potasio, creatinina y líquido.',
    'Primero las cuatro familias, después las dosis. Y cada obstáculo, con fecha para revisarlo.',
    'Tú no subes la dosis. Consigues que quien formula tenga razones y datos para hacerlo.',
  ],
  referencias: [CRACIUN, CHAMP, RECOLFACA, GORI, STRONG, HEAAL, BIOSTAT, FENG, SCHUMACHER],
  keywords: ['titulación en insuficiencia cardíaca', 'dosis objetivo', 'inercia terapéutica', 'terapia fundamental', 'FEVI reducida', 'STRONG-HF', 'RECOLFACA', 'químico farmacéutico'],
};
