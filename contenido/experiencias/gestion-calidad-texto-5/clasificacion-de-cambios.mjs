/**
 * Clase 33. Fuentes leídas completas: ICH Q12 (capítulos 1 a 10); Decreto 334 de 2022,
 * artículos 5 a 9; Decretos 322 y 1474 de 2023; memoria justificativa del proyecto de
 * 2026 y la guía técnica que lo acompaña (en consulta: NO es norma). Deavin 2024 en texto
 * completo; Kacimi 2026, Concordet 2019 y Viard 2019 solo en resumen.
 *
 * Vigencia: el Decreto 334 de 2022, con los cambios de los Decretos 322 y 1474 de 2023,
 * era la norma vigente al 22-dic-2026 según el normograma y las búsquedas en Minsalud. No se
 * encontró decreto firmado que adopte el proyecto de 2026.
 *
 * No se abrieron las guías vigentes del INVIMA (el sitio no abre desde aquí). Por eso la
 * clase NO clasifica cambios concretos: enseña a leer la ficha. La ficha del ejemplo es
 * inventada. No repite la clase 9 (plazos, requerimientos y agrupación).
 *
 * El caso de Sabaneta y los tiempos de los países A y B son inventados. Cálculos propios:
 *   último permiso menos el primero, 15 − 3 = 12 meses con dos versiones.
 *   inventario del país B: de los meses 7 a 15 son 9; 9 × 2.000 = 18.000 cajas.
 *   Viard: 1.372 de 1.544 notificaciones = 88,9 %; 1.544 − 1.372 = 172.
 */
import { Q12, Q10, D334, D322, D1474, PROYECTO, DEAVIN, KACIMI, CONCORDET, VIARD, THANAWUTH, HARDTER, revista } from './fuentes.mjs';


export default {
  titulo: 'Clasificación de cambios e impacto regulatorio: ICH Q12 y guía de modificaciones INVIMA',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. En la clase pasada un cambio recorrió la empresa por dentro. Hoy sale a la calle y toca varias puertas: la de Colombia y las de otros países donde se vende el mismo medicamento. Cada puerta tiene su propio reloj. Vas a aprender a leerlos y a no confundir una guía con una norma.' },
  objetivo: 'Al terminar, vas a poder comparar las categorías de ICH Q12 con las de la norma colombiana, leer una ficha de modificaciones sin saltarte condiciones y planear un cambio que se aprueba en fechas distintas según el país.',
  gancho: {
    titulo: 'Un colorante, tres respuestas',
    texto: 'Sabaneta, Antioquia. Lucinda coordina los asuntos regulatorios de un laboratorio y tiene en la mano un cambio que ya aprobaron adentro: quitarle el colorante amarillo a una tableta. El proveedor lo descontinúa en seis meses. Desarrollo hizo su tarea y la tableta blanca se disuelve igual. Producción quiere empezar el primero de marzo. El producto se vende en Colombia y en dos países más. Lucinda hace tres consultas y recibe tres respuestas: «tres meses», «nueve meses» y «quince, si todo va bien». La planta tiene una sola línea. **¿De qué color sale la tableta el primero de marzo?**',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/regulacion.webp', ancho: 860, alto: 815,
      alt: 'Una persona de traje claro lee con atención un expediente en una oficina.',
      pie: 'El expediente es la descripción de tu producto ante la autoridad. Si el producto cambia, la descripción también.',
    },
    revista('liofilizados-azucar-microscopio', 2,
      'Fotos de microscopio de cuatro polvos porosos. Los dos primeros tienen paredes más gruesas y fundidas; los otros dos, un tejido más fino.',
      'Cuatro polvos liofilizados, F1 a F4, vistos por la parte de encima y por la del fondo. Todos llevan el mismo tipo de medicamento, un anticuerpo. Cambia el azúcar: sacarosa en los dos primeros y trehalosa en los otros, al 8 % y al 16 % en cada pareja. Con sacarosa la estructura se hundió un poco a escala microscópica [5]. A simple vista casi todos se veían bien. Por eso la composición está en el expediente: lo que no se ve también se promete.'),
    revista('tabletas-formas-disolucion', 4,
      'Tabletas azules con un centro redondo, cuadrado, hexagonal o triangular, fotografiadas al empezar, a la media hora y a la hora. El centro se hincha y se aclara.',
      'Tabletas experimentales de felodipino con cuatro formas por dentro, a las 0, 0,5 y 1 hora de la prueba de disolución. La redonda y la cuadrada soltaron todo el medicamento en 12 horas. La hexagonal y la triangular iban por el 80 % a las 24 [9]. La misma dosis con otra forma dio otro comportamiento. Por eso «solo cambia la apariencia» hay que demostrarlo.',
      'Recorte: tres primeras filas.'),
  ],
  activacion: [
    { pregunta: 'De la clase sobre el INVIMA, ¿recuerdas los cuatro peldaños de los cambios de calidad?', respuesta: 'Sin impacto, riesgo menor, riesgo moderado y riesgo mayor. Hoy los usamos para comparar, así que tenlos a la mano.' },
    { pregunta: 'Si encuentras en internet una guía con el logo de la autoridad, ¿ya puedes usarla?', respuesta: 'Todavía no. Puede ser un borrador en consulta, una versión vieja o la vigente. Las tres llevan el mismo logo.' },
  ],
  objetivos: [
    'Comparar las categorías de ICH Q12 con las clases de cambio de la norma colombiana.',
    'Explicar qué son las condiciones establecidas y los protocolos de cambio de Q12.',
    'Leer una ficha de modificación: descripción, condiciones, documentos y procedimiento.',
    'Comprobar si un documento regulatorio está vigente antes de usarlo.',
    'Planear inventario y fechas cuando los países aprueban en momentos distintos.',
  ],
  conceptos: [
    { icono: 'Scale', termino: 'Titular del registro', definicion: 'Quien responde ante la autoridad por el producto. En Colombia debe tramitar los cambios y mantener al día la información [1].' },
    { icono: 'Globe', termino: 'ICH Q12', definicion: 'Guía internacional sobre cambios de calidad después de la aprobación. Funciona según lo que permita la ley de cada país [2].' },
    { icono: 'Lock', termino: 'Condición establecida', definicion: 'En Q12, dato del expediente que se considera necesario para asegurar la calidad. Si cambia, hay que informarlo a la autoridad [2].' },
    { icono: 'Route', termino: 'Protocolo de cambio', definicion: 'En Q12, plan que la autoridad aprueba antes: qué se va a cambiar, con qué pruebas y con qué trámite más corto [2].' },
    { icono: 'BookOpen', termino: 'Guía de modificaciones', definicion: 'Documento del INVIMA, por tipo de medicamento, que orienta sobre la clase de cada cambio y lo que debe presentarse [1].' },
  ],
  mapa: {
    centro: 'Un cambio ante la autoridad',
    ramas: [
      { titulo: 'Clasificar', icono: 'Scale', nodos: ['Según el riesgo', 'Con la ficha vigente', 'Sin saltar condiciones'] },
      { titulo: 'Q12', icono: 'Globe', nodos: ['Tres categorías', 'Condiciones establecidas', 'Protocolos de cambio'] },
      { titulo: 'Colombia', icono: 'Landmark', nodos: ['Decreto 334 de 2022', 'Decretos 322 y 1474 de 2023', 'Guías del INVIMA'] },
      { titulo: 'Planear', icono: 'CalendarClock', nodos: ['Fechas por país', 'Inventario puente', 'Aviso a pacientes'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una planta, tres relojes',
      parrafos: [
        'Lucinda hizo primero la pregunta que nadie había hecho: ¿se puede fabricar solo la blanca desde marzo? Se puede. Y durante doce meses no habría nada legal para enviar al país más lento.',
        '¿Y seguir con la amarilla hasta que aprueben todos? Tampoco. El colorante se acaba en seis meses.',
        'Este enredo es de todos los días. Una encuesta a la industria, hecha en 2023 sobre 28 países, encontró esperas largas y difíciles de predecir. Los permisos de un mismo cambio llegan **escalonados**, y los autores hablan de demoras de hasta tres o cinco años [3]. Colombia estaba en la lista. Las respuestas las dieron empresas, así que es su experiencia y no la versión de las autoridades.',
        'Hay una señal más alentadora. Un análisis de 2018 a 2024, hecho por personal de una farmacéutica, vio que los tiempos bajaron después de 2019. La Organización Mundial de la Salud recomienda no pasar de seis meses [4].',
        'Mientras eso se arregla, alguien tiene que decidir de qué color sale la tableta. Para eso hay que entender cómo clasifica cada quien.',
      ],
    },
    {
      titulo: 'Qué propone Q12',
      parrafos: [
        'ICH Q12 parte de una idea sencilla: **a más riesgo, más control**. Propone tres salidas. Los cambios que piden aprobación previa. Los que se notifican, antes o después de aplicarlos. Y los que no se reportan, pero se documentan adentro y se muestran si llega una inspección [2].',
        'Además trae herramientas. La primera se llama **condiciones establecidas**. Un expediente tiene cientos de datos y no todos pesan igual. Q12 invita a separar los que sostienen la calidad de los que solo acompañan. Mover los primeros obliga a avisar. Mover los segundos se maneja dentro de la empresa.',
        'La segunda es el **protocolo de cambio**. La empresa le muestra a la autoridad, por adelantado, qué piensa cambiar y cómo va a probar que salió bien. Si se lo aprueban y los resultados cumplen, el trámite final es más corto. Es como acordar las reglas antes del partido.',
        'Suena muy bien, y toca bajar el entusiasmo. En la encuesta de 2023, ningún país había puesto en marcha las condiciones establecidas. Solo se reportó uso de los protocolos en Brasil [3]. Es una foto de ese año: puede haber cambiado.',
        'La propia guía lo advierte. Lo que ofrece depende del marco legal de cada lugar, y exige un sistema de calidad que funcione [2]. En Colombia, **Q12 no reemplaza la norma**. Te sirve para pensar mejor. No te sirve para saltarte un trámite.',
      ],
    },
    {
      titulo: 'Lo que rige en Colombia',
      parrafos: [
        'La norma que manda aquí es el **Decreto 334 de 2022**. Dice que el titular debe tramitar los cambios y mantener al día la información de su producto, siempre [1]. Dos decretos de 2023 lo ajustaron: el 322, en lo de las guías [6], y el 1474, en los trámites de riesgo menor y en la agrupación de solicitudes [7].',
        'Los plazos y los cuatro peldaños ya los trabajaste en la unidad de normas. Ahora míralos junto a Q12 y vas a notar algo que hace tropezar a mucha gente. Hay **una palabra que no significa lo mismo**.',
        'En Q12, un cambio de riesgo moderado puede ir por notificación, sin esperar permiso [2]. En Colombia, un cambio de riesgo **moderado** exige aprobación previa [1]. Quien traduzca la política de su casa matriz palabra por palabra puede terminar vendiendo algo que aquí no está autorizado.',
        'También hay parecidos. El cambio sin impacto se documenta, no se notifica y queda a disposición del INVIMA [1]. Es casi idéntico a la tercera salida de Q12. Y en los dos casos vale lo mismo: que no se reporte no significa que no se evalúe. Q10 pide que todos los cambios pasen por el sistema de la empresa [8].',
      ],
    },
    {
      titulo: 'Cómo se lee una ficha',
      parrafos: [
        '¿En qué peldaño cae quitar un colorante? No te lo voy a decir de memoria, y desconfía de quien lo haga. La respuesta está en la guía del INVIMA que corresponde al tipo de medicamento, en su versión vigente.',
        'El decreto define qué debe traer esa guía: la descripción del cambio, las **condiciones** que deben cumplirse, la información que se presenta y el tipo de procedimiento [1,6]. Son cuatro casillas y se leen en ese orden.',
        'La que casi todos leen de afán es la segunda. Una condición típica se parece a esta: «el perfil de disolución es equivalente al del producto aprobado». Lucinda no marca esa casilla con la memoria. La marca con un informe, su número y su fecha.',
        '¿Y si falta una? Entonces **esa ficha no es la tuya**. El cambio deja de caber ahí y toca buscar una clase más exigente o consultar al INVIMA. Forzar el cambio en la casilla cómoda es la manera más rápida de recibir un requerimiento, o algo peor, en el control posterior.',
        'Un hábito útil: imprime la ficha y escribe, junto a cada condición, dónde está la prueba. Si queda un renglón vacío, ya sabes qué hacer esta semana.',
      ],
    },
    {
      titulo: 'El documento que parecía vigente',
      parrafos: [
        'A Lucinda le llegó por correo un regalo. «Guía nueva del INVIMA, trae todo junto y más fácil». Tenía logo, tablas y 69 páginas. Tenía también una casilla que decía «Código: xxx».',
        'Era un **borrador**. En 2026 el Ministerio de Salud publicó para comentarios un proyecto que cambiaría el Decreto 334, acompañado de una guía única de modificaciones. Según su memoria justificativa, regiría seis meses después de expedirse [10]. Cuando preparamos esta clase, en diciembre de 2026, no encontramos ese decreto firmado.',
        '¿Se puede leer? Se debe, incluso. Muestra hacia dónde va el país: más apoyo en el riesgo y en guías como Q12. Lo que no se puede es **tramitar con ella**.',
        'Antes de usar cualquier documento, hazle cuatro preguntas. ¿Quién lo firmó? ¿Con qué número y qué fecha? ¿Algo posterior lo modificó? ¿Desde cuándo rige? Un borrador falla en la primera. Y si estás leyendo esto meses después, vuelve a comprobarlo: puede que el proyecto ya sea norma.',
      ],
    },
    {
      titulo: 'Aprobado no quiere decir comprendido',
      parrafos: [
        'Francia, 2017. Por pedido de las autoridades cambió la fórmula de un medicamento para la tiroides, para que fuera más estable. Cumplió el estudio de bioequivalencia. Más de dos millones y medio de personas usaban ese principio activo, casi todas de esa marca. En los meses siguientes, **miles** reportaron molestias [11].',
        '¿Qué pasó? Los especialistas no se han puesto de acuerdo. Un grupo sostiene que un promedio equivalente no garantiza que cada paciente pueda pasarse sin ajuste [11]. Otro revisó las notificaciones de su región, vio un perfil muy distinto al de los demás medicamentos y no encontró una explicación científica clara. Todo ocurrió en medio de una gran cobertura de prensa [12]. No tenemos cómo decidir quién tiene razón.',
        'Lo que sí queda claro es que el trámite estaba completo y no bastó. Quien abre el frasco y encuentra otra tableta piensa que le dieron otra cosa. A veces deja de tomarla.',
        'Por eso el plan de Lucinda tuvo tres partes. El **calendario**: se fabricó suficiente tableta amarilla antes de que se acabara el colorante, para cubrir a los dos países lentos. La **separación**: códigos distintos y una revisión del destino antes de cada despacho. Y el **aviso**: una nota para médicos, farmacias y pacientes, con una frase clara. «Desde junio, su tableta es blanca. Es el mismo medicamento y la misma dosis».',
        'El primero de marzo salió amarilla. En junio, con el permiso colombiano en la mano, salió la primera blanca. Durante un año convivieron las dos, cada una con su destino. No es elegante. Pero **a nadie le faltó el medicamento y a nadie le llegó una sorpresa**.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Q12 y Colombia, lado a lado',
      alt: 'Las categorías se parecen, pero el riesgo moderado en Colombia exige aprobación previa, mientras que en Q12 puede ir por notificación.',
      columnas: ['Riesgo', 'Qué propone ICH Q12 [2]', 'Qué ordena Colombia [1,7]', '¿Coinciden?'],
      filas: [
        ['Sin impacto', 'No se reporta. Se documenta en la empresa', 'No se notifica. Se documenta y queda a disposición del INVIMA', 'Sí'],
        ['Menor', 'Notificación, antes o después', 'Notificación de novedad o modificación automática, según la guía', 'En parte'],
        ['Moderado', 'Puede ir por notificación', '**Aprobación previa**', '**No**'],
        ['Mayor', 'Aprobación previa', 'Aprobación previa', 'Sí'],
      ],
      nota: 'Comparación nuestra. Q12 no define peldaños con estos nombres: habla de riesgo y de tres tipos de comunicación. En Colombia manda el decreto.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: '¿Puedo usar este documento para mi trámite?',
      alt: 'Un documento se usa para tramitar solo si está firmado, tiene número y fecha, sigue vigente y aplica a tu tipo de medicamento.',
      preguntas: [
        { pregunta: '¿Está expedido, con firma, número y fecha?', respuestas: [
          { cuando: 'No', hacer: 'Es un borrador. Léelo para prepararte y no lo cites en un trámite.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta.', sigue: true },
        ] },
        { pregunta: '¿Una norma posterior lo cambió o lo derogó?', respuestas: [
          { cuando: 'Sí', hacer: 'Usa el texto con sus cambios. Guarda los dos.', tono: 'alerta' },
          { cuando: 'No sé', hacer: 'Búscalo en el Ministerio y en el INVIMA antes de seguir.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', sigue: true },
        ] },
        { pregunta: '¿Aplica a tu tipo de medicamento y ya entró a regir?', respuestas: [
          { cuando: 'No', hacer: 'Busca la guía que corresponde o la fecha en que empieza.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Úsalo y anota en tu ficha la versión y el día en que lo consultaste.', tono: 'bien' },
        ] },
      ],
      nota: 'Lista nuestra. Repítela en cada trámite: las guías se actualizan.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 6,
      titulo: 'El plan de la tableta blanca',
      alt: 'La planta fabrica amarilla con inventario de reserva hasta que cada país aprueba: Colombia al mes 3, el país A al mes 9 y el país B al mes 15.',
      hitos: [
        { cuando: 'Mes 0', titulo: 'Se radica en los tres países', texto: 'La planta sigue con la amarilla.', tono: 'normal' },
        { cuando: 'Mes 3', titulo: 'Aprueba Colombia', texto: 'Primera tableta blanca, solo para Colombia.', tono: 'bien' },
        { cuando: 'Mes 6', titulo: 'Se acaba el colorante', texto: 'Ya está hecha la reserva amarilla para los países A y B.', tono: 'alerta' },
        { cuando: 'Mes 9', titulo: 'Aprueba el país A', texto: 'Pasa a la blanca.', tono: 'bien' },
        { cuando: 'Mes 15', titulo: 'Aprueba el país B', texto: 'Termina la convivencia de las dos versiones.', tono: 'bien' },
      ],
      nota: 'Del mes 3 al 15 son doce meses con dos versiones.',
      fuente: 'caso construido para la clase. Los tiempos de los países son inventados.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'La palabra traicionera',
      texto: 'Si una política de la casa matriz dice «moderado: se notifica», no la apliques sin mirar. En Colombia el cambio de riesgo **moderado** espera la aprobación del INVIMA [1]. La misma palabra, otra puerta.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Las cuatro casillas de una ficha',
      alt: 'Una ficha se lee en orden: qué cambio describe, qué condiciones exige, qué documentos pide y qué procedimiento toca; si falla una condición, no aplica.',
      columnas: ['Casilla', 'Lo que te preguntas', 'Lo que guardas'],
      filas: [
        ['Descripción', '¿Habla de mi cambio exacto, o de uno parecido?', 'La frase de tu solicitud interna'],
        ['Condiciones', '¿Las cumplo todas, con prueba?', 'Número y fecha de cada informe'],
        ['Información que se presenta', '¿Qué tengo y qué falta?', 'Lista con responsables'],
        ['Procedimiento', '¿Aviso, espero o solo documento?', 'La fecha desde la que se puede aplicar'],
      ],
      nota: 'Las casillas salen de lo que el decreto pide que traigan las guías [1,6]. Las preguntas son nuestras.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 1,
      pregunta: 'La casa matriz clasificó un cambio como «moderado: notificar y aplicar». El producto se vende en Colombia. ¿Qué haces?',
      opciones: [
        { texto: 'Notificas al INVIMA y aplicas, porque Q12 es una guía internacional.', correcta: false, retro: 'Q12 funciona según la ley de cada país. Aquí no reemplaza al decreto.' },
        { texto: 'Lo clasificas con la guía colombiana antes de decidir el trámite.', correcta: true, retro: 'Si aquí resulta moderado o mayor, esperas la aprobación. La etiqueta de la casa matriz no viaja.' },
        { texto: 'Lo tratas como mayor por prudencia, sin revisar más.', correcta: false, retro: 'Parece prudente, pero pides más tiempo y más papeles de los necesarios. La guía existe para no adivinar.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'La ficha pide cinco condiciones. Cumples cuatro y la quinta «casi». ¿Qué sigue?',
      opciones: [
        { texto: 'Presentar con esa ficha y explicar la quinta en una nota.', correcta: false, retro: 'Una condición no es una sugerencia. Con la nota estarías confesando que la ficha no aplica.' },
        { texto: 'Presentar y completar la quinta si hacen un requerimiento.', correcta: false, retro: 'Gastarías la única oportunidad de aclarar en algo que ya sabías. Además, el cambio podría estar mal clasificado.' },
        { texto: 'Buscar otra clase de trámite o reunir la prueba que falta.', correcta: true, retro: 'O la cumples de verdad, o el cambio va por una ruta más exigente. En la duda, se consulta al INVIMA.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Qué dato te dice más rápido que una guía es un borrador?',
      opciones: [
        { texto: 'Que el código y el decreto que menciona estén con equis.', correcta: true, retro: 'Un documento expedido tiene código, número y fecha. Las equis son espacios por llenar.' },
        { texto: 'Que tenga muchas páginas y las tablas sean largas.', correcta: false, retro: 'Las guías vigentes también son largas. El tamaño no dice nada de su validez.' },
        { texto: 'Que no la haya mencionado nadie en tu empresa todavía.', correcta: false, retro: 'Puede ser vigente y que nadie se haya enterado. Por eso se comprueba en la fuente.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Conoce el registro completo', texto: 'Para entender una modificación conviene saber cómo se arma el registro que modifica. Este curso lo recorre desde el principio.', boton: 'Ver el curso de registro', ruta: '/curso-de-registro-sanitario-de-medicamentos-ante-el-invima' },
    { titulo: 'Pon a prueba tus asuntos regulatorios', texto: 'Un examen con preguntas de registro, modificaciones y vigilancia. Úsalo para encontrar lo que te falta repasar.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Leer una ficha, casilla por casilla',
    enunciado: 'Esta ficha es **inventada** para practicar. «Cambio: retirar un colorante de la cubierta. Condiciones: 1, el colorante no cumple otra función; 2, la disolución es equivalente; 3, la especificación solo cambia en el aspecto; 4, hay un compromiso de estabilidad. Información: fórmula nueva, perfiles de disolución, especificación, protocolo de estabilidad. Procedimiento: aprobación previa». ¿Le sirve a Lucinda?',
    pasos: [
      { titulo: 'Compara la descripción', accion: 'La ficha habla de la cubierta. ¿El colorante de Lucinda está en la cubierta o en el núcleo? Revisa la fórmula: está en la cubierta.', porque: 'Un cambio parecido no es el mismo cambio. Si estuviera en el núcleo, esta ficha no serviría.' },
      { titulo: 'Prueba cada condición', accion: 'La 2 tiene informe. La 3, también. La 4 tiene protocolo firmado. ¿Y la 1? Desarrollo confirma que el amarillo no protege de la luz.', porque: 'Es la condición que se da por cierta. Algunos colores sí protegen, y quitarlos cambiaría la estabilidad.' },
      { titulo: 'Arma la lista', accion: 'Faltan la fórmula con el formato vigente y el arte del empaque, donde la descripción dice «tableta amarilla».', porque: 'La ficha no menciona el empaque. Pero un cambio de aspecto llega hasta la caja y el inserto.' },
      { titulo: 'Lee el procedimiento', accion: 'Aprobación previa: se puede fabricar para estudiar, pero no vender la blanca hasta tener el acto notificado.', porque: 'De aquí sale la fecha del plan. No de lo que quiera producción.' },
      { titulo: 'Anota de dónde salió', accion: 'Nombre de la guía, versión y día de la consulta, en la carpeta del cambio.', porque: 'En un año alguien preguntará por qué se hizo así, y la guía puede ser otra.' },
    ],
    conclusion: 'La ficha servía. Lo que casi se escapa fue la primera condición y la palabra «amarilla» en la caja. Leer despacio ahorró un requerimiento.',
  },
  practica: {
    titulo: 'El inventario del país más lento', objetivo: [3, 5],
    enunciado: 'El país B compra 2.000 cajas al mes y aprobará la tableta blanca en el mes 15. Desde el mes 7 ya no habrá colorante para fabricar la amarilla. La tableta dura 24 meses desde su fabricación y el país B recibe producto con al menos 12 meses de vida útil. La última tanda amarilla se puede hacer en el mes 6. Se envía un pedido cada mes.',
    preguntas: [
      '¿Cuántas cajas amarillas hay que tener listas para cubrir los meses 7 a 15?',
      '¿Alcanza la vida útil para el último envío, el del mes 15?',
      '¿Qué puede salir mal con ese plan?',
      'Si el país B se demora hasta el mes 20, ¿sigue funcionando?',
    ],
    pistas: [
      'Cuenta los meses con los dedos: el 7 y el 15 también entran.',
      'Una caja hecha en el mes 6 y enviada en el 15 ya gastó nueve meses.',
      'Piensa en la bodega, en el despacho y en la demanda.',
      'Repite la cuenta de la vida útil con el mes 20.',
    ],
    solucion: [
      '**Las cajas.** Del 7 al 15 son 9 meses: 9 × 2.000 = 18.000 cajas. Conviene sumar una reserva y decir por qué, por si suben los pedidos.',
      '**La vida útil.** En el mes 15 la caja tiene 9 meses. Le quedan 15 de los 24, y el país pide al menos 12. Alcanza.',
      '**Lo que puede fallar.** Que se despache blanca al país B por error, que la demanda suba o que se dañe parte de la bodega. Códigos distintos, revisión del destino y un seguimiento mensual del inventario cubren lo principal.',
      '**Hasta el mes 20, no.** La caja tendría 14 meses y le quedarían 10, menos de los 12 que exige el país. El último envío posible es el del mes 18. Eso se sabe hoy, y hoy se puede hablar con el cliente y con la autoridad de allá.',
      'Si te dieron 16.000 cajas, seguramente restaste 15 menos 7 y dejaste un mes por fuera.',
    ],
  },
  caso: {
    titulo: 'La guía más conveniente', objetivo: [3, 4],
    contexto: 'Un colega de Lucinda en Sabaneta encuentra la guía de 2026 en consulta. Allí, un cambio parecido al suyo aparece en una categoría más ágil que en la guía actual. Propone presentar el trámite con esa clasificación. «Va a salir en cualquier momento, y así ganamos tres meses. Además, está basada en Q12».',
    pregunta: '¿Qué le contestas?',
    opciones: [
      { texto: 'Que sí, y citar Q12 como respaldo si preguntan.', correcta: false, retro: 'Ni el borrador ni Q12 cambian la clase del trámite en Colombia. El cambio quedaría mal presentado y, si se aplica antes, mal vendido.' },
      { texto: 'Que se clasifica con la guía vigente y se sigue de cerca el proyecto.', correcta: true, retro: 'Es lo que se puede defender hoy. Si el decreto se expide y conviene, se evalúa desde la fecha en que rija.' },
      { texto: 'Que se aplace el cambio hasta que salga la norma nueva.', correcta: false, retro: 'Nadie sabe si saldrá ni cuándo. El colorante, en cambio, tiene fecha: se acaba en seis meses.' },
      { texto: 'Que se apliquen las dos guías y se escoja la respuesta más rápida.', correcta: false, retro: 'Un borrador no da una segunda opción. Presentarlo así confunde el expediente y a quien lo estudia.' },
    ],
  },
  errores: [
    { error: 'Usar Q12 para decidir el trámite en Colombia.', correccion: 'Q12 ayuda a evaluar el riesgo. La clase y el procedimiento salen del Decreto 334 y de las guías del INVIMA [1].' },
    { error: 'Confundir «moderado» de aquí con «moderado» de afuera.', correccion: 'En Colombia espera aprobación. En Q12 puede ir por notificación [2].' },
    { error: 'Tramitar con un borrador porque tiene logo.', correccion: 'Comprueba firma, número, fecha y vigencia. Un proyecto en consulta no obliga ni autoriza [10].' },
    { error: 'Poner la fecha del cambio antes de conocer los permisos.', correccion: 'Primero los relojes de cada país, después el inventario y al final la fecha de la planta.' },
    { error: 'Dar por terminado el cambio con el acto aprobado.', correccion: 'Falta contarlo a quien formula, a quien dispensa y a quien toma el medicamento.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En qué clase de cambio se separan más Q12 y la norma colombiana?', respuesta: 'En el riesgo moderado. Q12 admite notificarlo; Colombia exige aprobación previa.' },
    { objetivo: 2, pregunta: 'Explica con tus palabras una condición establecida.', respuesta: 'Es un dato del expediente que sostiene la calidad. Si cambia, hay que informarlo a la autoridad. Los demás datos acompañan.' },
    { objetivo: 2, pregunta: '¿Qué gana una empresa con un protocolo de cambio?', respuesta: 'Acordar por adelantado las pruebas y los criterios, y hacer después un trámite más corto, donde la autoridad lo permita.' },
    { objetivo: 3, pregunta: '¿Qué haces si no cumples una de las condiciones de la ficha?', respuesta: 'No usar esa ficha. Buscar una clase más exigente, reunir la prueba o consultar al INVIMA.' },
    { objetivo: 4, pregunta: '¿Cuál era la norma de modificaciones vigente en diciembre de 2026?', respuesta: 'El Decreto 334 de 2022, con los cambios de los Decretos 322 y 1474 de 2023.' },
    { objetivo: 5, pregunta: '¿Por qué Lucinda fabricó más tabletas amarillas si iba a dejar de hacerlas?', respuesta: 'Para cubrir a los países que aprobarían después de que se acabara el colorante.' },
  ],
  resumen: [
    'Q12 propone tres salidas: **aprobar antes, notificar o solo documentar**. En Colombia deciden el Decreto 334 de 2022 y las guías del INVIMA [1].',
    '**Moderado no significa lo mismo** en los dos sitios. Aquí espera aprobación.',
    'Una ficha se lee completa. Si falla **una condición**, no es la tuya.',
    'La guía unificada de 2026 estaba **en consulta**: sirve para prepararse, no para tramitar [10].',
    'Planea con el país más lento, cuida el inventario y **avísale al paciente** que su tableta va a verse distinta.',
  ],
  referencias: [
    D334('Artículos 5, 6, 7, 8 y 9'),
    Q12('Capítulos 1 a 4 y apéndice 2'),
    DEAVIN,
    KACIMI,
    HARDTER,
    D322('Artículo 1'),
    D1474('Artículos 2, 3 y 6'),
    Q10('Numeral 3.2.3'),
    THANAWUTH,
    PROYECTO,
    CONCORDET,
    VIARD,
  ],
  keywords: ['modificaciones al registro sanitario', 'ICH Q12', 'Decreto 334 de 2022', 'Decreto 1474 de 2023', 'guía de modificaciones INVIMA', 'clasificación de cambios', 'condiciones establecidas'],
};
