/**
 * Fuentes: ver fuentes.mjs. En esta clase, completos: el consenso ADA/EASD 2026,
 * ADA-KDIGO y Vázquez 2024. Solo el resumen: Zelniker 2019, SUSTAIN-6, FLOW, SUMMIT,
 * STEP-HFpEF DM, FIGHT, LIVE, SURPASS-CVOT y los metanálisis.
 *
 * El consenso no fija un orden entre iSGLT2 y terapias basadas en GLP-1 cuando la
 * persona necesita las dos. La clase lo dice así y propone un criterio práctico.
 *
 * Cálculo: Edilberto, 92 kg y 1,72 m: 92 / 2,9584 = 31,1 kg/m².
 * Eusebio, 52 kg y 1,60 m: 52 / 2,56 = 20,3 kg/m².
 */
import { consenso, stepHf, summit, fight, live, adaKdigo, flow, sustain6, surpassCvot } from './fuentes.mjs';

export default {
  titulo: 'Cómo elegir entre iSGLT2, agonista GLP-1 y tirzepatida según el perfil del paciente',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida a esta clase del Curso de Farmacoterapia de la Diabetes, la de tomar decisiones. Ya conoces por separado los tres grupos de esta unidad. Ahora viene lo más útil: ponerlos uno al lado del otro. No vas a encontrar un ganador, porque no lo hay. Vas a encontrar una manera de pensar que sirve con la persona que tienes enfrente, y también con la que entre mañana y no se parezca a nadie.' },
  objetivo: 'El objetivo de esta clase es que, con cinco o seis datos de una persona, puedas decir qué grupo le conviene primero, por qué, qué lo impediría y cuándo la mejor decisión es no agregar nada.',
  gancho: {
    titulo: '«Quiero la misma de mi vecina»',
    texto: 'Judith llega decidida. A su vecina Marleny la tirzepatida le bajó el azúcar, once kilos y dos tallas de pantalón. Judith tiene la misma edad, la misma diabetes y casi la misma hemoglobina glicosilada. «Si a ella le sirvió, a mí también», dice, y quiere que la ayudes a convencer al médico. Hay un detalle que contó de pasada. El mes pasado estuvo hospitalizada porque se ahogaba al acostarse, y le dijeron que el corazón le quedó «trabajando al 30 %». Judith es delgada. Marleny, no. Dos mujeres, la misma cifra, dos respuestas distintas. ¿Cuál le darías a Judith?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Dos profesionales de la salud estudian juntos con un computador portátil y un cuaderno en una biblioteca.',
      pie: 'Elegir bien casi nunca depende de saber más nombres. Depende de hacer las preguntas en el orden correcto.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/higado-con-grasa-e-inflamacion.webp', ancho: 669, alto: 429,
      alt: 'Cuatro fotos de tejido del hígado al microscopio. En dos, sobre fondo rosado, se ven muchos huecos blancos y redondos; en las otras dos, franjas azules rodean las células.',
      pie: 'Un hígado con grasa e inflamación. Los huecos blancos son gotas de grasa. Lo azul es cicatriz, que en un hígado sano casi no se ve. En esta etapa, antes de la cirrosis, la semaglutida inyectable tiene la mejor evidencia del grupo.',
      credito: { fuente: 'Büyük M, Berker N, Bağbudar S, et al. Medicine (Baltimore). 2025;104(15):e42108, figura 1', url: 'https://doi.org/10.1097/MD.0000000000042108', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles a, b, c y d.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/masa-muscular-en-tomografia.webp', ancho: 721, alto: 300,
      alt: 'Dos cortes de tomografía del abdomen, lado a lado. El músculo está pintado de verde: a la izquierda forma un anillo grueso y a la derecha uno delgado.',
      pie: 'Dos personas a la misma altura de la cintura. El verde es músculo. La de la derecha tiene muy poco, y por fuera quizá no se nota. En ella, un medicamento que quita el hambre puede costar más de lo que da. Son pacientes de un estudio sobre nutrición, no sobre estos fármacos.',
      credito: { fuente: 'Ono S, Furuhashi H, Kisaki S, et al. J Clin Med. 2023;12(10):3360, figura 1', url: 'https://doi.org/10.3390/jcm12103360', licencia: 'CC BY 4.0', cambios: 'Recorte: panel A.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si solo pudieras hacerle una pregunta a Judith antes de opinar, ¿cuál sería?',
      respuesta: 'Muchos preguntarían cuánto tiene de azúcar. Sirve más saber si ha tenido problemas del corazón, del riñón o de las arterias. De ahí sale la mayor parte de la decisión.',
    },
    {
      pregunta: '¿Se te ocurre alguien con diabetes a quien no le darías ninguno de los tres?',
      respuesta: 'Sí existe. Piensa en una persona muy mayor, delgada, que come poco. Al final de la clase vas a conocer a don Eusebio.',
    },
  ],
  objetivos: [
    'Asociar cada grupo con el problema en el que más aporta.',
    'Escoger entre un agonista del GLP-1 y la tirzepatida cuando el objetivo es proteger, bajar de peso o bajar la glucosa.',
    'Reconocer lo que descarta o aplaza cada opción.',
    'Proponer un orden cuando hacen falta dos medicamentos, y defender la decisión de no agregar ninguno.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Problema dominante', definicion: 'La enfermedad que más amenaza a la persona en los próximos años. No siempre es la que la trajo a consulta.' },
    { icono: 'Users', termino: 'Fragilidad', definicion: 'Estado de poca reserva: poco músculo, cansancio, pérdida de peso sin buscarla, caídas. No depende solo de la edad.' },
    { icono: 'Gauge', termino: 'Fracción de eyección', definicion: 'Porcentaje de la sangre del ventrículo que sale en cada latido. Dice qué tipo de insuficiencia cardíaca hay y qué medicamentos tienen prueba.' },
    { icono: 'Layers', termino: 'Beneficio que se suma', definicion: 'Protección que se obtiene al usar dos medicamentos con mecanismos distintos, en vez de subir la dosis de uno.' },
  ],
  mapa: {
    centro: 'Qué elegir primero',
    ramas: [
      { titulo: 'iSGLT2', icono: 'Droplets', nodos: ['Insuficiencia cardíaca', 'Enfermedad renal', 'Persona delgada'] },
      { titulo: 'Agonista del GLP-1', icono: 'Syringe', nodos: ['Infarto o ataque previo', 'Riñón con albúmina', 'Hígado con grasa'] },
      { titulo: 'Tirzepatida', icono: 'Split', nodos: ['Mucho peso por perder', 'Glucosa muy alta', 'Fracción conservada'] },
      { titulo: 'Ninguno por ahora', icono: 'Clock', nodos: ['Fragilidad', 'Bajo peso', 'Falta retirar algo'] },
    ],
  },
  secciones: [
    {
      titulo: 'Nadie llama al electricista por una gotera',
      parrafos: [
        'Imagina que en tu casa hay tres personas de confianza: un plomero, un electricista y un albañil. Los tres son buenos. Preguntar cuál es el mejor no tiene sentido hasta saber qué se dañó.',
        'Con estos medicamentos pasa igual. Los tres bajan la glucosa, y por eso parecen intercambiables. Pero cada uno repara algo distinto. La pregunta que ordena todo es **qué se está dañando en esta persona**.',
        'El consenso de 2026 lo dice sin rodeos. La mayoría de la gente con diabetes tipo 2 se beneficia de empezar temprano un iSGLT2, un medicamento basado en GLP-1, o los dos [1]. La duda ya no es si usarlos. Es cuál va primero.',
        'También cambió otra costumbre. Antes se esperaba a que la metformina fallara para pensar en ellos. Ahora se consideran desde el comienzo en quien tiene enfermo el corazón, las arterias o el riñón, **aunque su glucosa esté bien** [1].',
        'Por eso la hemoglobina glicosilada no ha aparecido todavía. Va a aparecer, pero en segundo lugar.',
      ],
    },
    {
      titulo: 'Si el daño está en la bomba o en el filtro',
      parrafos: [
        'Llamemos bomba al corazón y filtro al riñón. Cuando cualquiera de los dos está enfermo, el **iSGLT2 pasa adelante**.',
        'En insuficiencia cardíaca sirve con cualquier fracción de eyección [1]. Los otros dos solo tienen buena prueba en un grupo: personas con **obesidad y fracción conservada**, en quienes alivian los síntomas [2,3]. Con la fracción baja, la liraglutida no ayudó y dejó dudas de seguridad [4,5]. Por eso el 30 % de Judith cambia toda la conversación.',
        'En el riñón, el iSGLT2 se puede iniciar mientras la TFG sea de **20 o más** [6]. Aquí tiene un buen compañero: la semaglutida inyectable, que también frenó el daño renal en un estudio hecho para eso [7].',
        '¿Y si el riñón ya filtra poco y la glucosa casi no baja con él? No importa. Es la parte que más cuesta explicar en la farmacia. En ese momento el medicamento dejó de ser «para el azúcar» y pasó a ser para el riñón y el corazón. Si la persona no lo sabe, lo va a abandonar en cuanto vea que el glucómetro marca lo mismo.',
        'Tiene otra ventaja callada: quita poco peso. En una persona delgada, eso es una virtud.',
      ],
    },
    {
      titulo: 'Si el daño está en las arterias, el peso o el hígado',
      parrafos: [
        'Alguien que ya tuvo un infarto o un ataque cerebrovascular tiene enfermas las arterias. Ahí brillan los **agonistas del GLP-1 con beneficio demostrado**: liraglutida, semaglutida y dulaglutida [1]. En un estudio, la semaglutida redujo los ataques cerebrovasculares de 2,7 a 1,6 % en dos años [8]. Un iSGLT2 también es una opción válida, sobre todo si además preocupa el corazón.',
        '¿Y la **tirzepatida**? Es la que más baja la glucosa y el peso. En las arterias igualó a la dulaglutida, sin superarla [9]. Entonces la elección entre las dos se resume así. Si lo que más pesa es la protección ya probada, un agonista del GLP-1. Si lo que más pesa es la cantidad de kilos o de glucosa por bajar, la tirzepatida.',
        'En el **hígado graso** con cicatriz moderada o avanzada, la mejor prueba es de la semaglutida inyectable. Cuando ya hay cirrosis, no mostró beneficio [1]. Llegar temprano importa.',
        'Ahora sí, la glucosa. Si está muy lejos de la meta, un iSGLT2 solo se queda corto, y más si el riñón filtra poco. Para esa distancia están los otros dos.',
        'Con una excepción que no se puede pasar por alto. Si alguien llega con la glucosa altísima, **mucha sed y perdiendo peso sin querer**, puede que le falte insulina. Esa persona no necesita que le quiten el hambre. Necesita que la vean pronto.',
      ],
    },
    {
      titulo: 'Lo que cierra una puerta',
      parrafos: [
        'Hay respuestas que descartan una opción de entrada. **Cáncer medular de tiroides** propio o familiar: ni agonistas del GLP-1 ni tirzepatida. **Diabetes tipo 1** o cetoacidosis previa: no se inicia un iSGLT2 sin un especialista. Una gliptina en la fórmula no cierra la puerta, pero sale cuando entra cualquiera de los inyectables.',
        'Otras respuestas solo piden esperar. Una retinopatía avanzada se trata antes de bajar rápido la glucosa. Una úlcera infectada en el pie, una cirugía cercana o una diarrea aplazan el iSGLT2.',
        'Y hay una que casi nunca está escrita en la fórmula: la **fragilidad**. De cada diez kilos que se pierden con estas inyecciones, varios no son grasa. Las cifras cambian mucho entre estudios, desde 15 hasta 60 % [1]. A quien le sobra peso eso no le quita el beneficio, y se compensa con proteína y ejercicio de fuerza. A quien tiene poco músculo, puede costarle la fuerza para levantarse de la silla.',
        'Tampoco hay muchos datos para apoyarse. En los estudios participaron pocas personas con fragilidad grave [1]. Lo que funcionó en alguien de 65 años que camina todos los días no se puede trasladar, sin pensarlo, a quien ya no sale de la casa.',
        'Preguntar es sencillo. ¿Se ha caído este año? ¿Ha perdido peso sin querer? ¿Se levanta de la silla sin apoyarse?',
      ],
    },
    {
      titulo: 'La vida real también vota',
      parrafos: [
        'El mejor medicamento es el que la persona puede conseguir y va a usar. Casi la mitad de la gente con diabetes tipo 2 **no sostiene su tratamiento** [1]. Unas por el costo, otras por las molestias, otras porque nadie les explicó para qué era.',
        'Pregunta sin rodeos. ¿Se lo cubren? ¿Tiene nevera? ¿Quién la ayuda si le tiembla la mano? ¿Le da miedo la aguja? ¿Prefiere una pastilla diaria o una inyección a la semana? Un iSGLT2 que se toma todos los días protege más que una inyección que se consigue un mes sí y dos no.',
        '¿Y si necesita dos? Es frecuente, y **se pueden combinar**, porque trabajan por caminos distintos. Nadie ha demostrado cuál debe ir primero [1]. Un criterio práctico es empezar por el que atiende lo más grave, esperar unas semanas y sumar el otro. Si se inician juntos y aparece un mareo o un vómito, no hay manera de saber a cuál culpar.',
        'Hay un momento en que ese orden se rompe solo: cuando la persona está hospitalizada, o acaba de salir, y el equipo decide actuar rápido. Está bien. Tu papel ahí es que alguien quede encargado de revisar **la primera semana**.',
      ],
    },
    {
      titulo: 'Judith y Marleny, lado a lado',
      parrafos: [
        'A Judith le dijiste algo que no esperaba: que la inyección de su vecina es excelente, para su vecina. Marleny tiene obesidad, hígado graso y un corazón sano. **El problema de Judith es otro**. Su corazón se contrae poco, y acaba de salir de un hospital.',
        'Después revisaste su bolsa. Había de todo, menos un iSGLT2. Le explicaste que ese era el que le faltaba, que no la iba a adelgazar mucho y que tampoco lo necesitaba. Llamaste al cardiólogo con una sola frase: «Fracción de 30 %, TFG de 52, sin iSGLT2» [1].',
        'Judith salió con una duda menos y una llamada en curso. Antes de irse preguntó si Marleny también debía cambiar. No. Cada una con lo suyo.',
        'Y es lo que vas a hacer tú a partir de hoy. Cuando alguien te pida «la misma de mi vecina», ya sabes qué preguntarle.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'clave', despuesDe: 1, variante: 'idea',
      titulo: 'El orden de las preguntas',
      texto: 'Primero, qué órgano está en peligro. Segundo, qué opción está descartada. Tercero, cuánto falta para la meta de glucosa y de peso. Cuarto, qué puede conseguir y sostener.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Del perfil al primer medicamento',
      alt: 'En insuficiencia cardíaca y enfermedad renal va primero el iSGLT2; en infarto o ataque previo, un agonista del GLP-1 o un iSGLT2; con mucha obesidad, tirzepatida o semaglutida.',
      columnas: ['Si la persona tiene', 'Piensa primero en', 'Y después en'],
      filas: [
        ['Insuficiencia cardíaca con fracción baja', 'iSGLT2', 'Consultar antes de sumar un GLP-1'],
        ['Insuficiencia cardíaca con fracción conservada y obesidad', 'iSGLT2', 'Semaglutida o tirzepatida'],
        ['Enfermedad renal con albúmina', 'iSGLT2', 'Semaglutida inyectable y finerenona'],
        ['Infarto o ataque cerebrovascular previo', 'Agonista del GLP-1 o iSGLT2', 'El otro de los dos'],
        ['Obesidad, sin daño en órganos', 'Tirzepatida o semaglutida', 'Según tolerancia y acceso'],
        ['Hígado graso con cicatriz, sin cirrosis', 'Semaglutida inyectable', 'Control con hepatología'],
      ],
      nota: 'Es un punto de partida. La fila que manda es la del problema más grave.',
      fuente: 'elaborada con el consenso ADA y EASD, referencia 1, y el informe de ADA y KDIGO, referencia 6.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Qué descarta y qué aplaza',
      alt: 'El cáncer medular de tiroides descarta los inyectables; la diabetes tipo 1 y la cetoacidosis previa desaconsejan el iSGLT2; la retinopatía, la cirugía o la fragilidad piden esperar o pensarlo mejor.',
      columnas: ['Dato', 'iSGLT2', 'Agonista del GLP-1 o tirzepatida'],
      filas: [
        ['Cáncer medular de tiroides, propio o familiar', 'Se puede usar', 'No'],
        ['Diabetes tipo 1 o cetoacidosis previa', 'No sin especialista', 'No reemplaza la insulina'],
        ['TFG menor de 20', 'No iniciar', 'Posible, con vigilancia de líquidos'],
        ['Retinopatía avanzada', 'Se puede usar', 'Primero oftalmología'],
        ['Cirugía próxima', 'Suspender antes', 'Avisar a anestesia'],
        ['Fragilidad o bajo peso', 'Con cuidado por deshidratación', 'Pensarlo muy bien: puede quitar músculo'],
      ],
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Cuatro preguntas para decidir',
      alt: 'Primero se identifica fragilidad; luego insuficiencia cardíaca o enfermedad renal, que llevan a iSGLT2; luego enfermedad arterial, que lleva a agonista del GLP-1; y por último peso y glucosa.',
      preguntas: [
        { pregunta: '¿Es una persona frágil, con bajo peso o que está comiendo poco?', respuestas: [
          { cuando: 'Sí', hacer: 'Antes de agregar, revisar qué se puede retirar.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Buscar el órgano en peligro.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Insuficiencia cardíaca o enfermedad renal?', respuestas: [
          { cuando: 'Sí, y no usa iSGLT2', hacer: 'Proponer el iSGLT2 si la TFG es de 20 o más.', tono: 'bien' },
          { cuando: 'Sí, y ya lo usa', hacer: 'Evaluar si conviene sumar semaglutida.', tono: 'normal' },
          { cuando: 'No', hacer: 'Preguntar por las arterias.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Infarto, ataque cerebrovascular o mala circulación en las piernas?', respuestas: [
          { cuando: 'Sí', hacer: 'Agonista del GLP-1 con beneficio demostrado, o iSGLT2.', tono: 'bien' },
          { cuando: 'No', hacer: 'Mirar peso y glucosa.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Qué está más lejos de la meta?', respuestas: [
          { cuando: 'El peso, por mucho', hacer: 'Tirzepatida o semaglutida.', tono: 'normal' },
          { cuando: 'La glucosa, por mucho', hacer: 'Tirzepatida o agonista del GLP-1. Descartar falta de insulina si hay síntomas.', tono: 'normal' },
          { cuando: 'Ninguno de los dos', hacer: 'Pesar costo y preferencia. Puede bastar lo que ya toma.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado para esta clase a partir de las referencias 1 y 6.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un hombre con diabetes, TFG de 34 y albúmina alta en la orina usa solo metformina en dosis reducida. ¿Qué grupo le falta primero?',
      opciones: [
        { texto: 'Un iSGLT2, porque frena el daño renal y su TFG todavía permite iniciarlo.', correcta: true, retro: 'El límite para empezar es 20. Bajará poco la glucosa, pero ese no es su trabajo aquí.' },
        { texto: 'La tirzepatida, porque es la que más baja la glucosa de las tres opciones.', correcta: false, retro: 'Es potente, pero lo que lo amenaza es el riñón. La evidencia renal más fuerte no es de ella.' },
        { texto: 'Ninguno, porque con una TFG de 34 el iSGLT2 ya no baja la glucosa.', correcta: false, retro: 'Es verdad que la baja poco. La protección del riñón y del corazón se mantiene.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Dos personas, sin contraindicaciones. A una le dio un infarto y tiene la glucosa cerca de la meta. La otra tiene 42 de índice de masa corporal, 10 % de hemoglobina glicosilada y el corazón sano. ¿Qué piensas primero?',
      opciones: [
        { texto: 'Tirzepatida para las dos, porque es la más potente en glucosa y en peso.', correcta: false, retro: 'Para la primera, la potencia no es lo que más importa. Hay opciones con protección mejor demostrada.' },
        { texto: 'Un agonista del GLP-1 con beneficio para la primera y tirzepatida para la segunda.', correcta: true, retro: 'A la primera le urge protección de las arterias. A la segunda, bajar mucho peso y mucha glucosa.' },
        { texto: 'Un iSGLT2 para la segunda, porque pierde glucosa por la orina y así baja de peso.', correcta: false, retro: 'Un iSGLT2 baja pocos kilos y se queda corto frente a un 10 %.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Cuál de estos datos descarta la semaglutida y la tirzepatida, pero no el iSGLT2?',
      opciones: [
        { texto: 'Una cetoacidosis hace un año, durante una infección.', correcta: false, retro: 'Ese antecedente es un problema para el iSGLT2, no para las inyecciones.' },
        { texto: 'Un hipotiroidismo en tratamiento con levotiroxina.', correcta: false, retro: 'No descarta ninguno. Solo pide cuidado con la tableta de semaglutida.' },
        { texto: 'Una mamá operada por cáncer medular de tiroides.', correcta: true, retro: 'Cierra la puerta a todos los que activan el receptor del GLP-1. El iSGLT2 sigue disponible.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Compara con otro perfil', texto: 'Una persona con varios factores de riesgo juntos. Decide por dónde empezar y revisa tu respuesta.', boton: 'Abrir el caso', ruta: '/casos-clinicos/sindrome-metabolico' },
    { titulo: 'Comprueba si ya decides con criterio', texto: 'Preguntas de diabetes tipo 2 con explicación. Vuelve a esta clase con lo que falles.', boton: 'Presentar el examen', ruta: '/examenes/examen-avanzado-de-diabetes' },
  ],
  ejemploResuelto: {
    titulo: 'Edilberto, tres años después del ataque',
    enunciado: 'Edilberto tiene 63 años, pesa 92 kilos y mide 1,72. Tuvo un ataque cerebrovascular hace tres años y quedó bien. Su hemoglobina glicosilada es de 8,7 %, su TFG de 58 y su RAC de 90 mg/g. Toma metformina, sitagliptina, atorvastatina, clopidogrel y losartán. El médico te pregunta: «¿Le subo algo o le cambio algo?».',
    pasos: [
      { titulo: 'Descarta la fragilidad', accion: 'Camina a diario, come bien y no ha perdido peso. Su índice de masa corporal es de 31.', porque: 'Si fuera frágil, la primera pregunta sería qué retirar.' },
      { titulo: 'Busca el órgano en peligro', accion: 'Son dos: arterias, por el ataque, y riñón, por la RAC de 90.', porque: 'El evento que ya ocurrió pesa más. Tiene riesgo de repetirse.' },
      { titulo: 'Escoge el primero', accion: 'Propones un agonista del GLP-1 con beneficio demostrado, como la semaglutida inyectable.', porque: 'Atiende las arterias, el peso y la distancia de la glucosa. También ayuda al riñón.' },
      { titulo: 'Retira lo que estorba', accion: 'La sitagliptina sale el día de la primera inyección.', porque: 'Va por la misma vía y no protege el corazón. Con el cambio hay los mismos frascos en la casa.' },
      { titulo: 'Deja escrito el segundo paso', accion: 'Iniciar un iSGLT2 en unas semanas, cuando tolere la dosis.', porque: 'Con albúmina en la orina lo necesita. Y separados se sabe cuál causa cada molestia.' },
    ],
    conclusion: 'La respuesta al médico cabe en un renglón: «Cambiar sitagliptina por semaglutida, fondo de ojo antes, y dapagliflozina o empagliflozina en el siguiente control».',
  },
  practica: {
    titulo: 'Nohora no quiere más inyecciones', objetivo: [1, 3, 4],
    enunciado: 'Nohora tiene 61 años, TFG de 38, RAC de 340 mg/g y hemoglobina glicosilada de 7,4 %. Su índice de masa corporal es de 29. Hace un año probó liraglutida: subió la dosis cada semana y la dejó por vómito. Hoy toma metformina de 1.000 mg al día y losartán. El médico pensó en semaglutida. Ella dice: «Otra inyección, no. Con la anterior casi me muero».',
    preguntas: [
      '¿Qué medicamento le falta antes de hablar de inyecciones?',
      '¿Lo de la liraglutida es una contraindicación para la semaglutida?',
      '¿Cómo ordenarías los próximos pasos?',
    ],
    pistas: [
      'Mira la TFG y la RAC. ¿Qué órgano está en peligro?',
      'Fíjate en qué tan rápido subió la dosis.',
      'Hay una pastilla con prueba firme en su situación.',
    ],
    solucion: [
      '**Lo que falta.** Un iSGLT2. Tiene enfermedad renal con mucha albúmina, su TFG está por encima de 20, y es una tableta.',
      '**La liraglutida.** Fue mala tolerancia con una subida rápida, no una contraindicación. Se puede volver a intentar, despacio, si ella quiere.',
      '**El orden.** Primero el iSGLT2, con la explicación de los días de enfermedad. En unas semanas, control de creatinina y potasio. Después se conversa con el médico sobre finerenona y sobre semaglutida, que protege el riñón [7].',
      '**Lo que no se hace.** Insistir hoy. Si se va sin nada porque le ofrecimos lo que no quería, perdimos todos.',
    ],
  },
  caso: {
    titulo: 'La pregunta por don Eusebio', objetivo: [4],
    contexto: 'Don Eusebio tiene 84 años, pesa 52 kilos y mide 1,60. Come poco desde que enviudó y se cayó dos veces este semestre. Toma metformina y gliclazida. Su hemoglobina glicosilada es de 7,3 %, su TFG de 55 y no tiene enfermedad del corazón ni albúmina en la orina. Su hijo trae impreso un artículo y pide que le formulen semaglutida, «que es lo más moderno».',
    pregunta: '¿Qué le recomiendas al hijo?',
    opciones: [
      { texto: 'Pedirle al médico la semaglutida oral, que es más suave que la inyección para alguien mayor.', correcta: false, retro: 'También quita el hambre. Don Eusebio ya es delgado y come poco: es lo contrario de lo que necesita.' },
      { texto: 'No agregar nada y consultar si se puede retirar la gliclazida, que explica un riesgo real de caídas.', correcta: true, retro: 'Con 7,3 % y gliclazida, la hipoglucemia es lo que más lo amenaza. A veces la mejor recomendación es quitar.' },
      { texto: 'Agregar un iSGLT2 en lugar de la semaglutida, porque casi no baja el peso y protege el corazón.', correcta: false, retro: 'No tiene un órgano que lo pida, y podría deshidratarse. Sumar otro medicamento no resuelve sus caídas.' },
      { texto: 'Dejar todo igual, porque su hemoglobina glicosilada está en meta y no conviene mover nada.', correcta: false, retro: 'La cifra es bonita, pero se logra con un medicamento que puede tumbarlo. Dejarlo igual también es una decisión.' },
    ],
  },
  errores: [
    { error: 'Escoger por la hemoglobina glicosilada y mirar los órganos después.', correccion: 'Es al revés. Primero el corazón, el riñón y las arterias. La cifra ayuda a afinar.' },
    { error: 'Pensar que el más potente es siempre el mejor.', correccion: 'La potencia sirve cuando falta mucho por bajar. Si el problema es una fracción de eyección baja, no es lo que se necesita.' },
    { error: 'Descartar el iSGLT2 porque «con ese riñón ya no baja el azúcar».', correccion: 'Con TFG de 20 o más se puede iniciar, y su propósito es proteger [6].' },
    { error: 'Iniciar los dos medicamentos el mismo día.', correccion: 'Separarlos unas semanas permite reconocer qué causa cada molestia.' },
    { error: 'Tratar a una persona frágil como si tuviera 50 años.', correccion: 'En ella pesa más evitar caídas, hipoglucemia y pérdida de músculo. A menudo toca retirar.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Insuficiencia cardíaca con cualquier fracción de eyección: ¿qué grupo va primero?', respuesta: 'El iSGLT2.' },
    { objetivo: 1, pregunta: '¿Qué dos problemas piden un agonista del GLP-1 con beneficio demostrado?', respuesta: 'Haber tenido un infarto o un ataque cerebrovascular. También la enfermedad renal con albúmina, en el caso de la semaglutida inyectable.' },
    { objetivo: 2, pregunta: '¿Cuándo pesa más la tirzepatida que un agonista del GLP-1?', respuesta: 'Cuando hay mucho peso o mucha glucosa por bajar y no hay un órgano que exija protección ya demostrada.' },
    { objetivo: 3, pregunta: '¿Qué antecedente descarta las inyecciones, pero no el iSGLT2?', respuesta: 'El cáncer medular de tiroides, propio o familiar, y la neoplasia endocrina múltiple tipo 2.' },
    { objetivo: 3, pregunta: 'Menciona tres motivos para aplazar un iSGLT2.', respuesta: 'Una cirugía próxima, vómito o diarrea, y una úlcera infectada en el pie.' },
    { objetivo: 4, pregunta: 'Si necesita los dos, ¿cuál va primero?', respuesta: 'No hay un orden demostrado. Se empieza por el que atiende lo más grave y se suma el otro en unas semanas.' },
    { objetivo: 4, pregunta: '¿Qué preguntas ayudan a detectar fragilidad?', respuesta: 'Si se ha caído, si perdió peso sin querer y si se levanta de la silla sin apoyarse.' },
  ],
  resumen: [
    'Primero **el órgano en peligro**; después, la glucosa y el peso.',
    'Corazón que falla o riñón enfermo: **iSGLT2**. Infarto o ataque previo: **agonista del GLP-1** con beneficio, o iSGLT2.',
    'Mucho peso o mucha glucosa por bajar: **tirzepatida** o semaglutida.',
    'Se pueden **combinar**, de a uno. No hay un orden demostrado.',
    'En una persona **frágil**, la mejor recomendación puede ser retirar un medicamento.',
  ],
  referencias: [consenso, stepHf, summit, fight, live, adaKdigo, flow, sustain6, surpassCvot],
  keywords: [
    'iSGLT2 o agonista GLP-1', 'cómo elegir antidiabético', 'tirzepatida o semaglutida', 'diabetes e insuficiencia cardíaca tratamiento',
    'GLP-1 en adulto mayor frágil', 'combinar iSGLT2 y GLP-1', 'diabetes hígado graso tratamiento', 'algoritmo protección cardiorrenal',
  ],
};
