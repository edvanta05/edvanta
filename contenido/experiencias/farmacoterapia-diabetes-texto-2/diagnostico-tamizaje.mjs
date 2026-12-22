/**
 * Fuentes abiertas el 22-dic-2026.
 *
 * Texto completo en PubMed Central: Harreiter y Roden 2026 (guía austriaca, en alemán, entera;
 * de ahí salen los cortes, las condiciones de la muestra y los criterios de tamizaje, que toma
 * de la edición 2025 de la ADA), Davies 2027 (consenso ADA-EASD de 2026, tamizaje),
 * Acosta 2018 (tamizaje en Barranquilla y Juan Mina) y Alvis-Guzman 2024.
 * Solo el resumen: Nieto-Martínez 2017 (FINDRISC adaptado a Latinoamérica).
 *
 * NO se pudo abrir y por eso no se cita: Standards of Care de la ADA 2026, sección 2, ni la
 * Resolución 3280 de 2018. La clase no dice cada cuánto tamiza la norma colombiana.
 *
 * Donde las fuentes no dicen lo mismo:
 * - Punto de corte de FINDRISC: 13 o más en el estudio de Barranquilla; más de 10 en
 *   población y más de 12 a 14 en consulta para la versión latinoamericana.
 * - La guía austriaca pide el inhibidor de glucólisis en el tubo; muchos laboratorios
 *   colombianos separan rápido el suero. Se explica el porqué, sin exigir un tubo.
 *
 * Cálculos rehechos: 772 de 2.306 personas con prueba de tolerancia = 33,5 %, una de cada tres
 * (772 cumplía los criterios de ingreso al programa: glucosa alterada, no diabetes).
 * Las personas de los casos son inventadas.
 */
export default {
  titulo: 'Criterios diagnósticos de diabetes y prediabetes, y tamizaje',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. Un número en un papel puede cambiarle la vida a alguien. Por eso hoy vamos despacio con los números: cuáles hacen el diagnóstico, cuáles solo avisan y cuáles mienten. Al terminar podrás leer un resultado de glucosa sin asustar a nadie y sin dejar pasar a nadie.' },
  objetivo: 'El objetivo de esta clase es que leas los exámenes de glucosa como se deben leer: con el corte correcto, sabiendo cuándo repetirlos y cuándo no creerles.',
  gancho: {
    titulo: '¿Entonces tengo o no tengo?',
    texto: 'Hugo tiene 45 años y maneja un bus en Bucaramanga. En una jornada de salud de la empresa le tomaron dos exámenes. La glucosa en ayunas salió en 117. La hemoglobina glicosilada, en 6,7 %. Un compañero le dijo que eso no es nada. Su esposa buscó en internet y ya le escondió el pan. Hugo te pone la hoja en la mano y te hace la pregunta más directa del mundo: «¿Entonces tengo diabetes o no tengo?». Un número dice que sí. El otro dice que todavía no.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Profesional de bata blanca enseña a un grupo de personas adultas, con un pastillero semanal en la mano.',
      pie: 'Una jornada de salud sirve para encontrar a quién hacerle el examen. El diagnóstico viene después, en el laboratorio.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/globulos-rojos-con-forma-de-hoz.webp', ancho: 750, alto: 748,
      alt: 'Sangre al microscopio. Un círculo rojo encierra un glóbulo rojo alargado y curvo, y unas puntas de flecha señalan glóbulos pequeños.',
      pie: 'Sangre vista al microscopio. El círculo rojo encierra un glóbulo con forma de hoz; las puntas de flecha, glóbulos más pequeños de lo normal. Es de una mujer de 59 años que heredó dos alteraciones de la hemoglobina. En casos así, la glicosilada puede salir más baja de lo real, y el diagnóstico se hace con glucosa.',
      credito: { fuente: 'Chuquimarca B, Carrión C, Matosas V, et al. Cureus. 2025;17(9):e92353, figura 1', url: 'https://doi.org/10.7759/cureus.92353', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/acantosis-nigricans-cuello-y-axila.webp', ancho: 800, alto: 300,
      alt: 'Dos fotos de piel. A la izquierda, la nuca; a la derecha, una axila. Unas flechas señalan zonas oscuras y gruesas.',
      pie: 'Acantosis nigricans en la nuca y en la axila de una mujer de 31 años. Sigue las flechas: la piel se ve oscura, gruesa y aterciopelada. No es mugre y no se quita con jabón. Suele acompañar a la resistencia a la insulina. No diagnostica diabetes, pero es una buena razón para medir la glucosa.',
      credito: { fuente: 'Basu P, Cohen PR. Cureus. 2019;11(1):e3956, figura 2', url: 'https://doi.org/10.7759/cureus.3956', licencia: 'CC BY 3.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Un glucómetro de la farmacia marca 210 mg/dL en alguien que acaba de almorzar y se siente bien. ¿Ya tiene diabetes?',
      respuesta: 'Todavía no se puede decir. Es una alarma seria, y hay que confirmarla pronto en el laboratorio. El glucómetro sirve para controlar una diabetes ya conocida, no para diagnosticarla.',
    },
    {
      pregunta: '¿Por qué crees que casi siempre se pide repetir el examen?',
      respuesta: 'Porque cualquier examen varía de un día a otro, y el diagnóstico es para toda la vida. La excepción es cuando la glucosa está muy alta y hay síntomas claros: ahí no se espera.',
    },
  ],
  objetivos: [
    'Aplicar los cortes de diabetes y de prediabetes a cada examen.',
    'Decidir si un resultado basta o si hay que repetir, y cuál.',
    'Reconocer cuándo la hemoglobina glicosilada no es confiable.',
    'Identificar a quién se le debe ofrecer el tamizaje y con qué frecuencia.',
    'Explicar un resultado de prediabetes sin alarmar y sin restarle importancia.',
  ],
  conceptos: [
    { icono: 'Clock', termino: 'Glucosa en ayunas', definicion: 'Glucosa en sangre de la vena, después de al menos ocho horas sin consumir calorías [1].' },
    { icono: 'Beaker', termino: 'Prueba de tolerancia a la glucosa', definicion: 'Se mide la glucosa, se toman 75 gramos de glucosa disueltos en agua y se vuelve a medir a las dos horas [1].' },
    { icono: 'Percent', termino: 'Hemoglobina glicosilada, HbA1c', definicion: 'Parte de la hemoglobina a la que se le pegó glucosa. Refleja el promedio de varias semanas y no necesita ayuno [1].' },
    { icono: 'Gauge', termino: 'Prediabetes', definicion: 'Glucosa por encima de lo normal, sin llegar al corte de diabetes. Indica riesgo, y ese riesgo se puede bajar [1].' },
    { icono: 'Search', termino: 'Tamizaje', definicion: 'Buscar la enfermedad en personas sin síntomas que tienen razones para estar en riesgo [1,2].' },
  ],
  mapa: {
    centro: '¿Tiene o no tiene diabetes?',
    ramas: [
      { titulo: 'Los exámenes', icono: 'TestTube', nodos: ['Ayunas: 126 mg/dL', 'Dos horas: 200 mg/dL', 'HbA1c: 6,5 %'] },
      { titulo: 'Confirmar', icono: 'Repeat', nodos: ['Repetir el que salió alto', 'Dos exámenes distintos altos: basta', 'Síntomas y 200: basta'] },
      { titulo: 'Desconfiar', icono: 'AlertTriangle', nodos: ['Anemia', 'Embarazo', 'Transfusión reciente'] },
      { titulo: 'Buscar', icono: 'Users', nodos: ['Desde los 35 años', 'Sobrepeso y otro riesgo', 'Diabetes en el embarazo'] },
    ],
  },
  secciones: [
    {
      titulo: 'Tres exámenes y un corte para cada uno',
      parrafos: [
        'La glucosa se puede mirar de tres maneras. Una es la foto de la mañana: la **glucosa en ayunas**. Otra es una prueba de esfuerzo, en la que se toma glucosa y se espera a ver qué pasa: la **prueba de tolerancia**. Y la tercera es el resumen de varias semanas: la **hemoglobina glicosilada**.',
        'Cada una tiene su corte. En ayunas, 126 miligramos o más hablan de diabetes. A las dos horas de la prueba, 200 o más. En la glicosilada, 6,5 % o más [1]. Son tres números. Vale la pena saberlos de memoria, porque te los van a preguntar toda la vida.',
        '¿De dónde salieron? No los inventaron para molestar. En el caso de la glicosilada, a partir de 6,5 % empieza a aumentar una lesión que se puede ver: el **daño de la retina** [1]. El corte marca el punto donde la glucosa comienza a dejar huella.',
        'Entre lo normal y la diabetes hay una franja: la **prediabetes**. En ayunas va de 100 a 125. A las dos horas, de 140 a 199. En la glicosilada, de 5,7 a 6,4 % [1]. Con eso ya puedes leer la hoja de Hugo. Su ayunas de 117 cae en prediabetes. Su glicosilada de 6,7 % cae en diabetes. Ninguna de las dos está mal hecha. Miran cosas diferentes.',
      ],
    },
    {
      titulo: 'Un resultado solo casi nunca alcanza',
      parrafos: [
        'La regla general es sencilla: si la persona **no tiene síntomas**, hace falta un segundo resultado alto. Puede ser el mismo examen repetido otro día. O pueden ser dos exámenes distintos, y si los dos pasan el corte, el diagnóstico queda hecho [1].',
        '¿Y cuando se contradicen, como le pasó a Hugo? Entonces se repite **el que salió alto** [1]. En su caso, la glicosilada. No se repite el que dio menos, ni se saca un promedio, ni se escoge el que más nos gusta. Si la segunda glicosilada vuelve a dar 6,5 % o más, tiene diabetes, aunque su ayunas siga en 117.',
        'Hay una excepción importante. Alguien llega con mucha sed, orina a toda hora y ha perdido peso. Le toman una glucosa en cualquier momento del día y marca 200 o más. Ahí **no se repite nada** [1]. Esa persona ya tiene el diagnóstico y necesita atención ese mismo día. Esperar a un segundo examen puede ser peligroso, sobre todo si es una diabetes tipo 1.',
        'Fíjate en lo útil que resulta esto en el servicio farmacéutico. Muchas personas guardan una hoja con un solo número alto de hace meses. Nadie les explicó que faltaba el segundo. Tú puedes ser quien cierre ese círculo.',
      ],
    },
    {
      titulo: 'Cuando la glicosilada miente',
      parrafos: [
        'La glicosilada tiene una ventaja enorme: no pide ayuno. Pero depende de algo que no es la glucosa. Depende de cuánto **viven los glóbulos rojos**. Mientras más tiempo circulan, más glucosa se les pega. Si viven menos, alcanzan a pegarse menos.',
        'De ahí salen sus trampas. Con una anemia por falta de hierro sin tratar, los glóbulos son más viejos y el resultado puede salir **falsamente alto**. Cuando hay sangrado, transfusión, embarazo, diálisis o una hemoglobina heredada distinta, los glóbulos se renuevan más rápido, y puede salir **falsamente bajo** [1].',
        '¿Qué se hace entonces? Se deja la glicosilada a un lado y se diagnostica con glucosa. Una pista muy práctica es la incoherencia. Si las glucosas y la glicosilada cuentan historias muy distintas, sospecha del glóbulo rojo antes que de la persona.',
        'En Hugo había que descartarlo. Le preguntas si ha tenido anemia, si donó sangre, si le han hecho una transfusión. Dice que no. Así que su 6,7 % es creíble, y vale la pena repetirlo.',
      ],
    },
    {
      titulo: 'Una muestra bien tomada',
      parrafos: [
        'Un examen excelente con una muestra mal tomada es un mal examen. Y muchas de las fallas ocurren **antes de llegar al laboratorio**. Por eso conviene que las conozcas.',
        'Ayuno quiere decir ocho horas sin calorías. El tinto con panela las tiene. El jugo también. El agua, no. Si la persona tuvo una infección fuerte esa semana, o está tomando un glucocorticoide, el número puede subir sin que eso sea una diabetes para siempre [1]. Se anota y se avisa.',
        'Luego está el tubo. Las células de la sangre siguen vivas y **siguen comiendo glucosa** mientras esperan. Si la muestra se queda horas en una mesa, el resultado baja solo [1]. Por eso se usan tubos que frenan ese consumo, o se separa el plasma enseguida.',
        'La prueba de tolerancia también tiene su preparación. Tres días comiendo normal, con suficientes harinas, y ayuno la noche anterior. Durante las dos horas la persona se queda sentada y no fuma [1]. Quien pasó una semana sin harinas para «salir bien» puede salir peor.',
        '¿Y el glucómetro? Es muy valioso para quien ya tiene diabetes. Para diagnosticar, no se usa [1].',
      ],
    },
    {
      titulo: 'Buscar antes de que duela',
      parrafos: [
        'La diabetes tipo 2 puede pasar años sin avisar. Por eso se busca. ¿A quién? El consenso de 2026 es claro: a todas las personas **desde los 35 años**. Y antes, a los adultos con sobrepeso u obesidad que tengan algún otro riesgo [2].',
        'Esos riesgos los ves todos los días. Un papá, una mamá o un hermano con diabetes. Presión alta. Triglicéridos altos. Una vida muy quieta. Ovario poliquístico. Haber tenido diabetes en un embarazo. O esas manchas oscuras y aterciopeladas en el cuello, que mucha gente cree que son mugre [1].',
        'Si todo sale normal, se repite más o menos cada tres años. Si sale prediabetes, **cada año** [1].',
        'También se puede empezar sin una gota de sangre. En Barranquilla y Juan Mina, un equipo usó un cuestionario de ocho preguntas llamado FINDRISC. Lo respondieron más de catorce mil personas, y una de cada tres salió con riesgo alto. A quienes aceptaron, les hicieron la prueba de tolerancia [3]. Mira el orden: primero preguntas, después laboratorio. Si usas ese cuestionario, busca la versión para Latinoamérica, porque la cintura que marca riesgo aquí no es la misma de Finlandia [4].',
        'Pero ese estudio dejó una lección incómoda. De las personas con riesgo alto, **menos de la mitad** aceptó hacerse la prueba [3]. Preguntar es la parte fácil. Lo difícil es que lleguen al examen. Ahí una explicación tuya puede hacer la diferencia.',
      ],
    },
    {
      titulo: 'Qué decirle a quien está en la franja del medio',
      parrafos: [
        'La palabra prediabetes asusta a unos y tranquiliza demasiado a otros. Ninguno de los dos extremos ayuda. Yo la explicaría así: «Su cuerpo está avisando a tiempo. Todavía no es diabetes, y hay bastante por hacer».',
        'Y es cierto. En dos ensayos grandes, los programas de alimentación, ejercicio y pérdida de peso redujeron el paso a diabetes **en más de la mitad** [1]. No fueron dietas de hambre. La meta era bajar entre el cinco y el diez por ciento del peso y moverse con regularidad.',
        'La metformina también se puede considerar, sobre todo en personas menores de 60 años con obesidad importante, con glicosilada desde 6,0 % o con antecedente de diabetes gestacional [1]. Es una decisión médica. No reemplaza los hábitos.',
        'Volvamos a Hugo. ¿Qué le respondes? «Todavía no se lo puedo asegurar. Uno de sus exámenes pasó el límite y ese es el que hay que repetir. Le escribo cuál es, para que lo pida esta semana». Y le devuelves el pan a la mesa, con medida. Diez días después volvió con la segunda glicosilada: 6,6 %. Ahora sí. **Tiene diabetes**, la encontró temprano y sin una sola complicación. Para eso sirve hacer bien la pregunta.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Los cortes que hay que saber',
      alt: 'Hay diabetes desde 126 en ayunas, 200 a las dos horas o 6,5 % de hemoglobina glicosilada; por debajo está la franja de prediabetes.',
      columnas: ['Examen', 'Normal', 'Prediabetes', 'Diabetes'],
      filas: [
        ['Glucosa en ayunas', 'Menos de 100 mg/dL', '100 a 125 mg/dL', '**126 mg/dL o más**'],
        ['Glucosa a las dos horas de 75 g', 'Menos de 140 mg/dL', '140 a 199 mg/dL', '**200 mg/dL o más**'],
        ['Hemoglobina glicosilada', 'Menos de 5,7 %', '5,7 a 6,4 %', '**6,5 % o más**'],
        ['Glucosa a cualquier hora, con síntomas', 'No aplica', 'No aplica', '**200 mg/dL o más**'],
      ],
      nota: 'Sin síntomas, el resultado de diabetes se confirma con un segundo examen. En el embarazo se usan otros cortes.',
      fuente: 'Harreiter y Roden [1].',
    },
    {
      tipo: 'flujo', despuesDe: 2,
      titulo: '¿Ya se puede decir que es diabetes?',
      alt: 'Con síntomas y glucosa de 200 o más, el diagnóstico está hecho; sin síntomas se necesitan dos resultados altos.',
      preguntas: [
        { pregunta: '¿Hay sed, mucha orina o pérdida de peso, y una glucosa de 200 mg/dL o más?', respuestas: [
          { cuando: 'Sí', hacer: 'Es diabetes. Atención médica hoy, sin repetir.', tono: 'alto' },
          { cuando: 'No', hacer: 'Contar cuántos exámenes pasaron el corte.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Cuántos resultados pasaron el corte de diabetes?', respuestas: [
          { cuando: 'Dos', hacer: 'Es diabetes, sean del mismo examen en días distintos o de dos exámenes.', tono: 'alto' },
          { cuando: 'Uno', hacer: 'Repetir ese mismo examen, pronto.', tono: 'alerta' },
          { cuando: 'Ninguno', hacer: 'Mirar si está en la franja de prediabetes.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Está en la franja de prediabetes?', respuestas: [
          { cuando: 'Sí', hacer: 'Hábitos, revisión de presión y lípidos, y control cada año.', tono: 'normal' },
          { cuando: 'No', hacer: 'Repetir en unos tres años si hay riesgo.', tono: 'bien' },
        ] },
      ],
      fuente: 'Harreiter y Roden [1].',
    },
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'La glicosilada depende de la vida del glóbulo rojo',
      alt: 'Si los glóbulos rojos viven más, la hemoglobina glicosilada sale más alta de lo real; si viven menos, sale más baja.',
      origen: 'La misma glucosa en la sangre',
      nodos: [
        { icono: 'Clock', titulo: 'Glóbulos que duran más', efecto: 'Sale alta de más', texto: 'Anemia por falta de hierro, de vitamina B12 o de folato, sin tratar. También cuando falta el bazo [1].', tono: 'alto' },
        { icono: 'CheckCircle2', titulo: 'Glóbulos normales', efecto: 'Es confiable', texto: 'El resultado resume bien las últimas semanas [1].', tono: 'bien' },
        { icono: 'RefreshCw', titulo: 'Glóbulos que duran menos', efecto: 'Sale baja de más', texto: 'Sangrado, transfusión, embarazo, diálisis, anemia de células falciformes o talasemia [1].', tono: 'alerta' },
      ],
      resultado: 'Si hay una de estas condiciones, el diagnóstico se hace con glucosa en sangre.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Un glucómetro no hace diagnósticos',
      texto: 'Ni para decir que sí, ni para decir que no. Si alguien se midió en casa y le salió alto, la frase correcta es: «Hay que confirmarlo con sangre de la vena, en el laboratorio».',
    },
    {
      tipo: 'grafico', despuesDe: 5,
      titulo: 'De la encuesta al examen: por dónde se pierde la gente',
      alt: 'De 14.193 personas encuestadas en Barranquilla y Juan Mina, 4.915 tenían riesgo alto y solo 2.306 llegaron a la prueba de laboratorio.',
      eje: 'Número de personas en cada paso',
      barras: [
        { etiqueta: 'Respondieron el cuestionario', valor: 14193, rotulo: '14.193', tono: 'normal' },
        { etiqueta: 'Riesgo alto, 13 puntos o más', valor: 4915, rotulo: '4.915', tono: 'alerta' },
        { etiqueta: 'Aceptaron la prueba de tolerancia', valor: 2306, rotulo: '2.306', tono: 'alto' },
      ],
      nota: 'Fue un programa de prevención en una sola región. No dice cuánta diabetes hay en Colombia.',
      fuente: 'Acosta y colaboradores [3].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Doña Inés, sin síntomas, tiene una glucosa en ayunas de 131 mg/dL y una glicosilada de 6,8 %, tomadas el mismo día. ¿Qué falta para el diagnóstico?',
      opciones: [
        { texto: 'Repetir los dos exámenes en tres meses.', correcta: false, retro: 'No hace falta esperar. Son dos exámenes distintos y los dos pasaron el corte.' },
        { texto: 'Una prueba de tolerancia para salir de dudas.', correcta: false, retro: 'No hay duda que resolver: los dos resultados dicen lo mismo. Sería una molestia sin ganancia.' },
        { texto: 'Nada: dos exámenes diferentes ya lo confirman.', correcta: true, retro: 'Así es. La confirmación puede ser el mismo examen repetido o dos distintos por encima del corte.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una mujer con sangrado menstrual abundante recibe hierro desde hace un mes. Su glicosilada es de 5,5 % y sus glucosas en ayunas, de 128 y 133. ¿A quién le crees?',
      opciones: [
        { texto: 'A las glucosas, porque sus glóbulos rojos se están renovando.', correcta: true, retro: 'El sangrado y el tratamiento con hierro llenan la sangre de glóbulos jóvenes. La glicosilada baja sin que baje la glucosa.' },
        { texto: 'A la glicosilada, porque resume varias semanas de glucosa.', correcta: false, retro: 'Las resume cuando el glóbulo rojo vive lo normal. Aquí no es el caso.' },
        { texto: 'A ninguna: hay que esperar a que termine el tratamiento.', correcta: false, retro: 'Las glucosas en ayunas siguen siendo válidas, y ya hay dos por encima de 126. No hay que esperar para actuar.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿A cuál de estas personas le ofrecerías primero un examen de glucosa?',
      opciones: [
        { texto: 'Mujer de 24 años, peso normal, sin antecedentes y muy activa.', correcta: false, retro: 'Hoy no tiene razones para el tamizaje. Si más adelante se embaraza, se le hará el examen de esa etapa.' },
        { texto: 'Hombre de 31 años con obesidad, presión alta y mamá con diabetes.', correcta: true, retro: 'Aún no tiene 35, pero suma obesidad y otros dos riesgos. No hay que esperar a la edad.' },
        { texto: 'Hombre de 50 años con diabetes desde hace seis, sin control reciente.', correcta: false, retro: 'Él ya está diagnosticado. Lo que necesita es seguimiento, no tamizaje.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'La diabetes del embarazo tiene sus propias reglas', texto: 'Se busca entre las semanas 24 y 28, con otra serie de cortes. Repásala con un caso.', boton: 'Abrir el caso', ruta: '/casos-clinicos/diabetes-gestacional' },
    { titulo: 'Practica con una persona recién diagnosticada', texto: 'Un caso completo de diabetes tipo 2, desde los exámenes hasta el plan.', boton: 'Resolver el caso', ruta: '/casos-clinicos/diabetes-tipo-2' },
  ],
  ejemploResuelto: {
    titulo: 'Cuatro hojas, cuatro respuestas',
    enunciado: 'En una tarde atiendes a cuatro personas con su resultado en la mano. Dalia, sin síntomas, con ayunas de 129. Pablo, sin síntomas, con glicosilada de 6,1 % y ayunas de 108. Luz Dary, que perdió seis kilos, tiene sed y le midieron 312 a las tres de la tarde. Y Samuel, en diálisis, con glicosilada de 5,9 %. ¿Qué le dices a cada uno?',
    pasos: [
      { titulo: 'Empieza por quien no puede esperar', accion: 'Luz Dary. Tiene síntomas claros y una glucosa de 312. Ya es diabetes, y necesita atención hoy.', porque: 'Con síntomas y 200 o más no se repite [1]. Además perdió peso: hay que pensar en falta de insulina.' },
      { titulo: 'Busca al que tiene un solo resultado alto', accion: 'Dalia. Su 129 pasa el corte de 126, pero está sola y sin síntomas. Se repite la glucosa en ayunas en los próximos días.', porque: 'Un resultado aislado puede variar. El segundo confirma o tranquiliza.' },
      { titulo: 'Reconoce la franja del medio', accion: 'Pablo. Sus dos resultados caen en prediabetes. No es diabetes. Tiene un plan por delante y un control cada año.', porque: 'La franja va de 5,7 a 6,4 % y de 100 a 125 mg/dL [1].' },
      { titulo: 'Desconfía de la glicosilada que no corresponde', accion: 'Samuel. En diálisis, ese 5,9 % puede estar bajo de más. Se le explica y se propone glucosa en sangre.', porque: 'En diálisis los glóbulos rojos se renuevan más rápido y el resultado pierde valor [1].' },
    ],
    conclusion: 'Cuatro hojas parecidas y cuatro conductas distintas: una urgencia, una repetición, un plan de prevención y un cambio de examen. El número se lee siempre junto a la persona.',
  },
  practica: {
    titulo: 'La jornada de salud del barrio', objetivo: [1, 4, 5],
    enunciado: 'Vas a apoyar una jornada en un barrio de Soledad. Tienes un glucómetro, un cuestionario de riesgo y dos horas. Llegan tres personas. Nury, de 38 años, tuvo diabetes en su último embarazo, hace cinco años, y nunca se volvió a medir. Fermín, de 57, marca 143 en el glucómetro; almorzó hace una hora. Y Daniela, de 27, tiene obesidad y manchas oscuras en el cuello, y le da pena hablar de eso.',
    preguntas: [
      '¿A quién le propones un examen de laboratorio y por qué?',
      '¿Qué le dices a Fermín sobre su 143?',
      '¿Cómo le hablas a Daniela de las manchas?',
    ],
    pistas: [
      'Repasa los riesgos: la edad, el embarazo, el peso y la piel.',
      'Una hora después de almorzar no es ayunas, y un glucómetro no diagnostica.',
      'Pide permiso, no señales la mancha en público y explica qué significa.',
    ],
    solucion: [
      '**A los tres.** Nury ya pasó los 35 y tuvo diabetes gestacional, así que se le pide control cada uno a tres años y lleva cinco sin hacerlo [1]. Fermín, por la edad. Daniela todavía no llega a los 35, pero suma obesidad y acantosis.',
      '**A Fermín:** «Ese número es después de almorzar y con un aparato que no sirve para diagnosticar. No me dice que tenga diabetes ni que no la tenga. Por su edad le conviene un examen en ayunas». Y se lo dejas escrito.',
      '**A Daniela,** aparte y sin afán: «¿Me permite contarle algo sobre la piel del cuello? No es falta de aseo. A veces aparece cuando el cuerpo necesita más insulina de lo normal. Vale la pena hacerse un examen». Muchas personas llevan años estregándose con piedra pómez.',
      'Si la jornada termina solo con números de glucómetro anotados en una lista, no sirvió. Sirve si cada persona sale sabiendo **qué examen pedir y cuándo**.',
    ],
  },
  caso: {
    titulo: 'Le salió bien, pero algo no cuadra', objetivo: [2, 3],
    contexto: 'Don Eliécer tiene 62 años y viene de Tumaco. Le dijeron de niño que tenía «rasgo de células falciformes». Su glicosilada salió en 5,6 % y le dijeron que no tenía nada. Trae dos glucosas en ayunas de laboratorio, de este mes: 134 y 139 mg/dL. No tiene síntomas.',
    pregunta: '¿Cuál es la mejor interpretación?',
    opciones: [
      { texto: 'No tiene diabetes, porque la glicosilada es el examen más completo y salió normal.', correcta: false, retro: 'Es el más cómodo, no el más completo. Con una hemoglobina distinta puede salir baja sin que la glucosa lo esté [1].' },
      { texto: 'Tiene prediabetes, porque un examen salió alto y el otro salió normal.', correcta: false, retro: 'Los resultados no se promedian. Y sus dos glucosas en ayunas pasan el corte de 126.' },
      { texto: 'Falta repetir la glicosilada en otro laboratorio antes de decir algo.', correcta: false, retro: 'Repetirla no cambia sus glóbulos rojos. Además ya hay dos glucosas válidas que alcanzan.' },
      { texto: 'Cumple criterios con las dos glucosas; la glicosilada no es confiable en él.', correcta: true, retro: 'Dos glucosas en ayunas de 126 o más, en días distintos, hacen el diagnóstico. Se avisa al médico, y su control futuro tampoco debería depender solo de la glicosilada.' },
    ],
  },
  errores: [
    { error: 'Promediar dos exámenes que no coinciden.', correccion: 'No se promedian. Se repite el que pasó el corte [1].' },
    { error: 'Decir «tiene el azúcar un poquito alta» cuando la ayunas es de 128.', correccion: 'Eso ya está en el rango de diabetes. Falta confirmarlo, y hay que decirlo así.' },
    { error: 'Usar la glicosilada para buscar diabetes en una mujer embarazada.', correccion: 'No sirve para eso. Se usa la prueba de tolerancia, entre las semanas 24 y 28 [1].' },
    { error: 'Dejar de comer harinas antes de la prueba de tolerancia.', correccion: 'Puede alterar el resultado. Hay que comer normal los tres días anteriores [1].' },
    { error: 'Llamar «diabetes» a la prediabetes para que la persona haga caso.', correccion: 'El susto dura poco. Explica que es un aviso a tiempo y qué puede hacer.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Desde qué glucosa en ayunas se habla de diabetes? ¿Y de prediabetes?', respuesta: 'De diabetes, desde 126 mg/dL. De prediabetes, entre 100 y 125 mg/dL.' },
    { objetivo: 1, pregunta: 'Una glicosilada de 6,2 %, ¿en qué categoría está?', respuesta: 'En prediabetes, que va de 5,7 a 6,4 %.' },
    { objetivo: 2, pregunta: 'Si la ayunas sale normal y la glicosilada sale en rango de diabetes, ¿qué se repite?', respuesta: 'La glicosilada, porque es la que pasó el corte. Antes hay que descartar algo que la altere.' },
    { objetivo: 2, pregunta: '¿Cuándo basta un solo resultado?', respuesta: 'Cuando hay síntomas claros, como sed, mucha orina y pérdida de peso, y la glucosa es de 200 mg/dL o más.' },
    { objetivo: 3, pregunta: 'Nombra tres situaciones en las que la glicosilada puede salir más baja de lo real.', respuesta: 'Sangrado, transfusión reciente, embarazo, diálisis, anemia de células falciformes o talasemia. Con tres basta.' },
    { objetivo: 4, pregunta: '¿Desde qué edad se tamiza a todas las personas?', respuesta: 'Desde los 35 años. Antes, si hay sobrepeso u obesidad con otro factor de riesgo.' },
    { objetivo: 5, pregunta: '¿Qué le dices a alguien con prediabetes?', respuesta: 'Que es un aviso a tiempo, que no es diabetes todavía, que bajar algo de peso y moverse reduce mucho el riesgo, y que se controle cada año.' },
  ],
  resumen: [
    'Diabetes: **126** en ayunas, **200** a las dos horas o **6,5 %** de glicosilada.',
    'Sin síntomas se necesitan **dos resultados altos**. Si se contradicen, se repite el que pasó el corte.',
    'Con sed, mucha orina, pérdida de peso y 200 o más, **no se repite**: se atiende hoy.',
    'La glicosilada falla cuando el **glóbulo rojo** vive más o menos de lo normal. Ahí manda la glucosa.',
    'Se busca desde los **35 años**, y antes si hay sobrepeso y otro riesgo. Lo más difícil es que la persona llegue al examen.',
  ],
  referencias: [
    { cita: 'Harreiter J, Roden M. Diabetes mellitus—Definition, Klassifikation, Diagnose, Screening und Prävention (Update 2026). Wien Klin Wochenschr. 2026;138(Suppl 4):76-86.', url: 'https://doi.org/10.1007/s00508-025-02627-2' },
    { cita: 'Davies MJ, Aroda VR, Bajaj M, ElSayed NA, Giorgino F, Green J, et al. Management of type 2 diabetes, 2026. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2027;70(1):60-116.', url: 'https://doi.org/10.1007/s00125-026-06855-7' },
    { cita: 'Acosta T, Barengo NC, Arrieta A, Ricaurte C, Tuomilehto JO. A demonstration area for type 2 diabetes prevention in Barranquilla and Juan Mina (Colombia). Medicine (Baltimore). 2018;97(1):e9285.', url: 'https://doi.org/10.1097/MD.0000000000009285' },
    { cita: 'Nieto-Martínez R, González-Rivas JP, Aschner P, Barengo NC, Mechanick JI. Transculturalizing diabetes prevention in Latin America. Ann Glob Health. 2017;83(3-4):432-43.', url: 'https://doi.org/10.1016/j.aogh.2017.07.001' },
  ],
  keywords: [
    'criterios diagnósticos de diabetes', 'prediabetes', 'HbA1c 6,5', 'glucosa en ayunas 126', 'FINDRISC Colombia',
    'tamizaje de diabetes', 'hemoglobina glicosilada falsa', 'prueba de tolerancia a la glucosa',
  ],
};
