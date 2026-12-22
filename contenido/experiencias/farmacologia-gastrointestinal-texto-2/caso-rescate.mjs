/**
 * Caso de estudio construido. Fidelina, Ezequiel y Evangelina son ficticios.
 *
 * Fuentes abiertas en PubMed y PubMed Central el 22-dic-2026.
 *   Texto completo: consenso de Medio Oriente (2025), consenso brasileño (2026),
 *     Primer de Nature Reviews (2023), registro europeo Hp-EuReg (2024), Pereira y
 *     Manizales (2024) y Fundación Santa Fe de Bogotá (2019).
 *   Solo resumen: guía del ACG (2024), interacciones de las tetraciclinas (1976),
 *     tetraciclina con café y té con leche (1997), metronidazol y alcohol (2026),
 *     ensayo colombiano de rescate (2026), cohorte de Cartagena (2026),
 *     dispensación en Colombia (2022), levofloxacino en Bogotá (2016).
 *   De esos artículos solo se cita lo que dice el resumen.
 *
 * El ensayo colombiano de rescate usó doxiciclina con amoxicilina y bismuto: no es
 * la cuádruple clásica con tetraciclina y metronidazol que recibe Fidelina. Su
 * resumen da 90,1 % para 119 de 131, que son 90,8 %; aquí se usa el 90,1 % publicado.
 *
 * Cálculos propios:
 *   Ejemplo: de 5:30 a 9:00 hay 3 h 30 min; de 9:00 a 12:00, 3 h; de 12:00 a 15:30,
 *     3 h 30 min; de 15:30 a 19:00, 3 h 30 min.
 *   Línea de tiempo: día 14 + 28 = día 42; 42 − 14 = día 28.
 *   Práctica: 2 × 3 × 14 = 84 cápsulas de amoxicilina de 500 mg; 3 × 14 = 42 de IBP.
 *   Cartagena: 94,5 − 61,5 = 33 puntos.
 */
import { HPEUREG, BRASIL5, MEDIO_ORIENTE, PEREIRA, BOGOTA_FSFB, QUELACION, CAFE_CON_LECHE, ACG_PYLORI, BOGOTA_LEVO, RESCATE_COL, CARTAGENA, PRIMER, ALCOHOL, DISPENSACION } from './fuentes.mjs';

export default {
  titulo: 'Caso clínico: fracaso de la triple terapia y rescate con cuádruple con bismuto',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Hoy no vamos a estudiar un tema: vamos a acompañar a una persona durante seis semanas. Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Es un caso construido, así que Fidelina no existe. Pero sus dudas sí, y las vas a oír muchas veces. Ya le falló un tratamiento. Tiene en la mano el segundo. Lo que ocurra en ese mostrador puede decidir si habrá un tercero.' },
  objetivo: 'Hoy buscamos que puedas investigar por qué falló un tratamiento contra H. pylori, revisar si el rescate es el adecuado y armar con la persona un horario que pueda cumplir. También que sepas qué efectos esperar y cuándo pedir la prueba de control.',
  gancho: {
    titulo: 'El segundo papel',
    texto: 'Fidelina vende tinto en el terminal de Tunja desde las cuatro de la mañana. Tiene 58 años, dos termos y una clientela que la saluda por el nombre. Hace tres meses se tomó un tratamiento para la bacteria del estómago. Hoy trae el resultado de la prueba de aliento: positivo. «Todavía la tengo», dice, y deja el papel sobre el mostrador como quien entrega una mala nota. Debajo hay una fórmula nueva, con cuatro medicinas y catorce días. La mira, te mira y baja la voz para que no la oiga el de atrás. «Yo me lo tomé juiciosa. ¿Será que esto sí sirve, o me van a tener de tratamiento en tratamiento?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Una profesional muestra un pastillero de varios compartimientos a un grupo de personas sentadas alrededor de una mesa.',
      pie: 'Catorce días con cuatro medicinas no se explican de afán. Se organizan con la persona, sobre la mesa.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/helicobacter-tres-antibioticos-en-placa.webp', ancho: 763, alto: 234,
      alt: 'Tres placas de cultivo, una al lado de otra, cada una con una tira graduada en el centro y una flecha que señala el punto de lectura.',
      pie: 'Tres placas con H. pylori de niños del suroccidente de China. De izquierda a derecha, las tiras llevan claritromicina, metronidazol y levofloxacino. La flecha marca dónde se lee el resultado. Cuando varios tratamientos fallan, una prueba así permite escoger con datos y no por intuición.',
      credito: { fuente: 'Li J, Deng J, Wang Z, et al. Front Microbiol. 2021;11:621791, figura 1', url: 'https://doi.org/10.3389/fmicb.2020.621791', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A, B y C, sin sus rótulos.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/lengua-negra-por-antibiotico.webp', ancho: 450, alto: 650,
      alt: 'Boca abierta con la lengua afuera. El centro de la lengua está cubierto por una capa negra y de aspecto velloso.',
      pie: 'Una lengua negra que asusta más de lo que daña. Es de un hombre de más de ochenta años, al quinto día de amoxicilina con ácido clavulánico. No tomaba bismuto, y se le quitó en tres semanas. La del bismuto suele ser solo una mancha oscura. Avisar antes evita que la persona abandone.',
      credito: { fuente: 'Fahdawi A, Aung ZY, Iqbal MS. Cureus. 2024;16(4):e58657, figura 1', url: 'https://doi.org/10.7759/cureus.58657', licencia: 'CC BY 4.0', cambios: 'Recorte a la boca.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Fidelina dice que se tomó todo. ¿Qué otras razones hay para que falle un tratamiento?',
      respuesta: 'Una bacteria resistente, pocos días, un supresor de ácido mal tomado o algo que se cruzó con el antibiótico. Vas a revisarlas una por una.',
    },
    {
      pregunta: 'Trabaja vendiendo café. ¿Eso te dice algo sobre la fórmula nueva?',
      respuesta: 'Sí, y no es por el café. Es por la leche. Lo verás cuando armen el horario.',
    },
  ],
  objetivos: [
    'Investigar con preguntas concretas por qué falló el primer tratamiento.',
    'Justificar el esquema de rescate según lo que la persona ya recibió.',
    'Armar un horario que separe la tetraciclina de la leche y del hierro.',
    'Distinguir los efectos esperables de las señales de alarma.',
    'Planear la prueba de control y el paso siguiente si vuelve a fallar.',
  ],
  conceptos: [
    { icono: 'RefreshCw', termino: 'Rescate', definicion: 'Tratamiento que se da cuando el anterior no eliminó la bacteria. No repite los antibióticos que ya fallaron.' },
    { icono: 'Magnet', termino: 'Quelación', definicion: 'Unión de un medicamento con un metal, como el calcio o el hierro. Se forma un compuesto que el intestino no puede absorber.' },
    { icono: 'CalendarClock', termino: 'Adherencia', definicion: 'Qué tanto coincide lo que la persona toma con lo que acordó tomar. En el registro europeo se llama buena si llega al 90 % de las dosis [1].' },
    { icono: 'Wind', termino: 'Prueba de aliento', definicion: 'La persona toma urea marcada y sopla. Si la bacteria está, la descompone, y la marca aparece en el aire.' },
  ],
  mapa: {
    centro: 'El caso de Fidelina',
    ramas: [
      { titulo: 'Por qué falló', icono: 'Search', nodos: ['Solo siete días', 'Azitromicina antes', 'IBP después de comer'] },
      { titulo: 'Con qué se rescata', icono: 'RefreshCw', nodos: ['Cuádruple con bismuto', 'Sin claritromicina', '14 días'] },
      { titulo: 'Cómo lo cumple', icono: 'Clock', nodos: ['Cuatro tomas', 'Leche aparte', 'Hierro aparte'] },
      { titulo: 'Cómo se cierra', icono: 'CheckCircle2', nodos: ['Aliento a las 4 semanas', 'IBP suspendido 14 días'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que Fidelina cuenta cuando hay tiempo',
      parrafos: [
        'Empieza por creerle. Si dice que se lo tomó juiciosa, parte de ahí. La pregunta no es «¿será que sí?», sino **«cuénteme cómo lo tomaba»**. Suena parecido y abre otra puerta.',
        'Saca de la cartera la caja vieja. Omeprazol, claritromicina y amoxicilina. Le dieron para siete días. No le duele nada distinto. No es alérgica a la penicilina. No ha perdido peso ni ha vomitado sangre. En la endoscopia de hace tres meses solo había gastritis.',
        'Sigues preguntando. ¿El omeprazol, a qué hora? «Con el almuerzo, porque me lo dieron para la gastritis». ¿Había tomado antibióticos antes? «El año pasado, para una bronquitis. Unas pastillas de tres días. Y otra vez en Semana Santa». Azitromicina. ¿Algo más, aunque no sea de fórmula? «El hierro, que me mandaron por la anemia». No son preguntas al azar. Un consenso reciente pide aclarar, antes de cada tratamiento, los antibióticos anteriores, la alergia a la penicilina, los problemas del ritmo del corazón y el cigarrillo [2].',
        'Y una última, que casi se te escapa. ¿Qué desayuna? Se ríe. «Perico. Todo el día es perico». En Tunja eso es café con leche. Anótalo. Va a ser más importante que la caja vieja.',
      ],
    },
    {
      titulo: 'Cuatro pistas sobre el mismo fracaso',
      parrafos: [
        'Un tratamiento casi nunca falla por una sola causa. Pon las pistas en fila.',
        'La primera es la **duración**. Siete días es una fórmula vieja. Cuando la triple corresponde, son catorce [3]. La segunda es la **azitromicina**, pariente de la claritromicina. Es posible que su bacteria ya hubiera aprendido a defenderse de esa familia. En la región de Pereira y Manizales, la triple curó a menos de la mitad de las personas con una cepa resistente [4].',
        'La tercera es el **omeprazol con el almuerzo**. Necesita llegar antes que la comida, de media a una hora. Con el ácido alto, la amoxicilina y la claritromicina se dañan más rápido, y la bacteria queda dormida, que es cuando menos la tocan los antibióticos [2]. La cuarta no la tiene Fidelina, pero pregúntala siempre: el **cigarrillo**. Fumar casi duplica la posibilidad de fracaso [2].',
        'Fíjate en lo que acabas de descubrir. Ella cumplió. El que no cumplió fue el tratamiento. Díselo, porque llegó creyendo que la culpa era suya.',
      ],
    },
    {
      titulo: '¿La fórmula nueva es la correcta?',
      parrafos: [
        'Ahora lee el segundo papel. Esomeprazol de 40 mg, dos veces al día. Subcitrato de bismuto de 240 mg, dos veces al día. Tetraciclina de 500 mg, cuatro veces. Metronidazol de 500 mg, cuatro veces. Catorce días.',
        'Aplica la primera regla del rescate: **no repetir lo que ya falló**. Cuando se insiste con claritromicina, se cura menos de la mitad de la gente [3]. Aquí no hay claritromicina. Bien. La segunda regla: escoger algo a lo que la bacteria no esté acostumbrada. La cuádruple con bismuto cumple, y es una de las opciones que los consensos ponen de primera después de una triple fallida [3,8].',
        '¿Y el levofloxacino, que se toma una vez al día y suena más cómodo? En Bogotá, ya en 2014, lo resistía más de una de cada cuatro cepas [9]. La guía norteamericana pide no usarlo en un rescate sin una prueba que muestre que funciona [8]. El médico de Fidelina hizo bien en dejarlo quieto.',
        'Hay otra opción que merece tu respeto. Un ensayo colombiano estudió a personas con al menos un fracaso. Comparó amoxicilina en dosis alta con bismuto, y lo mismo **más doxiciclina**. La versión sencilla ganó: curó a nueve de cada diez, contra casi ocho de cada diez [10]. Ojo con la lectura. La cuádruple de ese ensayo llevaba doxiciclina. No es la de Fidelina, que lleva tetraciclina y metronidazol. No sabemos cuál de las dos habría ganado frente a frente.',
        'Conclusión: la fórmula está bien. Se entrega. Falta lo más difícil.',
      ],
    },
    {
      titulo: 'Cuatro tomas y un termo de leche',
      parrafos: [
        'La tetraciclina tiene una debilidad antigua. Se pega al **calcio, al hierro, al magnesio y al aluminio**. Cuando se pega, no entra al cuerpo. La leche, los antiácidos y el hierro pueden quitarle la mitad de la absorción, o mucho más [6].',
        '¿Y el chorrito de leche del café? También cuenta. Alguien lo midió con doce voluntarios sanos. Aun con poca leche en el café o en el té, la absorción cayó de forma grave [7]. Piensa en Fidelina, que toma perico todo el día. Sin esta conversación, se habría tomado cincuenta y seis tabletas de tetraciclina para nada. Y tres meses después estaríamos hablando de una bacteria «muy resistente».',
        'La solución no es prohibirle el perico. Es **separarlo tres horas** [6]. Arman el día sobre el reverso de la fórmula, siguiendo sus horas y no las del médico. Desayuna a las cinco y media, almuerza a las doce, come a las siete y se acuesta a las diez. Ahí caben las cuatro tomas. Entre ellas quedan dos ventanas, a las nueve y a las tres y media. En una va el perico. En la otra, el hierro. «O sea que tengo un perico permitido», calcula. Uno al día, por catorce días.',
        'El desayuno, con tinto negro o aromática. Cada toma, sentada y con un vaso de agua completo. La tetraciclina que se queda atascada en el esófago quema.',
      ],
    },
    {
      titulo: 'La llamada del día cuatro',
      parrafos: [
        'Habían quedado en eso: tú la llamas al cuarto día. Contesta al segundo timbre. «Qué bueno que llamó, porque ya iba a parar. Tengo la lengua negra. Y del baño ni le cuento».',
        'Le preguntas tres cosas. ¿Las heces son oscuras pero normales, o son **pegajosas y con un olor muy fuerte**? Normales. ¿Mareo, debilidad, palpitaciones? No. ¿Dolor nuevo? Tampoco. Entonces es el bismuto. Tiñe la lengua y las heces, es característico y se quita al terminar [12]. Se lo habías dicho, pero una cosa es oírlo y otra verlo en el espejo.',
        'También siente un sabor a moneda y algo de náusea. Es el metronidazol. Con estos esquemas, hasta **cuatro de cada diez** personas tienen alguna molestia, casi siempre leve y corta [2]. Le propones tomarlo con comida y no con el estómago vacío. Y le repites la frase que más importa: «Si algo le molesta mucho, me llama antes de parar, no después».',
        'Pregunta por la cerveza del sábado. La etiqueta del metronidazol pide no beber. Una revisión reciente encontró que las pruebas de esa reacción son débiles [13]. Pero son catorce días y ya va en el cuarto. La respuesta práctica sigue siendo esperar.',
      ],
    },
    {
      titulo: 'Mañana todavía no',
      parrafos: [
        'Fidelina terminó. De las cincuenta y seis tomas se le olvidó una, y te lo confiesa como un pecado. Se siente bien. Quiere hacerse la prueba mañana mismo, «para salir de eso».',
        'Si la bacteria quedó aturdida pero viva, la prueba puede salir **falsamente negativa**. Por eso se esperan al menos cuatro semanas. En ese tiempo no toma antibióticos ni bismuto. Y el IBP se suspende los últimos catorce días [3]. Aquí aparece otra sorpresa: en su casa quedaba media caja de omeprazol, y se lo estaba tomando «por si acaso». Lo suspende el día que le indicas. Si arde, puede usar un antiácido.',
        '¿Y si vuelve positiva? También hay camino. No se repite ninguna fórmula a ciegas. Se vuelve a investigar, y se habla de amoxicilina en dosis alta, de rifabutina o de una prueba de sensibilidad [2,8]. La rifabutina tiene un obstáculo local: en un estudio colombiano era el único de estos medicamentos que no cubría el plan de beneficios [14]. Habría que confirmar si eso cambió.',
        'El papel llega un martes. Fidelina no lo ha abierto. Lo pone sobre el mostrador, doblado, igual que la primera vez. Lo abres tú. **Negativo**. Ella lo lee dos veces y no dice nada. Sale, y a los diez minutos vuelve con un perico en vaso de cartón. «Este va por la casa», dice. «Y lleva bastante leche».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Las preguntas que encontraron la causa',
      alt: 'Seis preguntas sobre duración, antibióticos previos, uso del IBP, olvidos, otros productos y cigarrillo, con la respuesta de Fidelina y lo que significa.',
      columnas: ['Pregunta', 'Respuesta de Fidelina', 'Qué significa'],
      filas: [
        ['¿Cuántos días le dieron?', 'Siete', 'La triple dura 14. Quedó a la mitad [3]'],
        ['¿Qué antibióticos tomó antes?', 'Azitromicina, dos veces', 'Posible resistencia a la claritromicina. Un tratamiento previo contra la bacteria también la aumenta [5]'],
        ['¿A qué hora el omeprazol?', 'Con el almuerzo', 'Va de 30 a 60 minutos antes de comer [2]'],
        ['¿Se le olvidó alguna dosis?', 'Ninguna', 'La adherencia no explica este fracaso'],
        ['¿Qué más toma?', 'Hierro y café con leche', 'No dañó la triple, pero arruinaría la tetraciclina [6,7]'],
        ['¿Fuma?', 'No', 'Fumar casi duplica el fracaso [2]'],
      ],
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: '¿Qué rescate sigue?',
      alt: 'Con tres fracasos, prueba de sensibilidad. Con menos, cuádruple con bismuto si nunca la recibió. Si ya falló, amoxicilina en dosis alta o rifabutina, según la alergia.',
      preguntas: [
        { pregunta: '¿Lleva ya tres fracasos?', respuestas: [
          { cuando: 'Sí', hacer: 'Ningún esquema más a ciegas: cultivo o prueba genética antes de escoger.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Ya recibió una cuádruple con bismuto completa?', respuestas: [
          { cuando: 'No', hacer: 'Es la primera opción, 14 días. Este es el caso de Fidelina.', tono: 'bien' },
          { cuando: 'Sí, y falló', hacer: 'Pasa a la siguiente pregunta.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Es alérgica a la penicilina?', respuestas: [
          { cuando: 'No', hacer: 'Dual con amoxicilina en dosis alta o triple con rifabutina, 14 días. Levofloxacino solo con prueba de sensibilidad.', tono: 'normal' },
          { cuando: 'Sí', hacer: 'Remitir a gastroenterología: hay que confirmar la alergia y pedir una prueba de sensibilidad.', tono: 'alerta' },
        ] },
      ],
      nota: 'Es una guía para conversar con quien formula. La decisión es suya.',
      fuente: 'elaborado con las referencias 2, 3 y 8.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Cada fracaso hace más difícil el siguiente intento',
      alt: 'En Cartagena, un esquema con doxiciclina curó al 94,5 % de quienes nunca se habían tratado, al 85,7 % tras un fracaso y al 61,5 % tras dos o más.',
      eje: 'Porcentaje de curación en quienes completaron el tratamiento.',
      barras: [
        { etiqueta: 'Primer tratamiento', valor: 94.5, rotulo: '94,5 %', tono: 'bien' },
        { etiqueta: 'Después de un fracaso', valor: 85.7, rotulo: '85,7 %', tono: 'alerta' },
        { etiqueta: 'Después de dos o más', valor: 61.5, rotulo: '61,5 %', tono: 'alto' },
      ],
      nota: 'Universidad de Cartagena, 2023 a 2024. Esquema con bismuto, amoxicilina y doxiciclina, sin grupo de comparación. Contando a quienes no terminaron, la curación total fue de 77,5 % [11].',
      fuente: 'elaborado con la referencia 11.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 6,
      titulo: 'El calendario de Fidelina',
      alt: 'Tratamiento del día 1 al 14, llamada el día 4, suspensión del IBP el día 28 y prueba de aliento desde el día 42.',
      hitos: [
        { cuando: 'Día 1', titulo: 'Empieza', texto: 'Cuatro tomas al día, con el horario escrito. Leche y hierro solo en las dos ventanas.', tono: 'normal' },
        { cuando: 'Día 4', titulo: 'Llamada', texto: '¿Qué siente? ¿Qué se le ha olvidado? Aquí es donde más ayuda una voz conocida.', tono: 'alerta' },
        { cuando: 'Día 14', titulo: 'Última toma', texto: 'Se acaban las cuatro medicinas. No quedan sobrantes para después.', tono: 'normal' },
        { cuando: 'Día 28', titulo: 'Sin IBP', texto: 'Desde hoy no toma omeprazol ni parecidos. Son los 14 días previos a la prueba.', tono: 'alerta' },
        { cuando: 'Día 42 o después', titulo: 'Prueba de aliento', texto: 'Han pasado cuatro semanas sin antibióticos ni bismuto. El resultado ya es confiable.', tono: 'bien' },
      ],
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Un poco de leche es mucha leche',
      dato: '3 horas de distancia',
      texto: 'Leche, antiácidos y hierro van lejos de la tetraciclina [6]. Pregunta por el café con leche con esas palabras: casi nadie lo cuenta como «tomar leche».',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una persona fracasó con la triple y dice que cumplió. ¿Con qué pregunta empiezas?',
      opciones: [
        { texto: '«¿Está completamente seguro de que no olvidó ninguna?».', correcta: false, retro: 'Suena a acusación, y casi todos responden que sí. Se cierra la conversación.' },
        { texto: '«¿Me cuenta cómo se la tomaba en un día normal?».', correcta: true, retro: 'Así aparecen la hora del IBP, las comidas y lo que toma al lado. La persona describe, no se defiende.' },
        { texto: '«¿Por qué cree usted que no le hizo efecto?».', correcta: false, retro: 'Puede servir más tarde. De entrada le pone encima una respuesta que no tiene por qué saber.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'El médico pregunta si puede repetir la misma triple, pero esta vez por catorce días. ¿Qué le dices?',
      opciones: [
        { texto: 'Que conviene un esquema sin claritromicina.', correcta: true, retro: 'Repetirla cura a menos de la mitad [3]. Y Fidelina además tomó azitromicina.' },
        { texto: 'Que sí, porque lo que falló fueron los días.', correcta: false, retro: 'Los días influyeron, pero ya no se puede confiar en esa claritromicina.' },
        { texto: 'Que sí, si además se duplica el omeprazol.', correcta: false, retro: 'Más supresión de ácido ayuda a una cepa sensible. No arregla una resistente.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Día seis de la cuádruple. ¿Cuál de estas llamadas te preocupa de verdad?',
      opciones: [
        { texto: '«Todo me sabe a moneda y no me provoca comer».', correcta: false, retro: 'Es el metronidazol. Molesta, pero se maneja: con comida, y sabiendo que termina.' },
        { texto: '«La lengua se me puso negra de un día para otro».', correcta: false, retro: 'Es el bismuto. Impresiona y desaparece al terminar [12].' },
        { texto: '«Las heces son como brea y me mareo al pararme».', correcta: true, retro: 'Pegajosas y con mareo no es bismuto: puede ser sangre. Va a urgencias hoy.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'El que sabe a moneda', texto: 'Revisa en el metronidazol qué otras molestias da, con qué choca y qué dice su etiqueta sobre el alcohol.', boton: 'Ver el metronidazol', ruta: '/vademecum/metronidazol' },
    { titulo: 'El hierro de Fidelina', texto: 'La anemia por falta de hierro y H. pylori se cruzan más de lo que parece. Resuélvelo en un caso completo.', boton: 'Resolver el caso', ruta: '/casos-clinicos/anemia-ferropenica' },
  ],
  ejemploResuelto: {
    titulo: 'Un horario en el reverso de la fórmula',
    enunciado: 'Fidelina se levanta a las cuatro y media, desayuna a las cinco y media, almuerza a las doce, come a las siete de la noche y se acuesta a las diez. Debe acomodar esomeprazol dos veces al día, bismuto dos veces, tetraciclina cuatro veces y metronidazol cuatro veces. Además toma hierro una vez al día y no piensa renunciar al perico. ¿Cómo queda el día?',
    pasos: [
      { titulo: 'Pon primero lo que va antes de comer', accion: 'Esomeprazol a las 5:00 a. m. y a las 6:30 p. m.', porque: 'Quedan media hora antes del desayuno y de la comida [2]. Así el supresor ya está listo cuando el estómago se activa.' },
      { titulo: 'Ubica las cuatro tomas', accion: 'Tetraciclina y metronidazol a las 5:30, 12:00, 7:00 y 10:00. El bismuto, con el desayuno y la comida.', porque: 'Se pegan a cosas que ya hace todos los días. Nadie se acuerda de una alarma a las cuatro de la tarde en pleno terminal.' },
      { titulo: 'Busca las ventanas', accion: 'A las 9:00 han pasado 3 horas y media, y faltan 3 para el almuerzo. A las 3:30 p. m. hay 3 horas y media a cada lado.', porque: 'La tetraciclina necesita tres horas de distancia de la leche y del hierro [6].' },
      { titulo: 'Reparte las ventanas', accion: 'Perico a las 9:00 de la mañana. Hierro a las 3:30 de la tarde.', porque: 'Ninguno de los dos se cruza con la tetraciclina, y es fácil de recordar: leche en la mañana, hierro en la tarde.' },
      { titulo: 'Haz la prueba de la vida real', accion: 'Pídele que te lo repita con sus palabras y que señale la hora más difícil.', porque: 'Dijo que la de las diez de la noche, porque se queda dormida. La mueven a las 9:30, junto a cepillarse los dientes.' },
    ],
    conclusion: 'Son cuatro tomas, dos cápsulas antes de comer y dos ventanas. Cabe en media hoja. Un horario perfecto que la persona no puede seguir vale menos que uno sencillo hecho con sus horas.',
  },
  practica: {
    titulo: 'Ezequiel y el tercer intento', objetivo: [2, 3, 5],
    enunciado: 'Ezequiel, de 44 años, conduce un bus entre Tunja y Bogotá. Hace dos años falló con la triple de claritromicina. Este año falló con la cuádruple con bismuto, bien tomada por catorce días. No es alérgico a nada. El año pasado recibió dos veces ciprofloxacino por infecciones urinarias. Trae una fórmula: levofloxacino 500 mg al día, amoxicilina 1 g dos veces al día y omeprazol, por 10 días. No le han hecho prueba de sensibilidad.',
    preguntas: [
      '¿Qué antibiótico de la fórmula te preocupa, y por qué?',
      '¿Qué dos caminos le propones al médico?',
      'Si el médico escoge amoxicilina 1 g tres veces al día con esomeprazol 40 mg tres veces al día por 14 días, ¿cuántas cápsulas de 500 mg y cuántas de esomeprazol necesita?',
    ],
    pistas: [
      'El ciprofloxacino y el levofloxacino son de la misma familia.',
      'Uno de los caminos cambia el esquema. El otro busca información antes de escoger.',
      'Un gramo son dos cápsulas de 500 mg. Multiplica por tomas y por días.',
    ],
    solucion: [
      '**El levofloxacino.** Ya recibió dos veces un antibiótico de su familia, y en Bogotá la resistencia era alta desde 2014 [9]. En un rescate se usa solo si una prueba muestra que la bacteria es sensible [8].',
      '**Primer camino:** pedir una prueba de sensibilidad y escoger con el resultado. **Segundo:** un esquema que no dependa del levofloxacino, como la amoxicilina en dosis alta o la triple con rifabutina, si se consigue [2].',
      '**84 cápsulas de amoxicilina y 42 de esomeprazol.** 2 × 3 × 14 = 84. Y 3 × 14 = 42.',
      'Antes de llamar, pregúntale también cómo se tomó la cuádruple en la carretera. A veces la respuesta está en una parada donde vendían café con leche.',
    ],
  },
  caso: {
    titulo: 'La prueba que salió demasiado bien', objetivo: [5],
    contexto: 'Evangelina, de 63 años, terminó hace doce días una cuádruple con bismuto por una úlcera del duodeno. Llega feliz con una prueba de aliento negativa que se hizo ayer por su cuenta. Sigue tomando omeprazol todas las mañanas. Quiere saber si ya puede olvidarse del tema y si le vendes otra caja de omeprazol.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que está curada, porque la prueba de aliento es la mejor que hay.', correcta: false, retro: 'Es muy buena si se hace a tiempo. Doce días después del bismuto, y con omeprazol, puede no ver una bacteria que sigue viva.' },
      { texto: 'Que haga un examen de anticuerpos en sangre para estar segura.', correcta: false, retro: 'Los anticuerpos siguen ahí mucho después de que la bacteria se va. No sirven para confirmar la curación [2].' },
      { texto: 'Que hay que repetirla a las cuatro semanas y sin omeprazol.', correcta: true, retro: 'Cuatro semanas sin antibióticos ni bismuto, y catorce días sin IBP [3]. Como tuvo úlcera, su médico debe acordar cómo suspenderlo.' },
      { texto: 'Que empiece otra vez el tratamiento, por si quedó algo vivo.', correcta: false, retro: 'No hay motivo para tratar de nuevo sin saber. Sería exponerla a catorce días más de antibióticos.' },
    ],
  },
  errores: [
    { error: 'Suponer que si falló fue porque la persona no cumplió.', correccion: 'A Fidelina le dieron la mitad de los días y una bacteria quizá resistente. Primero se investiga y después se corrige.' },
    { error: 'Preguntar «¿toma leche?» y quedar tranquilo con un «no».', correccion: 'Mucha gente no cuenta el café con leche, el queso ni el antiácido. Pregunta por cada uno, con su nombre.' },
    { error: 'Llamar melena a toda deposición oscura.', correccion: 'El bismuto tiñe [12]. La sangre digerida, además, es pegajosa y huele muy fuerte, y suele venir con mareo o debilidad.' },
    { error: 'Pedir la prueba de control al terminar la caja.', correccion: 'Muy temprano, o con un IBP, puede salir falsamente negativa. Son cuatro semanas, y los últimos catorce días sin IBP [3].' },
    { error: 'Pasar al levofloxacino porque es más cómodo.', correccion: 'La comodidad no compensa una resistencia probable. En rescate se usa con prueba de sensibilidad [8].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Di tres causas de fracaso que no son culpa de la persona.', respuesta: 'Pocos días en la fórmula, una bacteria resistente y un IBP que nadie explicó cómo tomar.' },
    { objetivo: 2, pregunta: 'Falló la triple con claritromicina. ¿Qué no se repite y qué sigue?', respuesta: 'No se repite la claritromicina. Si nunca la recibió, sigue la cuádruple con bismuto por catorce días.' },
    { objetivo: 3, pregunta: '¿A qué distancia de la tetraciclina van la leche y el hierro?', respuesta: 'A tres horas. Aun la poca leche del café reduce mucho su absorción.' },
    { objetivo: 4, pregunta: '¿Cómo distingues por teléfono el bismuto de un sangrado?', respuesta: 'Preguntas si las heces son pegajosas y muy malolientes, y si hay mareo o debilidad. Si es así, urgencias.' },
    { objetivo: 5, pregunta: '¿Cuándo se hace la prueba de aliento después del tratamiento?', respuesta: 'Desde la cuarta semana, sin antibióticos ni bismuto en ese tiempo, y sin IBP los últimos catorce días.' },
    { objetivo: 5, pregunta: '¿Y si también falla la cuádruple?', respuesta: 'Se investiga otra vez. Quedan la amoxicilina en dosis alta y la rifabutina. Tras varios fracasos, prueba de sensibilidad antes de escoger.' },
  ],
  resumen: [
    'Un fracaso se **investiga**: días, antibióticos de antes, hora del IBP, olvidos y qué más toma.',
    'En el rescate **no se repite lo que falló**. Tras una triple, la cuádruple con bismuto es la primera opción.',
    'La tetraciclina va a **tres horas** de la leche, el hierro y los antiácidos. El café con leche también cuenta.',
    'Lengua y heces oscuras son del bismuto. **Pegajosas y con mareo**, urgencias.',
    'El caso se cierra con una **prueba negativa a tiempo**, no con la última pastilla.',
  ],
  referencias: [HPEUREG, BRASIL5, MEDIO_ORIENTE, PEREIRA, BOGOTA_FSFB, QUELACION, CAFE_CON_LECHE, ACG_PYLORI, BOGOTA_LEVO, RESCATE_COL, CARTAGENA, PRIMER, ALCOHOL, DISPENSACION],
  keywords: ['h pylori fracaso de tratamiento', 'rescate con cuádruple con bismuto', 'tetraciclina y leche', 'lengua negra por bismuto', 'prueba de aliento después del tratamiento', 'levofloxacino h pylori'],
};
