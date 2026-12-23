/**
 * Unidad 1, clase 2. Cómo influye la visita médica en la prescripción: lo que
 * muestra la investigación.
 *
 * Artículos leídos en el texto completo de PMC: Brax y otros, 2017, con su
 * figura 3; Fickweiler y otros, 2017; R B y Mangalasserri, 2026; Lee y otros,
 * 2024. Leídos en el resumen de PubMed: Spurling y otros, 2010; Mintzes y
 * otros, 2026; Larkin y otros, 2017.
 *
 * Guzmán y la internista son ficticios.
 */
import { SPURLING, BRAX, MINTZES, RB, FICKWEILER, LEE, LARKIN } from './fuentes.mjs';

export default {
  titulo: 'Cómo influye la visita médica en la prescripción: lo que muestra la investigación',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase del Curso de Visita Médica y Comunicación Basada en Evidencia. Hoy vas a responder una pregunta incómoda: ¿la visita cambia lo que formula el médico? Vas a leer lo que encontraron tres grandes revisiones. Vas a aprender a leer un metaanálisis. Y vas a entender por qué casi nadie se siente influido.',
  },
  objetivo: 'Al terminar vas a poder explicar con evidencia cómo se asocia la visita médica con la prescripción y qué tan sólida es esa evidencia.',
  gancho: {
    titulo: 'A mí no me influye',
    texto: 'Guzmán visita a una internista en Medellín cada mes. Un día ella le dice, con una sonrisa: «A mí la visita no me influye. Yo formulo por evidencia». Guzmán revisa sus datos de ventas. La internista formula cada vez más la marca que él promueve. ¿Tiene razón ella? ¿Tiene razón él? ¿O ninguno de los dos puede saberlo solo con eso?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/comunidad-colegas.webp', ancho: 1920, alto: 815,
      alt: 'Tres profesionales con bata blanca miran juntos un teléfono móvil frente a un edificio de vidrio.',
      pie: 'Los médicos conversan, comparan y leen. La pregunta de esta clase es cuánto pesa la visita en esa conversación.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/metaanalisis-de-interacciones-con-la-industria-y-prescripcion.webp', ancho: 745, alto: 518,
      credito: { fuente: 'Brax H, Fadlallah R, Al-Khaled L, et al. PLoS One. 2017;12(4):e0175493, figura 3', url: 'https://doi.org/10.1371/journal.pone.0175493', licencia: 'CC BY 4.0' },
      alt: 'Diagrama de bosque con tres subgrupos: regalos, visita médica y educación continua. Cada estudio aparece como un cuadro con su línea de intervalo y cada subgrupo como un rombo. El rombo total queda a la derecha de la línea vertical de 1.',
      pie: 'El metaanálisis de Brax agrupa seis estudios por tipo de exposición. El rombo de abajo es el resultado combinado: una razón de odds de 2,52 [2].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/marco-de-influencia-de-la-visita-medica.webp', ancho: 750, alto: 384,
      credito: { fuente: 'R B, Mangalasserri K. Cureus. 2026;18(6):e111349, figura 2', url: 'https://doi.org/10.7759/cureus.111349', licencia: 'CC BY 4.0' },
      alt: 'Esquema de cuatro cajas. El estímulo promocional pasa por un filtro psicológico y produce resultados clínicos y económicos. Arriba, una caja de frenos institucionales y regulatorios modera todo el proceso.',
      pie: 'Marco conceptual de la revisión de 2026. La visita es el estímulo, la reciprocidad y el tiempo escaso son el filtro y las políticas institucionales son el freno [4].',
    },
  ],
  activacion: [
    { pregunta: 'Si los médicos más visitados formulan más una marca, ¿eso prueba que la visita los convenció?', respuesta: 'No por sí solo. También puede ser que la empresa visite más a quien ya formula mucho. Por eso importa el diseño del estudio.' },
    { pregunta: '¿Crees que tus colegas se dejan influir más que tú por la publicidad?', respuesta: 'La mayoría de los médicos piensa eso de sus colegas. Es uno de los hallazgos más repetidos de esta clase.' },
  ],
  objetivos: [
    'Describir lo que encontraron las grandes revisiones sobre visita y prescripción.',
    'Interpretar una razón de odds y un diagrama de bosque de un metaanálisis.',
    'Distinguir asociación de causalidad y reconocer los diseños que aportan más.',
    'Explicar la reciprocidad y el punto ciego del propio sesgo.',
  ],
  conceptos: [
    { icono: 'Layers', termino: 'Revisión sistemática', definicion: 'Estudio que busca, evalúa y resume todos los estudios que responden una misma pregunta con un método explícito [1].' },
    { icono: 'BarChart3', termino: 'Metaanálisis', definicion: 'Combinación estadística de los resultados de varios estudios en una sola estimación [2].' },
    { icono: 'Percent', termino: 'Razón de odds', definicion: 'Cociente entre las odds de un resultado en el grupo expuesto y en el no expuesto. Si vale 1, no hay diferencia [2].' },
    { icono: 'Search', termino: 'Factor de confusión', definicion: 'Variable que se relaciona con la exposición y con el resultado y puede crear una asociación aparente [3].' },
    { icono: 'Hand', termino: 'Reciprocidad', definicion: 'Sensación de deuda que nace al recibir algo y que empuja a devolver el favor, también al formular [4].' },
  ],
  mapa: {
    centro: 'Visita y prescripción',
    ramas: [
      { titulo: 'Qué encontraron', icono: 'BookOpen', nodos: ['Más prescripción', 'Más costo', 'Menos adecuación'] },
      { titulo: 'Cómo se lee', icono: 'BarChart3', nodos: ['Razón de odds', 'Intervalo que cruza el 1', 'Heterogeneidad'] },
      { titulo: 'Qué tan sólido', icono: 'Scale', nodos: ['Casi todo observacional', 'Confusión', 'Dosis y respuesta'] },
      { titulo: 'Por qué funciona', icono: 'Hand', nodos: ['Primera receta de una marca', 'Reciprocidad', 'Punto ciego'] },
      { titulo: 'Qué hacer', icono: 'CheckCircle2', nodos: ['Información completa', 'Sin incentivos', 'Respeto a las reglas'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una pregunta difícil de responder',
      parrafos: [
        'En 2004, las empresas farmacéuticas gastaron 57.500 millones de dólares en promoción solo en Estados Unidos [1]. La industria sostiene que esa promoción entrega información científica y educativa a los médicos. Los médicos, por su parte, opinan de formas muy distintas sobre ella [1].',
        'En 2012, la industria gastó 89.500 millones de dólares en interacciones entre médicos y representantes. Eso fue el 60 % de todo su gasto en ventas y mercadeo [5]. Una inversión así no se sostiene si no mueve la prescripción. Pero eso es intuición, no prueba.',
        'Responder con rigor es difícil. No se puede sortear a miles de médicos para que reciban visitas o no durante años. Por eso casi toda la evidencia viene de estudios observacionales: se compara a los más expuestos con los menos expuestos [1]. Los autores de la primera gran revisión reconocen que esa es su principal limitación [1].',
      ],
    },
    {
      titulo: 'Lo que encontraron tres grandes revisiones',
      parrafos: [
        'La revisión de Spurling, de 2010, reunió 58 estudios con 87 análisis distintos. Incluyó visitas de representantes, anuncios en revistas, reuniones patrocinadas y otras fuentes [1]. En frecuencia de prescripción, 38 estudios encontraron una asociación con formular más. Trece no encontraron asociación [1].',
        'En calidad, cinco estudios hallaron peor prescripción, cuatro no hallaron relación y uno encontró ambas cosas [1]. En costos, cinco hallaron costos más altos, cuatro ninguna relación y uno costos más bajos [1]. La conclusión fue prudente: no hubo evidencia de una mejora neta, aunque no se descarta que a veces la información mejore la prescripción [1].',
        'La revisión de Brax, de 2017, incluyó 19 estudios, todos de países de ingresos altos. En 15 hubo una asociación constante entre la promoción y formular más, formular peor o gastar más [2]. Ninguno de los 19 estudios midió resultados clínicos en los pacientes [2].',
        'La revisión Cochrane de 2026 es la más grande: 93 estudios, el 88 % de Estados Unidos [3]. Dieciséis estudiaron la publicidad y la educación de la industria, casi siempre entregadas en visitas de representantes. Esa exposición probablemente se asocia con más prescripciones y quizá con menos adecuación y más costos [3]. Sobre las muestras gratuitas, la evidencia es muy incierta [3]. Los regalos y pagos tienen una señal más clara. Se asociaron con menos adecuación en 10 estudios con casi tres millones de prescriptores. Y con más prescripciones en 39 estudios [3].',
      ],
    },
    {
      titulo: 'Cómo leer un metaanálisis',
      parrafos: [
        'Brax combinó seis estudios en un metaanálisis. El resultado fue una razón de odds de 2,52, con un intervalo de confianza del 95 % entre 1,82 y 3,50 [2]. Dicho de forma simple: entre los médicos expuestos, las odds de la conducta de prescripción estudiada fueron unas dos veces y media las de los no expuestos.',
        'El diagrama de bosque muestra cada estudio como un cuadro con una línea horizontal. El cuadro es la estimación y la línea es su intervalo. La línea vertical marca el 1, donde no hay diferencia. Si la línea de un estudio cruza el 1, ese estudio por sí solo no es concluyente.',
        'Mira los subgrupos de la figura. En visita médica, dos estudios dan una razón de 2,57, entre 1,91 y 3,45, con heterogeneidad del 0 % [2]. En educación médica continua, el intervalo va de 0,73 a 10,46: cruza el 1 y no es concluyente [2]. La prueba de diferencias entre subgrupos no fue significativa [2].',
        'Fíjate también en la heterogeneidad total, del 64 %. Indica que los estudios difieren bastante entre sí [2]. Por eso la calidad de la evidencia se bajó a moderada, por riesgo de sesgo e inconsistencia. Al excluir los estudios con alto riesgo de sesgo, el resultado no cambió mucho [2].',
      ],
    },
    {
      titulo: 'Asociación no es causa, pero tampoco es nada',
      parrafos: [
        'Que dos cosas vayan juntas no prueba que una cause la otra. De los 93 estudios de la revisión Cochrane, solo uno fue un ensayo aleatorizado [3]. En estos estudios, el principal problema es la confusión: otras variables que explican a la vez la exposición y la prescripción [3].',
        'Hay además un riesgo de causalidad inversa. Las empresas no visitan al azar. Insys Therapeutics buscaba a propósito a profesionales con alto volumen de pacientes [6]. Si los representantes buscan a quien ya formula mucho, parte de la asociación puede venir de esa selección y no de la visita.',
        '¿Entonces la evidencia no vale? No. La revisión Cochrane subió la certeza en algunos análisis porque encontró una relación de dosis y respuesta y efectos grandes [3]. Cuando más exposición se asocia con más efecto, la explicación causal gana fuerza.',
        'Y hay diseños mejores. El estudio de Larkin usó diferencias en diferencias: comparó el cambio antes y después de las restricciones en los centros que las aplicaron con el cambio en un grupo control parecido [7]. Así descuenta lo que habría pasado de todos modos. Con ese diseño, restringir la visita se asoció con menos prescripción de lo promovido [7].',
      ],
    },
    {
      titulo: 'Por qué funciona la visita',
      parrafos: [
        'La visita funciona sobre todo en la primera receta. La revisión de 2026 explica que aumenta la probabilidad de que un médico formule una marca por primera vez [4]. Así la empresa le quita cuota a la competencia. Ese efecto se atenúa cuando existe un genérico disponible [4].',
        'El segundo mecanismo es la reciprocidad. Los incentivos de bajo valor, como comidas o papelería, refuerzan la sensación de devolver el favor y desplazan la prescripción hacia la marca promovida [4]. Los médicos que recibieron dinero para asistir a simposios o investigar pidieron más a menudo incluir el medicamento de la empresa en el formulario del hospital [5]. No todo empuja igual. En esa misma revisión, asistir a almuerzos o cenas pagadas por la industria no se asoció con esas solicitudes [5].',
        'El tercero es el punto ciego. La mayoría de los médicos cree que la visita no influye en su propia prescripción. Pero piensa que sus colegas sí son más susceptibles [5]. Hubo una correlación fuerte entre la cantidad de regalos recibidos y la creencia de no estar influido [5]. Cuanto más se recibe, más inmune se siente uno.',
        'Hay un dato que da esperanza. Los médicos con mejores puntajes de conocimiento y actitudes tenían menos interacciones con representantes y aceptaban menos regalos [5]. La formación cambia la relación.',
      ],
    },
    {
      titulo: 'Qué significa para quien visita',
      parrafos: [
        'Vuelve la internista de Medellín. Puede creer que no la influyen y aun así formular más la marca de Guzmán. La evidencia muestra que ese punto ciego es común [5]. Pero Guzmán tampoco puede concluir que su visita la convenció solo por ver sus ventas.',
        'Para quien visita, la lección no es dejar de visitar. Es entender que su influencia es real y que por eso debe ganársela con información. Spurling recomendó a los médicos aplicar el principio de precaución frente a la información de las empresas [1]. Un visitador que entrega datos completos y verificables le da al médico razones para no tener que desconfiar.',
        'Las políticas que restringen los incentivos se asocian con una prescripción más apropiada [3]. Si la visita sobrevive sin regalos, es porque aporta algo. Ese algo es lo que vas a construir en el resto de este curso.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Tres revisiones, una misma dirección',
      alt: 'Tabla que resume las revisiones de Spurling 2010, Brax 2017 y Cochrane 2026: número de estudios, alcance y hallazgo principal.',
      columnas: ['Revisión', 'Estudios', 'Hallazgo principal'],
      filas: [
        ['Spurling, 2010', '58 estudios', 'La mayoría asocia la información de la industria con formular más [1]'],
        ['Brax, 2017', '19 estudios', '15 con asociación constante y razón de odds combinada de 2,52 [2]'],
        ['Cochrane, 2026', '93 estudios', 'Las interacciones promocionales probablemente se asocian con resultados dañinos [3]'],
      ],
      fuente: 'Spurling y otros, 2010; Brax y otros, 2017; Mintzes y otros, 2026.',
    },
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Estudios sobre frecuencia de prescripción en la revisión de Spurling',
      alt: 'Dos barras. Treinta y ocho estudios encontraron asociación con formular más y trece no encontraron asociación.',
      eje: 'Número de estudios',
      barras: [
        { etiqueta: 'Asociación con formular más', valor: 38, rotulo: '38', tono: 'alerta' },
        { etiqueta: 'Sin asociación', valor: 13, rotulo: '13', tono: 'normal' },
      ],
      nota: 'Ningún estudio de este grupo encontró que la información de la industria redujera la frecuencia de prescripción.',
      fuente: 'Spurling y otros, 2010 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: 'Cómo leer un diagrama de bosque en tres preguntas',
      alt: 'Flujo de tres preguntas para leer un diagrama de bosque: si cada intervalo cruza la línea de 1, dónde queda el rombo del total y cuánta heterogeneidad hay.',
      preguntas: [
        {
          pregunta: '¿El intervalo de cada estudio cruza la línea de 1?',
          respuestas: [
            { cuando: 'Sí la cruza', hacer: 'Ese estudio solo no es concluyente.', tono: 'alerta', sigue: true },
            { cuando: 'No la cruza', hacer: 'Ese estudio muestra una diferencia significativa.', tono: 'bien', sigue: true },
          ],
        },
        {
          pregunta: '¿Dónde queda el rombo del total?',
          respuestas: [
            { cuando: 'Todo a un lado del 1', hacer: 'El resultado combinado es significativo, como el 2,52 de Brax [2].', tono: 'bien', sigue: true },
            { cuando: 'Toca el 1', hacer: 'El conjunto no demuestra una diferencia.', tono: 'alerta', sigue: true },
          ],
        },
        {
          pregunta: '¿Cuánta heterogeneidad hay?',
          respuestas: [
            { cuando: 'Alta, como el 64 % del total de Brax', hacer: 'Los estudios difieren entre sí: lee el resultado con más cautela [2].', tono: 'alerta' },
            { cuando: 'Baja, como el 0 % del subgrupo de visita', hacer: 'Los estudios coinciden y el resultado combinado es más fiable [2].', tono: 'bien' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea',
      titulo: 'Asociación no es causa, pero tampoco es nada',
      texto: 'Una asociación repetida en muchos estudios, con relación de dosis y respuesta y confirmada con mejores diseños, es una señal que no se puede ignorar.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Qué midió ninguno de los 19 estudios de la revisión de Brax?',
      opciones: [
        { texto: 'Resultados clínicos en los pacientes.', correcta: true, retro: 'Correcto. Todos midieron prescripción, pero ninguno la salud de los pacientes.' },
        { texto: 'La frecuencia con que los médicos formulaban.', correcta: false, retro: 'Todos los estudios midieron conductas de prescripción.' },
        { texto: 'El tipo de interacción con la industria.', correcta: false, retro: 'Ese era el punto de partida: visita, educación o regalos.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'En un diagrama de bosque, el intervalo de un subgrupo va de 0,73 a 10,46. ¿Qué concluyes?',
      opciones: [
        { texto: 'Que no es concluyente, porque el intervalo cruza el 1.', correcta: true, retro: 'Exacto. El efecto podría ser nulo o incluso contrario.' },
        { texto: 'Que el efecto es muy grande, porque llega a 10.', correcta: false, retro: 'Un intervalo tan ancho y que cruza el 1 indica incertidumbre, no un efecto grande.' },
        { texto: 'Que hay un efecto protector, porque empieza por debajo de 1.', correcta: false, retro: 'Que empiece por debajo de 1 no basta. El intervalo incluye el no efecto.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Por qué el diseño de diferencias en diferencias aporta más que una simple comparación?',
      opciones: [
        { texto: 'Porque compara el cambio de un grupo con el de un control parecido.', correcta: true, retro: 'Correcto. Así descuenta lo que habría pasado sin la intervención.' },
        { texto: 'Porque sortea a los médicos entre visitar y no visitar.', correcta: false, retro: 'Eso sería un ensayo aleatorizado. Este diseño es observacional.' },
        { texto: 'Porque solo incluye a médicos que nunca recibieron visitas.', correcta: false, retro: 'Incluye médicos que sí recibían visitas antes de las restricciones.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Practica la lectura de evidencia', texto: 'Antes de llevar un estudio a un médico, asegúrate de dominar los conceptos básicos de farmacología con este examen.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacologia-general' },
    { titulo: 'Dos moléculas, una pregunta', texto: 'Compara las fichas de omeprazol y esomeprazol. Anota qué datos de eficacia y costo tendrías que mostrar a un médico para recomendar uno sobre el otro.', boton: 'Ver esomeprazol', ruta: '/vademecum/esomeprazol' },
  ],
  ejemploResuelto: {
    titulo: 'Guzmán lee el metaanálisis de Brax',
    enunciado: 'Guzmán quiere entender la evidencia antes de su próxima visita. Abre el diagrama de bosque de Brax y lo lee paso a paso.',
    pasos: [
      { titulo: 'Ubicar la línea de 1', accion: 'Busca la línea vertical donde la razón de odds vale 1.', porque: 'Los resultados a la derecha indican más prescripción en los expuestos [2].' },
      { titulo: 'Leer el subgrupo de visita', accion: 'Encuentra la estimación de 2,57 con intervalo entre 1,91 y 3,45.', porque: 'El intervalo no cruza el 1, así que la asociación es significativa [2].' },
      { titulo: 'Revisar la heterogeneidad', accion: 'Nota que el total tiene una heterogeneidad del 64 %.', porque: 'Los estudios difieren, por eso la calidad se bajó a moderada [2].' },
      { titulo: 'Preguntar por el diseño', accion: 'Busca un estudio con grupo control y medición antes y después.', porque: 'El estudio de Larkin usó diferencias en diferencias y encontró menos prescripción tras restringir la visita [7].' },
    ],
    conclusion: 'Guzmán concluye que su influencia es real, aunque la internista no la perciba. Decide que su ventaja tiene que ser la calidad de lo que lleva.',
  },
  practica: {
    titulo: 'El informe del gerente',
    objetivo: [2, 3],
    enunciado: 'Un gerente presenta un informe interno: «Los médicos que visitamos cada semana formulan el triple de nuestra marca que los que visitamos cada trimestre. La visita triplica la prescripción».',
    preguntas: [
      '¿Qué tipo de evidencia es esta?',
      '¿Qué explicación alternativa existe?',
      '¿Qué diseño permitiría acercarse a una conclusión causal?',
    ],
    pistas: [
      'Piensa en cómo se escogió a quién visitar cada semana.',
      'Recuerda a quién buscaba Insys Therapeutics.',
      'Recuerda el diseño del estudio de Larkin.',
    ],
    solucion: [
      'Es una asociación observacional, expuesta a confusión [3].',
      'Causalidad inversa: la empresa puede visitar más a quien ya formula mucho, como hacía Insys Therapeutics con los profesionales de alto volumen [6].',
      'Un diseño con grupo control y medición antes y después, como las diferencias en diferencias de Larkin [7].',
    ],
  },
  caso: {
    titulo: 'La internista que no se siente influida',
    objetivo: [1, 4],
    contexto: 'La internista de Medellín le pide a Guzmán que le muestre evidencia de que la visita no influye, porque ella está segura de que en su caso no pasa.',
    pregunta: '¿Qué respuesta de Guzmán es la más honesta?',
    opciones: [
      { texto: 'Decirle que tiene razón y que la visita solo entrega información.', correcta: false, retro: 'No es honesto. La evidencia asocia la visita con más prescripción.' },
      { texto: 'Explicarle que la influencia no se percibe y darle datos completos.', correcta: true, retro: 'Correcto. Reconoce la evidencia y le da a ella cómo decidir con datos.' },
      { texto: 'Mostrarle sus ventas para demostrarle que sí la está influyendo.', correcta: false, retro: 'Las ventas solas no prueban causa y además rompen la confianza.' },
    ],
  },
  errores: [
    { error: 'Decir que la visita no influye porque los médicos no lo perciben.', correccion: 'La mayoría no se siente influida, pero la evidencia muestra el punto ciego [5].' },
    { error: 'Concluir causa a partir de comparar médicos más y menos visitados.', correccion: 'Es una asociación expuesta a confusión y a causalidad inversa [3,6].' },
    { error: 'Leer un intervalo que cruza el 1 como un efecto grande.', correccion: 'Si cruza el 1, el resultado no es concluyente [2].' },
    { error: 'Pensar que los regalos pequeños no cuentan.', correccion: 'Los incentivos de bajo valor también activan la reciprocidad [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuántos estudios incluyó la revisión Cochrane de 2026?', respuesta: '93 estudios, el 88 % de Estados Unidos.' },
    { objetivo: 1, pregunta: 'En la revisión de Spurling, ¿cuántos estudios asociaron la información de la industria con formular más?', respuesta: '38, frente a 13 sin asociación.' },
    { objetivo: 2, pregunta: '¿Qué razón de odds combinada obtuvo el metaanálisis de Brax?', respuesta: '2,52, con intervalo de confianza entre 1,82 y 3,50.' },
    { objetivo: 2, pregunta: '¿Qué indica una heterogeneidad del 64 %?', respuesta: 'Que los estudios difieren bastante entre sí y hay que leer el resultado con cautela.' },
    { objetivo: 3, pregunta: '¿Qué hallazgo hizo que Cochrane subiera la certeza en algunos análisis?', respuesta: 'La relación de dosis y respuesta y los efectos grandes.' },
    { objetivo: 4, pregunta: '¿Qué relación encontró Fickweiler entre regalos y percepción de influencia?', respuesta: 'Una correlación fuerte entre más regalos y la creencia de no estar influido.' },
  ],
  resumen: [
    'Tres grandes revisiones asocian la promoción de la industria con formular más, y a veces peor o más caro [1,2,3].',
    'El metaanálisis de Brax da una razón de odds de 2,52, con evidencia de calidad moderada [2].',
    'La evidencia es casi toda observacional, pero la dosis y respuesta y los mejores diseños la refuerzan [3,7].',
    'La visita actúa en la primera receta y por reciprocidad, y casi nadie se siente influido [4,5].',
  ],
  referencias: [SPURLING, BRAX, MINTZES, RB, FICKWEILER, LEE, LARKIN],
  keywords: ['influencia de la visita médica', 'prescripción', 'metaanálisis', 'diagrama de bosque', 'razón de odds', 'reciprocidad', 'conflicto de interés'],
};
