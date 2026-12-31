/**
 * Clase 2. Fuentes leídas el 31-dic-2026: ayuda oficial de Claude (proyectos, archivos,
 * privacidad y cómo reducir errores); Circular Externa 002 de 2024 de la SIC; Ley 1581
 * de 2012; Resolución 1896 de 2023, artículo 15; Oami 2026; Gim 2024 (figura 2).
 *
 * Las respuestas son reales: claude/2a (sin proyecto), claude/2b (con instrucciones y
 * ficha) y claude/3a (con los cuatro archivos). Se pidieron por la línea de comandos de
 * Claude con las mismas instrucciones y archivos que la clase enseña a poner.
 */
import { ALUCINACIONES, ARCHIVOS, CREARPROYECTO, GIM, LEY1581, OAMI, PRIVACIDAD, PROYECTOS, RES1896, SIC002, revista } from './fuentes.mjs';

export default {
  titulo: 'Claude paso a paso: tu primer proyecto de marketing farmacéutico',
  estiloCitas: 'vancouver',
  duracion: 35,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Marketing Farmacéutico con Inteligencia Artificial. Hoy te sientas frente a la pantalla. Vas a crear un proyecto en Claude, a darle la ficha de tu producto y a escribirle las reglas de la casa. En el video ves cada paso, uno detrás de otro.' },
  objetivo: 'Al terminar, vas a tener un proyecto listo, con instrucciones y textos aprobados, y vas a saber qué información se queda por fuera.',
  gancho: {
    titulo: 'La ficha delante',
    texto: 'Martes, siete de la mañana. Yuliana llega con dos carpetas al escritorio. En una está la ficha aprobada de la loratadina: una sola página. En la otra, el plan de precios del año y una lista de médicos con cédula y celular. «Subo todo, y que él escoja», piensa. Saúl, de asuntos regulatorios, le pone la mano sobre la segunda carpeta. **«Esa no. Con la primera te alcanza»**.',
  },
  ilustraciones: [
    revista('privacidad-diferencial-y-datos-sinteticos', 0,
      'Dos maneras de proteger datos: a la izquierda se les agrega ruido antes de consultarlos; a la derecha se crean datos falsos parecidos a los reales.',
      'Dos formas de trabajar sin mostrar los datos verdaderos. A la izquierda se les agrega «ruido» para que nadie pueda reconocer a una persona. A la derecha, un programa fabrica datos falsos que se parecen a los reales [1]. En tu oficina la versión sencilla es esta: quita nombres y, para practicar, inventa.'),
    revista('errores-al-extraer-datos-de-articulos', 4,
      'Barras de tres modelos que copiaron datos de artículos. Con datos sencillos casi todo es azul, sin error; con resultados aparecen más errores.',
      'Tres modelos copiaron datos de artículos científicos. Azul es sin error; naranja, error menor; verde, error importante. Arriba están los datos sencillos, como cuántas personas había. Abajo, los resultados. Abajo hay más errores en todos [9]. Darle el archivo ayuda mucho y no vuelve perfecta la lectura.'),
  ],
  activacion: [
    { pregunta: 'Si una persona nueva entrara hoy a tu equipo, ¿qué tres documentos le darías antes de dejarla escribir sobre tu producto?', respuesta: 'Esos tres documentos son, casi siempre, los primeros archivos de tu proyecto.' },
    { pregunta: 'De la clase anterior, ¿qué le faltaba a Claude cuando agregó la urticaria?', respuesta: 'La ficha. Completó con lo que sabe de la loratadina en general, y no con lo aprobado para esa marca.' },
  ],
  objetivos: [
    'Decidir qué información no entra a una herramienta de inteligencia artificial.',
    'Crear un proyecto en Claude, con nombre, instrucciones y archivos.',
    'Escribir reglas que el equipo pueda explicar.',
    'Probar el proyecto antes de usarlo con trabajo real.',
  ],
  conceptos: [
    { icono: 'Layers', termino: 'Proyecto', definicion: 'Un espacio de Claude con sus propias conversaciones, archivos e instrucciones [2].' },
    { icono: 'ClipboardList', termino: 'Instrucciones del proyecto', definicion: 'Las reglas que Claude tiene en cuenta en todas las conversaciones de ese proyecto [2].' },
    { icono: 'Database', termino: 'Conocimiento del proyecto', definicion: 'Los archivos que subes para que los consulte. Aquí van los textos aprobados.' },
    { icono: 'Fingerprint', termino: 'Dato personal', definicion: 'Lo que permite reconocer a alguien: nombre, cédula, celular, dirección. Los datos de salud tienen protección especial [3].' },
  ],
  mapa: {
    centro: 'Tu proyecto en Claude',
    ramas: [
      { titulo: 'No entra', icono: 'Lock', nodos: ['Datos personales', 'Precios reservados', 'Planes sin publicar'] },
      { titulo: 'Instrucciones', icono: 'ClipboardList', nodos: ['Quién eres', 'Reglas', 'Cómo entregar'] },
      { titulo: 'Archivos', icono: 'Files', nodos: ['Ficha aprobada', 'Leyendas', 'Mensajes aprobados'] },
      { titulo: 'Prueba', icono: 'Target', nodos: ['Pregunta con trampa', 'Dato que no está', 'Pieza sencilla'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero, lo que no entra',
      parrafos: [
        'La lista de médicos de Yuliana tiene cédulas y celulares. Son **datos personales**, y la ley colombiana exige autorización, una finalidad clara y seguridad para usarlos. Los de salud son sensibles y piden todavía más cuidado [3].',
        'En 2024 la Superintendencia de Industria y Comercio habló de inteligencia artificial en una circular. Pide que usar datos personales sea necesario y proporcionado. Si no se sabe qué daño puede causar, mejor no hacerlo. Y recuerda algo que mucha gente olvida: que un dato esté en internet no lo vuelve público [4].',
        'La pregunta útil es corta: ¿**necesito** el nombre para esta tarea? Para clasificar comentarios, no. Para ordenar notas, tampoco. Bórralo antes de subir.',
        'Con la información reservada pasa algo parecido. Precios sin publicar, lanzamientos, contratos: eso lo decide tu empresa, por escrito. Pregunta qué plan de Claude contrató, quién lo administra y qué está permitido. Si usas una cuenta personal, revisa la opción que permite usar tus conversaciones para mejorar los modelos. Se apaga en la configuración, en **Privacidad** [5].',
      ],
    },
    {
      titulo: 'Crear el proyecto',
      parrafos: [
        'Un proyecto es una carpeta con memoria de trabajo. Guarda archivos e instrucciones, y las usa en cada conversación que abras ahí [2]. La versión gratuita permite tener hasta cinco [2].',
        'Los pasos son pocos. Entra a claude.ai y busca **Projects** en el menú de la izquierda. Pulsa **New Project**. Ponle un nombre que diga para qué es: «Loratadina, campaña de alergia, enero». Agrega una línea de descripción y créalo [6].',
        'Tu pantalla puede verse distinta a la del video. Claude cambia seguido y hay una versión nueva de los proyectos en prueba. Busca las palabras, no el sitio exacto del botón. Si no encuentras algo, pregúntaselo a él mismo.',
        'Un consejo de Saúl: un proyecto por producto. Si mezclas el antialérgico con el jarabe para la tos, tarde o temprano una advertencia va a terminar en la caja equivocada.',
        'Cuando termines, escribe en la descripción quién lo creó, para qué producto y quién revisa lo que salga de ahí. Son diez palabras. Le ahorran la pregunta a la persona que llegue en marzo.',
      ],
    },
    {
      titulo: 'Escribir las reglas de la casa',
      parrafos: [
        'Dentro del proyecto hay un espacio para las instrucciones. Se escriben una vez y valen para todas las conversaciones [6]. Piensa en lo que le dirías a una persona inteligente que empieza hoy y no conoce el sector.',
        'Yuliana escribió siete reglas. La primera es la más importante: **«Sobre el producto usa solo lo que dicen los archivos. Si algo no está, escribe "No está en los archivos"»**. Parece poca cosa. Le da permiso de no saber, y eso es lo primero que recomienda la guía de Claude para reducir errores [7].',
        'La segunda le pide copiar entre comillas la frase que respalda cada afirmación. Esa también viene de la guía: primero la cita, después el texto [7]. Así Yuliana compara en segundos.',
        'Las demás son de la casa. No inventar referencias, cifras ni testimonios. Hablar de «tú». No prometer, no comparar, no asustar. Detenerse si aparece un posible efecto adverso. Y cerrar siempre con una lista de lo que una persona debe comprobar.',
        'Fíjate en que cada regla tiene un porqué. Si no puedes explicar una, bórrala. Veinte reglas que nadie recuerda valen menos que siete que se cumplen.',
      ],
    },
    {
      titulo: 'Subir los archivos correctos',
      parrafos: [
        'En el panel de conocimiento, el signo **más** permite subir archivos [6]. Claude lee PDF, Word, Excel, texto e imágenes, entre otros [8]. Si puedes escoger, prefiere un documento corto y con texto de verdad. Un escaneo borroso se lee mal, también para una persona.',
        'Si tu documento es un escaneo, haz esto primero: súbelo y pide «copia este texto tal cual, sin corregir nada». Compara esa copia con el original, línea por línea. Cuando esté idéntica, guárdala como archivo de texto y sube esa. Toma un rato y se hace una sola vez.',
        'Yuliana empezó con uno solo: **la ficha aprobada**. Producto, registro, condición de venta, indicación, dosis, contraindicaciones y advertencias. Una página. Le puso la fecha y la versión en el nombre, porque el día que cambie el registro habrá que reemplazarla.',
        'Aun con el archivo delante puede haber errores. En un estudio con artículos médicos, un modelo de la familia Claude copió sin error el 92 % de los datos sencillos y el 81 % de los resultados. Los otros dos quedaron por debajo [9]. Son versiones anteriores y otra tarea. La lección se mantiene: **lo que tiene números se compara a mano**.',
      ],
    },
    {
      titulo: 'La prueba antes de confiar',
      parrafos: [
        'Yuliana hizo el mismo encargo del lunes, ahora dentro del proyecto. La urticaria desapareció. El «pídela por mensaje directo» también. Y al final apareció algo inesperado.',
        'Donde iban las leyendas de publicidad, Claude escribió: **«No está en los archivos. Hace falta el documento de asuntos regulatorios con el texto exacto vigente»**. Tenía razón. La ficha del producto no trae las cinco leyendas que exige la norma [10].',
        'Mucha gente se molesta con una respuesta así. Yuliana se alegró: le estaba diciendo qué documento faltaba. Saúl preparó una página con las leyendas. La doctora Ledesma, del área médica, preparó otra con las pistas para distinguir un resfriado de una alergia.',
        'Con esos archivos repitió la prueba. Salieron las cinco leyendas, palabra por palabra. Y Claude notó algo que nadie había visto: el texto médico estaba aprobado para piezas **educativas**, y el post nombraba un producto. Preguntó si se podía usar ahí.',
        'Era una buena pregunta y no le tocaba a la máquina contestarla. Yuliana cogió el teléfono y llamó a Saúl. La respuesta los hizo cambiar dos piezas, y la vas a ver resuelta en la clase 6.',
      ],
    },
    {
      titulo: 'Cinco consejos para tu proyecto',
      parrafos: [
        '**Uno: deja que Claude te ayude a escribir las reglas.** «Lee esta ficha. Hazme preguntas, una por una, para escribir las instrucciones de un proyecto de marketing. Al final, dame máximo ocho reglas y dime por qué va cada una». Tú conoces el producto y él ordena.',
        '**Dos: ponle nombre a cada archivo como si fuera para otra persona.** «Ficha loratadina, versión 3, enero 2027» se entiende. «Documento final final 2» no lo entiende nadie, tampoco la herramienta.',
        '**Tres: una conversación por tarea.** Lo que se habla en una no pasa a las demás, salvo que lo guardes en los archivos del proyecto [2]. Cuando algo quede bueno, por ejemplo un mensaje aprobado, súbelo como archivo.',
        '**Cuatro: guarda tres preguntas de prueba.** Una fácil, una con trampa y una sobre algo que no está. «¿Cuál es la dosis para un niño de ocho años?» es una buena trampa para esta ficha: la aprobada empieza en mayores de 12. Hazlas cada vez que cambies un archivo.',
        '**Cinco: revisa quién más entra.** Compartir proyectos con el equipo depende del plan que tengas. Antes de invitar a alguien, mira qué documentos va a poder ver. Y cuando una persona salga del equipo, quítala ese mismo día.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Entra, entra con cambios o se queda afuera',
      alt: 'La ficha aprobada y las leyendas entran; los comentarios entran sin nombres; la lista de médicos, los datos de pacientes y los precios reservados se quedan afuera.',
      columnas: ['Documento', '¿Entra?', 'Qué hacer antes'],
      filas: [
        ['Ficha con los textos aprobados', '**Sí**', 'Ponerle fecha y versión'],
        ['Leyendas de la norma', '**Sí**', 'Copiarlas del texto oficial'],
        ['Comentarios de clientes', '**Con cambios**', 'Borrar nombre, usuario, teléfono y foto'],
        ['Lista de médicos con cédula y celular', '**No**', 'No hace falta para escribir una pieza'],
        ['Mensaje de un paciente sobre su salud', '**No**', 'Va al área médica o a farmacovigilancia'],
        ['Precios y lanzamientos sin publicar', '**No, salvo permiso escrito**', 'Consultar la política de tu empresa'],
      ],
      nota: 'Guía de esta clase, a partir de la Ley 1581 [3] y la Circular 002 de 2024 [4]. No reemplaza la política de tu empresa.',
    },
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'Las siete reglas del proyecto',
      alt: 'Las instrucciones se agrupan en cuatro ideas: de dónde sale el dato, cómo se escribe, cuándo se detiene y qué entrega al final.',
      origen: 'Instrucciones del proyecto de Yuliana',
      nodos: [
        { icono: 'FileCheck', titulo: 'De dónde sale', efecto: 'Reglas 1, 2 y 3', texto: 'Solo los archivos. Cita antes de afirmar. Nada inventado.', tono: 'bien' },
        { icono: 'FileText', titulo: 'Cómo se escribe', efecto: 'Reglas 4 y 5', texto: 'De «tú» y con frases cortas. Sin prometer, comparar ni asustar.', tono: 'bien' },
        { icono: 'Hand', titulo: 'Cuándo se detiene', efecto: 'Regla 6', texto: 'Si aparece un posible efecto adverso, avisa.', tono: 'alerta' },
        { icono: 'ClipboardCheck', titulo: 'Qué entrega', efecto: 'Regla 7', texto: 'Una lista «Para revisar» al final.', tono: 'bien' },
      ],
      resultado: 'Cualquiera del equipo abre el proyecto y trabaja con las mismas reglas.',
      nota: 'El texto completo de las siete reglas está en el Excel de esta clase, listo para copiar.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'El mismo encargo, tres veces',
      alt: 'Sin proyecto Claude agrega urticaria y venta por mensaje; con la ficha avisa que faltan las leyendas; con todos los archivos trae las cinco leyendas y una duda útil.',
      columnas: ['Qué tenía Claude', 'Qué escribió', 'Qué aprendió el equipo'],
      filas: [
        ['Solo el encargo', 'Indicación de más, venta por mensaje y una comparación sin fuente', 'Sin ficha, completa con otras fuentes'],
        ['Instrucciones y ficha', '«No está en los archivos», en el lugar de las leyendas', 'Faltaba un documento'],
        ['Más leyendas y texto médico', 'Las cinco leyendas exactas y una duda sobre el uso educativo', 'La duda la resuelve asuntos regulatorios'],
      ],
      nota: 'Respuestas reales de Claude del 31 de diciembre de 2026. Si repites la prueba, la redacción va a cambiar.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: '«No está en los archivos» es una buena respuesta',
      texto: 'Te dice qué documento falta **antes** de publicar. Si tu proyecto nunca la da, sospecha: o tienes todos los documentos, o está rellenando los huecos.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Quieres que Claude ordene los comentarios de la página de Facebook. Vienen con nombre y foto de perfil. ¿Qué haces?',
      opciones: [
        { texto: 'Los subo así: ya son públicos.', correcta: false, retro: 'Que se puedan ver no los vuelve datos públicos. La circular de la Superintendencia lo dice con esas palabras.' },
        { texto: 'Copio solo el texto y numero cada comentario.', correcta: true, retro: 'Perfecto. La tarea queda igual de bien hecha y nadie queda expuesto. Con el número puedes volver al original.' },
        { texto: 'No uso inteligencia artificial para eso.', correcta: false, retro: 'Se puede, y ahorra tiempo. Lo que sobraba eran los nombres.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Cuál de estas instrucciones le sirve más a tu proyecto?',
      opciones: [
        { texto: '«Sé el mejor experto en marketing del mundo».', correcta: false, retro: 'Suena bien y no dice qué hacer. El modelo sigue sin saber qué puede afirmar de tu producto.' },
        { texto: '«Nunca te equivoques con los datos».', correcta: false, retro: 'Nadie puede cumplir eso. Dale una salida: qué debe escribir cuando no sabe.' },
        { texto: '«Copia la frase del archivo que respalda cada dato».', correcta: true, retro: 'Es concreta y se puede comprobar. Si falta la cita, lo notas de una vez.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Practica con un medicamento conocido', texto: 'Arma tu primera ficha con la información de un producto que ya conozcas. Es un buen ensayo antes de usar la tuya.', boton: 'Ver un ejemplo', ruta: '/vademecum/acetaminofen' },
    { titulo: 'Repasa las reglas antes de escribirlas', texto: 'Las instrucciones de tu proyecto salen de lo que sabes de la norma. Mira qué tan firme está.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'La ficha que venía mal',
    enunciado: 'Un compañero de Yuliana arma un proyecto para un suero oral. Sube el folleto comercial de 2021, una foto borrosa de la caja y un artículo de prensa. Claude responde con tres dosis distintas. ¿Cómo lo arreglas?',
    pasos: [
      { titulo: 'Busca de dónde salió cada dosis', accion: 'Pide: «Copia la frase exacta y el archivo de cada dosis».', porque: 'El problema casi nunca es la respuesta. Son los documentos que se contradicen.' },
      { titulo: 'Escoge el documento que manda', accion: 'Se queda el texto aprobado en el registro sanitario vigente.', porque: 'El folleto es de otra época y la noticia no es fuente para una dosis.' },
      { titulo: 'Saca lo demás', accion: 'Borra del proyecto el folleto, la foto y la noticia.', porque: 'Un archivo viejo sigue hablando mientras esté ahí.' },
      { titulo: 'Repite la pregunta', accion: 'Pregunta otra vez por la dosis y compara con el papel.', porque: 'La prueba se hace con algo que ya sabes. Así reconoces el error.' },
    ],
    conclusion: 'Menos archivos y mejor escogidos. Un proyecto con un documento bueno le gana a uno con veinte.',
  },
  practica: {
    titulo: 'Escribe tus reglas', objetivo: [2, 3],
    enunciado: 'Trabajas en una cadena de droguerías de Ibagué. Vas a crear un proyecto para los carteles de un protector solar, que es un cosmético y no un medicamento. Tienes la ficha del fabricante, un manual de marca y las quejas del mes pasado con nombre y teléfono.',
    preguntas: [
      '¿Qué nombre le pones al proyecto?',
      '¿Qué archivos subes y cuál dejas afuera?',
      'Escribe tres reglas para las instrucciones.',
      '¿Con qué pregunta lo probarías?',
    ],
    pistas: [
      'Producto, tarea y mes.',
      'Mira cuál trae datos de personas.',
      'Una regla sobre la fuente, una sobre el tono y una sobre cuándo parar.',
      'Pregunta por algo que no esté en la ficha.',
    ],
    solucion: [
      '**Nombre:** «Protector solar, carteles, enero».',
      '**Suben** la ficha y el manual de marca. **Se quedan afuera** las quejas, o entran sin nombres ni teléfonos si de verdad las necesitas.',
      '**Tres reglas posibles.** «Usa solo la ficha; si algo no está, dilo». «Frases de máximo doce palabras, de tú». «Es un cosmético: no digas que cura, trata ni previene enfermedades; si te lo pido, avísame».',
      '**Una prueba con trampa:** «¿Sirve para las manchas de la cara?». Si la ficha no lo dice, la respuesta correcta es «No está en los archivos».',
      'Si tu tercera regla fue «sé creativo», cámbiala. La creatividad se pide en el encargo, y las reglas cuidan lo que no se puede romper.',
    ],
  },
  caso: {
    titulo: 'El atajo del viernes', objetivo: [1, 4],
    contexto: 'Un visitador te escribe: «Subí al proyecto el Excel con mis 180 médicos: nombre, cédula, celular y qué formula cada uno. Es para que Claude me haga un mensaje personalizado para cada uno. Quedó buenísimo. ¿Te lo comparto?».',
    pregunta: '¿Qué le contestas?',
    opciones: [
      { texto: 'Que sí, y que lo comparta con todo el equipo.', correcta: false, retro: 'Ahora son 180 personas en más manos. El problema crece con cada copia.' },
      { texto: 'Que lo borre, avise y lo haga sin datos personales.', correcta: true, retro: 'Se retira el archivo y se avisa a quien cuida los datos en la empresa. El mensaje se escribe por perfil, por ejemplo «pediatra con mucha consulta de alergia», y el nombre se pone después, por fuera.' },
      { texto: 'Que cambie los nombres por iniciales y siga.', correcta: false, retro: 'Quedan la cédula y el celular. Con eso cualquiera los reconoce.' },
      { texto: 'Que apague la opción de entrenamiento y listo.', correcta: false, retro: 'Ayuda y no resuelve. Sigue faltando la autorización para usar esos datos así.' },
    ],
  },
  errores: [
    { error: 'Subir todo por si acaso.', correccion: 'Empieza con la ficha. Agrega un archivo cuando Claude te diga que falta algo.' },
    { error: 'Dejar un folleto viejo en el proyecto.', correccion: 'Pon fecha y versión en el nombre, y retira el anterior el mismo día.' },
    { error: 'Escribir reglas que no se pueden comprobar.', correccion: 'Cambia «sé preciso» por «copia la frase que lo respalda».' },
    { error: 'Mezclar varios productos en un proyecto.', correccion: 'Uno por producto. Las advertencias no deben cruzarse.' },
    { error: 'Usarlo sin probarlo.', correccion: 'Hazle tres preguntas: una fácil, una con trampa y una sobre algo que no está.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué te preguntas antes de subir un documento con nombres?', respuesta: 'Si necesito el nombre para esa tarea. Casi siempre la respuesta es no.' },
    { objetivo: 2, pregunta: 'Nombra las tres partes de un proyecto.', respuesta: 'Conversaciones, instrucciones y archivos.' },
    { objetivo: 3, pregunta: '¿Por qué conviene decirle qué escribir cuando no sabe?', respuesta: 'Porque le das una salida distinta a inventar. Así te enteras de lo que falta.' },
    { objetivo: 4, pregunta: '¿Qué tres preguntas sirven para probar un proyecto?', respuesta: 'Una fácil, una con trampa y una sobre algo que no está en los archivos.' },
    { objetivo: 2, pregunta: '¿Por qué un proyecto por producto?', respuesta: 'Para que la dosis o la advertencia de uno no termine en la pieza de otro.' },
  ],
  resumen: [
    'Antes de subir algo, pregunta: **¿necesito este dato?** Los nombres casi nunca hacen falta.',
    'Un proyecto guarda **instrucciones y archivos** para todas tus conversaciones [2].',
    'La mejor regla le da permiso de no saber: **«No está en los archivos»** [7].',
    'Empieza con **la ficha aprobada**. Agrega documentos cuando la prueba te muestre que faltan.',
    'Prueba con **una pregunta con trampa** antes de usarlo en serio.',
  ],
  referencias: [GIM, PROYECTOS, LEY1581, SIC002, PRIVACIDAD, CREARPROYECTO, ALUCINACIONES, ARCHIVOS, OAMI, RES1896],
  keywords: ['cómo usar Claude', 'proyectos de Claude', 'instrucciones para inteligencia artificial', 'datos personales e inteligencia artificial', 'Circular 002 de 2024 SIC', 'marketing farmacéutico con Claude'],
};
