/**
 * Fuentes consultadas el 22-dic-2026 en PubMed y PubMed Central (ver fuentes.mjs).
 *
 * Texto completo: Fontana 2023 (AASLD), Danan 2015 (RUCAM actualizado), deLemos 2016,
 * Björnsson 2026.
 * De las imágenes se leyeron los casos completos: Parra 2015 y Jilani 2023.
 *
 * Cortes del índice R: las declaraciones de la AASLD y RUCAM ponen 5 en hepatocelular y 2
 * en colestásico (≥5 y ≤2). El párrafo explicativo de la AASLD escribe >5 y <2. Aquí se
 * usan los primeros.
 *
 * Jilani informa R = 0,9; con los límites de su propia tabla da (64/50)/(238/126) = 0,68.
 * Las dos cifras son colestásicas. En la clase se dice.
 *
 * Cálculos propios, rehechos aparte:
 *   Nicanor: 640/40 = 16; 150/120 = 1,25; R = 12,8. Bilirrubina 3,4. Cumple la ley de Hy.
 *   Perpetua: 320/40 = 8; 300/120 = 2,5; R = 3,2.
 *   Pausa: 90/45 = 2; 520/130 = 4; R = 0,5.
 *   Ejemplo resuelto (Isidro): 492/41 = 12; 208/104 = 2; R = 6.
 *   Práctica (Tiburcio): 205/41 = 5; 390/130 = 3; R = 1,67. Sin límites: 205/390 = 0,53.
 *   Caso (Encarnación): 180/40 = 4,5; 480/120 = 4; R = 1,1. No aplica la ley de Hy.
 *
 * La isoniazida se usa como ejemplo; no se da ningún esquema de tuberculosis.
 * Todas las personas son ficticias.
 */
import { AASLD, RUCAM, DELEMOS, BJORNSSON } from './fuentes.mjs';

export default {
  titulo: 'DILI: mecanismos, patrones (índice R) y fármacos implicados',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. En las dos clases anteriores el hígado llegaba enfermo y el fármaco sufría las consecuencias. Hoy la historia se voltea: el hígado estaba sano y el medicamento lo enfermó. Vas a aprender a sospecharlo a tiempo, con una división sencilla que cabe en una servilleta.' },
  objetivo: 'El objetivo de esta clase es que reconozcas una lesión hepática por medicamentos, calcules su índice R, sepas qué patrón tiene y distingas a quién hay que remitir hoy mismo.',
  gancho: {
    titulo: 'El guardaparques sin hambre',
    texto: 'Nicanor cuida senderos en la selva cerca de Leticia. Camina doce kilómetros al día y almuerza por dos. Hace siete semanas empezó isoniazida para prevenir la tuberculosis, porque convivió con un compañero enfermo. No ha fallado una sola toma. Pero lleva cinco días sin ganas de comer, y ayer se sentó a mitad del sendero, algo que nunca hace. Le echó la culpa al calor. Hoy viene por la caja del mes siguiente y, de paso, te muestra unos exámenes que le tomaron ayer en el puesto de salud. «¿Eso está muy mal, o me la llevo?». Tienes la caja en la mano. ¿Qué miras primero?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/pacientes-taller.webp', ancho: 1200, alto: 800,
      alt: 'Una profesional de bata blanca explica un folleto a cinco personas sentadas alrededor de una mesa.',
      pie: 'Explicar qué síntomas avisar desde la primera entrega permite detectar el daño cuando todavía es reversible.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/necrosis-del-higado-por-farmaco.webp', ancho: 472, alto: 375,
      alt: 'Tejido de hígado al microscopio con zonas amplias de células muertas y manchas oscuras de inflamación.',
      pie: 'Lesión hepatocelular grave. Es el hígado de una mujer de 38 años tratada con infliximab para una colitis ulcerosa. En un control de rutina tenía AST de 325 y ALT de 408, sin síntomas. Le suspendieron el fármaco, pero empeoró y necesitó un trasplante. Es un desenlace raro. Se muestra para que recuerdes que el número de la ALT no anuncia por sí solo cómo va a terminar.',
      credito: { fuente: 'Parra RS, Feitosa MR, Machado VF, et al. J Med Case Rep. 2015;9:249, figura 1', url: 'https://doi.org/10.1186/s13256-015-0730-5', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/tapones-de-bilis-en-el-higado.webp', ancho: 750, alto: 563,
      alt: 'Tejido de hígado al microscopio. Varias flechas señalan tapones de bilis entre las células, que por lo demás se ven conservadas.',
      pie: 'Ahora el patrón colestásico. Las flechas señalan tapones de bilis; las células de alrededor siguen en pie. Es una mujer de 70 años que tomó terbinafina cinco semanas para los hongos de las uñas y la dejó cuatro semanas antes de hospitalizarse. Tenía bilirrubina de 24,5 mg/dL y una ALT apenas alta, de 64. Los autores informan un índice R de 0,9. Mejoró sin el fármaco.',
      credito: { fuente: 'Jilani M, Zaidi S, Cazares Parson M, et al. Cureus. 2023;15(12):e50749, figura 3', url: 'https://doi.org/10.7759/cureus.50749', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Recuerda el acetaminofén de la primera clase de la unidad. ¿El daño que causa es predecible?',
      respuesta: 'Sí. Depende de la dosis y puede ocurrirle a casi cualquiera que la supere. Hoy verás otro tipo de daño que no avisa y no depende tanto de la dosis.',
    },
    {
      pregunta: 'Una persona tiene ALT de 90. ¿Es mucho o poco?',
      respuesta: 'No se puede saber sin el límite superior de ese laboratorio. Con un límite de 45 es el doble; con uno de 30, el triple. Por eso el índice R trabaja con veces y no con unidades.',
    },
  ],
  objetivos: [
    'Diferenciar los mecanismos directo, idiosincrásico e indirecto.',
    'Calcular el índice R y clasificar el patrón de lesión.',
    'Aplicar la ley de Hy solo donde corresponde y remitir a tiempo.',
    'Nombrar los fármacos más implicados y obtener una historia de exposición completa.',
  ],
  conceptos: [
    { icono: 'AlertTriangle', termino: 'DILI', definicion: 'Sigla en inglés de lesión hepática inducida por medicamentos. Incluye plantas y suplementos. Se diagnostica después de descartar otras causas [1].' },
    { icono: 'Ruler', termino: 'Límite superior normal (LSN)', definicion: 'El valor más alto que un laboratorio considera normal. Cambia entre laboratorios y va impreso al lado del resultado.' },
    { icono: 'FlaskConical', termino: 'ALT', definicion: 'Enzima que vive dentro del hepatocito. Sube en la sangre cuando esas células se rompen.' },
    { icono: 'Waves', termino: 'Fosfatasa alcalina', definicion: 'Enzima que sube cuando la bilis no fluye. También viene del hueso, así que una elevación aislada no siempre es del hígado [2].' },
    { icono: 'Calculator', termino: 'Índice R', definicion: 'Cuántas veces está elevada la ALT, dividido entre cuántas veces está elevada la fosfatasa alcalina [1].' },
  ],
  mapa: {
    centro: 'DILI',
    ramas: [
      { titulo: 'Cómo daña', icono: 'Zap', nodos: ['Directo', 'Idiosincrásico', 'Indirecto'] },
      { titulo: 'Qué patrón deja', icono: 'BarChart3', nodos: ['Hepatocelular: R de 5 o más', 'Mixto: entre 2 y 5', 'Colestásico: R de 2 o menos'] },
      { titulo: 'Qué lo hace grave', icono: 'Flag', nodos: ['Ictericia', 'INR alto', 'Ley de Hy'] },
      { titulo: 'Quién lo causa', icono: 'Pill', nodos: ['Antibióticos', 'AINE', 'Antituberculosos', 'Plantas y suplementos'] },
    ],
  },
  secciones: [
    {
      titulo: 'Tres maneras de romper un hígado',
      parrafos: [
        'La isoniazida de Nicanor y el acetaminofén de una sobredosis pueden dejar exámenes parecidos. Pero llegan por caminos distintos, y eso cambia lo que puedes prevenir.',
        'El primer camino es el **directo**. El fármaco es tóxico por sí mismo y, si pasas cierta dosis, le hace daño a casi cualquiera. Es predecible y aparece en días. El acetaminofén es el ejemplo clásico [1].',
        'El segundo es el **idiosincrásico**. A la mayoría no le pasa nada con la dosis correcta, y a unas pocas personas sí. Le ocurre a una de cada mil expuestas, o a una de cada millón, según el fármaco. Puede tardar días o años [1]. Aquí entra Nicanor: tomó lo que debía, como debía.',
        'El tercero se reconoció más tarde. Es el **indirecto**: el medicamento no ataca el hígado, pero mueve algo que termina atacándolo. Ciertos tratamientos del cáncer sueltan el freno de las defensas, y estas se van contra el hígado. El rituximab puede despertar una hepatitis B que dormía [1]. Por eso a algunas personas se les busca el virus antes de empezar.',
      ],
    },
    {
      titulo: 'Por qué a él y no a su compañera',
      parrafos: [
        'Nicanor pregunta lo que preguntan todos: «Mi compañera toma lo mismo y está perfecta. ¿Qué hice mal?». Nada. En la lesión idiosincrásica se juntan un fármaco con ciertas características y una persona con cierta predisposición.',
        'Del lado del fármaco pesan tres cosas: que se tome en dosis altas, que sea amigo de la grasa y que el hígado lo transforme mucho [1]. Del lado de la persona pesan sus defensas y sus genes. Se conocen variantes que aumentan el riesgo con fármacos concretos. Aun así, casi nadie que las tiene se enferma, así que buscarlas en todo el mundo no ayuda a prevenir [1].',
        'Lo que sí te sirve es el **calendario**. La mayoría de los casos aparece en los primeros seis meses, casi siempre entre la semana 2 y la 24 [1]. Nicanor va por la séptima. No prueba nada, pero cabe.',
        'Ese calendario tiene una trampa: algunos casos empiezan **después** de terminar el tratamiento. Con la amoxicilina y el ácido clavulánico, los síntomas suelen aparecer cerca de un mes después de la primera dosis [3]. Para entonces la caja está vacía y nadie se acuerda de ella. Por eso no basta con preguntar «¿qué está tomando?». La pregunta útil es «¿qué ha tomado en los últimos seis meses?», con plantas, suplementos y pastillas prestadas incluidas [1].',
      ],
    },
    {
      titulo: 'Una división en la servilleta',
      parrafos: [
        'Vuelve a la hoja de Nicanor. ALT: 640. Fosfatasa alcalina: 150. Bilirrubina: 3,4 mg/dL. A simple vista, la ALT gana. Pero no compares todavía, porque cada enzima se mide con su propia regla.',
        'Primero conviértelas a **veces**. El límite de ALT de ese laboratorio es 40. 640 entre 40 da 16. La ALT está dieciséis veces por encima. El límite de la fosfatasa es 120. 150 entre 120 da 1,25. Apenas se movió.',
        'Ahora divide una entre la otra: 16 entre 1,25 da **12,8**. Ese es el **índice R**. Con 5 o más, la lesión es **hepatocelular**. Con 2 o menos, es **colestásica**. En medio, es **mixta** [1,2]. La de Nicanor es hepatocelular, sin discusión.',
        'Compáralo con Perpetua, una vecina que toma carbamazepina. Su ALT es de 320, ocho veces el límite. Su fosfatasa es de 300, dos veces y media. 8 entre 2,5 da 3,2: mixta. Tiene la mitad de la ALT de Nicanor, pero la bilis también está comprometida.',
        'Usa siempre los exámenes del primer momento, porque el patrón cambia con los días [1]. Y anota el límite de cada laboratorio. Sin él, la división no significa nada.',
      ],
    },
    {
      titulo: 'Qué te cuenta cada patrón',
      parrafos: [
        'El índice R no es un adorno. Te dice qué estructura está sufriendo, qué hay que descartar y qué fármacos encajan.',
        'En el patrón **hepatocelular** se rompen las células. La persona se siente como en una hepatitis viral: cansancio, náusea, asco por la comida. Por eso lo primero que se descarta son los virus. La isoniazida deja con frecuencia este tipo de lesión [1].',
        'En el patrón **colestásico** las células resisten, pero la bilis se queda atascada. Aquí manda la **rasquiña**, junto con la orina oscura y la materia fecal pálida. Antes de culpar al fármaco hay que mirar los conductos con una ecografía, porque un cálculo produce lo mismo. La mayoría se recupera, pero este patrón se vuelve crónico más a menudo que el otro [1].',
        '¿Toda elevación es una DILI? No. Con la isoniazida y las estatinas pueden subir un poco las enzimas y bajar solas, porque el hígado se adapta [1]. Se empieza a hablar de lesión clara con una ALT de más de cinco veces el límite, o con una fosfatasa de más de dos. También cuenta una bilirrubina mayor de 2,5 mg/dL con enzimas altas [1]. Nicanor cumple por dos lados.',
      ],
    },
    {
      titulo: 'La combinación que no puede esperar',
      parrafos: [
        'Hyman Zimmerman, un médico que dedicó su vida a este tema, notó algo inquietante. Una ALT alta sola suele terminar bien. Una ALT alta **con ictericia** es otra cosa. Ya no hay solo células rotas: al hígado que queda no le alcanza para sacar la bilirrubina.',
        'Esa observación se conoce como **ley de Hy**. Se cumple cuando la ALT pasa de tres veces el límite, la bilirrubina pasa de 2,5 mg/dL y la fosfatasa está por debajo de dos veces. De cada 100 personas que la cumplen, entre 8 y 20 mueren o necesitan un trasplante [1].',
        'Revísala con Nicanor. ALT: dieciséis veces, cumple. Bilirrubina: 3,4, cumple. Fosfatasa: 1,25 veces, cumple. Las tres. Él camina, conversa y bromea, y aun así está en el grupo que puede necesitar un trasplante.',
        'La ley tiene un límite que se olvida mucho: **no se aplica a los patrones mixto ni colestásico** [1]. En ellos la bilirrubina sube porque la salida está tapada, no porque el hígado se esté apagando. Eso no los vuelve leves. Toda ictericia por un medicamento se remite; lo que cambia es la lectura del riesgo.',
      ],
    },
    {
      titulo: 'La caja se queda en el mostrador',
      parrafos: [
        'Le respondes a Nicanor sin rodeos: «No se la lleve hoy. Estos exámenes muestran que su hígado se está inflamando, y puede ser por la isoniazida. Voy a llamar ya al médico del programa». Lo haces delante de él. Le das al médico tres datos: séptima semana de isoniazida, R de 12,8 e ictericia de laboratorio con bilirrubina de 3,4. La orden llega en dos minutos: suspender y al hospital hoy.',
        'Mientras esperan el transporte, completas la historia. ¿Algo más en los últimos seis meses? Nicanor recuerda un diclofenaco para la espalda, en octubre. Ningún té, ninguna cápsula para la energía. Lo escribes todo, con fechas. En el hospital buscarán virus y pedirán el INR.',
        'El diclofenaco no lo anotaste por cumplir. En el registro de América Latina, los más implicados fueron amoxicilina con ácido clavulánico, nitrofurantoína y **diclofenaco**. Detrás venía la combinación de rifampicina, isoniazida y pirazinamida, y luego la nimesulida y el ibuprofeno [1]. Son medicamentos de todos los días.',
        'También hay que contar lo que no se cree medicamento. En Estados Unidos e Islandia, cerca de uno de cada seis casos viene de plantas y suplementos [4]. Si no los preguntas, nadie te los menciona.',
        'Tres semanas después, Nicanor pasa a saludar. Las enzimas van bajando y ya se comió dos platos de pirarucú. El programa buscará otra forma de protegerlo. En la primera entrega nadie le había dicho qué síntomas avisar. Ahora tú tienes una frase para cada persona que empieza isoniazida: «Si pierde el hambre, se cansa sin razón o se le oscurece la orina, no tome la siguiente y venga ese mismo día». Lo que nadie ha demostrado aún es que haya sido la isoniazida. De eso se ocupa la próxima clase.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Los tres mecanismos',
      alt: 'El daño directo depende de la dosis y es predecible; el idiosincrásico es raro e imprevisible; el indirecto viene de la acción del fármaco sobre las defensas.',
      columnas: ['Pregunta', 'Directo', 'Idiosincrásico', 'Indirecto'],
      filas: [
        ['¿Depende de la dosis?', 'Sí', 'En general, no', 'En general, no'],
        ['¿Cuándo aparece?', 'En días', 'De días a años', 'De semanas a meses'],
        ['¿Qué lo produce?', 'La toxicidad del fármaco', 'La respuesta de esa persona', 'El efecto sobre las defensas'],
        ['Ejemplos', 'Acetaminofén, metotrexato intravenoso', 'Amoxicilina con clavulánico, isoniazida, nitrofurantoína', 'Inhibidores de puntos de control, rituximab y hepatitis B'],
        ['¿Qué puedes hacer?', 'Cuidar la dosis total', 'Enseñar síntomas y sospechar', 'Tamizar antes y vigilar'],
      ],
      fuente: 'Guía de la AASLD 2023 [1]. La última fila es una síntesis nuestra.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'El índice R de dos personas',
      alt: 'Nicanor tiene un índice R de 12,8, muy por encima de 5, y Perpetua uno de 3,2, entre 2 y 5.',
      eje: 'Índice R',
      barras: [
        { etiqueta: 'Nicanor, hepatocelular', valor: 12.8, rotulo: '12,8', tono: 'alto' },
        { etiqueta: 'Perpetua, mixto', valor: 3.2, rotulo: '3,2', tono: 'alerta' },
      ],
      referencia: { valor: 5, texto: 'Desde 5: hepatocelular' },
      nota: 'Un índice más alto no significa una lesión más grave. Solo dice qué estructura domina.',
      fuente: 'Cálculo propio con casos ficticios. Cortes: AASLD 2023 [1] y RUCAM actualizado [2].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'De los exámenes a la decisión',
      alt: 'Con ictericia, INR alto o confusión se remite hoy. Sin ellos, se confirma la elevación, se calcula R y se avisa al médico.',
      preguntas: [
        {
          pregunta: '¿Hay piel amarilla, orina oscura, confusión, sangrado o INR mayor de 1,5?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Remite hoy a urgencias con la lista de todo lo tomado en seis meses.', tono: 'alto' },
            { cuando: 'No', hacer: 'Pasa a los exámenes.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿ALT de más de 5 veces el límite, fosfatasa de más de 2 o bilirrubina mayor de 2,5 mg/dL?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Calcula R y llama al médico el mismo día para suspender el sospechoso.', tono: 'alto' },
            { cuando: 'No, pero están altas', hacer: 'Avisa al médico, acuerda cuándo repetirlas y enseña los síntomas de alarma.', tono: 'alerta' },
            { cuando: 'Están normales', hacer: 'Busca otra causa de los síntomas.', tono: 'bien' },
          ],
        },
      ],
      fuente: 'Elaboración propia. Umbrales: AASLD 2023 [1].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'La ley de Hy en una frase',
      texto: 'Células rompiéndose, bilirrubina subiendo y fosfatasa casi quieta: esa persona se remite hoy, aunque entre caminando. No esperes a que se vea amarilla. El laboratorio lo muestra antes que los ojos.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Los diez más implicados en América Latina',
      alt: 'Amoxicilina con clavulánico, nitrofurantoína y diclofenaco encabezan la lista del registro latinoamericano de 311 casos.',
      columnas: ['Grupo', 'Fármacos de la lista'],
      filas: [
        ['Antibióticos', 'Amoxicilina con ácido clavulánico, nitrofurantoína'],
        ['Antituberculosos', 'Rifampicina, isoniazida y pirazinamida juntas'],
        ['Analgésicos y antiinflamatorios', 'Diclofenaco, nimesulida, ibuprofeno'],
        ['Hormonal', 'Ciproterona'],
        ['Neurológico', 'Carbamazepina'],
        ['Cardiovasculares', 'Metildopa, atorvastatina'],
      ],
      nota: 'Estar en la lista depende también de cuánto se usa cada fármaco. No es una lista de riesgo individual. En el registro, 61 de cada 100 personas eran mujeres.',
      fuente: 'Registro latinoamericano, citado por la AASLD 2023 [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 4,
      pregunta: 'Una persona con ictericia te dice que «no toma nada». ¿Qué pregunta te sirve más?',
      opciones: [
        { texto: '¿Está segura de que no toma ningún medicamento?', correcta: false, retro: 'Repite la misma pregunta y casi siempre trae la misma respuesta. Muchas personas no cuentan las plantas ni lo que ya terminaron.' },
        { texto: '¿Qué ha tomado en los últimos seis meses, aunque ya lo dejara?', correcta: true, retro: 'Abre la ventana correcta e incluye tratamientos terminados. Agrega plantas, suplementos y pastillas prestadas [1].' },
        { texto: '¿Ha tomado acetaminofén en las últimas dos semanas?', correcta: false, retro: 'Es útil, pero cierra la puerta a los demás. La mayoría de los casos idiosincrásicos no viene del acetaminofén.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'ALT 90 con límite de 45. Fosfatasa alcalina 520 con límite de 130. ¿Qué patrón es?',
      opciones: [
        { texto: 'Colestásico, con R de 0,5.', correcta: true, retro: '90 entre 45 es 2. 520 entre 130 es 4. 2 entre 4 da 0,5, por debajo de 2 [1].' },
        { texto: 'Mixto, con R cercano a 2.', correcta: false, retro: 'Quizá tomaste solo la ALT, que está dos veces por encima. Falta dividirla entre las 4 veces de la fosfatasa.' },
        { texto: 'Hepatocelular, con R de 5,8.', correcta: false, retro: 'Dividiste al revés: la fosfatasa entre la ALT. En el índice R, la ALT va arriba.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Por qué la ley de Hy exige que la fosfatasa esté por debajo de dos veces el límite?',
      opciones: [
        { texto: 'Porque una fosfatasa alta demuestra que el daño es crónico.', correcta: false, retro: 'La fosfatasa no mide el tiempo del daño. Habla de la salida de la bilis.' },
        { texto: 'Porque con la fosfatasa alta la persona ya no corre peligro.', correcta: false, retro: 'Los patrones colestásicos también se remiten. Solo que la bilirrubina no se interpreta igual.' },
        { texto: 'Porque así la ictericia se debe a la falla y no a un tapón.', correcta: true, retro: 'Si la bilis está atascada, la bilirrubina sube aunque el hígado trabaje. La ley busca al hígado que ya no da abasto.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 6, titulo: 'Mira el diclofenaco con otros ojos', texto: 'Busca en la monografía qué dice del hígado y qué síntomas pide vigilar.', boton: 'Ver diclofenaco', ruta: '/vademecum/diclofenaco' },
    { titulo: 'Un caso de tuberculosis', texto: 'Varios fármacos con riesgo para el hígado en la misma persona. Decide qué vigilar.', boton: 'Resolver el caso', ruta: '/casos-clinicos/tuberculosis' },
  ],
  ejemploResuelto: {
    titulo: 'Isidro y el antiinflamatorio',
    enunciado: 'Isidro afina pianos y toma nimesulida desde hace cinco semanas, comprada sin fórmula. Tiene náusea y cansancio. Trae exámenes: ALT 492, con límite de 41. Fosfatasa alcalina 208, con límite de 104. Bilirrubina 1,1 mg/dL. INR 1,0. No está amarillo. ¿Qué patrón tiene, cumple la ley de Hy y qué haces?',
    pasos: [
      { titulo: 'ALT en veces', accion: '492 entre 41 es **12**.', porque: 'Pasa de cinco veces el límite: ya es una lesión clara [1].' },
      { titulo: 'Fosfatasa en veces', accion: '208 entre 104 es **2**.', porque: 'También está comprometida, aunque menos.' },
      { titulo: 'Índice R', accion: '12 entre 2 es **6**: hepatocelular.', porque: 'Está por encima de 5, pero cerca. Podría volverse mixto en unos días [1].' },
      { titulo: 'Ley de Hy', accion: '**No la cumple**: la bilirrubina es normal.', porque: 'Hoy el hígado todavía saca la bilirrubina. Eso puede cambiar, y por eso se repite el examen.' },
    ],
    conclusion: 'Le pides que no tome más nimesulida, porque la compró por su cuenta y es la sospechosa. Lo remites a consulta el mismo día y le explicas cuándo ir directo a urgencias: ojos amarillos, orina oscura, confusión o sangrado. Escribes la fecha de inicio, la dosis y los resultados con sus límites.',
  },
  practica: {
    titulo: 'La hoja de Tiburcio', objetivo: [2, 3, 4],
    enunciado: 'Tiburcio fabrica escobas en Aguadas. Le pica todo el cuerpo desde hace una semana y tiene la orina oscura. ALT 205, con límite de 41. Fosfatasa alcalina 390, con límite de 130. Bilirrubina 4,2 mg/dL. Dice que no toma nada. Cuando preguntas por los últimos seis meses, recuerda un antibiótico para una muela. Lo terminó hace tres semanas.',
    preguntas: [
      'Calcula el índice R y di el patrón.',
      '¿Se le aplica la ley de Hy?',
      '¿Descartas el antibiótico porque ya lo terminó? ¿Qué haces hoy?',
    ],
    pistas: [
      'Divide cada enzima entre su propio límite antes de compararlas.',
      'Mira cuántas veces está elevada la fosfatasa.',
      'Recuerda que el calendario de una DILI puede empezar después de la última dosis.',
    ],
    solucion: [
      '**El índice.** 205 entre 41 es 5. 390 entre 130 es 3. 5 entre 3 da **1,7**: colestásico. Encaja con la rasquiña.',
      '**La ley de Hy.** No. La fosfatasa está tres veces por encima, y la ley pide menos de dos. No es la herramienta para leer su riesgo.',
      '**El antibiótico.** No se descarta. Hay fármacos que muestran el daño semanas después de terminar [1]. Averiguas cuál fue, la dosis y las fechas exactas.',
      '**Hoy.** Lo remites, porque tiene ictericia. Necesita una ecografía para descartar un cálculo y exámenes de coagulación. Le pides que no se automedique para la rasquiña.',
      'Si te dio 0,5, dividiste 205 entre 390 sin usar los límites. El patrón salió igual por suerte; con otros números no saldría.',
    ],
  },
  caso: {
    titulo: 'La urgencia mal nombrada', objetivo: [1, 3],
    contexto: 'Encarnación toma terbinafina hace cinco semanas. ALT 180, con límite de 40. Fosfatasa 480, con límite de 120. Bilirrubina 5 mg/dL, INR 1,0. Un colega te escribe: «Cumple la ley de Hy: ALT de más de tres veces y bilirrubina alta. Díganle a la familia que se prepare para un trasplante».',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que tiene razón: con esos dos datos basta para la ley de Hy.', correcta: false, retro: 'Falta el tercero. La fosfatasa está cuatro veces por encima, y la ley no se aplica así [1].' },
      { texto: 'Que es colestásica: la ley no aplica, pero se remite hoy.', correcta: true, retro: '4,5 entre 4 da un R de 1,1. El pronóstico no se lee con la ley de Hy. Aun así, la ictericia exige suspender el sospechoso y estudiarla hoy.' },
      { texto: 'Que es colestásica, así que puede esperar al control del mes.', correcta: false, retro: 'Que la ley no aplique no vuelve leve el cuadro. Una ictericia por fármacos no espera un mes, y además falta descartar una obstrucción.' },
      { texto: 'Que la terbinafina es tópica y no puede llegar al hígado.', correcta: false, retro: 'La terbinafina de tabletas sí llega y puede causar una colestasis. Confirma la presentación, pero cinco semanas de tratamiento encajan.' },
    ],
  },
  errores: [
    { error: 'Comparar ALT y fosfatasa sin dividirlas por su límite.', correccion: 'Cada una tiene su regla. Primero se convierten a veces por encima del límite y luego se dividen [1].' },
    { error: 'Pensar que un índice R alto es un pronóstico malo.', correccion: 'El índice solo clasifica. La gravedad la marcan la bilirrubina, el INR y el estado de la persona.' },
    { error: 'Aplicar la ley de Hy a cualquier ictericia.', correccion: 'Solo vale para el patrón hepatocelular, con fosfatasa por debajo de dos veces el límite [1].' },
    { error: 'Descartar un fármaco porque ya se terminó o porque «lo ha tomado siempre».', correccion: 'La lesión puede aparecer semanas después de la última dosis, y algunos fármacos tardan más de un año.' },
    { error: 'Suspender una estatina por una elevación leve de las enzimas.', correccion: 'Suele ser pasajera y bajar sola [1]. Se avisa al médico y se repite el examen; no se retira un tratamiento útil por reflejo.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En qué se diferencian el daño directo y el idiosincrásico?', respuesta: 'El directo depende de la dosis y es predecible. El idiosincrásico le ocurre a pocas personas con dosis correctas y no se puede anticipar.' },
    { objetivo: 2, pregunta: 'ALT 400 con límite de 40 y fosfatasa 240 con límite de 120. ¿Cuál es el índice R?', respuesta: '400 entre 40 es 10. 240 entre 120 es 2. 10 entre 2 es 5: hepatocelular.' },
    { objetivo: 3, pregunta: '¿Cuáles son las tres condiciones de la ley de Hy?', respuesta: 'ALT de más de tres veces el límite, bilirrubina mayor de 2,5 mg/dL y fosfatasa por debajo de dos veces el límite.' },
    { objetivo: 3, pregunta: '¿Qué síntoma domina en la lesión colestásica?', respuesta: 'La rasquiña, junto con orina oscura y materia fecal pálida.' },
    { objetivo: 4, pregunta: 'Nombra cuatro fármacos de uso común en la lista de América Latina.', respuesta: 'Por ejemplo, amoxicilina con ácido clavulánico, nitrofurantoína, diclofenaco e ibuprofeno.' },
  ],
  resumen: [
    'El daño es **directo**, **idiosincrásico** o **indirecto**. El idiosincrásico ocurre con la dosis correcta y no es culpa de la persona.',
    '**Índice R**: veces de ALT entre veces de fosfatasa. Desde **5**, hepatocelular; hasta **2**, colestásico; en medio, mixto [1,2].',
    '**Ley de Hy**: ALT alta con ictericia y fosfatasa baja. Entre 8 y 20 de cada 100 terminan mal: se remite hoy [1].',
    'Pregunta por **los últimos seis meses**, con plantas, suplementos y tratamientos ya terminados.',
  ],
  referencias: [AASLD, RUCAM, DELEMOS, BJORNSSON],
  keywords: [
    'DILI', 'lesión hepática inducida por medicamentos', 'índice R', 'calcular índice R', 'ley de Hy', 'patrón hepatocelular', 'patrón colestásico',
    'hepatotoxicidad por fármacos', 'isoniazida hepatotoxicidad', 'terbinafina hígado', 'diclofenaco hígado', 'hepatotoxicidad idiosincrásica',
    'farmacovigilancia', 'farmacología gastrointestinal',
  ],
};
