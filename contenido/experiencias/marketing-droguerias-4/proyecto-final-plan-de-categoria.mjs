/**
 * Unidad 4, clase 3. Proyecto final: plan de categoría para una droguería de
 * barrio.
 *
 * Fuentes leídas en esta tarea: Sharma y otros, 2026, análisis ABC, VED y de
 * seguridad del inventario de una farmacia ambulatoria, con su figura 1;
 * Horvat y otros, 2012, consejería sobre paracetamol con pacientes simulados
 * en Eslovenia; Mohammadi y otros, 2026, pacientes simulados con dolor de
 * cabeza e insomnio en Karaj, con el panel A de su figura 1; Håkonsen y otros,
 * 2020, genéricos y marcas de analgésicos de venta libre en Suecia; Jacobsen y
 * otros, 2020, autoselección de medicamentos sin fórmula en Dinamarca;
 * Resolución 1896 de 2023, artículos 6, 7, 8, 23 y 26; Decreto 2200 de 2005,
 * artículos 19 y 20.
 *
 * Rivas, su droguería y sus cifras de venta son ficticios.
 */
import { SHARMA, HORVAT, MOHAMMADI, HAKONSEN, RES1896, JACOBSEN, DEC2200SF } from './fuentes.mjs';

export default {
  titulo: 'Proyecto final: plan de categoría para una droguería de barrio',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la última clase de la unidad 4 del Curso de Marketing en Droguerías y Farmacias. Es el proyecto final del curso. Vas a reunir lo aprendido en un plan de categoría para una droguería real: surtido, exhibición, precio y servicio, con indicadores para saber si funcionó. Lo vas a construir paso a paso con un caso.',
  },
  objetivo: 'Al terminar vas a poder presentar un plan de categoría con surtido, exhibición, precio y servicio para una droguería real.',
  gancho: {
    titulo: 'Un estante que no rinde',
    texto: 'Rivas tiene una droguería de barrio en Pitalito. Su estante de dolor y fiebre tiene 46 referencias, cajas que no se mueven y faltantes de lo que más se pide. Un laboratorio le ofrece reorganizarlo gratis. Antes de aceptar, Rivas quiere su propio plan, con sus datos y sus clientes.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/analisis-abc-del-inventario-de-una-farmacia.webp', ancho: 1400, alto: 807,
      credito: { fuente: 'Sharma N, Singh K, Madaan N, et al. Cureus. 2026;18(8):e114820, figura 1', url: 'https://doi.org/10.7759/cureus.114820', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de barras en inglés con el porcentaje de referencias y de gasto de las clases A, B y C del inventario de una farmacia ambulatoria.',
      pie: 'Las barras azules son el porcentaje de referencias, % of items, y las rojas, el porcentaje del gasto, % of expenditure. La clase A, high spend, reúne el 2,77 % de las referencias y el 69,93 % del gasto. La clase C, low spend, reúne el 88,76 % de las referencias y el 10,01 % del gasto [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/recomendaciones-de-farmaceuticos-ante-un-dolor-de-cabeza.webp', ancho: 798, alto: 327,
      credito: { fuente: 'Mohammadi M, Torshizi A, Heidari M, et al. Explor Res Clin Soc Pharm. 2026;22:100724, figura 1', url: 'https://doi.org/10.1016/j.rcsop.2026.100724', licencia: 'CC BY 4.0', cambios: 'Recorte: solo el panel A, escenario de dolor de cabeza.' },
      alt: 'Gráfico de barras en inglés con las recomendaciones de 100 farmacéuticos a un paciente simulado con dolor de cabeza, en tres pasos de la visita.',
      pie: 'Step 1 es cuando el paciente cuenta el síntoma; step 2, cuando pide un medicamento; step 3, cuando insiste en uno con fórmula. No advice provided es no dar consejo; refer to physician, remitir al médico; oral analgesics, analgésicos orales. En el paso 1, 58 recomendaron un analgésico y 22 remitieron [3].',
    },
  ],
  activacion: [
    { pregunta: 'Si una droguería tiene 46 referencias de analgésicos, ¿crees que todas aportan parecido a las ventas?', respuesta: 'Casi nunca. En el inventario de una farmacia, menos del 3 % de las referencias reunía cerca del 70 % del gasto.' },
  ],
  objetivos: [
    'Diagnosticar una categoría con datos de venta y una clasificación ABC.',
    'Definir el surtido, la exhibición y el precio de la categoría según la evidencia y la norma.',
    'Diseñar el servicio de la categoría con preguntas y criterios de remisión.',
    'Integrar el plan con indicadores y con las reglas de domicilios y alianzas.',
  ],
  conceptos: [
    { icono: 'BarChart3', termino: 'Clasificación ABC', definicion: 'Ordenar las referencias por su valor y separarlas en clases: pocas de alto valor, A, y muchas de bajo valor, C [1].' },
    { icono: 'Eye', termino: 'Medicamentos de aspecto parecido', definicion: 'Pares de productos con nombres o empaques que se confunden; en el estudio, con más del 85 % de similitud [1].' },
    { icono: 'Users', termino: 'Paciente simulado', definicion: 'Persona entrenada que visita la farmacia con un caso preparado para evaluar la consejería [2].' },
    { icono: 'Route', termino: 'Criterio de remisión', definicion: 'Señal que obliga a enviar al paciente al médico antes de recomendar un medicamento, como un golpe reciente en la cabeza [3].' },
  ],
  mapa: {
    centro: 'Plan de categoría de dolor y fiebre',
    ramas: [
      { titulo: 'Diagnóstico', icono: 'BarChart3', nodos: ['Ventas por referencia', 'Clases A, B y C', 'Faltantes'] },
      { titulo: 'Surtido y precio', icono: 'Tag', nodos: ['Genérico y marca', 'Promociones permitidas', 'Sin premios al personal'] },
      { titulo: 'Exhibición', icono: 'Layers', nodos: ['Por principio activo', 'Parecidos separados', 'Detrás del mostrador'] },
      { titulo: 'Servicio', icono: 'ClipboardCheck', nodos: ['Preguntar siempre', 'Criterios de remisión', 'Dosis y efectos'] },
    ],
  },
  secciones: [
    {
      titulo: 'El encargo: un plan con cuatro pilares',
      parrafos: [
        'El proyecto final pide un plan de categoría para una droguería real. Debe cubrir cuatro pilares: surtido, exhibición, precio y servicio. Y debe decir cómo se medirá si funcionó.',
        'Rivas elige la categoría de dolor y fiebre. Es una buena elección: en una encuesta en farmacias suecas, casi uno de cada cinco compradores usaba analgésicos de venta libre cada semana [4]. Es una categoría de compra frecuente, con muchos productos parecidos y con riesgos reales.',
        'El plan no parte de la oferta del laboratorio. Parte de tres preguntas. Qué se vende y qué no. Qué necesita el cliente para elegir bien. Y qué debe preguntar quien atiende antes de entregar un analgésico.',
      ],
    },
    {
      titulo: 'Diagnóstico con los datos de venta',
      parrafos: [
        'El primer paso es una clasificación ABC. Un hospital de Nueva Delhi la aplicó a su farmacia ambulatoria durante tres años fiscales, con entre 6.207 y 6.468 referencias por año [1]. En el último año, 179 referencias, el 2,77 %, concentraron el 69,93 % del gasto [1]. En el otro extremo, el 88,76 % de las referencias sumó apenas el 10,01 % [1]. El reparto también cambió con el tiempo: la clase A pasó de 276 referencias a 179 en tres años [1].',
        'Rivas hace lo mismo con su categoría. Saca las ventas del último año por referencia y las ordena de mayor a menor. Marca como A las pocas que suman cerca del 70 % y como C las muchas que suman el último 10 %. Así ve qué no puede faltar nunca y qué ocupa espacio sin rotar.',
        'El estudio advierte que el dinero no basta. Los autores sumaron al análisis los medicamentos de alto riesgo y los pares de aspecto o nombre parecido [1]. Encontraron entre 27 y 32 medicamentos de alto riesgo por año y pares parecidos que persistieron con más del 85 % de similitud [1]. Concluyeron que una sola matriz de un año no basta para administrar el inventario [1].',
        'Por eso el estudio cruzó el ABC con una clasificación por importancia clínica: vitales, esenciales y deseables [1]. Los vitales eran menos del 1,36 % de las referencias y menos del 0,07 % del gasto [1]. Un análisis solo por dinero los dejaría al final de la lista.',
      ],
    },
    {
      titulo: 'Surtido y precio',
      parrafos: [
        'El cliente no siempre sabe qué compra. En Suecia, una reforma de 2009 permitió vender analgésicos de venta libre fuera de las farmacias, y su oferta creció mucho [4]. Allí, solo el 32 % de 209 compradores asoció al menos tres de cuatro principios activos con sus marcas, y el 24 % los acertó todos [4]. Cuatro de cada cinco veían con buenos ojos las marcas más baratas, y el 69 % decía elegir el genérico [4]. Conocer los principios activos se asoció con una actitud más positiva hacia los genéricos [4]. Aun así, algunos consideraban inferiores los genéricos y seguían fieles a la marca original [4].',
        'Por eso el surtido de Rivas tiene, para cada principio activo de clase A, una opción genérica y una de marca. Retira las referencias C que repiten el mismo principio activo y la misma presentación sin aportar nada distinto.',
        'En precio, las promociones de venta libre tienen reglas. Se permiten el contenido adicional en el empaque, los cupones de descuento en el empaque y los recordatorios de marca sin indicaciones [5]. Deben expresar con claridad el beneficio y sus condiciones de modo, lugar y tiempo, y no pueden inducir a engaño [5]. Quien las haga debe comunicarlas al Invima antes de aplicarlas [5]. Y ninguna puede premiar al personal que vende el producto [5].',
      ],
    },
    {
      titulo: 'Exhibición que ayuda a elegir',
      parrafos: [
        'En 2018, Dinamarca empezó a permitir que los clientes tomaran solos los medicamentos sin fórmula [6]. Un estudio revisó las posiciones de 24 actores: 10 apoyaban el cambio y 13 se oponían [6]. Los partidarios hablaban de acceso, libertad de elección y discreción; los opositores, de seguridad y de consejería [6]. Desde 2001, los que se vendían fuera de farmacias debían guardarse detrás del mostrador [6]. Los autores juzgaron discutibles los argumentos de ambos lados, algo mejores los de los opositores [6].',
        'El plan de Rivas toma una decisión explícita. Los analgésicos se ordenan por principio activo, con el genérico y la marca juntos, para que el cliente compare. Quedan detrás del mostrador, para que cada venta pase por una pregunta.',
        'La exhibición también previene errores. Los pares de aspecto o nombre parecido no van uno al lado del otro [1]. Si el laboratorio reorganiza el estante, el plano lo aprueba Rivas, y el acuerdo no incluye premios para quien atiende [5].',
      ],
    },
    {
      titulo: 'El servicio: preguntar antes de vender',
      parrafos: [
        'Un estudio en 17 farmacias de Eslovenia usó pacientes simulados que pedían algo para el dolor de cabeza [2]. Cuando el paciente contaba el síntoma, la consejería obtuvo 2,17 de 4 puntos [2]. Cuando pedía un producto por su nombre, obtuvo 1,64 [2]. Y en el caso de dolor largo, uso prolongado de paracetamol y alcohol, obtuvo 0,67 [2].',
        'En el pedido directo de dolor breve, solo en 2 de las 17 farmacias preguntaron para quién era el producto [2]. La información más frecuente fue la dosis y los efectos adversos [2]. Solo el relato del síntoma provocó consejería espontánea, y no hubo diferencias entre farmacéuticos y técnicos [2].',
        'En Karaj, Irán, un paciente simulado contó en 100 farmacias el dolor de cabeza de su hermano, que se había golpeado la cabeza dos semanas antes [3]. Debía ser remitido al médico. Solo 29 farmacéuticos lo hicieron [3]. En promedio, preguntaron el 26,4 % de los datos de la historia y el 9,4 % de los criterios de remisión [3]. Cuando el paciente pidió un medicamento, 64 de los 100 no dieron ningún consejo [3]. En el tercer paso insistió en un analgésico inyectable, que requiere fórmula, y 5 lo recomendaron [3]. En la mayoría de visitas no se habló de dosis, duración ni efectos adversos [3].',
        'Quien dispensa debe informar sobre dosis, administración, almacenamiento e interacciones, y dar pautas sobre el uso de los de venta libre [7]. Por eso el plan incluye un protocolo corto de preguntas para todo pedido, aunque el cliente nombre la marca.',
      ],
    },
    {
      titulo: 'Indicadores y presentación',
      parrafos: [
        'El plan cierra con indicadores. Rivas medirá cada mes las ventas de la clase A, los faltantes de esas referencias y las referencias C retiradas. También medirá la consejería con un paciente simulado, el mismo método de los estudios [2,3]. Conviene explicarlo antes al equipo: en Eslovenia, la aceptación del método entre los farmacéuticos no fue tan alta como en otros países [2].',
        'El plan también integra la unidad. Si la categoría se vende a domicilio, cada pedido sale de la droguería y llega en las condiciones del fabricante [5]. En la página, los analgésicos de venta libre se muestran con foto, registro sanitario y precio, sin aludir a indicaciones [5].',
        'Rivas presenta el plan en una página: diagnóstico, cuatro pilares, indicadores y fechas de revisión. Con él, responde al laboratorio: acepta ayuda para reorganizar el estante, pero con su plan como regla.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Plantilla del plan de categoría',
      alt: 'Tabla con los cinco componentes del plan de categoría de Rivas, la decisión tomada en cada uno y el indicador para medirla.',
      columnas: ['Componente', 'Decisión de Rivas', 'Indicador'],
      filas: [
        ['Diagnóstico', 'Clasificación ABC de las ventas del último año', 'Participación de la clase A en las ventas'],
        ['Surtido', 'Genérico y marca por cada principio activo A', 'Faltantes de referencias A'],
        ['Precio', 'Solo promociones permitidas y comunicadas', 'Promociones revisadas antes de aplicarse'],
        ['Exhibición', 'Por principio activo y parecidos separados', 'Errores de entrega por confusión'],
        ['Servicio', 'Protocolo de preguntas y remisión', 'Puntaje con paciente simulado'],
      ],
      fuente: 'Elaborada a partir de Sharma y otros, Håkonsen y otros, la Resolución 1896 y Horvat y otros [1,2,4,5].',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Consejería según cómo pide el paciente',
      alt: 'Barras con el puntaje medio de consejería sobre 4 puntos en 17 farmacias de Eslovenia: 2,17 si el paciente contaba el síntoma, 1,64 si pedía un producto y 0,67 en el caso de dolor largo con alcohol.',
      eje: 'Puntaje medio, sobre 4',
      barras: [
        { etiqueta: 'Cuenta el síntoma', valor: 2.17, rotulo: '2,17', tono: 'bien' },
        { etiqueta: 'Pide un producto, dolor breve', valor: 1.64, rotulo: '1,64', tono: 'normal' },
        { etiqueta: 'Pide un producto, dolor largo y alcohol', valor: 0.67, rotulo: '0,67', tono: 'alerta' },
      ],
      nota: 'El caso más riesgoso fue el peor atendido.',
      fuente: 'Horvat y otros, 2012 [2].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Un pedido de analgésico en el mostrador',
      alt: 'Flujo de decisión con tres preguntas para atender un pedido de analgésico: para quién es, si hay criterios de remisión y si lleva días tomando analgésicos sin mejorar.',
      preguntas: [
        {
          pregunta: '¿Para quién es y qué síntoma tiene?',
          respuestas: [
            { cuando: 'Lo sabe', hacer: 'Pasa a revisar los criterios de remisión.', tono: 'bien', sigue: 1 },
            { cuando: 'Solo nombra la marca', hacer: 'Pregunta igual: el pedido directo recibe peor consejería [2].', tono: 'normal', sigue: 1 },
          ],
        },
        {
          pregunta: '¿Hay un criterio de remisión?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Golpe reciente, dolor que empeora rápido, fiebre alta, rigidez de cuello o cambios neurológicos: remite al médico [3].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Pasa a la información del medicamento.', tono: 'bien', sigue: 2 },
          ],
        },
        {
          pregunta: '¿Lleva días tomando analgésicos sin mejorar?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Remite: el dolor largo con uso prolongado de paracetamol era un caso para el médico [2].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Entrega e informa dosis, administración, interacciones y cuándo volver [7].', tono: 'bien' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'info',
      titulo: 'El plan es de la droguería',
      texto: 'La ayuda de un laboratorio puede servir, pero el diagnóstico, el surtido y el plano del estante los decide la droguería con sus datos. Así la categoría responde a sus clientes y no a una sola marca.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'En el análisis ABC de la farmacia de Nueva Delhi, ¿qué reunía la clase A?',
      opciones: [
        { texto: 'Casi todas las referencias y poco gasto.', correcta: false, retro: 'Esa es la clase C.' },
        { texto: 'Menos del 3 % de referencias y cerca del 70 % del gasto.', correcta: true, retro: 'Correcto [1].' },
        { texto: 'La mitad de las referencias y la mitad del gasto.', correcta: false, retro: 'La distribución fue muy desigual.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Qué promoción de venta libre puede incluir el plan de Rivas?',
      opciones: [
        { texto: 'Un bono para el empleado que más venda.', correcta: false, retro: 'No se puede premiar al personal que vende.' },
        { texto: 'Un cupón de descuento impreso en el empaque.', correcta: true, retro: 'Correcto: es una promoción permitida [5].' },
        { texto: 'Un dos por uno en un analgésico con fórmula.', correcta: false, retro: 'No se permiten promociones de medicamentos con fórmula.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'En el estudio de Karaj, ¿cuántos de 100 farmacéuticos remitieron al médico al paciente con un golpe reciente en la cabeza?',
      opciones: [
        { texto: '29.', correcta: true, retro: 'Correcto: la mayoría no lo remitió [3].' },
        { texto: '58.', correcta: false, retro: 'Esos fueron los que recomendaron un analgésico oral en el primer paso.' },
        { texto: '91.', correcta: false, retro: 'Fueron muchos menos.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Repasa el acetaminofén', texto: 'Abre la ficha del acetaminofén y anota la dosis máxima y las interacciones que el protocolo debe mencionar.', boton: 'Ver el acetaminofén', ruta: '/vademecum/acetaminofen' },
    { titulo: 'Practica un caso', texto: 'El caso de intoxicación por acetaminofén muestra por qué la pregunta del mostrador importa.', boton: 'Ir al caso', ruta: '/casos-clinicos/intoxicacion-por-acetaminofen' },
  ],
  ejemploResuelto: {
    titulo: 'Rivas arma su plan',
    enunciado: 'La categoría de dolor y fiebre tiene 46 referencias, faltantes frecuentes y una oferta del laboratorio para reorganizar el estante.',
    pasos: [
      { titulo: 'Diagnóstico', accion: 'Ordena las ventas del año por referencia y marca las clases A, B y C.', porque: 'Pocas referencias suelen concentrar la mayor parte del valor [1].' },
      { titulo: 'Surtido', accion: 'Deja genérico y marca por cada principio activo A y retira duplicados C.', porque: 'Muchos clientes eligen el genérico, pero no reconocen los principios activos [4].' },
      { titulo: 'Precio', accion: 'Usa cupones en el empaque y descarta premios al personal.', porque: 'Son las reglas de las promociones de venta libre [5].' },
      { titulo: 'Exhibición', accion: 'Ordena por principio activo, detrás del mostrador, y separa los parecidos.', porque: 'La autoselección se discute por seguridad y consejería [6].' },
      { titulo: 'Servicio', accion: 'Entrena al equipo en un protocolo de preguntas y remisión.', porque: 'La mayoría no remitió a un paciente que debía ir al médico [3].' },
    ],
    conclusion: 'El plan cabe en una página y le permite negociar con el laboratorio desde sus propios datos.',
  },
  practica: {
    titulo: 'Tu propia clasificación ABC',
    objetivo: [1, 4],
    enunciado: 'En la categoría de dolor y fiebre de Rivas, 4 de 46 referencias suman el 68 % de las ventas del año. Otras 8 suman el 22 %. Las 34 restantes suman el 10 %.',
    preguntas: [
      '¿Qué referencias son clase A, B y C?',
      '¿Qué indicador mensual propones para la clase A?',
      '¿Qué haces con las 34 referencias C?',
    ],
    pistas: [
      'Compara con el reparto de la farmacia de Nueva Delhi.',
      'Piensa en lo que no puede faltar.',
      'Revisa si repiten principio activo y presentación.',
    ],
    solucion: [
      'Las 4 primeras son A, las 8 siguientes B y las 34 restantes C, un reparto parecido al del estudio [1].',
      'Los faltantes de referencias A en el mes, porque concentran casi todo el valor de la categoría.',
      'Revisar cuáles repiten principio activo y presentación, retirarlas y dejar las que cubren una necesidad distinta.',
    ],
  },
  caso: {
    titulo: 'Lo más fuerte para la cabeza',
    objetivo: [3],
    contexto: 'Un cliente le pide a la auxiliar de Rivas el analgésico más fuerte que tenga. Cuenta que le duele la cabeza desde que se cayó de la moto la semana pasada.',
    pregunta: '¿Qué hace la auxiliar?',
    opciones: [
      { texto: 'Le vende el analgésico de marca más vendido.', correcta: false, retro: 'Un golpe reciente es un criterio de remisión [3].' },
      { texto: 'No le vende y lo remite al médico por el golpe.', correcta: true, retro: 'Correcto: era el caso que debía remitirse [3].' },
      { texto: 'Le vende un genérico y le pide volver si sigue.', correcta: false, retro: 'Cambiar de producto no resuelve la señal de alarma.' },
    ],
  },
  errores: [
    { error: 'Decidir el surtido por intuición o por la oferta del laboratorio.', correccion: 'Una clasificación ABC muestra qué referencias concentran el valor [1].' },
    { error: 'Mirar solo el dinero al depurar el surtido.', correccion: 'El análisis debe sumar los medicamentos de alto riesgo y los parecidos [1].' },
    { error: 'Entregar sin preguntar cuando el cliente nombra la marca.', correccion: 'El pedido directo recibió peor consejería que el relato del síntoma [2].' },
    { error: 'Poner juntos dos empaques de aspecto parecido.', correccion: 'Los pares parecidos persisten en el inventario y deben separarse [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué porcentaje del gasto reunía la clase A en la farmacia de Nueva Delhi?', respuesta: 'El 69,93 %, con solo el 2,77 % de las referencias.' },
    { objetivo: 2, pregunta: '¿Qué porcentaje de compradores suecos asoció bien los cuatro principios activos con sus marcas?', respuesta: 'El 24 %.' },
    { objetivo: 2, pregunta: '¿Qué promociones de venta libre permite la Resolución 1896?', respuesta: 'Contenido adicional, cupones en el empaque, elementos para la administración y recordatorios de marca sin indicaciones.' },
    { objetivo: 3, pregunta: '¿Qué puntaje obtuvo la consejería cuando el paciente contaba el síntoma en Eslovenia?', respuesta: '2,17 de 4 puntos, más que los pedidos directos.' },
    { objetivo: 3, pregunta: '¿Qué porcentaje de los criterios de remisión preguntaron en promedio los farmacéuticos de Karaj?', respuesta: 'El 9,4 %.' },
    { objetivo: 4, pregunta: '¿Qué condiciones aplican si la categoría se vende a domicilio?', respuesta: 'La venta sale de la droguería y el producto llega en las condiciones de almacenamiento del fabricante.' },
  ],
  resumen: [
    'Un plan de categoría empieza con un diagnóstico ABC de las ventas reales [1].',
    'El surtido ofrece genérico y marca por principio activo, porque muchos clientes no los reconocen [4].',
    'Precio y exhibición siguen las reglas de promoción y separan los productos parecidos [1,5].',
    'El servicio pregunta siempre y remite ante señales de alarma, porque en los estudios muchos no lo hacían [2,3].',
  ],
  referencias: [SHARMA, HORVAT, MOHAMMADI, HAKONSEN, RES1896, JACOBSEN, DEC2200SF],
  keywords: ['plan de categoría', 'clasificación ABC', 'surtido', 'exhibición', 'consejería', 'proyecto final'],
};
