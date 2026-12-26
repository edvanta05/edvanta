/**
 * Unidad 2, clase 5. La preparación magistral oftálmica: elaboración,
 * estabilidad y conservación.
 *
 * Leídos en PMC: Mohamed-Ahmed y Kuguminkiriza, 2023, completo; Chantra y
 * otros, 2022, métodos y resultados; Iskandar y otros, 2022, resumen y
 * secciones 3.1 y 3.3; Brand y otros, 2021, resumen y resultados; Klang y
 * otros, 2025, resultados microbiológicos y conclusiones; Shastri y otros,
 * 2023, degradación de proteínas; Bansal y Honavar, 2025, tabla 4; Geng y
 * otros, 2022, métodos; Ghaffari y otros, 2021, métodos; Meel y otros, 2021,
 * métodos; Bakal y otros, 2025, métodos.
 *
 * No se encontró la ficha técnica del colirio de la central de mezclas, así
 * que la clase no da una fecha límite de uso concreta: dice que la define
 * quien prepara, con sus propios datos de estabilidad. Los estudios de
 * estabilidad citados son de otros medicamentos y la clase lo advierte.
 *
 * Camilo y la química farmacéutica son personajes ficticios.
 */
import { KLANG, MOHAMED, DEC2330, GENG, GHAFFARI, SHASTRI, CHANTRA, ISKANDAR, BRAND, MEEL, BANSAL, BAKAL } from './fuentes.mjs';

export default {
  titulo: 'La preparación magistral oftálmica: elaboración, estabilidad y conservación',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la quinta clase del Curso de interferón alfa-2b en colirio para visitadores médicos. Ya sabes cómo actúa la molécula. Hoy vas a ver cómo se convierte en un colirio estéril y por qué esa botella tiene una fecha límite de uso corta. Es la clase que más preguntas te va a ahorrar en la visita.',
  },
  objetivo: 'Al terminar vas a poder explicar cómo se elabora un colirio magistral estéril y por qué su fecha límite de uso es corta.',
  gancho: {
    titulo: 'La botella que viajó en el bolsillo',
    texto: 'Camilo entrega el colirio a una paciente y le explica el horario. Dos semanas después la paciente vuelve con el frasco en el bolsillo del saco. Dice que lo saca de la nevera en la mañana y lo carga todo el día, porque sale temprano y regresa de noche. Nadie le explicó que el frío no era un detalle del empaque.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/colirio-sin-conservante-contaminacion.webp', ancho: 739, alto: 424,
      credito: { fuente: 'Klang V, Brenner S, Grabner J, et al. Life (Basel). 2025;15(11):1646, figura 5', url: 'https://doi.org/10.3390/life15111646', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos filas de cajas de Petri fotografiadas durante cuatro semanas. En la fila del frasco de vidrio no hay colonias en las semanas uno y dos, aparecen 17 colonias en la tercera y 1991 en la cuarta. En la fila del envase sin contaminación no hay colonias en ninguna semana.',
      pie: 'Un colirio sin conservante usado a diario durante cuatro semanas. Con el frasco de vidrio convencional las colonias aparecen en la tercera semana y se disparan en la cuarta. Es un estudio con sulfato de atropina, no con interferón [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/prueba-de-la-punta-del-gotero.webp', ancho: 763, alto: 300,
      credito: { fuente: 'Klang V, Brenner S, Grabner J, et al. Life (Basel). 2025;15(11):1646, figura 2', url: 'https://doi.org/10.3390/life15111646', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Esquema de una prueba. La punta del frasco se apoya sobre un cultivo de Escherichia coli, se liberan dos gotas, se cierra la tapa y el frasco se guarda a 23 o a 4 grados. El ciclo se repite cuatro días y luego se incuba el contenido para ver si se enturbia.',
      pie: 'Así se comprueba si la punta deja entrar microorganismos. El frasco toca una superficie contaminada, se cierra y después se cultiva su contenido. Es la versión de laboratorio de lo que ocurre cuando la punta roza la pestaña [1].',
    },
  ],
  activacion: [
    { pregunta: '¿Por qué un colirio exige más cuidados que un jarabe preparado en la misma farmacia?', respuesta: 'Porque va a un tejido estéril y expuesto, donde una contaminación puede causar una infección grave del ojo.' },
    { pregunta: 'Si el interferón es una proteína, ¿qué le pasaría en un autoclave?', respuesta: 'El calor la desnaturaliza y pierde su actividad, así que la esterilización por calor no sirve.' },
  ],
  objetivos: [
    'Explicar qué es una preparación magistral oftálmica y por qué se elabora.',
    'Describir los pasos de elaboración de un colirio estéril y el método que corresponde a una proteína.',
    'Explicar el papel del pH, la tonicidad y el envase en la calidad del colirio.',
    'Justificar la fecha límite de uso y las condiciones de conservación con datos de contaminación y estabilidad.',
  ],
  conceptos: [
    { icono: 'Pill', termino: 'Preparación magistral', definicion: 'Medicamento elaborado para atender la prescripción de un paciente individual.' },
    { icono: 'Shuffle', termino: 'Filtración esterilizante', definicion: 'Paso de la solución por un filtro de poro fino que retiene los microorganismos.' },
    { icono: 'Scale', termino: 'Tonicidad', definicion: 'Concentración de sales de la solución comparada con la de la lágrima.' },
    { icono: 'Clock', termino: 'Fecha límite de uso', definicion: 'Plazo durante el cual la preparación conserva su calidad después de elaborada o abierta.' },
    { icono: 'AlertTriangle', termino: 'Contaminación secundaria', definicion: 'La que ocurre durante el uso, cuando el envase se contamina al aplicarlo.' },
  ],
  mapa: {
    centro: 'Del vial a la gota',
    ramas: [
      { titulo: 'Por qué se prepara', icono: 'FileText', nodos: ['No hay presentación comercial', 'Otra concentración', 'Dispensación inmediata'] },
      { titulo: 'Cómo se elabora', icono: 'Shuffle', nodos: ['Disolver o diluir', 'Cabina de flujo laminar', 'Filtro esterilizante'] },
      { titulo: 'Qué se ajusta', icono: 'Scale', nodos: ['pH cercano a 7,4', 'Tonicidad', 'Envase compatible'] },
      { titulo: 'Cuánto dura', icono: 'Clock', nodos: ['Datos de estabilidad', 'Riesgo microbiológico', 'Cadena de frío'] },
    ],
  },
  secciones: [
    {
      titulo: 'Por qué un colirio se prepara en una central',
      parrafos: [
        'Hay medicamentos oftálmicos que no existen como producto comercial. Otros existen, pero no en la concentración que el paciente necesita. En esos casos, un servicio farmacéutico los prepara [2].',
        'El interferón alfa-2b está en ese grupo. Viene en presentación inyectable y alguien tiene que convertirlo en una solución apta para el ojo.',
        'En Colombia esa figura tiene nombre y reglas. Una preparación magistral atiende la prescripción de un paciente individual y es de dispensación inmediata [3]. No es un producto de estantería ni se promociona como tal.',
        'De ahí sale una consecuencia para tu trabajo. Tu visita es de información científica. Hablas de la enfermedad, de la evidencia y de cómo se maneja el producto, no de una marca con registro sanitario.',
        'La literatura internacional describe dos métodos básicos de elaboración. El primero disuelve un polvo estéril en un vehículo apropiado. El segundo diluye una solución concentrada ya disponible [2].',
        'Las series publicadas de interferón usan el segundo camino. En un hospital de China, la concentración de trabajo se obtuvo añadiendo 4 mililitros de agua estéril a 1 mililitro de la presentación concentrada [4]. En Irán, el contenido se trasvasó en condiciones estériles a frascos de lágrimas artificiales [5].',
      ],
    },
    {
      titulo: 'Cómo se consigue que sea estéril',
      parrafos: [
        'Un colirio va a un tejido expuesto y estéril. Por eso la esterilidad no es un requisito más: es el requisito.',
        'Hay dos caminos. Si el principio activo resiste el calor, la solución se esteriliza en autoclave, entre 121 y 132 grados durante unos quince minutos [2].',
        'El interferón no admite ese camino. Es una proteína, y las proteínas se desnaturalizan con el calor, los cambios de pH o de concentración de sales [6]. Calentarla sería destruirla.',
        'Para esos casos existe la otra ruta. La solución se filtra por un poro de 0,22 micras, que retiene los microorganismos, y todo el proceso se hace en condiciones asépticas dentro de una cabina de flujo laminar certificada [2].',
        'Hay un paso previo que se olvida. Un filtro de poro más grande retira las partículas antes de la filtración esterilizante [2]. Una partícula en la superficie del ojo irrita y puede rayar el epitelio.',
        'La guía de buenas prácticas añade recomendaciones de sentido común que evitan errores graves. Verificar los cálculos dos veces, usar envases estériles y etiquetar con la concentración, las condiciones de almacenamiento, el manejo y la fecha límite de uso [2].',
      ],
    },
    {
      titulo: 'El pH, la tonicidad y el envase',
      parrafos: [
        'La esterilidad no basta. Una solución estéril que arde también fracasa, porque el paciente deja de aplicarla.',
        'El pH ideal es el de la lágrima, cercano a 7,4. El rango que se tolera bien va de 6,5 a 7,8 [2]. Fuera de ahí aparecen ardor y lagrimeo.',
        'La tonicidad sigue la misma lógica. La referencia es la solución salina al 0,9 %, y se aceptan valores entre 0,5 y 2 % [2].',
        'Una solución muy concentrada tiene un efecto curioso y contraproducente. Provoca lagrimeo, y ese lagrimeo diluye el medicamento que acabas de aplicar [2].',
        'El envase también decide. Debe ser compatible con la fórmula, porque el principio activo puede adsorberse al material o degradarse con la luz [2]. En las series de interferón se usaron frascos goteros pequeños, llenados en condiciones estériles [5].',
        'Queda el tema de los conservantes. Protegen de la contaminación durante el uso, y se han descrito infecciones graves con preparaciones locales sin conservante [2]. A la vez, muchas preparaciones oftálmicas se hacen sin ellos para no dañar una superficie ya enferma. Es un balance, no una regla fija.',
      ],
    },
    {
      titulo: 'La contaminación durante el uso',
      parrafos: [
        'Aquí aparecen los datos más incómodos y más útiles para la visita.',
        'En un hospital de tercer nivel se cultivaron 295 frascos de colirios sin conservante preparados en la institución. Resultaron contaminados 71, es decir el 24,06 % [7].',
        'El sitio del problema sorprende a muchos. De esos 71 frascos, el 49,2 % estaba contaminado solo en la punta o el gotero, y el 26,7 % solo en el líquido restante [7]. La punta pesa más que el contenido.',
        'Una revisión de treinta años de literatura llega al mismo punto. Entre las muestras contaminadas, la punta y la tapa aparecieron comprometidas en una proporción que va del 7,7 % al 100 % según el estudio [8].',
        'La causa es casi siempre mecánica. Al aplicar la gota, la punta toca la pestaña, el párpado o la superficie del ojo [8]. En un ensayo con 26 personas sanas, la punta tocó el ojo en el 46 % de los casos con el frasco convencional, y en ninguno cuando se usó un dispositivo de ayuda [9].',
        'Esa es información que el paciente necesita, y que casi nadie le da. No tocar la punta, cerrar bien y no compartir el frasco son tres frases cortas que protegen un tratamiento de varios meses.',
      ],
    },
    {
      titulo: 'Cuánto dura el frasco',
      parrafos: [
        'La fecha límite de uso no se inventa. Se establece con datos documentados de estabilidad y con la probabilidad de contaminación microbiológica de esa preparación [2].',
        'Los estándares de preparación estéril ponen plazos cortos. Un hospital clasificó sus colirios sin conservante en una categoría que permite cuatro días a temperatura ambiente controlada o diez días refrigerados desde la apertura [7].',
        'Un estudio reciente muestra por qué el envase cambia el plazo. Un colirio sin conservante usado a diario se contaminó en el frasco de vidrio convencional desde la tercera semana, mientras que el envase diseñado para evitarlo se mantuvo estéril durante doce semanas [1]. Ese trabajo se hizo con sulfato de atropina, no con interferón.',
        'La diferencia importa. Un dato de estabilidad vale para el medicamento, la concentración y el envase con los que se obtuvo. No se traslada a otra preparación.',
        'Por eso en esta clase no vas a encontrar un plazo para el colirio de interferón. Lo define quien lo prepara, con sus propios estudios, y lo escribe en la etiqueta. Esa etiqueta es la única fuente válida para responder a un médico.',
        'Lo que sí es común a las series publicadas es el frío. En los trabajos de China, Irán e India el colirio se conservó refrigerado durante todo el tratamiento [4,5,10]. Una revisión reciente lo registra como una diferencia práctica del interferón frente a la mitomicina C, que no necesita refrigeración [11].',
      ],
    },
    {
      titulo: 'Qué significa esto en la visita',
      parrafos: [
        'Tu interlocutor no es solo el oftalmólogo. También está el servicio farmacéutico que recibe, guarda y entrega el frasco.',
        'Con el especialista, el tema útil es la logística del tratamiento. Son meses de aplicación, con una cadena de frío que no se puede romper y una fecha límite de uso corta [12].',
        'Con el servicio farmacéutico, la conversación es otra. Qué dice la etiqueta, cómo se almacena, cómo se transporta y qué se le explica al paciente al entregarlo [2].',
        'Y hay un mensaje que vale para los dos. El mejor colirio pierde su valor si el paciente lo carga en el bolsillo o toca la punta con la pestaña [8,9].',
        'Vuelve al caso de Camilo. Su paciente no estaba desobedeciendo; nadie le había explicado por qué el frío importaba. La falla fue de la información, no de ella.',
        'Un visitador que explica esto bien hace algo poco común: protege el resultado del tratamiento desde fuera del consultorio. Eso se recuerda más que un folleto.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 2, titulo: 'Qué método de esterilización corresponde',
      alt: 'Flujo de tres preguntas sobre la elaboración de un colirio estéril: si el principio activo resiste el calor, si se parte de polvo o de un concentrado, y cómo se controla el producto final.',
      preguntas: [
        {
          pregunta: '¿El principio activo resiste el calor?',
          respuestas: [
            { cuando: 'Sí resiste', hacer: 'Se puede esterilizar en autoclave entre 121 y 132 grados [2].', tono: 'bien' },
            { cuando: 'No resiste, como una proteína', hacer: 'Se filtra por 0,22 micras en condiciones asépticas [2,6].', tono: 'alerta', sigue: true },
          ],
        },
        {
          pregunta: '¿Se parte de polvo o de una solución concentrada?',
          respuestas: [
            { cuando: 'De polvo estéril', hacer: 'Se disuelve en el vehículo apropiado [2].', tono: 'normal' },
            { cuando: 'De un concentrado', hacer: 'Se diluye, como en las series publicadas de interferón [4].', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Qué se verifica antes de entregar?',
          respuestas: [
            { cuando: 'La fórmula', hacer: 'pH cercano a 7,4 y tonicidad próxima a la salina [2].', tono: 'bien' },
            { cuando: 'La etiqueta', hacer: 'Concentración, almacenamiento, manejo y fecha límite de uso [2].', tono: 'bien' },
          ],
        },
      ],
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Dónde está el riesgo durante el uso',
      alt: 'Tres barras: el 24,06 % de los frascos hospitalarios sin conservante estaba contaminado, el 49,2 % de los contaminados lo estaba solo en la punta y la punta tocó el ojo en el 46 % de las aplicaciones con frasco convencional.',
      eje: 'Porcentaje',
      barras: [
        { etiqueta: 'Frascos contaminados en el hospital', valor: 24, rotulo: '24,06 %', tono: 'alerta' },
        { etiqueta: 'Contaminados solo en la punta', valor: 49, rotulo: '49,2 % de los contaminados', tono: 'alto' },
        { etiqueta: 'Toque de la punta con el ojo', valor: 46, rotulo: '46 % con frasco convencional', tono: 'alerta' },
      ],
      nota: 'Las dos primeras barras son del mismo estudio hospitalario; la tercera es de un ensayo distinto en personas sanas.',
      fuente: 'Chantra y otros, 2022 [7], y Brand y otros, 2021 [9].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Qué debe decir la etiqueta',
      alt: 'Tabla de cuatro filas con los datos que debe llevar la etiqueta de un colirio magistral y la razón de cada uno.',
      columnas: ['Dato', 'Por qué está ahí'],
      filas: [
        ['Concentración y volumen', 'Permite verificar la prescripción y calcular la duración del frasco'],
        ['Condiciones de almacenamiento', 'La nevera trabaja entre 2 y 8 grados; el congelador no sirve'],
        ['Instrucciones de manejo', 'Evitan el contacto de la punta con el ojo y la contaminación durante el uso'],
        ['Fecha límite de uso', 'Resume los datos de estabilidad y el riesgo microbiológico de esa preparación'],
      ],
      fuente: 'Mohamed-Ahmed y Kuguminkiriza, 2023 [2].',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta',
      titulo: 'No traslades plazos entre preparaciones',
      texto: 'Los datos de estabilidad valen para el medicamento, la concentración y el envase estudiados. Para el colirio de interferón, la fecha válida es la de su etiqueta.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Por qué un colirio de interferón no se esteriliza en autoclave?',
      opciones: [
        { texto: 'Porque el calor desnaturaliza la proteína y le quita actividad.', correcta: true, retro: 'Correcto. Por eso se recurre a la filtración esterilizante [2,6].' },
        { texto: 'Porque el autoclave no elimina los hongos de la solución.', correcta: false, retro: 'El autoclave sí es eficaz; el problema es la molécula.' },
        { texto: 'Porque las normas prohíben el autoclave en preparaciones oftálmicas.', correcta: false, retro: 'Se usa cuando el principio activo resiste el calor.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿Dónde se concentra la contaminación de los colirios en uso?',
      opciones: [
        { texto: 'En el líquido que queda dentro del frasco, sobre todo al final.', correcta: false, retro: 'El líquido residual se contamina menos que la punta.' },
        { texto: 'En la punta del gotero y en la tapa del frasco.', correcta: true, retro: 'Correcto. Es la zona que toca el ojo y el ambiente [7,8].' },
        { texto: 'En el material del envase, que libera microorganismos con el tiempo.', correcta: false, retro: 'El envase no genera microorganismos por sí mismo.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Un médico te pregunta cuántos días dura el frasco de interferón. ¿Qué respondes?',
      opciones: [
        { texto: 'Que doce semanas, según el estudio del colirio sin conservante.', correcta: false, retro: 'Ese dato es de atropina en un envase específico.' },
        { texto: 'Que diez días refrigerado, como cualquier preparación estéril.', correcta: false, retro: 'Ese plazo corresponde a una categoría de otro hospital.' },
        { texto: 'Que el plazo lo define quien prepara y figura en la etiqueta.', correcta: true, retro: 'Correcto. Se sustenta en los datos de estabilidad de esa preparación [2].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa la calidad de lo que entregas', texto: 'El examen de calidad farmacéutica cubre desviaciones, validación y gestión de riesgos. Son los marcos que sostienen una preparación estéril.', boton: 'Ir al examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
    { titulo: 'Prepara tu guion de entrega', texto: 'Escribe tres frases cortas para explicar a un paciente cómo guardar y aplicar el colirio. Después revisa cómo se acompaña a un paciente en el examen de atención farmacéutica.', boton: 'Ir al examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Camilo rehace la entrega',
    enunciado: 'Camilo acompaña a la química farmacéutica en la siguiente entrega. Quiere que la paciente salga sabiendo lo mismo que ellos saben del frasco.',
    pasos: [
      { titulo: 'Leer la etiqueta en voz alta', accion: 'Señala la concentración, el almacenamiento y la fecha límite de uso.', porque: 'Son los datos que la guía exige en el rótulo [2].' },
      { titulo: 'Explicar el frío', accion: 'Dice que el frasco vive en la nevera, entre 2 y 8 grados, y nunca en el congelador.', porque: 'Las series publicadas conservaron el colirio refrigerado todo el tratamiento [4,10].' },
      { titulo: 'Mostrar la aplicación', accion: 'Enseña a tirar del párpado inferior sin que la punta toque el ojo.', porque: 'En el 46 % de los casos la punta toca el ojo con el frasco convencional [9].' },
      { titulo: 'Advertir sobre la punta', accion: 'Pide no limpiar la punta con el dedo ni con la ropa.', porque: 'La punta y la tapa concentran la contaminación durante el uso [8].' },
      { titulo: 'Dejar una instrucción de consulta', accion: 'Indica avisar si el líquido cambia de aspecto o si pasa la fecha.', porque: 'El riesgo microbiológico forma parte del plazo establecido [2].' },
    ],
    conclusion: 'La entrega tardó cuatro minutos más. A cambio, la paciente entendió que el frasco es parte del tratamiento y no un envase cualquiera.',
  },
  practica: {
    titulo: 'Revisa tres afirmaciones',
    objetivo: [2, 3, 4],
    enunciado: 'Un compañero prepara un material con estas tres frases: «el colirio se esteriliza con calor», «si arde es que está haciendo efecto» y «dura doce semanas, como en el estudio publicado».',
    preguntas: [
      '¿Qué está mal en la primera frase?',
      '¿Qué dice la literatura sobre el ardor?',
      '¿Se puede usar el plazo de doce semanas?',
    ],
    pistas: [
      'Piensa en qué le hace el calor a una proteína.',
      'Revisa los rangos de pH y de tonicidad.',
      'Mira con qué medicamento y en qué envase se obtuvo ese dato.',
    ],
    solucion: [
      'Una proteína no resiste el autoclave: el método que corresponde es la filtración por 0,22 micras en condiciones asépticas [2,6].',
      'El ardor suele indicar un pH o una tonicidad fuera del rango tolerado, no efecto terapéutico [2].',
      'No. Ese plazo es de un colirio de atropina en un envase diseñado para evitar la contaminación [1].',
    ],
  },
  caso: {
    titulo: 'El frasco que viaja',
    objetivo: [4],
    contexto: 'Una auxiliar te cuenta que varios pacientes llevan el colirio en el bolso durante todo el día, porque trabajan fuera de casa. Te pregunta qué sugerir en la próxima entrega.',
    pregunta: '¿Cuál es la respuesta más útil y más honesta?',
    opciones: [
      { texto: 'Que el frío solo importa para el frasco cerrado, no durante el uso.', correcta: false, retro: 'Las series mantuvieron la refrigeración durante todo el tratamiento.' },
      { texto: 'Que revisen la etiqueta y organicen las aplicaciones con la cadena de frío.', correcta: true, retro: 'Correcto. El plazo y las condiciones los fija quien prepara [2,11].' },
      { texto: 'Que dupliquen las aplicaciones para compensar la pérdida de actividad.', correcta: false, retro: 'Cambiar la dosis no corrige un problema de conservación.' },
    ],
  },
  errores: [
    { error: 'Decir que el colirio se esteriliza por calor.', correccion: 'Una proteína exige filtración esterilizante en condiciones asépticas [2,6].' },
    { error: 'Dar una fecha límite de uso tomada de otra preparación.', correccion: 'El plazo depende del medicamento, la concentración y el envase estudiados [1,2].' },
    { error: 'Tratar la refrigeración como una recomendación opcional.', correccion: 'Las series publicadas conservaron el colirio refrigerado todo el tratamiento [4,11].' },
    { error: 'Pensar que el riesgo está en el líquido que queda.', correccion: 'La punta y la tapa concentran la contaminación durante el uso [7,8].' },
    { error: 'Entregar el frasco sin explicar la técnica de aplicación.', correccion: 'La punta toca el ojo en una proporción alta de las aplicaciones [9].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué caracteriza a una preparación magistral en Colombia?', respuesta: 'Atiende la prescripción de un paciente individual y es de dispensación inmediata.' },
    { objetivo: 2, pregunta: '¿Cuáles son los dos métodos básicos de elaboración?', respuesta: 'Disolver un polvo estéril en un vehículo o diluir una solución concentrada.' },
    { objetivo: 2, pregunta: '¿Qué tamaño de poro retiene los microorganismos?', respuesta: 'El filtro de 0,22 micras.' },
    { objetivo: 3, pregunta: '¿Cuál es el rango de pH que se tolera bien?', respuesta: 'Entre 6,5 y 7,8, con un valor ideal cercano a 7,4.' },
    { objetivo: 3, pregunta: '¿Qué ocurre si la solución es muy hipertónica?', respuesta: 'Provoca lagrimeo, y ese lagrimeo diluye el medicamento aplicado.' },
    { objetivo: 4, pregunta: '¿Qué proporción de frascos hospitalarios sin conservante resultó contaminada?', respuesta: 'El 24,06 % de 295 frascos cultivados.' },
    { objetivo: 4, pregunta: '¿Quién define la fecha límite de uso del colirio?', respuesta: 'Quien lo prepara, con sus datos de estabilidad, y la escribe en la etiqueta.' },
  ],
  resumen: [
    'El colirio de interferón es una preparación magistral de dispensación inmediata, no un producto de estantería [3].',
    'Al ser una proteína, se elabora por dilución y filtración esterilizante, nunca por calor [2,6].',
    'El pH, la tonicidad y el envase deciden la tolerancia y la estabilidad del colirio [2].',
    'La contaminación se concentra en la punta y la tapa, y por eso los plazos de uso son cortos [7,8].',
    'La fecha límite de uso y la cadena de frío las define quien prepara, y constan en la etiqueta [2,11].',
  ],
  referencias: [KLANG, MOHAMED, DEC2330, GENG, GHAFFARI, SHASTRI, CHANTRA, ISKANDAR, BRAND, MEEL, BANSAL, BAKAL],
  keywords: ['preparación magistral', 'colirio estéril', 'interferón alfa-2b', 'estabilidad', 'cadena de frío', 'contaminación de colirios'],
};
