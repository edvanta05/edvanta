/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): Gould 2024 y Gasca-Salas 2021 (imágenes),
 *     Rusch 2023 (levodopa y proteínas) y las fichas de fenitoína, diazepam y
 *     loperamida en DailyMed (Estados Unidos).
 *   Solo resumen: Pardridge 2005, Abbott 2010, Chen 2003 (ratones y células),
 *     Kubo 2011, Tashiro 2004, 2008 y 2009, Theunissen 2006, Verster 2004,
 *     Sadeque 2000, Skarke 2003, Wu 2022, Breuil 2022 (ratas), Nutt 1984, Burt 2000 y van
 *     Noord 2010.
 *
 * El «98 % de las moléculas pequeñas no pasa» es un cálculo de Pardridge muy
 * repetido y discutido: la clase lo presenta como estimación de un autor.
 * La gráfica reúne tres estudios japoneses pequeños con la misma técnica (PET
 * con doxepina marcada); no es una comparación directa y se dice en la nota.
 * Wilmer y los demás pacientes son ficticios. El ejemplo de la fenitoína usa
 * una cuenta propia: 10 % y 25 % de 12 microgramos por mililitro.
 */
import {
  ABBOTT, BREUIL, BURT, CHEN, FDIAZ, FFENI, FLOPE, GASCA, GOULD, KUBO, NUTT, PARDRIDGE, RUSCH,
  SADEQUE, SKARKE, TASHIRO04, TASHIRO08, TASHIRO09, THEUNISSEN, VANNOORD, VERSTER, WU,
} from './fuentes.mjs';

export default {
  titulo: 'Barrera hematoencefálica y farmacocinética en el SNC',
  estiloCitas: 'vancouver',
  duracion: 24,

  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Ya sabes qué toca un fármaco. Falta algo igual de importante: saber si llega. El cerebro tiene portería, y el portero es exigente. Hoy vas a conocer sus reglas, y con ellas vas a poder explicar por qué una pastilla para la alergia da sueño y otra no.',
  },
  objetivo: 'Al final de esta clase vas a entender quién entra al cerebro, quién se queda afuera y qué cosas cambian las reglas. Con eso podrás escoger, explicar y sospechar mejor.',
  gancho: {
    titulo: 'El semáforo de la calle 72',
    texto: 'Wilmer maneja taxi de noche en Barranquilla. Tiene rinitis, y su cuñada le dio unas pastillas de clorfeniramina. Funcionaron: dejó de estornudar. Pero anoche, en el semáforo de la calle 72, lo despertó el pito del carro de atrás. No recuerda cuándo se le cerraron los ojos. Llega a la farmacia asustado y te pregunta algo muy bueno: «¿No hay una que sea para la nariz y no para la cabeza?».',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/barrera-abierta-con-ultrasonido-resonancia.webp', ancho: 652, alto: 956,
      alt: 'Cuatro imágenes de resonancia de un lado de la cabeza. En las dos de la izquierda, una flecha roja señala una mancha clara. En las dos de la derecha, la mancha ya no se ve.',
      pie: 'La barrera del cerebro abierta y vuelta a cerrar, en una persona con párkinson y demencia. A la izquierda («post»), justo después de aplicarle ultrasonido: el contraste se filtró y dejó una mancha clara donde apunta la flecha. A la derecha («24hr»), un día después: ya no se filtra [1]. Es un estudio inicial con cinco personas. Sirvió para mostrar que se puede, no para demostrar que cure algo.',
      credito: { fuente: 'Gasca-Salas C, Fernández-Rodríguez B, Pineda-Pardo JA, et al. Nat Commun. 2021;12:779, figura 2', url: 'https://doi.org/10.1038/s41467-021-21022-9', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/capilar-cerebral-uniones-estrechas.webp', ancho: 745, alto: 200,
      alt: 'Cuatro cortes en gris de la pared de un capilar. En el primero, una línea oscura y pareja une dos células. En los otros tres, puntas de flecha señalan líneas más claras y separadas.',
      pie: 'La costura entre dos células de la pared de un capilar cerebral humano. En el primer cuadro («non-sonicated») está intacta: oscura y sin huecos. En los otros se aplicó ultrasonido, y las puntas de flecha marcan dónde quedó menos apretada. «L» es el interior del vaso, «E» la célula de la pared y «RBC» un glóbulo rojo [6]. El tejido se tomó cerca de tumores operados: no es un cerebro sano.',
      credito: { fuente: 'Gould A, Luan Y, Hou Y, et al. JCI Insight. 2024;10(4):e187328, figura 4', url: 'https://doi.org/10.1172/jci.insight.187328', licencia: 'CC BY 4.0', cambios: 'Recorte: se muestra solo la fila C.' },
    },
  ],

  activacion: [
    { pregunta: 'La loperamida es un opioide. Entonces, ¿por qué quien la toma para la diarrea no queda dormido?', respuesta: 'Porque una bomba de la barrera la saca del cerebro apenas intenta entrar, y además se absorbe poco. En la parte del portero verás qué pasa cuando esa bomba se bloquea.' },
    { pregunta: '¿Qué crees que puede competir con la levodopa para entrar al cerebro: un café, un pedazo de carne o un vaso de agua?', respuesta: 'La carne. Sus proteínas se deshacen en aminoácidos, y algunos usan la misma puerta que la levodopa. Lo vemos en el ejemplo resuelto.' },
  ],

  objetivos: [
    'Describir de qué está hecha la barrera hematoencefálica y qué deja pasar.',
    'Explicar por qué unos antihistamínicos dan sueño y otros casi no.',
    'Predecir qué ocurre cuando se bloquea la glicoproteína P o se compite por un transportador.',
    'Interpretar un nivel de fenitoína cuando la albúmina está baja.',
    'Aconsejar a quien conduce y necesita un medicamento que puede dar sueño.',
  ],

  conceptos: [
    { icono: 'ShieldCheck', termino: 'Barrera hematoencefálica', definicion: 'La pared de los capilares del cerebro, con células cosidas entre sí y bombas que vigilan. Separa la sangre del tejido cerebral [2].' },
    { icono: 'Droplet', termino: 'Lipofílico', definicion: 'Que se disuelve bien en grasa. Las membranas de las células son grasosas, así que estos fármacos las cruzan con más facilidad.' },
    { icono: 'DoorOpen', termino: 'Glicoproteína P', definicion: 'Una bomba que reconoce muchos fármacos y los devuelve a la sangre. En la barrera funciona como portero [3].' },
    { icono: 'Shuffle', termino: 'Transportador de entrada', definicion: 'Una puerta para moléculas que el cerebro necesita, como la glucosa o los aminoácidos. Algunos fármacos se cuelan por ella.' },
    { icono: 'Percent', termino: 'Fracción libre', definicion: 'La parte del fármaco que no va pegada a las proteínas de la sangre. Es la que puede salir del vaso y actuar.' },
  ],

  mapa: {
    centro: '¿Llega al cerebro?',
    ramas: [
      { titulo: 'Entra', icono: 'DoorOpen', nodos: ['Pequeño y graso', 'Con puerta propia', 'Fracción libre'] },
      { titulo: 'Lo sacan', icono: 'RefreshCw', nodos: ['Glicoproteína P', 'Loratadina', 'Loperamida'] },
      { titulo: 'Cambia la regla', icono: 'Shuffle', nodos: ['Bomba bloqueada', 'Proteínas de la comida', 'Albúmina baja', 'Barrera dañada'] },
      { titulo: 'Se nota en', icono: 'Eye', nodos: ['Sueño al conducir', 'Efecto que se apaga', 'Nivel que engaña'] },
    ],
  },

  secciones: [
    {
      titulo: 'Una pared sin rendijas',
      parrafos: [
        'En casi todo el cuerpo, los capilares son como una reja. Entre una célula y otra quedan rendijas, y por ahí se escapan el agua y muchas moléculas. En el cerebro no. Allí las células de la pared están cosidas con uniones muy apretadas, y para entrar hay que atravesar la célula misma [2].',
        '¿Por qué tanto cuidado? Porque las neuronas hablan con cantidades minúsculas de sustancias. Un desayuno cambia la sangre por completo. Si ese desorden pasara directo al cerebro, sería como intentar conversar en medio de una papayera.',
        'El precio lo paga la farmacología. Un investigador muy citado calculó que más del 98 % de las moléculas pequeñas no llega al cerebro, y que las grandes casi nunca lo hacen [4]. Es una estimación, no un censo. Pero la idea se sostiene: **entrar al cerebro es la excepción**.',
        'Eso explica muchas rarezas. Para el Parkinson no se da dopamina, porque no pasa. Se da levodopa, que sí pasa y adentro se convierte [5].',
      ],
    },
    {
      titulo: 'Tres maneras de entrar',
      parrafos: [
        'La primera es disolverse. La pared es grasosa, así que un fármaco pequeño y amigo de la grasa la atraviesa sin pedir permiso. El diazepam es de esos: su ficha dice que él y sus derivados cruzan la barrera [7]. Los anestésicos de la próxima clase son todavía más rápidos.',
        'La segunda es tener puerta. El cerebro necesita aminoácidos y tiene una entrada para ellos. La levodopa se parece a un aminoácido y se cuela por ahí. Funciona, pero hay que hacer fila con los demás.',
        'La tercera es que la pared esté dañada. Una infección, un tumor o un golpe pueden abrirla. También se está probando abrirla a propósito, con ultrasonido, para que un medicamento alcance un punto preciso. Todavía es investigación.',
        'Hay una condición que vale para las tres. En la sangre, muchos fármacos viajan pegados a la albúmina, como pasajeros con cinturón. Solo cruza el que va suelto. Por eso dos personas con el mismo nivel total pueden tener efectos muy distintos.',
      ],
    },
    {
      titulo: 'El portero que devuelve',
      parrafos: [
        'Entrar no basta. En la pared trabaja una bomba llamada glicoproteína P. Reconoce a muchos fármacos en pleno cruce y los devuelve a la sangre. No los destruye. Simplemente les dice: usted, para afuera.',
        'Aquí está la respuesta para Wilmer. En ratones sin esa bomba, la loratadina y la cetirizina se acumularon mucho más en el cerebro. Con la difenhidramina y la hidroxizina no cambió nada: a ellas la bomba no las reconoce [8]. Unas tienen portero. Las otras pasan derecho.',
        'En personas también se ha mirado. Con un examen de imagen se puede contar cuántos receptores de histamina quedan tapados en el cerebro. Una dosis de dexclorfeniramina, que es la forma activa de la clorfeniramina, tapó el 53 %. Una de loratadina, el 12 % [9]. Con fexofenadina no se detectó casi nada [10].',
        'La histamina ayuda a mantenernos despiertos. Quien le tapa la mitad de los receptores a un taxista le está apagando media lámpara. La nariz se cura igual. El cerebro no tenía por qué enterarse.',
      ],
    },
    {
      titulo: 'Cuando alguien distrae al portero',
      parrafos: [
        'La loperamida es un opioide potente, y aun así se usa para la diarrea sin que nadie se quede dormido. Se absorbe poco, y lo que llega a la barrera se devuelve.',
        'Un grupo de investigadores hizo una pregunta incómoda: ¿y si bloqueamos la bomba? A ocho voluntarios sanos les dieron loperamida sola, y respiraron normal. Luego se la dieron con quinidina, que frena la glicoproteína P. Entonces la respiración se deprimió. El nivel de loperamida en la sangre no lo explicaba [3]. No había más fármaco. Había menos portero.',
        'Otro grupo repitió la prueba con veinte voluntarios. A ellos se les achicaron las pupilas, una señal clásica de los opioides. Pero esta vez la loperamida en la sangre también se duplicó [12]. O sea que la quinidina no solo distrae al portero del cerebro. También deja que el intestino absorba más. Las dos cosas empujan hacia el mismo lado.',
        'Esto no es una curiosidad. Hay personas que toman cantidades enormes de loperamida, a veces con algo que le ayude a entrar al cerebro, para calmar una abstinencia. El riesgo que más mata ahí no está en la cabeza sino en el corazón: arritmias y desmayos sin explicación [13]. Su etiqueta en Estados Unidos lo advierte: tomar más de lo indicado puede causar problemas graves del corazón o la muerte [14].',
        'Quedarse afuera tampoco vuelve inocente a un fármaco. La domperidona se queda más tiempo del otro lado de la barrera que la metoclopramida, según un estudio en ratas [15], y por eso altera menos el movimiento. Pero en un estudio holandés, a dosis de más de 30 mg al día se asoció con más muertes súbitas del corazón [16]. La barrera protege el cerebro. No protege todo lo demás.',
      ],
    },
    {
      titulo: 'Un nivel normal que engaña',
      parrafos: [
        'Ahora mira la sangre. La fenitoína viaja pegada a la albúmina, y solo queda libre cerca de una décima parte. El laboratorio casi siempre mide todo junto, lo pegado y lo suelto. Mientras la albúmina sea normal, no importa.',
        'Cuando baja, sí importa. Hay menos asientos en el bus, y más pasajeros van de pie. El total puede verse perfecto, pero la parte suelta, la que entra al cerebro, está alta. En un hospital de Estados Unidos midieron las dos en más de cien personas. En tres de cada diez, el resultado total y el libre no contaban la misma historia [17].',
        'Por eso la ficha pide guiarse por la fracción libre cuando hay albúmina baja, enfermedad del hígado o del riñón [18]. Si ves a alguien mareado, con la mirada temblorosa y un nivel «normal», pregunta por la albúmina. **Un número tranquilo no descarta una intoxicación.**',
      ],
    },
    {
      titulo: 'Lo que se llevó Wilmer',
      parrafos: [
        'Wilmer hizo la pregunta correcta, y ahora tienes la respuesta. Sí hay medicamentos para la nariz que casi no llegan a la cabeza. La diferencia no está en la fuerza. Está en la portería.',
        'El químico farmacéutico no se quedó en cambiar una caja por otra. Primero preguntó desde cuándo tenía la rinitis, si roncaba, si dormía de día y qué más tomaba. Un taxista que cabecea puede tener también apnea del sueño, y eso no lo arregla ningún antihistamínico.',
        'Después le explicó lo de la fila y el portero, con esas palabras. En un simulador, voluntarios sanos con dexclorfeniramina se salieron más veces del carril. Y no se sentían más dormidos que los otros [20]. Wilmer se quedó callado un momento. Eso era lo que le había pasado: él se sentía bien.',
        '¿Y no se acostumbra uno? Algo. En una prueba en carretera, el efecto se notó el primer día y al octavo ya no [21]. Otra revisión encontró que, aun con el uso diario, los antihistamínicos viejos siguen afectando [22]. Los estudios no coinciden del todo, y nadie debería averiguarlo con pasajeros atrás.',
        'Esa noche no salió a trabajar. Se llevó un antihistamínico de los que tienen portero, con la recomendación de probarlo en casa antes de conducir. Y se llevó una cita médica, por los ronquidos.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Lo que puede pasarle a un fármaco en la pared',
      alt: 'Un fármaco que va por la sangre puede disolverse en la pared, usar una puerta, ser devuelto por una bomba o quedarse pegado a la albúmina.',
      origen: 'Fármaco en la sangre',
      nodos: [
        { icono: 'Droplet', titulo: 'Se disuelve', efecto: 'Pasa solo', texto: 'Es pequeño y amigo de la grasa. Ejemplo: diazepam [7].', tono: 'bien' },
        { icono: 'DoorOpen', titulo: 'Usa una puerta', efecto: 'Pasa haciendo fila', texto: 'Se parece a algo que el cerebro necesita. Ejemplo: levodopa [5].', tono: 'bien' },
        { icono: 'RefreshCw', titulo: 'Lo devuelven', efecto: 'Entra y sale', texto: 'La glicoproteína P lo reconoce. Ejemplos: loperamida y cetirizina.', tono: 'alerta' },
        { icono: 'Lock', titulo: 'Va pegado', efecto: 'No cruza', texto: 'Sigue unido a la albúmina hasta que se suelte. Ejemplo: fenitoína.', tono: 'normal' },
      ],
      resultado: 'Solo lo que cruza y se queda puede actuar en el cerebro.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Receptores de histamina tapados en el cerebro por una dosis',
      alt: 'La hidroxizina tapó cerca del 68 % de los receptores y la dexclorfeniramina el 53 %. La cetirizina de 20 mg, el 25 %; la de 10 mg, el 13 %; la loratadina, el 12 %; la fexofenadina, casi nada.',
      eje: 'Porcentaje de receptores H1 ocupados en la corteza, medido por imagen',
      barras: [
        { etiqueta: 'Hidroxizina 30 mg', valor: 67.6, rotulo: '67,6 %', tono: 'alto' },
        { etiqueta: 'Dexclorfeniramina 2 mg', valor: 53, rotulo: '53,0 %', tono: 'alto' },
        { etiqueta: 'Cetirizina 20 mg', valor: 25.2, rotulo: '25,2 %', tono: 'alerta' },
        { etiqueta: 'Cetirizina 10 mg', valor: 12.6, rotulo: '12,6 %', tono: 'bien' },
        { etiqueta: 'Loratadina 10 mg', valor: 11.7, rotulo: '11,7 %', tono: 'bien' },
        { etiqueta: 'Fexofenadina 120 mg', valor: 0, rotulo: 'casi 0 %', tono: 'bien' },
      ],
      nota: 'Son tres estudios con pocos voluntarios jóvenes, hechos con la misma técnica pero no al mismo tiempo. Entre una persona y otra hubo mucha diferencia.',
      fuente: 'Kubo 2011 y Tashiro 2004 y 2009 [9-11].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Loperamida por cajas: una señal para conversar',
      texto: 'Alguien que compra mucha loperamida, o vuelve cada pocos días, puede estar tratando una abstinencia de opioides. Pregunta sin juzgar. Si hay desmayos o palpitaciones, es urgencia. Si no, hay tratamiento para la dependencia, y tu farmacia puede ser la puerta.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Qué puede cambiar la cantidad que llega al cerebro',
      alt: 'Tabla con cinco situaciones que cambian la llegada de un fármaco al cerebro, un ejemplo de cada una y lo que se hace.',
      columnas: ['Lo que cambia', 'Ejemplo', 'Lo que haces'],
      filas: [
        ['Se bloquea la bomba', 'Quinidina con loperamida [3]', 'Revisar la lista antes de cualquier fármaco que dependa de la bomba'],
        ['Se compite por la puerta', 'Levodopa con una comida rica en proteína [19]', 'Separar la dosis de la comida, si el médico está de acuerdo'],
        ['Baja la albúmina', 'Fenitoína en una persona desnutrida o con falla renal [18]', 'Pedir nivel libre'],
        ['Sube la dosis', 'Cetirizina de 10 a 20 mg [11]', 'Avisar que el doble de dosis puede dar más sueño'],
        ['La pared se daña', 'Infección, tumor o golpe', 'Vigilar efectos en el SNC de fármacos que antes no los daban'],
      ],
    },
  ],

  pausas: [
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una mamá pregunta por qué la hidroxizina durmió a su hijo y la loratadina no, «si las dos son para la alergia». ¿Qué le dices?',
      opciones: [
        { texto: 'Que la hidroxizina entra fácil al cerebro y la loratadina casi siempre es devuelta en la entrada.', correcta: true, retro: 'Las dos bloquean la histamina. Lo que cambia es si alcanzan el cerebro, donde la histamina nos mantiene despiertos.' },
        { texto: 'Que la hidroxizina es más fuerte, y por eso además le va a quitar mejor la alergia.', correcta: false, retro: 'El sueño no mide la fuerza contra la alergia. Solo muestra que el fármaco llegó al cerebro.' },
        { texto: 'Que la loratadina actúa en otro receptor, uno que solo se encuentra en la nariz y la piel.', correcta: false, retro: 'Es el mismo receptor H1. La diferencia está en la barrera, no en la diana.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Un paciente con cirrosis y albúmina baja toma fenitoína. Está tambaleante. El nivel total salió «dentro del rango». ¿Qué propones?',
      opciones: [
        { texto: 'Descartar la fenitoína, porque el nivel normal prueba que el mareo viene de otra parte.', correcta: false, retro: 'El nivel total no prueba eso cuando la albúmina está baja. La parte libre puede estar alta.' },
        { texto: 'Subir la dosis, porque con cirrosis el cuerpo elimina la fenitoína más rápido.', correcta: false, retro: 'Es al contrario: el hígado enfermo la elimina peor. Subirla puede agravar el cuadro.' },
        { texto: 'Avisar hoy al médico y pedir el nivel libre, que es la parte que llega al cerebro.', correcta: true, retro: 'La ficha lo pide en esta situación. Y los síntomas pesan más que un número que puede engañar.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 4, titulo: 'Ten a mano la ficha de la loperamida', texto: 'Dosis máxima, interacciones y señales de alarma para cuando alguien pida varias cajas.', boton: 'Ver loperamida', ruta: '/vademecum/loperamida' },
    { titulo: '¿Y si el sueño no es por la pastilla?', texto: 'Un caso para reconocer la apnea del sueño detrás de alguien que cabecea.', boton: 'Resolver el caso', ruta: '/casos-clinicos/apnea-del-sueno' },
  ],

  ejemploResuelto: {
    titulo: 'La levodopa y los huevos del desayuno',
    enunciado: 'Doña Blanca tiene 70 años y párkinson. Vive en Tunja. Toma la levodopa con el desayuno: huevos, queso y un vaso de leche. Dice que la de las once le funciona, pero la de las siete «no agarra» y pasa la mañana lenta. Su esposo quiere saber si le vendieron una caja mala.',
    pasos: [
      { titulo: 'Compara las dos dosis', accion: 'Es la misma caja y la misma tableta. Lo que cambia es el plato: a las siete hay mucha proteína, y a las once solo toma un tinto.', porque: 'Si el producto fuera malo, fallarían las dos.' },
      { titulo: 'Recuerda la puerta', accion: 'Le cuentas que las proteínas se vuelven aminoácidos, y que varios usan la misma entrada al cerebro que la levodopa [5].', porque: 'Es una fila. Mientras más aminoácidos lleguen, más espera la levodopa.' },
      { titulo: 'Busca la prueba', accion: 'Recuerdas un estudio pequeño, de nueve personas. Con la levodopa puesta en la vena, una comida rica en proteína le quitó el efecto, aunque el nivel en la sangre no bajó [19].', porque: 'Eso muestra que el tropiezo también está en la entrada al cerebro, y no solo en el estómago.' },
      { titulo: 'Propón algo que se pueda hacer', accion: 'Llamas al neurólogo para sugerir la tableta 30 minutos antes del desayuno o dos horas después, como recomienda una revisión [5]. Pides que no quite la proteína del día.', porque: 'Las dietas muy bajas en proteína tienen poca evidencia y pueden hacerle perder peso.' },
      { titulo: 'Acuerda cómo sabrán si sirvió', accion: 'Le das una hoja para anotar durante una semana la hora de la tableta, la del desayuno y cuándo se siente suelta.', porque: 'Si a ella le da náusea en ayunas o no mejora, el médico necesita ese registro para decidir.' },
    ],
    conclusion: 'La caja estaba buena. La tableta estaba haciendo fila detrás de los huevos.',
  },

  practica: {
    titulo: 'El nivel de don Fermín', objetivo: 4,
    enunciado: 'Don Fermín tiene 66 años y está hospitalizado en Neiva por una infección. Toma fenitoína. Desde ayer arrastra las palabras y los ojos se le mueven solos. El nivel total es de 12 microgramos por mililitro. El rango que cita la ficha es de 10 a 20 para el total y de 1 a 2 para la fracción libre [18]. La albúmina está muy baja. El laboratorio informa una fracción libre del 25 %.',
    preguntas: ['Si la fracción libre fuera la habitual, cerca del 10 %, ¿cuánto tendría suelto?', '¿Cuánto tiene suelto en realidad?', '¿Qué le dices al equipo?'],
    pistas: ['Multiplica el nivel total por la fracción libre. El 10 % es 0,10.', 'Compara cada resultado con el rango libre, que va de 1 a 2.'],
    solucion: [
      '**Lo habitual:** 12 por 0,10 da 1,2 microgramos por mililitro. Estaría dentro del rango libre.',
      '**Lo real:** 12 por 0,25 da 3 microgramos por mililitro. Es una vez y media el límite alto.',
      '**Lo que dices:** el total de 12 parece normal, pero la parte que llega al cerebro está alta, y los síntomas encajan. Sugieres revisar la dosis hoy y vigilar con el nivel libre.',
      'Y no olvidas lo demás. Una persona infectada que habla enredado también puede tener un derrame o una infección en el cerebro. El nivel ayuda, no reemplaza el examen.',
    ],
  },

  caso: {
    titulo: 'Seis cajas de loperamida', objetivo: [3, 5],
    contexto: 'Un hombre de unos 30 años pide seis cajas de loperamida. Es la tercera vez este mes. Está pálido, suda y no quiere hablar de diarrea. Le preguntas si se ha sentido mal, y admite que el martes se desmayó en el baño. Cuenta que dejó «unas pastillas para la espalda» hace dos semanas. Afuera lo espera un amigo.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le vendo dos cajas en vez de seis y le explico cuál es la dosis máxima al día.', correcta: false, retro: 'Vender menos no resuelve un desmayo que ya ocurrió. Puede tener una arritmia en este momento.' },
      { texto: 'Me niego a vender y le digo que ese comportamiento es un delito y lo voy a reportar.', correcta: false, retro: 'Se va, consigue las cajas en otra parte y no vuelve a pedir ayuda. Pierdes la única oportunidad de hoy.' },
      { texto: 'Le recomiendo sales de rehidratación y que consulte si la diarrea sigue el fin de semana.', correcta: false, retro: 'Él no ha hablado de diarrea. El desmayo, las compras repetidas y las pastillas que dejó cuentan otra historia.' },
      { texto: 'No se la vendo, le explico el riesgo para el corazón y lo acompaño a llegar a urgencias ya.', correcta: true, retro: 'Un desmayo con dosis altas de loperamida necesita un electrocardiograma hoy. Hablar sin juzgar aumenta la posibilidad de que acepte ir.' },
    ],
  },

  errores: [
    { error: 'Creer que el antihistamínico que da sueño «es más fuerte».', correccion: 'El sueño indica que entró al cerebro. La hidroxizina tapa cerca del 68 % de los receptores de allí, y nada de eso mejora la nariz [11].' },
    { error: 'Decirle a alguien que puede conducir porque «no se siente dormido».', correccion: 'En el simulador, los voluntarios se salieron del carril sin notar más sueño [20]. La sensación no es una buena medida.' },
    { error: 'Tranquilizarse con un nivel total de fenitoína cuando la albúmina está baja.', correccion: 'Pide el nivel libre. En esa situación el total puede verse normal y la parte activa estar alta [18].' },
    { error: 'Pensar que un fármaco que no llega al cerebro es inofensivo.', correccion: 'La loperamida en exceso daña el corazón [13]. La barrera solo cuida un lado.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿En qué se diferencia un capilar del cerebro de los del resto del cuerpo?', respuesta: 'Sus células están cosidas con uniones muy apretadas. Casi todo tiene que atravesar la célula, y allí hay bombas que devuelven muchos fármacos.' },
    { objetivo: 3, pregunta: '¿Por qué la quinidina hizo que la loperamida deprimiera la respiración?', respuesta: 'Porque bloqueó la glicoproteína P. La loperamida que antes era devuelta entró al cerebro.' },
    { objetivo: 3, pregunta: '¿Qué tiene que ver un desayuno con huevos y la levodopa?', respuesta: 'Los aminoácidos de la proteína compiten con la levodopa por la misma puerta, en el intestino y en la barrera. Puede llegar menos al cerebro.' },
    { objetivo: 4, pregunta: '¿Cuándo no basta el nivel total de fenitoína?', respuesta: 'Cuando la albúmina está baja, o hay enfermedad del hígado o del riñón. Entonces se pide el nivel libre.' },
    { objetivo: 5, pregunta: 'Un conductor empieza un antihistamínico. ¿Qué le aconsejas?', respuesta: 'Uno que casi no entre al cerebro, a la dosis usual, probado primero en casa. Y que no se fíe de sentirse despierto.' },
  ],

  resumen: [
    'La barrera cose las células de los capilares y vigila con bombas. Entrar es la excepción.',
    'Se entra por tres caminos: disolverse en grasa, usar una puerta o encontrar la pared dañada.',
    '**La glicoproteína P devuelve fármacos.** Si algo la bloquea, un opioide para la diarrea puede llegar al cerebro [3].',
    'Solo la fracción libre cruza. Con albúmina baja, un nivel total normal puede engañar.',
    'Para quien conduce, escoge el antihistamínico que tiene portero.',
  ],

  referencias: [
    GASCA, ABBOTT, SADEQUE, PARDRIDGE, RUSCH, GOULD, FDIAZ, CHEN, KUBO, TASHIRO04, TASHIRO09,
    SKARKE, WU, FLOPE, BREUIL, VANNOORD, BURT, FFENI, NUTT, TASHIRO08, THEUNISSEN, VERSTER,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'capacitación en farmacología', 'barrera hematoencefálica',
    'glicoproteína P', 'antihistamínicos y sueño', 'antihistamínicos para conductores', 'loperamida y corazón', 'levodopa y proteínas', 'fenitoína libre y albúmina',
  ],
};
