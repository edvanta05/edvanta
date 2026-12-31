/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): fichas de morfina, fentanilo en parche,
 *     metadona, tramadol, meperidina, hidromorfona, oxicodona y tapentadol
 *     (DailyMed, Estados Unidos).
 *   Solo resumen: Osborne 1986, Klimas 2014, Dean 2004, King 2011, Andersen 2003, Sarmiento 2020, Hilado
 *     2020, Grond 2000, Fournier 2015, Schlick 2015; Lopez 2024 y Weerasinghe
 *     (figuras). Ciszkowski 2009 es una carta sin resumen en PubMed.
 *
 * Puntos discutibles:
 *   - Fentanilo en falla renal grave: la revisión de Dean 2004 lo considera
 *     aparentemente seguro; la ficha del parche pide evitarlo. La clase dice las
 *     dos cosas y deja la decisión al equipo tratante.
 *   - Meperidina y convulsiones: la ficha lo advierte; Schlick 2015 cree que el
 *     riesgo se ha exagerado y que la evidencia es escasa.
 *   - Tramadol e hipoglucemia: estudio observacional, comparado con codeína.
 *   - Cuánto alivio aporta la M6G: Klimas 2014 calcula que casi todo; Andersen
 *     2003 cree que menos. La clase nombra las dos posturas.
 *   - Los saltos (mioclonías) y la M3G: es una sospecha, no una causa probada.
 * Las personas son ficticias. Cuenta propia: 18,4 % es cerca de 1 de cada 5
 * (39 de 212); 4,7 % es cerca de 1 de cada 20.
 */
import {
  ANDERSEN, CHOUMET, CISZ, DEAN, FFENTANILO, FHIDRO, FMEPER, FMETADONA, FMORFINA, FOURNIER, FOXI,
  FTAPEN, FTRAMADOL, GROND, HILADO, KING, KLIMAS, LOPEZ, OSBORNE, SARMIENTO, SCHLICK, WEERA,
} from './fuentes.mjs';

export default {
  titulo: 'Farmacocinética de los opioides y particularidades por molécula',
  estiloCitas: 'vancouver',
  duracion: 26,

  bienvenida: {
    texto: 'Imagina la misma dosis, la misma hora y el mismo frasco. A una señora le quita el dolor y a su vecina la deja dormida tres días. No es mala suerte. Es lo que cada cuerpo hace con cada molécula. Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Hoy vamos a conocer a los opioides por su carácter: quién depende del riñón, quién del hígado, quién se queda en la piel y quién se va cuando quiere.',
  },
  objetivo: 'Vas a poder mirar la fórmula de un opioide y preguntarte por el riñón, los genes, la piel y las mezclas, antes de que el problema aparezca.',
  gancho: {
    titulo: 'La señora que se fue quedando dormida',
    texto: 'Doña Ligia tiene 79 años, vive en el Socorro y sus riñones trabajan muy poco. El martes le formularon morfina por boca para una fractura de la cadera que no pueden operar. El martes y el miércoles, bien. El jueves empezó a dar saltos con los brazos. El viernes no abre los ojos. La hija jura que no le dio ni una gota de más, y es verdad. Es una historia inventada, pero en los libros hay varias iguales. ¿De dónde salió tanta morfina?',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/glomerulo-nefropatia-diabetica-biopsia.webp', ancho: 645, alto: 645,
      credito: { fuente: 'Weerasooriya L, Howie AJ, Wakeman MP, et al. Pediatr Nephrol. 2023;39(6):1865–73, figura 2', url: 'https://doi.org/10.1007/s00467-023-06254-9', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Filtro del riñón al microscopio, teñido de rosado, con zonas engrosadas señaladas con flechas.',
      pie: 'Uno de los filtros del riñón, enfermo por la diabetes. Las flechas dobles muestran un nudo de tejido que ocupa el lugar donde debería pasar la sangre. La flecha sola, una arteriola endurecida [1]. Por filtros así tienen que salir los restos de la morfina. Es la biopsia de un niño con diabetes, no de doña Ligia.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/torsades-de-pointes-metadona-electrocardiograma.webp', ancho: 792, alto: 467,
      credito: { fuente: 'Lopez OJ, Othon D, Ng-Wong YK, et al. J Investig Med High Impact Case Rep. 2024;12:23247096241286373, figura 5', url: 'https://doi.org/10.1177/23247096241286373', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Trazo de electrocardiograma con ondas anchas que crecen y se encogen, como si giraran sobre la línea.',
      pie: 'Electrocardiograma de una mujer de 40 años con metadona diaria durante más de veinte años. El trazo se retuerce y el corazón deja de bombear. También tenía el potasio bajo, y se sospechó un problema de nacimiento [20]. Así que la metadona no fue la única causa. Casi nunca lo es, y por eso se pregunta por todo lo demás.',
    },
  ],

  activacion: [
    { pregunta: '¿Por qué una dosis de morfina por vena es mucho menor que la misma dosis por boca?', respuesta: 'Porque por boca el hígado se queda con más de la mitad antes de que llegue a la sangre. Lo verás en la primera parte.' },
    { pregunta: 'Quitas un parche de fentanilo. ¿En cuánto tiempo se acaba el efecto?', respuesta: 'En muchas horas, no en minutos. La piel guardó una reserva y la sigue soltando.' },
  ],

  objetivos: [
    'Explicar por qué la morfina se vuelve peligrosa cuando el riñón falla.',
    'Predecir qué puede pasar con codeína o tramadol según el metabolismo de la persona.',
    'Enseñar el uso seguro de un parche de fentanilo, desde ponerlo hasta desecharlo.',
    'Reconocer por qué la metadona exige más tiempo y más cuidado.',
    'Detectar en una fórmula las mezclas y condiciones que cambian el efecto de un opioide.',
  ],

  conceptos: [
    { icono: 'Filter', termino: 'Primer paso', definicion: 'Lo que el hígado destruye o transforma de un fármaco tomado por boca, antes de que llegue al resto del cuerpo.' },
    { icono: 'FlaskConical', termino: 'Metabolito activo', definicion: 'Un producto del metabolismo que también tiene efecto. A veces, más que el fármaco original.' },
    { icono: 'Fingerprint', termino: 'Metabolizador ultrarrápido', definicion: 'Persona cuyos genes le dan más actividad de una enzima. Convierte la codeína y el tramadol muy rápido.' },
    { icono: 'Layers', termino: 'Depósito en la piel', definicion: 'La reserva de fentanilo que queda debajo del parche y sigue entrando a la sangre después de quitarlo [2].' },
    { icono: 'Clock', termino: 'Vida media', definicion: 'El tiempo que tarda el nivel de un fármaco en bajar a la mitad.' },
  ],

  mapa: {
    centro: 'El carácter de cada opioide',
    ramas: [
      { titulo: 'Mira el riñón', icono: 'Droplets', nodos: ['Morfina', 'Codeína', 'Meperidina', 'Hidromorfona con cautela'] },
      { titulo: 'Mira los genes', icono: 'Fingerprint', nodos: ['Codeína', 'Tramadol'] },
      { titulo: 'Mira la piel', icono: 'Layers', nodos: ['Parche de fentanilo', 'Calor', 'Desecho'] },
      { titulo: 'Mira el reloj', icono: 'Clock', nodos: ['Metadona', 'QT', 'Días para estabilizar'] },
    ],
  },

  secciones: [
    {
      titulo: 'La morfina no trabaja sola',
      parrafos: [
        'Cuando te tragas una tableta de morfina, menos del 40 % llega a la sangre [3]. El resto se queda en el hígado. Por eso las dosis por boca y por vena no se intercambian. Confundirlas es uno de los errores que matan.',
        'El hígado le pega a la morfina un azúcar para que salga por la orina. Suena a basura lista para botar. Pero uno de esos paquetes, llamado M6G, se agarra al receptor mejor que la propia morfina. Unos investigadores calculan que casi todo el alivio por vía oral lo pone él [4]. Otros creen que es mucho menos [5]. Lo que no se discute es la puerta de salida: el riñón.',
        'Ahora mira qué pasa si la salida está tapada. En 1986 unos médicos ingleses describieron a tres personas con falla renal e intoxicadas con morfina. Tenían las pupilas pequeñas y casi no respiraban. Les buscaron morfina en la sangre y no encontraron. Lo que había, y mucho, era M6G [6].',
        'Eso le pasó a doña Ligia. Nadie le dio de más. Cada dosis dejó un paquete que no pudo salir. El viernes tenía encima el martes, el miércoles y el jueves. Los saltos en los brazos eran un aviso. Se han descrito con morfina, y se sospecha de otro de sus metabolitos, el M3G [5].',
      ],
    },
    {
      titulo: 'Si el riñón falla, ¿a quién llamas?',
      parrafos: [
        'Una revisión sobre personas en diálisis ordenó el asunto en tres grupos. Morfina y codeína, mejor evitarlas. Hidromorfona y oxicodona, con cautela y vigilancia. Metadona y fentanilo parecen más seguros [7]. Otra revisión, hecha en cáncer, llegó a algo parecido, y avisó que las pruebas son de muy baja calidad [8]. Es lo mejor que hay. No es una certeza.',
        'Con los del medio, la ficha ayuda. La hidromorfona se empieza entre la cuarta parte y la mitad de la dosis usual, según el daño del riñón [9]. La oxicodona sube cerca de la mitad en la sangre cuando el riñón trabaja mal [10].',
        'Y aquí hay una pelea que debes conocer. Las revisiones prefieren el fentanilo en la falla renal. Pero la ficha del parche pide no usarlo cuando el daño es grave [11]. No es que alguien mienta. La ficha habla de un parche que no se puede ajustar hora por hora. Si te llega esa fórmula, no la rechaces ni la sueltes sin más. Pregunta quién va a vigilar.',
        'La meperidina merece un renglón. Deja un metabolito que puede causar convulsiones cuando se acumula [12]. Un grupo revisó los casos publicados y cree que el riesgo se ha exagerado [13]. Aun así, para un dolor de varios días hay opciones mejores.',
      ],
    },
    {
      titulo: 'Un gen decide por la codeína y el tramadol',
      parrafos: [
        'La codeína, tal cual, casi no alivia. Una enzima del hígado, la CYP2D6, convierte una parte en morfina. El tramadol se parece: la misma enzima fabrica su compañero fuerte, llamado M1 [15].',
        'Pero no todos tenemos la misma enzima. En 212 colombianos estudiados, casi uno de cada cinco la tenía ultrarrápida. Uno de cada veinte casi no la tenía [16]. El que no la tiene te dice que eso es agua. El ultrarrápido puede fabricar tanto opioide que deja de respirar.',
        'No es teoría. Un niño murió después de una cirugía de amígdalas, con una dosis normal de codeína. Era ultrarrápido [17]. Por eso el tramadol está contraindicado antes de los 12 años, y antes de los 18 después de operar amígdalas o adenoides [15].',
        'El tramadol tiene otra cara. Sube la serotonina y la noradrenalina, puede causar convulsiones a dosis normales y no se junta con un inhibidor de la MAO. Además baja el azúcar. En un estudio grande, quien empezaba tramadol terminó más veces hospitalizado por hipoglucemia que quien empezaba codeína [18]. Fueron pocos casos, y el estudio no prueba la causa. Pero en una persona con diabetes vale la pregunta.',
      ],
    },
    {
      titulo: 'Un parche no es una curita',
      parrafos: [
        'El parche de fentanilo tarda en arrancar. Primero llena la piel que tiene debajo, y desde ahí pasa a la sangre. El nivel se estabiliza al tercer día. Y cuando lo quitas, la piel sigue soltando [2]. Por eso no sirve para el dolor de una cirugía. Y por eso a quien se intoxica con un parche se le vigila muchas horas después de quitárselo.',
        'La ficha es estricta. Solo se usa en quien ya tolera opioides: por lo menos 60 miligramos diarios de morfina por boca, o su equivalente, durante una semana. No se le acerca calor. Ni manta eléctrica, ni bolsa caliente, ni sauna, porque entra más de golpe y ha habido muertes [11]. También sube con fármacos que frenan la CYP3A4, como la claritromicina.',
        'Y está el parche que sobra. Una niña de tres años, sana, apareció sin respuesta con el parche de un familiar pegado en la espalda. Murió [19]. Un parche usado todavía tiene fármaco. Se dobla por la mitad, con el pegante hacia adentro. No se deja en la caneca del baño. Cómo se recoge después depende de tu Fondo Rotatorio, así que averígualo antes de entregar el primero.',
      ],
    },
    {
      titulo: 'La metadona se mueve a su propio ritmo',
      parrafos: [
        'La metadona es barata, sirve por boca y no depende tanto del riñón. Entonces, ¿por qué asusta? Porque nadie sabe de antemano cuánto le va a durar a cada persona. Su vida media va de 8 a 59 horas [21].',
        'Imagínate un grifo abierto y un desagüe que no conoces. El primer día no pasa nada. El tercero, el balde se desborda. Y hay una trampa más: el efecto sobre la respiración llega más tarde que el alivio y dura más [21]. La persona siente dolor, se toma otra, y la que la va a dormir todavía viene en camino.',
        'También alarga el QT, que es el tiempo que el corazón necesita para recargarse. Si se estira demasiado, puede aparecer una arritmia como la de la imagen de esta clase. El riesgo sube con otros fármacos que hacen lo mismo y con el potasio bajo. Los expertos piden revisar esos factores y, según el caso, hacer un electrocardiograma [22].',
      ],
    },
    {
      titulo: 'De vuelta al Socorro',
      parrafos: [
        'La hija llamó a la droguería, no al hospital, porque era el teléfono que tenía a la mano. La química farmacéutica hizo una sola pregunta: «¿Ella responde si le habla duro?». No respondía. «Cuelgue y pida la ambulancia. Yo llamo al hospital y les cuento».',
        'Les contó lo que importaba en veinte segundos: 79 años, falla renal, morfina por boca desde el martes, saltos en los brazos el jueves, hoy no despierta. Con eso, urgencias ya sabía qué buscar. Doña Ligia recibió naloxona, y varias veces, porque la M6G seguía ahí. Cada ampolla la despertaba un rato y después volvía el sueño. De eso trata la próxima clase.',
        'Volvió a la casa con otro opioide, en dosis baja y con una visita cada dos días. En la droguería cambiaron una costumbre. Ahora, cuando llega morfina para alguien mayor, preguntan por el riñón antes de buscar el frasco. La ficha advierte que los metabolitos se acumulan [3]. Alguien tiene que leérsela a la persona que está al otro lado del mostrador.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Tres dosis y una salida tapada',
      alt: 'Cuatro pasos: la morfina llega al hígado, se convierte en M6G, el riñón no lo saca, se acumula y frena la respiración.',
      origen: 'Morfina por boca, dosis normal',
      nodos: [
        { dibujo: 'higado', titulo: 'El hígado', efecto: 'Fabrica M6G', texto: 'Le pega un azúcar para que salga por la orina.', tono: 'normal' },
        { dibujo: 'rinon', titulo: 'El riñón enfermo', efecto: 'No lo saca', texto: 'La siguiente dosis llega cuando la anterior no ha salido.', tono: 'alerta' },
        { dibujo: 'cerebro', titulo: 'El cerebro', efecto: 'Recibe de más', texto: 'La M6G enciende el receptor mu con fuerza.', tono: 'alto' },
        { icono: 'AlertTriangle', titulo: 'Lo que se ve', efecto: 'Saltos, sueño, respiración lenta', texto: 'Puede tardar días en aparecer. La primera dosis no avisa.', tono: 'alto' },
      ],
      resultado: 'La dosis fue correcta. La persona no podía sacarla.',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Qué preguntar según la molécula',
      alt: 'Tabla de siete opioides con lo que cambia en el riñón y la pregunta clave antes de dispensar.',
      columnas: ['Molécula', 'Si el riñón falla', 'Pregunta antes de entregar'],
      filas: [
        ['Morfina', 'Evitarla si hay falla renal [7]', '¿Sufre de los riñones? ¿Orina normal?'],
        ['Hidromorfona', 'Empezar entre un cuarto y la mitad [9]', '¿Qué dosis tomaba antes?'],
        ['Oxicodona', 'Sube en la sangre [10]', '¿Toma algo para dormir?'],
        ['Tapentadol', 'No usarlo si el daño es grave [14]', '¿Toma antidepresivos?'],
        ['Tramadol', 'La ficha espacia las dosis si el daño es grave [15]', '¿Convulsiones, antidepresivos, diabetes?'],
        ['Fentanilo en parche', 'La ficha y las revisiones no coinciden', '¿Ya tomaba opioides? ¿Desde cuándo?'],
        ['Metadona', 'Depende menos del riñón [7]', '¿Problemas del corazón? ¿Qué más toma?'],
      ],
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'La enzima CYP2D6 en 212 colombianos',
      alt: 'De 212 colombianos, 18,4 % eran metabolizadores ultrarrápidos y 4,7 % eran lentos.',
      eje: 'Porcentaje de las personas estudiadas',
      barras: [
        { etiqueta: 'Ultrarrápidos', valor: 18.4, rotulo: '18,4 %', tono: 'alto' },
        { etiqueta: 'Lentos', valor: 4.7, rotulo: '4,7 %', tono: 'alerta' },
      ],
      nota: 'Eran personas mestizas y sanas. No representa a todo el país. Y sin una prueba genética, nadie sabe en qué grupo está.',
      fuente: 'Sarmiento 2020 [16].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Cuatro frases para entregar un parche',
      texto: 'No le ponga calor. No lo corte. Anote el día en que lo puso y quite el viejo antes de poner el nuevo. Al quitarlo, dóblelo y guárdelo con llave hasta entregarlo, que en la casa hay niños o visitas.',
    },
  ],

  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un hombre en diálisis lleva cuatro días con morfina por boca y empieza con saltos en las manos. ¿Qué piensas primero?',
      opciones: [
        { texto: 'Que le falta morfina y los saltos son dolor mal controlado, así que hay que subirla.', correcta: false, retro: 'Subirla sería echarle más agua al balde lleno. Los saltos con morfina y falla renal hacen pensar en metabolitos acumulados.' },
        { texto: 'Que se acumularon metabolitos que su riñón no saca, y hay que avisar ya.', correcta: true, retro: 'Es la pista temprana, antes del sueño profundo. Se llama al médico tratante ese mismo momento.' },
        { texto: 'Que es alérgico a la morfina y conviene darle un antihistamínico para la noche.', correcta: false, retro: 'Los saltos no son alergia. Y un antihistamínico que da sueño empeora las cosas.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una cuidadora cuenta que le pone una bolsa de agua caliente encima al parche de fentanilo «para que agarre». ¿Qué le dices?',
      opciones: [
        { texto: 'Que está bien si el agua es tibia y la bolsa va envuelta en una toalla delgada.', correcta: false, retro: 'Ninguna fuente de calor. El problema no es quemar la piel, es que entre más fármaco de golpe.' },
        { texto: 'Que es mejor cortar el parche por la mitad cuando sienta que está muy fuerte.', correcta: false, retro: 'Cortarlo puede dañar el sistema que controla la salida. La dosis la ajusta el médico.' },
        { texto: 'Que la quite ya, porque el calor hace entrar más fármaco y puede dormirlo del todo.', correcta: true, retro: 'Y después pregunta cómo está él ahora: si despierta fácil y cómo respira.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 2, titulo: 'Un paciente con los riñones cansados', texto: 'Revisa una fórmula completa y decide qué hay que cambiar o preguntar.', boton: 'Resolver el caso', ruta: '/casos-clinicos/enfermedad-renal-cronica' },
    { titulo: 'La ficha del tramadol', texto: 'Mira interacciones y contraindicaciones antes del próximo que te pidan sin fórmula.', boton: 'Abrir el vademécum', ruta: '/vademecum/tramadol' },
  ],

  ejemploResuelto: {
    titulo: 'El tramadol de Luz Dary',
    enunciado: 'Luz Dary, de 52 años, llega a una farmacia de Montelíbano con una fórmula de tramadol por un dolor de hombro. Toma fluoxetina y glibenclamida. Hace dos años tuvo una convulsión y nunca volvió a control. El caso es inventado.',
    pasos: [
      { titulo: 'Mira la fluoxetina', accion: 'Los dos suben la serotonina. Y la fluoxetina frena la CYP2D6.', porque: 'Puede haber temblor, sudor, agitación, y además menos alivio, porque se forma menos M1.' },
      { titulo: 'Mira la convulsión', accion: 'La anotas como dato que el médico quizá no tiene.', porque: 'El tramadol puede causar convulsiones a dosis normales, y más en quien ya tuvo una [15].' },
      { titulo: 'Mira la glibenclamida', accion: 'Preguntas si ha tenido bajones de azúcar.', porque: 'Los dos pueden bajarla. El riesgo se vio sobre todo en el primer mes [18].' },
      { titulo: 'Llama con una propuesta', accion: '«Doctor, tres cosas juntas: fluoxetina, convulsión previa y glibenclamida. ¿Lo cambiamos por algo sin serotonina?».', porque: 'Tres datos y una pregunta se responden en un minuto. «Hay una interacción» no se responde.' },
    ],
    conclusion: 'Ninguno de los tres datos estaba en la fórmula. Estaban en Luz Dary, y salieron porque alguien le preguntó.',
  },

  practica: {
    titulo: 'Cinco fórmulas, cinco preguntas', objetivo: [2, 4, 5],
    enunciado: 'Uno: codeína para una mamá que está lactando. Dos: metadona nueva para un hombre que toma claritromicina. Tres: parche de fentanilo para una mujer que nunca ha tomado opioides. Cuatro: tramadol para un niño de 9 años. Cinco: hidromorfona para un hombre con daño renal moderado.',
    preguntas: ['¿Qué pregunta o qué dato le falta a cada fórmula?', '¿Cuáles no entregas sin hablar con el médico?', '¿Qué le explicas a la persona mientras llamas?'],
    pistas: ['Repasa las cuatro miradas: riñón, genes, piel y reloj.', 'La claritromicina frena la CYP3A4 y también puede alargar el QT.'],
    solucion: [
      '**La mamá:** si es ultrarrápida, pasa más morfina a la leche. Llamas. Si ya la tomó, un bebé muy dormido o que no come es una urgencia.',
      '**La metadona:** la claritromicina puede subirla y sumarse en el QT. No se entrega sin llamar.',
      '**El parche:** no es para quien nunca ha tomado opioides. Llamas y lo explicas así.',
      '**El niño:** contraindicado por debajo de 12 años. No se entrega.',
      '**La hidromorfona:** verificas que la dosis de inicio sea reducida y quién lo va a revisar en estos días.',
      '**A todos:** «Quiero confirmar un dato con su médico para que esto le ayude y no le haga daño».',
    ],
  },

  caso: {
    titulo: 'El segundo día de metadona', objetivo: 4,
    contexto: 'Arcesio, de 60 años, empezó metadona ayer por un dolor de cáncer. Vive en Pitalito con su hermana. Ella llama a mediodía: el alivio le dura unas seis horas, la fórmula dice cada doce, y él quiere tomarse otra ahora. Está despierto, conversa y respira bien.',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que se la tome, porque si el dolor volvió es que la anterior ya salió del cuerpo.', correcta: false, retro: 'El alivio se fue, pero la metadona sigue ahí. Esa es la trampa: se suma con la siguiente.' },
      { texto: 'Que no la adelante, y que llamemos ya al médico para que le deje un rescate.', correcta: true, retro: 'El dolor hay que tratarlo hoy, con algo pensado para eso. Y le enseñas qué señales de sueño vigilar.' },
      { texto: 'Que suspenda la metadona hoy y mañana la retome con el horario de la fórmula.', correcta: false, retro: 'Lo deja sin alivio y desordena todavía más un tratamiento que necesita días estables.' },
      { texto: 'Que aguante hasta la noche, porque el cuerpo tarda unos cinco días en acostumbrarse.', correcta: false, retro: 'Es cierto que tarda días en estabilizarse. No es cierto que haya que aguantar el dolor mientras tanto.' },
    ],
  },

  errores: [
    { error: 'Pasar la dosis de morfina de vía oral a vena sin convertir.', correccion: 'Por boca llega menos del 40 %. La misma cifra por vena es una dosis mucho mayor [3].' },
    { error: 'Buscar la falla renal solo en quien dice «sufro del riñón».', correccion: 'Mucha gente mayor no lo sabe. Pregunta la edad, la diabetes, la presión y si hay un examen de creatinina reciente.' },
    { error: 'Creer que al quitar el parche se acaba el peligro.', correccion: 'La piel sigue soltando fentanilo. La persona necesita vigilancia, no una siesta.' },
    { error: 'Subir la dosis cuando la codeína o el tramadol «no hacen nada».', correccion: 'Quizá su cuerpo no los activa. Más cantidad no arregla eso. Se cambia de medicamento, y lo decide el médico.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Qué se acumula cuando se usa morfina con falla renal?', respuesta: 'La M6G, un metabolito activo que enciende el mismo receptor.' },
    { objetivo: 2, pregunta: '¿Qué puede pasarle a un ultrarrápido con una dosis normal de codeína?', respuesta: 'Que fabrique demasiada morfina y se le frene la respiración.' },
    { objetivo: 3, pregunta: '¿Qué se hace con un parche de fentanilo usado?', respuesta: 'Se dobla con el pegante hacia adentro y se guarda con llave, lejos de niños y mascotas, hasta entregarlo como indique el Fondo Rotatorio.' },
    { objetivo: 4, pregunta: '¿Por qué no se adelanta una dosis de metadona?', respuesta: 'Porque el alivio se acaba antes que el fármaco. La siguiente dosis se suma a lo que todavía queda.' },
    { objetivo: 5, pregunta: 'Nombra tres cosas que preguntas antes de entregar tramadol.', respuesta: 'Si toma antidepresivos, si ha convulsionado y si usa fármacos para bajar el azúcar.' },
  ],

  resumen: [
    'La morfina deja un metabolito activo que sale por el riñón. **Si el riñón falla, una dosis normal puede intoxicar** [6].',
    'La codeína y el tramadol dependen de una enzima que varía mucho entre personas.',
    'El parche de fentanilo tarda en empezar y en irse. No se le pone calor y nunca se bota abierto.',
    'La metadona dura más en el cuerpo que en el alivio. Nunca se adelanta una dosis.',
    'Cuatro miradas antes de entregar: riñón, genes, piel y reloj.',
  ],

  referencias: [
    WEERA, GROND, FMORFINA, KLIMAS, ANDERSEN, OSBORNE, DEAN, KING, FHIDRO, FOXI, FFENTANILO, FMEPER,
    SCHLICK, FTAPEN, FTRAMADOL, SARMIENTO, CISZ, FOURNIER, HILADO, LOPEZ, FMETADONA, CHOUMET,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'farmacocinética de los opioides', 'morfina en falla renal',
    'morfina-6-glucurónido', 'CYP2D6 en colombianos', 'parche de fentanilo', 'metadona y QT', 'tramadol interacciones', 'opioides en insuficiencia renal', 'hidromorfona',
  ],
};
