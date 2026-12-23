/**
 * Clase 21. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído en lo que se cita: ICH Q9(R1), secciones 2, 4, 5 y 6; ICH Q10, sección 1.6;
 * OMS TRS 981, Anexo 2; Resolución 1160 de 2016, Anexo 1 y Anexo 2.
 *
 * Los datos del brote de 2012 en Estados Unidos están tomados del resumen y del texto
 * del artículo de Smith y colaboradores, abierto completo en PMC: 3.150 inyecciones,
 * 153 casos de meningitis o accidente cerebrovascular y 124 muertes evitadas, con una
 * letalidad a 60 días del 28 por ciento antes del 4 de octubre y del 5 por ciento después.
 *
 * La planta de Zarzal, sus productos y sus personas son inventados. Los puntajes del
 * ejemplo y de la práctica son un ejemplo: las escalas las decide cada empresa.
 * Comprobados con /tmp/claude-0/s/420642701064/scratchpad/rie4/cuentas21.py.
 */
import { Q9, Q10, R1160, TRS981, SMITH, RENFROW, HE } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: dónde se aplica la QRM en una operación farmacéutica',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Bienvenida, bienvenido. Empieza la unidad aplicada del Curso de Gestión de Riesgos en la Calidad Farmacéutica. Hasta aquí vimos el lenguaje y las herramientas. Ahora vamos a caminar una planta completa, de la bodega al despacho, y a señalar con el dedo dónde se decide de verdad con riesgo. Trae papel: al final vas a priorizar tu propia operación.' },
  objetivo: 'El objetivo de esta clase es que ubiques los puntos de una operación farmacéutica donde la gestión de riesgos cambia una decisión, y que sepas por cuál empezar cuando no alcanza el tiempo para todos.',
  gancho: {
    titulo: 'Cuarenta cosas y seis meses',
    texto: 'Yeimy es la directora técnica de una planta pequeña en Zarzal, Valle del Cauca. Fabrican jarabes, cremas y un polvo para reconstituir. La auditoría interna le dejó una lista de cuarenta hallazgos y la gerencia le dio seis meses. Olinto, el jefe de producción, propone lo más fácil: empezar por los que se arreglan con un formato nuevo. Yeimy duda. Sabe que si dedica el semestre a los formatos, el riesgo real seguirá donde estaba. ¿Por dónde se empieza cuando todo parece urgente?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/area-calidad.webp', ancho: 820, alto: 815,
      alt: 'Dos profesionales con bata revisan documentos y equipos en un área de calidad de un laboratorio farmacéutico.',
      pie: 'Una operación farmacéutica tiene decenas de puntos donde se decide. La gestión de riesgos sirve para saber en cuáles vale la pena gastar la energía del equipo.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/raices-nerviosas-tras-una-inyeccion-contaminada.webp', ancho: 750, alto: 419,
      alt: 'Fotografía tomada durante una cirugía de la zona lumbar. Se ven raíces nerviosas blanquecinas, hinchadas y pegadas entre sí, señaladas con una flecha.',
      pie: 'Raíces nerviosas hinchadas y adheridas entre sí, vistas durante una cirugía en Estados Unidos. El paciente había recibido una inyección de un corticoide contaminado con un hongo y volvió a infectarse años después [2].',
      credito: { fuente: 'Renfrow JJ, Frenkel MB, Hsu W. Emerg Infect Dis. 2017;23(3):552–3, figura 1', url: 'https://doi.org/10.3201/eid2303.161334', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/hongo-ambiental-en-cultivo-y-sus-conidios.webp', ancho: 463, alto: 212,
      alt: 'A la izquierda, una caja de cultivo con un hongo filamentoso gris. A la derecha, decenas de esporas alargadas y curvas vistas al microscopio.',
      pie: 'El mismo género de hongo, crecido en el laboratorio y visto al microscopio. Sus esporas viajan en el polvo y en el aire. Nada en ellas avisa: por eso el control está en la planta, no en el ojo de quien inyecta [4].',
      credito: { fuente: 'He K, Zhao C, Zhang M, et al. J Fungi (Basel). 2023;9(2):177, figura 1', url: 'https://doi.org/10.3390/jof9020177', licencia: 'CC BY 4.0', cambios: 'recorte de la figura original' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si tuvieras que señalar un solo punto de tu operación donde un error llega al paciente sin filtro, ¿cuál sería?',
      respuesta: 'Casi siempre es un punto donde no hay una prueba posterior que lo atrape. Un cambio mal evaluado o una limpieza incompleta pueden pasar los controles de rutina.',
    },
    {
      pregunta: '¿Gestionar riesgos significa hacer una matriz de todo lo que hace la planta?',
      respuesta: 'No. Significa escoger dónde vale la pena mirar con cuidado y dejar el resto con el control de siempre. La guía ICH Q9 pide ajustar el esfuerzo al riesgo.',
    },
  ],
  objetivos: [
    'Ubicar los siete frentes de una operación farmacéutica donde la gestión de riesgos cambia una decisión.',
    'Distinguir una decisión de alto impacto de una tarea administrativa urgente.',
    'Priorizar una lista de hallazgos con un puntaje propio y defender el orden escogido.',
    'Explicar con un caso real por qué el daño se concentra en pocos puntos de la cadena.',
  ],
  conceptos: [
    { icono: 'Map', termino: 'Alcance de la aplicación', definicion: 'La parte de la operación que vas a mirar con herramientas de riesgo. La guía ICH Q9 recomienda definirlo antes de empezar, porque de él dependen el equipo y el tiempo [1].' },
    { icono: 'Scale', termino: 'Grado de formalidad', definicion: 'Cuánto aparato se usa para decidir. Puede ir desde una conversación registrada hasta un estudio con equipo multidisciplinario. La versión revisada de la guía lo presenta como un abanico, no como dos cajones [1].' },
    { icono: 'Target', termino: 'Decisión basada en riesgo', definicion: 'La que cambia según el daño posible para el paciente. Si el resultado es el mismo pase lo que pase, no hay decisión que tomar.' },
    { icono: 'Factory', termino: 'Operación farmacéutica', definicion: 'Todo lo que ocurre entre el proveedor y el paciente: compras, fabricación, limpieza, control, liberación, almacenamiento y distribución.' },
    { icono: 'ShieldAlert', termino: 'Punto sin red', definicion: 'Un paso cuyo error no lo detecta ningún control posterior. Ahí el riesgo llega entero al producto.' },
  ],
  mapa: {
    centro: 'Dónde se aplica la gestión de riesgos',
    ramas: [
      { titulo: 'Antes de fabricar', icono: 'Truck', nodos: ['Proveedores', 'Fabricantes por contrato', 'Materiales'] },
      { titulo: 'Mientras se fabrica', icono: 'Factory', nodos: ['Contaminación cruzada', 'Calificación y validación', 'Desviaciones'] },
      { titulo: 'Cuando algo cambia', icono: 'RefreshCw', nodos: ['Control de cambios', 'Clasificación regulatoria'] },
      { titulo: 'Después de liberar', icono: 'Thermometer', nodos: ['Almacenamiento', 'Cadena de frío', 'Transporte'] },
      { titulo: 'Sobre todo lo anterior', icono: 'Database', nodos: ['Integridad de datos', 'Registros', 'Decisiones trazables'] },
    ],
  },
  secciones: [
    {
      titulo: 'La planta no es un tablero uniforme',
      parrafos: [
        'Yeimy pegó un plano de la planta en la pared. Marcó con azul los cuarenta hallazgos. Las marcas quedaron repartidas por todos lados, como pecas. Vistas así, todas pesaban igual.',
        'Entonces cambió la pregunta. En vez de «dónde está el hallazgo», escribió «qué pasa si esto falla y nadie lo nota». De las cuarenta marcas, seis quedaron en rojo.',
        'La guía ICH Q9 dice algo parecido con otras palabras. Pide que el esfuerzo, la formalidad y la documentación de la gestión de riesgos sean proporcionales al nivel de riesgo [1]. No pide tratar todo igual. Pide escoger.',
        'La versión revisada de 2023 insistió en un punto que suele perderse. La formalidad no es un interruptor de dos posiciones. Es un abanico que va desde una decisión rápida y registrada hasta un estudio largo con varias áreas sentadas a la mesa [1].',
        'Olinto lo entendió con una comparación de su casa. Él no revisa el gas con la misma frecuencia con que revisa las bombillas. No porque las bombillas no importen. Porque una fuga de gas no avisa y una bombilla fundida se ve de inmediato.',
        'Esa es la diferencia que vale la pena aprender a ver en una planta. Hay fallas que gritan y fallas que callan. Las que gritan se corrigen solas, porque alguien se queja. Las que callan necesitan que alguien vaya a buscarlas.',
      ],
    },
    {
      titulo: 'Siete frentes y una pregunta para cada uno',
      parrafos: [
        'Esta unidad recorre siete frentes. En cada uno hay una decisión que se toma con riesgo, y en cada uno vas a resolver un caso completo.',
        'No son frentes escogidos al azar. La guía ICH Q9 nombra, entre los usos de la gestión de riesgos, la calificación de equipos e instalaciones, el control de cambios, la gestión de desviaciones, la selección de proveedores, el almacenamiento y la distribución [1]. Son los mismos sitios donde la norma colombiana pide evaluar riesgos antes de decidir.',
        'El primero es la **contaminación cruzada**. La pregunta es cuánto residuo de un producto puede quedar antes de que el siguiente deje de ser seguro. Ahí entran los límites basados en salud.',
        'El segundo es la **calificación y la validación**. La pregunta es qué hay que demostrar con datos y qué basta con verificar, para no gastar meses en equipos que no tocan el producto.',
        'El tercero es el **control de cambios**. La pregunta es qué puedes implementar mañana, qué debes notificar y qué necesita permiso previo del INVIMA.',
        'El cuarto es la **gestión de desviaciones**. La pregunta es cómo se clasifica lo que pasó sin que la clasificación dependa del ánimo de quien la escribe.',
        'El quinto son los **proveedores y los fabricantes por contrato**. La pregunta es a quién auditas, con qué frecuencia y qué le exiges a cada quien.',
        'El sexto es la **cadena de frío**, el almacenamiento y la distribución. La pregunta es qué hacer cuando un registrador muestra que la temperatura se salió del rango.',
        'El séptimo es la **integridad de datos**. La pregunta es cómo sabes que el número que estás leyendo es el que salió del equipo.',
        'Hay una diferencia entre estos frentes y una matriz de riesgos de escritorio. En cada uno, al final, alguien firma algo. Libera un lote o lo retiene. Autoriza un cambio o lo detiene. Acepta un proveedor o lo rechaza. Si la evaluación no cambia esa firma, sobra.',
      ],
    },
    {
      titulo: 'Lo que cuesta equivocarse en un solo punto',
      parrafos: [
        'En 2012, en Estados Unidos, un establecimiento que preparaba medicamentos por encargo distribuyó viales de un corticoide inyectable contaminados con hongos ambientales. La contaminación no se veía. Los viales llegaron a consultorios de varios estados y se inyectaron en la columna de miles de personas.',
        'El Centro para el Control de Enfermedades y sus aliados estudiaron después qué había cambiado la reacción pública. Estimaron que las medidas tomadas evitaron **3.150 inyecciones**, **153 casos** de meningitis o accidente cerebrovascular y **124 muertes** [3].',
        'Hay otro dato en ese estudio que vale la pena guardar. Entre quienes recibieron el diagnóstico antes de que el brote se hiciera público, la letalidad a sesenta días fue del **28 por ciento**. Entre quienes lo recibieron después, fue del **5 por ciento** [3]. La misma enfermedad, encontrada a tiempo.',
        'Y el daño siguió durante años. En 2015, un hospital de Carolina del Norte operó de nuevo a un paciente de ese brote por un absceso dentro del canal medular. La imagen de esta clase es de esa cirugía [2].',
        'Lo que falló no fue un formato. Fue el control del ambiente donde se preparaba un producto estéril. Un punto sin red: ningún control posterior iba a atrapar unas esporas que nadie puede ver.',
      ],
    },
    {
      titulo: 'Cómo priorizar cuando todo parece urgente',
      parrafos: [
        'Yeimy armó una tabla con tres columnas. Qué tan grave sería el daño al paciente. Qué tan probable es que ocurra. Y qué tan difícil es darse cuenta a tiempo.',
        'Le puso números del 1 al 5 a cada columna y los multiplicó. Las escalas no vienen de ninguna norma. Las escogió ella con su equipo, y eso está bien siempre que queden escritas y se usen igual para todos los temas [5].',
        'El resultado la sorprendió solo a medias. La limpieza entre dos productos que comparten el mismo tanque quedó de primera. El polvo para reconstituir, que es el producto más delicado, apareció dos veces entre los primeros cinco.',
        'Los hallazgos de formatos quedaron en los últimos puestos. No desaparecieron: quedaron agrupados en un solo frente de trabajo documental, con una persona asignada y una fecha.',
        'Olinto hizo la objeción que siempre aparece: «la auditoría va a mirar primero lo fácil de ver». Puede ser. Pero la Resolución 1160 pide, con todas sus letras, evaluar los riesgos antes de autorizar un retrabajo o la recuperación de un lote, y pide que los sitios de monitoreo ambiental salgan de un estudio formal de análisis de riesgo [6]. Esos dos temas estaban entre los seis rojos.',
      ],
    },
    {
      titulo: 'La regla que Yeimy pegó en la pared',
      parrafos: [
        'Al final del primer mes, el equipo tenía una regla de tres líneas para decidir dónde aplicar el esfuerzo grande.',
        'Primera: si el error llega al paciente sin que ningún control lo detenga, se mira con cuidado. Siempre.',
        'Segunda: si el error se detecta en el siguiente paso y hay cómo corregirlo, basta con el control de rutina y una nota.',
        'Tercera: si no sabes en cuál de los dos grupos está, trátalo como del primero hasta que alguien lo demuestre. La guía de la Organización Mundial de la Salud recuerda que la incertidumbre es parte del problema, no una excusa para saltárselo [5].',
        'La guía ICH Q10 lo dice desde el otro lado: la gestión de riesgos no es un procedimiento aparte, sino algo que atraviesa el sistema de calidad y lo ayuda a decidir [7]. Esa es la idea de la unidad que empieza. Siete frentes, siete decisiones, la misma forma de pensar.',
        'Seis meses después, la planta de Zarzal no había cerrado los cuarenta hallazgos. Había cerrado treinta y uno, incluidos los seis rojos. Y los nueve que faltaban estaban en una lista con nombre y fecha, no en un cajón.',
        'Yeimy guardó el plano con las marcas azules y las seis rojas. Le sirvió más de una vez. Cuando llegaba un tema nuevo, lo primero que hacía era preguntarse en qué parte del plano caía y si ahí había una red debajo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Los siete frentes de la unidad y qué se decide en cada uno',
      alt: 'Tabla con los siete frentes de la unidad: contaminación cruzada, calificación y validación, control de cambios, desviaciones, proveedores, cadena de frío e integridad de datos, con la decisión típica y quién suele participar.',
      columnas: ['Frente', 'La decisión que se toma', 'Quién suele estar'],
      filas: [
        ['Contaminación cruzada', 'Cuánto residuo se acepta antes de liberar el equipo', 'Calidad, producción, toxicología'],
        ['Calificación y validación', 'Qué se demuestra con datos y qué se verifica', 'Ingeniería, calidad, producción'],
        ['Control de cambios', 'Implementar ya, notificar o pedir permiso previo', 'Regulatoria, calidad, desarrollo'],
        ['Desviaciones', 'Qué tan grave es y qué lotes toca', 'Calidad, producción'],
        ['Proveedores y contratos', 'A quién se audita y con qué frecuencia', 'Compras, calidad'],
        ['Cadena de frío y almacenamiento', 'Qué hacer con un producto que salió de rango', 'Logística, calidad, técnico'],
        ['Integridad de datos', 'Si el dato que sustenta la liberación es confiable', 'Laboratorio, informática, calidad'],
      ],
      nota: 'Las áreas que participan son las habituales en una planta mediana. Cada empresa define las suyas.',
      fuente: 'Temario de la unidad y guía ICH Q9(R1) [1].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'El daño no se reparte parejo',
      texto: 'En el brote de 2012 por un corticoide contaminado, las medidas de salud pública evitaron 3.150 inyecciones, 153 casos y 124 muertes. La letalidad a 60 días bajó del 28 por ciento al 5 por ciento cuando el diagnóstico llegó después de hacerse público el brote [3]. Un solo punto de la cadena concentró todo el daño.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: '¿Este tema merece una evaluación formal?',
      alt: 'Tres preguntas en orden: si el error llega al paciente sin control posterior, va a evaluación formal; si se detecta después, basta el control de rutina; si no se sabe, se trata como del primer grupo.',
      preguntas: [
        {
          pregunta: '¿Un error aquí puede llegar al paciente sin que ningún control lo detecte?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Evaluación formal, con equipo y documento. Es un punto sin red.', tono: 'alto' },
            { cuando: 'No, hay un control después', hacer: 'Pasa a la siguiente pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Ese control posterior está demostrado y se hace siempre?',
          respuestas: [
            { cuando: 'Sí, con datos', hacer: 'Control de rutina y una nota corta. No hace falta más aparato.', tono: 'bien' },
            { cuando: 'Se hace casi siempre', hacer: 'Pasa a la última pregunta.', tono: 'alerta', sigue: true },
          ],
        },
        {
          pregunta: '¿Sabes qué tan seguido falla ese control?',
          respuestas: [
            { cuando: 'No lo sé', hacer: 'Trátalo como punto sin red mientras lo averiguas.', tono: 'alto' },
            { cuando: 'Sí, y falla poco', hacer: 'Déjalo en vigilancia y revísalo en la próxima revisión anual.', tono: 'normal' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Según la guía ICH Q9, ¿de qué depende cuánta formalidad le pones a una evaluación de riesgos?',
      opciones: [
        { texto: 'Del tamaño de la empresa y del número de personas disponibles.', correcta: false, retro: 'El tamaño influye en cómo te organizas, pero la guía ata la formalidad al riesgo, no a la nómina.' },
        { texto: 'Del nivel de riesgo: el esfuerzo y la documentación deben ser proporcionales.', correcta: true, retro: 'Exacto. Y la versión revisada aclara que la formalidad es un abanico, no dos opciones.' },
        { texto: 'De si el tema aparece o no en la última auditoría recibida.', correcta: false, retro: 'Una auditoría ayuda a ver puntos ciegos, pero no define cuánto aparato merece cada decisión.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'En la lista de Yeimy hay dos pendientes. Uno: faltan firmas en veinte formatos de limpieza del mes pasado. Dos: nadie ha verificado si el enjuague del tanque arrastra el jarabe anterior. ¿Cuál va primero?',
      opciones: [
        { texto: 'Las firmas que faltan, porque son un incumplimiento documental evidente, visible en cualquier auditoría y rápido de cerrar.', correcta: false, retro: 'Cerrarlo es rápido, y por eso conviene asignarlo. Pero el riesgo para el paciente sigue intacto.' },
        { texto: 'El enjuague del tanque, porque el residuo pasa al siguiente producto sin control.', correcta: true, retro: 'Así es. Es un punto sin red. Las firmas entran en el frente documental, con responsable y fecha.' },
        { texto: 'Los dos al mismo tiempo, repartiendo el equipo en dos mitades para avanzar parejo en ambos frentes.', correcta: false, retro: 'Suena justo y rinde poco. Priorizar es decidir qué va primero, no partir el equipo en dos.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: '¿Quieres el panorama completo antes de seguir?', texto: 'Este artículo resume para qué sirve la gestión de riesgos en calidad y cómo encaja en el sistema.', boton: 'Leer el panorama', ruta: '/articulos/gestion-de-riesgos-en-calidad' },
    { titulo: '¿Cuánto sabes de calidad farmacéutica?', texto: 'Resuelve el examen y usa el resultado para decidir qué temas de esta unidad te conviene repasar.', boton: 'Medir lo que sé', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Los cinco primeros de la lista de Zarzal',
    enunciado: 'Yeimy tiene que ordenar cinco pendientes. Usa tres escalas de 1 a 5: gravedad del daño al paciente, probabilidad de que ocurra y dificultad para detectarlo. Multiplica las tres. Los números son un ejemplo y las escalas las definió su equipo.',
    pasos: [
      { titulo: 'Escribir las escalas antes de puntuar', accion: 'Deja por escrito qué significa cada número. Gravedad 5 es daño irreversible; gravedad 1 es un defecto que solo molesta.', porque: 'Si las escalas se definen después de ver los resultados, el puntaje se acomoda a lo que ya se quería hacer.' },
      { titulo: 'Puntuar el enjuague del tanque compartido', accion: 'Gravedad 5, probabilidad 3, dificultad para detectar 4. Cinco por tres por cuatro da 60.', porque: 'El residuo del jarabe anterior no se ve y no hay una prueba de rutina que lo busque en el siguiente lote.' },
      { titulo: 'Puntuar los otros cuatro', accion: 'Monitoreo ambiental del polvo: cinco por dos por cinco, 50. Cadena de frío de un producto: cuatro por tres por tres, 36. Control de cambios sin clasificar: tres por cuatro por tres, 36. Firmas faltantes: dos por cinco por uno, 10.', porque: 'La misma cuenta para todos permite comparar temas que no se parecen en nada.' },
      { titulo: 'Mirar los empates con la gravedad en la mano', accion: 'La cadena de frío y el control de cambios empatan en 36. Yeimy pone primero la cadena de frío, que tiene gravedad 4 frente a 3.', porque: 'Cuando el producto del puntaje empata, decide la columna que más pesa para el paciente.' },
    ],
    conclusion: 'El orden queda así: enjuague del tanque con 60, monitoreo ambiental con 50, cadena de frío con 36, control de cambios con 36 y firmas con 10. Las firmas no se abandonan: pasan al frente documental con responsable y fecha.',
  },
  practica: {
    titulo: 'Ordena cuatro pendientes de otra planta', objetivo: 3,
    enunciado: 'En una planta de cremas hay cuatro pendientes. A) El agua purificada no tiene puntos de muestreo definidos por un estudio. B) El procedimiento de despacho cita una versión vieja de un formato. C) Dos cremas con principios activos distintos se fabrican en el mismo mezclador sin un límite de residuo calculado. D) Los registros de temperatura de la bodega se imprimen, pero nadie los firma. Usa las mismas tres escalas de 1 a 5 del ejemplo.',
    preguntas: [
      '¿Cuál de los cuatro es un punto sin red y por qué?',
      '¿Qué puntaje le das a cada uno y en qué orden quedan?',
      '¿Cuál resolverías con una conversación registrada y sin estudio formal?',
    ],
    pistas: [
      'Pregúntate en cada uno si existe una prueba posterior que atrape el error antes de que salga el producto.',
      'Un procedimiento que cita una versión vieja puede ser grave o trivial. Depende de si el contenido cambió.',
      'La dificultad para detectar no mide lo molesto que es el tema. Mide si alguien se daría cuenta a tiempo.',
    ],
    solucion: [
      '**Punto sin red:** la C. El residuo de una crema en la siguiente no lo busca ningún control de rutina, y el paciente se lo aplica.',
      '**Puntajes de ejemplo:** C vale cinco por tres por cuatro, 60. A vale cuatro por tres por cuatro, 48. D vale tres por tres por dos, 18. B vale dos por tres por uno, 6.',
      '**Orden:** C, A, D y B. Los dos primeros merecen estudio formal con equipo.',
      '**Con conversación registrada:** la B. Se compara la versión vieja con la nueva. Si el contenido no cambió, se corrige la cita y se deja la nota. Si cambió, sube de categoría.',
    ],
  },
  caso: {
    titulo: 'La visita es en tres semanas', objetivo: 2,
    contexto: 'La gerencia de la planta de Zarzal se entera de que habrá una visita de certificación en tres semanas. Pide suspender el trabajo sobre el enjuague del tanque y dedicar el equipo a ordenar carpetas, firmas y versiones de procedimientos. Argumenta que eso es lo que se ve en una visita.',
    pregunta: '¿Qué propone Yeimy?',
    opciones: [
      { texto: 'Mantener el enjuague en marcha y ordenar los documentos con un grupo aparte.', correcta: true, retro: 'Es lo razonable. El estudio en marcha es evidencia de que la planta decide con riesgo, y además cierra un punto sin red.' },
      { texto: 'Suspender el estudio del enjuague, porque un hallazgo documental también genera observaciones y es mucho más fácil de cerrar en tres semanas.', correcta: false, retro: 'Cerrar lo fácil deja intacto lo que puede dañar a un paciente, y el INVIMA analiza el riesgo de cada hallazgo antes de dar el concepto.' },
      { texto: 'Suspender todo y preparar respuestas para las preguntas más probables de la visita.', correcta: false, retro: 'Ensayar respuestas no cambia el estado de la planta. La visita pregunta por hechos y por registros.' },
      { texto: 'Pedir que aplacen la visita hasta terminar los cuarenta hallazgos.', correcta: false, retro: 'Una planta nunca tiene la lista en cero. Lo que se evalúa es si sabe en qué orden la está cerrando.' },
    ],
  },
  errores: [
    { error: 'Tratar los cuarenta hallazgos como si pesaran lo mismo.', correccion: 'Pregunta en cada uno qué pasa si falla y nadie lo nota. Eso separa lo urgente de lo que solo es visible.' },
    { error: 'Usar la misma formalidad para todo, o no usar ninguna.', correccion: 'La guía ICH Q9 pide esfuerzo proporcional al riesgo, y la revisión de 2023 aclara que la formalidad es un abanico [1].' },
    { error: 'Definir las escalas después de ver los puntajes.', correccion: 'Escríbelas antes. Si no, el número termina justificando la decisión que ya estaba tomada.' },
    { error: 'Decir que una escala de 1 a 5 viene de la norma.', correccion: 'Ninguna norma colombiana fija esas escalas. Las decide la empresa, y por eso deben quedar documentadas.' },
    { error: 'Dejar lo documental sin responsable porque es de bajo riesgo.', correccion: 'Bajo riesgo no es cero trabajo. Agrúpalo, asigna a alguien y ponle fecha.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué es un punto sin red en una operación farmacéutica?', respuesta: 'Un paso cuyo error no detecta ningún control posterior, de modo que el riesgo llega entero al producto y al paciente.' },
    { objetivo: 1, pregunta: 'Nombra tres de los siete frentes de esta unidad.', respuesta: 'Por ejemplo: contaminación cruzada, control de cambios y cadena de frío. También están validación, desviaciones, proveedores e integridad de datos.' },
    { objetivo: 2, pregunta: '¿Qué dice la guía ICH Q9 sobre el esfuerzo que se dedica a una evaluación de riesgos?', respuesta: 'Que el esfuerzo, la formalidad y la documentación sean proporcionales al nivel de riesgo.' },
    { objetivo: 3, pregunta: 'Si dos temas empatan en el puntaje, ¿cómo desempatas?', respuesta: 'Con la columna de gravedad para el paciente. Un empate aritmético no significa igual daño posible.' },
    { objetivo: 4, pregunta: '¿Qué mostró el estudio del brote de 2012 sobre el momento del diagnóstico?', respuesta: 'Que la letalidad a sesenta días pasó del 28 por ciento al 5 por ciento cuando el diagnóstico llegó después de hacerse público el brote.' },
    { objetivo: 4, pregunta: '¿Por qué el control del ambiente era decisivo en aquel caso?', respuesta: 'Porque las esporas no se ven ni se huelen, y ningún control posterior a la preparación iba a detectarlas antes de la inyección.' },
  ],
  resumen: [
    'La gestión de riesgos no se aplica igual en toda la planta: el esfuerzo va **proporcional al riesgo** [1].',
    'Busca los **puntos sin red**, donde el error llega al paciente sin control posterior.',
    'Esta unidad recorre **siete frentes**, con un caso y una decisión en cada uno.',
    'Las **escalas y los umbrales** los decide cada empresa. Escríbelos antes de puntuar.',
    'El brote de 2012 recuerda que el daño se concentra: **124 muertes evitadas** por actuar a tiempo [3].',
  ],
  referencias: [
    Q9('Secciones 2, 4, 5 y 6'),
    RENFROW,
    SMITH,
    HE,
    TRS981('Secciones 4 y 5'),
    R1160('Anexo 1, numerales 14.29 y 14.30; Anexo 2, numeral 4.7'),
    Q10('Sección 1.6'),
  ],
  keywords: [
    'gestión de riesgos en planta farmacéutica', 'dónde aplicar ICH Q9', 'priorizar hallazgos de auditoría', 'formalidad en gestión de riesgos',
    'puntos críticos operación farmacéutica', 'brote meningitis fúngica corticoide', 'análisis de riesgo Resolución 1160', 'escalas de riesgo propias',
  ],
};
