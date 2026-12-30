/**
 * Clase 7. Fuentes leídas en su texto oficial el 22-dic-2026: Ley 9 de 1979 (artículos 576
 * a 580); Ley 100 de 1993 (artículo 245); Decreto 677 de 1995 (artículos 1 a 3, 13 a 22, 102
 * y 103); Decreto 780 de 2016 (considerandos y artículos 2.5.3.10.1 a 2.5.3.10.28); Concepto
 * de 2016 sobre la 1403; Resolución 1403 (articulado); Resolución 2955 de 2007; Resolución
 * 1160 de 2016 (articulado y Anexo 1); Resolución 2190 de 2020; Decretos 334 y 335 de 2022 y
 * 1474 de 2023. De Tipke 2008 y Sakuda 2020 se leyó el texto completo.
 * No abrieron los sitios del INVIMA ni los normogramas del Estado. No hay cálculos propios.
 * El itinerario de la caja, el flujo y el formato de inventario son elaboración nuestra.
 */
import { ley9, ley100, dec677, dec780, res1403, res1160, dec334, dec335, dec1474, concepto, res2955, res2190, trs986, tipke } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: mapa de la regulación de calidad en Colombia',
  estiloCitas: 'vancouver',
  duracion: 20,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Aquí empieza la unidad de las normas, y prometemos algo: no vas a recitar números de decretos. Vas a acompañar una caja de medicamento desde la fábrica hasta el mostrador. En cada parada preguntaremos quién vigila, qué exige y dónde está escrito. Al final tendrás un mapa que cabe en una hoja.' },
  objetivo: 'El objetivo de esta clase es que, ante un problema de calidad, sepas qué autoridad responde, qué norma manda y cómo comprobar que esa norma sigue vigente.',
  gancho: {
    titulo: 'Cuarenta y tres archivos en una carpeta',
    texto: 'Arelis acaba de llegar a una distribuidora de medicamentos de Quibdó. Es su segundo día como responsable de calidad. En el computador encuentra una carpeta llamada «Normas», con cuarenta y tres archivos. Hay decretos repetidos, una guía en inglés, un proyecto sin firma y una resolución que alguien subrayó en 2009. A media mañana la llaman de la bodega. Llegó una caja húmeda, con el rótulo tan borroso que nadie puede leer el lote. Preguntan si la reciben, si la devuelven y a quién hay que avisarle. Arelis mira la carpeta. La respuesta está ahí adentro, pero ¿en cuál de los cuarenta y tres?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/vademecum.webp', ancho: 1920, alto: 815,
      alt: 'Una profesional de bata blanca lee un libro abierto junto a los estantes de una biblioteca.',
      pie: 'Leer la norma completa toma menos tiempo que corregir una decisión tomada con un resumen viejo.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/medicamentos-en-venta-callejera.webp', ancho: 600, alto: 449,
      alt: 'Blísteres, frascos y cajas de medicamentos amontonados en el suelo para la venta.',
      pie: 'Medicamentos a la venta en un mercado ilegal de Burkina Faso. Hay blísteres sueltos y envases expuestos al sol y al polvo, sin nadie que responda por ellos. Los investigadores compraron antimaláricos en sitios como este: fallaron 27 de 30 muestras. En los puntos con licencia fallaron 5 de 47 [4]. Es un estudio de 2008 en otro país. No mide lo que pasa en Colombia, pero muestra para qué sirve que alguien vigile la cadena.',
      credito: { fuente: 'Tipke M, Diallo S, Coulibaly B, et al. Malar J. 2008;7:95, figura 2', url: 'https://doi.org/10.1186/1475-2875-7-95', licencia: 'CC BY 2.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/caja-con-rotulo-que-no-se-lee.webp', ancho: 730, alto: 1101,
      alt: 'Caja blanca de medicamento con la cara principal desgastada. Casi todo el texto se borró y una solapa está despegada.',
      pie: 'Una caja comprada durante un estudio en Myanmar. Ya estaba así en el punto de venta: la superficie pegajosa, una solapa abierta y casi todo el texto perdido. Apenas se adivinan unas letras del nombre. La foto no demuestra que el contenido estuviera malo. Demuestra algo más simple: nadie podía comprobar qué era, de qué lote venía ni cuándo vencía.',
      credito: { fuente: 'Sakuda M, Yoshida N, Takaoka T, et al. Pharmacy (Basel). 2020;8(1):45, figura 3', url: 'https://doi.org/10.3390/pharmacy8010045', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    { pregunta: 'En tu trabajo, ¿quién ha llegado a hacer una visita de inspección? ¿El INVIMA, la secretaría de salud u otra entidad?', respuesta: 'Depende de lo que haga la empresa. A quien fabrica lo certifica el INVIMA. A una droguería la vigila la entidad territorial. En la primera parte verás por qué.' },
    { pregunta: '¿Un proyecto de decreto publicado para comentarios obliga a algo?', respuesta: 'No. Sirve para prepararse y opinar. Solo obliga cuando se expide, y el texto final puede cambiar.' },
  ],
  objetivos: [
    'Identificar qué autoridad responde por cada actividad con medicamentos.',
    'Ubicar la norma principal según la empresa fabrique, registre, distribuya o dispense.',
    'Comprobar si una norma sigue vigente antes de aplicarla.',
    'Distinguir una obligación legal, una recomendación y una buena práctica propia.',
  ],
  conceptos: [
    { icono: 'Landmark', termino: 'INVIMA', definicion: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Ejecuta la vigilancia sanitaria y el control de calidad de los medicamentos en todo el país [1].' },
    { icono: 'MapPin', termino: 'Entidad territorial de salud', definicion: 'La secretaría o dirección de salud del departamento, distrito o municipio. Inspecciona, vigila y controla en su territorio [2].' },
    { icono: 'Eye', termino: 'Inspección, vigilancia y control', definicion: 'Mirar en el sitio, seguir en el tiempo y corregir cuando algo falla. En los documentos la verás abreviada como IVC.' },
    { icono: 'FileText', termino: 'Decreto único reglamentario', definicion: 'Una compilación: reúne en un solo texto decretos que estaban dispersos. El de salud es el 780 de 2016 [3].' },
    { icono: 'Archive', termino: 'Derogar', definicion: 'Dejar sin efecto una norma, completa o en parte. Un decreto puede seguir vivo aunque varios de sus artículos ya no lo estén.' },
  ],
  mapa: {
    centro: 'Regulación de calidad en Colombia',
    ramas: [
      { titulo: 'Quién vigila', icono: 'Eye', nodos: ['Ministerio: política', 'INVIMA: ejecución', 'Territorio: IVC local', 'Supersalud: la atención'] },
      { titulo: 'El producto', icono: 'Pill', nodos: ['Decreto 677: registro', 'Decreto 334: cambios'] },
      { titulo: 'La fábrica', icono: 'Factory', nodos: ['Resolución 1160: BPM', 'Decreto 335: certificado'] },
      { titulo: 'El servicio', icono: 'Building2', nodos: ['Decreto 780', 'Resolución 1403'] },
      { titulo: 'Cómo leerla', icono: 'Search', nodos: ['Texto oficial', 'Qué la modificó', 'Obliga o recomienda'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero, a quién se le responde',
      parrafos: [
        'Dejemos la carpeta un momento. Antes de buscar qué dice la norma, conviene saber quién la hace cumplir. Y ahí la historia empieza en 1993. Ese año, la Ley 100 creó el **INVIMA** y le dio una tarea: ejecutar la vigilancia sanitaria y el control de calidad de los medicamentos. La misma ley le pidió al Gobierno que repartiera funciones entre la nación y las entidades territoriales [1].',
        'Ese reparto quedó escrito dos años después, y sigue siendo la mejor pista. El **Ministerio** define la política. El **INVIMA** la ejecuta. Y las **secretarías de salud** del departamento, el distrito o el municipio inspeccionan en su territorio [2].',
        '¿Cómo se ve eso en la calle? El INVIMA expide el registro sanitario y certifica las buenas prácticas de quien fabrica. La secretaría de salud autoriza la droguería y la visita. Si el servicio farmacéutico está dentro de un hospital o una clínica, aparece una tercera entidad: la Superintendencia Nacional de Salud. El Decreto 780 nombra a las tres y le pide a cada una actuar dentro de su competencia [3].',
        'Para Arelis, eso ya resuelve media pregunta. Su distribuidora no fabrica. Quien la autoriza y la visita es la secretaría de salud. Y hay una regla que no distingue cargos ni empresas. Si alguien se entera de que un medicamento está alterado o es fraudulento, debe informarlo a la autoridad. El Decreto 677 se lo exige a **cualquier persona** [2].',
      ],
    },
    {
      titulo: 'Cuatro clases de papel que no pesan igual',
      parrafos: [
        'Ahora sí, abramos la carpeta. Lo primero es separar por clase de documento, porque no todos pesan lo mismo.',
        'La **ley** la expide el Congreso y fija las reglas grandes. Por ejemplo, la Ley 9 de 1979 dice qué puede hacer la autoridad ante un riesgo: cerrar un establecimiento, decomisar o congelar un producto mientras decide [5]. El **decreto** desarrolla la ley. La **resolución** baja al detalle técnico, y suele traer un manual anexo. Ahí están los numerales que un inspector verifica con lista en mano.',
        'La cuarta clase es distinta: la **guía**. La escriben entidades como la Organización Mundial de la Salud o ICH, el consejo que armoniza requisitos entre países. Una guía recomienda. Solo obliga en Colombia si una norma nuestra la adopta.',
        'Y eso pasó con las buenas prácticas de manufactura. La Resolución 1160 de 2016 tomó como base un informe de la OMS y lo volvió manual obligatorio [6]. Así, lo que era consejo internacional pasó a ser exigencia. En cambio, la edición que la OMS publicó en 2014 no quedó adoptada en esa resolución [7]. Es útil y conviene leerla, pero no te la pueden exigir como si fuera la 1160. A esa diferencia le dedicaremos una clase completa.',
      ],
    },
    {
      titulo: 'El viaje de la caja',
      parrafos: [
        'Sigamos ahora la caja, parada por parada. **La primera es la fábrica.** El laboratorio cumple el manual de buenas prácticas de manufactura de la Resolución 1160 [6]. Para demostrarlo necesita un certificado, y el camino para obtenerlo está en el Decreto 335 de 2022 [8].',
        '**La segunda parada es un trámite: el registro sanitario.** Como regla general, sin él un medicamento no se puede fabricar, importar ni vender. Lo exige el Decreto 677 de 1995, que todavía es la columna de este tema [2]. Si el laboratorio quiere cambiar algo del producto ya registrado, entra otra norma, el Decreto 334 de 2022 [9].',
        '**La tercera parada es la bodega, y la cuarta, el mostrador o la sala del hospital.** Aquí cambia el protagonista. Ya no se habla de fabricar, sino de recibir, almacenar, transportar y dispensar. Eso se llama servicio farmacéutico y vive en el Decreto 780 de 2016. El detalle está en la Resolución 1403 de 2007, con su manual [3,10].',
        'Quizá te preguntes por qué el Decreto 780, que es el decreto único de salud, no recogió también el 677. Lo explica en sus primeras páginas. Las reglas sobre calidad de los productos son muy técnicas, cambian seguido y siguen un trámite especial por los acuerdos internacionales. Por eso se quedaron afuera [3]. En la práctica tienes dos casas: una para **el producto** y otra para **el servicio**.',
        'La caja húmeda de Arelis llegó a la tercera parada. Entonces no la busca en la 1160 ni en el 677. La busca en el manual de la 1403, en el capítulo de recepción. Allí se pide inspeccionar lo que llega: cantidad, lote, vencimiento, registro sanitario, embalaje y condiciones de transporte [10]. Si el lote no se puede leer, esa inspección no se puede aprobar. Y el mismo numeral agrega algo que se olvida con facilidad: cuando lo recibido no cumple las especificaciones de calidad, se le comunica a la autoridad sanitaria.',
      ],
    },
    {
      titulo: 'Una norma vieja no es una norma muerta, y al revés',
      parrafos: [
        'En la carpeta hay un problema más. Algunos archivos ya no valen. Otros parecen viejos y siguen en pie. El año no te lo dice.',
        'Mira tres casos reales. El Decreto 2200 de 2005 regulaba el servicio farmacéutico. Fue derogado, pero su contenido se compiló en el Decreto 780. Hoy se cita el 780. La Resolución 1403, en cambio, es de 2007 y sigue vigente. Si el 2200 cayó, ¿no cayó también la 1403? Se lo preguntaron al Ministerio, y contestó que no: sigue con plenos efectos [11]. Y desde ese mismo 2007 tiene una modificación, la Resolución 2955 [12].',
        'El segundo caso es el Decreto 677. No murió, pero perdió partes. El artículo sobre cómo modificar un registro lo derogó el Decreto 334 [9]. Y el registro, que antes duraba diez años, hoy no tiene fecha final. Lo dispuso el Decreto 1474 de 2023, mientras se mantengan las condiciones con que se otorgó [13].',
        'El tercero es de plazos. La Resolución 1160 daba un tiempo para adaptarse, y ese tiempo cambió dos veces. La regla final está en la Resolución 2190 de 2020. Los anexos se deben cumplir desde el **1 de septiembre de 2022** [14]. Quien te diga que «todavía hay plazo» está leyendo un archivo viejo.',
        'De aquí sale un hábito sencillo. Antes de aplicar una norma, haz tres preguntas. **¿Este es el texto oficial?** **¿Qué la modificó después?** **¿Me aplica a mí, por lo que hago?** Si no puedes contestar las tres, todavía no la uses para decidir.',
      ],
    },
    {
      titulo: 'Debe, conviene y así lo hacemos aquí',
      parrafos: [
        'Falta la distinción que más discusiones evita. En cualquier procedimiento conviven tres clases de reglas, y casi nunca vienen marcadas.',
        'La primera es la **obligación legal**. Se reconoce porque puedes señalar el artículo. Un ejemplo: todo servicio o establecimiento farmacéutico debe tener un sistema de gestión de la calidad. Lo ordena el Decreto 780 [3]. La segunda es la **recomendación**. Viene de una guía seria y tiene buenas razones, pero nadie te sanciona por elegir otro camino igual de sólido. La tercera es la **práctica propia**: lo que tu empresa decidió hacer porque le funciona.',
        '¿Por qué importa? Imagina que Arelis le dice a su gerente: «La norma nos obliga a comprar este programa». Si no es cierto, pierde credibilidad para el día en que sí lo sea. Es mejor decir: «Esto lo exige la ley, esto lo recomienda la OMS y esto lo propongo yo». Cada frase se defiende distinto.',
        'Volvamos a la bodega para cerrar. Arelis separa la caja, la identifica como no conforme y deja el acta con lo que vio. Avisa al proveedor y le comunica el hallazgo a la secretaría de salud, como pide el manual [10]. Y la carpeta pasa de cuarenta y tres archivos a una hoja con nueve filas. En cada fila escribió qué exige la norma, a quién se le responde y qué día comprobó que seguía vigente.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Quién hace qué con los medicamentos',
      alt: 'El Ministerio define la política, el INVIMA la ejecuta, las entidades territoriales inspeccionan en su territorio y la Superintendencia vigila la atención en salud.',
      origen: 'Un medicamento en Colombia',
      nodos: [
        { icono: 'Landmark', titulo: 'Ministerio de Salud', efecto: 'Define la política', texto: 'Expide las normas técnicas [2].', tono: 'normal' },
        { icono: 'ShieldCheck', titulo: 'INVIMA', efecto: 'Ejecuta y certifica', texto: 'Registros sanitarios y buenas prácticas de quien fabrica [1,2].', tono: 'bien' },
        { icono: 'MapPin', titulo: 'Secretarías de salud', efecto: 'Inspeccionan', texto: 'Droguerías, depósitos y servicios de su territorio [2,3].', tono: 'bien' },
        { icono: 'Building2', titulo: 'Supersalud', efecto: 'Vigila la atención', texto: 'Dentro de su competencia sobre los servicios de salud [3].', tono: 'normal' },
      ],
      resultado: 'Las cuatro miran el mismo medicamento desde lugares distintos. Lo primero es saber en cuál estás tú.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Qué abrir primero según lo que haces',
      alt: 'Quien fabrica empieza por la Resolución 1160; quien registra o cambia un producto, por los Decretos 677 y 334; quien almacena o dispensa, por el Decreto 780 y la Resolución 1403.',
      columnas: ['Lo que haces', 'Norma que abres', 'Qué encuentras', 'A quién respondes'],
      filas: [
        ['Fabricar medicamentos', 'Resolución 1160 de 2016 [6]', 'El manual de BPM y la guía con que te inspeccionan', 'INVIMA'],
        ['Pedir el certificado de BPM', 'Decreto 335 de 2022 [8]', 'Requisitos, visita y resultado', 'INVIMA'],
        ['Registrar un medicamento', 'Decreto 677 de 1995 [2]', 'Evaluación farmacéutica y legal', 'INVIMA'],
        ['Cambiar algo del producto registrado', 'Decreto 334 de 2022 [9]', 'Clases de cambio y su trámite', 'INVIMA'],
        ['Almacenar, distribuir o dispensar', 'Decreto 780 de 2016 y Resolución 1403 de 2007 [3,10]', 'Procesos, dirección técnica y sistema de calidad', 'Secretaría de salud'],
      ],
      nota: 'Es un punto de partida, no la lista completa. Los medicamentos biológicos, los de control especial, los gases y los radiofármacos tienen además normas propias.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'Las fechas que explican el mapa de hoy',
      alt: 'Entre 1979 y 2023 el país pasó del código sanitario a un sistema con registro, servicio farmacéutico, BPM renovadas y trámites según el riesgo.',
      hitos: [
        { cuando: '1979', titulo: 'Ley 9', texto: 'Medidas de seguridad y sanciones sanitarias [5].', tono: 'normal' },
        { cuando: '1993', titulo: 'Ley 100', texto: 'Nace el INVIMA [1].', tono: 'bien' },
        { cuando: '1995', titulo: 'Decreto 677', texto: 'Registro sanitario y vigilancia de medicamentos [2].', tono: 'bien' },
        { cuando: '2005 a 2007', titulo: 'Servicio farmacéutico', texto: 'Decreto 2200 y luego la Resolución 1403, con su manual [10,11].', tono: 'normal' },
        { cuando: '2016', titulo: 'Decreto 780 y Resolución 1160', texto: 'Se compila el servicio y se renuevan las BPM [3,6].', tono: 'bien' },
        { cuando: '2022 y 2023', titulo: 'Decretos 334, 335 y 1474', texto: 'Los cambios se tramitan según su riesgo y el registro deja de vencerse [8,9,13].', tono: 'alerta' },
      ],
      nota: 'Es una selección. Faltan normas intermedias que se nombran en las clases siguientes.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: '¿Este archivo se queda en la carpeta?',
      alt: 'Un archivo se queda como norma si es el texto oficial, si se conoce lo que lo modificó y si aplica a la actividad de la empresa.',
      preguntas: [
        { pregunta: '¿Lo expidió una autoridad y ya está firmado?', respuestas: [
          { cuando: 'No, es un proyecto en consulta', hacer: 'Guárdalo en una carpeta de «En consulta». No sirve para exigir ni para decidir.', tono: 'alerta' },
          { cuando: 'No, es una guía de la OMS o ICH', hacer: 'Va a «Guías». Se usa como recomendación, y se dice así.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Compara con el texto publicado por la entidad.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Alguna norma posterior la derogó completa?', respuestas: [
          { cuando: 'Sí', hacer: 'Pásala a «Histórico» y anota cuál la reemplazó.', tono: 'alto' },
          { cuando: 'No, o solo en parte', hacer: 'Marca los artículos que cambiaron y guarda junta la norma que los cambió.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Tu empresa hace la actividad que regula?', respuestas: [
          { cuando: 'No', hacer: 'Fuera del inventario. Tenerla ahí confunde a quien llega.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Al inventario, con responsable y fecha de la última comprobación.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaboración nuestra. Ninguna norma pide este formato.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'Si no puedes señalar el artículo, no digas «la norma exige»',
      texto: 'Di «se recomienda» o «propongo», y explica por qué. Tu palabra va a valer más el día en que sí exista el artículo.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 4,
      pregunta: 'Un consultor asegura que tu laboratorio incumple porque no aplica un numeral de la guía de BPM que la OMS publicó en 2014. ¿Qué le respondes?',
      opciones: [
        { texto: 'Que la guía no obliga aquí; la obligación está en la Resolución 1160.', correcta: true, retro: 'La 1160 se basó en un informe anterior de la OMS [6]. La edición de 2014 puede servir para mejorar, pero no es un incumplimiento legal.' },
        { texto: 'Que tiene razón, porque Colombia es país miembro de la OMS y debe acatarla.', correcta: false, retro: 'Pertenecer a la OMS no convierte sus guías en ley. Hace falta una norma nacional que las adopte.' },
        { texto: 'Que no hace falta leerla, porque lo que no es obligatorio no aporta.', correcta: false, retro: 'No obliga, pero trae ideas útiles. Descartarla por eso es el error contrario.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una droguería de Montería quiere saber a qué temperatura debe guardar los medicamentos y qué debe registrar. ¿Qué abres primero?',
      opciones: [
        { texto: 'La Resolución 1160, porque habla de buenas prácticas con medicamentos.', correcta: false, retro: 'La 1160 obliga a quien fabrica. La droguería no fabrica: almacena y dispensa.' },
        { texto: 'El Decreto 677, porque regula todos los medicamentos registrados.', correcta: false, retro: 'El 677 se ocupa sobre todo del producto y su registro. El detalle del almacenamiento en el servicio está en otra parte.' },
        { texto: 'La Resolución 1403, porque trae el manual del servicio farmacéutico.', correcta: true, retro: 'Recepción, almacenamiento y dispensación son procesos del servicio farmacéutico, y su manual es el de la 1403 [10].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Te envían un formato que cita «artículo 18 del Decreto 677» para tramitar un cambio de fabricante. ¿Qué haces?',
      opciones: [
        { texto: 'Lo diligencias, porque el Decreto 677 sigue vigente en general.', correcta: false, retro: 'El decreto sigue, pero ese artículo no. Por eso se revisa artículo por artículo.' },
        { texto: 'Lo devuelves para actualizar, porque ese artículo fue derogado.', correcta: true, retro: 'El Decreto 334 de 2022 derogó el artículo 18 y trae el régimen actual de modificaciones [9].' },
        { texto: 'Lo archivas, porque un decreto de 1995 ya no puede aplicarse.', correcta: false, retro: 'La edad no deroga una norma. Muchos artículos del 677 siguen en pie.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Mira cuánto sabes del marco regulatorio', texto: 'Un examen corto sobre registros, trámites y autoridades. Hazlo ahora y repítelo cuando cierres la unidad.', boton: 'Hacer el examen de asuntos regulatorios', ruta: '/examenes/examen-de-asuntos-regulatorios' },
    { titulo: 'Practica con preguntas de calidad', texto: 'Casos de fábrica y de servicio farmacéutico, con la explicación de cada respuesta.', boton: 'Hacer el examen de calidad', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La hoja de Arelis',
    enunciado: 'Arelis tiene una hora para ordenar cinco archivos de la carpeta. Son estos: la Resolución 1403 de 2007, el Decreto 2200 de 2005, la Resolución 1160 de 2016, un proyecto de decreto en consulta y la guía de BPM de la OMS de 2014. La distribuidora solo almacena y distribuye. ¿Dónde va cada uno?',
    pasos: [
      { titulo: 'Escribe qué hace la empresa', accion: 'Anota arriba: recibe, almacena y distribuye. No fabrica, no dispensa y no tiene registros a su nombre.', porque: 'Sin esa frase no hay forma de decidir qué aplica. Es el filtro de todo lo demás.' },
      { titulo: 'Aparta lo que no es norma', accion: 'El proyecto va a «En consulta». La guía de la OMS va a «Guías».', porque: 'Ninguno de los dos obliga. Mezclados con las normas, alguien terminará citándolos como si obligaran.' },
      { titulo: 'Busca lo derogado', accion: 'El Decreto 2200 pasa a «Histórico», con una nota: hoy se lee en el Decreto 780 [11].', porque: 'Todavía circulan documentos que lo citan. La nota ayuda a encontrar el artículo equivalente.' },
      { titulo: 'Pregunta si aplica', accion: 'La Resolución 1160 sale del inventario. La 1403 se queda, junto con la 2955 que la modificó [12].', porque: 'La 1160 es para fabricantes [6]. Una distribuidora no se audita contra ella.' },
      { titulo: 'Agrega lo que falta', accion: 'Incluye el Decreto 780, que no estaba en la carpeta, y los artículos del 677 sobre productos alterados y fraudulentos.', porque: 'Ordenar también sirve para descubrir huecos. El que faltaba era justo el decreto que obliga a tener sistema de calidad [3].' },
    ],
    conclusion: 'De cinco archivos quedó uno como norma aplicable, y entraron tres que no estaban. El inventario no se mide por cuántos papeles guarda, sino por cuántas decisiones permite tomar.',
  },
  practica: {
    titulo: 'Tres llamadas en una mañana', objetivo: [1, 2, 4],
    enunciado: 'Leonel coordina calidad en una empresa de Villavicencio que tiene un laboratorio de jarabes y, en otra sede, una droguería. Hoy recibe tres llamadas. Primera: el laboratorio quiere pedir la renovación de su certificado de buenas prácticas. Segunda: a la droguería le anunciaron una visita. Tercera: el gerente leyó que ICH «obliga» a tener un comité de riesgos.',
    preguntas: ['¿Qué autoridad y qué norma corresponden a la primera llamada?', '¿Quién visita la droguería y con qué documento se prepara Leonel?', '¿Qué le contesta al gerente?'],
    pistas: ['Una sola empresa puede tener dos actividades. Separa la fábrica del servicio.', 'Piensa en la tercera parada del viaje de la caja, y en quién autoriza un establecimiento de ese tipo.', 'Pregúntale qué artículo de una norma colombiana lo dice.'],
    solucion: [
      '**El certificado del laboratorio.** Se tramita ante el INVIMA, por el Decreto 335 de 2022 [8]. Lo que van a mirar en la visita es el manual de la Resolución 1160 [6].',
      '**La visita a la droguería.** Le corresponde a la secretaría de salud. Leonel se prepara con el Decreto 780 y el manual de la Resolución 1403, con la modificación de la 2955 [3,10,12].',
      '**El comité de riesgos.** Una guía de ICH recomienda. Leonel puede contestar que la gestión de riesgos es buena idea y que el comité es una forma de hacerla, pero que esa guía no obliga por sí sola. Si alguna norma nacional lo pidiera, habría que mostrar el artículo.',
    ],
  },
  caso: {
    titulo: 'La circular que llegó por mensaje', objetivo: [3, 4],
    contexto: 'Trabajas en el servicio farmacéutico de una clínica de Barranquilla. En el grupo de mensajes circula un documento con escudo y número: dice que desde el lunes se exige un nuevo formato para recibir medicamentos. Tiene dos páginas, no trae firma y nadie sabe de dónde salió. La jefa del almacén ya mandó imprimir quinientas copias.',
    pregunta: '¿Qué propones?',
    opciones: [
      { texto: 'Usarlo desde el lunes, porque es más seguro cumplir de más que quedar en falta.', correcta: false, retro: 'Cumplir un papel falso o en borrador también cuesta. Cambia un proceso que funciona y puede dejar por fuera datos que sí son obligatorios.' },
      { texto: 'Ignorarlo, porque ninguna autoridad comunica exigencias por un grupo de mensajes.', correcta: false, retro: 'El canal es dudoso, pero el contenido podría existir. Descartarlo sin buscar es otra forma de adivinar.' },
      { texto: 'Preguntar en otro grupo de colegas si ellos también lo recibieron y seguir a la mayoría.', correcta: false, retro: 'Que muchos lo tengan solo prueba que circuló. La vigencia no se decide por votación.' },
      { texto: 'Detener la impresión y buscar el texto en la página de la entidad que dice expedirlo.', correcta: true, retro: 'Es la primera de las tres preguntas: el texto oficial. Si aparece, siguen las otras dos: qué modifica y si aplica a la clínica.' },
    ],
  },
  errores: [
    { error: 'Citar el Decreto 2200 de 2005 en un procedimiento nuevo.', correccion: 'Cita el artículo equivalente del Decreto 780 de 2016. El 2200 fue derogado y compilado ahí [11].' },
    { error: 'Creer que la Resolución 1403 cayó junto con el Decreto 2200.', correccion: 'Sigue vigente. El Ministerio lo confirmó por escrito en 2016 [11].' },
    { error: 'Usar el manual de BPM para auditar una droguería.', correccion: 'La Resolución 1160 es para quien fabrica. La droguería se revisa con el Decreto 780 y la Resolución 1403.' },
    { error: 'Dar por muerta una norma por su año, o por viva porque aparece primera en el buscador.', correccion: 'Busca qué la modificó y confirma en el sitio de la entidad que la expidió.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Quién certifica las buenas prácticas de un laboratorio y quién autoriza una droguería?', respuesta: 'Al laboratorio lo certifica el INVIMA. A la droguería la autoriza y la visita la entidad territorial de salud.' },
    { objetivo: 1, pregunta: 'Descubres un medicamento que parece falsificado. ¿Es solo problema del laboratorio dueño de la marca?', respuesta: 'No. Cualquier persona que se entere está obligada a informarlo a la autoridad, según el Decreto 677.' },
    { objetivo: 2, pregunta: '¿Por qué hay dos «casas» de normas, una del producto y otra del servicio?', respuesta: 'Porque el Decreto 780 no recogió los reglamentos de calidad de los productos: son muy técnicos, cambian seguido y siguen un trámite especial.' },
    { objetivo: 3, pregunta: '¿Cuáles son las tres preguntas antes de aplicar una norma?', respuesta: 'Si es el texto oficial, qué la modificó después y si aplica a lo que hace tu empresa.' },
    { objetivo: 3, pregunta: 'Alguien pregunta en qué fecha vence el registro sanitario de un medicamento. ¿Qué respondes?', respuesta: 'Que desde 2023 la vigencia es indefinida, mientras se mantengan las condiciones con que se otorgó.' },
    { objetivo: 4, pregunta: '¿Cómo reconoces una obligación legal?', respuesta: 'Puedes señalar el artículo o numeral de una norma colombiana vigente que la ordena.' },
  ],
  resumen: [
    'El **Ministerio** define la política, el **INVIMA** la ejecuta y las **secretarías de salud** vigilan en su territorio.',
    'El **producto** se rige por los Decretos 677 y 334. La **fábrica**, por la Resolución 1160. El **servicio**, por el Decreto 780 y la Resolución 1403.',
    'La edad no deroga una norma. Revisa **artículo por artículo** qué cambió.',
    'Una guía de la OMS o de ICH **recomienda**. Obliga solo si una norma colombiana la adopta.',
    'Antes de decir «es obligatorio», señala el artículo.',
  ],
  referencias: [
    ley100('Artículo 245'),
    dec677('Artículos 1 a 3, 13, 19 a 22 y 77, parágrafo 4'),
    dec780('Considerandos y artículos 2.5.3.10.1 a 2.5.3.10.12 y 2.5.3.10.28'),
    tipke,
    ley9('Artículos 576 a 580'),
    res1160('Considerandos, artículos 1 a 6 y Anexos 1 y 3'),
    trs986('Capítulo 1. Edición en inglés, parafraseada aquí'),
    dec335('Artículos 2 a 6 y 17'),
    dec334('Artículos 5 a 8 y 29'),
    res1403('Artículos 1 a 9 y 22; Manual, Título II, Capítulo II, numeral 3.3'),
    concepto('Análisis y conclusión'),
    res2955('Artículos 1 a 3'),
    dec1474('Artículo 5'),
    res2190('Artículos 3 y 4'),
  ],
  keywords: ['regulación farmacéutica Colombia', 'normas de calidad farmacéutica', 'INVIMA', 'Decreto 677 de 1995', 'Resolución 1160 de 2016', 'Decreto 780 de 2016', 'Resolución 1403 de 2007'],
};
