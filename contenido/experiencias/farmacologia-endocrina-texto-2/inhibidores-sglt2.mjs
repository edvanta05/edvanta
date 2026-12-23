/**
 * Aniceto y las personas de la práctica y del caso son ficticias, construidas para estudiar.
 *
 * Texto completo: Yau 2022 (guía práctica), Koh 2023 (mecanismo renal), Meco 2026 (cetoacidosis euglucémica), ADA-KDIGO 2022,
 *   consenso ADA/EASD 2026. Solo resumen: Ferrannini 2016, Merovci 2014, Kidokoro 2019 (ratones), Neuen 2026, Apperloo 2024,
 *   Vaduganathan 2022 (insuficiencia cardíaca), Kraus 2021. Kasichayanula 2013: dato ya comprobado para el Curso de Diabetes.
 *
 * Cálculo propio, comprobado con un script: glucosa filtrada al día = filtración por 1.440 minutos por glucosa en sangre. Con 104 mg/dL:
 *   135 g con filtración de 90, 90 g con 60 y 45 g con 30. Es lo que llega al túbulo, no lo que sale por la orina.
 *
 * Diferencias entre fuentes:
 *   Mecanismo de la caída inicial de la filtración: contracción de la arteriola de entrada (Kidokoro, ratones) o relajación de la de salida
 *   en personas con diabetes tipo 2 (Koh discute las dos). La lectura cuenta el debate.
 *   Filtración para empezar: 20 o más en ADA-KDIGO y en el consenso; el inserto de cada producto puede pedir otro valor.
 */
import { koh, meco, kasichayanula, neuen, icSglt2, adaKdigo, consenso, kidokoro, kraus, yau, merovci, ferrannini, apperloo } from './fuentes.mjs';

export default {
  titulo: 'Inhibidores de SGLT2: beneficio cardiorrenal y seguridad',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. La clase de hoy empieza con un examen de orina que salió pésimo y un hombre que estaba perfectamente bien. Con esa contradicción vas a entender a los inhibidores de SGLT2: medicamentos que trabajan en el riñón, alimentan al cuerpo con otro combustible y protegen órganos que no parecen tener relación con el azúcar.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar qué cambia en el riñón y en el metabolismo cuando se bloquea SGLT2, por qué eso protege, y por qué el mismo mecanismo exige cuidado con el ayuno, los líquidos y ciertos exámenes.',
  gancho: {
    titulo: 'Cuatro cruces en la orina',
    texto: 'Aniceto tiene sesenta y un años y maneja una chiva de turismo en Jardín, Antioquia. Esta mañana fue a los exámenes de aptitud que le piden en la empresa. La tira de orina salió con cuatro cruces de glucosa. El resultado dice, en mayúsculas, «diabetes descontrolada», y lo mandaron a la casa sin las llaves. Llega a la farmacia con el papel doblado en cuatro. «Yo sí me cuido», te dice, y se le quiebra la voz. En la otra mano trae un examen de sangre del mismo día. Glucosa: 104. ¿Cuál de los dos papeles está mintiendo?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/grupo-de-apoyo-en-el-celular.webp', ancho: 998, alto: 998,
      alt: 'Un hombre mira su celular; en la mesa hay un pastillero y un tensiómetro.',
      pie: 'Un resultado solo se entiende si se sabe qué toma la persona. Escribirlo en la orden cambia la lectura.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/sglt2-tenido-en-rinon-humano.webp', ancho: 722, alto: 376,
      credito: { fuente: 'Barkas G, Makridakis M, Gakiopoulou H, et al. Data Brief. 2022;40:107805, figura 3', url: 'https://doi.org/10.1016/j.dib.2022.107805', licencia: 'CC BY 4.0', cambios: 'Recorte: se muestra la parte A. Se convirtió a formato web.' },
      alt: 'Dos cortes de riñón humano con luz fluorescente. En verde se ve la proteína SGLT2 en la pared de los túbulos. En el segundo corte hay menos verde que en el primero.',
      pie: 'Riñón humano al microscopio. El verde es SGLT2, el transportador que bloquean estos medicamentos. Está en los túbulos, no en todo el riñón. Los dos cortes son de personas distintas, una con presión normal y otra con hipertensión. En el estudio se vio menos en la segunda. La imagen muestra dónde está la diana. No muestra el efecto de ningún medicamento.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/tira-de-orina-y-carta-de-colores.webp', ancho: 505, alto: 304,
      credito: { fuente: 'Inagaki K, Tsuriya D, Hashimoto T, et al. JMIR Form Res. 2025;9:e62772, figura 1', url: 'https://doi.org/10.2196/62772', licencia: 'CC BY 4.0', cambios: 'Recorte de la figura. Se convirtió a formato web.' },
      alt: 'Una tira reactiva de orina junto a una carta con filas de colores. Cada cuadro de la tira se compara con una fila.',
      pie: 'Así se lee una tira de orina: cada cuadrito cambia de color y se compara con una carta. Los textos están en inglés y japonés. La fila de glucosa se oscurece si hay glucosa en la orina. Con un inhibidor de SGLT2 eso ocurre porque el medicamento funciona. No dice cómo está la glucosa en la sangre.',
    },
  ],
  activacion: [
    {
      pregunta: '¿Una persona puede tener glucosa en la orina y la sangre normal?',
      respuesta: 'Sí, si el riñón la deja salir. Eso es justo lo que hacen estos medicamentos.',
    },
    {
      pregunta: 'Antes de leer: Aniceto te cuenta que en dos semanas hará tres días de ayuno por una promesa. ¿Te preocupa?',
      respuesta: 'Guarda tu respuesta. Al final de la clase vas a tener una razón metabólica para contestar.',
    },
  ],
  objetivos: [
    'Explicar cómo el bloqueo de SGLT2 produce glucosa en la orina y qué exámenes altera.',
    'Relacionar la filtración con el efecto sobre la glucosa y con la protección.',
    'Describir por qué la filtración baja un poco al comienzo.',
    'Explicar cómo el cambio de combustible puede terminar en cetoacidosis con glucosa casi normal.',
    'Orientar el ayuno, la cirugía, la enfermedad y el uso con diuréticos.',
  ],
  conceptos: [
    { icono: 'Repeat', termino: 'SGLT2', definicion: 'Transportador del primer tramo del túbulo renal. Recupera la glucosa filtrada y la devuelve a la sangre junto con sodio [1].' },
    { icono: 'Droplet', termino: 'Glucosuria', definicion: 'Glucosa en la orina. Con estos medicamentos es la señal de que actúan.' },
    { icono: 'Gauge', termino: 'Retroalimentación tubuloglomerular', definicion: 'El aviso que el túbulo le manda al filtro para que abra o cierre el paso, según la sal que le llega [1].' },
    { icono: 'Flame', termino: 'Cuerpos cetónicos', definicion: 'Combustible que el hígado fabrica con grasa cuando hay poca insulina o poca comida.' },
    { icono: 'AlertTriangle', termino: 'Cetoacidosis euglucémica', definicion: 'Exceso de cetonas que vuelve ácida la sangre, con glucosa normal o poco elevada. Es una urgencia [2].' },
  ],
  mapa: {
    centro: 'Bloquear SGLT2',
    ramas: [
      { titulo: 'En el túbulo', icono: 'Repeat', nodos: ['Sale glucosa', 'Sale sodio', 'Tira de orina positiva'] },
      { titulo: 'En el filtro', icono: 'Gauge', nodos: ['Baja la presión', 'Caída inicial', 'Protección a largo plazo'] },
      { titulo: 'En el metabolismo', icono: 'Flame', nodos: ['Más glucagón', 'Más grasa', 'Más cetonas'] },
      { titulo: 'En la vida real', icono: 'CalendarClock', nodos: ['Ayuno', 'Cirugía', 'Diurético', 'Vómito'] },
    ],
  },
  secciones: [
    {
      titulo: 'Los dos papeles dicen la verdad',
      parrafos: [
        'Vamos al túbulo del riñón. Cada día se filtra una cantidad enorme de glucosa, y casi toda se recupera. De eso se encarga **SGLT2**, al comienzo del túbulo. Más adelante hay un segundo transportador, SGLT1, que recoge lo que se escapa [1].',
        'El medicamento de Aniceto, la dapagliflozina, bloquea el primero. Entonces la glucosa sigue de largo y **sale por la orina**. La sangre baja y la orina se endulza. La tira con cuatro cruces no dice «descontrol». Dice «se tomó la pastilla».',
        'Esa prueba deja de servir para vigilar la diabetes en quien usa esta familia. Se mira la sangre: la glucosa o la hemoglobina glicosilada.',
        '¿Y cómo se comporta la molécula? Entra por la boca, el hígado la desarma con una enzima llamada **UGT1A9**, que no es un citocromo, y por eso tiene pocas interacciones de ese tipo [3]. Se toma una vez al día.',
        'Ahora, una advertencia que te va a servir después. En urgencias importa menos la semivida que la persistencia. La glucosa puede seguir saliendo por la orina **después de la última tableta**, y con ella sigue el cambio del metabolismo [2].',
      ],
    },
    {
      titulo: 'Menos azúcar que botar, la misma protección',
      parrafos: [
        'Hagamos una multiplicación. Con una filtración de 90 y la glucosa de Aniceto, al túbulo le llegan unos **135 gramos** de glucosa al día. Con una filtración de 30, llegan **45**. Si llega menos, hay menos para botar.',
        'Por eso, con el riñón cansado, estos medicamentos casi no bajan la glucosa. Mucha gente saca de ahí una conclusión equivocada: «entonces ya no sirven».',
        'Mira lo que pasó cuando se juntaron diez ensayos y unas setenta mil personas. La enfermedad renal avanzó en unas veinticinco de cada mil por año. Con placebo, en cuarenta. Y el beneficio se mantuvo con una filtración **menor de 30**, y también en quienes casi no perdían albúmina [4].',
        'El corazón cuenta la misma historia. En cinco ensayos de insuficiencia cardíaca, con cerca de veintidós mil personas, hubo casi una cuarta parte menos de muertes cardiovasculares u hospitalizaciones [5].',
        'Las guías aceptan empezarlos con una filtración de 20 o más, y continuarlos aunque después baje [6]. La ficha de la dapagliflozina pide 25 para comenzar, así que conviene mirar la de cada producto. El consenso los recomienda hasta que haga falta reemplazar la función del riñón [7].',
      ],
    },
    {
      titulo: 'Por qué el filtro descansa',
      parrafos: [
        'Si no es por el azúcar, ¿por qué protegen? Una parte de la respuesta está en la **sal**.',
        'SGLT2 recupera glucosa y sodio al tiempo. Cuando lo bloqueas, llega más sodio a un punto del túbulo donde hay unas células sensoras. Ellas entienden que está pasando demasiado líquido y mandan un aviso, con una sustancia llamada **adenosina**. El filtro baja su presión [1].',
        '¿Cómo la baja? En ratones con diabetes se vio con microscopio: se estrechaba el vaso que entra [8]. En personas con diabetes tipo 2, en cambio, parece que se afloja el vaso que sale. El resultado es el mismo, y el detalle sigue en discusión [1].',
        'Por eso, en las primeras semanas, la filtración baja un poco. Es el filtro que deja de trabajar a presión. En un gran ensayo, más de una cuarta parte de las personas tuvo una caída mayor del diez por ciento. Eso no les quitó el beneficio [9].',
        '¿Cuándo sí preocupa? Una guía práctica acepta que la creatinina suba **hasta un treinta por ciento**. Si sube más, se busca otra causa: deshidratación, exceso de diurético, un antiinflamatorio [10].',
      ],
    },
    {
      titulo: 'El cuerpo cambia de combustible',
      parrafos: [
        'Ahora mira qué hace el resto del cuerpo. Está perdiendo glucosa por la orina, y lo nota.',
        'Baja la insulina y sube el **glucagón**. El hígado, que debería estar tranquilo, fabrica más glucosa para compensar [11]. La grasa empieza a soltarse, y con ella el hígado hace **cetonas**. En un estudio, tras cuatro semanas de empagliflozina, las cetonas en ayunas pasaron a más del doble [12].',
        'En una persona que come, eso es apenas un cambio de menú. Incluso se piensa que el corazón y el riñón aprovechan ese combustible, aunque falta demostrarlo.',
        'El problema llega cuando se junta con otra cosa. **Ayuno, cirugía, vómito, infección, alcohol, una dieta casi sin harinas, o la insulina recortada de golpe.** Ahí la producción de cetonas se dispara. La sangre se vuelve ácida. Y como la glucosa se sigue yendo por la orina, el glucómetro marca algo casi normal [2].',
        'Por eso engaña. La persona vomita, respira hondo, tiene dolor de abdomen y mucho cansancio. Se mide: 160. Y todos se tranquilizan. **Con esos síntomas se miden cetonas, no importa la glucosa.** De preferencia en sangre, porque la tira de orina detecta otra cetona y va atrasada [2].',
        'Es rara. En los grandes ensayos le ocurrió a menos de una de cada cien personas [7]. Rara y grave: justo el tipo de cosa que se previene hablando.',
      ],
    },
    {
      titulo: 'Agua, hongos y quirófano',
      parrafos: [
        'La glucosa arrastra agua. Con un diurético como la **furosemida**, el efecto se suma [10]. En una persona mayor, eso puede ser un mareo y una caída. Las guías proponen pensar en bajar el diurético cuando el riesgo de deshidratación es alto [6]. Lo decide quien formula. Tú preguntas por la sed, el mareo y el peso.',
        'La orina dulce también alimenta hongos. La infección genital aparece en unas seis de cada cien personas, frente a una con placebo [6]. Se previene con higiene diaria y se trata. Avísalo antes, porque mucha gente se avergüenza y lo calla. Dolor intenso, hinchazón y fiebre en esa zona son **urgencias**.',
        'Antes de una cirugía, el consenso pide suspenderlo **tres a cuatro días antes**. También se suspende en una enfermedad grave o en un ayuno prolongado. Y se reinicia tan pronto como se pueda [7]. Ese «tan pronto» importa. Hay personas que lo suspenden para una operación y nunca lo retoman, y pierden la protección.',
        'Si la persona usa insulina, no se quita. Se ajusta con el médico, y se conserva al menos una dosis baja [6].',
      ],
    },
    {
      titulo: 'Las llaves de la chiva',
      parrafos: [
        'Vuelve con Aniceto. Le extiendes los dos papeles en el mostrador, uno al lado del otro.',
        '«Este le dice qué hay en la sangre. Este le dice qué está botando el riñón. Los dos dicen que su tratamiento funciona». Se queda mirando el 104. Luego se suena la nariz.',
        'Le ayudas con una nota corta para el médico de la empresa: toma dapagliflozina 10 miligramos al día, ese medicamento produce glucosa en la orina, y para valorar su control sirve la prueba de sangre. Nada más. El certificado de aptitud lo decide el médico, no tú.',
        'Ya se iba cuando suelta lo otro. En dos semanas sube a cumplir una promesa: **tres días a punta de agua y panela**. Ahí le pides que se siente.',
        'Le explicas que esa pastilla y un ayuno largo no se llevan bien. Que podría sentirse muy mal con el azúcar casi normal. El consenso pide suspenderla en un ayuno prolongado [7], y él tiene que hablarlo antes con su médico, para saber cuándo parar, cuándo retomar y si la promesa se puede cumplir de otra forma. Le escribes las señales: vómito, dolor de abdomen, respiración rápida. Con eso, urgencias, y decir el nombre del medicamento.',
        'Tres semanas después oyes una bocina larga en la calle. Es él, al volante. Cambió el ayuno por subir a pie los últimos kilómetros. «Allá me entendieron», grita, «y el médico también».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Glucosa que llega al túbulo en un día',
      alt: 'Gráfico de barras con la glucosa filtrada al día, con la misma glucosa en sangre. Con filtración de noventa llegan ciento treinta y cinco gramos; con sesenta, noventa; con treinta, cuarenta y cinco.',
      eje: 'Gramos al día',
      barras: [
        { etiqueta: 'Filtración de 90', valor: 135, rotulo: '135 g', tono: 'bien' },
        { etiqueta: 'Filtración de 60', valor: 90, rotulo: '90 g', tono: 'normal' },
        { etiqueta: 'Filtración de 30', valor: 45, rotulo: '45 g', tono: 'alerta' },
      ],
      nota: 'Cálculo de esta clase: filtración por 1.440 minutos por una glucosa de 104 mg/dL. Es lo que llega al túbulo, no lo que sale en la orina: SGLT1 recupera una parte. Explica por qué baja el efecto en la glucosa, no la protección.',
      fuente: 'Elaboración propia con la fisiología de la referencia [1].',
    },
    {
      tipo: 'esquema', despuesDe: 4, titulo: 'De bloquear un transportador a proteger y a arriesgar',
      alt: 'Esquema de tres efectos del mismo bloqueo. En el riñón baja la presión del filtro y protege. En el hígado suben las cetonas, que no molestan si la persona come y son peligrosas en ayuno. En la orina sale glucosa, con más hongos y más pérdida de agua.',
      origen: 'SGLT2 bloqueado',
      nodos: [
        { dibujo: 'rinon', titulo: 'Filtro', efecto: 'Baja la presión de adentro', texto: 'Caída inicial y protección después.', tono: 'bien' },
        { dibujo: 'higado', titulo: 'Hígado', efecto: 'Fabrica más cetonas', texto: 'Tolerable si hay comida, peligroso en ayuno.', tono: 'alerta' },
        { icono: 'Droplets', titulo: 'Orina', efecto: 'Salen glucosa, sodio y agua', texto: 'Tira positiva, hongos y sed.', tono: 'normal' },
      ],
      resultado: 'La protección y los riesgos salen del mismo mecanismo. Por eso se enseñan juntos.',
      fuente: 'Elaborado con las referencias [1,2,10,12].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: '¿Sigue, pausa o va a urgencias?',
      alt: 'Diagrama para quien toma un inhibidor de SGLT2. Vómito, dolor de abdomen o respiración rápida: urgencias y medir cetonas aunque la glucosa sea normal. Si no puede comer o beber: pausar y consultar. Cirugía programada: suspender tres a cuatro días antes según el equipo.',
      preguntas: [
        { pregunta: '¿Hay vómito persistente, dolor de abdomen, respiración rápida o mucho decaimiento?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias. Pedir cetonas aunque la glucosa sea casi normal.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pregunta por la comida.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Está enferma y no come ni bebe como siempre, o va a ayunar?', respuestas: [
          { cuando: 'Sí', hacer: 'Se pausa y se consulta. La insulina no se suspende.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Pregunta por procedimientos.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Tiene una cirugía programada?', respuestas: [
          { cuando: 'Sí', hacer: 'Se suspende 3 a 4 días antes, con el equipo, y se acuerda cuándo volver.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Continúa. Repasa higiene y líquidos.', tono: 'bien' },
        ] },
      ],
      fuente: 'Elaborado con las referencias [2,6,7].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Un hallazgo, dos lecturas',
      alt: 'Tabla que enseña a interpretar cuatro hallazgos en quien toma un inhibidor de SGLT2: glucosa en la orina, creatinina algo más alta, glucosa casi normal con malestar y mareo con furosemida.',
      columnas: ['Lo que aparece', 'Lectura equivocada', 'Lectura correcta'],
      filas: [
        ['Orina con mucha glucosa', 'Diabetes descontrolada', 'El medicamento actúa; mirar la sangre'],
        ['Creatinina 20 % más alta al mes', 'Le dañó el riñón', 'Puede ser la caída esperada; revisar líquidos y repetir'],
        ['Glucosa de 160 con vómito', 'No es cetoacidosis', 'Medir cetonas en sangre, urgencias'],
        ['Mareo al pararse, con furosemida', 'Es la edad', 'Puede faltar líquido; revisar el diurético'],
      ],
      fuente: 'Elaborada con las referencias [2,6,10].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'La glucosa normal no descarta',
      texto: 'Vómito, dolor de abdomen o respiración rápida en quien toma esta familia: urgencias y cetonas, marque lo que marque el glucómetro [2].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'La filtración de una persona bajó a 27 y su empagliflozina casi no le baja la glucosa. ¿Qué concluyes?',
      opciones: [
        { texto: 'Que perdió la utilidad y conviene retirarla pronto', correcta: false, retro: 'Es el error más común con esta familia. Que baje menos glucosa no borra la protección.' },
        { texto: 'Que puede seguir protegiendo el riñón y el corazón', correcta: true, retro: 'Correcto. En los datos reunidos, el beneficio se mantuvo por debajo de 30.' },
        { texto: 'Que se debe duplicar para compensar la filtración', correcta: false, retro: 'Más dosis no hace llegar más glucosa al túbulo.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Un mes después de iniciar, la creatinina subió un 15 %. La persona se siente bien y toma buena agua. ¿Qué es lo más razonable?',
      opciones: [
        { texto: 'Suspenderlo hoy mismo y anotarlo como alergia renal', correcta: false, retro: 'No es una alergia, y suspenderlo le quita la protección a largo plazo.' },
        { texto: 'Agregar un antiinflamatorio para bajar la irritación', correcta: false, retro: 'Un antiinflamatorio puede dañar el riñón. Es de lo primero que se busca quitar.' },
        { texto: 'Continuar, avisar el dato y repetir el control', correcta: true, retro: 'Sí. Está dentro de lo esperado. Se vigila, y por encima del 30 % se busca otra causa.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿Por qué puede haber cetoacidosis con una glucosa de 150 en quien toma dapagliflozina?',
      opciones: [
        { texto: 'Porque la glucosa sale por la orina mientras suben las cetonas', correcta: true, retro: 'Eso es. La señal que todos esperan, la glucosa muy alta, no aparece.' },
        { texto: 'Porque el medicamento daña el glucómetro y marca menos', correcta: false, retro: 'El glucómetro mide bien. La glucosa en sangre de verdad está casi normal.' },
        { texto: 'Porque el páncreas libera demasiada insulina en el ayuno', correcta: false, retro: 'Es lo contrario: con poca insulina, la grasa se suelta y el hígado hace cetonas.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: 'Repasa la ficha antes de dispensar',
      texto: 'Busca en la monografía de la empagliflozina qué examen altera, cuándo se pausa y desde qué filtración se inicia.',
      boton: 'Consultar la empagliflozina', ruta: '/vademecum/empagliflozina',
    },
    {
      titulo: 'Reconoce una cetoacidosis',
      texto: 'Resuelve el caso y pregúntate qué habría pasado si la glucosa hubiera salido en 160.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/cetoacidosis-diabetica',
    },
  ],
  ejemploResuelto: {
    titulo: 'La cirugía de la vesícula',
    enunciado: 'A una mujer de 66 años la operan de la vesícula el jueves 20. Toma empagliflozina en la mañana, metformina y furosemida. Usa insulina glargina en la noche. Es viernes 14. Pregunta qué hacer con «la de los hongos», como la llama.',
    pasos: [
      { titulo: 'Cuenta hacia atrás', accion: 'Cuatro días completos antes del jueves 20 son el 16, 17, 18 y 19. La última toma sería el sábado 15.', porque: 'El consenso pide suspender de tres a cuatro días antes [7]. Se confirma con el equipo cuál de los dos usa.' },
      { titulo: 'Protege la insulina', accion: 'Le insistes en que la glargina no se deja. La dosis de la víspera la define el médico.', porque: 'Quitar la insulina con el efecto del medicamento todavía presente empuja a la cetoacidosis [2].' },
      { titulo: 'Revisa los líquidos', accion: 'Preguntas por mareo y sed, y anotas la furosemida.', porque: 'Los dos hacen perder agua. En ayuno se siente más.' },
      { titulo: 'Deja escrito el regreso', accion: 'En la hoja pones: «Preguntar en el control cuándo retomar la empagliflozina».', porque: 'Se reinicia tan pronto como coma y beba normal y el equipo lo autorice. Sin ese recordatorio, se puede quedar sin protección.' },
    ],
    conclusion: 'La fecha de volver vale tanto como la fecha de parar. Escribir solo la primera es dejar el plan a la mitad.',
  },
  practica: {
    titulo: 'Cuatro mensajes del sábado', objetivo: [1, 4, 5],
    enunciado: 'Todos toman un inhibidor de SGLT2. Uno: «Me dio gripa, pero como y tomo líquidos normal». Dos: «Llevo un día vomitando, la glucosa está en 170, voy a esperar al lunes». Tres: «Empecé una dieta sin harinas el jueves, me siento raro y con náuseas». Cuatro: «Tengo rasquiña en los genitales y me da pena contarlo».',
    preguntas: [
      '¿Quién necesita urgencias?',
      '¿Quién puede continuar?',
      '¿Qué le dices al cuarto?',
    ],
    pistas: [
      'La glucosa de 170 no debe tranquilizarte.',
      'Mira qué come y bebe cada persona.',
      'Lo más útil puede ser quitarle la vergüenza.',
    ],
    solucion: [
      'El dos, hoy: vómito de un día, y hay que medir cetonas. El tres también necesita valoración el mismo día. La dieta sin harinas es un disparador, y ya tiene náuseas.',
      'El uno. Come y bebe normal. Le explicas que, si deja de hacerlo, pausa el medicamento y consulta.',
      'Que es un efecto conocido, que tiene tratamiento y que hizo bien en contarlo. Debe valorarlo un profesional. Con dolor intenso, hinchazón o fiebre, va a urgencias.',
    ],
  },
  caso: {
    titulo: 'Tres pastillas y un mareo', objetivo: [5, 3],
    contexto: 'Un hombre de 77 años con insuficiencia cardíaca toma furosemida y sacubitrilo con valsartán. Hace diez días le agregaron dapagliflozina. Ha bajado tres kilos, ya no se hincha y se marea al levantarse. Ayer casi se cae. No tiene ahogo.',
    pregunta: '¿Qué propones?',
    opciones: [
      { texto: 'Que deje la dapagliflozina, porque fue la última en llegar', correcta: false, retro: 'Que sea la última no la hace culpable. Es la que protege su corazón. Hay algo más fácil de ajustar.' },
      { texto: 'Avisar hoy al médico para revisar la dosis del diurético', correcta: true, retro: 'Correcto. Está más seco de lo que necesita. Suele haber espacio para bajar la furosemida, y lo decide su médico.' },
      { texto: 'Que tome más sal y mucha agua hasta que se le quite', correcta: false, retro: 'En insuficiencia cardíaca eso puede devolverle el líquido y el ahogo.' },
    ],
  },
  errores: [
    { error: 'Usar la glucosa en orina para juzgar el control de quien toma esta familia.', correccion: 'Siempre saldrá positiva mientras el medicamento actúe. Se mira la glucosa en sangre o la hemoglobina glicosilada.' },
    { error: 'Descartar una cetoacidosis porque el glucómetro marca menos de 200.', correccion: 'Con síntomas, se miden cetonas en sangre [2].' },
    { error: 'Suspenderlo para una cirugía y no escribir cuándo se retoma.', correccion: 'El consenso pide reiniciarlo tan pronto como sea posible [7]. La fecha de regreso va en el plan.' },
    { error: 'Pensar que con un agonista de GLP-1 ya no aporta.', correccion: 'Al reunir los ensayos, el beneficio fue parecido con y sin un agonista de GLP-1 [13].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Glucosa en orina con cuatro cruces y 104 en sangre. ¿Qué pregunta aclara todo?', respuesta: '«¿Toma dapagliflozina, empagliflozina u otro de esa familia?».' },
    { objetivo: 2, pregunta: '¿Por qué baja menos la glucosa cuando la filtración es de 30?', respuesta: 'Porque llega mucha menos glucosa al túbulo: unos 45 gramos al día, frente a 135 con una filtración de 90.' },
    { objetivo: 3, pregunta: '¿Qué mensaje le manda el túbulo al filtro?', respuesta: 'Que está llegando mucho sodio. Con adenosina de por medio, el filtro baja su presión.' },
    { objetivo: 4, pregunta: 'Nombra cuatro disparadores de cetoacidosis.', respuesta: 'Ayuno, cirugía, vómito o infección, y recortar la insulina. También el alcohol y las dietas casi sin harinas.' },
    { objetivo: 5, pregunta: '¿Cuántos días antes de una cirugía se suspende, y qué falta escribir?', respuesta: 'Tres a cuatro días antes. Falta escribir cuándo se retoma.' },
  ],
  resumen: [
    'Bloquear SGLT2 endulza la orina: la tira positiva significa que el medicamento actúa.',
    'Con filtración baja se pierde efecto sobre la glucosa, no la protección.',
    'El filtro baja su presión. Una caída inicial pequeña es esperable.',
    'El cuerpo usa más grasa y hace más cetonas. El ayuno y la enfermedad las disparan.',
    'Se pausa ante ayuno, enfermedad o cirugía, y se deja escrito cuándo volver.',
  ],
  keywords: ['inhibidores de SGLT2', 'dapagliflozina', 'empagliflozina', 'glucosuria', 'cetoacidosis euglucémica', 'beneficio cardiorrenal', 'retroalimentación tubuloglomerular', 'insuficiencia cardíaca', 'enfermedad renal crónica', 'días de enfermedad'],
  referencias: [koh, meco, kasichayanula, neuen, icSglt2, adaKdigo, consenso, kidokoro, kraus, yau, merovci, ferrannini, apperloo],
};
