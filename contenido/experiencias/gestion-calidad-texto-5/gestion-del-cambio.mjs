/**
 * Clase 32. Fuentes leídas completas: ICH Q10 e ICH Q12, apéndice 2 (principios de
 * gestión del cambio). En las partes citadas: ICH Q9(R1), anexo II.1; OMS TRS 986
 * Anexo 2, numeral 1.5; Resolución 1160 de 2016, Anexo 1, numerales 1.2, 4.4 y 17.26.
 * Tyrer 1970 y Charoo 2019: solo el resumen. De Lute 2018 y Hong 2021, los resultados
 * que explican cada figura.
 *
 * No repite la clase 9 (trámite ante el INVIMA) ni la 17 (cambios temporales).
 *
 * El caso de Girardot, la lactosa y sus cifras son inventados. Cálculos rehechos aparte:
 *   bultos de 25 kg antes y 20 kg después; carga de 50 kg = 2 bultos exactos antes;
 *   con 20 kg son 2,5: queda medio bulto abierto de 10 kg.
 *   rechazo por peso: 1,8 % antes, meta 1,0 %, después 0,7 %.
 *   Práctica: 6.200 referencias, 40 revisadas, 3 con error = 7,5 %.
 */
import { Q10, Q12, Q9, OMS, R1160, TYRER, CHAROO, LUTE, HONG, revista } from './fuentes.mjs';


export default {
  titulo: 'Sistema de gestión del cambio según ICH Q10: evaluación, aprobación, implementación y verificación',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. En esta clase vas a acompañar un cambio de principio a fin: desde el correo que lo propone hasta el día, meses después, en que alguien comprueba si sirvió. Se trata de un ingrediente que casi nadie mira dos veces. Lactosa. «La misma, pero más barata».' },
  objetivo: 'Al terminar, vas a poder recorrer las cuatro etapas de un cambio y decir, en cada una, qué se pregunta, quién debe estar en la mesa y qué prueba queda.',
  gancho: {
    titulo: '«Es lactosa. ¿Qué puede pasar?»',
    texto: 'Girardot, Cundinamarca. Nelcy, jefa de compras de un laboratorio de tabletas, tiene una buena noticia y la quiere compartir. Un proveedor nuevo ofrece la lactosa con un 12 % de descuento y entrega en tres días. Manda el correo un viernes: «Aprobado por mi lado. ¿La pedimos el lunes?». Le contestan tres personas. Producción dice que sí. Finanzas dice que sí. Bernabé, que lleva quince años en el cuarto de mezclas, abre la bolsa de muestra, mete la mano y escribe: «Esta no es la misma. **Esta rueda**».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/casos-clinicos-800.webp', ancho: 800, alto: 615,
      alt: 'Dos profesionales de bata blanca revisan juntos una hoja, de pie en un corredor iluminado.',
      pie: 'Una sola persona casi nunca ve todo lo que un cambio puede mover. Por eso se decide entre varias.',
    },
    revista('grados-lactosa-microscopio', 1,
      'Cuatro fotos de microscopio de dos lactosas. La molida tiene trozos angulosos y polvo fino; la secada por aspersión, granos redondeados.',
      'Las dos son lactosa. La de la primera fila está molida: trozos con filo y mucho polvo fino. La de la segunda se secó por aspersión y forma granos redondeados. A la izquierda, 150 aumentos; a la derecha, 500. En ese estudio, la forma del polvo influyó en el tamaño y la estructura de los gránulos y en la resistencia de la tableta [3].',
      'Recorte: los cuatro primeros paneles.'),
    revista('secado-tabletas-anillo', 3,
      'Doce fotos de tabletas teñidas de rosado. Con el secado común a más temperatura el color se corre hacia el borde; con otros métodos se corre menos.',
      'Tabletas experimentales impresas, con un colorante en el centro para ver si se mueve al secar. De A a F, secado común a 30, 40 y 60 °C: con más calor, el color migró más lejos. De G a L, otras formas de secar a 40 °C, con menos migración [8]. Un dato que parece de rutina, la temperatura, cambió dónde quedó lo que debía estar en el medio.'),
  ],
  activacion: [
    { pregunta: 'Recuerda un cambio en tu trabajo que trajo un problema inesperado. ¿A quién le habría bastado preguntar?', respuesta: 'Casi siempre hay alguien que lo habría visto venir. Rara vez es quien lo propuso. Esa persona es la que falta en la mesa.' },
    { pregunta: 'Cuando se aprueba un cambio, ¿quién vuelve a mirarlo tres meses después?', respuesta: 'En muchos sitios, nadie. Y sin esa mirada, un cambio aprobado y un cambio exitoso se confunden.' },
  ],
  objetivos: [
    'Describir las cuatro etapas de un cambio y la prueba que deja cada una.',
    'Elegir quién debe evaluar un cambio según lo que puede afectar.',
    'Escribir criterios de aceptación antes de probar.',
    'Distinguir entre comprobar que el cambio se hizo y comprobar que sirvió.',
    'Diferenciar lo que exige la norma colombiana de lo que recomiendan ICH y la OMS.',
  ],
  conceptos: [
    { icono: 'GitBranch', termino: 'Gestión del cambio', definicion: 'Forma ordenada de proponer, evaluar, aprobar, poner en marcha y revisar los cambios [1].' },
    { icono: 'Target', termino: 'Criterio de aceptación', definicion: 'Resultado que debe cumplirse para dar por bueno el cambio. Se escribe antes de probar.' },
    { icono: 'FlaskConical', termino: 'Grado de un excipiente', definicion: 'Versión del mismo material con otra forma o tamaño de partícula. Mismo nombre, otro comportamiento.' },
    { icono: 'AlertTriangle', termino: 'Consecuencia no prevista', definicion: 'Efecto del cambio que nadie anticipó. Evitarlas es la razón de ser del sistema [1].' },
    { icono: 'CheckCircle2', termino: 'Verificación de la eficacia', definicion: 'Comprobar, después de un tiempo, que el cambio logró lo que prometió y no dañó otra cosa.' },
  ],
  mapa: {
    centro: 'Gestión del cambio',
    ramas: [
      { titulo: 'Evaluar', icono: 'Search', nodos: ['¿Qué puede afectar?', '¿Qué pasa si no se hace?', 'Criterios por escrito', 'Registro sanitario'] },
      { titulo: 'Aprobar', icono: 'Stamp', nodos: ['Las áreas que saben', 'Sí, no o con condiciones'] },
      { titulo: 'Implementar', icono: 'Wrench', nodos: ['Fecha de corte', 'Documentos y capacitación', 'Material viejo'] },
      { titulo: 'Verificar', icono: 'CheckCircle2', nodos: ['¿Se logró el objetivo?', '¿Apareció algo nuevo?', 'Cierre con datos'] },
    ],
  },
  secciones: [
    {
      titulo: 'La mano de Bernabé',
      parrafos: [
        'Bernabé tenía razón y no necesitó un equipo para saberlo. La lactosa de siempre venía molida: se apelmazaba, se pegaba al guante, había que golpear la tolva. La muestra nueva corría como arena seca. Estaba secada por aspersión, un proceso que deja granos redondeados.',
        'En el certificado, las dos se llamaban igual. Las dos cumplían los ensayos de identidad y pureza. Para compras era un producto con dos precios. Para la tableta eran **dos polvos distintos**.',
        'La diferencia puede ser buena noticia. Un polvo que fluye mejor llena más parejo. También puede traer sorpresas: que la mezcla se separe, que la tableta quede más dura, que tarde más en deshacerse. ¿Cuál de las dos cosas pasará? Con el correo del viernes no hay forma de saberlo.',
        'La Resolución 1160 de 2016 pide al fabricante un **sistema para aprobar los cambios** que puedan afectar la calidad del producto [2]. El correo de Nelcy era una propuesta. Le faltaba el sistema.',
      ],
    },
    {
      titulo: 'Por qué se toma tan en serio',
      parrafos: [
        'Brisbane, Australia, finales de los años sesenta. Empezaron a llegar pacientes con epilepsia que mostraban señales de intoxicación. Todos los estudiados tomaban la misma marca de fenitoína. En el 87 % había demasiado medicamento en la sangre. ¿Qué había pasado? Meses antes había cambiado **el excipiente de la cápsula** [4]. Al bajar la dosis, todos mejoraron.',
        'Los autores hablaron de una relación probable, con la prudencia que tocaba. Pero la lección quedó: el relleno también decide cuánto medicamento llega a la sangre.',
        'Salta a 2018. Se retiran del mercado, en medio mundo, lotes de valsartán con una impureza que puede causar cáncer. Un análisis posterior señaló que el fabricante de la materia prima había cambiado su proceso, y que **no evaluó bien el efecto de ese cambio** ni pensó en qué impurezas nuevas podían formarse [5].',
        'Los dos casos se parecen en algo incómodo. No hace falta imaginar mala fe para que ocurran. Basta una decisión que parece razonable, con una pregunta de menos.',
        'La gestión del cambio existe para hacer esa pregunta a tiempo. Q10 lo resume en dos promesas: que las mejoras se apliquen sin demoras innecesarias, y que haya una seguridad alta de que no traerán consecuencias imprevistas [1]. Si tu sistema solo sirve para frenar, está cumpliendo la mitad.',
      ],
    },
    {
      titulo: 'Evaluar: qué puede mover este cambio',
      parrafos: [
        'El lunes no hubo pedido. Hubo reunión. Nelcy llegó molesta y con razón: nadie le había dicho nunca que una lactosa no era igual a otra.',
        'Lo primero fue escribir qué se quería lograr. Resultó que el descuento era lo de menos. El 1,8 % de las tabletas se rechazaba por peso, y un polvo que corre mejor podía bajar esa cifra. Quedó como objetivo: **pasar de 1,8 % a 1 % o menos**.',
        'Después, qué podía salir mal. La guía Q9 pide mirar el efecto en la calidad y también en la disponibilidad del medicamento, y decidir qué hacer antes: pruebas, recalificación, revalidación o comunicación con la autoridad [6]. Bernabé pensó en que la mezcla se separara. Desarrollo, en la disolución. Asuntos regulatorios, en si el grado de la lactosa estaba en el expediente.',
        'Hay una pregunta que casi todos olvidan y que Q12 pone por escrito: **¿qué pasa si no hacemos el cambio?** [7]. Si el proveedor de siempre va a cerrar, quedarse quieto también es un riesgo.',
        'Por último, los criterios de aceptación. Se fijaron ahí mismo, antes de fabricar nada: peso, uniformidad de la dosis, dureza, disolución. Escribirlos antes evita el error más humano de todos, que es correr la meta hasta donde cayó la pelota.',
        'Y todo esto, en proporción. Q10 pide que el esfuerzo y la formalidad vayan con el riesgo [1]. Cambiar la marca de los marcadores del tablero no necesita seis firmas.',
      ],
    },
    {
      titulo: 'Aprobar y poner en marcha',
      parrafos: [
        'Aprobar no es juntar firmas. Q10 habla de **equipos expertos** de las áreas que saben: desarrollo, producción, calidad, asuntos regulatorios y, cuando toca, la parte médica [1]. Cada quien responde una pregunta distinta. Una firma de quien no leyó es tinta.',
        'La respuesta tampoco es solo sí o no. La más útil suele ser «sí, con condiciones». En Girardot fue esta: tres lotes de validación, estabilidad en marcha y ninguna venta hasta que se resolviera el trámite del registro. En Colombia, los cambios significativos que puedan afectar la calidad **deben** calificarse y validarse. Después de ellos hay que estudiar la estabilidad e informar a la autoridad [2]. Ese trámite es el tema de la próxima clase.',
        'Con los resultados en la mano llegó la parte menos glamorosa. Se fijó una **fecha de corte**: hasta este lote, la vieja; desde este, la nueva. Se corrigieron la orden de producción, la especificación de compra y el código del sistema. Se capacitó a los dos turnos. Y se decidió qué hacer con los once bultos viejos que quedaban en el almacén.',
        'Los bultos viejos parecen un detalle. Son la forma más común de arruinar un cambio bien aprobado: dos versiones en el mismo estante y una persona con prisa.',
      ],
    },
    {
      titulo: 'Verificar: lo que nadie había previsto',
      parrafos: [
        'A los tres meses, alguien tenía que volver a mirar. Q10 pide comprobar dos cosas después de implementar: que se logró el objetivo y que la calidad del producto no se dañó [1]. La OMS lo recomienda también [9].',
        'El objetivo se logró. El rechazo por peso bajó de 1,8 % a 0,7 %. La disolución y la dureza seguían en su sitio.',
        'Entonces Bernabé mostró otra cosa. La lactosa vieja venía en bultos de 25 kilos y la nueva en bultos de 20. Cada mezcla lleva 50. Antes abrían dos bultos exactos. Ahora abrían tres, y del tercero **sobraban diez kilos**. En el cuarto había cinco bultos a medio usar, cerrados con cinta. Uno no tenía rótulo.',
        'Nadie lo había pensado en la reunión. Habían revisado disolución, estabilidad y expediente. Nadie preguntó por el tamaño del bulto. Eso es una consecuencia no prevista: rara vez viene del lado donde estás mirando.',
        'Se arregló fácil. El proveedor aceptó empacar de a 25. Lo importante es que **apareció porque alguien volvió**. Un cambio que se cierra el día que se implementa se cierra sin saber si salió bien.',
      ],
    },
    {
      titulo: 'Cerrar es contar lo que se aprendió',
      parrafos: [
        'La ficha del cambio se cerró en agosto. Tiene el objetivo, los criterios, los tres lotes, la fecha de corte y una nota al final: «En todo cambio de proveedor, preguntar por la presentación del empaque». Esa línea vale más que el descuento.',
        'Q12 pide justamente eso: que lo aprendido con el cambio se conserve y alimente al sistema, y que los registros estén listos para una inspección [7]. Y Q10 lo lleva hasta la gerencia, porque la revisión por la dirección debe mirar también si los cambios fueron eficaces [1].',
        '¿Y si no se hubiera logrado la meta? Se devuelve, se ajusta o se convive con ello, pero **a sabiendas**. Lo único que no vale es no enterarse.',
        'En un servicio farmacéutico el mismo camino funciona en pequeño: un programa nuevo, otra marca de jeringas, un horario distinto. La norma colombiana del servicio no describe un sistema de control de cambios con ese nombre. Aun así te lo recomendamos, porque las cuatro preguntas son las mismas y caben en una hoja.',
        'Nelcy cambió su formato de cotización. Agregó una casilla: «¿Es exactamente el mismo material?». Al lado, para firmar, no puso el nombre de compras. Puso el de Bernabé.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Quién estaba en la mesa y qué preguntó',
      alt: 'Cada área hizo una pregunta distinta sobre la lactosa: flujo, disolución, expediente, abastecimiento y paciente; ninguna sola habría visto todo el riesgo.',
      columnas: ['Quién', 'Su pregunta', 'Cómo se responde'],
      filas: [
        ['Producción', '¿Se separa la mezcla? ¿Cambia el ajuste de la máquina?', 'Lote piloto y muestras de la mezcla'],
        ['Desarrollo', '¿Se deshace y se disuelve igual?', 'Perfil de disolución comparado con el anterior'],
        ['Calidad', '¿Quién fabrica esta lactosa y cómo?', 'Calificación del proveedor'],
        ['Asuntos regulatorios', '¿Qué dice el expediente del registro?', 'Revisión del expediente y clase de trámite'],
        ['Compras', '¿Qué pasa si seguimos con la de siempre?', 'Meses de inventario y planes del proveedor'],
        ['Área médica', '¿Un cambio pequeño le importaría a este paciente?', 'Margen de seguridad del principio activo'],
      ],
      nota: 'Es un ejemplo nuestro. Q10 menciona desarrollo, manufactura, calidad, asuntos regulatorios y área médica, «por ejemplo» [1].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5,
      titulo: 'La lactosa de Girardot, de febrero a agosto',
      alt: 'El cambio tomó seis meses: propuesta en febrero, evaluación en una semana, lotes de validación en marzo, corte en mayo y verificación y cierre en agosto.',
      hitos: [
        { cuando: 'Viernes, febrero', titulo: 'Se propone', texto: 'Correo de compras: «¿La pedimos el lunes?».', tono: 'normal' },
        { cuando: 'Semana siguiente', titulo: 'Se evalúa', texto: 'Objetivo, riesgos y criterios por escrito.', tono: 'normal' },
        { cuando: 'Marzo y abril', titulo: 'Se prueba', texto: 'Aprobado con condiciones: tres lotes y estabilidad. Nada sale a la venta.', tono: 'alerta' },
        { cuando: 'Mayo', titulo: 'Se implementa', texto: 'Trámite resuelto. Fecha de corte, documentos, capacitación.', tono: 'bien' },
        { cuando: 'Agosto', titulo: 'Se verifica', texto: 'Rechazo de 1,8 % a 0,7 %. Aparece el problema de los bultos.', tono: 'alerta' },
        { cuando: 'Fin de agosto', titulo: 'Se cierra', texto: 'Empaque corregido y lección anotada.', tono: 'bien' },
      ],
      nota: 'Los tiempos son inventados. En la vida real dependen del riesgo y del trámite ante la autoridad.',
      fuente: 'caso construido para la clase.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: '¿Ya puedo aplicar el cambio?',
      alt: 'Un cambio se aplica cuando tiene evaluación, criterios cumplidos, trámite resuelto y fecha de corte; si falta uno, espera.',
      preguntas: [
        { pregunta: '¿Lo evaluaron las áreas que saben de lo que puede afectar?', respuestas: [
          { cuando: 'No', hacer: 'Espera. Falta alguien en la mesa.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta.', sigue: true },
        ] },
        { pregunta: '¿Los resultados cumplen los criterios escritos antes?', respuestas: [
          { cuando: 'No', hacer: 'Se rechaza o se replantea. No se mueven los criterios.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta.', sigue: true },
        ] },
        { pregunta: '¿Está resuelto lo del registro sanitario?', respuestas: [
          { cuando: 'No', hacer: 'Puedes estudiarlo. No puedes vender lo fabricado así.', tono: 'alerta' },
          { cuando: 'Sí, o no aplica', hacer: 'Pasa a la siguiente pregunta.', sigue: true },
        ] },
        { pregunta: '¿Hay fecha de corte, documentos al día y personal capacitado?', respuestas: [
          { cuando: 'No', hacer: 'Falta poco. Complétalo antes de empezar.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Aplícalo y agenda hoy la fecha de verificación.', tono: 'bien' },
        ] },
      ],
      nota: 'Guía nuestra. El procedimiento de tu empresa manda.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato',
      titulo: 'Fenitoína, 1968',
      dato: '87 %',
      texto: 'De los pacientes intoxicados que se estudiaron en Brisbane, 87 de cada 100 tenían el medicamento por encima del rango. Meses antes **había cambiado el excipiente** de la cápsula [4].',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Obligación, guía y buena práctica',
      alt: 'La Resolución 1160 obliga a aprobar, validar e informar cambios; Q10, Q12 y la OMS recomiendan cómo; en el servicio es una buena práctica.',
      columnas: ['Qué', 'De dónde viene', 'Fuerza'],
      filas: [
        ['Sistema para aprobar cambios que puedan afectar la calidad', 'Resolución 1160 de 2016 [2]', '**Obliga al fabricante**'],
        ['Calificar y validar los cambios significativos; estudiar la estabilidad después', 'Resolución 1160 de 2016 [2]', '**Obliga al fabricante**'],
        ['Equipos expertos, criterios previos y verificación posterior', 'ICH Q10 [1]', 'Recomienda'],
        ['Considerar el riesgo de no hacer el cambio', 'ICH Q12 [7]', 'Recomienda'],
        ['Hoja de cambio en el servicio farmacéutico', 'Consejo de esta clase', 'Buena práctica'],
      ],
      nota: 'Resumen nuestro. Ante una inspección, lee el numeral completo.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Vas a cambiar de proveedor de cápsulas vacías. ¿Cuál es un buen criterio de aceptación?',
      opciones: [
        { texto: 'Que las cápsulas nuevas funcionen igual de bien que las anteriores.', correcta: false, retro: '«Igual de bien» se puede discutir después. Falta decir qué se mide y con qué límite.' },
        { texto: 'Que se disuelvan dentro del mismo límite y no se rompan más de 2 por mil.', correcta: true, retro: 'Dice qué se mide y hasta dónde se acepta. Escrito antes, nadie lo puede acomodar.' },
        { texto: 'Que el jefe de producción quede conforme con los tres primeros lotes.', correcta: false, retro: 'Su opinión cuenta, pero un criterio no puede depender del ánimo de una persona.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Un cambio se cerró con esta nota: «Se instaló el equipo nuevo el 3 de mayo y se capacitó al personal». ¿Qué le falta?',
      opciones: [
        { texto: 'Nada: muestra que el cambio se ejecutó como estaba planeado.', correcta: false, retro: 'Muestra que se hizo. No dice si logró lo que buscaba ni si dañó otra cosa.' },
        { texto: 'La firma de la gerencia, para que el cierre tenga más respaldo.', correcta: false, retro: 'Otra firma no agrega información. Lo que falta es un resultado.' },
        { texto: 'Saber si logró su objetivo y si apareció algún efecto no previsto.', correcta: true, retro: 'Esa es la verificación que recomienda Q10. Hacerlo y que sirva son dos cosas distintas.' },
      ],
    },
  ],
  proceso: {
    titulo: 'La ruta de un cambio',
    intro: 'Cuatro etapas y un cierre. Cada una deja una prueba que otra persona podría leer.',
    pasos: [
      { titulo: 'Proponer', detalle: 'Quien tiene la idea dice qué quiere cambiar, para qué y desde cuándo le gustaría.', icono: 'Lightbulb', evidencia: 'Solicitud con un objetivo medible' },
      { titulo: 'Evaluar', detalle: 'Las áreas que saben buscan qué puede afectar, qué pasa si no se hace y qué dice el registro.', icono: 'Search', evidencia: 'Riesgos y criterios de aceptación' },
      { titulo: 'Aprobar', detalle: 'Sí, no, o sí con condiciones. Se dice qué pruebas faltan y qué no se puede hacer mientras tanto.', icono: 'Stamp', evidencia: 'Decisión razonada y con fecha' },
      { titulo: 'Implementar', detalle: 'Fecha de corte, documentos corregidos, personal capacitado y destino para el material viejo.', icono: 'Wrench', evidencia: 'Lista de tareas cumplidas' },
      { titulo: 'Verificar y cerrar', detalle: 'Se compara con el objetivo, se buscan efectos no previstos y se anota lo aprendido.', icono: 'CheckCircle2', evidencia: 'Datos de antes y después' },
    ],
  },
  acciones: [
    { despuesDe: 3, titulo: 'Afina la evaluación del riesgo', texto: 'Evaluar un cambio es, en el fondo, gestionar un riesgo. Aquí tienes la explicación con ejemplos de calidad.', boton: 'Leer el artículo', ruta: '/articulos/gestion-de-riesgos-en-calidad' },
    { titulo: 'Lleva el tema a la planta', texto: 'El curso de BPM te muestra dónde vive cada cambio: equipos, materiales, limpieza y documentos.', boton: 'Ver el curso de BPM', ruta: '/curso-de-buenas-practicas-de-manufactura-bpm' },
  ],
  ejemploResuelto: {
    titulo: 'Un cambio que «no es un cambio»',
    enunciado: 'En la planta de Girardot se dañó la bomba que pasa el jarabe al tanque. En el almacén hay otra del mismo fabricante y la misma capacidad. Mantenimiento quiere instalarla ya: «Es igual por igual, no necesita papeles». La etiqueta de la nueva dice que el sello es de otro material. ¿Qué haces?',
    pasos: [
      { titulo: 'Comprueba si de verdad es igual', accion: 'Comparas referencia, capacidad, materiales en contacto con el producto y conexiones. El sello es distinto.', porque: '«Igual por igual» se demuestra, no se declara. Aquí hay una diferencia y está en contacto con el jarabe.' },
      { titulo: 'Nombra el riesgo', accion: 'El sello podría hincharse, soltar algo al producto o no aguantar la limpieza.', porque: 'La pregunta correcta sale del material y no del tamaño de la pieza.' },
      { titulo: 'Reúne a quien sabe', accion: 'Mantenimiento, calidad y desarrollo revisan la ficha del material frente al jarabe y al detergente.', porque: 'Con las personas indicadas, esta evaluación puede tomar una mañana.' },
      { titulo: 'Decide con una salida para hoy', accion: 'Se consigue un sello del material aprobado y se monta en la bomba nueva. Así sí queda igual por igual, y se registra.', porque: 'A veces la mejor evaluación encuentra la forma de no necesitar el cambio.' },
      { titulo: 'Deja la puerta abierta', accion: 'Si el sello viejo se va a dejar de fabricar, se abre una solicitud para estudiar el nuevo con calma.', porque: 'No hacer nada también tiene un riesgo: volver a esta urgencia dentro de seis meses.' },
    ],
    conclusion: 'La línea arrancó esa tarde. El sistema no la frenó: evitó que una urgencia metiera un material desconocido en el jarabe.',
  },
  practica: {
    titulo: 'El programa nuevo de la droguería', objetivo: [1, 2, 3, 4],
    enunciado: 'Una droguería de Girardot va a cambiar su programa de inventario. El proveedor propone hacerlo «este domingo en la noche». Hay que pasar 6.200 referencias con lote y fecha de vencimiento. En una prueba copiaron unas pocas y revisaron 40: tres quedaron con la fecha mal, porque el programa viejo escribe el día primero y el nuevo escribe primero el mes.',
    preguntas: [
      '¿Qué podría salir mal para un paciente?',
      '¿A quién sentarías en la mesa?',
      'Escribe dos criterios de aceptación.',
      '¿Qué verificarías al mes?',
    ],
    pistas: [
      'Piensa en un medicamento que vence el 5 de noviembre y otro que vence el 11 de mayo.',
      'Incluye a quien usa el programa a las siete de la noche con fila.',
      'Tres de cuarenta es un 7,5 %. ¿Qué cifra aceptarías con las fechas de vencimiento?',
      'No basta con que el programa prenda.',
    ],
    solucion: [
      '**El riesgo.** Una fecha volteada puede dejar a la venta un producto vencido o botar uno bueno. También se puede perder el lote, y sin él no se puede ubicar un producto que haya que retirar.',
      '**La mesa.** La dirección técnica, quien atiende el mostrador, quien recibe la mercancía y el proveedor del programa. Quien despacha de noche sabe cosas que nadie más sabe.',
      '**Dos criterios posibles.** «Ninguna fecha de vencimiento errada en una revisión de 300 referencias escogidas al azar». «Existencias iguales en los dos programas para los 50 productos que más se venden». Fíjate en que la prueba actual, con un 7,5 % de error, no pasaría.',
      '**La puesta en marcha.** No este domingo. Primero se corrige el formato de fecha y se repite la prueba. Luego, fecha de corte, copia de respaldo y un plan para volver atrás.',
      '**Al mes.** Que no aparezcan vencidos en el estante, que el inventario físico coincida, y una conversación con quienes lo usan: qué se demora más que antes y qué truco se inventaron.',
    ],
  },
  caso: {
    titulo: 'El viernes de la fecha límite', objetivo: [3, 4, 5],
    contexto: 'Imagina que en Girardot la historia hubiera sido otra. Los tres lotes con la lactosa nueva están listos. Peso, dureza y uniformidad cumplen. La disolución del tercer lote dio 79 % y el criterio escrito en febrero era 80 % como mínimo. La oferta del proveedor vence hoy. Alguien propone: «Pongamos el criterio en 75. El método igual tiene variación».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Bajas el criterio a 75, porque un punto está dentro del error del método.', correcta: false, retro: 'Cambiar la meta después de ver el resultado deja sin sentido haberla escrito. Si el método varía tanto, eso también hay que investigarlo.' },
      { texto: 'Apruebas con los dos lotes que cumplieron y descartas el tercero.', correcta: false, retro: 'El tercero es parte de la respuesta. Descartarlo sin una causa demostrada es escoger los datos que gustan.' },
      { texto: 'Mantienes el criterio, investigas el tercer lote y dejas pasar la oferta.', correcta: true, retro: 'El 79 puede ser la primera señal de algo que se repetirá. Un descuento se vuelve a negociar. Una tableta que no se disuelve bien, no.' },
      { texto: 'Compras ya una cantidad pequeña y decides cuando salga la estabilidad.', correcta: false, retro: 'La compra empuja la decisión: en un mes alguien dirá que hay que usarla porque ya está pagada.' },
    ],
  },
  errores: [
    { error: 'Tratar dos grados de un excipiente como el mismo material.', correccion: 'Compara forma, tamaño de partícula y proceso, además del nombre. El relleno también decide cuánto llega a la sangre [4].' },
    { error: 'Escribir los criterios cuando ya se tienen los resultados.', correccion: 'Van antes de probar, por escrito y con número [1].' },
    { error: 'Evaluar solo el riesgo de cambiar.', correccion: 'Pregunta también qué pasa si no se cambia: un proveedor que cierra, un equipo sin repuestos [7].' },
    { error: 'Dejar convivir el material viejo con el nuevo.', correccion: 'Fija una fecha de corte y dale destino a lo que sobra antes de empezar.' },
    { error: 'Cerrar el cambio el día en que se instala.', correccion: 'Agenda la verificación al aprobarlo. Hecho no es lo mismo que logrado.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Nombra las cuatro etapas de un cambio después de la propuesta.', respuesta: 'Evaluar, aprobar, implementar y verificar.' },
    { objetivo: 2, pregunta: '¿Por qué hacía falta Bernabé en la reunión?', respuesta: 'Porque conoce el material con las manos. Notó una diferencia que el certificado no mostraba, y después encontró el problema de los bultos.' },
    { objetivo: 3, pregunta: '¿Cuándo se escriben los criterios de aceptación?', respuesta: 'Antes de fabricar los lotes de prueba, para que el resultado no los pueda mover.' },
    { objetivo: 4, pregunta: '¿Qué dos cosas se comprueban al verificar un cambio?', respuesta: 'Que logró su objetivo y que no perjudicó la calidad del producto.' },
    { objetivo: 5, pregunta: '¿Qué exige la Resolución 1160 sobre los cambios?', respuesta: 'Un sistema para aprobar los que puedan afectar la calidad, calificar y validar los significativos, estudiar la estabilidad e informar a la autoridad.' },
  ],
  resumen: [
    'Un cambio recorre cuatro etapas: **evaluar, aprobar, implementar y verificar**. Saltarse la última es la falla más común y la más silenciosa.',
    'Mismo nombre no significa **mismo comportamiento**. Un excipiente también decide cuánto medicamento llega a la sangre [4].',
    'Escribe los **criterios antes** de probar y siéntate con quien conoce el material.',
    'Pregunta qué pasa si cambias y también **qué pasa si no cambias** [7].',
    'En Colombia, tener un sistema para aprobar cambios es **obligatorio** para el fabricante [2].',
  ],
  referencias: [
    Q10('Numerales 1.6, 3.2.3 y 3.2.4, y glosario'),
    R1160('Anexo 1, numerales 1.2 literal k, 4.4 y 17.26'),
    LUTE,
    TYRER,
    CHAROO,
    Q9('Anexo II, numeral 1'),
    Q12('Apéndice 2'),
    HONG,
    OMS('Numeral 1.5, literal n'),
  ],
  keywords: ['gestión del cambio', 'control de cambios farmacéutico', 'ICH Q10', 'ICH Q12', 'cambio de excipiente', 'Resolución 1160 de 2016', 'validación de cambios'],
};
