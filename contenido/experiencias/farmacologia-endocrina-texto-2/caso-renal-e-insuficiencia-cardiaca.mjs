/**
 * Zenón y las personas del ejemplo, la práctica y el caso final son ficticias, construidas para estudiar.
 *
 * Texto completo: ADA-KDIGO 2022, KDIGO 2022, consenso ADA/EASD 2026, Yau 2022 (inhibidores de SGLT2 en enfermedad renal).
 *   Solo resumen: FINEARTS-HF, CONFIDENCE, FLOW, metaanálisis de insuficiencia cardíaca (icSglt2), Neuen 2026.
 *
 * Cálculos propios, comprobados con un script (CKD-EPI 2021, hombre de 68 años):
 *   creatinina de 1,9 mg/dL = 38; de 2,2 mg/dL = 32. De 1,9 a 2,2 hay un aumento del 15,8 %. El 30 % sería 2,47 mg/dL.
 *   Metformina: 850 mg tres veces al día = 2.550 mg.
 *
 * Diferencias entre fuentes:
 *   Potasio para iniciar finerenona: 4,8 o menos en los ensayos y 5,0 o menos en la etiqueta de Estados Unidos. El caso tiene 4,6.
 *   Los plazos entre un paso y otro son una propuesta docente. Las guías piden hacerlo en secuencia y con controles, sin fijar un calendario único.
 */
import { adaKdigo, consenso, kdigo, yau, icSglt2, neuen, fineartsX, flow, confidence } from './fuentes.mjs';

export default {
  titulo: 'Caso: DM2 con enfermedad renal crónica e insuficiencia cardiaca',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Hoy no hay medicamento nuevo. Hay una persona, una bolsa de pastillas y tres órganos que se afectan entre sí. Vas a usar lo que ya sabes para responder la pregunta más práctica de todas: ¿por dónde se empieza?' },
  objetivo: 'El objetivo de esta clase es que puedas revisar el tratamiento de una persona con diabetes tipo 2, enfermedad renal e insuficiencia cardíaca, encontrar lo que hace daño, proponer un orden de cambios y saber qué examen vigila cada paso.',
  gancho: {
    titulo: 'La bolsa de Zenón',
    texto: 'Zenón tiene sesenta y ocho años y fue minero en Marmato toda la vida. Hace nueve días salió del hospital: se había llenado de líquido y no podía dormir acostado. Llega con su hija y vacía una bolsa sobre el mostrador. Metformina de 850, tres al día. Glibenclamida, dos al día. Pioglitazona. Losartán. Furosemida. Y un frasco de ibuprofeno para la rodilla, que nadie le formuló. La hija saca una hoja nueva: el cardiólogo agregó dapagliflozina. «Son siete», dice Zenón. «¿Me tomo esta también y ya?». Mira bien la bolsa. ¿Cuántas de esas siete trabajan en contra de él?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/presion-arterial-en-casa.webp', ancho: 1440, alto: 811,
      alt: 'Una pareja mide la presión en su casa. Ella anota en una libreta.',
      pie: 'En las primeras semanas, la libreta de la casa vale oro: peso, presión y cómo se sintió.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/torax-con-corazon-grande-y-congestion.webp', ancho: 750, alto: 707,
      credito: { fuente: 'Mohan N, Bahniwal RK, Shah MS. Cureus. 2023;15(6):e39854, figura 1', url: 'https://doi.org/10.7759/cureus.39854', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Radiografía de tórax. Una flecha verde señala un corazón agrandado y una amarilla, líquido en los pulmones. Se ve un dispositivo cardíaco.',
      pie: 'La radiografía de otra persona, no la de Zenón. La flecha verde señala un corazón agrandado. La amarilla, congestión en los pulmones. También se ve un dispositivo implantado. Así se ve por dentro lo que la persona cuenta como «no puedo dormir acostado».',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/nodulos-de-la-enfermedad-renal-por-diabetes.webp', ancho: 800, alto: 334,
      credito: { fuente: 'Liu L, Murray B, Tomaszewski JE. Medicine (Baltimore). 2021;100(37):e27077, figura 1', url: 'https://doi.org/10.1097/MD.0000000000027077', licencia: 'CC BY 4.0', cambios: 'Recorte: se muestran las partes A y B. Se convirtió a formato web.' },
      alt: 'Dos cortes de riñón al microscopio, en tonos rosados. Las flechas señalan nódulos redondeados dentro de los filtros.',
      pie: 'Filtros del riñón de una persona con diabetes. Las flechas señalan nódulos de material acumulado, donde debería haber vasos abiertos. Con menos espacio, el filtro trabaja peor y deja escapar albúmina. Es una biopsia de una persona, que más adelante tuvo además otra enfermedad.',
    },
  ],
  activacion: [
    {
      pregunta: 'De lo que has visto en esta unidad, ¿qué medicamento para la diabetes retiene líquido?',
      respuesta: 'La pioglitazona. Tenlo presente mientras miras la bolsa.',
    },
    {
      pregunta: '¿Qué dos datos del laboratorio pedirías primero?',
      respuesta: 'La creatinina, para calcular la filtración, y el potasio. Con ellos se deciden casi todos los pasos.',
    },
  ],
  objetivos: [
    'Detectar los medicamentos que empeoran el corazón o el riñón.',
    'Ajustar cada dosis a la filtración.',
    'Proponer un orden de cambios con un motivo para cada paso.',
    'Interpretar la creatinina y el potasio después de cada cambio.',
    'Dar un plan claro para la casa.',
  ],
  conceptos: [
    { icono: 'Calculator', termino: 'Filtración estimada', definicion: 'Cálculo de lo que filtra el riñón a partir de la creatinina, la edad y el sexo. Aquí se usa la ecuación CKD-EPI de 2021.' },
    { icono: 'Filter', termino: 'Relación albúmina-creatinina', definicion: 'Mide la albúmina que se escapa en la orina. Desde 30 mg/g ya se considera alterada [1].' },
    { icono: 'Activity', termino: 'Fracción de eyección', definicion: 'Porcentaje de sangre que el corazón expulsa en cada latido. Ayuda a escoger el tratamiento.' },
    { icono: 'ShieldCheck', termino: 'Finerenona', definicion: 'Bloquea el receptor de la aldosterona sin ser un esteroide. Protege riñón y corazón, y puede subir el potasio [1].' },
  ],
  mapa: {
    centro: 'Zenón',
    ramas: [
      { titulo: 'Quitar', icono: 'XCircle', nodos: ['Pioglitazona', 'Ibuprofeno', 'Glibenclamida'] },
      { titulo: 'Ajustar', icono: 'Scale', nodos: ['Metformina', 'Furosemida', 'Losartán'] },
      { titulo: 'Agregar', icono: 'ShieldCheck', nodos: ['Dapagliflozina', 'Finerenona', 'Semaglutida'] },
      { titulo: 'Vigilar', icono: 'Eye', nodos: ['Creatinina', 'Potasio', 'Peso en casa', 'Glucosa'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero, los números',
      parrafos: [
        'Antes de opinar sobre la bolsa, pides los exámenes de la salida. La hija los trae doblados en la cédula.',
        'Creatinina de 1,9. Para un hombre de sesenta y ocho años, eso es una **filtración de 38**. Albúmina en la orina: 420 miligramos por gramo, muy por encima de 30. Potasio, 4,6. Hemoglobina glicosilada, 7,4 %. Fracción de eyección, 46 %. Índice de masa corporal, 33. Presión, 138 con 82.',
        'Ahora tradúcelo. El riñón filtra menos de la mitad de lo esperado y **deja escapar albúmina**. El corazón expulsa algo menos de lo normal. La glucosa, en cambio, no está tan mal. Si alguien mira solo la glicosilada, puede creer que Zenón va bien.',
        '¿Por qué se enredan los tres? Un corazón cansado manda menos sangre al riñón. El riñón cree que falta líquido y guarda sal. Esa sal le carga más peso al corazón. Y la glucosa alta, con los años, lastima los vasos de los dos. **Lo que ayuda a uno suele ayudar al otro. Lo que daña a uno, también.**',
        'Con diabetes, albuminuria e insuficiencia cardíaca al tiempo, el riesgo es alto y se busca combinar protección pronto [2]. Pero pronto no es todo hoy.',
        'Él mismo te da la imagen. «En la mina», dice, «uno no pica la pared hasta que no apuntala el techo». Eso es. **Primero se quita lo que puede tumbar el techo. Después se construye.**',
      ],
    },
    {
      titulo: 'Lo que está empujando el techo',
      parrafos: [
        'Coges las cajas una por una.',
        '**Pioglitazona.** Hace que el riñón retenga sodio y agua. Con insuficiencia cardíaca no se usa [2]. Zenón acaba de salir de un hospital por exceso de líquido. Es la primera llamada.',
        '**Ibuprofeno.** También retiene líquido, le quita fuerza a la furosemida y puede dañar un riñón que ya va justo. Cuando la creatinina sube con losartán, las guías piden buscar justamente un antiinflamatorio [3]. Y no aparecía en ninguna historia clínica, porque era «para la rodilla».',
        '**Glibenclamida.** Con el riñón enfermo, sus restos activos se acumulan y puede dar hipoglucemias largas. No se recomienda en enfermedad renal [2]. Le preguntas si ha sudado frío de madrugada. La hija lo mira. «Dos veces».',
        '**Metformina.** Suma 2.550 miligramos al día. Con una filtración entre 30 y 44, el tope es de **1.000** [1]. No se quita: se ajusta.',
        'Van tres que sobran y una con la dosis pasada. Ninguna de las cuatro es la nueva.',
      ],
    },
    {
      titulo: 'El orden de los cambios',
      parrafos: [
        'Llamas al médico con la bolsa todavía abierta. No llevas quejas, llevas una propuesta en orden. Y él decide.',
        '**Hoy.** Se suspenden la pioglitazona, el ibuprofeno y la glibenclamida. La metformina baja a 500 miligramos dos veces al día. Y se inicia la **dapagliflozina**, 10 miligramos. ¿Por qué no esperar? Porque sirve para el corazón y para el riñón [5,6]. Y al salir la glibenclamida, hay menos riesgo de un bajón.',
        'El médico también revisa la furosemida. Los dos medicamentos sacan líquido, y sale además la pioglitazona, que lo retenía. Zenón se va a pesar todas las mañanas. Si baja muy rápido o se marea, llama.',
        '**En el control siguiente**, con creatinina y potasio, se piensa en subir el losartán hasta la dosis que tolere. Es la base cuando hay albuminuria [1].',
        '**Después, la finerenona.** Tiene diabetes, albuminuria, filtración mayor de 25 y potasio por debajo de 4,8. Con su filtración, empezaría con **10 miligramos** [1]. En insuficiencia cardíaca con fracción de 40 % o más también redujo los eventos [7].',
        '**Y luego, la semaglutida.** Por el riñón [8], por el peso y por la glucosa, que va a subir un poco sin la glibenclamida. Por escalones, y cuando el resto esté quieto.',
        'Las guías lo dicen con otras palabras: varios de estos medicamentos bajan la filtración al comienzo, así que se agregan **en secuencia y con controles** [1].',
        '¿Es la única manera? No. En un estudio, personas con diabetes y enfermedad renal empezaron finerenona y empagliflozina al mismo tiempo. La albúmina en la orina bajó cerca de un treinta por ciento más que con cada una sola [9]. Con Zenón se prefirió ir por pasos. Acaba de salir del hospital y todavía hay muchas piezas moviéndose.',
      ],
    },
    {
      titulo: 'El examen que asustó a la hija',
      parrafos: [
        'A las tres semanas suena el teléfono. Es ella. «Le subió la creatinina. Está en 2,2. ¿Le quito la nueva?».',
        'Respiras y haces la cuenta. De 1,9 a 2,2 hay un aumento del **16 %**. La filtración pasó de 38 a 32. Con la dapagliflozina se acepta una subida de hasta el treinta por ciento, si la persona está bien [4]. En él, eso sería cerca de 2,5.',
        'Pero la cifra no va sola. Preguntas: ¿se marea? No. ¿Cuánto pesa? Bajó dos kilos y medio, y ya duerme con una almohada. ¿Orina bien? Sí. ¿Volvió al ibuprofeno? Silencio. «Una vez. El domingo».',
        'Le explicas a los dos: «Esta subida puede ser el riñón descansando. No le quite la pastilla por su cuenta. Lo que no puede volver es el ibuprofeno. Yo le paso el dato al médico hoy». El potasio está en 4,7.',
        'Hay un detalle que no se te escapa. La filtración quedó en 32, muy cerca de 30. Si baja de ahí, **la metformina se suspende** [1]. Lo anotas con fecha. Un buen seguimiento es eso: saber cuál es el próximo borde.',
        'El médico mantiene todo, le repite los exámenes en dos semanas y le manda a la rodilla acetaminofén y fisioterapia. La creatinina siguiente sale en 2,1.',
      ],
    },
    {
      titulo: 'La hoja pegada en la nevera',
      parrafos: [
        'Para la casa, le escribes una sola hoja, con letra grande.',
        '**Todos los días:** pesarse al levantarse. Llamar si sube dos kilos en pocos días, si se hincha o si vuelve a dormir sentado. **Si vomita, tiene diarrea o no puede comer:** llamar ese día. La dapagliflozina y la metformina se pausan, y el médico dice qué hacer con el losartán y la furosemida. **Antes de una cirugía:** avisar. **Para el dolor:** nada con ibuprofeno, diclofenaco ni naproxeno.',
        'Y una línea que suele faltar: **cuándo se vuelve a tomar** lo que se pausó.',
        'Le pides a la hija que te la lea en voz alta y que Zenón te cuente, con sus palabras, qué haría si amanece vomitando. Acierta a la segunda. Con eso puedes despedirlo.',
        'Dos meses más tarde ya recibe la finerenona. A las cuatro semanas le miden el potasio: 4,9. Se continúa, porque el límite para pausarla es 5,5 [1]. No se sube la dosis todavía, porque para eso se espera menos de 4,8.',
        'La hemoglobina glicosilada está en 7,8 %. Un poco más alta que al comienzo, y sin sudores en la noche. Es el momento de la semaglutida.',
        'Zenón vuelve con la misma bolsa. La abre y saca las cajas en fila, como quien muestra herramientas. «Siguen siendo casi las mismas», dice la hija, contando. Él niega con la cabeza y te guiña un ojo. «No, mija. Antes eran piedras. Estos son **los palos que aguantan**».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'La bolsa, caja por caja',
      alt: 'Tabla con los siete medicamentos de Zenón. Pioglitazona, ibuprofeno y glibenclamida se proponen para suspender. Metformina se reduce a mil miligramos al día. Losartán y furosemida se revisan. Dapagliflozina se inicia.',
      columnas: ['Medicamento', 'Problema o beneficio en él', 'Propuesta al médico'],
      filas: [
        ['Pioglitazona', 'Retiene líquido', 'Suspender'],
        ['Ibuprofeno', 'Retiene líquido y daña el riñón', 'Suspender y buscar otra opción'],
        ['Glibenclamida', 'Se acumula: hipoglucemia', 'Suspender'],
        ['Metformina 2.550 mg al día', 'Pasa el tope para una filtración de 38', 'Bajar a 1.000 mg al día'],
        ['Losartán', 'Base con albuminuria', 'Subir después, con exámenes'],
        ['Furosemida', 'Alivia la congestión', 'Revisar al iniciar dapagliflozina'],
        ['Dapagliflozina', 'Protege corazón y riñón', 'Iniciar 10 mg al día'],
      ],
      fuente: 'Elaborada con las referencias [1-4].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3, titulo: 'Un paso, un examen',
      alt: 'Línea de tiempo de los cambios. Hoy se quita lo que daña, se ajusta la metformina y se inicia dapagliflozina. Entre dos y cuatro semanas, creatinina y potasio, y se valora subir losartán. Luego finerenona con potasio a las cuatro semanas. Después, semaglutida por escalones.',
      hitos: [
        { cuando: 'Hoy', titulo: 'Quitar, ajustar e iniciar', texto: 'Salen tres. Metformina a 1.000 mg. Entra dapagliflozina. Peso diario.', tono: 'alto' },
        { cuando: '2 a 4 semanas', titulo: 'Creatinina y potasio', texto: 'Si la creatinina subió menos de 30 % y se siente bien, sigue. Se valora subir losartán.', tono: 'alerta' },
        { cuando: 'Cuando esté estable', titulo: 'Finerenona 10 mg', texto: 'Con potasio de 4,8 o menos. Nuevo potasio a las 4 semanas.', tono: 'normal' },
        { cuando: 'Después', titulo: 'Semaglutida por escalones', texto: 'Riñón, peso y glucosa. Vigilar vómito y líquidos.', tono: 'bien' },
      ],
      nota: 'El orden es una propuesta para aprender. Los plazos los define el equipo que lo atiende.',
      fuente: 'Elaborada con las referencias [1-4].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'La creatinina de Zenón y su límite',
      alt: 'Gráfico de barras de la creatinina. Al inicio uno coma nueve, a las tres semanas dos coma dos y a las cinco semanas dos coma uno. Una línea marca dos coma cinco, que es un aumento del treinta por ciento.',
      eje: 'Creatinina en mg/dL',
      barras: [
        { etiqueta: 'Al inicio', valor: 1.9, rotulo: '1,9', tono: 'normal' },
        { etiqueta: 'A las 3 semanas', valor: 2.2, rotulo: '2,2', tono: 'alerta' },
        { etiqueta: 'A las 5 semanas', valor: 2.1, rotulo: '2,1', tono: 'bien' },
      ],
      referencia: { valor: 2.47, texto: 'Aumento del 30 %' },
      nota: 'Filtración con CKD-EPI 2021: 38, 32 y 34. Por debajo de 30 se suspende la metformina.',
      fuente: 'Datos del caso. El límite del 30 % viene de la referencia [4].',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'idea', titulo: 'Restar antes de sumar',
      texto: 'Con una lista larga, busca primero lo que retiene líquido, lo que baja demasiado la glucosa y lo que nadie formuló.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Qué tienen en común la pioglitazona y el ibuprofeno de Zenón?',
      opciones: [
        { texto: 'Los dos bajan demasiado la glucosa en la madrugada', correcta: false, retro: 'Eso apunta a la glibenclamida.' },
        { texto: 'Los dos retienen líquido, por caminos distintos', correcta: true, retro: 'Exacto. Y acaba de salir del hospital por exceso de líquido.' },
        { texto: 'Los dos necesitan que se mida el potasio cada día', correcta: false, retro: 'El potasio se vigila sobre todo con losartán y finerenona. Y no a diario.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Por qué no iniciar el mismo día dapagliflozina, más losartán, finerenona y semaglutida?',
      opciones: [
        { texto: 'Porque se anulan entre sí al mezclarse en el estómago', correcta: false, retro: 'No se anulan. Los beneficios pueden sumarse.' },
        { texto: 'Porque hay que esperar un año entre uno y otro', correcta: false, retro: 'Tampoco. Con riesgo alto se busca avanzar pronto, con fechas.' },
        { texto: 'Porque varios bajan la filtración y no se sabría cuál fue', correcta: true, retro: 'Correcto. En secuencia y con exámenes, cada paso se puede interpretar.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Otra persona con finerenona tiene hoy un potasio de 5,7. ¿Qué sigue?',
      opciones: [
        { texto: 'Avisar hoy al médico: por encima de 5,5 se pausa', correcta: true, retro: 'Bien. Se puede retomar con 10 miligramos cuando baje a 5,0 o menos. También se revisan otros medicamentos y la dieta.' },
        { texto: 'Continuar igual y repetir el examen en tres meses', correcta: false, retro: 'Es un riesgo para el ritmo del corazón. No da tiempo de esperar tanto.' },
        { texto: 'Subir la dosis para que el riñón elimine el potasio', correcta: false, retro: 'Haría lo contrario: la finerenona retiene potasio.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: 'Lee la finerenona completa',
      texto: 'Busca en la monografía el potasio para iniciar, para subir y para pausar. Son tres números distintos.',
      boton: 'Consultar la finerenona', ruta: '/vademecum/finerenona',
    },
    {
      titulo: 'Otro corazón, otras decisiones',
      texto: 'Resuelve el caso de insuficiencia cardíaca y revisa la lista con el mismo orden: quitar, ajustar, agregar y vigilar.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/insuficiencia-cardiaca',
    },
  ],
  ejemploResuelto: {
    titulo: 'La llamada al médico, en un minuto',
    enunciado: 'Tienes a Zenón y a su hija al frente. El médico contesta y dice: «Tengo un minuto». ¿Qué dices y en qué orden?',
    pasos: [
      { titulo: 'Quién y qué pasó', accion: '«Zenón, 68 años, salió hace nueve días por insuficiencia cardíaca. Filtración de 38, potasio de 4,6».', porque: 'Con cuatro datos, quien escucha ya puede decidir.' },
      { titulo: 'Lo urgente', accion: '«Sigue con pioglitazona y toma ibuprofeno por su cuenta».', porque: 'Las dos retienen líquido. Es lo que lo puede devolver al hospital.' },
      { titulo: 'Lo que también es riesgo', accion: '«Toma glibenclamida y ha sudado frío de madrugada. Y la metformina va en 2.550».', porque: 'La glibenclamida no se recomienda en enfermedad renal [2]. El tope de metformina con su filtración es de 1.000 [1].' },
      { titulo: 'La propuesta', accion: '«Propongo suspender esas tres, bajar metformina a 1.000, iniciar la dapagliflozina hoy y pedir creatinina y potasio en dos a cuatro semanas. ¿Está de acuerdo?».', porque: 'Una pregunta cerrada se puede contestar en un minuto. Y la decisión queda en quien formula.' },
    ],
    conclusion: 'Repites en voz alta lo acordado y lo escribes con hora y nombre. La hija le toma una foto a la hoja.',
  },
  practica: {
    titulo: 'La señora de la silla', objetivo: [2, 4, 5],
    enunciado: 'Una mujer de 74 años tiene diabetes tipo 2, insuficiencia cardíaca y enfermedad renal. Filtración de 27, potasio de 5,2. Toma metformina de 500 dos veces al día, sitagliptina 100, enalapril, furosemida y empagliflozina. Lleva dos días con diarrea y está mareada.',
    preguntas: [
      '¿Qué es lo de hoy?',
      '¿Qué dosis no corresponden a su filtración, aun cuando se mejore?',
      '¿Es buen momento para la finerenona?',
    ],
    pistas: [
      'Antes de la lista, mira a la persona: diarrea y mareo.',
      'Hay dos medicamentos para la glucosa que dependen del riñón.',
      'Compara su potasio con el que se pide para iniciar.',
    ],
    solucion: [
      'Valoración hoy mismo. Está deshidratada, con un riñón frágil. Se pausan la empagliflozina y la metformina, y el médico decide sobre el enalapril y la furosemida. Hay que repetir creatinina y potasio.',
      'La metformina, contraindicada por debajo de 30. La sitagliptina, que con esa filtración baja a 25 al día. La filtración se confirma cuando se recupere.',
      'No. El potasio de 5,2 pasa el límite para iniciar, y además está deshidratada.',
    ],
  },
  caso: {
    titulo: 'La siguiente sugerencia', objetivo: [1, 3],
    contexto: 'Seis meses después, Zenón está estable con dapagliflozina, losartán, finerenona, semaglutida y metformina 1.000. Un vecino le recomienda saxagliptina, «que no baja mucho el azúcar y es suave». Te pregunta si la compra.',
    pregunta: '¿Qué le contestas?',
    opciones: [
      { texto: 'Que sí, porque es suave y no necesita ningún ajuste', correcta: false, retro: 'Sí necesita ajuste renal. Y en su gran ensayo aumentó los ingresos por insuficiencia cardíaca.' },
      { texto: 'Que sí, si deja la semaglutida para no repetir efecto', correcta: false, retro: 'Cambiaría un medicamento que protege su riñón por uno que puede dañar su corazón.' },
      { texto: 'Que no: no suma con la semaglutida y su corazón la desaconseja', correcta: true, retro: 'Correcto. Dos razones que ya conoces, y una lista que no necesita crecer.' },
    ],
  },
  errores: [
    { error: 'Agregar la dapagliflozina y no mirar el resto de la bolsa.', correccion: 'La pioglitazona seguiría reteniendo líquido. Primero se revisa lo que ya toma [2].' },
    { error: 'Suspender la dapagliflozina ante cualquier subida de creatinina.', correccion: 'Hasta un 30 % es aceptable si la persona está bien. Se busca otra causa si sube más o si hay síntomas [4].' },
    { error: 'No preguntar por lo que se toma sin fórmula.', correccion: 'El ibuprofeno de la rodilla no estaba en ningún registro. La pregunta es: «¿Qué toma para el dolor?».' },
    { error: 'Iniciar finerenona sin fecha para el potasio.', correccion: 'Se mide a las cuatro semanas y después de cada cambio [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tres medicamentos de Zenón convenía suspender?', respuesta: 'Pioglitazona, ibuprofeno y glibenclamida.' },
    { objetivo: 2, pregunta: 'Con una filtración de 38, ¿cuál es el tope de metformina?', respuesta: 'Mil miligramos al día.' },
    { objetivo: 3, pregunta: '¿Qué se hizo el primer día y qué se dejó para después?', respuesta: 'Se quitó lo que dañaba, se ajustó la metformina y se inició dapagliflozina. Losartán, finerenona y semaglutida quedaron para los pasos siguientes.' },
    { objetivo: 4, pregunta: 'La creatinina pasó de 1,9 a 2,2. ¿Qué porcentaje subió y qué significa?', respuesta: 'Un 16 %. Está dentro de lo aceptado, si se siente bien. Se vigila.' },
    { objetivo: 5, pregunta: '¿Qué dos medicamentos pausa Zenón si vomita y no puede comer, mientras consulta?', respuesta: 'La dapagliflozina y la metformina. La hoja también dice cuándo preguntar por el regreso.' },
  ],
  resumen: [
    'Con tres órganos en riesgo, el primer paso es quitar lo que hace daño.',
    'La filtración pone el tope de la metformina y descarta la glibenclamida.',
    'La dapagliflozina entra pronto. Losartán, finerenona y semaglutida siguen en orden.',
    'Cada paso tiene su examen: creatinina, potasio, peso o glucosa.',
    'El plan de la casa dice cuándo pausar y también cuándo volver.',
  ],
  keywords: ['caso clínico', 'diabetes tipo 2', 'enfermedad renal crónica', 'insuficiencia cardíaca', 'dapagliflozina', 'finerenona', 'metformina', 'pioglitazona', 'glibenclamida', 'potasio'],
  referencias: [adaKdigo, consenso, kdigo, yau, icSglt2, neuen, fineartsX, flow, confidence],
};
