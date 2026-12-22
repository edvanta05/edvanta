/**
 * Gilma, el ingeniero de la práctica y la abogada del caso son ficticios.
 *
 * Fuentes abiertas el 22-dic-2026, en PubMed y PubMed Central:
 *   texto completo, leído casi todo: resumen ejecutivo de GINA 2026 (Reddel) y el
 *     caso del tumor de tráquea (Inomata 2023).
 *   leídos en sus partes clave: estándar de espirometría ATS/ERS 2019 (Graham) y la
 *     revisión de fenotipos (Xie 2024).
 * Solo resumen: obesidad y asma (Riemann 2026).
 *
 * El informe completo de GINA no se pudo abrir. Su resumen no trae los cortes de
 * variabilidad del pico flujo ni los de la prueba de provocación: por eso no se dan.
 *
 * Criterio de reversibilidad: GINA 2026 mantiene 12 % y 200 mL sobre el valor previo.
 * La propuesta de 2022 (más de 10 % del valor predicho) existe, pero GINA advierte que
 * dejaría sin diagnóstico a más personas.
 *
 * Cálculos propios: 2,75 a 2,83 L = +80 mL, 2,9 %. 2,30 a 2,66 L = +360 mL, 15,7 %.
 * 2,10 a 2,41 L = +310 mL, 14,8 %. 1,40 a 1,58 L = +180 mL, 12,9 %. 3,60 a 3,90 L =
 * +300 mL, 8,3 %. 1,90 a 2,18 L = +280 mL, 14,7 %.
 */
import { GINA26, ESPIROMETRIA, XIE, RIEMANN, TUMOR } from './fuentes.mjs';

export default {
  titulo: 'Asma: definición, fenotipos y criterios diagnósticos según GINA 2026',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia del Asma y la EPOC. La clase de hoy trata de una enfermedad que se esconde justo cuando la van a examinar. Vas a aprender a buscarla. Ten a mano la calculadora del celular: haremos dos restas y dos divisiones, nada más.' },
  objetivo: 'El objetivo de esta clase es que sepas cómo se confirma un asma, qué significa un examen normal y qué dato puedes aportar tú para que el diagnóstico no se pierda.',
  gancho: {
    titulo: 'El examen salió perfecto',
    texto: 'Gilma tiene treinta y nueve años y maneja una ruta escolar en Ibagué. Lleva cuatro meses tosiendo de madrugada y silbando cuando sube la loma de su casa. Por fin le hicieron la espirometría, un martes a las diez de la mañana. Estaba bien, había dormido bien, y el examen salió perfecto. Hoy llega a la farmacia con el resultado doblado en cuatro. «Me dijeron que no tengo nada en los pulmones. Entonces, ¿qué es lo que oigo por la noche?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer mayor y una mujer joven revisan una tableta en la mesa de la casa, junto a un pastillero.',
      pie: 'Quien vive con la persona suele notar la tos de la madrugada antes que ella. Anotar el día, la hora y qué estaba pasando le ahorra semanas al diagnóstico.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/membrana-engrosada-en-asma-fatal-y-normal.webp', ancho: 567, alto: 211,
      alt: 'Dos cortes al microscopio de la pared del bronquio: el de la izquierda tiene una banda gruesa bajo la superficie y el de la derecha la tiene delgada.',
      pie: 'La pared del bronquio de dos niños de dos años, al microscopio. A la izquierda, uno que murió por asma: la banda que sostiene la superficie está engrosada, casi siete micras. A la derecha, uno sin asma: menos de dos. El bronquio puede cambiar muy temprano en la vida. Son casos de autopsia, así que no dicen cómo está el bronquio de una persona con asma común.',
      credito: { fuente: 'Malmström K, Lohi J, Sajantila A, et al. Respir Res. 2017;18:94, figura 2', url: 'https://doi.org/10.1186/s12931-017-0575-0', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles a y b.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/tumor-de-traquea-que-parecia-asma.webp', ancho: 677, alto: 677,
      alt: 'Vista por dentro de la tráquea: una masa redondeada y lisa deja apenas una rendija para el paso del aire.',
      pie: 'La tráquea de una mujer de sesenta y nueve años, vista por dentro con una cámara. La bola que casi la cierra es un tumor benigno. Silbó durante dos años y la trataron como asma, sin mejoría, hasta que alguien miró. Es algo muy raro. Lo que enseña no es a pedirle una cámara a todo el mundo, sino a desconfiar cuando un asma no mejora con nada.',
      credito: { fuente: 'Inomata M, Kuroki S, Oguri N, et al. Int J Surg Case Rep. 2023;109:108499, figura 3', url: 'https://doi.org/10.1016/j.ijscr.2023.108499', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Alguna vez llevaste un carro o una nevera al técnico y, justo ahí, dejó de hacer el ruido?',
      respuesta: 'Nadie concluye que el ruido no existe. Se vuelve cuando suena, o se provoca. Con el asma se razona igual.',
    },
    {
      pregunta: 'Si alguien usó su broncodilatador media hora antes de la espirometría, ¿el resultado dice cómo respira sin él?',
      respuesta: 'No. Muestra un bronquio ya abierto. El examen puede salir normal y esconder lo que se estaba buscando.',
    },
  ],
  objetivos: [
    'Explicar por qué el asma se define por la variabilidad de los síntomas y del flujo de aire.',
    'Calcular si una espirometría cumple el criterio de reversibilidad de GINA 2026.',
    'Interpretar una espirometría normal y proponer qué sigue sin cerrar el caso.',
    'Reconocer los fenotipos más comunes y qué cambian para el tratamiento.',
    'Detectar señales y medicamentos que obligan a revisar el diagnóstico.',
  ],
  conceptos: [
    { icono: 'Ruler', termino: 'Pico flujo', definicion: 'La velocidad máxima del soplido, medida con un aparato de bolsillo. Es menos confiable que la espirometría, pero mejor que guiarse solo por síntomas [1].' },
    { icono: 'Gauge', termino: 'VEF1', definicion: 'Volumen espiratorio forzado en el primer segundo: cuánto aire sale en el primer segundo de un soplido con toda la fuerza [2].' },
    { icono: 'RefreshCw', termino: 'Reversibilidad', definicion: 'Mejoría del VEF1 o de la capacidad vital forzada de al menos 12 % y 200 mL frente al valor previo [1].' },
    { icono: 'Users', termino: 'Fenotipo', definicion: 'El conjunto de rasgos que se ven: edad de inicio, alergia, peso, respuesta al tratamiento. El mecanismo que hay detrás se llama endotipo [3].' },
    { icono: 'Microscope', termino: 'Inflamación tipo 2', definicion: 'La que recluta eosinófilos, un tipo de glóbulo blanco. Se sospecha con dos exámenes: los eosinófilos en sangre y el óxido nítrico exhalado [1,3].' },
  ],
  mapa: {
    centro: 'Confirmar un asma',
    ramas: [
      { titulo: 'La historia', icono: 'ClipboardList', nodos: ['Silbido, tos, ahogo, opresión', 'Van y vienen', 'Noche, ejercicio, resfriados'] },
      { titulo: 'La prueba', icono: 'Gauge', nodos: ['Sube 12 % y 200 mL', 'En los síntomas o sin broncodilatador', 'Repetir si sale normal'] },
      { titulo: 'Los apoyos', icono: 'Microscope', nodos: ['Óxido nítrico', 'Eosinófilos', 'Apoyan, no confirman solos'] },
      { titulo: 'El apellido', icono: 'Users', nodos: ['Alérgica', 'De inicio adulto', 'Con obesidad', 'Con obstrucción fija'] },
      { titulo: 'Lo que la imita', icono: 'Search', nodos: ['Laringe', 'Corazón', 'EPOC', 'Tumor, muy raro'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un ruido que no sale cuando lo buscan',
      parrafos: [
        'Gilma sabe de esto más de lo que cree. Hace un año su buseta empezó a chillar al frenar. La llevó al taller tres veces y las tres frenó en silencio. ¿El mecánico le dijo que se lo había inventado? No. Le pidió que volviera un día de lluvia, porque con lluvia chillaba.',
        'El asma se define justo por eso. Es una enfermedad de síntomas que cambian: silbido, ahogo, opresión en el pecho y tos. Y junto con ellos cambia también el aire que la persona logra botar [1]. **Hacen falta las dos cosas: síntomas que varían y un flujo que varía**. Con una sola no alcanza.',
        '¿Por qué varía? Porque el bronquio con asma es quisquilloso. Reacciona de más al polvo, al frío, a la risa, a un resfriado. Se aprieta, se hincha y hace moco. Cuando el estímulo pasa, afloja. Una mañana tranquila puede respirar como cualquiera.',
        'Fíjate en lo que no dice la definición. No dice inflamación. Está casi siempre, pero GINA aclara que no es indispensable ni basta para el diagnóstico [1]. Tampoco dice alergia, ni niñez. Y advierte algo que usarás después: con los años, a algunas personas les queda una obstrucción que ya no se va.',
      ],
    },
    {
      titulo: 'Dos números que tienen que cumplirse juntos',
      parrafos: [
        '¿Cómo se demuestra que el flujo cambia? La forma más directa es soplar dos veces. La persona sopla, recibe un broncodilatador y vuelve a soplar unos minutos después. Si el bronquio estaba apretado, la segunda vez sale más aire.',
        '¿Cuánto más? GINA 2026 mantiene el criterio de siempre: **que suba al menos doce por ciento y, además, al menos doscientos mililitros** [1]. ¿Por qué dos condiciones y no una? Porque cada una tapa el punto ciego de la otra. En alguien que sopla poquito, un cambio mínimo ya es un gran porcentaje. En alguien que sopla mucho, doscientos mililitros pueden ser la diferencia normal entre dos intentos.',
        'Hubo una propuesta distinta, en 2022, que compara con el valor esperado para la edad y la talla. GINA no la adoptó, porque dejaría por fuera a más gente con asma [1]. Si un informe usa esa cuenta, no está mal hecho. Usa otra regla.',
        'Volvamos con Gilma. Aquel martes sopló 2,75 litros. Después del broncodilatador, 2,83. Subió ochenta mililitros, cerca del tres por ciento. No cumple ninguna de las dos condiciones. Pero mira bien qué demuestra eso. Que aquella mañana sus bronquios estaban abiertos. Solo eso.',
      ],
    },
    {
      titulo: 'Normal no quiere decir que no',
      parrafos: [
        'Aquí se pierden muchos diagnósticos. **Una función pulmonar normal no descarta el asma** [1]. Hay que repetir, y escoger el momento: durante los síntomas, después de un ejercicio, o cuando ya pasó el efecto del broncodilatador.',
        'Ese último punto cae en tu terreno. Antes de una prueba para diagnosticar, el salbutamol se suspende entre cuatro y seis horas. Un broncodilatador de doce horas, un día completo. El corticoide inhalado no hace falta quitarlo [2]. La orden la da quien pidió el examen, y nadie debe aguantarse un ahogo por cumplirla. Pero la pregunta la puedes hacer tú: «¿A qué hora te aplicaste el inhalador ese día?».',
        '¿Y si no hay espirómetro cerca? El pico flujo ayuda, con dos cuidados. Siempre el mismo aparato, porque entre uno y otro puede haber hasta veinte por ciento de diferencia. Y se anota el mejor de tres soplidos [1].',
        'Lo que no conviene es empezar a ciegas. Si se puede, el asma se confirma antes de iniciar el corticoide inhalado de todos los días [1]. La razón es práctica: el tratamiento calma el bronquio, y después cuesta más demostrar que era quisquilloso. Si la persona está mal, se trata primero. Una respuesta clara al corticoide también es una prueba.',
      ],
    },
    {
      titulo: 'Hay muchas asmas, y se parecen por fuera',
      parrafos: [
        'Dos personas tosen de madrugada y silban igual. Una es una niña con rinitis y eccema. La otra, un hombre que empezó a los cuarenta y cinco, sin alergias. El fenotipo es el apellido de cada asma: lo que se ve desde afuera [3].',
        'La más conocida es la alérgica. Suele empezar en la niñez y responde bien al corticoide inhalado. La no alérgica aparece más en adultos. Hay una de inicio tardío, otra con obstrucción que se quedó fija y otra ligada a la obesidad [3]. En esta última la relación es fuerte: **la obesidad aumenta entre un treinta y un cincuenta por ciento el riesgo de tener asma** [4].',
        'Por debajo hay otra división. En la inflamación tipo 2 mandan los eosinófilos, y ahí el corticoide trabaja bien. Cuando esa inflamación es baja, algo que se ve más con el tabaco, la obesidad o la edad, el corticoide puede rendir menos [3].',
        'Para verla por fuera hay dos exámenes: el óxido nítrico en el aire que se sopla y los eosinófilos en sangre. Si la historia es típica y la espirometría no ayuda, un valor alto inclina la balanza. Pero no es una huella digital. También suben con la rinitis, el eccema o los parásitos. Y si salen normales, no descartan nada [1].',
        'No hace falta que memorices los apellidos. Muchas personas tienen varios a la vez. Quédate con la utilidad: cuando un asma no responde como esperabas, pregunta cuál es.',
      ],
    },
    {
      titulo: 'No todo lo que silba es asma',
      parrafos: [
        'El silbido es aire pasando por un sitio estrecho. Cualquier sitio. Puede ser la laringe que se cierra sin motivo, unos bronquios dilatados y llenos de flema, una EPOC o un corazón que no da abasto. El reflujo y la obesidad también dan tos y ahogo [1].',
        'Hay un caso que se te va a quedar grabado. Una mujer de sesenta y nueve años silbó dos años. Le dieron broncodilatadores y corticoides, y nada. Tenía un tumor benigno en la tráquea, y al quitarlo respiró [5]. Es rarísimo. Lo frecuente es que falle la técnica o que falte el inhalador. Pero si todo eso está bien y nada mejora, la pregunta es si era asma.',
        'Mira también lo que toma. El ibuprofeno y sus parientes pueden desatar una crisis en algunas personas con asma. Y los betabloqueadores también, **incluso en gotas para los ojos** [1]. Esas gotas casi nadie las menciona, porque no las considera un medicamento. Pregúntalas por su nombre.',
      ],
    },
    {
      titulo: 'El día de lluvia de Gilma',
      parrafos: [
        '¿Qué le dices, entonces, con ese papel doblado en la mano? Primero, la verdad completa: ese examen dice que el martes estaba bien, no que esté sana. Luego le preguntas tres cosas. ¿A qué hora le da? ¿Qué la dispara? ¿Se había puesto algo antes de soplar?',
        '«Me da a las tres de la mañana. Y sí, me puse dos del azul de mi hijo, para no ir a toser allá». Ahí estaba. Le habían examinado los bronquios recién abiertos con un inhalador prestado.',
        'No le dices que tiene asma. Le escribes en una hoja los horarios, lo que la dispara y ese detalle del inhalador, y la devuelves a su médica con una sugerencia: repetir. Dos semanas después la citaron a las siete de la mañana, tras una noche mala, sin el azul encima. Sopló 2,30 litros. Con el broncodilatador, 2,66.',
        'Hazle la cuenta. Subió trescientos sesenta mililitros, casi dieciséis por ciento. Las dos condiciones, cumplidas, y una historia que calza. Ahora sí tiene nombre, y salió con lo que toda persona con asma necesita: un tratamiento que incluye corticoide inhalado [1]. La buseta chilló en el taller, y esta vez había alguien oyendo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'La misma regla en cuatro espirometrías',
      alt: 'Tabla con cuatro ejemplos: solo cumple el que sube a la vez doce por ciento y doscientos mililitros.',
      columnas: ['VEF1 antes', 'VEF1 después', 'Cambio', '¿Cumple?'],
      filas: [
        ['2,75 L', '2,83 L', '+80 mL y 2,9 %', 'No: ni porcentaje ni volumen'],
        ['1,40 L', '1,58 L', '+180 mL y 12,9 %', 'No: le falta volumen'],
        ['3,60 L', '3,90 L', '+300 mL y 8,3 %', 'No: le falta porcentaje'],
        ['2,30 L', '2,66 L', '+360 mL y 15,7 %', 'Sí: cumple las dos'],
      ],
      nota: 'El porcentaje se calcula sobre el valor previo: después menos antes, dividido por antes. Los cuatro ejemplos son inventados para practicar.',
      fuente: 'Criterio de Reddel et al., 2026 [1]. Cálculos propios.',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: 'Del síntoma al diagnóstico, en mayores de cinco años',
      alt: 'Flujo: con síntomas variables se hace espirometría; si cumple el criterio se confirma; si sale normal se repite en mejor momento, y si sigue normal se buscan apoyos o provocación.',
      preguntas: [
        { pregunta: '¿Los síntomas van y vienen, con silbido, tos, ahogo u opresión?', respuestas: [
          { cuando: 'No, son fijos o atípicos', hacer: 'Pensar primero en otra causa.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Espirometría antes y después del broncodilatador.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Sube 12 % y 200 mL?', respuestas: [
          { cuando: 'Sí', hacer: 'Asma confirmada. Tratamiento con corticoide inhalado.', tono: 'bien' },
          { cuando: 'No', hacer: 'Repetir con síntomas o sin el efecto del broncodilatador.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Sigue sin cumplir y la historia es típica?', respuestas: [
          { cuando: 'Sí', hacer: 'Óxido nítrico, eosinófilos, prueba de provocación o respuesta al corticoide.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Buscar otro diagnóstico.', tono: 'alto' },
        ] },
      ],
      nota: 'La espirometría se prefiere desde los seis años. En los de cinco o menos se usan tres criterios clínicos: silbido repetido, ninguna otra causa probable y mejoría con el tratamiento.',
      fuente: 'Elaborado con la referencia 1.',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Los apellidos más comunes del asma',
      alt: 'Tabla de fenotipos: alérgica, no alérgica, por antiinflamatorios, con obesidad y con obstrucción fija, con su pista y lo que cambia.',
      columnas: ['Fenotipo', 'Pista', 'Qué cambia'],
      filas: [
        ['Alérgica', 'Empieza en la niñez; rinitis, eccema', 'Suele responder bien al corticoide inhalado'],
        ['No alérgica', 'Más en adultos', 'Suele responder menos que la alérgica al corticoide inhalado'],
        ['Por aspirina y antiinflamatorios', 'Adulto con pólipos en la nariz', 'Evitar esos medicamentos; remitir'],
        ['Con obesidad', 'Muchos síntomas', 'El peso hace parte del tratamiento'],
        ['Con obstrucción fija', 'Años de asma; no se normaliza', 'Se confunde con EPOC; el corticoide no puede faltar'],
      ],
      nota: 'Una misma persona puede tener varios rasgos. En un conjunto de datos, casi tres de cada cuatro compartían más de un fenotipo.',
      fuente: 'Xie et al., 2024 [3]; Reddel et al., 2026 [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'Un examen normal responde por un momento',
      texto: 'Si la historia es de asma, una espirometría normal obliga a repetir, no a cerrar el caso. Pregunta siempre si usó broncodilatador antes de soplar.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer sopla 1,40 litros y, tras el broncodilatador, 1,58. ¿Cumple el criterio de GINA 2026?',
      opciones: [
        { texto: 'Sí, porque el aumento pasa del doce por ciento', correcta: false, retro: 'El porcentaje sí pasa: casi trece. Pero subió 180 mililitros y necesitaba 200. Tienen que cumplirse las dos.' },
        { texto: 'No, porque el aumento no llega a doscientos mililitros', correcta: true, retro: 'Exacto. Se queda a veinte mililitros. No confirma, pero tampoco descarta: habría que repetir en otro momento.' },
        { texto: 'No, porque sopla demasiado poco para valorarla', correcta: false, retro: 'Soplar poco no invalida la prueba. Lo que falta aquí es volumen de respuesta.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Un hombre tiene tos nocturna, espirometría normal y eosinófilos altos. También tiene rinitis. ¿Qué significa ese hallazgo?',
      opciones: [
        { texto: 'Apoya el asma, pero la rinitis también los sube', correcta: true, retro: 'Bien. Inclina la balanza sin cerrarla. Falta demostrar que el flujo varía.' },
        { texto: 'Confirma el asma y permite empezar el tratamiento', correcta: false, retro: 'Los eosinófilos no son específicos. La rinitis sola puede explicarlos.' },
        { texto: 'Descarta el asma, porque la rinitis lo explica todo', correcta: false, retro: 'Una cosa no quita la otra. Rinitis y asma van juntas muchas veces.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: 'Practica con un paciente completo',
      texto: 'Resuelve un caso de asma y decide con los datos que te van dando.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/asma',
    },
    {
      titulo: 'Ponte a prueba con preguntas difíciles',
      texto: 'El examen avanzado de asma trae preguntas de diagnóstico y de tratamiento.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-asma',
    },
  ],
  ejemploResuelto: {
    titulo: 'Leer una espirometría en cinco pasos',
    enunciado: 'Un panadero de 34 años silba con la harina y mejora los fines de semana. Su informe dice: VEF1 antes, 2,10 litros; después del broncodilatador, 2,41 litros. No usó inhaladores ese día. ¿Confirma el asma?',
    pasos: [
      { titulo: 'Mira primero la historia', accion: 'Síntomas que cambian y un disparador claro.', porque: 'Sin síntomas variables, el número solo no hace el diagnóstico.' },
      { titulo: 'Resta', accion: '2,41 − 2,10 = 0,31 litros. Son 310 mL.', porque: 'Pasa de 200 mL. Primera condición cumplida.' },
      { titulo: 'Divide por el valor previo', accion: '0,31 ÷ 2,10 = 0,148. Es 14,8 %.', porque: 'Se divide por el de antes, no por el de después. Pasa de 12 %: segunda condición cumplida [1].' },
      { titulo: 'Revisa si la prueba era válida', accion: 'No usó broncodilatador antes.', porque: 'Si lo hubiera usado, un resultado negativo no valdría. Aquí es positivo y sin interferencia.' },
      { titulo: 'Pregunta qué más dice la historia', accion: 'Empeora en el trabajo y mejora al descansar. Remítelo con ese dato.', porque: 'La posibilidad de un asma por el trabajo es motivo para consultar al especialista [1].' },
    ],
    conclusion: 'Cumple el criterio y la historia calza. El dato más valioso para su futuro no estaba en el informe: mejora los fines de semana.',
  },
  practica: {
    titulo: 'Tres soplidos de un mismo ingeniero', objetivo: [2, 3],
    enunciado: 'Un ingeniero de 29 años tose al trotar. En marzo sopló 3,60 litros y luego 3,90. En abril, sin síntomas, 3,85 y luego 3,95. En mayo lo citaron con tos, después de trotar, y sopló 3,10 y luego 3,60.',
    preguntas: [
      '¿Cuál de las tres pruebas cumple el criterio?',
      '¿Por qué las otras dos no lo descartan?',
      '¿Qué le habrías preguntado en marzo?',
    ],
    pistas: [
      'Haz las dos cuentas en cada una. Con una sola condición no basta.',
      'Fíjate en qué momento se hizo cada prueba.',
      'Piensa en lo que pudo abrir el bronquio antes de soplar.',
    ],
    solucion: [
      'Solo la de mayo: sube 500 mL, y 0,50 ÷ 3,10 da 16,1 %. En marzo subió 300 mL, pero 8,3 %. En abril, 100 mL y 2,6 %.',
      'Porque el asma varía. En abril no tenía síntomas: el bronquio estaba abierto y quedaba poco por abrir. Una función normal no descarta [1].',
      'Si había usado salbutamol en las horas anteriores. Conviene que pasen entre cuatro y seis horas desde la última dosis, si puede estar sin él [2].',
    ],
  },
  caso: {
    titulo: 'Las gotas que nadie contó', objetivo: 5,
    contexto: 'Una abogada de 61 años con asma controlada por años lleva dos meses silbando. Usa bien su inhalador y no ha faltado a ninguna dosis. Cuando preguntas por otros medicamentos dice «ninguno». Al insistir, recuerda «unas goticas para la presión del ojo», timolol, que empezó hace dos meses y medio.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le digo que suspenda hoy las gotas y espere a ver si mejora', correcta: false, retro: 'El glaucoma sin tratar daña la vista sin avisar. Suspender por tu cuenta cambia un riesgo por otro.' },
      { texto: 'Sugiero al médico subir la dosis de su corticoide inhalado', correcta: false, retro: 'Sería tratar el efecto de las gotas con más medicamento. La causa seguiría ahí, dos veces al día.' },
      { texto: 'Aviso hoy a sus médicos que el timolol coincide con el silbido', correcta: true, retro: 'Eso es. El timolol es un betabloqueador, y en gotas también puede desatar crisis de asma. Se comunica el mismo día, para que decidan el cambio sin dejar el ojo desprotegido. Si se ahoga, va a urgencias.' },
    ],
  },
  errores: [
    { error: 'Decirle a alguien con espirometría normal que «los pulmones están sanos».', correccion: 'Estaban bien en ese momento. Si la historia es de asma, se repite con síntomas o sin el efecto del broncodilatador [1].' },
    { error: 'Dar por cumplido el criterio con una sola condición.', correccion: 'Son 12 % y 200 mL, las dos a la vez, sobre el valor de antes.' },
    { error: 'Pensar que sin alergias ni infancia asmática no puede ser asma.', correccion: 'Hay asma que empieza en la edad adulta y sin alergia [3].' },
    { error: 'Tratar los eosinófilos altos como prueba de asma.', correccion: 'También suben con rinitis, eccema o parásitos. Apoyan una historia típica; solos no confirman.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos cosas tienen que variar para hablar de asma?', respuesta: 'Los síntomas y el flujo de aire al botar.' },
    { objetivo: 2, pregunta: '¿Cuál es el criterio de reversibilidad que mantiene GINA 2026?', respuesta: 'Un aumento del VEF1 o de la capacidad vital de al menos 12 % y 200 mL frente al valor previo.' },
    { objetivo: 2, pregunta: 'VEF1 de 1,90 litros antes y 2,18 después. ¿Cumple?', respuesta: 'Sí. Sube 280 mL, y 0,28 ÷ 1,90 da 14,7 %.' },
    { objetivo: 3, pregunta: '¿Cuándo conviene repetir una espirometría que salió normal?', respuesta: 'Durante los síntomas, después de ejercicio o cuando ya pasó el efecto del broncodilatador.' },
    { objetivo: 4, pregunta: '¿Qué asma suele empezar en la niñez y responder bien al corticoide inhalado?', respuesta: 'La alérgica.' },
    { objetivo: 5, pregunta: '¿Qué gotas para los ojos hay que preguntar en una persona con asma?', respuesta: 'Los betabloqueadores, como el timolol. Pueden desatar una crisis.' },
  ],
  resumen: [
    'El asma se define por lo que cambia: los síntomas y el flujo de aire.',
    'Se confirma con un aumento de 12 % y 200 mL, las dos cosas a la vez. Si no se cumple, se repite en mejor momento.',
    'Una espirometría normal no la descarta. Pregunta por el broncodilatador previo.',
    'Los fenotipos explican por qué dos asmas parecidas responden distinto.',
    'Si un asma bien tratada no mejora, revisa la técnica, las gotas, los antiinflamatorios y, después, el diagnóstico.',
  ],
  referencias: [GINA26, ESPIROMETRIA, XIE, RIEMANN, TUMOR],
  keywords: ['asma', 'GINA 2026', 'espirometría', 'reversibilidad', 'VEF1', 'fenotipos de asma', 'óxido nítrico exhalado', 'eosinófilos', 'timolol', 'diagnóstico de asma'],
};
