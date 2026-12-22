/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: guía ACG 2022 (seguridad), Srinutta 2019 (magnesio),
 *     Lazarus 2016 (riñón), Alanazi 2024 (hueso) y los casos de las imágenes:
 *     Pawlukiewicz 2020, Nypaver 2024 y Takeda 2017;
 *   resumen: Moayyedi 2019 (el ensayo grande), Lam 2013 (vitamina B12),
 *     Blank 2014 (nefritis) y guía AGA de retiro 2022.
 *
 * Donde las fuentes difieren, se dice: la FDA sugiere medir el magnesio antes
 * y durante; AGA no lo hace de rutina y ACG no se pronuncia. Los estudios
 * observacionales ven más enfermedad renal y fracturas; el ensayo no.
 *
 * Cálculos propios: 1,4 % menos 1,0 % son 4 infecciones más por cada 1.000
 * personas en tres años. 11,98 menos 1,68 por 100.000 personas-año son unas
 * 10 nefritis más, cerca de 1 por cada 10.000 personas en un año.
 */
import {
  ACG, AGA_RETIRO, ALANAZI, BLANK, LAM, LAZARUS, MOAYYEDI, NYPAVER, PAWLUKIEWICZ, SRINUTTA,
  TAKEDA17,
} from './fuentes.mjs';

export default {
  titulo: 'Seguridad de los IBP: evidencia sobre efectos adversos del uso prolongado',
  estiloCitas: 'vancouver',
  duracion: 24,

  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Hoy vamos a hablar de miedo. Del que llega en un audio reenviado muchas veces y dice que el omeprazol pudre los huesos, daña los riñones y borra la memoria. Algo de eso tiene fundamento, otra parte no, y casi nada viene explicado. Vas a aprender a separar las cosas sin burlarte de nadie.',
  },
  objetivo: 'Vas a poder contestar «¿eso es malo tomarlo tanto tiempo?» con números que se entienden, y vas a saber a quién hay que vigilar de verdad.',
  gancho: {
    titulo: 'El audio de las once de la noche',
    texto: 'Tulia enseñó biología treinta y cuatro años en Tunja y no se asusta fácil. Pero a las once de la noche le llegó un audio de cuatro minutos. Una voz de médico decía que el omeprazol causa demencia y falla de los riñones. Tulia tiene una esofagitis grave que hace dos años le sangró. Esa misma noche botó la caja. Su cuñado Nepo oyó el mismo audio en la misma sala. Él toma la misma cápsula hace nueve años y no sabe por qué. Se encogió de hombros y siguió. Tres semanas después, Tulia casi no puede tragar la arepa. De los dos, ¿quién debía preocuparse?',
  },

  ilustraciones: [
    {
      tipo: 'foto',
      despuesDe: 0,
      src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp',
      ancho: 1440,
      alto: 811,
      alt: 'Dos mujeres sentadas a una mesa miran una tableta; hay un pastillero y una taza al lado.',
      pie: 'La noticia llega antes que la explicación. Tu trabajo empieza ahí.',
    },
    {
      tipo: 'revista',
      despuesDe: 2,
      src: '/img/clases/electrocardiograma-con-magnesio-bajo.webp',
      ancho: 800,
      alto: 410,
      alt: 'Electrocardiograma en papel cuadriculado con algunos latidos que se adelantan al ritmo normal.',
      pie: 'El corazón de un hombre de 77 años con el magnesio casi indetectable. Llevaba varios años con omeprazol y además tomaba furosemida. Algunos latidos se adelantan. Mejoró al suspender el omeprazol y reponer el magnesio [1]. Es un caso raro, y por eso se publicó.',
      credito: {
        fuente: 'Pawlukiewicz AJ, Geringer M, Dado D, et al. Cureus. 2020;12(5):e8191, figura 1',
        url: 'https://doi.org/10.7759/cureus.8191',
        licencia: 'CC BY 3.0',
        cambios: 'Sin cambios en la figura; se convirtió a formato web.',
      },
    },
    {
      tipo: 'revista',
      despuesDe: 3,
      src: '/img/clases/rinon-con-nefritis-por-omeprazol.webp',
      ancho: 750,
      alto: 565,
      alt: 'Microscopía de riñón teñida de rosado y morado: un ovillo redondo de aspecto normal rodeado por una multitud de células pequeñas y oscuras.',
      pie: 'Biopsia de riñón de un hombre de 59 años, tras unas ocho semanas de omeprazol. El filtro redondo está sano. Lo enfermo es lo que lo rodea: células de inflamación por todas partes. Su creatinina pasó de 0,9 a 4,19 y después quedó en 2,3 [2].',
      credito: {
        fuente: 'Nypaver J, Nair D, Deshpande S, et al. Cureus. 2024;16(2):e55035, figura 1',
        url: 'https://doi.org/10.7759/cureus.55035',
        licencia: 'CC BY 4.0',
        cambios: 'Sin cambios en la figura; se convirtió a formato web.',
      },
    },
    {
      tipo: 'revista',
      despuesDe: 4,
      src: '/img/clases/polipos-de-estomago-con-ibp-prolongado.webp',
      ancho: 750,
      alto: 649,
      alt: 'Endoscopia del estómago con varios pólipos pálidos señalados con flechas.',
      pie: 'Pólipos en el estómago de un hombre de 44 años con uso prolongado de un IBP. Sangraban y le causaron anemia. Un año después de suspenderlo ya no estaban [10]. Los pólipos con IBP suelen ser inofensivos; que sangren así es excepcional.',
      credito: {
        fuente: 'Takeda T, Asaoka D, Tajima Y, et al. Clin J Gastroenterol. 2017;10(5):478–84, figura 1',
        url: 'https://doi.org/10.1007/s12328-017-0756-x',
        licencia: 'CC BY 4.0',
        cambios: 'Sin cambios en la figura; se convirtió a formato web.',
      },
    },
  ],

  activacion: [
    { pregunta: 'En una ciudad, quienes cargan paraguas se resfrían más. ¿El paraguas da gripa?', respuesta: 'No. Los dos aparecen cuando llueve. Con los IBP pasa algo parecido: los toma más la gente que ya está enferma. Esa idea va a volver toda la clase.' },
    { pregunta: '¿Qué has oído decir de tomar omeprazol por años?', respuesta: 'Haz la lista. Al final podrás poner cada frase en una de tres cajas: probado, posible o sin sustento por ahora.' },
  ],

  objetivos: [
    'Distinguir una asociación de una causa cuando se habla de efectos adversos.',
    'Explicar los riesgos de los IBP con números absolutos.',
    'Reconocer las señales que hacen pensar en magnesio bajo, falta de vitamina B12 o nefritis.',
    'Decidir a quién vigilar y a quién revisar la indicación.',
  ],

  conceptos: [
    { icono: 'Scale', termino: 'Asociación', definicion: 'Dos cosas que aparecen juntas más de lo esperado. No dice cuál causa cuál, ni si una tercera las causa a las dos.' },
    { icono: 'Gauge', termino: 'Riesgo absoluto', definicion: 'Cuántas personas de cada mil tienen el problema. Es el número que la gente entiende. «El doble» no dice nada si no sabes el doble de qué.' },
    { icono: 'Activity', termino: 'Hipomagnesemia', definicion: 'Magnesio bajo en la sangre. Puede dar temblor, calambres y latidos desordenados [1].' },
    { icono: 'Filter', termino: 'Nefritis intersticial', definicion: 'Inflamación del riñón que rodea a los filtros, casi siempre por una reacción a un medicamento. Es rara y se puede detener si se reconoce [2].' },
    { icono: 'Eye', termino: 'Confusión', definicion: 'En estadística, un tercer factor que se mete en la foto. Por ejemplo, estar más enfermo lleva a tomar más pastillas y también a tener más problemas.' },
  ],

  mapa: {
    centro: 'IBP por años: qué pensar',
    ramas: [
      { titulo: 'Mejor probado', icono: 'ClipboardCheck', nodos: ['Infecciones intestinales'] },
      { titulo: 'Real, poco frecuente', icono: 'AlertTriangle', nodos: ['Magnesio bajo', 'Nefritis intersticial'] },
      { titulo: 'Posible, pequeño', icono: 'Search', nodos: ['Vitamina B12', 'Fracturas'] },
      { titulo: 'Sin prueba de causa', icono: 'Filter', nodos: ['Demencia', 'Infartos', 'Muerte temprana'] },
      { titulo: 'Qué hacer', icono: 'Route', nodos: ['Revisar la razón', 'Menor dosis útil', 'Vigilar a quien suma riesgos'] },
    ],
  },

  secciones: [
    {
      titulo: 'De dónde salió el audio',
      parrafos: [
        'El audio no lo inventó todo. Hay estudios que siguieron a miles de personas y encontraron que quienes tomaban un IBP tenían más fracturas, más neumonías, más enfermedad del riñón y más demencia [3]. Eso es cierto. Lo que el audio no contó es quiénes eran esas personas.',
        'Piensa en quién recibe un omeprazol por años. No es una muestra cualquiera. Es quien toma antiinflamatorios, quien tuvo un infarto, quien estuvo hospitalizado, quien va más al médico. Llega al estudio con más enfermedades desde el primer día. Si después le pasa algo, ¿fue la cápsula o fue lo que ya traía?',
        'Los investigadores tratan de emparejar a la gente para que la comparación sea justa. Pero hay cosas que no quedan escritas en una base de datos: qué tan frágil estaba, cuánto camina, quién le cocina. Por eso esos trabajos muestran **asociación** y no causa.',
        'Para saber si la culpa es de la cápsula hay que hacer algo distinto. Tomar miles de personas y dejar que una moneda decida quién la recibe y quién recibe una pastilla vacía. Con el sorteo, los frágiles quedan repartidos en los dos lados. Y eso se hizo.',
      ],
    },
    {
      titulo: 'La moneda al aire',
      parrafos: [
        'En ese ensayo participaron 17.598 personas de 65 años o más con enfermedad del corazón o de las arterias. La mitad recibió pantoprazol todos los días. La otra mitad, placebo. Las siguieron unos tres años y anotaron de todo: neumonías, fracturas, daño del riñón, demencia, cáncer y muerte [3,4].',
        '¿El resultado? En casi todo, los dos grupos terminaron iguales. Hubo una sola diferencia clara: las **infecciones intestinales**. Fueron 1,4 % con el pantoprazol y 1,0 % con el placebo [4]. Traducido: por cada mil personas, unas cuatro infecciones más en tres años. Tiene lógica. El ácido era el portero, y lo mandamos a descansar.',
        'Ahora la letra pequeña, porque también cuenta. Tres años no son diez. Un cáncer puede demorarse mucho más. Y algunos problemas fueron tan pocos que no se puede sacar una conclusión. De una infección grave del colon por Clostridioides difficile hubo apenas trece casos en total [4].',
        'Entonces la frase honesta no es «no hace nada». Tampoco es «hace todo eso». Es esta: **casi ningún miedo del audio se confirmó en el mejor estudio que tenemos, y no se puede descartar un riesgo pequeño a muy largo plazo** [3].',
      ],
    },
    {
      titulo: 'Los que son raros, y sí existen',
      parrafos: [
        'Que algo sea raro no significa que sea mentira. Dos efectos merecen que los reconozcas de lejos.',
        'El primero es el **magnesio bajo**. Al reunir 16 estudios con más de 131.000 personas, tenía el magnesio bajo el 19 % de quienes tomaban un IBP y el 14 % de quienes no. Con dosis altas la asociación era más fuerte [5]. En la mayoría no se siente. Cuando baja mucho, avisa con temblor, calambres, hormigueo y un corazón que salta latidos. El riesgo se suma si la persona también toma un diurético, que bota magnesio por la orina.',
        '¿Hay que medirlo a todo el mundo? Aquí las voces no coinciden. La agencia de Estados Unidos sugiere pensarlo antes de empezar y cada cierto tiempo. La Asociación Americana de Gastroenterología aconseja no hacerlo de rutina. El Colegio Americano dice que faltan datos para recomendar una cosa o la otra [3]. Mientras se ponen de acuerdo, sirve el sentido común: mídelo en quien toma diuréticos o digoxina, o tiene calambres que nadie explica.',
        'El segundo es la **nefritis intersticial**. El riñón se inflama como reacción al medicamento, y puede pasar a las pocas semanas. En Nueva Zelanda revisaron a más de medio millón de personas que habían usado un IBP. Entre quienes lo estaban tomando hubo unos doce casos al año por cada 100.000 personas, contra menos de dos entre quienes ya lo habían dejado [6]. Es cerca de una persona más por cada diez mil en un año.',
        'Es muy poco. Pero esa persona va a pasar por tu mostrador diciendo que se siente mal desde que empezó una cápsula nueva: cansancio, menos ganas de comer, a veces fiebre o brote. Si la creatinina subió sin otra explicación, tu pregunta por la fecha de inicio puede salvarle el riñón.',
      ],
    },
    {
      titulo: 'Los que se discuten',
      parrafos: [
        'La **vitamina B12** necesita ácido para soltarse de la comida. En un estudio con casi 26.000 personas con falta de B12, haber tomado un IBP dos años o más era más frecuente que en quienes no la tenían, con una razón de 1,65. A mayor dosis, más fuerte era la relación [7]. Tiene lógica biológica y la dosis pesa. Aun así, la guía de reflujo no pide medirla de rutina si no hay otro motivo [3]. La metformina, la edad avanzada, comer poca carne o una anemia sí son un motivo.',
        'El **hueso** es más difícil. Una revisión que reunió 27 trabajos encontró más fracturas de cadera, columna y muñeca. Al calificar la calidad, la certeza quedó entre baja y muy baja [8]. Y en el ensayo con sorteo no se vio más fracturas. Nadie debería tomar calcio solo porque toma un IBP [3]. Pero si la persona ya tiene osteoporosis, vale la pena preguntarse si la cápsula sigue haciendo falta.',
        'Con la **enfermedad renal crónica** ocurre lo mismo. Un estudio de más de diez mil personas encontró un 50 % más de riesgo, y al repetirlo en casi 250.000 la cifra bajó a 24 % [9]. El ensayo no lo confirmó. Fíjate en el patrón: mientras mejor es la comparación, más pequeño se vuelve el susto.',
        'De la **demencia** se puede decir algo todavía más simple. Los estudios que la asociaron tienen fallas, y en tres años de ensayo no apareció diferencia [3]. Nadie serio puede decirle a Tulia que su cápsula le está borrando la memoria.',
      ],
    },
    {
      titulo: 'A cada quien, su conversación',
      parrafos: [
        'Falta lo que ningún audio dice: **un riesgo se compara con el beneficio**. Y ahí Tulia y Nepo dejan de parecerse.',
        'Tulia tiene una esofagitis grave. La guía recomienda que personas como ella sigan el tratamiento sin fecha de cierre, a la menor dosis que funcione [3]. Para ella el peligro probado no está en la cápsula. Está en la caneca. Tres semanas sin protección bastaron para que el esófago volviera a cerrarse.',
        'Nepo no tiene ninguna razón conocida. Para él, hasta un riesgo diminuto es demasiado, porque no recibe nada a cambio. La Asociación Americana de Gastroenterología lo dice en una frase que vale para enmarcar: la decisión de suspender se toma **porque falta la indicación, no por miedo a los efectos adversos** [11].',
        'La química farmacéutica de la droguería de la plaza habló con los dos el mismo día. A Tulia le consiguió la cita que necesitaba y le pidió que retomara lo formulado mientras tanto. Le contó lo de los cuatro casos por mil, y le enseñó a lavarse las manos como si volviera a dictar laboratorio. Tulia se rio. «A mí dígame cuatro de mil y yo le entiendo. Lo que no entiendo es un doctor gritando».',
        'A Nepo le preguntó quién le había formulado eso. Se quedó pensando. Un ortopedista, en 2017, por un golpe en el hombro. Salió con una cita para revisarlo y con una cara nueva. El susto había llegado a la casa correcta y se había sentado en la silla equivocada.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'grafico',
      despuesDe: 2,
      titulo: 'La única diferencia clara del ensayo: infecciones intestinales en tres años',
      alt: 'Gráfico de barras: 1,4 por ciento de personas con infección intestinal con pantoprazol y 1,0 por ciento con placebo.',
      eje: 'Personas con infección intestinal, en porcentaje',
      barras: [
        { etiqueta: 'Con pantoprazol', valor: 1.4, rotulo: '1,4 %: 14 de cada 1.000', tono: 'alerta' },
        { etiqueta: 'Con placebo', valor: 1, rotulo: '1,0 %: 10 de cada 1.000', tono: 'normal' },
      ],
      nota: 'Razón de probabilidades de 1,33, con intervalo de 1,01 a 1,75. Participaron personas con enfermedad cardiovascular; en otras puede ser distinto.',
      fuente: 'Moayyedi y colaboradores, 2019: 17.598 participantes [4].',
    },
    {
      tipo: 'tabla',
      despuesDe: 4,
      titulo: 'Qué se dice, qué se sabe y qué haces',
      alt: 'Tabla con seis efectos atribuidos a los inhibidores de la bomba de protones, lo que muestran los estudios y la conducta en la farmacia.',
      columnas: ['Se dice que causa', 'Lo que muestran los estudios', 'Qué haces'],
      filas: [
        ['Infecciones intestinales', 'Confirmado en un ensayo: unas 4 más por cada 1.000 en tres años [4]', 'Enseña lavado de manos y agua segura. Pregunta por diarrea que no cede'],
        ['Magnesio bajo', 'Asociación consistente, mayor con dosis altas [5]', 'Pide medirlo si hay diurético, digoxina, calambres o arritmia'],
        ['Nefritis', 'Rara, pero real: cerca de 1 más por cada 10.000 al año [6]', 'Malestar y creatinina en alza tras empezarlo: remite pronto'],
        ['Falta de vitamina B12', 'Asociación con dos años o más de uso [7]', 'Pide medirla si también hay metformina, anemia u hormigueo'],
        ['Fracturas', 'Asociación de certeza baja o muy baja [8]', 'Si ya hay osteoporosis, revisa si el IBP sigue haciendo falta'],
        ['Demencia', 'Estudios con fallas; sin diferencia en el ensayo [3]', 'Tranquiliza y revisa la indicación, no el miedo'],
      ],
    },
    {
      tipo: 'flujo',
      despuesDe: 5,
      titulo: '«Oí que esto es malo»: cómo responder',
      alt: 'Flujo de dos preguntas: si hay síntomas que sugieran un efecto adverso y si existe una indicación vigente, con la conducta para cada respuesta.',
      preguntas: [
        { pregunta: '¿Tiene calambres, temblor, palpitaciones, menos orina, fiebre con brote o diarrea que no cede?', respuestas: [
          { cuando: 'Sí', hacer: 'Remite para valoración y exámenes. Escribe desde cuándo toma el IBP y qué más usa.', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue con la otra pregunta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Hay una razón vigente para tomarlo?', respuestas: [
          { cuando: 'Sí, y es fuerte: esofagitis grave, sangrado previo, protección necesaria', hacer: 'Explica que el beneficio pesa más. Que no lo suspenda por su cuenta [3].', tono: 'bien' },
          { cuando: 'No, o nadie la recuerda', hacer: 'Propón revisarlo con quien formula. No por miedo: porque sobra [11].', tono: 'alerta' },
        ] },
      ],
    },
    {
      tipo: 'clave',
      variante: 'dato',
      despuesDe: 2,
      titulo: 'Cuatro de cada mil',
      dato: '4 de cada 1.000',
      texto: 'Infecciones intestinales de más en tres años con un IBP diario. Es el número que se le dice a la persona. «Un tercio más de riesgo» es el mismo dato, y suena a sentencia.',
    },
  ],

  pausas: [
    {
      despuesDe: 2,
      objetivo: 1,
      pregunta: 'Un titular dice: «Quienes toman omeprazol tienen más demencia». ¿Cuál es la primera pregunta que le haces al titular?',
      opciones: [
        { texto: '¿Cuántos miligramos tomaban al día?', correcta: false, retro: 'Es útil, pero viene después. Primero hay que saber si los grupos eran comparables.' },
        { texto: '¿En qué país se hizo el estudio?', correcta: false, retro: 'Importa para aplicarlo aquí. Pero no resuelve si la cápsula fue la causa.' },
        { texto: '¿Las personas se repartieron por sorteo?', correcta: true, retro: 'Esa es. Sin sorteo, quienes lo toman pueden ser distintos desde el principio. Con sorteo, no se vio diferencia en tres años.' },
      ],
    },
    {
      despuesDe: 3,
      objetivo: 3,
      pregunta: 'Una señora toma esomeprazol y furosemida. Hace un mes tiene calambres y «brinquitos» en los párpados. ¿Qué propones?',
      opciones: [
        { texto: 'Un suplemento de magnesio de venta libre y volver en un mes.', correcta: false, retro: 'Puede que lo necesite, pero sin medirlo no sabes cuánto falta ni si hay otro problema, como el potasio.' },
        { texto: 'Una valoración pronta con magnesio, potasio y calcio en sangre.', correcta: true, retro: 'Dos medicamentos que bajan el magnesio y síntomas que encajan. Primero se mide, y después se decide qué ajustar.' },
        { texto: 'Suspender la furosemida, porque es la que bota el magnesio.', correcta: false, retro: 'Suspenderla sin saber por qué la toma puede descompensarle el corazón. Se avisa a quien formula.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 3, titulo: 'Practica la sospecha', texto: 'Preguntas para reconocer y reportar una reacción adversa, como la nefritis de esta clase.', boton: 'Ir a farmacovigilancia', ruta: '/examenes/examen-de-farmacovigilancia' },
    { titulo: 'Una anemia con varias pistas', texto: 'Revisa una anemia y piensa qué papel tienen el estómago y sus medicamentos.', boton: 'Resolver el caso', ruta: '/casos-clinicos/anemia-ferropenica' },
  ],

  ejemploResuelto: {
    titulo: 'Cómo se cuenta un riesgo',
    enunciado: 'Un señor con esófago de Barrett te muestra una noticia: «El omeprazol aumenta un 33 % las infecciones». Toma 20 mg al día por indicación de su gastroenterólogo. Quiere dejarlo.',
    pasos: [
      { titulo: 'Reconoce', accion: '«Qué bueno que preguntó antes de botarlo. Ese dato es cierto, y falta la mitad».', porque: 'Si empiezas negando, la persona se queda con la noticia y te pierde a ti.' },
      { titulo: 'Traduce', accion: '«De cada mil personas que no lo toman, a diez les da una infección intestinal en tres años. De cada mil que lo toman, a catorce» [4].', porque: 'El 33 % y los cuatro de mil son el mismo dato. Solo uno se puede imaginar.' },
      { titulo: 'Compara', accion: '«A usted se lo dieron para cuidar un esófago que ya cambió. En su caso se recomienda seguir» [3].', porque: 'El riesgo no significa nada sin el beneficio que tiene al frente.' },
      { titulo: 'Da algo que hacer', accion: '«Lávese las manos antes de comer, cuide el agua cuando viaje y, si le da una diarrea que no cede, consulte y diga que toma esto».', porque: 'El miedo baja cuando hay una acción posible. Además, esas medidas atacan justo el riesgo probado.' },
    ],
    conclusion: 'No le dijiste que no hay riesgo. Le dijiste cuál, de qué tamaño y qué hacer. Eso es informar.',
  },

  practica: {
    titulo: 'La creatinina de Yamid',
    objetivo: [3, 4],
    enunciado: 'Yamid tiene 47 años y maneja un taxi en Neiva. Hace seis semanas empezó omeprazol por una gastritis. Desde hace dos se siente agotado, sin hambre, con náuseas. En un control de la empresa le salió la creatinina en 2,1; el año pasado era 0,9. Te pregunta si puede comprar algo para las náuseas.',
    preguntas: ['¿Qué sospechas y qué dato te hace sospecharlo?', '¿Qué haces hoy?', '¿Qué reportas después?'],
    pistas: ['Compara la fecha en que empezó el medicamento con la fecha en que empezó el malestar.', 'La creatinina se duplicó en alguien que orinaba normal hace un año.', 'Una sospecha es suficiente para reportar. No hace falta la certeza.'],
    solucion: [
      'Se sospecha una nefritis intersticial por el IBP. Lo sugieren la fecha, el malestar general y una creatinina que pasó de 0,9 a 2,1 sin otra causa conocida.',
      'No se le vende algo para las náuseas. Se remite hoy para valoración, con una nota: medicamento, dosis, fecha de inicio y las dos creatininas. Se le pide no tomar antiinflamatorios. La decisión de suspender el omeprazol se toma ese mismo día con el médico.',
      'Se reporta como sospecha de reacción adversa al programa de farmacovigilancia, aunque todavía no haya biopsia.',
    ],
  },

  caso: {
    titulo: 'Doce años y ninguna pregunta',
    objetivo: [2, 4],
    contexto: 'Una mujer de 71 años toma omeprazol de 40 mg desde hace doce años, metformina y un diurético. Tiene osteoporosis. No recuerda por qué empezó el omeprazol. Se siente bien y te pide solo la caja de siempre.',
    pregunta: '¿Cuál es la mejor intervención?',
    opciones: [
      { texto: 'Recomendarle calcio, magnesio y vitamina B12 para compensar los años de uso.', correcta: false, retro: 'Es llenar de pastillas un problema que puede ser de una pastilla de más. Primero la indicación, y los exámenes antes que los suplementos.' },
      { texto: 'Proponer que se revise la indicación y que se midan magnesio y vitamina B12.', correcta: true, retro: 'Suma varios factores: dosis alta, muchos años, metformina y diurético. Aquí sí hay motivo para medir. Y falta lo más importante: saber si aún lo necesita.' },
      { texto: 'Explicarle que tiene un riesgo alto de demencia y que debe dejarlo cuanto antes.', correcta: false, retro: 'Eso no está probado, y dejarlo de golpe tras doce años le traería rebote. Asustar no es intervenir.' },
    ],
  },

  errores: [
    { error: 'Decir «eso es mentira de internet» y cerrar el tema.', correccion: 'Una parte es cierta. Reconócela, ponle tamaño y compárala con el beneficio.' },
    { error: 'Hablar en porcentajes de aumento.', correccion: 'Habla de personas de cada mil. Es el mismo dato y se puede imaginar.' },
    { error: 'Suspender el IBP por miedo en quien lo necesita.', correccion: 'Se suspende porque falta la indicación, no por los titulares [11].' },
    { error: 'Pedir exámenes a todo el mundo, o a nadie.', correccion: 'Mide en quien suma riesgos: diurético, metformina, dosis alta, síntomas o años sin revisión.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué los estudios sin sorteo pueden culpar a un IBP que no hizo nada?', respuesta: 'Porque lo toman más las personas que ya están más enfermas. Esa enfermedad puede ser la causa verdadera.' },
    { objetivo: 2, pregunta: '¿Cuántas infecciones intestinales de más hubo en el ensayo grande?', respuesta: 'Unas cuatro por cada mil personas en tres años: 14 contra 10.' },
    { objetivo: 3, pregunta: '¿Qué síntomas hacen pensar en magnesio bajo?', respuesta: 'Temblor, calambres, hormigueo y palpitaciones, sobre todo si también hay un diurético.' },
    { objetivo: 3, pregunta: '¿Qué pista de tiempo ayuda a sospechar una nefritis por IBP?', respuesta: 'Malestar y creatinina en alza pocas semanas después de empezarlo.' },
    { objetivo: 4, pregunta: 'De Tulia y Nepo, ¿a quién se le revisa el medicamento y por qué?', respuesta: 'A Nepo, porque no tiene indicación. Tulia tiene una esofagitis grave y debe continuar.' },
  ],

  resumen: [
    'Muchos riesgos atribuidos a los IBP vienen de estudios que muestran asociación. En el mejor ensayo, solo se confirmó un aumento pequeño de **infecciones intestinales** [4].',
    'El magnesio bajo y la nefritis son poco frecuentes y reales. Se reconocen preguntando por síntomas y por fechas.',
    'Se vigila a quien suma riesgos, no a todo el mundo.',
    'Se suspende **por falta de indicación, no por miedo** [11]. Y quien lo necesita, lo sigue tomando.',
  ],

  referencias: [
    PAWLUKIEWICZ, NYPAVER, ACG, MOAYYEDI, SRINUTTA, BLANK, LAM, ALANAZI, LAZARUS, TAKEDA17,
    AGA_RETIRO,
  ],

  keywords: [
    'efectos adversos del omeprazol', 'omeprazol por años', 'omeprazol y demencia', 'omeprazol y riñones', 'IBP magnesio bajo', 'IBP vitamina B12',
    'IBP fracturas', 'nefritis intersticial', 'seguridad de los IBP', 'asociación y causalidad', 'Clostridioides difficile',
  ],
};
