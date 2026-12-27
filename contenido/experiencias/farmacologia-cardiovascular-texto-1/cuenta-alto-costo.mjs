/**
 * Fuentes abiertas el 27-dic-2026. Marelbis y las demás personas y listas son ficticias.
 *
 * Texto completo: nota pública de la Cuenta de Alto Costo del 24-ago-2026 sobre su libro 2025, y su página
 *   de enfermedad renal crónica (datos 2023); Awdishu 2025 (KDIGO 2024 para farmacéuticos).
 * NO se abrió el libro 2025 completo: pide registro. Por eso la clase no da cifras por departamento ni
 *   el control de la hipertensión o la diabetes de 2025, y lo dice.
 * Solo resumen: ninguna otra.
 *
 * Errata: Awdishu, tabla 3, invierte las unidades de la RAC. Aquí se usan las correctas:
 *   A1 menos de 30 mg/g, A2 de 30 a 300, A3 más de 300.
 * Cálculos propios: 6.703.467 + 2.541.648 + 1.502.681 = 10.747.796 diagnósticos en 7.074.181 personas.
 *   6.703.467 / 7.074.181 = 94,8 %; 2.541.648 / 7.074.181 = 35,9 %; 1.502.681 / 7.074.181 = 21,2 %.
 *   100 - 64,93 = 35,07 % sin estadio. 47,94 - 30,54 = 17,4 puntos.
 *   100 - 47,94 = 52,06; 100 - 30,54 = 69,46.
 *   Lista inventada: 400 personas, 230 con creatinina (57,5 %), 180 con RAC (45 %), 160 con las dos (40 %).
 */
import { cacLibro, cacErc, awdishu, decreto780 } from './fuentes.mjs';

export default {
  titulo: 'Cuenta de Alto Costo: HTA, diabetes y ERC en cifras',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Cardiovascular. Hoy hay números, y te prometemos que ninguno va a llegar solo. Detrás de cada uno vas a encontrar gente que cruza un río, que espera un examen o que no sabe que su riñón está enfermo.' },
  objetivo: 'El objetivo de esta clase es que sepas leer las cifras de la Cuenta de Alto Costo sin exagerarlas, y que puedas convertir una de ellas en una lista de personas a quienes llamar mañana.',
  gancho: {
    titulo: 'El informe de las ocho de la mañana',
    texto: 'Marelbis es química farmacéutica en una institución de Magangué. A las ocho tiene comité. En la pantalla hay un número en rojo: solo cuatro de cada diez personas del programa tienen completos los exámenes del riñón. Alguien suspira y dice que la gente no colabora. Otro propone cambiar el color de la gráfica. La miran a ella. ¿Qué pregunta harías tú antes de buscar culpables?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/rinon-sano-en-ecografia.webp', ancho: 694, alto: 477,
      alt: 'Ecografía de un riñón alargado, con borde gris y centro claro. Una línea punteada marca su largo: trece centímetros.',
      pie: 'Un riñón adulto normal en una ecografía. La línea punteada mide su largo, cerca de trece centímetros. Los asteriscos señalan sus partes. El borde gris y el centro claro se distinguen bien.',
      credito: { fuente: 'Hansen KL, Nielsen MB, Ewertsen C. Diagnostics (Basel). 2015;6(1):2, figura 1', url: 'https://doi.org/10.3390/diagnostics6010002', licencia: 'CC BY 4.0', cambios: 'Se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/rinon-pequeno-por-enfermedad-cronica.webp', ancho: 698, alto: 567,
      alt: 'Ecografía de un riñón muy pequeño y blanquecino, de menos de cuatro centímetros, difícil de distinguir de lo que lo rodea.',
      pie: 'Un riñón en la etapa final de la enfermedad crónica. Mide menos de cuatro centímetros y ya no se distinguen sus partes. Compáralo con el primero. Entre los dos hay años en los que un examen de sangre y uno de orina podían haber avisado.',
      credito: { fuente: 'Hansen KL, Nielsen MB, Ewertsen C. Diagnostics (Basel). 2015;6(1):2, figura 25', url: 'https://doi.org/10.3390/diagnostics6010002', licencia: 'CC BY 4.0', cambios: 'Se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Si en un barrio aparecen más casos de una enfermedad que el año pasado, ¿hay más enfermos?', respuesta: 'Puede ser. También puede que ahora se busquen mejor, que se reporten más o que las personas vivan más tiempo. Hoy vas a aprender a separar esas explicaciones.' },
    { pregunta: '¿Qué dos exámenes pedirías para saber cómo está un riñón?', respuesta: 'Una creatinina en sangre, para calcular cuánto filtra, y una albúmina en orina, para saber si el filtro deja escapar proteína. Cada uno cuenta una parte distinta.' },
  ],
  objetivos: [
    'Explicar qué reúne la Cuenta de Alto Costo y quiénes le reportan.',
    'Leer un aumento de casos sin confundirlo con más personas enfermas.',
    'Justificar por qué el riñón se evalúa con dos exámenes y no con uno.',
    'Convertir un indicador bajo en una lista de personas y una tarea con fecha.',
  ],
  conceptos: [
    { icono: 'Database', termino: 'Cuenta de Alto Costo', definicion: 'Organización que reúne y analiza los datos de personas con enfermedades de alto costo afiliadas al sistema de salud colombiano [1].' },
    { icono: 'Users', termino: 'Prevalencia', definicion: 'Cuántas personas viven con una enfermedad en un momento, sin importar cuándo empezó.' },
    { icono: 'Droplets', termino: 'Relación albúmina-creatinina', definicion: 'Examen en una muestra de orina que muestra si el riñón deja escapar albúmina. Se abrevia RAC. Se considera aumentada desde 30 miligramos por gramo [2].' },
    { icono: 'Filter', termino: 'Filtración glomerular estimada', definicion: 'Cálculo de cuánta sangre limpia el riñón por minuto. Parte de la creatinina y usa una fórmula [2].' },
    { icono: 'Target', termino: 'Indicador', definicion: 'Una fracción con apellido: a cuántas personas se les hizo algo, de cuántas les correspondía, en qué fechas.' },
  ],
  mapa: {
    centro: 'De la cifra a la persona',
    ramas: [
      { titulo: 'Leer', icono: 'BookOpen', nodos: ['¿De cuántas personas?', '¿En qué fechas?', '¿Con qué fórmula?'] },
      { titulo: 'Dudar bien', icono: 'HelpCircle', nodos: ['Más casos puede ser más búsqueda', 'Cambió la ecuación', 'Falta el dato de muchos'] },
      { titulo: 'Buscar', icono: 'Search', nodos: ['Quién no tiene creatinina', 'Quién no tiene RAC', 'Quién toma antiinflamatorios'] },
      { titulo: 'Actuar', icono: 'Phone', nodos: ['Llamar', 'Resolver la barrera', 'Volver a contar'] },
    ],
  },
  secciones: [
    {
      titulo: 'La lista de pasajeros',
      parrafos: [
        'Marelbis creció al lado del puerto. Su papá manejaba una chalupa por el Magdalena y no arrancaba sin la lista de pasajeros. «El motor te lleva», le decía. «La lista te dice a quién dejaste en la orilla».',
        'La **Cuenta de Alto Costo** es una lista enorme. Desde 2008, las EPS y otras entidades le reportan cada año a sus afiliados con enfermedad renal crónica. También a quienes tienen las dos enfermedades que más la anteceden: hipertensión y diabetes [1].',
        'Para el periodo que cerró en junio de 2025 había **7.074.181 personas** en esa lista [3]. La hipertensión aparecía en unos 6,7 millones. La diabetes, en 2,5 millones. La enfermedad renal, en millón y medio.',
        'Haz la suma. Da más de diez millones, y las personas son siete. No es un error. **Una misma persona puede tener dos o las tres.** Por eso no se tratan en tres filas distintas. Es el mismo pasajero con tres maletas.',
        'Un detalle más, y es importante. En la lista están las personas afiliadas y **reportadas**. Quien tiene la presión alta y nunca se la ha tomado no aparece. Quien no ha podido entrar al sistema, tampoco. La cifra cuenta a los que ya encontramos.',
      ],
    },
    {
      titulo: 'Subió veinte por ciento: ¿nos asustamos?',
      parrafos: [
        'La enfermedad renal reportada creció **veinte por ciento** en un año [3]. Dicho así, suena a epidemia. Antes de escribirlo en una cartelera, busca otro número: los casos nuevos crecieron cerca de tres por ciento [3].',
        '¿Cómo puede crecer tanto el total si los nuevos casi no cambiaron? La propia entidad lo explica. La población envejece. Las personas viven más con la enfermedad. Y el sistema identifica y reporta mejor a quienes ya la tenían [3].',
        'Es como la lista del puerto. Si hoy anotan a los que antes subían sin anotarse, la lista crece. El río lleva la misma gente.',
        'Hay otra razón para ir despacio. En 2025 cambió la fórmula con la que se calcula la filtración. Antes se usaba Cockcroft-Gault y ahora se usa CKD-EPI 2021. Con el cambio, más de trescientas mil personas pasaron de una etapa a otra entre la dos y la tres [3]. **A sus riñones no les pasó nada ese día. Cambió la regla de medir.** La entidad pide tratar el 2025 como un punto de partida nuevo.',
      ],
    },
    {
      titulo: 'Los que viajan sin asiento',
      parrafos: [
        'Ahora el dato que de verdad debería quitarnos el sueño. De quienes tienen enfermedad renal reportada, solo a sesenta y cinco de cada cien se les pudo asignar una etapa. A los demás no se les encontró una creatinina del periodo [3].',
        'Piénsalo desde el mostrador. **Una de cada tres personas con el riñón enfermo no tiene en el reporte qué tan enfermo está.** No sabes si la metformina que lleva necesita revisión. Tampoco si el antiinflamatorio que pide le puede hacer mucho daño.',
        'Y falta el segundo examen. La creatinina dice cuánto filtra el riñón. La RAC dice si el filtro está roto y deja escapar albúmina. Una persona puede filtrar bien y perder albúmina. Si solo miras la sangre, no la ves.',
        'La guía mundial del riñón clasifica con los dos [2]. En Colombia, entre los adultos sin diálisis ni trasplante, **cuarenta y uno de cada cien** tenían ambos en el último año [3].',
        'Hay otra trampa bonita para entrenar el ojo. El mismo informe dice que en ocho de cada diez personas el riñón no está perdiendo función a un ritmo acelerado. Suena muy bien. Sigue leyendo: ese cálculo solo se pudo hacer en **treinta y seis de cada cien** [3]. Del resto no se sabe, porque hacen falta varias creatininas para comparar.',
        'Cuando veas un porcentaje, pregunta siempre por los que quedaron fuera de la cuenta. A menudo son los que más te necesitan.',
      ],
    },
    {
      titulo: 'La orilla también cuenta',
      parrafos: [
        'Ese cuarenta y uno es un promedio, y los promedios esconden gente. En el régimen contributivo fueron cuarenta y ocho de cada cien. En el subsidiado, **treinta y uno** [3].',
        '¿La gente del subsidiado colabora menos? El dato no dice eso. Dice que a menos personas les llegó el examen. Entre la orden y el resultado hay autorizaciones, transporte, laboratorios lejanos y días sin trabajar.',
        'Tradúcelo a personas. En un grupo de cien del contributivo, a cincuenta y dos les falta al menos un examen. En uno de cien del subsidiado, a sesenta y nueve. En los dos lados hay trabajo. En uno hay bastante más.',
        'Al final del camino espera la diálisis. En 2025 había cerca de treinta y dos mil personas en hemodiálisis. Tres de cada diez adultos la recibían por un catéter, cuando la meta es menos de uno de cada diez [3]. El catéter a veces es necesario. Pero cuando se usa mucho tiempo trae más infecciones, y su uso alto suele hablar de una preparación que llegó tarde.',
        'Hay algo que esta clase no te puede dar. El libro completo tiene más detalle por región y por enfermedad, y se consulta con registro en la página de la entidad. Si tu comité va a tomar decisiones, ábrelo allá. No uses una cifra que viste de paso, tampoco una de aquí sin su fecha.',
      ],
    },
    {
      titulo: 'Del rojo a los nombres',
      parrafos: [
        'Volvamos al comité. Marelbis no defiende a nadie ni acusa a nadie. Pregunta: «**¿Quiénes son los que faltan?**».',
        'La sala se queda callada, porque nadie había mirado la lista. El programa tiene cuatrocientas personas. Con creatinina hay 230. Con RAC, 180. Con las dos, 160. O sea que faltan 240, y ya no son un color. Son 240 nombres con teléfono.',
        'No puede llamarlos a todos el lunes. Entonces ordena. Primero, quienes tienen diabetes o enfermedad renal conocida y ningún examen. Entre ellos, quienes toman un medicamento para la presión de los que tocan el riñón y además un diurético. Son pocos, y son los que menos pueden esperar.',
        'En las primeras veinte llamadas aparece el patrón. La mayoría sí se hizo la creatinina. La RAC no, porque la orden decía «parcial de orina» y el laboratorio hizo eso. **No faltaba colaboración. Faltaba una palabra bien escrita.**',
        'Prepara la llamada como preparas una entrega. Di quién eres y por qué llamas. Pregunta antes de explicar: «¿Le han pedido un examen de orina este año? ¿Qué pasó con esa orden?». Anota la respuesta con sus palabras. Si alguien te cuenta que orina espuma, que se le hinchan los pies o que compra pastillas para el dolor cada semana, esa persona sube en la lista y su médica lo sabe hoy.',
        'Tu parte es encontrar eso y contarlo. Ordenar el examen le toca a quien tiene esa función en tu institución. Explicarle a la persona para qué sirve, sí es tuyo. Informar y educar sobre el uso correcto de los medicamentos es parte del servicio farmacéutico [4].',
        'Tres meses después el número vuelve al comité. Marelbis lleva la lista impresa. Le pone un visto a cada nombre que subió a la chalupa. Los que siguen en la orilla los lee en voz alta.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 1,
      titulo: 'Una lista, tres enfermedades que se cruzan',
      alt: 'De cada cien personas reportadas, 95 tienen hipertensión, 36 diabetes y 21 enfermedad renal crónica.',
      eje: 'Personas con cada diagnóstico, de cada 100 reportadas. Suman más de 100 porque varias tienen dos o tres.',
      barras: [
        { etiqueta: 'Hipertensión', valor: 94.8, rotulo: '94,8 %', tono: 'normal' },
        { etiqueta: 'Diabetes', valor: 35.9, rotulo: '35,9 %', tono: 'alerta' },
        { etiqueta: 'Enfermedad renal crónica', valor: 21.2, rotulo: '21,2 %', tono: 'alto' },
      ],
      nota: 'Es el reparto dentro de esta lista, no en toda Colombia. No significa que 95 de cada cien colombianos tengan hipertensión.',
      fuente: 'cálculo propio con los datos de la Cuenta de Alto Costo, julio de 2024 a junio de 2025 [3].',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Quiénes tienen los exámenes del riñón',
      alt: 'La creatinina se midió en 58 de cada cien adultos, la relación albúmina-creatinina en 45 y las dos en 41; en el régimen contributivo las dos llegaron a 48 y en el subsidiado a 31.',
      eje: 'Adultos con el examen en el último año, de cada 100.',
      barras: [
        { etiqueta: 'Creatinina', valor: 57.54, rotulo: '57,5 %', tono: 'normal' },
        { etiqueta: 'RAC en orina', valor: 44.79, rotulo: '44,8 %', tono: 'alerta' },
        { etiqueta: 'Las dos', valor: 41.28, rotulo: '41,3 %', tono: 'alerta' },
        { etiqueta: 'Las dos, contributivo', valor: 47.94, rotulo: '47,9 %', tono: 'normal' },
        { etiqueta: 'Las dos, subsidiado', valor: 30.54, rotulo: '30,5 %', tono: 'alto' },
      ],
      nota: 'Se cuentan adultos sin diálisis ni trasplante. Entre los dos regímenes hay 17 puntos de diferencia.',
      fuente: 'Cuenta de Alto Costo, periodo 2025 [3].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Dos exámenes, dos preguntas',
      alt: 'La creatinina permite calcular la filtración y clasifica de G1 a G5; la relación albúmina-creatinina mide el escape de albúmina y clasifica de A1 a A3.',
      columnas: ['Pregunta', 'Creatinina y filtración', 'Relación albúmina-creatinina'],
      filas: [
        ['Se toma en', 'Sangre', 'Orina'],
        ['Contesta', '¿Cuánto filtra?', '¿El filtro deja escapar albúmina?'],
        ['Se clasifica', 'De **G1**, 90 o más, a **G5**, menos de 15', '**A1**, menos de 30 mg/g; **A2**, de 30 a 300; **A3**, más de 300'],
        ['Si la miras sola', 'No ves a quien filtra bien y pierde albúmina', 'No sabes cuánto riñón queda'],
      ],
      nota: 'Para hablar de enfermedad crónica, la alteración debe durar al menos tres meses. Un resultado aislado se repite.',
      fuente: 'guía KDIGO 2024, resumida para farmacéuticos [2].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato',
      titulo: 'Antes de decir «subió»',
      texto: 'Pregunta tres cosas: si cambió la forma de medir, si ahora se busca más y si el grupo es el mismo. Si una respuesta es sí, compara con cuidado.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'De un indicador en rojo a una llamada',
      alt: 'Se revisa si el dato es confiable, se identifica a quienes faltan y se resuelve la causa que más se repite.',
      preguntas: [
        { pregunta: '¿Sabes de cuántas personas sale el número y de qué fechas?', respuestas: [
          { cuando: 'No', hacer: 'Consigue la lista antes de proponer nada.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Separa a quienes les falta el examen.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Alguno de los que faltan corre más riesgo?', respuestas: [
          { cuando: 'Sí: diabetes, riñón enfermo o varios medicamentos', hacer: 'Llámalos primero, esta semana.', tono: 'alto', sigue: true },
          { cuando: 'No', hacer: 'Prográmalos por fecha de control.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Se repite la misma causa en las llamadas?', respuestas: [
          { cuando: 'Sí', hacer: 'Lleva esa causa al comité con un ejemplo y una propuesta.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Resuelve caso por caso y vuelve a contar en tres meses.', tono: 'bien' },
        ] },
      ],
      fuente: 'orden propuesto por esta clase.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un titular dice: «La enfermedad renal aumentó veinte por ciento en Colombia en un año». ¿Qué le falta?',
      opciones: [
        { texto: 'Nada, porque la cifra sale de una fuente oficial.', correcta: false, retro: 'La cifra es real. El titular deja pensar que enfermó un veinte por ciento más de gente, y eso no lo muestra.' },
        { texto: 'Aclarar que también se identifica y se reporta mejor.', correcta: true, retro: 'Los casos nuevos crecieron cerca de tres por ciento. El resto puede venir de mejor registro y de más años de vida.' },
        { texto: 'Decir que el aumento es falso porque cambió la fórmula.', correcta: false, retro: 'El cambio de fórmula movió a la gente de etapa y obliga a comparar con cuidado. No vuelve falso el dato.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Un hombre con diabetes trae una creatinina normal y dice que su riñón está perfecto. ¿Qué le preguntas?',
      opciones: [
        { texto: 'Si le han hecho una prueba de albúmina en la orina.', correcta: true, retro: 'Puede filtrar bien y estar perdiendo albúmina. Sin ese examen falta media respuesta.' },
        { texto: 'Si se la puede repetir en otro laboratorio de confianza.', correcta: false, retro: 'Repetir el mismo examen no contesta la otra pregunta: si el filtro deja escapar albúmina.' },
        { texto: 'Nada, porque la creatinina normal descarta el daño.', correcta: false, retro: 'No lo descarta. El escape de albúmina puede aparecer con una filtración normal.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Mira qué pasa cuando el riñón falla', texto: 'Un caso con exámenes, medicamentos y la explicación de cada respuesta.', boton: 'Resolver el caso', ruta: '/casos-clinicos/enfermedad-renal-cronica' },
    { titulo: 'Repasa la diabetes de esa misma lista', texto: 'Un paciente completo para practicar la lectura de sus resultados.', boton: 'Abrir el caso', ruta: '/casos-clinicos/diabetes-tipo-2' },
  ],
  ejemploResuelto: {
    titulo: 'El programa que empeoró de un año a otro',
    enunciado: 'En una institución de Sincelejo, las personas en etapa 3 de enfermedad renal pasaron de 60 a 84 en un año. El gerente quiere saber si el programa está fallando. El número de afiliados es casi el mismo. Este año el laboratorio empezó a reportar la filtración con CKD-EPI 2021.',
    pasos: [
      { titulo: 'Saca la cuenta', accion: 'De 60 a 84 son 24 más. Divides 24 entre 60 y da 40 por ciento de aumento.', porque: 'Primero se mide el tamaño del cambio, y después se explica.' },
      { titulo: 'Pregunta si cambió la regla', accion: 'Sí: el laboratorio pasó a otra fórmula.', porque: 'En el país, ese cambio movió a más de trescientas mil personas entre las etapas dos y tres [3].' },
      { titulo: 'Mide a todos con la misma vara', accion: 'Pides que calculen la filtración del año pasado con la fórmula nueva, usando la misma creatinina.', porque: 'Solo así se comparan dos años de verdad.' },
      { titulo: 'Mira lo que queda', accion: 'Con la misma fórmula, el año pasado serían 79. El aumento real es de cinco personas.', porque: 'Cinco es un número que se puede revisar nombre por nombre.' },
      { titulo: 'Convierte el dato en tarea', accion: 'Revisas las cinco historias: qué toman, si compran antiinflamatorios y si tienen RAC.', porque: 'Una etapa nueva puede exigir revisar dosis, y eso se le informa a medicina.' },
    ],
    conclusion: 'El programa no se dañó en un año. Cambió la vara. Aun así, quedaron cinco personas que sí necesitan una mirada.',
  },
  practica: {
    titulo: 'El tablero de otra sede', objetivo: [3, 4],
    enunciado: 'Una sede tiene 200 personas con diabetes. Hay 150 con creatinina del último año, 70 con RAC y 60 con las dos. El coordinador propone una charla general sobre el cuidado del riñón, un sábado, para todos.',
    preguntas: ['¿Qué porcentaje tiene la evaluación completa?', '¿Cuál de los dos exámenes está frenando el resultado?', '¿Qué harías antes de la charla?'],
    pistas: ['Divide a quienes tienen las dos entre el total.', 'Compara 150 con 70.', 'Una charla sirve si el problema es que la gente no sabe. ¿Ya comprobaste que es eso?'],
    solucion: [
      '**Treinta por ciento.** Sesenta entre doscientos.',
      '**La RAC.** La sangre llega a tres de cada cuatro personas y la orina a una de cada tres. Las personas sí van al laboratorio.',
      '**Averiguar la causa.** Revisas veinte órdenes de personas con creatinina y sin RAC. Miras si se pidió, cómo se escribió y si el laboratorio la procesa. Después decides. Si la orden no existe, la charla del sábado no la va a crear.',
    ],
  },
  caso: {
    titulo: 'Una meta y un atajo', objetivo: [1, 4],
    contexto: 'Se acerca el cierre del reporte. Faltan los exámenes de 40 personas. Un compañero sugiere copiar la creatinina del año pasado con fecha de este mes. «Seguro les dio igual», dice. «Y así salimos en verde».',
    pregunta: '¿Qué respondes?',
    opciones: [
      { texto: 'Aceptar, si la persona no ha tenido síntomas en todo el año.', correcta: false, retro: 'El riñón se daña sin avisar. Además, es un dato falso en una historia clínica.' },
      { texto: 'Copiarla solo en los menores de cincuenta años, que tienen menos riesgo.', correcta: false, retro: 'Sigue siendo inventar un resultado. La edad no lo vuelve cierto.' },
      { texto: 'Negarte, reportar el vacío y citar primero a los de más riesgo.', correcta: true, retro: 'Un dato faltante muestra a quién buscar. Un dato inventado lo esconde y puede terminar en una dosis equivocada.' },
      { texto: 'Dejar que lo decida el área de sistemas, que maneja el reporte.', correcta: false, retro: 'Ya sabes que sería falso. Pasarlo a otra oficina no lo corrige.' },
    ],
  },
  errores: [
    { error: 'Sumar hipertensión, diabetes y enfermedad renal para decir cuántas personas hay.', correccion: 'Una persona puede tener las tres. El total de personas se reporta aparte: 7.074.181 [3].' },
    { error: 'Comparar las etapas de 2025 con las de 2024 como si nada.', correccion: 'Cambió la ecuación. El 2025 es una línea de base nueva [3].' },
    { error: 'Dar por sano un riñón con la creatinina normal.', correccion: 'Falta la RAC. Los dos exámenes contestan preguntas distintas.' },
    { error: 'Culpar a la gente de un indicador bajo.', correccion: 'Revisa primero la orden, la autorización, el laboratorio y el transporte.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Quiénes le reportan a la Cuenta de Alto Costo?', respuesta: 'Las EPS y otras entidades obligadas. Informan cada año de sus afiliados con enfermedad renal crónica, hipertensión o diabetes.' },
    { objetivo: 2, pregunta: 'El total de casos sube mucho y los nuevos casi no cambian. ¿Qué puede estar pasando?', respuesta: 'Que se identifica y reporta mejor a quienes ya la tenían, y que las personas viven más años con la enfermedad.' },
    { objetivo: 3, pregunta: '¿Qué muestra la RAC que la creatinina no muestra?', respuesta: 'Si el filtro del riñón deja escapar albúmina, aunque la filtración todavía sea normal.' },
    { objetivo: 4, pregunta: '¿Cuál es la primera pregunta ante un indicador bajo?', respuesta: '¿Quiénes son los que faltan? Con la lista se puede ordenar por riesgo, llamar y encontrar la causa.' },
  ],
  resumen: [
    'En el periodo 2025 había **7.074.181 personas** reportadas con hipertensión, diabetes o enfermedad renal. Muchas tienen más de una.',
    'Más casos reportados **no siempre son más enfermos**. Además, en 2025 cambió la ecuación.',
    'El riñón se evalúa con **creatinina y RAC**. Las dos juntas llegaron a 41 de cada cien adultos.',
    'La brecha entre regímenes habla de **acceso**, no de falta de interés.',
    'Un indicador sirve cuando se vuelve **una lista, una llamada y una fecha**.',
  ],
  referencias: [cacErc, awdishu, cacLibro, decreto780],
  keywords: ['Cuenta de Alto Costo', 'hipertensión en Colombia cifras', 'diabetes en Colombia', 'enfermedad renal crónica en Colombia', 'indicadores de nefroprotección', 'relación albúmina creatinina', 'CKD-EPI 2021', 'gestión del riesgo'],
};
