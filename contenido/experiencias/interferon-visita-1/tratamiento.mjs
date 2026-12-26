/**
 * Unidad 1, clase 3. Opciones de tratamiento: cirugía y quimioterapia tópica.
 *
 * Leídos en PMC: Yeoh y otros, 2022, hasta la sección 5; Kozma y otros, 2022,
 * resumen, métodos, calidad de la evidencia y límites; Corgiolu y otros, 2025,
 * secciones 3 y 4 con su tabla 1 y su figura 3; Marcos y otros, 2024, el caso
 * de su figura 2; Tananuvat y otros, 2022, tratamientos y desenlaces.
 *
 * Los rangos de resolución y recurrencia vienen de series distintas: la clase
 * advierte que no son una comparación directa. El detalle de los esquemas del
 * interferón va en la clase 6 y la comparación completa en la clase 8.
 *
 * El corte de 4 horas de reloj o 5 mm es una propuesta de una experta
 * recogida por Yeoh, no una guía. La clase lo dice.
 *
 * Gustavo y la oftalmóloga son ficticios.
 */
import { MARCOS, YEOH, TANANUVAT, KOZMA, CORGIOLU } from './fuentes.mjs';

export default {
  titulo: 'Opciones de tratamiento: cirugía y quimioterapia tópica',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la tercera clase del Curso de interferón alfa-2b en colirio para visitadores médicos. Con ella cierras la primera unidad. Ya sabes qué es la enfermedad y cómo se confirma. Hoy vas a comparar la cirugía con los tres medicamentos en gotas, para entender qué piensa el oftalmólogo cuando elige.',
  },
  objetivo: 'Al terminar vas a poder comparar la cirugía con la quimioterapia y la inmunoterapia en gotas, y explicar qué factores pesan en la elección.',
  gancho: {
    titulo: 'La misma lesión, dos respuestas',
    texto: 'Gustavo visita a dos oftalmólogos en Cali el mismo día. Los dos atienden una neoplasia escamosa del limbo. Uno la opera el jueves. La otra empieza gotas y cita a control en un mes. Gustavo cree que alguno se equivoca. Al salir revisa sus notas: una lesión medía 3 milímetros y la otra rodeaba media córnea. Los dos tenían razón.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/ossn-antes-y-despues-interferon.webp', ancho: 696, alto: 607,
      credito: { fuente: 'Marcos AAA, Freitas D, Barros JDN, et al. Arq Bras Oftalmol. 2024;87(4):e2023-0026, figura 2', url: 'https://doi.org/10.5935/0004-2749.2023-0026', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Seis paneles. A: ojo con una lesión blanquecina sobre la córnea. B: la misma lesión teñida de azul. C: el ojo después del tratamiento, sin la lesión. D: el mismo ojo sin tinción azul. E y F: células de núcleo oscuro vistas al microscopio.',
      pie: 'Una mujer de 23 años con xeroderma pigmentoso. En A y B, antes; el azul marca la lesión. En C y D, después de seis meses de gotas de interferón. Es un solo caso y no predice lo que pasará en otros [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/fluorouracilo-complicaciones-corneales.webp', ancho: 680, alto: 222,
      credito: { fuente: 'Corgiolu L, Giannaccare G, Cuccu A. Oncol Res. 2025;33(10):2725–40, figura 3', url: 'https://doi.org/10.32604/or.2025.067221', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Tres fotografías de ojos con un colorante verde y luz azul. En a, una zona verde extensa sobre la córnea. En b, un defecto verde en la mitad de la córnea. En c, una úlcera redonda y profunda.',
      pie: 'El verde muestra dónde falta el epitelio. Son complicaciones poco frecuentes del 5-fluorouracilo en ojos con problemas previos. En c, una úlcera grave en un paciente con muy poca lágrima [4].',
    },
  ],
  activacion: [
    { pregunta: 'Si una cirugía quita el tumor en un día, ¿por qué alguien elegiría gotas durante meses?', respuesta: 'Porque la lesión puede ser muy extensa, estar en varios sitios o la cirugía puede dejar secuelas importantes en el ojo.' },
    { pregunta: '¿Qué necesita saber un médico antes de confiar en un porcentaje de respuesta?', respuesta: 'En cuántos pacientes, con qué lesiones, durante cuánto tiempo y frente a qué comparador.' },
  ],
  objetivos: [
    'Describir la técnica quirúrgica de referencia, sus ventajas y sus complicaciones.',
    'Diferenciar los tres medicamentos en gotas por su mecanismo, su esquema y sus efectos adversos.',
    'Interpretar la evidencia que compara la cirugía con los medicamentos tópicos y reconocer sus límites.',
    'Explicar qué factores del tumor y del paciente orientan la elección.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Margen quirúrgico', definicion: 'El borde de tejido que rodea la lesión retirada. Es positivo cuando el patólogo encuentra células tumorales en él.' },
    { icono: 'Timer', termino: 'Crioterapia', definicion: 'Congelar los bordes de la herida para destruir las células que puedan quedar.' },
    { icono: 'Shuffle', termino: 'Tratamiento adyuvante', definicion: 'El que se añade después de la cirugía para reducir el riesgo de que la lesión vuelva.' },
    { icono: 'AlertTriangle', termino: 'Deficiencia de células madre del limbo', definicion: 'Complicación en la que la córnea pierde la fuente de células que renueva su superficie.' },
  ],
  mapa: {
    centro: 'Cómo se elige',
    ramas: [
      { titulo: 'Cirugía', icono: 'Target', nodos: ['Margen de 4 mm', 'Crioterapia', 'Resultado rápido', 'Muestra para histología'] },
      { titulo: 'Quimioterapia en gotas', icono: 'Droplets', nodos: ['5-fluorouracilo', 'Mitomicina C', 'Ciclos con descanso'] },
      { titulo: 'Inmunoterapia', icono: 'ShieldCheck', nodos: ['Interferón alfa-2b', 'Uso continuo', 'Necesita defensas'] },
      { titulo: 'Qué pesa', icono: 'Scale', nodos: ['Tamaño y número', 'Invasión', 'Defensas', 'Acceso y constancia'] },
    ],
  },
  secciones: [
    {
      titulo: 'La cirugía de referencia',
      parrafos: [
        'La escisión quirúrgica es el tratamiento de referencia [2]. La técnica más citada se llama sin contacto. El cirujano retira la lesión sin tocarla con los instrumentos, para no sembrar células en otra parte.',
        'Se deja un margen de al menos 4 milímetros de tejido sano. Luego se congelan los bordes dos veces, con descongelación lenta [2]. Si la herida es grande, se cubre con membrana amniótica [2].',
        'Tiene dos ventajas claras. Resuelve la lesión en un día y entrega una pieza para el patólogo. Con ella se confirma el diagnóstico, se busca invasión y se revisan los márgenes.',
        'También tiene costos para el ojo. Puede dejar cicatrices, adherencias entre el párpado y el globo o una deficiencia de células madre del limbo [2]. El riesgo crece con el tamaño de lo que se retira.',
        'Los márgenes explican buena parte de las recurrencias. En una serie histórica, el tumor volvió en el 56 % de los casos con margen positivo y en el 33 % con margen negativo [2]. Los informes recientes dan entre 0 % y 21 %, probablemente por la crioterapia y las gotas añadidas [2].',
        'En la serie tailandesa, el 32,9 % de los ojos operados tuvo un margen positivo [3]. Ver bien el borde de este tumor es difícil, incluso en manos expertas.',
      ],
    },
    {
      titulo: 'Tres medicamentos, dos ideas distintas',
      parrafos: [
        'El 5-fluorouracilo y la mitomicina C son quimioterapia. Dañan la capacidad de las células para copiar su ADN [2]. Afectan más a las que se dividen rápido, pero no solo a las del tumor.',
        'El 5-fluorouracilo al 1 % se aplica cuatro veces al día durante una semana. Siguen tres semanas de descanso, y el ciclo se repite [2]. La mitomicina C también se usa en ciclos de una semana con descansos [2]. El descanso no es opcional: es el tiempo en que la superficie se recupera.',
        'El interferón alfa-2b funciona de otra manera. Es una citocina que frena la multiplicación celular, reduce la formación de vasos y ayuda a las defensas a reconocer las células anormales [2]. Se aplica cuatro veces al día sin pausas, hasta la resolución y uno a tres meses más, según los protocolos publicados [2].',
        'Ese mecanismo tiene una consecuencia. Si depende de las defensas, necesita que funcionen. En personas inmunosuprimidas se puede preferir un medicamento que no dependa de ellas, como el 5-fluorouracilo o la mitomicina C [2].',
        'Los tres exigen preparación en muchos lugares. El interferón, además, necesita refrigeración [2]. En la unidad 2 verás por qué eso condiciona todo su uso.',
      ],
    },
    {
      titulo: 'Qué dice la comparación entre cirugía y gotas',
      parrafos: [
        'Un metaanálisis de 2022 comparó la cirugía con los medicamentos tópicos. Encontró siete estudios comparativos y pudo combinar cuatro [5].',
        'No hubo diferencia significativa en la resolución del tumor. El cociente de posibilidades fue 0,79, con un intervalo de 0,13 a 4,74 [5]. Tampoco la hubo en la recurrencia, con 0,75 y un intervalo de 0,21 a 2,61 [5].',
        'Mira el ancho de esos intervalos. Son compatibles con que las gotas sean mucho mejores, iguales o mucho peores. No encontrar diferencia no es lo mismo que demostrar igualdad. Aquí faltan datos.',
        'Imagina una encuesta a cuatro personas sobre un almuerzo. Si dos prefieren arroz y dos prefieren pasta, no sabes qué prefiere la ciudad. Solo sabes que preguntaste a muy pocos. Con esta comparación ocurre algo parecido.',
        'Los propios autores lo reconocen. No había ensayos aleatorizados, los estudios eran retrospectivos y la calidad global de la evidencia fue baja [5]. El efecto adverso más común fue el ojo seco, que llegó al 59 % después de la cirugía [5].',
        'La lectura prudente es esta. Las gotas son una alternativa razonable en casos seleccionados. No se puede decir que sean superiores a la cirugía, ni que la hagan innecesaria.',
      ],
    },
    {
      titulo: 'Las gotas entre sí',
      parrafos: [
        'Las series publicadas dan tasas altas de resolución para los tres. Con el 5-fluorouracilo van del 82 % al 100 %, y con la mitomicina C, del 92 % al 100 %. Con el interferón en gotas, del 81 % al 100 % [2].',
        'No conviertas esos rangos en una tabla de posiciones. Vienen de estudios distintos, con tumores distintos y seguimientos distintos. Un 100 % en seis pacientes no pesa más que un 82 % en cien.',
        'Donde sí se separan es en la tolerancia. La mitomicina C es la más potente y también la más tóxica. Puede dejar defectos del epitelio, estrechar los puntos lagrimales o dañar las células madre del limbo [4].',
        'El 5-fluorouracilo suele causar enrojecimiento, irritación e inflamación leve del párpado. Las úlceras de la córnea son raras y se han visto sobre todo en ojos vulnerables [4]. El interferón es el mejor tolerado. Sus efectos son leves, como enrojecimiento o conjuntivitis folicular [4].',
        'A cambio, el interferón es más lento. Una revisión calcula entre 8 y 16 semanas para responder, frente a 4 a 8 del 5-fluorouracilo [4]. También es el más costoso y el menos disponible [4]. Nadie gana en todo.',
      ],
    },
    {
      titulo: 'Combinar en lugar de elegir',
      parrafos: [
        'La cirugía y las gotas no son equipos rivales. Las gotas se usan antes de operar para reducir un tumor grande [2]. También se usan después, para tratar lo que pudo quedar.',
        'El mejor dato viene de un ensayo aleatorizado con placebo. Cuatro semanas de 5-fluorouracilo después de la cirugía bajaron la recurrencia a un año del 36 % al 11 % [2]. Es una de las pocas pruebas aleatorizadas en esta enfermedad.',
        'Con el interferón después de la cirugía hay una señal parecida, pero de estudios sin asignación al azar. En pacientes con margen positivo, la recurrencia pasó del 13 % al 4 %, un nivel parecido al de quienes tenían margen negativo [2].',
        'Recuerda también el límite. En la enfermedad localmente avanzada, un solo medicamento en gotas suele ser insuficiente [4]. Si hay invasión dentro del ojo o de la órbita, la cirugía es mucho mayor [2].',
      ],
    },
    {
      titulo: 'Qué pesa en la decisión',
      parrafos: [
        'No existe una guía de consenso [2]. Lo que hay son propuestas de expertos. Una muy citada sugiere cirugía cuando la lesión es pequeña, única o de diagnóstico dudoso. El corte es menos de 4 horas de reloj o hasta 5 milímetros [2].',
        'La misma propuesta prefiere las gotas en lesiones más grandes, en varios sitios o que volvieron después de operar [2]. Ahora la historia de Gustavo tiene sentido. Una lesión medía 3 milímetros. La otra rodeaba media córnea.',
        'El tumor no decide solo. También cuentan las defensas del paciente, la salud de su superficie ocular, el costo, la distancia al consultorio y la constancia para aplicar gotas durante meses [2,4]. Unas gotas excelentes que nadie se pone no sirven. Y una cirugía impecable sin controles posteriores tampoco protege al paciente de una recurrencia.',
        'Tu papel no es recomendar una opción. Es llevar información equilibrada para que el especialista decida mejor. Eso incluye decir cuándo el interferón no es la mejor alternativa. Un médico recuerda a quien le contó los límites, porque sabe que puede creerle lo demás.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Los tres medicamentos en gotas',
      alt: 'Tabla que compara 5-fluorouracilo, mitomicina C e interferón alfa-2b por mecanismo, esquema publicado, efectos adversos y limitación principal.',
      columnas: ['Medicamento', 'Cómo actúa', 'Esquema más publicado', 'Efectos adversos', 'Limitación'],
      filas: [
        ['5-fluorouracilo al 1 %', 'Quimioterapia: frena la síntesis de ADN y ARN', '4 veces al día, 1 semana sí y 3 no', 'Enrojecimiento, irritación, párpado inflamado', 'Exige respetar los descansos'],
        ['Mitomicina C', 'Quimioterapia: une las cadenas de ADN', '4 veces al día, 1 semana sí y 2 o 3 no', 'Queratopatía, estrechez lagrimal, daño del limbo', 'Es la más tóxica'],
        ['Interferón alfa-2b', 'Inmunoterapia: citocina', '4 veces al día, continuo', 'Enrojecimiento, conjuntivitis folicular', 'Más lento, costoso y refrigerado'],
      ],
      fuente: 'Yeoh y otros, 2022 [2], y Corgiolu y otros, 2025 [4]. Son esquemas de la literatura, no indicaciones de registro.',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Recurrencia a un año después de la cirugía',
      alt: 'Dos barras: con placebo después de la cirugía la recurrencia fue del 36 %; con cuatro semanas de 5-fluorouracilo, del 11 %.',
      eje: 'Porcentaje de pacientes con recurrencia al año',
      barras: [
        { etiqueta: 'Cirugía y placebo', valor: 36, rotulo: '36 %', tono: 'alerta' },
        { etiqueta: 'Cirugía y 5-fluorouracilo', valor: 11, rotulo: '11 %', tono: 'bien' },
      ],
      nota: 'Es el resultado del 5-fluorouracilo. No se puede trasladar al interferón.',
      fuente: 'Ensayo aleatorizado citado por Yeoh y otros, 2022 [2].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Sin diferencia no es igual',
      texto: 'El metaanálisis no encontró diferencia, pero sus intervalos son enormes y la calidad de la evidencia es baja. Di «alternativa en casos seleccionados».',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: 'Lo que mira el especialista',
      alt: 'Flujo de tres preguntas que orientan la elección entre cirugía y gotas: seguridad del diagnóstico, tamaño y número de lesiones, y estado de las defensas y de la superficie ocular.',
      preguntas: [
        {
          pregunta: '¿El diagnóstico está claro y no hay signos de invasión?',
          respuestas: [
            { cuando: 'No está claro', hacer: 'La cirugía ofrece además la muestra para el patólogo [2].', tono: 'alerta' },
            { cuando: 'Sí está claro', hacer: 'Se mira el tamaño y el número de lesiones.', tono: 'bien', sigue: true },
          ],
        },
        {
          pregunta: '¿La lesión es pequeña y única?',
          respuestas: [
            { cuando: 'Sí: hasta 5 milímetros', hacer: 'La propuesta de expertos favorece la cirugía [2].', tono: 'normal' },
            { cuando: 'No: es extensa, múltiple o volvió', hacer: 'La propuesta favorece las gotas [2].', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿El paciente está inmunosuprimido?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Se puede preferir un medicamento que no dependa de las defensas [2].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Se comparan tolerancia, tiempo, costo y acceso de los tres [4].', tono: 'bien' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué ventaja tiene la cirugía que no tienen las gotas?',
      opciones: [
        { texto: 'Trata la enfermedad microscópica de toda la superficie.', correcta: false, retro: 'Esa es una ventaja de las gotas.' },
        { texto: 'Entrega una pieza para confirmar y revisar márgenes.', correcta: true, retro: 'Correcto. Además resuelve la lesión en un solo día.' },
        { texto: 'Evita por completo que el tumor vuelva a aparecer.', correcta: false, retro: 'Hay recurrencias, sobre todo con margen positivo.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Por qué el interferón puede no ser la mejor opción en una persona inmunosuprimida?',
      opciones: [
        { texto: 'Porque su efecto depende en parte de las defensas.', correcta: true, retro: 'Correcto. En ese caso se puede preferir otro medicamento [2].' },
        { texto: 'Porque es el más tóxico de los tres para la córnea.', correcta: false, retro: 'El más tóxico es la mitomicina C.' },
        { texto: 'Porque solo se puede aplicar dentro del quirófano.', correcta: false, retro: 'Se usa en gotas, en la casa del paciente.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'El cociente fue 0,79 con un intervalo de 0,13 a 4,74. ¿Qué significa?',
      opciones: [
        { texto: 'Que las gotas y la cirugía son exactamente iguales.', correcta: false, retro: 'El intervalo es tan ancho que no permite afirmarlo.' },
        { texto: 'Que los datos no alcanzan para saber cuál es mejor.', correcta: true, retro: 'Correcto. El intervalo incluye diferencias grandes en los dos sentidos [5].' },
        { texto: 'Que la cirugía es mejor en cuatro de cinco casos.', correcta: false, retro: 'Un cociente de posibilidades no se lee como un porcentaje.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Repasa los antineoplásicos', texto: 'El examen avanzado de farmacología oncológica te ayuda a recordar cómo actúan los antimetabolitos y los alquilantes. Son las familias del 5-fluorouracilo y la mitomicina C.', boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-farmacologia-oncologica' },
    { titulo: 'Cierra la unidad', texto: 'Escribe en tres frases cuándo un especialista preferiría la cirugía, cuándo las gotas y cuándo evitaría el interferón. Después comprueba tus bases de farmacovigilancia para la unidad 3.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'Los dos pacientes de Gustavo',
    enunciado: 'Gustavo compara los dos casos para entender las decisiones. El primero tiene una lesión única de 3 milímetros. La segunda paciente tiene una lesión que ocupa seis horas de reloj y ya fue operada una vez.',
    pasos: [
      { titulo: 'Ubicar el primer caso', accion: 'Lo clasifica como pequeño y único.', porque: 'Está por debajo de 5 milímetros [2].' },
      { titulo: 'Entender la cirugía', accion: 'Anota que resuelve en un día y entrega la muestra para el patólogo.', porque: 'La herida es pequeña, así que el riesgo de cicatriz es menor [2].' },
      { titulo: 'Ubicar el segundo caso', accion: 'Lo clasifica como extenso y recurrente.', porque: 'Supera las 4 horas de reloj y volvió después de operar [2].' },
      { titulo: 'Entender las gotas', accion: 'Anota que operar media córnea arriesga las células madre del limbo.', porque: 'Es una de las complicaciones de la cirugía extensa [2].' },
      { titulo: 'Preguntar por las defensas', accion: 'Prepara una pregunta para la oftalmóloga: si la paciente tiene inmunosupresión.', porque: 'El interferón necesita un sistema inmune que responda [2].' },
    ],
    conclusion: 'Los dos oftalmólogos siguieron la misma lógica con tumores distintos. Gustavo cambió su pregunta: ya no busca quién tiene razón, sino qué tiene cada paciente.',
  },
  practica: {
    titulo: 'La frase para la visita',
    objetivo: [2, 3, 4],
    enunciado: 'Tu equipo propone esta frase: «El interferón es tan eficaz como la cirugía, es el más rápido y sirve para todos los pacientes».',
    preguntas: [
      '¿La evidencia demuestra que es tan eficaz como la cirugía?',
      '¿Es el más rápido de los tres?',
      '¿A quiénes deja por fuera la frase?',
    ],
    pistas: [
      'Mira los intervalos y la calidad de la evidencia.',
      'Compara las semanas de respuesta.',
      'Piensa en las defensas y en el tamaño del tumor.',
    ],
    solucion: [
      'No. No se encontró diferencia, pero con intervalos muy anchos y evidencia de baja calidad [5].',
      'No. Responde en 8 a 16 semanas, frente a 4 a 8 del 5-fluorouracilo [4].',
      'A las personas inmunosuprimidas y a quienes tienen enfermedad localmente avanzada [2,4].',
    ],
  },
  caso: {
    titulo: 'El paciente que vive lejos',
    objetivo: [4],
    contexto: 'Un oftalmólogo atiende a un hombre de 70 años con una lesión única de 4 milímetros. Vive en una vereda sin nevera y viaja seis horas a la ciudad. Te pregunta qué dice la literatura sobre el interferón para él.',
    pregunta: '¿Qué respuesta es la más útil?',
    opciones: [
      { texto: 'Que el interferón es la mejor opción porque es el mejor tolerado.', correcta: false, retro: 'La tolerancia es solo uno de los factores. Necesita refrigeración y varios meses.' },
      { texto: 'Que en lesiones pequeñas y únicas se propone la cirugía, y que las gotas exigen frío.', correcta: true, retro: 'Correcto. Diste los factores que pesan en su caso, aunque no favorezcan al interferón [2].' },
      { texto: 'Que cualquiera de los tres medicamentos funciona igual si el paciente es constante.', correcta: false, retro: 'Difieren en toxicidad, esquema, conservación y tiempo de respuesta.' },
    ],
  },
  errores: [
    { error: 'Presentar las gotas como reemplazo de la cirugía.', correccion: 'La cirugía es la referencia. Las gotas son una alternativa en casos seleccionados [2].' },
    { error: 'Ordenar los medicamentos por su rango de resolución.', correccion: 'Los rangos vienen de series distintas y no son una comparación directa.' },
    { error: 'Leer «sin diferencia» como «igual».', correccion: 'Los intervalos del metaanálisis son demasiado anchos para afirmarlo [5].' },
    { error: 'Usar el dato del 5-fluorouracilo adyuvante para el interferón.', correccion: 'La baja del 36 % al 11 % es de ese medicamento [2].' },
    { error: 'Callar que el interferón necesita defensas que respondan.', correccion: 'En la inmunosupresión se puede preferir otro medicamento [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué pasos tiene la cirugía de referencia?', respuesta: 'Escisión sin contacto con al menos 4 milímetros de margen y doble congelación de los bordes.' },
    { objetivo: 2, pregunta: '¿En qué se diferencia el interferón de los otros dos medicamentos?', respuesta: 'Es una citocina que actúa sobre la respuesta inmune. Los otros dos son quimioterapia.' },
    { objetivo: 2, pregunta: '¿Cuál es el más tóxico para la superficie del ojo?', respuesta: 'La mitomicina C.' },
    { objetivo: 3, pregunta: '¿Por qué es baja la calidad de la evidencia que compara cirugía y gotas?', respuesta: 'Porque son pocos estudios, retrospectivos y sin asignación al azar.' },
    { objetivo: 4, pregunta: '¿Cuándo proponen los expertos preferir las gotas?', respuesta: 'En lesiones extensas, múltiples o recurrentes.' },
  ],
  resumen: [
    'La cirugía con margen de 4 milímetros y crioterapia es la referencia, y además entrega la muestra [2].',
    'El 5-fluorouracilo y la mitomicina C son quimioterapia. El interferón es inmunoterapia y necesita defensas que respondan [2].',
    'La evidencia no demuestra diferencias entre cirugía y gotas, pero su calidad es baja [5].',
    'La elección depende del tumor, del paciente, del acceso y de la constancia [2,4].',
  ],
  referencias: [MARCOS, YEOH, TANANUVAT, CORGIOLU, KOZMA],
  keywords: ['neoplasia escamosa de la superficie ocular', 'cirugía', '5-fluorouracilo', 'mitomicina C', 'interferón alfa-2b', 'quimioterapia tópica'],
};
