/**
 * Orlinda y las demás personas de esta clase son ficticias.
 *
 * Fuentes abiertas el 22 y el 23-dic-2026 desde PubMed y PubMed Central.
 *   Texto completo: Minutolo 2023 (dosis y duración), Mannheimer 2021 (sodio), TIME 2022 (hora de la toma), y los informes de
 *     caso Gunter 2025, Chen EJ 2024, Parga 2025, Takahashi 2021 (indapamida) y Durai 2016 (clortalidona).
 *   Solo el resumen: Musini 2014 (Cochrane), BedMed 2025, Filippone 2020, Lin 2023 (NHANES), Pedersen 2018, Qiao 2024,
 *     Juurlink 2004 y Bisogni 2016 (litio).
 *   NO se pudieron abrir la ficha técnica, la consulta del INVIMA ni los originales de ESC 2024 y AHA/ACC 2025. La toma en la
 *     mañana, los controles a las tres o cuatro semanas y lo que se dice de embarazo y lactancia salen de la monografía del
 *     vademécum del sitio.
 *
 * Donde las fuentes no coinciden, la clase lo dice:
 *   Hora: la monografía dice «por la mañana». TIME y BedMed no vieron diferencia en infartos, derrames ni muertes. En TIME hubo
 *     algo más de visitas al baño en el grupo de la noche.
 *   Ojo: hay informes de cierre del ángulo en los primeros días. Qiao, con más de 700.000 personas, no vio más riesgo.
 *   Litio: Juurlink no encontró asociación independiente con tiazidas. Bisogni sí pone a algunos diuréticos entre los riesgos.
 *   Dosis: la monografía llega a 50 mg; Minutolo da 12,5 a 25.
 *
 * Los dos informes de pulmón son casos sueltos. Sirven para reconocerlo, no para decir qué tan frecuente es.
 *
 * Cálculos propios: 25 mg × 365 × 5,5 años = 50.188 mg. TIME: 40,0 − 36,4 = 3,6 personas más por cada 100.
 *   Práctica: 7 a. m. + 6 a 12 horas = 1 a 7 p. m.; 3 p. m. + 6 a 12 = 9 p. m. a 3 a. m.
 */
import { BEDMED, BISOGNI, CHENEJ, DURAI, FILIPPONE, GUNTER, JUURLINKLI, MANNHEIMER, MINUTOLO, NHANES, PARGA, PEDERSEN, QIAO, TAKAHASHI, TIAZIDAS, TIME } from './fuentes.mjs';

export default {
  titulo: 'Ficha: Hidroclorotiazida',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Última ficha. Son las tres de la mañana en un patio del Atlántico, hay un perro dormido en el camino y una señora que va por cuarta vez al baño. Todo empezó con una tableta chiquita y una hora mal escogida.' },
  objetivo: 'El objetivo de esta clase es que puedas entregar hidroclorotiazida con la hora y los exámenes bien puestos, sospechar un sodio bajo antes de que alguien culpe a la edad y reconocer tres sustos raros: el de la piel, el del ojo y el del pulmón.',
  gancho: {
    titulo: 'Algo para dormir',
    texto: 'Orlinda tiene setenta y un años y cose uniformes de colegio en Sabanalarga, en el Atlántico. Quiere algo para dormir, «pero suavecito». Hace tres semanas no pega el ojo. ¿No le da sueño? «Sueño sí me da. Es que me levanto cuatro veces al baño, y el baño está en el patio». Anoche tropezó con el perro. No se cayó porque alcanzó a agarrarse del lavadero. Le pides la lista. Hidroclorotiazida de veinticinco, desde hace tres semanas. «Me la tomo a las ocho de la noche, con las otras, para no olvidarme».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Una química farmacéutica le muestra un pastillero semanal a un grupo de personas mayores.',
      pie: 'Un pastillero con casilla de mañana y de noche resuelve muchas cosas. Primero hay que decidir en cuál va cada tableta.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/mano-con-reaccion-al-sol-e-hidroclorotiazida.webp', ancho: 600, alto: 621,
      credito: { fuente: 'Parga AD, Dubin C, Rudikoff D. Case Rep Dermatol Med. 2025;2025:4302190, figura 1', url: 'https://doi.org/10.1155/crdm/4302190', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dorso de una mano con ronchas rojas solo en las zonas de piel sin color, las más expuestas al sol.',
      pie: 'Mano de una persona con vitíligo que tomaba hidroclorotiazida. Las ronchas rojas salieron en la piel que no tiene color, la que menos se defiende del sol. También tomaba hidroxicloroquina y prednisona [12].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/radiografia-con-edema-pulmonar-por-hidroclorotiazida.webp', ancho: 750, alto: 750,
      credito: { fuente: 'Gunter MS, Velazco V, Neal T, et al. Cureus. 2025;17(12):e100353, figura 1', url: 'https://doi.org/10.7759/cureus.100353', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Radiografía de tórax con los dos pulmones velados de blanco por líquido, poco después de una dosis de hidroclorotiazida.',
      pie: 'Radiografía de una mujer de cincuenta años. Se ahogó treinta minutos después de su primera tableta de 25 mg. Las flechas marcan las zonas con líquido en los pulmones. Salió del hospital al día siguiente [13].',
    },
  ],
  activacion: [
    { pregunta: 'Una persona mayor pide algo para dormir. ¿Qué le preguntas antes de ofrecerle nada?', respuesta: 'Qué la despierta. No es lo mismo no tener sueño que levantarse a orinar.' },
    { pregunta: '¿Tomar más agua siempre ayuda cuando alguien usa un diurético?', respuesta: 'No siempre. Si el sodio está bajo, mucha agua lo baja más.' },
  ],
  objetivos: [
    'Escoger con la persona una hora de la toma y decir la dosis usual.',
    'Sospechar sodio bajo o potasio bajo y saber cuándo se piden los exámenes.',
    'Explicar el riesgo de la piel y reconocer un aviso en el ojo.',
    'Reconocer el ahogo que empieza poco después de la toma y evitar que se repita.',
    'Detectar la gota, el litio, el embarazo y la lactancia antes de entregar.',
  ],
  conceptos: [
    { icono: 'Droplets', termino: 'Hiponatremia', definicion: 'Sodio bajo en la sangre. Da náuseas, pasos torpes, confusión o caídas. En una persona mayor se confunde con la edad.' },
    { icono: 'Clock', termino: 'Nicturia', definicion: 'Levantarse a orinar de noche. A veces es la próstata o el azúcar. A veces es la hora de una tableta.' },
    { icono: 'Flame', termino: 'Fotosensibilidad', definicion: 'La piel reacciona al sol más de lo normal. Se ve en las partes descubiertas.' },
    { icono: 'Wind', termino: 'Edema pulmonar no cardíaco', definicion: 'Líquido en los pulmones sin que el corazón esté fallando. Puede causarlo un medicamento.' },
  ],
  mapa: {
    centro: 'Hidroclorotiazida',
    ramas: [
      { titulo: 'La toma', icono: 'Clock', nodos: ['12,5 a 25 mg al día', 'Mejor de día', 'Acordar la hora'] },
      { titulo: 'La sangre', icono: 'Droplet', nodos: ['Sodio', 'Potasio', 'Creatinina', 'A las 3 o 4 semanas'] },
      { titulo: 'La piel', icono: 'Flame', nodos: ['Manga larga y bloqueador', 'Costra que no sana', 'No soltarla de golpe'] },
      { titulo: 'Urgencias', icono: 'AlertTriangle', nodos: ['Confusión o caídas', 'Dolor de ojo', 'Ahogo tras la toma'] },
      { titulo: 'Preguntar', icono: 'Search', nodos: ['Gota', 'Litio', 'Embarazo y lactancia'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cuatro viajes al patio',
      parrafos: [
        'No le vendes nada para dormir. Una persona de setenta y un años, medio sedada, a oscuras y con un perro atravesado, es una caída anunciada.',
        'Sacas un papel y haces cuentas con ella. La hidroclorotiazida empieza a sacar orina a las dos horas, llega a su punto más alto entre las cuatro y las seis, y trabaja **entre seis y doce horas** [1]. Si la toma a las ocho de la noche, ¿a qué horas está trabajando? Orlinda cuenta con los dedos. «A la hora de los viajes».',
        '¿Entonces siempre va en la mañana? La ficha técnica dice que sí, y para evitar justo esto. Los estudios agregan un matiz. En el Reino Unido, más de veintiún mil personas se repartieron entre tomar sus tabletas de la presión en la mañana o en la noche. Al cabo de cinco años hubo **prácticamente los mismos infartos y derrames** [2]. Otro ensayo, en Canadá, encontró lo mismo, y tampoco vio más caídas en el grupo de la noche [3].',
        'O sea que la hora no protege ni daña al corazón. Decide la comodidad. Y en el estudio británico, quienes tomaban todo de noche se quejaron algo más de ir demasiado al baño, y movieron más veces la hora del diurético [2]. Para alguien con el baño en el patio, eso pesa.',
        'Le propones pasarla para la mañana, con el café. Ella pregunta por las bodas, que tiene una el sábado. Buena pregunta. Ese día puede tomarla cuando vuelva, si es temprano. **Un cambio de hora se conversa**. No se impone, porque lo que no cabe en la vida de alguien no se toma.',
      ],
    },
    {
      titulo: 'Chiquita y suficiente',
      parrafos: [
        'La dosis de hoy es baja: entre **doce y medio y veinticinco miligramos** al día [1]. Hay cajas y fichas que llegan a cincuenta. Subir tanto baja un poco más la presión, pero también arrastra más potasio [4]. Por eso casi siempre se prefiere sumar otra familia.',
        'Rara vez viaja sola. La vas a ver pegada al losartán, al enalapril o al valsartán en la misma tableta. Tiene sentido: el compañero guarda el potasio que ella bota. En una encuesta de Estados Unidos, el potasio bajo fue mucho menos frecuente en quienes usaban la combinación fija que en quienes la tomaban suelta. En total, le pasó a **una de cada ocho personas** que la usaban [5].',
        'Eso trae una trampa. ¿Sabe la persona que la tableta combinada ya la contiene? Lee el rótulo hasta el final, donde aparece el segundo nombre. Y pregunta si en la casa hay otra caja suelta.',
        'El efecto completo sobre la presión tarda de tres a cuatro semanas, según la ficha. Antes de ese plazo nadie debería declararla inútil. La discusión sobre si la clortalidona es mejor tiene su propia clase en la unidad tres.',
      ],
    },
    {
      titulo: 'La cabeza de algodón',
      parrafos: [
        'Ya tienes resuelta la noche. ¿Cierras el caso? Haz una pregunta más: «¿Y de día cómo se ha sentido?».',
        'Orlinda se demora en contestar. «Rara. Como con la cabeza de algodón. Ayer cosí dos mangas al revés, y yo llevo cincuenta años cosiendo mangas». Tiene náuseas en la mañana. Con el calor, su hija le dijo que tomara mucha agua, y ella obedece. Una jarra entera.',
        'Tres semanas de diurético, mujer, más de setenta años, náuseas, errores que no son de ella y mucha agua. Eso se llama **sodio bajo hasta que se demuestre otra cosa**.',
        'En Suecia compararon a más de once mil personas hospitalizadas por sodio bajo con otras de su misma edad. Al empezar una tiazida, el riesgo se disparaba. Pasados tres meses era mucho menor, aunque nunca volvió del todo a lo normal [6]. Es raro, cerca de uno de cada ochocientos que empiezan. Y no todos avisan pronto: muchos casos se descubren después de meses o años [7].',
        '¿Quién va primero en la lista de vigilancia? Las personas mayores y las mujeres, y quizá quienes pesan poco [7]. ¿Cómo se arregla? Se suspende la tiazida y se corrige el sodio despacio, con vigilancia. Más agua no ayuda: **lo diluye más**. Las bebidas hidratantes de la tienda tampoco lo corrigen, porque son sobre todo agua.',
        'Por eso esta tableta sale con fecha de laboratorio. Sodio, potasio y creatinina antes de empezar, y otra vez a las tres o cuatro semanas. A Orlinda nadie se los había pedido.',
      ],
    },
    {
      titulo: 'Sol en la piel, sombra en el ojo',
      parrafos: [
        'En el Atlántico hay que hablar del sol. La hidroclorotiazida vuelve la piel más sensible. Con los años eso se suma. En Dinamarca vieron que quienes habían tomado mucha, el equivalente a veinticinco miligramos diarios por más de cinco años, tenían unas **cuatro veces más riesgo** de un tipo de cáncer de piel, el escamocelular [8]. Es un cáncer tratable cuando se ve a tiempo.',
        '¿Se le dice a la gente? Sí, con un oficio y no con un susto. Manga larga, sombrero, bloqueador. Mirarse la cara, las orejas y las manos una vez al mes. **Una costra que no sana en semanas la ve un médico.** Y nadie deja la tableta sin hablarlo, porque una presión suelta hace daño antes que una mancha.',
        'El ojo es otra historia. Hay informes de personas que, a los pocos días de empezar un diurético de este grupo, amanecen con visión borrosa y dolor. Le pasó a una mujer con indapamida, a los tres días [9]. Y a un hombre de setenta y un años con clortalidona, en la primera semana [10]. El ojo se hincha por dentro y sube la presión. Al suspender la tableta y tratarlos, mejoraron.',
        '¿Es frecuente? Un estudio con más de setecientas mil personas buscó ese aumento con las tiazidas y no lo encontró [11]. Así que es muy raro. Pero cuando pasa, las horas cuentan. **Dolor de ojo y visión borrosa en los primeros días: urgencias**, con la caja en la mano.',
      ],
    },
    {
      titulo: 'Media hora después de la tableta',
      parrafos: [
        'Es el más raro de todos. Y si nadie lo reconoce, se puede repetir.',
        'Una mujer de cincuenta años se tomó su primera hidroclorotiazida. A la media hora no podía respirar. En urgencias le vieron los pulmones llenos de líquido y pensaron en una infección. Al día siguiente estaba bien [13]. A un hombre de setenta y tres le pasó a las dos horas y media de tomar losartán con hidroclorotiazida. Después siguió con losartán solo y **no volvió a pasarle** [14].',
        '¿Qué los une? El reloj. Ahogo, a veces con fiebre o presión baja, minutos u horas después de la tableta. Parece neumonía, se trata como neumonía y mejora rápido, quizá porque en el hospital nadie le dio la tableta. Luego vuelve a la casa, abre la caja y se la toma otra vez.',
        'Tu pregunta puede romper ese círculo: **«¿A qué hora se tomó la tableta y a qué hora empezó el ahogo?»**. Si fueron minutos u horas, va a urgencias con el dato escrito. Y si se confirma, no vuelve a recibir una tiazida.',
        'Quedan las preguntas de siempre. ¿Ha tenido **gota**? Sube el ácido úrico, hasta un tercio más [1]. ¿Toma **litio**? Aquí los estudios no coinciden. Uno en personas mayores no encontró que las tiazidas subieran las intoxicaciones [15]. Una revisión sí pone a algunos diuréticos en la lista de riesgo y pide medir los niveles [16]. Ante la duda, se mide. ¿Está en embarazo o dando pecho? La ficha técnica pide evitarla en los dos casos. Llamas antes de entregar.',
      ],
    },
    {
      titulo: 'Las mangas al derecho',
      parrafos: [
        'Orlinda sale de la farmacia directo a urgencias, con su hija y con una hoja. En la hoja van tres renglones: hidroclorotiazida de veinticinco desde hace veintidós días, una jarra de agua al día, y desde ayer torpe y con náuseas. No le das nada para dormir. Le pides que no siga tomando agua por obligación, solo con sed. Y quedas en llamar a la hija a las cinco.',
        'En urgencias el sodio sale en **ciento veinticuatro**. Lo normal empieza en ciento treinta y cinco. La dejan hospitalizada, le suspenden la hidroclorotiazida y lo corrigen poco a poco. A los tres días sale con amlodipino, un control en una semana y una nota en la historia: no volver a usar tiazidas en ella sin pensarlo muy bien. Es lo que recomiendan quienes estudian estos casos: primero se retira la causa [7].',
        'Piensa en lo cerca que estuvo de irse con unas gotas para dormir. Mover la tableta para la mañana habría arreglado las noches. **No habría arreglado la cabeza.** Por eso valió la pena la pregunta de más.',
        'Vuelve en diciembre a contarte que duerme de corrido. Trae un delantal para ti, con tu nombre bordado. Lo revisas por el derecho y por el revés, muy serio, y ella se ríe. El perro sigue durmiendo en el camino del baño. Ahora tiene un collar de esos que brillan en la oscuridad.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1,
      titulo: 'Una tableta a las ocho de la noche',
      alt: 'Tomada a las 8 de la noche, trabaja toda la noche. Tomada a las 7 de la mañana, termina antes de acostarse.',
      hitos: [
        { cuando: '8 p. m.', titulo: 'La toma', texto: 'Con las otras tabletas de la noche.', tono: 'normal' },
        { cuando: '10 p. m.', titulo: 'Empieza', texto: 'Primer viaje al baño.', tono: 'alerta' },
        { cuando: '12 a 2 a. m.', titulo: 'Punto más alto', texto: 'Las horas de sueño profundo y de pasos dormidos.', tono: 'alto' },
        { cuando: '2 a 8 a. m.', titulo: 'Se va apagando', texto: 'El efecto dura de 6 a 12 horas [1].', tono: 'alerta' },
      ],
      nota: 'Si la toma pasa a las 7 de la mañana, el efecto termina entre la 1 de la tarde y las 7 de la noche.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Lo que baja y lo que sube en la sangre',
      alt: 'La hidroclorotiazida baja el sodio y el potasio y sube el ácido úrico. Cada cambio tiene una señal que se puede preguntar.',
      columnas: ['Qué cambia', 'Cómo se nota', 'Qué haces'],
      filas: [
        ['Sodio, baja', 'Náuseas, confusión, pasos torpes, caídas', 'Urgencias ese día [6]'],
        ['Potasio, baja', 'Calambres, debilidad, palpitaciones', 'Pedir examen; con palpitaciones o desmayo, urgencias'],
        ['Ácido úrico, sube', 'Dedo gordo rojo y muy doloroso', 'Avisar al médico; no darle antiinflamatorio sin preguntar'],
      ],
      nota: 'Sodio, potasio y creatinina se miden antes de empezar y a las 3 o 4 semanas, según la monografía del vademécum. Después, según la persona.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Riesgo de hospitalización por sodio bajo',
      alt: 'Comparado con no tomar tiazidas, el riesgo es 48 veces mayor al empezar y casi 3 veces mayor después de tres meses.',
      eje: 'Cuántas veces el riesgo de quien no toma una tiazida',
      barras: [
        { etiqueta: 'Sin tiazida', valor: 1, rotulo: '1', tono: 'normal' },
        { etiqueta: 'Después de 13 semanas', valor: 2.9, rotulo: '2,9', tono: 'alerta' },
        { etiqueta: 'Al empezar', valor: 48, rotulo: '48', tono: 'alto' },
      ],
      nota: 'Es un riesgo comparado. En números absolutos fue cerca de 1 de cada 800 personas que empezaron.',
      fuente: 'Mannheimer y colaboradores, referencia 6.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'No es la edad',
      texto: 'Una persona mayor que empezó un diurético y se confunde, se cae o vomita necesita un sodio ese mismo día.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Hidroclorotiazida de un vistazo',
      alt: 'Resumen de dosis, hora, exámenes, piel, ojo, pulmón y preguntas previas de la hidroclorotiazida.',
      columnas: ['Qué necesitas saber', 'Respuesta corta'],
      filas: [
        ['Dosis usual', '12,5 a 25 mg al día [1]'],
        ['Hora', 'De día, para no orinar de noche. No cambia los infartos [2,3]'],
        ['Exámenes', 'Sodio, potasio y creatinina antes y a las 3 o 4 semanas'],
        ['Piel', 'Protegerse del sol y revisar costras [8]'],
        ['Buscar en el rótulo', 'Las letras HCT de las combinaciones'],
        ['Preguntar', 'Gota, litio, embarazo, lactancia'],
        ['Urgencias', 'Confusión, dolor de ojo, ahogo después de la toma'],
        ['No vuelve a usarla', 'Quien tuvo líquido en el pulmón por ella [13]'],
      ],
      nota: 'Las indicaciones y presentaciones vigentes se confirman en la consulta del INVIMA.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un señor toma losartán con hidroclorotiazida en una sola tableta, en la mañana. Su vecino le dijo que de noche «protege más el corazón». Él duerme muy bien. ¿Qué le dices?',
      opciones: [
        { texto: 'Que la pase a la noche, porque así evita infartos.', correcta: false, retro: 'Dos ensayos grandes no vieron esa ventaja. Y podría perder su buen sueño.' },
        { texto: 'Que la deje en la mañana, si ahí le funciona y no la olvida.', correcta: true, retro: 'Eso es. El corazón queda igual con las dos horas. Lo que decide es la comodidad y que la tome.' },
        { texto: 'Que tome media en la mañana y media en la noche.', correcta: false, retro: 'No hay motivo para partirla, y agrega un diurético de noche que hoy no tiene.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una mujer de 78 años empezó hidroclorotiazida hace doce días. Su hijo cuenta que está «despistada» y vomitó dos veces. Quiere comprarle suero y vitaminas. ¿Qué haces?',
      opciones: [
        { texto: 'La envías hoy a urgencias con la fecha en que empezó la tableta.', correcta: true, retro: 'Correcto. Puede ser sodio bajo. Se mide y se corrige en el hospital, no con líquidos en la casa.' },
        { texto: 'Le das el suero y le pides que tome bastante agua hasta mañana.', correcta: false, retro: 'Si el sodio está bajo, mucha agua lo diluye más. Y se pierde un día.' },
        { texto: 'Le explicas que a esa edad es normal y le ofreces las vitaminas.', correcta: false, retro: 'Un cambio de doce días no es la edad. Es algo nuevo, igual que la tableta.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un pescador de 63 años lleva nueve años con hidroclorotiazida. Tiene una costra en la oreja desde hace dos meses. ¿Cuál es la mejor respuesta?',
      opciones: [
        { texto: 'Venderle una crema antibiótica y pedirle que se tape la oreja.', correcta: false, retro: 'Dos meses ya son demasiados para una crema más. Hay que mirarla.' },
        { texto: 'Decirle que bote la tableta hoy, porque produce cáncer.', correcta: false, retro: 'Soltarla sin plan le sube la presión, y la costra sigue ahí sin que nadie la examine.' },
        { texto: 'Pedirle cita para que le examinen la piel y avisar a su médico.', correcta: true, retro: 'Eso es. Un médico mira la costra, y otro revisa si conviene cambiar el diurético. Mientras tanto, sombrero y su tableta.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Revisa los controles', texto: 'Busca en la monografía cuándo se piden los exámenes y qué se mira en cada uno.', boton: 'Ver hidroclorotiazida', ruta: '/vademecum/hidroclorotiazida' },
    { titulo: 'Reporta una reacción rara', texto: 'Practica con el examen de farmacovigilancia cómo se registra un caso como el del pulmón.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'La vista de Curumaní a Barranquilla',
    enunciado: 'Fredesvinda tiene cincuenta y cuatro años y maneja un bus de Curumaní a Barranquilla. El lunes empezó hidroclorotiazida. Hoy es jueves. Pide unas gotas lubricantes: desde anoche ve borroso de lejos, le duelen los dos ojos y las luces de los carros le hacen un aro. «Será el aire acondicionado».',
    pasos: [
      { titulo: 'Pon las fechas juntas', accion: 'Tableta nueva el lunes, ojos el miércoles en la noche. Tres días.', porque: 'En los casos publicados, los síntomas llegaron en los primeros días.' },
      { titulo: 'Busca las señales de peligro', accion: 'Dolor, visión borrosa y aros en las luces, en los dos ojos.', porque: 'El ojo seco arde. No hace aros ni duele así.' },
      { titulo: 'No vendas las gotas', accion: '«Esto no es resequedad. Hay que medirle la presión del ojo hoy».', porque: 'Unas gotas que alivian un rato pueden costar visión.' },
      { titulo: 'Remite con el dato', accion: 'Escribes: «Hidroclorotiazida desde el lunes, posible cierre del ángulo». Va acompañada y sin manejar.', porque: 'La historia del medicamento cambia el tratamiento.' },
      { titulo: 'Avisa a quien formuló', accion: 'Le cuentas lo ocurrido y le pides definir la presión sin la tiazida.', porque: 'El ojo no puede esperar, y la hipertensión tampoco se queda sola.' },
    ],
    conclusion: 'Le encontraron la presión alta en los dos ojos, le suspendieron la tableta y a la semana veía bien. Es muy raro. Quizá no lo veas nunca. Por eso conviene haberlo pensado una vez.',
  },
  practica: {
    titulo: 'El que duerme de día',
    objetivo: [1, 5],
    enunciado: 'Obdulio, de cincuenta y seis años, es vigilante nocturno en Usiacurí. Trabaja de diez de la noche a seis de la mañana y se acuesta a las siete. Le dijeron «el diurético, siempre a las siete de la mañana», y él cumple. Se levanta tres veces a orinar y vive cansado. Además, el año pasado tuvo un ataque de gota. Está en 134 sobre 82.',
    preguntas: ['¿Entre qué horas está trabajando su tableta?', '¿Qué hora le propondrías?', '¿Qué haces con el antecedente de gota?', '¿Qué exámenes preguntas?'],
    pistas: ['Suma de seis a doce horas a las siete de la mañana.', '«En la mañana» quiere decir cuando uno se despierta.', 'La gota no se resuelve en el mostrador, pero se cuenta.'],
    solucion: [
      'De siete de la mañana hasta entre la una y las siete de la noche. Justo mientras duerme.',
      'Al levantarse, hacia las tres de la tarde. El efecto cae cuando está despierto. En la garita hay baño, y eso se lo preguntas antes. Los estudios no vieron que la hora cambie infartos ni derrames.',
      'Se lo cuentas a su médico, porque el diurético sube el ácido úrico. Él decide si conviene otro medicamento. Obdulio no la suspende por su cuenta y no toma antiinflamatorios sin preguntar.',
      'Sodio, potasio, creatinina y ácido úrico. Si no tiene ninguno desde que empezó, los pides en la misma llamada.',
    ],
  },
  caso: {
    titulo: 'La segunda neumonía',
    objetivo: [4],
    contexto: 'Alcira, de sesenta años, estuvo hospitalizada en marzo por «neumonía». Se había ahogado una hora después de su primera hidroclorotiazida, y al otro día ya estaba bien. En junio la retomó, porque le sobró casi toda la caja. A la hora y media volvió el ahogo, con escalofrío. Hoy, dos días después, se siente bien y viene a comprar otra caja.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Se la vendes y le recomiendas la vacuna del neumococo, por las dos neumonías.', correcta: false, retro: 'La vacuna puede tocarle por edad. Pero dos ahogos con el mismo reloj no son mala suerte.' },
      { texto: 'No se la entregas, llamas a su médico con las dos horas y reportas el caso.', correcta: true, retro: 'Correcto. Dos veces, poco después de la tableta, y mejoría rápida. Necesita otro tratamiento, una nota en su historia y un reporte de farmacovigilancia.' },
      { texto: 'Le sugieres tomar la mitad y sentarse a esperar si le vuelve el ahogo.', correcta: false, retro: 'Una tercera vez puede ser grave. No se prueba con alguien que ya reaccionó dos veces.' },
      { texto: 'Se la cambias por la de losartán con hidroclorotiazida, que es más suave.', correcta: false, retro: 'Trae la misma hidroclorotiazida. Por eso se leen las letras HCT.' },
    ],
  },
  errores: [
    { error: 'Vender algo para dormir sin preguntar qué despierta a la persona.', correccion: 'Si es la orina, se mira la hora del diurético y se busca qué más pasa.' },
    { error: 'Recomendar mucha agua a quien está torpe y con náuseas.', correccion: 'Con el sodio bajo, el agua lo empeora. Primero el examen, ese mismo día.' },
    { error: 'Decir «esa pastilla da cáncer» y nada más.', correccion: 'El riesgo crece con años de uso y sol. Se protege la piel, se revisa y el cambio se habla con el médico.' },
    { error: 'Tratar el ahogo como neumonía y dejar la caja en la casa.', correccion: 'Pregunta a qué hora fue la tableta. Si se confirma, no vuelve a tomar una tiazida.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dosis se usa hoy y a qué hora conviene?', respuesta: 'Entre doce y medio y veinticinco miligramos, de día. La hora se acuerda según el sueño y el trabajo de la persona.' },
    { objetivo: 1, pregunta: '¿Tomarla de noche evita infartos?', respuesta: 'No. Dos ensayos grandes no vieron diferencia entre mañana y noche.' },
    { objetivo: 2, pregunta: '¿Qué hace pensar en sodio bajo?', respuesta: 'Náuseas, confusión, pasos torpes o caídas, sobre todo en una persona mayor que empezó el diurético hace poco.' },
    { objetivo: 3, pregunta: '¿Qué le enseñas sobre la piel?', respuesta: 'A protegerse del sol, a mirarse cada mes y a consultar por una costra que no sana. Y a no soltar la tableta sin hablar.' },
    { objetivo: 4, pregunta: '¿Qué pregunta une el ahogo con la tableta?', respuesta: 'A qué hora la tomó y a qué hora empezó el ahogo.' },
    { objetivo: 5, pregunta: '¿Qué cuatro cosas preguntas antes de entregarla?', respuesta: 'Si ha tenido gota, si toma litio, si está en embarazo y si está dando pecho.' },
  ],
  resumen: [
    'De doce y medio a veinticinco miligramos al día. De día, a una hora que le sirva a la persona.',
    'Sodio, potasio y creatinina antes de empezar y a las tres o cuatro semanas.',
    'Mayor, confundida y con diurético nuevo: urgencias y un sodio. No más agua.',
    'Piel con sombra y revisión. Dolor de ojo en los primeros días: urgencias.',
    'Ahogo poco después de la tableta: puede ser ella. Si se confirma, nunca más una tiazida.',
  ],
  referencias: [MINUTOLO, TIME, BEDMED, TIAZIDAS, NHANES, MANNHEIMER, FILIPPONE, PEDERSEN, TAKAHASHI, DURAI, QIAO, PARGA, GUNTER, CHENEJ, JUURLINKLI, BISOGNI],
  keywords: ['hidroclorotiazida', 'hidroclorotiazida 25 mg', 'hidroclorotiazida 12,5 mg', 'hidroclorotiazida para qué sirve', 'hidroclorotiazida a qué hora se toma', 'hidroclorotiazida de noche', 'hidroclorotiazida sodio bajo', 'hidroclorotiazida potasio', 'hidroclorotiazida cáncer de piel', 'hidroclorotiazida gota', 'hidroclorotiazida edema pulmonar', 'hidroclorotiazida litio', 'losartán hidroclorotiazida'],
};
