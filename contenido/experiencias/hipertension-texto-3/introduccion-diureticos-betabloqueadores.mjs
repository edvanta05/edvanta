/**
 * El caso de Filomena es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026 desde PubMed y PubMed Central.
 * Texto completo: Zeniodi 2026, Cameron 2025, Mancia 2024, Brie 2026 (explican las guías), Fuchs 2025 (diuréticos),
 *   Williams 2015 (PATHWAY-2), Minutolo 2023, Kardalas 2018 y Kwon 2020 (la foto del regaliz).
 * Solo resumen: guía AHA/ACC 2025, Dahlöf 2002 (LIFE), Wiysonge 2017 (Cochrane), Miller 1975, Egstrup 1988.
 * No se abrió: el texto de la guía ESC 2024. La red del entorno bloquea esa editorial.
 *
 * Diferencias entre fuentes que la clase muestra:
 *   ESC 2024 y AHA/ACC 2025 dejan los betabloqueadores para quien tiene otra indicación.
 *   ESH 2023 los conserva entre las cinco familias mayores (Mancia, Zeniodi).
 *
 * Cálculo propio: en LIFE, riesgo relativo de derrame de 0,75 = una cuarta parte menos.
 */
import { zeniodi, cameron, brie, fuchs, aha, life, betabloqueadores, mancia, minutolo, kardalas, pathway2, miller, egstrup } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: diuréticos, betabloqueadores y fármacos de segunda línea',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida a la tercera unidad del Curso de Farmacoterapia de la Hipertensión Arterial. Hoy nos vamos a una cancha de tierra en el Chocó. Allá, una entrenadora nos va a ayudar a responder una duda que se oye mucho en la farmacia: si mi pastilla ya no es de las primeras, ¿estoy mal tratada?' },
  objetivo: 'El objetivo de esta clase es que puedas ubicar cada familia de esta unidad: cuáles sirven para empezar, cuáles necesitan un motivo especial y cuáles entran cuando tres no alcanzan. Y que sepas qué preguntar antes de opinar sobre una fórmula.',
  gancho: {
    titulo: 'La pastilla que dejaron por fuera',
    texto: 'Filomena tiene cincuenta y ocho años y entrena un equipo de fútbol femenino en Condoto. Toma atenolol desde hace quince años y losartán desde hace cinco. Anoche su sobrina le leyó en el celular que el atenolol «ya no es de primera línea». Hoy llega con la caja en la mano y el pito todavía colgado del cuello. «Profe», te dice, porque a todo el mundo le dice así, «¿llevo quince años jugando con la suplente? Yo esta me la quito hoy mismo».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Un grupo de personas conversa alrededor de una mesa durante una actividad educativa de salud.',
      pie: 'La duda de Filomena casi nunca se pregunta en la consulta. Aparece en la casa, en un grupo o en el mostrador.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/electro-de-esfuerzo-con-isquemia.webp', ancho: 750, alto: 244, credito: { fuente: 'Kang H, Takemoto M, Watanabe T, et al. Eur Heart J Case Rep. 2024;9(1):ytae701, figura 3', url: 'https://doi.org/10.1093/ehjcr/ytae701', licencia: 'CC BY 4.0', cambios: 'Recorte: panel C.' },
      alt: 'Trazado de electrocardiograma tomado durante el ejercicio. En varias derivaciones, la línea que sigue a cada latido queda hundida por debajo de su nivel normal.',
      pie: 'Electrocardiograma de un hombre de 64 años con dolor en el pecho al esforzarse. Durante la prueba de ejercicio, un tramo de la línea se hunde: al corazón le falta sangre. En la angina, el betabloqueador tiene un trabajo propio, que va más allá de bajar la presión. No es el corazón de Filomena.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/raiz-de-regaliz-seca.webp', ancho: 800, alto: 474, credito: { fuente: 'Kwon YE, Oh DJ, Choi HM. Medicine (Baltimore). 2020;99(30):e21094, figura 1', url: 'https://doi.org/10.1097/MD.0000000000021094', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Seis rodajas secas y alargadas de una raíz, amarillas por dentro y con corteza café, sobre un fondo blanco.',
      pie: 'Raíz seca de regaliz. Un hombre de 79 años con hipertensión la tomó en té todos los días durante año y medio. Llegó con el potasio en 1,8, muy bajo, y sin síntomas. Primero dijo que no usaba hierbas. Por eso se pregunta dos veces.',
    },
  ],
  activacion: [
    {
      pregunta: 'En un equipo de fútbol, la arquera casi nunca mete goles. ¿Eso la hace mala jugadora?',
      respuesta: 'No. Está en la cancha para otra cosa. Con los medicamentos pasa igual: antes de juzgarlos hay que saber para qué los pusieron.',
    },
    {
      pregunta: 'De la unidad pasada: ¿cuáles son las familias con las que se empieza a tratar la hipertensión?',
      respuesta: 'Un IECA o un ARA-II, un calcioantagonista de acción larga y un diurético tipo tiazida. Las dos primeras ya las estudiaste. La tercera empieza en esta unidad.',
    },
  ],
  objetivos: [
    'Ubicar cada familia: para empezar, con motivo especial o como refuerzo.',
    'Explicar por qué los betabloqueadores dejaron de ser primera línea y qué se discute todavía.',
    'Reconocer en qué parte del riñón actúa cada diurético y qué le hace al potasio.',
    'Decidir qué se revisa antes de sumar un cuarto medicamento.',
    'Responder a quien quiere suspender su medicamento por algo que leyó.',
  ],
  conceptos: [
    { icono: 'Users', termino: 'Primera línea', definicion: 'Las familias con las que se empieza en la mayoría de las personas, porque bajan la presión y previenen infartos y derrames [1,2].' },
    { icono: 'Target', termino: 'Indicación propia', definicion: 'Una enfermedad que, por sí sola, justifica un medicamento. Por ejemplo, la angina para un betabloqueador [3].' },
    { icono: 'Shuffle', termino: 'Cuarto fármaco', definicion: 'El que se suma cuando tres, bien tomados y en buena dosis, no controlan la presión [3].' },
    { icono: 'Droplets', termino: 'Diurético', definicion: 'Medicamento que hace que el riñón deje salir más sodio, y con él, agua [4].' },
  ],
  mapa: {
    centro: 'La unidad en una cancha',
    ramas: [
      { titulo: 'Titular', icono: 'Users', nodos: ['Tiazidas y similares', 'Junto a IECA o ARA-II y calcioantagonista'] },
      { titulo: 'Con motivo propio', icono: 'Activity', nodos: ['Betabloqueadores', 'Angina, arritmia, falla cardíaca'] },
      { titulo: 'Refuerzo', icono: 'Shuffle', nodos: ['Espironolactona', 'Alfabloqueador, clonidina, minoxidil'] },
      { titulo: 'Si el riñón filtra poco', icono: 'Droplets', nodos: ['Diuréticos de asa', 'También si hay hinchazón'] },
      { titulo: 'Se vigila', icono: 'FlaskConical', nodos: ['Potasio y sodio', 'Creatinina', 'Pulso'] },
    ],
  },
  secciones: [
    {
      titulo: 'La lista de convocadas',
      parrafos: [
        'Todos los viernes, Filomena pega en la pared la lista de las que juegan. Once arrancan. Las demás no son malas: esperan una situación que las necesite.',
        'Las guías de hipertensión hacen algo parecido. La europea de 2024 y la de Estados Unidos de 2025 coinciden en las que arrancan. Son un IECA o un ARA-II, un calcioantagonista de acción larga y **un diurético tipo tiazida** [1,2]. Se escogieron porque bajan la presión y porque, en ensayos grandes, evitaron infartos, derrames y muertes.',
        'Fíjate en quién está ahí. El diurético arranca. Mucha gente lo ve como la pastilla vieja y barata que se agrega al final, y no es así. La próxima clase es toda para él.',
        'El betabloqueador ya no aparece en esa primera lista. Ni en la europea ni en la de Estados Unidos. La sobrina de Filomena leyó bien. Lo que le faltó leer fue el renglón que sigue, y ese es el que cambia la respuesta.',
        'Una aclaración honesta. Las guías completas no las pudimos abrir: de la estadounidense leímos el resumen [5]. Lo que te contamos viene de artículos que sí leímos enteros. Uno lo firman dos de los autores de esa guía [2]. Otro compara las europeas [1].',
      ],
    },
    {
      titulo: 'Por qué perdió el puesto',
      parrafos: [
        'El betabloqueador le baja las revoluciones al corazón. Late más despacio, con menos fuerza, y la presión cede. Durante décadas fue de los primeros en formularse.',
        'Entonces lo pusieron a competir. En un ensayo con más de nueve mil personas, unas recibieron losartán y otras atenolol. La presión bajó parecido. Pero con losartán hubo **una cuarta parte menos de derrames cerebrales** [6]. Otros estudios apuntaron hacia el mismo lado. Al reunirlos, los betabloqueadores previnieron menos derrames que los calcioantagonistas y que los medicamentos que frenan la angiotensina [7].',
        'Menos no quiere decir nada. Frente a no tratar, sí reducen los derrames [7]. Y hay un detalle que se cuenta poco: tres de cada cuatro personas de esos ensayos recibieron atenolol [7]. No sabemos si los más nuevos se comportan igual.',
        'Por eso no todo el mundo está de acuerdo. La Sociedad Europea de Hipertensión, en su guía de 2023, los conserva entre las cinco familias principales. Sus autores dicen que todas las familias tienen un punto flojo, y que a esta se le cobra más duro [8]. La Sociedad Europea de Cardiología, en la de 2024, los deja para cuando hay **otra enfermedad que los pide** [1,3].',
        '¿Cuáles? Angina, un infarto que debilitó el corazón, insuficiencia cardíaca con fracción de eyección reducida, o una fibrilación auricular a la que hay que bajarle la velocidad [3]. Ahí no son suplentes de nadie.',
      ],
    },
    {
      titulo: 'Un riñón con tres salidas',
      parrafos: [
        'Vamos a los diuréticos. El riñón filtra la sangre y después se arrepiente de casi todo: recupera el agua y la sal que dejó pasar. Lo hace a lo largo de un tubo delgadísimo. Un diurético impide esa recuperación en un tramo.',
        'Según el tramo, cambia el carácter del medicamento. Los **de asa**, como la furosemida, actúan en la mitad del recorrido. Son los más bruscos: orina mucha, y pronto. Sirven cuando hay líquido de más o cuando el riñón filtra muy poco [4].',
        'Las **tiazidas** trabajan más adelante, donde queda poca sal por recuperar. Sacan menos, pero con constancia. Con las semanas pasa algo curioso: el volumen vuelve casi a lo normal y la presión sigue baja, porque las arterias se relajan [9]. Nadie ha explicado eso del todo.',
        'Al final del tubo mandan los **ahorradores de potasio**: espironolactona y amilorida. Sacan poquita sal. A cambio, el potasio se queda.',
        '¿Por qué importa tanto el potasio? Porque con él se cargan los músculos y el corazón, como la batería de una linterna. Si baja mucho, aparecen debilidad, calambres y arritmias [10]. Si sube mucho, el corazón también se enreda. Y casi nunca avisa: se descubre con un examen de sangre.',
        'Y esa es la pareja que tienes que grabarte. Asa y tiazidas **botan potasio**. Los del final **lo guardan**. Si te aprendes una sola cosa de esta sección, que sea esa.',
      ],
    },
    {
      titulo: 'El cambio del minuto ochenta',
      parrafos: [
        'Hay partidos que no se ganan con las once. Tres medicamentos bien escogidos, en buena dosis, y la presión sigue alta. Ahí se piensa en un cuarto.',
        'Un ensayo del Reino Unido lo puso a prueba con trescientas treinta y cinco personas. Cada una pasó por cuatro turnos: espironolactona, bisoprolol, doxazosina y una tableta sin medicamento. La espironolactona bajó la presión casi nueve puntos más que la tableta vacía. Y unos **cuatro puntos más** que los otros dos [11]. Las dos guías la ponen de primera en esa lista de espera [3].',
        'No es para todo el mundo. Como guarda potasio, la europea la limita a quien filtra al menos treinta y tiene el potasio en cuatro y medio o menos [3]. Si no se puede, siguen en la fila los betabloqueadores, los alfabloqueadores y los de acción central, como la clonidina [3].',
        'Quedan los veteranos que casi no salen del camerino: la hidralazina y el minoxidil. Son potentes y traen problemas propios. También hay moléculas nuevas que apenas están empezando. A todos ellos les vas a dedicar una clase, y vas a ver qué se sabe y qué falta.',
        'Pero antes de hacer un cambio, Filomena mira por qué están perdiendo. A veces una jugadora está lesionada y nadie avisó. Con la presión es igual. ¿Se está tomando los tres? ¿Se midió bien, y también en la casa? ¿Hay algo que la esté subiendo?',
        'Ese «algo» puede ser un antiinflamatorio, un descongestionante o una bebida. El regaliz, por ejemplo, imita a la aldosterona: sube la presión y vacía el potasio [10]. **Muchas hipertensiones difíciles se arreglan quitando, no agregando.** La unidad que sigue le dedica una clase entera.',
      ],
    },
    {
      titulo: 'El renglón que faltaba',
      parrafos: [
        'Volvamos al mostrador. Filomena quiere quitarse el atenolol hoy. Antes de decirle sí o no, le haces la pregunta de esta clase: «¿Para qué se lo mandaron?».',
        'Se queda pensando. «Porque el corazón se me desbocaba. En pleno partido. Me hicieron ir hasta Quibdó». Saca del bolso un resumen viejo, doblado en cuatro. Dice fibrilación auricular.',
        'Ahí está. El atenolol no estaba en la cancha solo por la presión: le cuida la velocidad al corazón. «Usted a la arquera no la saca porque no mete goles», le dices. Se ríe duro.',
        'Y le explicas lo otro, lo urgente. Un betabloqueador **no se deja de golpe**. En personas con angina, suspenderlo de un día para otro disparó el dolor y hasta infartos [12,13]. Si algún día hay que retirarlo, se baja por pasos y con quien la trata.',
        'Queda un asunto. Su presión va en 148 sobre 88 desde hace meses, con dos medicamentos. En su lista de titulares falta alguien. Le escribes a su médica con cuatro datos: la presión, el pulso en 64, la razón del atenolol y que no hay diurético. También le preguntas por el potasio, el sodio y la creatinina más recientes, que se necesitan antes de decidir. Y si ya valoraron un anticoagulante, porque con esa arritmia siempre se pregunta.',
        'Tres días después hubo respuesta. La médica dejó el atenolol, pidió los exámenes y agregó un diurético en dosis baja. A la semana siguiente, Filomena te mandó una foto de la lista del viernes. De última, con marcador rojo, había escrito: «Arquera: atenolol. Esa no se toca».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 3, titulo: 'Tres tramos, tres temperamentos',
      alt: 'Esquema del recorrido de la orina en el riñón: los diuréticos de asa actúan en la mitad y botan potasio; las tiazidas, más adelante, también lo botan; la espironolactona y la amilorida, al final, lo guardan.',
      origen: 'La orina recién filtrada avanza por el tubo',
      nodos: [
        { icono: 'Droplets', titulo: 'En la mitad: de asa', efecto: 'Botan potasio', texto: 'Furosemida. Mucha orina y pronto.', tono: 'alerta' },
        { icono: 'Timer', titulo: 'Más adelante: tiazidas', efecto: 'Botan potasio', texto: 'Hidroclorotiazida, clortalidona, indapamida. Suaves y constantes.', tono: 'alerta' },
        { icono: 'ShieldCheck', titulo: 'Al final: ahorradores', efecto: 'Guardan potasio', texto: 'Espironolactona, amilorida.', tono: 'bien' },
      ],
      resultado: 'El sitio donde actúa te dice cuánto orina la persona y hacia dónde se mueve su potasio.',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Quién juega, y para qué',
      alt: 'Tabla con cada familia de la unidad, su papel en la hipertensión, cuándo se piensa en ella y qué se vigila.',
      columnas: ['Familia', 'Papel', 'Se piensa en ella', 'Se vigila'],
      filas: [
        ['Tiazidas y similares', 'Primera línea', 'Desde el comienzo, casi siempre en pareja', 'Potasio, sodio, ácido úrico'],
        ['Betabloqueadores', 'Con indicación propia', 'Angina, arritmia, falla cardíaca', 'Pulso, bronquios'],
        ['Espironolactona', 'Cuarto fármaco', 'Tres bien tomados no alcanzan', 'Potasio, creatinina'],
        ['Diuréticos de asa', 'Situación especial', 'Filtra poco o hay hinchazón', 'Potasio, deshidratación'],
        ['Doxazosina, clonidina', 'Refuerzo', 'La espironolactona no se puede', 'Mareo al pararse, sueño'],
      ],
      nota: 'La Sociedad Europea de Hipertensión, en 2023, pone a los betabloqueadores entre las cinco familias principales.',
      fuente: 'Elaborada con las referencias [1,2,3,4,8].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: '«Leí que esta ya no se usa»',
      alt: 'Flujo para responder a quien quiere dejar un medicamento por algo que leyó: preguntar para qué se lo formularon, cómo se siente y cómo están su presión y su pulso, y decidir a quién se avisa.',
      preguntas: [
        { pregunta: '¿Para qué se la formularon?', respuestas: [
          { cuando: 'Tiene una razón además de la presión', hacer: 'Se queda. Explícale cuál es su trabajo.', tono: 'bien' },
          { cuando: 'Solo para la presión, o no sabe', hacer: 'No se quita hoy. Sigue preguntando.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Le está haciendo daño?', respuestas: [
          { cuando: 'Desmayo, ahogo o pulso muy lento', hacer: 'Que la valoren hoy.', tono: 'alto' },
          { cuando: 'Cansancio u otra molestia', hacer: 'Escríbele a quien la trata, con el pulso y la presión.', tono: 'alerta' },
          { cuando: 'Se siente bien', hacer: 'Mira la presión.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿La presión está en su meta?', respuestas: [
          { cuando: 'Sí', hacer: 'Continúa. El tema se conversa en la próxima cita.', tono: 'bien' },
          { cuando: 'No', hacer: 'Pide que revisen el esquema: puede faltar una familia de primera línea.', tono: 'alerta' },
        ] },
      ],
      nota: 'Es una ayuda para conversar en el mostrador. Suspender, cambiar o bajar la dosis lo decide quien formula.',
      fuente: 'Elaborado con las referencias [1,3,12].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'De golpe, no',
      texto: 'Quien toma un betabloqueador no lo suspende de un día para otro. Si tiene angina, el dolor puede volver más fuerte. Si quiere dejarlo, el camino empieza por una llamada a quien lo formuló.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un compañero te dice: «El betabloqueador salió de la primera línea porque no previene derrames». ¿Qué le corriges?',
      opciones: [
        { texto: 'Que sí los previene, aunque menos que otras familias', correcta: true, retro: 'Así es. Frente a no tratar, los reduce. Frente a losartán o a un calcioantagonista, se queda corto.' },
        { texto: 'Que los previene igual, y salió porque es más costoso', correcta: false, retro: 'El motivo no fue el precio. En las comparaciones hubo más derrames con ellos, sobre todo con atenolol.' },
        { texto: 'Que no salió, porque todas las guías lo dejan de primero', correcta: false, retro: 'Solo la Sociedad Europea de Hipertensión, en 2023, lo mantiene entre las principales. Las otras dos lo reservan.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una persona toma furosemida e hidroclorotiazida. ¿Qué esperas que le pase al potasio?',
      opciones: [
        { texto: 'Que suba, porque las dos le hacen perder agua', correcta: false, retro: 'Perder agua no lo sube. Las dos dejan pasar sodio, y con él se va el potasio.' },
        { texto: 'Que quede igual, porque una compensa a la otra', correcta: false, retro: 'No se compensan. Las dos empujan hacia el mismo lado.' },
        { texto: 'Que baje, porque las dos hacen que se pierda', correcta: true, retro: 'Correcto. Es una pareja potente y necesita control de laboratorio cercano.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Conoce a las tres que vienen',
      texto: 'Abre la monografía de la furosemida y busca dos cosas: en qué parte del riñón actúa y qué exámenes pide.',
      boton: 'Ver la furosemida', ruta: '/vademecum/furosemida',
    },
    {
      titulo: 'Mide con qué llegas',
      texto: 'El examen de hipertensión mezcla las familias de la unidad pasada con las de esta. Hazlo ahora y repítelo al final.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-de-hipertension-arterial',
    },
  ],
  ejemploResuelto: {
    titulo: 'Tres pastillas y ninguna titular',
    enunciado: 'Un hombre de 61 años toma doxazosina en la noche, clonidina dos veces al día y propranolol. Su presión está en 156 sobre 90. No tiene angina, arritmia ni problemas del corazón. Le formularon el propranolol hace diez años «para la presión». Quiere saber si le hace falta una más.',
    pasos: [
      { titulo: 'Clasifica lo que toma', accion: 'Dos de refuerzo y un betabloqueador sin indicación propia.', porque: 'Antes de contar pastillas, se mira qué papel cumple cada una.' },
      { titulo: 'Busca quién falta', accion: 'No hay IECA ni ARA-II, no hay calcioantagonista y no hay tiazida.', porque: 'Las tres familias que arrancan están ausentes. Eso no es una hipertensión que resiste: está mal armada.' },
      { titulo: 'Pregunta por qué', accion: '¿Las tomó antes? ¿Le hicieron daño? ¿Tiene gota, tos, hinchazón, enfermedad del riñón?', porque: 'Puede haber una buena razón que nadie anotó.' },
      { titulo: 'Señala los riesgos del cambio', accion: 'Ni el propranolol ni la clonidina se suspenden de golpe.', porque: 'Los dos pueden rebotar. Por eso el orden lo define quien formula.' },
      { titulo: 'Escribe la propuesta', accion: 'Informas lo que falta y preguntas si conviene rehacer el esquema con familias de primera línea.', porque: 'La respuesta a «¿me falta una más?» puede ser «le faltan otras».' },
    ],
    conclusion: 'Tres medicamentos no son lo mismo que tres medicamentos de primera línea. Mira los nombres antes que el número.',
  },
  practica: {
    titulo: 'La cuarta caja de Abundio', objetivo: [1, 4],
    enunciado: 'Abundio, de 66 años, toma losartán, amlodipino e indapamida en buenas dosis. En el consultorio marca 152 sobre 86. Le hablaron de agregar espironolactona. Trae exámenes de hace un mes: potasio 4,9 y filtración de 52. Cuenta que hace seis semanas toma diclofenaco casi todos los días por la rodilla. No se ha medido en la casa.',
    preguntas: [
      '¿Qué hace falta aclarar antes de llamar «resistente» a su hipertensión?',
      '¿La espironolactona cumple hoy las condiciones de la guía europea?',
      '¿Qué le propones al médico?',
    ],
    pistas: [
      'Un antiinflamatorio puede subir la presión y también el potasio.',
      'La guía europea mira dos números: la filtración y el potasio.',
      'Quitar también es una intervención.',
    ],
    solucion: [
      'Falta saber si toma los tres todos los días, cuánto marca en la casa y cuánto pesa el diclofenaco en esa cifra.',
      'La filtración de 52 pasa el corte de 30. El potasio de 4,9 no: la guía europea la limita a 4,5 o menos. Hoy no cumple.',
      'Que revisen si puede dejar el diclofenaco y qué usar para la rodilla. Que se mida en casa una semana y se repitan potasio y creatinina. Si con eso sigue alta, entonces se conversa el cuarto fármaco.',
      'A Abundio le dices que no suspenda sus tres medicamentos y que no compre otro antiinflamatorio por su cuenta.',
    ],
  },
  caso: {
    titulo: 'La cadena de los doce mil', objetivo: [5, 2],
    contexto: 'En el grupo de WhatsApp de la vereda circula un audio: «Boten el metoprolol, que ya las guías lo quitaron». Un vecino de 70 años, que tuvo un infarto el año pasado y quedó con el corazón débil, te escribe: «Hoy no me lo tomé. Me siento bien. ¿Hice bien?».',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que hizo bien, porque las guías nuevas ya no lo recomiendan', correcta: false, retro: 'Lo quitaron de la primera línea para la presión sola. Con un corazón débil después de un infarto, tiene un trabajo propio.' },
      { texto: 'Que se tome doble mañana para reponer la dosis de hoy', correcta: false, retro: 'Duplicar puede bajarle demasiado el pulso y la presión. Se retoma la dosis de siempre.' },
      { texto: 'Que lo retome como lo tenía formulado y avise en su control', correcta: true, retro: 'Correcto. Su corazón es la razón de ese medicamento y suspenderlo de golpe es riesgoso. Si tiene dolor de pecho o ahogo, va a urgencias.' },
    ],
  },
  errores: [
    { error: 'Decir que un medicamento es malo porque salió de la primera línea.', correccion: 'Salió como opción para empezar. Con una indicación propia sigue siendo de los primeros [3].' },
    { error: 'Dejar el diurético para el final.', correccion: 'La tiazida está entre las familias con las que se empieza [1,2].' },
    { error: 'Sumar el cuarto medicamento sin revisar los tres primeros.', correccion: 'Primero se confirma la toma, la medida en casa y lo que pueda estar subiendo la presión [3].' },
    { error: 'Creer que todos los diuréticos bajan el potasio.', correccion: 'Los de asa y las tiazidas lo bajan. La espironolactona y la amilorida lo suben.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'De las familias de esta unidad, ¿cuál sirve para empezar en la mayoría de las personas?', respuesta: 'Las tiazidas y sus similares. Las otras necesitan un motivo especial o entran cuando las primeras no alcanzan.' },
    { objetivo: 2, pregunta: '¿Qué se discute todavía sobre los betabloqueadores?', respuesta: 'Si deben seguir entre las familias principales. La Sociedad Europea de Hipertensión dice que sí. Las guías de 2024 y 2025 los reservan. Además, casi toda la comparación se hizo con atenolol.' },
    { objetivo: 3, pregunta: '¿Por qué la amilorida y la furosemida mueven el potasio hacia lados contrarios?', respuesta: 'Porque actúan en tramos distintos. La furosemida trabaja en la mitad del tubo y hace que se pierda. La amilorida trabaja al final y lo guarda.' },
    { objetivo: 4, pregunta: '¿Qué tres cosas miras antes de pensar en un cuarto fármaco?', respuesta: 'Que tome los tres, que la presión esté alta también en la casa y que no haya algo que la suba, como un antiinflamatorio.' },
    { objetivo: 5, pregunta: 'Alguien quiere dejar hoy su atenolol por una noticia. ¿Cuál es la primera pregunta?', respuesta: '«¿Para qué se lo mandaron?». Y mientras se aclara, no lo suspende de golpe.' },
  ],
  resumen: [
    'La tiazida arranca en el equipo, junto a un IECA o un ARA-II y un calcioantagonista.',
    'El betabloqueador se reserva para quien tiene angina, ciertas arritmias o un corazón débil. La Sociedad Europea de Hipertensión todavía lo cuenta entre los principales.',
    'De asa y tiazidas botan potasio. Espironolactona y amilorida lo guardan.',
    'Antes del cuarto medicamento se revisa la toma, la medida en casa y lo que sube la presión.',
    'La pregunta que ordena todo es «¿para qué se lo mandaron?».',
  ],
  referencias: [zeniodi, cameron, brie, fuchs, aha, life, betabloqueadores, mancia, minutolo, kardalas, pathway2, miller, egstrup],
  keywords: ['primera línea hipertensión', 'segunda línea hipertensión', 'betabloqueadores en hipertensión', 'diuréticos', 'cuarto fármaco', 'ESC 2024', 'AHA/ACC 2025', 'indicación preferente'],
};
