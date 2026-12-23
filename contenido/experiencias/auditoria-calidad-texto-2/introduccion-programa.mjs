/**
 * Clase 7. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: Hanskamp-Sebregts 2019 (parte 2), Geyer 2018 y las partes citadas de la
 * Resolución 1160, la Resolución 3619 e ICH Q10.
 *
 * ISO 19011:2026: solo su vista pública. De allí salen, en paráfrasis, la diferencia entre
 * programa y plan, y el alcance de la guía. Su contenido de pago no se leyó.
 *
 * Hanskamp 2019 es de hospitales neerlandeses, no de plantas: la clase lo dice. La comparación
 * de Geyer entre primera inspección y siguientes es una asociación, no una causa.
 *
 * La planta de Sogamoso, sus tres informes y las fechas son inventados. El calendario del año
 * y la hoja de registro son ejemplos nuestros.
 */
import { ISO19011, R1160, Q10, HANSKAMP2, GEYER, R3619 } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: del auditor individual al programa de auditoría',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. Aquí empieza la segunda unidad. En la primera aprendiste a mirar un área con método. Ahora vas a subir un piso. Desde allí se ven todas las auditorías del año, unas al lado de otras, y aparecen cosas que ninguna muestra sola.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar qué agrega un programa a una serie de auditorías sueltas, qué pide la norma colombiana sobre él y dónde se suele romper.',
  gancho: {
    titulo: 'Tres carpetas sobre una mesa',
    texto: 'En una planta de cremas de Sogamoso, Yadira acaba de asumir la coordinación de calidad. Encuentra tres informes de autoinspección del mismo año. El de marzo revisó fabricación. El de junio, envasado. El de septiembre, la bodega. Los hicieron personas distintas y los tres están bien escritos. Yadira los lee de corrido una tarde de lluvia, y en la página cuatro del tercero se detiene. Marzo: un medidor de temperatura y humedad con la calibración vencida. Junio: lo mismo, en otro equipo. Septiembre: otra vez. Las tres correcciones dicen «cerrada». ¿Cómo pudo una planta encontrar el mismo problema tres veces sin darse cuenta?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/equipo-carrera-farmaceutica.webp', ancho: 1920, alto: 768,
      alt: 'Tres profesionales de pie, uno al lado del otro. Dos sostienen una tableta.',
      pie: 'Cada persona vio bien su parte. Faltaba alguien encargado de juntar las tres.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/deficiencias-inspecciones-anvisa.webp', ancho: 750, alto: 443,
      alt: 'Barras horizontales con las diez áreas donde más inspecciones encontraron deficiencias. Primero, documentación, con 28,63 por ciento. Luego instalaciones, control de calidad, calificación y validación, producción y materiales.',
      pie: 'Qué se ve cuando alguien junta 255 inspecciones. La autoridad sanitaria de Brasil sumó las de dos años. La barra más larga es documentación, seguida de instalaciones y control de calidad [5]. Un informe solo no puede dibujar esto.',
      credito: { fuente: 'Geyer ARC, Sousa VD, Silveira D. PLoS One. 2018;13(8):e0202084, figura 5', url: 'https://doi.org/10.1371/journal.pone.0202084', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/primera-inspeccion-y-siguientes.webp', ancho: 750, alto: 453,
      alt: 'Barras que comparan 154 plantas ya inspeccionadas, en rojo, con 101 inspeccionadas por primera vez, en azul. Resultado insatisfactorio: 7,79 contra 19,80 por ciento.',
      pie: 'En rojo, las plantas que ya habían recibido una visita; en azul, las que la recibían por primera vez. Las dos barras de arriba son los resultados insatisfactorios: ocho de cada cien plantas en el primer grupo y veinte de cada cien en el segundo [5]. No prueba que la visita las haya mejorado. Muestra que volver permite comparar.',
      credito: { fuente: 'Geyer ARC, Sousa VD, Silveira D. PLoS One. 2018;13(8):e0202084, figura 2', url: 'https://doi.org/10.1371/journal.pone.0202084', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Los tres informes de Sogamoso estaban bien hechos. ¿Quién falló entonces?',
      respuesta: 'Ninguna de las tres personas. Cada una revisó lo que le tocaba. Faltó un lugar donde sus resultados se encontraran, y alguien que los leyera juntos.',
    },
    {
      pregunta: 'Piensa en tu trabajo. Si dos áreas tuvieran el mismo problema, ¿quién se enteraría?',
      respuesta: 'Si te cuesta decir un nombre, ya sabes por qué existe esta unidad. Guarda la respuesta y vuelve a ella al terminar la clase.',
    },
  ],
  objetivos: [
    'Diferenciar una auditoría suelta, un plan de auditoría y un programa de auditoría.',
    'Explicar qué exige la Resolución 1160 sobre el programa de autoinspección y qué deja a criterio de la empresa.',
    'Reconocer en qué momento del ciclo se pierde el resultado de una auditoría.',
    'Describir el papel de la dirección en el programa y qué necesita recibir para cumplirlo.',
  ],
  conceptos: [
    { icono: 'CalendarClock', termino: 'Programa de auditoría', definicion: 'Lo que se organiza para hacer una o varias auditorías en un periodo y con un propósito común [1].' },
    { icono: 'FileText', termino: 'Plan de auditoría', definicion: 'La descripción de lo que se hará en una sola auditoría: actividades, personas y arreglos [1].' },
    { icono: 'Search', termino: 'Autoinspección', definicion: 'La revisión que el fabricante hace de sí mismo para saber si cumple las buenas prácticas y corregir lo que falle [2].' },
    { icono: 'RefreshCw', termino: 'Seguimiento', definicion: 'Comprobar que lo acordado se hizo y que el problema no volvió. La norma pide que sea efectivo [2].' },
    { icono: 'Users', termino: 'Revisión por la dirección', definicion: 'La reunión en que quienes dirigen miran si el sistema de calidad funciona y deciden cambios y recursos [3].' },
  ],
  mapa: {
    centro: 'Programa de auditoría',
    ramas: [
      { titulo: 'Qué es', icono: 'CalendarClock', nodos: ['Varias auditorías', 'Un periodo', 'Un propósito común'] },
      { titulo: 'Qué pide la norma', icono: 'Landmark', nodos: ['Programa que exista por escrito', 'Una vez al año como mínimo', 'Visitas especiales ante un retiro'] },
      { titulo: 'Dónde se rompe', icono: 'AlertTriangle', nodos: ['Informe que llega tarde', 'Acciones sin dueño', 'Resultados que nadie junta'] },
      { titulo: 'Qué verás en la unidad', icono: 'BookOpen', nodos: ['Objetivos y recursos', 'Prioridad por riesgo', 'Quién audita', 'Cómo se comporta'] },
    ],
  },
  secciones: [
    {
      titulo: 'Tres buenas auditorías pueden sumar cero',
      parrafos: [
        'Yadira puso los tres informes en fila y buscó a quienes los habían escrito. Todos recordaban el hallazgo. «Sí, lo corrigieron rapidísimo», le dijo uno. Era cierto. En cada área mandaron a calibrar el equipo y archivaron el certificado.',
        'Entonces hizo una pregunta distinta. ¿Quién avisa cuando una calibración está por vencer? Resultó que lo hacía don Jairo, desde un cuaderno. Don Jairo se jubiló en enero. Desde ese día nadie avisó nada. La causa no estaba en fabricación, ni en envasado, ni en la bodega. Estaba en un cuaderno guardado en un cajón.',
        'Eso es lo que hace un **programa de auditoría**. Reúne varias auditorías de un periodo y les da un propósito común [1]. No reemplaza a quien visita el área. Le da memoria.',
        'Conviene separarlo del **plan**, porque las dos palabras se confunden mucho. El plan habla de una visita: quién va, qué día, qué áreas y a qué hora [1]. El programa habla del año entero. Decide cuáles visitas habrá, cuáles no, y qué se hará con lo que aparezca en todas. Dicho de otra manera: el plan te sirve el lunes; el programa te dice por qué ese lunes estás en la bodega y no en el laboratorio.',
      ],
    },
    {
      titulo: 'Lo que en Colombia no es opcional',
      parrafos: [
        'Para un fabricante de medicamentos, el programa es una exigencia. La Resolución 1160 pide que la autoinspección tenga un programa pensado para detectar fallas y recomendar cómo corregirlas. Pide también un procedimiento escrito y una frecuencia definida allí. La empresa la escoge, con un piso: **al menos una vez al año** [2].',
        'La misma norma da la lista de temas que no pueden faltar. Son quince. Van desde el personal y las instalaciones hasta las quejas, los retiros y la calibración. El último de la lista merece que te detengas: los resultados de las autoinspecciones anteriores, con lo que se corrigió [2]. Es decir, cada autoinspección debe leer a la que vino antes.',
        'La guía que usan los inspectores va por el mismo camino. Pregunta si el programa existe, y marca esa pregunta como **crítica**. Después pregunta si, al armarlo, se tuvieron en cuenta los resultados anteriores, las quejas, los retiros y las desviaciones [2]. Una planta con tres informes impecables y sin esa mirada de conjunto se queda sin respuesta.',
        'También hay visitas que no esperan al calendario. La norma contempla autoinspecciones en ocasiones especiales, como un retiro del mercado o varios rechazos seguidos. La guía de inspección pregunta si de verdad las haces [2]. Un programa vivo se deja interrumpir.',
        'Mira también lo que la norma calla. No dice cuántas visitas hacer, ni en qué meses, ni con qué formato. Esas decisiones son de la empresa, y alguien te puede pedir que las expliques. «Siempre lo hemos hecho así» es una explicación muy floja. «Vamos dos veces a envasado porque allí empezaron las tres últimas quejas» es una buena.',
        '¿Y si no trabajas en una planta? Los laboratorios de control de calidad tienen su propia regla, y pide revisar todas las actividades de manera periódica y ordenada [4]. Los demás servicios tienen las suyas, que ya viste en la unidad anterior. La idea de juntar resultados sirve en cualquiera.',
      ],
    },
    {
      titulo: 'Un círculo, no una fila',
      parrafos: [
        'Mucha gente imagina el programa como una lista de fechas. Las fechas son apenas una parte. Funciona mejor como un círculo de cuatro momentos.',
        'Primero se **decide**: qué se quiere saber este año y dónde hay más que perder. Luego se **hace**: salen las personas, miran, preguntan y escriben. Después se **junta**: alguien pone los resultados uno al lado del otro y busca lo que se repite. Al final se **ajusta**: cambian las acciones, las prioridades y el propio programa del año siguiente.',
        'En Sogamoso existían los dos primeros momentos. Había fechas y había visitas. El tercero no era tarea de nadie. Por eso el cuarto nunca llegó.',
        'La guía internacional ICH Q10 pone las auditorías en esa misma vuelta. Las propone como una de las fuentes con que la empresa se evalúa a sí misma, junto con las tendencias y los análisis de riesgo [3]. Un hallazgo aislado corrige un equipo. Una tendencia corrige una manera de trabajar.',
        'Aquí va una costumbre barata, y es propuesta nuestra. Abre una hoja con una fila por cada hallazgo. Anota la fecha, el área, el tema y la causa. Léela completa cada tres meses, en voz alta y con otra persona. Con diez filas ya empiezan a verse cosas.',
      ],
    },
    {
      titulo: 'Donde se cae casi siempre: después de la visita',
      parrafos: [
        'Un hospital universitario de los Países Bajos se atrevió a medir su propio programa. Entre ocho servicios habían acordado 81 acciones de mejora. Quince meses después de la visita estaban completas 17 [6]. Una de cada cinco.',
        'Los investigadores preguntaron qué había pasado. Faltaba tiempo y faltaba gente. Hubo algo más. El informe tardaba unos tres meses en llegar, y el plan de acción se llevaba otros tres. De los quince meses para mejorar, quedaban nueve [6]. La auditoría se había comido su propio plazo.',
        'Es un hospital y no una planta, y era un solo programa. Tómalo como advertencia, no como estadística de tu empresa. Aun así, el patrón se reconoce. La visita recibe toda la energía. Lo que viene después recibe lo que sobre.',
        'La Resolución 1160 pide un seguimiento **efectivo**, y que las directivas evalúen el reporte y las correcciones [2]. Fíjate en la palabra. Un certificado archivado demuestra que alguien hizo algo. Que sea efectivo significa que el problema dejó de aparecer.',
        'Volver tiene además otro valor. Te deja comparar. En Brasil, las plantas que ya habían sido visitadas salieron mal evaluadas con mucha menos frecuencia que las de primera vez [5]. Puede ser que mejoraran, o que las más débiles ya no estuvieran. Con una sola visita, esa conversación ni siquiera se puede tener.',
      ],
    },
    {
      titulo: 'Quién lo sostiene',
      parrafos: [
        'Un programa necesita dos responsables, y no se reemplazan. Alguien lo **maneja**: arma el calendario, busca a las personas, junta los resultados y persigue los pendientes. En la norma colombiana, supervisar las autoinspecciones está entre las funciones de la persona autorizada, que es quien libera los lotes [2]. Ese trabajo puede apoyarse en otros, con las funciones por escrito.',
        'Y alguien lo **respalda**. Las directivas escogen al equipo que hace la autoinspección y evalúan sus resultados [2]. La guía ICH Q10 agrega que los resultados de auditorías deben llegar a la revisión por la dirección, y que de allí pueden salir personas, capacitación o dinero [3]. Quien coordina calidad no puede contratar un sistema de avisos. La gerencia sí.',
        'Para que decidan, hay que llevarles algo que se pueda decidir. Cuarenta páginas no sirven. Yadira llevó una sola. Decía: «El mismo problema apareció en tres áreas. La causa es que nadie recibió el cuaderno de calibraciones. Propongo un responsable y un aviso automático. Necesito dos semanas y una firma».',
        'Se la aprobaron en diez minutos. Al revisar el cuaderno apareció un cuarto equipo vencido, en un área que ninguna visita había tocado. El programa del año siguiente empezó por ahí.',
        'Las próximas clases van armando esa pieza. Verás cómo escribir los objetivos y calcular los recursos, cómo decidir a dónde ir primero, a quién enviar y cómo se comporta esa persona cuando la conversación se pone difícil. La guía ISO 19011 reúne esos mismos asuntos: los principios, el programa, la auditoría y la competencia de quien audita [1]. Si tu empresa la usa, consulta el documento completo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Tres cosas que se confunden',
      alt: 'Compara una auditoría, su plan y el programa según el tiempo que abarcan, la pregunta que responden y un ejemplo de la planta de Sogamoso.',
      columnas: ['Palabra', 'Cuánto abarca', 'Qué pregunta responde', 'En Sogamoso'],
      filas: [
        ['Auditoría', 'Una visita con su informe', '¿Esta área cumple?', 'La revisión de la bodega en septiembre'],
        ['Plan', 'La preparación de esa visita', '¿Quién va, cuándo y a mirar qué?', 'La hoja con horarios y puntos de la bodega'],
        ['Programa', 'Todas las visitas del periodo', '¿Qué nos dicen juntas y qué cambiamos?', 'Lo que faltaba: nadie comparó marzo, junio y septiembre'],
      ],
      nota: 'La última columna es del caso inventado de esta clase.',
      fuente: 'términos de la vista pública de ISO 19011:2026, en palabras nuestras [1].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'Cómo se vería el año de Yadira con programa',
      alt: 'Año de ejemplo. Enero, se decide. Marzo, junio y septiembre, se visita y se comparan resultados. Noviembre, la dirección revisa. Diciembre, se ajusta el programa siguiente.',
      hitos: [
        { cuando: 'Enero', titulo: 'Decidir', texto: 'Se leen los resultados del año anterior, las quejas y las desviaciones. Se escogen las visitas.', tono: 'normal' },
        { cuando: 'Marzo', titulo: 'Primera visita', texto: 'Fabricación. Aparece un medidor con la calibración vencida. Se anota en la hoja común.', tono: 'alerta' },
        { cuando: 'Junio', titulo: 'Segunda visita y primera comparación', texto: 'Envasado. Mismo hallazgo. Al leer la hoja, se busca la causa en toda la planta.', tono: 'alto' },
        { cuando: 'Septiembre', titulo: 'Comprobar', texto: 'La visita a la bodega incluye revisar si el nuevo aviso de calibraciones funciona.', tono: 'bien' },
        { cuando: 'Noviembre', titulo: 'La dirección revisa', texto: 'Una hoja con lo que se repite, lo que sigue abierto y lo que se necesita.', tono: 'normal' },
        { cuando: 'Diciembre', titulo: 'Ajustar', texto: 'Cambia el programa del año que viene.', tono: 'bien' },
      ],
      nota: 'Fechas y número de visitas son un ejemplo nuestro. Tu empresa define la frecuencia, con el mínimo de una autoinspección al año.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Lo que se acordó y lo que se terminó',
      alt: 'De 81 acciones de mejora acordadas en ocho servicios de un hospital, 17 estaban completas quince meses después de la auditoría.',
      eje: 'Acciones de mejora',
      barras: [
        { etiqueta: 'Acordadas', valor: 81, rotulo: '81', tono: 'normal' },
        { etiqueta: 'Completas a los 15 meses', valor: 17, rotulo: '17', tono: 'alerta' },
      ],
      nota: 'Un solo hospital, ocho servicios. No es una planta farmacéutica.',
      fuente: 'Hanskamp-Sebregts y colaboradores, 2019 [6].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'La prueba de una pregunta',
      texto: 'Para saber si tienes programa o solo fechas, pregunta: «¿Qué cambió este año por algo que encontramos el año pasado?». Si nadie recuerda un ejemplo, hay calendario y falta programa.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una colega te entrega una hoja: «Martes 8 a. m., reunión inicial. 9 a. m., bodega, con Diego. 2 p. m., registros de recepción». ¿Qué te entregó?',
      opciones: [
        { texto: 'Un programa, porque tiene fechas y responsables.', correcta: false, retro: 'Las fechas despistan. Esta hoja habla de una sola visita. No dice qué otras habrá ni qué se hará con los resultados.' },
        { texto: 'Un plan, porque organiza lo que pasará en una visita.', correcta: true, retro: 'Así es. Sirve para ese martes. El programa explicaría por qué la bodega se visita ahora y qué sigue después.' },
        { texto: 'Un informe, porque describe lo que se revisó.', correcta: false, retro: 'Todavía no se ha revisado nada. El informe llega después y cuenta lo que se encontró.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'En agosto, una planta retira un lote del mercado. Su autoinspección anual ya se hizo en mayo. ¿Qué corresponde?',
      opciones: [
        { texto: 'Hacer una autoinspección adicional sobre lo que tocó el retiro.', correcta: true, retro: 'La norma contempla autoinspecciones en ocasiones especiales, y un retiro es el primer ejemplo que da. La guía de inspección pregunta si se hacen. La visita de mayo no pudo ver lo de agosto.' },
        { texto: 'Esperar a mayo, porque ya se cumplió con la autoinspección anual.', correcta: false, retro: 'Una vez al año es el mínimo, no el máximo. Un retiro pide mirar ahora.' },
        { texto: 'Repetir la de mayo completa, con la misma lista.', correcta: false, retro: 'Mirar otra vez todo gasta tiempo donde no se necesita. Conviene apuntar a lo que pudo causar el retiro.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un informe se entrega cuatro meses después de la visita. El área acepta todos los hallazgos. ¿Cuál es el mayor problema?',
      opciones: [
        { texto: 'Que el área ya no podrá discutir los hallazgos con pruebas.', correcta: false, retro: 'Puede ser incómodo, pero aquí los aceptó. Lo grave está en otro lado.' },
        { texto: 'Que el informe perderá validez por haberse demorado.', correcta: false, retro: 'Lo que se encontró sigue siendo cierto. Lo que se perdió fue otra cosa.' },
        { texto: 'Que durante cuatro meses el riesgo siguió sin corregirse.', correcta: true, retro: 'Eso mismo pasó en el hospital del estudio: entre informe y plan se fueron seis de los quince meses. Lo urgente se avisa el mismo día.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: '¿Quieres repasar cómo es una auditoría por dentro?', texto: 'Este artículo recorre una auditoría de principio a fin. Te ayuda a ubicar qué le toca a la visita y qué le toca al programa.', boton: 'Leer el artículo', ruta: '/articulos/que-es-una-auditoria-y-como-se-realiza' },
    { titulo: 'Mide lo que llevas', texto: 'Antes de seguir con la unidad, resuelve el examen de calidad farmacéutica. Anota las preguntas sobre seguimiento: son las que más vas a reforzar aquí.', boton: 'Ir al examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'De una pila de papeles a una hoja',
    enunciado: 'Un depósito de medicamentos hizo cinco revisiones internas en un año, cada una por motivos distintos. Hay once hallazgos repartidos en correos y carpetas. La gerente pregunta: «¿Cómo vamos?». Nadie sabe contestar. Yadira ayuda a ordenarlo en una mañana.',
    pasos: [
      { titulo: 'Juntar sin juzgar', accion: 'Pasa los once hallazgos a una sola lista, con fecha, área y tema. Todavía no descarta ninguno.', porque: 'Lo que está en carpetas distintas no se puede comparar.' },
      { titulo: 'Buscar parientes', accion: 'Ordena la lista por tema y no por fecha. Cuatro hallazgos hablan de lo mismo: devoluciones sin ubicar.', porque: 'Por fecha, cada uno parecía un descuido suelto. Por tema, forman un grupo.' },
      { titulo: 'Preguntar por la causa común', accion: 'Va a la zona de devoluciones con el jefe de bodega. El estante previsto es para veinte cajas y llegan cincuenta.', porque: 'Cuando algo se repite con personas distintas, la explicación suele estar en el sistema.' },
      { titulo: 'Separar lo cerrado de lo resuelto', accion: 'Marca como «cerrado» lo que tiene acción hecha, y como «resuelto» lo que además no volvió a aparecer.', porque: 'La norma pide seguimiento efectivo, y un archivo completo no lo demuestra [2].' },
      { titulo: 'Contestar en tres frases', accion: 'Le dice a la gerente qué se repite, por qué y qué necesita para arreglarlo.', porque: 'La dirección decide mejor con una tendencia y una propuesta que con once detalles.' },
    ],
    conclusion: 'La gerente entendió en dos minutos y aprobó ampliar la zona. De once hallazgos, cuatro tenían la misma raíz. Los otros siete quedaron con dueño y fecha.',
  },
  practica: {
    titulo: 'Arma la mirada de conjunto', objetivo: [1, 3],
    enunciado: 'Una planta de jarabes tiene cuatro hallazgos del año. Febrero, pesaje: un operario nuevo no conocía el procedimiento vigente. Mayo, envasado: en la línea había una copia vieja de un instructivo. Julio, laboratorio: un método impreso no era la última versión. Octubre, bodega: faltaba el termómetro de un estante. Todos figuran como «cerrados» y el informe de octubre llegó en diciembre.',
    preguntas: [
      '¿Qué hallazgos podrían tener una causa común? ¿Cuál parece distinto?',
      '¿Qué preguntarías para confirmar esa causa?',
      'Escribe dos cambios: uno para el programa y otro para el plan de la próxima visita.',
    ],
    pistas: [
      'Olvida las áreas por un momento y mira qué tenía en la mano cada persona.',
      'Cuando sale una versión nueva, ¿quién recoge la vieja?',
      'El programa decide qué se junta y cada cuánto. El plan decide qué se mira ese día.',
    ],
    solucion: [
      '**Tienen parentesco** los de febrero, mayo y julio: la gente trabajaba sin la versión vigente. El de octubre parece otro asunto.',
      '**Para confirmarlo**, pregunta quién reparte las versiones nuevas, quién retira las viejas y cómo se entera un turno de noche. Pide ver el último cambio de procedimiento y síguelo hasta la línea.',
      '**En el programa:** comparar los hallazgos cada tres meses y poner una fecha límite para entregar informes. Dos meses de espera, como en octubre, son demasiados.',
      '**En el plan de la próxima visita:** tomar tres procedimientos que cambiaron hace poco y buscar qué copia está usando cada área.',
      'Si tu causa común es distinta, está bien, siempre que hayas dicho cómo la comprobarías.',
    ],
  },
  caso: {
    titulo: 'La propuesta del gerente', objetivo: [2, 4],
    contexto: 'Con los tres informes en la mano, el gerente de la planta de Sogamoso le propone a Yadira una idea: «El año entrante hagamos una sola autoinspección grande, en noviembre, y dejemos de molestar a las áreas. La norma dice una vez al año, ¿no?».',
    pregunta: '¿Qué respuesta ayuda más?',
    opciones: [
      { texto: 'Decirle que la norma lo prohíbe, porque las autoinspecciones deben repartirse en varios meses.', correcta: false, retro: 'La norma no pide repartirlas. Si inventas una exigencia, pierdes credibilidad para las que sí existen.' },
      { texto: 'Aceptar, porque una vez al año cumple, y guardar los tres informes por si alguien pregunta.', correcta: false, retro: 'Cumple con el mínimo de frecuencia, pero deja intacto lo que falló: nadie junta resultados. El problema aparecería en noviembre, once meses tarde.' },
      { texto: 'Contarle que cumple en frecuencia, mostrarle lo que se repitió y proponer visitas cortas con una comparación trimestral.', correcta: true, retro: 'Dices la verdad sobre la norma y pones el problema real sobre la mesa. Además le das algo que puede aprobar.' },
      { texto: 'Pedirle que contrate una auditoría externa, porque el equipo de la casa ya demostró que no sirve.', correcta: false, retro: 'El equipo encontró el problema las tres veces. Una mirada externa puede ayudar, pero tampoco juntaría los resultados del año.' },
    ],
  },
  errores: [
    { error: 'Llamar programa a una lista de fechas.', correccion: 'Las fechas dicen cuándo. Falta para qué se hace cada visita, quién junta los resultados y qué cambia después.' },
    { error: 'Dar por resuelto lo que solo está cerrado.', correccion: 'Cerrado quiere decir que alguien hizo algo. Resuelto, que el problema no volvió. Se comprueba en la siguiente visita.' },
    { error: 'Empezar cada año con la misma lista del anterior.', correccion: 'La norma pide mirar los resultados anteriores, y la guía de inspección pregunta por quejas, retiros y desviaciones [2]. El programa debería cambiar con ellos.' },
    { error: 'Mandarle a la gerencia los informes completos y esperar una decisión.', correccion: 'Lleva una hoja con lo que se repite, la causa y lo que necesitas. El detalle queda disponible para quien lo pida.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Explica en una frase qué hace un programa que una auditoría no puede hacer.', respuesta: 'Compara varias visitas de un periodo, encuentra lo que se repite y decide qué cambiar.' },
    { objetivo: 2, pregunta: '¿Qué frecuencia mínima pone la Resolución 1160 a la autoinspección, y quién decide la real?', respuesta: 'Por lo menos una vez al año. La empresa define la suya en el procedimiento, y puede ser más seguida.' },
    { objetivo: 2, pregunta: 'Da un ejemplo de autoinspección que no debería esperar al calendario.', respuesta: 'La que sigue a un retiro del mercado o a varios rechazos seguidos.' },
    { objetivo: 3, pregunta: '¿Por qué el hospital del estudio tuvo menos tiempo del previsto para mejorar?', respuesta: 'Porque el informe y el plan de acción se llevaron unos seis meses. De quince quedaron nueve.' },
    { objetivo: 4, pregunta: '¿Qué puede hacer la dirección que no puede hacer quien coordina las auditorías?', respuesta: 'Asignar personas, dinero y prioridades. Por eso los resultados tienen que llegarle en una forma que permita decidir.' },
  ],
  resumen: [
    'Una auditoría mira un área. **El programa** mira todas las visitas juntas y encuentra lo que se repite.',
    'El plan organiza **un día**; el programa organiza **un periodo** [1].',
    'La Resolución 1160 pide programa, procedimiento, por lo menos **una vez al año**. También contempla visitas extra cuando ocurre algo grave [2].',
    'Lo más frágil viene **después** de la visita. En un hospital que lo midió, quedó completa una de cada cinco acciones [6].',
    'La dirección necesita **una hoja** que le permita decidir, no una pila de informes.',
  ],
  referencias: [
    ISO19011('Ficha de la norma y términos de su vista previa pública. La norma completa es de pago'),
    R1160('Anexo 1, numerales 8.1 a 8.6, 9.12 y 9.14; guía de inspección, capítulo 8, preguntas 8.3, 8.4 y 8.8'),
    Q10('Numerales 2.4, 2.6, 3.2.4 y 4.1'),
    R3619('Anexo técnico 1, numeral 2.4'),
    GEYER,
    HANSKAMP2,
  ],
  keywords: [
    'programa de auditoría', 'programa de autoinspección', 'diferencia entre plan y programa de auditoría', 'autoinspección BPM Colombia',
    'Resolución 1160 autoinspección', 'seguimiento de hallazgos', 'revisión por la dirección', 'auditoría de calidad farmacéutica',
  ],
};
