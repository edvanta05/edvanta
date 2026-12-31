/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo: Khan 2026 (caso de la tomografía), Gupta 2026 (caso de la
 *     encía), ficha de Tegretol en DailyMed (niveles, inhibidores, retiro,
 *     anticoagulantes) y Resolución 1478 de 2006 en el normograma del Invima.
 *   Solo resumen: GBD 2021, Pradilla 2003 (EPINEURO), Seppala 2018, Bosak 2019,
 *     Goldstein 2024, Acton 2024, Schubert 2026, O'Connor 1994, Losada-Camacho
 *     2022, Eshiet 2022 y Petrides 2025.
 *
 * EPINEURO se hizo entre 1995 y 1996: la clase dice la fecha. Otro artículo del
 * mismo estudio (Vélez 2006) da 11,3 por mil para epilepsia, no 10,3; se usó el
 * informe general. Los artículos 6 a 10 de la Resolución 1478 están derogados
 * por la Resolución 315 de 2020; aquí solo se citan los artículos 2 y 47.
 *
 * Anticoagulantes orales directos e inductores: la ficha pide evitar la mezcla,
 * los niveles bajan y las dos cohortes grandes no coinciden. Se dice así.
 * Rubiela y las demás personas de los casos son ficticias. Sin cálculos propios.
 */
import {
  ACTON, BOSAK, ESHIET, GBD, GOLDSTEIN, GUPTA, KHAN, LOSADA, OCONNOR, PETRIDES, PRADILLA,
  RES1478, SCHUBERT, SEPPALA, TEGRETOL,
} from './fuentes.mjs';

export default {
  titulo: 'Introducción al curso: el químico farmacéutico frente a la farmacología del SNC',
  estiloCitas: 'vancouver',
  duracion: 22,

  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Vamos a estudiar medicamentos que cambian cómo alguien se mueve, duerme, siente dolor o recuerda. Y vamos a hacerlo desde tu lugar: el del químico farmacéutico que recibe la fórmula, conoce la lista completa y nota lo que cambió. Para hoy no necesitas repasar nada. Trae solo tu costumbre de preguntar.',
  },
  objetivo: 'Al final de esta clase vas a tener cuatro preguntas para revisar cualquier medicamento del sistema nervioso central, y vas a saber cuándo un síntoma nuevo no es una enfermedad nueva, sino una fórmula que nadie miró completa.',
  gancho: {
    titulo: 'La modista que veía dos agujas',
    texto: 'Rubiela tiene 56 años y cose uniformes en Sogamoso. Toma carbamazepina de 400 mg, mañana y noche, y lleva doce años sin una crisis de epilepsia. Hoy entró a la farmacia apoyada en el brazo de su hijo. Desde ayer ve doble: «ensarto el hilo y hay dos agujas». Camina como si el piso se moviera. El hijo pide algo para el vértigo. Mientras busca la plata, suelta un dato sin importancia: hace cuatro días le mandaron claritromicina para una bronquitis. ¿Qué le vendes?',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/tomografia-normal-con-toxicidad-por-carbamazepina.webp', ancho: 1300, alto: 1520,
      alt: 'Tomografía de la cabeza en un corte horizontal. El hueso se ve blanco, el cerebro gris y parejo, sin manchas de sangre ni zonas oscuras de infarto.',
      pie: 'Una tomografía de la cabeza sin lesiones agudas. Es de una mujer de unos 50 años que llegó a urgencias viendo doble, mareada y sin equilibrio. Pensaron en un derrame. La explicación más probable no estaba en esta imagen, sino en su lista de medicamentos: tomaba carbamazepina y le habían agregado claritromicina [1]. Ojo: una tomografía normal no descarta por sí sola un infarto cerebral.',
      credito: { fuente: 'Khan AA, Ghani A, Khan M, et al. Cureus. 2026;18(10):e118547, figura 1', url: 'https://doi.org/10.7759/cureus.118547', licencia: 'CC BY 4.0', cambios: 'Recorte de los bordes.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/encia-agrandada-por-fenitoina.webp', ancho: 750, alto: 430,
      alt: 'Boca abierta vista de frente. La encía, roja y abultada, cubre parte de los dientes de arriba y de abajo.',
      pie: 'La encía de una joven de 21 años con epilepsia, después de 18 meses con fenitoína. Creció tanto que tapa parte de los dientes. Ella notó el cambio a los seis meses y consultó cuando ya le dolía al masticar [7]. También tomaba fenobarbital y tenía placa y sarro, que empeoran el problema. No es un efecto del cerebro, pero lo causa un medicamento que tomaba para el cerebro.',
      credito: { fuente: 'Gupta D, Chowdhary Z, Mehrotra S, et al. Cureus. 2026;18(1):e101660, figura 1', url: 'https://doi.org/10.7759/cureus.101660', licencia: 'CC BY 4.0', cambios: 'Recorte: se muestra solo la foto de arriba.' },
    },
  ],

  activacion: [
    { pregunta: '¿Cuántas personas en el mundo crees que viven con alguna enfermedad que afecta el sistema nervioso: una de cada cien, una de cada diez o casi la mitad?', respuesta: 'Casi la mitad: cuatro de cada diez. La cuenta incluye desde la migraña hasta las secuelas de un derrame. En la primera parte está el dato completo.' },
    { pregunta: 'Antes de leer: ¿qué une a la claritromicina de Rubiela con su carbamazepina?', respuesta: 'El hígado. Las dos pasan por la misma enzima. Guarda esa idea y mira en la lectura quién le estorba a quién.' },
  ],

  objetivos: [
    'Dimensionar cuántas personas viven con enfermedades del sistema nervioso en el mundo y en Colombia.',
    'Reconocer cuándo un síntoma neurológico nuevo puede venir de un medicamento.',
    'Aplicar cuatro preguntas a cualquier fármaco que actúe en el sistema nervioso central.',
    'Interpretar con prudencia la evidencia de una interacción y decidir a quién llamar.',
    'Ubicar cada tema del curso en sus cinco unidades.',
  ],

  conceptos: [
    { icono: 'Network', termino: 'Sistema nervioso central', definicion: 'El cerebro y la médula espinal. En este curso lo escribiremos SNC. Lo que queda por fuera, como los nervios de brazos y piernas, es el sistema nervioso periférico.' },
    { icono: 'Gauge', termino: 'Margen terapéutico estrecho', definicion: 'Poca distancia entre la concentración que sirve y la que intoxica. Con la carbamazepina, el rango habitual en adultos va de 4 a 12 microgramos por mililitro [2].' },
    { icono: 'RefreshCw', termino: 'Inductor e inhibidor enzimático', definicion: 'El inductor hace que el hígado elimine más rápido otros medicamentos. El inhibidor lo frena. La carbamazepina es inductora; la claritromicina, inhibidora [2].' },
    { icono: 'Lock', termino: 'Medicamento de control especial', definicion: 'El que contiene una sustancia sometida a fiscalización, por su riesgo de dependencia o abuso. En Colombia se reconoce por la franja violeta de la caja [3].' },
  ],

  mapa: {
    centro: 'El QF y el sistema nervioso central',
    ramas: [
      { titulo: 'Preguntar', icono: 'Search', nodos: ['Qué toca', 'Cómo llega', 'Con quién viaja', 'Qué cambió'] },
      { titulo: 'Sospechar', icono: 'AlertTriangle', nodos: ['Visión doble', 'Caídas', 'Sueño o confusión nuevos'] },
      { titulo: 'Decidir', icono: 'Route', nodos: ['Urgencias', 'Llamar a quien formuló', 'Seguimiento'] },
      { titulo: 'Aprender', icono: 'BookOpen', nodos: ['Bases y anestesia', 'Dolor', 'Epilepsia', 'Neurodegeneración', 'Migraña, esclerosis y músculo'] },
    ],
  },

  secciones: [
    {
      titulo: 'Más gente de la que parece',
      parrafos: [
        'Empecemos por el tamaño del asunto. En 2021, unas 3.400 millones de personas vivían con alguna condición que afecta el sistema nervioso. Son 43 de cada 100 habitantes del planeta [4]. Ningún otro grupo de enfermedades le quita más años de vida sana a la humanidad [4].',
        '¿Y en Colombia? El estudio grande que tenemos se llama EPINEURO. Entre 1995 y 1996, neurólogos evaluaron a casi 9.000 personas en cinco regiones. Por cada mil habitantes encontraron 71 con migraña, 13 con demencia, 10 con epilepsia y casi 5 con enfermedad de Parkinson [5].',
        'Tiene treinta años, así que tómalo como un piso y no como la foto de hoy. La población envejeció, y la demencia y el Parkinson crecen con la edad. Aun así, sirve para hacer una cuenta de mostrador. En un barrio de diez mil personas habría unas cien con epilepsia. Alguna compra en tu farmacia.',
        'Rubiela es una de ellas. Y su historia empieza donde empiezan casi todas: con un medicamento que lleva años funcionando bien.',
      ],
    },
    {
      titulo: 'Cuando el efecto se disfraza de enfermedad',
      parrafos: [
        'Piensa en un medicamento para la presión. Si se pasa de efecto, el tensiómetro lo dice. Con el sistema nervioso no hay un aparato así en la casa. Lo que falla se nota en la persona: camina raro, habla lento, se duerme en la mesa, olvida la olla en el fogón.',
        'Y todos esos signos tienen otro dueño a la mano. «Es la edad». «Es el estrés». «Será el oído». **El efecto del medicamento se parece tanto a una enfermedad que casi nadie lo busca en la caja.**',
        'Así pasó con una mujer real, en un caso publicado en 2026. Tomaba carbamazepina hacía décadas. Dos o tres días después de empezar claritromicina llegaron el vértigo y la visión doble. En urgencias pensaron en un derrame. Luego midieron la carbamazepina en la sangre: 18,6, cuando el máximo del laboratorio era 12. La suspendieron con vigilancia, en el hospital, y en 48 horas los síntomas se fueron [1].',
        'Las caídas son otro disfraz. En personas mayores, los antidepresivos, los antipsicóticos y las benzodiacepinas se asocian con más caídas [6]. Son estudios de observación: no prueban que el medicamento empuje a nadie. Pero obligan a revisar la fórmula después de cada golpe.',
        'Hay señales todavía más lejos del cerebro. La fenitoína, que se usa para la epilepsia, puede agrandar la encía hasta tapar los dientes [7]. Si la persona solo se lo cuenta al odontólogo, nadie une los puntos. Tú sí puedes.',
      ],
    },
    {
      titulo: 'Cuatro preguntas para todo el curso',
      parrafos: [
        'En este curso vas a conocer decenas de medicamentos. Para no perderte, hazles siempre las mismas cuatro preguntas.',
        '**Primera: ¿qué toca?** Todo fármaco actúa sobre algo: un receptor, un canal, una enzima. Si sabes qué toca, puedes anticipar qué alivia y qué daña. De eso trata la próxima clase.',
        '**Segunda: ¿cómo llega?** El cerebro tiene una barrera que no deja pasar a cualquiera. Un medicamento puede ser excelente y quedarse afuera. Otro puede entrar sin que lo invites. Eso lo veremos en la tercera clase.',
        '**Tercera: ¿con quién viaja?** Es la pregunta por la compañía, y es la más tuya. En una clínica de epilepsia en Polonia, cuatro de cada diez personas tomaban además otros medicamentos. De ellas, casi una de cada tres tenía una interacción posible de importancia mayor o moderada [8].',
        '**Cuarta: ¿qué cambió?** Qué cambió en la persona y qué cambió en la fórmula, y en qué orden. Aquí el calendario vale tanto como el laboratorio. Un síntoma que aparece días después de un medicamento nuevo merece una sospecha.',
        'Probemos con Rubiela. La carbamazepina llega bien al cerebro y lleva años haciendo su trabajo. Lo que cambió fue la compañía. El hígado la elimina con una enzima llamada CYP3A4, y la claritromicina frena justo esa enzima [2]. Misma tableta, misma hora, misma dosis. Y cada día, un poco más en la sangre.',
      ],
    },
    {
      titulo: 'Lo que baja en la sangre y lo que pasa en la vida',
      parrafos: [
        'Ahora demos vuelta a la interacción. La carbamazepina también le hace cosas a los demás. Acelera el hígado, y otros medicamentos se van antes de tiempo. Uno de esos grupos importa mucho: los anticoagulantes orales directos, como el apixabán y el rivaroxabán.',
        'La ficha de la carbamazepina pide evitar esa mezcla, en general [2]. ¿Se ve en la sangre? Sí. En un estudio de 203 personas, 36 de cada 100 que usaban un inductor tenían el anticoagulante por debajo del rango. Entre quienes no tomaban nada para la epilepsia, eran 11 de cada 100 [9].',
        'La pregunta difícil viene después: ¿eso termina en más trombos? Aquí los estudios grandes no se ponen de acuerdo. Uno de 2024, con unos 14.000 periodos de tratamiento en Estados Unidos, no encontró diferencia [10]. Otro de 2026, con más de 9.500 personas, sí: el riesgo fue cerca de un 55 % mayor con los inductores fuertes [11].',
        'El segundo estudio trae otra sorpresa. El levetiracetam, que no figura entre los inductores, también salió con más eventos [11]. O sea que la enzima no explica todo. Las personas que reciben cada medicamento son distintas, y ningún ajuste estadístico borra eso por completo.',
        '¿Qué haces mientras la ciencia discute? Lo prudente. No asustas a la persona ni le quitas nada. **Avisas a quien formuló, dices qué se sabe y qué no, y preguntas si hay una alternativa.** Esa forma de hablar, sin exagerar y sin callar, la vas a practicar en cada unidad.',
      ],
    },
    {
      titulo: '¿Cambia algo que estés tú?',
      parrafos: [
        'Hay una prueba hecha cerca de casa. Una investigadora de la Universidad Nacional de Colombia siguió durante seis meses a mujeres con epilepsia. A la mitad les ofreció atención farmacéutica: revisión de los medicamentos, educación, ayudas para no olvidar las dosis y control de los niveles en sangre [12].',
        'Al empezar, casi la mitad de las mujeres mostraba señales de depresión. En el grupo acompañado bajó a tres de cada diez. En el otro no se movió [12]. Fíjate en que no midieron tabletas entregadas. Midieron cómo se sentían.',
        'En el sur de Nigeria, otro ensayo comparó el cuidado de siempre con el mismo cuidado más un farmacéutico. A los seis meses, las crisis eran menos frecuentes y menos fuertes en el segundo grupo [13]. No era un estudio ciego: todos sabían quién recibía la ayuda.',
        'Seamos honestos con lo que falta. Una revisión que buscó este tipo de trabajos hasta 2023 encontró apenas cinco, con 457 personas en total [14]. Es una promesa con pocos datos, no una verdad cerrada. Quizá el próximo estudio salga de tu servicio.',
      ],
    },
    {
      titulo: 'El camino y el regreso a Sogamoso',
      parrafos: [
        'El curso tiene cinco unidades. La primera pone las bases y entra al quirófano, con los anestésicos. La segunda es la del dolor y los opioides. La tercera, la de la epilepsia. La cuarta acompaña al Parkinson y a las demencias. La quinta reúne la migraña, la esclerosis múltiple y los relajantes musculares. La salud mental tiene su propio espacio y no la trataremos aquí.',
        'Varios de estos medicamentos son de control especial. La norma colombiana pide que el director técnico pueda dar información oportuna, completa e independiente sobre ellos, con evidencia [3]. No basta con guardar la fórmula y llenar el libro. En la segunda unidad veremos cómo se hace.',
        '**Y ahora, Rubiela.** El químico farmacéutico no le vendió nada para el vértigo. Le preguntó tres cosas: qué día empezó la claritromicina, qué día empezó a ver doble y si le faltaba fuerza o le costaba hablar. El antibiótico iba primero, por tres días.',
        'Aun así, no le dijo «es la interacción, tranquila». No podía saberlo desde el mostrador. Alguien de 56 años que ve doble y pierde el equilibrio puede tener un derrame, y eso se descarta en urgencias. La mandó ese mismo día, con las dos cajas y una nota: carbamazepina hace años, claritromicina desde el lunes, visión doble desde el jueves. Pedir nivel de carbamazepina y sodio.',
        'Tampoco le pidió que dejara la carbamazepina. Un anticonvulsivo que se corta de golpe, sin supervisión, puede traer crisis que no paran [2]. Esa decisión se toma donde puedan vigilarla.',
        'La nota ocupaba tres renglones. En ella estaban las cuatro preguntas del curso, ya respondidas. Eso es lo que vas a aprender a escribir.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'grafico', despuesDe: 1,
      titulo: 'Personas con cada enfermedad por mil habitantes, Colombia, 1995-1996',
      alt: 'La migraña fue la más frecuente, con 71 personas por cada mil; le siguieron la enfermedad cerebrovascular con 20, la demencia con 13, la epilepsia con 10 y el Parkinson con casi 5.',
      eje: 'Personas afectadas por cada 1.000 habitantes. La línea es el intervalo de confianza del 95 %.',
      barras: [
        { etiqueta: 'Migraña', valor: 71.2, min: 65.5, max: 76.8, rotulo: '71,2 (65,5–76,8)', tono: 'alto' },
        { etiqueta: 'Enfermedad cerebrovascular', valor: 19.9, min: 14.3, max: 27.4, rotulo: '19,9 (14,3–27,4)', tono: 'normal' },
        { etiqueta: 'Demencia', valor: 13.1, min: 8.5, max: 19.3, rotulo: '13,1 (8,5–19,3)', tono: 'normal' },
        { etiqueta: 'Epilepsia', valor: 10.3, min: 8.5, max: 13.0, rotulo: '10,3 (8,5–13,0)', tono: 'normal' },
        { etiqueta: 'Enfermedad de Parkinson', valor: 4.7, min: 2.2, max: 8.9, rotulo: '4,7 (2,2–8,9)', tono: 'normal' },
      ],
      nota: 'El estudio también midió trastornos del desarrollo, neuropatía periférica y secuelas de trauma. Los datos tienen tres décadas.',
      fuente: 'estudio EPINEURO, Pradilla y colaboradores [5].',
    },
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'Las cuatro preguntas, aplicadas a Rubiela',
      alt: 'La carbamazepina toca canales de sodio, llega bien al cerebro, ahora viaja con claritromicina y el cambio en la persona apareció tres días después.',
      nodos: [
        { icono: 'Target', titulo: '¿Qué toca?', efecto: 'La diana', texto: 'La carbamazepina calma neuronas que disparan de más. En exceso, también frena el equilibrio y la mirada.', tono: 'normal' },
        { icono: 'DoorOpen', titulo: '¿Cómo llega?', efecto: 'La barrera', texto: 'Entra al cerebro sin problema. No es lo que cambió.', tono: 'bien' },
        { icono: 'Users', titulo: '¿Con quién viaja?', efecto: 'La compañía', texto: 'Con claritromicina, que frena la enzima que la elimina [2].', tono: 'alto' },
        { icono: 'CalendarClock', titulo: '¿Qué cambió?', efecto: 'El calendario', texto: 'Antibiótico el lunes, visión doble el jueves. El orden importa.', tono: 'alerta' },
      ],
      resultado: 'Sospecha razonable de toxicidad, que se confirma o se descarta en urgencias.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'Visión doble, marcha insegura o sueño extraño',
      texto: 'Si aparecen de repente, se valoran hoy, aunque sospeches de un medicamento. Un derrame y una intoxicación pueden verse iguales desde el mostrador. Tu aporte es que la persona llegue con la lista completa y las fechas.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Las cinco unidades del curso',
      alt: 'Tabla con las cinco unidades del curso, la pregunta de cada una y la decisión que vas a poder tomar.',
      columnas: ['Unidad', 'La pregunta que responde', 'Lo que vas a poder hacer'],
      filas: [
        ['1. Bases y anestésicos', '¿Qué tocan los fármacos del SNC y cómo entran?', 'Anticipar efectos y tener listo el rescate en el quirófano'],
        ['2. Dolor y opioides', '¿Cómo se alivia sin apagar la respiración?', 'Revisar dosis, rotaciones y medicamentos de control especial'],
        ['3. Epilepsia', '¿Por qué importan tanto los niveles y las interacciones?', 'Detectar mezclas peligrosas y cuidar el embarazo'],
        ['4. Parkinson y demencias', '¿Qué se gana y qué se complica con los años?', 'Ajustar horarios y encontrar medicamentos que confunden'],
        ['5. Migraña, esclerosis múltiple y espasticidad', '¿Cuándo tratar la crisis y cuándo prevenirla?', 'Reconocer el abuso de analgésicos y los riesgos de cada terapia'],
      ],
    },
  ],

  pausas: [
    {
      despuesDe: 2, objetivo: [1, 2],
      pregunta: 'Una señora de 74 años con zolpidem se ha caído dos veces este mes. La hija dice: «Es la edad, mi abuela era igual». ¿Qué haces con esa frase?',
      opciones: [
        { texto: 'La acepto: a los 74 años las caídas repetidas son esperables y no cambian la fórmula.', correcta: false, retro: 'La edad cuenta, pero no explica por qué empezó este mes. Aceptar la frase cierra la búsqueda antes de abrirla.' },
        { texto: 'La anoto y pregunto cuándo empezó el zolpidem, qué más toma y a qué hora se cae.', correcta: true, retro: 'Los medicamentos que actúan en el SNC se asocian con más caídas. Las fechas y las horas dirán si la sospecha se sostiene.' },
        { texto: 'La corrijo: le digo que la culpa es del zolpidem y que lo suspenda desde esta noche.', correcta: false, retro: 'Todavía no lo sabes, y no te corresponde suspenderlo. Primero reúne los datos y luego llama a quien lo formuló.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Un señor con fibrilación auricular toma apixabán. Hoy trae una fórmula nueva de carbamazepina. ¿Cuál mensaje al médico es el más honesto?',
      opciones: [
        { texto: '«Está demostrado que esta mezcla causa derrames, así que no la voy a entregar».', correcta: false, retro: 'No está demostrado: los dos estudios grandes no coinciden. Exagerar le quita peso a un aviso que sí es válido.' },
        { texto: '«Los estudios no se ponen de acuerdo; por ahora entrego la fórmula y no hay más que revisar».', correcta: false, retro: 'La duda sobre los trombos no borra el dato de la sangre ni la ficha, que pide evitar la mezcla. Callarlo también es un error.' },
        { texto: '«La carbamazepina baja el apixabán y su ficha pide evitarlos juntos. ¿Hay otra opción?».', correcta: true, retro: 'Dices lo que se sabe, citas la ficha y haces una pregunta que se puede responder hoy.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 3, titulo: 'Mira al otro protagonista', texto: 'La claritromicina interactúa con muchos medicamentos. Revisa la lista antes de la próxima fórmula.', boton: 'Ver claritromicina', ruta: '/vademecum/claritromicina' },
    { titulo: 'Practica con una persona con epilepsia', texto: 'Un caso para decidir qué preguntar, qué revisar y qué explicar en una consulta de epilepsia.', boton: 'Resolver el caso', ruta: '/casos-clinicos/epilepsia' },
  ],

  ejemploResuelto: {
    titulo: 'La siesta de don Evelio',
    enunciado: 'Don Evelio tiene 71 años y maneja una finca de aguacate en Fresno. Toma clonazepam por la noche hace años. La semana pasada le agregaron otro medicamento para un dolor de espalda, y su esposa no recuerda el nombre. Desde el sábado se duerme sentado y ayer se le cayó el pocillo de la mano. Ella pregunta si le puede dar vitaminas.',
    pasos: [
      { titulo: 'Primero, si está seguro ahora', accion: 'Preguntas si despierta fácil, si respira normal y si tiene la boca torcida o un brazo débil. Despierta bien, habla claro y respira tranquilo.', porque: 'Un sueño del que no se despierta, o la debilidad de un lado, son urgencia. Lo demás puede pensarse unos minutos.' },
      { titulo: 'Qué cambió', accion: 'Pides que mande una foto de la caja nueva. Es tramadol, desde el viernes. El sueño empezó el sábado.', porque: 'El orden de las fechas convierte un «está raro» en una sospecha con nombre.' },
      { titulo: 'Qué toca cada uno', accion: 'Reconoces dos medicamentos que calman el SNC, cada uno por su camino, y que se suman.', porque: 'Dos frenos distintos frenan más que uno. En la unidad del dolor verás por qué esta pareja preocupa tanto.' },
      { titulo: 'A quién le avisas', accion: 'Llamas hoy al médico que formuló el tramadol y le cuentas que ya tomaba clonazepam. Le pides definir qué hacer con la dosis de esta noche.', porque: 'Quien formuló quizá no sabía del clonazepam. Y el clonazepam de años no se corta de un día para otro por cuenta propia.' },
      { titulo: 'Qué se lleva la esposa', accion: 'Le escribes la señal de urgencias: si no despierta, respira muy lento o se pone morado. Y que hoy no maneje ni use el machete.', porque: 'La llamada al médico puede tardar. La persona que lo cuida tiene que saber qué no puede esperar.' },
    ],
    conclusion: 'No faltaban vitaminas. Faltaba que alguien supiera que las dos cajas estaban en la misma mesa de noche.',
  },

  practica: {
    titulo: 'Las encías de Yuliana', objetivo: [2, 3],
    enunciado: 'Yuliana tiene 19 años y estudia enfermería en Quibdó. Toma fenitoína desde hace un año y no ha vuelto a tener crisis. Pide un enjuague «bien fuerte» porque las encías le sangran y se le están metiendo entre los dientes. Está pensando en dejar la fenitoína unos días, «a ver si descansan».',
    preguntas: ['¿Cuál de las cuatro preguntas te da la primera pista?', '¿Qué le dices sobre dejar la fenitoína unos días?', '¿A quién la remites y con qué información?'],
    pistas: ['Pregúntate qué cambió y desde cuándo. ¿Coincide con algún medicamento?', 'Recuerda por qué a Rubiela nadie le pidió suspender la carbamazepina en el mostrador.'],
    solucion: [
      '**La pista está en el calendario.** Las encías cambiaron después de empezar la fenitoína, y este medicamento puede agrandarlas [7]. Pregunta el mes en que lo notó.',
      '**No debe dejarla por su cuenta.** Un anticonvulsivo que se suspende de golpe puede provocar crisis graves [2]. Se lo explicas sin regañar: la encía molesta, pero una crisis en la calle puede ser mucho peor.',
      '**Remites a dos personas.** A quien le formuló la fenitoína, para que valore si hay alternativa. Y a odontología, porque la placa empeora el problema. Le das una nota con la fecha de inicio, la dosis y el mes en que empezó el cambio.',
      'El enjuague puede acompañar. No es el tratamiento.',
    ],
  },

  caso: {
    titulo: 'Un antibiótico para doña Nubia', objetivo: [3, 4],
    contexto: 'Doña Nubia, de 63 años, toma carbamazepina y está bien. Hoy trae una fórmula de claritromicina por diez días, para una infección respiratoria. Todavía no ha tomado la primera tableta. No tiene síntomas neurológicos. El consultorio atiende el teléfono hasta las seis y son las cuatro. En una serie pequeña de cinco hombres que recibieron la misma mezcla, los niveles de carbamazepina subieron en todos, aunque les habían bajado la dosis entre 30 y 40 % [15].',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Entrego la claritromicina y le pido que tome la mitad de la carbamazepina mientras dura el antibiótico.', correcta: false, retro: 'Cambiar la dosis le toca al médico. Además, en la serie de cinco hombres bajarla un tercio no evitó que los niveles subieran.' },
      { texto: 'Llamo al consultorio antes de entregar, explico la interacción y pregunto por otro antibiótico.', correcta: true, retro: 'Es el mejor momento para actuar: antes de la primera tableta. Si no hubiera alternativa, el médico debe decidir la dosis y pedir niveles.' },
      { texto: 'Entrego las dos y le advierto que vuelva si ve doble o se marea al caminar.', correcta: false, retro: 'Avisar de las señales está bien, pero esperar a que aparezcan no. Hay dos horas para evitar el problema.' },
      { texto: 'No entrego la claritromicina y le sugiero esperar unos días a que la infección mejore sola.', correcta: false, retro: 'Dejarla sin tratamiento y sin avisar cambia un riesgo por otro. La salida es la llamada, no la negativa.' },
    ],
  },

  errores: [
    { error: 'Vender algo para el vértigo sin preguntar qué medicamento es nuevo.', correccion: 'Pregunta las fechas primero. En el caso publicado, los síntomas empezaron dos o tres días después del antibiótico [1].' },
    { error: 'Tranquilizar a la persona porque «es solo una interacción».', correccion: 'Desde el mostrador no se distingue una intoxicación de un derrame. Se remite hoy, con la lista y las fechas.' },
    { error: 'Pedirle que suspenda el anticonvulsivo hasta la cita.', correccion: 'El retiro brusco puede desencadenar crisis graves [2]. Lo decide quien la trata, y con vigilancia.' },
    { error: 'Presentar una interacción posible como un daño seguro.', correccion: 'Separa tres cosas: qué dice la ficha, qué pasa en la sangre y qué se ha visto en las personas. A veces no coinciden.' },
  ],

  comprueba: [
    { objetivo: 3, pregunta: '¿Cuáles son las cuatro preguntas del curso?', respuesta: 'Qué toca, cómo llega, con quién viaja y qué cambió.' },
    { objetivo: 1, pregunta: 'De cada mil personas en Colombia, ¿cuántas tenían epilepsia según EPINEURO?', respuesta: 'Cerca de diez. El estudio se hizo entre 1995 y 1996, así que la cifra de hoy puede ser distinta.' },
    { objetivo: 2, pregunta: '¿Por qué un efecto adverso en el SNC se confunde con una enfermedad?', respuesta: 'Porque se nota en la conducta: caminar raro, dormirse, olvidar. Casi siempre hay otra explicación a la mano, como la edad o el estrés.' },
    { objetivo: 3, pregunta: '¿Qué le hace la claritromicina a la carbamazepina?', respuesta: 'Frena la enzima CYP3A4, que la elimina. La misma dosis produce más nivel en la sangre.' },
    { objetivo: 4, pregunta: '¿Qué sabemos de los inductores con apixabán o rivaroxabán, y qué no?', respuesta: 'Bajan sus niveles, y la ficha de la carbamazepina pide evitar la mezcla. No es seguro cuánto aumentan los trombos: los estudios grandes no coinciden.' },
    { objetivo: 5, pregunta: '¿En qué unidad verás la demencia? ¿Y los relajantes musculares?', respuesta: 'La demencia, en la cuarta. Los relajantes musculares, en la quinta.' },
  ],

  resumen: [
    'Cuatro de cada diez personas en el mundo viven con alguna condición del sistema nervioso [4].',
    'El efecto adverso se disfraza de enfermedad. **Pregunta qué cambió y en qué orden.**',
    'Cuatro preguntas para todo fármaco: **qué toca, cómo llega, con quién viaja y qué cambió**.',
    'La carbamazepina y la claritromicina no se entregan juntas sin llamar a quien formuló.',
    'Di lo que se sabe y lo que no. Un aviso exagerado pierde fuerza; un aviso callado no ayuda a nadie.',
  ],

  referencias: [
    KHAN, TEGRETOL, RES1478, GBD, PRADILLA, SEPPALA, GUPTA, BOSAK, GOLDSTEIN, ACTON, SCHUBERT,
    LOSADA, ESHIET, PETRIDES, OCONNOR,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'capacitación en farmacología', 'farmacología del SNC',
    'interacción carbamazepina claritromicina', 'toxicidad por carbamazepina', 'atención farmacéutica en epilepsia', 'medicamentos de control especial Colombia',
    'epilepsia en Colombia', 'fenitoína y encías', 'medicamentos y caídas',
  ],
};
