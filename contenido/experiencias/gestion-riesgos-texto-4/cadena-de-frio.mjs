/**
 * Clase 27. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído en el texto oficial descargado: Resolución 1160 de 2016, Anexo 1, numeral 12.16;
 * Anexo 3, numerales 12.29 a 12.31. Resolución 1403 de 2007, numerales sobre mantenimiento
 * de la cadena de frío y condiciones de transporte.
 * Leído en el texto oficial: ICH Q9(R1), Anexo II.5, sobre almacenamiento, transporte y
 * condiciones de distribución.
 *
 * Los datos de Nepal vienen del resumen del artículo de Gautam y colaboradores, consultado
 * en PubMed y abierto en PMC: 18.187 horas monitoreadas; 98,1 por ciento del tiempo entre 2 y
 * 8 grados en invierno y 97,4 en verano; 272,5 horas por debajo de 2 grados, el 1,5 por ciento,
 * con una ruta que llegó a 12,1 grados bajo cero; 155,0 horas por encima de 8 grados, el 0,9
 * por ciento; la temperatura cinética media se mantuvo en rango y los autores advierten que,
 * por estar ponderada hacia el calor, no confirma la integridad de la vacuna congelable.
 * La OMS recomienda que cada país haga un estudio de monitoreo de temperatura al menos cada
 * cinco años, según reporta ese mismo artículo.
 *
 * La bodega de Acacías, su producto y sus personas son inventadas. El presupuesto de 72 horas
 * fuera de rango es un ejemplo: ese dato sale de la estabilidad de cada producto.
 * Cuentas comprobadas con /tmp/claude-0/s/420642701064/scratchpad/rie4/cuentas27.py.
 */
import { R1160, R1403, Q9, GAUTAM } from './fuentes.mjs';

export default {
  titulo: 'Riesgos en la cadena de frío, el almacenamiento y la distribución',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Bienvenida, bienvenido a esta clase del Curso de Gestión de Riesgos en la Calidad Farmacéutica. Hoy salimos de la planta y seguimos el producto hasta donde se usa. Vamos a calcular una temperatura cinética media. Vamos a decidir qué hacer con una nevera que se salió de rango. Y vamos a ver por qué el frío de más puede ser peor que el calor.' },
  objetivo: 'El objetivo de esta clase es que sepas evaluar con datos una excursión de temperatura. También que sepas calcular una temperatura cinética media y decidir sobre el producto afectado.',
  gancho: {
    titulo: 'La nevera que marcó diez grados',
    texto: 'La bodega de Acacías, en el Meta, despacha a seis municipios del llano. El martes, un termorregistrador volvió de un recorrido con dos picos: 10,2 grados cerca del final del trayecto y 9,9 grados media hora después. Silvino, de logística, dice que fueron minutos y que el producto llegó frío al destino. Agustina, la química farmacéutica, no discute la sensación: pide el archivo del registrador y el dato acumulado del lote. La pregunta no es si hizo calor. Es cuánto calor lleva encima ese producto desde que salió de la planta.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicamentos.webp', ancho: 1920, alto: 815,
      alt: 'Cajas y blísteres de medicamentos organizados, listos para almacenamiento y distribución.',
      pie: 'Entre la planta y el paciente hay bodegas, camiones y neveras. Cada tramo tiene su propio riesgo y su propio registro.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/rutas-de-transporte-de-vacunas-en-nepal.webp', ancho: 1400, alto: 760,
      alt: 'Mapa de Nepal con las siete rutas de distribución de vacunas desde el almacén central hasta los puntos de servicio en cada provincia.',
      pie: 'Las siete rutas de distribución de vacunas estudiadas en Nepal, desde el almacén central hasta los puntos de servicio. El riesgo no se reparte igual entre rutas, y por eso se miden por separado [5].',
      credito: { fuente: 'Gautam A, Rayamajhi PJ, Lal BK, et al. Vaccines (Basel). 2026;14(10):837, figura 1', url: 'https://doi.org/10.3390/vaccines14100837', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/temperatura-registrada-en-un-traslado.webp', ancho: 1400, alto: 836,
      alt: 'Gráfico de temperatura durante un traslado: una línea se mantiene entre 3 y 4 grados dos días y al final sube por encima del límite superior marcado con línea punteada.',
      pie: 'El registro real de un traslado. Dos días estables y, al final, dos picos por encima del límite superior. Así se ve una excursión cuando se mira el archivo y no la memoria de nadie [5].',
      credito: { fuente: 'Gautam A, Rayamajhi PJ, Lal BK, et al. Vaccines (Basel). 2026;14(10):837, figura 4', url: 'https://doi.org/10.3390/vaccines14100837', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Para un producto que debe ir entre 2 y 8 grados, ¿qué es peor, llegar a 10 grados o bajar a cero?',
      respuesta: 'Depende del producto, y por eso hay que saberlo de antemano. En vacunas sensibles a la congelación, bajar de 2 grados puede dañar el producto de forma irreversible.',
    },
    {
      pregunta: '¿La temperatura cinética media es el promedio de las temperaturas?',
      respuesta: 'No. Es un promedio ponderado hacia el calor, construido sobre una ecuación de velocidad de reacción. Siempre queda por encima del promedio aritmético.',
    },
  ],
  objetivos: [
    'Calcular una temperatura cinética media y explicar en qué se diferencia del promedio.',
    'Evaluar una excursión con el presupuesto acumulado de tiempo fuera de rango del producto.',
    'Reconocer por qué la congelación puede pasar desapercibida en los indicadores habituales.',
    'Ubicar las obligaciones colombianas sobre almacenamiento, registro y transporte.',
  ],
  conceptos: [
    { icono: 'Thermometer', termino: 'Excursión de temperatura', definicion: 'Un periodo en que el producto estuvo fuera del rango declarado. Se evalúa con el registro, no con el recuerdo de quien transportó.' },
    { icono: 'Calculator', termino: 'Temperatura cinética media', definicion: 'Una temperatura única que representa el efecto acumulado de temperaturas variables sobre la degradación. Está ponderada hacia el calor.' },
    { icono: 'Hourglass', termino: 'Presupuesto fuera de rango', definicion: 'El tiempo acumulado que el fabricante acepta fuera del rango, según su estabilidad. Se gasta a lo largo de toda la vida del producto.' },
    { icono: 'Snowflake', termino: 'Daño por congelación', definicion: 'El que sufren algunos productos al bajar del límite inferior. Puede no cambiar el aspecto del envase y no lo detecta un promedio ponderado hacia el calor.' },
    { icono: 'FileSpreadsheet', termino: 'Registro de temperatura', definicion: 'El archivo del dispositivo calibrado. La norma colombiana exige controlar y registrar las condiciones especiales de almacenamiento [1].' },
  ],
  mapa: {
    centro: 'Del almacén al punto de uso',
    ramas: [
      { titulo: 'Almacenar', icono: 'Warehouse', nodos: ['Mapeo térmico', 'Puntos críticos', 'Plan de emergencia'] },
      { titulo: 'Medir', icono: 'Thermometer', nodos: ['Registrador calibrado', 'Intervalo de registro', 'Archivo descargado'] },
      { titulo: 'Transportar', icono: 'Truck', nodos: ['Empaque calificado', 'Acondicionamiento del hielo', 'Tiempo de tránsito'] },
      { titulo: 'Evaluar', icono: 'Calculator', nodos: ['Tiempo fuera de rango', 'Temperatura cinética media', 'Estabilidad del producto'] },
      { titulo: 'Decidir', icono: 'CheckCircle', nodos: ['Liberar', 'Retener', 'Rechazar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que la norma pide guardar y registrar',
      parrafos: [
        'Las áreas de almacenamiento deben estar diseñadas para garantizar buenas condiciones: limpias, secas, bien iluminadas y en un rango de temperatura aceptable. Donde se requieran condiciones especiales, estas deben instalarse, controlarse, monitorearse y registrarse [1].',
        'La guía de inspección pregunta tres cosas en este punto. Si se controlan y registran las condiciones especiales, marcado como ítem crítico. Si la cadena de frío está validada para productos y materias primas termosensibles, incluidos almacenamiento y transporte. Y si los dispositivos de control están calibrados, otra vez como ítem crítico [2].',
        'Para el servicio farmacéutico, la Resolución 1403 pide algo concreto [3]. Los medicamentos que requieran refrigeración se almacenan en cuartos fríos, refrigeradores o congeladores, con mecanismos que registren la temperatura.',
        'Y pide algo que suele faltar. Un plan de emergencia que garantice la cadena de frío ante interrupciones de la energía eléctrica [3].',
        'En transporte, esa misma resolución exige asegurar la cadena de frío y la integridad del producto [3]. Y advierte sobre el hielo seco. Los productos no deben entrar en contacto directo con él, porque se pueden congelar.',
        'La guía ICH Q9 nombra entre sus usos las condiciones de almacenamiento, transporte y distribución, para asegurar que el producto se mantenga adecuado [4].',
      ],
    },
    {
      titulo: 'La temperatura cinética media, paso a paso',
      parrafos: [
        'La temperatura cinética media responde una pregunta concreta. Si el producto estuvo a temperaturas variables, ¿a qué temperatura constante habría sufrido el mismo deterioro?',
        'No es el promedio. Se construye sobre la ecuación que relaciona temperatura y velocidad de reacción, de modo que los periodos calientes pesan mucho más que los fríos.',
        'La cuenta usa una energía de activación de uso corriente, de 83,144 kilojulios por mol, y la constante de los gases. Cada temperatura se pasa a kelvin, se calcula una función exponencial para cada una, se promedian esos valores y se devuelve el resultado a grados.',
        'Veamos la bodega de Acacías con sus medias mensuales del año: 24, 25, 26, 28, 30, 29, 27, 26, 25, 24, 23 y 22 grados.',
        'El promedio aritmético es 25,75 grados. La temperatura cinética media es 26,04. La diferencia parece pequeña, y lo es, porque el año fue parejo.',
        'Ahora cambiemos un solo mes. Si mayo hubiera sido de 38 grados en vez de 30, el promedio sube a 26,42, pero la temperatura cinética media salta a 27,47. Un mes malo mueve el indicador que importa mucho más que el promedio.',
        'Por eso sirve para decidir si una bodega cumple una condición declarada, como no superar los 30 grados. Es el indicador que se usa cuando la temperatura real sube y baja todos los días.',
        'Es también el indicador con que los estudios de cadena de frío resumen un recorrido completo, junto con el porcentaje de tiempo dentro del rango [5].',
      ],
    },
    {
      titulo: 'Lo que el calor promedio no ve',
      parrafos: [
        'Hay una trampa en ese indicador y conviene conocerla antes de confiar en él. Al estar ponderado hacia el calor, no refleja bien lo que pasa cuando el producto se enfría de más.',
        'Un estudio nacional en Nepal siguió siete rutas de distribución de vacunas, una por provincia [5]. Midió en invierno y en verano, con registradores que tomaban dato cada media hora. En total, 18.187 horas de monitoreo.',
        'El resultado grande fue bueno. Las vacunas estuvieron dentro del rango de 2 a 8 grados el 98,1 por ciento del tiempo en invierno. En verano, el 97,4 por ciento [5].',
        'El resultado incómodo estaba debajo. Las vacunas estuvieron por debajo de 2 grados durante 272,5 horas acumuladas, el 1,5 por ciento del tiempo, concentradas en el almacenamiento de los últimos eslabones. Una ruta llegó a 12,1 grados bajo cero [5].',
        'Las excursiones de calor sumaron 155,0 horas, el 0,9 por ciento, concentradas en los almacenes central y provinciales y en el tránsito entre ellos [5].',
        'La conclusión de los autores es la lección de esta clase. La temperatura cinética media se mantuvo dentro de lo recomendado [5]. Y, aun así, no permite confirmar la integridad de la vacuna sensible a la congelación en las rutas con temperaturas bajo cero. El motivo es que ese indicador está ponderado hacia el calor.',
        'Dicho en una frase: un tablero verde puede esconder el daño que más importa, si el indicador no fue diseñado para verlo.',
      ],
    },
    {
      titulo: 'El presupuesto que se gasta a lo largo del camino',
      parrafos: [
        'Volvamos a Acacías. Agustina no evalúa la excursión con el pico aislado, sino con el acumulado del lote.',
        'El fabricante de ese producto declara, con base en su estabilidad, que acepta hasta 72 horas acumuladas fuera del rango. Siempre que la temperatura se mantenga por debajo de 25 grados. Ese número no viene de una norma, sino del estudio del producto, y cada producto tiene el suyo.',
        'El lote llevaba 40 horas acumuladas de recorridos anteriores. El viaje del martes sumó 5 horas y 20 minutos por encima de 8 grados, contadas sobre el archivo del registrador.',
        'El acumulado queda en 45,33 horas de las 72 disponibles. Quedan unas 26,67 horas de margen para lo que falte de la vida de ese lote.',
        'Esa cuenta solo es posible con el archivo del dispositivo calibrado, que la norma exige tener y registrar [1]. Sin él, la discusión vuelve a ser sobre impresiones.',
        'La decisión fue liberar el producto y, al mismo tiempo, descontar el consumo en la hoja del lote. Lo segundo es lo que casi nadie hace, y es lo que convierte el presupuesto en una herramienta y no en una frase.',
        'Silvino preguntó qué habría pasado si el lote hubiera llegado con 58,5 horas. El viaje del martes lo habría dejado en 63,83 horas. Todavía dentro, pero con tan poco margen que el siguiente despacho largo ya no sería posible.',
        'Y hay un detalle que cambia el final. Supongamos que, en vez de subir a 10,2 grados, el registrador hubiera marcado menos de 2. La cuenta del presupuesto de calor no respondería nada. La pregunta sería otra y habría que consultar al fabricante.',
      ],
    },
    {
      titulo: 'Lo que cambiaron en la bodega',
      parrafos: [
        'La investigación mostró que los dos picos ocurrieron en la última hora del recorrido, con la nevera abierta varias veces en entregas seguidas.',
        'La primera acción no costó dinero. Reordenaron la ruta para que los puntos con más entregas quedaran al principio, cuando el empaque todavía tiene reserva de frío.',
        'La segunda fue entrenar el acondicionamiento de los geles refrigerantes. Un gel sacado directo del congelador puede llevar el producto por debajo del límite inferior, que es justo el riesgo que nadie estaba midiendo.',
        'La tercera fue escribir el plan de emergencia ante falla eléctrica que la norma exige y que estaba pendiente desde la última auditoría [3].',
        'La cuarta fue de medición. Bajaron el intervalo de registro a cinco minutos en las rutas largas, porque un registro cada media hora puede no ver una excursión corta.',
        'Y la quinta fue de calendario. El estudio de Nepal recuerda que la recomendación internacional es hacer un estudio de monitoreo de temperatura al menos cada cinco años [5]. La bodega de Acacías llevaba siete sin repetir el suyo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Promedio y temperatura cinética media de la bodega',
      alt: 'Tabla que compara el promedio aritmético y la temperatura cinética media de la bodega en dos escenarios: un año parejo y un año con un mes muy caluroso.',
      columnas: ['Escenario', 'Promedio aritmético', 'Temperatura cinética media', 'Diferencia'],
      filas: [
        ['Año parejo, máximo de 30 grados', '25,75 grados', '26,04 grados', '0,29'],
        ['El mismo año con un mes de 38 grados', '26,42 grados', '**27,47 grados**', '1,05'],
      ],
      nota: 'Calculado con una energía de activación de 83,144 kilojulios por mol. Medias mensuales de ejemplo para una bodega del llano.',
      fuente: 'Cálculo propio con el método de uso corriente para la temperatura cinética media.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'El frío que el indicador no ve',
      texto: 'En el estudio de Nepal, la temperatura cinética media se mantuvo dentro de lo recomendado, pero hubo 272,5 horas acumuladas por debajo de 2 grados y una ruta que llegó a 12,1 grados bajo cero [5]. Como ese indicador está ponderado hacia el calor, los autores advierten que no permite confirmar la integridad de una vacuna sensible a la congelación.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'El presupuesto de tiempo fuera de rango del lote',
      alt: 'Tabla con el presupuesto de 72 horas fuera de rango, lo acumulado antes del viaje, lo que sumó el viaje y el margen restante.',
      columnas: ['Concepto', 'Horas', 'Comentario'],
      filas: [
        ['Presupuesto del producto', '72,00', 'Del estudio de estabilidad del fabricante, no de una norma'],
        ['Acumulado antes del viaje', '40,00', 'Recorridos anteriores del mismo lote'],
        ['Este viaje, por encima de 8 grados', '5,33', 'Cinco horas y veinte minutos, leídas del registrador'],
        ['Acumulado total', '**45,33**', 'Dentro del presupuesto'],
        ['Margen restante', '**26,67**', 'Para el resto de la vida del lote'],
      ],
      nota: 'Números de ejemplo. El presupuesto aplica a excursiones de calor por debajo de 25 grados; una bajada por debajo de 2 grados se evalúa aparte.',
      fuente: 'Cálculo propio sobre el registro del dispositivo [1].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: '¿Qué hago con un lote que tuvo una excursión?',
      alt: 'Flujo de decisión ante una excursión de temperatura, desde descargar el registro hasta liberar, retener o consultar al fabricante.',
      preguntas: [
        {
          pregunta: '¿Tienes el archivo del registrador calibrado, con fechas y horas?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Calcula el tiempo fuera de rango y el valor máximo alcanzado.', tono: 'bien', sigue: true },
            { cuando: 'No, solo el reporte verbal', hacer: 'Retén el producto. Sin dato no hay evaluación posible.', tono: 'alto' },
          ],
        },
        {
          pregunta: '¿La excursión fue por encima del límite superior o por debajo del inferior?',
          respuestas: [
            { cuando: 'Por encima', hacer: 'Compara con el presupuesto acumulado del producto y decide.', tono: 'alerta', sigue: true },
            { cuando: 'Por debajo', hacer: 'Consulta al fabricante. El daño por congelación puede ser irreversible y no se compensa con tiempo.', tono: 'alto' },
          ],
        },
        {
          pregunta: '¿El acumulado queda dentro del presupuesto declarado?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Libera, descuenta el consumo en la hoja del lote y registra la evaluación.', tono: 'bien' },
            { cuando: 'No, o no hay presupuesto declarado', hacer: 'Retén y consulta al fabricante con el archivo de temperatura en la mano.', tono: 'alto' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Por qué la temperatura cinética media siempre queda por encima del promedio aritmético?',
      opciones: [
        { texto: 'Porque se calcula sobre los valores máximos registrados en cada periodo en lugar de sobre todas las lecturas disponibles.', correcta: false, retro: 'Usa todas las lecturas. Lo que cambia es el peso que le da a cada una.' },
        { texto: 'Porque pondera según la velocidad de reacción, y el calor acelera la degradación más de lo que el frío la frena.', correcta: true, retro: 'Exacto. Por eso un mes muy caliente mueve el indicador mucho más que el promedio.' },
        { texto: 'Porque se le suma un margen de seguridad fijo para cubrir la incertidumbre de los equipos de medición.', correcta: false, retro: 'No hay margen añadido. La diferencia sale de la propia ecuación.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Un lote lleva 58,5 horas acumuladas fuera de rango y el presupuesto es de 72. Un viaje suma 16 horas más. ¿Qué haces?',
      opciones: [
        { texto: 'Liberar, porque el exceso es pequeño y el producto llegó en buen estado aparente a su destino final.', correcta: false, retro: 'El acumulado queda en 74,5 horas: por encima del presupuesto. El aspecto no responde esa pregunta.' },
        { texto: 'Retener y consultar al fabricante, porque el acumulado supera las 72 horas.', correcta: true, retro: 'Correcto. Son 74,5 horas, y el presupuesto se agotó en el camino.' },
        { texto: 'Liberar solo la mitad del lote, para repartir el riesgo entre los puntos de entrega pendientes del mes.', correcta: false, retro: 'Repartir producto dudoso no reduce el riesgo: lo distribuye.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: '¿Trabajas con medicamentos de alto riesgo?', texto: 'Este artículo recorre las estrategias de seguridad para los medicamentos que menos perdonan un error.', boton: 'Ver estrategias', ruta: '/articulos/medicamentos-alto-riesgo-estrategias-seguridad' },
    { titulo: 'Pon a prueba lo que sabes', texto: 'El examen de calidad farmacéutica incluye almacenamiento, distribución y control de condiciones.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La temperatura cinética media de la bodega',
    enunciado: 'La bodega de Acacías registró estas medias mensuales, en grados: 24, 25, 26, 28, 30, 29, 27, 26, 25, 24, 23 y 22. La condición declarada del producto almacenado es no superar los 30 grados. Los valores son un ejemplo.',
    pasos: [
      { titulo: 'Pasar cada temperatura a kelvin', accion: 'A cada valor se le suman 273,15. Los 24 grados quedan en 297,15 kelvin.', porque: 'La ecuación de velocidad de reacción trabaja con temperatura absoluta, no con grados Celsius.' },
      { titulo: 'Calcular el término exponencial de cada mes', accion: 'Para cada mes se calcula la exponencial de menos la energía de activación dividida entre la constante de los gases por la temperatura.', porque: 'Ese término es el que hace que un mes caliente pese mucho más que uno templado.' },
      { titulo: 'Promediar los doce términos y devolver el resultado', accion: 'Se promedian los doce valores y se invierte la operación para volver a grados. Da 26,04 grados.', porque: 'El promedio se hace sobre el efecto, no sobre la temperatura.' },
      { titulo: 'Comparar con el promedio aritmético', accion: 'El promedio simple es 25,75. La diferencia es de 0,29 grados en un año parejo.', porque: 'Cuando no hay picos, los dos números se parecen, y por eso el promedio engaña poco.' },
      { titulo: 'Repetir con un mes extremo', accion: 'Con mayo a 38 grados, el promedio sube a 26,42 y la temperatura cinética media llega a 27,47.', porque: 'Un solo mes malo mueve el indicador casi cuatro veces más que el promedio. Ahí está su valor.' },
    ],
    conclusion: 'La bodega cumple la condición de no superar los 30 grados en los dos escenarios, pero el segundo deja mucho menos margen. La temperatura cinética media es la que muestra ese estrechamiento, y el promedio no.',
  },
  practica: {
    titulo: 'Decide sobre tres lotes', objetivo: 2,
    enunciado: 'Tres lotes del mismo producto llegan con historias distintas. El presupuesto declarado es de 72 horas acumuladas fuera del rango de 2 a 8 grados, siempre por debajo de 25. El lote A lleva 12 horas y este viaje sumó 4. El lote B lleva 58,5 y este viaje sumó 16. El lote C lleva 20 horas de calor y en este viaje marcó un mínimo de 1 grado durante 40 minutos. Los números son un ejemplo.',
    preguntas: [
      '¿Cuál es el acumulado de cada lote y cuál queda fuera del presupuesto?',
      '¿Qué tiene de distinto el caso del lote C?',
      '¿Qué decides con cada uno?',
    ],
    pistas: [
      'Suma el acumulado previo con lo de este viaje antes de comparar con el presupuesto.',
      'Fíjate en si la excursión fue por encima del límite superior o por debajo del inferior.',
      'El presupuesto de calor no responde preguntas sobre frío.',
    ],
    solucion: [
      '**Lote A:** 12 más 4 son 16 horas. Muy dentro del presupuesto. Se libera y se descuenta el consumo.',
      '**Lote B:** 58,5 más 16 son 74,5 horas. Supera las 72. Se retiene y se consulta al fabricante.',
      '**Lote C:** el acumulado de calor sigue en 20 horas, pero bajó de 2 grados. El presupuesto de calor no aplica a esa pregunta.',
      '**Decisión sobre C:** retener y consultar al fabricante sobre el efecto de esa bajada, porque la congelación puede ser irreversible y no se compensa con tiempo.',
    ],
  },
  caso: {
    titulo: 'El registrador que nadie descargó', objetivo: 4,
    contexto: 'Un despacho llega a una institución. El registrador venía dentro de la nevera, pero nadie descargó el archivo y el dispositivo se devolvió con el transportador. La institución reporta que todo llegó frío al tacto y pide que se le libere el producto para usarlo esa misma semana.',
    pregunta: '¿Qué hace Agustina?',
    opciones: [
      { texto: 'Retiene el producto y pide el archivo al transportador, porque sin el registro no hay forma de evaluar la excursión.', correcta: true, retro: 'Correcto. La norma exige controlar y registrar las condiciones especiales, y la evaluación se hace sobre el dato.' },
      { texto: 'Libera el producto, porque la temperatura al tacto y el estado del empaque indican que la cadena de frío se mantuvo durante el trayecto.', correcta: false, retro: 'El tacto no distingue 7 grados de 1 grado, que es justo la diferencia que importa en un producto congelable.' },
      { texto: 'Libera el producto y pide al transportador que en los próximos envíos deje siempre el registrador en el destino final.', correcta: false, retro: 'La mejora hacia adelante es buena, pero no responde qué pasó con este despacho.' },
      { texto: 'Rechaza el producto de inmediato y abre una queja formal al operador logístico por incumplimiento del contrato.', correcta: false, retro: 'Rechazar antes de buscar el archivo puede botar producto conforme. Primero el dato, después la decisión.' },
    ],
  },
  errores: [
    { error: 'Evaluar la excursión con el pico aislado y no con el acumulado del lote.', correccion: 'Lleva una hoja por lote donde se descuente cada excursión del presupuesto declarado.' },
    { error: 'Tratar la temperatura cinética media como un promedio.', correccion: 'Es un promedio ponderado hacia el calor. Un mes extremo la mueve mucho más que al promedio simple.' },
    { error: 'Confiar en un indicador de calor para descartar daño por congelación.', correccion: 'La congelación necesita su propia evaluación: ese indicador no fue hecho para verla [5].' },
    { error: 'Usar geles refrigerantes recién sacados del congelador.', correccion: 'Acondiciónalos antes. El contacto con material muy frío puede congelar el producto [3].' },
    { error: 'Registrar la temperatura cada media hora en rutas largas y creer que eso basta.', correccion: 'Un intervalo amplio puede no ver una excursión corta. Ajusta el intervalo al riesgo de la ruta.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué representa la temperatura cinética media?', respuesta: 'La temperatura constante a la que el producto habría sufrido el mismo deterioro que con las temperaturas variables que vivió.' },
    { objetivo: 1, pregunta: '¿Por qué un mes muy caliente la mueve tanto?', respuesta: 'Porque la ponderación sigue la velocidad de reacción, y esa velocidad crece rápido con la temperatura.' },
    { objetivo: 2, pregunta: '¿De dónde sale el presupuesto de horas fuera de rango de un producto?', respuesta: 'Del estudio de estabilidad del fabricante. No es un número de norma ni se puede inventar en la bodega.' },
    { objetivo: 3, pregunta: '¿Qué mostró el estudio de Nepal sobre las bajas temperaturas?', respuesta: 'Que hubo 272,5 horas acumuladas por debajo de 2 grados, con una ruta que llegó a 12,1 grados bajo cero, pese a que el indicador general estuvo en rango.' },
    { objetivo: 4, pregunta: '¿Qué exige la Resolución 1403 para los medicamentos refrigerados?', respuesta: 'Almacenarlos en cuartos fríos, refrigeradores o congeladores, con mecanismos que registren la temperatura y un plan de emergencia ante fallas eléctricas.' },
    { objetivo: 4, pregunta: '¿Qué pregunta la guía de inspección sobre la cadena de frío?', respuesta: 'Si está validada para productos y materias primas termosensibles, incluyendo el almacenamiento y el transporte.' },
  ],
  resumen: [
    'La norma exige **controlar, monitorear y registrar** las condiciones especiales [1].',
    'La **temperatura cinética media** pondera hacia el calor y no es el promedio [5].',
    'El **presupuesto de horas** fuera de rango sale de la estabilidad del producto.',
    'La **congelación** necesita su propia evaluación: el indicador de calor no la ve [5].',
    'Sin el **archivo del registrador** no hay evaluación posible, solo impresiones.',
  ],
  referencias: [
    R1160('Anexo 1, numeral 12.16'),
    R1160('Anexo 3, numerales 12.29 a 12.31'),
    R1403('Numerales sobre cadena de frío y condiciones de transporte'),
    Q9('Anexo II.5'),
    GAUTAM,
  ],
  keywords: [
    'cadena de frío medicamentos', 'temperatura cinética media cálculo', 'excursión de temperatura evaluación', 'validación de transporte termosensible',
    'congelación de vacunas', 'registro de temperatura bodega', 'Resolución 1403 cadena de frío', 'distribución de medicamentos riesgo',
  ],
};
