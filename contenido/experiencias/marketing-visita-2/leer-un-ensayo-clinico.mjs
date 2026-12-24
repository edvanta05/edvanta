/**
 * Unidad 2, clase 1. Leer un ensayo clínico para explicarlo: población,
 * comparador y resultado.
 *
 * Fuentes leídas en esta tarea: la declaración CONSORT 2025, con su lista de
 * 30 puntos y su diagrama de flujo; Bero y otros, 2007, sobre 192 ensayos que
 * comparan estatinas con otros fármacos; Ito y otros, 2021, sobre conclusiones
 * engañosas en ensayos con resultado principal no significativo, con su
 * figura 3; y la Resolución 1896 de 2023, artículo 10, en la compilación del
 * INVIMA.
 *
 * Ortiz y la cardióloga son personajes ficticios.
 */
import { CONSORT, BERO, ITO, RES1896 } from './fuentes.mjs';

export default {
  titulo: 'Leer un ensayo clínico para explicarlo: población, comparador y resultado',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la unidad 2 del Curso de Visita Médica y Comunicación Basada en Evidencia. Aquí empieza la parte técnica del oficio: entender la evidencia antes de comunicarla. En esta clase vas a leer un ensayo clínico como lo lee un médico exigente, buscando en quiénes se probó, contra qué y cómo se midió.',
  },
  objetivo: 'Al terminar vas a poder leer un ensayo clínico aleatorizado e identificar su población, su comparador y su resultado principal antes de explicarlo a un médico.',
  gancho: {
    titulo: '¿Comparado con qué?',
    texto: 'Ortiz es visitadora médica en Barranquilla. Lleva una diapositiva nueva con una frase en grande: «reduce el riesgo en 35 %». La cardióloga la mira y hace tres preguntas seguidas. ¿En qué pacientes? ¿Comparado con qué? ¿Medido cómo? Ortiz no tiene las respuestas a la mano. Esas tres preguntas son el tema de esta clase.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/diagrama-de-flujo-de-un-ensayo-aleatorizado.webp', ancho: 796, alto: 691,
      credito: { fuente: 'Hopewell S, Chan AW, Collins GS, et al. PLoS Med. 2025;22(4):e1004587, figura 1', url: 'https://doi.org/10.1371/journal.pmed.1004587', licencia: 'CC BY 4.0' },
      alt: 'Diagrama de flujo en inglés con cuatro etapas de un ensayo de dos grupos: inclusión, asignación, seguimiento y análisis, con casillas para el número de personas en cada paso.',
      pie: 'Este es el diagrama que todo ensayo bien reportado debe incluir. Arriba, enrolment es la inclusión: cuántas personas se evaluaron y cuántas se excluyeron. Allocation es la asignación al azar a cada grupo. Follow-up es el seguimiento, con las pérdidas. Analysis muestra cuántas personas se analizaron en cada grupo. Leerlo primero dice mucho del ensayo [1].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/prevalencia-de-conclusiones-enganosas-en-ensayos.webp', ancho: 780, alto: 268,
      credito: { fuente: 'Ito C, Hashimoto A, Uemura K, et al. JAMA Netw Open. 2021;4(12):e2135765, figura 3', url: 'https://doi.org/10.1001/jamanetworkopen.2021.35765', licencia: 'CC BY 4.0' },
      alt: 'Tabla y gráfico de puntos en inglés con seis estudios sobre conclusiones engañosas. Cada punto es un porcentaje con su intervalo; casi todos están entre 35 % y 75 %.',
      pie: 'Cada fila es un estudio que buscó spin, o giro, en publicaciones de ensayos. Studies assessed son los estudios revisados; studies with spin, los que tenían giro. El punto marca el porcentaje y la línea, su intervalo de confianza. En todos los trabajos, entre un tercio y tres cuartos de las publicaciones presentaban los resultados de forma engañosa [3].',
    },
  ],
  activacion: [
    { pregunta: 'Cuando lees un artículo, ¿empiezas por la conclusión del resumen?', respuesta: 'Es lo más común, y es justo la parte donde más se distorsionan los resultados. Hoy vas a empezar por otro lado.' },
  ],
  objetivos: [
    'Identificar la población, la intervención, el comparador y el resultado de un ensayo clínico.',
    'Reconocer cuándo el comparador o un resultado sustituto limitan lo que el ensayo demuestra.',
    'Distinguir el resultado principal de los secundarios y de los análisis de subgrupos.',
    'Explicar un ensayo a un médico sin exagerar lo que demuestra.',
  ],
  conceptos: [
    { icono: 'Users', termino: 'Población', definicion: 'Las personas que el ensayo incluyó según sus criterios de elegibilidad, el lugar donde se hizo y sus características al inicio [1].' },
    { icono: 'Scale', termino: 'Comparador', definicion: 'El tratamiento contra el que se mide la intervención: un placebo, otro medicamento o el cuidado habitual [1].' },
    { icono: 'Target', termino: 'Resultado principal', definicion: 'La medida que el ensayo definió de antemano como la más importante, con su variable, su forma de análisis y su momento [1].' },
    { icono: 'Gauge', termino: 'Resultado sustituto', definicion: 'Una medida de laboratorio o fisiológica, como el colesterol, que se usa en lugar de un desenlace clínico como el infarto o la muerte [2].' },
    { icono: 'AlertTriangle', termino: 'Giro o spin', definicion: 'Forma de reportar que sugiere un beneficio aunque el resultado principal no fue estadísticamente significativo [3].' },
  ],
  mapa: {
    centro: 'Leer un ensayo',
    ramas: [
      { titulo: 'Población', icono: 'Users', nodos: ['Criterios de elegibilidad', 'Lugar del estudio', 'Tabla basal'] },
      { titulo: 'Comparador', icono: 'Scale', nodos: ['Placebo o activo', 'Dosis equivalentes', 'Quién financió'] },
      { titulo: 'Resultado', icono: 'Target', nodos: ['Principal y preespecificado', 'Clínico o sustituto', 'Todos los aleatorizados'] },
      { titulo: 'Giro', icono: 'AlertTriangle', nodos: ['Secundarios', 'Subgrupos', 'Conclusiones'] },
      { titulo: 'Explicarlo', icono: 'Users', nodos: ['Efecto absoluto y relativo', 'Daños por grupo', 'Bibliografía citada'] },
    ],
  },
  secciones: [
    {
      titulo: 'Por qué el visitador debe leer el ensayo completo',
      parrafos: [
        'En una visita, la evidencia llega resumida en una frase o una gráfica. El médico, en cambio, puede leer el artículo completo. Si la frase dice más que el artículo, la visita pierde credibilidad en un minuto.',
        'La norma colombiana pide algo concreto. La publicidad de los medicamentos con fórmula dirigida a quienes prescriben debe citar siempre la bibliografía en que se basa [4]. También debe especificar las indicaciones, las contraindicaciones, los efectos colaterales, los riesgos y las advertencias según el registro sanitario [4]. Citar un ensayo obliga a entenderlo.',
        'Existe una guía internacional que dice qué debe reportar un ensayo. Se llama CONSORT y nació porque la calidad del reporte de los ensayos no es óptima [1]. Se publicó por primera vez en 1996 y se actualizó en 2001 y 2010 [1]. Su versión de 2025 tiene una lista de 30 puntos y un diagrama del flujo de participantes [1]. Para actualizarla se consultó a 317 participantes en tres rondas y a 30 expertos en una reunión de consenso [1]. No es solo para autores. Es un mapa para leer.',
        'Esta clase usa ese mapa con tres preguntas: en quiénes se probó, contra qué y cómo se midió. Son las tres preguntas de la cardióloga de Ortiz.',
      ],
    },
    {
      titulo: 'Población: en quiénes se probó',
      parrafos: [
        'Un ensayo demuestra un efecto en las personas que incluyó, no en todas. Por eso CONSORT pide reportar los criterios de elegibilidad de los participantes y el lugar donde se hizo el estudio, con sus países y centros [1].',
        'También pide una tabla con las características demográficas y clínicas de cada grupo al inicio [1]. Esa tabla basal responde una pregunta práctica: ¿estos pacientes se parecen a los del médico que tienes enfrente? Edad, enfermedades asociadas, gravedad y tratamientos previos cambian mucho la respuesta.',
        'El diagrama de flujo completa la imagen. Muestra cuántas personas se evaluaron, cuántas se excluyeron y por qué, cuántas se asignaron a cada grupo y cuántas se perdieron en el seguimiento [1]. Si se excluyeron muchas personas antes de asignar el tratamiento, la población del ensayo puede ser muy seleccionada.',
        'Para la visita, la consecuencia es simple. Si el médico atiende pacientes que el ensayo excluyó, hay que decirlo. Prometer el mismo efecto en otra población es una extrapolación, no un dato.',
      ],
    },
    {
      titulo: 'Comparador: contra qué se midió',
      parrafos: [
        'Un efecto siempre es relativo a algo. CONSORT pide describir la intervención y el comparador con detalle suficiente para que otro pueda repetir el ensayo [1]. No es lo mismo ganarle a un placebo que ganarle al tratamiento que el médico ya usa.',
        'En las comparaciones entre medicamentos, la dosis del comparador decide mucho. Un estudio revisó 192 ensayos publicados que comparaban una estatina con otra estatina o con otro fármaco [2]. La mitad estaba financiada por la industria y el 37 % no declaraba ninguna fuente de financiación [2].',
        'Entre los ensayos financiados por la industria, recibir fondos del fabricante del fármaco probado se asoció con resultados y conclusiones a favor de ese fármaco [2]. La asociación fue muy fuerte: la razón de momios, una medida de asociación, fue de 20,16 para los resultados y de 34,55 para las conclusiones [2]. Los autores señalan una forma de lograrlo: comparar dosis no equivalentes de los medicamentos [2].',
        'De ahí sale una pregunta obligada antes de usar un estudio comparativo. ¿El comparador se dio a la dosis con que se usa en la práctica? Si el comparador se usó en dosis baja, la ventaja puede ser un artefacto del diseño.',
      ],
    },
    {
      titulo: 'Resultado: qué se midió y en quiénes se analizó',
      parrafos: [
        'El resultado principal debe estar definido antes de empezar. CONSORT pide reportar los resultados principales y secundarios preespecificados, con su variable, su forma de análisis y su momento de medición [1]. También pide explicar cualquier cambio de resultados o análisis después de iniciado el ensayo, con su razón [1].',
        'Luego viene la pregunta clínica: ¿el resultado importa al paciente? En los 192 ensayos de estatinas, el 98 % usó solo medidas sustitutas, como el colesterol [2]. Bajar el colesterol es plausible, pero no es lo mismo que demostrar menos infartos o menos muertes.',
        'Otra pregunta es en quiénes se analizó. CONSORT pide definir quién entra en cada análisis, por ejemplo todos los participantes aleatorizados, y cómo se manejaron los datos faltantes [1]. Analizar solo a quienes terminaron el tratamiento puede inflar el efecto.',
        'Los ensayos de estatinas tenían debilidades frecuentes: cegamiento insuficiente, falta de ocultamiento de la asignación, seguimiento pobre y falta de análisis por intención de tratar [2]. Y los ensayos con cegamiento adecuado reportaban con menos frecuencia resultados favorables al fármaco probado [2]. Por eso CONSORT pide decir quién estuvo cegado tras la asignación: participantes, profesionales que atendían, evaluadores de resultados o analistas de datos [1].',
      ],
    },
    {
      titulo: 'El giro: cuando la conclusión dice más que el resultado',
      parrafos: [
        'Hay publicaciones que sugieren un beneficio aunque el resultado principal no haya sido significativo. A eso se le llama spin, o giro [3]. Las estrategias más comunes son destacar tendencias, resultados secundarios o análisis de subgrupos, que deberían leerse como exploratorios [3].',
        'Un estudio revisó 52 ensayos de cáncer de no inferioridad cuyo resultado principal no fue significativo [3]. El 75 % tenía giro en alguna parte [3]. El 65,4 % lo tenía en el resumen, y en el resumen y en el texto principal el giro aparecía con más frecuencia en las conclusiones [3]. En 23 publicaciones, el 44,2 %, el resumen tenía giro solo en la conclusión [3].',
        'Otros trabajos encontraron proporciones parecidas, entre un tercio y tres cuartos de las publicaciones [3]. El giro no es exclusivo de la industria. En ese estudio fue menos frecuente en los ensayos con financiación privada con ánimo de lucro, y más frecuente en los de tratamientos experimentales novedosos [3]. Y los estudios sobre su impacto concluyen que el giro puede llevar a los lectores a sobrestimar qué tan positivos fueron los resultados [3].',
        'La lección para el visitador es de orden. Lee primero el resultado principal en la sección de resultados, con su intervalo de confianza. Después lee la conclusión y compara. Si la conclusión celebra un subgrupo o un resultado secundario, ese no es el hallazgo del ensayo.',
      ],
    },
    {
      titulo: 'Explicar el ensayo sin exagerarlo',
      parrafos: [
        'Con las tres preguntas resueltas, la explicación cabe en pocas frases. En qué pacientes se probó, contra qué comparador y con qué resultado principal. Después, el tamaño del efecto.',
        'CONSORT pide reportar el efecto de cada resultado con su precisión, como el intervalo de confianza del 95 % [1]. Para los resultados de sí o no, pide presentar el efecto absoluto y el relativo [1]. La próxima clase trata justo esa diferencia, que cambia cómo suena un mismo resultado.',
        'También pide reportar todos los daños o eventos no deseados en cada grupo, y discutir las limitaciones del ensayo [1]. Una explicación honesta los incluye. Coincide con la norma, que exige presentar contraindicaciones, efectos colaterales y advertencias en la publicidad para quienes prescriben [4].',
        'Al final, el médico debe saber qué demuestra el ensayo y qué no. Esa claridad no debilita el mensaje. Es lo que hace que el médico vuelva a confiar en la siguiente visita.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'Las piezas de un ensayo',
      alt: 'Cuatro piezas de un ensayo clínico: población, intervención, comparador y resultado, que juntas definen lo que el ensayo puede afirmar.',
      nodos: [
        { icono: 'Users', titulo: 'Población', efecto: 'En quiénes', texto: 'Criterios de elegibilidad, lugar y tabla basal [1].', tono: 'normal' },
        { icono: 'Pill', titulo: 'Intervención', efecto: 'Qué se dio', texto: 'Medicamento, dosis y duración, con detalle para repetirlo [1].', tono: 'normal' },
        { icono: 'Scale', titulo: 'Comparador', efecto: 'Contra qué', texto: 'Placebo, otro fármaco o cuidado habitual, y a qué dosis [2].', tono: 'alerta' },
        { icono: 'Target', titulo: 'Resultado', efecto: 'Cómo se midió', texto: 'Principal, preespecificado, clínico o sustituto [1].', tono: 'alerta' },
      ],
      resultado: 'Lo que el ensayo puede afirmar vale para esa población, contra ese comparador y en ese resultado.',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Dónde buscar cada respuesta en el artículo',
      alt: 'Tabla con cinco preguntas para leer un ensayo, la sección del artículo donde se responde y la señal de alerta de cada una.',
      columnas: ['Pregunta', 'Dónde se responde', 'Señal de alerta'],
      filas: [
        ['¿En quiénes?', 'Métodos y tabla basal', 'Pacientes muy distintos a los del médico'],
        ['¿Cuántos quedaron?', 'Diagrama de flujo', 'Muchas exclusiones o pérdidas'],
        ['¿Contra qué?', 'Métodos: intervención y comparador', 'Comparador en dosis baja'],
        ['¿Qué se midió?', 'Métodos: resultados preespecificados', 'Solo medidas sustitutas'],
        ['¿En quiénes se analizó?', 'Métodos estadísticos', 'No se analizó a todos los aleatorizados'],
      ],
      fuente: 'Elaborada a partir de la declaración CONSORT 2025 [1] y de Bero y otros, 2007 [2].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Primero el resultado, después la conclusión',
      texto: 'El giro aparece sobre todo en las conclusiones. Lee el resultado principal con su intervalo antes de leer lo que los autores concluyen.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Dónde ves si los pacientes del ensayo se parecen a los del médico?',
      opciones: [
        { texto: 'En la conclusión del resumen del artículo.', correcta: false, retro: 'La conclusión no describe a los pacientes.' },
        { texto: 'En la tabla de características de cada grupo al inicio.', correcta: true, retro: 'Correcto. La tabla basal muestra cómo eran los participantes [1].' },
        { texto: 'En la lista de referencias al final del artículo.', correcta: false, retro: 'Las referencias no describen la población del ensayo.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Un ensayo muestra que un fármaco baja el colesterol más que otro. ¿Qué no demuestra?',
      opciones: [
        { texto: 'Que el fármaco cambia una cifra de laboratorio.', correcta: false, retro: 'Eso sí lo demuestra: es su resultado medido.' },
        { texto: 'Que el fármaco reduce los infartos o las muertes.', correcta: true, retro: 'Exacto. El colesterol es un resultado sustituto, no un desenlace clínico [2].' },
        { texto: 'Que hubo una diferencia en el resultado que se midió.', correcta: false, retro: 'Esa diferencia sí quedó demostrada en el ensayo.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'El resultado principal no fue significativo, pero un subgrupo sí. ¿Cómo lo presentas?',
      opciones: [
        { texto: 'Como el hallazgo principal, porque es el más llamativo.', correcta: false, retro: 'Eso es giro: los subgrupos son exploratorios.' },
        { texto: 'Como un hallazgo exploratorio que no cambia el resultado principal.', correcta: true, retro: 'Correcto. El resultado principal es el hallazgo del ensayo [3].' },
        { texto: 'No lo menciono nunca, aunque el médico lo pregunte.', correcta: false, retro: 'Se puede mencionar si se aclara que es exploratorio.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Piensa en un paciente real', texto: 'Revisa el caso de hipertensión arterial y pregúntate si ese paciente cumpliría los criterios de un ensayo típico. Así se entrena la pregunta de población.', boton: 'Ver el caso', ruta: '/casos-clinicos/hipertension-arterial' },
    { titulo: 'Repasa la farmacología', texto: 'El examen de farmacología general te ayuda a reconocer qué resultados son clínicos y cuáles son medidas intermedias.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'Ortiz prepara la respuesta',
    enunciado: 'Ortiz vuelve al artículo detrás de la frase «reduce el riesgo en 35 %» antes de su próxima visita a la cardióloga.',
    pasos: [
      { titulo: 'Población', accion: 'Revisa los criterios de elegibilidad y la tabla basal, y anota la edad y las enfermedades de los incluidos.', porque: 'El efecto vale para esa población [1].' },
      { titulo: 'Flujo', accion: 'Mira el diagrama de flujo para ver cuántos se excluyeron y cuántos se perdieron.', porque: 'Muchas pérdidas pueden sesgar el resultado [1].' },
      { titulo: 'Comparador', accion: 'Confirma que el comparador fue un placebo y no el tratamiento que usa la cardióloga.', porque: 'Ganarle a un placebo no es ganarle a otro fármaco [2].' },
      { titulo: 'Resultado', accion: 'Verifica que el 35 % corresponde al resultado principal preespecificado y no a un secundario.', porque: 'Destacar secundarios es una forma de giro [3].' },
      { titulo: 'Explicación', accion: 'Prepara una frase con población, comparador, resultado y efecto absoluto, y lleva los daños por grupo.', porque: 'CONSORT pide efectos absolutos y relativos y todos los daños [1].' },
    ],
    conclusion: 'La respuesta de Ortiz ya no es una cifra suelta. Es una explicación que la cardióloga puede verificar en el artículo.',
  },
  practica: {
    titulo: 'El ensayo del folleto',
    objetivo: [1, 2],
    enunciado: 'Un folleto dice que un nuevo antihipertensivo «es superior al tratamiento estándar». El ensayo citado incluyó adultos de 30 a 55 años sin diabetes, comparó contra una dosis baja del fármaco estándar y midió la presión arterial a las 8 semanas.',
    preguntas: [
      '¿A qué pacientes no se puede extender el resultado sin advertencia?',
      '¿Qué problema tiene el comparador?',
      '¿Qué tipo de resultado se midió?',
    ],
    pistas: [
      'Mira la edad y las enfermedades excluidas.',
      'Piensa en la dosis con que se usa el estándar en la práctica.',
      'Pregúntate si la presión es un desenlace clínico o una medida intermedia.',
    ],
    solucion: [
      'A mayores de 55 años y a personas con diabetes, que el ensayo no incluyó [1].',
      'Una dosis baja del comparador puede fabricar una ventaja que no existe a dosis equivalentes [2].',
      'La presión a 8 semanas es un resultado sustituto; no demuestra menos infartos ni accidentes cerebrovasculares [2].',
    ],
  },
  caso: {
    titulo: 'La conclusión que entusiasma',
    objetivo: [3, 4],
    contexto: 'El resumen de un ensayo concluye que el fármaco «muestra un beneficio prometedor». En los resultados, el resultado principal no fue estadísticamente significativo y el beneficio aparece solo en un subgrupo de mujeres.',
    pregunta: '¿Cómo lo explicas al médico?',
    opciones: [
      { texto: 'Que el fármaco funciona bien en general, y sobre todo en las mujeres.', correcta: false, retro: 'Eso repite el giro: el resultado principal no fue significativo.' },
      { texto: 'Que el principal no fue significativo; el subgrupo es exploratorio.', correcta: true, retro: 'Correcto. Separas el hallazgo del ensayo de lo exploratorio [3].' },
      { texto: 'Que el estudio no sirve para nada y es mejor no tenerlo en cuenta.', correcta: false, retro: 'Un resultado negativo también es información útil.' },
    ],
  },
  errores: [
    { error: 'Citar la conclusión del resumen sin leer los resultados.', correccion: 'El giro aparece con más frecuencia en las conclusiones; lee primero el resultado principal [3].' },
    { error: 'Extender el efecto a pacientes que el ensayo excluyó.', correccion: 'Revisa los criterios de elegibilidad y la tabla basal antes de hablar de otra población [1].' },
    { error: 'No mirar la dosis del comparador.', correccion: 'Comparar dosis no equivalentes puede crear una ventaja artificial [2].' },
    { error: 'Presentar un resultado sustituto como si fuera clínico.', correccion: 'Bajar una cifra de laboratorio no demuestra menos eventos; casi todos los ensayos de estatinas revisados usaban solo sustitutos [2].' },
    { error: 'Hablar del beneficio y olvidar los daños.', correccion: 'Un ensayo bien reportado presenta todos los daños por grupo, y la explicación debe incluirlos [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué muestra el diagrama de flujo de un ensayo?', respuesta: 'Cuántas personas se evaluaron, se excluyeron, se asignaron a cada grupo, se perdieron y se analizaron.' },
    { objetivo: 2, pregunta: '¿Qué proporción de los 192 ensayos de estatinas usó solo medidas sustitutas?', respuesta: 'El 98 %.' },
    { objetivo: 2, pregunta: '¿Con qué se asoció la financiación del fabricante del fármaco probado?', respuesta: 'Con resultados y conclusiones a favor de ese fármaco.' },
    { objetivo: 3, pregunta: '¿Qué proporción de los 52 ensayos de no inferioridad revisados tenía giro?', respuesta: 'El 75 %.' },
    { objetivo: 4, pregunta: '¿Qué efectos pide CONSORT presentar para los resultados de sí o no?', respuesta: 'El efecto absoluto y el relativo, con su intervalo de confianza.' },
  ],
  resumen: [
    'Un ensayo se lee con tres preguntas: en quiénes se probó, contra qué y cómo se midió [1].',
    'El comparador y sus dosis pueden crear ventajas artificiales, y muchos ensayos usan solo resultados sustitutos [2].',
    'El giro presenta como beneficio lo que el resultado principal no demostró; aparece sobre todo en las conclusiones [3].',
    'Explicar bien un ensayo incluye el efecto absoluto y relativo, los daños por grupo y la bibliografía citada [1,4].',
  ],
  referencias: [CONSORT, BERO, ITO, RES1896],
  keywords: ['ensayo clínico', 'CONSORT', 'comparador', 'resultado sustituto', 'spin', 'visita médica'],
};
