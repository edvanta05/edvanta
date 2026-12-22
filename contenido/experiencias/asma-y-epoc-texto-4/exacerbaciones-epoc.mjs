/**
 * Unidad 4, clase 25. Exacerbaciones de la EPOC.
 *
 * Fuentes: la definición, la gravedad según la propuesta de Roma y el tratamiento
 * salen de Agustí y otros y de Cazzola y otros, leídos completos. El ensayo de
 * oxígeno de Austin también se leyó completo: de ahí sale la meta de 88 a 92 %.
 * De Roma solo se vio la ficha, porque no tiene resumen. De los demás ensayos y
 * revisiones se leyó el resumen de PubMed.
 *
 * Diferencia de matiz: Cazzola describe el antibiótico solo para flema purulenta,
 * infección bacteriana previa documentada o soporte ventilatorio. Agustí escribe
 * «flema purulenta, antecedente de infecciones pulmonares, etcétera». La clase
 * toma lo común a los dos.
 *
 * No se nombra un antibiótico de elección: depende de la resistencia local y no
 * se comprobó una guía colombiana. Cálculo propio: 40 mg por 5 y por 14 días.
 * El caso de Benavides y los demás son ficticios.
 */
import { AGUSTI, ROMA, CAZZOLA, EMBOLIA, NEBULIZADOR, CORTICOIDE, REDUCE, STARR2, ANTHONISEN, ANTIBIOTICOS, PCR, AUSTIN, VNI, RECUPERACION } from './fuentes.mjs';

export default {
  titulo: 'Exacerbaciones de la EPOC: broncodilatadores, corticoide sistémico y antibióticos',
  estiloCitas: 'vancouver',
  duracion: '22 minutos',
  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacoterapia del Asma y la EPOC. Mucha gente con EPOC conoce su crisis de memoria y pide «lo mismo de la vez pasada». Hoy vas a ver por qué esa frase es peligrosa. Vas a separar la exacerbación de lo que se le parece, a medir su gravedad y a justificar cada medicamento: el que abre, el que desinflama y el que combate bacterias.',
  },
  objetivo: 'Al terminar vas a poder reconocer una exacerbación de la EPOC, decidir quién necesita atención inmediata y explicar cuándo van el corticoide, el antibiótico y el oxígeno.',
  gancho: {
    titulo: 'Un bombero pide lo de siempre',
    texto: 'El sargento Benavides fue bombero voluntario en Popayán durante treinta y cinco años. Tiene setenta y uno, EPOC y diabetes. Llega un sábado, camina despacio y habla con pausas. Lleva tres días más ahogado y la flema se le puso verde. «Véndame la prednisona y la amoxicilina de la otra vez», pide. «Ya sé cómo es esto». Tú le preguntas qué hacían al llegar a un incendio. Se queda pensando. «Mirar qué se estaba quemando», responde. «El agua apaga la madera, pero en una sartén con aceite lo empeora».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/grupo-de-apoyo-en-el-celular.webp', ancho: 998, alto: 998,
      alt: 'Un hombre mayor en un balcón mira su celular. En la mesa hay un organizador de pastillas y un tensiómetro.',
      pie: 'Muchas exacerbaciones empiezan en la casa, con una duda y un teléfono. Lo que la persona haga en esas primeras horas depende de lo que alguien le explicó antes.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/pulmon-colapsado-en-exacerbacion-de-epoc.webp', ancho: 750, alto: 600,
      credito: { fuente: 'Beste R, Bonner M, Bragg K, et al. Cureus. 2025;17(6):e85525, figura 2', url: 'https://doi.org/10.7759/cureus.85525', licencia: 'CC BY 4.0' },
      alt: 'Radiografía de tórax de frente con un lado más oscuro y el borde del pulmón separado de la pared.',
      pie: 'Un hombre de setenta y cuatro años con EPOC. Lo trataban como una exacerbación, y su saturación seguía entre 75 y 80 %. Tenía el pulmón derecho colapsado. Mejoró cuando le pusieron un tubo en el tórax. Ningún broncodilatador lo habría resuelto.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/bula-gigante-que-parecia-colapso.webp', ancho: 750, alto: 877,
      credito: { fuente: 'Piao X, Alyass F, Yousuf A. Cureus. 2023;15(3):e36313, figura 1', url: 'https://doi.org/10.7759/cureus.36313', licencia: 'CC BY 3.0' },
      alt: 'Radiografía de tórax de frente con una zona oscura muy grande que ocupa la mayor parte del lado izquierdo.',
      pie: 'Aquí pasó al revés. Este hombre de treinta y nueve años tenía una bula enorme, un globo de aire dentro del pulmón. Se interpretó como un colapso y recibió un tubo. La tomografía aclaró el cuadro. Una radiografía sola puede engañar en las dos direcciones.',
    },
  ],
  activacion: [
    { pregunta: '¿Qué le preguntarías a Benavides antes de pensar en medicamentos?', respuesta: 'Si el ahogo es distinto al de otras veces. Dolor en el pecho, fiebre alta, piernas hinchadas, palpitaciones o confusión apuntan a otra causa o a mayor gravedad.' },
    { pregunta: 'De lo que contó, ¿qué dato apoya un antibiótico?', respuesta: 'La flema verde. El cambio a flema purulenta sugiere bacterias. El ahogo solo, no.' },
  ],
  objetivos: [
    'Distinguir una exacerbación de la EPOC de la neumonía, la embolia, la falla cardiaca y el neumotórax.',
    'Clasificar la gravedad con signos medibles y reconocer a quién hay que remitir de inmediato.',
    'Justificar el broncodilatador de acción corta y el corticoide de cinco días, con sus cuidados.',
    'Decidir cuándo tiene sentido un antibiótico y cuándo solo suma riesgos.',
    'Explicar por qué el oxígeno en la EPOC se da con medida.',
  ],
  conceptos: [
    { icono: 'Flame', termino: 'Exacerbación de la EPOC', definicion: 'Más ahogo, más tos o más flema, en un plazo de hasta catorce días. Puede traer pulso y respiración acelerados [1].' },
    { icono: 'Ruler', termino: 'Propuesta de Roma', definicion: 'Forma de medir la gravedad por cómo llega la persona, no por el tratamiento que recibió después [2,3].' },
    { icono: 'Droplets', termino: 'Flema purulenta', definicion: 'Flema que cambia de blanca o transparente a amarilla oscura o verde, y se espesa.' },
    { icono: 'AlertTriangle', termino: 'Retención de dióxido de carbono', definicion: 'El gas que se debía botar se acumula. Da somnolencia, dolor de cabeza y confusión. Es una emergencia.' },
    { icono: 'Wind', termino: 'Ventilación no invasiva', definicion: 'Una máquina que empuja aire por una mascarilla y descansa los músculos, sin tubo en la tráquea.' },
  ],
  mapa: {
    centro: 'Exacerbación de la EPOC',
    ramas: [
      { titulo: '¿Es o se parece?', icono: 'Search', nodos: ['Neumonía', 'Embolia pulmonar', 'Falla cardiaca', 'Neumotórax'] },
      { titulo: 'Medir', icono: 'Ruler', nodos: ['Ahogo del 0 al 10', 'Respiración y pulso', 'Saturación', 'Conciencia'] },
      { titulo: 'Abrir', icono: 'Wind', nodos: ['Salbutamol', 'Ipratropio', 'Con cámara o nebulizador'] },
      { titulo: 'Desinflamar', icono: 'Pill', nodos: ['Prednisona 40 mg', 'Hasta cinco días', 'Vigilar la glucosa'] },
      { titulo: 'Antibiótico', icono: 'Bug', nodos: ['Flema purulenta', 'Cinco días en total'] },
      { titulo: 'Oxígeno', icono: 'Gauge', nodos: ['Con medida', 'De 88 a 92 %', 'Ventilación si hay acidosis'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero, qué se está quemando',
      parrafos: [
        'Un bombero no escoge la manguera antes de ver el fuego. Con la EPOC se hace al revés todos los días. La persona se ahoga, tiene EPOC, y se asume que es la EPOC.',
        'Una exacerbación es más ahogo, más tos o más flema que se instala en días. A veces la dispara un virus, una bacteria o la contaminación, y muchas veces no se sabe. Además hay cuatro cuadros que la imitan o la empeoran: neumonía, embolia pulmonar, falla cardiaca y neumotórax [1]. Ninguno se arregla con el paquete de la vez pasada.',
        '¿Tan frecuentes son? En Francia buscaron coágulos en 740 personas hospitalizadas por empeoramiento de su EPOC. Los encontraron en 5,9 de cada cien. Y en algunos casos nadie los sospechaba [4].',
        'Desde el mostrador no vas a diagnosticar ninguno. Sí puedes hacer cuatro preguntas. ¿Le duele el pecho al respirar? ¿Tiene fiebre alta o escalofrío? ¿Se le hincharon las piernas, o una más que la otra? ¿Empezó de golpe? Un sí en cualquiera cambia el camino: urgencias, y ya.',
      ],
    },
    {
      titulo: 'Después, qué tan grande es el fuego',
      parrafos: [
        'Durante años la gravedad se definía por el tratamiento. Si te dieron corticoide, fue moderada. El problema se ve solo: no ayuda a decidir qué dar. GOLD 2026 mide la gravedad por cómo llega la persona, con la propuesta de Roma [3].',
        'Se miran el ahogo en una escala de cero a diez, la respiración, el pulso, la saturación y, si se puede, la proteína C reactiva. La tabla tiene los cortes. Lo grave se confirma con gases en sangre: poco oxígeno, o mucho dióxido de carbono con la sangre ácida.',
        'Los dos sistemas conviven, y conviene no mezclarlos. Para saber el riesgo a futuro, en la clasificación ABE, sigue contando si hubo corticoide, antibiótico u hospital. Para decidir hoy, cuentan los signos de hoy.',
        'Benavides respira veintiséis veces por minuto. Su pulso es 104 y satura 88 %. Le da siete de diez al ahogo. Tú no tienes gases en la farmacia. No los necesitas para saber que esto no se resuelve con una venta. Le consigues una silla y llamas al servicio de urgencias.',
      ],
    },
    {
      titulo: 'Abrir el paso',
      parrafos: [
        'Lo primero en llegar es el broncodilatador de acción corta: salbutamol, con ipratropio o sin él [1]. No cura la exacerbación. Compra tiempo y descansa los músculos mientras lo demás actúa.',
        '¿Nebulizado o con cámara? La revisión que los comparó reunió apenas 250 personas y no encontró una diferencia clara en la mayoría de los resultados [5]. Se escoge por lo que la persona puede hacer. Quien está agotado quizá no logre usar bien la cámara.',
        'Si se nebuliza, hay un detalle que casi nadie revisa: con qué gas. Un nebulizador movido por oxígeno le entrega oxígeno a chorro a alguien que tal vez no lo tolera. Más adelante verás por qué importa.',
        'Lo que ya no se usa es la aminofilina ni la teofilina. GOLD las desaconseja en la crisis por sus efectos adversos [1]. Y el inhalador de base no se abandona: se retoma o se empieza tan pronto como se pueda.',
      ],
    },
    {
      titulo: 'Desinflamar, pero cinco días',
      parrafos: [
        'El corticoide sistémico acorta la crisis. En los ensayos evitó un fracaso del tratamiento por cada nueve personas. No cambió la mortalidad. Y una de cada seis tuvo un efecto adverso que no habría tenido, sobre todo azúcar alta [6].',
        '¿Por cuánto tiempo? Un ensayo suizo lo resolvió. Dio 40 miligramos de prednisona a dos grupos, uno por cinco días y otro por catorce. En los seis meses siguientes recayeron casi los mismos: 37 y 38 de cada cien [7]. Nueve días más de corticoide no compraron nada. GOLD 2026 lo fija así: hasta cinco días [1].',
        'Por boca funciona igual que por la vena, y sube menos el azúcar [6]. Con cinco días no hace falta bajar la dosis poco a poco en la mayoría de la gente. Quien toma corticoides seguido es otra historia, y la decide el médico.',
        'Hay una pregunta abierta: ¿lo necesitan todos? En consultorios británicos midieron los eosinófilos en el momento de la crisis. Dieron prednisolona solo a quien los tenía altos. No les fue peor que a quienes la recibieron por norma [8]. Todavía no es la práctica habitual. Pero anuncia hacia dónde va esto: menos corticoide, mejor repartido.',
        'Para Benavides esto pesa más. Tiene diabetes. Con la prednisona, su glucosa va a subir por la tarde. Necesita saberlo, medirse más y tener claro cuándo llamar.',
      ],
    },
    {
      titulo: 'El antibiótico: agua para la madera',
      parrafos: [
        'En la EPOC el antibiótico se pide casi por costumbre. Pero no todas las crisis son bacterianas, y un antibiótico no abre bronquios ni mata virus.',
        'La pista más útil es la flema. En un ensayo clásico definieron la crisis con tres datos: más ahogo, más flema y flema purulenta. Con antibiótico mejoró el 68 %, y con placebo el 55 % [9]. Lee la segunda cifra otra vez. Más de la mitad mejoró sin él.',
        'Las revisiones posteriores cuentan lo mismo. En pacientes de consulta externa, los fracasos bajaron de 295 a 212 por cada mil. En hospitalizados el efecto fue dudoso. En cuidado intensivo fue grande [10]. A más gravedad, más sentido tiene.',
        'GOLD lo pide para quien tiene flema purulenta, para algunos con infecciones previas y para quien necesita ventilación. Cinco días en total [1,3]. ¿Cuál? Depende de las bacterias y las resistencias de tu ciudad, de las alergias y de los antibióticos recientes. No hay uno que sirva para todos, y el de la vez pasada puede ser justo el que ya no funciona.',
        'Una gota de sangre puede ayudar. En 653 personas atendidas en consultorios, medir la proteína C reactiva bajó el uso de antibióticos del 77 al 57 %, sin que se recuperaran peor [11].',
      ],
    },
    {
      titulo: 'Oxígeno: el aire que también alimenta el fuego',
      parrafos: [
        'Esto Benavides lo sabe mejor que tú: el oxígeno aviva. En la EPOC, demasiado oxígeno puede hacer que se acumule dióxido de carbono. La persona se pone somnolienta y deja de respirar bien.',
        'Lo probaron en las ambulancias de Tasmania. A unos pacientes les dieron oxígeno a chorro, como siempre. A otros, el necesario para saturar entre 88 y 92 %. Murieron 9 de cada cien en el primer grupo y 4 en el segundo [12]. Pocas cosas en esta unidad salvan tanto y cuestan tan poco.',
        'Si aun así la sangre se vuelve ácida, se necesita ventilación con mascarilla. En quienes la requieren, evita una muerte por cada doce tratados [13]. Esa es la razón de llegar a tiempo.',
        'Benavides fue en ambulancia. Los gases salieron sin acidosis. Le dieron salbutamol con ipratropio, 40 miligramos de prednisolona y un antibiótico, porque la flema era purulenta. El lunes vuelve por sus medicamentos. Trae cinco días de cada uno y una cita. «Era madera», te dice. Le respondes que esta vez sí. Que la próxima también hay que mirar.',
        'Y le adviertes algo más. Sentirse mejor tarda una semana, más o menos. Recuperar todo puede tomar más de un mes, y algunos no lo logran por completo [1,14]. Estar cansado el día diez no significa que necesite otra tanda.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'La gravedad según la propuesta de Roma',
      alt: 'Tabla con seis medidas y sus cortes para una exacerbación leve, moderada o grave de la EPOC.',
      columnas: ['Medida', 'Leve', 'Moderada', 'Grave'],
      filas: [
        ['Ahogo, de 0 a 10', 'Menos de 5', '5 o más', '5 o más'],
        ['Respiraciones por minuto', 'Menos de 24', '24 o más', '24 o más'],
        ['Pulso por minuto', 'Menos de 95', '95 o más', '95 o más'],
        ['Saturación en reposo', '92 % o más', 'Menos de 92 %, o cae más de 3 puntos', 'Menos de 92 %, o cae más de 3 puntos'],
        ['Proteína C reactiva', 'Menos de 10 mg/L', '10 mg/L o más', '10 mg/L o más'],
        ['Gases y conciencia', 'No hacen falta', 'Conciencia normal', 'Oxígeno bajo, o dióxido de carbono alto con sangre ácida. Puede haber confusión'],
      ],
      nota: 'En ciudades altas la saturación basal es menor. Compara con el valor habitual de esa persona.',
      fuente: 'GOLD 2026, según Cazzola y otros [3].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Cuando alguien pide «lo de la otra vez»',
      alt: 'Árbol de tres preguntas en la farmacia: señales de otra causa o gravedad, signos moderados, y flema purulenta. Lleva a urgencias, a consulta el mismo día o al plan acordado.',
      preguntas: [
        { pregunta: '¿Hay dolor en el pecho, confusión, labios azules, inicio brusco o piernas hinchadas?', respuestas: [
          { cuando: 'Sí', hacer: 'Emergencias. Se queda sentado y acompañado mientras llega la ayuda.', tono: 'alto' },
          { cuando: 'No', hacer: 'Mide respiración, pulso y saturación.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Respira 24 veces o más, tiene el pulso en 95 o más, o satura menos de lo habitual?', respuestas: [
          { cuando: 'Sí', hacer: 'Atención médica hoy mismo. No se manda a casa con una venta.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pregunta por la flema y por su plan de acción.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿La flema cambió a verde o amarilla oscura?', respuestas: [
          { cuando: 'Sí', hacer: 'Consulta médica: puede necesitar antibiótico, y hay que formularlo.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Broncodilatador de alivio según su plan y control en 48 horas, o antes si empeora.', tono: 'bien' },
        ] },
      ],
      nota: 'Orientación nuestra para la farmacia, con los cortes de GOLD 2026. No reemplaza la valoración médica [3].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Cinco días contra catorce',
      alt: 'Dos barras casi iguales: recayó el 37,2 % con cinco días de corticoide y el 38,4 % con catorce días.',
      eje: 'Personas con otra exacerbación en seis meses, por cada cien',
      barras: [
        { etiqueta: 'Prednisona 40 mg, 5 días', valor: 37.2, rotulo: '37,2 %', tono: 'bien' },
        { etiqueta: 'Prednisona 40 mg, 14 días', valor: 38.4, rotulo: '38,4 %', tono: 'normal' },
      ],
      nota: 'El grupo de catorce días recibió, en promedio, el doble de corticoide.',
      fuente: 'Ensayo REDUCE, 2013 [7].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 6, titulo: 'Cuánto tarda en pasar',
      alt: 'Cuatro momentos de la recuperación: día cinco, primera semana, cinco semanas y tres meses.',
      hitos: [
        { cuando: 'Día 5', titulo: 'Terminan los medicamentos de la crisis', texto: 'Corticoide y antibiótico, si lo hubo. El inhalador de base sigue.', tono: 'normal' },
        { cuando: 'Primera semana', titulo: 'La mitad ya se siente como antes', texto: 'Si empeora en vez de mejorar, se consulta de nuevo.', tono: 'bien' },
        { cuando: 'Cinco semanas', titulo: 'Tres de cada cuatro recuperaron el soplo', texto: 'Es buen momento para revisar el tratamiento y empezar la rehabilitación.', tono: 'normal' },
        { cuando: 'Tres meses', titulo: 'Unos siete de cada cien aún no', texto: 'Merecen una valoración, no otra tanda automática.', tono: 'alerta' },
      ],
      fuente: 'Seguimiento de 504 exacerbaciones en Londres [14].',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta',
      titulo: 'Somnoliento después de ponerle oxígeno',
      texto: 'No está descansando. Puede estar reteniendo dióxido de carbono. Se avisa de inmediato, se revisa el flujo y no se le deja solo.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: [1, 2],
      pregunta: 'Una mujer con EPOC se ahogó de golpe anoche. Le duele el costado al respirar y tiene una pantorrilla hinchada. No tiene flema. ¿Qué haces?',
      opciones: [
        { texto: 'Remitirla a urgencias ya: puede ser una embolia pulmonar.', correcta: true, retro: 'Inicio brusco, dolor al respirar y una sola pierna hinchada. Eso no es su crisis de siempre.' },
        { texto: 'Entregarle el salbutamol y pedirle que vuelva mañana.', correcta: false, retro: 'Una noche puede ser demasiado. El salbutamol no trata un coágulo.' },
        { texto: 'Sugerirle que adelante la cita de control de este mes.', correcta: false, retro: 'Las señales piden atención inmediata, no una cita más cercana.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'La fórmula dice: prednisona 40 mg al día por catorce días, por una exacerbación de EPOC. ¿Qué planteas?',
      opciones: [
        { texto: 'Nada: a mayor duración, menor probabilidad de recaer.', correcta: false, retro: 'Se comparó, y las recaídas fueron casi iguales con cinco días y con catorce.' },
        { texto: 'Preguntar si hay un motivo para pasar de cinco días.', correcta: true, retro: 'Puede haberlo, y por eso se pregunta. Si no lo hay, cinco días protegen igual con menos corticoide.' },
        { texto: 'Bajarla a veinte miligramos para compensar los días.', correcta: false, retro: 'Eso cambia la formulación sin consultarlo, y la dosis estudiada es de 40 miligramos.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿En cuál de estas personas tiene más sentido el antibiótico?',
      opciones: [
        { texto: 'Más ahogo desde ayer, con flema blanca igual a la de siempre.', correcta: false, retro: 'Sin cambio en la flema, es poco probable que ayude.' },
        { texto: 'Congestión nasal, dolor de garganta y un poco más de tos.', correcta: false, retro: 'Eso apunta a un virus. El antibiótico no lo trata.' },
        { texto: 'Más ahogo, más flema y un cambio a color verde espeso.', correcta: true, retro: 'Son los tres datos clásicos. La flema purulenta es el que más pesa.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Prepara la conversación sobre el antibiótico', texto: 'Mira en la ficha de la amoxicilina las alergias, las dosis y las interacciones. Escribe dos preguntas para hacer antes de entregarla.', boton: 'Ver amoxicilina', ruta: '/vademecum/amoxicilina' },
    { titulo: 'Practica con el imitador más traicionero', texto: 'El caso de embolia pulmonar te enseña a dudar de un ahogo que «parece» EPOC.', boton: 'Ir al caso de embolia', ruta: '/casos-clinicos/embolia-pulmonar' },
  ],
  ejemploResuelto: {
    titulo: 'Cinco días en tabletas y en miligramos',
    enunciado: 'Formularon prednisona, 40 miligramos al día por cinco días. En tu farmacia hay tabletas de 5 y de 20 miligramos. La persona es Benavides, que tiene diabetes. Vas a calcular qué entregas y qué le evitas frente a la tanda antigua de catorce días.',
    pasos: [
      { titulo: 'Dosis diaria en tabletas', accion: '40 entre 20 son 2 tabletas. Con las de 5 serían 8.', porque: 'Menos tabletas, menos errores. Dos juntas en la mañana se recuerdan mejor que ocho.' },
      { titulo: 'Cantidad total', accion: '2 por 5 días son 10 tabletas de 20 miligramos.', porque: 'Se entrega el número exacto. Lo que sobra termina en la próxima automedicación.' },
      { titulo: 'Compara la exposición', accion: '40 por 5 son 200 miligramos. 40 por 14 son 560. Se evitan 360.', porque: 'El beneficio en recaídas fue el mismo en el ensayo [7]. Esos 360 miligramos solo suman daño.' },
      { titulo: 'Adáptalo a la diabetes', accion: 'Acuerda con su médico cuándo medirse, qué valor debe hacerlo llamar y si cambia algo del tratamiento esos días.', porque: 'El corticoide sube la glucosa. Quien ya tiene diabetes lo nota más [6].' },
    ],
    conclusion: 'Entregar diez tabletas exactas, con una hora y una señal de alarma, también es farmacología.',
  },
  practica: {
    titulo: 'La llamada de las ocho de la noche',
    objetivo: [2, 4],
    enunciado: 'Llama la nieta de Chindoy, un artesano de sesenta y ocho años de Sibundoy que tiene EPOC. Desde ayer está más ahogado. La flema sigue blanca. No tiene fiebre ni dolor. Habla en frases completas y le da cuatro de diez al ahogo. Respira 20 veces por minuto y su pulso es 88. Satura 90 %. Su valor de siempre, anotado en el carné, es 91 %. En la casa hay azitromicina de una crisis pasada y ella pregunta si se la da.',
    preguntas: [
      '¿Qué tan grave parece esta exacerbación?',
      '¿Qué significa el 90 % en este caso?',
      '¿Le recomiendas la azitromicina que quedó?',
      '¿Qué le dejas claro antes de colgar?',
    ],
    pistas: [
      'Compara cada signo con la columna «leve» de la tabla.',
      'Sibundoy queda a más de dos mil metros. Mira cuánto cambió, no solo cuánto marca.',
      'Busca en la descripción el dato que justificaría un antibiótico.',
    ],
    solucion: [
      'Parece leve: ahogo menor de cinco, respiración y pulso por debajo de los cortes, y conciencia normal.',
      'Bajó un punto frente a su valor habitual. En una ciudad alta, estar por debajo de 92 % puede ser lo suyo. Lo que alarma es una caída de más de tres puntos [3].',
      'No. La flema no cambió, no hay fórmula para este episodio y es una sobra de otra crisis. Además, ese antibiótico puede afectar el ritmo del corazón.',
      'Que use el broncodilatador de alivio como dice su plan y que siga con el de base. Que mañana lo valore un médico. Y que vayan a urgencias esta misma noche si habla entrecortado, si se confunde, si le duele el pecho o si la saturación baja a 87 % o menos.',
    ],
  },
  caso: {
    titulo: 'El paciente que se quedó dormido',
    objetivo: 5,
    contexto: 'En una sala de urgencias, una mujer de setenta y cuatro años con EPOC recibe salbutamol nebulizado con oxígeno a ocho litros por minuto. Al llegar saturaba 84 % y estaba angustiada. Cuarenta minutos después satura 99 % y duerme. La hija agradece: «Por fin descansó». Tú estás revisando los medicamentos y notas que cuesta despertarla.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Avisar ya que está somnolienta con 99 % y recibe oxígeno a chorro.', correcta: true, retro: 'Correcto. Puede estar reteniendo dióxido de carbono. El equipo ajusta el oxígeno, pide gases y valora la ventilación. La meta en el ensayo fue de 88 a 92 %.' },
      { texto: 'Dejarla dormir, porque una saturación de 99 % indica que mejoró.', correcta: false, retro: 'La saturación no mide el dióxido de carbono. El 99 % y el sueño, juntos, son la alarma.' },
      { texto: 'Quitarle el oxígeno del todo y esperar a que despierte por sí sola.', correcta: false, retro: 'Quitarlo de golpe puede dejarla sin oxígeno. Se ajusta, y lo hace el equipo tratante.' },
    ],
  },
  errores: [
    { error: 'Repetir el paquete de la crisis anterior.', correccion: 'Cada episodio se valora de nuevo. Neumonía, embolia, falla cardiaca y neumotórax se le parecen [1].' },
    { error: 'Dar antibiótico a toda exacerbación.', correccion: 'Ayuda más con flema purulenta y en los cuadros graves. En un ensayo, más de la mitad mejoró con placebo [9].' },
    { error: 'Formular catorce días de corticoide «para que no recaiga».', correccion: 'Con cinco días las recaídas fueron las mismas [7].' },
    { error: 'Buscar una saturación de 98 % en quien tiene EPOC.', correccion: 'En la crisis se busca de 88 a 92 %. Con oxígeno a chorro murieron más personas [12].' },
    { error: 'Suspender el inhalador de base mientras dura la crisis.', correccion: 'El de alivio se suma. El de acción larga se mantiene o se empieza pronto [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué cuatro cuadros imitan una exacerbación?', respuesta: 'Neumonía, embolia pulmonar, falla cardiaca y neumotórax.' },
    { objetivo: 2, pregunta: '¿Qué valores hacen pensar en una exacerbación al menos moderada?', respuesta: 'Ahogo de 5 o más, 24 respiraciones o más, pulso de 95 o más y saturación menor de 92 %, o una caída de más de 3 puntos.' },
    { objetivo: 3, pregunta: '¿Cuál es la pauta de corticoide que se estudió?', respuesta: 'Prednisona, 40 miligramos al día por cinco días, por boca. En la diabetes se vigila la glucosa.' },
    { objetivo: 4, pregunta: '¿Cuál es la mejor pista a favor del antibiótico?', respuesta: 'La flema purulenta. Si se da, son cinco días en total.' },
    { objetivo: 5, pregunta: '¿Por qué se limita el oxígeno?', respuesta: 'Porque en exceso puede acumularse dióxido de carbono. En la crisis de EPOC se ajusta para saturar entre 88 y 92 %.' },
    { objetivo: 3, pregunta: '¿Qué le dices a quien sigue cansado al día diez?', respuesta: 'Que la recuperación completa puede tomar semanas. Si mejora despacio, se espera; si empeora, se consulta. No se repite la tanda por cuenta propia.' },
  ],
  resumen: [
    'Antes de tratar, pregunta si es una exacerbación o algo que se le parece.',
    'La gravedad se mide con ahogo, respiración, pulso, saturación y conciencia.',
    'Broncodilatador corto primero. Corticoide por boca, 40 miligramos, hasta cinco días.',
    'Antibiótico si la flema es purulenta o el cuadro es grave, cinco días en total.',
    'Oxígeno con medida, de 88 a 92 %. Una persona que se duerme con mucho oxígeno es una emergencia.',
  ],
  referencias: [AGUSTI, ROMA, CAZZOLA, EMBOLIA, NEBULIZADOR, CORTICOIDE, REDUCE, STARR2, ANTHONISEN, ANTIBIOTICOS, PCR, AUSTIN, VNI, RECUPERACION],
  keywords: ['exacerbación de la EPOC', 'propuesta de Roma', 'prednisona cinco días', 'antibiótico en EPOC', 'flema purulenta', 'oxígeno controlado'],
};
