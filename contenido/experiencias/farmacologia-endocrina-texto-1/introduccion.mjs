/**
 * El caso de Lorenza y Nicolás es ficticio, construido para estudiar. También los de la práctica y el caso corto.
 *
 * Fuentes abiertas el 22 y el 23-dic-2026. Texto completo: consensos ADA/EASD de 2026 (tipo 1 y tipo 2), Kahaly 2022,
 *   guía ESE/ES de 2024 sobre glucocorticoides, Andersen 2020, Martin 2017, Thiel 2021, Williamson 2019, Zamwar 2023 y
 *   Wang 2023. Solo resumen: los cuatro estudios colombianos (Machado-Alba 2024 y 2020, Machado-Duque 2017 y
 *   Valladales-Restrepo 2022).
 *
 * Decisiones:
 *   Los cuatro verbos (reponer, imitar, soltar, frenar) son una manera propia de ordenar el temario, no una
 *   clasificación oficial.
 *   Que un receptor nuclear tarde más que un canal es un razonamiento a partir del mecanismo; no se dan tiempos.
 *   Las cifras de Colombia vienen de grupos distintos y no se comparan entre sí.
 */
import { T1D26, KAHALY, T2D26, GR24, KATP, ATD, THIEL, WILLIAMSON, ZAMWAR, WANG, COLDM, INERCIA, LEVOCOL, OSTEOCOL } from './fuentes.mjs';

export default {
  titulo: 'Introducción al curso: farmacología endocrina para el QF en Colombia',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Son treinta y cinco clases en cinco unidades: diabetes, medicamentos no insulínicos y obesidad, tiroides y glucocorticoides, hueso e hipófisis, y hormonas sexuales. Hoy no vas a memorizar ninguna dosis. Hoy vas a aprender a mirar una fórmula hormonal y preguntarte qué le está haciendo al cuerpo.' },
  objetivo: 'El objetivo de esta clase es que puedas ubicar cualquier medicamento hormonal en uno de cuatro verbos, explicar por qué unos actúan desde la membrana y otros desde el núcleo, y saber qué revisar antes de entregar una hormona.',
  gancho: {
    titulo: 'Dos glándulas sanas y dos fórmulas para reemplazarlas',
    texto: 'Nicolás lleva once días como químico farmacéutico en una farmacia de Aguazul, Casanare. A las cinco de la tarde, Lorenza pone dos fórmulas sobre el mostrador: hidrocortisona y levotiroxina. Tiene sesenta y tres años y un puesto de flores frente al parque. También trae una ecografía de tiroides. Normal. Y una tomografía de las glándulas suprarrenales. Normales. «Explíqueme algo, doctor», dice. «Si las dos me salieron buenas, ¿por qué me mandan a reemplazar las dos?». Nicolás abre la boca y descubre que no sabe qué responder.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/pacientes.webp', ancho: 1000, alto: 667,
      alt: 'Una profesional de la salud muestra en una tableta el dibujo de una tiroides a tres personas sentadas alrededor de una mesa.',
      pie: 'Explicar una glándula con un dibujo ayuda. Explicar quién le da las órdenes ayuda más.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/receptor-de-glucocorticoides-en-el-nucleo.webp', ancho: 780, alto: 508,
      alt: 'Cuadrícula de fotos de microscopio en cuatro filas. En verde se ve un receptor, en azul los núcleos y en rojo el esqueleto de las células. En la fila de control el verde rodea los núcleos; en la fila de dexametasona el verde cae encima de ellos.',
      pie: 'Células de cáncer de próstata cultivadas en laboratorio. El verde es el receptor de glucocorticoides y el azul, los núcleos. Compara la primera fila, sin tratar, con la última, una hora después de dexametasona: el receptor se mudó al núcleo. Las filas del medio prueban otras proteínas que también lo mueven. Es un cultivo, no el tejido de una persona tratada.',
      credito: { fuente: 'Williamson M, Garg R, Wells CM. Cells. 2019;9(1):3, figura 2', url: 'https://doi.org/10.3390/cells9010003', licencia: 'CC BY 4.0', cambios: 'Recorte: panel B, parte i.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/silla-turca-vacia-en-resonancia.webp', ancho: 800, alto: 726,
      alt: 'Resonancia de una cabeza vista de perfil. Una flecha roja señala un hueco pequeño en la base del cráneo, detrás de la nariz, que se ve vacío.',
      pie: 'La flecha señala el lugar donde debería verse la hipófisis. En esta mujer de 62 años está casi vacío. Llevaba tres años con cansancio, frío y poco apetito, y se descompensó después de una cirugía de columna. Una silla turca vacía en una imagen no prueba por sí sola que falten hormonas: en ella lo confirmaron los exámenes de sangre.',
      credito: { fuente: 'Wang H, Gong X. Medicine (Baltimore). 2023;102(48):e36294, figura 1', url: 'https://doi.org/10.1097/MD.0000000000036294', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Piensa en los últimos medicamentos hormonales que entregaste. ¿Cuántos reponían algo que faltaba y cuántos hacían otra cosa?',
      respuesta: 'La insulina en la diabetes tipo 1 y la levotiroxina reponen. Un corticoide para la artritis imita una hormona que no faltaba. Un antitiroideo frena una que sobraba. Son oficios distintos, y se vigilan distinto.',
    },
    {
      pregunta: 'Antes de seguir: ¿se te ocurre qué órgano podría explicar las dos fórmulas de Lorenza?',
      respuesta: 'Guarda tu apuesta. Pista: es del tamaño de una arveja y casi nunca aparece en la fórmula.',
    },
  ],
  objetivos: [
    'Clasificar un medicamento hormonal según lo que hace: reponer, imitar, soltar o frenar.',
    'Explicar la diferencia entre un receptor de membrana y uno nuclear.',
    'Usar la retroalimentación para interpretar por qué falla una glándula sana.',
    'Reconocer las hormonas cuya suspensión brusca puede ser peligrosa.',
    'Ubicar cada unidad del curso y la pregunta práctica que resuelve.',
  ],
  conceptos: [
    { icono: 'Droplets', termino: 'Hormona', definicion: 'Un mensaje químico que una glándula suelta a la sangre y que otro tejido sabe leer.' },
    { icono: 'Lock', termino: 'Receptor', definicion: 'La proteína que reconoce a la hormona. Puede estar en la superficie de la célula o adentro.' },
    { icono: 'Repeat', termino: 'Retroalimentación negativa', definicion: 'El propio producto frena a quien lo pidió. Si hay bastante hormona, la orden baja.' },
    { icono: 'Network', termino: 'Eje', definicion: 'La cadena completa: hipotálamo, hipófisis y glándula, con su freno de regreso.' },
    { icono: 'Target', termino: 'Dosis fisiológica', definicion: 'La que se parece a lo que el cuerpo fabrica en un día. Por encima de ella, la hormona se usa como fármaco.' },
  ],
  mapa: {
    centro: 'Fármacos hormonales',
    ramas: [
      { titulo: 'Cuatro verbos', icono: 'Puzzle', nodos: ['Reponer: insulina, levotiroxina', 'Imitar: corticoides, GLP-1', 'Soltar: sulfonilureas', 'Frenar: antitiroideos'] },
      { titulo: 'Dos puertas', icono: 'Lock', nodos: ['Membrana: insulina', 'Núcleo: glucocorticoides'] },
      { titulo: 'Un freno', icono: 'Repeat', nodos: ['Sobra hormona, baja la orden', 'Falta la orden, calla la glándula'] },
      { titulo: 'Cinco unidades', icono: 'Route', nodos: ['Diabetes e insulina', 'No insulínicos y obesidad', 'Tiroides y glucocorticoides', 'Hueso e hipófisis', 'Hormonas sexuales'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cuatro verbos para leer una fórmula',
      parrafos: [
        'Dejemos a Nicolás con la pregunta en el aire un momento. Ese día había atendido a cuatro personas más, y las cuatro llevaban algo hormonal.',
        'A la primera, una niña con diabetes tipo 1, le **repuso**. Su cuerpo casi no fabrica insulina, y sin ella el tratamiento principal es ponerla desde afuera [1]. A la segunda también: levotiroxina, porque su tiroides fabricaba poca hormona [2]. Reponer es devolver lo que falta, en la cantidad más parecida a la natural.',
        'Con el tercero, el verbo fue **imitar**. Tomaba prednisona por una artritis. No le faltaba cortisol. Se buscaba el efecto que el cortisol tiene sobre la inflamación, y para eso suelen usarse dosis mayores que las que el cuerpo produce [3]. Lo mismo hacen los agonistas del receptor de GLP-1. Copian a una hormona del intestino y logran más insulina, menos apetito y un estómago que se vacía más despacio [4].',
        'El cuarto llevaba glibenclamida. Ahí el verbo es **soltar**. La sulfonilurea no es insulina ni se le parece: cierra un canal de la célula beta y la obliga a liberar la que tiene guardada [5]. Si la célula beta ya no tiene nada guardado, no hay qué soltar.',
        'Falta el último verbo, **frenar**. Los antitiroideos bloquean la fabricación de hormona tiroidea [6]. Y hay frenos que protegen a la hormona en lugar de quitarla: los inhibidores de DPP-4 detienen a la enzima que destruye el GLP-1 propio [4].',
      ],
    },
    {
      titulo: 'Una toca la puerta, la otra tiene llave',
      parrafos: [
        '¿Y cómo recibe la célula el mensaje? Hay dos maneras, y explican buena parte de lo que verás en el curso.',
        'La insulina es una proteína grande. No atraviesa la pared de la célula. Se queda afuera, toca un receptor que cruza la membrana y ese receptor prende por dentro una cadena de señales. El resultado es que la célula abre transportadores y deja entrar glucosa [7].',
        'El cortisol, en cambio, entra. Adentro lo espera su receptor, que mientras tanto anda suelto en el líquido de la célula. Cuando se juntan, los dos se mudan al núcleo y ponen a trabajar ciertos genes. El receptor de los andrógenos se comporta igual [8].',
        '**Encender un gen y fabricar una proteína toma más pasos que abrir un transportador.** Por eso, con los corticoides hay efectos que tardan en llegar y también tardan en irse. Vale la pena recordarlo cuando alguien te diga que se tomó la primera tableta y no sintió nada.',
      ],
    },
    {
      titulo: 'La glándula sana que no recibe órdenes',
      parrafos: [
        'Volvamos a Lorenza. Dos glándulas con buena imagen, y las dos sin producir. ¿Qué tienen en común?',
        'La tiroides no trabaja por iniciativa propia. Espera la TSH, una orden que sale de la hipófisis. Cuando hay suficiente hormona tiroidea en la sangre, la hipófisis baja la orden; cuando falta, la sube [2]. Y la sube con ganas: si la T4 libre cae a la mitad, la TSH puede multiplicarse hasta por cien [2]. Por eso ese examen detecta tan bien a una tiroides enferma.',
        'Ahora imagina que la enferma es la hipófisis. La T4 baja y nadie grita. La TSH sale baja, normal o apenas alta, y engaña a quien solo mire ese número. Se llama hipotiroidismo central y es poco frecuente [9]. Con las suprarrenales pasa lo mismo: están enteras, pero no reciben su propia orden, la ACTH.',
        '**Esa es la respuesta para Lorenza. No tiene dos enfermedades. Tiene una, en la glándula que manda sobre las otras dos.** La imagen que faltaba no era del cuello ni del abdomen: era de la cabeza.',
        'No es una historia rebuscada. Una mujer de sesenta y dos años pasó tres años cansada, friolenta y sin apetito, y sin tratamiento. Después de una cirugía de columna perdió el conocimiento varias veces. Tenía el sodio en 115, la glucosa en unos 60 y el cortisol por el piso. Con hidrocortisona, prednisona y levotiroxina mejoró rápido, y a los seis meses seguía bien [10].',
      ],
    },
    {
      titulo: 'Cuando la hormona viene de afuera',
      parrafos: [
        'El freno tiene un segundo efecto, y este sí llega a la farmacia todos los días.',
        'La hipófisis no distingue el cortisol propio del que viene en un frasco. Con un corticoide tomado durante mucho tiempo, deja de mandar la orden, y las suprarrenales se quedan quietas. La guía conjunta de las sociedades europea y estadounidense de endocrinología lo llama un efecto inevitable del uso crónico. Que la glándula despierte toma un tiempo distinto en cada persona [3].',
        'La misma guía trae un dato que tranquiliza. En tratamientos de menos de tres o cuatro semanas no hace falta retirarlo poco a poco [3]. En los largos, sí se baja por pasos, y solo cuando la enfermedad de base está controlada. Esa decisión es del médico tratante. **La tuya es que nadie salga creyendo que puede botar el frasco porque ya se siente bien.**',
        'Lorenza está en otro lugar. Ella no toma hidrocortisona para desinflamar nada. La toma porque sin ella no tiene. Suspenderla por su cuenta sería quedarse sin una hormona que necesita para vivir. Lo mismo le pasa a la niña de la insulina: omitir dosis es una de las causas conocidas de cetoacidosis [1].',
      ],
    },
    {
      titulo: 'El camino: cinco unidades y una pregunta en cada una',
      parrafos: [
        'La primera unidad es la que empiezas hoy. Trata de la insulina y su pregunta es por qué dos moléculas casi iguales duran tan distinto.',
        'La segunda entra en los medicamentos que no son insulina y en la obesidad. Un estudio con más de ciento cincuenta y cinco mil personas con diabetes tipo 2 en Colombia encontró que más de la mitad usaba una combinación [11]. Y en otro, más pequeño, cerca de cuatro de cada diez no habían llegado a una HbA1c menor de 7 % [12]. La pregunta ahí es qué sumar y para quién.',
        'La tercera pasa a la tiroides y los glucocorticoides. En un grupo de trescientos treinta pacientes colombianos con levotiroxina, siete de cada diez tenían la TSH en rango [13]. ¿Qué pasó con los otros tres? Ahí vas a mirar desde la hora de la tableta hasta lo que se toma con ella.',
        'La cuarta es de hueso e hipófisis. De más de dieciséis mil personas con osteoporosis en Colombia, cerca de la mitad recibía un medicamento para el hueso, y en cuatro de cada diez había alguna prescripción que podía ser inadecuada [14]. La quinta es de hormonas sexuales: anticoncepción, menopausia, testosterona. Ahí la pregunta suele ser quién no debe usarlas.',
      ],
    },
    {
      titulo: 'Lo que Nicolás sí pudo hacer',
      parrafos: [
        'Nicolás no diagnosticó nada. Miró otra vez las fórmulas y encontró, en letra pequeña, el diagnóstico: hipopituitarismo. Entonces dibujó en un papel un círculo grande y dos pequeños, con flechas. «Estas dos están buenas, doña Lorenza. La que dejó de llamarlas fue esta».',
        'Después hizo lo que a un químico farmacéutico le toca con cualquier hormona. Revisó qué verbo era: reponer. Preguntó quién la controla y cuándo vuelve. Le explicó que ninguna de las dos se suspende sin hablar con su endocrinólogo, ni siquiera en un viaje o durante una gripa. Y le preguntó si sabía qué hacer si vomitaba la dosis. No sabía. Eso quedó anotado para llamar al médico ese mismo día, porque un plan para los días de enfermedad no se improvisa en el mostrador. Con vómito que no para, el corticoide se aplica inyectado y en urgencias [3].',
        'También se guardó una advertencia para la próxima. Si alguien le pide revisar esa levotiroxina «porque la TSH salió normal», recordará que en esta paciente la TSH no sirve de guía. La orden dañada es, precisamente, la que ese examen mide [9].',
        'Lorenza dobló el papel del dibujo y lo guardó con las fórmulas. «O sea que el problema era de jefe, no de empleados», dijo. En las treinta y cuatro clases que siguen no vas a encontrar un resumen mejor de lo que es un eje.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Cuatro verbos y un ejemplo de cada uno',
      alt: 'Tabla con los cuatro verbos, un ejemplo, lo que hace y la pregunta que conviene hacer.',
      columnas: ['Verbo', 'Ejemplo', 'Qué hace', 'La pregunta de mostrador'],
      filas: [
        ['Reponer', 'Insulina en diabetes tipo 1; levotiroxina', 'Devuelve una hormona que falta [1,2]', '¿Qué pasa si se le acaba?'],
        ['Imitar', 'Prednisona; agonistas de GLP-1', 'Busca el efecto de la hormona, aunque no falte [3,4]', '¿Desde cuándo lo toma?'],
        ['Soltar', 'Glibenclamida', 'Obliga a liberar la que está guardada [5]', '¿Se saltó alguna comida?'],
        ['Frenar', 'Metimazol; inhibidores de DPP-4', 'Detiene la fabricación o la destrucción de una hormona [4,6]', '¿Tiene fecha de control?'],
      ],
      nota: 'Es un orden práctico para estudiar, no una clasificación oficial. Un fármaco puede caber en más de un verbo, y algunos, como los que botan glucosa por la orina, no tocan ninguna hormona.',
      fuente: 'Elaborada con los consensos ADA/EASD de 2026, Kahaly 2022, Martin 2017 y Andersen 2020.',
    },
    {
      tipo: 'esquema', despuesDe: 3, titulo: 'Un jefe callado y dos glándulas quietas',
      alt: 'La hipófisis deja de enviar TSH y ACTH; la tiroides y las suprarrenales, aunque sanas, producen poca hormona.',
      origen: 'Hipófisis enferma',
      nodos: [
        { dibujo: 'cerebro', titulo: 'Hipófisis', efecto: 'Manda poca TSH y poca ACTH', texto: 'La falla está aquí, arriba.', tono: 'alto' },
        { icono: 'Activity', titulo: 'Tiroides', efecto: 'Sana, pero sin orden', texto: 'T4 libre baja con una TSH que no sube como debería [9].', tono: 'alerta' },
        { icono: 'Zap', titulo: 'Suprarrenales', efecto: 'Sanas, pero sin orden', texto: 'Cortisol bajo: cansancio, presión y glucosa bajas [10].', tono: 'alerta' },
        { icono: 'Pill', titulo: 'Tratamiento', efecto: 'Se repone lo que falta', texto: 'Hidrocortisona y levotiroxina, según lo defina endocrinología.', tono: 'bien' },
      ],
      resultado: 'Dos fórmulas, una sola enfermedad.',
      fuente: 'Elaborado con Zamwar 2023 y Wang 2023.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'Antes de decir «ya puede dejarla»',
      texto: 'Hay hormonas que nunca se suspenden por cuenta propia: la insulina en la diabetes tipo 1, el corticoide de quien no fabrica cortisol y el corticoide que se tomó por más de tres o cuatro semanas. En los tres casos, quien define es el médico tratante.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5, titulo: 'El mapa del curso',
      alt: 'Línea con las cinco unidades del curso, sus clases y la pregunta de cada una.',
      hitos: [
        { cuando: 'Clases 1 a 8', titulo: 'Diabetes e insulina', texto: 'Por qué una insulina dura horas y otra, días.', tono: 'bien' },
        { cuando: 'Clases 9 a 17', titulo: 'No insulínicos y obesidad', texto: 'Qué se suma, a quién y con qué cuidado.', tono: 'normal' },
        { cuando: 'Clases 18 a 23', titulo: 'Tiroides y glucocorticoides', texto: 'Cómo leer una TSH y cómo retirar un corticoide.', tono: 'normal' },
        { cuando: 'Clases 24 a 29', titulo: 'Hueso e hipófisis', texto: 'Quién necesita tratamiento y por cuánto tiempo.', tono: 'normal' },
        { cuando: 'Clases 30 a 35', titulo: 'Hormonas sexuales', texto: 'A quién le sirven y quién no debe usarlas.', tono: 'normal' },
      ],
      fuente: 'Temario del curso.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una persona toma glibenclamida. Con los años, su páncreas casi no produce insulina y la glucosa sube aunque no olvida ninguna dosis. ¿Qué lo explica mejor?',
      opciones: [
        { texto: 'La tableta suelta insulina guardada, y ya queda poca por soltar', correcta: true, retro: 'Eso es. Es un fármaco del verbo soltar. Depende de lo que la célula beta todavía pueda dar.' },
        { texto: 'La tableta reemplaza a la insulina, y la dosis se quedó corta', correcta: false, retro: 'La sulfonilurea no es insulina ni la reemplaza. Solo ayuda a liberar la propia.' },
        { texto: 'La tableta copia a la insulina, y el receptor dejó de verla', correcta: false, retro: 'No actúa sobre el receptor de insulina. Actúa sobre un canal de la célula beta.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'T4 libre baja y TSH normal en alguien con cansancio, frío y presión baja. ¿Qué piensas primero?',
      opciones: [
        { texto: 'La tiroides está bien, porque la TSH está en rango', correcta: false, retro: 'Con la T4 libre baja, una TSH normal es rara. Debería estar gritando.' },
        { texto: 'El problema puede estar arriba, y necesita que lo estudien', correcta: true, retro: 'Correcto. Una TSH que no sube cuando falta T4 apunta a la hipófisis. La presión baja hace pensar también en el cortisol.' },
        { texto: 'Falta levotiroxina, y conviene empezarla cuanto antes', correcta: false, retro: 'No es una decisión de mostrador, y antes hay que saber si también falta cortisol.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿A cuál de estas personas le preocupa más, desde la fisiología, dejar el medicamento de un día para otro?',
      opciones: [
        { texto: 'A quien tomó prednisona cinco días por una crisis de asma', correcta: false, retro: 'Es un ciclo corto. En menos de tres o cuatro semanas la guía no pide retirarlo por pasos.' },
        { texto: 'A quien toma sitagliptina y se le quedó en un viaje de dos días', correcta: false, retro: 'Puede subirle la glucosa, pero no le quita una hormona de la que dependa hoy.' },
        { texto: 'A quien toma prednisona a diario desde hace ocho meses', correcta: true, retro: 'Eso es. Su eje puede estar dormido. Si la deja de golpe, tal vez no tenga cortisol propio.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Practica con un caso real de suprarrenales',
      texto: 'Resuelve un caso clínico de insuficiencia suprarrenal paso a paso y mira qué pistas se pasan por alto.',
      boton: 'Abrir el caso clínico', ruta: '/casos-clinicos/insuficiencia-suprarrenal',
    },
    {
      titulo: 'Mide tu punto de partida',
      texto: 'Un examen corto de farmacología general para saber con qué bases empiezas el curso.',
      boton: 'Presentar el examen', ruta: '/examenes/examen-de-farmacologia-general',
    },
  ],
  ejemploResuelto: {
    titulo: 'Una fórmula hormonal en cinco preguntas',
    enunciado: 'Llega Humberto, de 58 años, con prednisona de 20 mg al día. La toma desde hace cinco meses por una enfermedad de los pulmones. Dice que se le hinchó la cara, que está harto y que hoy se lleva solo el jarabe para la tos.',
    pasos: [
      { titulo: '¿Qué verbo es?', accion: 'Imitar. A Humberto no le faltaba cortisol.', porque: 'Se usa la hormona como fármaco, en una dosis mayor que la que fabrica el cuerpo.' },
      { titulo: '¿Qué hace el freno?', accion: 'Cinco meses de corticoide han callado, muy probablemente, la orden de la hipófisis.', porque: 'La guía de 2024 describe esa supresión como inevitable con el uso crónico.' },
      { titulo: '¿Qué pasa si se suspende hoy?', accion: 'Puede quedarse sin el corticoide de afuera y sin el propio.', porque: 'La recuperación de la glándula varía mucho de una persona a otra.' },
      { titulo: '¿Quién decide?', accion: 'El médico que trata su pulmón. Hay que saber si la enfermedad está controlada antes de bajar.', porque: 'El retiro se intenta cuando la enfermedad de base lo permite, y por pasos.' },
      { titulo: '¿Qué haces tú?', accion: 'Reconoces la molestia, le pides que no la suspenda hoy y ayudas a adelantar la cita con el dato exacto: dosis y meses.', porque: 'Un «no la deje» sin una salida concreta termina en que la deja.' },
    ],
    conclusion: 'No hizo falta saber de memoria ninguna tabla. Hizo falta reconocer el verbo, recordar el freno y conseguir una cita.',
  },
  practica: {
    titulo: 'La caja de la tía', objetivo: [1, 5],
    enunciado: 'Karen llega con la caja de medicamentos de su tía: insulina glargina, metimazol, dapagliflozina y alendronato. Quiere saber «cuáles son hormonas».',
    preguntas: [
      '¿Cuál repone una hormona y cuál frena una?',
      '¿Cuál baja la glucosa sin tocar ninguna hormona?',
      '¿En qué unidad del curso estudiarás cada uno?',
    ],
    pistas: [
      'Busca primero cuál es, ella misma, una hormona.',
      'Uno de ellos hace que la glucosa salga por la orina.',
      'Vuelve al mapa del curso.',
    ],
    solucion: [
      'La glargina repone: es una insulina modificada. El metimazol frena: bloquea la fabricación de hormona tiroidea.',
      'La dapagliflozina. Aumenta la salida de glucosa por la orina. El alendronato tampoco es una hormona: actúa en el hueso.',
      'Glargina en la unidad 1, dapagliflozina en la 2, metimazol en la 3 y alendronato en la 4.',
      'Y una respuesta útil para Karen: solo una de las cuatro es hormona, pero las cuatro están ahí por un problema endocrino.',
    ],
  },
  caso: {
    titulo: 'La TSH que salió «perfecta»', objetivo: [2, 3, 4],
    contexto: 'Doris, de 47 años, tuvo una cirugía de hipófisis hace dos años. Toma hidrocortisona y levotiroxina. Un médico de urgencias vio su TSH en 1,1 mUI/L y le dijo que la levotiroxina «ya no la necesita». Ella viene a preguntar si la puede devolver.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que la TSH está en rango y puede dejar la levotiroxina hasta el próximo control', correcta: false, retro: 'En una persona sin hipófisis sana, esa TSH no dice si le falta hormona. Dejarla la pondría de nuevo en hipotiroidismo.' },
      { texto: 'Que siga con las dos y hable con su endocrinólogo, porque en ella la TSH no sirve de guía', correcta: true, retro: 'Correcto. La orden de la hipófisis está dañada. El control se hace con la T4 libre, y lo interpreta quien la trata.' },
      { texto: 'Que deje primero la hidrocortisona, porque esa es la que más efectos adversos produce', correcta: false, retro: 'La hidrocortisona es la que no puede faltarle. Sin ella puede tener una crisis.' },
    ],
  },
  errores: [
    { error: 'Pensar que toda hormona se receta porque falta.', correccion: 'Muchas veces se imita o se frena una hormona. Saber cuál de los verbos es cambia lo que se vigila.' },
    { error: 'Creer que una TSH normal descarta un problema tiroideo.', correccion: 'Vale cuando la hipófisis está sana. Si la T4 libre está baja y la TSH no sube, hay que mirar arriba.' },
    { error: 'Pedir que todo corticoide se retire poco a poco.', correccion: 'En ciclos de menos de tres o cuatro semanas la guía no lo exige. En los largos sí, y lo define el médico.' },
    { error: 'Tranquilizar a alguien diciendo que un corticoide «es natural».', correccion: 'Que se parezca a una hormona no lo hace inocente. A dosis altas y por meses calla el eje y trae otros daños.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué verbo le pondrías a un inhibidor de DPP-4?', respuesta: 'Frenar. Detiene a la enzima que destruye el GLP-1, y así la hormona propia dura más.' },
    { objetivo: 2, pregunta: '¿Por qué la insulina no necesita entrar a la célula para actuar?', respuesta: 'Porque su receptor cruza la membrana. La insulina lo toca por fuera y la señal arranca por dentro.' },
    { objetivo: 2, pregunta: '¿Qué hace el receptor de glucocorticoides cuando se une a su hormona?', respuesta: 'Se muda al núcleo y pone a trabajar genes.' },
    { objetivo: 3, pregunta: '¿Por qué Lorenza necesitaba dos hormonas si sus dos glándulas estaban sanas?', respuesta: 'Porque la hipófisis dejó de enviarles la orden. Sin TSH ni ACTH, la tiroides y las suprarrenales no trabajan.' },
    { objetivo: 4, pregunta: 'Nombra dos hormonas que no se suspenden por cuenta propia.', respuesta: 'La insulina en la diabetes tipo 1 y el corticoide de quien no fabrica cortisol. También el corticoide que lleva más de tres o cuatro semanas.' },
    { objetivo: 5, pregunta: '¿En cuál unidad vas a aprender a leer una TSH?', respuesta: 'En la tercera, la de tiroides y glucocorticoides.' },
  ],
  resumen: [
    'Un fármaco hormonal repone, imita, suelta o frena, y cada verbo se vigila distinto.',
    'La insulina actúa desde la membrana; los glucocorticoides, desde el núcleo.',
    'Si falta la orden de la hipófisis, una glándula sana deja de producir.',
    'Un corticoide por más de tres o cuatro semanas no se suspende de golpe ni por cuenta propia.',
    'El curso recorre cinco unidades, de la insulina a las hormonas sexuales.',
  ],
  referencias: [T1D26, KAHALY, GR24, T2D26, KATP, ATD, THIEL, WILLIAMSON, ZAMWAR, WANG, COLDM, INERCIA, LEVOCOL, OSTEOCOL],
  keywords: ['farmacología endocrina', 'medicamentos hormonales', 'eje hipotálamo hipófisis', 'retroalimentación negativa', 'receptor nuclear', 'hipopituitarismo', 'químico farmacéutico', 'suspensión de corticoides'],
};
