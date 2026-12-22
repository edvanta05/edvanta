/**
 * Fuentes consultadas el 22-dic-2026 en PubMed y PubMed Central.
 *
 * Texto completo (las partes que se citan): de Boer 2022 (consenso ADA/KDIGO) y
 * Davies 2027 (consenso ADA/EASD 2026).
 * Solo el resumen: Stempniewicz 2021, Folkerts 2021, Heerspink 2020 (DAPA-CKD),
 * EMPA-KIDNEY 2025, Perkovic 2024 (FLOW), Agarwal 2025 (CONFIDENCE), Kraus 2021,
 * Schmidt 2017, Yamanouchi 2024 e Inker 2021.
 * No se abrieron los Estándares de la ADA 2026 completos ni la guía KDIGO 2024
 * completa. La dosis de sitagliptina por TFG es la misma que ya usa la clase de
 * inhibidores de la DPP-4 de este curso.
 *
 * Cálculos rehechos aparte con la ecuación CKD-EPI 2021 (creatinina, edad, sexo):
 *   Edgar, 57 años: 1,0 da 88; 1,1 da 78 (11 % menos).
 *   Blanca, 68 años: 1,5 da 38.
 *   Hernando, 63 años: 1,5 da 52; 1,6 da 48 (7 % menos).
 *   Noemí, 66 años: 1,0 da 62; 1,5 da 38. La creatinina sube 50 %.
 * Los casos son inventados.
 */
export default {
  titulo: 'Enfermedad renal crónica y diabetes: tamizaje, nefroprotección y ajuste de antidiabéticos',
  estiloCitas: 'vancouver',
  duracion: '14 minutos de lectura',
  bienvenida: { texto: 'Te damos la bienvenida de nuevo al Curso de Farmacoterapia de la Diabetes. El riñón no duele. Puede perder la mitad de su trabajo sin dar un solo aviso, y por eso esta clase empieza en el laboratorio y no en los síntomas. Vamos a leer dos exámenes, a poner en orden los medicamentos que protegen el riñón y a revisar qué dosis cambian cuando el riñón trabaja menos. No necesitas ser nefrólogo. Necesitas saber qué hoja pedir.' },
  objetivo: 'Al terminar vas a poder descubrir una enfermedad renal que nadie ha nombrado, explicar qué la frena y detectar una dosis que ya no le queda bien a ese riñón.',
  gancho: {
    titulo: 'La hoja que faltaba',
    texto: 'Edgar maneja un bus hace treinta años. Tiene 57, diabetes tipo 2 y presión alta. Hoy viene por su losartán y está de buen humor: «El riñón me salió perfecto». Te muestra la hoja. Creatinina de 1,0 y una filtración de 88. Tiene razón en estar contento. Pero en la orden médica había dos exámenes, y en la hoja hay uno solo. El otro, dice, era «una bobada de orina» y no madrugó a llevarla. ¿Está perfecto el riñón de Edgar?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Cinco profesionales de la salud miran juntos una tableta.',
      pie: 'Los exámenes del riñón suelen estar repartidos: uno lo tiene el médico, otro el laboratorio y otro nadie lo pidió. Alguien tiene que juntarlos.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/filtro-del-rinon-conservado.webp', ancho: 660, alto: 531,
      alt: 'Cuatro imágenes en gris de microscopio electrónico. Los vasos del filtro están cubiertos por células con prolongaciones entrelazadas, como dedos cruzados.',
      pie: 'El filtro del riñón de una persona con diabetes que **todavía no pierde albúmina**. Las células que lo cubren se entrelazan como dedos y dejan unas ranuras finísimas. El agua pasa por ahí. La albúmina, no.',
      credito: { fuente: 'Conti S, Perico N, Novelli R, et al. Sci Rep. 2018;8:4909, figura 1', url: 'https://doi.org/10.1038/s41598-018-23244-2', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles C a F.' },
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/filtro-del-rinon-danado.webp', ancho: 660, alto: 478,
      alt: 'Cuatro imágenes en gris de microscopio electrónico. La superficie del filtro está casi desnuda, con una célula a medio desprender marcada con un asterisco y agujeros señalados con flechas.',
      pie: 'El mismo sitio en una enfermedad renal avanzada por diabetes. Ya casi no hay dedos. El asterisco marca una célula a punto de soltarse, y las flechas de la última imagen, dos **agujeros**. Por un filtro así se escapa la albúmina.',
      credito: { fuente: 'Conti S, Perico N, Novelli R, et al. Sci Rep. 2018;8:4909, figura 8', url: 'https://doi.org/10.1038/s41598-018-23244-2', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles C a F.' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Recuerdas cuándo fue la última vez que viste, en la hoja de una persona con diabetes, el resultado de albúmina en la orina?',
      respuesta: 'Si te costó recordarlo, no eres la única persona. Es el examen que más se olvida. La creatinina viaja en casi cualquier paquete de laboratorio. La albúmina en orina hay que pedirla aparte y la persona tiene que llevar una muestra.',
    },
  ],
  objetivos: [
    'Nombrar los dos exámenes que se necesitan cada año y lo que dice cada uno.',
    'Explicar cuándo un resultado alterado se convierte en un diagnóstico de enfermedad renal crónica.',
    'Reconocer los cuatro apoyos que frenan el daño renal y los datos que pide cada uno.',
    'Diferenciar la caída esperada de la filtración de un daño agudo del riñón.',
    'Revisar la dosis de los antidiabéticos según la filtración.',
  ],
  conceptos: [
    { icono: 'Filter', termino: 'Tasa de filtración glomerular (TFG)', definicion: 'Cuánta sangre limpia el riñón cada minuto. El laboratorio la **calcula** con la creatinina, la edad y el sexo [1]. Por debajo de 60 está reducida.' },
    { icono: 'Droplets', termino: 'Albuminuria', definicion: 'Albúmina que se escapa por la orina. Se informa en miligramos por gramo de creatinina, y **30 o más** es anormal [2]. Basta una muestra suelta, de preferencia la de la mañana.' },
    { icono: 'CalendarClock', termino: 'Enfermedad renal crónica', definicion: 'Filtración menor de 60, albuminuria u otra señal de daño que **persiste al menos tres meses** [2]. Con una de las tres basta.' },
    { icono: 'ShieldCheck', termino: 'Nefroprotección', definicion: 'Tratamiento que busca que el riñón pierda función más despacio. No recupera lo perdido. Compra años.' },
    { icono: 'AlertTriangle', termino: 'Hiperpotasemia', definicion: 'Potasio alto en la sangre. Puede no dar síntomas y trastornar el ritmo del corazón. Se vigila con varios de los medicamentos que protegen el riñón.' },
  ],
  secciones: [
    {
      titulo: 'Una hoja dice cuánto trabaja, la otra cuánto se rompe',
      parrafos: [
        'Imagina el riñón como un colador. La **TFG** te dice cuánta agua pasa por él. La **albuminuria** te dice si la malla está rota. Un colador con agujeros puede dejar pasar mucha agua, y si solo mides el agua, parece que trabaja de maravilla. Ese puede ser el caso de Edgar.',
        'Por eso se piden los dos exámenes, y se piden una vez al año. En la diabetes tipo 2 se empieza **el día del diagnóstico**, porque el daño a veces ya está. En la tipo 1, a los cinco años [2].',
        'La regla es sencilla y se cumple a medias. En Estados Unidos revisaron las historias de más de 500.000 adultos con diabetes tipo 2. En un año, casi 90 de cada 100 tenían la filtración. Solo 53 tenían la albúmina en orina [3]. Otro estudio, con casi dos millones de personas, encontró todavía menos: 43 de cada 100 [4].',
        'Le explicas a Edgar lo del colador y le pides la muestra. No tiene que recoger la orina de todo el día, solo un frasquito. «Si es eso, la llevo mañana», dice. El resultado llega en una semana: **210 miligramos por gramo**. Lo normal es menos de 30.',
      ],
    },
    {
      titulo: 'Una muestra es una sospecha',
      parrafos: [
        '¿Le decimos ya que tiene enfermedad renal? No. La albuminuria sube y baja mucho de un día a otro. En personas con enfermedad renal por diabetes, los valores de una misma persona se dispersan casi un 50 % alrededor de su promedio [5]. Un solo número alto es una **sospecha**.',
        'Se repite la muestra entre tres y seis meses después [2]. Si el médico quiere, antes. Lo que no puede pasar es que nadie la repita. Anota la fecha en el perfil de la persona y en su cajita. Es un trabajo de dos minutos.',
        'A Edgar le repiten el examen a los tres meses y le sale en 240. Ahora sí hay diagnóstico. Tiene enfermedad renal crónica con una creatinina de 1,0, que el laboratorio imprime sin asterisco. Ninguna alarma habría sonado con la primera hoja.',
        'A veces el daño no viene de la diabetes. Desconfía si hay sangre en la orina, si la filtración cae de golpe o si el médico de los ojos no encuentra retinopatía. En esos casos toca buscar otra causa, y eso le corresponde al médico [2].',
      ],
    },
    {
      titulo: 'Cuatro apoyos para el filtro',
      parrafos: [
        'El primero ya lo tiene en la mano. El **losartán**, como los demás medicamentos de su familia y como el enalapril, baja la presión dentro del filtro. Se recomienda cuando hay hipertensión y albuminuria, y se sube hasta la dosis más alta que la persona tolere [2]. Edgar lleva seis años con 50 miligramos y nadie se la ha tocado. Una advertencia: los dos grupos no se juntan. Un «sartán» más un «pril» trae más potasio alto y más daño agudo, sin beneficio.',
        'El segundo es un **iSGLT2**. En el estudio más conocido de dapagliflozina en enfermedad renal, un deterioro grave del riñón o una muerte de causa renal o cardiovascular ocurrieron en 9 de cada 100 personas, frente a casi 15 con placebo [6]. Se inicia con una TFG de 20 o más, y no importa si la glucosa ya está en la meta [2]. La empagliflozina mostró además que parte del beneficio **sigue después de suspenderla** [7].',
        'El tercero es la **finerenona**. Entra cuando la albuminuria persiste a pesar del losartán en su dosis máxima, la TFG es de 25 o más y el potasio está normal [2]. Combinada desde el inicio con empagliflozina, redujo la albuminuria cerca de un 30 % más que cualquiera de las dos por separado [8].',
        'El cuarto es la **semaglutida** semanal. En personas con diabetes y enfermedad renal, los eventos graves del riñón, sumados a las muertes de causa renal o cardiovascular, bajaron un 24 % [9]. Es buena candidata cuando también hay que bajar la glucosa o el peso.',
        'No se empiezan los cuatro el mismo lunes. Se agregan uno por uno, con un examen entre uno y otro. Pero tampoco se deja pasar un año entre cada uno.',
      ],
    },
    {
      titulo: 'El susto de la cuarta semana',
      parrafos: [
        'El médico le sube el losartán a Edgar. Cuando los exámenes salen estables, agrega dapagliflozina. Al mes, la creatinina pasa de 1,0 a 1,1 y la TFG, de 88 a 78. Edgar llega con la hoja doblada. «Esa pastilla me está dañando lo que me quedaba bueno».',
        'Responder bien a esa queja salva muchos tratamientos. El losartán, el iSGLT2 y la finerenona **le bajan la presión al filtro**, y un filtro con menos presión cuela un poco menos al comienzo [2]. Con los iSGLT2 la TFG suele bajar entre 3 y 5 puntos. En un estudio grande, 28 de cada 100 personas con empagliflozina bajaron más de un 10 %, y conservaron la misma protección del corazón y del riñón [10]. Edgar bajó un 11 %. Se vigila y se sigue.',
        '¿Y cuándo sí hay que preocuparse? Cuando la **creatinina sube más de un 30 %** después de iniciar un «pril» o un «sartán». Las guías usan ese límite para detenerse y revisar. Además, a mayor subida, peor le fue a la gente con los años, incluso por debajo de ese 30 % [11]. Una subida pequeña se vigila. No se ignora.',
        'Si la creatinina se dispara, busca al culpable antes de culpar al protector. Casi siempre aparece un **antiinflamatorio**, un diurético de más o una diarrea de tres días. Edgar maneja doce horas y le duele la espalda. Pregúntaselo sin tono de regaño: «¿Qué se toma cuando la espalda no lo deja trabajar?».',
      ],
    },
    {
      titulo: 'Cuando el riñón baja, las dosis bajan',
      parrafos: [
        'Con una TFG de 78, a Edgar no hay que ajustarle nada. Pero conviene saber dónde están los escalones, porque alguien los va a bajar esta semana en tu mostrador.',
        'La **metformina** se revisa desde 60, no pasa de 1.000 miligramos al día entre 30 y 44, y se suspende por debajo de 30 [2]. La sitagliptina reduce su dosis; la linagliptina no lo necesita. La **glibenclamida** no se recomienda en la enfermedad renal, y la glimepirida se inicia con dosis bajas [12]. La insulina dura más en el cuerpo, así que la misma dosis de siempre puede terminar en una hipoglucemia.',
        'Con el **iSGLT2** pasa algo curioso. Cuando el filtro trabaja poco, casi no baja la glucosa, pero sigue protegiendo el riñón y el corazón [2]. Si alguien lo retira «porque ya no le controla el azúcar», está quitando lo que más le servía.',
        'Falta el plan para los **días de enfermedad**. Con vómito o diarrea el cuerpo se seca, y el riñón recibe menos sangre. Esos días se suspenden la metformina y el iSGLT2 [2]. Se reinician cuando la persona vuelve a comer y a beber como siempre, con el visto bueno del médico. Se entrega escrito y antes de que haga falta, porque nadie busca un folleto con el balde en la mano.',
        'Edgar volvió ocho meses después. Losartán en 100, dapagliflozina, presión de 126 sobre 78 y una albuminuria de 85. «Todavía no es normal», dijo, y había aprendido a leer su propia hoja. No es normal, pero es menos de la mitad. Y con el potasio en 4,5, el médico todavía tiene la finerenona como siguiente paso.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 1,
      titulo: 'El examen que se olvida',
      alt: 'En un año, 89,5 de cada 100 adultos con diabetes tipo 2 tuvieron la filtración y 52,9 tuvieron la albúmina en orina.',
      eje: 'Personas con el examen en un año, de cada 100',
      barras: [
        { etiqueta: 'Filtración (creatinina en sangre)', valor: 89.5, rotulo: '89,5 %', tono: 'bien' },
        { etiqueta: 'Albúmina en orina', valor: 52.9, rotulo: '52,9 %', tono: 'alerta' },
      ],
      nota: 'Son datos de Estados Unidos. En Colombia la enfermedad renal también aparece poco en los registros, como viste al empezar la unidad.',
      fuente: 'elaborado con datos de 513.165 adultos de 24 organizaciones de salud [3].',
    },
    {
      tipo: 'flujo', despuesDe: 2,
      titulo: 'Qué hacer con los exámenes del riñón',
      alt: 'Primero se confirma que estén los dos exámenes del último año, después se mira si alguno está alterado y por último si la alteración duró tres meses o más.',
      inicio: 'Una persona con diabetes tipo 2 te muestra sus exámenes',
      preguntas: [
        {
          pregunta: '¿Tiene filtración y albúmina en orina del último año?',
          respuestas: [
            { cuando: 'Falta una', hacer: 'Pídele que lleve la muestra o que solicite la orden. Anota la fecha.', tono: 'alerta' },
            { cuando: 'Están las dos', hacer: 'Mira los valores.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿La TFG es menor de 60 o la albuminuria es de 30 o más?',
          respuestas: [
            { cuando: 'Ninguna', hacer: 'Repetir los dos exámenes en un año.', tono: 'bien' },
            { cuando: 'Alguna', hacer: 'Busca un examen anterior para comparar.', tono: 'alerta', sigue: true },
          ],
        },
        {
          pregunta: '¿Sigue alterada en otra muestra, con tres meses o más de diferencia?',
          respuestas: [
            { cuando: 'No se sabe', hacer: 'Repetir entre los 3 y los 6 meses. Todavía no es un diagnóstico.', tono: 'alerta' },
            { cuando: 'Sí', hacer: 'Es enfermedad renal crónica. El médico inicia la protección y tú revisas cada dosis.', tono: 'alto' },
          ],
        },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Los cuatro apoyos y lo que pide cada uno',
      alt: 'Para losartán o enalapril, iSGLT2, finerenona y semaglutida: cuándo entra y qué se vigila.',
      columnas: ['Apoyo', 'Cuándo entra', 'Qué se vigila'],
      filas: [
        ['«Pril» o «sartán», nunca los dos', 'Hipertensión con albuminuria, hasta la dosis máxima tolerada [2]', 'Presión, creatinina y potasio'],
        ['iSGLT2', 'TFG de 20 o más, aunque la glucosa esté en la meta [2]', 'Hidratación, hongos genitales, días de enfermedad'],
        ['Finerenona', 'Albuminuria que persiste, TFG de 25 o más, potasio normal [2]', 'Potasio a las 4 semanas; se detiene si pasa de 5,5'],
        ['Semaglutida semanal', 'Diabetes tipo 2 con enfermedad renal [9]', 'Vómito y deshidratación al subir la dosis'],
      ],
      nota: 'La estatina también hace parte del plan, porque el corazón es el riesgo más frecuente de estas personas. La viste en la clase anterior.',
    },
    {
      tipo: 'esquema', despuesDe: 4,
      titulo: 'Por qué baja la filtración y no es malo',
      alt: 'En la diabetes el filtro trabaja con demasiada presión y se rompe. El tratamiento baja esa presión, la filtración cae un poco al inicio y después se pierde más despacio.',
      origen: 'Empieza el losartán o el iSGLT2',
      nodos: [
        { dibujo: 'vaso', titulo: 'Menos presión en el filtro', efecto: 'Era la que lo rompía', texto: 'La diabetes hace trabajar al filtro forzado, como un motor en alta todo el día.', tono: 'normal' },
        { dibujo: 'rinon', titulo: 'Cuela un poco menos', efecto: 'La TFG baja al inicio', texto: 'Con un iSGLT2, de 3 a 5 puntos en las primeras semanas [10].', tono: 'alerta' },
        { dibujo: 'rinon', titulo: 'El filtro se conserva', efecto: 'Menos albúmina en la orina', texto: 'Con los años, la función se pierde más despacio.', tono: 'bien' },
      ],
      resultado: 'Un escalón pequeño al comienzo a cambio de una pendiente más suave.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Antidiabéticos según la filtración',
      alt: 'Uso de metformina, iSGLT2, sitagliptina, linagliptina, agonistas de GLP-1, glibenclamida e insulina con TFG de 45 a 59, de 30 a 44 y menor de 30.',
      columnas: ['Medicamento', 'TFG 45 a 59', 'TFG 30 a 44', 'TFG menor de 30'],
      filas: [
        ['Metformina', 'Bajar si hay riesgo de acidosis láctica', 'Máximo 1.000 mg al día', 'No usar [2]'],
        ['iSGLT2', 'Sí', 'Sí; baja menos la glucosa', 'Se inicia hasta 20 y se continúa si ya lo toma [2]'],
        ['Sitagliptina', '100 mg', '50 mg', '25 mg'],
        ['Linagliptina', '5 mg', '5 mg', '5 mg'],
        ['Liraglutida, semaglutida, dulaglutida', 'Sin ajuste', 'Sin ajuste', 'Sin ajuste; cuidado con el vómito [12]'],
        ['Glibenclamida', 'No se recomienda', 'No se recomienda', 'No se recomienda [12]'],
        ['Insulina', 'Dosis habitual, con control', 'Suele necesitar menos', 'Necesita menos; riesgo de hipoglucemia'],
      ],
      nota: 'Las dosis de sitagliptina son las de la clase sobre inhibidores de la DPP-4. La tabla sirve para detectar la dosis que no cuadra. El cambio lo ordena quien formula.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'El día del vómito',
      texto: 'Vómito, diarrea o no poder beber: se suspenden ese día la metformina y el iSGLT2, y se consulta. La insulina de base no se suspende sin hablar con el médico. Si con el iSGLT2 aparecen náusea, dolor de barriga y respiración agitada, es urgencias, aunque la glucosa no esté alta.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una mujer con diabetes tipo 2 diagnosticada hace un mes trae una TFG de 95. El médico le pidió albúmina en orina y ella pregunta si vale la pena. ¿Qué le dices?',
      opciones: [
        { texto: 'Que puede esperar cinco años, porque su diabetes es muy reciente.', correcta: false, retro: 'Los cinco años son para la diabetes tipo 1. En la tipo 2 se empieza el día del diagnóstico.' },
        { texto: 'Que no hace falta, porque una TFG de 95 descarta el daño del riñón.', correcta: false, retro: 'La TFG mide cuánto cuela, no si la malla está rota. Con 95 también puede haber albuminuria.' },
        { texto: 'Que sí, porque muestra un daño que la filtración todavía no ve.', correcta: true, retro: 'La diabetes tipo 2 suele llevar años cuando se descubre, y el daño puede estar desde ese día [2].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Un hombre toma losartán en dosis máxima y empagliflozina. Su albuminuria sigue en 180, con TFG de 48 y potasio de 5,6. El médico te pregunta por la finerenona. ¿Qué dato le señalas?',
      opciones: [
        { texto: 'El potasio, porque con 5,6 no se inicia todavía.', correcta: true, retro: 'Se necesita un potasio normal. En los estudios se pedía no pasar de 4,8 [2]. Primero se busca por qué está alto.' },
        { texto: 'La filtración, porque con 48 está contraindicada.', correcta: false, retro: 'El límite para iniciarla es 25. Con 48 se puede, empezando con la dosis baja.' },
        { texto: 'La empagliflozina, porque no se combinan entre sí.', correcta: false, retro: 'Sí se combinan. Juntas redujeron más la albuminuria que por separado [8].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'A las tres semanas de iniciar un iSGLT2, la TFG de una mujer pasa de 61 a 57. Se siente bien, no toma antiinflamatorios y el potasio es de 4,4. ¿Qué piensas?',
      opciones: [
        { texto: 'Que es un daño agudo y hay que retirar el medicamento.', correcta: false, retro: 'Cuatro puntos, sin síntomas y con potasio normal, es lo que se espera. Retirarlo le quita la protección.' },
        { texto: 'Que es la caída esperada y conviene seguir con control.', correcta: true, retro: 'Está dentro de los 3 a 5 puntos habituales [10]. Se repite el examen en la fecha que defina el médico.' },
        { texto: 'Que el laboratorio se equivocó y no hay que mirar más.', correcta: false, retro: 'El cambio es real y tiene explicación. Ignorarlo también es un error: se sigue vigilando.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Conoce el tercer apoyo', texto: 'Es el más nuevo de los cuatro. Mira en su ficha las dosis según la filtración y las interacciones que suben el potasio.', boton: 'Ver finerenona', ruta: '/vademecum/finerenona' },
    { titulo: 'Resuelve un caso de riñón', texto: 'Practica el tamizaje, la protección y el ajuste de dosis con una persona distinta a Edgar.', boton: 'Abrir el caso', ruta: '/casos-clinicos/enfermedad-renal-cronica' },
  ],
  ejemploResuelto: {
    titulo: 'La fórmula de Blanca, renglón por renglón',
    enunciado: 'Blanca tiene 68 años y diabetes tipo 2. Su creatinina es de 1,5 mg/dL, lo que da una TFG de 38, igual que hace cinco meses. Albuminuria de 60. Toma metformina de 850 mg tres veces al día, sitagliptina de 100 mg y losartán de 50 mg. Presión de 128 sobre 76 y potasio de 4,6. Su HbA1c es de 7,1 %.',
    pasos: [
      { titulo: 'Confirma el diagnóstico', accion: 'TFG de 38 en dos muestras con **cinco meses** de diferencia: es enfermedad renal crónica.', porque: 'Se necesitan al menos tres meses. Aquí se cumplen, y la albuminuria lo refuerza.' },
      { titulo: 'Suma la metformina', accion: '850 × 3 = **2.550 mg al día**. El máximo para su TFG es 1.000 mg.', porque: 'Entre 30 y 44 la dosis se reduce a 1.000 mg al día [2]. Toma más del doble.' },
      { titulo: 'Mira la sitagliptina', accion: 'Le corresponden **50 mg**, no 100.', porque: 'Sale por la orina, y por debajo de 45 se usa la mitad. La linagliptina sería otra salida, sin ajuste.' },
      { titulo: 'Busca lo que falta', accion: 'No tiene **iSGLT2**, y el losartán está en la mitad de la dosis habitual.', porque: 'Con TFG de 38 se puede iniciar, aunque su HbA1c esté bien [2]. Se propone por el riñón.' },
      { titulo: 'Ordena los cambios', accion: 'Primero bajar la metformina. Después iniciar el iSGLT2, con creatinina y potasio al mes. El losartán, en otro momento.', porque: 'La metformina en exceso es un riesgo de hoy. Si cambias todo junto, no sabrás qué movió la creatinina.' },
    ],
    conclusion: 'Blanca tenía la glucosa bien y tres renglones por corregir. Al médico le llegan en una nota corta: TFG de 38 confirmada, metformina 2.550 mg, sitagliptina 100 mg, sin iSGLT2.',
  },
  practica: {
    titulo: 'Tres hojas sobre el mostrador', objetivo: [2, 4],
    enunciado: 'Es lunes y recibes tres resultados. **Irma**, 54 años: TFG de 77 y albuminuria de 45, la primera de su vida. **Hernando**, 63 años: empezó empagliflozina hace un mes y su TFG pasó de 52 a 48, con potasio de 4,3. **Noemí**, 66 años: toma enalapril e hidroclorotiazida, y su creatinina pasó de 1,0 a 1,5 en dos semanas. Le duele la rodilla desde principios de mes.',
    preguntas: [
      '¿A quién atiendes primero y por qué?',
      '¿Cuánto cambió, en porcentaje, la TFG de Hernando y la creatinina de Noemí?',
      '¿Qué le dices a cada uno?',
    ],
    pistas: [
      'Para el porcentaje, divide el cambio entre el valor de partida.',
      'Uno de los tres solo tiene una sospecha. Otro tiene un efecto esperado.',
      'Noemí tiene un diurético, un «pril» y un dolor nuevo. ¿Qué se toma para el dolor?',
    ],
    solucion: [
      '**Primero, Noemí.** Su creatinina subió un 50 %: 0,5 dividido entre 1,0. Pasa del 30 % que obliga a detenerse y revisar [11]. Su TFG cayó de 62 a 38.',
      '**Pregúntale por la rodilla.** Diurético, enalapril y un antiinflamatorio son el trío que conociste al empezar esta unidad. Si lo está tomando, que lo deje, y que la vean hoy mismo con potasio.',
      '**Hernando sigue igual.** Bajó 4 puntos de 52, cerca de un 8 %. Es la caída esperada con un iSGLT2 [10]. Felicítalo por hacerse el examen y dale la fecha del siguiente.',
      '**Irma repite.** Una albuminuria de 45 es una sospecha. Se confirma con otra muestra entre los 3 y los 6 meses [2]. No le digas que está enferma, pero no la dejes ir sin fecha.',
      'Si pusiste a Hernando primero por el susto de la TFG, vuelve a los porcentajes. Ellos ordenan la fila.',
    ],
  },
  caso: {
    titulo: 'Germán y el plato de mariscos', objetivo: [5],
    contexto: 'Germán tiene 70 años, diabetes tipo 2 y una TFG de 43. Toma metformina de 500 mg dos veces al día, dapagliflozina, losartán y furosemida. Hace dos días comió mariscos y desde entonces vomita. No retiene ni el agua y orina muy poco. Su hija llama a la farmacia: la glucosa está en 148 y quiere saber si le sigue dando los medicamentos.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que siga con todo, porque la glucosa de 148 demuestra que lo tiene controlado.', correcta: false, retro: 'La glucosa no mide el riñón ni la hidratación. Con dapagliflozina puede haber cetoacidosis con una glucosa así.' },
      { texto: 'Que le dé suero en sorbos y lo observe en casa otros dos días.', correcta: false, retro: 'Ya lleva dos días, no retiene líquidos y casi no orina. Otros dos días pueden costarle el riñón.' },
      { texto: 'Que lo lleve hoy a urgencias, sin metformina ni dapagliflozina, y con la lista de lo que toma.', correcta: true, retro: 'Está deshidratado, con riesgo de daño agudo y de cetoacidosis. Esos dos se suspenden en los días de enfermedad [2]. El losartán y la furosemida también los decide el médico hoy.' },
      { texto: 'Que suspenda todos los medicamentos y llame cuando vuelva a comer con normalidad.', correcta: false, retro: 'Acierta en parar algunos, pero lo deja solo en casa cuando ya hay señales de gravedad.' },
    ],
  },
  errores: [
    { error: 'Decir que el riñón está bien porque la creatinina salió normal.', correccion: 'Falta la albúmina en orina. Puede haber daño con una TFG de 88, como en Edgar.' },
    { error: 'Dar el diagnóstico con una sola muestra.', correccion: 'La albuminuria varía mucho. Se confirma con otra muestra y con al menos tres meses de alteración [2].' },
    { error: 'Retirar el iSGLT2 porque la TFG bajó cuatro puntos.', correccion: 'Es la caída esperada. Se vigila y se continúa, salvo deshidratación o una subida grande de la creatinina [10].' },
    { error: 'Retirar el iSGLT2 porque ya no baja la glucosa.', correccion: 'Con TFG baja pierde ese efecto y conserva la protección del riñón y del corazón [2].' },
    { error: 'Dejar el losartán en la dosis del primer día durante años.', correccion: 'Con albuminuria se sube hasta la dosis máxima que la persona tolere, con control de presión, creatinina y potasio [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos exámenes del riñón necesita cada año una persona con diabetes?', respuesta: 'La filtración, que se calcula con la creatinina, y la albúmina en orina. Una dice cuánto trabaja el riñón y la otra si está dañado.' },
    { objetivo: 2, pregunta: '¿Cuánto tiempo debe durar la alteración para hablar de enfermedad renal crónica?', respuesta: 'Al menos tres meses, confirmada con otra muestra.' },
    { objetivo: 3, pregunta: '¿Desde qué TFG se puede iniciar un iSGLT2 y desde cuál la finerenona?', respuesta: 'El iSGLT2, desde 20. La finerenona, desde 25, con potasio normal y albuminuria que persiste.' },
    { objetivo: 4, pregunta: '¿Qué aumento de la creatinina obliga a revisar un losartán recién iniciado?', respuesta: 'Más del 30 %. Antes de culparlo se pregunta por antiinflamatorios, diuréticos y deshidratación.' },
    { objetivo: 5, pregunta: '¿Qué dosis máxima de metformina corresponde a una TFG de 38?', respuesta: 'Mil miligramos al día. Por debajo de 30 se suspende.' },
  ],
  mapa: {
    centro: 'Diabetes y riñón',
    ramas: [
      { titulo: 'Dos hojas al año', icono: 'FileSearch', nodos: ['TFG: cuánto cuela', 'Albuminuria: si la malla está rota', 'Desde el diagnóstico en la tipo 2'] },
      { titulo: 'Confirmar', icono: 'Repeat', nodos: ['TFG menor de 60 o albuminuria de 30 o más', 'Otra muestra entre 3 y 6 meses', 'Tres meses de duración'] },
      { titulo: 'Cuatro apoyos', icono: 'ShieldCheck', nodos: ['Losartán o enalapril, a dosis máxima', 'iSGLT2 desde TFG 20', 'Finerenona si persiste la albuminuria', 'Semaglutida semanal'] },
      { titulo: 'Caída esperada', icono: 'Activity', nodos: ['3 a 5 puntos con iSGLT2', 'Más de 30 % de creatinina: revisar', 'Buscar antiinflamatorio y deshidratación'] },
      { titulo: 'Dosis', icono: 'Calculator', nodos: ['Metformina: 1.000 mg entre 30 y 44', 'Glibenclamida: no', 'Plan escrito para los días de enfermedad'] },
    ],
  },
  resumen: [
    'Cada año, dos exámenes: filtración y albúmina en orina. El segundo es el que se olvida.',
    'Un resultado alterado es una sospecha. Tres meses de alteración confirman la enfermedad renal crónica.',
    'Protegen el riñón el losartán o el enalapril a dosis máxima, el iSGLT2, la finerenona y la semaglutida.',
    'La filtración baja un poco al comenzar. Si la creatinina sube más de un 30 %, se detiene el paso y se busca la causa.',
    'La metformina no pasa de 1.000 mg entre 30 y 44, y se suspende por debajo de 30. En los días de vómito también se suspende.',
  ],
  referencias: [
    { cita: 'Inker LA, Eneanya ND, Coresh J, Tighiouart H, Wang D, Sang Y, et al. New creatinine- and cystatin C-based equations to estimate GFR without race. N Engl J Med. 2021;385(19):1737-49.', url: 'https://doi.org/10.1056/NEJMoa2102953' },
    { cita: 'de Boer IH, Khunti K, Sadusky T, Tuttle KR, Neumiller JJ, Rhee CM, et al. Diabetes management in chronic kidney disease: a consensus report by the American Diabetes Association (ADA) and Kidney Disease: Improving Global Outcomes (KDIGO). Diabetes Care. 2022;45(12):3075-90.', url: 'https://doi.org/10.2337/dci22-0027' },
    { cita: 'Stempniewicz N, Vassalotti JA, Cuddeback JK, Ciemins E, Storfer-Isser A, Sang Y, et al. Chronic kidney disease testing among primary care patients with type 2 diabetes across 24 U.S. health care organizations. Diabetes Care. 2021;44(9):2000-9.', url: 'https://doi.org/10.2337/dc20-2715' },
    { cita: 'Folkerts K, Petruski-Ivleva N, Comerford E, Blankenburg M, Evers T, Gay A, et al. Adherence to chronic kidney disease screening guidelines among patients with type 2 diabetes in a US administrative claims database. Mayo Clin Proc. 2021;96(4):975-86.', url: 'https://doi.org/10.1016/j.mayocp.2020.07.037' },
    { cita: 'Yamanouchi M, Sawa N, Toyama T, Shimizu M, Oshima M, Yoshimura Y, et al. Trajectory of GFR decline and fluctuation in albuminuria leading to end-stage kidney disease in patients with biopsy-confirmed diabetic kidney disease. Kidney Int Rep. 2024;9(2):323-33.', url: 'https://doi.org/10.1016/j.ekir.2023.11.004' },
    { cita: 'Heerspink HJL, Stefánsson BV, Correa-Rotter R, Chertow GM, Greene T, Hou FF, et al. Dapagliflozin in patients with chronic kidney disease. N Engl J Med. 2020;383(15):1436-46.', url: 'https://doi.org/10.1056/NEJMoa2024816' },
    { cita: 'EMPA-KIDNEY Collaborative Group, Herrington WG, Staplin N, Agrawal N, Wanner C, Green JB, et al. Long-term effects of empagliflozin in patients with chronic kidney disease. N Engl J Med. 2025;392(8):777-87.', url: 'https://doi.org/10.1056/NEJMoa2409183' },
    { cita: 'Agarwal R, Green JB, Heerspink HJL, Mann JFE, McGill JB, Mottl AK, et al. Finerenone with empagliflozin in chronic kidney disease and type 2 diabetes. N Engl J Med. 2025;393(6):533-43.', url: 'https://doi.org/10.1056/NEJMoa2410659' },
    { cita: 'Perkovic V, Tuttle KR, Rossing P, Mahaffey KW, Mann JFE, Bakris G, et al. Effects of semaglutide on chronic kidney disease in patients with type 2 diabetes. N Engl J Med. 2024;391(2):109-21.', url: 'https://doi.org/10.1056/NEJMoa2403347' },
    { cita: 'Kraus BJ, Weir MR, Bakris GL, Mattheus M, Cherney DZI, Sattar N, et al. Characterization and implications of the initial estimated glomerular filtration rate \'dip\' upon sodium-glucose cotransporter-2 inhibition with empagliflozin in the EMPA-REG OUTCOME trial. Kidney Int. 2021;99(3):750-62.', url: 'https://doi.org/10.1016/j.kint.2020.10.031' },
    { cita: 'Schmidt M, Mansfield KE, Bhaskaran K, Nitsch D, Sørensen HT, Smeeth L, et al. Serum creatinine elevation after renin-angiotensin system blockade and long term cardiorenal risks: cohort study. BMJ. 2017;356:j791.', url: 'https://doi.org/10.1136/bmj.j791' },
    { cita: 'Davies MJ, Aroda VR, Bajaj M, ElSayed NA, Giorgino F, Green J, et al. Management of type 2 diabetes, 2026. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2027;70(1):60-116.', url: 'https://doi.org/10.1007/s00125-026-06855-7' },
  ],
  keywords: ['enfermedad renal crónica', 'nefropatía diabética', 'albuminuria', 'tasa de filtración glomerular', 'TFG', 'CKD-EPI', 'tamizaje renal', 'nefroprotección', 'losartán', 'enalapril', 'iSGLT2', 'dapagliflozina', 'empagliflozina', 'finerenona', 'semaglutida', 'metformina', 'hiperpotasemia', 'ajuste de dosis', 'días de enfermedad'],
};
