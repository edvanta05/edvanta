/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Craciun 2026 (condiciones de cada
 *     terapia adicional), Duggan 2026 (rango y momento de la muestra), Kubica 2026
 *     (vericiguat), DECISION 2026 y su análisis de retiro, Andrews 2023 (toxicidad),
 *     Sciatti 2026 (comparación de digitálicos) y el caso clínico de Alanís 2024.
 *   Solo el resumen: SHIFT 2010, VICTORIA 2020, VICTOR 2025, Zannad 2025, DIGIT-HF
 *     2025, Damman 2026, Rathore 2003, Beltrani 2026 y Boettger 2026.
 *
 * NO se pudieron abrir la guía ESC de 2026 ni las fichas técnicas. No se da la dosis
 * de inicio de ivabradina porque ninguna fuente abierta la trae; solo el máximo de
 * SHIFT. No se comprobó si la digitoxina o el vericiguat se consiguen en Colombia.
 *
 * Diferencias entre fuentes:
 *   VICTOR no alcanzó su objetivo principal (0,93; 0,83-1,04). La menor muerte
 *     cardiovascular (0,83) es nominal. El análisis conjunto con VICTORIA sí es
 *     significativo (0,91; 0,85-0,98).
 *   DIGIT-HF fue positivo con digitoxina; DECISION, neutro con digoxina.
 *   Rango de digoxina: Rathore sugiere 0,5-0,8; Duggan, Beltrani y DECISION, 0,5-0,9.
 *   Rathore analizó hombres y no fue un reparto al azar por concentración.
 *
 * Cálculos propios. SHIFT: 29 − 24 = 5 puntos. VICTORIA: 38,5 − 35,5 = 3,0 puntos;
 * 100 ÷ 3,0 = 33,3, hacia arriba 34. Damman: 33 − 26 = 7 puntos en el primer
 * empeoramiento.
 */
import { ALANIS, ANDREWS, BELTRANI, BOETTGER, CRACIUN, DAMMAN, DECISION, DIGITHF, DUGGAN, KUBICA, RATHORE, RETIRO, SCIATTI, SHIFT, VICTOR, VICTORIA, ZANNAD } from './fuentes.mjs';

export default {
  titulo: 'Terapia médica adicional en FEVI reducida: ivabradina, vericiguat y digoxina/digitoxina',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Quien cocina lo sabe desde la primera olla dañada: la sal se echa de a poquitos, porque la que falta se agrega y la que sobra no se puede sacar. Hoy vas a conocer un medicamento que se comporta exactamente así. Y a una cocinera que lo entendió antes que nadie.' },
  objetivo: 'El objetivo de esta clase es que puedas decir a quién le sirve cada una de estas tres terapias adicionales, qué se puede esperar de ellas y cómo se vigila la digoxina para que no haga daño.',
  gancho: {
    titulo: 'Tres nombres en una servilleta',
    texto: 'Melba tiene setenta años y prepara viudo de pescado frente al río, en Honda. Tiene una fracción de eyección de 30 % y una fibrilación auricular que ya nadie intenta quitarle. Toma sus cuatro familias y ninguna se puede subir más: la presión se le queda en 98. En ocho meses la hospitalizaron dos veces. Un cliente, médico jubilado, le escribió tres nombres en una servilleta: ivabradina, vericiguat, digoxina. «Pregunte por alguna de estas, y vuelva a hacerme el pescado». Melba te la entrega, con una mancha de achiote en la esquina. «¿Cuál es la buena?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicamentos.webp', ancho: 1920, alto: 815,
      alt: 'Un farmacéutico lee con atención la etiqueta de una caja frente a un estante de medicamentos.',
      pie: 'Con estos medicamentos la pregunta no es cuál es el mejor. Es cuál le corresponde a la persona que tienes al frente.',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/arritmia-bidireccional-por-digoxina.webp', ancho: 600, alto: 287,
      credito: { fuente: 'Alanís-Naranjo JM, Aragón-Ontiveros KD, Rivera-Hermosillo JC, et al. Arch Peru Cardiol Cir Cardiovasc. 2024;5(2):e362, figura 3', url: 'https://doi.org/10.47487/apcyccv.v5i2.362', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Electrocardiograma con latidos rápidos y anchos. En varias líneas, un latido apunta en una dirección y el que sigue en la contraria.',
      pie: 'Mira cómo un latido apunta a un lado y el otro al contrario. Es una arritmia típica de la intoxicación por digitálicos. Es de una mujer de 62 años, recién operada del corazón, que recibió digoxina por la vena y mucho diurético. Su nivel fue de 3,2, más de tres veces el límite que se busca. Los autores aclaran que tras una cirugía puede haber más de una causa.',
    },
    {
      tipo: 'revista', despuesDe: 6,
      src: '/img/clases/fibrilacion-auricular-despues-de-la-toxicidad.webp', ancho: 600, alto: 277,
      credito: { fuente: 'Alanís-Naranjo JM, Aragón-Ontiveros KD, Rivera-Hermosillo JC, et al. Arch Peru Cardiol Cir Cardiovasc. 2024;5(2):e362, figura 4', url: 'https://doi.org/10.47487/apcyccv.v5i2.362', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Electrocardiograma con latidos delgados, separados por distancias desiguales y a un ritmo tranquilo.',
      pie: 'La misma mujer, al salir del hospital. Le suspendieron la digoxina y le dieron potasio y magnesio. Queda su fibrilación auricular de siempre: latidos delgados y desordenados, pero sin prisa. No todas las intoxicaciones se resuelven así; las graves necesitan el antídoto.',
    },
  ],
  activacion: [
    { pregunta: 'Melba tiene fibrilación auricular. ¿Cuál nombre de la servilleta se puede tachar de una vez?', respuesta: 'La ivabradina. Actúa sobre el marcapasos natural del corazón, y en la fibrilación auricular ese marcapasos no es el que manda.' },
    { pregunta: '¿Qué crees que hacen estas terapias mejor: alargar la vida o evitar hospitalizaciones?', respuesta: 'Evitar hospitalizaciones. Es un beneficio real, y hay que contarlo con ese nombre.' },
  ],
  objetivos: [
    'Relacionar cada terapia adicional con la condición que debe cumplir la persona.',
    'Contar con honestidad qué mostraron los estudios de vericiguat y de los digitálicos.',
    'Interpretar un nivel de digoxina según la hora de la muestra y el rango que se busca.',
    'Reconocer una intoxicación por digoxina y lo que la provoca, y remitir a tiempo.',
  ],
  conceptos: [
    { icono: 'Timer', termino: 'Ritmo sinusal', definicion: 'El ritmo que marca el nódulo sinusal, el marcapasos natural. En la fibrilación auricular ya no manda él.' },
    { icono: 'Scale', termino: 'Estrecho margen terapéutico', definicion: 'La dosis que ayuda y la que daña están muy cerca. La digoxina y la digitoxina son así, y por eso se miden en la sangre [1].' },
    { icono: 'TestTube', termino: 'Valle', definicion: 'El nivel más bajo del día, justo antes de la próxima dosis. Es el que se compara con el rango que se busca [2].' },
    { icono: 'Activity', termino: 'Digitálicos', definicion: 'Familia de la digoxina y la digitoxina. Dan algo de fuerza al latido y frenan el paso de los impulsos hacia los ventrículos [2].' },
  ],
  mapa: {
    centro: 'Tres puertas con llave',
    ramas: [
      { titulo: 'Ivabradina', icono: 'Timer', nodos: ['Ritmo sinusal', 'Pulso de 70 o más con betabloqueador', 'Fracción de 35 % o menos'] },
      { titulo: 'Vericiguat', icono: 'ShieldCheck', nodos: ['Empeoró hace poco', 'Fracción menor de 45 %', 'Presión que lo permita'] },
      { titulo: 'Digitálicos', icono: 'Scale', nodos: ['Cualquier ritmo', 'Fracción de 40 % o menos', 'Riñón, potasio y nivel vigilados'] },
      { titulo: 'Antes de cualquiera', icono: 'ClipboardCheck', nodos: ['Las cuatro familias', 'En la dosis que se tolera'] },
    ],
  },
  secciones: [
    {
      titulo: 'La primera tachadura',
      parrafos: [
        'Empiezas por lo que ella ya hizo bien. Tiene las cuatro familias y llegó hasta donde su presión la dejó. **Sin eso, ningún nombre de la servilleta tendría sentido** [1]. Con eso, sí vale la pena leerla.',
        'El primer nombre es ivabradina. El corazón tiene un metrónomo propio, un grupito de células que marca el compás. La ivabradina baja la velocidad de ese metrónomo y no toca nada más. Suena perfecta para alguien con el pulso acelerado.',
        'El problema es que en Melba ese metrónomo ya no manda. En la fibrilación auricular los impulsos salen de todas partes, en desorden. Frenar un metrónomo que nadie está oyendo no cambia la música. **La ivabradina es para el ritmo sinusal, y no sirve para controlar la fibrilación auricular** [1]. Tomas un lápiz y la tachas.',
        '¿A quién le habría servido? A alguien con ritmo normal, fracción de treinta y cinco o menos y un pulso de setenta o más, aunque ya tome todo el betabloqueador que tolera. En el ensayo que la probó, veinticuatro de cada cien empeoraron o murieron por el corazón, frente a veintinueve con placebo [3]. La mayor parte de la ganancia fueron hospitalizaciones. A cambio, algunas personas ven destellos de luz por momentos. Si no se lo avisas, creen que se están quedando ciegas.',
      ],
    },
    {
      titulo: 'El segundo nombre',
      parrafos: [
        '«Este suena caro», dice Melba, y pone el dedo sobre vericiguat. Es el más nuevo de los tres. Relaja los vasos por un camino que ninguna de sus cuatro familias toca.',
        'Se estudió primero en gente que acababa de empeorar, con más de cinco mil personas. De cada cien, unas treinta y cinco murieron por el corazón o fueron hospitalizadas, frente a treinta y ocho con placebo [4]. Es una diferencia pequeña, y es real. Después lo probaron en personas estables. **Ahí la diferencia no alcanzó a ser clara** [5].',
        'Hay un detalle que se cita mucho. En ese segundo ensayo murieron menos personas por causa del corazón. Pero cuando la pregunta principal de un estudio da negativa, lo demás se toma como una pista, no como una prueba. Al juntar los dos ensayos, el beneficio sí aparece [6]. La lectura prudente: sirve, poco, y más a quien empeoró hace poco.',
        'Melba empeoró hace poco. ¿Entonces? Miras la presión: noventa y ocho. Los expertos recomiendan no empezarlo con mareo por presión baja o con la sistólica por debajo de noventa, y vigilar la hemoglobina, porque puede causar anemia [7]. Está al filo. Le pones un signo de interrogación, no una tachadura. Que lo decida su cardiólogo.',
      ],
    },
    {
      titulo: 'La planta vieja',
      parrafos: [
        'Queda el último. La digoxina viene de una planta con flores de campana y es el medicamento más viejo de la cardiología. Durante años quedó arrinconada: medio olvidada, medio temida. En 2025 y 2026 volvió a las revistas.',
        'Primero volvió su prima, la digitoxina. En un ensayo con mil doscientas personas ya bien tratadas, murieron o fueron hospitalizadas unas treinta y nueve de cada cien, frente a cuarenta y cuatro con placebo [8]. Meses después salió otro con digoxina, en dosis bajas. Hubo menos eventos, pero **la diferencia pudo ser azar** [9].',
        'Un ensayo dice sí y el otro dice quizás. ¿Qué se hace? Se juntan todos los grandes, los de antes y los de ahora. Son nueve mil personas. El primer empeoramiento pasó de treinta y tres a veintiséis de cada cien. Las muertes no cambiaron: treinta y dos y treinta y tres [10]. Por eso la guía europea de 2026 les subió la calificación a los dos, con fracción de cuarenta o menos y síntomas a pesar del tratamiento [1]. Antes de proponer la digitoxina, averigua si se consigue: en Alemania, la única marca oral está desabastecida desde julio [11].',
        'Se lo dices tal cual. «No le va a alargar la vida. Puede evitarle volver al hospital, y le ayuda a que el pulso no se dispare». Ella piensa en las dos hospitalizaciones. «Con eso me alcanza», contesta. A diferencia de la ivabradina, la digoxina sí trabaja en la fibrilación auricular [12]. Su cardiólogo estuvo de acuerdo.',
      ],
    },
    {
      titulo: 'Echar sal de a poquitos',
      parrafos: [
        'Melba esperaba una dosis grande. Le llegó una pequeña, y le pareció tacañería. Le hablas de sal. En esta enfermedad se busca un nivel en la sangre **entre medio nanogramo y nueve décimas por mililitro** [2]. Es más bajo que el que traen muchos informes de laboratorio, que todavía ponen hasta dos.',
        '¿De dónde salió ese número? De mirar el ensayo clásico otra vez. Entre los hombres que quedaron con niveles bajos murió el treinta por ciento. Entre los que pasaron de uno con dos, casi la mitad [13]. Nadie los repartió al azar por nivel, así que no es una prueba perfecta. Pero todos los que vinieron después apuntaron más bajo, y no les fue peor.',
        'En el ensayo nuevo, tres de cada cuatro empezaron con una décima de miligramo al día. A las cuatro semanas, dos tercios ya estaban en el rango [9]. Los demás se ajustaron. Nadie acierta siempre a la primera, y para eso se mide.',
        'La hora de la muestra importa tanto como el número. La digoxina tarda en repartirse por el cuerpo. **Se toma la sangre justo antes de la próxima pastilla, o al menos ocho horas después de la última**, una o dos semanas después de empezar o de cambiar la dosis [2]. Una muestra a las dos horas sale alta en cualquiera, y asusta sin razón.',
      ],
    },
    {
      titulo: 'El pescado devuelto',
      parrafos: [
        'Tres meses después, un cliente le devuelve el plato a Melba. Está salado. Ella lo prueba y no le sabe a nada. En realidad lleva cuatro días sin que nada le sepa. No tiene hambre. Le dan náuseas con el olor del caldo. Y anoche vio las luces del puente con un anillo amarillo alrededor.',
        'Su hijo viene por algo para el estómago. Tú tienes dos caminos. Vendérselo, o preguntar qué ha cambiado. Preguntas. Una infección en los bronquios. Le mandaron claritromicina hace seis días. Y desde el tercero tiene diarrea.',
        'Ahí está todo. La digoxina sale por el riñón, y un riñón deshidratado saca menos. La diarrea y la furosemida bajan el potasio, y con poco potasio el corazón se vuelve más sensible a la digoxina. La claritromicina, además, le sube el nivel [14,15]. **Nadie cambió la dosis. Cambió todo lo demás.**',
        'Inapetencia, náuseas, confusión, visión borrosa o con halos: son las señales [15]. Un nivel ayuda, pero no manda. Puede haber intoxicación con un número que parece normal. Le dices al hijo que no le dé la pastilla de hoy y que la lleve ya a urgencias, con las dos cajas en la mano. No mañana. Lo que mata aquí no es el estómago. Es una arritmia.',
      ],
    },
    {
      titulo: 'De vuelta al fogón',
      parrafos: [
        'Tenía la creatinina en uno con nueve, cuando la suya era uno con dos. El potasio, en tres con uno. El nivel de digoxina, en dos con cuatro, bien tomado. El electrocardiograma mostró pausas, sin arritmias graves. Le suspendieron la digoxina, le repusieron líquido y potasio, y la vigilaron tres días. Para los casos graves existe un antídoto de anticuerpos. Ella no lo necesitó. En un caso publicado en México no lo había, y salieron adelante suspendiendo la digoxina y reponiendo potasio y magnesio [16].',
        'Volvió con una duda razonable. «¿La boto a la basura?». No. Al terminar uno de los ensayos, a quienes venían tomando digoxina se la suspendieron sin que supieran. En seis semanas tuvieron catorce descompensaciones o urgencias, frente a dos entre quienes dejaron el placebo [17]. Son pocos casos, pero avisan. **La digoxina no se suspende por costumbre ni se deja por aburrimiento.** Se suspende por una intoxicación, y después el cardiólogo decide si vuelve.',
        'Volvió, con la mitad de la dosis y una hoja pegada junto al fogón. «Si vomito, si tengo diarrea o si me mandan un antibiótico, llamo antes de tomármela». La letra es suya. La frase también.',
        'En diciembre te manda un viudo de pescado envuelto en hojas de plátano. Viene con la servilleta vieja, doblada en cuatro. Los tres nombres siguen ahí: uno tachado, uno con interrogación y uno encerrado en un círculo. Debajo, ella escribió: «Este. Pero de a poquitos».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Cada una con su condición',
      alt: 'La ivabradina exige ritmo sinusal, el vericiguat un empeoramiento reciente y los digitálicos sirven en cualquier ritmo; ninguna reduce de forma demostrada la muerte total.',
      columnas: ['Terapia', 'Condición', 'Qué mostró', 'Qué se vigila'],
      filas: [
        ['Ivabradina', 'Ritmo sinusal, pulso de 70 o más con betabloqueador, fracción de 35 % o menos', 'Menos hospitalizaciones; sin efecto probado en muerte total', 'Pulso lento, destellos de luz. No usar en embarazo'],
        ['Vericiguat', 'Empeoramiento reciente, fracción menor de 45 %', 'Menos hospitalizaciones y muertes cardiovasculares, con diferencia pequeña', 'Presión y hemoglobina. Se toma con comida. No usar en embarazo'],
        ['Digoxina', 'Fracción de 40 % o menos con síntomas, en cualquier ritmo', 'Menos empeoramientos; la muerte no cambia', 'Riñón, potasio, interacciones y nivel de 0,5 a 0,9 ng/mL'],
        ['Digitoxina', 'Las mismas de la digoxina', 'Menos muerte u hospitalización, sumadas', 'Nivel de 8 a 18 ng/mL. Se elimina sobre todo por el hígado'],
      ],
      nota: 'Las dos últimas no se intercambian miligramo por miligramo, y sus rangos no se comparan. La única digitoxina oral de Alemania está desabastecida desde julio de 2026; confirma qué se consigue en tu ciudad.',
      fuente: 'referencias 1, 3, 6, 7, 8, 10, 11, 12 y 14.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Más digoxina en la sangre, más muertes',
      alt: 'La mortalidad fue de 30 % con los niveles más bajos, 39 % con los intermedios y 48 % con los más altos.',
      eje: 'Hombres que murieron en unos tres años, de cada 100',
      barras: [
        { etiqueta: '0,5 a 0,8 ng/mL', valor: 29.9, rotulo: '29,9', tono: 'bien' },
        { etiqueta: '0,9 a 1,1 ng/mL', valor: 38.8, rotulo: '38,8', tono: 'alerta' },
        { etiqueta: '1,2 ng/mL o más', valor: 48.0, rotulo: '48,0', tono: 'alto' },
      ],
      nota: 'Es un análisis posterior de un ensayo de los años noventa y solo incluye hombres. Quien tenía el nivel alto también podía tener el riñón más enfermo, así que no todo se le puede cargar al medicamento.',
      fuente: 'referencia 13.',
    },
    {
      tipo: 'esquema', despuesDe: 5,
      titulo: 'Cómo se intoxicó Melba sin cambiar la dosis',
      alt: 'El antibiótico y el riñón seco suben la digoxina; la diarrea y el diurético bajan el potasio; juntos vuelven peligrosa la misma dosis.',
      origen: 'La misma pastilla de siempre',
      nodos: [
        { dibujo: 'comprimido', titulo: 'Claritromicina', efecto: 'Sube el nivel', texto: 'Seis días de antibiótico.', tono: 'alerta' },
        { dibujo: 'rinon', titulo: 'Riñón seco', efecto: 'Sale menos digoxina', texto: 'La creatinina pasó de 1,2 a 1,9.', tono: 'alerta' },
        { dibujo: 'intestino', titulo: 'Diarrea y diurético', efecto: 'Baja el potasio', texto: 'Llegó a 3,1.', tono: 'alerta' },
        { dibujo: 'corazon', titulo: 'Corazón sensible', efecto: 'Riesgo de arritmia', texto: 'Con poco potasio, la misma digoxina pesa más.', tono: 'alto' },
      ],
      resultado: 'Náuseas, halos y pausas en el corazón, con la dosis de siempre',
      fuente: 'referencias 14 y 15; caso inventado.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Pregunta la hora antes de leer el nivel',
      texto: 'Una digoxina alta puede ser solo una muestra mal tomada. Se mide antes de la próxima dosis o al menos ocho horas después. Pero si hay síntomas, no se espera la hora: se va a urgencias.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un hombre de 54 años tiene ritmo sinusal, fracción de 28 %, pulso de 82 y la dosis más alta de betabloqueador que tolera. No lo han hospitalizado este año. ¿Qué terapia adicional encaja mejor?',
      opciones: [
        { texto: 'Ivabradina, porque cumple con el ritmo, el pulso y la fracción.', correcta: true, retro: 'Correcto. Es el perfil para el que se pensó [1]. En el ensayo, además, todos habían tenido una hospitalización en el último año, y ese dato se le cuenta a su médico.' },
        { texto: 'Vericiguat, porque es la más nueva y sirve igual en gente estable.', correcta: false, retro: 'En personas estables la diferencia con placebo no alcanzó a ser clara [5]. Lo nuevo no es la condición: el empeoramiento reciente sí.' },
        { texto: 'Ninguna, porque el pulso de 82 se considera normal en un adulto.', correcta: false, retro: 'Es normal en alguien sano. En insuficiencia cardíaca con ritmo sinusal, un pulso de 70 o más a pesar del betabloqueador señala más riesgo.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'El informe dice: digoxina 1,8 ng/mL. La persona se siente bien. Tomó la pastilla a las siete y la muestra fue a las nueve de la mañana. ¿Qué concluyes?',
      opciones: [
        { texto: 'Que está intoxicada y que hay que suspenderla ya mismo.', correcta: false, retro: 'Pasaron dos horas. La digoxina todavía no se ha repartido por el cuerpo y el número sale alto en cualquiera. No tiene síntomas.' },
        { texto: 'Que está bien, porque el laboratorio acepta valores de hasta 2,0.', correcta: false, retro: 'Ese límite es viejo para esta enfermedad: hoy se busca entre 0,5 y 0,9. Y la muestra, de todas formas, no sirve para decidir.' },
        { texto: 'Que la muestra no se puede interpretar y conviene repetirla antes de la dosis.', correcta: true, retro: 'Eso es. Se repite en valle, y mientras tanto revisas riñón, potasio y otros medicamentos.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Busca la interacción', texto: 'Abre la claritromicina y revisa con qué otros medicamentos del corazón choca. La digoxina no es la única.', boton: 'Ver claritromicina', ruta: '/vademecum/claritromicina' },
    { titulo: 'Pon a prueba lo que sabes', texto: 'El examen avanzado de farmacología cardiovascular te pide elegir la terapia por la condición, como con la servilleta.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: 'Un nivel de 1,3',
    enunciado: 'Una mujer de 79 años, 48 kilos, fracción de 35 %, toma digoxina hace tres semanas. El nivel es de 1,3 ng/mL. La última pastilla fue a las 8 de la noche y la muestra, a las 7 de la mañana. Creatinina de 1,6; hace un mes era de 1,1. Potasio de 3,4. Come menos «porque la comida me cae pesada». Hace diez días le duplicaron la furosemida.',
    pasos: [
      { titulo: 'Valida la muestra', accion: 'De 8 de la noche a 7 de la mañana van 11 horas.', porque: 'Son más de ocho, así que el número vale [2]. No se puede culpar a la hora.' },
      { titulo: 'Compáralo con el rango correcto', accion: '1,3 está por encima de 0,9.', porque: 'El informe puede marcarlo como normal, porque usa un límite antiguo. En insuficiencia cardíaca no lo es.' },
      { titulo: 'Busca qué cambió', accion: 'Más furosemida, creatinina más alta y potasio bajo.', porque: 'El riñón saca menos digoxina y el potasio bajo aumenta su efecto [15]. Las tres cosas vienen del mismo cambio.' },
      { titulo: 'Escucha el síntoma', accion: 'Está perdiendo el apetito.', porque: 'Es una de las primeras señales de intoxicación, y a esta edad suele atribuirse a «cosas de viejitos» [15].' },
      { titulo: 'Actúa hoy', accion: 'Llamas al médico antes de la dosis de esta noche, con los cuatro datos. Preguntas si se suspende y si se hace un electrocardiograma.', porque: 'No es un ajuste para la próxima cita. Con vómito, confusión, desmayo o halos, iría directo a urgencias.' },
    ],
    conclusion: 'El nivel es válido, alto y tiene causa. Con un síntoma encima, la llamada es hoy y antes de la siguiente pastilla.',
  },
  practica: {
    titulo: 'Tres servilletas más',
    objetivo: [1, 2],
    enunciado: 'Las tres personas toman sus cuatro familias en la dosis que toleran. Una: hombre de 66 años, fracción de 38 %, salió hace tres semanas de una hospitalización, presión de 118 y ritmo sinusal con pulso de 62. Dos: mujer de 58 años, fracción de 30 %, ritmo sinusal, pulso de 80. Tres: hombre de 77 años, fracción de 33 %, fibrilación auricular con pulso de 108, filtración de 28.',
    preguntas: ['¿Qué nombre de la servilleta se discutiría en cada caso?', '¿Qué le dirías al primero sobre cuánto ayuda?', '¿Qué te preocupa del tercero?'],
    pistas: ['Mira primero el ritmo y luego el pulso.', 'El primero acaba de empeorar.', '¿Por dónde sale la digoxina?'],
    solucion: [
      'En el primero, vericiguat: acaba de empeorar, tiene menos de 45 % y buena presión. En la segunda, ivabradina. En el tercero, un digitálico, porque la ivabradina no funciona en su ritmo.',
      'Que ayuda poco, pero de verdad: tres personas menos de cada cien empeoraron o murieron por el corazón en cerca de un año. Y que no reemplaza nada de lo que ya toma [4].',
      'Su riñón. Con una filtración de 28, la digoxina se acumula. Si se usa, es en dosis baja y con nivel, potasio y creatinina programados.',
      'En los tres escribes la condición que cumplen, no solo el nombre. Es lo que quien formula necesita para decidir rápido.',
    ],
  },
  caso: {
    titulo: 'La vista amarilla',
    objetivo: [3, 4],
    contexto: 'Un hombre de 81 años pide unas gafas nuevas y algo para las náuseas. Desde hace cinco días ve borroso y con un borde amarillento. Toma digoxina, furosemida y espironolactona. Hace una semana empezó diclofenaco para el lumbago. Orina poco. Trae un nivel de digoxina de hace dos meses: 0,8, normal.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le sugieres un optómetra, porque el último nivel de digoxina estaba en rango.', correcta: false, retro: 'Ese nivel es de otro momento. Desde entonces entró un antiinflamatorio, que daña el riñón, y orina poco. Hoy puede ser muy distinto.' },
      { texto: 'Le vendes un antiemético y le pides volver si en dos días no mejora.', correcta: false, retro: 'Taparía la señal. Náuseas y visión alterada con digoxina son intoxicación hasta que se demuestre lo contrario.' },
      { texto: 'Le recomiendas tomar la digoxina cada dos días hasta la próxima consulta.', correcta: false, retro: 'Si está intoxicado, seguir tomándola es peligroso. Y ese ajuste no te corresponde: necesita un electrocardiograma hoy.' },
      { texto: 'Le pides no tomar la dosis de hoy y lo remites a urgencias con sus cajas.', correcta: true, retro: 'Correcto. Halos, náuseas, poca orina y un antiinflamatorio nuevo: el cuadro está completo [15]. Allá medirán nivel, potasio, creatinina y ritmo.' },
    ],
  },
  errores: [
    { error: 'Buscar «la mejor» de las tres terapias.', correccion: 'Cada una tiene su condición. Mira el ritmo, el pulso, la fracción y si empeoró hace poco [1].' },
    { error: 'Usar ivabradina para bajar el pulso en la fibrilación auricular.', correccion: 'No funciona: actúa sobre un marcapasos que en ese ritmo no manda [1].' },
    { error: 'Dar por bueno un nivel de digoxina de 1,6 porque el laboratorio no lo marcó.', correccion: 'En insuficiencia cardíaca se busca entre 0,5 y 0,9 en valle [2]. Muchos informes usan un límite más alto.' },
    { error: 'Descartar una intoxicación porque el nivel es normal.', correccion: 'Puede haberla con un número normal, sobre todo con poco potasio. Mandan los síntomas y el electrocardiograma [15].' },
    { error: 'Suspender la digoxina de años «para simplificar».', correccion: 'Retirarla se asoció con más descompensaciones en pocas semanas [17]. Esa decisión es de quien la formula.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tres condiciones pide la ivabradina?', respuesta: 'Ritmo sinusal, pulso de 70 o más a pesar del betabloqueador que se tolera, y fracción de eyección de 35 % o menos.' },
    { objetivo: 2, pregunta: '¿Cómo resumes lo que se sabe del vericiguat?', respuesta: 'Reduce un poco las hospitalizaciones y las muertes del corazón cuando se juntan los ensayos. Es más claro en quien empeoró hace poco; en personas estables, solo, no fue concluyente.' },
    { objetivo: 2, pregunta: '¿Los digitálicos alargan la vida?', respuesta: 'No se ha demostrado. Reducen el primer empeoramiento, de 33 a 26 de cada cien, y las muertes totales quedan iguales.' },
    { objetivo: 3, pregunta: '¿Cuándo se toma la muestra de digoxina y qué rango se busca?', respuesta: 'Justo antes de la próxima dosis, o al menos ocho horas después de la última. Se busca entre 0,5 y 0,9 ng/mL.' },
    { objetivo: 4, pregunta: 'Nombra tres cosas que pueden intoxicar a alguien sin que cambie la dosis.', respuesta: 'Un riñón que empeora o se deshidrata, el potasio bajo por diurético o diarrea, y un medicamento que sube el nivel, como la claritromicina.' },
  ],
  resumen: [
    'Primero las cuatro familias. Después, la condición decide el nombre [1].',
    'La ivabradina es para el ritmo sinusal con pulso rápido. El vericiguat, para quien empeoró hace poco.',
    'Los digitálicos evitan empeoramientos y no cambian las muertes [10].',
    'La digoxina se echa como la sal: poca, y se mide. Entre 0,5 y 0,9, en valle.',
    'Náuseas, inapetencia o halos en quien toma digoxina son urgencia, no malestar de estómago.',
  ],
  referencias: [CRACIUN, DUGGAN, SHIFT, VICTORIA, VICTOR, ZANNAD, KUBICA, DIGITHF, DECISION, DAMMAN, BOETTGER, BELTRANI, RATHORE, SCIATTI, ANDREWS, ALANIS, RETIRO],
  keywords: ['ivabradina', 'vericiguat', 'digoxina', 'digitoxina', 'nivel de digoxina', 'intoxicación digitálica', 'claritromicina y digoxina', 'DIGIT-HF', 'DECISION', 'VICTOR', 'fibrilación auricular'],
};
