/**
 * Licinia y las demás personas de esta clase son ficticias.
 *
 * Fuentes abiertas el 22 y el 23-dic-2026 desde PubMed y PubMed Central.
 *   Texto completo: Rodrigues 2024, Kunitsu 2025, Pera 2025, Pirzada 2023, Day 2025, Awdishu 2025 (KDIGO 2024), Kanbay 2026 (guías) y la
 *     parte de Craciun 2026 que habla de sacubitrilo.
 *   Solo el resumen: Todd 1986, MacFadyen 1993, Heran 2008, Bullo 2012, Calvo 2023, Juurlink 2004 (potasio y litio).
 *   NO se pudieron abrir la ficha técnica, la consulta del INVIMA ni los originales de ESC 2024 y AHA/ACC 2025. Las dosis
 *     según el riñón y la de inicio salen de la monografía del vademécum del sitio.
 *
 * Donde las fuentes no coinciden, la clase lo dice:
 *   Embarazo: la ficha contraindica desde el segundo trimestre. Las guías lo desaconsejan en todo el embarazo. En la revisión
 *     que cita Rodrigues no hubo daño del riñón si se dejó antes de la semana 20. Eso no prueba que el comienzo sea seguro.
 *   Dipirona: Calvo la contó junto con los antiinflamatorios. No permite saber cuánto pesa cada uno.
 *   Kunitsu calculó el riesgo del antiinflamatorio en personas que ya tomaban bloqueador y diurético.
 *
 * Cálculos propios:
 *   Fase final larga, 36 horas: es de la eliminación del enalaprilato, no la duración del efecto.
 *   Práctica: 36 horas desde el lunes a las 7 a. m. se cumplen el martes a las 7 p. m.
 *   Ejemplo: creatinina de 1,1 a 1,5 = 36 % más.
 */
import { AWDISHU, BULLO, CALVO, CRACIUN, DAY, HERANIECA, JUURLINKLI, KANBAY, KUNITSU, MACFADYEN, PERA, PIRZADA, RALES, RODRIGUES, TODD86 } from './fuentes.mjs';

export default {
  titulo: 'Ficha: Enalapril maleato',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Hoy el mostrador recibe dos pedidos juntos: una caja de enalapril y una prueba de embarazo. Quien los pide baja la voz. Lo que hagas en los próximos minutos importa más que cualquier descuento.' },
  objetivo: 'El objetivo de esta clase es que puedas entregar enalapril preguntando por embarazo, por el riñón y por lo que la persona suma, y que reconozcas dos avisos que casi nadie le atribuye: un dolor de barriga que vuelve y una diarrea que lo vuelve peligroso.',
  gancho: {
    titulo: 'Las dos cosas en la misma bolsa',
    texto: 'Licinia tiene treinta y seis años y es la voz de las mañanas en una emisora de Inírida. En la calle la reconocen por el saludo. Hoy casi no se le oye. «Me da el enalapril de siempre, el de veinte. Y una prueba de esas». Señala con la boca la vitrina de atrás. Lleva dos años con el enalapril y nunca ha fallado. Tiene tres semanas de retraso. «Seguro es el cansancio», dice. «Pero póngalas en la misma bolsa, y rapidito, que entro al aire a las once».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicamentos.webp', ancho: 1920, alto: 815,
      alt: 'Un hombre de bata blanca lee con atención el rótulo de una caja.',
      pie: 'A veces lo más importante no está en la fórmula. Está en lo otro que la persona pidió.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/intestino-hinchado-por-un-ieca.webp', ancho: 750, alto: 392,
      credito: { fuente: 'Pera R, Sá S, Lagarteira J, et al. Cureus. 2025;17(12):e99642, figura 2', url: 'https://doi.org/10.7759/cureus.99642', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Tomografía del abdomen con las paredes del intestino delgado gruesas e hinchadas por un medicamento de la familia del enalapril.',
      pie: 'Tomografía de una mujer de cuarenta y dos años que tomaba perindopril, de la misma familia. La pared del intestino está hinchada. Llevaba dos meses entrando y saliendo de urgencias [14].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/mismo-intestino-siete-dias-sin-ieca.webp', ancho: 750, alto: 365,
      credito: { fuente: 'Pera R, Sá S, Lagarteira J, et al. Cureus. 2025;17(12):e99642, figura 3', url: 'https://doi.org/10.7759/cureus.99642', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'El mismo abdomen siete días después de dejar el medicamento. El intestino volvió a verse normal.',
      pie: 'La misma persona, siete días después de suspender el perindopril. El intestino se ve normal. Su médico le cambió el tratamiento por otro de una familia distinta [14].',
    },
  ],
  activacion: [
    { pregunta: '¿Qué le preguntarías a alguien que pide un medicamento para la presión y una prueba de embarazo?', respuesta: 'Si puede hablar un momento aparte. El medicamento se resuelve después de saber el resultado.' },
    { pregunta: 'Un dolor de barriga que va y viene hace meses, ¿puede venir de la pastilla de la presión?', respuesta: 'Con esta familia, sí. Es raro, y por eso se demora tanto en encontrarse.' },
  ],
  objetivos: [
    'Actuar el mismo día si quien toma enalapril puede estar en embarazo.',
    'Relacionar la dosis de enalapril con la función del riñón.',
    'Explicar qué hacer si aparece diarrea, y por qué se cuidan el antiinflamatorio y el diurético.',
    'Detectar los cruces con espironolactona, litio y sacubitrilo.',
    'Reconocer el angioedema, también cuando se esconde en el intestino.',
  ],
  conceptos: [
    { icono: 'RefreshCw', termino: 'Profármaco', definicion: 'Medicamento que se toma dormido y despierta en el cuerpo. El enalapril se convierte en enalaprilato, que es el que trabaja [1].' },
    { icono: 'Gauge', termino: 'Depuración de creatinina', definicion: 'Una medida de cuánto limpia el riñón. Con ella se escoge la dosis de enalapril.' },
    { icono: 'Layers', termino: 'Triple amenaza', definicion: 'Enalapril o un sartán, un diurético y un antiinflamatorio al mismo tiempo. Juntos aprietan el riñón.' },
    { icono: 'AlertTriangle', termino: 'Angioedema', definicion: 'Hinchazón profunda, sin rasquiña. Suele ser de labios o lengua. A veces es del intestino.' },
  ],
  mapa: {
    centro: 'Enalapril maleato',
    ramas: [
      { titulo: 'Antes de entregar', icono: 'Search', nodos: ['¿Embarazo?', '¿Hinchazón previa?', '¿Cómo está el riñón?'] },
      { titulo: 'La dosis', icono: 'Gauge', nodos: ['10 a 40 mg al día', 'Una o dos tomas', 'Menos si el riñón filtra poco'] },
      { titulo: 'Días de diarrea', icono: 'Droplets', nodos: ['Llamar', 'Ni ibuprofeno ni diclofenaco', 'Reanudar con el médico'] },
      { titulo: 'Cruces', icono: 'Shuffle', nodos: ['Espironolactona', 'Litio', 'Sacubitrilo: 36 horas'] },
      { titulo: 'Hinchazón', icono: 'AlertTriangle', nodos: ['Labios o lengua: urgencias', 'Cólicos que vuelven', 'Nunca más un IECA'] },
    ],
  },
  secciones: [
    {
      titulo: 'Antes de la bolsa',
      parrafos: [
        'No las metes en la misma bolsa. Le preguntas si te acompaña al rincón de las inyecciones, donde nadie oye.',
        '«Licinia, este medicamento no se puede tomar en el embarazo. Hágase la prueba primero y con el resultado decidimos. ¿Le parece?». Se queda quieta. «Yo me tomé la de hoy a las seis».',
        '¿Qué le contestas? La verdad, sin adornarla. El enalapril llega al bebé y le frena el riñón. Con poca orina del bebé se acaba el líquido que lo rodea [2]. Ese daño se ha visto sobre todo **en la segunda mitad del embarazo**. En una revisión de ciento noventa recién nacidos, no apareció cuando la mamá lo había dejado antes de la semana veinte [2]. Ella, si está, va por la séptima.',
        'Eso le quita angustia. No le quita urgencia. En los casos publicados con esta familia, apenas la mitad de los bebés nació sin complicaciones [3]. Y el daño puede ser veloz. A una mujer de treinta y nueve años le formularon enalapril en la semana treinta y cinco. **Dos semanas bastaron**: en su primer día de vida, el bebé dejó de orinar y la presión se le fue al suelo. Se recuperó, y al año estaba bien [2].',
        'Las guías de Europa y Estados Unidos están de acuerdo en este punto: ni enalapril ni losartán en el embarazo. Hay reemplazos con experiencia, como nifedipino de liberación prolongada, labetalol y metildopa [4]. Los escoge el médico. A ti te toca que esa conversación ocurra hoy. Licinia se va con la prueba en el bolsillo. La caja se queda contigo.',
      ],
    },
    {
      titulo: 'Una dosis que mira el riñón',
      parrafos: [
        'Mientras ella vuelve, repasemos la caja.',
        'El enalapril se toma entre **diez y cuarenta miligramos al día**, en una toma o en dos [5]. Con comida o sin ella, según la ficha técnica. En hipertensión no hace falta correr hacia el tope: con la mitad de la dosis máxima ya se consigue cerca del noventa por ciento de lo que baja la presión [6]. Subir más agrega poco.',
        'La tableta entra dormida. En una hora pasa a la sangre y el cuerpo la despierta. La forma activa, el enalaprilato, alcanza su punto más alto entre las dos y las cuatro horas [1]. ¿Y por dónde sale? **Por el riñón.** Si el riñón filtra poco, se acumula.',
        'De ahí nace la dosis. La monografía del vademécum lo resume así. Con una depuración de creatinina entre treinta y ochenta, se empieza con cinco o diez miligramos. Entre diez y treinta, con **dos y medio**. Y si la persona ya toma un diurético, se empieza bajo, porque la primera tableta puede tumbar la presión. Eso ya se había visto en los primeros estudios: las caídas bruscas de presión aparecieron en quienes venían secos [5].',
        'Entonces, a quien empieza le haces tres preguntas. ¿Cuándo fue su última creatinina? ¿Toma algo para orinar? ¿Alguna vez se le hincharon los labios o la lengua? Si la tercera respuesta es sí, no la entregas y llamas.',
        'Creatinina y potasio se repiten **dos o tres semanas** después de empezar o de subir la dosis [7].',
      ],
    },
    {
      titulo: 'La diarrea y el ibuprofeno',
      parrafos: [
        'Hay días en que la dosis de siempre deja de ser la de siempre.',
        'Piensa en alguien con enalapril y un diurético que amanece con diarrea. Pierde agua. El riñón, para seguir filtrando, necesita apretar un vaso a la salida, y el enalapril no lo deja. Necesita agua, y el diurético la sigue sacando. Le duele la cabeza y toma ibuprofeno. El ibuprofeno le cierra la llave de entrada. Quedó **sin presión por los dos lados**.',
        'A esa combinación la llaman la triple amenaza. En Japón siguieron a más de cuarenta mil personas que ya tomaban un bloqueador con diurético. Con un antiinflamatorio encima, el daño del riñón fue el doble de frecuente. Los que se venden como suaves para el estómago tampoco protegieron [8]. En España el riesgo también subió, aunque menos, cuando sumaron antiinflamatorios y **dipirona**, que aquí se compra para todo [9]. Pasa en pocas personas. Pero las más afectadas suelen ser mayores, y se puede evitar.',
        '¿Qué se hace? La guía del riñón incluye el enalapril y los diuréticos en la lista de lo que se detiene mientras dura una enfermedad que deshidrata [7]. No lo dejes a la adivinanza. Pídele al médico que deje escrito el plan: qué se detiene, por cuántos días y **cuándo se vuelve a empezar**. Lo último es lo que más se olvida.',
        'Si la persona no orina, está confundida o no retiene líquidos, el plan no es una llamada. Es urgencias.',
      ],
    },
    {
      titulo: 'Tres compañías con historia',
      parrafos: [
        'La primera es la **espironolactona**. Las dos guardan potasio. En insuficiencia cardíaca se usan juntas y salvan vidas, pero con exámenes. ¿Qué pasa sin ellos? Se supo en Canadá. En mil novecientos noventa y nueve salió un gran ensayo a favor de la espironolactona y las fórmulas se dispararon. Las hospitalizaciones por potasio alto pasaron de dos a **once por cada mil** personas mayores con insuficiencia cardíaca y un IECA. Las muertes también subieron [10].',
        'La segunda es el **litio**. En personas mayores que terminaron en el hospital por intoxicación, haber empezado un IECA en el último mes era más de siete veces más frecuente que en el resto [11]. Fíjate en el momento: no es tomarlo hace años, es empezarlo. Si alguien con litio trae su primera fórmula de enalapril, llama antes de entregar.',
        'La tercera viene en una tableta combinada: **sacubitrilo con valsartán**, para el corazón que bombea poco. No puede convivir con el enalapril. Los dos juntos suben el riesgo de que se hinche la garganta. Entre la última toma de uno y la primera del otro tienen que pasar **treinta y seis horas** [12].',
        '¿Dónde falla eso? En la casa. El médico escribió «cambiar» y en el cajón sigue la caja vieja. Pregunta cuándo fue la última tableta, calcula la hora y escríbela en la caja nueva. Después pide que te traigan la otra.',
      ],
    },
    {
      titulo: 'El cólico que nadie entiende',
      parrafos: [
        'Todo el mundo conoce la hinchazón de labios. Es rara, puede llegar años después de empezar [13] y obliga a ir a urgencias. Hay otra que no se ve.',
        'En Portugal, una mujer de cuarenta y dos años empezó con perindopril, primo del enalapril. A las tres semanas llegaron los cólicos y más de diez deposiciones al día. Fue y volvió a urgencias durante **dos meses**. Le buscaron infecciones y enfermedades del intestino. La tomografía mostró la pared hinchada. Alguien repasó la lista, suspendió el perindopril, y a los siete días el intestino estaba normal [14].',
        'En otro caso fueron **tres años** de episodios con lisinopril. Dolor, vómito, exámenes, alta. Y otra vez [15].',
        '¿Cómo lo pescas tú? No lo vas a diagnosticar. Pero ves algo que urgencias no ve: la misma persona viene cada mes por butilbromuro de hioscina y también por enalapril. Pregunta desde cuándo son los cólicos y desde cuándo es la tableta. Si las fechas se parecen, escríbeselo al médico.',
        'Y una regla que no cambia. Quien se hinchó con un IECA, en la cara o en el intestino, **no vuelve a tomar ninguno de la familia**. Que quede en la historia y en un papel dentro de la billetera.',
        '¿La tos? Seca, terca, de noche. No es peligrosa. Puede tardar semanas en irse después del cambio, y tiene su espacio en la unidad dos.',
      ],
    },
    {
      titulo: 'Diez y cuarenta',
      parrafos: [
        'Licinia vuelve a las diez y cuarenta. No dice nada. Pone la prueba sobre el mesón, envuelta en una servilleta. Dos rayas.',
        'Se le llenan los ojos y se ríe al tiempo. «Yo ya le había dicho a mi marido que no». Le das un vaso de agua. Le tomas la presión: ciento treinta y ocho sobre ochenta y seis. No tiene dolor de cabeza ni ve luces.',
        'Entonces haces tres cosas en orden. No le entregas el enalapril. Llamas a su médica con ella al lado: «Licinia, treinta y seis años, enalapril de veinte, última toma hoy a las seis, prueba positiva, unas siete semanas». Y no la sueltas hasta que haya un plan. **Quitar sin reemplazar también es un riesgo**, porque la presión alta le hace daño a ella y al embarazo.',
        'La médica la recibe esa tarde. Le formula nifedipino de liberación prolongada, uno de los que las guías prefieren en el embarazo [3]. Pide exámenes y la inscribe en control prenatal. Tú anotas en su ficha, en rojo, «embarazo», y la fecha.',
        'A las once en punto prendes el radio de la farmacia. Ahí está el saludo de siempre, con la voz entera. Nadie en Inírida se dio cuenta de nada. En agosto nació una niña que orinó encima de la enfermera a los diez minutos. Licinia lo contó al aire. «Dicen que es buena señal», explicó, «y tienen toda la razón».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Con cuánto se empieza, según el riñón',
      alt: 'Mientras menos filtra el riñón, menor es la dosis de inicio: de 5 a 20 mg con riñón sano hasta 2,5 mg con filtración entre 10 y 30.',
      columnas: ['Depuración de creatinina', 'Dosis de inicio'],
      filas: [
        ['Más de 80 mL/min', '5 a 20 mg al día'],
        ['Entre 30 y 80', '5 a 10 mg al día'],
        ['Entre 10 y 30', '2,5 mg al día'],
        ['En diálisis', '2,5 mg, los días de diálisis'],
        ['Si ya toma un diurético', '5 mg o menos'],
      ],
      nota: 'Datos de la monografía del vademécum del sitio, que resume la ficha técnica europea. La dosis la decide quien formula.',
    },
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'Por qué los tres juntos aprietan el riñón',
      alt: 'El diurético quita agua, el antiinflamatorio cierra la entrada del riñón y el enalapril abre la salida. El filtro se queda sin presión.',
      origen: 'Una persona con diarrea',
      nodos: [
        { icono: 'Droplets', titulo: 'Diurético', efecto: 'Menos agua', texto: 'Saca más líquido del que ya se perdió.', tono: 'alerta' },
        { dibujo: 'vaso', titulo: 'Antiinflamatorio', efecto: 'Entrada cerrada', texto: 'Llega menos sangre al filtro.', tono: 'alerta' },
        { dibujo: 'rinon', titulo: 'Enalapril', efecto: 'Salida abierta', texto: 'El filtro no puede guardar presión.', tono: 'alerta' },
      ],
      resultado: 'El riñón deja de filtrar. Casi siempre se recupera si se actúa pronto.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Hospitalizaciones por potasio alto en Ontario',
      alt: 'Pasaron de 2,4 a 11 por cada mil cuando se empezó a sumar espironolactona sin suficiente control.',
      eje: 'Por cada 1.000 personas mayores con insuficiencia cardíaca que tomaban un IECA',
      barras: [
        { etiqueta: '1994', valor: 2.4, rotulo: '2,4', tono: 'normal' },
        { etiqueta: '2001', valor: 11, rotulo: '11,0', tono: 'alto' },
      ],
      nota: 'En esos años se formuló mucha más espironolactona. El estudio muestra que las dos cosas ocurrieron juntas.',
      fuente: 'Juurlink y colaboradores, referencia 10.',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'alerta',
      titulo: 'Embarazo y enalapril',
      texto: 'No se entrega y se llama ese mismo día. La persona no se va sin saber qué tomará en su lugar.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Enalapril de un vistazo',
      alt: 'Resumen de dosis, exámenes, embarazo, cruces, días de diarrea y señales de urgencia del enalapril.',
      columnas: ['Qué necesitas saber', 'Respuesta corta'],
      filas: [
        ['Dosis en hipertensión', '10 a 40 mg al día, en una o dos tomas [5]'],
        ['Riñón', 'Se empieza con menos si filtra poco'],
        ['Exámenes', 'Creatinina y potasio a las 2 o 3 semanas [7]'],
        ['Embarazo', 'No. Se cambia el mismo día'],
        ['Con diarrea o vómito', 'Seguir el plan escrito; sin plan, llamar [7]'],
        ['Dolor', 'Evitar antiinflamatorios; más si toma diurético [8]'],
        ['Sacubitrilo', '36 horas de separación [12]'],
        ['Llamar antes', 'Litio, espironolactona, otro bloqueador'],
        ['Urgencias', 'Labios, lengua o garganta hinchados'],
      ],
      nota: 'Las indicaciones y presentaciones vigentes se confirman en la consulta del INVIMA.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un hombre de 68 años va a empezar enalapril de 20 mg al día. En su examen, la depuración de creatinina es de 24. ¿Qué haces?',
      opciones: [
        { texto: 'Lo entregas, porque veinte miligramos está dentro del rango usual.', correcta: false, retro: 'Es usual con un riñón sano. Con 24, el enalapril se acumula.' },
        { texto: 'Le dices que tome un cuarto de tableta y vaya subiendo él mismo.', correcta: false, retro: 'La idea de empezar bajo es buena. Pero la dosis y el ritmo los pone quien formula.' },
        { texto: 'Llamas con el dato de la depuración y preguntas si empieza con menos.', correcta: true, retro: 'Eso es. Entre diez y treinta, la ficha técnica propone empezar con dos y medio.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una mujer con enalapril e hidroclorotiazida lleva dos días con diarrea. Orina poco, pero está despierta y retiene líquidos. Pide ibuprofeno para el malestar. ¿Qué haces?',
      opciones: [
        { texto: 'No le vendes el ibuprofeno y llamas hoy al médico por las dos tabletas.', correcta: true, retro: 'Correcto. Le faltaba solo el tercero para completar la triple amenaza. Si deja de orinar o se confunde, va a urgencias.' },
        { texto: 'Le vendes una dosis baja de ibuprofeno y mucho suero para la casa.', correcta: false, retro: 'El suero ayuda. El ibuprofeno, aunque sea poco, es justo lo que falta para cerrar la entrada del riñón.' },
        { texto: 'Le cambias el ibuprofeno por dipirona, que no le hace nada al riñón.', correcta: false, retro: 'En el estudio español la dipirona se contó junto con los antiinflamatorios. No la trates como inofensiva aquí.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 5,
      pregunta: 'Un hombre compra cada mes algo para los cólicos y también su enalapril. Los cólicos empezaron poco después de la tableta. ¿Cuál es el mejor paso?',
      opciones: [
        { texto: 'Recomendarle un purgante y que vuelva si no mejora en un mes.', correcta: false, retro: 'Retrasa la respuesta y puede deshidratarlo, que con enalapril es otro problema.' },
        { texto: 'Escribirle al médico con las dos fechas y la sospecha.', correcta: true, retro: 'Sí. Puede ser otra cosa, pero esas dos fechas juntas ahorran meses de búsqueda.' },
        { texto: 'Decirle que cambie el enalapril por captopril y observe.', correcta: false, retro: 'El captopril es de la misma familia. Si es angioedema, volvería.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Mira la tabla completa', texto: 'La monografía trae las dosis según el riñón y las de insuficiencia cardíaca.', boton: 'Ver enalapril', ruta: '/vademecum/enalapril' },
    { titulo: 'Cuando la presión sube en el embarazo', texto: 'Resuelve un caso de preeclampsia y mira qué medicamentos sí aparecen.', boton: 'Resolver casos', ruta: '/casos-clinicos/preeclampsia' },
  ],
  ejemploResuelto: {
    titulo: 'La cuenta de las treinta y seis horas',
    enunciado: 'Isauro tiene sesenta y cuatro años y maneja un planchón en Orocué. Toma enalapril de diez, dos veces al día, por insuficiencia cardíaca. Hoy es lunes, dos de la tarde. Trae la fórmula de sacubitrilo con valsartán y quiere empezar esta noche. «Hoy ya me tomé la de las siete».',
    pasos: [
      { titulo: 'Fija la última toma', accion: 'Lunes, siete de la mañana. La de esta noche no se toma.', porque: 'La cuenta empieza ahí, no cuando compra la caja nueva.' },
      { titulo: 'Suma treinta y seis', accion: 'Se cumplen el martes a las siete de la noche.', porque: 'Antes de esa hora, los dos juntos suben el riesgo de hinchazón de la garganta.' },
      { titulo: 'Pregunta por hinchazones', accion: 'Nunca se le han hinchado los labios ni la lengua.', porque: 'Si hubiera pasado, no se entrega y se llama.' },
      { titulo: 'Confirma y escribe', accion: 'Llamas a la clínica, confirman, y escribes en la caja: «Primera: martes, 7 de la noche».', porque: 'Lo que se dice en el mostrador se olvida en el río.' },
      { titulo: 'Saca la vieja de la casa', accion: 'Te promete traer el enalapril que le queda. Citas presión, potasio y creatinina en una o dos semanas.', porque: 'La caja vieja en el cajón es la forma más común de terminar tomando las dos.' },
    ],
    conclusion: 'El miércoles manda una foto: la caja nueva abierta y la vieja en una bolsa amarrada. La cuenta fue corta. Lo difícil era hacerla antes de que él llegara a la casa.',
  },
  practica: {
    titulo: 'La primera semana de Tibú',
    objetivo: [2, 4],
    enunciado: 'Hermencia, de setenta y dos años, vive en Tibú. Toma litio hace veinte años y nunca ha tenido problemas. Le acaban de formular enalapril de cinco. Su creatinina es de 1,1 y el potasio, de 4,4. Vive con una sobrina que le arma el pastillero. Se siente muy bien y quiere empezar mañana.',
    preguntas: ['¿Por qué importa que apenas vaya a empezar?', '¿Qué le propones al médico?', 'Tres semanas después la creatinina va en 1,5. ¿Cuánto subió y qué significa?', '¿Qué le enseñas a la sobrina?'],
    pistas: ['Recuerda en qué mes se concentró el riesgo.', 'Hay medicamentos para la presión que no mueven el litio.', 'Divide el cambio entre el valor del comienzo.'],
    solucion: [
      'Porque el riesgo se vio en el mes que sigue a empezar un IECA. Veinte años tranquilos con litio no la protegen de un medicamento nuevo.',
      'Dos caminos, y él escoge: otra familia, por ejemplo amlodipino, o enalapril con examen de litio programado desde ya. Se llama antes de entregar.',
      'Subió 0,4, que es treinta y seis por ciento. Pasa del treinta que obliga a buscar la causa: deshidratación, antiinflamatorios o un problema en las arterias del riñón. El litio se mide ese día, porque sale por el mismo riñón.',
      'A reconocer temblor, náuseas, torpeza al caminar o confusión, y a no esperar. También a no darle antiinflamatorios y a llamar si hay diarrea. Y que sentirse bien no reemplaza el examen.',
    ],
  },
  caso: {
    titulo: 'El labio de las ocho de la noche',
    objetivo: [5],
    contexto: 'Secundina, de cincuenta y cinco años, toma enalapril hace cuatro. A las ocho de la noche llega con el labio de abajo muy hinchado. No le pica. Empezó hace una hora. Dice que siente la lengua «gorda» y habla enredado. No comió nada raro. Pide una loratadina para irse a dormir.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'La mandas ya a urgencias, acompañada, y avisas que toma enalapril.', correcta: true, retro: 'Correcto. La lengua ya está comprometida y puede cerrarse la garganta. Que lleve cuatro años tomándolo no lo descarta. No vuelve a tomar ningún IECA.' },
      { texto: 'Le das la loratadina y le pides que llame si en dos horas sigue igual.', correcta: false, retro: 'Esta hinchazón no viene de la histamina, así que el antialérgico no la frena. En dos horas puede no poder respirar.' },
      { texto: 'Le dices que no es el enalapril, porque lo ha tolerado cuatro años.', correcta: false, retro: 'Puede aparecer años después de empezar. El tiempo sin problemas no sirve de garantía.' },
      { texto: 'Le pones hielo, le suspendes la tableta de mañana y la citas temprano.', correcta: false, retro: 'Suspenderla está bien, pero no alcanza. Con la lengua hinchada se necesita un hospital esta noche.' },
    ],
  },
  errores: [
    { error: 'Entregar el enalapril y la prueba de embarazo en la misma bolsa.', correccion: 'Primero el resultado. Si es positivo, se llama ese día y sale con un reemplazo.' },
    { error: 'Calcular la dosis solo por la presión.', correccion: 'Sale por el riñón. Con poca filtración se empieza con menos.' },
    { error: 'Empezar sacubitrilo con valsartán la misma noche del enalapril.', correccion: 'Van treinta y seis horas de separación, contadas desde la última toma.' },
    { error: 'Detener el enalapril por una diarrea y no volver a empezarlo.', correccion: 'El plan escrito debe decir también el día de regreso.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Prueba positiva y enalapril en la mano. ¿Qué haces?', respuesta: 'No lo entregas, llamas ese día a quien formula y no la despides sin un reemplazo.' },
    { objetivo: 2, pregunta: '¿Por qué importa el riñón al escoger la dosis?', respuesta: 'Porque la forma activa sale por ahí. Si filtra poco, se acumula y se empieza con menos.' },
    { objetivo: 3, pregunta: '¿Cuáles son los tres de la triple amenaza?', respuesta: 'Un bloqueador como el enalapril, un diurético y un antiinflamatorio.' },
    { objetivo: 4, pregunta: '¿Cuántas horas van entre enalapril y sacubitrilo con valsartán?', respuesta: 'Treinta y seis, contadas desde la última tableta de enalapril.' },
    { objetivo: 4, pregunta: '¿Qué exámenes no pueden faltar si toma también espironolactona?', respuesta: 'Potasio y creatinina, desde el comienzo y con fechas programadas.' },
    { objetivo: 5, pregunta: '¿Cómo se ve un angioedema del intestino?', respuesta: 'Como cólicos, vómito o diarrea que vuelven sin explicación en alguien que toma un IECA.' },
  ],
  resumen: [
    'No se usa en el embarazo. Con prueba positiva se cambia el mismo día.',
    'Diez a cuarenta miligramos al día en hipertensión. Con el riñón enfermo se empieza con menos.',
    'Diarrea, diurético y antiinflamatorio juntos pueden apagar el riñón. El plan se deja escrito antes.',
    'Con sacubitrilo van treinta y seis horas de separación. Con litio o espironolactona, se llama.',
    'Labio o lengua hinchados: urgencias. Cólicos que vuelven: revisa la lista.',
  ],
  referencias: [MACFADYEN, RODRIGUES, BULLO, KANBAY, TODD86, HERANIECA, AWDISHU, KUNITSU, CALVO, RALES, JUURLINKLI, CRACIUN, DAY, PERA, PIRZADA],
  keywords: ['enalapril', 'enalapril maleato', 'enalapril dosis', 'enalapril 20 mg', 'enalapril embarazo', 'enalapril insuficiencia renal dosis', 'enalapril ibuprofeno', 'triple amenaza', 'enalapril sacubitrilo 36 horas', 'enalapril litio', 'enalapril espironolactona', 'angioedema intestinal'],
};
