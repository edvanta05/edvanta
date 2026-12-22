/**
 * Candelaria es un personaje ficticio, y sus datos se escribieron para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, en PubMed Central:
 *   texto completo: segunda definición universal (Walsh 2026) y Harskamp 2026;
 *   leídas en sus partes clave: Craciun 2026 (clasificación, terapia fundamental,
 *     conciliación y desencadenantes) y RECOLFACA (Gómez-Mesa 2022, datos del
 *     Caribe).
 * Solo resumen: Woodford 2020 (edema por calcioantagonistas), Savage 2020
 *   (cascada de prescripción), Arfè 2016 (antiinflamatorios), Mant 2009
 *   (síntomas) y Packer 2013 (amlodipino con FEVI reducida, PRAISE-2).
 * De Baptista de Lima 2024 y Roh 2026 se usan las figuras y los datos del caso.
 *
 * Límites: Savage midió el riesgo de recibir un diurético de asa (no una tiazida, como en el
 * caso) en personas mayores de
 * Ontario, Canadá; Arfè describe una asociación, no prueba causa. Craciun recomienda
 * incluir los AINE de venta libre en la conciliación y evitar el verapamilo y el
 * diltiazem con FEVI reducida. No se buscó un dato colombiano de uso de AINE sin
 * fórmula en insuficiencia cardíaca: no se afirma nada al respecto.
 *
 * Cálculos propios: 73 − 68 = 5 kg. Creatinina de 1,0 mg/dL en una mujer de 68
 * años, con la ecuación CKD-EPI de 2021: cerca de 61 mL/min/1,73 m².
 * PRAISE-2: riesgo de morir 1,09 (0,92 a 1,29), sin diferencia demostrada.
 */
import { SAVAGE, WOODFORD, ARFE, MANT, HARSKAMP, UDHF2, CRACIUN, RECOLFACA, PACKER } from './fuentes.mjs';

export default {
  titulo: 'Caso: mujer de 68 años en Barranquilla con disnea y edemas — del diagnóstico a la clasificación y la revisión de la fórmula',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Con esta clase se cierra la primera unidad, y lo hace en un taller de Barranquilla lleno de lentejuelas. No hay teoría nueva. Hay una mujer inventada, con problemas muy reales, y vas a usar con ella todo lo aprendido: escuchar, sospechar, nombrar y revisar una fórmula renglón por renglón.' },
  objetivo: 'El objetivo de esta clase es que recorras un caso completo, desde unos tobillos hinchados hasta una remisión bien escrita, y que distingas lo que hace un medicamento de lo que hace un corazón enfermo.',
  gancho: {
    titulo: 'La cumbiambera sin zapatos',
    texto: 'Faltan seis semanas para el Carnaval de Barranquilla y Candelaria tiene once polleras por terminar. Lleva cuarenta años bordando disfraces en la sala de su casa. Tiene sesenta y ocho. Entra en chanclas, con los tobillos brillantes de lo hinchados, y se apoya en el mostrador hasta recuperar el aire. «Es la pastilla de la presión, que hincha», te dice. «Ya me lo explicó una vecina. Véndame algo para orinar y otra caja de naproxeno, que la espalda me está matando». En la bolsa trae amlodipino, hidroclorotiazida y una caja vacía. La vecina puede tener algo de razón. ¿Y si solo tiene la mitad?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un profesional de bata blanca muestra un frasco a cinco integrantes del equipo de una farmacia, junto a los estantes.',
      pie: 'Cuando todo el equipo sabe qué preguntar ante unos pies hinchados, la venta de un diurético «para la hinchazón» se convierte en una conversación.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/pie-hinchado-por-causa-no-cardiaca.webp', ancho: 750, alto: 1232,
      alt: 'Dos pies hinchados vistos de cerca, con hundimientos en la piel donde se hizo presión con el dedo.',
      pie: 'Al apretar con el dedo queda un hueco: a eso se le llama fóvea. Estos pies son de un joven de diecisiete años y su corazón no era el problema. Tenía una inflamación de las articulaciones y los tendones. La foto está aquí por eso: unos pies así se ven igual con muchas causas, y mirarlos no alcanza para saber cuál es.',
      credito: { fuente: 'Baptista de Lima J, Zilhão C, Alves S. Cureus. 2024;16(2):e53853, figura 1', url: 'https://doi.org/10.7759/cureus.53853', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/congestion-pulmonar-en-mujer-con-fevi-reducida.webp', ancho: 588, alto: 617,
      alt: 'Radiografía de tórax con los dos pulmones blanquecinos, el corazón ancho y líquido en las bases.',
      pie: 'Otra mujer, de cincuenta años, con varias semanas de ahogo y sin poder acostarse. Los pulmones deberían verse oscuros, porque tienen aire. Aquí están blanquecinos por el líquido, y las bases se borran. Su fracción de eyección era de veinticinco por ciento. La radiografía muestra la congestión; la fracción la dio el ecocardiograma.',
      credito: { fuente: 'Roh AR, Baek JH, Park JI. Medicine (Baltimore). 2026;105(44):e51388, figura 1', url: 'https://doi.org/10.1097/MD.0000000000051388', licencia: 'CC BY 4.0', cambios: 'Recorte: panel A.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Antes de vender nada, ¿qué dos preguntas le harías a Candelaria?',
      respuesta: 'Cómo duerme y desde cuándo le falta el aire. La hinchazón tiene muchas explicaciones. El ahogo que la obliga a apoyarse en el mostrador tiene menos.',
    },
    {
      pregunta: '¿Se puede tener hinchazón por un medicamento y, a la vez, una enfermedad del corazón?',
      respuesta: 'Sí, y es la trampa de este caso. Encontrar un culpable no obliga a dejar de buscar.',
    },
  ],
  objetivos: [
    'Diferenciar la hinchazón que causa un medicamento de la que obliga a buscar insuficiencia cardíaca.',
    'Reconocer una cascada de prescripción y explicar por qué retrasa el diagnóstico.',
    'Asignar etapa, clase funcional, grupo de FEVI y lado con los datos del caso.',
    'Revisar la fórmula y separar lo que puede hacer daño, lo que no trata el problema y lo que falta.',
    'Escribir una remisión breve, con datos y una pregunta concreta.',
  ],
  conceptos: [
    { icono: 'Repeat', termino: 'Cascada de prescripción', definicion: 'Un medicamento causa un efecto, alguien lo toma por una enfermedad nueva y agrega otro medicamento. Un ejemplo muy estudiado es el diurético que se suma al calcioantagonista [1].' },
    { icono: 'Droplets', termino: 'Edema por amlodipino', definicion: 'Hinchazón de los tobillos porque se abren las arterias pequeñas y se filtra líquido. De cada cien personas que toman un medicamento de este grupo, entre ocho y dieciocho la tienen por él [2].' },
    { icono: 'AlertTriangle', termino: 'Antiinflamatorio no esteroideo', definicion: 'Medicamentos como naproxeno, ibuprofeno o diclofenaco. En un estudio europeo, usarlos se asoció a más hospitalizaciones por insuficiencia cardíaca, y más con dosis altas [3].' },
    { icono: 'Flag', termino: 'Primera vez', definicion: 'En las historias se escribe «de novo»: insuficiencia cardíaca que se diagnostica por primera vez, aunque el daño lleve años.' },
  ],
  mapa: {
    centro: 'Candelaria, 68 años',
    ramas: [
      { titulo: 'Qué cuenta', icono: 'Users', nodos: ['Ahogo desde diciembre', 'Duerme con tres almohadas', 'Cinco kilos más'] },
      { titulo: 'Qué toma', icono: 'Package', nodos: ['Amlodipino 10 mg', 'Hidroclorotiazida 25 mg', 'Naproxeno sin fórmula'] },
      { titulo: 'Qué se encontró', icono: 'Search', nodos: ['NT-proBNP 3.400', 'FEVI 35 %', 'Líquido en los pulmones'] },
      { titulo: 'Cómo se llama', icono: 'Tag', nodos: ['Etapa C', 'Clase funcional III', 'FEVI reducida', 'Los dos lados'] },
      { titulo: 'Qué sigue', icono: 'Route', nodos: ['Quitar lo que daña', 'Descongestionar', 'Buscar la causa', 'Empezar las cuatro familias'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un banco, un vaso de agua y cinco preguntas',
      parrafos: [
        'Le ofreces un banco. No le vendes nada todavía. Candelaria se queja de la demora, pero se sienta, y eso ya dice algo.',
        '«¿Desde cuándo se le hinchan los pies?». Desde octubre. «¿Y el ahogo?». Lo piensa. Desde principios de diciembre. «¿Cómo está durmiendo?». Con tres almohadas, porque acostada se le va el aire. «¿Qué hacía en noviembre que ahora no puede?». Subir al segundo piso, donde guarda las telas. Ahora manda al nieto. «¿Ha subido de peso?». De sesenta y ocho a setenta y tres kilos, y casi no come.',
        'Le pones el tensiómetro. Ciento cuarenta y seis sobre ochenta y ocho. El pulso va en noventa y seis. Le aprietas el tobillo con un dedo, y el hueco se queda ahí.',
        'Ya tienes algo que la vecina no tenía. **La hinchazón empezó en octubre y el ahogo en diciembre.** Son dos fechas distintas, y quizá sean dos historias distintas. Que alguien no pueda dormir acostado por falta de aire es de las señales que más apuntan al corazón [4].',
      ],
    },
    {
      titulo: 'La vecina tiene la mitad de la razón',
      parrafos: [
        'Miremos la bolsa como un cuaderno de fechas. Hace tres años le formularon amlodipino de cinco. En septiembre se lo subieron a diez, porque la presión no cedía. En octubre aparecieron los tobillos hinchados. Hasta ahí, la vecina acierta. Es un efecto conocido de esos medicamentos [2]. Abren las arterias pequeñas y el líquido se filtra hacia los tobillos. No es que sobre agua en el cuerpo.',
        'En noviembre, alguien vio la hinchazón y agregó hidroclorotiazida. Fíjate en lo que pasó. Un efecto del primer medicamento se trató como si fuera otra enfermedad, con un segundo medicamento. Eso es una cascada. En personas mayores con hipertensión de Canadá, quienes empezaban un calcioantagonista terminaban con un diurético, de los de asa, **más o menos el doble de veces** que quienes empezaban otro antihipertensivo [1].',
        'También en noviembre empezó el dolor de espalda, por tantas horas de bordado. Compró naproxeno. Dos al día, todos los días. No lo mencionó porque «ese no es de la presión». Los antiinflamatorios hacen que el riñón guarde sodio. En un estudio con millones de personas en cuatro países de Europa, el uso reciente se asoció a cerca de una quinta parte más de hospitalizaciones por insuficiencia cardíaca [3].',
        'Entonces, ¿es el amlodipino? Explica los tobillos. **No explica que se ahogue acostada, ni los cinco kilos.** Cuando un efecto adverso deja preguntas sin responder, hay que seguir preguntando.',
      ],
    },
    {
      titulo: 'De la sospecha a la prueba',
      parrafos: [
        'Aquí hay dos caminos fáciles y equivocados. Uno es venderle el diurético. El otro es decirle que suspenda el amlodipino y vuelva en un mes. Los dos la mandan a la casa con el ahogo puesto.',
        'Respira bien sentada, habla de corrido y no le duele el pecho. No es para una ambulancia, pero tampoco para la próxima semana. Llamas a su centro de atención y consigues que la vean esa tarde. Y le dejas claro que, si se ahoga en reposo o le duele el pecho antes, se va directo a urgencias.',
        'Al otro día, el nieto trae los resultados. El NT-proBNP salió en tres mil cuatrocientos. Para su edad, en consulta, el corte es doscientos cincuenta. La guía británica, que usa otros números, pide atender primero a quienes pasan de dos mil [5]. La radiografía muestra líquido en los pulmones. El electrocardiograma, un corazón engrosado y ritmo regular.',
        'El ecocardiograma lo termina de aclarar. El ventrículo izquierdo está agrandado y expulsa **treinta y cinco por ciento**. La creatinina está en uno, que en ella equivale a una filtración cercana a sesenta. El potasio, en 4,1. La hinchazón tenía una explicación en la bolsa. El ahogo tenía otra, y estaba en el corazón.',
      ],
    },
    {
      titulo: 'Ponerle nombre completo',
      parrafos: [
        'La hoja de resumen dice «insuficiencia cardíaca» y nada más. Vamos a completarla con lo que aprendiste en esta unidad. Son cinco datos.',
        'Primero, la etapa. Tiene síntomas y una falla del corazón que los explica: **etapa C** [6]. Segundo, la clase funcional. Se cansa con menos que lo ordinario, pero en reposo está bien: **clase tres**. No es rara. En el registro colombiano, tres de cada diez personas del Caribe estaban en esa clase, y casi la mitad eran mujeres [7].',
        'Tercero, la fracción de eyección. Con treinta y cinco es **reducida**, lo mires con la guía de 2021 o con la de 2026 [8]. No hay exámenes viejos, así que esta será la línea de partida. Se anota con fecha.',
        'Cuarto, el lado. Se ahoga acostada y hay líquido en los pulmones: el izquierdo. Tiene los tobillos hinchados y ha subido de peso: el derecho. Son los dos, aunque una parte de esos tobillos la siga poniendo el amlodipino.',
        'Y quinto, la causa. Ese renglón queda en blanco, y hay que decir que está en blanco. La hipertensión mal controlada es una buena candidata. Faltan por estudiar las coronarias. Le preguntas dónde creció: en una finca del Magdalena, en casa de palma. También se pide la prueba de Chagas.',
      ],
    },
    {
      titulo: 'Tres renglones que ya no cuadran',
      parrafos: [
        'Con el diagnóstico hecho, la misma bolsa se lee distinto. Toma cada caja y hazle una pregunta: con lo que sabemos hoy, ¿ayuda, estorba o hace daño?',
        'El naproxeno hace daño. Retiene sodio, sube la presión y castiga el riñón. Además nadie se lo formuló. Es lo único de esa bolsa que puedes pedirle que deje hoy mismo, porque es de venta libre y tú estás para eso. Pero **el dolor de espalda sigue ahí**. Si no le consigues otra salida con su médico, mañana lo compra en la esquina.',
        'El amlodipino es un caso intermedio. En un ensayo con más de mil seiscientas personas con el corazón muy débil, y sin enfermedad coronaria que lo explicara, no aumentó las muertes ni las redujo. Eso sí, hubo más hinchazón y más líquido en los pulmones [9]. No es un veneno. Pero ocupa un puesto. Baja la presión sin proteger el corazón, y ella necesita esa presión para los medicamentos que sí lo protegen.',
        'La hidroclorotiazida se quedó corta. Con esta congestión se usa un diurético de asa, como la furosemida, que alivia pero tampoco reemplaza el tratamiento de base [8].',
        'Y falta lo más importante, que no hace ruido porque no está. **De las cuatro familias de la terapia fundamental, Candelaria no recibe ninguna** [8]. Qué se empieza primero, con qué dosis y con qué exámenes es el tema de la unidad 2.',
      ],
    },
    {
      titulo: 'El mensaje y la pollera',
      parrafos: [
        'Escribes a la cardióloga. «Mujer de 68 años. Insuficiencia cardíaca de primera vez, etapa C, clase tres, fracción de treinta y cinco. Congestión de los dos lados. Presión de 146 sobre 88, pulso de 96, potasio de 4,1, creatinina de 1,0. Tomaba naproxeno dos veces al día desde noviembre, sin fórmula; ya lo dejó. Edema desde octubre, un mes después de subir el amlodipino a diez. No recibe ninguna de las cuatro familias. Creció en zona rural del Magdalena. ¿Mantenemos amlodipino e hidroclorotiazida, o los reemplaza? ¿Qué puede usar para la espalda?».',
        'Contesta a la hora. Cambia la hidroclorotiazida por furosemida, retira el amlodipino y empieza el tratamiento de base por pasos, con controles cada una o dos semanas [8]. Pide la prueba de Chagas y el estudio de las coronarias. Para la espalda, terapia física y un analgésico que no retenga sodio.',
        'Cinco semanas después, Candelaria pesa sesenta y ocho kilos y duerme con una almohada. Todavía se cansa al llegar al segundo piso, pero llega. No está curada, y ella lo sabe: se lo explicaste con la etapa y el número. Terminó nueve polleras. Las otras dos las cosió el nieto.',
        'El sábado de Carnaval pasa frente a la farmacia, despacio, del brazo de la vecina. Trae zapatos. «Dígale a esta mujer», te pide, «que era la pastilla, pero no era solo la pastilla».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2, titulo: 'La bolsa de Candelaria, por fechas',
      alt: 'Línea de tiempo: en septiembre sube el amlodipino, en octubre aparece el edema, en noviembre llegan hidroclorotiazida y naproxeno, en diciembre empieza el ahogo y en enero consulta.',
      hitos: [
        { cuando: 'Septiembre', titulo: 'Amlodipino a 10 mg', texto: 'La presión no cedía con 5 mg.', tono: 'normal' },
        { cuando: 'Octubre', titulo: 'Tobillos hinchados', texto: 'Encaja con el cambio de dosis.', tono: 'alerta' },
        { cuando: 'Noviembre', titulo: 'Dos cajas más', texto: 'Hidroclorotiazida para la hinchazón. Naproxeno, por su cuenta, para la espalda.', tono: 'alto' },
        { cuando: 'Diciembre', titulo: 'Ahogo y tres almohadas', texto: 'Esto ya no lo explica el amlodipino.', tono: 'alto' },
        { cuando: 'Enero', titulo: 'Llega a tu mostrador', texto: 'Pide un diurético y más naproxeno.', tono: 'alerta' },
      ],
      nota: 'Hacer esta línea en un papel toma tres minutos y suele mostrar lo que la lista de medicamentos esconde.',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Tres sospechosos para la misma hinchazón',
      alt: 'Tabla que compara el edema por amlodipino, la retención por antiinflamatorios y la insuficiencia cardíaca según ahogo, peso, momento de inicio y lo que ayuda a confirmarlo.',
      columnas: ['Qué mirar', 'Amlodipino', 'Antiinflamatorio', 'Insuficiencia cardíaca'],
      filas: [
        ['Cuándo empieza', 'Después de iniciar o subir la dosis', 'Después de empezar a usarlo seguido', 'Poco a poco o de repente'],
        ['¿Ahogo al acostarse?', 'No', 'No, salvo que descompense un corazón enfermo', 'Frecuente'],
        ['¿Sube el peso?', 'Poco o nada', 'Puede subir', 'Suele subir, aunque no siempre'],
        ['¿Mejora con diurético?', 'Poco', 'Algo, si se retira la causa', 'Sí'],
        ['Qué lo aclara', 'Ajustar el tratamiento, con el médico', 'Suspenderlo y volver a medir', 'NT-proBNP, electrocardiograma y ecocardiograma'],
      ],
      nota: 'Pueden coincidir dos o los tres. Hígado, riñón, venas de las piernas y otros medicamentos también hinchan.',
      fuente: 'Elaboración propia con apoyo en las referencias 2, 3 y 4.',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: 'Alguien pide «algo para la hinchazón»',
      alt: 'Flujo de mostrador: ahogo en reposo o dolor de pecho va a urgencias; ahogo al acostarse o con el esfuerzo y aumento de peso se valora el mismo día o en pocos días; si no hay ahogo se revisan los medicamentos.',
      preguntas: [
        { pregunta: '¿Se ahoga en reposo, le duele el pecho o se desmayó?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias, ahora.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pregunta cómo duerme y qué dejó de hacer.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Ahogo al acostarse o al esfuerzo, o aumento rápido de peso?', respuestas: [
          { cuando: 'Sí', hacer: 'Valoración médica hoy o mañana, con tus datos escritos.', tono: 'alto' },
          { cuando: 'No', hacer: 'Revisa la bolsa completa.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Hay un medicamento que hinche o retenga sodio?', respuestas: [
          { cuando: 'Sí, y es de venta libre', hacer: 'Pídele que lo suspenda y ofrécele otra salida.', tono: 'alerta' },
          { cuando: 'Sí, y está formulado', hacer: 'Avisa a quien lo formuló. No lo retires tú.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Remite sin urgencia para buscar la causa.', tono: 'normal' },
        ] },
      ],
      nota: 'En ningún camino se vende un diurético sin valoración. Una sola pierna hinchada y dolorosa se valora el mismo día: puede ser una trombosis.',
      fuente: 'Elaboración propia para esta clase.',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'La fórmula, antes y después del diagnóstico',
      alt: 'Tabla que revisa naproxeno, amlodipino, hidroclorotiazida y las cuatro familias ausentes, con lo que hace cada uno, tu acción y la decisión médica.',
      columnas: ['Renglón', 'Qué hace en su caso', 'Qué haces tú', 'Qué decide su médica'],
      filas: [
        ['Naproxeno, sin fórmula', 'Retiene sodio y afecta el riñón', 'Pides que lo suspenda hoy', 'Qué usar para el dolor'],
        ['Amlodipino 10 mg', 'Baja la presión, hincha y no trata el corazón [9]', 'Informas la fecha en que empezó el edema', 'Si lo retira o lo reemplaza'],
        ['Hidroclorotiazida 25 mg', 'Poco efecto frente a esta congestión', 'Informas peso, ahogo y edema', 'Cambio a diurético de asa y dosis'],
        ['Las cuatro familias', 'No están [8]', 'Señalas el vacío y envías presión, pulso, potasio y creatinina', 'Cuáles empieza, en qué orden y con qué control'],
      ],
      fuente: 'Elaborado con las referencias 8 y 9.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta', titulo: 'Un culpable no cierra el caso',
      texto: 'Si un medicamento explica la hinchazón, comprueba que explique también lo demás. El ahogo al acostarse y los kilos de más en pocas semanas no se le cargan al amlodipino sin haber mirado el corazón.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Cuál fue la cascada de prescripción en esta historia?',
      opciones: [
        { texto: 'Subir el amlodipino a 10 mg porque la presión no cedía', correcta: false, retro: 'Eso fue un ajuste para la hipertensión. La cascada empieza cuando se trata su efecto como si fuera otra enfermedad.' },
        { texto: 'Agregar hidroclorotiazida para la hinchazón que dejó el amlodipino', correcta: true, retro: 'Correcto. Un efecto adverso se leyó como un problema nuevo y sumó un medicamento.' },
        { texto: 'Comprar naproxeno por su cuenta para el dolor de espalda', correcta: false, retro: 'Es automedicación, y le hizo daño, pero no se usó para tratar el efecto de otro medicamento.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Candelaria mejora y a los tres meses sube al segundo piso sin cansarse. ¿Cómo se escribe ahora?',
      opciones: [
        { texto: 'Etapa C, clase funcional I', correcta: true, retro: 'Eso es. La etapa se queda, porque ya tuvo síntomas. La clase bajó de tres a uno.' },
        { texto: 'Etapa B, clase funcional I', correcta: false, retro: 'La etapa B es para quien nunca ha tenido síntomas. De la C no se regresa.' },
        { texto: 'Etapa A, sin clase funcional', correcta: false, retro: 'La etapa A es solo riesgo, con el corazón normal. El suyo tiene una fracción reducida.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'De los tres medicamentos de la bolsa, ¿sobre cuál puedes actuar tú, hoy, sin esperar a la médica?',
      opciones: [
        { texto: 'Sobre el amlodipino, porque le hincha los pies', correcta: false, retro: 'Está formulado y le controla la presión. Informas y propones, pero no lo retiras.' },
        { texto: 'Sobre la hidroclorotiazida, porque no alcanza', correcta: false, retro: 'También está formulada. Quitarla sin reemplazo podría empeorar la congestión.' },
        { texto: 'Sobre el naproxeno, porque lo compra sin fórmula', correcta: true, retro: 'Así es. No se lo vendes, le explicas por qué y gestionas otra opción para el dolor.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: 'Revisa el que nadie formuló',
      texto: 'Mira qué hace el naproxeno en el riñón y la presión, y en qué personas conviene evitarlo.',
      boton: 'Ver naproxeno', ruta: '/vademecum/naproxeno',
    },
    {
      titulo: 'Cierra la unidad con un reto',
      texto: 'Presenta el examen de insuficiencia cardíaca y compara el resultado con el de la primera clase.',
      boton: 'Empezar el examen', ruta: '/examenes/examen-de-insuficiencia-cardiaca',
    },
  ],
  ejemploResuelto: {
    titulo: 'Los mismos tobillos, otra historia',
    enunciado: 'La comadre de Candelaria, de 63 años, empezó amlodipino 10 mg hace un mes. Tiene los tobillos hinchados al final de la tarde. Duerme con una almohada, sube escaleras sin ahogarse y pesa lo mismo. No toma nada más. Oyó el caso y pregunta si también tiene insuficiencia cardíaca.',
    pasos: [
      { titulo: 'Descarta lo urgente', accion: 'No hay ahogo, dolor de pecho ni desmayo. Las dos piernas están iguales.', porque: 'Una sola pierna hinchada cambiaría la prisa, por riesgo de trombosis.' },
      { titulo: 'Busca lo que tenía Candelaria', accion: 'Duerme acostada, hace lo mismo de siempre y no ha subido de peso.', porque: 'Lo que hizo sospechar del corazón no fueron los tobillos, sino todo lo demás.' },
      { titulo: 'Compara las fechas', accion: 'El edema llegó después del amlodipino, y con la dosis de 10 mg.', porque: 'El orden encaja con un efecto del medicamento.' },
      { titulo: 'Evita la cascada', accion: 'No recomiendas un diurético.', porque: 'La causa no es agua de más. Agregaría un medicamento para tapar el efecto de otro.' },
      { titulo: 'Haz lo que toca', accion: 'Le tomas la presión y escribes a su médico: edema desde el inicio, sin ahogo ni aumento de peso. ¿Conviene ajustar el tratamiento?', porque: 'La solución es revisar ese medicamento, y esa decisión es de quien formula. Ella no lo suspende por su cuenta.' },
    ],
    conclusion: 'Lo más probable es el amlodipino. Y le dejas una instrucción clara: si aparece ahogo, si necesita más almohadas o si sube de peso rápido, la historia cambia y vuelve el mismo día.',
  },
  practica: {
    titulo: 'La bolsa de don Virgilio', objetivo: [3, 4, 5],
    enunciado: 'Don Virgilio, de 66 años, viene de Soledad. Tuvo ahogo y edema hace dos meses, y le diagnosticaron insuficiencia cardíaca con FEVI de 45 %, su primer ecocardiograma. Hoy camina tres cuadras y descansa. Toma losartán, verapamilo para la presión y diclofenaco cuando le duele la rodilla, casi todos los días.',
    preguntas: [
      '¿Qué etapa, clase funcional y grupo de FEVI le corresponden según la guía europea de 2026?',
      '¿Qué renglones de la bolsa te preocupan y por qué?',
      'Escribe el mensaje para su médico en menos de cinco líneas.',
    ],
    pistas: [
      'Con 45 %, el nombre cambió en 2026.',
      'Uno de los medicamentos frena la fuerza del corazón, y se evita cuando la fracción está reducida.',
      'El mensaje lleva diagnóstico, hallazgo, dato y pregunta.',
    ],
    solucion: [
      'Etapa C. Clase II o III: hay que precisar si tres cuadras eran su rutina. FEVI reducida, porque es menor de 50 %. Antes se llamaba levemente reducida.',
      'El verapamilo, porque resta fuerza al corazón y se evita con FEVI reducida. El diclofenaco, porque retiene sodio. Y el vacío: de las cuatro familias solo está el losartán.',
      '«Hombre de 66 años, FEVI de 45 %, etapa C. Toma verapamilo y diclofenaco casi a diario. Presión y pulso de hoy: [valores]. ¿Se puede reemplazar el verapamilo? ¿Qué puede usar para la rodilla? No recibe betabloqueador, antagonista de la aldosterona ni inhibidor de SGLT2».',
      'El diclofenaco lo conversas con él hoy. El verapamilo no se suspende sin orden: si controla una arritmia, quitarlo de golpe puede ser peligroso.',
    ],
  },
  caso: {
    titulo: 'La inyección del vecino', objetivo: [4],
    contexto: 'Dos semanas después de empezar el tratamiento, a Candelaria le vuelve el dolor de espalda. Un vecino le ofrece una inyección de diclofenaco, «que como no pasa por el estómago, no hace daño». Antes de aceptar, te llama.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que una sola inyección no importa, porque no pasa por el estómago', correcta: false, retro: 'El problema no está en el estómago. El medicamento llega a la sangre y al riñón por cualquier vía.' },
      { texto: 'Que no la reciba, y que hoy mismo buscan otra opción con su médica', correcta: true, retro: 'Correcto. Es el mismo grupo del naproxeno. Le explicas que retiene sodio, le preguntas cómo está el dolor y llamas para que no pase la noche sin alternativa.' },
      { texto: 'Que la reciba y ese día tome el doble de furosemida para compensar', correcta: false, retro: 'Sería una nueva cascada, hecha en casa. Y cambiar la dosis del diurético no te corresponde ni a ti ni al vecino.' },
      { texto: 'Que aguante el dolor, porque con su enfermedad no puede tomar nada', correcta: false, retro: 'Hay opciones. Quien no recibe una respuesta para el dolor termina automedicándose.' },
    ],
  },
  errores: [
    { error: 'Vender un diurético para unos pies hinchados.', correccion: 'Primero se pregunta por el ahogo, el sueño, el peso y los medicamentos. La hinchazón es una pista, no un diagnóstico.' },
    { error: 'Dejar de buscar cuando aparece un medicamento culpable.', correccion: 'Pregúntate si ese medicamento explica todos los síntomas. El amlodipino no explica el ahogo al acostarse.' },
    { error: 'Escribir «toma medicamentos para la presión» y omitir lo de venta libre.', correccion: 'La conciliación incluye antiinflamatorios, descongestionantes y sustitutos de sal con potasio [8].' },
    { error: 'Pensar que el amlodipino está prohibido con FEVI reducida.', correccion: 'No aumentó las muertes en un ensayo grande, pero tampoco protege y produce más hinchazón [9]. Su lugar se revisa.' },
    { error: 'Remitir con «paciente hinchada, valorar».', correccion: 'Incluye fechas, presión, pulso, peso, medicamentos y una pregunta. Así la respuesta llega antes.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tres datos de Candelaria no se explicaban con el amlodipino?', respuesta: 'El ahogo al acostarse, los cinco kilos de más y la pérdida de capacidad para subir al segundo piso.' },
    { objetivo: 2, pregunta: '¿Por qué una cascada de prescripción retrasa un diagnóstico?', respuesta: 'Porque da la sensación de que el síntoma ya se trató, y nadie vuelve a preguntar de dónde viene.' },
    { objetivo: 3, pregunta: 'Escribe en una línea su diagnóstico completo.', respuesta: 'Insuficiencia cardíaca de primera vez, etapa C, clase funcional III, FEVI de 35 %, congestión de ambos lados, causa en estudio.' },
    { objetivo: 4, pregunta: '¿Cuántas de las cuatro familias recibía?', respuesta: 'Ninguna. Ni el amlodipino ni la hidroclorotiazida forman parte de la terapia fundamental.' },
    { objetivo: 5, pregunta: '¿Qué partes tiene una buena remisión?', respuesta: 'Quién es, qué encontraste, los números con su fecha, los medicamentos con lo de venta libre y una pregunta concreta.' },
  ],
  resumen: [
    'Unos tobillos hinchados pueden venir de un medicamento. El ahogo al acostarse obliga a mirar el corazón.',
    'Una cascada agrega medicamentos y esconde el problema. Se descubre poniendo fechas.',
    'El diagnóstico completo lleva etapa, clase funcional, FEVI con fecha, lado y causa, aunque la causa diga «en estudio».',
    'En la fórmula se busca lo que daña, lo que no trata y lo que falta.',
    'El antiinflamatorio sin fórmula se detiene hoy, con otra salida para el dolor. Lo formulado se consulta.',
  ],
  referencias: [SAVAGE, WOODFORD, ARFE, MANT, HARSKAMP, UDHF2, RECOLFACA, CRACIUN, PACKER],
  keywords: ['caso clínico de insuficiencia cardíaca', 'edema por amlodipino', 'cascada de prescripción', 'naproxeno e insuficiencia cardíaca', 'disnea y edemas', 'Barranquilla', 'conciliación de medicamentos', 'FEVI reducida'],
};
