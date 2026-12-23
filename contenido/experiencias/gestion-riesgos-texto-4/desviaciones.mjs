/**
 * Clase 25. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído en el texto oficial descargado: Resolución 1160 de 2016, Anexo 1, numerales 1.2,
 * 9.x de liberación, 16.3 y 16.20; Anexo 3, criterios de calificación y numeral 1.2.10.
 * De ahí salen la obligación de reportar, investigar y registrar las desviaciones, la
 * autorización escrita con participación de control de calidad, y las cuatro categorías
 * crítico, mayor, menor e informativo con que la guía de inspección califica los hallazgos.
 * Leído en el texto oficial: ICH Q9(R1), Anexo II.7 y sección sobre el árbol de fallas.
 * Leído en lo que se cita: ICH Q10, sección 3.2.2; OMS TRS 981, Anexo 2.
 *
 * La planta de Chinú, su producto, sus límites de monitoreo y sus personas son inventados.
 * Los límites de alerta y acción de un área no estéril los fija cada empresa con su historial.
 * Cuentas comprobadas con /tmp/claude-0/s/420642701064/scratchpad/rie4/cuentas25.py.
 */
import { R1160, Q9, Q10, TRS981, CAO, HOGEKAMP } from './fuentes.mjs';

export default {
  titulo: 'Clasificación y gestión de desviaciones con enfoque de riesgo',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Bienvenida, bienvenido a esta clase del Curso de Gestión de Riesgos en la Calidad Farmacéutica. Hoy trabajamos con una desviación de verdad, de esas que llegan tarde y con el producto ya fabricado. Vamos a clasificarla con una regla escrita, a decidir qué lotes toca y a ver cómo una seguidilla de eventos pequeños cuenta otra historia.' },
  objetivo: 'El objetivo de esta clase es que sepas clasificar una desviación con criterios escritos, decidir el alcance de la investigación y reconocer cuándo varios eventos menores forman una tendencia.',
  gancho: {
    titulo: 'El resultado llegó tres días tarde',
    texto: 'En una planta de Chinú, Córdoba, se envasa un jarabe. El 14 de marzo se tomaron las placas del monitoreo ambiental del área de llenado. El 17, al leerlas, una placa del punto más cercano a la llenadora mostró 12 unidades formadoras de colonia. El límite de acción de esa planta es 10. Wilfredo, el supervisor, pregunta lo obvio: ¿y los lotes que hicimos mientras tanto? Albertina, de calidad, sabe que ahí está el problema. Entre la última placa conforme y esa lectura pasaron diez días de producción.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Profesional de bata blanca revisando documentos y productos en un área de recepción farmacéutica.',
      pie: 'Una desviación bien gestionada termina en una decisión sobre producto concreto: qué lote sale, cuál se retiene y cuál se descarta.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/colonias-de-ocho-especies-en-placas.webp', ancho: 722, alto: 402,
      alt: 'Fotografías de ocho cajas de cultivo con colonias bacterianas de distinto tamaño, color y densidad sobre el agar.',
      pie: 'Colonias de ocho especies distintas, fotografiadas sin retoque. Contar no es lo difícil: lo difícil es decidir qué significa ese número para el producto que estaba al lado [5].',
      credito: { fuente: 'Cao L, Zeng L, Wang Y, et al. Microorganisms. 2024;12(1):201, figura 3', url: 'https://doi.org/10.3390/microorganisms12010201', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/sector-de-placa-con-colonias-contadas.webp', ancho: 761, alto: 480,
      alt: 'Sector de una caja de cultivo muy poblada, con decenas de colonias pequeñas marcadas una a una para el conteo.',
      pie: 'Un sector de placa densamente poblado. Cuando el conteo sube, la diferencia entre un dato y una tendencia deja de ser académica [7].',
      credito: { fuente: 'Hogekamp L, Hogekamp SH, Stahl MR. PLoS One. 2020;15(6):e0232869, figura 6', url: 'https://doi.org/10.1371/journal.pone.0232869', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Quién decide si una desviación es crítica, mayor o menor?',
      respuesta: 'La empresa, con criterios escritos antes del evento. La norma colombiana exige reportarlas, investigarlas y registrarlas, pero no trae una tabla de categorías para las desviaciones internas.',
    },
    {
      pregunta: 'Tres desviaciones menores iguales en tres meses, ¿siguen siendo menores?',
      respuesta: 'Cada una por separado sí. Juntas son una señal distinta: la repetición indica que el control no está haciendo su trabajo y merece una investigación propia.',
    },
  ],
  objetivos: [
    'Clasificar una desviación con criterios escritos y no con la impresión de quien la reporta.',
    'Definir el alcance de la investigación y los lotes implicados en un evento de monitoreo.',
    'Reconocer una tendencia a partir de eventos que por separado parecen menores.',
    'Separar lo que la norma colombiana obliga de lo que la empresa define por sí misma.',
  ],
  conceptos: [
    { icono: 'AlertTriangle', termino: 'Desviación', definicion: 'Un apartamiento de lo que dicen las instrucciones o los procedimientos aprobados. La norma pide evitarlas y, cuando ocurren, manejarlas con un procedimiento aprobado [1].' },
    { icono: 'Bell', termino: 'Límite de alerta', definicion: 'Un valor por debajo del límite de acción que avisa que el proceso se está moviendo. No implica incumplimiento: implica mirar.' },
    { icono: 'OctagonAlert', termino: 'Límite de acción', definicion: 'El valor que, al superarse, obliga a investigar y a decidir sobre el producto. En áreas no estériles lo fija cada empresa con su historial.' },
    { icono: 'TrendingUp', termino: 'Tendencia', definicion: 'Un patrón que aparece al mirar muchos eventos juntos. La guía ICH Q9 nombra la tendencia junto a la desviación y al resultado fuera de especificación [2].' },
    { icono: 'Search', termino: 'Alcance de la investigación', definicion: 'Qué lotes, qué periodo y qué áreas entran en el análisis. Se define al abrir la investigación, no al final.' },
  ],
  mapa: {
    centro: 'Una desviación, de principio a fin',
    ramas: [
      { titulo: 'Detectar', icono: 'Bell', nodos: ['Quién la ve', 'Cuándo se reporta'] },
      { titulo: 'Contener', icono: 'Shield', nodos: ['Retener lotes', 'Parar o seguir'] },
      { titulo: 'Clasificar', icono: 'Layers', nodos: ['Crítica', 'Mayor', 'Menor'] },
      { titulo: 'Investigar', icono: 'Search', nodos: ['Alcance', 'Causa raíz', 'Impacto en producto'] },
      { titulo: 'Cerrar y vigilar', icono: 'TrendingUp', nodos: ['Acciones', 'Efectividad', 'Tendencia'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que la norma obliga y lo que tú defines',
      parrafos: [
        'Empecemos por separar dos cosas que suelen mezclarse. La Resolución 1160 incluye, entre los elementos del aseguramiento de la calidad, que las desviaciones sean reportadas, investigadas y registradas [1].',
        'La misma norma pide que las desviaciones de las instrucciones se eviten en lo posible. Cuando ocurren, deben manejarse según un procedimiento aprobado, con autorización escrita de una persona designada y con participación de control de calidad cuando corresponda [1].',
        'También pide registrar e investigar cualquier desviación significativa del rendimiento esperado [1]. Y antes de liberar un lote, la persona autorizada debe verificar si hubo desviaciones y si el muestreo y las pruebas que las cubren se realizaron [1].',
        'Eso es lo obligatorio. Lo que la norma no trae es una tabla que diga cuándo una desviación es crítica, mayor o menor. Esa clasificación la define cada empresa.',
        'Hay un detalle local que ayuda a construirla. La guía de inspección de la misma resolución califica los hallazgos en cuatro niveles [3]. Crítico es el incumplimiento con alto impacto en la calidad, que puede poner en peligro la seguridad de los consumidores. Mayor tiene impacto medio. Menor tiene impacto bajo y no afecta la seguridad. Informativo no tiene impacto.',
        'Esos criterios son para calificar hallazgos de inspección, no desviaciones internas. Pero la lógica sirve, está escrita en una norma colombiana y la entiende cualquier inspector que llegue a leerla.',
      ],
    },
    {
      titulo: 'La regla escrita antes del evento',
      parrafos: [
        'Albertina había dejado en el procedimiento tres preguntas que se responden en ese orden, y una categoría para cada respuesta.',
        'Primera pregunta: ¿el evento puede afectar la seguridad de quien use el producto? Si la respuesta es sí, la desviación es crítica. No hace falta discutir más.',
        'Segunda: ¿puede afectar un atributo de calidad del producto, sin llegar a comprometer la seguridad? Entonces es mayor.',
        'Tercera: ¿se apartó del procedimiento sin tocar ningún atributo ni la seguridad? Es menor, se documenta y se corrige.',
        'La ventaja de tener las preguntas escritas aparece a las tres de la tarde de un viernes, cuando el producto está listo para despachar. Si la regla se escribe en ese momento, se escribe para que dé el resultado que conviene.',
        'La guía ICH Q10 pide un sistema de acciones correctivas y preventivas que investigue las desviaciones y otros problemas, con un nivel de esfuerzo acorde con el nivel de riesgo [4]. Otra vez el mismo principio de toda la unidad: proporcional.',
      ],
    },
    {
      titulo: 'El evento de Chinú, clasificado',
      parrafos: [
        'La placa del 14 de marzo dio 12 unidades formadoras de colonia, frente a un límite de acción de 10 que fijó la propia planta con su historial. El punto es el más cercano a la llenadora.',
        'Primera pregunta: ¿afecta la seguridad? El producto es un jarabe no estéril, con conservante, y el recuento microbiano del producto terminado se analiza lote por lote. La respuesta no es un sí automático.',
        'Segunda pregunta: ¿puede afectar un atributo de calidad? Sí. El recuento microbiano del producto es un atributo, y el ambiente del llenado es una de sus fuentes. La desviación queda clasificada como mayor.',
        'Pero la clasificación no es el final. Es la que define cuánta investigación corresponde, y aquí corresponde bastante.',
        'Albertina abrió la investigación con el alcance escrito desde el primer día. Periodo: del 7 de marzo, fecha de la última placa conforme, al 17, día de la lectura. Área: llenado. Producto: todos los lotes envasados en ese periodo.',
        'El alcance no se escribe por formalismo. Antes de liberar un lote, la persona autorizada debe verificar si hubo desviaciones y si el muestreo y las pruebas que las cubren se realizaron [1]. Sin un alcance escrito, esa verificación no tiene contra qué compararse.',
        'Fueron cuatro lotes de 12.000 frascos cada uno. Cuarenta y ocho mil unidades, todas retenidas el mismo 17 de marzo mientras se evaluaba.',
        'Wilfredo preguntó si no era exagerado retener todo. La respuesta de Albertina fue práctica. Retener un lote se deshace en una tarde; despacharlo, no.',
        'Ese es el costo real de un dato que tarda tres días en incubar. No es un defecto del laboratorio: es la naturaleza del método. Y por eso el plan de muestreo tiene que pensarse sabiendo que el resultado siempre llega después.',
      ],
    },
    {
      titulo: 'De la causa raíz al producto',
      parrafos: [
        'La investigación encontró dos hechos. El filtro del aire del área se había cambiado el 9 de marzo y la verificación posterior no quedó registrada. Y la puerta del paso de materiales quedó abierta varios minutos el 13, durante un despacho.',
        'Dos candidatos, y la tentación de escoger el más cómodo. La guía ICH Q9 describe el árbol de fallas como herramienta para establecer el camino hasta la causa raíz de una falla, y para investigar quejas o desviaciones de modo que las mejoras resuelvan el problema sin crear otro [2].',
        'El equipo armó ese árbol y llegó a una conclusión incómoda: ninguna de las dos causas estaba demostrada, y las dos eran plausibles. Entonces trataron las dos.',
        'Para el producto, la decisión fue por datos. Dos de los cuatro lotes ya tenían resultado de recuento microbiano dentro de especificación, y se liberaron. Los otros dos se analizaron con muestreo reforzado antes de decidir.',
        'La guía de la Organización Mundial de la Salud sobre gestión de riesgos recuerda que la evaluación del riesgo se apoya en los datos disponibles y que la incertidumbre debe declararse, no esconderse [6].',
        'Lo que no hicieron fue liberar los cuatro lotes porque el ambiente estaba conforme otra vez. El ambiente del 18 de marzo no dice nada del producto envasado el 13.',
      ],
    },
    {
      titulo: 'Cuando lo menor deja de serlo',
      parrafos: [
        'Al revisar el año, Albertina encontró lo que no esperaba. El área tiene nueve puntos de monitoreo y se muestrea semanalmente: 36 muestras al mes.',
        'En enero, dos muestras superaron el límite de alerta. En febrero, tres. En marzo, siete.',
        'En porcentaje son el 5,6 por ciento, el 8,3 por ciento y el 19,4 por ciento. Cada evento individual se había cerrado como desviación menor, con su corrección y su firma.',
        'La planta tiene una regla propia: si más del 10 por ciento de las muestras del mes supera el límite de alerta, se abre una investigación de tendencia. Marzo la disparó, y ninguno de los eventos sueltos la habría disparado.',
        'Ese umbral del 10 por ciento no sale de ninguna norma. Lo fijó el equipo mirando su propio historial, y está escrito en el procedimiento. Otra planta, con otro proceso, llegaría a otro número.',
        'La guía ICH Q9 pone la tendencia en la misma lista que la desviación, la queja y el resultado fuera de especificación, como insumos para evaluar el impacto potencial sobre la calidad [2]. No es un adorno estadístico: es una fuente de señal.',
        'La investigación de tendencia terminó señalando el programa de cambio de filtros, que había pasado de trimestral a semestral en diciembre por un recorte de presupuesto. Nadie lo había tratado como un cambio.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Las tres preguntas que clasifican una desviación',
      alt: 'Tabla con las tres preguntas de clasificación de desviaciones, la categoría que asigna cada una, el alcance de la investigación y un ejemplo.',
      columnas: ['Pregunta', 'Categoría', 'Investigación', 'Ejemplo'],
      filas: [
        ['¿Puede afectar la seguridad de quien use el producto?', 'Crítica', 'Equipo multidisciplinario, producto retenido de entrada', 'Mezcla de dos productos en la misma línea'],
        ['¿Puede afectar un atributo de calidad, sin comprometer la seguridad?', 'Mayor', 'Investigación formal con causa raíz y evaluación de lotes', 'Monitoreo ambiental por encima del límite de acción'],
        ['¿Se apartó del procedimiento sin tocar atributo ni seguridad?', 'Menor', 'Registro, corrección y revisión de tendencia', 'Un registro diligenciado fuera del turno previsto'],
      ],
      nota: 'Criterios de ejemplo. La norma obliga a reportar, investigar y registrar; las categorías las define cada empresa y deben estar escritas antes del evento.',
      fuente: 'Construido sobre los criterios de calificación de la guía de inspección de la Resolución 1160 [3].',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Tres meses de monitoreo ambiental del área de llenado',
      alt: 'Tabla con las muestras mensuales de monitoreo ambiental, las que superaron el límite de alerta y su porcentaje en enero, febrero y marzo.',
      columnas: ['Mes', 'Muestras', 'Sobre el límite de alerta', 'Porcentaje'],
      filas: [
        ['Enero', '36', '2', '5,6 por ciento'],
        ['Febrero', '36', '3', '8,3 por ciento'],
        ['Marzo', '36', '7', '**19,4 por ciento**'],
      ],
      nota: 'Nueve puntos muestreados cada semana. La regla propia de la planta abre investigación de tendencia por encima del 10 por ciento. Números de ejemplo.',
      fuente: 'Cálculo propio; el uso de la tendencia como señal está en ICH Q9(R1), Anexo II.7 [2].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'El dato llega después',
      texto: 'Entre la toma de la placa y su lectura pasan días de incubación. En el caso de Chinú, entre la última placa conforme y el resultado del evento pasaron diez días de producción, con cuatro lotes y 48.000 frascos de por medio. El plan de muestreo debe diseñarse sabiendo que el resultado siempre llega tarde.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: '¿Qué hago con los lotes mientras investigo?',
      alt: 'Flujo de decisión sobre los lotes implicados en una desviación: retener primero, luego evaluar con datos propios de cada lote.',
      preguntas: [
        {
          pregunta: '¿El evento puede haber alcanzado producto ya fabricado?',
          respuestas: [
            { cuando: 'Sí, o no lo sé', hacer: 'Retén los lotes del periodo mientras defines el alcance.', tono: 'alto', sigue: true },
            { cuando: 'No, es imposible por tiempo o ubicación', hacer: 'Documenta por qué y sigue con la investigación del evento.', tono: 'bien' },
          ],
        },
        {
          pregunta: '¿Hay datos propios de cada lote que respondan la pregunta?',
          respuestas: [
            { cuando: 'Sí, y están conformes', hacer: 'Libera esos lotes dejando el razonamiento escrito.', tono: 'bien', sigue: true },
            { cuando: 'No, o son parciales', hacer: 'Muestreo reforzado antes de decidir. No decidas con el dato del ambiente posterior.', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿La causa raíz quedó demostrada?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Acciones dirigidas a esa causa y verificación de efectividad.', tono: 'bien' },
            { cuando: 'Hay dos candidatas plausibles', hacer: 'Actúa sobre las dos y deja escrita la incertidumbre.', tono: 'alerta' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 4,
      pregunta: '¿Qué exige la Resolución 1160 respecto de las desviaciones?',
      opciones: [
        { texto: 'Que se clasifiquen en críticas, mayores y menores según una tabla que trae la propia norma en su anexo técnico.', correcta: false, retro: 'Esa tabla no existe para desviaciones internas. Los cuatro niveles de la guía califican hallazgos de inspección.' },
        { texto: 'Que se reporten, investiguen y registren, con procedimiento aprobado y autorización escrita.', correcta: true, retro: 'Correcto. El qué está en la norma; el cómo clasificarlas lo define la empresa.' },
        { texto: 'Que se informen al INVIMA dentro de los cinco días hábiles siguientes a su detección en la planta.', correcta: false, retro: 'Ese reporte no es lo que exige la norma para una desviación interna de fabricación.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'Siete de 36 muestras del mes superan el límite de alerta, pero ninguna superó el de acción. ¿Qué haces?',
      opciones: [
        { texto: 'Nada especial, porque el límite de alerta no implica incumplimiento y cada caso ya se documentó en su momento.', correcta: false, retro: 'Cada caso aislado sí se cerró bien. El patrón de siete en un mes es un dato nuevo.' },
        { texto: 'Abro una investigación de tendencia, porque el patrón dice algo que ningún evento dice solo.', correcta: true, retro: 'Eso es. El umbral que la dispara lo fija la empresa, y conviene tenerlo escrito.' },
        { texto: 'Subo el límite de alerta, porque el historial reciente muestra que estaba fijado demasiado bajo para este proceso.', correcta: false, retro: 'Mover el límite porque lo estás superando es cambiar el termómetro en lugar de bajar la fiebre.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: '¿Quieres repasar los indicadores de calidad?', texto: 'Este artículo explica qué indicadores sirven para ver tendencias antes de que se vuelvan problemas.', boton: 'Ver indicadores', ruta: '/articulos/indicadores-kpi-calidad' },
    { titulo: 'Mide tu dominio de la calidad', texto: 'El examen incluye desviaciones, investigaciones y decisiones sobre lotes.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Clasificar y decidir el alcance en una tarde',
    enunciado: 'La placa del 14 de marzo del punto más cercano a la llenadora dio 12 unidades formadoras de colonia. El límite de acción propio de la planta es 10. La lectura estuvo disponible el 17. La última placa conforme de ese punto fue del 7 de marzo. Los números son un ejemplo.',
    pasos: [
      { titulo: 'Responder la pregunta de seguridad', accion: 'El jarabe es no estéril, lleva conservante y cada lote tiene recuento microbiano. No hay un sí automático.', porque: 'La categoría crítica se reserva para lo que puede poner en peligro a quien usa el producto [3].' },
      { titulo: 'Responder la pregunta de atributo', accion: 'El recuento microbiano del producto es un atributo de calidad y el ambiente de llenado lo alimenta. La desviación es mayor.', porque: 'Clasificar no es etiquetar: la categoría define cuánta investigación corresponde.' },
      { titulo: 'Escribir el alcance antes de investigar', accion: 'Periodo del 7 al 17 de marzo, área de llenado, todos los lotes envasados en ese periodo.', porque: 'Si el alcance se define al final, termina ajustándose a lo que ya se decidió sobre el producto.' },
      { titulo: 'Contar el producto implicado', accion: 'Cuatro lotes de 12.000 frascos. Son 48.000 unidades, retenidas el mismo día de la lectura.', porque: 'Retener es reversible; despachar no. La contención va antes que la conclusión.' },
      { titulo: 'Decidir lote por lote con datos propios', accion: 'Dos lotes con recuento conforme se liberan. Los otros dos van a muestreo reforzado.', porque: 'El resultado del propio lote responde la pregunta mejor que el ambiente del día siguiente.' },
    ],
    conclusion: 'La desviación quedó clasificada como mayor, con alcance de diez días y cuatro lotes. Dos lotes salieron con su propio dato y dos esperaron el muestreo reforzado. La fecha que mandó no fue la del evento, sino la de la última placa conforme.',
  },
  practica: {
    titulo: 'Otra área, otra tendencia', objetivo: 3,
    enunciado: 'Un área de pesaje tiene seis puntos de monitoreo que se muestrean una vez por semana. En un mes, cuatro muestras superan el límite de alerta y ninguna el de acción. El procedimiento de la planta abre investigación de tendencia por encima del 10 por ciento de muestras sobre alerta. Los números son un ejemplo.',
    preguntas: [
      '¿Cuántas muestras se toman al mes y qué porcentaje representan las cuatro excedencias?',
      '¿Se dispara la investigación de tendencia?',
      '¿Qué cambia si el procedimiento no tuviera ese umbral escrito?',
    ],
    pistas: [
      'Las muestras del mes salen de multiplicar los puntos por las semanas.',
      'Compara el porcentaje con el umbral antes de opinar sobre si parece mucho o poco.',
      'Piensa en quién decidiría, y con qué argumento, si no hubiera umbral escrito.',
    ],
    solucion: [
      '**Muestras del mes:** seis puntos por cuatro semanas dan 24.',
      '**Porcentaje:** cuatro sobre 24 es el 16,7 por ciento.',
      '**Se dispara:** sí, supera el umbral del 10 por ciento aunque ninguna muestra llegó al límite de acción.',
      '**Sin umbral escrito:** la decisión quedaría a criterio de quien revise el mes, y cambiaría según la carga de trabajo o la cercanía de una auditoría.',
    ],
  },
  caso: {
    titulo: 'La desviación que apareció el día del despacho', objetivo: 1,
    contexto: 'Un lote está cargado en el camión. Antes de que salga, un operario avisa que la balanza del pesaje de materias primas estuvo tres días con la calibración vencida. El lote se pesó en esos tres días. El resultado de análisis del producto terminado está conforme.',
    pregunta: '¿Qué hace Albertina?',
    opciones: [
      { texto: 'Baja el lote, abre la desviación y evalúa si los análisis del producto responden la pregunta que abre la calibración vencida.', correcta: true, retro: 'Correcto. Contener primero, decidir después, y con el dato que responde la pregunta concreta.' },
      { texto: 'Deja salir el camión, porque el análisis del producto terminado está conforme y eso demuestra que el pesaje fue correcto.', correcta: false, retro: 'Un análisis conforme no demuestra que cada componente se pesó bien: hay atributos que el ensayo final no distingue.' },
      { texto: 'Baja el lote y lo destruye, porque el pesaje con una balanza no calibrada no se puede reconstruir de ninguna manera.', correcta: false, retro: 'Destruir antes de evaluar es perder producto que quizá cumple. Primero se investiga qué tan lejos pudo estar la balanza.' },
      { texto: 'Deja salir el camión y abre la desviación para corregir el programa de calibración hacia adelante.', correcta: false, retro: 'Abrir la desviación está bien, pero el producto ya despachado deja de estar bajo tu control.' },
    ],
  },
  errores: [
    { error: 'Clasificar la desviación después de saber cuánto producto está en juego.', correccion: 'Escribe las preguntas de clasificación en el procedimiento, antes del evento.' },
    { error: 'Definir el alcance de la investigación al final.', correccion: 'El periodo, el área y los lotes se escriben al abrir. Si cambian, se documenta por qué.' },
    { error: 'Usar el monitoreo ambiental posterior para liberar lotes anteriores.', correccion: 'Un ambiente conforme hoy no dice nada del producto envasado la semana pasada. Usa datos del propio lote.' },
    { error: 'Cerrar cada evento menor y no mirar nunca el conjunto.', correccion: 'Fija un umbral de tendencia y revísalo cada mes. La repetición es una señal distinta [2].' },
    { error: 'Escoger la causa raíz más cómoda cuando hay dos plausibles.', correccion: 'Actúa sobre las dos y deja escrita la incertidumbre, como pide la lógica del árbol de fallas [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué exige la Resolución 1160 sobre las desviaciones?', respuesta: 'Que se eviten en lo posible, que se manejen con procedimiento aprobado y autorización escrita, y que se reporten, investiguen y registren.' },
    { objetivo: 1, pregunta: '¿De dónde salen las categorías crítica, mayor y menor de una desviación interna?', respuesta: 'Del procedimiento de la empresa. La guía de inspección usa esos nombres para calificar hallazgos, no desviaciones internas.' },
    { objetivo: 2, pregunta: '¿Qué periodo entra en el alcance de un evento de monitoreo ambiental?', respuesta: 'Desde el último resultado conforme del punto hasta la lectura del evento, porque entre esas dos fechas no hay dato que respalde el ambiente.' },
    { objetivo: 2, pregunta: '¿Por qué se retienen los lotes antes de terminar la investigación?', respuesta: 'Porque retener es reversible y despachar no. La contención va antes que la conclusión.' },
    { objetivo: 3, pregunta: '¿Qué convierte varios eventos menores en una tendencia?', respuesta: 'Un umbral escrito que se revisa de forma periódica, como un porcentaje de muestras sobre el límite de alerta en el mes.' },
    { objetivo: 4, pregunta: '¿Los límites de alerta y acción de un área no estéril vienen de la norma?', respuesta: 'No. Los fija cada empresa con su propio historial y deben quedar documentados y justificados.' },
  ],
  resumen: [
    'La norma obliga a **reportar, investigar y registrar**; clasificar es decisión propia [1].',
    'Escribe las **preguntas de clasificación** antes del evento, no el viernes del despacho.',
    'El alcance se define **al abrir**: periodo, área y lotes implicados.',
    'El dato microbiológico **llega tarde**: el plan de muestreo debe contar con eso.',
    'Un **umbral de tendencia** convierte eventos menores en una señal que sí se investiga [2].',
  ],
  referencias: [
    R1160('Anexo 1, numerales 1.2, 9.11, 16.3 y 16.20'),
    Q9('Anexo II.7 y sección sobre árbol de fallas'),
    R1160('Anexo 3, criterios de calificación y numeral 1.2.10'),
    Q10('Sección 3.2.2'),
    CAO,
    TRS981('Secciones 5 y 6'),
    HOGEKAMP,
  ],
  keywords: [
    'clasificación de desviaciones', 'desviación crítica mayor menor', 'investigación de desviaciones farmacéutica', 'monitoreo ambiental límite de acción',
    'análisis de tendencia calidad', 'causa raíz árbol de fallas', 'retención de lotes desviación', 'Resolución 1160 desviaciones',
  ],
};
