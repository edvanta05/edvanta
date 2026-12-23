/**
 * Graciliano y las demás personas de esta clase son ficticias.
 *
 * Fuentes abiertas el 22 y el 23-dic-2026 desde PubMed y PubMed Central.
 *   Texto completo: Awdishu 2025 (KDIGO 2024), Kanbay 2026 y Zeniodi 2026 (qué piden las guías), Hemachandra 2018, Naseem
 *     2026, Chen CY 2025, Van Oosbree 2026, Wei 2021 y Ruepp 2021.
 *   Solo el resumen: Sica 2005, RENAAL 2001, ONTARGET 2008, Fralick 2014, Crellin 2018, Juurlink 2004, Bisogni 2016,
 *     Kaukonen 1998 y Bullo 2012.
 *   NO se pudieron abrir la ficha técnica, la consulta del INVIMA ni los originales de ESC 2024 y AHA/ACC 2025. La dosis de
 *     25 mg y lo que se dice del hígado y de la ficha salen de la monografía del vademécum del sitio.
 *
 * Donde las fuentes no coinciden, la clase lo dice:
 *   Hígado: Sica no pide ajuste en daño leve; la monografía pide considerar una dosis menor.
 *   Trimetoprim: Fralick vio más muertes súbitas; Crellin vio más potasio alto, pero no más muertes.
 *   Embarazo: Bullo es una revisión de casos publicados. No sirve para calcular qué tan frecuente es el daño.
 *   Litio: Juurlink encontró la asociación con IECA y diuréticos de asa. Con un ARA-II hay informes de caso.
 *
 * Cálculos propios:
 *   Losartán potásico, C22H22ClKN6O, 461 g por mol; potasio, 39,1. 39,1 / 461 = 8,5 %. En 100 mg hay unos 8,5 mg de potasio.
 *   Un vaso de agua de coco de 240 mL trae cerca de 600 mg (Hemachandra). 600 / 8,5 = unas 70 veces.
 *   Bullo: 13 % sin complicaciones, es decir, 87 % con alguna.
 */
import { AWDISHU, BISOGNI, BULLO, CHENLITIO, CRELLIN, FRALICK, HEMACHANDRA, JUURLINKLI, KANBAY, KAUKONEN, NASEEM, ONTARGET, RENAAL, RUEPP, SICA, VANOOSBREE, WEI, ZENIODI } from './fuentes.mjs';

export default {
  titulo: 'Ficha: Losartán potásico',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Abrimos las fichas de medicamentos en una playa del Chocó, con un hombre que abre cocos y que no entiende por qué le pesan las piernas. La respuesta está en su bolsa de medicinas y también en su puesto.' },
  objetivo: 'El objetivo de esta clase es que puedas entregar losartán sabiendo cómo se toma, qué gana con él un riñón con diabetes, de dónde puede venir un potasio peligroso y qué compañías obligan a llamar antes de entregar.',
  gancho: {
    titulo: 'Eso es pura agua',
    texto: 'Graciliano tiene sesenta y seis años y vende cocos frente al muelle de Nuquí. Llega arrastrando las chanclas y se sienta sin pedir permiso. «Véndame algo para la circulación, que desde ayer las piernas me pesan como si fueran de otro». Toma losartán de cien miligramos por la presión y por el azúcar, que ya le tocó el riñón. Hace dos semanas le agregaron espironolactona. ¿Ha cambiado algo en la comida? «Nada. Eso sí, con estos calores me tomo mis tres cocos al día. Pero eso no cuenta: es pura agua, y natural».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/caso-presion.webp', ancho: 1280, alto: 714,
      alt: 'Una mujer de bata le toma la presión en el brazo a un hombre sentado.',
      pie: 'La presión se ve en el tensiómetro. El potasio no. Con losartán hay que preguntar y pedir el examen.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/electro-con-potasio-muy-alto-en-persona-con-losartan.webp', ancho: 675, alto: 352,
      credito: { fuente: 'Naseem A, Schoenborn M, Scheidler J, et al. Clin Pract Cases Emerg Med. 2025;10(1):24–7, figura 1', url: 'https://doi.org/10.5811/cpcem.47943', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Electrocardiograma con ondas anchas y deformes. Con el potasio muy alto, el corazón pierde su dibujo normal.',
      pie: 'Electrocardiograma de una persona con enfermedad renal que tomaba losartán y había ingerido una cantidad muy alta de potasio. El examen marcó más de 10. Las ondas se ven anchas y falta la primera de cada latido, la onda P [9]. Es una urgencia que se trata en minutos.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/litio-en-sangre-dia-por-dia-con-telmisartan.webp', ancho: 750, alto: 407,
      credito: { fuente: 'Chen CY, Chang BJ, Chiu NM. Cureus. 2025;17(1):e77402, figura 3', url: 'https://doi.org/10.7759/cureus.77402', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Gráfico del litio en la sangre por días. Sube hasta el doble del máximo permitido y baja al suspenderlo.',
      pie: 'Litio en la sangre de una mujer que tomaba telmisartán, un pariente del losartán. La franja verde es el rango buscado, de 0,6 a 1,2. El día siete iba en 1,23. El día catorce llegó a 2,47, con el pulso en 33. Bajó al suspender el litio [14].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/liquido-amniotico-que-vuelve-al-suspender-olmesartan.webp', ancho: 800, alto: 480,
      credito: { fuente: 'Van Oosbree A, Larson T, Conley H, et al. AJP Rep. 2026;16(1):e54–8, figura 2', url: 'https://doi.org/10.1055/a-2816-0125', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Gráfico del líquido que rodea al bebé. Está en cero mientras la madre toma un sartán y vuelve a lo normal al suspenderlo.',
      pie: 'Líquido alrededor del bebé, semana a semana. En la semana veinticinco no había nada: la madre tomaba olmesartán, otro sartán, con dos diuréticos. Lo suspendió y dos semanas después el índice iba en 14,8 [18]. No siempre se recupera así.',
    },
  ],
  activacion: [
    { pregunta: 'El nombre dice «potásico». ¿Esa tableta le mete mucho potasio al cuerpo?', respuesta: 'No. Trae unos ocho miligramos, casi nada. El potasio sube porque el riñón deja de botarlo.' },
    { pregunta: '¿Lo natural puede chocar con un medicamento?', respuesta: 'Sí. El agua de coco es un buen ejemplo, y Graciliano la vende.' },
  ],
  objetivos: [
    'Decir cómo se toma el losartán y qué cambia si el riñón o el hígado están enfermos.',
    'Explicar qué gana el riñón de una persona con diabetes y qué exámenes se piden.',
    'Buscar las fuentes de potasio que se suman y reconocer cuándo es una urgencia.',
    'Detectar el litio, el trimetoprim y el embarazo antes de entregar.',
  ],
  conceptos: [
    { icono: 'Pill', termino: 'E-3174', definicion: 'La sustancia en que el hígado convierte una parte del losartán. Es más fuerte y dura más [1].' },
    { icono: 'Droplets', termino: 'Albúmina en la orina', definicion: 'Proteína que se escapa por un filtro dañado. Es de las primeras señales de que la diabetes tocó el riñón.' },
    { icono: 'Activity', termino: 'Hiperpotasemia', definicion: 'Potasio alto en la sangre. Puede no dar aviso, quitar fuerza en las piernas o dañar el ritmo del corazón.' },
    { icono: 'Shuffle', termino: 'Fluconazol', definicion: 'Antimicótico que frena el paso del losartán a su forma más fuerte [2].' },
  ],
  mapa: {
    centro: 'Losartán potásico',
    ramas: [
      { titulo: 'La toma', icono: 'Clock', nodos: ['50 mg al día', 'Máximo 100 mg', 'Con comida o sin ella'] },
      { titulo: 'El riñón', icono: 'Filter', nodos: ['Protege si hay albúmina', 'Creatinina y potasio', 'A las 2 o 3 semanas'] },
      { titulo: 'Suben el potasio', icono: 'Activity', nodos: ['Espironolactona', 'Sal de dieta', 'Agua de coco', 'Trimetoprim'] },
      { titulo: 'Llamar antes', icono: 'AlertTriangle', nodos: ['Litio', 'IECA', 'Embarazo'] },
      { titulo: 'Urgencias', icono: 'Flag', nodos: ['Piernas sin fuerza', 'Pulso muy lento', 'Desmayo'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que dice la caja',
      parrafos: [
        'Graciliano ya está sentado y acompañado. Detén la escena un momento, porque para ayudarlo hay que conocer lo que toma. ¿Cómo se toma un losartán?',
        'Una vez al día, a la hora que la persona recuerde, con comida o sin ella. La dosis usual es de cincuenta miligramos. La más alta en hipertensión es de **cien**, en una toma o en dos [1]. En mayores de setenta y cinco años, o en alguien que viene deshidratado, la ficha técnica propone empezar con veinticinco. Así aparece en la monografía del vademécum.',
        'La tableta llega a la sangre en una o dos horas. Después el hígado convierte una parte en otra sustancia, el **E-3174**. Solo pasa con catorce de cada cien partes, pero es entre diez y cuarenta veces más fuerte y dura más [1]. Por eso basta una toma.',
        '¿Y si el riñón está enfermo? La dosis no cambia por eso. ¿Y si la persona se dializa? Tampoco se repite después de la sesión, porque la máquina casi no lo saca [1]. Con el hígado hay un matiz. La revisión que leímos dice que en un daño leve no hace falta ajustar [1]. La ficha técnica pide pensar en una dosis menor, y no usarlo si el daño es grave. Ante la duda, pregúntale al médico.',
        'Queda el apellido. «Potásico» asusta a mucha gente. Es solo la sal con que se fabrica: una tableta de cien trae unos ocho miligramos de potasio. Un vaso de agua de coco trae cerca de **seiscientos** [3]. Guarda ese número.',
      ],
    },
    {
      titulo: 'El riñón que más lo necesita',
      parrafos: [
        'Graciliano tiene diabetes y albúmina en la orina. A él no le dieron losartán solo por la presión.',
        'La prueba es de dos mil uno. Reunieron a mil quinientas trece personas con diabetes tipo dos y el riñón ya dañado. Unas tomaron losartán, de cincuenta a cien miligramos. Otras, placebo. Todas siguieron con el resto de su tratamiento. En algo más de tres años, **el riñón se apagó menos** en el grupo del losartán: la necesidad de diálisis o trasplante bajó veintiocho por ciento. También hubo menos hospitalizaciones por insuficiencia cardíaca. No hubo menos muertes, y eso también se dice [4].',
        'De ahí viene lo que piden las guías. La del riñón quiere que se llegue a la dosis más alta que la persona tolere [5]. La de Estados Unidos recomienda un IECA o un ARA-II cuando hay diabetes tipo dos o enfermedad renal [6]. La europea suele arrancar con dos medicamentos en dosis bajas y prefiere que uno sea de esta familia [7]. El camino cambia un poco. El destino es el mismo.',
        'Uno de los dos, eso sí. Sumar losartán y enalapril no protege el doble. En un ensayo muy grande dio más daño del riñón y más mareos por presión baja, sin evitar más infartos [8].',
        '¿Y qué se vigila? Presión, creatinina y potasio, **dos o tres semanas** después de empezar o de subir la dosis. Si la creatinina sube treinta por ciento o más, se busca la causa: deshidratación, un antiinflamatorio, un diurético [5]. Pregúntale a Graciliano cuándo fue su último examen. «Uy, eso fue antes de la pastilla nueva».',
      ],
    },
    {
      titulo: 'Tres cocos al día',
      parrafos: [
        'Aquí ya no estás pensando en la circulación. Estás sumando.',
        'El losartán hace que el riñón guarde potasio. La espironolactona hace lo mismo, por otra puerta. Un riñón enfermo ya lo botaba despacio. La diabetes puede empeorarlo. Son cuatro cosas empujando en la misma dirección, y encima llega **el coco**.',
        'No es una suposición. En Sri Lanka atendieron a un hombre de setenta y ocho años que tomaba losartán y espironolactona, con diabetes y el riñón muy malo. Llevaba una semana tomando agua de coco, de dos a cuatro porciones al día. En cinco horas perdió la fuerza, empezando por las piernas. Tenía el potasio en siete y el corazón a punto de detenerse. Lo trataron rápido y en un día volvió a caminar [3].',
        '¿Quiere decir que nadie con losartán puede tomarse un coco? No. Ese hombre tenía muchas razones juntas. En alguien con el riñón sano, un vaso de vez en cuando es otra historia. Lo que debe prenderte la alarma es **la suma**: riñón enfermo, dos medicamentos que retienen potasio y una fuente diaria.',
        'Busca esa fuente con preguntas concretas. ¿Usa sal de dieta? Casi siempre es cloruro de potasio, y la guía de Estados Unidos pide evitarla con enfermedad renal [6]. ¿Toma algo para el dolor? Los antiinflamatorios también lo suben [5]. ¿Jugos verdes, suplementos, suero? ¿Agua de coco? Y pregunta por el cuerpo: piernas flojas, pulso lento, desmayo. Con cualquiera de esas, no hay cita que esperar.',
      ],
    },
    {
      titulo: 'Dos fórmulas que parecen inocentes',
      parrafos: [
        'Hay otras dos sumas que llegan en papel membretado.',
        'La primera es el **trimetoprim con sulfa**, que se usa para la orina infectada. El trimetoprim frena la salida de potasio, igual que hacen algunos diuréticos. En un estudio canadiense con personas mayores que tomaban IECA o ARA-II, ese antibiótico se asoció con más muertes súbitas que la amoxicilina en la semana siguiente [10].',
        'Un estudio británico, más grande, vio más casos de potasio alto y de daño del riñón, pero no más muertes [11]. No coinciden en todo. En lo que te sirve, sí: quien ya toma losartán y además espironolactona carga el riesgo más grande. Una llamada resuelve, porque suele haber otro antibiótico.',
        'La segunda es el **litio**, que se usa en el trastorno bipolar. El riñón lo maneja como si fuera sodio. Cuando el losartán cambia lo que el riñón retiene, el litio puede acumularse. En personas mayores hospitalizadas por intoxicación con litio, haber empezado un IECA el mes anterior se asoció con un riesgo más de siete veces mayor [12]. Con los ARA-II hay menos datos. Una revisión los pone en la misma lista y pide medir el litio de cerca [13].',
        'Mira lo que le pasó a una mujer de cincuenta y cinco años. Tomaba telmisartán hacía más de un año. Le empezaron litio. No tuvo temblor ni náuseas, que es lo que uno espera. A las dos semanas su pulso iba en treinta y tres [14]. Se recuperó. La enseñanza es incómoda: **que se sienta bien no prueba que el litio esté bien**. Se prueba con el examen.',
      ],
    },
    {
      titulo: 'Tres preguntas cortas',
      parrafos: [
        '¿Le formularon **fluconazol**? En voluntarios sanos dejó en menos de la mitad la forma fuerte del losartán. La presión no cambió de manera clara, y los autores no saben cuánto importa en la vida real [2]. Una dosis única no es motivo de susto. Si va a tomarlo por semanas, que mida su presión en casa y avise.',
        '¿Está o puede quedar en **embarazo**? Los sartanes frenan el riñón del bebé. Sin orina del bebé se acaba el líquido que lo rodea. En los casos publicados, solo trece de cada cien bebés expuestos a un ARA-II salieron sin ninguna complicación [15]. Son casos que alguien reportó porque algo salió mal, así que no sirven para calcular el riesgo de una mujer en particular. Sirven para no esperar.',
        'También hay una noticia mejor. En una mujer que tomó losartán hasta la semana treinta y dos, el líquido volvió ocho días después de suspenderlo, y el bebé nació sano [16]. Por eso se llama **ese mismo día**, en la semana que sea. Nadie le quita la tableta y la manda sin plan. El médico la cambia por otra que sí se use en el embarazo.',
        '¿Vio la noticia de las **nitrosaminas**? Son impurezas que aparecieron en algunos sartanes y obligaron a retirar lotes y a cambiar procesos de fabricación [17]. Se revisa el lote en la página del INVIMA. La persona no suelta el tratamiento por un titular. Tienes una clase completa sobre eso en la unidad dos.',
      ],
    },
    {
      titulo: 'Agua de otra cosa',
      parrafos: [
        '«Don Graciliano, párese un momentico». Lo intenta. Se tiene que agarrar del mesón. Le tomas el pulso: cuarenta y cuatro, disparejo.',
        'No le vendes nada para la circulación. Le explicas en una frase: «Sus pastillas guardan potasio, el riñón no lo está botando y el coco trae bastante. Eso afloja las piernas y puede parar el corazón. **Nos vamos ya para el centro de salud**». No le dices que deje el losartán para siempre. Llamas para avisar que va en camino, y alguien lo acompaña. En una hoja va todo: losartán de cien, espironolactona desde hace dos semanas, diabetes, riñón, tres cocos diarios, piernas sin fuerza desde ayer.',
        'El electrocardiograma sale alterado. Lo tratan ahí mismo y lo remiten en lancha. El potasio estaba en siete coma uno. Pasa dos noches en el hospital.',
        'El médico suspendió la espironolactona y buscó otra salida para la presión. El losartán lo reinició unos días después, con el potasio ya normal y un examen programado. Es lo que propone la guía del riñón: primero se corrigen las otras causas y se trata el potasio, antes de quitar el medicamento que protege [5].',
        'Volvió a las tres semanas con un papel y una nevera de icopor. El papel era el examen: cuatro coma seis. En la nevera traía botellas con agua de panela y limón. «Yo sigo vendiendo cocos», dijo, «pero ahora le pregunto a la gente si sufre del riñón». Le pediste que no recetara. Se ofendió un poco. «Yo no receto. Yo mando para acá».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'Los exámenes de quien toma losartán',
      alt: 'Creatinina y potasio se miden antes de empezar, a las dos o tres semanas y cada vez que cambia algo.',
      hitos: [
        { cuando: 'Antes', titulo: 'Punto de partida', texto: 'Presión, creatinina, potasio y albúmina en la orina.', tono: 'normal' },
        { cuando: '2 a 3 semanas', titulo: 'Primer control', texto: 'Presión, creatinina y potasio [5].', tono: 'alerta' },
        { cuando: 'Si sube la dosis', titulo: 'Otra vez', texto: 'El plazo vuelve a empezar.', tono: 'alerta' },
        { cuando: 'Si llega algo nuevo', titulo: 'Preguntar antes', texto: 'Espironolactona, trimetoprim, litio o un antiinflamatorio.', tono: 'alto' },
      ],
      nota: 'Con creatinina 30 % más alta que al comienzo se busca la causa. La frecuencia posterior la fija el médico según el riñón de cada persona.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Casos de más de potasio alto por usar trimetoprim',
      alt: 'Por cada mil infecciones, el trimetoprim da hasta 2 casos más de potasio alto en mayores en general y 18 si ya toman un bloqueador con espironolactona.',
      eje: 'Casos de más por cada 1.000 infecciones tratadas, frente a amoxicilina',
      barras: [
        { etiqueta: 'Mayores de 65 en general', valor: 2, rotulo: '1 a 2', tono: 'normal' },
        { etiqueta: 'Con IECA o ARA-II y espironolactona', valor: 18, rotulo: '18', tono: 'alto' },
      ],
      nota: 'Es un estudio de observación. Muestra una asociación en los 14 días siguientes. No encontró más muertes. Midió trimetoprim; en Colombia suele venir junto con sulfa.',
      fuente: 'Crellin y colaboradores, referencia 11.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Piernas sin fuerza y pastillas que guardan potasio',
      texto: 'No es la circulación hasta que se demuestre. Se va a urgencias ese mismo día, acompañado y con la lista de lo que toma.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Losartán de un vistazo',
      alt: 'Resumen de dosis, exámenes, compañías peligrosas, embarazo y señales de urgencia del losartán.',
      columnas: ['Qué necesitas saber', 'Respuesta corta'],
      filas: [
        ['Dosis usual', '50 mg al día. Máximo 100 mg [1]'],
        ['Con comida', 'Da igual [1]'],
        ['Riñón y diálisis', 'No cambia la dosis; sí la vigilancia [1,5]'],
        ['Quién gana más', 'Diabetes tipo 2 con el riñón afectado [4]'],
        ['Exámenes', 'Creatinina y potasio a las 2 o 3 semanas [5]'],
        ['Suman potasio', 'Espironolactona, trimetoprim, sal de dieta, agua de coco'],
        ['No juntar', 'Con un IECA [8]'],
        ['Llamar antes', 'Litio, trimetoprim, embarazo'],
        ['Urgencias', 'Debilidad en las piernas, pulso muy lento, desmayo'],
      ],
      nota: 'Las indicaciones y presentaciones vigentes se confirman en la consulta del INVIMA.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer con diabetes tipo 2 y albúmina en la orina tiene la presión en 124 sobre 76 con losartán. Pregunta si ya puede dejarlo, porque «la presión se arregló». ¿Qué le explicas?',
      opciones: [
        { texto: 'Que también le protege el riñón, y que eso lo habla con su médico antes de dejarlo.', correcta: true, retro: 'Eso es. La cifra está bien porque lo toma. Y en personas como ella el losartán frenó el daño del riñón.' },
        { texto: 'Que puede dejarlo un mes y volver a empezar si la presión le sube otra vez.', correcta: false, retro: 'Perdería la protección del riñón y volvería a la presión de antes sin darse cuenta.' },
        { texto: 'Que lo tome un día sí y otro no, para que el cuerpo no se acostumbre a él.', correcta: false, retro: 'El cuerpo no se acostumbra así. Tomarlo salteado deja días sin efecto.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Un hombre de 52 años toma litio desde hace años, siempre con buenos niveles. Hoy trae su primera fórmula de losartán. ¿Qué haces?',
      opciones: [
        { texto: 'Se lo entregas y le dices que vuelva si le tiemblan las manos.', correcta: false, retro: 'El temblor puede no aparecer. En el caso de la clase, lo primero fue el corazón.' },
        { texto: 'Le pides que suspenda el litio mientras le controlan la presión.', correcta: false, retro: 'Sin litio puede recaer. Y no es una decisión del mostrador.' },
        { texto: 'Llamas a quien formula para escoger otra opción o fijar control del litio.', correcta: true, retro: 'Correcto. El médico decide. Si queda con los dos, el examen de litio se programa antes de que salga con la caja.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Compara con la monografía', texto: 'Busca qué dice sobre el hígado y sobre la dosis de inicio.', boton: 'Ver losartán', ruta: '/vademecum/losartan' },
    { titulo: 'Practica con un caso', texto: 'Resuelve los casos de hipertensión y revisa el potasio en cada uno.', boton: 'Resolver casos', ruta: '/casos-clinicos/hipertension-arterial' },
  ],
  ejemploResuelto: {
    titulo: 'La orina de doña Hersilia',
    enunciado: 'Hersilia tiene setenta y nueve años y vive en Titiribí. Toma losartán de cincuenta y espironolactona de veinticinco. Trae una fórmula de trimetoprim con sulfa por siete días, para una infección de la orina. Le arde, no tiene fiebre y está comiendo bien.',
    pasos: [
      { titulo: 'Junta los tres', accion: 'Losartán, espironolactona y trimetoprim. Los tres suben el potasio.', porque: 'Es la combinación con más casos de más: dieciocho por cada mil.' },
      { titulo: 'Busca el riñón', accion: '«¿Tiene el último examen?». Creatinina de uno coma tres, de hace cinco meses.', porque: 'Cuanto menos filtra, menos potasio bota.' },
      { titulo: 'Descarta la urgencia', accion: 'Tiene fuerza en las piernas, pulso de setenta y dos y no se ha desmayado.', porque: 'Si tuviera alguna de esas señales, lo primero sería el hospital.' },
      { titulo: 'Llama con una propuesta', accion: '«Doctora, toma losartán con espironolactona. ¿Le sirve otro antibiótico para esta orina?».', porque: 'Un dato y una pregunta. Ella conoce el cultivo y decide.' },
      { titulo: 'Cierra el círculo', accion: 'La doctora cambia el antibiótico y pide potasio esa semana.', porque: 'El examen hacía falta desde antes.' },
    ],
    conclusion: 'Hersilia sale con su infección tratada el mismo día. La llamada tomó cuatro minutos. Lo que evitó no se va a ver nunca, y así son casi todas las buenas llamadas.',
  },
  practica: {
    titulo: 'La sal que le recomendó la vecina',
    objetivo: [2, 3],
    enunciado: 'Natividad, de setenta años, tiene diabetes y enfermedad renal. Empezó losartán de cincuenta hace un mes y todavía no le han hecho exámenes. Compró una sal «baja en sodio» y le echa a todo. Desde el lunes toma naproxeno por la espalda. Se siente bien y camina normal.',
    preguntas: ['¿Cuántas cosas le pueden estar subiendo el potasio?', '¿Qué examen está atrasado?', '¿Qué le dices de la sal y del naproxeno?', '¿Qué señal la mandaría hoy a urgencias?'],
    pistas: ['Cuenta el medicamento, el riñón, la cocina y el dolor.', 'Recuerda las dos o tres semanas.', 'Con la sal, mira el rótulo antes de opinar.'],
    solucion: [
      'Cuatro: el losartán, el riñón enfermo, la sal con potasio y el naproxeno. La diabetes también puede ayudar.',
      'Creatinina y potasio. Tocaban a las dos o tres semanas de empezar. Hay que hacerlos esta semana, y eso se lo pides al médico hoy.',
      'La sal se guarda hasta tener el resultado: el rótulo dice cloruro de potasio. El naproxeno también se deja, y se busca con el médico otra opción para la espalda. El losartán no lo suspende por su cuenta.',
      'Debilidad en las piernas, pulso muy lento, palpitaciones o un desmayo. Ahí no se espera el laboratorio.',
    ],
  },
  caso: {
    titulo: 'La tableta de después de la máquina',
    objetivo: [1],
    contexto: 'Gumercindo, de sesenta y tres años, se dializa lunes, miércoles y viernes. Toma losartán de cincuenta cada mañana. Un compañero de sala le contó que la máquina «saca las pastillas» y que hay que repetirlas al salir. Hoy pregunta si se toma otra. Se siente bien, y le midieron la presión al terminar: 128 sobre 74.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que sí la repita, porque en cada sesión se pierde casi toda la dosis.', correcta: false, retro: 'Con algunos medicamentos pasa. El losartán no sale de forma importante en la hemodiálisis.' },
      { texto: 'Que no la repita y que confirme con su equipo la hora de la toma en días de máquina.', correcta: true, retro: 'Correcto. La máquina casi no lo saca. La hora sí vale la pena preguntarla, por si se le baja la presión durante la sesión.' },
      { texto: 'Que en días de diálisis no tome ninguna, porque ya le limpian la sangre.', correcta: false, retro: 'La diálisis no reemplaza al medicamento. Quitarlo tres días por semana lo deja sin tratamiento.' },
      { texto: 'Que se tome media más, y así queda en un punto intermedio.', correcta: false, retro: 'No hay nada que reponer. Media tableta extra solo suma riesgo de presión baja.' },
    ],
  },
  errores: [
    { error: 'Creer que el potasio sube por la palabra «potásico».', correccion: 'La tableta trae unos ocho miligramos. Sube porque el riñón retiene el potasio de la comida.' },
    { error: 'Vender un producto para la circulación a quien siente las piernas pesadas.', correccion: 'Primero se mira la lista. Con losartán, espironolactona y riñón enfermo, se descarta potasio alto ese día.' },
    { error: 'Quedarse tranquilo con el litio porque la persona no tiembla.', correccion: 'Puede llegar a niveles tóxicos sin avisar. Lo aclara el examen.' },
    { error: 'Quitar el losartán apenas el potasio sale alto y olvidarlo.', correccion: 'El médico corrige primero las otras causas. Si protege el riñón, vale la pena volver a él cuando se pueda.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuál es la dosis usual y la máxima de losartán en hipertensión?', respuesta: 'Cincuenta miligramos al día. La máxima es de cien, en una o dos tomas.' },
    { objetivo: 1, pregunta: '¿Se ajusta la dosis si el riñón está enfermo?', respuesta: 'No por el riñón. Lo que cambia es la vigilancia de la creatinina y el potasio.' },
    { objetivo: 2, pregunta: '¿Qué mostró el ensayo en diabetes tipo dos con daño del riñón?', respuesta: 'Menos diálisis y trasplantes, y menos hospitalizaciones por insuficiencia cardíaca. No hubo menos muertes.' },
    { objetivo: 3, pregunta: 'Nombra tres fuentes de potasio que se suman al losartán.', respuesta: 'Espironolactona, sal de dieta y agua de coco. También el trimetoprim y los antiinflamatorios.' },
    { objetivo: 3, pregunta: '¿Qué señales piden urgencias ese mismo día?', respuesta: 'Piernas sin fuerza, pulso muy lento, palpitaciones o desmayo.' },
    { objetivo: 4, pregunta: 'Una mujer embarazada llega por su losartán. ¿Qué haces?', respuesta: 'No lo entregas y llamas ese mismo día a su médico para cambiarlo y revisar al bebé.' },
  ],
  resumen: [
    'Cincuenta miligramos al día, máximo cien, con comida o sin ella.',
    'En diabetes con daño del riñón reduce la necesidad de diálisis. Se controla con creatinina y potasio a las dos o tres semanas.',
    'El peligro es la suma: riñón enfermo, espironolactona, sal de dieta, trimetoprim y agua de coco.',
    'Litio, trimetoprim y embarazo se consultan antes de entregar.',
    'Piernas sin fuerza en alguien con losartán: urgencias.',
  ],
  referencias: [SICA, KAUKONEN, HEMACHANDRA, RENAAL, AWDISHU, KANBAY, ZENIODI, ONTARGET, NASEEM, FRALICK, CRELLIN, JUURLINKLI, BISOGNI, CHENLITIO, BULLO, WEI, RUEPP, VANOOSBREE],
  keywords: ['losartán', 'losartán potásico', 'losartán 50 mg', 'losartán dosis máxima', 'losartán para qué sirve', 'losartán y potasio', 'losartán agua de coco', 'losartán espironolactona', 'losartán litio', 'losartán embarazo', 'losartán diabetes riñón', 'losartán trimetoprim sulfa'],
};
