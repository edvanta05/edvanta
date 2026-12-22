/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Adamson 2022 (DAPA-HF), Yau 2022,
 *     Tumelty 2024 (recoge STOP-ACEi), Mittal 2024, Travlos 2026, Craciun 2026,
 *     Gori 2026 y los casos de Yang 2020 y Baralić 2025 (imágenes).
 *   Solo el resumen: Mewton 2020 y Damman 2014.
 *
 * NO se pudo abrir la guía ESC de 2026.
 *
 * Coherencia con el sitio: la clase del iSGLT2 (Unidad 2) ya enseña que una
 * subida de creatinina de hasta 30 % se acepta, que se puede empezar desde una
 * filtración de 20 y que la pausa es para vómito o deshidratación. Aquí se
 * mantiene igual. Para suspender el ARNI, Mittal pone el 50 %; entre 30 y 50 %
 * pide ajustar y buscar la causa. Gori acepta caídas de la filtración de hasta
 * 30 %. Un aumento de creatinina de 30 % y una caída de filtración de 30 % no son
 * lo mismo, pero se parecen, y las fuentes usan los dos.
 *
 * Cálculos propios, con la fórmula CKD-EPI 2021 para un hombre de 57 años:
 * creatinina 1,1 → 78; 1,2 → 71; 1,3 → 64; 2,1 → 36. De 1,1 a 1,3: 0,2 ÷ 1,1 =
 * 18 %. De 1,2 a 2,1: 0,9 ÷ 1,2 = 75 %. STOP-ACEi: 13,3 − 12,6 = 0,7.
 */
import { ADAMSON, BARALIC, CRACIUN, DAMMAN, MEWTON, MITTAL, TRAVLOS, TUMELTY, YANG, YAU } from './fuentes.mjs';

export default {
  titulo: 'Función renal y terapia fundamental: la caída esperada de la TFG y cuándo preocuparse',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Hoy subimos a la Sierra Nevada del Cocuy con un guía de montaña y dos exámenes de sangre. En los dos subió la creatinina. Uno no significaba nada malo. El otro era una emergencia.' },
  objetivo: 'El objetivo de esta clase es que sepas distinguir la subida esperada de la creatinina al empezar el tratamiento de la que avisa un daño, y que ayudes a que nadie pierda sus medicamentos por la primera ni los siga tomando durante la segunda.',
  gancho: {
    titulo: 'El guía que se quedó sin aire',
    texto: 'Baudilio lleva gente a la nieve desde los diecinueve años. Hoy tiene cincuenta y siete, y entra a la farmacia de El Cocuy respirando por la boca. Subir la calle de la plaza le costó dos paradas. «Yo venía bien», dice. «Hasta que me quitaron todo». Hace doce días le hicieron un control. La creatinina había pasado de 1,1 a 1,3. En la hoja escribieron: «Suspender. Se le está dañando el riñón». Desde entonces no toma nada para el corazón. Trae los tobillos hinchados y tres kilos de más.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/pacientes-taller.webp', ancho: 1200, alto: 800,
      alt: 'Una profesional muestra una hoja con dibujos a un grupo de personas sentadas alrededor de una mesa.',
      pie: 'Lo que se explica antes del examen evita la mitad de los sustos: «es probable que este número suba un poco».',
    },
    {
      tipo: 'revista', despuesDe: 3,
      src: '/img/clases/arteria-del-rinon-estrecha-que-se-abre.webp', ancho: 739, alto: 823,
      credito: { fuente: 'Baralić M, Gajić S, Kezić A, et al. Life (Basel). 2025;15(1):82, figura 3', url: 'https://doi.org/10.3390/life15010082', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Imágenes con contraste de la arteria del riñón: primero casi cerrada; después de poner una malla, abierta y con buen paso.',
      pie: 'La arteria del riñón derecho de una mujer de sesenta años estaba casi cerrada, y la del izquierdo, tapada. Su creatinina se había multiplicado por nueve. Con una malla la abrieron y a los tres meses era normal [6]. Un aumento grande y rápido obliga a buscar algo así.',
    },
    {
      tipo: 'revista', despuesDe: 4,
      src: '/img/clases/tubulos-del-rinon-danados-por-deshidratacion.webp', ancho: 710, alto: 338,
      credito: { fuente: 'Yang X, Wu H, Li H. BMC Nephrol. 2020;21:159, figura 1', url: 'https://doi.org/10.1186/s12882-020-01804-x', licencia: 'CC BY 4.0', cambios: 'Recorte: panel B.' },
      alt: 'Tejido del riñón al microscopio: varios túbulos tienen la pared aplanada y restos de células en el centro.',
      pie: 'El riñón de un hombre de cuarenta años que corría largas distancias y tomaba poca agua. Las células que tapizan los tubos se aplanaron y se desprendieron [8]. Él no tenía insuficiencia cardíaca. Muestra lo que hace la sequía cuando se repite.',
    },
  ],
  activacion: [
    { pregunta: 'Si la creatinina sube después de empezar un medicamento, ¿el medicamento está dañando el riñón?', respuesta: 'No necesariamente. Los medicamentos que bajan la presión dentro del filtro hacen subir un poco la creatinina sin lesionarlo. Con los meses, varios de ellos lo protegen.' },
    { pregunta: '¿En qué situación sí querrías pausar algunos de esos medicamentos?', respuesta: 'Cuando la persona se está deshidratando, por vómito, diarrea o fiebre sin poder beber. También con presión muy baja con síntomas o con un aumento grande de la creatinina.' },
  ],
  objetivos: [
    'Explicar por qué sube la creatinina al empezar el tratamiento y por qué eso no equivale a daño.',
    'Calcular el porcentaje de aumento e interpretarlo junto al estado de la persona.',
    'Reconocer las causas que exigen actuar: deshidratación, presión baja, congestión, antiinflamatorios u obstrucción.',
    'Explicar qué se pausa en un día de enfermedad y cuándo se reinicia.',
  ],
  conceptos: [
    { icono: 'Filter', termino: 'Filtración', definicion: 'Cuánta sangre limpian los riñones por minuto. Se calcula con la creatinina, la edad y el sexo. Si la creatinina sube, la filtración baja.' },
    { icono: 'Percent', termino: 'Aumento porcentual', definicion: 'Lo que subió, dividido entre el valor de partida. De 1,0 a 1,3 es 30 %. De 2,0 a 2,3 es 15 %.' },
    { icono: 'LineChart', termino: 'Caída inicial', definicion: 'Descenso pequeño de la filtración en las primeras semanas. Se estabiliza sola.' },
    { icono: 'CalendarClock', termino: 'Plan para días de enfermedad', definicion: 'Indicación escrita de qué se pausa con vómito o diarrea, y cuándo se vuelve a tomar.' },
  ],
  mapa: {
    centro: 'Subió la creatinina',
    ramas: [
      { titulo: 'Calcula', icono: 'Percent', nodos: ['Diferencia entre valor de partida', 'Hasta 30 %: suele ser lo esperado'] },
      { titulo: 'Mira a la persona', icono: 'Eye', nodos: ['¿Mejor o peor?', '¿Seca o hinchada?', '¿Presión con mareo?'] },
      { titulo: 'Busca', icono: 'Search', nodos: ['Diarrea o vómito', 'Antiinflamatorio', 'No puede orinar'] },
      { titulo: 'Decide', icono: 'GitBranch', nodos: ['Seguir y repetir', 'Ajustar y buscar causa', 'Pausar con fecha de regreso'] },
    ],
  },
  secciones: [
    {
      titulo: 'El jadeo de los cuatro mil metros',
      parrafos: [
        'Le ofreces una silla a Baudilio y le haces una pregunta de su oficio. Cuando sube con un grupo, ¿qué les pasa a los que nunca han estado allá? «Jadean», dice. «Todos. Les duele la cabeza, el corazón les va a mil». ¿Y los devuelves? «Si devolviera al que jadea, no subiría nadie. Eso es el cuerpo **acomodándose**».',
        '¿A cuál sí devuelves? Se pone serio. «Al que se enreda hablando. Al que no camina derecho. A ese lo bajo cargado y de noche, si toca».',
        'Con la creatinina pasa lo mismo. Hay un jadeo de los primeros días, que es el riñón acomodándose a una presión más baja. Y hay señales de que algo va mal de verdad. **El trabajo consiste en no confundirlos**, porque el error cuesta en las dos direcciones.',
        'A Baudilio lo bajaron de la montaña por jadear. La nota del control lo dice todo: se sentía mejor que en años, presión de 114, potasio de 4,6. Sacas la cuenta con él. De 1,1 a 1,3 son dos décimas. Dividido entre 1,1 da **dieciocho por ciento**. La revisión que recoge la guía de 2026 cuenta entre los errores evitables justo este: suspender todo por un aumento pequeño y aislado [1].',
      ],
    },
    {
      titulo: 'Una puerta de entrada y otra de salida',
      parrafos: [
        'Para entender el jadeo hay que asomarse al filtro. La sangre entra por una arteria muy fina y sale por otra. La presión que queda en el medio es la que empuja el agua y los desechos hacia la orina.',
        'En la insuficiencia cardíaca, ese filtro suele trabajar forzado. El iSGLT2 **cierra un poco la entrada**. El IECA, el ARA-II y el sacubitrilo con valsartán **abren la salida** [2,3]. Baja la presión adentro, el filtro descansa y pasa un poco menos de líquido. En el papel, la creatinina sube.',
        'No se rompió nada. Una revisión lo compara con lo que ocurre al empezar un betabloqueador: baja el pulso y nadie dice que se dañó el corazón. Es el medicamento haciendo su trabajo. Por eso un aumento de **hasta treinta por ciento** se considera esperable, y por sí solo no es motivo para suspender [3].',
        'Es la misma cifra que viste con los iSGLT2 [2]. No hace falta aprenderse una distinta para cada familia.',
      ],
    },
    {
      titulo: 'El escalón y el camino',
      parrafos: [
        'Quizá te quede la duda. ¿Y si ese dieciocho por ciento es el principio de algo peor? Se ha estudiado.',
        'En el ensayo de la dapagliflozina midieron la filtración a los catorce días. A treinta y ocho de cada cien les bajó más de diez por ciento. Con placebo también le pasó a veintiuno, porque el número se mueve solo. Una caída de más de treinta por ciento fue rara: tres de cada cien, y una con placebo [4].',
        'Lo mejor viene después. Entre quienes tomaban dapagliflozina, a los que tuvieron esa bajada **no les fue peor** [4]. Con el sacubitrilo con valsartán pasó algo parecido. Al reunir quince ensayos, hubo menos deterioro del riñón que con los comparadores, aunque más mareo por presión baja [5].',
        '¿Y con el riñón ya muy enfermo? A cuatrocientas once personas, con una filtración de dieciocho en promedio, les suspendieron o les mantuvieron el IECA o el ARA-II. A los tres años, el riñón de unas y otras estaba igual [3]. Suspender no lo salvó.',
        'Llamas a la médica con esos datos y con los tres kilos de más. Ella reinicia por pasos, desde ese mismo día. Pide control en dos semanas. Baudilio pregunta si esta vez es para siempre. «Para siempre», le dices. «No las dejes por nada del mundo».',
        'Guarda esa frase. Vas a arrepentirte de ella.',
      ],
    },
    {
      titulo: 'La noche en la laguna',
      parrafos: [
        'Dos meses después llama su hija. Baudilio bajó del campamento en un caballo prestado. Lleva tres días con diarrea y vómito por un agua que no hirvió. Está gris, se marea sentado y casi no orina. «Pero no ha dejado las pastillas», dice ella, orgullosa. «Se las toma con un sorbito, aunque las devuelva. Es que usted le dijo que **por nada del mundo**».',
        'Lo mandas a urgencias sin colgar el teléfono. La presión está en ochenta y seis. La creatinina, que se había quedado quieta en 1,2, va en 2,1. Es un aumento de **setenta y cinco por ciento**, en alguien que está seco, frío y enfermo. Este es el que se enreda hablando.',
        'Los medicamentos no causaron la diarrea. Pero un filtro sin agua, con la entrada estrecha y la salida abierta, se queda sin presión para trabajar. Y el diurético siguió sacando lo poco que había.',
        'Un grupo francés de expertos ordenó lo que se busca cuando el riñón empeora en alguien con insuficiencia cardíaca: congestión, deshidratación, presión baja y potasio alto. Insiste en que primero se corrige esa causa, porque estos medicamentos **no son tóxicos para el riñón** [7]. A la lista súmale los antiinflamatorios y no poder orinar.',
      ],
    },
    {
      titulo: 'Tres preguntas y un porcentaje',
      parrafos: [
        'Los dos exámenes de Baudilio enseñan cómo se decide. Primero, el porcentaje. Hasta treinta, y con la persona bien, se sigue y se repite en una o dos semanas. Entre treinta y cincuenta se ajusta y se busca la causa. Desde cincuenta, un consenso pide suspender el sacubitrilo con valsartán mientras se aclara [9].',
        'Después, tres preguntas. ¿Está mejor o peor que antes? ¿Está seco o hinchado? ¿Qué más cambió?',
        'Esa segunda pregunta voltea la respuesta. Una creatinina alta en alguien hinchado puede venir de las venas repletas, que no dejan salir la sangre del riñón. Ahí el tratamiento es **más** diurético, no menos [1]. Con la misma cifra, el seco necesita agua y el encharcado necesita orinar.',
        'Que el riñón empeore sí importa. En los estudios que siguen a muchas personas, quienes lo pierden viven menos [10]. No se trata de restarle importancia. Se trata de no quitarle a alguien lo que protege su corazón y su riñón por un número que era de esperarse.',
      ],
    },
    {
      titulo: 'La frase corregida',
      parrafos: [
        'En urgencias le pusieron líquidos y le pausaron el sacubitrilo con valsartán, la espironolactona, la dapagliflozina y la furosemida. No para siempre. Al tercer día la creatinina iba en 1,5, y al octavo, en 1,2. Volvieron una por una, con examen de por medio.',
        'Cuando entra a la farmacia, tú hablas primero. Le dices que la instrucción que le diste estaba incompleta. Se quita el sombrero, incómodo. «No, si la culpa fue del agua».',
        'Escriben juntos la versión buena, y la médica la aprueba. Dice así: «No las dejes nunca, salvo los días en que no puedas retener el agua».',
        'Y trae los detalles. Con vómito o diarrea se pausan las cuatro anotadas en la hoja y se llama ese mismo día. Se reinician cuando ya come y bebe, con el visto bueno de quien lo trata. Una instrucción vaga termina en una suspensión larga [1]. El bisoprolol no se corta de golpe: se pregunta.',
        'Baudilio dobla el papel y lo mete en el botiquín del morral, al lado del suero oral. Antes de irse te mira los zapatos. «¿Usted ha subido?». Le confiesas que nunca. «Pues va a jadear», advierte. «No se me asuste, que eso es normal».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Qué mueve cada medicamento en el filtro',
      alt: 'El iSGLT2 estrecha la entrada, el IECA y el ARNI abren la salida y el diurético reduce el líquido; los tres bajan la presión dentro del filtro.',
      origen: 'La sangre llega al filtro del riñón',
      nodos: [
        { icono: 'DoorOpen', titulo: 'iSGLT2', efecto: 'Estrecha la entrada', texto: 'Baja la presión en el filtro. La creatinina sube un poco y se estabiliza.', tono: 'bien' },
        { icono: 'Route', titulo: 'IECA, ARA-II o ARNI', efecto: 'Abre la salida', texto: 'El mismo resultado por la otra puerta.', tono: 'bien' },
        { icono: 'Droplets', titulo: 'Diurético', efecto: 'Reduce el líquido', texto: 'Ayuda si hay congestión. Si la persona está seca, deja al filtro sin presión.', tono: 'alerta' },
      ],
      resultado: 'Juntos protegen. En un día de vómito o diarrea, juntos pueden dejar el filtro sin fuerza.',
      fuente: 'referencias 2 y 3.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Cuánto baja la filtración a las dos semanas',
      alt: 'Con dapagliflozina la filtración bajó más de 10 % en 38 de cada 100 y más de 30 % en 3; con placebo, en 21 y en 1.',
      eje: 'Personas por cada 100',
      barras: [
        { etiqueta: 'Más de 10 %, con dapagliflozina', valor: 38.2, rotulo: '38,2', tono: 'normal' },
        { etiqueta: 'Más de 10 %, con placebo', valor: 21, rotulo: '21,0', tono: 'normal' },
        { etiqueta: 'Más de 30 %, con dapagliflozina', valor: 3.4, rotulo: '3,4', tono: 'alerta' },
        { etiqueta: 'Más de 30 %, con placebo', valor: 1.3, rotulo: '1,3', tono: 'alerta' },
      ],
      nota: 'Personas con fracción de eyección reducida del ensayo DAPA-HF. Una caída grande es rara, así que cuando aparece hay que buscarle otra causa.',
      fuente: 'referencia 4.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Subió la creatinina: ¿y ahora?',
      alt: 'Si la persona está enferma o seca se atiende hoy; si está bien, el porcentaje decide entre seguir, buscar la causa o suspender por un tiempo.',
      preguntas: [
        { pregunta: '¿Está enferma, mareada, sin orinar o muy hinchada?', respuestas: [
          { cuando: 'Sí', hacer: 'Atención hoy, con la lista de medicamentos.', tono: 'alto' },
          { cuando: 'No', hacer: 'Calcula cuánto subió.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Subió más de 30 %?', respuestas: [
          { cuando: 'No', hacer: 'Se sigue igual. Repetir en una o dos semanas.', tono: 'bien' },
          { cuando: 'Sí', hacer: 'Repetir pronto y buscar la causa.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Subió 50 % o más?', respuestas: [
          { cuando: 'No', hacer: 'Quien formula ajusta la dosis y revisa el diurético.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Aviso el mismo día: suele pausarse el ARNI o el IECA mientras se aclara.', tono: 'alto' },
        ] },
      ],
      nota: 'El corte de 30 % aparece en varias fuentes. El de 50 % viene de un consenso sobre el sacubitrilo con valsartán.',
      fuente: 'referencias 2, 3 y 9.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Los dos exámenes de Baudilio',
      alt: 'El primer aumento fue de 18 % en alguien que se sentía mejor; el segundo, de 75 % en alguien deshidratado y con presión baja.',
      columnas: ['Dato', 'El primero', 'El segundo'],
      filas: [
        ['Creatinina', 'De 1,1 a 1,3', 'De 1,2 a 2,1'],
        ['Filtración estimada', 'De 78 a 64', 'De 71 a 36'],
        ['Aumento', '18 %', '75 %'],
        ['Cómo estaba él', 'Mejor que en años; presión de 114', 'Diarrea, mareo, poca orina; presión de 86'],
        ['Lo correcto', 'Seguir y repetir en dos semanas', 'Urgencias, líquidos y pausa con fecha de regreso'],
      ],
      nota: 'La filtración se calculó con la fórmula CKD-EPI de 2021 para un hombre de 57 años, en mL/min/1,73 m². Durante un daño agudo, esa cifra es solo aproximada.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta',
      titulo: 'Una pausa también es una fórmula',
      texto: 'Necesita tres datos escritos: qué se pausa, desde cuándo y qué día se reinicia. Sin el tercero, la persona se queda sin tratamiento.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer empezó sacubitrilo con valsartán hace dos semanas. La creatinina pasó de 1,0 a 1,2. Camina más, no se marea y su presión es de 110. ¿Cómo lo interpretas?',
      opciones: [
        { texto: 'Es un daño inicial del riñón, y conviene suspenderlo antes de que avance.', correcta: false, retro: 'Subió 20 % y ella está mejor. Es el efecto de abrir la salida del filtro, no una lesión.' },
        { texto: 'Es una subida esperada, y basta con seguir y repetir el examen pronto.', correcta: true, retro: 'Correcto. Está por debajo de 30 %, sin síntomas [3]. Se repite en una o dos semanas para confirmar que se estabilizó.' },
        { texto: 'Es una señal para bajar la dosis a la mitad durante los próximos meses.', correcta: false, retro: 'No hay motivo para retroceder. Bajar por un cambio esperado frena la titulación.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un hombre tiene la creatinina en 1,9; hace un mes era de 1,3. Subió cinco kilos, tiene edema hasta el muslo y duerme sentado. ¿Qué es lo más probable?',
      opciones: [
        { texto: 'Está deshidratado, y necesita que le suspendan el diurético cuanto antes.', correcta: false, retro: 'Con cinco kilos más y edema hasta el muslo, no está seco. Quitarle el diurético lo empeoraría.' },
        { texto: 'Es la subida esperada por el tratamiento, y solo hay que repetir el examen.', correcta: false, retro: 'Subió 46 % y está peor. Ninguna de las dos cosas encaja con lo esperado.' },
        { texto: 'Está congestionado, y el riñón puede mejorar cuando le saquen el líquido.', correcta: true, retro: 'Así es. Las venas llenas frenan al riñón. Necesita valoración hoy y, casi seguro, más diurético [1].' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Te llaman: una mujer con las cuatro familias y furosemida lleva un día con vómito y no retiene ni agua. ¿Qué le dices?',
      opciones: [
        { texto: 'Que hoy la vean, y que pause lo que su plan escrito señala para estos días.', correcta: true, retro: 'Correcto. Si no tiene plan, llamas a quien la trata. Se suelen pausar el diurético, el ARNI o el IECA, la espironolactona y el iSGLT2, con fecha para volver.' },
        { texto: 'Que tome todo con un sorbo de agua, porque nunca se debe interrumpir.', correcta: false, retro: 'Es la frase incompleta que casi le cuesta el riñón a Baudilio. En un día así, seguir con todo la deshidrata más.' },
        { texto: 'Que suspenda todo, y que lo comente en su próxima cita, en dos meses.', correcta: false, retro: 'Pausar puede ser correcto. Dos meses sin tratamiento no. La pausa dura lo que dure el vómito, y alguien debe verla.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa la dapagliflozina', texto: 'Busca en la ficha desde qué filtración se puede empezar y qué dice sobre los días de enfermedad.', boton: 'Ver dapagliflozina', ruta: '/vademecum/dapagliflozina' },
    { titulo: 'Más casos con el riñón en el medio', texto: 'Practica con personas que tienen enfermedad renal crónica y varios medicamentos a la vez.', boton: 'Resolver casos', ruta: '/casos-clinicos/enfermedad-renal-cronica' },
  ],
  ejemploResuelto: {
    titulo: 'La misma creatinina en dos sillas',
    enunciado: 'Dos hombres con insuficiencia cardíaca traen hoy una creatinina de 1,8 mg/dL. Evelio tenía 1,5 antes de empezar dapagliflozina, hace tres semanas. Está más animado, con presión de 116 y sin edema. Fermín tenía 1,1 hace un mes. Toma sacubitrilo con valsartán y furosemida, y lleva una semana con naproxeno por un esguince. Está cansado.',
    pasos: [
      { titulo: 'Calcula el aumento de Evelio', accion: '1,8 menos 1,5 son 0,3. Entre 1,5 da 20 %.', porque: 'El porcentaje se saca sobre su propio valor de partida.' },
      { titulo: 'Calcula el de Fermín', accion: '1,8 menos 1,1 son 0,7. Entre 1,1 da 64 %.', porque: 'El mismo 1,8 esconde un cambio tres veces mayor.' },
      { titulo: 'Mira cómo está cada uno', accion: 'Evelio, mejor. Fermín, cansado y con un antiinflamatorio encima.', porque: 'El contexto confirma lo que sugiere el número.' },
      { titulo: 'Decide con Evelio', accion: 'Sigue igual. Repetir en una o dos semanas.', porque: 'Está dentro del 30 % esperado con un iSGLT2 [2].' },
      { titulo: 'Decide con Fermín', accion: 'No más naproxeno. Aviso hoy a su médico, con creatinina y potasio repetidos.', porque: 'Pasó de 50 %. Hay una causa clara, y se quita primero esa. El resto lo ajusta quien formula [9].' },
    ],
    conclusion: 'La creatinina de hoy dice poco sin la de antes. Y el porcentaje dice poco sin la persona.',
  },
  practica: {
    titulo: 'La hoja para el morral',
    objetivo: [2, 4],
    enunciado: 'Nubia tiene sesenta y tres años, vende arepas desde las cuatro de la mañana y toma sacubitrilo con valsartán, carvedilol, espironolactona, empagliflozina y furosemida. Su creatinina de base es de 0,9. A las tres semanas de empezar la empagliflozina está en 1,1. Te pregunta si eso es malo y qué debe hacer «si me da algo del estómago».',
    preguntas: ['¿Cuánto subió la creatinina y qué significa?', '¿Qué escribirías en su hoja para un día de vómito?', '¿Qué no se suspende de golpe?'],
    pistas: ['Divide la diferencia entre 0,9.', 'Piensa en los medicamentos que mueven agua, presión en el filtro y potasio.', 'Hay uno que frena el corazón y no se retira de un día para otro.'],
    solucion: [
      'Subió 0,2 sobre 0,9: es 22 %. Es lo esperado. Se repite para ver que se quede ahí.',
      '«Si vomito o tengo diarrea y no retengo líquidos: pauso furosemida, sacubitrilo con valsartán, espironolactona y empagliflozina. Llamo ese mismo día. Vuelvo a tomarlas cuando coma y beba normal, con el visto bueno de mi médico».',
      'El carvedilol no se corta por cuenta propia. Si está muy mareada o con el pulso lento, se pregunta ese día.',
      'La hoja la firma quien la trata. Tú la propones y revisas que la entienda.',
      'Si no orina, se desmaya o está confundida, no llama: va a urgencias.',
    ],
  },
  caso: {
    titulo: 'Ahora sí, setenta por ciento',
    objetivo: [2, 3],
    contexto: 'Una mujer de setenta y cuatro años tiene hipertensión, enfermedad de las arterias de las piernas e insuficiencia cardíaca. Hace diez días empezó enalapril. Su creatinina pasó de 1,0 a 1,7 mg/dL. No ha tenido vómito ni diarrea, no toma antiinflamatorios y orina normal. Presión de 128 sobre 74. No está hinchada. Dice que se siente igual.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Explicarle que la creatinina siempre sube al empezar, y repetirla en un mes.', correcta: false, retro: 'Sube, pero hasta 30 %. Un 70 % en diez días no es el jadeo de la altura.' },
      { texto: 'Avisar hoy al médico: subió mucho, sin causa a la vista, y hay que buscarla.', correcta: true, retro: 'Correcto. Un aumento grande tras un IECA, con enfermedad de otras arterias, obliga a pensar en las arterias de los riñones [3]. Se pausa mientras se estudia.' },
      { texto: 'Aconsejarle que tome bastante agua, ya que lo más probable es que esté seca.', correcta: false, retro: 'No hay nada que apunte a deshidratación: ni pérdidas, ni mareo, ni presión baja. Y el agua de más puede descompensarla.' },
      { texto: 'Sugerir cambiar el enalapril por losartán, que casi no afecta la creatinina.', correcta: false, retro: 'El losartán también abre la salida del filtro. Si el problema es una arteria estrecha, pasaría lo mismo.' },
    ],
  },
  errores: [
    { error: 'Suspender todo el tratamiento por un aumento de creatinina de 15 o 20 %.', correccion: 'Es una subida esperada. Se mantiene y se repite. Suspender todo por un cambio pequeño es un error que se puede evitar [1].' },
    { error: 'Mirar solo la creatinina de hoy.', correccion: 'Busca la anterior y calcula el porcentaje. Un 1,8 puede ser estable en una persona y grave en otra.' },
    { error: 'Dar líquidos a todo el que tiene la creatinina alta.', correccion: 'Si está hinchado, el líquido sobra. Primero decide si la persona está seca o congestionada.' },
    { error: 'Decirle a alguien que nunca deje las pastillas, sin explicar los días de enfermedad.', correccion: 'La instrucción completa incluye qué se pausa con vómito o diarrea, y cuándo se retoma.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué sube la creatinina al empezar un iSGLT2 o un ARNI?', respuesta: 'Porque baja la presión dentro del filtro del riñón: uno estrecha la entrada y el otro abre la salida. Se filtra un poco menos, sin lesión.' },
    { objetivo: 2, pregunta: 'La creatinina pasó de 1,2 a 1,5. ¿Cuánto subió y qué haces si la persona está bien?', respuesta: 'Subió 25 %. Se mantiene el tratamiento y se repite el examen en una o dos semanas.' },
    { objetivo: 3, pregunta: 'Nombra cinco causas de empeoramiento del riñón que exigen actuar.', respuesta: 'Deshidratación, presión muy baja, congestión, antiinflamatorios y no poder orinar. También una arteria del riñón estrecha.' },
    { objetivo: 4, pregunta: '¿Qué tres datos lleva una pausa bien escrita?', respuesta: 'Qué medicamentos se pausan, desde cuándo y qué día o en qué condición se reinician.' },
  ],
  resumen: [
    'Al empezar el tratamiento, la creatinina puede subir hasta 30 % sin que haya daño [2,3].',
    'El porcentaje se calcula sobre el valor de cada persona, y se lee junto con cómo está.',
    'Más de 30 %: buscar la causa. Desde 50 %, o en alguien enfermo: actuar ese día [9].',
    'El seco necesita líquido. El hinchado necesita orinar. La cifra puede ser la misma.',
    'Con vómito o diarrea se pausa según un plan escrito, y se regresa pronto.',
  ],
  referencias: [CRACIUN, YAU, TUMELTY, ADAMSON, TRAVLOS, BARALIC, MEWTON, YANG, MITTAL, DAMMAN],
  keywords: ['creatinina en insuficiencia cardíaca', 'caída inicial de la TFG', 'función renal', 'iSGLT2 y riñón', 'sacubitrilo valsartán creatinina', 'días de enfermedad', 'STOP-ACEi', 'DAPA-HF'],
};
