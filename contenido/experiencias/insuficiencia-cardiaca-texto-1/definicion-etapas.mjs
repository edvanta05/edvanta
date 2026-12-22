/**
 * El caso de Dilia y su familia es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, en PubMed Central:
 *   texto completo: segunda definición universal de la insuficiencia cardíaca
 *     (Walsh 2026), que esta clase sigue de cerca;
 *   leídas en sus partes clave: Craciun 2026 (etapas y clase funcional en la guía
 *     europea de 2026, ventrículo derecho), RECOLFACA (Gómez-Mesa 2022) y Crowley
 *     2026 (sección 3.3).
 * Solo resumen: Raphael 2007 (acuerdo entre cardiólogos) y Konstam 2018
 *   (insuficiencia cardíaca derecha).
 * De Fortea 2020 y Giannopoulou 2026 se usan las figuras y los datos del caso.
 *
 * La guía ESC de 2026 no está abierta: lo que se dice de ella sale de Craciun.
 * RECOLFACA describe a 2.045 personas atendidas entre 2016 y 2020 en centros
 * participantes; no representa a todo el país.
 *
 * Redondeo propio: 27,4 % se dice «una de cada cuatro» y 10,3 %, «una de cada diez».
 */
import { UDHF2, CRACIUN, RECOLFACA, RAPHAEL, KONSTAM, CROWLEY } from './fuentes.mjs';

export default {
  titulo: 'Definición universal de la IC (2026), etapas A–D, clase funcional NYHA e IC izquierda y derecha',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. En las historias clínicas de esta enfermedad hay una letra y un número que la gente confunde a cada rato. La letra dice hasta dónde ha llegado el daño. El número dice cómo está la persona hoy. Vas a aprender a leerlos en un almuerzo familiar del Huila, con una mujer que baila mejor que nunca y quiere botar sus tabletas.' },
  objetivo: 'El objetivo de esta clase es que, al leer «etapa C, clase funcional I», sepas qué ha cambiado, qué no va a cambiar y qué decirle a quien pregunta si ya se curó.',
  gancho: {
    titulo: 'De tres a uno',
    texto: 'Dilia enseña sanjuanero en Garzón. Hace un año no podía subir los seis escalones de la tarima. Hoy viene directo del ensayo, con la falda recogida en una bolsa y un papel en la mano. Lo pone frente a ti y señala con el dedo una línea: «Insuficiencia cardíaca, etapa C, clase funcional uno». «El año pasado decía tres», cuenta. «Bajé a uno. El otro mes bajo a cero y se acabó, ¿cierto? Entonces ya no me llevo las de este mes». Tiene cincuenta y siete años y está feliz. ¿Cómo le explicas lo que dice ese papel sin apagarle la alegría?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/presion-arterial-en-casa.webp', ancho: 1440, alto: 811,
      alt: 'En la sala de una casa, una mujer anota en un cuaderno mientras un hombre mayor se toma la presión.',
      pie: 'Un cuaderno en casa con dos renglones por semana, «qué pude hacer» y «qué me costó», ayuda más a la consulta que decir «estoy bien».',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/corazon-grande-y-venas-del-higado-dilatadas.webp', ancho: 735, alto: 232,
      alt: 'A la izquierda, tomografía del tórax con un corazón muy agrandado. A la derecha, ecografía del hígado con venas negras y anchas.',
      pie: 'Dos imágenes de la misma persona, con el corazón dañado por enfermedad de las arterias coronarias. A la izquierda, en tomografía, el corazón ocupa buena parte del tórax. A la derecha, en ecografía, las bandas negras son las venas del hígado, anchas porque la sangre no logra entrar al corazón. El problema empezó en un lado y ya se siente en el otro.',
      credito: { fuente: 'Fortea JI, Puente Á, Cuadrado A, et al. Int J Mol Sci. 2020;21(24):9420, figura 2', url: 'https://doi.org/10.3390/ijms21249420', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A y B.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/derrame-pleural-y-corazon-grande-al-ingreso.webp', ancho: 750, alto: 751,
      alt: 'Radiografía de tórax con el corazón agrandado, señalado con una flecha, y zonas blancas en la base de los dos pulmones, marcadas con estrellas.',
      pie: 'Un hombre de setenta años el día que ingresó, después de un mes de ahogo e hinchazón. La flecha señala el corazón, muy grande. Las estrellas marcan líquido alrededor de los pulmones. Fallaban los dos lados. La causa era poco común: un conducto que debió cerrarse al nacer y siguió abierto toda la vida.',
      credito: { fuente: 'Giannopoulou E, Tsilivarakis D, Lekaditi M, et al. Cureus. 2026;18(1):e101436, figura 2', url: 'https://doi.org/10.7759/cureus.101436', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/derrame-pleural-reducido-al-mes.webp', ancho: 750, alto: 613,
      alt: 'Radiografía de tórax de la misma persona un mes después, con mucho menos líquido en la base de los pulmones.',
      pie: 'El mismo hombre un mes después, con diurético y tratamiento de base. Ya no se ahogaba y el líquido casi desapareció. Su clase funcional mejoró. Su etapa no: el conducto seguía abierto y el corazón seguía enfermo. Esta radiografía muestra el alivio, no una curación.',
      credito: { fuente: 'Giannopoulou E, Tsilivarakis D, Lekaditi M, et al. Cureus. 2026;18(1):e101436, figura 6', url: 'https://doi.org/10.7759/cureus.101436', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Alguien se operó una rodilla y hoy corre sin dolor. ¿La cirugía deja de estar en su historia?',
      respuesta: 'No. Una cosa es lo que le pasó a la rodilla y otra cómo le responde hoy. Con el corazón pasa lo mismo: hay una letra para lo primero y un número para lo segundo.',
    },
  ],
  objetivos: [
    'Definir la insuficiencia cardíaca según el consenso de 2026 y decir por qué no la confirma un solo examen.',
    'Ubicar a una persona en la etapa A, B, C o D con sus antecedentes, síntomas y estudios.',
    'Asignar la clase funcional NYHA con preguntas concretas y reconocer sus límites.',
    'Distinguir los signos de falla izquierda y derecha y explicar por qué suelen aparecer juntos.',
    'Usar bien las palabras mejoría, remisión, recuperación y empeoramiento.',
  ],
  conceptos: [
    { icono: 'Activity', termino: 'Síndrome clínico', definicion: 'Un conjunto de síntomas, signos y hallazgos que aparecen juntos y pueden tener causas distintas. La insuficiencia cardíaca es un síndrome, no una causa [1].' },
    { icono: 'Layers', termino: 'Etapa', definicion: 'Una letra de la A a la D que dice hasta dónde ha llegado la enfermedad: riesgo, daño sin síntomas, síntomas o enfermedad avanzada [1].' },
    { icono: 'Gauge', termino: 'Clase funcional NYHA', definicion: 'Un número del uno al cuatro que dice cuánto limitan los síntomas la vida diaria. Sube y baja con el tiempo [2,3].' },
    { icono: 'RefreshCw', termino: 'Remisión', definicion: 'Función del corazón normalizada, con pocos síntomas y biomarcadores estables, pero con riesgo de recaer. No es una curación [1].' },
    { icono: 'AlertTriangle', termino: 'Insuficiencia cardíaca que empeora', definicion: 'Deterioro progresivo en alguien que ya tenía el diagnóstico. No hace falta que lo hospitalicen para llamarlo así [1].' },
  ],
  mapa: {
    centro: 'Leer «etapa C, clase I»',
    ramas: [
      { titulo: 'Qué es', icono: 'Activity', nodos: ['Síntomas o signos', 'Una falla del corazón que los explica', 'Varias pruebas que coinciden'] },
      { titulo: 'La letra', icono: 'Layers', nodos: ['A: riesgo', 'B: daño sin síntomas', 'C: síntomas hoy o antes', 'D: avanzada'] },
      { titulo: 'El número', icono: 'Gauge', nodos: ['I: sin limitación', 'II: leve', 'III: marcada', 'IV: con cualquier movimiento'] },
      { titulo: 'El lado', icono: 'Split', nodos: ['Izquierdo: ahogo', 'Derecho: hinchazón', 'Casi siempre se juntan'] },
      { titulo: 'El rumbo', icono: 'Route', nodos: ['Mejoría', 'Remisión', 'Recuperación', 'Empeoramiento'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero, de qué estamos hablando',
      parrafos: [
        'En 2026, cuatro organizaciones de cardiología publicaron la segunda definición universal de esta enfermedad. No dice qué recetar. Dice qué es y cómo se nombra, para que un médico de Garzón y uno de Oslo entiendan lo mismo [1].',
        'Según ese documento, la insuficiencia cardíaca es un síndrome. Para llamarla así se juntan dos cosas. La primera son síntomas y signos, como ahogo con el esfuerzo, necesidad de dormir sentado o piernas hinchadas. La segunda es una falla en la estructura o en el funcionamiento del corazón que los explique [1].',
        'Fíjate en lo que falta en esa frase: un examen que la confirme. No lo hay. **El diagnóstico sale de reunir pistas que apuntan al mismo lado** [1]. Un péptido alto o una imagen de congestión dan más certeza, pero ninguno decide solo. De cómo se reúnen esas pistas trata la clase 5.',
        'Y hay otra idea que le importa mucho a Dilia. Una vez hecho, el diagnóstico en general es permanente, aunque la persona mejore con el tratamiento [1]. Guardemos eso para el final.',
      ],
    },
    {
      titulo: 'Cuatro etapas en una misma mesa',
      parrafos: [
        'Para las fiestas de San Pedro, la familia de Dilia se reúne a comer asado. En esa mesa están las cuatro etapas, sentadas una al lado de la otra.',
        'Su hija Yuly tiene treinta y un años y la presión alta. Además, su mamá tiene el músculo del corazón enfermo. No siente nada y su ecocardiograma es normal. Está en la **etapa A: en riesgo**. Aquí también caben la diabetes, la obesidad y haber recibido medicamentos tóxicos para el corazón. No todos los de este grupo se van a enfermar, pero es el mejor momento para actuar [1].',
        'Su hermano Hermes juega tejo los domingos y jura que está como un roble. Nunca ha tenido síntomas. Pero le hicieron un ecocardiograma y la pared del corazón está gruesa. Es la **etapa B: daño sin síntomas**. También se llega aquí con una función alterada o con péptidos elevados [1].',
        'Dilia está en la **etapa C**. Ha tenido síntomas, y un corazón enfermo los explica. La definición tiene una palabra que casi nadie lee: síntomas «actuales o previos» [1]. Ella hoy no se ahoga. Se ahogó. Con eso basta.',
        'El tío Arcesio llegó en silla de ruedas. Se cansa al ponerse la camisa y lo han hospitalizado cuatro veces este año, a pesar del tratamiento. Es la **etapa D: avanzada**. Se piensa en dispositivos, en trasplante o en cuidados paliativos, según cada persona [1]. Los cuidados paliativos no son rendirse: buscan que viva lo mejor posible.',
        'En general, las etapas van en un solo sentido. Se puede tardar años en pasar de una a otra, o no pasar nunca. Pero quien llegó a la C no se devuelve a la B [1,2].',
      ],
    },
    {
      titulo: 'El número que sí baja',
      parrafos: [
        'La letra cuenta la historia. El número cuenta el día. Se llama clase funcional, y se conoce por la sigla de la asociación del corazón de Nueva York que la inventó: NYHA. Va de uno a cuatro.',
        'En la clase uno, la persona hace su vida sin limitación. En la dos, las cosas de siempre la cansan un poco. En la tres se cansa con menos que eso, como bañarse o tender la cama. En la cuatro solo está bien quieta, y a veces ni así [3].',
        'Este número se mueve. En el registro colombiano, al cabo de seis meses, **una de cada cuatro personas había mejorado de clase y una de cada diez había empeorado** [3]. Dilia es de las primeras: pasó de tres a uno.',
        'Ahora, cuidado con creerle demasiado. En un estudio pusieron a dos cardiólogos a clasificar a los mismos cincuenta pacientes. Coincidieron en poco más de la mitad. Y la distancia que la gente decía que podía caminar no se parecía a la que caminaba de verdad [4].',
        'Por eso no preguntes «¿se cansa?». Mucha gente responde que no porque dejó de hacer lo que la cansaba. Pregunta por algo concreto: «¿Qué hacía hace seis meses que hoy ya no hace?». Con Dilia es fácil. Antes no subía a la tarima, y hoy baila cuatro minutos seguidos.',
      ],
    },
    {
      titulo: 'Un lado, el otro o los dos',
      parrafos: [
        'En muchas epicrisis leerás «falla izquierda» o «falla derecha». No son dos enfermedades distintas. Dicen de qué lado se está represando la sangre.',
        'Si falla el izquierdo, la sangre se devuelve al pulmón. La persona se ahoga al caminar, se ahoga acostada o se despierta de noche buscando aire. Si falla el derecho, se devuelve a las venas del cuerpo. Aparecen piernas hinchadas, venas del cuello llenas, hígado grande y barriga tensa [5].',
        '¿Y qué daña el lado derecho? Muchas veces, el izquierdo. Trabajan en serie, y la presión de uno llega al otro [6]. También puede dañarse por un infarto de ese lado, por una válvula enferma, por una cardiopatía de nacimiento o por presión alta en las arterias del pulmón [5].',
        'De ahí sale una advertencia útil. Unas piernas hinchadas, solas, no prueban que el corazón falle. Y unas piernas flacas no lo descartan. El lado orienta la pregunta, pero **no reemplaza la búsqueda de la causa**.',
      ],
    },
    {
      titulo: 'Mejor, en remisión, recuperada',
      parrafos: [
        'El consenso de 2026 puso orden en unas palabras que se usaban como si fueran iguales [1]. Son tres, y van en escalera.',
        'Mejoría quiere decir que la fracción de eyección subió, aunque el corazón todavía tenga algo alterado. Remisión es un paso más: la fracción se normalizó, casi no hay síntomas y los exámenes de sangre están quietos, pero la enfermedad puede volver. Recuperación es la palabra mayor. Exige que estructura, función, exámenes y síntomas sigan normales durante mucho tiempo. Llega solo una minoría.',
        'En las tres se sigue el tratamiento y la vigilancia. Que suba un número **no significa que la enfermedad se resolvió** [1].',
        'El documento también critica una expresión muy nuestra: «paciente estable». Suena a que no va a pasar nada. Pero quien tiene esta enfermedad conserva siempre algún riesgo de empeorar, de volver al hospital o de morir de repente [1]. Es más honesto escribir cómo está: «sin congestión, clase dos, sin cambios desde mayo».',
        'Y existe el camino contrario. Si alguien que ya tenía el diagnóstico se va deteriorando, se llama insuficiencia cardíaca que empeora, y cuenta aunque nunca haya pisado urgencias [1]. No entra ahí quien se puso mal por dejar las tabletas o por una infección. Por eso tu pregunta sobre adherencia vale tanto: cambia el nombre de lo que está pasando.',
      ],
    },
    {
      titulo: 'Lo que le dices a Dilia',
      parrafos: [
        'Le pides que se siente un minuto. «Profe, ¿a usted no la operaron de una rodilla?». Se levanta la falda y muestra una cicatriz larga. «En 2009. Y mire que bailo sin dolor». «¿Y todavía hace los ejercicios que le dejaron?». «Todas las mañanas. Si los dejo dos semanas, me acuerdo de la rodilla».',
        'Ahí está la explicación, y la dio ella. La letra C es la cicatriz: cuenta lo que pasó y no se borra. El uno es el baile sin dolor: cuenta cómo está hoy. Y las tabletas son los ejercicios de la mañana.',
        'No existe la clase cero. Llegó a la mejor que hay, y es una noticia enorme. Eso se celebra. Pero llegó con el tratamiento, y quien mejora lo sigue necesitando [1].',
        'Dilia mira el papel otra vez. «O sea que no me curé, pero estoy bien». «Está muy bien. Y queremos que se quede ahí». Guarda la caja en la bolsa, encima de la falda. Le pides una cosa más: que Yuly se controle la presión y le cuente a su médico lo que tiene su mamá. En esa familia, la etapa A tiene treinta y un años y todavía está a tiempo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Las cuatro etapas del consenso de 2026',
      alt: 'Tabla de etapas: A en riesgo, B daño sin síntomas, C síntomas actuales o previos y D enfermedad avanzada, con lo que las define y lo que puede hacer el servicio farmacéutico.',
      columnas: ['Etapa', 'Qué la define [1]', 'En la mesa de Dilia', 'Qué puedes aportar'],
      filas: [
        ['A: en riesgo', 'Factores de riesgo. Sin síntomas, sin cambios en el corazón y sin biomarcadores elevados', 'Yuly', 'Tomar la presión, revisar adherencia, advertir sobre fármacos tóxicos'],
        ['B: antes de la insuficiencia cardíaca', 'Nunca ha tenido síntomas. Hay cambios de estructura o de función, o péptidos o troponina elevados', 'Hermes', 'Explicar que sentirse bien no lo descarta y que el control sigue'],
        ['C: insuficiencia cardíaca', 'Síntomas o signos actuales o previos, causados por una falla del corazón', 'Dilia', 'Sostener el tratamiento cuando ya se siente bien'],
        ['D: avanzada', 'Síntomas graves en reposo o con mínimo esfuerzo y hospitalizaciones repetidas pese al tratamiento', 'Arcesio', 'Simplificar, evitar daños y conectar con el equipo especializado'],
      ],
      fuente: 'Walsh et al., 2026. La última columna es elaboración propia.',
    },
    {
      tipo: 'flujo', despuesDe: 2, titulo: '¿En qué etapa está?',
      alt: 'Flujo de tres preguntas para ubicar la etapa: síntomas alguna vez, síntomas graves pese al tratamiento y daño del corazón sin síntomas.',
      preguntas: [
        { pregunta: '¿Tiene o tuvo síntomas causados por una falla del corazón?', respuestas: [
          { cuando: 'Sí', hacer: 'Está en C o en D.', sigue: true, tono: 'alerta' },
          { cuando: 'Nunca', hacer: 'Está en A o en B. Pasa a la última pregunta.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: 'Si está en C o D: ¿síntomas graves con mínimo esfuerzo y hospitalizaciones repetidas pese al tratamiento?', respuestas: [
          { cuando: 'Sí', hacer: 'Etapa D.', tono: 'alto' },
          { cuando: 'No', hacer: 'Etapa C, aunque hoy no tenga síntomas.', tono: 'alerta' },
        ] },
        { pregunta: 'Si está en A o B: ¿hay cambios en el corazón o biomarcadores elevados?', respuestas: [
          { cuando: 'Sí', hacer: 'Etapa B.', tono: 'alerta' },
          { cuando: 'No, pero hay factores de riesgo', hacer: 'Etapa A.', tono: 'bien' },
        ] },
      ],
      nota: 'La etapa la define el médico. Este orden te sirve para entender la historia clínica.',
      fuente: 'Elaborado con la referencia 1.',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Clase funcional al entrar al registro colombiano',
      alt: 'Gráfico de barras de 2.045 personas: clase uno, 12 por ciento; clase dos, 53,4; clase tres, 29,8; clase cuatro, 4,8.',
      eje: 'Porcentaje de 2.045 personas',
      barras: [
        { etiqueta: 'I: sin limitación', valor: 12, rotulo: '12,0 %', tono: 'bien' },
        { etiqueta: 'II: limitación leve', valor: 53.4, rotulo: '53,4 %', tono: 'normal' },
        { etiqueta: 'III: limitación marcada', valor: 29.8, rotulo: '29,8 %', tono: 'alerta' },
        { etiqueta: 'IV: solo bien en reposo', valor: 4.8, rotulo: '4,8 %', tono: 'alto' },
      ],
      nota: 'Datos de 2016 a 2020, en centros que participaron en el registro [3].',
      fuente: 'Gómez-Mesa et al., 2022 (RECOLFACA).',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Qué se siente y qué se ve según el lado',
      alt: 'Tabla que compara falla izquierda, con ahogo y crépitos, y falla derecha, con hinchazón, venas del cuello llenas e hígado grande.',
      columnas: ['Qué comparar', 'Lado izquierdo', 'Lado derecho'],
      filas: [
        ['Hacia dónde se devuelve la sangre', 'Al pulmón [6]', 'A las venas del cuerpo [5]'],
        ['Qué cuenta la persona', 'Ahogo al esfuerzo o al acostarse, tos nocturna', 'Zapatos apretados, llenura, barriga tensa'],
        ['Qué encuentra quien examina', 'Crépitos en los pulmones', 'Venas del cuello llenas, hígado grande, edema'],
        ['Causa frecuente', 'Enfermedad coronaria, hipertensión', 'La falla del lado izquierdo; también pulmón, válvulas o infarto derecho [5]'],
      ],
      nota: 'Lo habitual es encontrar una mezcla de las dos columnas.',
      fuente: 'Elaborado con las referencias 1, 5 y 6.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea', titulo: 'La letra no baja; el número sí',
      texto: 'Una persona puede estar en etapa C y clase funcional I. No es un error de la historia clínica. Significa que tuvo síntomas, que hoy está controlada y que el tratamiento está haciendo su trabajo.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un hombre de 60 años nunca ha tenido síntomas. Su ecocardiograma muestra una fracción de eyección de 42 %. ¿En qué etapa está?',
      opciones: [
        { texto: 'En la A, porque no tiene ningún síntoma', correcta: false, retro: 'En la A tampoco hay cambios en el corazón. Aquí la función ya está alterada.' },
        { texto: 'En la C, porque su fracción está baja', correcta: false, retro: 'Para la C hacen falta síntomas o signos, actuales o previos. Él nunca los ha tenido.' },
        { texto: 'En la B, porque hay daño sin síntomas', correcta: true, retro: 'Así es. Una función alterada sin síntomas es etapa B. Es un momento valioso para evitar que llegue a la C.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una señora dice que no se cansa. Al preguntarle más, cuenta que ya no va al mercado porque «mi hijo me lo trae». ¿Qué haces con ese dato?',
      opciones: [
        { texto: 'Anotar clase I, porque ella dice que no tiene síntomas', correcta: false, retro: 'No los tiene porque dejó de hacer el esfuerzo. La limitación está escondida.' },
        { texto: 'Preguntar desde cuándo y por qué dejó de ir', correcta: true, retro: 'Correcto. Si dejó de ir por ahogo o cansancio, hay una limitación que ella no está contando. Ese cambio se le avisa a su médico.' },
        { texto: 'Anotar clase IV, porque ya no sale de la casa', correcta: false, retro: 'La clase IV es cuando casi cualquier movimiento molesta. No salir puede deberse a muchas cosas, y todavía no has preguntado.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 5,
      pregunta: 'La fracción de eyección subió, pero el ventrículo sigue agrandado. ¿Qué palabra del consenso le corresponde?',
      opciones: [
        { texto: 'Mejoría', correcta: true, retro: 'Eso es. La función subió y todavía hay algo alterado en la estructura.' },
        { texto: 'Remisión', correcta: false, retro: 'La remisión pide función normalizada, pocos síntomas y biomarcadores quietos.' },
        { texto: 'Recuperación', correcta: false, retro: 'La recuperación exige que todo esté normal y se mantenga así por mucho tiempo.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Clasifica a alguien ahora mismo',
      texto: 'Abre los casos de insuficiencia cardíaca, lee solo la historia y escribe la etapa y la clase funcional antes de seguir.',
      boton: 'Abrir los casos', ruta: '/casos-clinicos/insuficiencia-cardiaca',
    },
    {
      titulo: 'La etapa A también es tu terreno',
      texto: 'La hipertensión es uno de los caminos más frecuentes hacia esta enfermedad. Repasa cómo se detecta y se controla.',
      boton: 'Resolver el examen', ruta: '/examenes/examen-de-hipertension-arterial',
    },
  ],
  ejemploResuelto: {
    titulo: 'Leer una epicrisis que parece contradecirse',
    enunciado: 'Una epicrisis dice: «Hombre de 64 años. Insuficiencia cardíaca etapa C, NYHA II. Ingresó en NYHA IV por suspensión de sus medicamentos durante tres semanas. Egresa estable». Un estudiante pregunta si pasó de la etapa D a la C.',
    pasos: [
      { titulo: 'Separa la letra del número', accion: 'Letra: C. Número: era IV al ingreso y es II al salir.', porque: 'Miden cosas distintas. Casi toda la confusión se acaba al escribirlos aparte.' },
      { titulo: 'Pregunta si alguna vez estuvo en D', accion: 'No. Estuvo muy mal, pero porque dejó el tratamiento.', porque: 'La D exige síntomas graves y hospitalizaciones repetidas a pesar del tratamiento. Aquí el tratamiento faltaba.' },
      { titulo: 'Ponle nombre a lo que ocurrió', accion: 'Fue una descompensación por falta de adherencia.', porque: 'El consenso no llama «insuficiencia cardíaca que empeora» a lo que se explica sobre todo por dejar las tabletas.' },
      { titulo: 'Cambia la palabra «estable»', accion: '«Sin congestión, clase II, con su tratamiento reiniciado».', porque: 'Describe el momento sin prometer que no va a pasar nada.' },
      { titulo: 'Encuentra lo que te toca', accion: 'Averiguar por qué dejó de tomarlos esas tres semanas.', porque: 'Si fue por costo, por efectos o por falta de entrega, la solución es distinta. Y si no se resuelve, se va a repetir.' },
    ],
    conclusion: 'No pasó de D a C. Siempre estuvo en C. Lo que subió y bajó fue el número, y la razón estaba en la farmacia.',
  },
  practica: {
    titulo: 'Tres fichas de tu servicio', objetivo: [2, 3, 4],
    enunciado: 'Primera ficha: mujer de 52 años, recibió hace seis años quimioterapia tóxica para el corazón, sin síntomas, con ecocardiograma y péptidos normales. Segunda: hombre de 73 años, tuvo un infarto, se ahoga al tender la cama y tiene los tobillos hinchados. Tercera: mujer de 66 años, hospitalizada hace dos años por ahogo y edema de origen cardíaco, hoy camina una hora diaria sin molestias.',
    preguntas: [
      '¿Qué etapa le corresponde a cada persona?',
      '¿A cuáles les pondrías clase funcional y cuál sería?',
      '¿Qué lado del corazón está dando señales en la segunda ficha?',
    ],
    pistas: [
      'Empieza siempre por la misma pregunta: ¿ha tenido síntomas alguna vez?',
      'La clase funcional describe síntomas de insuficiencia cardíaca. Si nunca hubo, no hay qué clasificar.',
      'Separa lo que viene del pulmón de lo que viene de las venas del cuerpo.',
    ],
    solucion: [
      'Primera: etapa A. Tiene un factor de riesgo, sin síntomas ni cambios. Segunda: etapa C, si se confirma que el corazón explica los síntomas. Tercera: etapa C, porque los tuvo.',
      'La segunda estaría en clase III: se limita con menos que lo ordinario. La tercera, en clase I. A la primera no se le asigna.',
      'Los dos. El ahogo habla del lado izquierdo y los tobillos, del derecho. Lo más probable es que el infarto haya dañado primero el izquierdo.',
      'La segunda ficha es la que no espera: se remite esta semana, o a urgencias si el ahogo aparece en reposo.',
    ],
  },
  caso: {
    titulo: 'La tercera vez que sube la furosemida', objetivo: [3, 5],
    contexto: 'Una mujer con insuficiencia cardíaca desde hace cuatro años toma todo como se lo formularon. En dos meses le han subido tres veces la furosemida en consulta externa. Antes barría la casa entera; hoy descansa en cada cuarto. No ha ido a urgencias ni ha tenido infecciones. En la historia dice: «Estable, control en seis meses».',
    pregunta: '¿Cómo lees esta situación?',
    opciones: [
      { texto: 'Está estable, porque no la han hospitalizado ni ha ido a urgencias', correcta: false, retro: 'El consenso de 2026 es claro: no hace falta una hospitalización para reconocer que alguien empeora.' },
      { texto: 'Está empeorando, y su médico necesita saberlo antes de seis meses', correcta: true, retro: 'Correcto. Hay más síntomas, menos capacidad y más diurético, con buena adherencia. Reúnes esas fechas y dosis y las envías con la pregunta de si se puede adelantar el control.' },
      { texto: 'Pasó de la etapa C a la etapa D y hay que avisarle a la familia', correcta: false, retro: 'No hay síntomas graves en reposo ni hospitalizaciones repetidas. Y poner una etapa avanzada no le corresponde a la farmacia.' },
    ],
  },
  errores: [
    { error: 'Creer que bajar de clase funcional es bajar de etapa.', correccion: 'El número puede mejorar en semanas. La letra C se queda, aunque hoy no haya síntomas [1,2].' },
    { error: 'Preguntar solo «¿se cansa?».', correccion: 'Pregunta qué dejó de hacer. Quien evita el esfuerzo no siente el síntoma.' },
    { error: 'Escribir «paciente estable» y espaciar los controles.', correccion: 'Describe congestión, clase y fecha. El consenso considera que «estable» es un término equivocado en esta enfermedad [1].' },
    { error: 'Pensar que unas piernas hinchadas bastan para el diagnóstico.', correccion: 'Se necesita una falla del corazón que las explique. Hay medicamentos, venas y riñones que también hinchan.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos cosas se juntan para hablar de insuficiencia cardíaca?', respuesta: 'Síntomas o signos típicos, y una falla en la estructura o la función del corazón que los explique.' },
    { objetivo: 2, pregunta: '¿Qué diferencia a la etapa A de la B?', respuesta: 'En la A solo hay riesgo. En la B ya hay cambios en el corazón o biomarcadores elevados, sin síntomas.' },
    { objetivo: 3, pregunta: 'Se cansa al bañarse, pero en reposo está bien. ¿Qué clase es?', respuesta: 'Clase III: se limita con menos que la actividad ordinaria.' },
    { objetivo: 4, pregunta: '¿Cuál es una causa muy frecuente de falla derecha?', respuesta: 'La falla del lado izquierdo, porque la presión pasa de un lado al otro a través del pulmón.' },
    { objetivo: 5, pregunta: '¿Qué distingue la remisión de la recuperación?', respuesta: 'En la remisión todo se ve bien, pero con riesgo de recaer. La recuperación es normalidad completa y sostenida, y la alcanzan pocos.' },
    { objetivo: 5, pregunta: '¿Por qué importa la adherencia para hablar de «insuficiencia cardíaca que empeora»?', respuesta: 'Porque ese nombre no se usa cuando el deterioro se explica sobre todo por haber dejado el tratamiento.' },
  ],
  resumen: [
    'La insuficiencia cardíaca es un síndrome: síntomas o signos más una falla del corazón que los explica. Ningún examen la define solo.',
    'La etapa va de la A a la D y no se devuelve. Basta con haber tenido síntomas para estar en la C.',
    'La clase funcional va del uno al cuatro, sube y baja, y depende mucho de cómo se pregunte.',
    'El lado izquierdo se queja en el pulmón y el derecho, en las venas del cuerpo. Suelen fallar juntos.',
    'Mejoría, remisión y recuperación no son lo mismo, y en las tres continúa el tratamiento.',
  ],
  referencias: [UDHF2, CRACIUN, RECOLFACA, RAPHAEL, KONSTAM, CROWLEY],
  keywords: ['definición universal de insuficiencia cardíaca 2026', 'etapas A B C D', 'clase funcional NYHA', 'insuficiencia cardíaca izquierda', 'insuficiencia cardíaca derecha', 'remisión', 'insuficiencia cardíaca que empeora', 'RECOLFACA'],
};
