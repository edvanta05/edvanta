/**
 * Fuentes consultadas el 22-dic-2026 en PubMed y PubMed Central.
 *
 * Texto completo (las partes que se citan): Davies 2027 (consenso ADA/EASD 2026),
 * Remelli 2022 y Machado-Alba 2024.
 * Solo el resumen: Iglay 2016, Machado-Duque 2021, Gaede 2003, Gæde 2016,
 * Savage 2020, Rochon 2024, Boyd 2019 y Calvo 2023.
 *
 * NO se pudieron abrir los Standards of Care de la ADA 2026 completos: no se citan.
 *
 * Propuesta de esta clase, sin fuente que la valide como conjunto: las cuatro
 * preguntas y su orden. Cada paso por separado sí se apoya en lo citado.
 *
 * Cálculos: Steno-2, muertes a 21 años: 38 de 80 (47,5 %) y 55 de 80 (68,8 %).
 * Savage 2020: 1,4 % frente a 0,7 % a los 90 días, el doble.
 */
export default {
  titulo: 'Introducción a la unidad: la persona con diabetes y múltiples comorbilidades',
  estiloCitas: 'vancouver',
  duracion: 20,
  bienvenida: { texto: 'Te damos la bienvenida a la quinta unidad del Curso de Farmacoterapia de la Diabetes. Hasta aquí has estudiado los medicamentos uno por uno. En la vida real llegan juntos, en una bolsa, y los trae alguien que además tiene presión alta, dolor de rodillas y un infarto en su historia. Hoy vas a aprender a leer esa bolsa.' },
  objetivo: 'El objetivo de esta clase es que, frente a una persona con varias enfermedades y muchos medicamentos, sepas por dónde empezar.',
  gancho: {
    titulo: 'Una bolsa con nueve cajas',
    texto: 'Yaneth pone una bolsa sobre el mostrador. Son los medicamentos de su papá, don Gilberto, de 71 años: nueve cajas. Tiene diabetes, presión alta y artrosis, y hace tres años tuvo un infarto. Últimamente se le hinchan los tobillos y ya no va a jugar tejo los sábados. Yaneth está cansada. «Dígame la verdad», te pide, «¿todo esto es necesario?». Es la mejor pregunta que te van a hacer hoy. ¿Qué cajas mirarías primero?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Farmacéutica de bata blanca muestra un pastillero semanal a cuatro personas mayores sentadas alrededor de una mesa.',
      pie: 'Un pastillero ordena las tomas, pero no dice si cada una hace falta. Eso lo revisas tú.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/pie-de-charcot-en-radiografia.webp', ancho: 750, alto: 425,
      alt: 'Radiografía de un pie visto de lado. Dos flechas rojas señalan los huesos de la parte de atrás del pie, partidos y fuera de su sitio.',
      pie: 'El pie de un hombre de 42 años que se dobló el tobillo en un piso plano. Las flechas rojas señalan huesos partidos y corridos. Siguió trabajando una semana, cojeando, porque el dolor le pareció soportable. En el hospital supo dos cosas a la vez: que tenía el pie destrozado y que tenía diabetes, con una HbA1c de 9,5 %.',
      credito: { fuente: 'Slosarski M, Amidon RF, Ordookhanian C, et al. Cureus. 2025;17(3):e80526, figura 1', url: 'https://doi.org/10.7759/cureus.80526', licencia: 'CC BY 4.0', cambios: 'Recorte: panel c.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/retina-con-lesiones-de-diabetes.webp', ancho: 1400, alto: 711,
      alt: 'Fotografía del fondo del ojo con cuatro recuadros ampliados que muestran manchas amarillas, una mancha blanca algodonosa, puntos rojos diminutos y una hemorragia.',
      pie: 'El fondo de un ojo con daño por diabetes. En los recuadros se ven manchas amarillas de grasa y proteína que se escapó de los vasos, una mancha blanca y algodonosa, puntos rojos que son vasos dilatados, y una hemorragia. La persona puede ver bien mientras esto avanza. Por eso el examen se pide aunque no haya síntomas.',
      credito: { fuente: 'Alghamdi W, Alsolami F, Saleh M. Diagnostics (Basel). 2026;16(21):3662, figura 1', url: 'https://doi.org/10.3390/diagnostics16213662', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'De las nueve cajas de don Gilberto, ¿crees que alguna podría estar causando un problema que otra caja intenta tapar?',
      respuesta: 'Sí, y es más común de lo que parece. El **amlodipino** puede hinchar los tobillos. Si nadie lo sospecha, aparece un diurético para la hinchazón. A eso se le llama cascada de prescripción y lo veremos paso a paso.',
    },
  ],
  objetivos: [
    'Reconocer qué enfermedades acompañan con más frecuencia a la diabetes tipo 2 y por qué cambian el tratamiento.',
    'Explicar por qué controlar solo la glucosa deja a la persona sin parte de la protección que necesita.',
    'Detectar una cascada de prescripción y una combinación que pone en riesgo el riñón.',
    'Ordenar los problemas de una persona con muchos medicamentos con cuatro preguntas.',
  ],
  conceptos: [
    { icono: 'Users', termino: 'Comorbilidad', definicion: 'Otra enfermedad que acompaña a la principal. En la diabetes tipo 2 casi siempre hay alguna, y con frecuencia varias.' },
    { icono: 'Layers', termino: 'Polifarmacia', definicion: 'Uso habitual de muchos medicamentos. El corte más usado es **cinco o más al día** [1]. El número avisa que hay que revisar; no dice que algo esté mal.' },
    { icono: 'GitBranch', termino: 'Cascada de prescripción', definicion: 'Un medicamento causa una molestia, alguien la toma por una enfermedad nueva y receta otro medicamento para tratarla [2].' },
    { icono: 'ShieldCheck', termino: 'Protección de órganos', definicion: 'Beneficio de algunos medicamentos sobre el corazón o el riñón que va más allá de bajar la glucosa.' },
    { icono: 'Target', termino: 'Prioridad de la persona', definicion: 'Lo que ella quiere poder hacer o evitar. Sirve para decidir qué se inicia, qué sigue y qué se retira [3].' },
  ],
  secciones: [
    {
      titulo: 'La diabetes casi nunca llega sola',
      parrafos: [
        'Un grupo de investigadores revisó las historias clínicas de casi un millón cuatrocientas mil personas con diabetes tipo 2 en Estados Unidos. Buscaban cuántas tenían, además, otra enfermedad. La respuesta fue casi todas: **97 de cada 100**. Y 88 de cada 100 tenían dos o más [4].',
        'La más frecuente fue la presión alta, en 82 de cada 100. Le siguieron el exceso de peso y las grasas altas en la sangre. La enfermedad renal apareció en 24 de cada 100, y la del corazón y los vasos en 22 [4]. Si repasas la historia de don Gilberto, verás que no es un caso raro. Es el retrato de siempre.',
        'En Colombia se miraron los registros de unas 155.000 personas con diabetes tipo 2. Dos de cada tres tenían presión alta. Pero la enfermedad renal solo figuraba en **6 de cada 100**, cuatro veces menos que en el estudio estadounidense [5]. ¿Nuestros riñones están mejor? Lo más probable es que muchas veces nadie los haya mirado o nadie lo haya anotado.',
        'Quédate con esa duda, porque te servirá en el mostrador. Que una enfermedad no aparezca en la fórmula no quiere decir que la persona no la tenga.',
      ],
    },
    {
      titulo: 'Bajar la glucosa no basta',
      parrafos: [
        'En Dinamarca, 160 personas con diabetes tipo 2 y las primeras señales de daño en el riñón se dividieron en dos grupos. Uno siguió el tratamiento habitual de la época. El otro recibió un plan que atacaba **todo a la vez**: glucosa, presión, grasas, albúmina en la orina y hábitos [6].',
        'Casi ocho años después, el grupo del plan completo tenía la mitad de riesgo de sufrir un infarto, un derrame u otro daño de los vasos [6]. Entonces todos pasaron al plan completo, pero la ventaja ya estaba ganada. A los 21 años habían muerto 55 de las 80 personas del grupo habitual y 38 de las 80 del otro. Dicho de otra manera, la persona típica del plan completo vivió casi **ocho años más** [7].',
        'Ese estudio es pequeño y de otra época, pero la idea sigue en pie. Hoy tenemos además medicamentos para la diabetes que protegen el corazón y el riñón por su cuenta. El consenso de 2026 pide usarlos cuando esas enfermedades ya existen, **sin esperar a que la glucosa suba** [8].',
        'Ahora mira la bolsa de don Gilberto con esos ojos. Para la diabetes toma metformina y sitagliptina. Las dos bajan la glucosa. Ninguna tiene demostrado que evite otro infarto. A él, que ya tuvo uno, le falta algo.',
      ],
    },
    {
      titulo: 'Cuando un medicamento llama a otro',
      parrafos: [
        'A más enfermedades, más cajas. Cerca de la mitad de las personas mayores con diabetes toma cinco medicamentos o más cada día. Los estudios asocian esa carga con más hipoglucemias, caídas, desmayos y hospitalizaciones [1]. Parte de ese riesgo viene de que están más enfermas, y otra puede venir de las cajas. Por eso el número no se usa para regañar a nadie ni para recortar a ciegas. Se usa como una alarma: a partir de cinco, alguien tiene que sentarse a mirar para qué sirve cada una.',
        'Sigue la historia de los tobillos. Hace ocho meses le iniciaron amlodipino, que baja la presión porque relaja las arterias. Ese mismo efecto puede dejar líquido en las piernas. Dos meses después alguien vio los tobillos hinchados y le formuló furosemida. En un estudio canadiense con mayores de 65 años, quienes empezaban un medicamento como el amlodipino terminaban con un diurético así **el doble de veces** que quienes empezaban otro para la presión [9]. Y a quienes les agregaban un diurético les iba peor, con más visitas a urgencias y más hospitalizaciones [2].',
        'Aquí conviene frenar. Don Gilberto tuvo un infarto, y unos tobillos hinchados también pueden avisar que el corazón está fallando. No le digas a Yaneth que es culpa del amlodipino. Lo que haces es contarle al médico las fechas: cuándo empezó cada caja y cuándo apareció la hinchazón. Él decide después de examinarlo.',
        'Falta la caja que Yaneth compró sin fórmula: naproxeno, para las rodillas. Junto con el losartán y la furosemida forma un trío que castiga al riñón. En España, quienes usaban a la vez un diurético, un medicamento de la familia del losartán y un antiinflamatorio o dipirona tenían un **36 % más de riesgo** de hospitalizarse por daño renal agudo [10]. Por separado, cada caja tiene una razón. El problema está en la mezcla.',
      ],
    },
    {
      titulo: 'Cuatro preguntas para ordenar la bolsa',
      parrafos: [
        'Con nueve cajas en la mesa es fácil perderse en detalles. Te propongo cuatro preguntas, siempre en el mismo orden. La primera: **¿hay algo que pueda hacer daño esta semana?** Una hipoglucemia repetida, un antiinflamatorio con dos medicamentos que dependen del riñón, un dolor en el pecho. Eso se atiende hoy.',
        'La segunda: **¿qué protección le falta?** Si hay infarto, insuficiencia cardíaca o enfermedad renal, busca los medicamentos que han demostrado cuidar esos órganos [8]. Mira también lo antiguo y barato. En 2018, solo 60 de cada 100 personas tratadas por diabetes en Colombia recibían una estatina [11].',
        'La tercera: **¿qué caja existe por culpa de otra?** Ordena los medicamentos por fecha de inicio y pregunta para qué se formuló cada uno. Cuando la respuesta es una molestia que empezó poco después de otra caja, tienes una sospecha que vale la pena contar.',
        'La cuarta: **¿qué no se ha medido?** Creatinina, albúmina en la orina, presión en casa, fondo de ojo, pies. Una fórmula perfecta para un riñón que nadie ha revisado es una apuesta.',
      ],
    },
    {
      titulo: 'Lo que don Gilberto quiere',
      parrafos: [
        'Le preguntas a él, no a la bolsa, qué es lo que más le molesta. No habla del infarto ni del azúcar. Dice que se levanta cuatro veces a orinar y que llega al sábado sin fuerzas para el tejo. Toma la furosemida a las seis de la tarde. Nadie le había preguntado a qué hora, y ahí puede estar buena parte de sus malas noches. Es un dato de treinta segundos que cambia la conversación con el médico.',
        'La Sociedad Americana de Geriatría propone ordenar el cuidado de las personas con muchas enfermedades en tres acciones. Primero, saber qué le importa a la persona. Después, decidir qué se retira, qué se inicia y qué sigue, según el beneficio, el daño y la carga que trae. Y al final, lograr que todos los que la atienden **trabajen con el mismo plan** [3]. Esa última parte suele fallar, y tú puedes cuidarla: eres quien ve juntas las fórmulas del cardiólogo, del internista y de la tienda.',
        'Entonces, ¿todo esto es necesario? Ya puedes responderle a Yaneth con honestidad. Hay cajas que lo protegen y no se deben suspender, como la aspirina y la atorvastatina después del infarto. Hay una que hoy conviene parar: el naproxeno sin fórmula. Hay dos que el médico debe revisar juntas. Falta una protección para el corazón y falta un examen de orina. Nadie se la había explicado así.',
        'El resto de la unidad entra en cada una de esas piezas. Verás el corazón, el riñón, el peso, el seguimiento y los productos falsificados. Al final llegará una persona que lo reúne todo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 1,
      titulo: 'Qué más tienen las personas con diabetes tipo 2',
      alt: 'De cada 100 personas con diabetes tipo 2 en Estados Unidos, 82 tenían hipertensión, 78 exceso de peso, 77 grasas altas, 24 enfermedad renal crónica y 22 enfermedad cardiovascular.',
      eje: 'Personas de cada 100 con diabetes tipo 2',
      barras: [
        { etiqueta: 'Presión alta', valor: 82.1, rotulo: '82', tono: 'alto' },
        { etiqueta: 'Sobrepeso u obesidad', valor: 78.2, rotulo: '78', tono: 'alto' },
        { etiqueta: 'Colesterol o triglicéridos altos', valor: 77.2, rotulo: '77', tono: 'alto' },
        { etiqueta: 'Enfermedad renal crónica', valor: 24.1, rotulo: '24', tono: 'alerta' },
        { etiqueta: 'Enfermedad cardiovascular', valor: 21.6, rotulo: '22', tono: 'alerta' },
      ],
      nota: 'Una misma persona puede contar en varias barras. En dos de cada tres coincidían la presión alta y las grasas altas.',
      fuente: 'elaborado con los datos de 1.389.016 personas de Estados Unidos, 2014 a 2015 [4].',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Cada enfermedad cambia lo que buscas en la fórmula',
      alt: 'Para cada enfermedad que acompaña a la diabetes, qué protección buscar y qué medicamento mirar con cuidado.',
      columnas: ['Si además tiene…', 'Busca si recibe', 'Mira con cuidado'],
      filas: [
        ['Infarto, angina o derrame', 'Agonista de GLP-1 o iSGLT2 con beneficio demostrado [8]', 'Glucosa muy baja con sulfonilurea o insulina'],
        ['Insuficiencia cardíaca', 'iSGLT2, sea cual sea la fuerza del corazón [8]', 'Pioglitazona, saxagliptina y antiinflamatorios'],
        ['Enfermedad renal crónica', 'iSGLT2 y, según el caso, agonista de GLP-1 o finerenona [8]', 'Dosis de metformina, glibenclamida y antiinflamatorios'],
        ['Obesidad', 'Semaglutida o tirzepatida, las más eficaces para el peso [8]', 'Medicamentos que suben de peso, como las sulfonilureas'],
      ],
      nota: 'Es una guía para saber qué preguntar. La elección final depende de la persona, de sus exámenes y de lo que pueda conseguir. Cada fila se amplía en las clases que siguen.',
      fuente: 'elaborado con el consenso ADA/EASD de 2026 [8].',
    },
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'La cascada de los tobillos',
      alt: 'El amlodipino relaja las arterias, aparece hinchazón en los tobillos, se agrega furosemida, y con losartán y naproxeno el riñón queda en riesgo.',
      origen: 'Hace ocho meses',
      nodos: [
        { dibujo: 'comprimido', titulo: 'Amlodipino', efecto: 'Relaja las arterias', texto: 'Baja la presión. En algunas personas deja líquido en las piernas.', tono: 'normal' },
        { dibujo: 'vaso', titulo: 'Tobillos hinchados', efecto: 'Parece una enfermedad nueva', texto: 'Hay que descartar que venga del corazón antes de culpar a la pastilla.', tono: 'alerta' },
        { dibujo: 'comprimido', titulo: 'Furosemida', efecto: 'Saca agua por la orina', texto: 'Tomada por la tarde, lo levanta cuatro veces en la noche.', tono: 'alerta' },
        { dibujo: 'rinon', titulo: 'Más naproxeno y losartán', efecto: 'El riñón recibe menos sangre', texto: 'El trío se asocia con más hospitalizaciones por daño renal [10].', tono: 'alto' },
      ],
      resultado: 'Dos cajas de más y un riñón en riesgo, a partir de una molestia que nadie relacionó con una fecha.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'El trío que hay que buscar siempre',
      texto: 'Diurético, más un medicamento terminado en «pril» o en «sartán», más un antiinflamatorio. Pregunta por el tercero, porque casi nunca aparece en la fórmula: la persona lo compra aparte para un dolor.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Las cuatro preguntas, en orden',
      alt: 'Primero se busca un daño inmediato, después una protección que falta, luego una cascada de prescripción y al final un examen que no se ha hecho.',
      preguntas: [
        { pregunta: '1. ¿Hay algo que pueda hacer daño esta semana?', respuestas: [
          { cuando: 'Sí: hipoglucemia, trío riesgoso o síntoma de alarma', hacer: 'Actúa hoy. Llama al médico o envía a urgencias según el síntoma.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pasa a la segunda.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '2. ¿Qué protección le falta?', respuestas: [
          { cuando: 'Tiene daño en corazón o riñón y no recibe lo indicado', hacer: 'Escríbele al médico con el diagnóstico y el dato que lo apoya.', tono: 'alerta' },
          { cuando: 'La tiene completa', hacer: 'Revisa que la tome y siga con la tercera.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '3. ¿Qué caja existe por culpa de otra?', respuestas: [
          { cuando: 'Una molestia empezó después de un medicamento nuevo', hacer: 'Anota las dos fechas y propón revisarlas juntas.', tono: 'alerta' },
          { cuando: 'No hay relación en el tiempo', hacer: 'Pasa a la cuarta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '4. ¿Qué no se ha medido?', respuestas: [
          { cuando: 'Falta creatinina, albúmina en orina, ojos o pies', hacer: 'Recomienda pedir el examen y anota cuándo lo vas a preguntar.', tono: 'alerta' },
          { cuando: 'Todo está al día', hacer: 'Registra los valores y acuerda la próxima revisión.', tono: 'bien' },
        ] },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Lo que viene en la unidad',
      alt: 'Las seis clases que siguen y la pregunta de mostrador que responde cada una.',
      columnas: ['Clase', 'La pregunta que vas a poder responder'],
      filas: [
        ['Corazón', '¿Qué protege de otro infarto y qué empeora una insuficiencia cardíaca?'],
        ['Riñón', '¿Qué dos exámenes hacen falta y qué se ajusta con el resultado?'],
        ['Peso', '¿Cuánto se puede esperar de estos medicamentos y qué pasa al dejarlos?'],
        ['Seguimiento', '¿Cómo convierto una charla de mostrador en un registro que sirva?'],
        ['Farmacovigilancia', '¿Cómo reconozco un producto falsificado y a quién le aviso?'],
        ['Caso integrador', '¿Por dónde empiezo cuando todo pasa a la vez?'],
      ],
      nota: 'El detalle de cada antidiabético está en las unidades anteriores. Aquí los verás trabajar juntos.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer de 64 años tuvo un derrame hace dos años. Su HbA1c está en 6,9 % con metformina. ¿Qué piensas de su tratamiento?',
      opciones: [
        { texto: 'Está completo, porque la glucosa ya se encuentra en la meta.', correcta: false, retro: 'La glucosa está bien, pero el derrame pide otra cosa. El consenso indica la protección cardiovascular sin esperar a que la HbA1c suba [8].' },
        { texto: 'Conviene preguntar si puede recibir uno con beneficio cardiovascular.', correcta: true, retro: 'Eso es. Ya tuvo un derrame, y hay antidiabéticos que reducen el riesgo de otro. La buena HbA1c no es un motivo para esperar [8].' },
        { texto: 'Lo mejor es subir la metformina hasta la dosis más alta posible.', correcta: false, retro: 'Bajaría algo más una glucosa que ya está en meta. No le agrega la protección que le falta.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Cuál de estas historias parece una cascada de prescripción?',
      opciones: [
        { texto: 'Le agregan un segundo antidiabético porque la HbA1c subió en seis meses.', correcta: false, retro: 'Ahí la enfermedad avanzó y el tratamiento se ajustó. No hay un medicamento que cause el problema.' },
        { texto: 'Le formulan jarabe para una tos seca que empezó al mes de iniciar enalapril.', correcta: true, retro: 'La tos seca es un efecto conocido de esa familia. El jarabe tapa la molestia y agrega otra caja. Lo útil es contarle las fechas al médico.' },
        { texto: 'Le cambian losartán por valsartán porque el primero está agotado.', correcta: false, retro: 'Es un cambio por falta del producto. Hay que evitar que tome los dos, pero no es una cascada.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'En una misma persona encuentras cuatro cosas. ¿Cuál atiendes primero?',
      opciones: [
        { texto: 'Dos glucosas de 58 mg/dL en la última semana, con sudor y temblor.', correcta: true, retro: 'Puede repetirse mañana y terminar en una caída o un accidente. Es la primera pregunta: qué puede hacer daño esta semana.' },
        { texto: 'Una albúmina en la orina que se debió pedir hace seis meses.', correcta: false, retro: 'Es importante y hay que resolverla, pero no pone en peligro a la persona hoy. Corresponde a la cuarta pregunta.' },
        { texto: 'Un omeprazol que toma desde hace años y nadie recuerda por qué.', correcta: false, retro: 'Vale la pena averiguar la razón antes de tocarlo. Puede esperar unos días.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Mira qué puede hinchar los tobillos', texto: 'Abre la ficha del amlodipino y busca sus efectos adversos. Compáralos con la historia de don Gilberto.', boton: 'Ver amlodipino', ruta: '/vademecum/amlodipino' },
    { titulo: 'Practica con una persona que tiene de todo', texto: 'Este caso reúne presión alta, peso, glucosa y grasas. Usa las cuatro preguntas antes de mirar la respuesta.', boton: 'Resolver el caso', ruta: '/casos-clinicos/sindrome-metabolico' },
  ],
  ejemploResuelto: {
    titulo: 'La bolsa de don Gilberto, caja por caja',
    enunciado: 'Toma metformina, sitagliptina, losartán, amlodipino, furosemida, aspirina, atorvastatina, omeprazol y naproxeno. Su HbA1c es de 7,4 %. La creatinina es de hace catorce meses y nadie recuerda un examen de albúmina en la orina. Apliquemos las cuatro preguntas.',
    pasos: [
      { titulo: '¿Qué puede hacer daño esta semana?', accion: 'El **naproxeno** sin fórmula, junto con losartán y furosemida. Le pides que no lo tome más y llamas al médico para hablar de otra opción para el dolor.', porque: 'El trío se asocia con daño renal agudo [10]. Además toma aspirina, y la mezcla aumenta el riesgo de sangrado del estómago.' },
      { titulo: '¿Qué protección le falta?', accion: 'Un **agonista de GLP-1 o un iSGLT2** con beneficio demostrado, porque tuvo un infarto.', porque: 'Metformina y sitagliptina bajan la glucosa, pero no han demostrado evitar otro infarto [8]. Si el médico escoge un agonista de GLP-1, la sitagliptina sobra: actúan por la misma vía.' },
      { titulo: '¿Qué caja existe por culpa de otra?', accion: 'Posiblemente la **furosemida**: llegó dos meses después del amlodipino.', porque: 'La fecha hace pensar en una cascada, pero con un infarto previo hay que descartar insuficiencia cardíaca. No la suspendes tú: informas. El omeprazol parece otra candidata, pero puede estar ahí para cuidar el estómago mientras toma aspirina.' },
      { titulo: '¿Qué no se ha medido?', accion: 'La **albúmina en la orina** y una **creatinina** reciente.', porque: 'Sin ellas no se sabe si tiene enfermedad renal, ni si las dosis actuales son las adecuadas.' },
    ],
    conclusion: 'Tu mensaje al médico cabe en cinco líneas: «71 años, infarto hace tres. Le pedí dejar el naproxeno que compraba sin fórmula. Tobillos hinchados desde dos meses después de iniciar amlodipino; ahora toma furosemida en la tarde y orina cuatro veces en la noche. Sin creatinina reciente ni albuminuria. No recibe iSGLT2 ni agonista de GLP-1. ¿Lo puede valorar esta semana?».',
  },
  practica: {
    titulo: 'La hinchazón de Rubiela', objetivo: [1, 3, 4],
    enunciado: 'Rubiela tiene 66 años, diabetes tipo 2, presión alta y obesidad. Toma metformina y enalapril desde hace años. Hace cuatro meses le agregaron pioglitazona. Al mes se le hincharon las piernas y subió tres kilos, y en otra consulta le formularon hidroclorotiazida. Hoy te pide ibuprofeno para la rodilla. Desde hace una semana necesita dos almohadas para dormir porque acostada le falta el aire.',
    preguntas: [
      '¿Qué dato no puede esperar a mañana?',
      '¿Cuál es la cascada y con qué medicamento empezó?',
      '¿Le vendes el ibuprofeno? ¿Qué riesgo sumaría?',
    ],
    pistas: [
      'Una cosa es tener las piernas hinchadas. Otra es que falte el aire al acostarse.',
      'Ordena los medicamentos por fecha. ¿Qué cambió un mes antes de la hinchazón?',
      'Cuenta: un diurético, un medicamento terminado en «pril» y lo que ella te está pidiendo.',
    ],
    solucion: [
      '**La falta de aire al acostarse.** Con hinchazón y aumento de peso puede ser insuficiencia cardíaca. Necesita valoración médica **hoy**, en urgencias si no consigue cita.',
      '**La cascada.** La pioglitazona hace retener líquidos y puede causar o empeorar una insuficiencia cardíaca [8]. Alguien trató la hinchazón con un diurético sin mirar la fecha. Informa la sospecha para que el médico decida si la suspende.',
      '**El ibuprofeno, no.** Completaría el trío con enalapril e hidroclorotiazida, y eso pone en riesgo el riñón [10]. También retiene líquidos, justo lo que hoy le sobra.',
      'Si tu primera idea fue subir el diurético, vuelve a la tercera pregunta: ese camino agrega otra caja y deja intacta la causa.',
    ],
  },
  caso: {
    titulo: 'Todo le parece urgente a Fabiola', objetivo: [2, 4],
    contexto: 'Fabiola tiene 69 años, diabetes tipo 2, enfermedad renal e insuficiencia cardíaca. Toma ocho medicamentos. Llega con una lista de tres deudas: el examen de los ojos está vencido, el médico no le ha formulado un iSGLT2 y desde ayer está vomitando sin poder retener líquidos. Sigue tomando todo, incluido el diurético y la metformina.',
    pregunta: '¿Por dónde empiezas?',
    opciones: [
      { texto: 'Por el iSGLT2, porque es lo que más le protege el corazón y el riñón.', correcta: false, retro: 'Lo necesita, y se lo vas a proponer al médico. Pero iniciar hoy un medicamento que elimina agua, en alguien deshidratado, sería peligroso.' },
      { texto: 'Por los ojos, porque el daño avanza sin que la persona lo note.', correcta: false, retro: 'Es cierto, y hay que agendarlo. Una semana más no cambia ese daño. El vómito sí cambia lo que pasa hoy.' },
      { texto: 'Por el vómito: necesita que la vean hoy y revisar qué se suspende.', correcta: true, retro: 'Deshidratada, con diurético y metformina, el riñón puede fallar en horas. La primera pregunta va siempre antes. Las otras dos quedan anotadas con fecha.' },
      { texto: 'Por las tres a la vez, en una sola llamada larga con el médico.', correcta: false, retro: 'Lo urgente se pierde entre lo importante. Llama por el vómito y escribe después por lo demás.' },
    ],
  },
  errores: [
    { error: 'Contar las cajas y pedir que le quiten medicamentos.', correccion: 'El número avisa que hay que revisar, pero puede sobrar una caja y faltar otra en la misma persona. Pregunta para qué sirve cada una.' },
    { error: 'Decirle a la persona que su hinchazón es culpa del amlodipino.', correccion: 'Puede serlo, y también puede venir del corazón o del riñón. Cuéntale las fechas al médico y deja que la examine.' },
    { error: 'Dar por sano un riñón porque nadie anotó una enfermedad renal.', correccion: 'En Colombia figura poco en los registros. Pregunta por la creatinina y por la albúmina en la orina, con fecha.' },
    { error: 'Esperar a que suba la HbA1c para hablar de protección del corazón.', correccion: 'Con infarto, insuficiencia cardíaca o enfermedad renal, esa conversación no depende de la glucosa [8].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las tres condiciones que más acompañan a la diabetes tipo 2?', respuesta: 'Presión alta, exceso de peso y grasas altas en la sangre. Cada una aparece en cerca de ocho de cada diez personas.' },
    { objetivo: 2, pregunta: '¿Qué enseñó el estudio danés que trató todo a la vez?', respuesta: 'Que atender juntos la glucosa, la presión, las grasas y la albúmina en la orina redujo a la mitad los eventos de los vasos y dio casi ocho años más de vida.' },
    { objetivo: 3, pregunta: '¿Qué dato te hace sospechar una cascada de prescripción?', respuesta: 'La fecha. Una molestia nueva que empieza poco después de iniciar un medicamento y termina en otra fórmula.' },
    { objetivo: 3, pregunta: '¿Qué tres tipos de medicamento juntos amenazan el riñón?', respuesta: 'Un diurético, uno terminado en «pril» o en «sartán» y un antiinflamatorio.' },
    { objetivo: 4, pregunta: '¿Cuáles son las cuatro preguntas, en orden?', respuesta: 'Qué puede hacer daño esta semana, qué protección falta, qué caja existe por culpa de otra y qué no se ha medido.' },
  ],
  mapa: {
    centro: 'La persona con varias enfermedades',
    ramas: [
      { titulo: 'Lo que la acompaña', icono: 'Users', nodos: ['Presión alta, peso y grasas en 8 de cada 10', 'Riñón y corazón en 2 de cada 10', 'Lo que no está anotado puede existir'] },
      { titulo: 'Lo que la protege', icono: 'ShieldCheck', nodos: ['Tratar todo a la vez', 'iSGLT2 y agonistas de GLP-1 sin esperar a la HbA1c', 'Estatina y control de la presión'] },
      { titulo: 'Lo que la enferma', icono: 'AlertTriangle', nodos: ['Cascada: un medicamento que llama a otro', 'Trío: diurético, «pril» o «sartán» y antiinflamatorio', 'Lo que compra sin fórmula'] },
      { titulo: 'El orden', icono: 'ClipboardList', nodos: ['Daño esta semana', 'Protección que falta', 'Caja por culpa de otra', 'Examen sin hacer'] },
      { titulo: 'La persona', icono: 'Target', nodos: ['Qué quiere poder hacer', 'Qué carga le pesa más', 'Un solo plan para todos los que la atienden'] },
    ],
  },
  resumen: [
    'Casi todas las personas con diabetes tipo 2 tienen otra enfermedad, y la mayoría tiene varias. Que no esté anotada no significa que no exista.',
    'Tratar a la vez la glucosa, la presión, las grasas y el riñón alarga la vida. La HbA1c en meta no cierra la revisión.',
    'Ordena los medicamentos por fecha de inicio. Así se descubren las cascadas.',
    'Diurético, más «pril» o «sartán», más antiinflamatorio: ese trío se busca en todas las personas.',
    'Primero lo que puede hacer daño esta semana, y siempre con una pregunta para la persona: ¿qué es lo que más le importa?',
  ],
  referencias: [
    { cita: 'Remelli F, Ceresini MG, Trevisan C, Noale M, Volpato S. Prevalence and impact of polypharmacy in older patients with type 2 diabetes. Aging Clin Exp Res. 2022;34(9):1969-83.', url: 'https://doi.org/10.1007/s40520-022-02165-1' },
    { cita: 'Rochon PA, Austin PC, Normand SL, Savage RD, Read SH, McCarthy LM, et al. Association of a calcium channel blocker and diuretic prescribing cascade with adverse events: A population-based cohort study. J Am Geriatr Soc. 2024;72(2):467-78.', url: 'https://doi.org/10.1111/jgs.18683' },
    { cita: 'Boyd C, Smith CD, Masoudi FA, Blaum CS, Dodson JA, Green AR, et al. Decision making for older adults with multiple chronic conditions: executive summary for the American Geriatrics Society Guiding Principles on the Care of Older Adults With Multimorbidity. J Am Geriatr Soc. 2019;67(4):665-73.', url: 'https://doi.org/10.1111/jgs.15809' },
    { cita: 'Iglay K, Hannachi H, Joseph Howie P, Xu J, Li X, Engel SS, et al. Prevalence and co-prevalence of comorbidities among patients with type 2 diabetes mellitus. Curr Med Res Opin. 2016;32(7):1243-52.', url: 'https://doi.org/10.1185/03007995.2016.1168291' },
    { cita: 'Machado-Alba JE, Gaviria-Mendoza A, Machado-Duque ME, Valladales-Restrepo LF, Alvarado-Segovia A. Noninsulin antidiabetic prescription patterns in Colombia: a cross-sectional study. Ther Adv Endocrinol Metab. 2024;15:20420188241271806.', url: 'https://doi.org/10.1177/20420188241271806' },
    { cita: 'Gaede P, Vedel P, Larsen N, Jensen GV, Parving HH, Pedersen O. Multifactorial intervention and cardiovascular disease in patients with type 2 diabetes. N Engl J Med. 2003;348(5):383-93.', url: 'https://doi.org/10.1056/NEJMoa021778' },
    { cita: 'Gæde P, Oellgaard J, Carstensen B, Rossing P, Lund-Andersen H, Parving HH, et al. Years of life gained by multifactorial intervention in patients with type 2 diabetes mellitus and microalbuminuria: 21 years follow-up on the Steno-2 randomised trial. Diabetologia. 2016;59(11):2298-307.', url: 'https://doi.org/10.1007/s00125-016-4065-6' },
    { cita: 'Davies MJ, Aroda VR, Bajaj M, ElSayed NA, Giorgino F, Green J, et al. Management of type 2 diabetes, 2026. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2027;70(1):60-116.', url: 'https://doi.org/10.1007/s00125-026-06855-7' },
    { cita: 'Savage RD, Visentin JD, Bronskill SE, Wang X, Gruneir A, Giannakeas V, et al. Evaluation of a common prescribing cascade of calcium channel blockers and diuretics in older adults with hypertension. JAMA Intern Med. 2020;180(5):643-51.', url: 'https://doi.org/10.1001/jamainternmed.2019.7087' },
    { cita: 'Calvo DM, Saiz LC, Leache L, Celaya MC, Gutiérrez-Valencia M, Alonso A, et al. Effect of the combination of diuretics, renin-angiotensin-aldosterone system inhibitors, and non-steroidal anti-inflammatory drugs or metamizole (triple whammy) on hospitalisation due to acute kidney injury: A nested case-control study. Pharmacoepidemiol Drug Saf. 2023;32(8):898-909.', url: 'https://doi.org/10.1002/pds.5621' },
    { cita: 'Machado-Duque ME, Garcia DA, Emura-Vélez MH, Gaviria-Mendoza A, Machado-Alba JE. Prevalence of the use of aspirin and statins for preventing cardiovascular events in the Colombian population with type 2 diabetes mellitus: comparison of 2008 and 2018. J Prim Care Community Health. 2021;12:21501327211007015.', url: 'https://doi.org/10.1177/21501327211007015' },
  ],
  keywords: ['comorbilidades', 'polifarmacia', 'cascada de prescripción', 'multimorbilidad', 'triple whammy', 'amlodipino', 'furosemida', 'antiinflamatorios', 'Steno-2', 'prioridades', 'revisión de la medicación', 'iSGLT2', 'agonista de GLP-1', 'adulto mayor', 'daño renal agudo'],
};
