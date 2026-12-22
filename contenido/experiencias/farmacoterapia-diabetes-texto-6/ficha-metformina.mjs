/**
 * Fuentes abiertas el 22-dic-2026 en PubMed o PubMed Central.
 *
 * Texto completo (entero o las partes que se citan): Levy 2010, Song 2016,
 * Paschou 2024, Richardson 2026, Albassam 2021, Chen 2026, Parakh 2026 y
 * Senjoti 2016 (los dos últimos, para las imágenes).
 * NO se pudieron abrir en esta sesión: la ficha técnica de AEMPS-CIMA, los
 * Standards of Care 2026 de la ADA, KDIGO 2022, Abrilla 2021 y el aviso de la
 * MHRA. Se citan solo para los datos ya comprobados en las clases «Metformina» y
 * «Seguridad de la metformina» de este curso, y las cifras son las mismas.
 * Sin fuente que se pudiera abrir, y por eso fuera de la clase: temperatura de
 * conservación, regla con horas para la dosis olvidada y presentaciones exactas
 * registradas en Colombia.
 *
 * Cálculos: 2 × 1.000 + 2 × 1.000 = 4.000 mg al día. Práctica: 850 × 2 = 1.700 y
 * 1.700 + 1.000 = 2.700 mg al día. Gráfico: 100 + 79 = 179; 100 + 145 = 245.
 */
export default {
  titulo: 'Ficha: Metformina (clorhidrato)',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. Abramos la ficha de la metformina como se usa de verdad: con una fórmula en la mano y una persona al frente. En veinticinco minutos vas a recorrer el camino completo, desde que lees el papel hasta que entregas la caja.',
  },
  objetivo: 'El objetivo de esta clase es que revises una fórmula de metformina sin saltarte ningún paso y la entregues con instrucciones que la persona pueda cumplir.',
  gancho: {
    titulo: 'La tableta que salió entera',
    texto: 'Orlando es barbero, tiene 62 años y baja la voz antes de hablar. «Me da pena, pero la pastilla me está saliendo enterita. No me hace nada». Se refiere a su metformina de liberación prolongada. Como creyó que no se deshacía, lleva una semana triturándola con una cuchara. Desde entonces anda con diarrea. Trae la fórmula para reclamar otro mes: metformina de 1.000 mg de liberación prolongada, dos tabletas con la cena. Y de paso pregunta si puede llevar también «la otra», una combinada que le habían dado antes y que nunca dejó. Hay tres problemas en esa conversación. ¿Cuál resuelves primero?',
  },
  ilustraciones: [
    { tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicamentos.webp', ancho: 1920, alto: 815, alt: 'Farmacéutico de bata blanca lee la caja de un medicamento frente a un estante de la farmacia.', pie: 'La mitad de la verificación ocurre aquí: en leer la caja completa, no solo el nombre.' },
    { tipo: 'revista', despuesDe: 4, src: '/img/clases/tableta-de-metformina-seca-y-mojada.webp', ancho: 716, alto: 515, alt: 'Cuatro imágenes de microscopio electrónico de una tableta de metformina: antes de mojarse se ve lisa y compacta; después de dos horas en líquido se ve gelificada, con fibras y huecos.', pie: 'Una tableta de liberación prolongada por dentro. Arriba, seca: superficie lisa y compacta. Abajo, después de dos horas en un líquido de prueba: se formó un gel con huecos por donde sale el medicamento. Es una tableta experimental de laboratorio, no una marca comercial.', credito: { fuente: 'Senjoti FG, Mahmood S, Jaffri JM, et al. Iran J Pharm Res. 2016;15(1):53–70, figura 7', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4986121/', licencia: 'CC BY 3.0', cambios: 'Recorte de los bordes.' } },
    { tipo: 'revista', despuesDe: 5, src: '/img/clases/sangre-con-falta-de-b12.webp', ancho: 792, alto: 595, alt: 'Muestra de sangre al microscopio con glóbulos rojos de tamaños desiguales. Tres flechas señalan un glóbulo blanco con el núcleo muy dividido, un glóbulo rojo grande y otro que conserva el núcleo.', pie: 'Sangre de una persona con falta de vitamina B12. La flecha negra señala un glóbulo blanco con el núcleo partido en muchos lóbulos. La amarilla, un glóbulo rojo más grande de lo normal. La verde, uno que todavía tiene núcleo. La imagen muestra la deficiencia; el artículo no dice que la causara la metformina.', credito: { fuente: 'Parakh N, Dewan P. Front Nutr. 2026;13:1898533, figura 2', url: 'https://doi.org/10.3389/fnut.2026.1898533', licencia: 'CC BY 4.0', cambios: 'Recorte: panel a.' } },
  ],
  activacion: [
    { pregunta: 'Dos cajas dicen «metformina 1.000 mg». Una agrega las letras XR. ¿Se pueden cambiar una por otra sin avisar?', respuesta: 'No. Tienen la misma cantidad, pero la entregan a distinta velocidad. Cambia cuántas veces se toma al día, y la prolongada no se tritura.' },
    { pregunta: '¿Qué dato del laboratorio pedirías antes de entregar una metformina?', respuesta: 'La tasa de filtración glomerular, con su fecha. De ese número sale la dosis máxima de esa persona.' },
  ],
  objetivos: [
    'Identificar la presentación formulada y sumar toda la metformina que la persona recibe en el día.',
    'Comparar esa suma con el máximo que permiten su riñón y sus contraindicaciones.',
    'Detectar las interacciones, el embarazo y la lactancia que obligan a llamar al médico.',
    'Entregar el medicamento con instrucciones claras de uso, olvido, vigilancia y alarma.',
  ],
  conceptos: [
    { icono: 'Pill', termino: 'Clorhidrato', definicion: 'La sal con la que se fabrica la tableta. «Metformina» y «clorhidrato de metformina» nombran el mismo medicamento.' },
    { icono: 'Timer', termino: 'Liberación prolongada', definicion: 'La tableta forma un gel y suelta la metformina poco a poco [1]. En la caja puede decir LP, XR o ER.' },
    { icono: 'Package', termino: 'Tableta fantasma', definicion: 'El cascarón que sale en las heces después de haber entregado el medicamento [1].' },
    { icono: 'Repeat', termino: 'Duplicidad', definicion: 'Recibir el mismo principio activo en dos cajas distintas, casi siempre porque una es una combinación.' },
    { icono: 'Activity', termino: 'TFG', definicion: 'Tasa de filtración glomerular. Mide cuánto filtran los riñones y pone el techo de la dosis [2].' },
  ],
  mapa: {
    centro: 'Metformina: de la fórmula a la entrega',
    ramas: [
      { titulo: 'Leer', icono: 'Search', nodos: ['Inmediata o prolongada', 'Sola o combinada', 'Total de mg al día'] },
      { titulo: 'Comprobar', icono: 'ClipboardCheck', nodos: ['TFG reciente', 'Hígado y alcohol', 'Enfermedad aguda'] },
      { titulo: 'Cruzar', icono: 'AlertTriangle', nodos: ['Dolutegravir', 'AINE y diuréticos', 'Contraste yodado', 'Embarazo y lactancia'] },
      { titulo: 'Entregar', icono: 'Hand', nodos: ['Con comida y entera', 'Olvido: no doblar', 'Cuándo parar y consultar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Leer la caja hasta la última letra',
      parrafos: [
        'La metformina parece un medicamento sin sorpresas. Es antigua, es barata y todo el mundo la conoce. Por eso mismo se entrega en automático, y ahí se cuelan los errores.',
        'Empieza por el nombre. En unas cajas dice «metformina» y en otras «clorhidrato de metformina». Es lo mismo: el clorhidrato es la sal con la que se fabrica la tableta. No es una versión más fuerte.',
        'Lo que sí cambia es la **velocidad**. La tableta de liberación inmediata se deshace pronto y suele tomarse dos o tres veces al día [2]. La de liberación prolongada suelta el contenido poco a poco y permite tomar la dosis del día de una sola vez, casi siempre con la cena [1]. Las letras que la delatan son pequeñas: LP, XR o ER. Si la fórmula no lo aclara, pregunta antes de escoger.',
        'Falta la tercera pista, que es la que más se escapa. Muchas tabletas traen **metformina acompañada** de otro antidiabético. El nombre comercial no siempre lo dice, así que busca la composición. Si hay dos números separados por una barra, uno de ellos puede ser metformina.',
        'En el curso ya hablamos de concentraciones de 500, 850 y 1.000 mg. Las que se venden hoy en el país se confirman en el registro del producto, ante el INVIMA.',
      ],
    },
    {
      titulo: 'La suma que casi nadie hace',
      parrafos: [
        'Ya sabes qué hay en la caja. Ahora cuenta cuánta metformina recibe esa persona en un día, **juntando todas sus cajas**.',
        'Hagámoslo con Orlando. Su fórmula dice dos tabletas de 1.000 mg con la cena: son 2.000. La combinada que nunca dejó trae otros 1.000 mg, y la toma mañana y noche: son 2.000 más. En total, 4.000 mg al día.',
        '¿Es mucho? La ficha técnica europea permite hasta **3.000 mg al día** en adultos con buen riñón, repartidos en tres tomas [2]. En Estados Unidos el tope es de 2.000 o 2.550 mg, según la presentación [3]. Orlando se pasa con cualquiera de los tres. Y no fue descuido suyo: nadie le dijo que la nueva reemplazaba a la anterior.',
        'La pregunta que destapa estos casos es corta: «¿Esta es para cambiar la que tenía o para tomarla junto con ella?». Si la persona duda, llama a quien formuló.',
        'Para quien apenas empieza, el camino va al revés, de menos a más. La ficha europea arranca con 500 u 850 mg, dos o tres veces al día, y revisa a los diez o quince días [2]. La guía KDIGO propone 500 mg al día y sumar otros 500 cada semana [4]. Si ves una primera fórmula de 2.000 mg diarios, vale una llamada: con aumentos rápidos y dosis grandes de una sola vez, el estómago protesta más [5].',
      ],
    },
    {
      titulo: 'El techo lo pone el riñón de hoy',
      parrafos: [
        'La suma sola no dice si la dosis es correcta. Hay que compararla con el riñón, porque por ahí sale la metformina.',
        'Pide la **tasa de filtración glomerular y mira la fecha**. Con 60 o más, el máximo es de 3.000 mg al día. Entre 45 y 59, baja a 2.000. Entre 30 y 44, a 1.000. Con menos de 30 no se entrega: está contraindicada [2].',
        'Hay un matiz para los tratamientos nuevos. Con una filtración de 30 a 44, la Asociación Americana de Diabetes recomienda no empezarla [3]. KDIGO lo acepta con la mitad de la dosis [4]. Como las guías no coinciden, eso lo decide el médico, y tú le llevas el dato.',
        'Luego mira a la persona, no solo al papel. ¿Tiene una infección grave? ¿Vómito o diarrea fuertes? ¿Insuficiencia cardíaca descompensada? ¿Enfermedad seria del hígado o consumo excesivo de alcohol? En todas esas situaciones la ficha la contraindica o pide interrumpirla [2]. La razón es una sola: puede acumularse el lactato en la sangre. Es muy raro, pero grave.',
        'Con el hígado no hay una tabla de dosis como la del riñón. Si hay insuficiencia hepática, no se reduce: **no se usa** [2].',
      ],
    },
    {
      titulo: 'Con qué choca, y qué pasa en el embarazo',
      parrafos: [
        'Revisemos ahora el resto de la fórmula. La metformina no se transforma en el cuerpo: sale por el riñón tal como entró [4]. Por eso sus sorpresas casi siempre vienen de ahí.',
        'La que menos se recuerda es el **dolutegravir**, un antirretroviral para el VIH. Bloquea una de las puertas por donde el riñón elimina la metformina. En voluntarios sanos, una dosis diaria de dolutegravir aumentó la exposición a la metformina un 79 %. Con dos dosis al día, un 145 % [6]. Los autores aconsejan considerar un ajuste al iniciar o al suspender el antirretroviral. Ninguno de los dos se quita por cuenta propia.',
        'Después vienen los conocidos: antiinflamatorios, diuréticos y varios medicamentos para la presión. No chocan con la metformina de forma directa. Lo que hacen es exigirle más al riñón, y juntos pueden bajar la filtración [2]. El contraste yodado y el alcohol completan la lista, y tienen su espacio en la clase de seguridad.',
        '¿Y si hay un **embarazo**? La metformina cruza la placenta. En la sangre del cordón se ha medido entre la mitad y el total de la concentración de la madre. Los estudios no muestran más malformaciones mayores, pero sí dudas sobre el peso al nacer y los efectos a largo plazo. Por eso las guías se dividen: la mayoría pone primero la insulina, y la británica acepta empezar con metformina [7]. Lo que no conviene es que la persona la deje sola en casa y pase semanas con la glucosa alta. Se consulta pronto.',
        'En la **lactancia** pasa algo curioso. Una revisión de 2026 reunió cinco estudios y encontró muy poca metformina en la leche. En uno de ellos, el bebé recibía cerca del 0,65 % de la dosis de la madre, ajustada al peso. Aun así, la mayoría de las recomendaciones que revisaron desaconsejan los antidiabéticos en esa etapa, y muy pocas citan pruebas [8]. Es una decisión para conversar con el médico, sin alarmar.',
      ],
    },
    {
      titulo: 'Explicar cómo se toma',
      parrafos: [
        'Volvamos a la cuchara de Orlando. Su tableta tiene dos polímeros que no se disuelven. Al mojarse, el de afuera se hincha y forma un gel, y la metformina tiene que atravesarlo. Esa es la demora que buscamos. Lo que sale en el baño es el **cascarón vacío**: conserva la forma, pero ya entregó lo que llevaba [1].',
        '¿Es raro? Para nada. En un estudio brasileño con 61 personas, más de la mitad lo vio. Sus autores piden avisarlo desde el primer día [1]. Una frase tuya evita el susto: «Puede ver algo parecido a la pastilla en el baño. Es la cubierta. El medicamento ya quedó en su cuerpo».',
        'Triturarla destruye justamente ese mecanismo: la dosis de toda la noche queda libre de una vez. Si alguien no puede tragar la tableta, la salida no es la cuchara. Es pedir otra presentación.',
        'Las dos versiones se toman **con comida**. Si hay náuseas o diarrea al comienzo, sirve bajar un escalón, subir más despacio o probar la prolongada, aunque no a todos les funciona. Una dosis más baja que se tolera es mejor que un tratamiento abandonado [5].',
        '¿Y si se le olvida una toma? Aquí hay que ser honestos. En el Reino Unido revisaron los prospectos de 35 antidiabéticos orales, y solo seis traían una instrucción precisa [9]. Lee el prospecto del producto que entregas. Si no dice nada, acuerden la regla con el médico. Lo que sí puedes adelantar es que no junte dos tomas, porque una carga grande de una sola vez cae peor al estómago [5].',
        'Para guardarla, manda la caja: la temperatura y el empaque que indique el fabricante. El baño y la guantera del carro son malos lugares para cualquier tableta.',
      ],
    },
    {
      titulo: 'Cerrar la entrega: qué se vigila y cuándo se corre',
      parrafos: [
        'La persona ya sabe tomarla. Falta decirle qué se va a revisar, para que no desaparezca hasta el próximo año.',
        'Son tres controles. La **hemoglobina glicosilada**, para saber si funciona. La **filtración del riñón**, por lo menos una vez al año, y cada tres a seis meses si es mayor o su riñón está en riesgo [2]. Y la **vitamina B12**. La agencia británica advierte que puede bajar hasta en una de cada diez personas [10], y KDIGO pide vigilarla después de cuatro años [4]. Un hormigueo en los pies o una anemia adelantan ese examen.',
        'También hay que decir cuándo se interrumpe. Con vómito o diarrea fuertes, fiebre o si casi no puede beber, la pausa y llama [2]. Y si respira rápido y profundo, con dolor de estómago y mucha debilidad, no llama: va a urgencias.',
        'Una tranquilidad para el final. Sola, la metformina no baja el azúcar de más [2]. Ese riesgo aparece cuando la acompañan insulina o una sulfonilurea.',
        '¿Qué resolviste primero con Orlando? Lo de hoy: una semana de diarrea con 4.000 mg diarios encima. Le preguntas si está bebiendo y orinando bien, y llamas. La médica le pide parar la metformina, hacerse una creatinina y verla mañana. También confirma que la fórmula nueva reemplazaba a la combinada. Solo entonces le explicas lo del cascarón, y él se ríe del alivio. Promete dejar la cuchara para el café. **Hoy no sale ninguna caja**, y esa fue la mejor entrega del día.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'La dosis máxima según la TFG',
      alt: 'El máximo diario baja de 3.000 mg con una TFG de 60 o más, a 2.000, a 1.000 y a cero cuando la TFG es menor de 30.',
      columnas: ['TFG (ml/min/1,73 m²)', 'Máximo al día', 'Qué haces con la fórmula'],
      filas: [
        ['60 o más', '3.000 mg [2]', 'Verificas la suma de todas las cajas y entregas.'],
        ['45 a 59', '2.000 mg [2]', 'Si se pasa, llamas. Pides control cada 3 a 6 meses.'],
        ['30 a 44', '1.000 mg [2]', 'Si se pasa, llamas. Si es un inicio, consultas: las guías no coinciden [3,4].'],
        ['Menos de 30', 'Contraindicada [2]', 'No entregas y contactas al médico el mismo día.'],
      ],
      nota: 'Son los máximos de la ficha europea. En Colombia, confirma los del producto que entregas.',
      fuente: 'ficha técnica europea [2], ADA 2026 [3] y KDIGO 2022 [4].',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Cuánta metformina circula al sumar dolutegravir',
      alt: 'Si la exposición a la metformina sola vale 100, con dolutegravir una vez al día sube a 179 y con dos veces al día a 245.',
      eje: 'Exposición a la metformina (área bajo la curva). La metformina sola vale 100.',
      barras: [
        { etiqueta: 'Metformina sola', valor: 100, rotulo: '100', tono: 'normal' },
        { etiqueta: 'Con dolutegravir 50 mg al día', valor: 179, rotulo: '179', tono: 'alerta' },
        { etiqueta: 'Con dolutegravir 50 mg cada 12 h', valor: 245, rotulo: '245', tono: 'alto' },
      ],
      nota: 'Voluntarios sanos, 15 por grupo, con metformina de 500 mg cada 12 horas. No tuvieron más efectos adversos, pero no tenían enfermedad renal.',
      fuente: 'Song y colaboradores [6].',
    },
    {
      tipo: 'esquema', despuesDe: 5,
      titulo: 'El viaje de una tableta de liberación prolongada',
      alt: 'La tableta se traga entera, se hincha y forma un gel, deja salir la metformina poco a poco y el cascarón vacío sale en las heces.',
      nodos: [
        { icono: 'Pill', titulo: 'Se traga entera', efecto: 'Con la cena', texto: 'Los dos polímeros llegan intactos.', tono: 'normal' },
        { icono: 'Droplets', titulo: 'Se hincha', efecto: 'Forma un gel', texto: 'El agua del estómago moja la capa de afuera.', tono: 'normal' },
        { icono: 'Timer', titulo: 'Entrega', efecto: 'Poco a poco', texto: 'La metformina atraviesa el gel y se absorbe.', tono: 'bien' },
        { icono: 'Package', titulo: 'Sale el cascarón', efecto: 'Ya va vacío', texto: 'Se ve en el baño con forma de tableta.', tono: 'normal' },
      ],
      resultado: 'Ver el cascarón no significa que el medicamento falló. Triturar la tableta sí daña el mecanismo.',
      fuente: 'elaborado con Levy y colaboradores [1].',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Verificación antes de entregar',
      alt: 'Cuatro preguntas en orden: si hay más de una caja con metformina, si la dosis total cabe en la TFG, si hay enfermedad aguda y si hay interacción o embarazo.',
      preguntas: [
        { pregunta: '¿Hay metformina en más de una caja?', respuestas: [
          { cuando: 'Sí', hacer: 'Sumas todo y llamas para saber cuál se queda.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pasas a la dosis.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿El total del día cabe en su TFG?', respuestas: [
          { cuando: 'No hay TFG o es vieja', hacer: 'La pides antes de decidir.', tono: 'alerta' },
          { cuando: 'Se pasa, o la TFG es menor de 30', hacer: 'No entregas. Llamas.', tono: 'alto' },
          { cuando: 'Cabe', hacer: 'Miras cómo está hoy la persona.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Hay vómito, diarrea fuerte, fiebre, infección grave o abuso de alcohol?', respuestas: [
          { cuando: 'Sí', hacer: 'No empieza o la pausa, y consulta hoy.', tono: 'alto' },
          { cuando: 'No', hacer: 'Revisas el resto de la fórmula.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Toma dolutegravir, está embarazada o le harán un contraste?', respuestas: [
          { cuando: 'Sí', hacer: 'Avisas al médico y acuerdan el plan.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Entregas y explicas.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con la ficha técnica [2], Song [6] y Paschou [7].',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Metformina: la ficha para tener a mano',
      alt: 'Resumen de consulta con inicio, máximo, forma de tomarla, hígado, embarazo, lactancia, vigilancia, olvido y conservación.',
      columnas: ['Punto', 'Lo que necesitas saber'],
      filas: [
        ['Inicio', '500 u 850 mg, 2 o 3 veces al día [2]. Más suave: 500 mg al día y sumar 500 cada semana [4]'],
        ['Edad', 'Adultos y niños desde los 10 años [2]'],
        ['Máximo', '3.000 mg al día en Europa [2]; 2.000 o 2.550 mg en Estados Unidos [3]'],
        ['Cómo se toma', 'Con comida. La prolongada, entera [1,2]'],
        ['Hígado', 'Contraindicada en insuficiencia hepática [2]'],
        ['Embarazo', 'Cruza la placenta. La mayoría de guías prefiere insulina [7]'],
        ['Lactancia', 'Pasa muy poco a la leche. Las recomendaciones no coinciden [8]'],
        ['Interacciones', 'Dolutegravir [6]; antiinflamatorios, diuréticos, alcohol y contraste yodado [2]'],
        ['Vigilar', 'HbA1c, TFG al menos cada año [2] y B12 después de 4 años [4]'],
        ['Olvido', 'Según el prospecto. No juntar dos tomas [5,9]'],
        ['Conservación', 'La temperatura que indique la caja'],
      ],
      nota: 'Las presentaciones y la indicación aprobada en Colombia se consultan en el registro del producto.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato', dato: '4.000 mg',
      titulo: 'Dos cajas correctas, una suma peligrosa',
      texto: 'Cada caja de Orlando, por separado, traía una dosis normal. El error solo aparece cuando las sumas. Por eso se revisa la bolsa completa y no únicamente la fórmula de hoy.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una mujer con TFG de 88 toma una combinación con 850 mg de metformina, mañana y noche. Hoy le formulan además metformina de 850 mg con el almuerzo. ¿Qué concluyes?',
      opciones: [
        { texto: 'Hay una duplicidad, así que no puedes entregar la segunda caja.', correcta: false, retro: 'Hay dos cajas con metformina, pero puede ser intencional. Antes de negar la entrega, suma y pregunta.' },
        { texto: 'Suma 2.550 mg al día, y confirmas que la intención era agregarla.', correcta: true, retro: 'Son tres tomas de 850 mg. Cabe en el máximo europeo de 3.000 mg [2]. Falta saber si el médico quería sumar o reemplazar.' },
        { texto: 'Son 850 mg en la fórmula de hoy, una dosis baja que puedes entregar.', correcta: false, retro: 'Contaste solo la caja nueva. La persona ya recibía 1.700 mg con la combinación.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Un señor te cuenta que ve «la pastilla entera» en el baño y por eso duplicó la dosis de su metformina XR. ¿Qué le dices?',
      opciones: [
        { texto: 'Que vuelva a su dosis: lo que ve es la cubierta, ya sin medicamento.', correcta: true, retro: 'Es el cascarón que queda cuando la metformina ya salió. Con la dosis doble recibió el doble de verdad.' },
        { texto: 'Que la triture con agua, para que se absorba toda antes de salir.', correcta: false, retro: 'Triturarla rompe la liberación lenta y deja toda la dosis libre de una vez.' },
        { texto: 'Que la suspenda y pida cita, porque su intestino no la absorbe.', correcta: false, retro: 'No hay un problema de absorción. Más de la mitad de las personas de un estudio lo vio [1].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Consulta la monografía', texto: 'En el vademécum está la metformina con todos sus apartados, para cuando necesites un detalle que no cabe en esta clase.', boton: 'Abrir metformina', ruta: '/vademecum/metformina' },
    { titulo: 'Ponte a prueba en el mostrador', texto: 'Un examen de atención farmacéutica con situaciones de consulta y la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Un antirretroviral nuevo en la fórmula',
    enunciado: 'Camilo tiene 47 años, vive con VIH y tiene diabetes tipo 2. Toma metformina de 1.000 mg cada 12 horas y su TFG es de 66. Hoy le cambiaron el tratamiento antirretroviral a uno que contiene dolutegravir de 50 mg, una vez al día. Pregunta si puede tomar todo junto. ¿Qué haces?',
    pasos: [
      { titulo: 'Suma y compara', accion: 'Son 2.000 mg al día. Con una TFG de 66, el máximo europeo es de 3.000 mg [2].', porque: 'Si solo miras el riñón, la fórmula está bien. Ese es el riesgo de detenerse aquí.' },
      { titulo: 'Cruza los medicamentos', accion: 'Encuentras el dolutegravir. Con una dosis al día, la exposición a la metformina aumenta un 79 % [6].', porque: 'La dosis no cambió, pero el cuerpo de Camilo va a recibir casi el doble.' },
      { titulo: 'Decide a quién le toca', accion: 'Llamas al médico y le propones revisar la dosis de metformina y la fecha del próximo control de glucosa.', porque: 'Los autores aconsejan considerar el ajuste al empezar el antirretroviral [6]. No lo haces tú, y Camilo no debe suspender ninguno.' },
      { titulo: 'Deja escrito el regreso', accion: 'Anotas en su historia que, si algún día le quitan el dolutegravir, también hay que revisar la metformina.', porque: 'Al retirarlo, la exposición vuelve a bajar y la glucosa puede subir.' },
    ],
    conclusion: 'Camilo puede usar los dos, con un plan. La verificación no terminó en la TFG: terminó cuando leíste toda la fórmula.',
  },
  practica: {
    titulo: 'La bolsa de una abuela', objetivo: [1, 2],
    enunciado: 'Una nieta trae la bolsa de su abuela, de 76 años. Hay metformina de 850 mg cada 12 horas y una combinación de linagliptina con metformina de 500 mg, también cada 12 horas. En el último laboratorio, de hace un mes, la TFG es de 41. Toma además furosemida, y naproxeno que compró para la rodilla.',
    preguntas: [
      '¿Cuánta metformina recibe al día y cuánta permite su riñón?',
      '¿Qué otros dos productos de la bolsa te preocupan y por qué?',
      '¿Qué le dices a la nieta mientras el médico responde?',
    ],
    pistas: [
      'Suma las dos cajas antes de mirar la tabla de la TFG.',
      'Piensa en lo que le hacen al riñón un diurético y un antiinflamatorio juntos.',
      'Pregunta primero si la abuela tiene vómito, diarrea o poca orina.',
    ],
    solucion: [
      '**La suma.** 1.700 mg de una caja y 1.000 de la otra: 2.700 mg al día. Con una TFG de 41, el máximo es de 1.000 mg [2]. Recibe casi el triple.',
      '**Los otros dos.** La furosemida y el naproxeno juntos pueden bajar aún más la filtración [2]. El naproxeno, además, lo compró sin fórmula: es lo primero que se conversa.',
      '**Mientras tanto.** Llamas al médico hoy, con la suma y la TFG escritas. Si la abuela tiene vómito, diarrea, poca orina o respira rápido, no se espera la respuesta: va a urgencias.',
      'Si llegaste a la suma pero no preguntaste cómo está hoy la abuela, te faltó el paso más urgente.',
    ],
  },
  caso: {
    titulo: 'Una prueba positiva', objetivo: [3],
    contexto: 'Natalia tiene 33 años y diabetes tipo 2. Toma metformina de 850 mg cada 12 horas, con buen control. Te muestra una prueba de embarazo positiva de esta mañana. Su próxima cita es en cinco semanas. En internet leyó que la metformina «pasa al bebé» y piensa dejarla hoy.',
    pregunta: '¿Cuál es la mejor respuesta?',
    opciones: [
      { texto: 'Dejarla hoy mismo, porque cruza la placenta, y esperar la cita de cinco semanas.', correcta: false, retro: 'Es cierto que la cruza, pero cinco semanas sin tratamiento al comienzo del embarazo es el escenario que queremos evitar.' },
      { texto: 'No dejarla por su cuenta y buscar atención esta semana para definir el tratamiento.', correcta: true, retro: 'Los estudios no muestran más malformaciones mayores con metformina, y la mayoría de guías prefiere pasar a insulina [7]. Ese cambio se planea pronto y con su médico.' },
      { texto: 'Seguir igual hasta la cita, porque está demostrado que no tiene ningún efecto en el bebé.', correcta: false, retro: 'No está demostrado. Hay dudas sobre el peso al nacer y los efectos a largo plazo [7]. Y la cita no puede esperar cinco semanas.' },
      { texto: 'Cambiarla por la de liberación prolongada, que llega en menor cantidad a la placenta.', correcta: false, retro: 'Nada de lo que revisamos respalda esa idea. La presentación no resuelve la pregunta, y tú no cambias la fórmula.' },
    ],
  },
  errores: [
    { error: 'Revisar solo la fórmula de hoy.', correccion: 'Pregunta qué más toma. La duplicidad aparece al sumar todas las cajas.' },
    { error: 'Entregar liberación prolongada con la indicación «cada 8 horas» sin preguntar.', correccion: 'Ese horario corresponde a la inmediata. Aclara cuál quiso formular el médico.' },
    { error: 'Aceptar una creatinina suelta de hace dos años.', correccion: 'Necesitas la TFG y su fecha: de ella depende el máximo [2].' },
    { error: 'Responder «si se le olvida, tómela apenas se acuerde» sin leer el prospecto.', correccion: 'La mayoría de los antidiabéticos orales no trae una instrucción precisa [9]. Verifica el producto y no juntes dos tomas.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué diferencia hay entre «metformina» y «clorhidrato de metformina»?', respuesta: 'Ninguna para la persona. El clorhidrato es la sal con la que se fabrica la tableta.' },
    { objetivo: 1, pregunta: 'Toma una combinación con 1.000 mg de metformina cada 12 horas y una metformina de 500 mg al almuerzo. ¿Cuánto suma?', respuesta: 'Suma 2.500 mg al día. Compáralos con el máximo que permite su TFG.' },
    { objetivo: 2, pregunta: 'TFG de 52 y 2.550 mg al día. ¿Entregas?', respuesta: 'No sin llamar. Entre 45 y 59, el máximo es de 2.000 mg al día.' },
    { objetivo: 2, pregunta: '¿Cómo se ajusta la metformina en la insuficiencia hepática?', respuesta: 'No se ajusta: está contraindicada.' },
    { objetivo: 3, pregunta: '¿Por qué importa el dolutegravir?', respuesta: 'Porque frena la salida de la metformina por el riñón. Con una dosis al día, la exposición sube un 79 %.' },
    { objetivo: 4, pregunta: '¿Qué anuncias siempre al entregar una metformina prolongada?', respuesta: 'Que se traga entera y que puede ver el cascarón en el baño, ya sin medicamento.' },
    { objetivo: 4, pregunta: '¿Con qué síntomas no basta llamar?', respuesta: 'Respiración rápida y profunda, dolor de estómago y mucha debilidad. Va a urgencias.' },
  ],
  resumen: [
    'Lee **tres cosas** en la caja: si es inmediata o prolongada, si viene combinada y cuántos miligramos trae.',
    '**Suma todas las cajas** y compara el total con la TFG: 3.000, 2.000, 1.000 o nada.',
    'Llama si hay **dolutegravir, embarazo, enfermedad aguda** o un riñón sin control reciente.',
    'La prolongada se traga **entera**. El cascarón en el baño es normal y conviene avisarlo.',
    'Despide a la persona con dos fechas y una alarma: próxima TFG, próxima HbA1c y cuándo correr a urgencias.',
  ],
  referencias: [
    { cita: 'Levy J, Cobas RA, Gomes MB. Assessment of efficacy and tolerability of once-daily extended release metformin in patients with type 2 diabetes mellitus. Diabetol Metab Syndr. 2010;2:16.', url: 'https://doi.org/10.1186/1758-5996-2-16' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Metformina Cinfa 850 mg comprimidos recubiertos con película EFG [Internet]. Madrid: AEMPS-CIMA. [citado 22 dic 2026].', url: 'https://cima.aemps.es/cima/dochtml/ft/68167/FT_68167.html' },
    { cita: 'American Diabetes Association Professional Practice Committee for Diabetes. 9. Pharmacologic approaches to glycemic treatment: Standards of Care in Diabetes—2026. Diabetes Care. 2026;49(Suppl 1):S183-S215.', url: 'https://doi.org/10.2337/dc26-S009' },
    { cita: 'Kidney Disease: Improving Global Outcomes (KDIGO) Diabetes Work Group. KDIGO 2022 clinical practice guideline for diabetes management in chronic kidney disease. Kidney Int. 2022;102(5S):S1-S127.', url: 'https://doi.org/10.1016/j.kint.2022.06.008' },
    { cita: 'Chen S, Xu B, Lu M. Metformin-associated gastrointestinal intolerance: a narrative review of mechanisms and clinical management. Clin Med Insights Endocrinol Diabetes. 2026;19:11795514261453485.', url: 'https://doi.org/10.1177/11795514261453485' },
    { cita: 'Song IH, Zong J, Borland J, Jerva F, Wynne B, Zamek-Gliszczynski MJ, et al. The effect of dolutegravir on the pharmacokinetics of metformin in healthy subjects. J Acquir Immune Defic Syndr. 2016;72(4):400-7.', url: 'https://doi.org/10.1097/QAI.0000000000000983' },
    { cita: 'Paschou SA, Shalit A, Gerontiti E, Athanasiadou KI, Kalampokas T, Psaltopoulou T, et al. Efficacy and safety of metformin during pregnancy: an update. Endocrine. 2024;83(2):259-69.', url: 'https://doi.org/10.1007/s12020-023-03550-0' },
    { cita: 'Richardson K, Kiptoo J, Mpora Odongkara B, Ojara FW, Waitt C. Maternal-to-infant transfer of medications for type 2 diabetes mellitus via breastmilk: a systematic review of available evidence and clinical guidelines. Clin Pharmacol Ther. 2026;119(5):1223-34.', url: 'https://doi.org/10.1002/cpt.70211' },
    { cita: 'Albassam A, Hughes DA. What should patients do if they miss a dose? A systematic review of patient information leaflets and summaries of product characteristics. Eur J Clin Pharmacol. 2021;77(2):251-60.', url: 'https://doi.org/10.1007/s00228-020-03003-x' },
    { cita: 'Medicines and Healthcare products Regulatory Agency. Metformin and reduced vitamin B12 levels: new advice for monitoring patients at risk [Internet]. London: MHRA; 20 jun 2022 [citado 22 dic 2026].', url: 'https://www.gov.uk/drug-safety-update/metformin-and-reduced-vitamin-b12-levels-new-advice-for-monitoring-patients-at-risk' },
  ],
  keywords: [
    'metformina clorhidrato', 'metformina dosis máxima', 'metformina liberación prolongada', 'metformina se puede triturar',
    'metformina sale entera en las heces', 'metformina dolutegravir', 'metformina embarazo', 'metformina lactancia', 'metformina dosis olvidada',
  ],
};
