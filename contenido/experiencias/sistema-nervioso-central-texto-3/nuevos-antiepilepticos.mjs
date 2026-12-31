/**
 * Fuentes abiertas el 27-dic-2026.
 *
 * Fichas técnicas en CIMA: Lamictal 100 mg (lamotrigina; 4.2 y 4.4: escalada de dosis, riesgo
 * de erupción cutánea grave de aproximadamente 1 de cada 500 en epilepsia, la mitad de ellos
 * notificados como Stevens-Johnson, mayor riesgo en niños, primeras ocho semanas, asociación
 * con dosis iniciales altas y con el uso concomitante de valproato, necesidad de reescalar
 * tras una interrupción) y Levetiracetam Cinfa 1000 mg (5.2: cinética lineal, poca
 * variabilidad, vida media de 7 horas, sin inducción enzimática relevante; 4.4: riesgo de
 * pensamientos y comportamientos suicidas con antiepilépticos).
 * Texto en PubMed Central: Christopherson 2026 (caso de necrólisis epidérmica tóxica por
 * lamotrigina; de ahí las dos imágenes).
 *
 * NO se abrieron: guías de elección de antiepiléptico por síndrome. La clase no indica cuál
 * usar en cada caso ni da pautas de dosificación.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Nuevos antiepilépticos: levetiracetam, lamotrigina y otros',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Hoy vemos los antiepilépticos que desplazaron a los clásicos en buena parte de la práctica. Son más limpios en interacciones, pero no inocuos: uno exige una escalada de dosis que no se puede saltar y otro puede cambiarle el carácter a quien lo toma. Dos riesgos muy distintos, y los dos prevenibles desde el mostrador.' },
  objetivo: 'El objetivo de esta clase es que expliques las ventajas y los riesgos propios de los antiepilépticos nuevos.',
  gancho: {
    titulo: 'Una semana perdida y una escalada repetida',
    texto: 'Mariana tiene 26 años y toma lamotrigina. Estuvo hospitalizada por otra causa y no se la administraron durante nueve días. Al salir, retomó la misma dosis que tenía antes, que ya era alta. Diez días después apareció fiebre y una erupción que empezó en el pecho y se extendió. No fue una infección: fue una reacción cutánea grave. El error no estuvo en la dosis, sino en haber vuelto a ella de golpe. Esta clase explica por qué ese medicamento obliga a subir despacio, siempre.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/exantema-por-lamotrigina-en-el-brazo.webp', ancho: 600, alto: 804,
      alt: 'Brazo con decenas de manchas redondas de color rojo oscuro sobre la piel, algunas confluentes.',
      pie: 'Brazo de una mujer de 26 años, al segundo día de hospitalización por una reacción grave a la lamotrigina. Las lesiones aparecieron poco después de un ajuste de dosis. Empezaron como manchas y avanzaron en pocos días.',
      credito: { fuente: 'Christopherson S, Graham N, Wirjo J. Case Rep Psychiatry. 2026;2026:2560198, figura 2', url: 'https://doi.org/10.1155/crps/2560198', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/piel-desprendida-en-la-espalda.webp', ancho: 600, alto: 540,
      alt: 'Espalda cubierta de manchas oscuras extensas, con zonas donde la piel se ve desprendida.',
      pie: 'La espalda de la misma paciente, cuatro días después. La reacción progresó a necrólisis epidérmica tóxica, en la que la piel se desprende. Necesitó corticoides, inmunoglobulina y limpieza quirúrgica, y estuvo ocho días hospitalizada.',
      credito: { fuente: 'Christopherson S, Graham N, Wirjo J. Case Rep Psychiatry. 2026;2026:2560198, figura 4', url: 'https://doi.org/10.1155/crps/2560198', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: '¿Por qué la lamotrigina se empieza con dosis muy bajas?', respuesta: 'Porque el riesgo de erupción cutánea grave se relaciona con dosis iniciales altas y con subir demasiado rápido.' },
    { pregunta: 'Si alguien dejó de tomar lamotrigina una semana, ¿puede retomar su dosis habitual?', respuesta: 'No siempre: tras una interrupción suele hacer falta volver a escalar desde el principio.' },
  ],
  objetivos: [
    'Describir las ventajas farmacocinéticas de los antiepilépticos nuevos.',
    'Explicar la escalada de dosis de la lamotrigina y su razón de ser.',
    'Reconocer los efectos sobre ánimo y conducta del levetiracetam.',
    'Decidir qué preguntar y qué advertir al entregar cada uno.',
  ],
  conceptos: [
    { icono: 'LineChart', termino: 'Cinética lineal', definicion: 'La concentración sube de forma proporcional a la dosis, sin saturación [1].' },
    { icono: 'Stairs', termino: 'Escalada de dosis', definicion: 'Subida lenta y pautada que reduce el riesgo de erupción cutánea grave [2].' },
    { icono: 'AlertTriangle', termino: 'Erupción cutánea grave', definicion: 'Reacción que afecta a cerca de 1 de cada 500 personas con epilepsia tratadas con lamotrigina [2].' },
    { icono: 'Brain', termino: 'Efectos conductuales', definicion: 'Irritabilidad, agresividad o cambios de ánimo, típicos del levetiracetam [1].' },
  ],
  mapa: {
    centro: 'Antiepilépticos nuevos',
    ramas: [
      { titulo: 'Levetiracetam', icono: 'LineChart', nodos: ['Cinética lineal', 'Poca interacción', 'Eliminación renal', 'Ánimo y conducta'] },
      { titulo: 'Lamotrigina', icono: 'Stairs', nodos: ['Escalada obligatoria', 'Riesgo cutáneo', 'Interacción con valproato', 'Reescalar tras pausa'] },
      { titulo: 'Ventajas del grupo', icono: 'ThumbsUp', nodos: ['Menos interacciones', 'Menos monitorización', 'Mejor tolerancia cognitiva'] },
      { titulo: 'Lo que vigilas', icono: 'Eye', nodos: ['Erupciones las primeras semanas', 'Cambios de ánimo', 'Función renal', 'Pausas del tratamiento'] },
    ],
  },
  secciones: [
    {
      titulo: 'Por qué desplazaron a los clásicos',
      parrafos: [
        'La ventaja de estos medicamentos no está en que controlen más crisis, sino en que **son más fáciles de manejar**.',
        'El levetiracetam es el ejemplo más claro. Su ficha describe un perfil farmacocinético **lineal**. La variabilidad entre personas es baja, y también dentro de la misma persona. Y el aclaramiento no cambia tras la administración repetida [1].',
        'Esa previsibilidad tiene una consecuencia práctica: en la mayoría de los casos no hace falta medir niveles en sangre para ajustar la dosis. Se ajusta por lo que le pasa a la persona.',
        'Compáralo con la fenitoína, cuya enzima se satura, y entenderás por qué el manejo diario es tan distinto.',
        'Hay más. Los estudios con anticonceptivos orales, digoxina y warfarina indican que **no se espera inducción enzimática significativa**. Por eso es muy poco probable que interaccione con otras sustancias [1].',
        'Eso cambia la vida de quien toma otros medicamentos, y sobre todo de las mujeres que usan anticoncepción hormonal.',
        'Su vida media en adultos es de unas 7 horas y no varía con la dosis ni con la vía [1]. Se elimina sobre todo por el riñón, así que lo que hay que vigilar no es el hígado, sino la función renal.',
      ],
    },
    {
      titulo: 'La escalada de la lamotrigina',
      parrafos: [
        'La lamotrigina es eficaz y bien tolerada, pero tiene un riesgo que define todo su manejo.',
        'Su ficha es explícita. La incidencia de erupciones cutáneas graves es de aproximadamente **1 de cada 500** personas con epilepsia. Cerca de la mitad de esos casos se notificaron como síndrome de Stevens-Johnson: 1 de cada 1.000 [2].',
        'El riesgo **no es aleatorio**. La misma ficha lo asocia con dos cosas concretas: dosis iniciales altas o escaladas más rápidas de lo recomendado, y el uso concomitante de valproato [2].',
        'Conviene saber qué se busca en la piel. Las erupciones leves son frecuentes y suelen ceder. Las que preocupan traen fiebre, afectan boca u ojos, duelen más de lo que pican o se extienden rápido. Ninguna familia distingue eso sin que alguien se lo explique.',
        'Por eso el tratamiento empieza con dosis muy bajas y sube despacio, en semanas. No es exceso de cautela: es la medida que reduce el riesgo.',
        'El riesgo en **niños es mayor** que en adultos. La ficha advierte que la reacción puede confundirse con una infección: ante erupción y fiebre en las primeras ocho semanas, hay que pensar en el medicamento [2]. El caso de las imágenes apareció tras una subida de dosis correcta en sí misma. Sus autores señalan que el sexo femenino y ciertos antecedentes genéticos podrían aumentar la susceptibilidad [3].',
        'Y aquí está el caso de Mariana. Cuando la pausa supera cinco veces la vida media del medicamento, generalmente hay que **volver a escalar** [2]. Retomar la dosis previa de golpe es justo lo que no debe hacerse.',
      ],
    },
    {
      titulo: 'Cuando el problema no es la piel sino el ánimo',
      parrafos: [
        'El levetiracetam casi no interacciona y no exige escalada estricta. Su punto débil está en otro lado.',
        'Los cambios de **ánimo y conducta** son su efecto adverso característico: irritabilidad, agresividad, ansiedad, a veces síntomas depresivos. Aparecen con frecuencia al principio del tratamiento.',
        'La ficha añade una advertencia que vale para todo el grupo: se han notificado casos de suicidio, intento de suicidio y pensamientos y comportamientos suicidas en personas tratadas con antiepilépticos, incluido el levetiracetam [1].',
        'Esto importa porque **casi nadie lo consulta por iniciativa propia**. La persona cree que está de mal genio. O la familia atribuye el cambio al estrés y a la enfermedad.',
        'Hay un dato que ayuda a ubicarlo: estos cambios suelen aparecer en las primeras semanas y mejoran al ajustar o cambiar el medicamento. No son parte del carácter de la persona ni de su enfermedad.',
        'Por eso la pregunta tiene que ser tuya y tiene que ser directa: cómo ha estado de ánimo desde que empezó el medicamento, si se irrita más fácil, si ha tenido pensamientos de hacerse daño.',
        'No es una pregunta incómoda cuando se hace con naturalidad, y es la que permite que el equipo cambie de medicamento a tiempo.',
      ],
    },
    {
      titulo: 'Los demás del grupo',
      parrafos: [
        'Hay más medicamentos nuevos y conviene ubicarlos aunque no los veas a diario.',
        'Un aviso antes de la lista: que un medicamento sea más reciente no significa que sea mejor para esa persona. Significa, casi siempre, que es más fácil de combinar y que exige menos controles.',
        'El **topiramato** actúa por varios mecanismos y es eficaz, pero tiene una carga importante de efectos cognitivos, pérdida de peso y riesgo de cálculos renales.',
        'La **oxcarbazepina** es pariente de la carbamazepina, con menos interacciones, aunque comparte el riesgo de hiponatremia y parte del riesgo cutáneo.',
        'La **gabapentina** y la **pregabalina** se usan hoy más para dolor neuropático que para epilepsia; se eliminan por el riñón y dan somnolencia y aumento de peso.',
        'El **ácido valproico** merece mención aparte, aunque no sea nuevo: sigue siendo muy eficaz y tiene un problema de seguridad propio que ocupa la siguiente clase de esta unidad.',
        'La **lacosamida** y el **brivaracetam** son opciones más recientes, con perfiles de interacción favorables.',
        'Vale la pena recordar por qué esto importa tanto. La revisión sobre farmacología de estos medicamentos sitúa el manejo de interacciones dentro del tratamiento personalizado [4]. Los medicamentos nuevos simplifican justamente esa parte.',
        'Para el mostrador, la regla es la misma de la clase de mecanismos: busca la diana, mira por dónde se elimina y revisa si induce o no enzimas. Con eso tienes casi todo lo que necesitas para aconsejar bien.',
      ],
    },
    {
      titulo: 'Qué dices al entregar',
      parrafos: [
        'Dos guiones distintos, uno para cada medicamento.',
        'Tienen algo en común: ninguno se resuelve entregando la caja en silencio. Los dos riesgos de esta clase, la piel y el ánimo, se detectan preguntando, no revisando un examen de laboratorio.',
        'Con **lamotrigina**: explica que la subida es lenta a propósito y que no debe adelantarla. Y advierte sobre la piel con palabras claras: cualquier erupción, sobre todo en las primeras ocho semanas, se consulta el mismo día [2].',
        'Añade dos preguntas: si toma valproato, porque aumenta el riesgo [2]; y si ha dejado de tomarla varios días, porque puede necesitar reescalar [2].',
        'Con **levetiracetam**: explica que es de los que menos interaccionan, lo cual es una buena noticia, y pregunta por el ánimo en cada entrega [1].',
        'Y en los dos conviene dejar algo por escrito. Una nota con la fecha de inicio, la pauta de subida si la hay y los dos o tres signos de alarma vale más que una explicación larga que nadie recordará dentro de un mes.',
        'En ambos casos, una frase común: nunca suspender por cuenta propia, aunque aparezca una molestia.',
        'Con Mariana, lo que habría cambiado el desenlace es una pregunta de treinta segundos al salir del hospital: «¿Cuántos días estuvo sin tomarla?». Esa pregunta, hecha a tiempo, es la diferencia entre reescalar y terminar en una unidad de quemados.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Dos medicamentos, dos cuidados',
      alt: 'La lamotrigina exige escalada lenta y vigilancia de la piel; el levetiracetam, vigilancia del ánimo.',
      columnas: ['Aspecto', 'Lamotrigina', 'Levetiracetam'],
      filas: [
        ['Inicio', '**Escalada lenta obligatoria** [2]', 'Inicio más directo'],
        ['Riesgo principal', '**Erupción cutánea grave**, cerca de 1 de cada 500 [2]', '**Ánimo y conducta** [1]'],
        ['Interacciones', 'Aumenta el riesgo cutáneo con valproato [2]', 'Muy pocas; sin inducción relevante [1]'],
        ['Tras una pausa del tratamiento', 'Suele exigir **reescalar** [2]', 'Se reinicia según indicación'],
        ['Qué preguntas tú', '¿Erupción? ¿Toma valproato? ¿Dejó de tomarla?', '¿Cómo ha estado de ánimo?'],
      ],
      fuente: 'fichas técnicas de lamotrigina [2] y levetiracetam [1].',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'alerta',
      titulo: 'Erupción con lamotrigina: el mismo día',
      texto: 'Cerca de 1 de cada 500 personas con epilepsia desarrolla una erupción cutánea grave, y la mitad de esos casos se notificaron como síndrome de Stevens-Johnson. El riesgo sube con dosis iniciales altas, con escaladas rápidas y con el uso de valproato. En niños puede confundirse con una infección.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Entregas lamotrigina o levetiracetam',
      alt: 'Se revisa si hubo pausas, si aparecieron erupciones y cómo ha estado el ánimo.',
      preguntas: [
        { pregunta: 'Si es lamotrigina, ¿dejó de tomarla varios días?', respuestas: [
          { cuando: 'Sí', hacer: 'Avisar: puede necesitar volver a escalar desde el inicio [2].', tono: 'alto', sigue: true },
          { cuando: 'No', hacer: 'Confirmar que sigue la escalada indicada.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Apareció alguna erupción, picazón o fiebre?', respuestas: [
          { cuando: 'Sí', hacer: 'Consultar hoy, sobre todo en las primeras ocho semanas [2].', tono: 'alto' },
          { cuando: 'No', hacer: 'Si es levetiracetam, pasar a preguntar por el ánimo.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Ha estado más irritable, ansioso o con ánimo bajo?', respuestas: [
          { cuando: 'Sí', hacer: 'Registrarlo y remitir: es un efecto conocido y modificable [1].', tono: 'alerta' },
          { cuando: 'No', hacer: 'Recordar que no debe suspenderlo por su cuenta.', tono: 'bien' },
        ] },
      ],
      fuente: 'fichas técnicas de levetiracetam [1] y lamotrigina [2].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer estuvo doce días sin tomar lamotrigina. ¿Qué corresponde al retomarla?',
      opciones: [
        { texto: 'Retomar su dosis habitual, que ya conocía.', correcta: false, retro: 'Tras una pausa prolongada suele hacer falta reescalar; volver de golpe aumenta el riesgo cutáneo [2].' },
        { texto: 'Consultar: probablemente deba volver a escalar.', correcta: true, retro: 'La ficha lo indica cuando la pausa supera cinco veces la vida media [2].' },
        { texto: 'Tomar media dosis durante una semana y luego la habitual.', correcta: false, retro: 'La pauta de reescalada la define quien trata, no una regla improvisada.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Un hombre lleva tres semanas con levetiracetam y su esposa dice que «está irreconocible de malgeniado». ¿Qué haces?',
      opciones: [
        { texto: 'Explicar que es por el estrés de la enfermedad.', correcta: false, retro: 'Los cambios de ánimo y conducta son un efecto conocido del medicamento.' },
        { texto: 'Registrarlo, preguntar por el ánimo y remitir.', correcta: true, retro: 'Es un efecto modificable; además la ficha advierte sobre ideación suicida con antiepilépticos [1].' },
        { texto: 'Sugerir que baje la dosis unos días.', correcta: false, retro: 'Ajustar la dosis no es decisión del mostrador.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa un medicamento emparentado', texto: 'Qué vigilar al entregar clonazepam y por qué no se suspende de golpe.', boton: 'Consultar la ficha', ruta: '/vademecum/clonazepam' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de farmacología general, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'Una erupción al mes de empezar',
    enunciado: 'Un joven que empezó lamotrigina hace cinco semanas llega con unas manchas rojas en el tronco y dice que tuvo fiebre anoche. Cree que es una alergia a un jabón nuevo.',
    pasos: [
      { titulo: 'Toma en serio la combinación', accion: 'Registras erupción más fiebre en las primeras ocho semanas de tratamiento.', porque: 'Es el escenario que la ficha pide no confundir con una infección [2].' },
      { titulo: 'Pregunta por la escalada', accion: 'Averiguas si subió la dosis antes de tiempo o si tuvo pausas.', porque: 'El riesgo se asocia a dosis iniciales altas y escaladas rápidas [2].' },
      { titulo: 'Pregunta por el valproato', accion: 'Confirmas si toma también valproato.', porque: 'Su uso concomitante aumenta el riesgo de erupción [2].' },
      { titulo: 'Remite hoy, no mañana', accion: 'Le explicas que debe ser valorado el mismo día y no esperar a ver si cede.', porque: 'La retirada precoz del medicamento sospechoso mejora el pronóstico.' },
      { titulo: 'No le digas que suspenda por su cuenta', accion: 'Le aclaras que la decisión de suspender la toma quien lo valore, y que no debe quedarse sin control de crisis.', porque: 'Suspender un antiepiléptico sin plan es otro riesgo.' },
    ],
    conclusion: 'Lo que parecía una alergia al jabón era el comienzo de una reacción grave. La diferencia entre una consulta hoy y una la semana entrante puede ser la piel entera.',
  },
  practica: {
    titulo: 'Anticoncepción y epilepsia', objetivo: [1, 4],
    enunciado: 'Una mujer de 23 años con epilepsia usa anticonceptivos orales y va a empezar tratamiento antiepiléptico. Pregunta si el medicamento le va a quitar efecto a la píldora.',
    preguntas: ['¿Qué depende del medicamento elegido?', '¿Qué dice la ficha del levetiracetam?', '¿Qué haces tú?'],
    pistas: ['Piensa en inducción enzimática.', 'Hubo estudios con anticonceptivos.', 'No eliges el medicamento.'],
    solucion: [
      '**Depende de si es inductor enzimático.** Los clásicos como carbamazepina o fenitoína pueden restar efecto a la anticoncepción hormonal; los nuevos, en general, mucho menos.',
      '**Que no se espera inducción enzimática significativa.** Los estudios con anticonceptivos orales, digoxina y warfarina apuntan a que es muy poco probable que interaccione [1].',
      '**Pones el tema sobre la mesa antes de que sea un problema.** Registras que usa anticoncepción hormonal y señalas que esa información debe pesar en la elección del antiepiléptico, que no es decisión tuya.',
    ],
  },
  caso: {
    titulo: 'Subir más rápido para terminar antes', objetivo: [2],
    contexto: 'Un paciente con lamotrigina dice que la escalada es muy lenta y que piensa subir él mismo la dosis para «llegar antes a la dosis buena».',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que si se siente bien puede subir un poco más rápido.', correcta: false, retro: 'Las escaladas más rápidas de lo recomendado son justo un factor de riesgo de erupción grave [2].' },
      { texto: 'Que la lentitud es la medida que reduce el riesgo cutáneo.', correcta: true, retro: 'La ficha asocia el riesgo con dosis iniciales altas y escaladas superiores a las recomendadas [2].' },
      { texto: 'Que la escalada da igual mientras no supere la dosis final.', correcta: false, retro: 'La velocidad de subida importa tanto como la dosis final.' },
      { texto: 'Que suspenda y empiece otro medicamento.', correcta: false, retro: 'Esa decisión es médica, y quedarse sin tratamiento lo deja sin protección.' },
    ],
  },
  errores: [
    { error: 'Retomar la dosis previa de lamotrigina tras varios días sin tomarla.', correccion: 'Suele requerir volver a escalar desde el inicio [2].' },
    { error: 'Minimizar una erupción en las primeras semanas.', correccion: 'Puede confundirse con una infección y se consulta el mismo día [2].' },
    { error: 'No preguntar por el ánimo con levetiracetam.', correccion: 'Los cambios de conducta son su efecto característico y casi nadie los consulta [1].' },
    { error: 'Suponer que nuevo significa sin riesgos.', correccion: 'Cambian los riesgos, no desaparecen.' },
    { error: 'Olvidar la anticoncepción al hablar de interacciones.', correccion: 'Es una de las consecuencias prácticas más importantes de la inducción enzimática.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué significa que el levetiracetam tenga cinética lineal?', respuesta: 'Que la concentración sube de forma proporcional a la dosis, sin saturación.' },
    { objetivo: 1, pregunta: '¿Por dónde se elimina principalmente?', respuesta: 'Por el riñón; su vida media en adultos es de unas 7 horas.' },
    { objetivo: 2, pregunta: '¿Con qué frecuencia aparece erupción cutánea grave con lamotrigina?', respuesta: 'Cerca de 1 de cada 500 personas con epilepsia; la mitad notificadas como Stevens-Johnson.' },
    { objetivo: 2, pregunta: '¿Qué dos factores aumentan ese riesgo?', respuesta: 'Dosis iniciales altas o escaladas rápidas, y el uso concomitante de valproato.' },
    { objetivo: 3, pregunta: '¿Cuál es el efecto característico del levetiracetam?', respuesta: 'Irritabilidad y cambios de ánimo y conducta.' },
    { objetivo: 4, pregunta: '¿Qué preguntas siempre al entregar lamotrigina?', respuesta: 'Si apareció alguna erupción y si dejó de tomarla varios días.' },
  ],
  resumen: [
    'El **levetiracetam** tiene cinética lineal y casi no interacciona [1].',
    'La **lamotrigina** exige escalada lenta: el riesgo cutáneo depende de la velocidad de subida [2].',
    'Una erupción en las primeras **ocho semanas** se consulta el mismo día [2].',
    'Tras una pausa larga, la lamotrigina suele exigir **volver a escalar** [2].',
    'Con levetiracetam, pregunta por el **ánimo** en cada entrega [1].',
  ],
  referencias: [
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Levetiracetam Cinfa 1000 mg comprimidos recubiertos con película EFG [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/75005/FT_75005.html', url: 'https://cima.aemps.es/cima/dochtml/ft/75005/FT_75005.html' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Lamictal 100 mg comprimidos masticables/dispersables [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/61568/FT_61568.html', url: 'https://cima.aemps.es/cima/dochtml/ft/61568/FT_61568.html' },
    { cita: 'Christopherson S, Graham N, Wirjo J. Lamotrigine-Associated Toxic Epidermal Necrolysis in a Southeast Asian Female: A Case Report Highlighting Sex and Ancestry-Related Susceptibility. Case Rep Psychiatry. 2026;2026:2560198.', url: 'https://doi.org/10.1155/crps/2560198' },
    { cita: 'Johannessen Landmark C, Eyal S, Burns ML, Franco V, Johannessen SI. Pharmacological aspects of antiseizure medications: From basic mechanisms to clinical considerations of drug interactions and use of therapeutic drug monitoring. Epileptic Disord. 2023;25(4):454-71.', url: 'https://doi.org/10.1002/epd2.20069' },
  ],
  keywords: ['levetiracetam', 'lamotrigina', 'erupción cutánea grave', 'síndrome de Stevens-Johnson', 'escalada de dosis', 'efectos conductuales', 'antiepilépticos nuevos', 'anticoncepción y epilepsia'],
};
