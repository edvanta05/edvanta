/**
 * Fuentes abiertas el 22-dic-2026 en PubMed o PubMed Central.
 *
 * Texto completo (entero o las partes que se citan): Dhillon 2019, de Boer 2022
 * (consenso ADA-KDIGO), Aldhaeefi 2023, Lu 2021, Meco 2026, Armstrong 2020 (un
 * caso, con empagliflozina), Richardson 2026, Albassam 2023, y los estudios de las
 * dos imágenes: Roselletti 2019 y Shaykh 2024.
 * Solo el resumen: Kasichayanula 2013.
 * NO se pudieron abrir: las fichas técnicas (EMA, AEMPS-CIMA, FDA, DailyMed). Lo
 * que aquí se dice de los rótulos viene citado en las revisiones.
 *
 * Dhillon 2019 trae los límites viejos de función renal (no iniciar con menos de
 * 60 y suspender con menos de 45). Ya no están vigentes: se usan los de 2022.
 *
 * Fuera de la clase por falta de fuente: temperatura de conservación y regla con
 * horas para la dosis olvidada.
 *
 * Cálculos: práctica, 48 − 44 = 4.
 */
export default {
  titulo: 'Ficha: Dapagliflozina',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. La dapagliflozina debe de ser la fórmula más corta que vas a leer hoy: diez miligramos, una vez al día. No hay escalera ni cambio de aguja. Por eso engaña. La dosis es igual para casi todos, pero la conversación nunca es la misma.',
  },
  objetivo: 'El objetivo de esta clase es que, ante una fórmula de dapagliflozina, averigües para qué se la dieron a esa persona y, según la respuesta, decidas qué revisar y qué enseñarle.',
  gancho: {
    titulo: 'Tres cajas iguales',
    texto: 'Mireya es enfermera en un hogar para adultos mayores de Villavicencio. Llega con tres fórmulas y prisa. Las tres dicen lo mismo: dapagliflozina de 10 mg, una al día. «Si son iguales, despáchamelas juntas», te propone. Miras los nombres. Bernardo tiene diabetes y toma glimepirida. Leonor tiene el corazón débil, usa furosemida y **nunca ha tenido diabetes**. Saúl tiene diabetes y los riñones muy cansados, con una filtración de 23. Mireya señala la fórmula de Leonor. «Esta debe de ser un error, ¿no? Ella no es diabética». ¿Es un error? ¿Y cuál de las tres te preocupa más?',
  },
  ilustraciones: [
    { tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811, alt: 'Una farmacéutica de bata muestra un pastillero semanal a un grupo de adultos mayores sentados frente a ella.', pie: 'Mismo pastillero, personas distintas. En un hogar, cada quien necesita su propia instrucción, y también la necesita quien lo cuida.' },
    { tipo: 'revista', despuesDe: 4, src: '/img/clases/candida-en-muestra-vaginal.webp', ancho: 768, alto: 291, alt: 'Dos imágenes al microscopio de una muestra vaginal teñida de azul. En una se ve un racimo denso de hongo entre las células; en la otra, filamentos largos con levaduras redondas.', pie: 'Así se ve la cándida en una muestra vaginal. A la izquierda, un racimo de hongo entre las células. A la derecha, los filamentos con los que invade. El estudio no dice que estas mujeres tomaran dapagliflozina: la imagen muestra el hongo, no la causa.', credito: { fuente: 'Roselletti E, Monari C, Sabbatini S, et al. Front Microbiol. 2019;10:2669, figura 2', url: 'https://doi.org/10.3389/fmicb.2019.02669', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A y B, ampliados.' } },
    { tipo: 'revista', despuesDe: 4, src: '/img/clases/gas-en-el-perine-en-tomografia.webp', ancho: 750, alto: 361, alt: 'Tomografía de la pelvis con flechas que señalan zonas negras de gas dentro de los tejidos del periné.', pie: 'Tomografía de un hombre de 66 años que tomaba dapagliflozina desde hacía dos meses. Las flechas señalan gas entre los tejidos: es una gangrena de Fournier. También había pasado cuatro días caído en el piso y tenía una úlcera. No se puede culpar solo al medicamento.', credito: { fuente: "Shaykh N, Agrawal A, O'Brien MC, et al. Cureus. 2024;16(6):e63168, figura 2", url: 'https://doi.org/10.7759/cureus.63168', licencia: 'CC BY 4.0', cambios: '' } },
  ],
  activacion: [
    { pregunta: '¿Por qué un medicamento «para el azúcar» le serviría a alguien sin diabetes?', respuesta: 'Porque hace algo más que sacar glucosa. También saca sodio y agua, y alivia la presión dentro del riñón.' },
    { pregunta: 'Si la orina lleva más azúcar, ¿a quién le va a gustar?', respuesta: 'A los hongos. De ahí sale el efecto adverso más frecuente, y el que más pena da contar.' },
  ],
  objetivos: [
    'Identificar para qué se formuló la dapagliflozina y qué cambia según la razón.',
    'Verificar la dosis frente a la función del riñón y del hígado.',
    'Reconocer las interacciones y condiciones que obligan a llamar antes de entregar.',
    'Enseñar higiene, líquidos, días de enfermedad y signos de alarma con palabras claras.',
  ],
  conceptos: [
    { icono: 'Droplets', termino: 'Inhibidor de SGLT2', definicion: 'Bloquea en el riñón la compuerta que devuelve la glucosa a la sangre. Esa glucosa sale por la orina [1].' },
    { icono: 'Activity', termino: 'Insuficiencia cardíaca', definicion: 'El corazón no bombea lo suficiente, y el cuerpo acumula líquido.' },
    { icono: 'Scale', termino: 'Depleción de volumen', definicion: 'Falta de líquido en la circulación. Se siente como mareo al pararse, sed y debilidad.' },
    { icono: 'AlertTriangle', termino: 'Gangrena de Fournier', definicion: 'Infección muy grave que destruye los tejidos de los genitales y la zona cercana al ano [2].' },
  ],
  mapa: {
    centro: 'Dapagliflozina 10 mg: una dosis, varias conversaciones',
    ramas: [
      { titulo: 'La razón', icono: 'Target', nodos: ['Bajar la glucosa', 'Proteger el corazón', 'Proteger el riñón'] },
      { titulo: 'Antes de entregar', icono: 'ClipboardCheck', nodos: ['Diabetes tipo 1 o diálisis', 'Filtración y hígado', 'Insulina, sulfonilurea, diurético', 'Litio'] },
      { titulo: 'En la casa', icono: 'Hand', nodos: ['Higiene diaria', 'Agua, si no la tiene restringida', 'Pausar si no come'] },
      { titulo: 'Urgencias', icono: 'AlertTriangle', nodos: ['Vómito y respiración rápida', 'Fiebre con dolor genital'] },
    ],
  },
  secciones: [
    {
      titulo: 'La fórmula de Leonor no es un error',
      parrafos: [
        'Empecemos por la que hizo dudar a Mireya. La dapagliflozina nació para la diabetes, y esa historia le quedó pegada al nombre. Pero en los estudios con personas de corazón débil pasó algo que cambió su uso.',
        'En un ensayo con 4.744 personas con insuficiencia cardíaca, redujo en un **26 %** los empeoramientos y las muertes por causa cardíaca. Y funcionó igual en quienes tenían diabetes y en quienes no [3]. Con el riñón enfermo hay una historia parecida [2].',
        'Así que Leonor tiene una fórmula correcta. Lo que hay que corregir es la explicación. Si nadie se la da, leerá «diabetes» en el prospecto y pensará que le ocultan un diagnóstico. O dejará la caja en el cajón.',
        'De ahí sale la primera pregunta de esta ficha. No es «¿cuánto toma?», sino **«¿para qué se la mandaron?»**. Eso sí, los usos aprobados cambian según el país y el producto. Compruébalos en el registro de la caja que entregas.',
      ],
    },
    {
      titulo: 'Diez miligramos, con o sin comida',
      parrafos: [
        'La dosis se aprende en una frase: **10 mg una vez al día**, a la hora que sea más fácil recordar, con comida o sin ella [1]. No se empieza bajito ni se va subiendo.',
        'La excepción está en el hígado. Con un daño leve o moderado no se cambia nada. Con uno grave, se empieza en 5 mg y, si la tolera, se pasa a 10 [1].',
        '¿Y si se le olvida? En una revisión de 35 prospectos británicos de antidiabéticos orales, solo seis daban una instrucción precisa [4]. Busca la del producto que tienes en la mano. Mientras tanto, una regla segura: mañana toma una, **no dos**.',
        'La conservación también la dice la caja. No todas las tabletas aguantan igual el calor de Villavicencio, y el carro de Mireya, al mediodía, no es un buen depósito.',
      ],
    },
    {
      titulo: 'El 23 de Saúl',
      parrafos: [
        'Aquí hay que frenar. Saúl tiene una filtración de 23, y vas a encontrar respuestas distintas según lo que abras.',
        'El consenso de las asociaciones de diabetes y de riñón recomienda **empezar con 20 o más**. El rótulo de la dapagliflozina, en cambio, respaldaba el uso desde 25 [5]. Y si abres una revisión de 2019, verás que pedía no iniciar con menos de 60 [1]. No es que alguien mienta: los límites bajaron a medida que salieron estudios nuevos.',
        'Saúl quedó en la mitad. Su fórmula se puede defender, pero merece una llamada. «Doctora, Saúl tiene 23. ¿Lo está iniciando con ese valor?». Son quince segundos.',
        'Hay algo más que contarle. Con un riñón así, el medicamento **casi no le va a bajar la glucosa**, porque se filtra muy poca. La protección del riñón y del corazón sí se mantiene [5]. Si mide su azúcar esperando un milagro, creerá que no sirve y la dejará.',
        'También conviene anunciar que el próximo examen puede salir un poco peor. Una caída de 3 o 4 puntos en la filtración al comenzar es esperable, y suele devolverse [2]. Y si más adelante baja de 20, no se quita automáticamente: se puede continuar hasta que llegue la diálisis [5].',
      ],
    },
    {
      titulo: 'Azúcar donde no debería haber',
      parrafos: [
        'Llega la parte que nadie quiere explicar delante de la fila. Lleva a la persona a un lado, baja la voz y dilo sin rodeos.',
        'La orina con azúcar alimenta a los hongos de la piel. En los ensayos, **5,5 de cada cien** personas tuvieron una infección genital, frente a menos de una con placebo. En las mujeres fue al menos dos veces más frecuente. Casi todas fueron leves y respondieron al primer tratamiento [1].',
        '¿Qué se enseña? Lavarse a diario la parte externa, secarse bien y no aguantar la picazón por vergüenza. La higiene puede bajar el riesgo [5]. Las infecciones urinarias, en cambio, casi no aumentaron: 5 frente a 4 de cada cien [1].',
        'Lo raro es lo que no se puede dejar pasar. Fiebre, con **dolor, enrojecimiento o hinchazón** en los genitales o cerca del ano, es una urgencia [2]. Se llama gangrena de Fournier. En el ensayo más grande hubo un caso con dapagliflozina y cinco con placebo [1]. Es decir, el riesgo es muy bajo y no está claro cuánto pone el medicamento. Aun así, ahí las horas cuentan, y una crema no sirve.',
      ],
    },
    {
      titulo: 'Con quién comparte el pastillero',
      parrafos: [
        '**Leonor y la furosemida.** Las dos sacan agua. Los problemas por falta de líquido fueron poco comunes, cerca del 1 %, pero unas dos veces y media más frecuentes con un diurético como el suyo. También pesan los 65 años y el riñón cansado [1]. Conviene tomarle la presión, preguntarle si se marea al pararse y avisar al cardiólogo, que quizá baje el diurético.',
        'Ojo con el consejo automático de «tome mucha agua». Si a Leonor le restringieron los líquidos, ese consejo le hace daño. Primero se pregunta.',
        '**Bernardo y la glimepirida.** La dapagliflozina sola casi no produce hipoglucemia. Con una sulfonilurea o con insulina, la cosa cambia. Algunos autores proponen reducir la sulfonilurea a la mitad, o la insulina basal un 20 %, cuando hay riesgo de bajones [2]. El consenso dice que muchas veces no hace falta [5]. Decide el médico, con las mediciones que tú le lleves.',
        '**Alguien más, algún día: el litio.** Hay un caso publicado con empagliflozina, prima hermana de esta. El litio de un hombre cayó de 1,1 a 0,4 al empezarla, y volvió a subir al quitarla [6]. Es un solo caso, y con otra molécula. Pero quien toma litio depende de un nivel exacto. Se avisa antes, no después.',
        'La rifampicina y el ácido mefenámico sí mueven un poco sus niveles, sin que haga falta cambiar la dosis [7].',
      ],
    },
    {
      titulo: 'Cuándo no, cuándo parar',
      parrafos: [
        'No se entrega sin aclarar si la persona tiene **diabetes tipo 1** o está en **hemodiálisis**: en ambos casos se considera contraindicada [3]. En el embarazo tampoco se recomienda, porque en animales afectó el desarrollo del riñón [2]. En la lactancia no hay datos publicados de cuánto pasa a la leche [8].',
        'Y hay días en los que se guarda la caja. Si vomita, casi no come o está deshidratado, **se suspende y se consulta**. Se reinicia cuando esté estable y comiendo normal [9]. La insulina, si la usa, no se quita por cuenta propia. Para una cirugía programada, la agencia de Estados Unidos pide dejarla tres días antes [2].',
        '¿La razón? Una cetoacidosis que puede esconderse detrás de una glucosa de menos de 250 mg/dL. En el ensayo más grande apareció en 3 de cada mil personas con dapagliflozina y en 1 de cada mil con placebo [1]. Náuseas, vómito, dolor de barriga o respiración agitada obligan a ir a urgencias y decir qué toma.',
        'Mireya se llevó las tres cajas, pero no en la misma bolsa. La de Leonor lleva una nota: **«para el corazón; no es por diabetes»**, y una tabla para anotar la presión. La de Bernardo salió después de que su médico bajó la glimepirida. La de Saúl esperó la llamada. La doctora confirmó el 23, explicó que la quería para el riñón y pidió un control en un mes.',
        '¿Cuál era la más preocupante? Ninguna de las tres. Lo preocupante era **despacharlas como si fueran una**.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Una compuerta cerrada, tres ganancias',
      alt: 'Al bloquear SGLT2 en el riñón, sale glucosa por la orina, sale sodio con agua y baja la presión dentro del filtro del riñón.',
      origen: 'La dapagliflozina cierra la compuerta SGLT2 del riñón',
      nodos: [
        { dibujo: 'vaso', titulo: 'En la sangre', efecto: 'Baja la glucosa', texto: 'Sale azúcar por la orina. Depende de cuánto filtre el riñón.', tono: 'normal' },
        { dibujo: 'corazon', titulo: 'En el corazón', efecto: 'Menos carga', texto: 'También se van sodio y agua. Aporta con o sin diabetes.', tono: 'bien' },
        { dibujo: 'rinon', titulo: 'En el riñón', efecto: 'Menos presión', texto: 'El filtro trabaja más aliviado. Por eso baja un poco al inicio.', tono: 'bien' },
      ],
      resultado: 'La dosis es la misma. Cambia lo que esperas ver y lo que debes vigilar.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Qué hacer según la filtración',
      alt: 'Conducta con dapagliflozina para filtración de 45 o más, de 25 a 44, de 20 a 24, menor de 20 y en diálisis.',
      columnas: ['Filtración', 'Para empezar', 'Si ya la tomaba'],
      filas: [
        ['45 o más', '10 mg al día', 'Continúa'],
        ['25 a 44', '10 mg al día. Baja menos la glucosa [5]', 'Continúa'],
        ['20 a 24', 'El consenso la acepta. El rótulo citado llegaba hasta 25: se confirma [5]', 'Continúa'],
        ['Menos de 20', 'No se inicia [5]', 'Puede seguir si la tolera [5]'],
        ['Hemodiálisis', 'Contraindicada [3]', 'Se suspende [5]'],
      ],
      nota: 'Filtración en ml por minuto por 1,73 metros cuadrados. Consenso de 2022 para diabetes tipo 2 con enfermedad renal.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Lo que aumenta y lo que casi no',
      alt: 'Infección genital: 5,5 por ciento con dapagliflozina y 0,6 con placebo. Infección urinaria: 5 y 4 por ciento.',
      eje: 'Porcentaje de personas con cada problema en 13 ensayos.',
      barras: [
        { etiqueta: 'Infección genital, dapagliflozina', valor: 5.5, rotulo: '5,5 %', tono: 'alto' },
        { etiqueta: 'Infección genital, placebo', valor: 0.6, rotulo: '0,6 %', tono: 'normal' },
        { etiqueta: 'Infección urinaria, dapagliflozina', valor: 5, rotulo: '5 %', tono: 'alerta' },
        { etiqueta: 'Infección urinaria, placebo', valor: 4, rotulo: '4 %', tono: 'normal' },
      ],
      nota: 'Ensayos de 12 a 24 semanas en diabetes tipo 2.',
      fuente: 'revisión de Dhillon [1].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Cuatro preguntas antes de cerrar la bolsa',
      alt: 'Se pregunta por diabetes tipo 1 o diálisis, por la filtración, por los otros medicamentos y por enfermedad o cirugía próxima.',
      preguntas: [
        { pregunta: '¿Tiene diabetes tipo 1, está en hemodiálisis o está embarazada?', respuestas: [
          { cuando: 'Sí', hacer: 'No entregas. Llamas a quien formuló.', tono: 'alto' },
          { cuando: 'No', hacer: 'Buscas el último examen del riñón.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Cuánto filtra el riñón?', respuestas: [
          { cuando: '25 o más', hacer: 'La dosis es de 10 mg.', tono: 'bien', sigue: true },
          { cuando: 'Menos de 25, o nadie sabe', hacer: 'Confirmas con el médico si es un inicio.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Usa insulina, sulfonilurea, diurético o litio?', respuestas: [
          { cuando: 'Sí', hacer: 'Verificas que quien formuló lo sepa y qué va a ajustar.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Queda una pregunta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Está enfermo, sin comer, o lo operan pronto?', respuestas: [
          { cuando: 'Sí', hacer: 'Hoy no empieza. Se acuerda una fecha.', tono: 'alto' },
          { cuando: 'No', hacer: 'Entregas y enseñas higiene, pausa y alarma.', tono: 'bien' },
        ] },
      ],
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Fiebre y dolor genital no se manejan con crema',
      texto: 'Si además de la picazón hay fiebre, hinchazón, piel oscura o un dolor que no corresponde con lo que se ve, la persona va a urgencias ya. Y lleva la caja.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'La dapagliflozina en una mirada',
      alt: 'Dosis, hígado, embarazo, lactancia, olvido, vigilancia, cirugía, día de enfermedad y conservación.',
      columnas: ['Qué necesitas saber', 'Respuesta corta'],
      filas: [
        ['Dosis usual', '10 mg una vez al día, con o sin comida [1]'],
        ['Hígado muy enfermo', 'Empezar en 5 mg [1]'],
        ['No entregar sin aclarar', 'Diabetes tipo 1, hemodiálisis [3]'],
        ['Embarazo', 'No se recomienda [2]'],
        ['Lactancia', 'Sin datos en leche [8]'],
        ['Vigilar', 'Presión, función del riñón, piel genital'],
        ['Glucosa en la orina', 'Saldrá positiva. Es el efecto, no una falla'],
        ['Cirugía programada', 'Dejarla 3 días antes [2]'],
        ['Vómito o ayuno', 'Pausar y consultar [9]'],
        ['Olvido y conservación', 'Según el prospecto. Nunca doble'],
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Un hombre sin diabetes, con insuficiencia cardíaca, lee el prospecto y te pregunta si su médico se equivocó. ¿Qué le dices?',
      opciones: [
        { texto: 'Que se la dieron para prevenir la diabetes, porque está en riesgo.', correcta: false, retro: 'No es la razón, y le crea una preocupación nueva. Se la formularon por el corazón.' },
        { texto: 'Que protege el corazón, y que eso se vio con o sin diabetes.', correcta: true, retro: 'En el ensayo grande de insuficiencia cardíaca el beneficio fue parecido en ambos grupos [3].' },
        { texto: 'Que no la tome hasta que le hagan una prueba de glucosa.', correcta: false, retro: 'Retrasa un tratamiento útil. La prueba de glucosa no decide si la necesita para el corazón.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una mujer con diabetes tomó dapagliflozina durante dos años. Su filtración bajó a 18. No está en diálisis y se siente bien. ¿Qué piensas?',
      opciones: [
        { texto: 'Que debe suspenderla hoy, porque el límite es 20.', correcta: false, retro: 'El 20 es para empezar. No es una orden de retiro para quien ya la toma.' },
        { texto: 'Que hay que bajarla a 5 mg por el riñón.', correcta: false, retro: 'La dosis de 5 mg es para empezar en un daño grave del hígado, no del riñón.' },
        { texto: 'Que puede continuarla, si la tolera y su médico lo sabe.', correcta: true, retro: 'El consenso permite seguir por debajo del límite de inicio, hasta la diálisis [5].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 1, titulo: 'Mírala en el corazón', texto: 'Un caso de insuficiencia cardíaca para practicar qué medicamentos se suman y qué se vigila.', boton: 'Resolver el caso', ruta: '/casos-clinicos/insuficiencia-cardiaca' },
    { titulo: 'La monografía completa', texto: 'La dapagliflozina en el vademécum, para cuando necesites un dato que no recuerdas.', boton: 'Abrir dapagliflozina', ruta: '/vademecum/dapagliflozina' },
  ],
  ejemploResuelto: {
    titulo: 'Ismael y el medicamento del que nadie habló',
    enunciado: 'Ismael tiene 48 años y diabetes tipo 2. Trae una fórmula de dapagliflozina de 10 mg. Su filtración es de 82. Le preguntas qué más toma y contesta: «Metformina, nada más». Al buscar la cédula en su celular se ve una caja de carbonato de litio en la foto de al lado. ¿Qué haces?',
    pasos: [
      { titulo: 'Pregunta sin exponerlo', accion: 'En voz baja: «¿Toma algo para el ánimo o para dormir? Algunos se cruzan con este».', porque: 'Mucha gente calla los medicamentos psiquiátricos por pena. La pregunta general le permite contestar.' },
      { titulo: 'Revisa la fórmula', accion: 'La dosis de 10 mg es correcta y su riñón está bien.', porque: 'El problema no está en la dapagliflozina, sino en lo que puede hacerle al litio.' },
      { titulo: 'Mide lo que se sabe', accion: 'Hay un caso con empagliflozina: el litio cayó de 1,1 a 0,4 y se recuperó al suspenderla [6].', porque: 'Es una evidencia débil, pero la consecuencia es seria. Con poco litio puede volver la enfermedad.' },
      { titulo: 'Avisa y propón', accion: 'Llamas al médico: «Ismael toma litio. ¿Le pedimos un nivel antes de empezar y otro a los pocos días?».', porque: 'No se trata de prohibir. Se trata de medir a tiempo.' },
      { titulo: 'Déjale una señal', accion: 'Si duerme mucho menos, se acelera o le cambia el ánimo, llama a su psiquiatra.', porque: 'Los síntomas pueden llegar antes que el examen.' },
    ],
    conclusion: 'El médico pide el nivel de litio y aplaza el inicio una semana. Ismael agradece algo distinto: que no se lo hayan preguntado en voz alta.',
  },
  practica: {
    titulo: 'Tres mensajes del hogar', objetivo: [3, 4],
    enunciado: 'Ha pasado un mes. Mireya te escribe tres mensajes. **Uno:** «A Aurora, que también la toma, la filtración le bajó de 48 a 44. Se siente perfecta. ¿Se la quito?». **Dos:** «Otra señora tiene picazón y flujo blanco. No tiene fiebre». **Tres:** «Bernardo está con diarrea y vómito desde anoche. El azúcar está en 130. Ya le iba a dar la pastilla».',
    preguntas: ['¿Qué respondes a cada mensaje?', '¿Cuál contestas primero?'],
    pistas: [
      'Compara la caída de Aurora con lo que se espera al comenzar.',
      'Pregúntate qué le falta a la picazón para ser una urgencia.',
      'Recuerda que un 130 no descarta nada en quien vomita y toma este medicamento.',
    ],
    solucion: [
      '**Primero Bernardo.** Hoy no toma la dapagliflozina. Con vómito y sin comer hay riesgo de cetoacidosis, y el 130 no lo descarta [9]. También toma una sulfonilurea y puede tener un bajón. Necesita valoración médica hoy.',
      '**Aurora.** Bajó 4 puntos. Es lo esperable al empezar [2]. No se la quita. Se confirma que no esté deshidratada y se repite el examen cuando diga el médico.',
      '**La señora de la picazón.** Parece una candidiasis. Consulta para que la confirmen y la traten. Por lo general no hace falta suspender. Si aparece fiebre, dolor fuerte o hinchazón, va a urgencias.',
      'Si contestaste en el orden en que llegaron, el más grave esperó de último.',
    ],
  },
  caso: {
    titulo: 'Algo para la inflamación', objetivo: [4],
    contexto: 'Un hombre de 59 años compra en tu farmacia desde hace años. Tiene diabetes y toma dapagliflozina. Hoy llega caminando con las piernas abiertas. Pide «algo para la inflamación». Al preguntarle, cuenta en voz baja que desde ayer tiene fiebre y un dolor terrible entre el escroto y el ano. «Debe de ser un grano por tanto manejar», explica. Quiere un diclofenaco.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le vendes una crema antimicótica, porque es la infección típica de este medicamento.', correcta: false, retro: 'La candidiasis pica y no suele dar fiebre ni un dolor así. La crema le haría perder horas.' },
      { texto: 'Lo mandas ya a urgencias, le explicas por qué y le pides que diga que la toma.', correcta: true, retro: 'Fiebre con dolor en esa zona obliga a descartar una gangrena de Fournier. Necesita hospital, antibiótico por la vena y, muchas veces, cirugía [2].' },
      { texto: 'Le das el diclofenaco para que descanse y le pides una cita médica para mañana.', correcta: false, retro: 'El diclofenaco le quita la señal, no la infección. Y mañana puede ser tarde.' },
      { texto: 'Le pides que suspenda la dapagliflozina y que vuelva si en dos días no mejora.', correcta: false, retro: 'Hay que suspenderla, sí, pero en el hospital. Dos días de espera le pueden costar la vida.' },
    ],
  },
  errores: [
    { error: 'Devolver la fórmula porque la persona no tiene diabetes.', correccion: 'Puede ser para el corazón o el riñón. Pregunta la razón antes de dudar.' },
    { error: 'Usar el límite de 60 que aparece en documentos viejos.', correccion: 'El consenso de 2022 recomienda iniciar con 20 o más [5]. Mira siempre la fecha de lo que consultas.' },
    { error: 'Entregar sin mencionar los hongos, por pena.', correccion: 'Es el efecto adverso más frecuente. Quien no lo sabe, se lo aguanta o abandona el tratamiento.' },
    { error: 'Decirles a todos «tome mucha agua».', correccion: 'Quien tiene insuficiencia cardíaca puede tener los líquidos restringidos. Se pregunta primero.' },
    { error: 'Alarmarse por la glucosa positiva en la orina.', correccion: 'Es lo que el medicamento hace. Avísale a la persona para que lo diga en el laboratorio.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Menciona tres razones por las que alguien puede traer esta fórmula.', respuesta: 'Diabetes tipo 2, insuficiencia cardíaca y enfermedad renal crónica. Las dos últimas, incluso sin diabetes. Los usos aprobados se confirman en el país.' },
    { objetivo: 2, pregunta: '¿A quién se le empieza con 5 mg?', respuesta: 'A quien tiene un daño grave del hígado. Si la tolera, pasa a 10 mg.' },
    { objetivo: 2, pregunta: 'Filtra 30 y se queja de que el azúcar no baja. ¿Qué le explicas?', respuesta: 'Que con ese riñón el efecto sobre la glucosa es pequeño. Lo que se busca es protegerlo, junto con el corazón.' },
    { objetivo: 3, pregunta: '¿Por qué importa si también usa furosemida?', respuesta: 'Porque ambas sacan líquido. Puede marearse o deshidratarse, y quizá haya que ajustar el diurético.' },
    { objetivo: 3, pregunta: '¿Qué le dirías al médico de alguien que toma litio?', respuesta: 'Que hay un caso publicado con empagliflozina en el que el litio cayó. Le propones medirlo antes y después de empezar.' },
    { objetivo: 4, pregunta: '¿Cuándo se pausa por cuenta propia mientras se consulta?', respuesta: 'Cuando vomita, no come o está deshidratado. Se reinicia al volver a comer con normalidad.' },
    { objetivo: 4, pregunta: '¿Qué convierte una picazón en una urgencia?', respuesta: 'La fiebre, un dolor intenso, la hinchazón o el cambio de color de la piel en los genitales o cerca del ano.' },
  ],
  resumen: [
    'La dosis casi siempre es de **10 mg al día**. Lo que cambia es la razón, y por eso se pregunta.',
    'Sirve para el **corazón y el riñón**, también en personas sin diabetes.',
    'El consenso acepta iniciar con una filtración de **20 o más**. Entre 20 y 24, se confirma.',
    'Se habla de **hongos e higiene** sin pena, y de la fiebre con dolor genital como urgencia.',
    'Si vomita o no come, **se pausa**. Una glucosa normal no descarta una cetoacidosis.',
  ],
  referencias: [
    { cita: 'Dhillon S. Dapagliflozin: a review in type 2 diabetes. Drugs. 2019;79(10):1135-46.', url: 'https://doi.org/10.1007/s40265-019-01148-3' },
    { cita: 'Lu H, Lu H, Kosinski C, Wojtusciszyn A, Zanchi A, Carron PN, et al. SGLT2 inhibitors, what the emergency physician needs to know: a narrative review. J Clin Med. 2021;10(9):2036.', url: 'https://doi.org/10.3390/jcm10092036' },
    { cita: 'Aldhaeefi M, Beers B, Shah J, Rizi SS, Rungkitwattanakul D, Nimoh O, et al. Sodium-glucose cotransporter-2 (SGLT-2) inhibitors use among heart failure patients and the role of pharmacists in early initiation of therapy. Pharmacy (Basel). 2023;11(2):58.', url: 'https://doi.org/10.3390/pharmacy11020058' },
    { cita: 'Albassam A, Hughes DA. What should patients do if they miss a dose? A systematic review of patient information leaflets and summaries of product characteristics. Eur J Clin Pharmacol. 2021;77(2):251-60.', url: 'https://doi.org/10.1007/s00228-020-03003-x' },
    { cita: 'de Boer IH, Khunti K, Sadusky T, Tuttle KR, Neumiller JJ, Rhee CM, et al. Diabetes management in chronic kidney disease: a consensus report by the American Diabetes Association (ADA) and Kidney Disease: Improving Global Outcomes (KDIGO). Diabetes Care. 2022;45(12):3075-90.', url: 'https://doi.org/10.2337/dci22-0027' },
    { cita: 'Armstrong GP. Empagliflozin-mediated lithium excretion: a case study and clinical applications. Am J Case Rep. 2020;21:e923311.', url: 'https://doi.org/10.12659/AJCR.923311' },
    { cita: 'Kasichayanula S, Liu X, Griffen SC, Lacreta FP, Boulton DW. Effects of rifampin and mefenamic acid on the pharmacokinetics and pharmacodynamics of dapagliflozin. Diabetes Obes Metab. 2013;15(3):280-3.', url: 'https://doi.org/10.1111/dom.12024' },
    { cita: 'Richardson K, Kiptoo J, Mpora Odongkara B, Ojara FW, Waitt C. Maternal-to-infant transfer of medications for type 2 diabetes mellitus via breastmilk: a systematic review of available evidence and clinical guidelines. Clin Pharmacol Ther. 2026;119(5):1223-34.', url: 'https://doi.org/10.1002/cpt.70211' },
    { cita: 'Meco M, Agosteo E, Zulli P, Nisi F, Giustiniano E. Beyond glycemia: pharmacology-driven ketogenesis and euglycemic DKA with SGLT2 inhibitors: a practical review for acute care. J Pers Med. 2026;16(3):156.', url: 'https://doi.org/10.3390/jpm16030156' },
  ],
  keywords: [
    'dapagliflozina 10 mg', 'dapagliflozina para qué sirve', 'dapagliflozina sin diabetes', 'dapagliflozina insuficiencia cardíaca',
    'dapagliflozina filtración glomerular', 'dapagliflozina infección genital', 'gangrena de Fournier', 'dapagliflozina furosemida', 'dapagliflozina litio', 'dapagliflozina cirugía',
  ],
};
