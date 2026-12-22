/**
 * Fuentes abiertas y leídas en PubMed y PubMed Central el 22-dic-2026.
 * Texto completo abierto, leído en las partes que usa la clase: Sola 2015,
 * consenso ADA/EASD 2022 (Davies), van Dalem 2016, criterios de Beers 2023,
 * Prince 2026, Tang 2018, Rangraze 2026 y Christiaens 2025.
 * Solo resumen: Hirst, GRADE, CAROLINA, Chan, Klein-Schwartz, Parekh, Lincoff,
 * Kernan (IRIS), Viscoli (IRIS, fracturas), Musso, Jaakkola e Itkonen.
 *
 * No se pudieron abrir y por eso no se citan: ADA Standards (sección 13 de 2026
 * y sección 6 de 2024), guía KDIGO completa y fichas técnicas de la EMA, la
 * AEMPS y la FDA.
 * La clase no afirma nada que dependa de una ficha técnica.
 *
 * Cálculos: 3,9 mmol/L × 18 = 70 mg/dL; 3,0 mmol/L × 18 = 54 mg/dL.
 * Tres sobres de azúcar de 5 g = 15 g. IRIS, fracturas: 13,6 − 8,8 = 4,8
 * puntos (el artículo informa 4,9 con los datos sin redondear).
 * GRADE: por 100 personas-año, HbA1c de 7 % o más.
 * Los casos y los mensajes son ficticios, construidos para estudiar.
 */
export default {
  titulo: 'Sulfonilureas y pioglitazona: eficacia, hipoglucemia, peso y desintensificación',
  estiloCitas: 'vancouver',
  duracion: 25,
  gancho: {
    titulo: '«Me volvió a dar la tembladera»',
    texto: 'Entra un mensaje al WhatsApp de la farmacia: «Me volvió a dar la tembladera a media mañana. Comí pan y al rato se me pasó». Lo escribe Álvaro, de 67 años. Toma glimepirida hace once años. El lunes empezó claritromicina por una infección respiratoria y desde entonces casi no desayuna. «¿Será la gripa?», pregunta. Puede ser algo que tú puedes frenar hoy. Al final de esta clase sabrás qué responderle, qué buscar en su fórmula y qué proponerle a su médico.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/grupo-de-apoyo-en-el-celular.webp', ancho: 998, alto: 998,
      alt: 'Un hombre mayor sonríe mientras lee su celular en un balcón; a su lado hay un pastillero semanal y un tensiómetro.',
      pie: 'Muchas hipoglucemias se cuentan por mensaje y después de que pasaron. Pregunta siempre tres datos: la hora, la última comida y si hay un medicamento nuevo.',
    },
    {
      tipo: 'lamina', despuesDe: 1, src: '/img/clases/sulfonilureas-pioglitazona.svg', ancho: 600, alto: 640,
      alt: 'La sulfonilurea cierra el canal de potasio de la célula beta, entra calcio y sale insulina a la sangre aunque la glucosa ya esté baja.',
      pie: 'Una célula beta con sulfonilurea. El canal de potasio queda cerrado, entra calcio y los gránulos liberan insulina, sin importar cuánta glucosa hay en la sangre [1].',
    },
  ],
  activacion: [
    {
      pregunta: '¿Por qué el pan le quitó la tembladera a Álvaro, pero no es la mejor primera opción?',
      respuesta: 'Porque tiene carbohidratos, pero hay que digerirlos. Para subir la glucosa rápido sirven los azúcares simples: jugo, azúcar disuelta en agua o miel. El pan va después, para sostenerla.',
    },
    {
      pregunta: 'Su última HbA1c fue de 6,3 %. ¿Es una buena noticia?',
      respuesta: 'Depende de con qué la logró. Con un fármaco que puede bajar demasiado la glucosa, un valor tan bajo obliga a preguntar por hipoglucemias. En esta clase aprenderás a leerlo así.',
    },
  ],
  objetivos: [
    'Explicar cómo bajan la glucosa las sulfonilureas y la pioglitazona, y qué riesgo nace de cada mecanismo.',
    'Comparar glibenclamida, glimepirida y gliclazida según metabolitos, riñón e hipoglucemia.',
    'Reconocer y tratar una hipoglucemia por sulfonilurea, y saber cuándo necesita urgencias.',
    'Identificar a quién no le conviene la pioglitazona y qué interacciones aumentan su efecto.',
    'Proponer cuándo y cómo reducir o suspender una sulfonilurea en una persona mayor.',
  ],
  conceptos: [
    { icono: 'Lock', termino: 'Canal K-ATP', definicion: 'Compuerta de potasio en la célula beta. Cuando se cierra, la célula se activa y libera insulina [1].' },
    { icono: 'Target', termino: 'PPAR-gamma', definicion: 'Receptor que activa la pioglitazona. Abunda en las células grasas y aumenta la respuesta del cuerpo a la insulina [2,3].' },
    { icono: 'Droplet', termino: 'Hipoglucemia', definicion: 'Glucosa menor de 70 mg/dL. Por debajo de 54 mg/dL ya puede afectar el cerebro. Es grave si la persona necesita ayuda de otra [4].' },
    { icono: 'LineChart', termino: 'Durabilidad', definicion: 'Tiempo que un tratamiento mantiene la HbA1c en la meta antes de que haga falta agregar algo más.' },
  ],
  mapa: {
    centro: 'Sulfonilureas y pioglitazona',
    ramas: [
      { titulo: 'Sulfonilureas', icono: 'Pill', nodos: ['Liberan insulina', 'Bajan rápido la HbA1c', 'Hipoglucemia y peso'] },
      { titulo: 'Elegir entre ellas', icono: 'Scale', nodos: ['Metabolitos', 'Función renal', 'Edad'] },
      { titulo: 'Hipoglucemia', icono: 'AlertTriangle', nodos: ['Reconocer', 'Regla 15-15', 'Puede repetirse'] },
      { titulo: 'Pioglitazona', icono: 'Activity', nodos: ['Sensibilidad a la insulina', 'Líquidos y corazón', 'Fracturas'] },
      { titulo: 'Desintensificar', icono: 'ClipboardCheck', nodos: ['A quién', 'De a uno', 'Con fecha de control'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una empuja al páncreas, la otra ayuda a la insulina',
      parrafos: [
        'La **sulfonilurea** se une al canal K-ATP de la célula beta y lo cierra. La célula se activa, entra calcio y sale insulina. Lo decisivo es que ese paso **no consulta la glucosa**: ocurre igual con 220 que con 65 mg/dL [1]. De ahí nace su riesgo principal. Y como necesita células beta que todavía funcionen, pierde sentido cuando ya casi no quedan [1].',
        'La **pioglitazona** va por otro camino. Activa el receptor PPAR-gamma y mejora la respuesta del cuerpo a la insulina que ya existe [2,3]. No obliga al páncreas a liberar más. Sus problemas son otros: retención de líquidos, aumento de peso y fracturas [2].',
      ],
    },
    {
      titulo: 'Bajan bien la HbA1c, pero no por el mismo tiempo',
      parrafos: [
        'En una revisión de ensayos, la sulfonilurea sola redujo la HbA1c **1,5 puntos** más que el placebo. Las dosis altas no bajaron más que las bajas [5]. Es un dato para el mostrador: si una dosis media no alcanza, duplicarla suele aportar poco.',
        'Su punto débil es la **durabilidad** [2]. En el estudio GRADE, de cinco años, todas las personas tomaban metformina y recibieron un segundo fármaco. La HbA1c volvió a 7 % o más con más frecuencia con glimepirida que con insulina glargina o liraglutida, y con menos frecuencia que con sitagliptina [6]. La pioglitazona se destaca en lo contrario: su efecto dura, quizá porque preserva la célula beta [2].',
        'Las dos hacen ganar peso. Con las sulfonilureas son unos **2 kg** [1]. Con pioglitazona, en un ensayo de casi cinco años, más de la mitad subió más de 4,5 kg; con placebo fue un tercio [7]. A favor de las sulfonilureas está su bajo costo [2], y eso decide muchos tratamientos.',
      ],
    },
    {
      titulo: 'Glibenclamida, glimepirida y gliclazida no son iguales',
      parrafos: [
        'La **glibenclamida** es la más problemática. Sus metabolitos también bajan la glucosa y duran unas diez horas [1]. En una cohorte británica de 120.803 personas, su riesgo de hipoglucemia fue **7,5 veces** el de la metformina [8]. La **glimepirida** también tiene metabolitos activos, aunque menos potentes que el fármaco original, y en esa cohorte el riesgo fue cercano al doble [8].',
        'La **gliclazida** tiene metabolitos inactivos [1]. En los ensayos causó cerca de la mitad de hipoglucemias que otras sulfonilureas, con una HbA1c similar [9]. La cohorte británica no confirmó esa ventaja [8]. Quédate con las dos ideas: es la opción más razonable del grupo, pero **no es una sulfonilurea sin riesgo**.',
        'El riñón pesa más que el nombre. Con una TFG menor de 30, el riesgo del grupo se acercó a cinco veces el de la metformina, y casi todos esos casos ocurrieron con fármacos de metabolitos inactivos, que eran los más recetados [8]. La dosis también cuenta: con dosis bajas el riesgo fue el doble y con dosis altas, el triple [8].',
        '¿Y el corazón? El ensayo CAROLINA comparó glimepirida con linagliptina durante seis años. Los eventos cardiovasculares fueron casi idénticos: 12,0 % y 11,8 %. La hipoglucemia no: **37,7 % frente a 10,6 %** [10]. Aun así, los criterios de Beers 2023 aconsejan evitar todas las sulfonilureas como primera o segunda opción desde los 65 años. Si no hay alternativa accesible, piden no escoger las de acción larga, como glibenclamida y glimepirida [11].',
      ],
    },
    {
      titulo: 'Hipoglucemia: tratarla rápido y no confiarse',
      parrafos: [
        'Las primeras señales son **temblor, sudor frío, hambre y palpitaciones**. Si sigue bajando aparecen confusión, somnolencia, habla enredada y debilidad [4]. En las personas mayores las primeras pueden faltar, y todo empieza con la confusión [1].',
        'Busca el detonante. Los más comunes son saltarse una comida, hacer más ejercicio, tomar alcohol, estar desnutrido o perder función renal [1]. Revisa también los **antibióticos nuevos**. En personas de 66 años o más con glipizida o glibenclamida, la claritromicina multiplicó casi por cuatro la probabilidad de ir a urgencias u hospitalizarse por hipoglucemia en 14 días, frente a antibióticos sin interacción. También hubo señal con levofloxacina, trimetoprim-sulfametoxazol, metronidazol y ciprofloxacina [12].',
        'Si la persona está despierta y puede tragar, usa la **regla 15-15**: 15 g de azúcar simple y medir otra vez a los 15 minutos [4]. Sirven tres sobres de azúcar de 5 g disueltos en agua. La regla viene de la opinión de expertos y tiene poca evidencia en diabetes tipo 2 [4]. Úsala como guía, no como un ritual exacto.',
        'Lo que distingue a la sulfonilurea viene después. Su efecto puede durar más de 24 horas [1], así que la hipoglucemia puede aparecer tarde y **repetirse** cuando el azúcar ya se gastó. En el hospital se trata con dextrosa intravenosa y después con octreotida, que frena la insulina [13]. Por eso un episodio grave no termina cuando la persona despierta: va a urgencias.',
      ],
    },
    {
      titulo: 'Pioglitazona: a quién ayuda y a quién no',
      parrafos: [
        'Tiene beneficios propios. En personas **sin diabetes**, con resistencia a la insulina y un ictus reciente, el 9,0 % tuvo otro ictus o un infarto; con placebo, el 11,8 % [7]. En la esteatohepatitis, un metanálisis pequeño encontró que se resolvió con más frecuencia y que mejoró la fibrosis avanzada [14]. El consenso ADA/EASD la considera cuando hay riesgo alto de fibrosis, aunque no está aprobada para eso [2].',
        'El límite principal es el **corazón**. En los ensayos, la insuficiencia cardíaca grave pasó de 1,8 % a 2,3 % [15]. Beers pide evitarla si hay síntomas y usarla con precaución si la insuficiencia cardíaca es asintomática [11]. Edema nuevo, falta de aire o un aumento rápido de peso obligan a consultar pronto.',
        'También debilita el **hueso**. A cinco años tuvo alguna fractura el 13,6 % con pioglitazona y el 8,8 % con placebo. Cerca de ocho de cada diez fueron por una caída, y ocurrió en hombres y en mujeres [16]. Sobre el **cáncer de vejiga**, los estudios no coinciden. Un metanálisis encontró un aumento pequeño, de 13 %, mayor con más dosis y más tiempo [3]. Antes de iniciarla, pregunta por ese antecedente y por sangre en la orina.',
        'Dos interacciones elevan su concentración: el **gemfibrozilo** la triplica [17] y el **clopidogrel** la duplica [18]. Ambos datos vienen de voluntarios sanos con dosis únicas de 15 mg, así que indican precaución, no una prohibición.',
      ],
    },
    {
      titulo: 'Bajar o suspender también es tratar',
      parrafos: [
        'Una sulfonilurea que fue útil a los 60 años puede sobrar a los 78. Un marco publicado en 2026 propone revisar el tratamiento cuando hay **HbA1c menor de 7 %** con insulina o sulfonilurea, hipoglucemias, caídas, fragilidad, deterioro cognitivo, pérdida de peso o una TFG menor de 45 [19]. Es una propuesta de expertos sin validar en ensayos, pero resume bien a quién mirar primero. El consenso ADA/EASD coincide en desintensificar cuando la HbA1c está muy por debajo de la meta con estos fármacos [2].',
        '¿Cómo se hace? **Un medicamento a la vez**, para saber qué causó cada cambio. Con una dosis baja, o si hay peligro inmediato, se puede suspender de una vez. En los demás casos se reduce. El control va entre 2 y 4 semanas si la persona es frágil, y entre 4 y 8 si está fuerte [19]. Se preguntan síntomas, no solo números: sed, orina frecuente, caídas, peso. Si se inicia insulina, la sulfonilurea se suspende [2].',
        'Retirar no es desentenderse. En una cohorte francesa, a los tres meses hubo un 33 % más de muertes u hospitalizaciones tras reducir estos fármacos [20]. Los autores creen que influye que a los más enfermos se les reduce más, pero no lo pueden descartar. La lección es práctica: si todavía hace falta tratamiento, se cambia por uno de bajo riesgo de hipoglucemia y **se deja la fecha del control**.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Tres sulfonilureas, tres perfiles',
      alt: 'La glibenclamida es la de mayor riesgo de hipoglucemia; la gliclazida es la más razonable de las tres, pero las tres exigen vigilancia.',
      columnas: ['Qué comparar', 'Glibenclamida', 'Glimepirida', 'Gliclazida'],
      filas: [
        ['Metabolitos', 'Activos, unas 10 horas [1]', 'Activos, de 3 a 6 horas [1]', 'Inactivos [1]'],
        ['Hipoglucemia frente a metformina, cohorte', '7,5 veces [8]', 'Cerca de 2 veces [8]', 'Mayor; similar a otras del grupo [8]. En ensayos, la mitad que otras [9]'],
        ['Beers 2023, desde los 65 años', 'Evitar; acción larga [11]', 'Evitar; acción larga [11]', 'Evitar como primera o segunda opción [11]'],
      ],
      nota: 'La cohorte es observacional: muestra asociación y no prueba que el fármaco sea la única causa de la diferencia.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'El riesgo sube cuando el riñón filtra menos',
      alt: 'Frente a la metformina, el riesgo de hipoglucemia con sulfonilureas es el doble con TFG de 60 o más y casi cinco veces mayor con TFG menor de 30.',
      eje: 'Veces de riesgo de hipoglucemia frente a la metformina sola.',
      barras: [
        { etiqueta: 'TFG de 60 o más', valor: 2.04, rotulo: '2,0', tono: 'normal', min: 1.73, max: 2.41 },
        { etiqueta: 'TFG de 30 a 59', valor: 2.69, rotulo: '2,7', tono: 'alerta', min: 2.25, max: 3.2 },
        { etiqueta: 'TFG menor de 30', valor: 4.96, rotulo: '5,0', tono: 'alto', min: 3.76, max: 6.55 },
      ],
      referencia: { valor: 1, texto: 'Metformina sola' },
      nota: 'Personas que tomaban solo sulfonilurea. El punto es el valor calculado y la línea, su intervalo de confianza del 95 %.',
      fuente: 'cohorte británica, van Dalem y colaboradores [8].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'Hipoglucemia con sulfonilurea, minuto a minuto',
      alt: 'Primero 15 gramos de azúcar simple, a los 15 minutos se mide de nuevo, luego se come algo y durante las 24 horas siguientes se sigue midiendo.',
      hitos: [
        { cuando: 'Ahora', titulo: '15 g de azúcar simple', texto: 'Solo si está despierta y puede tragar. Si no, nada por la boca y a urgencias.', tono: 'alto' },
        { cuando: 'A los 15 minutos', titulo: 'Medir otra vez', texto: 'Si sigue por debajo de 70 mg/dL, repetir los 15 g.', tono: 'alerta' },
        { cuando: 'Al superar 70', titulo: 'Comer algo', texto: 'Una comida o merienda con pan, arroz, arepa o galletas.', tono: 'normal' },
        { cuando: 'Siguientes 24 horas', titulo: 'No confiarse', texto: 'Compañía y más mediciones. Avisar al médico antes de la próxima dosis.', tono: 'alerta' },
      ],
      fuente: 'regla 15-15 [4]; duración del efecto [1]. Las mediciones de seguimiento son una regla práctica.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Urgencias, aunque ya se sienta bien',
      texto: 'Quien toma una sulfonilurea y estuvo confundido, convulsionó, perdió el conocimiento o necesitó ayuda para recuperarse va a urgencias hoy. La glucosa puede volver a caer en las horas siguientes [13].',
    },
    {
      tipo: 'esquema', despuesDe: 5,
      titulo: 'Pioglitazona: efectos en varios órganos',
      alt: 'La pioglitazona mejora la respuesta a la insulina y puede ayudar al hígado graso inflamado, pero retiene líquido y sobrecarga el corazón.',
      nodos: [
        { dibujo: 'grasa', titulo: 'Tejido graso', efecto: 'Más sensible a la insulina', texto: 'La glucosa baja por varios años, con aumento de peso.', tono: 'bien' },
        { dibujo: 'higado', titulo: 'Hígado', efecto: 'Menos esteatohepatitis', texto: 'Posible beneficio, también en la fibrosis. No está aprobada para ese uso.', tono: 'bien' },
        { dibujo: 'corazon', titulo: 'Corazón', efecto: 'Más líquido que mover', texto: 'Edema y riesgo de insuficiencia cardíaca. Se evita si hay síntomas.', tono: 'alto' },
      ],
      resultado: 'Antes de dispensarla por primera vez, pregunta por falta de aire, tobillos hinchados y fracturas.',
      fuente: 'elaborado con el consenso ADA/EASD [2] y Beers 2023 [11].',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: '¿Esta sulfonilurea sigue haciendo falta?',
      alt: 'Si hubo hipoglucemia grave, se actúa hoy; si la HbA1c es menor de 7 % o hay fragilidad, se propone reducir; si no, se continúa y se revisa.',
      preguntas: [
        {
          pregunta: '¿Tuvo hipoglucemia grave, o varias leves en pocas semanas?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Llama hoy al médico: la siguiente dosis no se da por rutina.', tono: 'alto' },
            { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿HbA1c menor de 7 %, fragilidad, caídas, pérdida de peso o TFG menor de 45?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Propón reducir o retirar, un fármaco a la vez, con control en 2 a 8 semanas.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Continúa. Refuerza las señales de hipoglucemia y repite la revisión en cada control.', tono: 'bien' },
          ],
        },
      ],
      fuente: 'adaptado del marco de Rangraze y colaboradores [19]. La decisión es del médico tratante.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una mujer de 54 años toma metformina y glimepirida en dosis media. Su HbA1c es de 8,2 % y pregunta por qué no le duplican la glimepirida. ¿Qué le explicas?',
      opciones: [
        { texto: 'Que hable con su médico: más dosis suele sumar riesgo, no mucho efecto.', correcta: true, retro: 'En los ensayos, las dosis altas no bajaron más la HbA1c que las bajas [5]. Lo útil suele ser agregar un fármaco con otro mecanismo.' },
        { texto: 'Que tiene razón: el efecto de una sulfonilurea crece igual que su dosis.', correcta: false, retro: 'Parece lógico, pero los ensayos no lo muestran [5]. La célula beta tiene un límite y el riesgo de hipoglucemia continúa.' },
        { texto: 'Que debe suspenderla ya, porque la sulfonilurea dejó de hacerle efecto.', correcta: false, retro: 'No sabes cuánto subiría sin ella. Con 8,2 % falta efecto, no sobra, y el cambio lo ordena el médico.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un hombre de 58 años que toma glibenclamida estuvo confundido, con 47 mg/dL. Su esposa le dio jugo. A los 15 minutos tiene 96 mg/dL y está lúcido. Ella pregunta si ya pasó. ¿Qué respondes?',
      opciones: [
        { texto: 'Que sí: con 96 mg/dL el episodio terminó y puede seguir su día normal.', correcta: false, retro: 'El jugo se gasta en poco tiempo y la glibenclamida sigue actuando durante horas.' },
        { texto: 'Que coma algo, tome la dosis de la noche y pida cita esta semana.', correcta: false, retro: 'Comer está bien. Pero otra dosis hoy alarga el riesgo, y una cita en varios días llega tarde.' },
        { texto: 'Que coma algo y lo lleve hoy a urgencias, porque puede repetirse.', correcta: true, retro: 'Estuvo confundido y necesitó ayuda: fue grave. Con una sulfonilurea la glucosa puede volver a caer y necesita observación [13].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Consulta la gliclazida completa', texto: 'Dosis, liberación modificada, contraindicaciones y qué explicar al entregarla, en una sola página.', boton: 'Ver la monografía', ruta: '/vademecum/gliclazida' },
    { titulo: 'Atiende una hipoglucemia', texto: 'Un caso con glimepirida, función renal baja y una decisión que no puede esperar. Resuélvelo paso a paso.', boton: 'Resolver el caso', ruta: '/casos-clinicos/hipoglucemia' },
  ],
  ejemploResuelto: {
    titulo: 'La respuesta a Álvaro',
    enunciado: 'Álvaro tiene 67 años. Toma glimepirida 4 mg con el desayuno y metformina 1.000 mg cada 12 horas. Su HbA1c es de 6,3 %. Desde el lunes toma claritromicina y casi no desayuna. Ha tenido dos episodios de temblor y sudor a media mañana. Tiene glucómetro. ¿Cómo respondes su mensaje?',
    pasos: [
      { titulo: 'Asegura el presente', accion: 'Le preguntas cómo está ahora y le pides medirse. Tiene 74 mg/dL y está lúcido. Le indicas comer en ese momento.', porque: 'Primero la persona, después la causa. Con 74 y la sulfonilurea activa, el valor puede seguir bajando.' },
      { titulo: 'Busca los detonantes', accion: 'Encuentras dos: toma la glimepirida y casi no desayuna, y empezó claritromicina.', porque: 'El ayuno no frena la insulina que libera la sulfonilurea [1]. La señal con claritromicina se estudió con glipizida y glibenclamida [12]; con glimepirida es prudente suponer un riesgo parecido.' },
      { titulo: 'Llama al médico hoy', accion: 'Le cuentas los dos episodios, el antibiótico y la HbA1c. Le propones suspender por ahora la glimepirida y revisar si el antibiótico es necesario o se puede cambiar.', porque: 'Son dos episodios en pocos días. Esperar a que termine el antibiótico deja varios días de riesgo.' },
      { titulo: 'Deja un plan escrito', accion: 'Le envías la regla 15-15, los signos de urgencias y tres horas para medirse: antes del desayuno, a media mañana y antes de dormir. Lo vuelves a llamar mañana.', porque: 'Un mensaje escrito lo puede leer quien esté con él si se confunde.' },
      { titulo: 'Abre la conversación de fondo', accion: 'Anotas para el próximo control: ¿todavía necesita la glimepirida?', porque: 'Una HbA1c de 6,3 % con sulfonilurea y dos episodios es motivo para desintensificar [2,19], también sin antibiótico.' },
    ],
    conclusion: 'No era la gripa. Era una sulfonilurea sin desayuno y con un antibiótico nuevo. La respuesta resolvió el día y dejó planteado si ese medicamento todavía hace falta.',
  },
  practica: {
    titulo: 'Una fórmula nueva de pioglitazona', objetivo: [4],
    enunciado: 'Nubia tiene 66 años y toma metformina en dosis plena. Trae una fórmula nueva: pioglitazona 30 mg al día. Hace un año tuvo un ataque isquémico transitorio y desde entonces toma clopidogrel. Hace dos años se fracturó la muñeca en una caída. Te cuenta que en las tardes se le hinchan los tobillos y que se ahoga al subir un piso.',
    preguntas: [
      '¿Qué dato te hace detener la entrega y llamar antes?',
      '¿Qué otros dos datos de su historia cambian el balance?',
      '¿Qué le escribes al médico en tres frases?',
    ],
    pistas: [
      'Dos síntomas juntos pueden ser una insuficiencia cardíaca que nadie ha diagnosticado.',
      'Revisa qué hace el clopidogrel con la concentración de pioglitazona.',
      'El beneficio en ictus se demostró en personas con una condición distinta a la de ella. ¿Cuál?',
    ],
    solucion: [
      '**Lo que detiene la entrega.** Tobillos hinchados y ahogo al subir un piso. Si es insuficiencia cardíaca con síntomas, la pioglitazona se evita [11]. Necesita valoración médica pronto, tome o no el fármaco nuevo.',
      '**Lo que cambia el balance.** La fractura previa por caída, porque la pioglitazona aumenta las fracturas [16]. Y el clopidogrel, que puede duplicar la exposición al fármaco [18].',
      '**Lo que está a favor.** Tuvo un ataque isquémico transitorio y ese antecedente fue el que se estudió, pero en personas sin diabetes [7]. No es un argumento falso; es uno que no alcanza mientras el corazón esté sin aclarar.',
      '**El mensaje.** «Nubia, 66 años, tiene edema de tobillos y disnea al subir un piso, sin estudio previo. Además tuvo una fractura por caída y toma clopidogrel, que aumenta la concentración de pioglitazona. Sugiero descartar insuficiencia cardíaca antes de iniciarla y considerar otra opción».',
    ],
  },
  caso: {
    titulo: 'El mejor azúcar de su vida', objetivo: [2, 5],
    contexto: 'Ramiro tiene 76 años. Hace dos meses lo operaron de la vesícula y desde entonces come la mitad y perdió 6 kg. Toma gliclazida de liberación modificada, 90 mg al día, y metformina 850 mg cada 12 horas. Su TFG es de 71 y no ha tenido episodios reconocidos. Su hijo reclama los medicamentos y te muestra la HbA1c: 6,1 %. «Mi papá nunca había estado tan bien del azúcar», dice.',
    pregunta: '¿Qué propones?',
    opciones: [
      { texto: 'Mantener todo igual, porque la HbA1c es excelente y la función renal es buena.', correcta: false, retro: 'El riñón no es el único riesgo. Come la mitad con la misma dosis, y a su edad una hipoglucemia puede pasar sin señales claras.' },
      { texto: 'Cambiar la gliclazida por glimepirida, que también se toma una vez al día.', correcta: false, retro: 'Conserva el problema y empeora el perfil: metabolitos activos y acción larga [1,11].' },
      { texto: 'Suspender hoy los dos medicamentos hasta que recupere el peso perdido.', correcta: false, retro: 'Si retiras los dos a la vez, no sabrás qué cambió la glucosa. Además, la decisión se toma con el médico y con fecha de control.' },
      { texto: 'Pedir al médico reducir o retirar la gliclazida y controlar en 2 a 4 semanas.', correcta: true, retro: 'Pérdida de peso, poca comida y HbA1c menor de 7 % con una sulfonilurea: es candidato claro [19]. Mientras tanto, mide la glucosa en ayunas y antes de la cena.' },
    ],
  },
  errores: [
    { error: 'Decir que la gliclazida no causa hipoglucemia.', correccion: 'Causa menos en los ensayos, no cero. Da las mismas instrucciones que con cualquier otra sulfonilurea.' },
    { error: 'Tratar el temblor con pan o chocolate.', correccion: 'Primero azúcar simple, que se absorbe rápido. El pan viene después.' },
    { error: 'Felicitar por una HbA1c de 6,2 % sin mirar con qué se logró.', correccion: 'Si hay sulfonilurea, pregunta por temblor, sudor, confusión, caídas y comidas saltadas.' },
    { error: 'Entregar un antibiótico sin preguntar por sulfonilureas.', correccion: 'Con claritromicina, levofloxacina, metronidazol o trimetoprim-sulfametoxazol, avisa al médico y pide medir más la glucosa.' },
    { error: 'Atribuir el edema con pioglitazona al calor.', correccion: 'Pregunta por falta de aire y peso. Puede ser retención de líquidos o insuficiencia cardíaca.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué una sulfonilurea puede causar hipoglucemia en ayunas?', respuesta: 'Porque cierra el canal K-ATP y libera insulina sin depender de cuánta glucosa haya.' },
    { objetivo: 1, pregunta: '¿Cuál de las dos mantiene su efecto por más tiempo?', respuesta: 'La pioglitazona. A las sulfonilureas les falta durabilidad.' },
    { objetivo: 2, pregunta: '¿Por qué la glibenclamida es la menos conveniente de las tres?', respuesta: 'Tiene metabolitos activos y acción larga, y en la cohorte británica su riesgo de hipoglucemia fue 7,5 veces el de la metformina.' },
    { objetivo: 3, pregunta: '¿Qué haces a los 15 minutos si la glucosa está en 63 mg/dL?', respuesta: 'Repetir los 15 g de azúcar simple y medir de nuevo en 15 minutos.' },
    { objetivo: 4, pregunta: '¿Qué tres antecedentes preguntas antes de una pioglitazona nueva?', respuesta: 'Insuficiencia cardíaca o sus síntomas, fracturas o caídas, y cáncer de vejiga o sangre en la orina.' },
    { objetivo: 5, pregunta: '¿Cuándo controlas a una persona frágil a la que le redujeron la sulfonilurea?', respuesta: 'Entre 2 y 4 semanas, y preguntas por síntomas además de la glucosa.' },
  ],
  resumen: [
    'La sulfonilurea libera insulina **sin mirar la glucosa**. La pioglitazona mejora la respuesta a la insulina, pero **retiene líquidos**.',
    'Entre las tres, la **glibenclamida** es la de mayor riesgo. La gliclazida es más razonable, y también puede causar hipoglucemia.',
    'Trata con **15 g de azúcar simple** y mide a los 15 minutos. Si hubo confusión o necesitó ayuda, va a urgencias.',
    'No inicies pioglitazona con síntomas de **insuficiencia cardíaca**. Pregunta también por fracturas, clopidogrel y gemfibrozilo.',
    'HbA1c menor de 7 % con sulfonilurea en una persona mayor: **pregunta si todavía hace falta**. Se retira de a uno y con fecha de control.',
  ],
  referencias: [
    { cita: 'Sola D, Rossi L, Schianca GPC, Maffioli P, Bigliocca M, Mella R, et al. Sulfonylureas and their use in clinical practice. Arch Med Sci. 2015;11(4):840-8.', url: 'https://doi.org/10.5114/aoms.2015.53304' },
    { cita: 'Davies MJ, Aroda VR, Collins BS, Gabbay RA, Green J, Maruthur NM, et al. Management of hyperglycaemia in type 2 diabetes, 2022. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2022;65(12):1925-66.', url: 'https://doi.org/10.1007/s00125-022-05787-2' },
    { cita: 'Tang H, Shi W, Fu S, Wang T, Zhai S, Song Y, et al. Pioglitazone and bladder cancer risk: a systematic review and meta-analysis. Cancer Med. 2018;7(4):1070-80.', url: 'https://doi.org/10.1002/cam4.1354' },
    { cita: 'Prince N, Lochnan H, Shorr R, Garon-Mailer A, Sun CJ. Systematic review of oral carbohydrate treatment for hypoglycemia in people living with type 2 diabetes mellitus. BMC Endocr Disord. 2026;26(1):50.', url: 'https://doi.org/10.1186/s12902-025-02144-3' },
    { cita: 'Hirst JA, Farmer AJ, Dyar A, Lung TWC, Stevens RJ. Estimating the effect of sulfonylurea on HbA1c in diabetes: a systematic review and meta-analysis. Diabetologia. 2013;56(5):973-84.', url: 'https://doi.org/10.1007/s00125-013-2856-6' },
    { cita: 'GRADE Study Research Group; Nathan DM, Lachin JM, Balasubramanyam A, Burch HB, Buse JB, et al. Glycemia reduction in type 2 diabetes: glycemic outcomes. N Engl J Med. 2022;387(12):1063-74.', url: 'https://doi.org/10.1056/NEJMoa2200433' },
    { cita: 'Kernan WN, Viscoli CM, Furie KL, Young LH, Inzucchi SE, Gorman M, et al. Pioglitazone after ischemic stroke or transient ischemic attack. N Engl J Med. 2016;374(14):1321-31.', url: 'https://doi.org/10.1056/NEJMoa1506930' },
    { cita: 'van Dalem J, Brouwers MC, Stehouwer CD, Krings A, Leufkens HG, Driessen JH, et al. Risk of hypoglycaemia in users of sulphonylureas compared with metformin in relation to renal function and sulphonylurea metabolite group: population based cohort study. BMJ. 2016;354:i3625.', url: 'https://doi.org/10.1136/bmj.i3625' },
    { cita: 'Chan SP, Colagiuri S. Systematic review and meta-analysis of the efficacy and hypoglycemic safety of gliclazide versus other insulinotropic agents. Diabetes Res Clin Pract. 2015;110(1):75-81.', url: 'https://doi.org/10.1016/j.diabres.2015.07.002' },
    { cita: 'Rosenstock J, Kahn SE, Johansen OE, Zinman B, Espeland MA, Woerle HJ, et al. Effect of linagliptin vs glimepiride on major adverse cardiovascular outcomes in patients with type 2 diabetes: the CAROLINA randomized clinical trial. JAMA. 2019;322(12):1155-66.', url: 'https://doi.org/10.1001/jama.2019.13772' },
    { cita: '2023 American Geriatrics Society Beers Criteria Update Expert Panel. American Geriatrics Society 2023 updated AGS Beers Criteria for potentially inappropriate medication use in older adults. J Am Geriatr Soc. 2023;71(7):2052-81.', url: 'https://doi.org/10.1111/jgs.18372' },
    { cita: 'Parekh TM, Raji M, Lin YL, Tan A, Kuo YF, Goodwin JS. Hypoglycemia after antimicrobial drug prescription for older patients using sulfonylureas. JAMA Intern Med. 2014;174(10):1605-12.', url: 'https://doi.org/10.1001/jamainternmed.2014.3293' },
    { cita: 'Klein-Schwartz W, Stassinos GL, Isbister GK. Treatment of sulfonylurea and insulin overdose. Br J Clin Pharmacol. 2016;81(3):496-504.', url: 'https://doi.org/10.1111/bcp.12822' },
    { cita: 'Musso G, Cassader M, Paschetta E, Gambino R. Thiazolidinediones and advanced liver fibrosis in nonalcoholic steatohepatitis: a meta-analysis. JAMA Intern Med. 2017;177(5):633-40.', url: 'https://doi.org/10.1001/jamainternmed.2016.9607' },
    { cita: 'Lincoff AM, Wolski K, Nicholls SJ, Nissen SE. Pioglitazone and risk of cardiovascular events in patients with type 2 diabetes mellitus: a meta-analysis of randomized trials. JAMA. 2007;298(10):1180-8.', url: 'https://doi.org/10.1001/jama.298.10.1180' },
    { cita: 'Viscoli CM, Inzucchi SE, Young LH, Insogna KL, Conwit R, Furie KL, et al. Pioglitazone and risk for bone fracture: safety data from a randomized clinical trial. J Clin Endocrinol Metab. 2017;102(3):914-22.', url: 'https://doi.org/10.1210/jc.2016-3237' },
    { cita: 'Jaakkola T, Backman JT, Neuvonen M, Neuvonen PJ. Effects of gemfibrozil, itraconazole, and their combination on the pharmacokinetics of pioglitazone. Clin Pharmacol Ther. 2005;77(5):404-14.', url: 'https://doi.org/10.1016/j.clpt.2004.12.266' },
    { cita: 'Itkonen MK, Tornio A, Neuvonen M, Neuvonen PJ, Niemi M, Backman JT. Clopidogrel markedly increases plasma concentrations of CYP2C8 substrate pioglitazone. Drug Metab Dispos. 2016;44(8):1364-71.', url: 'https://doi.org/10.1124/dmd.116.070375' },
    { cita: 'Rangraze IR, Wali AF, Khan S, El-Tanani M, Matalka II, Rizzo M, et al. Frailty-informed deprescribing of glucose-lowering therapy in older adults with type 2 diabetes: a pragmatic clinical framework. Clin Interv Aging. 2026;21:622440.', url: 'https://doi.org/10.2147/CIA.S622440' },
    { cita: 'Christiaens A, Cochard A, Tubach F, Thompson W, Sinclair AJ, Henrard S, et al. Association between hypoglycaemic drug de-intensification, mortality and hospital admission in older adults with type 2 diabetes: a cohort study emulating a target trial. Age Ageing. 2025;54(6):afaf160.', url: 'https://doi.org/10.1093/ageing/afaf160' },
  ],
  keywords: [
    'sulfonilureas hipoglucemia', 'glibenclamida adultos mayores', 'glimepirida y gliclazida diferencias', 'gliclazida riñón',
    'pioglitazona contraindicaciones', 'pioglitazona insuficiencia cardíaca', 'regla 15-15 hipoglucemia', 'desintensificación diabetes adulto mayor',
  ],
};
