/**
 * Clase 24. Fuentes leídas: ICH Q10 completa; preguntas y respuestas Q8/Q9/Q10 (R5);
 * Resolución 1160 de 2016, Anexo 1, numerales 2.1, 14.24, 15.25 a 15.27 y 16.9;
 * Resolución 1403 de 2007, artículo 17; Bahlmann 2025 y Nandi 2021 en lo citado.
 *
 * Los grupos «estratégicos, misionales y de apoyo» son una costumbre extendida. No se
 * encontró en la Resolución 1160 ni en ICH Q10 que obliguen a usarlos, y así se dice.
 *
 * El laboratorio de Soacha, el mapa y la caracterización de compresión son ejemplos
 * nuestros. Las frecuencias de control son inventadas. No hay cálculos.
 */
import { Q10, QA, R1160, R1403, ISO_USO, BAHLMANN, revista } from './fuentes.mjs';

export default {
  titulo: 'Mapa de procesos y caracterización de procesos de un laboratorio farmacéutico',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Trae papel y lápiz, porque hoy se dibuja y se escribe. Vamos a hacer dos documentos. El primero, el mapa de procesos, cabe en una hoja y muestra la empresa completa. El segundo, la caracterización, se acerca a un solo proceso y lo cuenta entero. Vas a ver uno terminado, y después te toca a ti.' },
  objetivo: 'Al final de la clase vas a poder dibujar el mapa de un laboratorio y llenar la caracterización de un proceso de modo que alguien de afuera la lea y entienda qué se recibe, qué se entrega y quién responde.',
  gancho: {
    titulo: 'El mapa que era un organigrama',
    texto: 'Un laboratorio de tabletas en Soacha recibe la visita de una empresa que quiere contratarle la fabricación de un producto. La visitante pide ver el mapa de procesos. Bibiana, de aseguramiento de calidad, abre una lámina muy bonita: gerencia en lo alto; producción, calidad y compras, un escalón menos, con flechas de colores. La visitante la mira un rato y señala el centro. «Si el granulado sale con mucha humedad, ¿por dónde vuelve?». Bibiana sigue las flechas con el dedo. Ninguna regresa. Eduin, que dirige compresión, responde lo que pasa de verdad: «Yo llamo a granulación por teléfono». Eso, tan importante, no estaba en la lámina.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Dos personas trabajan juntas en una mesa: una mira un computador portátil y la otra escribe en un cuaderno.',
      pie: 'Una caracterización se escribe de a dos: quien hace el trabajo cuenta y quien no lo conoce pregunta.',
    },
    revista('granulado-dentro-de-doble-tornillo', 3,
      'Dos tornillos metálicos largos, uno junto al otro, vistos sin tapa. A la derecha casi no tienen material y hacia la izquierda están cubiertos de granulado blanco.',
      'Un granulador de doble tornillo, abierto para ver qué pasa por dentro. A la derecha los tornillos se ven casi limpios. Hacia la izquierda, el granulado se va formando y compactando. En el mapa, todo esto es una sola palabra: «granulación». Eso es lo que se decide al elegir el nivel de detalle. Es una imagen de investigación, no el equipo del laboratorio de Soacha.'),
    revista('granulos-con-aglutinante-tenido', 4,
      'Tres fotos de aumento de un granulado con líquido azul: las partículas pequeñas casi blancas, las medianas mezcladas y las grandes muy azules.',
      'El mismo granulado, separado por tamaño y visto con aumento. Los investigadores tiñeron de azul el líquido que une las partículas. En las más finas, a la izquierda, casi no hay azul. En las medianas hay gránulos azules y polvo sin mojar. En las grandes, todo es azul. Un saco puede verse parejo por fuera y no serlo. Por eso la condición de la entrada se escribe y se mide. El estudio no dice cómo saldrían las tabletas.'),
  ],
  activacion: [
    { pregunta: 'Si le pides a tres compañeros que digan dónde empieza y dónde termina su proceso, ¿coincidirían?', respuesta: 'Casi nunca. Por eso la primera línea que se escribe en una caracterización es el límite: desde dónde y hasta dónde.' },
    { pregunta: '¿En qué se parecen un organigrama y un mapa de procesos?', respuesta: 'En las cajitas, y poco más. El organigrama dice quién manda. El mapa dice por dónde pasa el trabajo.' },
  ],
  objetivos: [
    'Dibujar un mapa de procesos que muestre el recorrido del producto y sus regresos.',
    'Decidir si algo merece ser un proceso o es una actividad dentro de otro.',
    'Llenar una caracterización completa con condiciones que se puedan verificar.',
    'Probar en la planta si lo escrito coincide con lo que se hace.',
  ],
  conceptos: [
    { icono: 'Route', termino: 'Mapa de procesos', definicion: 'Dibujo de una página con los procesos de la empresa y cómo se conectan. ICH Q10 lo menciona como ayuda útil [1].' },
    { icono: 'FileText', termino: 'Caracterización', definicion: 'Ficha que describe un proceso: objetivo, límites, entradas, actividades, salidas, controles, riesgos y dueño.' },
    { icono: 'Crosshair', termino: 'Alcance', definicion: 'Los límites del proceso: el hecho que lo inicia y el hecho que lo cierra.' },
    { icono: 'ClipboardCheck', termino: 'Control en proceso', definicion: 'Revisión que se hace mientras se fabrica, para ajustar a tiempo.' },
    { icono: 'CheckCircle2', termino: 'Despeje de línea', definicion: 'Verificar, antes de empezar, que no quede nada del producto anterior y que el equipo esté limpio. Se registra [2].' },
  ],
  mapa: {
    centro: 'Del dibujo a la ficha',
    ramas: [
      { titulo: 'El mapa', icono: 'Route', nodos: ['Una sola página', 'Empieza por el producto', 'Muestra los regresos'] },
      { titulo: 'El nivel', icono: 'Layers', nodos: ['Resultado propio', 'Alguien lo espera', 'Dueño posible'] },
      { titulo: 'La ficha', icono: 'FileText', nodos: ['Límites', 'Condiciones medibles', 'Riesgos e indicadores', 'Dueño y autoridad'] },
      { titulo: 'La prueba', icono: 'Eye', nodos: ['Leerla en planta', 'Corregir lo que no calza', 'Actualizar con los cambios'] },
    ],
  },
  secciones: [
    {
      titulo: 'Para qué sirve un mapa',
      parrafos: [
        'La lámina de Bibiana tenía un problema de fondo. Mostraba **quién le reporta a quién**. La visitante quería saber otra cosa: por dónde camina el producto, y qué pasa cuando algo sale mal.',
        'Ese es el trabajo del mapa. ICH Q10 propone que la empresa describa sus procesos, su orden y lo que depende de qué, y dice que los mapas y diagramas de flujo ayudan a verlo [1]. Los expertos de la misma guía lo explican con una idea que me gusta: debería haber una forma de mostrar cómo opera el sistema **que cualquiera entienda sin esfuerzo** [3].',
        '¿Es obligatorio? Para un laboratorio, el documento llamado «mapa» no lo exige la Resolución 1160. Lo que sí exige es que los procesos de fabricación estén claramente definidos [2]. Un servicio farmacéutico tiene una obligación más explícita: identificar sus procesos estratégicos y críticos, con su secuencia e interacción [4]. En los dos sitios, el dibujo es la manera más corta de cumplir y de explicarlo.',
        'Una prueba rápida para el mapa de tu empresa. Señala un producto que se rechaza y sigue el dibujo. Si no encuentras el camino de regreso, el mapa cuenta solo los días buenos.',
      ],
    },
    {
      titulo: 'Cómo se dibuja, en cuatro pasos',
      parrafos: [
        'Bibiana y Eduin lo rehicieron en una mañana, con papelitos pegados en la pared. Así lo hicieron.',
        '**Primero, los extremos.** A la izquierda, quien pide: el cliente y la autoridad sanitaria, con sus necesidades. A la derecha, quien recibe: el paciente. Todo lo que quede en medio tiene que servir para ir de un lado al otro.',
        '**Segundo, la ruta del producto.** Compras, recepción, muestreo, fabricación, empaque, liberación, despacho. En muchas empresas a estos se les llama procesos misionales. Son los que tocan el medicamento.',
        'Pon aquí también lo que haces por contrato. Si otra empresa empaca o analiza por ti, su trabajo va en tu mapa. Q10 es clara en esto: contratar una actividad **no traslada la responsabilidad** por ella [1].',
        '**Tercero, lo que sostiene la ruta.** Mantenimiento, control de calidad, documentación, capacitación. Son los procesos de apoyo. Y los que marcan el rumbo: planeación, gestión del riesgo, revisión por la dirección. A esos se les suele decir estratégicos. Estos tres nombres son una costumbre muy extendida, y **la norma de laboratorios no obliga a usarlos**. Si a tu equipo le sirven otros, está bien.',
        '**Cuarto, los regresos.** Por dónde vuelve lo que se rechaza. A dónde entra una queja. Quién se entera de una desviación. Eduin dibujó la flecha de la humedad, de compresión a granulación. Fue la primera vez que esa llamada por teléfono existió en un papel.',
      ],
    },
    {
      titulo: 'Hasta dónde bajar el detalle',
      parrafos: [
        'A media mañana tenían la pared llena. Había un papelito para «cambiar punzones» y otro para «pesar tabletas». ¿Eso son procesos? Depende de una pregunta práctica: **¿sirve de algo tratarlo por separado?**',
        'Usaron tres filtros. Que tenga un resultado propio. Que alguien distinto lo esté esperando. Y que una persona pueda responder por él de principio a fin. «Compresión» pasó los tres. «Cambiar punzones» no pasó ninguno: es una actividad dentro de compresión.',
        'Es la misma decisión que tomas con un mapa del celular. Si te acercas mucho, ves cada casa y pierdes la ruta. Si te alejas mucho, ves el país y no sabes dónde doblar. El mapa de la empresa necesita la vista de lejos. El detalle tiene su propio lugar, y es la caracterización.',
        'Un consejo de oficio. Si el mapa no cabe en una página que se lea sin lupa, está haciendo el trabajo de otro documento. Q10 recuerda que el sistema se diseña según **el tamaño y la complejidad** de cada compañía [1]. El de Soacha quedó con quince procesos. El tuyo puede tener ocho.',
      ],
    },
    {
      titulo: 'La caracterización, casilla por casilla',
      parrafos: [
        'Escogieron compresión para empezar. Tú puedes empezar por el que más problemas te dé.',
        'Primero, el **objetivo**. Una frase que diga para qué existe. No sirve «comprimir tabletas», porque solo repite el nombre. Sirve «convertir el granulado liberado en tabletas que cumplan peso, dureza y espesor». Después, el **alcance**: qué hecho lo abre y qué hecho lo cierra. Aquí se acaban muchas discusiones.',
        'Luego, las **entradas y las salidas**, cada una con su condición. Un granulado no llega «bien» o «mal». Llega con una humedad que alguien midió y comparó con un límite. ¿Por qué tanta insistencia? Porque a simple vista no se sabe. En un estudio que tiñó de azul el líquido aglutinante, las partículas de un mismo granulado habían recibido cantidades muy distintas [5].',
        'Siguen las **actividades**, en orden y con un verbo. Entre ellas, una que la norma colombiana sí exige: antes de iniciar cualquier etapa se verifica que no quede nada del producto anterior y que el equipo esté limpio. **Y esa verificación se registra** [2]. Al lado van los **controles**: qué se mide, cada cuánto y qué se hace si se sale del límite.',
        'Al final, lo que convierte la ficha en una herramienta. Los **riesgos** con su respuesta. Los **indicadores**, dos o tres, no diez. Los **registros** que quedan. Y el **dueño**, con su nombre y con lo que puede decidir. En la de Soacha escribieron: «puede detener la máquina y rechazar un granulado sin consultar». Esa línea vale más que todo el diseño gráfico.',
      ],
    },
    {
      titulo: 'La prueba: llevarla a la planta',
      parrafos: [
        'Una caracterización recién escrita describe lo que creemos que pasa. Falta comprobar. Bibiana imprimió la suya y fue a compresión un miércoles, a la hora del cambio de producto. La leyó en voz alta, línea por línea, mientras miraba.',
        'Encontró dos diferencias. La ficha decía que el granulado llegaba liberado. En la práctica, el operario empezaba a llenar la tolva cuando le avisaban que el resultado «ya casi estaba». Y la ficha no nombraba una libreta donde los operarios anotaban, por su cuenta, qué juego de punzones daba problemas. **La primera era un riesgo. La segunda era oro.**',
        'Corrigieron las dos cosas. El granulado espera el resultado escrito. La libreta pasó a ser un registro oficial y entró en la ficha. Fíjate en algo: ninguna de las dos se habría visto desde un escritorio.',
        'Queda mantenerla viva. Cada vez que cambia un equipo, una condición o un dueño, cambia la ficha, con su versión y su fecha. ISO propone preguntas muy parecidas para revisar un proceso: qué debe lograr, qué recibe y entrega, con quién se conecta, qué recursos y controles tiene y **cómo se sabe que funciona** [6].',
        'Dos meses después, la visitante volvió a Soacha. Pidió otra vez el mapa y repitió la pregunta de la humedad. Esta vez Eduin puso el dedo en una flecha. Decía a quién se avisa, en cuánto tiempo y dónde queda escrito. En la próxima clase tomamos la última casilla de la ficha, la de los indicadores, y le dedicamos todo el tiempo que merece.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'El mapa del laboratorio de Soacha, en una página',
      alt: 'Los procesos estratégicos marcan el rumbo, los misionales llevan el producto al paciente, los de apoyo sostienen y los regresos avisan.',
      origen: 'Necesidades del paciente, del cliente y de la autoridad',
      nodos: [
        { icono: 'Target', titulo: 'Estratégicos', efecto: 'Marcan el rumbo', texto: 'Planeación, gestión del riesgo, revisión por la dirección.', tono: 'normal' },
        { icono: 'Factory', titulo: 'Misionales', efecto: 'Llevan el producto', texto: 'Compras, recepción, granulación, compresión, recubrimiento, empaque, liberación y despacho.', tono: 'bien' },
        { icono: 'Wrench', titulo: 'De apoyo', efecto: 'Sostienen la ruta', texto: 'Mantenimiento, control de calidad, documentación y capacitación.', tono: 'normal' },
        { icono: 'RefreshCw', titulo: 'Regresos', efecto: 'Avisan lo que falla', texto: 'Producto rechazado, queja, desviación. Cada uno con destino y plazo.', tono: 'alerta' },
      ],
      resultado: 'Un medicamento conforme en manos del paciente, y un aviso cuando algo se sale del camino.',
      fuente: 'ejemplo nuestro. Los nombres de los grupos son costumbre, no una exigencia de la Resolución 1160.',
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: '¿Es un proceso o una actividad?',
      alt: 'Es un proceso si tiene resultado propio, si alguien distinto lo espera y si una persona puede responder por él completo.',
      preguntas: [
        { pregunta: '¿Entrega un resultado propio?', respuestas: [
          { cuando: 'No', hacer: 'Es una actividad. Va dentro de una caracterización.', tono: 'normal' },
          { cuando: 'Sí', hacer: 'Mira quién lo recibe.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Alguien distinto espera ese resultado?', respuestas: [
          { cuando: 'No, lo usa la misma persona', hacer: 'Es un paso intermedio. Únelo al siguiente.', tono: 'normal' },
          { cuando: 'Sí', hacer: 'Mira quién respondería.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Una persona puede responder por él de principio a fin?', respuestas: [
          { cuando: 'No, haría falta media empresa', hacer: 'Es demasiado grande. Divídelo.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Es un proceso: va al mapa y lleva caracterización.', tono: 'bien' },
        ] },
      ],
      fuente: 'criterio nuestro, para orientar la decisión.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Caracterización completa: compresión de tabletas',
      alt: 'La ficha de compresión reúne en trece filas objetivo, alcance, dueño, entradas, actividades, controles, salidas, riesgos e indicadores.',
      columnas: ['Casilla', 'Contenido'],
      filas: [
        ['Objetivo', 'Convertir el granulado liberado en tabletas que cumplan peso, dureza, espesor y friabilidad.'],
        ['Alcance', 'Empieza al recibir un granulado con resultado escrito. Termina al entregar las tabletas a granel, identificadas, al área de espera.'],
        ['Dueño y autoridad', 'Jefatura de compresión. Puede detener la máquina, rechazar un granulado y pedir una investigación.'],
        ['Quién le entrega', 'Granulación, planeación, documentación y mantenimiento.'],
        ['Entradas y su condición', '**Granulado:** humedad y tamaño dentro del límite, liberado por escrito. **Orden:** producto, lote y cantidad. **Registro de lote:** copia vigente, sin llenar. **Punzones:** inspeccionados, con su hoja de vida.'],
        ['Actividades', '1. Despejar y verificar la línea, con registro. 2. Montar y ajustar. 3. Comprimir. 4. Controlar en proceso. 5. Limpiar. 6. Entregar y conciliar cantidades.'],
        ['Controles en proceso', 'Peso, cada 15 minutos. Dureza y espesor, cada 30. Friabilidad, al inicio, en la mitad y al final. Fuera del límite: se detiene, se separa lo hecho desde el último control bueno y se avisa.'],
        ['Salidas y su condición', '**Tabletas a granel:** rotuladas y dentro de los límites. **Registro de lote:** completo y firmado en el momento. **Residuos:** pesados y conciliados.'],
        ['Quién recibe', 'Recubrimiento o empaque. Control de calidad recibe las muestras.'],
        ['Recursos', 'Tableteadora calificada, balanza y durómetro calibrados, dos operarios con entrenamiento vigente, área con humedad controlada.'],
        ['Riesgos y respuesta', '**Polvo pegado al punzón:** revisión visual en cada control. **Mezcla con el producto anterior:** despeje con doble verificación. **Granulado muy húmedo:** no se recibe; aviso a granulación en una hora.'],
        ['Indicadores', 'Lotes con ajuste de peso fuera de plan, sobre lotes comprimidos. Horas de paro no programado, sobre horas programadas.'],
        ['Documentos y versión', 'Procedimiento de compresión, de limpieza y de despeje; formato de punzones. Versión 2. Cambio: se incorpora la libreta de punzones.'],
      ],
      nota: 'Los tiempos y límites son inventados. Los tuyos salen del registro maestro aprobado de cada producto.',
      fuente: 'ejemplo nuestro, hecho para la clase. El despeje registrado y los controles anotados en el momento los exige la Resolución 1160 [2].',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Tres frases vagas y cómo se arreglan',
      alt: 'Una condición se arregla cuando dice qué se mide, contra qué límite y quién lo confirma.',
      columnas: ['Dice', 'Debería decir', 'Qué cambió'],
      filas: [
        ['«Granulado en buen estado»', '«Granulado con humedad dentro del límite y resultado escrito»', 'Se puede medir'],
        ['«Controlar el peso con frecuencia»', '«Pesar cada 15 minutos; si se sale, detener y separar»', 'Dice cuándo y qué hacer'],
        ['«Responsable: producción»', '«Dueño: jefatura de compresión; puede detener la máquina»', 'Hay un nombre y una autoridad'],
      ],
      fuente: 'ejemplos nuestros.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'Si nadie la corrige, nadie la usa',
      texto: 'Mira la fecha de la última versión. Una caracterización que lleva cuatro años igual, en una planta que cambió de equipos, describe una empresa que ya no existe.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'El mapa de un laboratorio muestra una línea recta, de compras a despacho. ¿Qué le falta con más urgencia?',
      opciones: [
        { texto: 'Los nombres de los jefes de cada área, para saber a quién llamar.', correcta: false, retro: 'Eso lo cuenta el organigrama. En el mapa interesan los procesos y cómo se conectan.' },
        { texto: 'Los caminos de regreso para rechazos, quejas y desviaciones.', correcta: true, retro: 'Una línea recta describe el día en que todo sale bien. Los regresos muestran cómo se entera el sistema de que algo falló.' },
        { texto: 'Más detalle de cada etapa, con sus equipos y sus tiempos.', correcta: false, retro: 'El detalle va en la caracterización. En el mapa estorba, porque deja de caber en una mirada.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Alguien pega en la pared un papelito que dice «calibrar la balanza». ¿Dónde lo pones?',
      opciones: [
        { texto: 'Como proceso propio, porque una balanza mal calibrada afecta todo.', correcta: false, retro: 'Que sea importante no lo vuelve proceso. Muchas actividades son críticas y siguen siendo actividades.' },
        { texto: 'Fuera del mapa, porque es un asunto del proveedor de calibración.', correcta: false, retro: 'Aunque la haga un tercero, la empresa responde por ella. Debe aparecer en algún proceso.' },
        { texto: 'Dentro del proceso que cuida los equipos, como una actividad.', correcta: true, retro: 'Su resultado lo usa ese mismo proceso para mantener los equipos aptos. Aparece en su caracterización.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'La ficha dice que dos personas verifican el despeje. En planta ves que firma la misma persona dos veces. ¿Qué haces?',
      opciones: [
        { texto: 'Cambias la ficha para que diga una persona, que es lo que ocurre.', correcta: false, retro: 'No toda diferencia se arregla cambiando el papel. La segunda mirada estaba ahí para evitar una mezcla.' },
        { texto: 'Averiguas por qué ocurre, y lo tratas como desviación.', correcta: true, retro: 'Quizá falta gente en ese turno. La diferencia entre lo escrito y lo hecho se registra, se investiga y luego se decide.' },
        { texto: 'Le recuerdas a la persona el procedimiento y sigues la visita.', correcta: false, retro: 'Si vuelve a estar sola mañana, firmará dos veces otra vez. Falta entender la causa y dejarlo escrito.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Mira el resto del sistema', texto: 'La caracterización vive dentro de un sistema más grande. Aquí ves las otras piezas y cómo se conectan.', boton: 'Leer el artículo', ruta: '/articulos/como-empezar-en-gestion-de-calidad' },
    { titulo: 'Comprueba lo aprendido', texto: 'El examen de calidad farmacéutica incluye documentación, controles y responsabilidades. Cada respuesta viene explicada.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'De una ficha pobre a una que sirve',
    enunciado: 'La primera versión de la caracterización de compresión en Soacha tenía cinco líneas. Objetivo: comprimir. Entrada: granulado. Salida: tabletas. Responsable: producción. Indicador: tabletas fabricadas. ¿Cómo la mejoras?',
    pasos: [
      { titulo: 'Escribe para qué existe', accion: 'Cambias «comprimir» por «convertir el granulado liberado en tabletas que cumplan peso, dureza, espesor y friabilidad».', porque: 'El objetivo dice cuándo el proceso lo hizo bien. El verbo solo dice que trabajó.' },
      { titulo: 'Pon los límites', accion: 'Empieza al recibir el granulado con resultado escrito. Termina al entregar tabletas identificadas.', porque: 'Con ese comienzo, nadie llena la tolva mientras el resultado «ya casi está».' },
      { titulo: 'Dale condición a cada entrada y salida', accion: 'Agregas humedad y tamaño al granulado, y rótulo y límites a las tabletas.', porque: 'Una condición medible le da derecho al proceso a rechazar lo que llega mal.' },
      { titulo: 'Nombra al dueño y su autoridad', accion: 'Jefatura de compresión, que puede detener la máquina y rechazar un granulado.', porque: '«Producción» son cuarenta personas. Cuando responden cuarenta, no responde nadie.' },
      { titulo: 'Cambia el indicador', accion: 'Dejas de contar tabletas fabricadas. Mides lotes con ajuste de peso fuera de plan, sobre lotes comprimidos.', porque: 'Fabricar mucho no significa fabricar bien. El nuevo indicador avisa cuando el proceso se está moviendo.' },
    ],
    conclusion: 'La ficha pasó de describir una máquina a describir un compromiso: qué recibe, qué promete y quién responde. La versión completa es la tabla de la sección 4.',
  },
  practica: {
    titulo: 'Caracteriza el acondicionamiento', objetivo: [2, 3],
    enunciado: 'En la misma planta, acondicionamiento toma las tabletas, las mete en blísteres y luego en cajas con su prospecto. Hace un mes apareció una caja con el prospecto de otro producto. La ficha actual dice: «Objetivo: empacar. Entradas: tabletas y material. Salidas: cajas. Responsable: el turno».',
    preguntas: [
      'Escribe el objetivo y el alcance.',
      'Describe dos entradas y una salida con su condición.',
      'Agrega el control que habría detectado el prospecto equivocado y nombra un dueño con su autoridad.',
    ],
    pistas: [
      'El objetivo debe decir cuándo una caja está bien, no solo que existe.',
      'Los prospectos se cuentan: cuántos entran, cuántos se usan, cuántos sobran.',
      'Recuerda qué se verifica antes de empezar cualquier etapa.',
    ],
    solucion: [
      '**Objetivo.** Entregar cajas con el producto, el lote, la fecha y el prospecto correctos. **Alcance.** Desde que recibe tabletas y material de empaque aprobados, hasta que entrega cajas en cuarentena.',
      '**Entradas.** Tabletas a granel, identificadas y aprobadas. Prospectos del producto y la versión vigentes, contados y firmados al recibirlos. **Salida.** Cajas completas, con cantidades conciliadas.',
      '**Control.** Despeje de línea registrado antes de empezar, que busca prospectos del producto anterior [2]. Y conciliación al final: si entraron 10.000 y se usaron 9.980, tienen que aparecer 20.',
      '**Dueño.** Jefatura de acondicionamiento, que puede detener la línea y retener el lote si la cuenta no cierra. «El turno» cambia cada ocho horas y no puede responder.',
    ],
  },
  caso: {
    titulo: 'La consultora ofrece treinta fichas', objetivo: [3, 4],
    contexto: 'Se acerca una inspección. Una consultora le ofrece al laboratorio de Soacha treinta caracterizaciones «listas para firmar» en diez días. Son plantillas de otra empresa de tabletas, con el logo cambiado. El gerente está tentado. Bibiana y su equipo han terminado cuatro.',
    pregunta: '¿Qué recomiendas?',
    opciones: [
      { texto: 'Aceptar las treinta y corregirlas con calma después de la inspección.', correcta: false, retro: 'Hasta entonces habrá treinta documentos firmados que no describen lo que se hace. Cada uno es una diferencia por explicar.' },
      { texto: 'Priorizar los procesos de mayor riesgo y escribirlos con quienes los hacen.', correcta: true, retro: 'Menos fichas y verdaderas. Se puede mostrar un plan con fechas para las demás. Lo que Q10 pide es proporcional al tamaño y a la complejidad [1].' },
      { texto: 'Aceptarlas y capacitar a la planta para que trabaje como dicen las fichas.', correcta: false, retro: 'Cambiar la forma de fabricar para que calce con un papel ajeno introduce riesgos nuevos sin haberlos evaluado.' },
      { texto: 'No mostrar ninguna, para no llamar la atención sobre las que faltan.', correcta: false, retro: 'Ocultar el avance no ayuda. Cuatro fichas buenas y un plan honesto dicen más que un silencio.' },
    ],
  },
  errores: [
    { error: 'Presentar el organigrama como mapa de procesos.', correccion: 'El mapa sigue al producto y muestra los regresos. Pruébalo con un lote rechazado.' },
    { error: 'Llenar el mapa de actividades pequeñas.', correccion: 'Pide resultado propio, alguien que lo espere y un dueño posible. Lo demás va en la caracterización.' },
    { error: 'Escribir condiciones como «adecuado» o «en buen estado».', correccion: 'Di qué se mide, contra qué límite y quién lo confirma.' },
    { error: 'Escribir la ficha sin ir a la planta.', correccion: 'Léela frente al proceso, línea por línea. Lo que no coincide es lo más valioso que vas a encontrar.' },
    { error: 'Creer que la norma obliga a dividir en estratégicos, misionales y apoyo.', correccion: 'Es una costumbre útil. La Resolución 1160 exige procesos definidos y revisados [2], no esos nombres.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cómo pruebas en un minuto si un mapa sirve?', respuesta: 'Sigues un producto rechazado. Si el dibujo no muestra por dónde vuelve y quién se entera, le falta la mitad.' },
    { objetivo: 2, pregunta: '¿Qué tres filtros separan un proceso de una actividad?', respuesta: 'Tiene resultado propio, alguien distinto lo espera y una persona puede responder por él completo.' },
    { objetivo: 3, pregunta: '¿Qué dos cosas define el alcance?', respuesta: 'El hecho que abre el proceso y el hecho que lo cierra.' },
    { objetivo: 3, pregunta: '«Responsable: producción». ¿Qué le falta?', respuesta: 'Un cargo o nombre concreto y la autoridad que tiene, por ejemplo detener la máquina.' },
    { objetivo: 3, pregunta: 'Antes de comprimir un nuevo producto, ¿qué verificación exige la norma colombiana y qué debe quedar?', respuesta: 'El despeje de línea: nada del producto anterior y equipo limpio. Debe quedar registrado.' },
    { objetivo: 4, pregunta: 'Lo escrito y lo que ves en planta no coinciden. ¿Qué se cambia?', respuesta: 'Depende de la causa. A veces el documento, a veces la práctica. Primero se registra y se investiga.' },
  ],
  resumen: [
    'El **mapa** muestra por dónde camina el producto y por dónde vuelve lo que falla. Cabe en una página.',
    'Es **proceso** si tiene resultado propio, alguien lo espera y una persona responde por él.',
    'La **caracterización** dice límites, condiciones medibles, controles, riesgos, indicadores y dueño con autoridad.',
    'Los nombres «estratégico, misional y de apoyo» son **costumbre**. El despeje de línea registrado es **obligación**.',
    'La ficha se prueba **leyéndola en la planta**, y se actualiza cuando algo cambia.',
  ],
  referencias: [
    Q10('Numerales 1.7, 1.8 y 2.7'),
    R1160('Anexo 1, numerales 2.1, 15.25 a 15.27 y 16.9'),
    QA('Sección 3, pregunta 2'),
    R1403('Artículo 17'),
    BAHLMANN,
    ISO_USO,
  ],
  keywords: ['mapa de procesos', 'caracterización de procesos', 'laboratorio farmacéutico', 'compresión de tabletas', 'despeje de línea', 'dueño del proceso', 'ejemplo de caracterización'],
};
