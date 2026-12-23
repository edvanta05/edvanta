/**
 * Fuentes abiertas el 22 y 23-dic-2026.
 *
 * ISO 9000:2026 NO se leyó: es de pago y iso.org no abre desde aquí. Los nombres y la explicación
 * de los siete principios salen de los extractos que el buscador muestra de la ficha pública de la
 * norma y del folleto público PUB100080. Que no tienen orden de prioridad y que su peso varía entre
 * organizaciones lo dice la edición en francés del folleto (2015); no se encontró en el extracto de
 * la edición en inglés de 2026. La clase no cita numerales ni requisitos de ISO.
 *
 * Texto completo de las partes citadas: Resolución 1160 de 2016 (Anexo 1, numerales 1.2, 1.3, 5.1,
 * 5.5 y 5.9), Resolución 1403 de 2007 (art. 17), ICH Q10 (secciones 1.6, 2 y 3.2) y OMS TRS 986 (1.2).
 * Faye 2024 y Bruxvoort 2015: resumen y texto de las figuras.
 *
 * Cálculos rehechos: 24/31 = 77 %; 8, 11 y 15 de 20 = 40, 55 y 75 %. Práctica: 18/45 = 40 % y
 * 12/150 = 8 %. Datos inventados. El caso, las personas y la empresa son inventados.
 */
import * as F from './fuentes.mjs';

export default {
  titulo: 'Los siete principios de la gestión de la calidad (ISO 9000:2026)',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Los siete principios de la norma ISO 9000 suelen terminar en un cuadro bonito, colgado en la recepción. Hoy los vamos a bajar de la pared. Vas a usarlos como siete preguntas para resolver una queja que un laboratorio de Tunja cerró demasiado rápido: un frasco de gotas que cumplía todo, menos una cosa.' },
  objetivo: 'El objetivo de esta clase es que uses los siete principios como preguntas de trabajo, para descubrir qué le falta a una decisión que en el papel se ve correcta.',
  gancho: {
    titulo: 'No procede: cumple especificación',
    texto: 'Don Belisario tiene setenta y ocho años, artrosis en las manos y un frasco de vitamina D en gotas que no puede abrir. Llama al laboratorio, en Tunja, y le contesta Noralba, de servicio al cliente. Ella registra la queja y la pasa a calidad. En dos días vuelve cerrada: «No procede. La tapa cumple especificación». Noralba tiene que llamar a decírselo. Antes de marcar, busca la palabra tapa en el registro de quejas del trimestre. Aparecen treinta y una. Todas cerradas. Todas con la misma frase.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Profesional de bata blanca le muestra un pastillero a un hombre mayor de gafas, los dos sentados junto a una ventana.',
      pie: 'La especificación dice cómo es el producto. La persona que lo usa dice si le sirve.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/cuatro-versiones-de-un-mismo-blister.webp', ancho: 597, alto: 1022,
      alt: 'Cuatro diseños del mismo blíster, marcados de la A a la D. Todos dicen que un niño de menos de 5 kilos toma media tableta y uno de 5 a 10 kilos toma una. Cambian la orientación, el tamaño de la letra y los dibujos.',
      pie: 'Cuatro diseños del mismo blíster infantil contra la malaria. Todos dan la misma instrucción en inglés: media tableta para menos de 5 kilos, una para niños de 5 a 10. El equipo mostró A, B y C a familias y personal de salud de Benín y Costa de Marfil. Prefirieron C por la forma de ordenar la información. Con sus comentarios hicieron D, que probaron en Mozambique. El estudio midió qué se entendía y qué gustaba, no si se cometían menos errores [5].',
      credito: { fuente: 'Faye SLB, Lugand MM, Offianan AT, et al. Malar J. 2024;23:157, figura 2', url: 'https://doi.org/10.1186/s12936-024-04977-0', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/blister-ordenado-por-dias.webp', ancho: 752, alto: 917,
      alt: 'Tarjeta con 24 tabletas amarillas, agrupadas de a cuatro bajo los letreros de día 1, día 2 y día 3. En la parte superior, dibujos de sol y luna indican la hora de cada toma.',
      pie: 'Un tratamiento contra la malaria con las dosis ordenadas por día. Se ve como cualquier otro, pero tiene un chip que registra a qué hora se saca cada tableta. En Tanzania sirvió para comparar lo que la gente contaba con lo que de verdad ocurrió. Según las respuestas, el 37 % tomó cada dosis completa y a tiempo. Según el blíster, el 24 % [7].',
      credito: { fuente: 'Bruxvoort K, Festo C, Cairns M, et al. PLoS One. 2015;10(7):e0134275, figura 1', url: 'https://doi.org/10.1371/journal.pone.0134275', licencia: 'CC0 1.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: '¿La respuesta que le dieron a don Belisario es falsa?',
      respuesta: 'No, y por eso es tan difícil de discutir. La tapa cumple. El problema es que esa frase cierra la conversación justo donde debería empezar.',
    },
    {
      pregunta: '¿Has visto los siete principios en una pared? ¿Recuerdas alguna decisión que hayan cambiado?',
      respuesta: 'Si no recuerdas ninguna, es lo normal. Un principio que no cambia decisiones es decoración. La clase te propone convertir cada uno en una pregunta.',
    },
  ],
  objetivos: [
    'Reconocer los siete principios y explicar para qué sirven y para qué no.',
    'Convertir cada principio en una pregunta aplicable a un problema de tu trabajo.',
    'Identificar qué principio falta en una situación concreta.',
    'Relacionar los principios con lo que piden las normas y guías farmacéuticas.',
  ],
  conceptos: [
    { icono: 'BookOpen', termino: 'ISO 9000', definicion: 'La norma que explica los fundamentos y el vocabulario de la gestión de la calidad. La edición vigente es de 2026. No es la que se certifica: esa es la ISO 9001, que se apoya en ella [1].' },
    { icono: 'Target', termino: 'Principio de gestión de la calidad', definicion: 'Una idea básica que orienta cómo dirigir una organización. ISO reúne siete, y son la base de sus normas de calidad [2].' },
    { icono: 'Users', termino: 'Parte interesada', definicion: 'Toda persona u organización a la que le importa o le afecta lo que haces: pacientes, trabajadores, proveedores, autoridades, vecinos, socios.' },
    { icono: 'Workflow', termino: 'Proceso', definicion: 'Actividades conectadas que toman una entrada, la transforman y entregan un resultado. Una queja también recorre un proceso.' },
  ],
  mapa: {
    centro: 'Siete preguntas para una decisión',
    ramas: [
      { titulo: 'Para quién y hacia dónde', icono: 'Users', nodos: ['Enfoque al cliente', 'Liderazgo'] },
      { titulo: 'Con quién y cómo', icono: 'Workflow', nodos: ['Compromiso de las personas', 'Enfoque a procesos'] },
      { titulo: 'Cómo se avanza', icono: 'LineChart', nodos: ['Mejora', 'Decisiones basadas en la evidencia'] },
      { titulo: 'Con quién más', icono: 'Network', nodos: ['Gestión de las relaciones'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué son y qué no son',
      parrafos: [
        'ISO, la Organización Internacional de Normalización, publicó en mayo de 2026 la quinta edición de la norma ISO 9000. Es la que explica el lenguaje y las ideas de fondo de la gestión de la calidad [1]. Sobre esas ideas se apoya la ISO 9001, que es la que las empresas certifican.',
        'Los principios son siete: enfoque al cliente, liderazgo, compromiso de las personas, enfoque a procesos, mejora, toma de decisiones basada en la evidencia y gestión de las relaciones [2]. No tienes que aprenderlos de memoria. Vas a reconocerlos por lo que preguntan.',
        'Tampoco son una lista de tareas. No se cumplen uno por uno, y su orden no es de importancia. ISO misma ha explicado que el peso de cada uno cambia de una organización a otra, y también con el tiempo [3]. Para un laboratorio que estrena línea, los procesos pueden ser lo urgente. Para el de Tunja, esta semana, lo urgente es otro.',
        'Una aclaración de honestidad: el texto completo de la norma se compra. Aquí trabajamos con lo que ISO publica abiertamente y con las normas farmacéuticas, que sí puedes leer completas y gratis.',
      ],
    },
    {
      titulo: '¿A quién le sirve? ¿Quién lo sostiene?',
      parrafos: [
        'La primera pregunta es del enfoque al cliente. No se trata de tener siempre contento a todo el mundo. Se trata de entender qué valoran quienes reciben lo que haces, más allá de cumplir lo especificado, y de anticiparse [2]. La especificación de la tapa habla de diámetro y de fuerza de giro. No menciona las manos de don Belisario. El dato que faltaba no estaba en el laboratorio, estaba en la cocina de su casa.',
        'En Colombia la idea no es ajena. La Resolución 1403 dice que el sistema de calidad de un servicio farmacéutico se apoya en sus procesos y en las expectativas de sus usuarios [4]. Las dos cosas, juntas, en la misma frase.',
        'La segunda pregunta es del liderazgo. Un líder fija un propósito claro y crea las condiciones para que la gente lo pueda cumplir, y lo demuestra con lo que hace [2]. En Tunja, la gerencia medía a calidad por la rapidez para cerrar quejas. Dos días era un gran resultado. Nadie había pedido que se cerraran mal. Bastó con premiar la velocidad y no preguntar por lo demás.',
      ],
    },
    {
      titulo: '¿Quién sabe? ¿Por dónde pasa?',
      parrafos: [
        'La tercera pregunta es del compromiso de las personas. Una organización funciona mejor cuando la gente tiene la competencia, la confianza y el permiso para hacerse cargo: avisar un problema, proponer, compartir lo que sabe [2]. Noralba oía las llamadas desde hacía meses. Tenía la pista más valiosa de la empresa, y en su puesto solo se esperaba que tomara nota y transfiriera.',
        'La cuarta es del enfoque a procesos: el resultado es más estable cuando el trabajo se maneja como actividades conectadas, con entradas, salidas, responsables y controles [2]. Sigue la queja de don Belisario. Noralba la recibe. Control de calidad mide la tapa. Garantía de calidad la cierra. Cada paso está bien hecho. Pero el proceso termina en «cerrada», no en «resuelta», y ninguna salida llega a quien diseña los empaques.',
        'La norma colombiana de manufactura había previsto justo ese hueco. Pide investigar a fondo las quejas por defectos. Y pide además revisar los registros cada cierto tiempo, para descubrir problemas que se repiten [6]. Treinta y una respuestas correctas, una por una, taparon un problema que solo se veía al juntarlas.',
      ],
    },
    {
      titulo: '¿Qué va a cambiar? ¿Cómo lo sabes?',
      parrafos: [
        'La quinta pregunta es de la mejora. Mejorar puede ser corregir lo que falló, prevenir lo que va a fallar, avanzar de a poco o dar un salto [2]. Responderle bien a don Belisario es corregir. Cambiar la tapa para todos es mejorar. Hay que hacer las dos, y en ese orden.',
        'La sexta es de la evidencia. ISO habla de combinar datos con el criterio profesional, y de reconocer los sesgos y los límites de la información [2]. Noralba hizo la cuenta que nadie había hecho: de las treinta y una quejas, veinticuatro eran de personas mayores de sesenta y cinco años. Casi ocho de cada diez.',
        'Ese dato sirve, y tiene límites. No dice cuánta gente tuvo el problema y no llamó. Muchos habrán usado un cuchillo, o dejado el frasco destapado. Lo que las personas cuentan tampoco coincide siempre con lo que hacen. En un estudio de Tanzania, más gente dijo haber tomado bien su tratamiento que la que lo hizo, según un blíster con chip [7].',
        'Por eso Noralba propuso algo más que contar quejas. Invitaron a veinte personas mayores a la sede y les pidieron abrir tres frascos, sin ayuda. Con la tapa actual lo lograron ocho al primer intento. Con la mejor de las otras dos, quince. Son pocas personas, pero bastan para saber hacia dónde mirar.',
      ],
    },
    {
      titulo: '¿Con quién más hay que contar?',
      parrafos: [
        'La última pregunta es de las relaciones. Nadie hace calidad solo. Cuentan los proveedores, los aliados, las autoridades, los inversionistas y la comunidad, y con ellos conviene construir confianza y beneficio para las dos partes [2].',
        'El fabricante de las tapas llevaba años vendiéndole al laboratorio el mismo modelo. Cuando lo invitaron a ver los videos de la prueba, contó que tenía otro diseño, de aletas más anchas. Nunca lo ofreció porque nadie le preguntó. También hizo una advertencia que salvó el proyecto: una tapa más fácil para las manos de un abuelo no puede ser fácil para las de un nieto. Había que comprobar las dos cosas.',
        'Faltaba otra relación, la de la autoridad sanitaria. Cambiar el envase de un medicamento no es como cambiar el color de la papelería. Se evalúa su efecto en la calidad y se revisa si hay que informarlo o pedir autorización. La norma pide un sistema para aprobar ese tipo de cambios [6]. Los trámites los verás en la Unidad 2.',
      ],
    },
    {
      titulo: 'Los siete a la vez',
      parrafos: [
        'Vuelve sobre la historia y vas a ver que ningún principio la habría resuelto solo. Escuchar sin datos se queda en buena voluntad. Los datos sin alguien que decida se quedan en un informe. Y un gran proceso que no llega a quien diseña la tapa produce respuestas impecables e inútiles.',
        'En el mundo farmacéutico estas ideas ya tienen forma de exigencia o de recomendación, aunque con otros nombres. La guía ICH Q10 habla de la responsabilidad de la dirección, de la gestión del conocimiento, de los proveedores y de la mejora [8]. La OMS insiste en que la dirección participe y comprometa a su gente [9]. Si dominas los siete principios, al leer esas guías te va a parecer que ya las conocías.',
        'Noralba llamó por fin a don Belisario. No le leyó la frase. Le contó que había más personas con su problema, que estaban probando otra tapa y le explicó cómo pedir ayuda mientras tanto para abrir el frasco y dejarlo bien cerrado. Él le preguntó si podía ir a probarla. Fue el número veintiuno.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Siete principios, siete preguntas',
      alt: 'Cada principio se convierte en una pregunta y muestra una señal de que falta, como cerrar quejas sin mirar si se repiten.',
      columnas: ['Principio', 'Pregunta', 'Señal de que falta', 'En Tunja'],
      filas: [
        ['Enfoque al cliente', '¿Le sirve a quien lo usa?', '«Cumple especificación» como única respuesta', 'Manos con artrosis'],
        ['Liderazgo', '¿Qué está premiando la dirección?', 'La meta mide rapidez y no resultado', 'Quejas cerradas en dos días'],
        ['Compromiso de las personas', '¿Quién sabe algo y no lo ha dicho?', 'La gente transfiere y no opina', 'Noralba y sus llamadas'],
        ['Enfoque a procesos', '¿A dónde llega el resultado?', 'El trabajo termina en un formato', 'Nadie avisó a empaques'],
        ['Mejora', '¿Qué va a ser distinto?', 'Se corrige el caso y vuelve otro igual', '31 veces la misma queja'],
        ['Decisiones basadas en la evidencia', '¿Cómo lo sabes y qué no sabes?', 'Se decide por la última anécdota', '24 de 31, y una prueba con 20'],
        ['Gestión de las relaciones', '¿Quién de afuera debería estar aquí?', 'El proveedor se entera al final', 'La tapa que nadie pidió'],
      ],
      nota: 'Las preguntas y las señales son nuestras. Los nombres de los principios son los de ISO.',
      fuente: 'principios según ISO [2].',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Cuántas personas mayores abrieron el frasco al primer intento',
      alt: 'De 20 personas mayores, 8 abrieron la tapa actual, 11 la alternativa A y 15 la alternativa B.',
      eje: 'Personas que lo lograron, de 20 que participaron.',
      barras: [
        { etiqueta: 'Tapa actual', valor: 8, rotulo: '8 de 20 (40 %)', tono: 'alto' },
        { etiqueta: 'Alternativa A', valor: 11, rotulo: '11 de 20 (55 %)', tono: 'alerta' },
        { etiqueta: 'Alternativa B', valor: 15, rotulo: '15 de 20 (75 %)', tono: 'bien' },
      ],
      nota: 'Con 20 personas se ve una dirección, no una cifra exacta. Antes de cambiar la tapa hace falta una prueba más grande y comprobar que siga siendo segura con niños en casa.',
      fuente: 'datos inventados para el caso de esta clase.',
    },
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'Por dónde pasó la queja y a quién no le llegó',
      alt: 'La queja pasó por servicio al cliente, control de calidad y garantía de calidad, pero no llegó a desarrollo de empaques ni a la dirección.',
      origen: 'Queja: «no puedo abrirlo»',
      nodos: [
        { icono: 'Users', titulo: 'Servicio al cliente', efecto: 'Registra y transfiere', texto: 'Oye el problema completo. Pasa una línea.', tono: 'normal' },
        { icono: 'Ruler', titulo: 'Control de calidad', efecto: 'Mide la tapa', texto: 'Conforme con la especificación.', tono: 'bien' },
        { icono: 'FileCheck', titulo: 'Garantía de calidad', efecto: 'Cierra en dos días', texto: 'No junta esta queja con las otras treinta.', tono: 'alerta' },
        { icono: 'Package', titulo: 'Desarrollo de empaques', efecto: 'No se entera', texto: 'Es quien puede cambiar la tapa.', tono: 'alto' },
        { icono: 'Landmark', titulo: 'Dirección', efecto: 'Ve un buen indicador', texto: 'Quejas cerradas a tiempo: 100 %.', tono: 'alto' },
      ],
      resultado: 'Cada área respondió su parte. El proceso no entregó una solución.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'dato',
      titulo: 'Las quejas también se leen juntas',
      texto: 'La Resolución 1160 pide revisar los registros de quejas cada cierto tiempo, en busca de problemas específicos o recurrentes [6]. Una vez al mes, ordénalas por producto y por motivo. Toma una hora y encuentra lo que nadie ve de a una.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'La gerencia anuncia: «Este mes cumplimos el principio uno, el otro mes el dos, y en julio terminamos los siete». ¿Qué está mal en el plan?',
      opciones: [
        { texto: 'Que el orden es otro: siempre se empieza por el liderazgo.', correcta: false, retro: 'No hay un orden obligatorio. El peso de cada uno depende de la organización y del momento [3].' },
        { texto: 'Que los trata como tareas, y son criterios para decidir a diario.', correcta: true, retro: 'Un principio no se termina. Se nota en las decisiones de cada semana, y varios actúan a la vez.' },
        { texto: 'Que siete meses es muy poco y necesitaría al menos un año.', correcta: false, retro: 'Con más tiempo tendría el mismo problema. No son etapas de un proyecto.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'En una droguería, la persona que recibe los pedidos nota que un proveedor manda las neveras tibias. No lo dice, porque «eso es de calidad». ¿Qué principio falta con más claridad?',
      opciones: [
        { texto: 'El compromiso de las personas: sabe algo y no siente que le toque.', correcta: true, retro: 'Tiene la información y no el permiso, o no la confianza. Eso lo cambia quien dirige, no un afiche.' },
        { texto: 'La mejora: la droguería no compró neveras más modernas.', correcta: false, retro: 'Puede que haga falta. Pero nadie va a decidirlo mientras el dato se quede en la puerta.' },
        { texto: 'La evidencia: habría que hacer un estudio antes de decir algo.', correcta: false, retro: 'Medir la temperatura toma un minuto. Lo que detiene el aviso no es la falta de datos.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Con el resultado de las veinte personas, alguien pide cambiar ya todas las tapas. ¿Qué pregunta de evidencia harías?',
      opciones: [
        { texto: '¿Cuánto más barata es la tapa nueva que la actual?', correcta: false, retro: 'Es una buena pregunta de costos. No te dice si la decisión se apoya en datos suficientes.' },
        { texto: '¿Quién de la empresa propuso primero la idea del cambio?', correcta: false, retro: 'No cambia la decisión. Mirar de quién fue la idea suele distraer de si funciona.' },
        { texto: '¿Qué no sabemos todavía, por ejemplo si un niño la abre?', correcta: true, retro: 'La evidencia también se usa para ver sus límites. Veinte adultos mayores no dicen nada sobre los niños de la casa.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Escuchar también se entrena', texto: 'Una queja bien recibida cambia lo que averiguas después. Este curso trabaja cómo preguntar y responder con claridad.', boton: 'Ver comunicación asertiva', ruta: '/curso-de-comunicacion-asertiva' },
    { titulo: 'Usa los principios en preguntas reales', texto: 'Resuelve el examen de calidad y, en cada error, pregúntate cuál de los siete principios te habría ayudado.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Reabrir una queja sin buscar pelea',
    enunciado: 'Noralba quiere que se reabra el tema. Tiene treinta y una quejas cerradas, una reunión de quince minutos con la gerencia y el jefe de calidad molesto, porque siente que lo están corrigiendo. ¿Cómo arma su propuesta con los principios?',
    pasos: [
      { titulo: 'Empieza por la persona', accion: 'Lee en voz alta dos quejas, tal como las contaron.', porque: 'Enfoque al cliente. Antes de discutir la tapa, todos tienen que imaginar la misma escena.' },
      { titulo: 'Muestra la cuenta', accion: 'Presenta 24 de 31 mayores de 65 años: 24 ÷ 31 = 77 %.', porque: 'Evidencia. Una historia conmueve y un patrón obliga. Necesita los dos.' },
      { titulo: 'Reconoce lo que está bien', accion: 'Dice que cada cierre fue correcto y que el vacío está en que nadie revisa las quejas juntas.', porque: 'Enfoque a procesos. El jefe de calidad deja de defenderse y mira el recorrido. Además, la norma pide esa revisión periódica [6].' },
      { titulo: 'Pide algo pequeño y con fecha', accion: 'Una prueba con veinte personas y el proveedor de tapas invitado, en tres semanas.', porque: 'Mejora y relaciones. Es más fácil decirle que sí a una prueba que a un cambio de envase.' },
      { titulo: 'Deja una pregunta para quien dirige', accion: 'Pregunta si la meta puede medir cuántas quejas se repiten, además de cuántos días tardan en cerrarse.', porque: 'Liderazgo. Mientras se premie la velocidad, la próxima queja también se va a cerrar en dos días.' },
    ],
    conclusion: 'Noralba no mencionó ISO ni una sola vez. Usó seis de los siete principios en quince minutos. El que falta en la lista, el compromiso de las personas, era ella.',
  },
  practica: {
    titulo: 'La fila que se quedó sin gente', objetivo: [2, 3],
    enunciado: 'Una farmacia hospitalaria de Tunja estrenó turnos por celular. La espera bajó de cuarenta minutos a quince y la dirección lo celebró. Tres meses después alguien compara listas: de 45 personas mayores de 70 años que venían cada mes, 18 dejaron de reclamar sus medicamentos. Entre los 150 usuarios más jóvenes dejaron de venir 12. El vigilante cuenta que varios llegan, no saben pedir el turno y se devuelven.',
    preguntas: [
      '¿Qué dicen los números cuando los conviertes en porcentajes?',
      'Nombra dos principios que se aplicaron bien y dos que faltaron.',
      '¿Qué harías esta semana y qué dejarías para el mes entrante?',
    ],
    pistas: [
      'Divide cada grupo entre su propio total. No sumes los dos grupos.',
      'La espera bajó de verdad. Pregúntate a quién le mejoró y a quién nadie le preguntó.',
      'El vigilante tenía el dato. ¿A quién podía contárselo?',
    ],
    solucion: [
      '**Los números.** 18 de 45 es el 40 %. 12 de 150 es el 8 %. El promedio de espera mejoró, en parte, porque se fue quien más tiempo necesitaba.',
      '**Lo que se hizo bien.** Hubo mejora, y se midió. **Lo que faltó.** Enfoque al cliente, porque no se pensó en quien no usa celular. Y compromiso de las personas, porque el vigilante sabía y nadie le preguntó. También es válido decir que faltó mirar los límites de la evidencia: un promedio escondió a un grupo.',
      '**Esta semana.** Una persona en la puerta que saque el turno a quien lo necesite, y llamar a los 18 para saber cómo están con sus medicamentos. **El mes entrante.** Rediseñar el sistema con algunos de ellos en la mesa.',
      'Si respondiste «quitar los turnos», piensa en los demás. La idea era buena. Le faltaba una puerta más.',
    ],
  },
  caso: {
    titulo: 'La tapa está lista, el proveedor no', objetivo: [2, 4],
    contexto: 'La tapa de aletas anchas pasó la prueba grande y también la de seguridad infantil. El único proveedor que la fabrica pide dos meses para entregar. Otro, que nadie ha evaluado, promete una igual en diez días. La gerencia dice: «Enfoque al cliente significa entregarla ya. Compren la de diez días».',
    pregunta: '¿Qué propones?',
    opciones: [
      { texto: 'Comprar la de diez días, porque el enfoque al cliente está por encima de los demás principios.', correcta: false, retro: 'Ningún principio anula a los otros. Al cliente tampoco le sirve una tapa que nadie ha comprobado, y las pruebas se hicieron con la otra.' },
      { texto: 'Esperar los dos meses en silencio, porque el proceso de compras no permite ninguna excepción.', correcta: false, retro: 'Proteger el proceso está bien. Dejar a la gente dos meses sin saber nada no lo está.' },
      { texto: 'Esperar la tapa probada, tramitar el cambio mientras llega y ofrecer ayuda a quienes ya se quejaron.', correcta: true, retro: 'Cuida a la persona sin saltarse la evidencia ni la relación con el proveedor. Y usa el tiempo para aprobar el cambio, que la norma exige [6].' },
      { texto: 'Cancelar el cambio y mandar un instructivo ilustrado sobre cómo abrir la tapa que ya existe.', correcta: false, retro: 'El instructivo puede ayudar hoy. Pero un dibujo no le devuelve la fuerza a una mano con artrosis.' },
    ],
  },
  errores: [
    { error: 'Usar «cumple especificación» para terminar una conversación.', correccion: 'Úsalo para empezar la siguiente: si cumple y no sirve, ¿qué le falta a la especificación?' },
    { error: 'Entender enfoque al cliente como darle la razón siempre.', correccion: 'Es entender qué necesita y anticiparse. A veces la respuesta es no, bien explicada y con otra salida.' },
    { error: 'Creer que la ISO 9000 es la que se certifica.', correccion: 'ISO 9000 explica fundamentos y vocabulario. La que se certifica es la ISO 9001 [1].' },
    { error: 'Tomar un promedio como evidencia suficiente.', correccion: 'Pregunta a quién dejó por fuera. Un buen promedio puede esconder a un grupo que se quedó sin servicio.' },
    { error: 'Llamar al proveedor solo cuando falla.', correccion: 'Muéstrale el problema completo. Suele saber cosas que nadie le ha preguntado.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Se puede decir que un principio es más importante que otro?', respuesta: 'No de manera general. Su peso cambia según la organización y el momento. Lo normal es que varios actúen a la vez.' },
    { objetivo: 2, pregunta: 'Convierte «liderazgo» en una pregunta que le puedas hacer a tu servicio mañana.', respuesta: 'Por ejemplo: ¿qué estamos premiando? Si la meta mide rapidez, la gente va a ser rápida, aunque el problema siga ahí.' },
    { objetivo: 3, pregunta: 'Un indicador perfecto y usuarios molestos al mismo tiempo. ¿Dónde mirarías primero?', respuesta: 'En qué mide el indicador. Puede estar contando si se hizo la tarea y no si se resolvió la necesidad.' },
    { objetivo: 3, pregunta: 'Se toma una decisión importante por una sola queja muy ruidosa. ¿Qué principio falta?', respuesta: 'La toma de decisiones basada en la evidencia. Una queja es una pista: hay que ver si se repite y a quién más afecta.' },
    { objetivo: 4, pregunta: '¿Dónde aparece la idea de juntar las quejas en la norma colombiana de manufactura?', respuesta: 'En la Resolución 1160, que pide revisar los registros de quejas periódicamente para encontrar problemas específicos o recurrentes.' },
  ],
  resumen: [
    'Los siete principios son criterios para decidir, no tareas ni etapas. Funcionan juntos y su peso cambia con la situación.',
    'Cumplir la especificación es el comienzo. El enfoque al cliente pregunta si le sirve a quien lo usa.',
    'Lo que la dirección premia es lo que la gente hace. Lo que la gente sabe se pierde si nadie le pregunta.',
    'La evidencia sirve completa: con lo que muestra y con lo que todavía no sabes.',
    'Las normas y guías farmacéuticas ya contienen estas ideas, con otros nombres.',
  ],
  referencias: [
    F.iso9000,
    F.isoPrincipios,
    F.isoPrincipiosFr,
    F.res1403('Artículo 17'),
    F.faye,
    F.res1160('Anexo 1, numerales 1.2, 5.1, 5.5 y 5.9'),
    F.bruxvoort,
    F.q10('Secciones 1.6, 2 y 3.2'),
    F.trs986('Numeral 1.2'),
  ],
  keywords: [
    'siete principios de la gestión de la calidad', 'ISO 9000:2026', 'enfoque al cliente farmacia', 'principios de calidad ISO 9001',
    'liderazgo y calidad', 'toma de decisiones basada en la evidencia', 'gestión de quejas laboratorio farmacéutico', 'enfoque a procesos',
  ],
};
