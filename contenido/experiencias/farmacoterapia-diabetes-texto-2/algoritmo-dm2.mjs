/**
 * Fuentes abiertas el 22-dic-2026, todas en PubMed Central.
 *
 * Texto completo (entero o las partes que se citan): Davies 2027 (consenso ADA-EASD de 2026:
 * tabla 1, estrategia, recomendaciones por comorbilidad), Clodi 2026 (guía austriaca de
 * tratamiento, en alemán), Sourij 2026 (guía austriaca de riñón, en alemán) y
 * Alvis-Guzman 2024 (inercia en Colombia).
 * De Khan 2026 y Oe 2025 se leyó el caso de cada figura.
 *
 * MUY IMPORTANTE: los Standards of Care de la ADA 2026 (sección 9) NO se pudieron abrir.
 * El título del curso nombra esa edición. La lectura lo dice en la primera sección y usa el
 * consenso que la misma ADA publicó con la EASD en 2026, que cita a los Standards 2026.
 * Nada de esta clase se atribuye al texto de los Standards.
 *
 * Donde las fuentes no dicen lo mismo:
 * - Metformina: el consenso propone iSGLT2 o terapia basada en GLP-1 desde temprano para la
 *   mayoría, sin depender de la metformina. La guía austriaca la mantiene como primera opción
 *   si no hay comorbilidad, y la suma desde el comienzo si la hay.
 * - Finerenona: el consenso la pone con filtración mayor de 25 y albuminuria mayor de 30 mg/g.
 * - Beneficio sin enfermedad establecida: el consenso dice «podría» y reconoce menor certeza.
 * - Precios y cobertura en Colombia: no se comprobaron y no se dan cifras.
 *
 * Cálculos: ninguno propio. Las personas son inventadas, menos las de las dos figuras.
 */
export default {
  titulo: 'Algoritmo de tratamiento de la DM2 según ADA 2026: selección por comorbilidad',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. La palabra algoritmo suena a computador, pero hoy es algo muy humano: una lista de preguntas en el orden correcto. No vamos a memorizar dosis, porque cada familia tiene su propia clase. Vamos a entrenar algo que te sirve hoy mismo: mirar a una persona y saber qué tratamiento no debería faltarle.' },
  objetivo: 'El objetivo de esta clase es que puedas seguir, paso a paso, cómo se elige el tratamiento de la diabetes tipo 2 según lo que la persona tiene además del azúcar alta.',
  gancho: {
    titulo: '¿Me voy a quedar con esta pastilla para siempre?',
    texto: 'Libardo tiene 52 años, vive en Neiva y le acaban de diagnosticar diabetes tipo 2. Le formularon metformina. Es contador, le gustan las respuestas exactas y te pregunta: «¿Me voy a quedar con esta pastilla para siempre?». Ningún examen de hoy responde eso. Así que hagamos un ejercicio: imaginar la vida de Libardo en varias versiones. En una tiene un infarto. En otra se le daña el riñón. En otra solo sube de peso. Es el mismo hombre con la misma glucosa. ¿Le darías lo mismo en todas?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una profesional de bata blanca señala un pastillero y se lo explica a un hombre de gafas sentado a su lado.',
      pie: 'Dos personas con la misma glucosa pueden necesitar tratamientos diferentes. Vale la pena explicarlo, porque los vecinos comparan sus fórmulas.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/arterias-del-corazon-con-obstrucciones.webp', ancho: 1400, alto: 1320,
      alt: 'Radiografía de las arterias del corazón llenas de contraste. Cuatro flechas de colores señalan distintos puntos.',
      pie: 'Las arterias del corazón, dibujadas con un líquido que se ve oscuro en los rayos X. La flecha amarilla marca el tronco principal, muy enfermo; la azul, el punto donde otra arteria se tapa. Es un hombre de 49 años con diabetes tipo 2, que ya tomaba dapagliflozina y terminó en cirugía. Los medicamentos bajan el riesgo. No lo borran.',
      credito: { fuente: 'Khan A, Elmobark M, Chen X, et al. Cureus. 2026;18(10):e117717, figura 2', url: 'https://doi.org/10.7759/cureus.117717', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/higado-graso-antes-y-despues.webp', ancho: 684, alto: 434,
      alt: 'Cuatro muestras de hígado al microscopio, con huecos blancos de grasa y bandas azules de cicatriz.',
      pie: 'El hígado de un hombre de 50 años con diabetes, al microscopio. A la izquierda, letras A y B, antes del tratamiento; a la derecha, C y D, tras seis meses de tirzepatida. Los huecos blancos son grasa y lo azul es cicatriz. Hay menos azul a la derecha. Es una sola persona: ilustra el problema, no demuestra el efecto.',
      credito: { fuente: 'Oe Y, Omori T, Aimono E, et al. Front Endocrinol (Lausanne). 2025;16:1501984, figura 1', url: 'https://doi.org/10.3389/fendo.2025.1501984', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si tuvieras que hacerle una sola pregunta a Libardo para orientar su tratamiento, ¿cuál sería?',
      respuesta: 'Alguna que busque enfermedad del corazón, falla cardíaca o daño del riñón. Esas tres condiciones cambian el tratamiento más que cualquier valor de glucosa.',
    },
    {
      pregunta: '¿Puede alguien con la glicosilada en meta necesitar otro medicamento para la diabetes?',
      respuesta: 'Sí. Si tiene el corazón o el riñón enfermos, algunas familias se indican por lo que protegen, aunque el azúcar ya esté bien.',
    },
  ],
  objetivos: [
    'Ordenar las preguntas que guían la elección del tratamiento en la diabetes tipo 2.',
    'Relacionar cada comorbilidad con la familia que tiene beneficio demostrado.',
    'Ubicar el lugar actual de la metformina, las sulfonilureas y la insulina.',
    'Reconocer qué impide usar una familia o qué precaución exige.',
    'Detectar en una fórmula la protección que falta y proponerla al médico.',
  ],
  conceptos: [
    { icono: 'Layers', termino: 'Comorbilidad', definicion: 'Otra enfermedad que convive con la diabetes, como la del corazón o la del riñón. Hoy pesa en la elección tanto como la glucosa [1].' },
    { icono: 'Activity', termino: 'Enfermedad cardiovascular aterosclerótica', definicion: 'Daño por placa en las arterias: infarto, derrame, angina o mala circulación en las piernas [1].' },
    { icono: 'ShieldCheck', termino: 'Beneficio demostrado', definicion: 'Que un estudio con ese medicamento mostró menos infartos, menos falla cardíaca o menos daño renal. No todos los de una familia lo tienen [1].' },
    { icono: 'BarChart3', termino: 'Beneficio absoluto', definicion: 'Cuántas personas se salvan de un problema por cada cien tratadas. Es mayor en quien tiene más riesgo de partida [1].' },
    { icono: 'Shuffle', termino: 'Terapia combinada', definicion: 'Usar dos o más familias que actúan distinto. Se propone cuando la glicosilada está lejos de la meta o hay varios órganos por proteger [1,2].' },
  ],
  mapa: {
    centro: '¿Qué más tiene, además de la diabetes?',
    ramas: [
      { titulo: 'Corazón con placa', icono: 'Activity', nodos: ['GLP-1 con beneficio', 'o inhibidor de SGLT2'] },
      { titulo: 'Falla cardíaca', icono: 'Waves', nodos: ['Inhibidor de SGLT2', 'Pioglitazona no'] },
      { titulo: 'Riñón', icono: 'Filter', nodos: ['Inhibidor de SGLT2', 'Semaglutida', 'Finerenona si hay albúmina'] },
      { titulo: 'Peso o hígado graso', icono: 'Scale', nodos: ['Tirzepatida o semaglutida', 'Hábitos'] },
      { titulo: 'Nada de eso', icono: 'CheckCircle2', nodos: ['Metformina y hábitos', 'Riesgo de hipoglucemia', 'Acceso'] },
      { titulo: 'Siempre', icono: 'Lock', nodos: ['Contraindicaciones', 'Embarazo', 'Preferencias'] },
    ],
  },
  secciones: [
    {
      titulo: 'La primera pregunta ya no es el azúcar',
      parrafos: [
        'Una aclaración honesta antes de empezar. El título habla de la ADA, la asociación de diabetes de Estados Unidos, en 2026. Ese año hubo dos documentos. Uno es su manual anual, muy extenso. El otro es un consenso que escribió junto con la asociación europea, dedicado solo a tratar la diabetes tipo 2. **Esta clase sigue el consenso**. Para el detalle de una recomendación, consulta también el manual.',
        '¿Qué trae ese consenso? Un cambio de orden. Antes se miraba la glicosilada y se subía un escalón. Ahora se empieza por la persona: qué órganos están enfermos, cuánto pesa, qué riesgos tiene, qué puede pagar, qué prefiere [1].',
        'Y da un paso más. Dice que la mayoría se beneficiaría de recibir temprano, a veces desde el diagnóstico, un **inhibidor de SGLT2**, un medicamento **basado en GLP-1** o los dos [1]. Al lado van siempre los hábitos y la educación.',
        'Con esa brújula, volvamos a Libardo. Hoy, recién diagnosticado, no sabemos casi nada de sus órganos. Así que el algoritmo no empieza con una pastilla. Empieza con **examinar**: pies, ojos, riñón, presión, corazón.',
      ],
    },
    {
      titulo: 'Versión uno: a Libardo le dio un infarto',
      parrafos: [
        'Imagina que a los 55 le da un infarto y sale bien. ¿Qué cambia? Mucho. Cuando hay placa en las arterias, se busca un medicamento **que haya demostrado evitar otro evento**. Puede ser uno basado en GLP-1 o un inhibidor de SGLT2, siempre de los que tienen esa prueba [1].',
        '¿Y si lo que tiene es **insuficiencia cardíaca**? El corazón bombea mal o se llena mal, y el líquido se acumula. Ahí el primer lugar es del inhibidor de SGLT2 [1]. No importa si la fuerza del corazón está baja o conservada. Si además hay obesidad y el corazón conserva la fuerza, la semaglutida o la tirzepatida pueden aliviar los síntomas.',
        'Hay un medicamento que en este punto se saca de la lista. La **pioglitazona** hace retener líquido, y la guía austriaca la contraindica en insuficiencia cardíaca [2]. Si la ves en la misma bolsa que una furosemida, pregunta. Con la saxagliptina también hay una alerta por hospitalización [1].',
        '¿Notas algo? En ningún momento preguntamos cuánto tenía de glicosilada. Es a propósito. Estos beneficios **no dependen de cuánto baje el azúcar** [1]. Un Libardo con 6,7 % e infarto también los necesita.',
      ],
    },
    {
      titulo: 'Versión dos: el riñón empieza a avisar',
      parrafos: [
        'Ahora borra el infarto. Libardo cumple 58 y en su orina aparece albúmina. Se repite el examen, se confirma, y la filtración está en 52. Tiene **enfermedad renal crónica**.',
        'La base de la protección es el inhibidor de SGLT2. Se inicia si la filtración lo permite, y la guía austriaca pone ese límite en más de 20 [3]. Después se mantiene hasta que se necesite diálisis o trasplante, haya albúmina o no [1]. Baja menos el azúcar cuando el riñón filtra poco. **Protege igual**.',
        'Encima se puede sumar la semaglutida, que frena el avance del daño renal. Y si persiste la albúmina, entra la **finerenona**, que no es para el azúcar: calma la inflamación y la cicatriz. Exige vigilar el potasio [1,3].',
        '¿Y su metformina? Con 52 puede seguir. Por debajo de 45 se revisa la dosis, y por debajo de 30 se suspende [1]. Fíjate en la diferencia: a la metformina la frena el riñón. Al inhibidor de SGLT2 lo **llama** el riñón.',
      ],
    },
    {
      titulo: 'Versión tres: el peso y el hígado',
      parrafos: [
        'En esta versión el corazón y el riñón están bien. Libardo pesa 104 kilos, ronca y su ecografía muestra **hígado graso**. No es raro: más de 7 de cada 10 personas con diabetes tipo 2 lo tienen. En más de la mitad de ellas, el hígado además se inflama [1].',
        'Aquí el peso deja de ser un consejo de pasillo y se vuelve parte del tratamiento. Bajar un 5 % mejora la grasa del hígado. Con 7 a 10 %, la inflamación puede desaparecer [1]. Y con una pérdida del 10 al 15 %, algunas personas logran que la glucosa vuelva a lo normal sin medicamentos [1].',
        '¿Qué familia ayuda más? Las **basadas en GLP-1**. La tirzepatida es de las que más peso bajan. La semaglutida es la única de los medicamentos para la glucosa o la obesidad aprobada para el hígado inflamado con cicatriz moderada o avanzada, siempre que no haya cirrosis [1].',
        'Pero cuida el otro lado. En una persona mayor, delgada o frágil, perder peso puede significar **perder músculo** [1]. Lo que a Libardo lo ayuda, a su mamá de 84 años la podría dejar sin fuerza para levantarse.',
      ],
    },
    {
      titulo: 'Versión cuatro: solo la glucosa',
      parrafos: [
        'Última versión. Libardo tiene 6,9 %, poco sobrepeso y ningún órgano enfermo. ¿Necesita lo más nuevo? Aquí el consenso baja el tono. Con riesgo bajo se puede ir **paso a paso** [1]. La metformina sigue siendo una gran opción: baja bien la glucosa, no causa hipoglucemia sola y es económica. La guía austriaca la deja de primera cuando no hay otra enfermedad [2].',
        '¿Y si llega con 8,8 %? Cuando está entre 1,5 y 2 puntos por encima de la meta, conviene **empezar con dos medicamentos** [2]. Uno solo difícilmente cubre esa distancia. En un estudio colombiano pasaba con frecuencia lo contrario: personas que empezaban con 8 % o más recibían un único medicamento [4].',
        'Las sulfonilureas bajan mucho el azúcar y cuestan poco. A cambio, suben el peso y causan hipoglucemia. Los inhibidores de la DPP-4 son suaves y bien tolerados, útiles en personas mayores con glucosa apenas alta [1].',
        'La insulina casi siempre llega después de los basados en GLP-1. Se empieza con una basal. Al hacerlo se conserva el inhibidor de SGLT2 y **se retira la sulfonilurea** [1]. ¿Y si baja de peso sin querer o tiene cetonas? Entonces quizá no es tipo 2. Ahí no se piensa en sumar pastillas: **se remite ese mismo día**.',
      ],
    },
    {
      titulo: 'Los frenos, el bolsillo y tu llamada',
      parrafos: [
        'Un buen algoritmo también dice cuándo **no**. Los basados en GLP-1 no se usan si hubo un cáncer medular de tiroides en la persona o en su familia. Los inhibidores de SGLT2 se suspenden unos días antes de una cirugía, o si la persona está enferma y no come, por el riesgo de cetoacidosis. Y a una mujer que puede quedar en embarazo se le habla de anticoncepción **antes** de formularlos, porque no están aprobados en esa etapa [1].',
        'Está además lo que nadie escribe en la guía: si se consigue y si se puede pagar. El consenso lo reconoce. Cuando los recursos no alcanzan, propone dar primero los medicamentos costosos **a quien tiene más riesgo**, porque ahí se evitan más infartos y más diálisis por cada persona tratada [1].',
        'También hay cosas que no se saben. No está probado en qué orden conviene sumar las dos familias protectoras, ni si todo el mundo gana con ambas [1]. Si alguien te lo asegura, pídele el estudio.',
        '¿Qué le respondes entonces a Libardo? «Puede que sí, puede que no. Hoy esta pastilla es un buen comienzo. Cada año vamos a mirar su corazón, su riñón y su peso, y si algo cambia, el tratamiento cambia con usted». Se quedó pensando. Luego preguntó cuándo le tocaba el examen de orina. **Esa era la pregunta correcta.**',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 1,
      titulo: 'El algoritmo en cinco preguntas',
      alt: 'Se pregunta primero por insuficiencia cardíaca, riñón y arterias; después por peso e hígado; y al final por la glucosa.',
      preguntas: [
        { pregunta: '¿Tiene insuficiencia cardíaca?', respuestas: [
          { cuando: 'Sí', hacer: 'Inhibidor de SGLT2. Evitar pioglitazona.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Seguir.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Tiene enfermedad renal crónica?', respuestas: [
          { cuando: 'Sí', hacer: 'Inhibidor de SGLT2 si la filtración lo permite. Sumar uno basado en GLP-1; finerenona si hay albúmina.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Seguir.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Ha tenido infarto, derrame u otra enfermedad por placa?', respuestas: [
          { cuando: 'Sí', hacer: 'Uno basado en GLP-1 o un inhibidor de SGLT2, con beneficio demostrado.', tono: 'alerta', sigue: true },
          { cuando: 'No, pero tiene varios factores de riesgo', hacer: 'Las mismas familias podrían ayudar, con menos certeza.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Hay obesidad o hígado graso?', respuestas: [
          { cuando: 'Sí', hacer: 'Preferir los que bajan peso: tirzepatida o semaglutida.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Seguir.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿La glicosilada llegó a la meta?', respuestas: [
          { cuando: 'No', hacer: 'Sumar una familia distinta y revisar en tres meses.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Mantener la protección y repetir estas preguntas cada año.', tono: 'bien' },
        ] },
      ],
      fuente: 'consenso ADA-EASD de 2026 [1]; el control a los tres meses, guía austriaca [2].',
    },
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'Tres maneras de cuidar el mismo riñón',
      alt: 'El inhibidor de SGLT2 es la base; la semaglutida y la finerenona se suman para frenar el daño del riñón.',
      origen: 'Enfermedad renal en diabetes tipo 2',
      nodos: [
        { icono: 'Filter', titulo: 'Inhibidor de SGLT2', efecto: 'La base', texto: 'Se inicia pronto y se mantiene, con albúmina o sin ella [1].', tono: 'bien' },
        { icono: 'Syringe', titulo: 'Semaglutida', efecto: 'Se suma', texto: 'Frena el avance del daño y ayuda con el peso y el corazón [1].', tono: 'normal' },
        { icono: 'ShieldCheck', titulo: 'Finerenona', efecto: 'Si hay albúmina', texto: 'Con filtración mayor de 25. Se vigila el potasio [1,3].', tono: 'alerta' },
      ],
      resultado: 'Las tres trabajan junto al medicamento de la presión que protege el riñón, como el losartán o el enalapril.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Qué ofrece cada familia y qué pide a cambio',
      alt: 'Solo los inhibidores de SGLT2 y algunos basados en GLP-1 protegen corazón y riñón; sulfonilureas e insulina causan hipoglucemia.',
      columnas: ['Familia', 'Baja la glucosa', 'Peso', 'Protege', 'Qué frena su uso'],
      filas: [
        ['Metformina', 'Mucho', 'Casi igual', 'Posible beneficio en corazón', 'Filtración menor de 30'],
        ['Inhibidores de SGLT2', 'Medio a mucho', 'Baja', '**Corazón, falla cardíaca y riñón**', 'Riesgo de cetoacidosis, cirugía, ayuno'],
        ['Agonistas de GLP-1', 'Mucho o muchísimo', 'Baja', '**Corazón; la semaglutida, también riñón e hígado**', 'Cáncer medular de tiroides, propio o familiar'],
        ['Tirzepatida', 'Muchísimo', 'Baja mucho', 'Alivia la falla cardíaca con obesidad', 'La misma de los agonistas de GLP-1'],
        ['Inhibidores de la DPP-4', 'Medio', 'Igual', 'No', 'Saxagliptina: falla cardíaca'],
        ['Pioglitazona', 'Mucho', 'Sube', 'Hígado inflamado', 'Insuficiencia cardíaca, fracturas'],
        ['Sulfonilureas', 'Mucho', 'Sube', 'No', 'Hipoglucemia; glibenclamida no con daño renal'],
        ['Insulina', 'Mucho o muchísimo', 'Sube', 'No', 'Hipoglucemia'],
      ],
      nota: '«Protege» quiere decir que hay estudios que lo muestran con algún medicamento de la familia, no con todos.',
      fuente: 'tabla 1 del consenso ADA-EASD de 2026 [1].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea',
      titulo: 'No se indica solo para el azúcar',
      texto: 'Si alguien dice «ese medicamento ya no lo necesito, mi azúcar está bien», pregunta por su corazón y su riñón antes de darle la razón. Quizá lo toma por eso.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Doña Clemencia, de 68 años, tiene diabetes tipo 2 e insuficiencia cardíaca. Le formularon metformina y pioglitazona. ¿Qué te llama la atención?',
      opciones: [
        { texto: 'Falta un inhibidor de SGLT2, y la pioglitazona le puede hacer daño.', correcta: true, retro: 'Son dos hallazgos en uno. La pioglitazona retiene líquido, y el inhibidor de SGLT2 es el que mejora su corazón. Se llama al médico.' },
        { texto: 'Nada: las dos bajan la glucosa y ninguna causa hipoglucemia sola.', correcta: false, retro: 'Es cierto para la glucosa, y ahí está la trampa. Lo que manda en ella es el corazón.' },
        { texto: 'Sobra la metformina, porque está prohibida si el corazón falla.', correcta: false, retro: 'Se evita cuando la falla está descompensada. En una persona estable puede seguir, según su filtración.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 5,
      pregunta: 'Un señor tiene glicosilada de 6,6 %, filtración de 41 y albúmina en la orina, confirmada. Toma metformina y losartán. ¿Qué propones?',
      opciones: [
        { texto: 'Dejar todo igual, porque ya está en la meta de glucosa.', correcta: false, retro: 'La glucosa está bien. El riñón está sin su protección principal, y eso no depende de la glicosilada.' },
        { texto: 'Agregar glibenclamida para llevar la glicosilada a menos de 6 %.', correcta: false, retro: 'Es el camino contrario: riesgo de hipoglucemia grave, sin ninguna protección para el riñón.' },
        { texto: 'Agregar un inhibidor de SGLT2 y revisar la dosis de metformina.', correcta: true, retro: 'Tiene enfermedad renal con filtración suficiente para iniciarlo. Y por debajo de 45 la metformina se revisa. Lo decide el médico, con tus datos.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'A una mujer con glimepirida, metformina y empagliflozina le van a iniciar insulina basal. ¿Qué se retira?',
      opciones: [
        { texto: 'La empagliflozina, porque no se puede usar junto con insulina.', correcta: false, retro: 'Sí se puede, y se conserva por su protección. Hay que explicarle bien qué hacer si se enferma o deja de comer.' },
        { texto: 'La glimepirida, porque suma hipoglucemia y aumento de peso.', correcta: true, retro: 'El consenso pide suspender la sulfonilurea al empezar insulina y mantener lo que protege.' },
        { texto: 'La metformina, porque la insulina hace el mismo trabajo.', correcta: false, retro: 'No hacen lo mismo. La metformina ayuda a necesitar menos insulina, así que se mantiene si el riñón lo permite.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Conoce la finerenona', texto: 'No es para el azúcar y casi nadie la conoce todavía. Mira para quién es y por qué exige vigilar el potasio.', boton: 'Ver la monografía', ruta: '/vademecum/finerenona' },
    { titulo: 'Pon a prueba el algoritmo', texto: 'El examen avanzado mezcla diabetes con corazón, riñón y peso, como en la vida real.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-diabetes-y-comorbilidades' },
  ],
  ejemploResuelto: {
    titulo: 'La fórmula de doña Edilma',
    enunciado: 'Doña Edilma tiene 63 años. Hace tres años tuvo un derrame, del que se recuperó. Pesa 88 kilos y mide 1,58. Su glicosilada es de 8,1 %, la filtración es de 74 y no tiene albúmina en la orina. Toma metformina de 850 mg dos veces al día y glibenclamida de 5 mg. Su médico te pregunta qué opinas. ¿Cómo ordenas la respuesta?',
    pasos: [
      { titulo: 'Corazón, riñón y arterias', accion: 'Tuvo un derrame: es enfermedad por placa. No tiene falla cardíaca conocida, y el riñón está bien.', porque: 'Eso ya define que necesita un medicamento con beneficio demostrado, sin mirar la glucosa [1].' },
      { titulo: 'Peso', accion: 'Con ese peso y esa talla tiene obesidad. Uno basado en GLP-1 atiende las dos cosas a la vez.', porque: 'Protege las arterias y baja peso. El inhibidor de SGLT2 sería la alternativa si no lo tolera o no lo consigue.' },
      { titulo: 'Glucosa', accion: 'Está en 8,1 %, un punto por encima de la meta. Un basado en GLP-1 puede cubrir esa distancia.', porque: 'Bajan la glicosilada entre 1 y 2 puntos [2].' },
      { titulo: 'Qué sobra', accion: 'Propones retirar la glibenclamida cuando empiece el nuevo, o antes si hay hipoglucemias.', porque: 'Sube el peso, causa bajas de azúcar y no protege. Al sumar un medicamento potente, el riesgo de hipoglucemia crece.' },
      { titulo: 'Los frenos', accion: 'Preguntas por cáncer medular de tiroides en la familia, cálculos en la vesícula y problemas de la retina.', porque: 'El primero lo impide. Los otros dos piden vigilancia [1].' },
    ],
    conclusion: 'La respuesta cabe en tres líneas: por el derrame y el peso, uno basado en GLP-1 con beneficio demostrado; retirar la glibenclamida; mantener la metformina. Y un plan si no se consigue. El médico decidió, y tú le ahorraste media hora.',
  },
  practica: {
    titulo: 'Un solo cupo', objetivo: [1, 2, 5],
    enunciado: 'En tu institución hay demora con los inhibidores de SGLT2 y esta semana solo se puede gestionar uno. Hay tres personas con diabetes tipo 2 que podrían recibirlo. Pedro, de 49 años, con 7,4 % y sin otras enfermedades. Raúl, de 66, con insuficiencia cardíaca y filtración de 38, hospitalizado dos veces este año. Y Miriam, de 57, con obesidad e hipertensión, sin daño del corazón ni del riñón.',
    preguntas: [
      '¿A quién propones primero y por qué?',
      '¿Qué se puede hacer mientras tanto por los otros dos?',
      '¿Qué le explicas a quien le toca esperar?',
    ],
    pistas: [
      'Recuerda la diferencia entre beneficio relativo y beneficio absoluto.',
      'Uno de ellos cumple dos razones a la vez para ese medicamento.',
      'Los otros dos tienen opciones que no son un inhibidor de SGLT2.',
    ],
    solucion: [
      '**Raúl.** Tiene falla cardíaca y enfermedad renal, y ya lo hospitalizaron dos veces. En él se evitan más problemas por el mismo medicamento. Es justo lo que propone el consenso cuando los recursos no alcanzan [1].',
      '**Los otros dos no quedan en blanco.** Pedro puede ajustar metformina y hábitos, y repetir la glicosilada en tres meses. A Miriam se le revisa la presión, la estatina y una opción para el peso.',
      '**A quien espera se le dice la verdad:** «Este medicamento le puede servir, y hoy hay alguien con un riesgo mayor. Este es su plan mientras tanto, y esta es la fecha en que lo revisamos».',
      'Si escogiste por orden de llegada, fue parejo, pero no fue justo. Y recuerda: tú propones el orden, y el equipo médico decide.',
    ],
  },
  caso: {
    titulo: 'Se siente muy bien para tomar tanto', objetivo: [3, 5],
    contexto: 'Don Hipólito tiene 70 años, diabetes tipo 2 y un infarto hace cuatro años. Toma metformina, empagliflozina, atorvastatina, aspirina y enalapril. Bajó de peso, camina a diario y su glicosilada llegó a 6,3 %. Quiere dejar la empagliflozina, «porque ya le gané al azúcar». Nunca ha tenido hipoglucemias ni infecciones genitales.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Explicarle que protege su corazón, animarlo a seguir y contarle al médico.', correcta: true, retro: 'Su glucosa está excelente, y la razón del medicamento es otra. Tampoco hay riesgo de hipoglucemia que obligue a retirarlo.' },
      { texto: 'Darle la razón, porque con 6,3 % hay demasiado tratamiento.', correcta: false, retro: 'El sobretratamiento preocupa con insulina o sulfonilureas. Aquí ninguna de las dos está en la lista.' },
      { texto: 'Sugerirle que deje la metformina, que es la más antigua de todas.', correcta: false, retro: 'Ser antigua no es un motivo. Y suspender un medicamento no se decide en el mostrador.' },
      { texto: 'Proponerle tomarla día de por medio, para gastar menos.', correcta: false, retro: 'No se ha estudiado así y puede perder la protección. Si el problema es el costo, se busca otra salida con el médico.' },
    ],
  },
  errores: [
    { error: 'Esperar a que la metformina falle para proteger el corazón o el riñón.', correccion: 'Con esas enfermedades, la protección se indica desde ya, con o sin metformina [1].' },
    { error: 'Pensar que todos los medicamentos de una familia protegen igual.', correccion: 'El beneficio se demuestra uno por uno. Hay que mirar cuál lo tiene [1].' },
    { error: 'Suspender un inhibidor de SGLT2 porque «ya no baja el azúcar» con el riñón enfermo.', correccion: 'Baja menos la glucosa, y sigue protegiendo. Se mantiene hasta diálisis o trasplante [1].' },
    { error: 'Agregar sin quitar.', correccion: 'Cada vez que entra un medicamento, pregunta cuál sale. La sulfonilurea suele ser la primera candidata.' },
    { error: 'Decir que lo más nuevo siempre es lo mejor.', correccion: 'Con riesgo bajo, la metformina y los hábitos siguen siendo un buen comienzo [1,2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué se pregunta antes que la glicosilada?', respuesta: 'Si tiene insuficiencia cardíaca, enfermedad renal o enfermedad por placa en las arterias. Después, peso e hígado.' },
    { objetivo: 2, pregunta: '¿Qué familia va primero en insuficiencia cardíaca?', respuesta: 'Los inhibidores de SGLT2.' },
    { objetivo: 2, pregunta: '¿Qué medicamento basado en GLP-1 está indicado para frenar el avance de la enfermedad renal?', respuesta: 'La semaglutida.' },
    { objetivo: 3, pregunta: '¿Cuándo es la metformina un muy buen comienzo por sí sola?', respuesta: 'Cuando no hay otras enfermedades, el riesgo es bajo y la glicosilada está cerca de la meta.' },
    { objetivo: 4, pregunta: '¿Qué antecedente impide usar un agonista de GLP-1 o tirzepatida?', respuesta: 'Cáncer medular de tiroides en la persona o en su familia, o el síndrome hereditario asociado.' },
    { objetivo: 4, pregunta: '¿Qué se hace con un inhibidor de SGLT2 antes de una cirugía programada?', respuesta: 'Se suspende tres o cuatro días antes, por indicación médica, para evitar una cetoacidosis.' },
    { objetivo: 5, pregunta: 'Persona con infarto previo, en meta de glucosa y solo con metformina. ¿Qué le falta?', respuesta: 'Un medicamento con beneficio demostrado para el corazón: basado en GLP-1 o inhibidor de SGLT2.' },
  ],
  resumen: [
    'Primero la persona: **falla cardíaca, riñón, arterias, peso e hígado**. Después, la glucosa.',
    'Falla cardíaca y riñón llaman al **inhibidor de SGLT2**. La enfermedad por placa, a uno **basado en GLP-1** o a un inhibidor de SGLT2.',
    'La protección se indica **aunque la glicosilada esté en la meta**.',
    'La **metformina** conserva su lugar. Al empezar insulina se retira la sulfonilurea y se mantiene lo que protege.',
    'Antes de proponer, revisa los frenos: tiroides, cetoacidosis, embarazo, filtración. Y pregunta **si lo puede conseguir**.',
  ],
  referencias: [
    { cita: 'Davies MJ, Aroda VR, Bajaj M, ElSayed NA, Giorgino F, Green J, et al. Management of type 2 diabetes, 2026. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2027;70(1):60-116.', url: 'https://doi.org/10.1007/s00125-026-06855-7' },
    { cita: 'Clodi M, Abrahamian H, Aberer F, Bräuer A, Aydinkoc-Tuzcu K, Brath H, et al. Antihyperglykämische Therapie bei Diabetes mellitus Typ 2 (Update 2026). Wien Klin Wochenschr. 2026;138(Suppl 4):87-101.', url: 'https://doi.org/10.1007/s00508-026-02716-w' },
    { cita: 'Sourij H, Aberer F, Antlanger M, Brix J, Cejka D, Clodi M, et al. Diabetische Nierenerkrankung (Update 2026). Wien Klin Wochenschr. 2026;138(Suppl 4):213-27.', url: 'https://doi.org/10.1007/s00508-025-02671-y' },
    { cita: 'Alvis-Guzman N, Romero M, Salcedo-Mejia F, Carrasquilla-Sotomayor M, Gómez L, Rojas MM, et al. Clinical inertia in newly diagnosed type 2 diabetes mellitus among patients attending selected healthcare institutions in Colombia. Diabetol Metab Syndr. 2024;16:42.', url: 'https://doi.org/10.1186/s13098-023-01245-0' },
  ],
  keywords: [
    'algoritmo de diabetes tipo 2', 'ADA 2026', 'consenso ADA-EASD 2026', 'tratamiento de la DM2 por comorbilidad', 'inhibidores de SGLT2',
    'agonistas de GLP-1', 'diabetes e insuficiencia cardíaca', 'diabetes y enfermedad renal', 'hígado graso y diabetes',
  ],
};
