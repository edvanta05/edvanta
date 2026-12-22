/**
 * Caso inventado. Personaje, ciudad y diagnósticos son los que pide el curso.
 *
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Craciun 2026 (plan por capas, diabetes,
 *     fibrilación, obesidad), Duggan 2026 (dosis, seguimiento, medicamentos que
 *     retienen líquido), Kim 2026 (criterios de dosis de apixabán de la ficha de la FDA
 *     y frecuencia de dosis bajas sin motivo), Abramov 2026 (antidiabéticos), Valente
 *     2026 (betabloqueadores) y Gómez-Mesa (registro colombiano).
 *   Solo el resumen: Lenormand 2025, EMPEROR-Preserved 2021, FINEARTS-HF 2024,
 *     STEP-HFpEF DM 2024 y SUMMIT 2025.
 *
 * NO se pudieron abrir la guía ESC de 2026, la ficha de apixabán ni la de INVIMA. Los
 * criterios de reducción se toman de Kim, que cita la ficha de la FDA: se contrastan
 * con la vigente en Colombia. El puntaje de riesgo se nombra, pero no se desglosa,
 * porque ninguna fuente abierta trae la tabla de puntos.
 *
 * Que un iSGLT2 junto a una sulfonilurea pida revisar la dosis de esta es una
 * precaución farmacológica: no se da un porcentaje de reducción.
 *
 * Cálculos propios. Índice: 84 ÷ 1,54² = 35,4. Filtración CKD-EPI 2021, mujer, 74 años,
 * creatinina 1,1: 53. STEP-HFpEF DM: peso −9,8 % con semaglutida.
 */
import { ABRAMOV, CRACIUN, DUGGAN, EMPERORP, FINEARTS, GOMEZMESA, KIM, LENORMAND, STEP_DM, SUMMIT, VALENTE } from './fuentes.mjs';

export default {
  titulo: 'Caso: mujer de 74 años en Bucaramanga con FEVI preservada, obesidad, diabetes y fibrilación auricular',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Con esta clase se cierra la unidad. No hay tema nuevo. Hay una mujer, cuatro enfermedades y una bolsa de medicamentos que alguien armó por partes, como si cada una fuera de un pie distinto. Te toca encontrar la horma.' },
  objetivo: 'El objetivo de esta clase es que puedas ordenar un caso con varias enfermedades: encontrar primero lo que hace daño, corregir lo que está corto y agregar lo que falta, en un orden que se pueda vigilar.',
  gancho: {
    titulo: 'La zapatera descalza',
    texto: 'Edelmira tiene setenta y cuatro años y lleva cincuenta cosiendo cortes de zapato en Bucaramanga. Llega en chanclas, un miércoles. «Mire qué vergüenza», dice, y levanta un pie hinchado. «He calzado a media ciudad y lo mío no me entra». Su fracción de eyección es de 56 %. Tiene diabetes, obesidad y una fibrilación auricular desde hace dos años. Trae todo en una caja de zapatos: siete medicamentos y las fórmulas de cuatro médicos. Y algo que menciona solo de pasada, cuando ya vas a abrir la caja: «A media mañana me tiemblan las manos. Será la edad».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/casos-clinicos.webp', ancho: 1920, alto: 815,
      alt: 'Dos profesionales de bata revisan juntos una hoja sobre una mesa.',
      pie: 'Siete medicamentos y cuatro firmas. Alguien tiene que leerlos todos en la misma mesa.',
    },
    {
      tipo: 'revista', despuesDe: 3,
      src: '/img/clases/trombo-en-orejuela-izquierda.webp', ancho: 800, alto: 938,
      credito: { fuente: 'D’Angelo M, Manganaro R, Boretti I, et al. Medicine (Baltimore). 2021;100(23):e26137, figura 2', url: 'https://doi.org/10.1097/MD.0000000000026137', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Ecografía en tres dimensiones del interior del corazón, con una masa que ocupa casi todo un rincón de la aurícula.',
      pie: 'Un coágulo llena casi por completo un rincón de la aurícula izquierda. Desde ahí puede soltarse un pedazo y viajar al cerebro. Es de una mujer de 50 años con fibrilación auricular y una válvula artificial, que ya había tenido un ataque cerebral. Edelmira no tiene válvula, así que su riesgo no es el mismo. El lugar donde se formaría, sí.',
    },
    {
      tipo: 'revista', despuesDe: 4,
      src: '/img/clases/fibrilacion-auricular-con-eyeccion-conservada.webp', ancho: 1400, alto: 745,
      credito: { fuente: 'Kurisu S, Fujiwara H. Cureus. 2026;18(9):e116676, figura 3', url: 'https://doi.org/10.7759/cureus.116676', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Electrocardiograma con latidos delgados separados por distancias desiguales y sin ondas regulares entre ellos.',
      pie: 'Mide con los ojos la distancia entre un pico y el otro: nunca es igual. Eso es una fibrilación auricular. Es de un hombre de 94 años con la fracción de eyección en 70 %. El trazo muestra el ritmo. No dice si el corazón se llena bien ni si hay coágulos.',
    },
  ],
  activacion: [
    { pregunta: 'Antes de leer la caja: ¿qué tipo de medicamento puede hinchar los pies de alguien con el corazón tieso?', respuesta: 'Los que retienen sal y agua: antiinflamatorios, corticoides y pioglitazona. Siempre se buscan primero.' },
    { pregunta: '¿Un temblor a media mañana, con diabetes, te hace pensar en la edad?', respuesta: 'Primero en una baja de azúcar. La edad se culpa al final, cuando ya se midió la glucosa.' },
  ],
  objetivos: [
    'Encontrar en una lista los medicamentos que empeoran la insuficiencia cardíaca.',
    'Verificar la dosis de apixabán con edad, peso y creatinina.',
    'Armar un tratamiento para fracción conservada con diabetes, obesidad y fibrilación auricular.',
    'Decidir el orden de los cambios y qué se vigila en cada paso.',
  ],
  conceptos: [
    { icono: 'Layers', termino: 'Plan por capas', definicion: 'Primero lo que le sirve a casi todos con fracción conservada. Después lo que pide cada persona según lo que la empuja [1].' },
    { icono: 'Droplets', termino: 'Pioglitazona', definicion: 'Antidiabético que hace retener líquido. Puede desatar o empeorar una insuficiencia cardíaca, y por eso se evita [1,2].' },
    { icono: 'Scale', termino: 'Subdosificación', definicion: 'Dar menos anticoagulante del que corresponde, casi siempre por temor. Se siente prudente, y deja a la persona sin proteger.' },
    { icono: 'Activity', termino: 'Control de frecuencia', definicion: 'Aceptar la fibrilación y evitar que el pulso se dispare, para que el corazón tenga tiempo de llenarse.' },
  ],
  mapa: {
    centro: 'La caja de Edelmira',
    ramas: [
      { titulo: 'Sale', icono: 'XCircle', nodos: ['Pioglitazona', 'Naproxeno'] },
      { titulo: 'Se corrige', icono: 'Settings', nodos: ['Apixabán, que está corto', 'Glibenclamida, que sobra'] },
      { titulo: 'Se queda', icono: 'CheckCircle2', nodos: ['Metoprolol, con motivo', 'Metformina', 'Furosemida, en revisión'] },
      { titulo: 'Falta', icono: 'Flag', nodos: ['iSGLT2', 'Antagonista mineralocorticoide', 'Hablar del peso'] },
    ],
  },
  secciones: [
    {
      titulo: 'Abrir la caja',
      parrafos: [
        'Sacas los frascos uno por uno y los pones en fila. Metformina, glibenclamida y pioglitazona, para el azúcar. Metoprolol y apixabán, para el ritmo. Furosemida, para los pies. Y al fondo, sin fórmula, un naproxeno. «Ese es para las manos, de tanto coser».',
        'Los exámenes son de la semana pasada. Pesa ochenta y cuatro kilos y mide uno con cincuenta y cuatro. Presión de ciento treinta y ocho, pulso de setenta y dos, irregular. Creatinina de uno con uno, que en ella equivale a filtrar cincuenta y tres. Potasio de cuatro con cuatro. Hemoglobina glicosilada de seis con cuatro.',
        'La tentación es empezar por lo que falta. Hay tratamientos nuevos y ella no tiene ninguno. Pero un buen zapatero no pone suela sobre un clavo. **Primero se busca lo que está haciendo daño. Después lo que está mal medido. Lo nuevo va al final.** Muchas veces, al quitar lo que sobra, queda espacio para lo que sirve [1].',
        'Le preguntas desde cuándo no le entran los zapatos. Hace cuentas con los dedos. «Desde Semana Santa». Miras la fecha del frasco de pioglitazona. La primera fórmula es de marzo.',
      ],
    },
    {
      titulo: 'El clavo',
      parrafos: [
        '**La pioglitazona hace retener agua y sal, y en la insuficiencia cardíaca se evita** [1,2]. Nadie se equivocó del todo. Quien la formuló vio un azúcar alto y no vio el ecocardiograma. Al mes llegaron los pies, y otra persona le dio furosemida. Una pastilla para tapar lo que hacía la otra.',
        'El naproxeno hace lo mismo por otro camino. Retiene sal, le estorba a la furosemida y maltrata el riñón [1]. Además toma un anticoagulante: juntos, el riesgo de sangrar sube. Ese se puede quitar hoy. Es de venta libre y la decisión es de ella. Para las manos hablan de paños tibios, de pausas y de acetaminofén, y queda pendiente una valoración.',
        'Falta el temblor. ¿A qué hora desayuna? A las diez, cuando termina la primera tarea. ¿Y la glibenclamida? A las seis, con un tinto. Le mides la glucosa ahí mismo, a las once menos cuarto. Sesenta y dos. **No era la edad. Eran cuatro horas de una pastilla que baja el azúcar, sin nada en el estómago.**',
        'Le das jugo y esperan a que suba. Ella se mira las manos, quietas otra vez. «Llevo un año dañando costuras por eso», dice, bajito. Llamas a su médica antes de que termine el vaso. La pioglitazona queda suspendida. La glibenclamida también, porque con una hemoglobina de seis con cuatro había de dónde. En alguien con insuficiencia cardíaca, las dos van detrás de los iSGLT2 y de los agonistas del GLP-1 [3].',
      ],
    },
    {
      titulo: 'Media talla menos',
      parrafos: [
        'Ahora el apixabán. En la fibrilación auricular la sangre se estanca en un rincón del corazón y puede formar un coágulo. Con insuficiencia cardíaca, diabetes y setenta y cuatro años, nadie discute que necesita anticoagulante [4]. Lo tiene. El problema está en el número: dos y medio, dos veces al día. Es la dosis reducida.',
        '¿Le corresponde? Hay tres preguntas, y se necesitan al menos dos respuestas afirmativas. ¿Tiene ochenta años o más? No. ¿Pesa sesenta kilos o menos? No. ¿Su creatinina es de uno y medio o más? Tampoco. **Cero de tres. Le corresponden cinco miligramos, dos veces al día** [5].',
        'Pasa mucho. En una revisión de historias en Corea, uno de cada cuatro pacientes recibía menos dosis de la que le tocaba [5]. Casi siempre por buena intención: es mayor, mejor poquito. El problema es que deja a alguien creyendo que está protegido.',
        'Ella lo entiende a su manera. «Eso es como venderme un treinta y cinco, si yo calzo treinta y seis, para que no me quede grande». Exacto. Y el naproxeno, que era el verdadero peligro para sangrar, ya está fuera de la caja.',
      ],
    },
    {
      titulo: 'La horma',
      parrafos: [
        'Con el terreno limpio, se puede construir. Primero, un iSGLT2. A Edelmira le resuelve dos asuntos: baja las hospitalizaciones por el corazón, **con la misma ganancia aunque haya fibrilación** [4,6], y ayuda con el azúcar sin provocar temblores. Un grupo colombiano revisó casi ochocientas personas con el corazón tieso, en sesenta centros del país. Siete de cada diez habrían podido entrar al estudio que probó la empagliflozina [7]. Personas como ella no son la excepción.',
        'Segundo, un antagonista mineralocorticoide. La finerenona redujo los empeoramientos en gente con fracción de cuarenta o más [8]. Filtra cincuenta y tres y tiene buen potasio, así que se empezaría con diez miligramos [2]. **Pero no el mismo día.** Los dos mueven el riñón en las primeras semanas. Si se empiezan juntos y la creatinina sube, no sabrías a cuál mirar.',
        'Tercero, el metoprolol. En la clase pasada lo miramos con desconfianza. Aquí no. Edelmira tiene una fibrilación auricular, y ese es un motivo con nombre propio [9]. Mantiene el pulso en setenta y dos y le da tiempo al corazón para llenarse. Se queda. Dos mujeres con la misma fracción y la misma pastilla: a una le sobraba, y a esta le sirve.',
        '¿Y la furosemida? Llegó para tapar la pioglitazona. Sin ella, y con el iSGLT2, puede que sobre. No se quita a ciegas: se pesa todos los días, y la médica la baja cuando los pies y el peso lo permitan.',
      ],
    },
    {
      titulo: 'El tema que nadie quería tocar',
      parrafos: [
        'Le pides permiso para hablar del peso. Lo pides en serio, y esperas. Ella cruza los brazos. Ha oído «tiene que adelgazar» en cada consulta de los últimos veinte años, y nunca le dijeron cómo. Le cuentas algo distinto. **En su caso el peso es parte de la enfermedad del corazón, y ahora hay cómo tratarlo.**',
        'La semaglutida se probó en personas con diabetes, obesidad y el corazón tieso. En un año bajaron cerca de diez por ciento del peso y se sintieron mejor en su día a día [10]. La tirzepatida redujo los empeoramientos, aunque no se sabe si cambia las muertes [11]. Con un índice de treinta y cinco y síntomas, la guía europea de 2026 dice que se considere una de las dos [1].',
        '¿Por qué no hoy? Porque ya hay cuatro cambios en la mesa. Porque estas inyecciones quitan el hambre, y Edelmira venía saltándose el desayuno. Y porque hay que revisarle los ojos primero: si el azúcar baja muy rápido, una retina enferma puede empeorar. Su último examen de retina fue hace cinco años.',
        'Queda para el tercer mes, con el oftalmólogo por delante. Descruza los brazos. «Es la primera vez que me lo explican sin regañarme».',
      ],
    },
    {
      titulo: 'Le entraron',
      parrafos: [
        'Escribes el plan en una sola hoja, y se la mandas a los cuatro médicos. A los cuatro la misma. Primero, el motivo de cada medicamento. Al lado, quién lo vigila. **Una hoja compartida arregló más que cualquier pastilla de esa caja.**',
        'A la semana había bajado tres kilos, sin furosemida extra. A las dos semanas empezó la dapagliflozina. Al mes el riñón seguía casi igual y arrancó la finerenona. Desayuna a las siete. No volvió a temblar. El potasio se midió en la primera semana de la finerenona y otra vez al mes [2]. En la semana ocho estaba en cuatro con siete, y le quitaron la furosemida.',
        'No todo salió redondo. Tuvo una infección por hongos con la dapagliflozina, y casi la deja. Como ya se lo habías advertido, llamó en lugar de botarla. Se trató y siguió.',
        'Un viernes entra taconeando. Trae puestos unos zapatos rojos, de los suyos. Da la vuelta entera, para que los veas. Luego pone una caja sobre el mostrador y te la empuja. Son unos mocasines, cosidos a mano. «Yo mido con los ojos», dice. «Pero pruébeselos aquí, delante de mí. Uno nunca debe confiar en la talla que le dicen».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Los siete frascos',
      alt: 'Salen la pioglitazona, el naproxeno y la glibenclamida; se corrige el apixabán; se quedan metformina y metoprolol, y se revisa la furosemida.',
      columnas: ['Medicamento', 'Qué encontraste', 'Decisión'],
      filas: [
        ['Pioglitazona 30 mg', 'Retiene líquido. Los pies se hincharon al mes de empezarla', 'La médica la suspende'],
        ['Naproxeno, sin fórmula', 'Retiene sal, daña el riñón y suma riesgo de sangrado', 'Se deja hoy'],
        ['Glibenclamida 5 mg', 'Glucosa de 62 en ayunas de media mañana, con hemoglobina glicosilada de 6,4 %', 'La médica la suspende'],
        ['Apixabán 2,5 mg cada 12 h', 'No cumple ningún criterio para la dosis baja', 'Pasa a 5 mg cada 12 h'],
        ['Metoprolol 100 mg', 'Tiene motivo: la fibrilación auricular. Pulso de 72', 'Se queda'],
        ['Metformina 850 mg cada 12 h', 'Sin molestias; filtra 53', 'Se queda'],
        ['Furosemida 40 mg', 'Empezó después de la pioglitazona', 'Se baja según el peso'],
      ],
      nota: 'Todos los cambios de medicamentos con fórmula los hizo su médica. Tú llevaste el hallazgo, el dato y la propuesta.',
      fuente: 'referencias 1, 2, 3, 5 y 9; caso inventado.',
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: 'Apixabán en fibrilación auricular: ¿5 o 2,5?',
      alt: 'Se cuentan tres criterios: 80 años o más, 60 kilos o menos y creatinina de 1,5 o más. Con dos o tres se usa 2,5 mg; con uno o ninguno, 5 mg, ambos cada doce horas.',
      preguntas: [
        { pregunta: '¿Cuántos cumple: 80 años o más, 60 kg o menos, creatinina de 1,5 mg/dL o más?', respuestas: [
          { cuando: 'Ninguno o uno', hacer: '5 mg cada 12 horas', tono: 'bien', sigue: true },
          { cuando: 'Dos o tres', hacer: '2,5 mg cada 12 horas', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿La fórmula dice otra cosa?', respuestas: [
          { cuando: 'No', hacer: 'Dejar escrito el cálculo y la fecha', tono: 'bien' },
          { cuando: 'Sí', hacer: 'Llamar a quien formula con los tres datos. Puede haber otro motivo', tono: 'alerta' },
        ] },
      ],
      nota: 'Estos criterios son solo para apixabán en fibrilación auricular. Cada anticoagulante tiene los suyos. La función renal muy baja y algunas interacciones se revisan aparte, con la ficha vigente en Colombia.',
      fuente: 'referencia 5.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5,
      titulo: 'Un cambio a la vez, casi',
      alt: 'El primer día se quita lo que daña y se corrige el apixabán; a las dos semanas entra el iSGLT2, al mes la finerenona, a los dos meses se revisa el diurético y al tercero se habla de la inyección.',
      hitos: [
        { cuando: 'Día 1', titulo: 'Quitar y corregir', texto: 'Fuera pioglitazona, naproxeno y glibenclamida. Apixabán en la dosis completa. Desayuno a las siete.', tono: 'alto' },
        { cuando: 'Semana 2', titulo: 'Dapagliflozina 10 mg', texto: 'Revisa peso, presión, glucosa y creatinina.', tono: 'alerta' },
        { cuando: 'Semana 4', titulo: 'Finerenona 10 mg', texto: 'Potasio y creatinina a la semana y al mes.', tono: 'alerta' },
        { cuando: 'Semana 8', titulo: 'Furosemida', texto: 'Si no hay líquido, se baja o se retira.', tono: 'normal' },
        { cuando: 'Mes 3', titulo: 'El peso', texto: 'Semaglutida o tirzepatida, con la retina ya revisada.', tono: 'bien' },
      ],
      nota: 'El orden es una propuesta para este caso. Lo urgente no espera: lo que hace daño se quita el primer día.',
      fuente: 'referencias 1 y 2; caso inventado.',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'idea',
      titulo: 'Quitar, corregir, agregar',
      texto: 'Con una lista larga, ese es el orden. Cada medicamento que retiras o corriges cambia lo que hace falta después.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un hombre con fracción de 60 % y diabetes se hinchó este mes. Cinco cambios recientes. ¿Cuál investigas primero?',
      opciones: [
        { texto: 'La metformina, porque se la subieron de 850 a 1.700 mg al día.', correcta: false, retro: 'La metformina da molestias de estómago. No hace retener líquido.' },
        { texto: 'El celecoxib, porque lo toma desde hace tres semanas por la rodilla.', correcta: true, retro: 'Correcto. Es un antiinflamatorio: retiene sal y agua y le estorba al diurético [2]. Va al lado de la pioglitazona en la lista de sospechosos.' },
        { texto: 'La empagliflozina, porque la empezó hace tres semanas para el corazón.', correcta: false, retro: 'Hace lo contrario: saca glucosa, sal y agua. Es raro que hinche.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Mujer de 83 años, 71 kilos, creatinina de 1,2. Fibrilación auricular. Toma apixabán de 2,5 mg cada 12 horas. ¿Qué concluyes?',
      opciones: [
        { texto: 'Está bien, porque pasó de los 80 años y con eso basta.', correcta: false, retro: 'La edad es un criterio, y se necesitan dos [5]. Este es el error más frecuente.' },
        { texto: 'Está bien, porque con una creatinina de 1,2 el riñón ya está enfermo.', correcta: false, retro: 'El corte es de 1,5 o más. Con 1,2 ese criterio no se cumple.' },
        { texto: 'Está corta: cumple un solo criterio y le corresponden 5 mg.', correcta: true, retro: 'Así es. Llamas con los tres datos y preguntas si hay otro motivo antes de asumir que es un error.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Más sobre la fibrilación', texto: 'Este caso te pone a decidir anticoagulante, dosis y control del pulso en otra persona.', boton: 'Ver el caso', ruta: '/casos-clinicos/fibrilacion-auricular' },
    { titulo: 'Cierra la unidad', texto: 'El examen de insuficiencia cardíaca mezcla todo lo que viste, desde la descompensación hasta este caso.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-insuficiencia-cardiaca' },
  ],
  ejemploResuelto: {
    titulo: 'La primera llamada',
    enunciado: 'Tienes a la médica de Edelmira al teléfono, entre un paciente y otro. Te da un minuto. Tú tienes siete medicamentos, una glucosa de 62, unos pies hinchados y un anticoagulante corto. ¿Qué dices, y en qué orden?',
    pasos: [
      { titulo: 'Lo que no puede esperar', accion: '«Tiene 62 de glucosa ahora mismo, con glibenclamida en ayunas. Ya le di jugo».', porque: 'Es lo único que puede hacerle daño en la próxima hora. Abre la conversación.' },
      { titulo: 'La causa de los pies', accion: '«Empezó pioglitazona en marzo y se hinchó en abril. Tiene insuficiencia cardíaca con fracción de 56 %».', porque: 'Es probable que ella no conozca el ecocardiograma. Con la fecha y el diagnóstico, la conclusión se saca sola [1].' },
      { titulo: 'El número corto', accion: '«Toma apixabán de 2,5. Tiene 74 años, 84 kilos y creatinina de 1,1».', porque: 'Das los tres datos y no la conclusión. Quien formula verifica en cinco segundos.' },
      { titulo: 'La propuesta', accion: '«Propongo suspender pioglitazona y glibenclamida, subir el apixabán a 5, y empezar un iSGLT2 en dos semanas».', porque: 'Un problema sin propuesta le deja a ella todo el trabajo. Con la propuesta solo tiene que decir sí, no o cámbiele esto.' },
      { titulo: 'El cierre', accion: '«Le mando esto por escrito y la llamo el viernes con el peso y las glucosas».', porque: 'Lo hablado se pierde. Lo escrito, con fecha, lo leen también los otros tres.' },
    ],
    conclusion: 'Cinco frases: el riesgo de hoy, la causa, el dato, la propuesta y la fecha. Cabe en un minuto.',
  },
  practica: {
    titulo: 'El hermano de Edelmira',
    objetivo: [1, 2, 3, 4],
    enunciado: 'Se corrió la voz. Tránsito, su hermano, tiene 82 años, pesa 58 kilos y vive solo. Fracción de 54 %, fibrilación auricular, diabetes. Creatinina de 1,3, filtra 55, potasio de 4,9. Glicosilada de 6,2 %. Toma insulina en la noche, sitagliptina, apixabán de 2,5 mg cada 12 horas, bisoprolol y furosemida. Se ha caído dos veces en ayunas. Quiere la misma inyección que le van a poner a su hermana.',
    preguntas: ['¿La dosis de apixabán es correcta?', '¿Qué es lo primero que te preocupa?', '¿Qué le agregarías para el corazón, y con qué cuidado?', '¿Qué le dices de la inyección?'],
    pistas: ['Cuenta los criterios: edad, peso, creatinina.', 'Junta las caídas en ayunas con la glicosilada.', 'Con 58 kilos y dos caídas, ¿le sirve perder peso?'],
    solucion: [
      'Sí. Cumple dos de tres: más de 80 años y menos de 60 kilos. Aquí la dosis baja es la correcta. Misma familia, misma pastilla, otra cuenta.',
      'Las bajas de azúcar. Con insulina en la noche, 6,2 % y caídas en ayunas, el control está demasiado apretado para un hombre de 82 años que vive solo. Se llama hoy.',
      'Un iSGLT2, cuando la insulina ya esté revisada. No se suspende la insulina de golpe: la baja su médico, con glucosas en la mano. Se vigilan presión, líquido y caídas.',
      'El potasio de 4,9 pide cautela con la finerenona. Se deja para después, con examen a la semana.',
      'La inyección no es para él. Quita el hambre y el peso, y lo suyo es fragilidad. Necesita fuerza, proteína y a alguien que lo acompañe a desayunar.',
    ],
  },
  caso: {
    titulo: 'El sangrado de encía',
    objetivo: [2, 4],
    contexto: 'Edelmira lleva dos semanas con apixabán de 5 mg cada 12 horas. Una tarde llama asustada: al cepillarse le sangró la encía, y paró en un par de minutos. No tiene morados, ni la orina oscura, ni la materia fecal negra. No ha vuelto a tomar naproxeno. Una vecina le aconsejó «volver a la pastillita de antes».',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que siga igual, use un cepillo suave y avise ante sangrados que no paren.', correcta: true, retro: 'Correcto. Es un sangrado menor y paró solo. Le repites las señales de alarma, le anotas la fecha y le cuentas a su médica en el próximo contacto.' },
      { texto: 'Que vuelva a la de 2,5 mg por unos días, hasta que la encía se recupere.', correcta: false, retro: 'Volvería a estar corta, y ese cambio no lo decides tú ni la vecina. El riesgo de coágulo no descansa esos días.' },
      { texto: 'Que se salte la dosis de esta noche y que mañana la tome como siempre.', correcta: false, retro: 'Con este medicamento la protección se va en horas. Por un sangrado de dos minutos no se justifica.' },
      { texto: 'Que vaya a urgencias, porque cualquier sangrado con este medicamento es grave.', correcta: false, retro: 'Lo grave es el que no para, el negro, el de un golpe en la cabeza. Si todo es urgencia, la próxima vez no llamará.' },
    ],
  },
  errores: [
    { error: 'Empezar agregando lo que falta en la lista.', correccion: 'Primero sale lo que daña. A Edelmira le bajaron tres kilos sin poner nada nuevo.' },
    { error: 'Dar furosemida para unos pies que hinchó otro medicamento.', correccion: 'Es una cascada. Busca la fecha en que empezó cada frasco y compárala con el síntoma.' },
    { error: 'Bajar el apixabán solo porque la persona es mayor.', correccion: 'Se necesitan dos de tres criterios [5]. La edad sola no alcanza, y 74 años ni siquiera cuenta.' },
    { error: 'Quitar el betabloqueador a todo el que tenga fracción conservada.', correccion: 'Sin motivo, se revisa. Con fibrilación auricular hay motivo [9].' },
    { error: 'Culpar a la edad por el temblor.', correccion: 'Con sulfonilurea o insulina, primero se mide la glucosa en el momento del síntoma.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos medicamentos de la caja hinchaban a Edelmira?', respuesta: 'La pioglitazona y el naproxeno. Los dos hacen retener sal y agua.' },
    { objetivo: 2, pregunta: 'Hombre de 81 años, 66 kilos, creatinina de 1,6. ¿Qué dosis de apixabán le corresponde en fibrilación auricular?', respuesta: 'La de 2,5 mg cada 12 horas. Cumple edad y creatinina: dos de tres.' },
    { objetivo: 3, pregunta: '¿Por qué el metoprolol se quedó?', respuesta: 'Porque controla el pulso de su fibrilación auricular. En fracción conservada el betabloqueador necesita un motivo así.' },
    { objetivo: 3, pregunta: '¿Qué se le puede prometer con la semaglutida?', respuesta: 'Menos peso y mejores días. No que evite la muerte: eso no se ha demostrado.' },
    { objetivo: 4, pregunta: '¿Por qué no se empezaron juntas la dapagliflozina y la finerenona?', respuesta: 'Porque las dos pueden mover la función renal en las primeras semanas. Por separado se sabe a cuál atribuir un cambio.' },
  ],
  resumen: [
    'Quitar, corregir, agregar: en ese orden.',
    'La pioglitazona y los antiinflamatorios hinchan. Compara fechas antes de sumar un diurético.',
    'El apixabán baja a 2,5 solo con dos de tres criterios: edad, peso y creatinina [5].',
    'La misma fracción no es el mismo tratamiento. El motivo de cada pastilla va escrito.',
    'Un plan compartido entre todos los que formulan vale tanto como el mejor medicamento.',
  ],
  referencias: [CRACIUN, DUGGAN, ABRAMOV, LENORMAND, KIM, EMPERORP, GOMEZMESA, FINEARTS, VALENTE, STEP_DM, SUMMIT],
  keywords: ['caso clínico', 'FEVI preservada', 'fibrilación auricular', 'apixabán dosis', 'pioglitazona e insuficiencia cardíaca', 'glibenclamida hipoglucemia', 'diabetes', 'obesidad', 'conciliación de medicamentos', 'Bucaramanga'],
};
