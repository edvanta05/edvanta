/**
 * Unidad 2, clase 1. Qué debe decir y qué no puede decir un anuncio de venta
 * libre.
 *
 * Fuentes leídas completas: Resolución 1896 de 2023, artículos 14 a 18, en la
 * compilación jurídica del INVIMA; criterios éticos de la OMS de 1988, en
 * IRIS. Artículos leídos en el texto completo de PMC: Martinez-De la Torre y
 * otros, 2020, con sus figuras 2 y 3 y sus tablas 1 y 2; Catlin y Brass, 2018;
 * Gell y otros, 2026, con su figura y su tabla 2.
 *
 * Duarte, su marca y sus piezas son ficticios.
 */
import { MARTINEZ, RES1896, GELL, CATLIN, OMS1988 } from './fuentes.mjs';

export default {
  titulo: 'Qué debe decir y qué no puede decir un anuncio de venta libre',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda unidad del Curso de Publicidad y Promoción Ética de Medicamentos. En esta clase vas a mirar de cerca un anuncio de venta libre. Vas a ver qué leyendas tiene que llevar y por qué existen. También qué afirmaciones le están prohibidas y qué cambia cuando el anuncio lo hace un influenciador.',
  },
  objetivo: 'Al terminar vas a poder identificar las afirmaciones prohibidas y las advertencias obligatorias de un anuncio al público.',
  gancho: {
    titulo: 'Las letras pequeñas estorban',
    texto: 'Duarte dirige la marca de un analgésico de venta libre en Cali. La agencia le presenta un video de quince segundos para redes. Muestra a una madre agotada que no puede fallarle a su familia. Cierra con la frase «No dejes que el dolor te gane». Las leyendas obligatorias pasan en un segundo, al final. La agencia dice que, si se ven más, distraen. ¿Tiene razón?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/llamadas-por-intoxicacion-con-acetaminofen-en-suiza.webp', ancho: 1400, alto: 803,
      credito: { fuente: 'Martinez-De la Torre A, Weiler S, Bräm DS, et al. JAMA Netw Open. 2020;3(10):e2022897, figura 2', url: 'https://doi.org/10.1001/jamanetworkopen.2020.22897', licencia: 'CC BY 4.0' },
      alt: 'Gráfico en inglés de llamadas trimestrales al centro de toxicología de Suiza por acetaminofén entre 2000 y 2018. Una línea vertical marca la llegada de la tableta de 1.000 miligramos en 2003. Después, los puntos suben mucho más rápido que la tendencia esperada.',
      pie: 'Cada punto son las llamadas de un trimestre al centro nacional de toxicología de Suiza por intoxicación con acetaminofén. La línea vertical marca la llegada de la tableta de 1.000 miligramos, que allí se vende con fórmula. La línea continua oscura es lo observado después; la punteada, lo que se esperaba si nada hubiera cambiado. La brecha muestra que facilitar dosis altas se asoció con más intoxicaciones [1].',
    },
    {
      tipo: 'revista', despuesDe: 6, src: '/img/clases/revision-sobre-influenciadores-que-promocionan-medicamentos.webp', ancho: 780, alto: 836,
      credito: { fuente: 'Gell S, Dave S, Willis E, et al. JAMA Netw Open. 2026;9(3):e262738, figura 1', url: 'https://doi.org/10.1001/jamanetworkopen.2026.2738', licencia: 'CC BY 4.0' },
      alt: 'Diagrama de flujo en inglés de una revisión: de 3.502 artículos encontrados en ocho bases de datos quedan 12 incluidos, con las razones de exclusión en cada paso.',
      pie: 'El flujo muestra cómo una revisión de 2026 pasó de 3.502 artículos a 12 estudios sobre influenciadores que promocionan medicamentos con fórmula. En cada caja de la derecha están los descartes y su razón. Que queden tan pocos dice algo: el fenómeno crece más rápido que la investigación que lo estudia [3].',
    },
  ],
  activacion: [
    { pregunta: '¿Lees completa la caja de un analgésico antes de tomarlo por primera vez?', respuesta: 'Menos de la mitad de las personas lo hace. Por eso las leyendas del anuncio son, para muchos, la única advertencia que ven.' },
    { pregunta: '¿Crees que un medicamento de venta libre puede hacer daño si se toma de más?', respuesta: 'Sí. El acetaminofén, por ejemplo, puede dañar el hígado cuando se superan las dosis indicadas.' },
  ],
  objetivos: [
    'Explicar por qué un medicamento de venta libre necesita advertencias en su publicidad.',
    'Reconocer las cinco leyendas que exige la Resolución 1896 de 2023 a un anuncio de medicamento de venta libre.',
    'Identificar las afirmaciones y los recursos que la norma prohíbe en esa publicidad.',
    'Aplicar las reglas de la norma a la publicidad en redes sociales y con influenciadores.',
  ],
  conceptos: [
    { icono: 'AlertTriangle', termino: 'Leyenda obligatoria', definicion: 'Frase que la norma exige en todo anuncio de un medicamento de venta libre, visible, legible y proporcional al tamaño de la pieza [2].' },
    { icono: 'XCircle', termino: 'Uso indiscriminado', definicion: 'Consumo innecesario o inadecuado de un medicamento. La publicidad de venta libre no puede inducirlo [2].' },
    { icono: 'Users', termino: 'Influenciador', definicion: 'Persona con muchos seguidores en redes sociales que influye en ellos al compartir contenido [3].' },
    { icono: 'Scale', termino: 'Moderación científica', definicion: 'Presentar una indicación sin magnificarla ni exagerar las propiedades del producto, como pide la norma colombiana [2].' },
  ],
  mapa: {
    centro: 'Anuncio de venta libre',
    ramas: [
      { titulo: 'Por qué advertir', icono: 'AlertTriangle', nodos: ['Se percibe sin riesgo', 'Pocos leen la caja', 'Dosis excedidas'] },
      { titulo: 'Debe decir', icono: 'CheckCircle2', nodos: ['Es un medicamento', 'No exceder su consumo', 'Registro sanitario', 'Leer la etiqueta', 'Si persiste, al médico'] },
      { titulo: 'No puede decir', icono: 'XCircle', nodos: ['Miedo o angustia', 'Comparación peyorativa', 'Una indicación como exclusiva'] },
      { titulo: 'Redes', icono: 'Globe', nodos: ['Solo canales oficiales', 'Influenciador responde', 'Narrativa que oculta'] },
      { titulo: 'Control', icono: 'Eye', nodos: ['Aviso previo al INVIMA', 'Número en la pieza', 'Retiro inmediato'] },
    ],
  },
  secciones: [
    {
      titulo: 'Por qué un producto sin fórmula necesita advertencias',
      parrafos: [
        'Un medicamento de venta libre se compra sin consulta. Esa comodidad tiene un costo: nadie revisa si la persona lo necesita o si lo va a tomar bien. La caja y el anuncio son, muchas veces, toda la información que recibe.',
        'Y la caja se lee poco. Varios estudios sugieren que menos de la mitad de los consumidores lee todo el empaque antes de tomar un medicamento de venta libre [4]. En uno de ellos, solo el 42 % dijo leer todo la primera vez, y apenas el 26 % leía el principio activo [4].',
        'Además, la gente percibe estos productos como menos riesgosos que los de fórmula [4]. Algunos creen que pueden escoger su propia dosis sin importar lo que diga la etiqueta. Esa creencia se asocia con superar los límites de dosis de productos comunes [4]. Muchos consumidores exceden las dosis diarias recomendadas de acetaminofén y de antiinflamatorios como el ibuprofeno y el naproxeno [4].',
        'Con ese panorama, la publicidad no es neutral. Un anuncio que refuerza la idea de que el producto es inofensivo empuja en la dirección equivocada. Por eso la norma colombiana le exige advertencias y le prohíbe ciertos recursos.',
      ],
    },
    {
      titulo: 'Las cinco leyendas de un medicamento de venta libre',
      parrafos: [
        'La Resolución 1896 de 2023 pide cinco leyendas en la publicidad de todo medicamento de venta libre [2]. La primera identifica el tipo de producto: «Es un medicamento». Las demás son «No exceder su consumo», el número del registro sanitario, «Leer indicaciones y contraindicaciones en la etiqueta» y «Si los síntomas persisten, consultar al médico» [2].',
        'Cada una responde a un riesgo concreto. «Es un medicamento» combate la idea de que el producto es un artículo cualquiera. «No exceder su consumo» apunta a la dosis. El registro permite verificar que el producto está autorizado. La invitación a leer la etiqueta compensa que el anuncio no puede decirlo todo. Y la última recuerda que el autocuidado tiene un límite.',
        'La forma también está regulada. Las leyendas deben ser visibles, legibles, con contraste y fijas, proporcionales al tamaño del material [2]. En la radio tradicional o digital hay que enunciarlas todas, y el mensaje debe ir claro y pausado, sin aceleración [2].',
        'Además, la pieza debe indicar de manera clara la categoría del producto según su registro sanitario [2]. Y debe llevar el número de identificación que el INVIMA asigna al material notificado, para el control posterior [2]. La agencia de Duarte no tiene razón: una leyenda que nadie alcanza a leer no cumple su función.',
      ],
    },
    {
      titulo: 'Entender una frase no es actuar bien',
      parrafos: [
        'Las advertencias se prueban antes de llegar al mercado, y los resultados tienen una trampa. En los estudios de comprensión, las personas entienden casi siempre cada frase por separado. En uno de omeprazol, el 95 % entendió que la dosis era una tableta [4].',
        'Pero usar bien el producto exige combinar varias instrucciones a la vez. En un estudio de uso real del mismo omeprazol, el 19 % no cumplía todos los criterios para elegirlo, el 21 % no siguió el esquema y el 5 % superó las dosis recomendadas [4]. La etiqueta comunica bien lo simple y mal lo complejo [4].',
        'El acetaminofén lo ilustra. Solo cerca del 24 % de sus usuarios sabía que era un principio activo y que no debía combinar dos productos que lo contienen [4]. Quienes no lo sabían se desviaron más de las instrucciones [4].',
        'La buena noticia es que la redacción importa. Una advertencia que nombra el daño al hígado y explica qué hacer ante una sobredosis produjo intenciones de conducta más correctas que la etiqueta anterior [4]. Para el anuncio, la lección es clara: la leyenda funciona mejor cuando el resto del mensaje no la contradice.',
      ],
    },
    {
      titulo: '«No exceder su consumo»: lo que pasa cuando se ignora',
      parrafos: [
        'El acetaminofén muestra por qué esa leyenda importa. En mayores de 12 años, la dosis máxima diaria es de 4.000 miligramos. Por encima de eso puede dañar el hígado, y con más de 10.000 miligramos en adultos aparecen efectos tóxicos graves [1].',
        'Suiza ofrece un ejemplo medido. Allí la tableta de 500 miligramos se vende sin fórmula, y desde octubre de 2003 existe la de 1.000 miligramos con fórmula [1]. Un estudio analizó 15.790 llamadas al centro nacional de toxicología entre 2000 y 2018 [1]. Después de la llegada de la tableta de 1.000 miligramos, las llamadas por intoxicación aumentaron de forma significativa [1].',
        'El aumento se dio en las intoxicaciones accidentales, no en las intencionales [1]. Las accidentales pasaron del 19,9 % al 30,5 % de las llamadas [1]. Las dosis de 10.000 miligramos o más pasaron del 15,3 % al 30,6 % de los casos con seguimiento [1].',
        'Los autores explican que el acceso a dosis altas puede aumentar las intoxicaciones no intencionales. Influyen dos cosas: se subestima el riesgo y, cuando el dolor no cede, se sube la dosis [1]. Un anuncio que promete vencer el dolor a toda costa alimenta justo esa conducta.',
      ],
    },
    {
      titulo: 'Lo que el anuncio no puede decir',
      parrafos: [
        'La norma prohíbe expresiones que generen miedo o angustia, o que sugieran que la persona se verá afectada si no usa el producto [2]. «No dejes que el dolor te gane» con una madre que no puede fallarle a su familia roza esa línea. Sugiere que no usar el analgésico tiene un costo emocional.',
        'Tampoco puede imputar, difamar ni hacer comparaciones peyorativas con otras marcas o productos [2]. La OMS va en la misma dirección: las comparaciones deben ser objetivas, justas y sustentables [5]. Ridiculizar a la competencia no es una opción.',
        'Si el producto tiene varias indicaciones, el anuncio puede destacar una sola. Debe cumplir tres condiciones: que no parezca exclusiva del producto, que se ajuste al registro y que se presente con moderación científica, sin magnificarla [2].',
        'Hay una prohibición menos conocida. Las campañas educativas no pueden orientarse, bajo ninguna circunstancia, a crear una necesidad de consumo del producto [2]. Una campaña sobre el dolor de cabeza que termina en la marca es publicidad, y se juzga como tal.',
      ],
    },
    {
      titulo: 'Redes sociales e influenciadores',
      parrafos: [
        'La norma restringe dónde se anuncia en redes. Se prohíbe comercializar, publicitar y promocionar en redes sociales o mensajería instantánea, excepto por los canales oficiales del titular, el fabricante, el importador, las droguerías y las grandes superficies [2]. Aun ahí, el contenido debe ajustarse a lo aprobado en el registro sanitario [2].',
        'Los influenciadores también responden. Quien haga publicidad de estos productos debe garantizar que cumple la norma y es responsable de la información que difunde [2]. Si tiene contrato con el titular, asume su misma responsabilidad. Si no está autorizado, responde a título propio [2].',
        'La investigación explica por qué esta regla importa. Una revisión de 2026 reunió 12 estudios sobre influenciadores que promocionan medicamentos con fórmula [3]. Siete señalaron problemas de exactitud: contenido fuera de la experiencia clínica del influenciador, beneficios exagerados y omisión de alternativas [3].',
        'El otro hallazgo es la narrativa personal. Cuando un influenciador cuenta su propia enfermedad en una publicación patrocinada, a la audiencia le cuesta reconocer que le están vendiendo algo [3]. La historia íntima esconde la intención comercial. Por eso la responsabilidad del influenciador no es un detalle legal: es una protección para el público.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'Las cinco leyendas y el riesgo que atiende cada una',
      alt: 'Esquema con las cinco leyendas obligatorias de un medicamento de venta libre y el riesgo al que responde cada una.',
      nodos: [
        { icono: 'Pill', titulo: 'Es un medicamento', efecto: 'Tipo de producto', texto: 'Evita que se confunda con un artículo cualquiera.', tono: 'normal' },
        { icono: 'AlertTriangle', titulo: 'No exceder su consumo', efecto: 'Dosis', texto: 'Muchos superan la dosis diaria recomendada [4].', tono: 'alerta' },
        { icono: 'BadgeCheck', titulo: 'Registro sanitario', efecto: 'Autorización', texto: 'Permite verificar que el producto está aprobado.', tono: 'normal' },
        { icono: 'FileText', titulo: 'Leer la etiqueta', efecto: 'Información completa', texto: 'Menos de la mitad lee todo el empaque [4].', tono: 'normal' },
        { icono: 'UserCheck', titulo: 'Si persiste, al médico', efecto: 'Límite del autocuidado', texto: 'Recuerda cuándo dejar de tratarse solo.', tono: 'bien' },
      ],
      resultado: 'Las cinco van visibles, legibles, fijas y proporcionales; en la radio se enuncian todas [2].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato',
      titulo: 'La leyenda que nadie lee no protege',
      texto: 'Una leyenda que pasa en un segundo al final del video cumple en apariencia, pero no informa. La norma pide que sea visible, legible, fija y proporcional al tamaño de la pieza.',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Antes y después de la tableta de 1.000 miligramos en Suiza',
      alt: 'Dos pares de barras. Intoxicaciones accidentales: 19,9 % antes y 30,5 % después. Dosis de 10.000 miligramos o más: 15,3 % antes y 30,6 % después.',
      eje: 'Porcentaje de las llamadas o de los casos con seguimiento',
      barras: [
        { etiqueta: 'Accidentales, antes', valor: 19.9, rotulo: '19,9 %', tono: 'normal' },
        { etiqueta: 'Accidentales, después', valor: 30.5, rotulo: '30,5 %', tono: 'alerta' },
        { etiqueta: 'Dosis tóxica, antes', valor: 15.3, rotulo: '15,3 %', tono: 'normal' },
        { etiqueta: 'Dosis tóxica, después', valor: 30.6, rotulo: '30,6 %', tono: 'alerta' },
      ],
      nota: 'Dosis tóxica: 10.000 miligramos o más, entre los casos con seguimiento.',
      fuente: 'Martinez-De la Torre y otros, 2020, tabla 1 y resultados [1].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Recursos prohibidos y cómo reemplazarlos',
      alt: 'Tabla con cuatro recursos prohibidos en la publicidad de venta libre y una alternativa permitida para cada uno.',
      columnas: ['Recurso prohibido', 'Alternativa'],
      filas: [
        ['Miedo o angustia por no usar el producto', 'Describir el síntoma y la indicación aprobada'],
        ['Comparación peyorativa con otra marca', 'Hablar del propio producto con datos del registro'],
        ['Una indicación presentada como exclusiva', 'Una indicación con moderación científica'],
        ['Campaña educativa que crea necesidad de consumo', 'Educación sin dirigir a la compra del producto'],
      ],
      fuente: 'Resolución 1896 de 2023, artículos 15 y 17 [2].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué proporción de consumidores lee todo el empaque antes de tomar un medicamento de venta libre?',
      opciones: [
        { texto: 'Casi todos, porque saben que es un medicamento.', correcta: false, retro: 'No. Los estudios sugieren que menos de la mitad lo hace.' },
        { texto: 'Menos de la mitad, según varios estudios.', correcta: true, retro: 'Correcto. En un estudio, solo el 42 % leía todo la primera vez [4].' },
        { texto: 'Solo los mayores de 65 años de las encuestas.', correcta: false, retro: 'El problema no se limita a un grupo de edad.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Cuál de estas frases NO es una leyenda obligatoria de un medicamento de venta libre?',
      opciones: [
        { texto: '«Si los síntomas persisten, consultar al médico».', correcta: false, retro: 'Sí es obligatoria.' },
        { texto: '«No exceder su consumo».', correcta: false, retro: 'Sí es obligatoria.' },
        { texto: '«Recomendado por especialistas».', correcta: true, retro: 'Correcto. No es una leyenda, y la norma no permite apoyarse en recomendaciones de profesionales [2].' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Qué condición debe cumplir un anuncio que destaca una sola de las indicaciones del producto?',
      opciones: [
        { texto: 'Presentarla con moderación y sin que parezca exclusiva.', correcta: true, retro: 'Exacto. Además debe ajustarse al registro sanitario [2].' },
        { texto: 'Mencionar que es la mejor indicación del mercado.', correcta: false, retro: 'Eso exageraría las propiedades del producto.' },
        { texto: 'Compararla con la de otra marca para que se entienda.', correcta: false, retro: 'No hace falta, y una comparación peyorativa está prohibida.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa la dosis máxima del acetaminofén', texto: 'Revisa la ficha del acetaminofén y ubica la dosis máxima diaria y los riesgos de superarla. Es el contenido que la leyenda resume en tres palabras.', boton: 'Ver la ficha', ruta: '/vademecum/acetaminofen' },
    { titulo: 'Estudia un caso de intoxicación', texto: 'El caso clínico de intoxicación por acetaminofén muestra lo que ocurre cuando se ignora el límite de dosis.', boton: 'Ver el caso', ruta: '/casos-clinicos/intoxicacion-por-acetaminofen' },
  ],
  ejemploResuelto: {
    titulo: 'Duarte corrige el video',
    enunciado: 'Duarte decide rehacer el video de quince segundos antes de notificarlo al INVIMA.',
    pasos: [
      { titulo: 'Revisar la indicación', accion: 'Comprueba que el video hable del dolor de cabeza leve, como dice el registro sanitario.', porque: 'La publicidad no puede ir por fuera de lo aprobado [2].' },
      { titulo: 'Quitar el miedo', accion: 'Cambia «No dejes que el dolor te gane» por una descripción del síntoma y del uso del producto.', porque: 'La norma prohíbe expresiones que generen miedo o angustia [2].' },
      { titulo: 'Hacer legibles las leyendas', accion: 'Deja las cinco leyendas fijas, con buen contraste, durante el tiempo suficiente para leerlas.', porque: 'Deben ser visibles, legibles, fijas y proporcionales [2].' },
      { titulo: 'Identificar la categoría', accion: 'Añade de forma clara que es un medicamento de venta libre.', porque: 'La categoría del producto debe indicarse de manera visible [2].' },
      { titulo: 'Elegir el canal', accion: 'Publica solo en la cuenta oficial de la marca y deja el espacio para el número de identificación del INVIMA.', porque: 'En redes solo se permiten los canales oficiales, y la pieza lleva ese número [2].' },
    ],
    conclusion: 'El video pierde dramatismo, pero gana claridad. Ahora dice para qué sirve el producto y cuándo hay que consultar.',
  },
  practica: {
    titulo: 'La publicación de la influenciadora',
    objetivo: [3, 4],
    enunciado: 'Una influenciadora de bienestar, sin contrato con ningún laboratorio, publica: «Tengo migraña desde niña y nada me servía. Este antiinflamatorio es el único que me funciona. Tómenlo antes de que el dolor les arruine el día». No incluye leyendas.',
    preguntas: [
      '¿Qué dos recursos prohibidos usa la publicación?',
      '¿Quién responde por ella si no tiene contrato con el titular?',
      '¿Por qué su historia personal hace más difícil detectar el problema?',
    ],
    pistas: [
      'Busca una palabra de exclusividad y una expresión de miedo.',
      'Recuerda el artículo 16 de la Resolución 1896.',
      'Piensa en lo que encontró la revisión sobre narrativas.',
    ],
    solucion: [
      'Presenta el producto como el único y usa una expresión que genera angustia; además omite las leyendas [2].',
      'Ella misma, a título propio, porque no está autorizada por el titular del registro [2].',
      'Las narrativas de enfermedad reducen la capacidad de reconocer la intención persuasiva [3].',
    ],
  },
  caso: {
    titulo: 'El anuncio de radio de veinte segundos',
    objetivo: [2],
    contexto: 'Un laboratorio prepara una cuña de radio de veinte segundos para un antigripal de venta libre. Para ganar tiempo, el guion propone leer solo «Es un medicamento» y el número de registro, y acelerar la voz al final.',
    pregunta: '¿Cumple la norma?',
    opciones: [
      { texto: 'Sí, porque en la radio basta con dos leyendas.', correcta: false, retro: 'No. En la radio deben enunciarse todas las leyendas.' },
      { texto: 'No: faltan leyendas y la voz no puede acelerarse.', correcta: true, retro: 'Correcto. En la radio se enuncian todas, de forma clara y pausada [2].' },
      { texto: 'Sí, si el anuncio se repite varias veces al día.', correcta: false, retro: 'La repetición no reemplaza las leyendas que faltan.' },
    ],
  },
  errores: [
    { error: 'Pasar las leyendas en un segundo al final del video.', correccion: 'Deben ser visibles, legibles, fijas y proporcionales al tamaño de la pieza [2].' },
    { error: 'Suponer que el consumidor leerá la caja.', correccion: 'Menos de la mitad lee todo el empaque antes de usar un medicamento de venta libre [4].' },
    { error: 'Prometer vencer el dolor a toda costa.', correccion: 'El acceso a dosis altas se asoció con más intoxicaciones accidentales por acetaminofén [1].' },
    { error: 'Usar el miedo para motivar la compra.', correccion: 'La norma prohíbe expresiones que generen miedo, angustia o sugieran daño por no usar el producto [2].' },
    { error: 'Creer que el influenciador no responde.', correccion: 'Responde por lo que difunde; con contrato, igual que el titular, y sin él, a título propio [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué creencia se asocia con superar los límites de dosis de los productos de venta libre?', respuesta: 'Creer que uno puede escoger su propia dosis sin importar lo que diga la etiqueta.' },
    { objetivo: 1, pregunta: '¿Qué tipo de intoxicaciones aumentó en Suiza tras la llegada de la tableta de 1.000 miligramos?', respuesta: 'Las accidentales, que pasaron del 19,9 % al 30,5 % de las llamadas.' },
    { objetivo: 2, pregunta: '¿Cuáles son las cinco leyendas de un medicamento de venta libre?', respuesta: 'Es un medicamento; no exceder su consumo; el registro sanitario; leer indicaciones y contraindicaciones en la etiqueta; si los síntomas persisten, consultar al médico.' },
    { objetivo: 3, pregunta: '¿A qué no pueden orientarse las campañas educativas?', respuesta: 'A crear una necesidad de consumo del producto.' },
    { objetivo: 4, pregunta: '¿Por qué canales de redes sociales se permite la publicidad de venta libre?', respuesta: 'Solo por los canales oficiales del titular, el fabricante, el importador, las droguerías y las grandes superficies.' },
  ],
  resumen: [
    'Los medicamentos de venta libre se perciben como poco riesgosos y su empaque se lee poco; la publicidad debe compensarlo [4].',
    'La Resolución 1896 de 2023 exige cinco leyendas visibles, legibles y fijas; en la radio se enuncian todas [2].',
    'Facilitar dosis altas de acetaminofén se asoció en Suiza con más intoxicaciones accidentales [1].',
    'Están prohibidos el miedo, la comparación peyorativa, la exclusividad falsa y las campañas que crean necesidad; en redes, solo canales oficiales, y el influenciador responde [2,3].',
  ],
  referencias: [MARTINEZ, RES1896, GELL, CATLIN, OMS1988],
  keywords: ['publicidad de venta libre', 'leyendas obligatorias', 'Resolución 1896 de 2023', 'acetaminofén', 'influenciadores', 'publicidad en redes sociales'],
};
