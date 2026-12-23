/**
 * Clase 24. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo en el PDF oficial: Decreto 334 de 2022, artículo 5 y artículo 8, numerales
 * 8.1 a 8.3. De ahí salen las cuatro clases de cambio de calidad, los plazos de 1 a 3 meses
 * y de 3 a 6 meses, el requerimiento por una única vez, el plazo de un mes para responder
 * con prórroga hasta por un término igual, la reactivación del término al día hábil siguiente
 * y el año de plazo para notificar un cambio de riesgo menor.
 * Leído en lo que se cita: ICH Q12, capítulos 3 y 5; ICH Q9(R1), Anexo II.3; ICH Q10, sección 3.2.3;
 * Resolución 1160 de 2016, Anexo 1, numeral 4.4.
 *
 * El decreto remite la clasificación de cada cambio a las guías del INVIMA por tipo de
 * medicamento. invima.gov.co no abre desde aquí, así que la clase NO dice en qué casilla
 * cae un cambio concreto: el ejemplo lo supone y lo dice en voz alta.
 *
 * La planta de Corozal, su producto y sus personas son inventados. Las fechas del ejemplo
 * están comprobadas con /tmp/claude-0/s/420642701064/scratchpad/rie4/cuentas24.py.
 */
import { D334, Q12, Q9, Q10, R1160, RODING, MARTIN } from './fuentes.mjs';

export default {
  titulo: 'Control de cambios basado en riesgo',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Bienvenida, bienvenido a esta clase del Curso de Gestión de Riesgos en la Calidad Farmacéutica. Hoy vamos a mirar un calendario. Un cambio bien evaluado puede detenerse meses por una fecha mal contada, y un cambio implementado antes de tiempo puede costar el registro sanitario. Vamos a contar esos meses con el decreto en la mano.' },
  objetivo: 'El objetivo de esta clase es que sepas decidir, para un cambio concreto, qué evidencia necesita, en qué casilla regulatoria cae y desde cuándo puedes implementarlo.',
  gancho: {
    titulo: 'El proveedor se retira',
    texto: 'En Corozal, Sucre, una planta fabrica una tableta recubierta que se vende en todo el Caribe. El proveedor del polímero del recubrimiento avisa que deja de producir el grado que usan. Hay seis meses de inventario. Melquiades, de desarrollo, dice que el grado alterno es casi idéntico y que puede tenerlo listo en tres semanas. Rosalina, de asuntos regulatorios, le hace una pregunta más incómoda: listo para fabricar no es lo mismo que autorizado para vender. ¿Desde qué día pueden sacar el primer lote con el recubrimiento nuevo?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/regulacion.webp', ancho: 860, alto: 815,
      alt: 'Documentos regulatorios y una tableta sobre una mesa de trabajo, junto a elementos de laboratorio.',
      pie: 'Un cambio tiene dos relojes: el técnico, que mide cuánto tarda en demostrarse, y el regulatorio, que mide desde cuándo se puede vender.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/poros-de-una-pelicula-de-recubrimiento.webp', ancho: 553, alto: 241,
      alt: 'Dos reconstrucciones en tres dimensiones de una película de recubrimiento: a la izquierda el material sólido, a la derecha la red de poros que lo atraviesa.',
      pie: 'Una película de recubrimiento reconstruida en tres dimensiones. A la izquierda el polímero, a la derecha los poros por donde sale el fármaco. Dos grados que se ven iguales pueden tener redes de poros distintas [4].',
      credito: { fuente: 'RÖDING M, FAGER C, OLSSON A, et al. J Microsc. 2020;281(1):76–86, figura 7', url: 'https://doi.org/10.1111/jmi.12950', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/tabletas-vistas-por-dentro-al-microscopio.webp', ancho: 788, alto: 224,
      alt: 'Tres microfotografías electrónicas de cortes de tabletas con distinta estructura interna, con barras de escala de 200 micrómetros y 1 milímetro.',
      pie: 'Tres tabletas cortadas y vistas al microscopio electrónico. Por fuera son tabletas; por dentro, estructuras distintas. Esa diferencia es la que la evidencia del cambio tiene que descartar [5].',
      credito: { fuente: 'Martín-Illana A, Cazorla-Luna R, Notario-Pérez F, et al. Pharmaceutics. 2022;14(8):1567, figura 5', url: 'https://doi.org/10.3390/pharmaceutics14081567', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Un cambio ya aprobado por el comité interno de la planta, ¿puede implementarse?',
      respuesta: 'Depende de la casilla regulatoria. Algunos se implementan de inmediato y se notifican después; otros solo después de que el INVIMA expida y notifique el acto que los aprueba.',
    },
    {
      pregunta: 'Si el INVIMA pide información adicional, ¿el reloj sigue corriendo?',
      respuesta: 'No. El término se reactiva el día hábil siguiente a que el titular radique la respuesta. Cada día que tarde el titular se suma a la espera.',
    },
  ],
  objetivos: [
    'Separar el control de cambios interno de la modificación del registro sanitario.',
    'Ubicar un cambio en una de las cuatro casillas de calidad del Decreto 334 de 2022.',
    'Contar la fecha desde la cual un cambio con aprobación previa puede implementarse.',
    'Decidir qué evidencia técnica exige un cambio según el riesgo que introduce.',
  ],
  conceptos: [
    { icono: 'GitBranch', termino: 'Control de cambios', definicion: 'El proceso interno que evalúa, aprueba, implementa y verifica una modificación. La Resolución 1160 pide calificar y validar cualquier cambio significativo que pueda afectar la calidad [1].' },
    { icono: 'FileCheck', termino: 'Notificación de novedad', definicion: 'El aviso al INVIMA de un cambio que no requiere acto administrativo. Se incorpora al expediente y el cambio ya está implementado [2].' },
    { icono: 'Stamp', termino: 'Aprobación previa', definicion: 'El trámite de los cambios de riesgo moderado y mayor. El cambio solo se implementa cuando el INVIMA expide y notifica el acto administrativo [2].' },
    { icono: 'Clock', termino: 'Reactivación del término', definicion: 'Cuando el INVIMA requiere información, el plazo se detiene y vuelve a correr el día hábil siguiente a que el titular radique la respuesta [2].' },
    { icono: 'Package', termino: 'Condición establecida', definicion: 'En el lenguaje de la guía ICH Q12, el elemento del expediente que, si cambia, obliga a avisar a la autoridad. Es un concepto internacional, no una figura del decreto colombiano [3].' },
  ],
  mapa: {
    centro: 'Un cambio, dos relojes',
    ramas: [
      { titulo: 'Reloj interno', icono: 'GitBranch', nodos: ['Evaluar', 'Probar', 'Aprobar', 'Verificar'] },
      { titulo: 'Reloj regulatorio', icono: 'Clock', nodos: ['Clasificar', 'Radicar', 'Esperar el acto'] },
      { titulo: 'Las cuatro casillas', icono: 'Layers', nodos: ['Sin impacto', 'Riesgo menor', 'Riesgo moderado', 'Riesgo mayor'] },
      { titulo: 'Evidencia', icono: 'FlaskConical', nodos: ['Disolución', 'Estabilidad', 'Revalidación'] },
      { titulo: 'Después', icono: 'Eye', nodos: ['Verificar efectividad', 'Control posterior'] },
    ],
  },
  secciones: [
    {
      titulo: 'Dos relojes que no marcan lo mismo',
      parrafos: [
        'Melquiades tenía razón en su parte. Técnicamente, tres semanas bastan para fabricar lotes de ensayo con el grado nuevo y comparar.',
        'Rosalina tenía razón en la suya. El producto se vende con un registro sanitario, y ese registro describe el producto que se aprobó. Cambiar el recubrimiento puede obligar a modificar el registro antes de vender el primer lote.',
        'Son dos relojes distintos y el error clásico es confundirlos. El reloj interno mide cuánto tarda la planta en demostrar que el cambio no daña el producto. El reloj regulatorio mide desde cuándo ese producto cambiado puede salir al mercado.',
        'El Decreto 334 de 2022 es el que fija el segundo reloj en Colombia. Organiza las modificaciones en tres grupos: las administrativas y legales, las de calidad, y las de seguridad y eficacia [2].',
        'Dentro de las de calidad hay cuatro casillas, cada una con su trámite. Sin impacto sobre la calidad, riesgo menor, riesgo moderado y riesgo mayor [2].',
        'Aquí viene la advertencia honesta de esta clase. El decreto define las casillas y los plazos, pero no lista en cuál cae cada cambio concreto. Eso lo definen las guías que el INVIMA emite por tipo de medicamento, y hay que consultarlas para el producto que se tenga entre manos [2].',
      ],
    },
    {
      titulo: 'Qué significa cada casilla',
      parrafos: [
        'Un cambio **sin impacto sobre la calidad** se implementa de inmediato, apenas quede documentado por el fabricante. No requiere notificar al INVIMA. Los soportes se guardan y deben estar disponibles cuando esa entidad los pida [2].',
        'Un cambio de **riesgo menor** se notifica con su documentación de soporte. No hay acto administrativo: entra al expediente como notificación de novedad. Se implementa de inmediato y la notificación debe hacerse a más tardar un año después de haberlo implementado [2].',
        'Hay un detalle práctico en esa casilla que ahorra trabajo. Cuando hay más de una modificación de este tipo, pueden agruparse en una sola notificación, distinguiendo cada cambio [2].',
        'Un cambio de **riesgo moderado** se radica con sus soportes y se tramita con aprobación previa. El INVIMA tiene entre uno y tres meses siguientes a la radicación para expedir el acto administrativo [2].',
        'Un cambio de **riesgo mayor** sigue el mismo camino, con un plazo de entre tres y seis meses. Y ahí el decreto es más tajante. Solo podrá implementarse una vez el INVIMA expida y notifique el acto que lo aprueba [2].',
        'Las dos primeras casillas no son terreno libre. El decreto dice que esos cambios serán objeto de revisión y control posterior por parte del INVIMA [2]. Lo que cambia no es la exigencia, sino el momento en que alguien la revisa.',
      ],
    },
    {
      titulo: 'Contar los meses de verdad',
      parrafos: [
        'Supongamos, para este ejemplo, que la guía aplicable clasifica el cambio de Corozal como de riesgo moderado. Esa suposición es del ejemplo, no un dato: la clasificación real sale de la guía del INVIMA para ese tipo de medicamento.',
        'La planta radica el 3 de marzo. Si el INVIMA usa el plazo máximo de tres meses y no pide nada, el acto llegaría el 3 de junio.',
        'Ahora metamos el caso frecuente. El 3 de abril, al mes de radicado, el INVIMA requiere información adicional. Puede hacerlo por una única vez [2]. El término se detiene.',
        'El titular tiene un mes para responder, contado desde la comunicación del requerimiento. Puede pedir prórroga hasta por un término igual, antes de que ese plazo venza [2]. Si usa el mes completo, responde el 3 de mayo.',
        'El término se reactiva el día hábil siguiente, el 4 de mayo. Si del plazo máximo quedaban dos meses, el acto llegaría hacia el 4 de julio. La espera real pasó de tres meses a cerca de cuatro.',
        'Y si el titular pide la prórroga y usa el mes adicional, la fecha se corre hacia el 4 de agosto. Dicho de otro modo: cada día que tarda la respuesta es un día más de espera. Esa parte del calendario sí depende de la planta.',
        'Conviene decir qué es lectura y qué es texto. El decreto fija el plazo, el requerimiento por una única vez, el mes de respuesta con prórroga posible y la reactivación al día hábil siguiente [2]. Cómo se descuenta exactamente el tiempo ya consumido es la lectura razonable que hace este ejemplo, no una fórmula escrita en la norma.',
      ],
    },
    {
      titulo: 'Qué evidencia pide el cambio',
      parrafos: [
        'Mientras Rosalina cuenta meses, Melquiades tiene que decidir otra cosa: qué pruebas hacer. Y ahí el riesgo manda de verdad.',
        'La guía ICH Q9 nombra el control de cambios entre los usos de la gestión de riesgos. Sirve para evaluar el impacto del cambio sobre el producto final y sobre el resto del sistema de calidad [6].',
        'En la práctica, la pregunta es qué atributo del producto puede moverse. Si el recubrimiento controla cómo sale el fármaco, el atributo en riesgo es el perfil de disolución. La evidencia es comparar ese perfil entre el grado viejo y el nuevo.',
        'Si el recubrimiento protege de la humedad, el atributo es la estabilidad. La evidencia son lotes en condiciones de estudio, durante el tiempo que haga falta. Ese reloj no se acelera con más gente.',
        'Y si el cambio toca el equipo o los parámetros de aplicación, entra la revalidación. La Resolución 1160 exige calificar y validar cualquier cambio significativo que pueda afectar la calidad, directa o indirectamente [1].',
        'La guía ICH Q10 pide evaluar el cambio con el conocimiento que se tiene del producto y del proceso. Y pide verificar después que logró lo esperado, sin consecuencias no deseadas [7].',
      ],
    },
    {
      titulo: 'Lo que decidieron en Corozal',
      parrafos: [
        'La planta armó un plan con los dos relojes a la vista. Desarrollo arrancó los lotes de comparación de inmediato, sin esperar a la decisión regulatoria, porque esos datos hacen falta de todas formas.',
        'Rosalina preparó la radicación con los soportes completos. Su objetivo declarado era uno solo: que no llegara un requerimiento. Un expediente completo no garantiza nada, pero un expediente incompleto sí garantiza el mes perdido.',
        'Con seis meses de inventario y una espera que podía llegar a cuatro, el margen existía pero era estrecho. El comité decidió comprar el inventario que quedaba del grado viejo. Así no quedaba atrapado entre el fin del inventario y la fecha del acto.',
        'La planta tenía además cuatro cambios pequeños del año. Se implementaron el 10 de febrero, el 22 de abril, el 1 de julio y el 15 de septiembre. Como son de riesgo menor, pueden agruparse en una sola notificación [2].',
        'El plazo del grupo no es el del último cambio. Cada uno vence un año después de haberse implementado. La notificación agrupada debe radicarse antes del 10 de febrero del año siguiente, el límite del primero.',
        'Esa es la clase de detalle que no aparece en ninguna matriz de riesgos y hunde a una planta ordenada. El cambio estaba bien hecho, bien documentado y bien evaluado. Lo que faltaba era una fecha en un calendario.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Las cuatro casillas de calidad del Decreto 334 de 2022',
      alt: 'Tabla con las cuatro clases de cambio de calidad del Decreto 334 de 2022, qué trámite exige cada una, cuándo se puede implementar y en qué plazo.',
      columnas: ['Casilla', 'Trámite', 'Cuándo se implementa', 'Plazo'],
      filas: [
        ['Sin impacto sobre la calidad', 'Ninguno ante el INVIMA; se documenta', 'De inmediato, una vez documentado', 'No aplica'],
        ['Riesgo menor', 'Notificación de novedad con soportes', 'De inmediato', 'Notificar hasta un año después'],
        ['Riesgo moderado', 'Aprobación previa', 'Tras el acto administrativo', 'De 1 a 3 meses'],
        ['Riesgo mayor', 'Aprobación previa', 'Solo tras el acto notificado', 'De 3 a 6 meses'],
      ],
      nota: 'Las dos primeras casillas quedan sujetas a revisión y control posterior del INVIMA. En qué casilla cae cada cambio lo definen las guías del INVIMA por tipo de medicamento.',
      fuente: 'Decreto 334 de 2022, artículo 8, numerales 8.2.1 a 8.2.4 [2].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'Un cambio de riesgo moderado con requerimiento de por medio',
      alt: 'Línea de tiempo desde la radicación del 3 de marzo hasta el acto administrativo del 4 de julio, pasando por el requerimiento del 3 de abril y la respuesta del 3 de mayo.',
      hitos: [
        { cuando: '3 de marzo', titulo: 'Radicación', texto: 'La planta radica la solicitud con los soportes completos.', tono: 'bien' },
        { cuando: '3 de abril', titulo: 'Requerimiento', texto: 'El INVIMA pide información por una única vez. El término se detiene.', tono: 'alerta' },
        { cuando: '3 de mayo', titulo: 'Respuesta', texto: 'El titular radica la respuesta usando el mes completo.', tono: 'alerta' },
        { cuando: '4 de mayo', titulo: 'Se reactiva', texto: 'El término vuelve a correr el día hábil siguiente.', tono: 'normal' },
        { cuando: '4 de julio', titulo: 'Acto administrativo', texto: 'Desde esta fecha se puede implementar el cambio.', tono: 'bien' },
      ],
      nota: 'Fechas de ejemplo con el plazo máximo de tres meses. Sin requerimiento, el tope habría sido el 3 de junio.',
      fuente: 'Decreto 334 de 2022, artículo 8, numeral 8.2.3 [2].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Implementar antes del acto',
      texto: 'En los cambios de riesgo moderado y mayor, el decreto condiciona la implementación a que el INVIMA expida y notifique el acto administrativo que los aprueba [2]. Fabricar y vender antes de esa fecha deja el producto por fuera de lo que describe su registro sanitario.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: '¿Desde cuándo puedo implementar este cambio?',
      alt: 'Flujo que lleva de la pregunta sobre la casilla regulatoria a la fecha desde la cual se puede implementar el cambio.',
      preguntas: [
        {
          pregunta: '¿La guía del INVIMA ubica el cambio como sin impacto sobre la calidad?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Documéntalo y impleméntalo. Guarda los soportes para el control posterior.', tono: 'bien' },
            { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Es de riesgo menor?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Impleméntalo y notifica antes de un año. Puedes agruparlo con otros.', tono: 'normal' },
            { cuando: 'No, es moderado o mayor', hacer: 'Radica con soportes completos y pasa a la última pregunta.', tono: 'alerta', sigue: true },
          ],
        },
        {
          pregunta: '¿Ya llegó el acto administrativo notificado?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Desde esa fecha puedes implementar. Verifica después que el cambio hizo lo que se esperaba.', tono: 'bien' },
            { cuando: 'No', hacer: 'No fabriques para vender. Si hubo requerimiento, responde rápido: ese tiempo lo pones tú.', tono: 'alto' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un cambio de riesgo menor se implementó el 10 de febrero. ¿Hasta cuándo hay plazo para notificarlo?',
      opciones: [
        { texto: 'Hasta el cierre del año calendario en que se implementó, porque así se agrupan todas las novedades del período.', correcta: false, retro: 'El plazo no se cuenta por año calendario sino desde la fecha de implementación de cada cambio.' },
        { texto: 'Hasta el 10 de febrero del año siguiente.', correcta: true, retro: 'Exacto. El decreto da hasta un año después de haberse implementado el cambio.' },
        { texto: 'No hay plazo definido mientras los soportes estén disponibles para cuando el INVIMA los solicite.', correcta: false, retro: 'Esa es la regla de los cambios sin impacto. Los de riesgo menor sí se notifican, y con plazo.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'El INVIMA requiere información el 3 de abril y la planta responde el 3 de mayo. ¿Qué pasa con el plazo?',
      opciones: [
        { texto: 'Siguió corriendo durante ese mes, porque el término es continuo desde la fecha de radicación de la solicitud.', correcta: false, retro: 'El decreto es explícito: el término se reactiva después de la respuesta, lo que implica que estaba detenido.' },
        { texto: 'Se reactiva el día hábil siguiente a la radicación de la respuesta.', correcta: true, retro: 'Correcto. Y por eso el mes que tarde el titular se suma a su propia espera.' },
        { texto: 'Vuelve a empezar desde cero, con el plazo completo contado otra vez desde la respuesta del titular.', correcta: false, retro: 'No empieza de nuevo: se reactiva. El tiempo ya transcurrido antes del requerimiento no se devuelve.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: '¿Quieres ver cómo encaja el cambio en el sistema de calidad?', texto: 'Este artículo explica qué es un sistema de gestión de calidad y qué procesos lo componen.', boton: 'Ver el sistema', ruta: '/articulos/que-es-un-sistema-de-gestion-de-calidad' },
    { titulo: 'Pon a prueba lo regulatorio', texto: 'El examen de asuntos regulatorios incluye registro sanitario, modificaciones y trámites ante el INVIMA.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'La fecha desde la que se puede vender',
    enunciado: 'La planta de Corozal radica el cambio del recubrimiento el 3 de marzo. Para este ejemplo suponemos que la guía aplicable lo clasifica como de riesgo moderado, con el plazo máximo de tres meses. El 3 de abril el INVIMA requiere información adicional.',
    pasos: [
      { titulo: 'Fijar el tope sin requerimiento', accion: 'Tres meses desde el 3 de marzo llevan al 3 de junio.', porque: 'El decreto da entre uno y tres meses siguientes a la radicación para expedir el acto [2].' },
      { titulo: 'Detener el reloj con el requerimiento', accion: 'El 3 de abril llega el requerimiento. El INVIMA puede hacerlo por una única vez.', porque: 'Mientras el titular no responda, el término para resolver no corre.' },
      { titulo: 'Contar el mes de respuesta', accion: 'El titular tiene un mes desde la comunicación. Si lo usa completo, responde el 3 de mayo.', porque: 'Puede pedir prórroga hasta por un término igual, pero antes de que venza el plazo concedido.' },
      { titulo: 'Reactivar y sumar lo que faltaba', accion: 'El término se reactiva el 4 de mayo. Si quedaban dos meses del tope, el acto llega hacia el 4 de julio.', porque: 'Un mes se había consumido antes del requerimiento. Esta resta es la lectura del ejemplo, no una fórmula del decreto.' },
      { titulo: 'Traducir a decisión de planta', accion: 'La espera pasó de tres a cerca de cuatro meses. Con seis meses de inventario, el margen se reduce a dos.', porque: 'La decisión de comprar inventario adicional del grado viejo depende justamente de ese margen.' },
    ],
    conclusion: 'El primer lote con el recubrimiento nuevo no puede venderse antes del acto administrativo notificado. En el escenario con requerimiento y respuesta en el último día, esa fecha ronda el 4 de julio, y con prórroga se iría hacia el 4 de agosto.',
  },
  practica: {
    titulo: 'Cuatro cambios y una sola notificación', objetivo: 2,
    enunciado: 'Otra planta implementó cuatro cambios de riesgo menor durante el año: el 10 de febrero, el 22 de abril, el 1 de julio y el 15 de septiembre. Quiere agruparlos en una sola notificación para ahorrar trámite, y pregunta hasta cuándo puede esperar. Las fechas son un ejemplo.',
    preguntas: [
      '¿Hasta cuándo vence el plazo de cada cambio por separado?',
      '¿Cuál es la fecha límite de la notificación agrupada?',
      '¿Qué riesgo corre la planta si espera hasta el límite del último cambio?',
    ],
    pistas: [
      'El plazo se cuenta desde la fecha en que cada cambio se implementó, no desde que se aprobó internamente.',
      'Agrupar no amplía ningún plazo: solo junta varios avisos en un documento.',
      'Piensa qué pasa con el cambio más antiguo si la notificación se radica en octubre del año siguiente.',
    ],
    solucion: [
      '**Vencimientos individuales:** 10 de febrero, 22 de abril, 1 de julio y 15 de septiembre del año siguiente.',
      '**Límite del grupo:** el 10 de febrero, que es el vencimiento del cambio más antiguo.',
      '**El riesgo:** si espera hasta septiembre, tres de los cuatro cambios quedan notificados fuera del plazo que fija el decreto.',
      '**La salida práctica:** agrupar por trimestre, o radicar la notificación agrupada cada vez que se acerque el vencimiento del cambio más antiguo del grupo.',
    ],
  },
  caso: {
    titulo: 'El lote que ya está fabricado', objetivo: 1,
    contexto: 'Producción adelantó un lote con el grado nuevo de recubrimiento para no parar la línea. El cambio está radicado y en trámite de aprobación previa, pero el acto administrativo todavía no llega. El lote cumple todas las especificaciones y está en cuarentena.',
    pregunta: '¿Qué hace Rosalina?',
    opciones: [
      { texto: 'Deja el lote retenido hasta que llegue el acto notificado y abre una desviación por haber fabricado antes de la autorización.', correcta: true, retro: 'Correcto. El producto cumple especificaciones, pero no corresponde a lo que el registro describe hoy, y el desvío de procedimiento hay que documentarlo.' },
      { texto: 'Libera el lote, porque cumple todas las especificaciones de calidad y el trámite de modificación ya está radicado ante el INVIMA.', correcta: false, retro: 'Radicar no es aprobar. El decreto condiciona la implementación al acto administrativo notificado.' },
      { texto: 'Libera el lote con una nota interna que explique el contexto y lo deja a la espera de que el acto llegue después.', correcta: false, retro: 'Una nota interna no cambia el estado regulatorio del producto que sale al mercado.' },
      { texto: 'Destruye el lote de inmediato para evitar cualquier discusión durante la próxima visita de inspección.', correcta: false, retro: 'Destruir producto conforme antes de analizar la situación es una pérdida evitable. Primero se retiene y se evalúa.' },
    ],
  },
  errores: [
    { error: 'Confundir la aprobación interna del comité con la autorización para vender.', correccion: 'Son dos relojes. En riesgo moderado y mayor, la venta espera el acto administrativo notificado [2].' },
    { error: 'Suponer que el plazo del INVIMA corre mientras se responde un requerimiento.', correccion: 'El término se reactiva el día hábil siguiente a la radicación de la respuesta [2].' },
    { error: 'Agrupar cambios de riesgo menor y contar el plazo desde el último.', correccion: 'Cada cambio vence un año después de su propia implementación. Manda el más antiguo [2].' },
    { error: 'Afirmar en qué casilla cae un cambio sin mirar la guía del producto.', correccion: 'El decreto define las casillas; la clasificación concreta está en las guías del INVIMA por tipo de medicamento [2].' },
    { error: 'Cerrar el cambio el día en que se implementa.', correccion: 'Falta verificar que logró lo esperado y sin consecuencias no deseadas, como pide ICH Q10 [7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos relojes corren en paralelo en un cambio?', respuesta: 'El interno, que mide cuánto tarda la planta en demostrar que el cambio no daña el producto, y el regulatorio, que define desde cuándo puede venderse.' },
    { objetivo: 2, pregunta: '¿Cuáles son las cuatro casillas de calidad del Decreto 334 de 2022?', respuesta: 'Sin impacto sobre la calidad, riesgo menor, riesgo moderado y riesgo mayor.' },
    { objetivo: 2, pregunta: '¿Qué pasa con los cambios que no requieren acto administrativo?', respuesta: 'Se implementan y quedan sujetos a revisión y control posterior del INVIMA.' },
    { objetivo: 3, pregunta: '¿Cuántas veces puede el INVIMA requerir información en un trámite de modificación?', respuesta: 'Por una única vez, y el titular tiene un mes para responder, con prórroga posible hasta por un término igual.' },
    { objetivo: 3, pregunta: '¿Desde cuándo se puede implementar un cambio de riesgo mayor?', respuesta: 'Solo una vez el INVIMA expide y notifica el acto administrativo que lo aprueba.' },
    { objetivo: 4, pregunta: '¿Qué evidencia pide un cambio que puede mover la velocidad de liberación del fármaco?', respuesta: 'La comparación de perfiles de disolución entre la versión anterior y la nueva, y la estabilidad si el cambio también protege de la humedad.' },
  ],
  resumen: [
    'Un cambio corre con **dos relojes**: el técnico y el regulatorio, y no marcan lo mismo.',
    'El Decreto 334 de 2022 define **cuatro casillas** de calidad con trámites distintos [2].',
    'En riesgo moderado y mayor, se implementa **solo tras el acto** notificado [2].',
    'Un requerimiento **detiene el término**, que se reactiva tras la respuesta del titular [2].',
    'Los cambios de riesgo menor se notifican **hasta un año** después de implementarlos [2].',
  ],
  referencias: [
    R1160('Anexo 1, numeral 4.4'),
    D334('Artículo 5 y artículo 8, numerales 8.1 a 8.2.4'),
    Q12('Capítulos 3 y 5'),
    RODING,
    MARTIN,
    Q9('Anexo II.3'),
    Q10('Sección 3.2.3'),
  ],
  keywords: [
    'control de cambios basado en riesgo', 'Decreto 334 de 2022 modificaciones', 'riesgo menor moderado mayor INVIMA', 'notificación de novedad registro sanitario',
    'aprobación previa modificación registro', 'plazos INVIMA modificación', 'cambio de recubrimiento tabletas', 'condiciones establecidas ICH Q12',
  ],
};
