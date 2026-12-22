/**
 * Fuentes abiertas el 22-dic-2026, todas en PubMed o PubMed Central.
 *
 * Texto completo (entero o las partes que se citan): Florentin 2022 (dosis renal
 * y hepática, tablas 2 y 3), Makrilakis 2019, Tasanen 2019, Cassano 2021,
 * Davies 2022 (consenso ADA-EASD), Lajthia 2019, Mottl 2022 (KDOQI) y
 * de Boer 2022 (consenso ADA-KDIGO).
 * Solo el resumen: Pratley 2011, Kanie 2021, Salvo 2016, Scirica 2013 y 2014,
 * Zannad 2015, Green 2015, Tuersun 2024, Silverii 2020, Umpierrez 2018,
 * Rosenstock 2019 (CAROLINA) y Natale 2025.
 *
 * NO se pudieron abrir y por eso no se citan: las fichas técnicas completas (CIMA, EMA,
 * DailyMed) y los Standards of Care de la ADA 2026 y 2027. Las dosis salen de dos
 * revisiones; hay que contrastarlas con la ficha vigente de cada producto.
 *
 * Cortes de TFG: las revisiones usan 50 para todas. Las fichas europeas de sitagliptina
 * y saxagliptina usan 45 (igual la de EE. UU. de saxagliptina). Esas fichas se leyeron
 * SOLO en los extractos del buscador el 22-dic-2026, no completas: falta abrirlas.
 * En diálisis y enfermedad hepática grave las dos revisiones no coinciden del todo.
 *
 * Cálculos: ninguno propio. Las TFG de los casos son datos inventados del caso.
 */
export default {
  titulo: 'Inhibidores de la DPP-4: mecanismo, perfil de seguridad y uso en poblaciones especiales',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. Hoy vamos a conocer a los inhibidores de la DPP-4. Quizá los conozcas como gliptinas: sitagliptina, linagliptina, vildagliptina, saxagliptina, alogliptina. Tienen fama de tranquilas, y en buena parte es merecida. Pero hay tres cosas que conviene saber antes de entregar la caja. Vamos a verlas una por una.' },
  objetivo: 'El objetivo de esta clase es que sepas qué puede hacer una gliptina y qué no, cómo se ajusta en el riñón y en el hígado, y qué compañía la vuelve peligrosa.',
  gancho: {
    titulo: 'Una caja nueva y un sudor frío',
    texto: 'Hernán tiene 69 años y diabetes tipo 2. Toma glimepirida desde hace tiempo, y hace dos meses le agregaron sitagliptina. Hoy trae una fórmula nueva: semaglutida semanal, «para reforzar». Mientras buscas la caja, comenta algo de pasada. Dos tardes de esta semana sudó frío y le temblaron las manos. Su esposa pregunta si la sitagliptina le protege el corazón, como la pastilla que toma su vecina. En un solo mostrador hay tres problemas, y los tres pasan por el mismo grupo de medicamentos. ¿Los viste?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/area-farmacologia.webp', ancho: 920, alto: 815,
      alt: 'Farmacéutica de bata blanca muestra una caja de medicamento a un hombre de cabello gris junto a un estante.',
      pie: 'Antes de entregar una gliptina, pregunta qué más toma para la diabetes. Ahí suele estar el riesgo.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/celula-que-produce-glp1.webp', ancho: 447, alto: 332,
      alt: 'Intestino humano al microscopio de fluorescencia, sobre fondo negro. Dos flechas señalan células que brillan en rojo porque contienen GLP-1.',
      pie: 'Un pedazo de intestino delgado humano, visto al microscopio. Casi todo está oscuro. Las dos flechas señalan unas pocas células que brillan en rojo: son las que producen GLP-1, la hormona de la que habla esta parte. Son escasas, y aun así le avisan al páncreas que comiste.',
      credito: { fuente: 'Miskelly MG, Lindqvist A, Piccinin E, et al. Diabetologia. 2024;67(2):356-70, figura 1', url: 'https://doi.org/10.1007/s00125-023-06046-8', licencia: 'CC BY 4.0', cambios: 'Recorte: panel H.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/penfigoide-ampolloso.webp', ancho: 1400, alto: 1261,
      alt: 'Antebrazo y muñeca con muchas ampollas tensas llenas de líquido claro y algunas costras donde ya se rompieron.',
      pie: 'El antebrazo de una mujer de 94 años con penfigoide ampolloso. Son ampollas tensas, llenas de líquido claro, y costras donde ya se rompieron. Le picaba mucho. Todo empezó poco después de iniciar linagliptina, y por eso se la suspendieron.',
      credito: { fuente: 'Almutairi S, Alajmi FM, Albthali SM, et al. Cureus. 2025;17(11):e98011, figura 1', url: 'https://doi.org/10.7759/cureus.98011', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/pancreatitis-en-tomografia.webp', ancho: 1400, alto: 1115,
      alt: 'Tomografía del abdomen en corte transversal. Una flecha roja señala el páncreas agrandado, con la grasa de alrededor de aspecto borroso.',
      pie: 'Una tomografía del abdomen, como si miraras el cuerpo cortado en una rebanada. La flecha roja señala el páncreas, hinchado y con la grasa de alrededor borrosa: es una pancreatitis. Es de un hombre de 81 años que tomaba sitagliptina. Los autores la señalaron como la causa probable después de descartar cálculos y alcohol.',
      credito: { fuente: 'Alkayali T, Ricardo J, Busari K, et al. Cureus. 2020;12(3):e7389, figura 1', url: 'https://doi.org/10.7759/cureus.7389', licencia: 'CC BY 3.0', cambios: 'Recorte de los bordes.' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Qué tienen en común la sitagliptina y la semaglutida que trae Hernán?',
      respuesta: 'Las dos actúan por la vía del GLP-1. Una evita que se destruya el que produce el cuerpo y la otra imita su acción. En la clase verás por qué sumarlas no vale la pena.',
    },
    {
      pregunta: '¿Cuál de sus medicamentos explica mejor el sudor frío y el temblor?',
      respuesta: 'La glimepirida, porque libera insulina aunque la glucosa no esté alta. La sitagliptina sola rara vez la baja de más, pero al acompañar a la glimepirida el riesgo aumenta.',
    },
  ],
  objetivos: [
    'Explicar cómo actúan los inhibidores de la DPP-4 y por qué solos casi no causan hipoglucemia.',
    'Comparar lo que aportan frente a los iSGLT2 y los agonistas del GLP-1, y detectar la combinación que no suma.',
    'Verificar la dosis de cada fármaco según la TFG y el estado del hígado.',
    'Reconocer las reacciones y combinaciones que obligan a suspender, ajustar o remitir.',
  ],
  conceptos: [
    { icono: 'Activity', termino: 'Efecto incretina', definicion: 'La glucosa por la boca libera más insulina que la misma cantidad por vena. La diferencia la hacen hormonas del intestino: el GLP-1 y el GIP [1].' },
    { icono: 'Timer', termino: 'DPP-4', definicion: 'Enzima que corta el GLP-1 y el GIP. Por ella, el GLP-1 intacto dura apenas uno o dos minutos en la sangre [2].' },
    { icono: 'Scale', termino: 'Efecto dependiente de la glucosa', definicion: 'La señal de liberar insulina se da cuando la glucosa sube y se apaga cuando baja. Es lo que separa a las gliptinas de las sulfonilureas [1].' },
    { icono: 'AlertTriangle', termino: 'Penfigoide ampolloso', definicion: 'Enfermedad autoinmune con ampollas tensas, propia de personas mayores. Antes de las ampollas suele haber picazón intensa o ronchas [3].' },
    { icono: 'Eye', termino: 'Angioedema', definicion: 'Hinchazón de labios, lengua, cara o vía aérea. Puede amenazar la vida [4].' },
  ],
  mapa: {
    centro: 'Inhibidores de la DPP-4',
    ramas: [
      { titulo: 'Mecanismo', icono: 'Lock', nodos: ['Bloquean la enzima', 'Dura más el GLP-1', 'Actúan con glucosa alta'] },
      { titulo: 'Lugar', icono: 'Target', nodos: ['Eficacia modesta', 'Sin beneficio cardiovascular', 'No con agonista del GLP-1'] },
      { titulo: 'Dosis', icono: 'Droplets', nodos: ['TFG primero', 'Linagliptina no se ajusta', 'Vildagliptina y el hígado'] },
      { titulo: 'Alarmas', icono: 'AlertTriangle', nodos: ['Dolor abdominal intenso', 'Ampollas o picazón', 'Hinchazón de la cara', 'Falta de aire'] },
      { titulo: 'Poblaciones', icono: 'Users', nodos: ['Persona mayor', 'Enfermedad renal', 'Insuficiencia cardíaca'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una hormona que dura dos minutos',
      parrafos: [
        'Todo empieza en la mesa. Cuando comes, el intestino libera dos hormonas: GLP-1 y GIP. Las dos le piden insulina al páncreas. El GLP-1 hace algo más: frena el glucagón, la señal que le dice al hígado que suelte glucosa [2].',
        'Suena perfecto, pero hay un problema. En la sangre las espera una enzima llamada **DPP-4**, que funciona como una tijera. Corta el GLP-1 casi de inmediato.',
        'Ahí entran las gliptinas: traban la tijera. Bloquean más del 80 % de esa enzima y duplican el GLP-1 activo [1]. Fíjate en el detalle: no agregan una hormona nueva, **conservan la propia**.',
        'Y ese detalle explica su mejor virtud. La señal depende de la glucosa. Cuando el azúcar se normaliza, la insulina deja de subir. Por eso, solas, casi no causan hipoglucemia. Tampoco cambian el peso [1].',
      ],
    },
    {
      titulo: 'Qué aportan y qué no',
      parrafos: [
        '¿Cuánto bajan? Tomadas solas, entre **medio punto y un punto** de hemoglobina glicosilada, según el fármaco y el valor inicial [2]. Comparémoslas con un agonista del GLP-1. En un ensayo de un año, con todos tomando metformina, la sitagliptina bajó cerca de 0,9 puntos. La liraglutida bajó entre 1,3 y 1,5, con más pérdida de peso [5].',
        'La diferencia mayor está en el corazón. Los estudios grandes con sitagliptina, linagliptina, saxagliptina y alogliptina mostraron que son seguras frente al placebo. Seguras, **no protectoras** [6]. Son dos cosas distintas, y ahí está la respuesta para la esposa de Hernán.',
        'Una revisión Cochrane lo resume bien en personas con enfermedad cardiovascular. Los agonistas del GLP-1 y los inhibidores de SGLT2 redujeron la muerte cardiovascular. Las gliptinas, no. Los inhibidores de SGLT2 además bajaron cerca de un tercio las hospitalizaciones por insuficiencia cardíaca. Con las gliptinas no hubo cambio [7].',
        'De ahí su lugar. Si hay enfermedad cardiovascular, se prefiere un agonista del GLP-1 o un inhibidor de SGLT2. Si hay insuficiencia cardíaca o enfermedad renal, un inhibidor de SGLT2 [1]. La gliptina sirve cuando esos no se pueden usar, o cuando pesa más evitar la hipoglucemia.',
        '¿Y sumarla a un agonista del GLP-1, como en la fórmula nueva de Hernán? No. El agonista ya lleva la señal muy por encima de lo que logra la gliptina. En una serie pequeña, la pareja rindió igual que cualquiera de los dos por separado [8]. La guía del riñón KDIGO, según el comentario de sus colegas estadounidenses, pide **no usarlos juntos** [9].',
      ],
    },
    {
      titulo: 'La dosis se decide con el riñón y el hígado',
      parrafos: [
        'Buena noticia: las gliptinas son fáciles de tomar. No se suben poco a poco, y van con o sin comida [1]. Todas se toman una vez al día, menos una. La vildagliptina dura tan poco en la sangre que se da cada 12 horas.',
        'La pregunta que cambia la dosis es cómo está el riñón. Recuerda un nombre: **la linagliptina no se ajusta**, porque sale por la bilis y las heces. La sitagliptina y la alogliptina salen por la orina. Con el riñón reducido se bajan a la mitad, y después a la cuarta parte [1].',
        'La saxagliptina tiene un paso más: el hígado la transforma. Por eso, si la persona toma ketoconazol, ritonavir u otros medicamentos que frenan esa vía, también se baja la dosis [1,2].',
        'Con la **vildagliptina**, mira el hígado. Se piden transaminasas antes de empezar, cada tres meses durante el primer año, y después de forma periódica [2]. No se recomienda si hay enfermedad del hígado o si las transaminasas superan tres veces el límite normal [1]. Y si la enfermedad del hígado es grave, hay poca experiencia con todo el grupo: decide el especialista [2].',
      ],
    },
    {
      titulo: 'La compañía cambia el riesgo',
      parrafos: [
        'Aquí está el sudor frío de Hernán. Una gliptina sola casi no causa hipoglucemia. Una sulfonilurea sí. Y juntas, más. En diez estudios, agregar la gliptina a la sulfonilurea aumentó el riesgo un 52 %. Dicho de otra forma: en los primeros seis meses hubo **una persona más con hipoglucemia por cada 17 tratadas** [12]. Los autores proponen bajar la dosis de la sulfonilurea al empezar. Con insulina también se vigila [2].',
        'La segunda compañía que importa es un corazón enfermo. En un estudio grande, el SAVOR, la saxagliptina no cambió los infartos ni las muertes. Pero el **3,5 %** de las personas se hospitalizó por insuficiencia cardíaca, frente al 2,8 % con placebo [13]. ¿En quién se concentró el riesgo? En quienes ya la tenían, en quienes filtraban 60 o menos, y en quienes tenían alto el NT-proBNP, una señal de sobrecarga del corazón [14].',
        'Con alogliptina la diferencia no fue concluyente [15]. Con sitagliptina no la hubo [16]. Aun así, las agencias agregaron la advertencia a **saxagliptina y alogliptina** [1]. Regla para el mostrador: si la persona tiene insuficiencia cardíaca, no propongas ninguna de esas dos.',
      ],
    },
    {
      titulo: 'Raras, pero hay que reconocerlas',
      parrafos: [
        'Vienen cuatro reacciones poco frecuentes. No son para asustar a nadie. Son para que tú las reconozcas cuando alguien las mencione de pasada.',
        '**La primera, la pancreatitis.** Los datos no coinciden. Cochrane encontró más casos [7], y otro análisis, con más de 80.000 personas, no [17]. En el estudio SAVOR fueron 0,3 % con saxagliptina y 0,2 % con placebo [13]. La conducta sí es clara. Ante un dolor de estómago intenso que no cede, se suspende y se estudia. Si se confirma, no se reinicia. Y no se empieza en quien ya la tuvo [2].',
        '**La segunda, el penfigoide ampolloso**, una enfermedad de la piel que forma ampollas. En los ensayos hubo 17 casos entre unas 61.500 personas con gliptina, y 1 entre casi 60.000 sin ella [18]. La asociación más fuerte es con la vildagliptina. Suele aparecer meses después de empezar, a veces más de un año. Y hasta un 30 % de las personas consulta sin ampollas, solo con picazón [3]. Una picazón terca en alguien mayor merece que mires la fórmula.',
        '**La tercera, un dolor articular intenso.** Puede empezar entre dos días y cinco meses después de iniciar. En la mayoría cede en el mes siguiente a suspender, y puede volver con otra gliptina [2].',
        '**La cuarta, el angioedema**, una hinchazón de labios, lengua o cara. Aparece sobre todo en pareja con enalapril y sus parientes, porque los dos frenan la eliminación de una misma sustancia, la bradicinina. Con vildagliptina más uno de esos medicamentos, la probabilidad fue más de cuatro veces mayor, aunque el riesgo absoluto es pequeño [4]. También se han descrito reacciones alérgicas graves, sobre todo en los primeros tres meses [2].',
      ],
    },
    {
      titulo: 'Persona mayor y enfermedad renal: donde más se usan',
      parrafos: [
        'Terminemos con el lugar donde las gliptinas más brillan. En una persona frágil, una hipoglucemia puede terminar en caída. Por eso el consenso de las asociaciones americana y europea prefiere en ella fármacos sin ese riesgo [6].',
        'Un ejemplo muy claro viene de los hogares de cuidado. Allí, la linagliptina controló la glucosa igual que la insulina glargina. ¿La diferencia? Tuvo una glucosa menor de 70 el **3 %** con linagliptina, y el **37 %** con insulina [19]. Frente a la glimepirida, durante seis años, fue parecido: cerca de 11 % contra 38 % [20].',
        'En la enfermedad renal son útiles, pero no protectoras. El consenso pone primero el inhibidor de SGLT2, con una filtración de 20 o más. Después, el agonista del GLP-1. Acepta algunas gliptinas con filtración menor de 30, y también en diálisis, si la persona no usa un agonista del GLP-1 [21]. Según Cochrane, probablemente cambian poco o nada el paso a la falla del riñón [22].',
        'Volvamos a Hernán para cerrar. La sulfonilurea explica el sudor frío. La gliptina sobra si empieza la semaglutida. Y su corazón no lo protege la sitagliptina. Tres problemas, una sola llamada al médico.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Qué cambia y qué no cambia con una gliptina',
      alt: 'Con una gliptina el páncreas libera más insulina si la glucosa está alta y el hígado suelta menos glucosa, pero el peso no cambia.',
      origen: 'Gliptina',
      nodos: [
        { dibujo: 'pancreas', titulo: 'Páncreas', efecto: 'Más insulina', texto: 'Solo mientras la glucosa está alta [1].', tono: 'bien' },
        { dibujo: 'higado', titulo: 'Hígado', efecto: 'Suelta menos glucosa', texto: 'Porque el páncreas libera menos glucagón [2].', tono: 'bien' },
        { dibujo: 'grasa', titulo: 'Peso', efecto: 'Sin cambio', texto: 'No es un fármaco para adelgazar [1].', tono: 'normal' },
      ],
      resultado: 'La glucosa baja, sobre todo después de comer, y el freno es la propia glucosa.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Dosis diaria de cada gliptina según la TFG',
      alt: 'Al bajar la TFG se reduce la dosis de todas las gliptinas, menos la de linagliptina, que sigue en 5 mg.',
      columnas: ['Fármaco', 'Dosis habitual', 'Se reduce con TFG', 'Dosis reducida', 'TFG menor de 30'],
      filas: [
        ['Sitagliptina', '100 mg', 'Menor de 45', '50 mg', '25 mg'],
        ['Linagliptina', '5 mg', '**No se reduce**', '5 mg', '5 mg'],
        ['Vildagliptina', '50 mg cada 12 horas', 'Menor de 50', '50 mg una vez al día', '50 mg una vez al día'],
        ['Saxagliptina', '5 mg', 'Menor de 45', '2,5 mg', '2,5 mg. **No en diálisis.**'],
        ['Alogliptina', '25 mg', '50 o menos', '12,5 mg', '6,25 mg'],
      ],
      nota: 'Vas a encontrar tablas antiguas con un corte de 50 para todas. Antes de proponer un cambio, confirma con la ficha técnica vigente del producto, la aprobada por el INVIMA.',
      fuente: 'revisión de Florentin y colaboradores [1]; cortes de sitagliptina y saxagliptina según sus fichas europeas [10,11].',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Hospitalización por insuficiencia cardíaca frente a placebo',
      alt: 'Solo la saxagliptina aumentó con claridad la hospitalización por insuficiencia cardíaca; con alogliptina y sitagliptina no se demostró.',
      eje: 'Razón de riesgo frente a placebo. La línea de cada fármaco es el intervalo de confianza del 95 %.',
      barras: [
        { etiqueta: 'Saxagliptina', valor: 1.27, min: 1.07, max: 1.51, rotulo: '1,27 (1,07–1,51)', tono: 'alto' },
        { etiqueta: 'Alogliptina', valor: 1.07, min: 0.79, max: 1.46, rotulo: '1,07 (0,79–1,46)', tono: 'alerta' },
        { etiqueta: 'Sitagliptina', valor: 1.0, min: 0.83, max: 1.2, rotulo: '1,00 (0,83–1,20)', tono: 'normal' },
      ],
      referencia: { valor: 1, texto: 'La línea punteada marca 1: el mismo riesgo que con placebo.' },
      nota: 'Son tres estudios distintos, con personas distintas: sirven para ver la señal, no para ordenar los fármacos.',
      fuente: 'SAVOR-TIMI 53 [13], EXAMINE [15] y TECOS [16].',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Lo que la persona cuenta y lo que haces',
      alt: 'Dolor abdominal intenso, hinchazón de la cara y falta de aire van a urgencias; ampollas y dolor articular intenso, a valoración médica pronta.',
      columnas: ['Lo que cuenta', 'Lo que sospechas', 'Qué haces'],
      filas: [
        ['Dolor abdominal intenso que no cede, con o sin vómito', 'Pancreatitis [2]', '**Urgencias.** Suspender la gliptina.'],
        ['Hinchazón de labios, lengua o cara', 'Angioedema [4]', '**Urgencias.** Suspender la gliptina y el inhibidor de la ECA.'],
        ['Falta de aire, piernas hinchadas, peso que sube en días', 'Insuficiencia cardíaca', '**Valoración el mismo día.** Más aún con saxagliptina o alogliptina.'],
        ['Picazón de semanas, ronchas o ampollas', 'Penfigoide ampolloso [3]', 'Contactar al médico para suspenderla y pedir dermatología pronto.'],
        ['Dolor articular intenso y nuevo', 'Artralgia por gliptina [2]', 'Contactar al médico. Si cede al suspender, no probar otra gliptina.'],
      ],
      nota: 'Reporta la sospecha al programa de farmacovigilancia de tu institución o al INVIMA.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Gliptina más enalapril y labios hinchados',
      texto: 'Es una urgencia, aunque lleve años con el enalapril sin problemas. El angioedema por inhibidores de la ECA puede aparecer en cualquier momento del tratamiento [4].',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: 'Tres preguntas antes de entregar una gliptina',
      alt: 'Antes de entregar una gliptina descartas que use un agonista del GLP-1, ajustas la dosis a la TFG y revisas si toma sulfonilurea o insulina.',
      preguntas: [
        { pregunta: '¿Usa también un agonista del GLP-1, como semaglutida o liraglutida?', respuestas: [
          { cuando: 'Sí', hacer: 'Llamar al médico para que quede solo uno de los dos.', tono: 'alto' },
          { cuando: 'No', hacer: 'Buscar la última TFG y su fecha.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿La dosis corresponde a su TFG?', respuestas: [
          { cuando: 'No', hacer: 'Proponer la dosis de la tabla y confirmarla con la ficha técnica.', tono: 'alerta' },
          { cuando: 'Sí, o es linagliptina', hacer: 'Mirar con qué más se combina.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Toma una sulfonilurea o se aplica insulina?', respuestas: [
          { cuando: 'Sí', hacer: 'Proponer bajar esa dosis y enseñar a reconocer y tratar la hipoglucemia.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Dispensar, explicar las señales de alarma y anotar el próximo control.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con las referencias 1, 2, 9 y 12.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'La esposa de Hernán insiste: «¿La sitagliptina le protege el corazón, como la dapagliflozina de mi vecina?». ¿Qué le respondes?',
      opciones: [
        { texto: 'Sí, todos los medicamentos nuevos para la diabetes protegen el corazón.', correcta: false, retro: 'No se puede generalizar. La protección se demostró con iSGLT2 y agonistas del GLP-1, no con gliptinas.' },
        { texto: 'No, y además le puede hacer daño, así que conviene dejarla ya.', correcta: false, retro: 'En su estudio, la sitagliptina no aumentó los eventos cardiovasculares. Suspenderla por miedo lo deja sin tratamiento.' },
        { texto: 'Es segura para el corazón, pero no se ha demostrado que lo proteja.', correcta: true, retro: 'Seguro y protector son cosas distintas. Si Hernán tiene enfermedad cardiovascular o renal, vale la pena que el médico revise otra opción.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'A una persona con glimepirida 4 mg le agregan linagliptina 5 mg. ¿Qué propones primero?',
      opciones: [
        { texto: 'Preguntar al médico si baja la glimepirida desde el inicio.', correcta: true, retro: 'El riesgo está en la sulfonilurea, y la gliptina lo aumenta. Bajarla al comienzo evita esperar a la primera hipoglucemia.' },
        { texto: 'Empezar la linagliptina con media tableta y subirla después.', correcta: false, retro: 'La linagliptina no se sube poco a poco y su dosis es única. La que debe revisarse es la glimepirida.' },
        { texto: 'Dejar ambas dosis, porque la linagliptina no baja la glucosa de más.', correcta: false, retro: 'Es cierto cuando va sola. Con una sulfonilurea, el riesgo de hipoglucemia aumenta.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Una señora de 80 años con vildagliptina lleva dos meses con picazón intensa, sin ampollas. Ya usó dos cremas. ¿Qué piensas?',
      opciones: [
        { texto: 'Sin ampollas no puede ser penfigoide: sugieres otra crema hidratante.', correcta: false, retro: 'Hasta un 30 % de las personas con penfigoide no tiene ampollas, y esperar a que salgan retrasa el diagnóstico.' },
        { texto: 'Puede ser un penfigoide que empieza: avisas al médico hoy.', correcta: true, retro: 'Edad, picazón persistente y vildagliptina bastan para sospechar. El médico decide si la suspende y pide dermatología.' },
        { texto: 'Es resequedad propia de la edad y no tiene relación con la fórmula.', correcta: false, retro: 'Puede serlo, pero darlo por hecho deja la fórmula sin revisar justo cuando hay un sospechoso conocido.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Ten la sitagliptina completa a la mano', texto: 'La monografía trae dosis, interacciones y qué vigilar. Compara su ajuste renal con la tabla de esta clase.', boton: 'Ver la monografía', ruta: '/vademecum/sitagliptina' },
    { titulo: 'Pon a prueba todo el tratamiento', texto: 'Diez preguntas de nivel avanzado sobre incretinas, iSGLT2, sulfonilureas e insulinas, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-diabetes' },
  ],
  ejemploResuelto: {
    titulo: 'La fórmula de doña Ligia',
    enunciado: 'Doña Ligia tiene 76 años y diabetes tipo 2. Toma glimepirida de 4 mg y enalapril. Hoy le formularon sitagliptina de 100 mg al día porque su HbA1c está en 8,4 %. Su TFG de la semana pasada es de 36 ml/min/1,73 m². Vive con una hija y a veces se salta la cena. ¿Qué revisas antes de entregar?',
    pasos: [
      { titulo: 'Compara la dosis con la TFG', accion: 'Con TFG de 36, la sitagliptina va a 50 mg al día, no a 100 [1].', porque: 'Sale por la orina. Con la filtración reducida, la dosis completa se acumula.' },
      { titulo: 'Busca la pareja que baja el azúcar', accion: 'Encuentras la glimepirida. Propones al médico reducirla al empezar la sitagliptina [12].', porque: 'Se salta la cena y tiene 76 años: es justo a quien una hipoglucemia le puede costar una caída.' },
      { titulo: 'Mira qué toma para la presión', accion: 'Toma enalapril. No impide usar la gliptina, pero le explicas la señal: labios, lengua o cara hinchados, urgencias.', porque: 'Cada uno frena una enzima que degrada la bradicinina [4]. El riesgo es pequeño y la persona debe reconocerlo.' },
      { titulo: 'Pregunta si es la mejor opción', accion: 'Con enfermedad renal, consultas al médico si puede usar un iSGLT2.', porque: 'La sitagliptina baja la glucosa. El iSGLT2 es el que protege el riñón, y se puede iniciar con TFG de 20 o más [21].' },
      { titulo: 'Deja el control escrito', accion: 'Anotas glucosa en ayunas y antes de la cena, HbA1c a los tres meses y nueva TFG.', porque: 'Si la HbA1c no baja a los tres meses, el fármaco no está aportando y hay que replantearlo.' },
    ],
    conclusion: 'El médico aceptó 50 mg de sitagliptina y 2 mg de glimepirida, y citó a doña Ligia para hablar del iSGLT2. La fórmula original tenía el fármaco correcto con la dosis y la compañía equivocadas.',
  },
  practica: {
    titulo: 'Revisa la fórmula de don Fabio', objetivo: [2, 3, 4],
    enunciado: 'Don Fabio tiene 64 años, diabetes tipo 2 e insuficiencia cardíaca. Su TFG es de 41. Toma saxagliptina de 5 mg y metformina de 500 mg cada 12 horas. Hoy trae una fórmula de semaglutida semanal. Nadie le dijo que suspendiera algo. Hace una semana tiene los tobillos más hinchados.',
    preguntas: [
      '¿Qué dos problemas tiene la saxagliptina en esta persona?',
      '¿Qué haces con la fórmula de semaglutida?',
      '¿Qué no puede esperar a la próxima cita?',
    ],
    pistas: [
      'Mira dos cosas de la saxagliptina: su fila en la tabla de dosis y su barra en el gráfico.',
      'La semaglutida es un agonista del GLP-1. Recuerda qué pasa cuando se suma a una gliptina.',
      'Tobillos más hinchados en alguien con insuficiencia cardíaca no es un dato de paso.',
    ],
    solucion: [
      '**Saxagliptina.** Con TFG de 41 la dosis sería de 2,5 mg, no de 5 [1]. Pero el problema mayor es otro: aumenta la hospitalización por insuficiencia cardíaca, sobre todo en quien ya la tiene [14]. No propones ajustarla, sino retirarla.',
      '**Semaglutida.** No se entrega como un agregado. Llamas al médico y propones que reemplace a la saxagliptina, porque juntas no suman [9]. Aprovechas para preguntar por un iSGLT2, que es el preferido con insuficiencia cardíaca [1].',
      '**Lo que no espera.** Los tobillos hinchados pueden ser una descompensación. Le preguntas por falta de aire, peso y cuántas almohadas usa, y pides valoración médica el mismo día.',
      'Si solo cambiaste 5 mg por 2,5 mg, corregiste la dosis de un fármaco que no debía estar ahí.',
    ],
  },
  caso: {
    titulo: 'Ampollas después de siete meses', objetivo: [4],
    contexto: 'Don Efraín tiene 79 años y vive en un hogar de cuidado. Toma metformina y vildagliptina de 50 mg cada 12 horas desde hace siete meses. La enfermera llama: tuvo picazón en todo el cuerpo durante mes y medio, y desde ayer le salieron ampollas tensas en los muslos y el abdomen. No tiene fiebre. Come bien y su glucosa está en 142 mg/dl.',
    pregunta: '¿Qué le propones?',
    opciones: [
      { texto: 'Un antihistamínico y esperar una semana, porque la glucosa está bien y no hay fiebre.', correcta: false, retro: 'La glucosa no dice nada de la piel. Esperar retrasa el diagnóstico, y el retraso empeora el pronóstico [3].' },
      { texto: 'Avisar hoy al médico para suspender la vildagliptina y que dermatología lo valore pronto.', correcta: true, retro: 'Edad, picazón previa, ampollas tensas y vildagliptina apuntan a penfigoide. El diagnóstico necesita biopsia, y la metformina puede seguir mientras se decide el reemplazo [3].' },
      { texto: 'Cambiar la vildagliptina por linagliptina hoy mismo y revisar la piel en un mes.', correcta: false, retro: 'También hay casos con linagliptina [3]. Cambiar una gliptina por otra mantiene al sospechoso en la fórmula.' },
      { texto: 'Suspender la metformina, que es la que más problemas de piel causa, y seguir igual.', correcta: false, retro: 'En un estudio nacional de Finlandia la metformina sola no se asoció con penfigoide; la vildagliptina, sí [3].' },
    ],
  },
  errores: [
    { error: 'Agregar semaglutida o liraglutida sin retirar la gliptina.', correccion: 'Propón que quede solo una. Las dos trabajan por la misma vía y la suma aporta poco [8,9].' },
    { error: 'Entregar sitagliptina de 100 mg sin preguntar por la TFG.', correccion: 'Busca el dato y su fecha. Si no lo hay, se pide creatinina. La linagliptina es la única que no cambia de dosis.' },
    { error: 'Decir que una gliptina «no baja el azúcar» a quien también toma glimepirida.', correccion: 'Sola casi no la baja de más. Con una sulfonilurea, el riesgo aumenta y hay que ajustar esa dosis [12].' },
    { error: 'Pensar que «sin riesgo renal» quiere decir «protege el riñón».', correccion: 'La linagliptina se puede usar con TFG baja, pero no reemplaza a un iSGLT2 [21,22].' },
    { error: 'Cambiar una gliptina por otra después de un dolor articular intenso.', correccion: 'El dolor puede volver con cualquiera del grupo [2]. Se elige otra clase.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué una gliptina sola casi no causa hipoglucemia?', respuesta: 'Porque prolonga la acción del GLP-1, que pide insulina solo cuando la glucosa está alta. Si la glucosa baja, la señal se apaga.' },
    { objetivo: 1, pregunta: '¿Qué hace la enzima DPP-4 con el GLP-1?', respuesta: 'Lo corta y lo inactiva en uno o dos minutos. La gliptina bloquea esa enzima.' },
    { objetivo: 2, pregunta: 'Persona con infarto previo y HbA1c alta con metformina. ¿Gliptina?', respuesta: 'No es la primera elección. Se prefiere un agonista del GLP-1 o un iSGLT2, que sí reducen eventos cardiovasculares.' },
    { objetivo: 3, pregunta: 'TFG de 25: ¿qué dosis de sitagliptina, linagliptina y saxagliptina?', respuesta: 'Sitagliptina 25 mg, linagliptina 5 mg y saxagliptina 2,5 mg, esta última solo si no está en diálisis.' },
    { objetivo: 3, pregunta: '¿Qué examen pides antes de empezar vildagliptina, además de la creatinina?', respuesta: 'Transaminasas. Se repiten cada tres meses el primer año y luego de forma periódica.' },
    { objetivo: 4, pregunta: '¿Qué dos gliptinas llevan advertencia por insuficiencia cardíaca?', respuesta: 'Saxagliptina y alogliptina. La señal más clara es la de saxagliptina, en el estudio SAVOR-TIMI 53.' },
    { objetivo: 4, pregunta: 'Gliptina y dolor abdominal intenso desde anoche. ¿Qué indicas?', respuesta: 'Suspenderla y acudir a urgencias para descartar pancreatitis. Si se confirma, no se vuelve a usar.' },
  ],
  resumen: [
    'Las gliptinas **conservan el GLP-1 propio**. Bajan la HbA1c entre 0,5 y 1 punto, sin cambiar el peso.',
    'Son seguras para el corazón, pero **no lo protegen**. Con enfermedad cardiovascular, renal o insuficiencia cardíaca se busca primero otra clase.',
    'Nunca junto a un **agonista del GLP-1**. Con sulfonilurea o insulina, se revisa la dosis de esa pareja.',
    'La dosis depende de la **TFG**, menos en la linagliptina. La vildagliptina pide transaminasas.',
    'Dolor abdominal intenso, cara hinchada, ampollas o falta de aire: **se actúa ese día**.',
  ],
  referencias: [
    { cita: 'Florentin M, Kostapanos MS, Papazafiropoulou AK. Role of dipeptidyl peptidase 4 inhibitors in the new era of antidiabetic treatment. World J Diabetes. 2022;13(2):85-96.', url: 'https://doi.org/10.4239/wjd.v13.i2.85' },
    { cita: 'Makrilakis K. The role of DPP-4 inhibitors in the treatment algorithm of type 2 diabetes mellitus: when to select, what to expect. Int J Environ Res Public Health. 2019;16(15):2720.', url: 'https://doi.org/10.3390/ijerph16152720' },
    { cita: 'Tasanen K, Varpuluoma O, Nishie W. Dipeptidyl peptidase-4 inhibitor-associated bullous pemphigoid. Front Immunol. 2019;10:1238.', url: 'https://doi.org/10.3389/fimmu.2019.01238' },
    { cita: 'Cassano N, Nettis E, Di Leo E, Ambrogio F, Vena GA, Foti C. Angioedema associated with dipeptidyl peptidase-IV inhibitors. Clin Mol Allergy. 2021;19(1):24.', url: 'https://doi.org/10.1186/s12948-021-00164-7' },
    { cita: 'Pratley R, Nauck M, Bailey T, Montanya E, Cuddihy R, Filetti S, et al. One year of liraglutide treatment offers sustained and more effective glycaemic control and weight reduction compared with sitagliptin, both in combination with metformin, in patients with type 2 diabetes: a randomised, parallel-group, open-label trial. Int J Clin Pract. 2011;65(4):397-407.', url: 'https://doi.org/10.1111/j.1742-1241.2011.02656.x' },
    { cita: 'Davies MJ, Aroda VR, Collins BS, Gabbay RA, Green J, Maruthur NM, et al. Management of hyperglycaemia in type 2 diabetes, 2022. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2022;65(12):1925-66.', url: 'https://doi.org/10.1007/s00125-022-05787-2' },
    { cita: 'Kanie T, Mizuno A, Takaoka Y, Suzuki T, Yoneoka D, Nishikawa Y, et al. Dipeptidyl peptidase-4 inhibitors, glucagon-like peptide 1 receptor agonists and sodium-glucose co-transporter-2 inhibitors for people with cardiovascular disease: a network meta-analysis. Cochrane Database Syst Rev. 2021;10(10):CD013650.', url: 'https://doi.org/10.1002/14651858.CD013650.pub2' },
    { cita: 'Lajthia E, Bucheit JD, Nadpara PA, Dixon DL, Caldas LM, Murchie M, et al. Combination therapy with once-weekly glucagon like peptide-1 receptor agonists and dipeptidyl peptidase-4 inhibitors in type 2 diabetes: a case series. Pharm Pract (Granada). 2019;17(4):1588.', url: 'https://doi.org/10.18549/PharmPract.2019.4.1588' },
    { cita: 'Mottl AK, Alicic R, Argyropoulos C, Brosius FC, Mauer M, Molitch M, et al. KDOQI US commentary on the KDIGO 2020 clinical practice guideline for diabetes management in CKD. Am J Kidney Dis. 2022;79(4):457-79.', url: 'https://doi.org/10.1053/j.ajkd.2021.09.010' },
    { cita: 'Agencia Europea de Medicamentos. Januvia (sitagliptina): información del producto [Internet]. Ámsterdam: EMA [citado 22 dic 2026].', url: 'https://www.ema.europa.eu/en/documents/product-information/januvia-epar-product-information_en.pdf' },
    { cita: 'Agencia Europea de Medicamentos. Onglyza (saxagliptina): información del producto [Internet]. Ámsterdam: EMA [citado 22 dic 2026].', url: 'https://www.ema.europa.eu/en/documents/product-information/onglyza-epar-product-information_en.pdf' },
    { cita: 'Salvo F, Moore N, Arnaud M, Robinson P, Raschi E, De Ponti F, et al. Addition of dipeptidyl peptidase-4 inhibitors to sulphonylureas and risk of hypoglycaemia: systematic review and meta-analysis. BMJ. 2016;353:i2231.', url: 'https://doi.org/10.1136/bmj.i2231' },
    { cita: 'Scirica BM, Bhatt DL, Braunwald E, Steg PG, Davidson J, Hirshberg B, et al. Saxagliptin and cardiovascular outcomes in patients with type 2 diabetes mellitus. N Engl J Med. 2013;369(14):1317-26.', url: 'https://doi.org/10.1056/NEJMoa1307684' },
    { cita: 'Scirica BM, Braunwald E, Raz I, Cavender MA, Morrow DA, Jarolim P, et al. Heart failure, saxagliptin, and diabetes mellitus: observations from the SAVOR-TIMI 53 randomized trial. Circulation. 2014;130(18):1579-88.', url: 'https://doi.org/10.1161/CIRCULATIONAHA.114.010389' },
    { cita: 'Zannad F, Cannon CP, Cushman WC, Bakris GL, Menon V, Perez AT, et al. Heart failure and mortality outcomes in patients with type 2 diabetes taking alogliptin versus placebo in EXAMINE: a multicentre, randomised, double-blind trial. Lancet. 2015;385(9982):2067-76.', url: 'https://doi.org/10.1016/S0140-6736(14)62225-X' },
    { cita: 'Green JB, Bethel MA, Armstrong PW, Buse JB, Engel SS, Garg J, et al. Effect of sitagliptin on cardiovascular outcomes in type 2 diabetes. N Engl J Med. 2015;373(3):232-42.', url: 'https://doi.org/10.1056/NEJMoa1501352' },
    { cita: 'Tuersun A, Hou G, Cheng G. Pancreatitis and pancreatic cancer risk among patients with type 2 diabetes receiving dipeptidyl peptidase 4 inhibitors: an updated meta-analysis of randomized controlled trials. Clin Ther. 2024;46(8):650-6.', url: 'https://doi.org/10.1016/j.clinthera.2024.06.015' },
    { cita: 'Silverii GA, Dicembrini I, Nreu B, Montereggi C, Mannucci E, Monami M. Bullous pemphigoid and dipeptidyl peptidase-4 inhibitors: a meta-analysis of randomized controlled trials. Endocrine. 2020;69(3):504-7.', url: 'https://doi.org/10.1007/s12020-020-02272-x' },
    { cita: 'Umpierrez GE, Cardona S, Chachkhiani D, Fayfman M, Saiyed S, Wang H, et al. A randomized controlled study comparing a DPP4 inhibitor (linagliptin) and basal insulin (glargine) in patients with type 2 diabetes in long-term care and skilled nursing facilities: Linagliptin-LTC trial. J Am Med Dir Assoc. 2018;19(5):399-404.e3.', url: 'https://doi.org/10.1016/j.jamda.2017.11.002' },
    { cita: 'Rosenstock J, Kahn SE, Johansen OE, Zinman B, Espeland MA, Woerle HJ, et al. Effect of linagliptin vs glimepiride on major adverse cardiovascular outcomes in patients with type 2 diabetes: the CAROLINA randomized clinical trial. JAMA. 2019;322(12):1155-66.', url: 'https://doi.org/10.1001/jama.2019.13772' },
    { cita: 'de Boer IH, Khunti K, Sadusky T, Tuttle KR, Neumiller JJ, Rhee CM, et al. Diabetes management in chronic kidney disease: a consensus report by the American Diabetes Association (ADA) and Kidney Disease: Improving Global Outcomes (KDIGO). Diabetes Care. 2022;45(12):3075-90.', url: 'https://doi.org/10.2337/dci22-0027' },
    { cita: 'Natale P, Green SC, Tunnicliffe DJ, Pellegrino G, Toyama T, Strippoli GF. Dipeptidyl peptidase 4 (DPP-4) inhibitors for people with chronic kidney disease and diabetes. Cochrane Database Syst Rev. 2025;11(11):CD015906.', url: 'https://doi.org/10.1002/14651858.CD015906.pub2' },
  ],
  keywords: [
    'inhibidores DPP-4', 'sitagliptina dosis renal', 'linagliptina función renal', 'saxagliptina insuficiencia cardiaca',
    'gliptinas efectos adversos', 'penfigoide ampolloso vildagliptina', 'iDPP-4 vs GLP-1', 'diabetes adulto mayor',
  ],
};
