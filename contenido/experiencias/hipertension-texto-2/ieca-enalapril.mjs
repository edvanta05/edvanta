/**
 * El caso de Leocadia y los de la práctica son ficticios.
 *
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o partes clave: Sparks 2014, Hu 2023 (tos), Day 2025 (angioedema
 *     en Sudáfrica), Khalid 2026 (caso de las imágenes), Kanbay 2026.
 *   Solo el resumen: Todd 1986, Heran 2008 (Cochrane), Vukadinović 2019,
 *     Reichman 2017, Schmidt 2017, Al-Omari 2001, Lima 2008.
 *
 * NO se pudieron abrir la ficha técnica del enalapril ni la guía ESC 2024. Las
 * dosis iniciales y el ajuste renal salen de la monografía del vademécum del sitio,
 * que resume la ficha; el texto lo dice así.
 *
 * Diferencias entre fuentes:
 *   - Momento del angioedema: en Reichman es más frecuente en los primeros 30 días;
 *     en Day solo 31 de cada 100 casos pasaron en ese plazo y la mediana fue de casi
 *     siete años. Se cuentan las dos.
 *   - Dosis y tos: Hu dice que no parece depender de la dosis, y aclara que sus
 *     ensayos no permitieron medirlo.
 *
 * Cálculos propios: 13,5 − 8,5 = 5 puntos y 5 / 13,5 = 37 %, la fracción que da
 * Vukadinović. Creatinina: (1,15 − 0,92) / 0,92 = 25 %; (1,34 − 0,92) / 0,92 = 45,7 %.
 */
import { ALOMARI, DAY, HERANIECA, HU, KANBAY, KHALID, LIMA, REICHMAN, SCHMIDT, SPARKS, TODD86, VUKADINOVIC } from './fuentes.mjs';

export default {
  titulo: 'IECA: enalapril — mecanismo, posología, tos, angioedema y calidad',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Te damos la bienvenida a una clase del Curso de Farmacoterapia de la Hipertensión Arterial que empieza con una tos. Una de esas que mandan a la gente a comprar jarabe. Hoy vas a conocer el enalapril por dentro: por qué funciona, por qué hace toser, cuándo una lengua dormida es una urgencia y qué le pasa a la tableta en un lugar caliente.' },
  objetivo: 'El objetivo de esta clase es que sepas usar bien el enalapril: qué dosis esperar, qué vigilar, cómo distinguir una tos molesta de una reacción peligrosa y cómo cuidar la tableta.',
  gancho: {
    titulo: 'La voz de las seis de la mañana',
    texto: 'Leocadia lee las noticias en la emisora comunitaria de Cereté. Desde hace tres semanas la interrumpe una tos seca, justo cuando abre el micrófono. Ya compró un jarabe, después un antibiótico que le sobró a una vecina y ahora viene por loratadina. «Es el ventilador de la cabina», asegura. Le preguntas qué más toma. Saca del baúl de la moto una caja arrugada de enalapril. Empezó hace un mes. Y suelta algo de pasada: «El domingo se me durmió la lengua un rato, pero se me quitó sola».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una química farmacéutica muestra un pastillero a un hombre mayor y le explica cómo usarlo.',
      pie: 'Casi nadie relaciona una tos con la pastilla de la presión. Quien puede atar los dos cabos es quien pregunta qué más está tomando.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/lengua-y-labios-con-angioedema-por-ieca.webp', ancho: 750, alto: 494,
      credito: { fuente: 'Khalid M, Nafis S. Cureus. 2026;18(1):e100829, figura 1', url: 'https://doi.org/10.7759/cureus.100829', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Boca de un hombre con la lengua tan hinchada que sobresale entre los labios y no puede guardarla.',
      pie: 'Hombre de cincuenta y seis años que llevaba tres tomando perindopril, otro IECA. Después de la cena sintió la lengua dormida. Luego se hinchó tanto que no podía tragar, hablar ni guardarla. Mira que no hay ronchas en la piel. Así se ve una urgencia: el peligro no es la lengua, es el aire que deja de pasar [2].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/misma-boca-al-suspender-el-ieca.webp', ancho: 750, alto: 516,
      credito: { fuente: 'Khalid M, Nafis S. Cureus. 2026;18(1):e100829, figura 2', url: 'https://doi.org/10.7759/cureus.100829', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'La misma boca con la lengua y los labios de tamaño normal, después de suspender el medicamento.',
      pie: 'La misma persona, ya recuperada. Estuvo en cuidados intensivos y le suspendieron el IECA. Recibió también corticoides y antihistamínicos, que en este tipo de hinchazón suelen servir poco. Que se haya resuelto no permite volver a probar: un IECA no se le vuelve a dar [2].',
    },
  ],
  activacion: [
    { pregunta: 'Una persona tose hace tres semanas, sin fiebre y sin flema. ¿Qué le preguntarías antes de ofrecerle un jarabe?', respuesta: 'Qué medicamentos toma y desde cuándo. Si hay un nombre terminado en «pril», ya tienes una pista fuerte. Después vienen las otras: reflujo, asma, cigarrillo, gripas recientes.' },
    { pregunta: '¿Todas las hinchazones de labios son una alergia?', respuesta: 'No. La alergia clásica suele traer ronchas y rasquiña. La que producen los IECA viene por otro camino, casi nunca pica y no responde bien al antialérgico.' },
  ],
  objetivos: [
    'Explicar con una sola enzima por qué el enalapril baja la presión, hace toser y puede hinchar la lengua.',
    'Revisar la dosis de enalapril y pedir a tiempo potasio y creatinina.',
    'Decidir qué hacer ante una tos por IECA sin sumar jarabes ni antibióticos.',
    'Reconocer el angioedema y actuar como una urgencia.',
    'Aconsejar cómo guardar la tableta para que no se dañe con calor y humedad.',
  ],
  conceptos: [
    { icono: 'Split', termino: 'Enzima convertidora', definicion: 'La que fabrica la angiotensina II y, además, destruye la bradicinina. El enalapril la frena en los dos oficios [1].' },
    { icono: 'Waves', termino: 'Bradicinina', definicion: 'Sustancia que abre los vasos. Ayuda a bajar la presión, y acumulada se relaciona con la tos y la hinchazón [1].' },
    { icono: 'RefreshCw', termino: 'Profármaco', definicion: 'Medicamento que se toma dormido y el cuerpo despierta. El enalapril se vuelve enalaprilat, que es el que actúa.' },
    { icono: 'AlertTriangle', termino: 'Angioedema', definicion: 'Hinchazón profunda de labios, lengua, cara o garganta. Con un IECA no suele picar ni traer ronchas [2].' },
    { icono: 'Thermometer', termino: 'Producto de degradación', definicion: 'Lo que queda cuando el fármaco se daña. En el enalapril son dos, y aparecen con calor y humedad [3].' },
  ],
  mapa: {
    centro: 'Enalapril',
    ramas: [
      { titulo: 'Cómo actúa', icono: 'Split', nodos: ['Menos angiotensina II', 'Más bradicinina'] },
      { titulo: 'Dosis', icono: 'Gauge', nodos: ['10 a 40 mg al día', 'Menos si falla el riñón'] },
      { titulo: 'Vigilar', icono: 'ClipboardCheck', nodos: ['Potasio', 'Creatinina', 'Mareo'] },
      { titulo: 'Tos', icono: 'Wind', nodos: ['Seca', 'Se cambia, no se tapa'] },
      { titulo: 'Angioedema', icono: 'AlertTriangle', nodos: ['Urgencias ya', 'Nunca más un IECA'] },
      { titulo: 'La tableta', icono: 'Thermometer', nodos: ['Lugar fresco y seco', 'En su empaque'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un empleado con dos oficios',
      parrafos: [
        'Imagina una emisora pequeña con un solo empleado. Por la mañana enciende el transmisor. Por la tarde saca la basura. Si lo mandas de vacaciones, consigues silencio, que era lo que querías. Pero en una semana los corredores están llenos de bolsas.',
        'Ese empleado es la **enzima convertidora**. Su primer oficio es fabricar angiotensina II, la que cierra las arterias. Su segundo oficio es destruir la bradicinina, una sustancia que las abre [1].',
        'El enalapril lo manda de vacaciones. ¿Qué pasa? Se fabrica menos angiotensina II: los vasos se relajan y el riñón guarda menos sodio. Y la bradicinina se acumula. Eso también ayuda a bajar la presión. En un estudio con personas hipertensas, cuando se bloqueó la bradicinina, el efecto del IECA fue menor [1].',
        'O sea que las bolsas en el corredor no son pura molestia. Son parte del efecto. El precio es que, en algunas personas, esa misma acumulación irrita las vías aéreas. En unas pocas, hincha los tejidos. **Una enzima, tres consecuencias**: presión, tos y angioedema.',
        'Falta un detalle. El enalapril entra al cuerpo inactivo. Las enzimas lo convierten en enalaprilat, que es el que trabaja y el que sale por el riñón. Si el riñón va lento, se queda más tiempo.',
      ],
    },
    {
      titulo: 'Cuánto, y qué vigilar',
      parrafos: [
        'En hipertensión se usan **entre 10 y 40 miligramos al día**, en una toma o repartidos en dos [4]. El comienzo se escoge según la persona. La ficha técnica, que puedes consultar resumida en el vademécum de Edvanta, propone empezar más bajo si ya toma un diurético o si el riñón filtra poco. Con una filtración entre 10 y 30, por ejemplo, el inicio es de 2,5 miligramos.',
        '¿Por qué tanto cuidado con el diurético? Porque quien ha perdido líquido se sostiene gracias a la angiotensina. Si se la quitas de golpe, la presión se cae [4]. Por eso preguntas también por vómito, diarrea o días de poca comida. Y a una mujer que pueda quedar en embarazo se lo preguntas siempre: el enalapril puede dañar al bebé [5].',
        'Subir la dosis tiene un techo. Con la mitad de la máxima ya se obtiene cerca del noventa por ciento del efecto [6]. Y ningún IECA ha demostrado bajar más la presión que otro. Si alguien viene bien con uno, no hay razón para cambiarlo por moda.',
        'Ahora, los exámenes. Se piden **potasio y creatinina** antes de empezar y se repiten a las pocas semanas. Un aumento pequeño de la creatinina es esperable, porque baja la presión dentro del filtro. Pero no es un detalle para olvidar. En más de ciento veinte mil personas del Reino Unido, quienes subieron treinta por ciento o más tuvieron más infartos y más daño del riñón. Fueron pocas: casi dos de cada cien. Incluso subidas menores se asociaron con más riesgo [7]. No prueba que el medicamento sea la causa. Sí dice quién necesita que lo miren de cerca.',
      ],
    },
    {
      titulo: 'La tos que no pide jarabe',
      parrafos: [
        'Vuelve a la cabina de Leocadia. La tos por IECA es seca, terca, a veces con cosquilleo en la garganta. Suele aparecer en el primer mes. Es más frecuente en mujeres y en quienes no fuman. Y no parece depender de la dosis: bajarla de 20 a 10 no es la solución [8].',
        '¿Qué tan común es? Un análisis de sesenta y cinco mil personas lo comparó con placebo. Tosieron casi catorce de cada cien con el IECA y casi nueve de cada cien con la pastilla vacía [9]. Fíjate en lo segundo. **También se tose sin que el medicamento tenga la culpa.** Eso sí: en las personas con hipertensión, la gran mayoría de esas toses sí venía del IECA.',
        'Entonces haces dos preguntas. ¿Cuándo empezó la tos y cuándo empezó la tableta? ¿Hay fiebre, flema, pérdida de peso, ahogo, ardor en el estómago? Si aparece alguna de esas señales, la tos merece consulta por su cuenta.',
        '¿Y si todo apunta al enalapril? No se tapa con jarabe. No se trata con antibiótico. Tampoco sirve pasar a otro «pril», porque todos comparten la enzima. Se le escribe al médico y se propone **cambiar de familia**, casi siempre a un ARA-II. La tos se va sola entre una y cuatro semanas después de suspender [8]. Díselo, para que no piense que el cambio falló en el tercer día.',
      ],
    },
    {
      titulo: 'Cuando la lengua se duerme',
      parrafos: [
        'La tos molesta. El angioedema mata. Por eso la frase de Leocadia, esa que soltó de pasada, vale más que toda la tos.',
        'El angioedema es una hinchazón profunda de los labios, la lengua, la cara o la garganta. Puede empezar con un hormigueo o con la lengua dormida, como en el hombre de la imagen. No suele picar. No suele haber ronchas. Le pasa a muy poca gente: según los estudios, entre dos y diez de cada mil personas que toman un IECA [10].',
        '¿Cuándo aparece? Aquí las fuentes no coinciden. En Estados Unidos fue más frecuente en los primeros treinta días [11]. En Sudáfrica, donde casi todos tomaban enalapril, siete de cada diez casos llegaron después del primer mes. La mitad llevaba casi siete años con el medicamento [10]. La conclusión para el mostrador es la misma: **llevar años sin problemas no lo descarta**. En los dos estudios el riesgo fue mayor en personas de ascendencia africana. En un país como el nuestro, eso se pregunta y se enseña.',
        'Ante la sospecha no se espera a ver si pasa. Se suspende el enalapril y la persona va a urgencias, aunque se sienta mejor. Los antialérgicos, los corticoides y la adrenalina suelen servir poco, porque la causa es la bradicinina y no la histamina [2]. No la despaches con loratadina.',
        'Y queda escrito para siempre: **ningún IECA, nunca más**. En el estudio de Sudáfrica, las dos personas que necesitaron un tubo para respirar habían vuelto a recibir uno después del primer episodio [10].',
      ],
    },
    {
      titulo: 'La tableta también se enferma',
      parrafos: [
        'Queda la caja arrugada del baúl. En Cereté, a mediodía, el baúl de una moto al sol es un horno pequeño. Y si llovió, un horno húmedo.',
        'El enalapril en polvo, solo, aguanta bien. Mezclado con los demás ingredientes de la tableta se vuelve delicado: con calor y humedad se daña más rápido. Cuánto se daña depende de la receta de cada fabricante, sobre todo de si la mezcla es ácida o básica [12].',
        'Un equipo de Brasil guardó tabletas de 20 miligramos, de referencia y copias, seis meses en condiciones exigentes. Al final, la mayoría **ya no tenía la cantidad que decía la etiqueta** [3]. Es una prueba de laboratorio que aprieta a propósito; no dice qué pasa en una casa. Tampoco permite señalar a una copia ni a una marca. Lo que dice es que el lugar donde se guarda importa.',
        'Así que el consejo es concreto. En su blíster, en un sitio fresco y seco. Ni el baño, ni la cocina, ni el baúl. Si las tabletas cambiaron de color, se pegan o se desmoronan, no se toman.',
        'Con Leocadia hiciste tres cosas. La mandaste a urgencias esa misma mañana por la lengua, con una nota tuya. Llamaste a su médico. Y anotaste en su ficha, en rojo: «Posible angioedema por enalapril. No dar IECA». Volvió a los dos meses, con otra fórmula y sin tos. Contó que en la emisora ahora tiene una sección nueva los lunes. Se llama «¿Y usted qué está tomando?».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Una enzima frenada, tres consecuencias',
      alt: 'Al frenar la enzima convertidora bajan la angiotensina II y la presión, y la bradicinina acumulada puede dar tos o angioedema.',
      origen: 'El enalapril frena la enzima convertidora',
      nodos: [
        { dibujo: 'vaso', titulo: 'Menos angiotensina II', efecto: 'Baja la presión', texto: 'Los vasos se relajan y el riñón guarda menos sodio.', tono: 'bien' },
        { dibujo: 'pulmon', titulo: 'Más bradicinina en la vía aérea', efecto: 'Tos seca', texto: 'Molesta, no es peligrosa y se va al cambiar de familia.', tono: 'alerta' },
        { dibujo: 'celula', titulo: 'Más bradicinina en los tejidos', efecto: 'Angioedema', texto: 'Raro. Puede cerrar el paso del aire.', tono: 'alto' },
      ],
      resultado: 'El beneficio y las dos reacciones salen del mismo lugar.',
      fuente: 'referencias 1 y 2.',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Qué revisar con el enalapril',
      alt: 'Antes de entregar se revisan embarazo, angioedema previo, riñón, potasio y otros medicamentos.',
      columnas: ['Qué miras', 'Por qué', 'Qué haces'],
      filas: [
        ['Embarazo', 'Puede dañar al bebé', 'Llamas al médico ese día'],
        ['Angioedema previo', 'Puede repetirse peor', 'No se entrega'],
        ['Filtración del riñón', 'El enalaprilat se acumula', 'Dosis de inicio más baja'],
        ['Potasio alto', 'Puede subir más', 'Se corrige antes'],
        ['Diurético, vómito o diarrea', 'La presión puede caer', 'Inicio bajo y control'],
      ],
      nota: 'La dosis exacta la define quien formula, con la ficha técnica y los exámenes de la persona.',
      fuente: 'referencias 4, 5 y 10.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Tos con el IECA y con placebo',
      alt: 'Tosieron casi catorce de cada cien personas con un IECA y casi nueve de cada cien con placebo.',
      eje: 'Personas con tos, de cada 100',
      barras: [
        { etiqueta: 'Con un IECA', valor: 13.5, rotulo: '13,5', tono: 'alerta' },
        { etiqueta: 'Con placebo', valor: 8.5, rotulo: '8,5', tono: 'normal' },
      ],
      nota: 'Son 22 ensayos en personas con enfermedad cardiovascular. En hipertensión, 85 de cada 100 toses con el IECA se debieron al medicamento.',
      fuente: 'Vukadinović D, et al. Clin Pharmacol Ther. 2019;105(3):652-660.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Labios, lengua o garganta hinchados',
      texto: 'Suspende el IECA y manda a urgencias de inmediato, aunque la hinchazón sea leve o ya esté bajando. Si hay ahogo, voz tapada o babeo, llama a la línea de emergencias: no la mandes sola. Un antialérgico no reemplaza el hospital.',
      dato: 'Ya, no mañana',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: [1,2],
      pregunta: 'Un hombre toma hidroclorotiazida y lleva tres días con diarrea. Hoy le formularon enalapril 20 mg. ¿Qué te preocupa más?',
      opciones: [
        { texto: 'Que la diarrea impida que la tableta se absorba y no le haga nada.', correcta: false, retro: 'Es un problema menor. El mayor es el contrario: que le haga demasiado efecto de una vez.' },
        { texto: 'Que se le baje mucho la presión y se resienta el riñón.', correcta: true, retro: 'Así es. Perdió líquido y se sostiene con angiotensina. Al frenarla de golpe, la presión puede caer. Llamas antes de entregar.' },
        { texto: 'Que el enalapril y el diurético no se puedan tomar nunca al tiempo.', correcta: false, retro: 'Sí se pueden, y es una pareja común. El problema es empezar con dosis plena cuando la persona está deshidratada.' },
      ],
    },
    {
      despuesDe: 4, objetivo: [3,4],
      pregunta: 'Una señora con seis años de enalapril amaneció con el labio de arriba hinchado. No le pica y respira bien. ¿Qué haces?',
      opciones: [
        { texto: 'La remites a urgencias ya y le dices que no tome más el enalapril.', correcta: true, retro: 'Correcto. Seis años sin problemas no lo descartan [10], y puede avanzar en horas. Alguien debe acompañarla.' },
        { texto: 'Le das loratadina y le pides que vuelva mañana si no ha mejorado.', correcta: false, retro: 'No es histamina, así que el antialérgico suele servir poco. Y mañana puede ser tarde.' },
        { texto: 'Descartas el enalapril, porque una reacción así sale en los primeros días.', correcta: false, retro: 'En una serie grande, la mitad de los casos llegó después de casi siete años [10].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Ten a mano la dosis de inicio', texto: 'La monografía trae las dosis de la ficha técnica según el riñón, los diuréticos y la indicación.', boton: 'Consultar enalapril', ruta: '/vademecum/enalapril' },
    { titulo: 'Entrena el reporte de reacciones', texto: 'Un posible angioedema se suspende, se remite y se reporta. Practica la tercera parte.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'La creatinina subió. ¿Y ahora?',
    enunciado: 'Un hombre de sesenta y dos años empezó enalapril 10 mg hace tres semanas. Su creatinina pasó de 0,92 a 1,15 mg/dL. El potasio está en 4,8. Se siente bien y no toma antiinflamatorios. ¿Se suspende?',
    pasos: [
      { titulo: 'Saca la diferencia', accion: '1,15 menos 0,92 da 0,23.', porque: 'Lo que importa es cuánto cambió, no la cifra suelta.' },
      { titulo: 'Conviértela en porcentaje', accion: '0,23 dividido entre 0,92 da 0,25. Es un aumento del 25 por ciento.', porque: 'Se compara con su propio valor de antes, no con el rango del laboratorio.' },
      { titulo: 'Ubícala', accion: 'Está por debajo del 30 por ciento, el umbral que suelen usar las guías para reconsiderar.', porque: 'Una subida menor es esperable, pero no equivale a riesgo cero [7].' },
      { titulo: 'Busca qué más la sube', accion: 'Preguntas por antiinflamatorios, vómito, diarrea y diuréticos.', porque: 'Son causas que se pueden quitar.' },
      { titulo: 'Propón el paso', accion: 'Sigue igual y el control se adelanta: repetir creatinina y potasio en una o dos semanas.', porque: 'Con 25 por ciento no se suspende por reflejo, y tampoco se espera un año.' },
    ],
    conclusion: 'No se suspende con ese dato. Se informa al médico, se repite pronto y se le explica a la persona qué evitar.',
  },
  practica: {
    titulo: 'La misma cuenta, otra decisión',
    objetivo: [2,5],
    enunciado: 'Una mujer de setenta años toma enalapril hace un mes. La creatinina pasó de 0,92 a 1,34 mg/dL y el potasio, de 4,3 a 5,6. Compra diclofenaco por su cuenta para la rodilla. Además te muestra las tabletas: las pasó a un frasco de vidrio que guarda junto a la estufa, y dos se pegaron.',
    preguntas: ['¿Cuánto subió la creatinina, en porcentaje?', '¿Qué llama más la atención de la lista de compras?', '¿Qué haces con las tabletas?'],
    pistas: ['Resta y divide por el valor de antes.', 'Un antiinflamatorio reduce la sangre que llega al filtro del riñón.', 'Calor, vapor y fuera del blíster: piensa en la receta de la tableta.'],
    solucion: [
      '1,34 menos 0,92 da 0,42. Dividido entre 0,92 da 0,457: subió casi 46 por ciento.',
      'Pasa del 30 por ciento y además el potasio está alto. Es para llamar al médico hoy, no para el próximo control.',
      'El diclofenaco se suma al problema. Le pides que lo suspenda y le ofreces hablar con el médico de otra opción para el dolor.',
      'Esas tabletas no se usan. Se reemplazan por unas en su blíster y se guardan en un cuarto fresco y seco.',
    ],
  },
  caso: {
    titulo: 'El jarabe de la semana',
    objetivo: [1,3],
    contexto: 'Un profesor de treinta y nueve años empezó enalapril hace cinco semanas. Su presión bajó a 126 sobre 78. Tiene tos seca que no lo deja dormir, sin fiebre, sin flema y sin ahogo. No ha tenido hinchazón. Quiere un jarabe fuerte porque «la pastilla sí me sirvió».',
    pregunta: '¿Cuál es tu mejor respuesta?',
    opciones: [
      { texto: 'Le vendes el jarabe y le explicas que el cuerpo se acostumbra en unos meses.', correcta: false, retro: 'Puede durar mientras dure el medicamento. El jarabe tapa la pista y él termina dejando la tableta por su cuenta.' },
      { texto: 'Le escribes al médico para cambiar de familia y sigue con el enalapril mientras responde.', correcta: true, retro: 'Correcto. No hay señales de peligro, así que no se queda sin tratamiento. El cambio usual es a un ARA-II, y la tos cede entre una y cuatro semanas después [8].' },
      { texto: 'Le propones partir la tableta por la mitad y mirar si la tos se va con menos dosis.', correcta: false, retro: 'La tos no parece depender de la dosis [8]. Perdería control de la presión y seguiría tosiendo.' },
      { texto: 'Le sugieres pedir captopril, que es más suave con la garganta y también baja la presión.', correcta: false, retro: 'Es otro IECA y frena la misma enzima. No se ha visto diferencia de tos entre ellos [8].' },
    ],
  },
  errores: [
    { error: 'Tratar la tos por IECA con jarabe, antialérgico o antibiótico.', correccion: 'Se pregunta por la tableta, se descartan señales de alarma y se propone cambiar de familia.' },
    { error: 'Descartar el angioedema porque la persona lleva años con el medicamento.', correccion: 'Puede aparecer en cualquier momento. En una serie, la mitad pasó después de casi siete años [10].' },
    { error: 'Volver a dar un IECA porque el episodio «fue leve».', correccion: 'El siguiente puede cerrar la vía aérea. La advertencia se escribe en la historia y se le entrega a la persona.' },
    { error: 'Suspender por cualquier aumento de la creatinina, o no mirarla nunca.', correccion: 'Se calcula el porcentaje. Se repite pronto si subió, y desde 30 por ciento se reconsidera con el médico.' },
    { error: 'Guardar las tabletas en el baño, la cocina o el carro.', correccion: 'El calor y la humedad las dañan. Van en su blíster, en un lugar fresco y seco [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué el enalapril baja la presión y también hace toser?', respuesta: 'Porque frena una enzima con dos oficios. Deja de fabricar angiotensina II, y eso baja la presión. Deja de destruir bradicinina, y eso puede irritar la vía aérea.' },
    { objetivo: 2, pregunta: '¿Qué exámenes acompañan el inicio del enalapril?', respuesta: 'Potasio y creatinina, antes de empezar y de nuevo a las pocas semanas. El cambio de la creatinina se mira en porcentaje, contra el valor de esa persona.' },
    { objetivo: 3, pregunta: 'Alguien tose con enalapril y quiere pasarse a otro «pril». ¿Qué le dices?', respuesta: 'Que todos frenan la misma enzima y la tos seguiría. El cambio que sirve es de familia, y lo define su médico. La tos se va entre una y cuatro semanas después.' },
    { objetivo: 4, pregunta: '¿Cómo distingues un angioedema por IECA de una alergia común?', respuesta: 'Suele no picar ni traer ronchas, y no mejora con el antialérgico. Igual, no hace falta distinguirlos para actuar: labios, lengua o garganta hinchados van a urgencias.' },
    { objetivo: 5, pregunta: '¿Dónde se guarda el enalapril en una casa calurosa?', respuesta: 'En su blíster, en el cuarto más fresco y seco. Lejos del baño, la estufa, la ventana y la moto. Si se pega, se desmorona o cambia de color, no se toma.' },
  ],
  resumen: [
    'El enalapril frena una enzima con dos oficios: menos angiotensina II y más bradicinina.',
    'Se usan de 10 a 40 mg al día. La mitad de la dosis máxima da casi todo el efecto.',
    'Potasio y creatinina se miden antes y a las pocas semanas.',
    'La tos seca se resuelve cambiando de familia, no con jarabe.',
    'Lengua, labios o garganta hinchados: suspender, urgencias y ningún IECA nunca más.',
  ],
  referencias: [SPARKS, KHALID, LIMA, TODD86, KANBAY, HERANIECA, SCHMIDT, HU, VUKADINOVIC, DAY, REICHMAN, ALOMARI],
  keywords: ['enalapril', 'IECA', 'tos por IECA', 'angioedema', 'bradicinina', 'enalaprilat', 'dosis de enalapril', 'creatinina y potasio', 'estabilidad del enalapril', 'atención farmacéutica'],
};
