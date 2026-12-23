/**
 * Clase 31. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: Decreto 335 de 2022, arts. 6 y 9; Decreto 677 de 1995, arts. 121 y 122; Resolución
 * 1160, Anexo 1 numeral 8.6 y Anexo 3 capítulo 15; OMS TRS 996 Anexo 4, glosario y sección 4.
 * Al Azawei 2025: texto completo. Nguyen 2014 y Frazier 2023: resumen, figura y leyenda.
 *
 * Son práctica prudente, no requisito de una norma: la sala de apoyo, la bitácora de la visita, los
 * cuatro tareas y pedir que una observación quede en el acta antes de firmar.
 *
 * NO se abrió la Ley 1437 de 2011 y por eso la clase no da plazos de recursos ni de descargos. Dice
 * que contra la decisión proceden recursos, como lo indica el Decreto 335, y manda a leer el acto.
 *
 * La clase 6 ya explicó los tres conceptos y las medidas sanitarias: aquí se usan, no se repiten.
 * El caso de Tocancipá y sus números son inventados: 8 mangueras, 2 mal guardadas; 40 revisiones.
 */
import { D335, D677, R1160, OMSINFORME, ALAZAWEI, NGUYEN, FRAZIER, revista } from './fuentes.mjs';

export default {
  titulo: 'Durante y después de la visita: atención al inspector, acta y plan de mejoramiento',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. Hoy es el día. Alguien de la autoridad está en la portería y pide hablar con quien atiende la visita. Vas a acompañar a una planta desde ese momento hasta tres meses después, cuando hay que demostrar que lo prometido se cumplió. Lo más difícil no va a ser el recorrido. Va a ser una frase de siete palabras en el acta.' },
  objetivo: 'El objetivo de esta clase es que sepas atender una inspección con orden y con la verdad, leer el acta antes de firmarla, y convertir cada pendiente en un plan que puedas demostrar.',
  gancho: {
    titulo: 'Siete palabras en el acta',
    texto: 'Una planta de jarabes en Tocancipá recibe la visita para renovar su certificado. Herminia coordina. En la sala de preparación, el inspector señala unas mangueras colgadas y pide el procedimiento para lavarlas. Tulio, el jefe de producción, busca en la carpeta. No está. «No lo tenemos», dice. Al final de la tarde, Herminia lee el borrador del acta. Se detiene en un renglón: «No existe procedimiento de limpieza de mangueras». Ella sabe que sí existe. Lo escribió el año pasado.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/regulacion.webp', ancho: 860, alto: 815,
      alt: 'Una mujer sentada en un escritorio revisa los documentos de una carpeta abierta.',
      pie: 'El acta se lee completa antes de firmarla. Es el documento con el que la planta y la autoridad van a hablar durante los meses siguientes.',
    },
    revista('auditoria-inicial-y-final-de-laboratorios', 5,
      'Dos tablas de una auditoría a doce laboratorios, sobre documentos y registros. En la primera casi todas las barras están vacías. En la segunda, un año después, casi todas están llenas.',
      'La misma lista, aplicada dos veces a doce laboratorios de Vietnam. Cada renglón es una pregunta sobre documentos y registros. Arriba, al empezar: el resultado del medio fue de 22 por ciento. Abajo, cerca de un año después: 88. Lo que hace creíble el cambio es que las preguntas son las mismas [6].',
      'Recorte de los paneles b y c'),
    revista('cajones-del-carro-antes-y-despues', 5,
      'Los cajones de un carro de paro antes y después de un cambio. Antes, etiquetas grandes con nombres generales. Después, etiquetas que dicen exactamente qué hay.',
      'Una evidencia sencilla: el antes y el después de los cajones de un carro de paro, en el mismo ángulo. A la izquierda, etiquetas generales. A la derecha, etiquetas que dicen qué hay adentro. La foto prueba que se cambió. Para saber si sirvió, el equipo además midió cuánto tardaban en encontrar las cosas [7].',
      'Recorte de la franja superior'),
  ],
  activacion: [
    {
      pregunta: 'El inspector pregunta algo que no sabes. ¿Qué respondes?',
      respuesta: '«No lo sé, lo averiguo y se lo traigo». Es una respuesta completa. Inventar, adivinar o decir «creo que sí» puede terminar escrito como un hecho.',
    },
    {
      pregunta: 'Si el acta tiene un dato equivocado, ¿lo dejas así para no incomodar?',
      respuesta: 'No. Lo dices antes de firmar, con el documento en la mano y con respeto. Corregir un dato es ayudar a que el acta sea exacta. Discutir por discutir es otra cosa.',
    },
  ],
  objetivos: [
    'Organizar quién recibe, quién acompaña, quién busca y quién anota durante una inspección.',
    'Responder con la verdad, en corto y con evidencia, también cuando no se sabe algo.',
    'Leer un acta y pedir que se precise un dato antes de firmar.',
    'Escribir un plan de mejoramiento que separe la corrección, la causa y la prueba de que funcionó.',
  ],
  conceptos: [
    { icono: 'FileText', termino: 'Acta de visita', definicion: 'Documento donde quedan los hallazgos y el concepto. Si hay requerimientos pendientes, también quedan ahí [1].' },
    { icono: 'Wrench', termino: 'Corrección', definicion: 'Lo que arregla el problema que se encontró. Lavar la manguera sucia es una corrección [2].' },
    { icono: 'Target', termino: 'Acción correctiva', definicion: 'Lo que elimina la causa para que no vuelva a pasar [2].' },
    { icono: 'CheckCircle2', termino: 'Verificación de eficacia', definicion: 'Comprobar, tiempo después y con datos, que el problema no volvió. No basta con que la tarea esté hecha.' },
  ],
  mapa: {
    centro: 'La visita y lo que sigue',
    ramas: [
      { titulo: 'El equipo', icono: 'Users', nodos: ['Recibe', 'Acompaña', 'Busca', 'Anota'] },
      { titulo: 'La respuesta', icono: 'Hand', nodos: ['Verdad', 'Corta', 'Con evidencia'] },
      { titulo: 'El acta', icono: 'FileText', nodos: ['Se lee completa', 'Se precisa', 'Se firma'] },
      { titulo: 'El plan', icono: 'Wrench', nodos: ['Corregir', 'Causa', 'Extender'] },
      { titulo: 'La prueba', icono: 'CheckCircle2', nodos: ['Datos de después', 'A tiempo'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cuatro personas y un cuaderno',
      parrafos: [
        'La mañana había empezado bien. Herminia había repartido cuatro tareas. Una persona recibe y conversa sobre el plan del día. Otra acompaña siempre al inspector, y conoce la planta. Una tercera espera en una sala cercana y busca lo que se pida. La cuarta escribe.',
        'Esa sala la recomiendan varias guías sobre inspecciones, con los documentos principales ya a la mano [3]. No la exige ninguna norma colombiana. Sirve porque **quien acompaña no tiene que salir corriendo a buscar papeles**.',
        'La persona que escribe lleva el cuaderno de la visita. Anota la hora, el lugar, lo que se pidió, lo que se entregó y lo que quedó pendiente. Parece poca cosa a las nueve de la mañana. A las cinco de la tarde va a ser lo más útil de la sala.',
        'En la reunión de apertura no hace falta una presentación de cuarenta diapositivas. El inspector quiere conocer el sitio, acordar el recorrido y saber quién contesta qué. Es buen momento para contar los cambios desde la última visita. Si hay algo grave que ya encontraste y estás corrigiendo, también.',
      ],
    },
    {
      titulo: 'Contestar es más sencillo de lo que parece',
      parrafos: [
        'Una buena respuesta tiene tres partes. **Es verdad, es corta y se puede mostrar.** Las guías coinciden en eso: hechos, sin rodeos, con el documento cerca [3].',
        '«¿Cada cuánto lavan este tanque?». «Después de cada lote. Este es el registro de ayer». Listo. No hace falta explicar la historia del tanque.',
        '¿Y si te das cuenta de que lo que vas a mostrar tiene un error? Lo muestras. En el régimen sanitario, rehuir la responsabilidad o echársela a otro agrava la falta. Informarla por voluntad propia, antes de que cause daño, la atenúa [4]. Pero más allá de la norma, hay algo práctico. A quien descubre que le escondiste una cosa, le quedan dudas de todas las demás.',
        'Volvamos a la sala de preparación. Tulio no mintió. Buscó, no encontró y contestó lo que creía. Su error fue convertir un «no lo encuentro» en un **«no lo tenemos»**. Son frases distintas. La primera abre una búsqueda. La segunda la cierra.',
        'Si le hubiera dicho «no está aquí, déjeme preguntar en la sala», la persona que buscaba lo habría traído en cinco minutos. El procedimiento estaba en el computador, con otro nombre: «lavado de accesorios flexibles». Nadie en el área lo llamaba así.',
      ],
    },
    {
      titulo: 'Leer antes de firmar',
      parrafos: [
        'A las cinco, el inspector leyó el borrador. Herminia pidió unos minutos y lo comparó con el cuaderno, renglón por renglón. Ahí encontró las siete palabras.',
        'Podía firmar y quedarse callada. Entonces la planta tendría que responder por algo que no pasó. También podía discutir todo el hallazgo. Sería peor, porque **el hallazgo era real**: en el sitio donde se lavan las mangueras no había instrucciones, y dos de las ocho estaban húmedas y sin identificar.',
        'Hizo una tercera cosa. Trajo el procedimiento, mostró la fecha de aprobación y dijo: «Existe desde el año pasado. Tiene razón en que no estaba disponible en el área, y en lo de las dos mangueras». El inspector lo revisó y cambió el renglón. Quedó así: «El procedimiento existe y no está disponible en el área. Dos de ocho mangueras húmedas y sin identificar».',
        'No siempre se logra. Si no hay acuerdo, pide con calma que tu observación quede escrita, y guarda la evidencia. Es una práctica prudente, no un trámite de este decreto.',
        'El concepto fue **«cumple condicionado»**, con tres pendientes: el procedimiento, las mangueras y la etiqueta borrada de un termómetro. La planta podía seguir trabajando. Tenía tres meses desde la fecha del acta para pedir que le verificaran esos pendientes. Si dejaba pasar el plazo sin pedirlo, el concepto se volvería «no cumple» [1].',
        'Después llega la decisión formal, que dice por escrito qué áreas y procesos cubre el certificado, y qué recursos hay contra ella [1]. Los plazos para usarlos están en ese documento. Léelos ahí, con ayuda jurídica si hace falta, y no los tomes de una clase ni de un compañero.',
      ],
    },
    {
      titulo: 'El plan que se escribe con calma',
      parrafos: [
        'Al día siguiente todos querían responder rápido. Tulio propuso una frase: «Se capacitó al personal». Herminia le preguntó: «¿Eso habría evitado lo de ayer?». No. La gente no necesitaba una charla. Necesitaba encontrar el papel.',
        'Un plan se arma con cuatro preguntas. ¿Qué arreglo hoy? ¿Por qué pasó? ¿Dónde más puede estar pasando? ¿Cómo voy a saber que funcionó?',
        'La primera es la **corrección**. Lavaron, secaron y marcaron las dos mangueras. Eso pasó la misma tarde, con el inspector todavía en la planta. Y revisaron los lotes que habían pasado por ellas esa semana, porque un jarabe pudo tocar agua estancada. Los resultados microbiológicos salieron bien.',
        'La segunda es la **causa**. La Organización Mundial de la Salud pide a los inspectores distinguir si falló el sistema o si alguien no lo siguió [2]. Haz tú la misma distinción. Aquí falló el sistema dos veces: un procedimiento con un nombre que nadie usaba y un colgador sin espacio para que las mangueras escurrieran.',
        'La tercera es la que más se olvida. Una revisión reciente aconseja mirar si el mismo problema existe en otros lugares [3]. Buscaron otros procedimientos con nombres raros. Encontraron cuatro. Nadie los había pedido en la visita, y aun así entraron al plan.',
        'Cada fila quedó con un responsable y una fecha. Herminia puso una condición más: que la fecha la dijera quien iba a hacer el trabajo. Un plazo que otro promete por ti dura hasta el primer imprevisto. Y las fechas no se pusieron todas para el último día. Lo que tocaba al producto, esa semana. Lo demás, repartido en el primer mes.',
      ],
    },
    {
      titulo: 'Cumplir no es entregar papeles',
      parrafos: [
        'La cuarta pregunta es la que separa un plan de una promesa: **¿cómo sabes que funcionó?** La norma pide un seguimiento efectivo y que la dirección evalúe las acciones [5]. Una foto del colgador nuevo prueba que lo compraron. No prueba que las mangueras estén secas.',
        'Así que midieron. Durante ocho semanas, una persona de otra área pasó cinco veces por semana, a horas distintas. Fueron cuarenta revisiones de las ocho mangueras. En la primera semana encontró una húmeda, dos veces. Tulio miró el colgador y vio que el último gancho quedaba muy bajo. Lo subieron. En las treinta y cinco revisiones siguientes no apareció ninguna más.',
        'Fíjate en que hubo una falla dentro del plan, y que quedó escrita. No lo debilita. Demuestra que alguien estaba mirando de verdad.',
        'Herminia pidió la verificación dos semanas antes de que se vencieran los tres meses. Mandó poco: el procedimiento con su nombre nuevo, las cuarenta revisiones, la evaluación de los lotes, las lecturas de las etiquetas nuevas y la lista de los otros cuatro documentos. El INVIMA puede verificar con documentos o con una visita, y tiene hasta dos meses para dar el concepto definitivo [1]. Fue «cumple».',
        'Al final se reunieron a hablar de la visita, sin buscar culpables. ¿Qué cambiarían? Tulio fue el primero en levantar la mano. Pegó un letrero pequeño en la carpeta de su área. Dice: «Si no lo encuentras, no digas que no existe. Pregunta».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Lo que se dice y lo que se escucha',
      alt: 'Tabla con cuatro frases que complican una inspección y una alternativa verdadera para cada una.',
      columnas: ['En lugar de', 'Prueba con', 'Por qué'],
      filas: [
        ['«No lo tenemos»', '«No está aquí. Lo busco»', 'Todavía no sabes si existe'],
        ['«Creo que se hace cada mes»', '«Déjeme mostrarle el registro»', 'Una suposición puede quedar escrita como un hecho'],
        ['«Siempre se ha hecho así»', '«Así está en el procedimiento»', 'La costumbre no es un requisito'],
        ['«Eso fue culpa del turno de la noche»', '«Encontramos esa falla y esto hicimos»', 'Señalar a otro no explica nada'],
      ],
      nota: 'No son frases para memorizar. Funcionan solo si son ciertas.',
      fuente: 'Elaboración propia, a partir de las recomendaciones que reúne Al Azawei, 2025 [3].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'Después de un «cumple condicionado»',
      alt: 'Línea de tiempo tras un concepto condicionado: desde la fecha del acta hay tres meses para pedir la verificación, y luego el INVIMA tiene hasta dos meses para el concepto definitivo.',
      hitos: [
        { cuando: 'Día del acta', titulo: 'Quedan los pendientes', texto: 'La planta puede seguir trabajando. Empieza a correr el plazo.', tono: 'alerta' },
        { cuando: 'Primera semana', titulo: 'Contener y planear', texto: 'Se corrige lo que toca al producto y se escribe el plan. Es consejo nuestro.', tono: 'normal' },
        { cuando: 'Hasta 3 meses', titulo: 'Pedir la verificación', texto: 'La pide la planta. Si no lo hace, el concepto pasa a «no cumple».', tono: 'alto' },
        { cuando: 'Hasta 2 meses más', titulo: 'Concepto definitivo', texto: 'Con documentos o con otra visita: cumple o no cumple.', tono: 'bien' },
      ],
      fuente: 'Decreto 335 de 2022, artículo 6 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'El plan de la planta de jarabes',
      alt: 'Tabla del plan de mejoramiento con tres pendientes. Para cada uno muestra la corrección, la causa, la acción y la prueba de que funcionó.',
      columnas: ['Pendiente', 'Corrección', 'Causa', 'Acción', 'Prueba'],
      filas: [
        ['Procedimiento ausente en el área', 'Copia controlada en el sitio', 'Nombre que nadie usa', 'Renombrar este y otros cuatro', 'Cinco personas lo encuentran sin ayuda'],
        ['Dos mangueras húmedas y sin marca', 'Lavar, marcar y evaluar los lotes', 'Colgador sin espacio para escurrir', 'Colgador nuevo con un gancho por manguera', 'Cuarenta revisiones en ocho semanas'],
        ['Un termómetro con la etiqueta de calibración ilegible', 'Reemplazar la etiqueta y confirmar la calibración', 'Etiqueta que se borra al lavar', 'Etiqueta resistente en todos los equipos de la sala', 'Lectura mensual de las etiquetas'],
      ],
      nota: 'Formato y contenido de ejemplo. Al plan real se le agregan responsable y fecha en cada fila.',
      fuente: 'Elaboración propia. Corrección y acción correctiva, según la Organización Mundial de la Salud [2].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'dato', dato: '3 meses',
      titulo: 'Tú pides la verificación. Nadie te la va a recordar',
      texto: 'El plazo corre desde la fecha del acta. Si se vence sin que la empresa la solicite, el INVIMA emite el concepto de «no cumple» [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una operaria está frente al inspector. Le pregunta por qué hay una corrección en su registro. Ella se equivocó al anotar un peso. ¿Qué respuesta le sirve más?',
      opciones: [
        { texto: '«Es que ese día había mucho trabajo y nos faltaba gente en el turno».', correcta: false, retro: 'Puede ser cierto, pero no contesta la pregunta y abre otras tres.' },
        { texto: '«Me equivoqué, lo taché, puse mi firma, la fecha y el motivo. Aquí está».', correcta: true, retro: 'Verdadera, corta y a la vista. Un error bien corregido muestra que el sistema funciona.' },
        { texto: '«Eso lo responde mi jefe, yo solo anoto lo que me dicen que anote».', correcta: false, retro: 'Ella hizo el registro y sabe explicarlo. Además, la frase sugiere que anota cosas que no vio.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'El pendiente dice: «Tres balanzas sin verificación diaria». ¿Cuál es la acción correctiva?',
      opciones: [
        { texto: 'Verificar hoy las tres balanzas y anotarlo.', correcta: false, retro: 'Eso es la corrección. Hace falta, y no evita que mañana se olvide otra vez.' },
        { texto: 'Pedirle al personal un compromiso firmado de no olvidarlo.', correcta: false, retro: 'Si el olvido tiene una causa, seguirá ahí después de la firma.' },
        { texto: 'Hacer que nadie pueda pesar sin registrar antes la verificación.', correcta: true, retro: 'Sí. Actúa sobre la causa: hoy se puede pesar sin verificar. Mañana, no.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Practica conversaciones difíciles', texto: 'Contestar en corto, sin defenderse ni atacar, se entrena. Este curso te ayuda a hacerlo con ejemplos.', boton: 'Conocer el curso', ruta: '/curso-de-comunicacion-asertiva' },
    { titulo: 'Convierte un hallazgo en un plan', texto: 'Si quieres más práctica con causas, acciones y verificación de eficacia, sigue por aquí.', boton: 'Practicar con desviaciones', ruta: '/curso-de-gestion-de-desviaciones-y-capa' },
  ],
  ejemploResuelto: {
    titulo: 'Un renglón que cambia el plan',
    enunciado: 'Herminia compara dos versiones del mismo hallazgo. La primera: «No existe procedimiento de limpieza de mangueras». La segunda: «El procedimiento existe y no está disponible en el área. Dos de ocho mangueras húmedas y sin identificar».',
    pasos: [
      { titulo: 'Preguntar qué habría que hacer con la primera', accion: 'Escribir un procedimiento. Es decir, crear un documento que ya existía.', porque: 'Un hallazgo mal descrito lleva a una acción que no arregla nada.' },
      { titulo: 'Preguntar lo mismo con la segunda', accion: 'Llevarlo al área, averiguar por qué nadie lo encontró y revisar las mangueras.', porque: 'Aquí la acción toca lo que de verdad falló.' },
      { titulo: 'Mirar qué evidencia tiene cada una', accion: 'La primera se desmiente con una hoja. La segunda se sostiene: dos de ocho se pueden contar.', porque: 'Un hecho contado resiste cualquier discusión.' },
      { titulo: 'Decidir qué se discute y qué se acepta', accion: 'Pide precisar la existencia del documento. Acepta lo demás sin rodeos.', porque: 'Reconocer lo que es cierto le da peso a lo que pides corregir.' },
    ],
    conclusion: 'La segunda versión no es más suave. Tiene más problemas que la primera. Pero son los verdaderos, y por eso se pudieron resolver.',
  },
  practica: {
    titulo: 'El cuarto de muestras', objetivo: [2, 3, 4],
    enunciado: 'En una planta, el inspector abre el cuarto de muestras de retención, donde se guarda una parte de cada lote. Pide las muestras de un lote del año pasado y no aparecen. La auxiliar dice: «Se perdieron». Más tarde, alguien las encuentra en otro estante. El borrador del acta dice: «No se conservan muestras de retención». El gerente quiere responder: «Se llamó la atención a la auxiliar».',
    preguntas: [
      '¿Qué habría podido decir la auxiliar?',
      '¿Qué le pides al inspector antes de firmar, y qué aceptas?',
      '¿Qué cambias en la respuesta del gerente?',
    ],
    pistas: [
      'Separa lo que ella sabía de lo que supuso.',
      'Una cosa es que no existan y otra que nadie las encuentre a tiempo.',
      'Pregúntate si con otra auxiliar habría pasado igual.',
    ],
    solucion: [
      '**«No están en su sitio. Vamos a buscarlas».** Era lo que sabía en ese momento.',
      '**Que se precise que las muestras existen**, y le muestras dónde estaban. Aceptas que no estaban en su lugar y que no se pudieron encontrar cuando las pidió.',
      '**Quitar el regaño y poner la causa.** Por ejemplo, que los estantes no están numerados o que nadie registra los traslados. Después, revisar otros lotes al azar para saber si es uno o son muchos, y medirlo de nuevo en unas semanas.',
    ],
  },
  caso: {
    titulo: 'El plazo se acerca', objetivo: 4,
    contexto: 'A una planta le quedan diez días de los tres meses. De cuatro pendientes, tres están resueltos y comprobados. El cuarto, un extractor de polvo, llega en veinte días por un retraso del proveedor. El gerente propone dos cosas: esperar a tenerlo todo, o mandar la foto del extractor de otra sede.',
    pregunta: '¿Qué le aconsejas?',
    opciones: [
      { texto: 'Esperar los veinte días, para presentar los cuatro completos.', correcta: false, retro: 'El plazo se vence antes. Sin solicitud, el concepto pasa a «no cumple», aunque tres estuvieran resueltos.' },
      { texto: 'Mandar la foto de la otra sede, porque el equipo es del mismo modelo.', correcta: false, retro: 'Es presentar algo que no ocurrió en esa planta. Convierte un retraso en una falsedad.' },
      { texto: 'Pedirla a tiempo y contar cómo va el cuarto y qué medida temporal hay.', correcta: true, retro: 'Es lo mejor que se puede hacer hoy. No garantiza el resultado, porque decide la autoridad. Pero llega a tiempo, es cierto y muestra cómo se protege el producto mientras tanto.' },
      { texto: 'Pedir solo los tres resueltos y no mencionar que falta el extractor.', correcta: false, retro: 'El acta tiene cuatro. La omisión se nota en el primer minuto y le quita valor a lo que sí hiciste.' },
    ],
  },
  errores: [
    { error: 'Decir «no existe» cuando no lo encuentras.', correccion: 'Di lo que sabes: no está aquí. Después busca, con alguien dedicado a eso.' },
    { error: 'Firmar el acta sin compararla con tus notas.', correccion: 'Pide unos minutos. Precisa los datos equivocados y acepta los hallazgos ciertos.' },
    { error: 'Responder todo con «se capacitó al personal».', correccion: 'Pregúntate si eso habría evitado el problema. Si no, todavía no llegas a la causa [2].' },
    { error: 'Dejar para el último día la solicitud de verificación.', correccion: 'El plazo son tres meses desde la fecha del acta, y la solicitud la hace la empresa [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué cuatro tareas ayudan durante la visita?', respuesta: 'Quien recibe, quien acompaña, quien busca los documentos y quien anota.' },
    { objetivo: 2, pregunta: '¿Qué tres cosas tiene una buena respuesta?', respuesta: 'Es verdad, es corta y se puede mostrar.' },
    { objetivo: 3, pregunta: '¿Qué comparas antes de firmar el acta?', respuesta: 'Cada renglón con las notas de la visita: qué se pidió, qué se mostró y qué se vio.' },
    { objetivo: 4, pregunta: '¿En qué se diferencia una corrección de una acción correctiva?', respuesta: 'La corrección arregla lo que se encontró. La acción correctiva quita la causa para que no vuelva.' },
    { objetivo: 4, pregunta: '¿Por qué una foto no alcanza como prueba final?', respuesta: 'Porque muestra que algo se instaló, no que el problema dejó de ocurrir. Para eso hacen falta datos de las semanas siguientes.' },
  ],
  resumen: [
    'Durante la visita: alguien recibe, alguien acompaña, alguien busca y **alguien anota**.',
    'Una respuesta es **verdadera, corta y demostrable**. «No lo sé, lo averiguo» también cuenta [3].',
    'Lee el acta completa, **precisa lo inexacto y acepta lo cierto**.',
    'Un plan corrige, busca la causa, mira dónde más pasa y **demuestra con datos** que funcionó [2,5].',
    'Con un «cumple condicionado», **tú pides la verificación** dentro de los tres meses [1].',
  ],
  referencias: [
    D335('Artículos 6 y 9'),
    OMSINFORME('Glosario y sección 4'),
    ALAZAWEI,
    D677('Artículos 121 y 122'),
    R1160('Anexo 1, numeral 8.6'),
    NGUYEN,
    FRAZIER,
  ],
  keywords: [
    'acta de visita INVIMA', 'cómo atender una inspección', 'plan de mejoramiento BPM', 'cumple condicionado',
    'acción correctiva y corrección', 'verificación de eficacia', 'Decreto 335 de 2022', 'respuesta a hallazgos',
  ],
};
