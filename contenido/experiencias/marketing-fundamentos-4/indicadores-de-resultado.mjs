/**
 * Unidad 4, clase 2. Indicadores que miden resultados y no solo actividad.
 *
 * Fuentes leídas en esta tarea: Sabuncu y otros, 2009, evaluación de la
 * campaña francesa sobre antibióticos, con su figura 3; Bernier y otros,
 * 2014, resumen del seguimiento de esa campaña hasta 2010; Glasgow y otros,
 * 2019, el marco RE-AIM, con su figura 1; Kite y otros, 2024, por qué fallan
 * las campañas; Ley 1581 de 2012, artículos 5 y 6.
 *
 * Becerra, su laboratorio de Rionegro y el antigripal son ficticios.
 */
import { SABUNCU, GLASGOW, KITE, BERNIER, LEY1581 } from './fuentes.mjs';

export default {
  titulo: 'Indicadores que miden resultados y no solo actividad',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase de la unidad 4 del Curso de Fundamentos del Marketing Farmacéutico. Un informe puede estar lleno de cifras y no decir si el plan cambió algo. En esta clase vas a distinguir los indicadores de actividad de los de resultado y a elegir los que muestran un cambio real.',
  },
  objetivo: 'Al terminar vas a poder elegir indicadores que muestren si el plan cambió algo y no solo cuánto se hizo.',
  gancho: {
    titulo: 'El informe que todos aplaudieron',
    texto: 'Becerra es gerente de marca de un antigripal de venta libre en un laboratorio de Rionegro. Presenta el informe del trimestre: 1200 visitas a droguerías, 40.000 volantes, dos millones de impresiones en redes y ventas 15 % más altas. Todos aplauden. Una colega pregunta en voz baja: «¿Y este invierno no hubo más gripa que el anterior?».',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/recetas-de-antibioticos-por-edad-tras-una-campana.webp', ancho: 661, alto: 378,
      credito: { fuente: 'Sabuncu E, David J, Bernède-Bauduin C, et al. PLoS Med. 2009;6(6):e1000084, figura 3', url: 'https://doi.org/10.1371/journal.pmed.1000084', licencia: 'CC BY 4.0' },
      alt: 'Líneas en inglés con el número de recetas de antibióticos de octubre a marzo por cada 100 habitantes, por grupo de edad, en siete inviernos de Francia entre 2000 y 2007.',
      pie: 'El eje horizontal es la edad, age group; el vertical, las recetas de antibióticos por cada 100 habitantes en invierno. Cada línea es un invierno. En los niños pequeños, las líneas de los últimos inviernos quedan muy por debajo de las primeras [1].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/modelo-re-aim-de-planeacion-y-evaluacion.webp', ancho: 669, alto: 561,
      credito: { fuente: 'Glasgow RE, Harden SM, Gaglio B, et al. Front Public Health. 2019;7:64, figura 1', url: 'https://doi.org/10.3389/fpubh.2019.00064', licencia: 'CC BY 4.0' },
      alt: 'Diagrama en inglés del modelo RE-AIM: un círculo central con cinco dimensiones, rodeado por factores de contexto y temas transversales.',
      pie: 'En el centro, las cinco dimensiones: alcance, reach; efectividad, effectiveness; adopción, adoption; implementación, implementation; y mantenimiento, maintenance. Arriba, el contexto interno y externo; a la derecha, temas como los costos y las adaptaciones [2].',
    },
  ],
  activacion: [
    { pregunta: 'Si las ventas de un antigripal suben 15 % en invierno, ¿puedes concluir que la campaña funcionó?', respuesta: 'No sin comparar: la gripa también cambia de un invierno a otro y puede explicar parte del aumento.' },
  ],
  objetivos: [
    'Distinguir indicadores de actividad, de alcance y de resultado.',
    'Explicar por qué un indicador de resultado necesita una comparación que descarte otras causas.',
    'Usar las dimensiones del marco RE-AIM para elegir indicadores de un plan.',
    'Seleccionar pocos indicadores que reflejen los objetivos y respeten los datos personales.',
  ],
  conceptos: [
    { icono: 'ClipboardList', termino: 'Indicador de actividad', definicion: 'Cifra que dice cuánto se hizo: visitas, piezas, publicaciones o eventos.' },
    { icono: 'Target', termino: 'Indicador de resultado', definicion: 'Cifra que dice si cambió el comportamiento o la salud que el plan quería cambiar [2].' },
    { icono: 'Scale', termino: 'Comparación', definicion: 'Punto de referencia contra el cual se mide el cambio, como el periodo anterior ajustado por la gripa [1].' },
    { icono: 'RefreshCw', termino: 'Mantenimiento', definicion: 'Grado en que el cambio se sostiene seis meses o más y el programa se vuelve rutina [2].' },
  ],
  mapa: {
    centro: 'Indicadores de un plan',
    ramas: [
      { titulo: 'Qué se hizo', icono: 'ClipboardList', nodos: ['Visitas', 'Piezas', 'Impresiones'] },
      { titulo: 'Qué cambió', icono: 'Target', nodos: ['Comportamiento', 'Ventas ajustadas', 'Salud'] },
      { titulo: 'Contra qué', icono: 'Scale', nodos: ['Periodo anterior', 'Estacionalidad', 'Otras causas'] },
      { titulo: 'Cuánto dura', icono: 'RefreshCw', nodos: ['Mantenimiento', 'Subgrupos', 'Seguimiento'] },
    ],
  },
  secciones: [
    {
      titulo: 'Actividad, alcance y resultado',
      parrafos: [
        'Un plan genera tres tipos de cifras. Las de actividad dicen cuánto se hizo: visitas, volantes, publicaciones. Las de alcance dicen a cuántas personas llegó. Las de resultado dicen si cambió lo que el plan quería cambiar.',
        'El informe de Becerra tiene sobre todo cifras de actividad y alcance. Solo las ventas se acercan a un resultado, y aun así no dicen si alguien usó mejor el producto.',
        'Los expertos en campañas de salud llaman a esto una falla de medición: medir con indicadores que no reflejan los objetivos [3]. Según ellos, elegir mal los indicadores lleva a malas decisiones de diseño y de ejecución [3].',
        'El riesgo crece en las campañas digitales [3]. Allí hay tantos indicadores posibles que pueden abrumar, confundir o llevar a conclusiones erradas [3]. Uno de los expertos lo resumió así: poder medir los clics no significa que sea lo correcto [3].',
      ],
    },
    {
      titulo: 'Un resultado bien medido: los antibióticos en Francia',
      parrafos: [
        'En 2001, Francia lanzó un programa nacional para usar mejor los antibióticos, dirigido al público y a los profesionales de salud [1]. Desde 2002, cada invierno salía al aire la campaña «Los antibióticos no son automáticos» [1].',
        'Su meta principal era reducir las recetas durante la temporada de infecciones respiratorias virales, sobre todo en los niños [1]. Los niños recibían más del 40 % de esas recetas [1].',
        'La evaluación no contó anuncios ni visitas. Usó más de 453 millones de registros de reembolso del seguro de salud entre 2000 y 2007 [1]. El indicador fue el número de recetas de antibióticos por cada 100 habitantes [1]. Cada registro traía el medicamento, la fecha de la receta, el sexo, el año de nacimiento y la región del paciente [1]. Los casos semanales de síndrome gripal venían de una red nacional de médicos centinela [1].',
        'Frente a 2000 a 2002, las recetas bajaron 26,5 % en cinco años [1]. La caída ocurrió en las 22 regiones del país y en todas las clases de antibióticos, menos las quinolonas [1]. En los niños de 6 a 15 años bajaron 35,8 % [1].',
        'Los autores sugieren que en ese grupo influyeron las pruebas rápidas para diagnosticar la amigdalitis por estreptococo, que la campaña promovió [1]. Así, el indicador también ayudó a entender qué parte del plan funcionó.',
        'En los adultos jóvenes de 26 a 35 años, los mayores consumidores entre los adultos, la caída fue de 24,1 % [1]. Los autores señalan que en esa edad están muchos padres de niños pequeños, uno de los públicos de la campaña [1]. Medir por edad permitió ver si el mensaje llegó a quien debía llegar.',
      ],
    },
    {
      titulo: 'Comparar contra algo',
      parrafos: [
        'Un resultado solo tiene sentido frente a una comparación. La gripa varía cada invierno, y con ella las recetas de antibióticos. Por eso la evaluación francesa ajustó el indicador por la frecuencia de síndromes gripales de cada temporada [1].',
        'Con ese ajuste, la relación entre los casos de gripa y las recetas de antibióticos cambió 45 % [1]. Es decir, por cada caso de gripa se recetaban menos antibióticos que antes [1]. Aun así, la relación entre gripa y antibióticos se mantuvo, en un nivel bajo, después de la campaña [1].',
        'Aun así, los autores reconocen un límite. El estudio no tuvo grupo control, así que no puede probar que la campaña causara la caída [1]. No se puede descartar, por ejemplo, la influencia de campañas en países vecinos [1].',
        'Becerra está en el mismo problema. Si este invierno hubo más gripa, el 15 % de aumento en ventas puede deberse a la temporada y no a la campaña. Necesita comparar con inviernos anteriores, ajustar por la gripa o, mejor aún, con regiones donde no hubo campaña.',
      ],
    },
    {
      titulo: 'Que el cambio dure',
      parrafos: [
        'Un seguimiento analizó las recetas de antibióticos en Francia hasta 2010 [4]. Durante los periodos de campaña, las recetas bajaron hasta el invierno de 2006 a 2007, con una caída del 30 % frente a la línea de base [4].',
        'Después se estabilizaron, salvo en las personas mayores de 60 años, cuyas recetas volvieron al nivel previo a la campaña [4]. En los meses cálidos, de abril a septiembre, el total no cambió frente a la línea de base [4]. Pero las recetas de los mayores de 60 subieron hasta 21 % en 2009 [4].',
        'Los autores concluyen que hace falta entender mejor el uso de antibióticos en las personas mayores y diseñar acciones dirigidas a ellas [4]. Un indicador global habría ocultado ese retroceso. Medir por subgrupos y durante años muestra si el cambio se sostiene y en quién no. Esa información orienta el plan siguiente: dice hacia qué grupo dirigir el esfuerzo.',
      ],
    },
    {
      titulo: 'RE-AIM: cinco preguntas para elegir indicadores',
      parrafos: [
        'RE-AIM es un marco para planear y evaluar programas. Su artículo original se ha citado más de 2800 veces y se ha aplicado en más de 450 publicaciones [2]. Sus cinco dimensiones dan cinco preguntas útiles para cualquier plan.',
        'El alcance es el número, la proporción y la representatividad de las personas que participan [2]. En el alcance también cuentan las razones de quienes no participan [2]. Si solo llegan quienes ya cuidaban su salud, el plan no alcanza a quien más lo necesita. La efectividad es el impacto en los resultados importantes, incluidos los efectos negativos, la calidad de vida y los resultados económicos [2].',
        'La adopción es el número y la proporción de lugares y de personas que aceptan aplicar el programa [2]. En un plan farmacéutico, pueden ser las droguerías o los regentes que se suman. La implementación es la fidelidad con que se aplica, su consistencia, el tiempo y los costos [2].',
        'El mantenimiento es el grado en que el comportamiento se sostiene seis meses o más, y en que el programa se vuelve rutina [2]. Los autores recomiendan un uso pragmático: elegir las dimensiones clave, no medirlo todo [2]. También piden más atención a los costos [2].',
        'El marco se ha usado sobre todo en salud pública, pero también en clínicas, comunidades y empresas [2]. Hoy se combina con métodos cualitativos para entender cómo y por qué se lograron, o no, los resultados [2]. Un número dice qué pasó; una entrevista ayuda a explicar por qué.',
      ],
    },
    {
      titulo: 'Pocos indicadores, bien elegidos',
      parrafos: [
        'Un buen tablero tiene un indicador de resultado por cada objetivo y pocos indicadores de proceso que expliquen ese resultado. Las cifras de actividad sirven para gestionar el trabajo, no para declarar éxito.',
        'Cada indicador necesita una fuente de datos y una comparación definidas antes de empezar. Si el plan usa datos de clientes, hay que recordar que los datos relativos a la salud son sensibles [5]. Su tratamiento está prohibido salvo excepciones, como la autorización explícita del titular [5].',
        'Becerra rehace su tablero. Mide la proporción de compradores que reciben consejo en las droguerías participantes, las ventas ajustadas por la temporada y las ventas en regiones sin campaña. Las visitas y los volantes quedan como indicadores de gestión.',
        'Por último, los resultados se comparten aunque sean malos. Los expertos en campañas insisten en compartir los resultados negativos o nulos para que otros aprendan de los errores [3]. Un informe honesto vale más que un informe lleno de aplausos.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Caída de las recetas de antibióticos en Francia, 2002 a 2007',
      alt: 'Barras con la caída de las recetas de antibióticos frente a 2000 a 2002: 26,5 % en el total y 35,8 % en niños de 6 a 15 años.',
      eje: 'Caída de las recetas, en %',
      barras: [
        { etiqueta: 'Total de la población', valor: 26.5, rotulo: '26,5 % menos', tono: 'bien' },
        { etiqueta: 'Niños de 6 a 15 años', valor: 35.8, rotulo: '35,8 % menos', tono: 'bien' },
      ],
      nota: 'Recetas por cada 100 habitantes, ajustadas por la frecuencia de síndromes gripales.',
      fuente: 'Sabuncu y otros, 2009 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Tipos de indicadores en el plan de un antigripal',
      alt: 'Tabla con cuatro tipos de indicadores, qué responde cada uno y un ejemplo del plan de Becerra.',
      columnas: ['Tipo', 'Qué responde', 'Ejemplo'],
      filas: [
        ['Actividad', '¿Cuánto hicimos?', 'Visitas a droguerías y volantes entregados'],
        ['Alcance', '¿A cuántos llegamos?', 'Impresiones en redes y droguerías participantes'],
        ['Resultado', '¿Qué cambió en el comportamiento?', 'Compradores que reciben consejo; ventas ajustadas por la gripa'],
        ['Mantenimiento', '¿Se sostiene el cambio?', 'El mismo resultado seis meses después y por subgrupos'],
      ],
      fuente: 'Glasgow y otros, 2019 [2]; Kite y otros, 2024 [3].',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: '¿Este indicador mide un resultado?',
      alt: 'Flujo de tres preguntas para decidir si un indicador mide un resultado y si permite atribuirlo al plan.',
      preguntas: [
        {
          pregunta: '¿Dice si cambió un comportamiento o una condición de salud?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Es de actividad o alcance; úsalo para gestionar, no para declarar éxito.', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Tiene una comparación que descarte otras causas, como la temporada?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Define una línea de base o un grupo de comparación [1].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Se medirá durante el tiempo suficiente y por subgrupos?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Es un buen indicador de resultado.', tono: 'bien' },
            { cuando: 'No', hacer: 'Agrega seguimiento: el efecto puede retroceder en un grupo [4].', tono: 'alerta' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'info',
      titulo: 'Sin comparación no hay resultado',
      texto: 'Un aumento de ventas en temporada de gripa no prueba que la campaña funcionó. Compara con el periodo anterior, ajusta por la temporada y, si puedes, con zonas donde no hubo campaña.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Cuál de estas cifras es un indicador de resultado?',
      opciones: [
        { texto: 'Las 1200 visitas a droguerías del trimestre.', correcta: false, retro: 'Es una cifra de actividad.' },
        { texto: 'Los compradores que recibieron consejo correcto.', correcta: true, retro: 'Correcto: mide un cambio de comportamiento.' },
        { texto: 'Los dos millones de impresiones en redes.', correcta: false, retro: 'Es una cifra de alcance.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Por qué la evaluación francesa ajustó las recetas por los síndromes gripales?',
      opciones: [
        { texto: 'Para que la caída pareciera mayor.', correcta: false, retro: 'El ajuste busca precisión, no exagerar.' },
        { texto: 'Porque la gripa varía cada invierno y mueve las recetas.', correcta: true, retro: 'Exacto: así se separa la temporada del efecto [1].' },
        { texto: 'Porque la campaña solo trataba sobre la gripa estacional.', correcta: false, retro: 'Trataba sobre el uso de antibióticos.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'En RE-AIM, ¿qué mide la adopción?',
      opciones: [
        { texto: 'Cuántas personas compraron el producto durante la campaña.', correcta: false, retro: 'Eso se acerca más al alcance o al resultado.' },
        { texto: 'Cuántos lugares y personas aceptan aplicar el programa.', correcta: true, retro: 'Correcto [2].' },
        { texto: 'Cuánto tiempo dura el efecto del programa en los pacientes.', correcta: false, retro: 'Eso es el mantenimiento.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Repasa los antibióticos', texto: 'La campaña francesa buscaba menos antibióticos en infecciones virales. Repasa qué sabes de los antibióticos con el examen.', boton: 'Ir al examen', ruta: '/examenes/examen-de-antibioticos' },
    { titulo: 'Practica con un caso de faringoamigdalitis', texto: 'Las pruebas rápidas para el estreptococo ayudaron a bajar las recetas en los niños. Revisa el caso clínico de faringoamigdalitis.', boton: 'Ir al caso', ruta: '/casos-clinicos/faringoamigdalitis' },
  ],
  ejemploResuelto: {
    titulo: 'Becerra rehace su tablero',
    enunciado: 'El objetivo del plan es que más compradores del antigripal reciban consejo sobre su uso en las droguerías participantes.',
    pasos: [
      { titulo: 'Separar', accion: 'Clasifica sus cifras en actividad, alcance y resultado.', porque: 'Medir con indicadores que no reflejan el objetivo es una falla de medición [3].' },
      { titulo: 'Resultado', accion: 'Elige como indicador principal la proporción de compradores que reciben consejo.', porque: 'La efectividad se mide en los resultados importantes [2].' },
      { titulo: 'Comparar', accion: 'Ajusta las ventas por la temporada de gripa y las compara con regiones sin campaña.', porque: 'Sin comparación, la temporada puede explicar el cambio [1].' },
      { titulo: 'Sostener', accion: 'Programa una medición seis meses después y por grupos de edad.', porque: 'El efecto puede retroceder en un subgrupo [4].' },
      { titulo: 'Proteger', accion: 'Usa datos agregados o pide autorización explícita si guarda datos de clientes.', porque: 'Los datos de salud son sensibles [5].' },
    ],
    conclusion: 'El tablero ahora dice si el plan cambió algo, frente a qué y por cuánto tiempo.',
  },
  practica: {
    titulo: 'La campaña de protector solar',
    objetivo: [1, 3, 4],
    enunciado: 'Una cadena hace una campaña para que sus clientes usen protector solar todos los días. Reporta 300 publicaciones, 50.000 clics y 20 charlas.',
    preguntas: [
      '¿Qué tipo de indicadores reporta?',
      '¿Qué indicador de resultado propondrías?',
      '¿Qué dimensión de RE-AIM mediría si el hábito se mantiene?',
    ],
    pistas: [
      'Pregúntate si esas cifras dicen que alguien cambió.',
      'Piensa en el comportamiento que busca la campaña.',
      'Busca la dimensión que mira seis meses o más.',
    ],
    solucion: [
      'Indicadores de actividad y de alcance [3].',
      'La proporción de clientes que usan protector a diario, medida antes y después.',
      'El mantenimiento [2].',
    ],
  },
  caso: {
    titulo: 'La reunión de resultados',
    objetivo: [2, 4],
    contexto: 'El gerente general quiere ampliar la campaña de Becerra a todo el país porque las ventas subieron 15 %. Becerra sabe que este invierno hubo más gripa que el anterior.',
    pregunta: '¿Qué propone Becerra?',
    opciones: [
      { texto: 'Ampliar la campaña ya, porque las ventas lo justifican.', correcta: false, retro: 'Sin comparación, la temporada puede explicar el aumento.' },
      { texto: 'Ajustar por la temporada y comparar con zonas sin campaña.', correcta: true, retro: 'Correcto: así sabrá qué parte del cambio se debe al plan [1].' },
      { texto: 'Medir solo las impresiones en redes del próximo trimestre.', correcta: false, retro: 'Las impresiones no dicen si algo cambió.' },
    ],
  },
  errores: [
    { error: 'Declarar éxito con cifras de actividad.', correccion: 'Las visitas y las impresiones dicen cuánto se hizo, no qué cambió [3].' },
    { error: 'Comparar ventas sin ajustar por la temporada.', correccion: 'La gripa varía cada invierno y mueve las cifras [1].' },
    { error: 'Atribuir todo el cambio a la campaña sin grupo de comparación.', correccion: 'Sin grupo control no se puede probar la causa [1].' },
    { error: 'Medir solo el promedio de toda la población.', correccion: 'Un subgrupo puede retroceder mientras el total mejora [4].' },
    { error: 'Intentar medir todas las dimensiones posibles.', correccion: 'Conviene elegir las dimensiones clave de forma pragmática [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué diferencia un indicador de actividad de uno de resultado?', respuesta: 'El de actividad dice cuánto se hizo; el de resultado, si cambió el comportamiento o la salud.' },
    { objetivo: 2, pregunta: '¿Cuánto bajaron las recetas de antibióticos en Francia en cinco años tras la campaña?', respuesta: 'Un 26,5 %, ajustado por los síndromes gripales.' },
    { objetivo: 2, pregunta: '¿Por qué la evaluación francesa no pudo probar que la campaña causó la caída?', respuesta: 'Porque no tuvo grupo control.' },
    { objetivo: 3, pregunta: '¿Qué grupo volvió al nivel de recetas previo a la campaña según el seguimiento hasta 2010?', respuesta: 'Las personas mayores de 60 años.' },
    { objetivo: 3, pregunta: '¿Cuáles son las cinco dimensiones de RE-AIM?', respuesta: 'Alcance, efectividad, adopción, implementación y mantenimiento.' },
    { objetivo: 4, pregunta: '¿Qué exige la ley para usar datos de salud de los clientes en un tablero?', respuesta: 'Su tratamiento está prohibido salvo excepciones, como la autorización explícita del titular.' },
  ],
  resumen: [
    'Las cifras de actividad y alcance dicen cuánto se hizo; las de resultado, si algo cambió [3].',
    'Un resultado necesita una comparación que descarte otras causas, como la temporada [1].',
    'Medir por subgrupos y durante años muestra si el cambio se sostiene [4].',
    'RE-AIM ofrece cinco preguntas para elegir indicadores, usadas de forma pragmática [2].',
    'Si el tablero usa datos de salud de clientes, se necesita autorización explícita [5].',
  ],
  referencias: [SABUNCU, GLASGOW, KITE, BERNIER, LEY1581],
  keywords: ['indicadores de marketing', 'evaluación de campañas', 'marco RE-AIM', 'indicadores de resultado', 'uso de antibióticos', 'medición en salud'],
};
