/**
 * Fuentes abiertas el 27-dic-2026.
 *
 * Textos en PubMed Central: Mestdagh 2023 (manejo del dolor oncológico, escalera adaptada y
 * proporción de dolor refractario), Sulistio 2024 (ensayo piloto de rotación a metadona en
 * dolor óseo maligno refractario; de ahí las dos imágenes) y Sampaio-Cunha 2022 (hiperalgesia
 * inducida por opioides). Normativa colombiana leída de primera mano: Resolución 1478 de 2006
 * (recetario oficial, cantidad máxima y plazo de quince días para dispensar). Fichas técnicas
 * en CIMA: Sevredol 10 mg (morfina) y Fentanilo Matrix Cinfa 25 microgramos/h.
 *
 * NO se abrieron: tablas de conversión entre opioides; el caso no da equivalencias numéricas.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Caso clínico: dolor oncológico, rotación de opioides y dispensación de control especial',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Esta clase cierra la unidad del dolor con un solo caso que junta todo: un dolor que cambia, un opioide que deja de servir, un parche que se usa mal y un trámite que puede dejar a una persona sin medicamento. Es la clase donde se ve si lo anterior sirve en la vida real.' },
  objetivo: 'El objetivo de esta clase es que integres farmacología, comunicación y normativa en un caso de dolor oncológico.',
  gancho: {
    titulo: 'Tres problemas en una sola consulta',
    texto: 'Don Aurelio tiene 69 años, cáncer de próstata con metástasis en la columna y la pelvis. Usa morfina oral desde hace cuatro meses y le han subido la dosis dos veces. Su hija llega a la farmacia con tres cosas: el dolor volvió y ahora baja por la pierna como corrientazo, le pusieron un parche de fentanilo hace dos días y «no le ha hecho nada», y trae la fórmula de morfina expedida hace dieciséis días. Tienes diez minutos y tres problemas distintos. Esta clase los desarma uno por uno.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/cambio-del-dolor-tras-rotar-opioide.webp', ancho: 751, alto: 473,
      alt: 'Gráfica con cuatro líneas, dos continuas abajo y dos punteadas arriba, que bajan desde el día cero hasta el día catorce.',
      pie: 'Cómo cambió el dolor tras rotar de opioide en un ensayo piloto, en inglés. Las líneas continuas son el dolor promedio y las punteadas el peor dolor; el gris corresponde a quienes rotaron a metadona y el negro a quienes rotaron a otro opioide. El dolor baja en ambos grupos, con diferencias pequeñas: por eso los autores piden estudios más grandes.',
      credito: { fuente: 'Sulistio M, Gorelik A, Tee HJ, et al. Support Care Cancer. 2024;32(8):495, figura 3', url: 'https://doi.org/10.1007/s00520-024-08706-w', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/seguimiento-del-dolor-en-un-estudio.webp', ancho: 649, alto: 748,
      alt: 'Diagrama de cajas conectadas por flechas, desde la selección de participantes hasta la salida del estudio.',
      pie: 'Cómo se siguió a cada participante en ese mismo ensayo, en inglés. Fíjate en la caja de seguimiento: el dolor se midió en los días 3, 5, 7, 10 y 14. Una rotación no es un cambio de fórmula y ya; exige medir en fechas definidas y tener claro cuándo parar.',
      credito: { fuente: 'Sulistio M, Gorelik A, Tee HJ, et al. Support Care Cancer. 2024;32(8):495, figura 1', url: 'https://doi.org/10.1007/s00520-024-08706-w', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Si el dolor cambia de carácter, ¿basta con subir la dosis?', respuesta: 'No. Un dolor que pasa a ser corrientazo apunta a un componente neuropático, que responde a otros medicamentos.' },
    { pregunta: '¿Es normal que un parche de fentanilo no alivie a las 48 horas?', respuesta: 'Puede serlo: tarda horas en empezar y días en alcanzar el equilibrio, y por eso hace falta analgesia de rescate.' },
  ],
  objetivos: [
    'Ordenar los problemas de un caso complejo por prioridad.',
    'Reconocer el componente neuropático dentro de un dolor oncológico.',
    'Explicar los tiempos de un parche y el sentido de la rotación.',
    'Resolver un bloqueo normativo sin dejar al paciente sin tratamiento.',
  ],
  conceptos: [
    { icono: 'ListOrdered', termino: 'Priorizar', definicion: 'Atender primero lo que pone en riesgo a la persona o deja el dolor sin cobertura.' },
    { icono: 'Zap', termino: 'Dolor mixto', definicion: 'Combinación de daño en tejidos y de nervio, frecuente en cáncer y a menudo no detectada [1].' },
    { icono: 'Repeat', termino: 'Rotación', definicion: 'Cambio de un opioide por otro, con cálculo prudente y seguimiento en fechas definidas [2].' },
    { icono: 'FileCheck', termino: 'Plazo de dispensación', definicion: 'Es infracción dispensar un medicamento de control especial pasados quince días de expedida la fórmula [3].' },
  ],
  mapa: {
    centro: 'El caso de don Aurelio',
    ramas: [
      { titulo: 'Problema 1', icono: 'Zap', nodos: ['El dolor cambió', 'Corrientazo por la pierna', 'Posible componente neuropático'] },
      { titulo: 'Problema 2', icono: 'Timer', nodos: ['Parche hace dos días', 'Sin alivio', 'Falta rescate'] },
      { titulo: 'Problema 3', icono: 'FileText', nodos: ['Fórmula de 16 días', 'No se puede dispensar', 'Hay que resolver el camino'] },
      { titulo: 'Tu salida', icono: 'ClipboardCheck', nodos: ['Registrar', 'Explicar', 'Gestionar', 'Agendar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero, ordenar',
      parrafos: [
        'Con tres problemas encima, el error típico es resolver el más fácil, que casi siempre es el trámite.',
        'Vale la pena nombrar algo que no está en la lista de problemas y pesa igual: la hija está asustada y con afán. Si la conversación empieza por lo que no se puede hacer, lo demás ya no se escucha.',
        'El orden correcto empieza por lo que deja a la persona sin cobertura del dolor **hoy**. Don Aurelio tiene morfina en casa. Pero la fórmula vencida significa que en pocos días no la tendrá.',
        'Después va lo que puede estar mal planteado: un parche que lleva dos días sin aliviar, sin que nadie haya explicado sus tiempos.',
        'Y al final, lo que exige una decisión médica: el cambio de carácter del dolor, que apunta a otro mecanismo.',
        'Conviene recordar un dato que ayuda a no minimizar: entre el 10 y el 20 por ciento de las personas con dolor oncológico siguen con dolor mal controlado pese a tratamiento estándar [1]. Un caso como este no es una rareza.',
        'Una forma práctica de ordenar es preguntarse tres cosas. Qué pone en riesgo a la persona ahora. Qué puedo resolver yo. Y qué debo pasar, por escrito, a quien decide.',
        'Esa última distinción evita dos extremos igual de malos. Uno, decidir lo que no te corresponde. Otro, devolver a la familia sin nada.',
      ],
    },
    {
      titulo: 'El dolor que cambió',
      parrafos: [
        'Que el dolor baje por la pierna «como corrientazo» no es un detalle de lenguaje. Es la descripción típica de un componente **neuropático**.',
        'En el cáncer esto es frecuente: hay daño de tejidos, compresión de nervios y a veces sensibilización central, todo a la vez. La revisión del tema insiste en que ese componente **se pasa por alto con frecuencia** [1].',
        'Importa porque cambia el tratamiento. Si el dolor tiene un componente neuropático, subir la morfina rinde poco y suma efectos adversos; lo que suele hacer falta es un adyuvante [1].',
        'Hay una segunda posibilidad que ya viste: la **hiperalgesia inducida por opioides**, en la que el propio medicamento aumenta la sensibilidad al dolor [5]. La pista es que cada aumento mejoró poco y por poco tiempo.',
        'Y hay una tercera, menos elegante pero muy real: que la enfermedad haya progresado y aparezcan lesiones nuevas.',
        'Las tres posibilidades pueden coexistir, y en la práctica suelen hacerlo. Por eso el objetivo no es escoger una, sino describir bien lo que ocurre para que el equipo pueda separarlas.',
        'Ninguna de las tres la decides tú. Las tres se deciden mejor si alguien escribe lo que la hija contó.',
      ],
    },
    {
      titulo: 'El parche que «no sirvió»',
      parrafos: [
        'Aquí hay una explicación farmacológica sencilla y una conversación que no ocurrió.',
        'El fentanilo transdérmico tarda horas en empezar a actuar y días en alcanzar su equilibrio. Su ficha indica que, tras subir la dosis, pueden pasar **hasta seis días** hasta el nuevo equilibrio, y que el parche **se cambia cada 72 horas** [4].',
        'Con dos días puestos, esperar alivio completo es esperar algo que el medicamento no puede dar todavía. Para ese intervalo existe la analgesia de **rescate**, que es justo lo que parece faltar.',
        'Esto pasa con frecuencia cuando el parche se inicia al alta hospitalaria. La indicación llega escrita, pero nadie se detiene a explicar que el alivio no es inmediato.',
        'La pregunta clave es si le explicaron eso. Si nadie lo hizo, la familia concluye que el tratamiento falló, y ahí empiezan los errores: poner otro parche encima, calentarlo o abandonarlo.',
        'Conviene además confirmar si el parche sigue pegado. Con sudor o con piel muy seca puede despegarse en parte, y entonces entra menos medicamento del indicado.',
        'También conviene revisar lo básico: dónde lo puso, si retiró el anterior y si hay alguna fuente de calor cerca, porque el calor aumenta la absorción.',
        'Hay un detalle que conviene preguntar siempre: si la familia sabe qué hacer con el parche retirado. Un parche usado conserva medicamento, y en una casa con nietos eso importa.',
        'Y hay un punto que une este problema con el anterior: si don Aurelio tiene morfina oral y además un parche, alguien debe tener claro cuál es el de fondo y cuál el de rescate.',
      ],
    },
    {
      titulo: 'La fórmula de dieciséis días',
      parrafos: [
        'Este es el problema que se resuelve en el mostrador, y el que más se resuelve mal.',
        'Se resuelve mal de dos formas opuestas. Unos dispensan igual, por compasión, y se exponen. Otros responden solo «no se puede» y dejan el problema entero en manos de la familia.',
        'La norma colombiana tipifica como infracción dispensar un medicamento de control especial con **más de quince días** de expedida la prescripción [3]. Dieciséis días superan el plazo.',
        'Así que no se puede dispensar, y no hay interpretación generosa que valga: el original queda en quien dispensa y el registro tiene que cuadrar [3].',
        'Pero la respuesta no puede terminar ahí. La hija viajó, el papá tiene dolor y el medicamento se acaba.',
        'Lo que sí puedes hacer es bastante. Explicar con claridad por qué. Escribir qué necesita exactamente y a quién acudir. Verificar si hay otra institución más cercana. Y, si está en tu mano, llamar tú para agilizar la nueva prescripción.',
        'Y una medida evita el próximo viaje perdido. Dejar por escrito la fecha de expedición, la fecha límite y el día de la siguiente cita. La prescripción cubre hasta 30 días de tratamiento [3].',
      ],
    },
    {
      titulo: 'Lo que entregas al equipo',
      parrafos: [
        'Tu producto final no es un medicamento. Es una nota corta y precisa.',
        'Esa nota tiene una virtud que no se nota hasta que falta: convierte lo que contó la familia en información clínica. Sin ella, cada consulta vuelve a empezar de cero.',
        'Debe decir **qué cambió en el dolor**: que ahora baja por la pierna como corrientazo y que molesta el roce, si es el caso.',
        'Debe decir **qué pasó con cada ajuste**: que las dos subidas de morfina mejoraron poco y por poco tiempo.',
        'Debe decir **desde cuándo** ocurre cada cosa: cuatro meses de morfina, dos aumentos, dos días de parche. Las fechas ordenan la historia mejor que cualquier adjetivo.',
        'Debe decir **qué está usando ahora**: morfina oral, parche desde hace dos días, y si tiene o no rescate indicado.',
        'Y debe decir **qué está bloqueado**: que la fórmula venció y necesita una nueva prescripción para seguir recibiendo su morfina.',
        'Con eso el equipo puede plantear lo que corresponda. Sumar un adyuvante, revisar si hay hiperalgesia o rotar de opioide. Y si rotan, ya sabes lo que implica: empezar por debajo de lo calculado, con rescates y seguimiento en fechas definidas, como muestra la segunda imagen [2].',
        'La evidencia sobre rotación sigue siendo preliminar, y los propios autores del ensayo piden estudios más grandes [2]. Eso no la invalida: la coloca en su sitio, como una herramienta razonable que exige vigilancia.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Los tres problemas, ordenados',
      alt: 'Primero el acceso al medicamento, luego el uso del parche y después el cambio de carácter del dolor.',
      columnas: ['Problema', 'De quién es la decisión', 'Qué haces tú'],
      filas: [
        ['**Fórmula vencida**', 'Normativa; no hay margen [3]', 'Explicar, gestionar la nueva prescripción y dejar fechas por escrito'],
        ['**Parche sin alivio a las 48 horas**', 'Médica, si falta rescate', 'Explicar los tiempos del parche y revisar cómo lo usa [4]'],
        ['**Dolor que cambió de carácter**', 'Médica', 'Registrar la descripción y la respuesta a cada ajuste [1,4]'],
      ],
      fuente: 'Resolución 1478 de 2006 [3], ficha del fentanilo [4] y revisiones de dolor oncológico [1] e hiperalgesia [5].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Dos días de parche no son un fracaso',
      texto: 'El fentanilo transdérmico tarda horas en empezar y, tras un ajuste, hasta seis días en alcanzar el equilibrio. Sin analgesia de rescate, ese intervalo lo vive la persona con dolor. Antes de concluir que no sirve, revisa si hay rescate indicado.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Llega un caso con varios problemas',
      alt: 'Se atiende primero el acceso al medicamento, luego el uso correcto y al final lo que exige decisión médica.',
      preguntas: [
        { pregunta: '¿Se queda hoy o en días sin su analgésico?', respuestas: [
          { cuando: 'Sí', hacer: 'Resolver primero el acceso: nueva prescripción, institución, fechas [3].', tono: 'alto', sigue: true },
          { cuando: 'No', hacer: 'Pasar a revisar cómo está usando el tratamiento.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Está usando bien lo que tiene, con rescate incluido?', respuestas: [
          { cuando: 'No', hacer: 'Explicar tiempos y técnica; señalar la falta de rescate [4].', tono: 'alerta', sigue: true },
          { cuando: 'Sí', hacer: 'Describir el dolor con detalle y su respuesta a cada ajuste.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿El dolor cambió de carácter o apareció alodinia?', respuestas: [
          { cuando: 'Sí', hacer: 'Escribirlo y remitir: puede haber componente neuropático o hiperalgesia [1,4].', tono: 'alerta' },
          { cuando: 'No', hacer: 'Dejar la nota, agendar y acordar cuándo se revisa.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con las fuentes de la clase [1,3,4,5].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'El dolor de don Aurelio ahora baja por la pierna como corrientazo. ¿Qué significa?',
      opciones: [
        { texto: 'Que la dosis de morfina se quedó corta y hay que subirla otra vez.', correcta: false, retro: 'El cambio de carácter apunta a otro mecanismo, no solo a falta de dosis [1].' },
        { texto: 'Que hay un componente neuropático.', correcta: true, retro: 'En cáncer es frecuente y se pasa por alto con frecuencia [1].' },
        { texto: 'Que el parche está mal puesto.', correcta: false, retro: 'Un parche mal puesto da menos efecto, pero no cambia el carácter del dolor.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'La fórmula de morfina tiene dieciséis días. ¿Qué haces?',
      opciones: [
        { texto: 'Dispensar por una vez, dado que viven lejos.', correcta: false, retro: 'Pasados los quince días está tipificado como infracción [3].' },
        { texto: 'No dispensar y gestionar la nueva prescripción.', correcta: true, retro: 'Se cumple la norma y se resuelve el acceso, que es el problema real [3].' },
        { texto: 'Dispensar la mitad y pedir que vuelva con fórmula nueva.', correcta: false, retro: 'Reducir la cantidad no corrige el plazo vencido.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Repasa un opioide del día a día', texto: 'Qué vigilar al entregar tramadol y qué explicar a la familia.', boton: 'Consultar la ficha', ruta: '/vademecum/tramadol' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de farmacología general, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'Diez minutos bien usados',
    enunciado: 'La hija de don Aurelio está en el mostrador, con afán y con los tres problemas. Tienes diez minutos antes de que se vaya.',
    pasos: [
      { titulo: 'Pregunta cómo duele ahora', accion: 'Dejas que describa el dolor con sus palabras y anotas «corrientazo que baja por la pierna».', porque: 'Esa descripción orienta al componente neuropático [1].' },
      { titulo: 'Reconstruye la respuesta a los ajustes', accion: 'Preguntas cuánto duró la mejoría tras cada subida de morfina.', porque: 'Mejorías cortas y repetidas abren la sospecha de hiperalgesia [5].' },
      { titulo: 'Revisa el parche', accion: 'Preguntas cuándo se lo pusieron, si retiraron alguno anterior y si tiene algo para los picos de dolor.', porque: 'A las 48 horas el parche aún no alcanza su equilibrio [4].' },
      { titulo: 'Resuelve el trámite', accion: 'Explicas por qué no puedes dispensar, escribes qué necesita y a quién acudir, y verificas dónde queda más cerca.', porque: 'El plazo de quince días no admite excepción, pero el acceso sí se puede gestionar [3].' },
      { titulo: 'Entrega la nota', accion: 'Le das una hoja con el cambio del dolor, la respuesta a los ajustes, el tratamiento actual y lo que está bloqueado.', porque: 'Esa hoja es lo que convierte una consulta apurada en una decisión informada.' },
    ],
    conclusion: 'Se fue sin el medicamento que vino a buscar, pero con el camino resuelto y con información que su equipo no tenía.',
  },
  practica: {
    titulo: 'La misma familia, un mes después', objetivo: [3, 4],
    enunciado: 'Un mes después, don Aurelio está con fentanilo en parche y un adyuvante para el dolor neuropático. La hija cuenta que el dolor mejoró, pero que los últimos cuatro días de cada mes se quedan sin parches porque la fórmula no alcanza.',
    preguntas: ['¿Qué está pasando?', '¿Qué revisas?', '¿Qué propones?'],
    pistas: ['Cuenta cuántos parches necesita al mes.', 'Mira los plazos de la norma.', 'La solución es de circuito, no de dosis.'],
    solucion: [
      '**La cuenta no cuadra con el intervalo real.** El parche se cambia cada 72 horas [4], así que el mes necesita un número de parches que la fórmula debe cubrir completo.',
      '**Revisas la cantidad prescrita y las fechas.** La prescripción puede cubrir hasta 30 días de tratamiento [3], y la dispensación debe hacerse dentro de los quince días siguientes a su expedición [3].',
      '**Propones ajustar el circuito**: que la cantidad corresponda a los cambios cada 72 horas, y que la cita quede agendada antes de que se acabe el medicamento. Lo dejas por escrito para el equipo.',
    ],
  },
  caso: {
    titulo: 'La decisión del equipo', objetivo: [1, 3],
    contexto: 'Con tu nota, el equipo evalúa a don Aurelio. Alguien propone subir otra vez la morfina, porque «es lo más rápido».',
    pregunta: '¿Qué aportas?',
    opciones: [
      { texto: 'Nada: la decisión de dosis es médica y no te corresponde opinar.', correcta: false, retro: 'Aportar información farmacológica no es decidir la dosis; es parte del trabajo del servicio.' },
      { texto: 'Que el dolor cambió de carácter y que los ajustes previos rindieron poco.', correcta: true, retro: 'Esos dos datos abren la puerta al adyuvante, a la sospecha de hiperalgesia o a la rotación [1,4].' },
      { texto: 'Que debe rotarse a metadona, porque está demostrado que es superior.', correcta: false, retro: 'El ensayo disponible es piloto y sus autores piden estudios más grandes [2].' },
      { texto: 'Que suspendan los opioides y empiecen de cero.', correcta: false, retro: 'Dejaría el dolor sin control y provocaría síntomas de retirada.' },
    ],
  },
  errores: [
    { error: 'Resolver primero el trámite y dejar el dolor para después.', correccion: 'El orden lo marca lo que deja a la persona sin cobertura.' },
    { error: 'Interpretar «no le hizo nada» como fracaso del parche a las 48 horas.', correccion: 'Aún no alcanza el equilibrio; lo que falta suele ser el rescate [4].' },
    { error: 'Dispensar con la fórmula vencida por compasión.', correccion: 'Es una infracción; lo que ayuda de verdad es gestionar la nueva prescripción [3].' },
    { error: 'Ignorar la descripción del dolor por falta de tiempo.', correccion: 'Es el dato que más cambia el tratamiento [1].' },
    { error: 'Presentar la rotación como una certeza.', correccion: 'La evidencia disponible es preliminar [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué se atiende primero en un caso con varios problemas?', respuesta: 'Lo que deja a la persona sin cobertura del dolor.' },
    { objetivo: 2, pregunta: '¿Qué sugiere un dolor que baja por la pierna como corrientazo?', respuesta: 'Un componente neuropático.' },
    { objetivo: 3, pregunta: '¿Cada cuánto se cambia el parche de fentanilo?', respuesta: 'Cada 72 horas.' },
    { objetivo: 3, pregunta: '¿Qué falta cuando un parche nuevo no alivia los primeros días?', respuesta: 'Analgesia de rescate indicada para ese intervalo.' },
    { objetivo: 4, pregunta: '¿Qué plazo tiene la dispensación de un medicamento de control especial?', respuesta: 'Quince días desde que se expidió la prescripción.' },
    { objetivo: 4, pregunta: '¿Qué debe contener tu nota al equipo?', respuesta: 'Qué cambió en el dolor, qué pasó con cada ajuste, qué usa ahora y qué está bloqueado.' },
  ],
  resumen: [
    'Ordena por lo que **deja a la persona sin cobertura**, no por lo que es más fácil.',
    'Un dolor que pasa a **corrientazo** apunta a componente neuropático [1].',
    'Un parche de dos días **aún no alcanza el equilibrio**: lo que falta suele ser el rescate [4].',
    'Pasados **quince días**, no se dispensa; pero sí se gestiona el acceso [3].',
    'Tu entrega final es una **nota precisa** que permite decidir a quien decide.',
  ],
  referencias: [
{ cita: 'Mestdagh F, Steyaert A, Lavand’homme P. Cancer Pain Management: A Narrative Review of Current Concepts, Strategies, and Techniques. Curr Oncol. 2023;30(7):6838-58.', url: 'https://doi.org/10.3390/curroncol30070500' },
    { cita: 'Sulistio M, Gorelik A, Tee HJ, Wojnar R, Kissane D, Michael N. Methadone versus other opioids for refractory malignant bone pain: a pilot randomised controlled study. Support Care Cancer. 2024;32(8):495.', url: 'https://doi.org/10.1007/s00520-024-08706-w' },
    { cita: 'Colombia, Ministerio de la Protección Social. Resolución 1478 de 2006 [Internet]. Bogotá: Régimen Legal de Bogotá [citado 27 dic 2026]. Disponible en: https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=20670', url: 'https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=20670' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Fentanilo Matrix Cinfa 25 microgramos/h parches transdérmicos EFG [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/71853/FT_71853.html', url: 'https://cima.aemps.es/cima/dochtml/ft/71853/FT_71853.html' },
    { cita: 'Sampaio-Cunha TJ, Martins I. Knowing the Enemy Is Halfway towards Victory: A Scoping Review on Opioid-Induced Hyperalgesia. J Clin Med. 2022;11(20):6161.', url: 'https://doi.org/10.3390/jcm11206161' },
  ],
  keywords: ['dolor oncológico', 'rotación de opioides', 'parche de fentanilo', 'dolor neuropático en cáncer', 'dispensación de control especial', 'Resolución 1478 de 2006', 'analgesia de rescate', 'caso clínico de dolor'],
};
