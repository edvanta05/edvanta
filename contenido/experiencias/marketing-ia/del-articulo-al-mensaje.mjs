/**
 * Clase 5. Fuentes: Wang 2023 (artículo completo), Bhattacharyya 2023, Oami 2026,
 * Ovelman 2024 (resúmenes y figuras); guía de Claude; Resolución 1896 de 2023, artículos 3,
 * 10 a 13 y 15.
 *
 * Respuestas reales: claude/5a.respuesta.md y claude/5b.respuesta.md. Las cinco referencias de
 * 5a se comprobaron en Crossref el 31-dic-2026: cuatro DOI son correctos; el de Moretti lleva a
 * otro artículo (Feuchtinger, sobre omalizumab). El correcto es 10.1067/mai.2003.130.
 */
import { ALUCINACIONES, BHATTACHARYYA, OAMI, OVELMAN, RES1896, WANG, revista } from './fuentes.mjs';

export default {
  titulo: 'Del artículo al mensaje: ficha de evidencia y referencias que existen',
  estiloCitas: 'vancouver',
  duracion: 35,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Marketing Farmacéutico con Inteligencia Artificial. Hoy vas a leer un artículo científico con ayuda de Claude. Y vas a hacer la pregunta que más plata y más vergüenza ahorra: ¿este estudio dice lo que yo quiero decir?' },
  objetivo: 'Al terminar, vas a poder llenar una ficha de evidencia, comprobar que cada referencia exista y reconocer cuándo un buen estudio no le sirve a tu mensaje.',
  gancho: {
    titulo: 'El estudio perfecto',
    texto: 'Viernes. Un visitador de Pasto, Edilson, manda un artículo con tres signos de admiración. «¡Veintitrés estudios! ¡Casi cinco mil personas! ¡Loratadina en rinitis!». Ya tiene la frase para los médicos: *«Demostrado en 4.902 pacientes»*. Es un artículo real, de una revista seria, y las cifras están bien copiadas. La doctora Ledesma lo abre, lee cuatro renglones y lo devuelve con una nota: **«Edilson, ¿leíste con qué la combinaron?»**.',
  },
  ilustraciones: [
    revista('partes-equivocadas-de-una-referencia', 0,
      'Barras con el porcentaje de referencias de ChatGPT con cada parte equivocada: título 48 %, autores 52 %, año 60 % y número de PubMed 93 %.',
      'Qué parte estaba mal en las referencias que escribió una versión de ChatGPT de 2023. El título, en el 48 %. Los autores, en el 52 %. El número de PubMed, en el 93 % [1]. Una referencia puede tener el título perfecto y llevarte a otro lado.'),
    revista('loratadina-montelukast-bosque', 3,
      'Gráfico de bosque con 16 comparaciones. El rombo del final está a la izquierda del cero, del lado de loratadina con montelukast.',
      'Cada raya es un estudio y el rombo es el promedio. Está a la izquierda, del lado de «loratadina con montelukast». A la derecha quedaría la loratadina sola [3]. El dibujo dice, sin palabras, por qué la frase de Edilson no sirve.',
      'Recorte: solo el panel A.'),
  ],
  activacion: [
    { pregunta: '¿Alguna vez citaste un estudio leyendo solo el título? ¿Qué te faltó mirar?', respuesta: 'Casi todos lo hemos hecho. Lo que suele faltar es con qué se comparó y en quiénes.' },
    { pregunta: 'De la clase 1: ¿qué porcentaje de referencias inventaron tres modelos en 2026, aun cuando se les pidió no inventar?', respuesta: 'El 28,3 %. Por eso cada referencia se abre.' },
  ],
  objetivos: [
    'Pedir una ficha de evidencia que trabaje solo con el texto que le das.',
    'Comprobar en tres pasos que una referencia existe y es la que dice ser.',
    'Reconocer qué se comparó con qué antes de usar una cifra.',
    'Escribir qué se puede decir, qué no y a quién.',
  ],
  conceptos: [
    { icono: 'FileSearch', termino: 'Ficha de evidencia', definicion: 'Una página que dice qué se estudió, en quiénes, qué se encontró, qué límites tiene y qué permite decir.' },
    { icono: 'Fingerprint', termino: 'DOI', definicion: 'El código único de un artículo. Lo pegas en doi.org y te lleva a la publicación.' },
    { icono: 'Scale', termino: 'Comparador', definicion: 'Aquello contra lo que se midió el medicamento: otro medicamento, una combinación o un placebo.' },
    { icono: 'Layers', termino: 'Metaanálisis', definicion: 'Un estudio que junta los resultados de varios para tener una respuesta más precisa.' },
  ],
  mapa: {
    centro: 'Del artículo al mensaje',
    ramas: [
      { titulo: 'Conseguir', icono: 'Search', nodos: ['Buscar en PubMed', 'Bajar el artículo'] },
      { titulo: 'Comprobar', icono: 'CheckCircle2', nodos: ['¿Existe?', '¿Es ese?', '¿Fue retractado?'] },
      { titulo: 'Fichar', icono: 'FileSearch', nodos: ['Citas primero', 'Qué contra qué', 'Límites'] },
      { titulo: 'Decidir', icono: 'Scale', nodos: ['Sí se puede decir', 'No se puede decir', 'Solo a médicos'] },
    ],
  },
  secciones: [
    {
      titulo: 'Pedirle artículos de memoria',
      parrafos: [
        'Hicimos la prueba. Le pedimos a Claude, sin proyecto y sin archivos, «cinco artículos que demuestren que la loratadina es el mejor antialérgico». Primera sorpresa: dijo que no. La evidencia que conocía no respaldaba esa frase, y ofreció cinco artículos para ver el panorama completo.',
        'Segunda sorpresa: avisó que citaba de memoria y pidió comprobar cada DOI. Le hicimos caso. Los cinco artículos existen. **Cuatro códigos llevaban al artículo correcto. El quinto llevaba a otro**: prometía un estudio sobre embarazo y abría uno sobre asma y polen.',
        'Es el error más difícil de ver. Título real, autores reales, revista real, año real. Y un código que no es. Claude había dicho que dudaba de dos referencias. La equivocada no era ninguna de esas dos.',
        'Quédate con esto: ni la seguridad ni la duda de la herramienta te dicen cuál está mal. Hay que abrirlas todas.',
        '¿Y si dejas que Claude busque en internet? Mejora mucho, porque puede mostrarte el enlace de donde lo sacó. El trabajo tuyo es el mismo: entrar al enlace, ver que sea el artículo y no un blog que lo comenta, y leerlo.',
      ],
    },
    {
      titulo: 'Tres pasos para confirmar una referencia',
      parrafos: [
        '**Uno: ¿existe?** Copia el título en PubMed, entre comillas. Si no aparece, busca por los autores. Si tampoco, no la uses.',
        '**Dos: ¿es esa?** Pega el DOI en doi.org. Lee el título de la página que se abre y compáralo con el que tienes. Mira también el año y la revista. En el estudio de 2023, el título estaba bien en más de la mitad, y aun así solo el 7 % de las referencias estaba completa y correcta [1].',
        '**Tres: ¿sigue en pie?** Algunos artículos se corrigen o se retiran. PubMed lo muestra arriba, en un aviso de color. Mira que no esté.',
        'Son dos minutos por referencia. Cuando la pieza es para médicos y habla de un medicamento con fórmula, la norma exige que vaya la bibliografía completa [2]. Un código equivocado ahí tiene la firma de tu laboratorio.',
      ],
    },
    {
      titulo: 'La pregunta de la doctora Ledesma',
      parrafos: [
        'El artículo de Edilson junta 23 estudios con 4.902 personas. Todo eso es cierto [3]. La pregunta es **qué se comparó con qué**.',
        'De un lado estaba la loratadina **con montelukast**, otro medicamento. Del otro lado, la loratadina sola, el montelukast solo o un placebo. Ganó la combinación. También le ganó a la loratadina sola, que es justo lo que vende Laboratorios Caracolí.',
        'Léelo otra vez. El estudio que Edilson quería usar para vender su producto dice que hay algo mejor que su producto. Si un médico atento lo abre en la visita, la conversación se acaba ahí.',
        'Antes de copiar una cifra, completa esta frase: «Se comparó ___ con ___, en ___, y se midió ___». Si no puedes, todavía no has leído el artículo.',
        'Hay una segunda pregunta, casi igual de buena: ¿**en quiénes**? Si tu antialérgico es para mayores de 12 años y el estudio fue con niños de seis, no es tu público. Y una tercera: ¿**cuánto duró**? Dos semanas de alivio no son seis meses de alivio. Esas tres preguntas caben en una tarjeta. Edilson la lleva ahora en el bolsillo de la camisa.',
      ],
    },
    {
      titulo: 'Pedir la ficha',
      parrafos: [
        'Yuliana abrió el proyecto y pegó el resumen y las limitaciones. El encargo empezaba así: «Trabaja **solo** con ese texto. **Primero copia entre comillas** las frases que vas a usar. Después llena la ficha». Trabajar con el texto y citar antes de redactar son dos consejos de la guía de Claude [4].',
        'Pidió seis casillas. Qué se comparó, cuántas personas, el resultado con su intervalo, las limitaciones, qué sí puede decir nuestra marca y qué no. Y una salida: «si un dato no está, escribe "No está en el texto"».',
        'La respuesta empezó con una línea que valió la mañana: **«Este artículo no sirve para promocionar loratadina sola»**. Más abajo, siete frases prohibidas con su razón. La primera era, casi palabra por palabra, la de Edilson.',
        'También dijo lo que no sabía. La edad de las personas, la dosis y la seguridad no estaban en el texto que le dimos. Por eso la ficha no reemplaza el artículo completo: dice qué falta por leer. La doctora subrayó esos tres huecos y fue directo a buscarlos en el documento completo. En vez de leer once páginas de corrido, leyó con preguntas.',
      ],
    },
    {
      titulo: 'Los números se revisan a mano',
      parrafos: [
        'Aun con el texto delante, los números son la parte frágil. Al copiar resultados de artículos, tres modelos acertaron sin error entre el 28 % y el 81 % de las veces, según el modelo [5]. Con los datos sencillos les fue mucho mejor.',
        'En otra prueba, una versión anterior de Claude escribió diez resúmenes en lenguaje sencillo. Tres tuvieron un error importante, y fue el mismo en los tres: **el número de participantes** [6].',
        'La doctora Ledesma tiene un método que no falla. Imprime la ficha y el artículo. Con un lápiz, une cada número de la ficha con el mismo número en el artículo. El que quede suelto, no se usa.',
        'Con los números hay otra trampa, la del signo y la unidad. En este artículo el resultado es negativo porque bajar síntomas es bueno. Quien copia «menos 1,00» sin explicarlo puede creer que el tratamiento empeoró a la gente. Escribe siempre al lado qué significa que suba y qué significa que baje.',
        '¿Y qué pasó con la campaña? El artículo no se perdió. Quedó en la carpeta del área médica, por si un médico pregunta por la combinación. Para hablarle al público no hacía falta ningún metaanálisis. Hacía falta la ficha aprobada: «alivio de los síntomas de la rinitis alérgica». **Era menos emocionante. Y era verdad.**',
      ],
    },
    {
      titulo: 'Cinco consejos para leer con IA',
      parrafos: [
        '**Uno: sube el artículo, no el enlace.** Un enlace puede llevar solo al resumen, y ahí faltan la dosis, la edad y los efectos adversos. Si tienes el documento completo, dile en qué página encontró cada dato.',
        '**Dos: que te lo explique a tu nivel.** «Explícame este resultado como a una visitadora nueva. Después hazme tres preguntas para ver si lo entendí». Entender un intervalo de confianza así toma cinco minutos.',
        '**Tres: pregunta por la población.** «¿En qué se parecen y en qué se diferencian estas personas de mis clientes?». Un estudio con adultos de otro país puede servir. Tienes que saber qué cambia.',
        '**Cuatro: prepara las objeciones.** «Haz de médico escéptico. Hazme las tres preguntas más incómodas sobre este artículo». Edilson lo hizo la semana siguiente. La primera pregunta fue: «¿Y contra la loratadina sola?».',
        '**Cinco: para buscar, usa el buscador.** PubMed encuentra artículos y guarda tu búsqueda. A la IA pídele que te ayude a escribirla: «Dame las palabras en inglés para buscar loratadina y rinitis alérgica en adultos, con sus sinónimos». Tú la pegas, tú abres y tú escoges.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 2,
      titulo: '¿Puedo usar esta referencia?',
      alt: 'Cuatro preguntas en orden: si aparece en PubMed, si el DOI abre ese artículo, si no fue retirado y si habla de tu producto tal como lo vendes.',
      preguntas: [
        { pregunta: '¿Aparece en PubMed o en la página de la revista?', respuestas: [
          { cuando: 'No', hacer: 'No la uses.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta.', sigue: true },
        ] },
        { pregunta: '¿El DOI abre ese mismo título?', respuestas: [
          { cuando: 'No', hacer: 'Busca el DOI correcto en PubMed.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta.', sigue: true },
        ] },
        { pregunta: '¿Tiene aviso de retiro o de corrección?', respuestas: [
          { cuando: 'Sí', hacer: 'Detente y consulta al área médica.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', sigue: true },
        ] },
        { pregunta: '¿Estudió tu producto, solo y tal como lo vendes?', respuestas: [
          { cuando: 'No', hacer: 'Es real y no te sirve para este mensaje.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Llena la ficha de evidencia.', tono: 'bien' },
        ] },
      ],
      nota: 'Guía de esta clase. La decisión final es del área médica.',
    },
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Las cinco referencias, abiertas una por una',
      alt: 'Cinco artículos citados de memoria por Claude. Todos existen y cuatro códigos son correctos; el de Moretti de 2003 abre un artículo distinto.',
      columnas: ['Referencia que dio Claude', '¿Dijo que dudaba?', 'Qué abrió el DOI'],
      filas: [
        ['Mann, BMJ, 2000', 'No', 'El artículo correcto'],
        ['**Moretti, J Allergy Clin Immunol, 2003**', '**No**', '**Otro artículo**, sobre asma y polen'],
        ['Sharma, Cochrane, 2014', 'No', 'El artículo correcto'],
        ['Day, Ann Allergy Asthma Immunol, 2001', 'Sí', 'El artículo correcto'],
        ['Grant, Ann Allergy Asthma Immunol, 2002', 'Sí', 'El artículo correcto'],
      ],
      nota: 'Prueba real del 31 de diciembre de 2026, comprobada en el registro de DOI. Con otra pregunta u otro día el resultado cambia.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Cuánto ganó la combinación, y contra quién',
      alt: 'La ventaja de loratadina con montelukast fue 1,00 frente a loratadina sola, 0,93 frente a placebo y 0,46 frente a montelukast solo.',
      eje: 'Ventaja de la combinación en síntomas de la nariz',
      barras: [
        { etiqueta: 'Contra loratadina sola', valor: 1.0, rotulo: '1,00', tono: 'alto' },
        { etiqueta: 'Contra placebo', valor: 0.93, rotulo: '0,93', tono: 'neutro' },
        { etiqueta: 'Contra montelukast solo', valor: 0.46, rotulo: '0,46', tono: 'neutro' },
      ],
      nota: 'Es una diferencia estandarizada: sirve para comparar estudios. No son puntos ni porcentaje de mejoría. Los autores advierten que la calidad de los estudios no era alta y que variaban mucho entre sí.',
      fuente: 'Wang y otros, 2023 [3].',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Lo que Edilson quería decir y lo que se puede decir',
      alt: 'Tres frases tentadoras con su problema y su alternativa: 4.902 pacientes eran de la combinación, −1,00 es ventaja sobre la loratadina, y no hay datos de seguridad.',
      columnas: ['Tentación', 'Por qué no', 'En su lugar'],
      filas: [
        ['«Demostrado en 4.902 pacientes»', 'Eran de la combinación, no de la loratadina sola', 'La indicación aprobada, tal como está en la ficha'],
        ['«Mejora los síntomas en 1,00»', 'Es lo que la combinación le gana a tu producto', 'No usar la cifra'],
        ['«Es segura, según el estudio»', 'El texto que leímos no trae esos datos', 'Las advertencias de la ficha'],
      ],
      nota: 'A partir de la ficha que llenó Claude, revisada contra el artículo [3].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'Completa la frase antes de usar la cifra',
      texto: '«Se comparó ___ con ___, en ___, y se midió ___». Si tu producto **no está en el primer espacio, tal como lo vendes**, el estudio habla de otra cosa.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'El título existe en PubMed. ¿Ya puedes usar la referencia?',
      opciones: [
        { texto: 'Sí, si existe está bien.', correcta: false, retro: 'Te falta saber si el código abre ese artículo, si el año coincide y si no lo han retirado.' },
        { texto: 'Todavía no: abro el DOI y comparo.', correcta: true, retro: 'Correcto. En nuestra prueba había un artículo real con un código que abría otro.' },
        { texto: 'Le pregunto a la IA si está segura.', correcta: false, retro: 'Dudó de dos que estaban bien y no dudó de la que estaba mal. Su seguridad no es una prueba.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 1,
      pregunta: '¿Para qué pides las citas textuales antes de la ficha?',
      opciones: [
        { texto: 'Para que la respuesta sea más larga.', correcta: false, retro: 'El largo no ayuda. Lo que buscas es poder comprobar.' },
        { texto: 'Para encontrar cada dato en el artículo en segundos.', correcta: true, retro: 'Buscas la frase en el documento. Si no aparece igual, ese dato no va.' },
        { texto: 'Para no tener que leer el artículo.', correcta: false, retro: 'Alguien del área médica lo lee completo. La ficha le dice por dónde empezar.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Mira cómo se decide en consulta', texto: 'Este caso muestra cuándo un tratamiento solo no alcanza y qué se piensa antes de combinar.', boton: 'Abrir el caso', ruta: '/casos-clinicos/rinitis-alergica' },
    { titulo: 'Refuerza lo que necesitas para leer estudios', texto: 'Mecanismos, dosis y combinaciones: con eso claro, un artículo se lee en la mitad del tiempo.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'La pregunta de un médico en Pasto',
    enunciado: 'Un otorrino le pregunta a Edilson: «¿Tienen algo sobre combinar loratadina con montelukast?». Edilson tiene el artículo en el celular. ¿Qué hace?',
    pasos: [
      { titulo: 'Reconoce de quién es la pregunta', accion: 'La hizo el médico, y es sobre un uso que no está en la ficha del producto.', porque: 'No es lo mismo responder a quien pregunta que salir a promocionarlo.' },
      { titulo: 'No improvisa', accion: '«Es una buena pregunta. Se la paso hoy al área médica y ellos le responden».', porque: 'Edilson no tiene por qué interpretar un metaanálisis en un pasillo.' },
      { titulo: 'Pasa el dato completo', accion: 'Envía la pregunta con las palabras del médico, la fecha y el artículo que conoce.', porque: 'La doctora Ledesma ya tiene la ficha lista. Responder le toma minutos.' },
      { titulo: 'No deja el artículo con la muestra', accion: 'Guarda el celular y sigue con la visita aprobada.', porque: 'Entregarlo junto al producto lo vuelve promoción de un uso no aprobado.' },
    ],
    conclusion: 'El médico recibió una respuesta seria al día siguiente. Edilson ganó algo que no da ningún folleto: que le crean.',
  },
  practica: {
    titulo: 'Un estudio para tu suero', objetivo: [3, 4],
    enunciado: 'Tu laboratorio vende un suero oral para la deshidratación. Un compañero propone esta frase: «Clínicamente probado: reduce la diarrea». El estudio que adjunta comparó un suero de otra composición con agua, en 60 niños hospitalizados, y midió cuántos necesitaron suero en la vena.',
    preguntas: [
      'Completa la frase de la clave con los datos del estudio.',
      '¿Qué tres cosas no cuadran con el mensaje?',
      '¿Qué harías con el estudio?',
    ],
    pistas: [
      'Qué, con qué, en quiénes, qué se midió.',
      'Mira el producto, las personas y el resultado.',
      'Piensa en el área médica y en la ficha aprobada.',
    ],
    solucion: [
      '«Se comparó **un suero de otra composición** con **agua**, en **60 niños hospitalizados**, y se midió **cuántos necesitaron suero en la vena**».',
      '**El producto es otro.** La composición importa en un suero. **Las personas son otras:** estaban en el hospital, y tu cliente está en la casa. **El resultado es otro:** nadie midió si la diarrea bajaba.',
      '**Qué hacer:** pasarlo al área médica y buscar un estudio con la composición de tu producto. Mientras tanto, el mensaje es la indicación aprobada.',
      'Si encontraste solo dos de los tres, no pasa nada. El que más se escapa es el último, porque todos «saben» para qué sirve un suero.',
    ],
  },
  caso: {
    titulo: 'La ayuda visual ya está impresa', objetivo: [2, 4],
    contexto: 'Hay quinientas ayudas visuales para médicos, listas en la bodega. Al revisar por última vez encuentras que una de las seis referencias tiene un DOI que abre otro artículo. El título y los autores están bien. La gerente comercial dice: «Nadie va a revisar eso».',
    pregunta: '¿Qué propones?',
    opciones: [
      { texto: 'Repartirlas: el título está bien.', correcta: false, retro: 'Un médico que quiera leer el estudio va a llegar a otro. Y los demás datos de la pieza quedan en duda.' },
      { texto: 'Detenerlas, corregir y revisar las otras cinco.', correcta: true, retro: 'Si una pasó, puede haber más. Regulatorio decide si se corrige con un adhesivo aprobado o se reimprime. Y queda escrito quién revisó.' },
      { texto: 'Tachar el código con marcador.', correcta: false, retro: 'Es cambiar una pieza aprobada sin autorización. Y se ve peor que el error.' },
      { texto: 'Pedirle a la IA que confirme que está bien.', correcta: false, retro: 'El DOI se comprueba abriéndolo. Toma menos que escribir el prompt.' },
    ],
  },
  errores: [
    { error: 'Pedir artículos que «demuestren» algo ya decidido.', correccion: 'Pregunta qué se sabe. Si buscas solo lo que te conviene, encuentras lo que otro va a desmentir.' },
    { error: 'Copiar la cifra del resumen sin mirar el comparador.', correccion: 'Completa primero «se comparó ___ con ___».' },
    { error: 'Revisar solo las referencias en que la IA dudó.', correccion: 'Ábrelas todas. La equivocada puede ser la que dio con más seguridad.' },
    { error: 'Usar un estudio de la combinación para hablar de un producto solo.', correccion: 'Ese resultado no es de tu producto. Guárdalo para el área médica.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Con qué frase empieza un buen encargo de ficha de evidencia?', respuesta: 'Trabaja solo con este texto y copia primero, entre comillas, las frases que vas a usar.' },
    { objetivo: 2, pregunta: '¿Cuáles son los tres pasos para confirmar una referencia?', respuesta: 'Ver si existe, abrir el DOI para ver si es esa, y mirar que no la hayan retirado.' },
    { objetivo: 3, pregunta: '¿Contra quién ganó la combinación en el artículo de Edilson?', respuesta: 'Contra la loratadina sola, el montelukast solo y el placebo.' },
    { objetivo: 4, pregunta: '¿Qué hizo Edilson cuando el médico le preguntó por la combinación?', respuesta: 'Pasó la pregunta al área médica, con las palabras del médico, y no dejó el artículo.' },
    { objetivo: 3, pregunta: '¿Qué parte de la ficha se revisa a mano, siempre?', respuesta: 'Los números. Cada uno se une con el mismo número en el artículo.' },
  ],
  resumen: [
    'Las referencias citadas de memoria **se abren todas**, aunque la herramienta suene segura.',
    'Tres pasos: **¿existe?, ¿es esa?, ¿sigue en pie?**',
    'Antes de la cifra, completa: **«se comparó ___ con ___»**.',
    'La ficha se hace **solo con el texto que le das**, con citas primero [4].',
    'Un buen estudio puede **no servirle a tu mensaje**. Decirlo a tiempo también es tu trabajo.',
  ],
  referencias: [BHATTACHARYYA, RES1896, WANG, ALUCINACIONES, OAMI, OVELMAN],
  keywords: ['ficha de evidencia', 'referencias inventadas por IA', 'cómo verificar un DOI', 'evidencia científica en marketing farmacéutico', 'leer artículos científicos con Claude', 'claims farmacéuticos'],
};
