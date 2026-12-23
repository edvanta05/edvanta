/**
 * Clase 26. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Normas: Resolución 1160, Anexo 1: 8.1 (seguimiento del programa, ocasiones especiales),
 *   8.2 o (resultados previos), 8.3 (equipo), 8.4 (al menos una vez al año), 8.6 (directivas) y 8.7;
 *   Anexo 3, pregunta 8.4 (quejas, retiros y desvíos al armar el programa).
 *   ICH Q10, 4.1 y 4.3; ICH Q9(R1), Anexo II.1, auditoría e inspección.
 * Leído en texto completo: Viegas 2017 (Mozambique): 57, 201 y 197 puntos. La lista de 2013 no era
 *   la misma de 2012; los autores lo mencionan al explicar la pequeña baja. No se recalculan porcentajes.
 * Resúmenes leídos: Flodgren 2016, Boyd 2017, Ivers 2026 y Jameel 2021 (con su figura, de datos hipotéticos).
 *
 * Límites que la clase dice en voz alta:
 *   La certeza de lo que se sabe sobre inspecciones externas es muy baja, según la propia revisión.
 *   Los cinco indicadores son una propuesta propia; la norma no trae una lista.
 *   ISO 19011:2026: solo lo que muestran su ficha y la página pública del comité.
 *
 * Inventado: Doralba, la planta de Mosquera y sus números. Cuentas: 31 ÷ 10 = 3,1; 48 ÷ 16 = 3,0;
 *   11 de 31 = 35 %; 5 de 48 = 10 %; 8 de 31 = 26 %; 36 de 48 = 75 %; 4 de 9 = 44 %.
 */
import { R1160, Q10, Q9, ISO19011, VIEGAS, FLODGREN, BOYD, IVERS, JAMEEL, revista } from './fuentes.mjs';

export default {
  titulo: 'Evaluación y mejora del programa de auditoría',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida a la clase que cierra la cuarta unidad del Curso de Auditoría de Calidad Farmacéutica. Hasta aquí hemos revisado el trabajo de otros. Hoy la lupa se voltea hacia nosotros. ¿El programa de auditoría está sirviendo? ¿Cómo lo sabrías si te lo preguntan mañana en la gerencia?' },
  objetivo: 'El objetivo de esta clase es que evalúes un programa de auditoría con datos que se puedan comparar, y que propongas cambios para el año siguiente a partir de lo que aprendiste.',
  gancho: {
    titulo: 'De treinta y uno a cuarenta y ocho',
    texto: 'Es diciembre en una planta de tabletas de Mosquera. Doralba coordina las autoinspecciones y lleva una sola hoja a la reunión de fin de año. El gerente la mira y frunce el ceño. El año pasado hubo 31 hallazgos. Este año, 48. «O sea que estamos peor», dice, y empieza a buscar con los ojos al jefe de producción. Doralba conoce esos números de memoria. También sabe que cuentan otra cosa. Tiene unos treinta segundos para explicarlo antes de que alguien salga regañado.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/area-habilidades.webp', ancho: 880, alto: 815,
      alt: 'Un hombre de bata conversa con dos mujeres en un espacio de trabajo iluminado.',
      pie: 'Evaluar el programa también es preguntarle a la gente auditada para qué le sirvió.',
    },
    revista('carta-de-control-de-treinta-lotes', 1,
      'Gráfico con treinta puntos verdes, uno por lote, que suben y bajan alrededor de una línea central. Todos quedan entre las líneas de límite.',
      'Datos de ejemplo de un artículo: la presión de un equipo en treinta lotes [3]. Los puntos suben y bajan, y no pasó nada especial. Con los hallazgos de un año a otro ocurre igual. Un número más alto no siempre es una noticia.'),
    revista('puntaje-de-un-laboratorio-en-tres-evaluaciones', 2,
      'Parte derecha de un gráfico de barras con tres evaluaciones de un laboratorio en 2011, 2012 y 2013. El puntaje total pasa de 57 a 201 y luego a 197.',
      'Tres evaluaciones de un laboratorio de tuberculosis de Mozambique. Mira las barras altas de la derecha: 57, 201 y 197 puntos [4]. ¿Retrocedió al final? Antes de contestar, pregunta con qué lista lo midieron cada vez.',
      'Recorte: solo las dos últimas secciones y el total.'),
  ],
  activacion: [
    {
      pregunta: 'Si este mes te haces más exámenes médicos y te encuentran más cosas, ¿estás más enfermo que el mes pasado?',
      respuesta: 'No necesariamente. Miraste más. Con las auditorías pasa lo mismo, y casi nadie lo piensa al ver el total.',
    },
    {
      pregunta: '¿Qué dato te convencería de que un programa de auditoría sirve?',
      respuesta: 'Guarda tu respuesta y compárala al final. Una pista: contar cuántas visitas se hicieron no alcanza.',
    },
  ],
  objetivos: [
    'Interpretar cuántos hallazgos hubo según cuánto y cómo se miró.',
    'Escoger indicadores que muestren si el programa cumple su propósito.',
    'Reconocer qué exige la norma y qué recomienda una guía al revisar el programa.',
    'Proponer cambios para el año siguiente con base en riesgos y resultados.',
  ],
  conceptos: [
    { icono: 'CalendarClock', termino: 'Programa de auditoría', definicion: 'El conjunto de auditorías de un período, con un propósito común. El plan es de una visita. El programa, de todo el año.' },
    { icono: 'Repeat', termino: 'Hallazgo repetido', definicion: 'Uno que ya se había cerrado y volvió a aparecer. Dice más del seguimiento que del área.' },
    { icono: 'Search', termino: 'Punto ciego', definicion: 'Un área, un turno o un proceso que el programa no ha mirado en mucho tiempo.' },
    { icono: 'Landmark', termino: 'Revisión por la dirección', definicion: 'El momento en que la gerencia mira el sistema de calidad con datos y decide cambios [1].' },
  ],
  mapa: {
    centro: '¿El programa sirve?',
    ramas: [
      { titulo: 'Leer los números', icono: 'BarChart3', nodos: ['¿Cuánto se miró?', '¿Con qué lista?', '¿Quién miró?'] },
      { titulo: 'Preguntas de fondo', icono: 'Target', nodos: ['¿Fuimos a lo riesgoso?', '¿Los problemas vuelven?', '¿A la gente le ayudó?'] },
      { titulo: 'Mirarnos nosotros', icono: 'Users', nodos: ['Clasificar igual', 'Oír al auditado'] },
      { titulo: 'Cambiar', icono: 'RefreshCw', nodos: ['Menos donde va bien', 'Más donde duele', 'Decisión de la gerencia'] },
    ],
  },
  secciones: [
    {
      titulo: 'Treinta segundos con la gerencia',
      parrafos: [
        '«El año pasado hicimos diez autoinspecciones», dice Doralba. «Este año, dieciséis». Escribe dos divisiones en el borde de la hoja. Treinta y uno entre diez da 3,1. Cuarenta y ocho entre dieciséis da 3. **Por cada visita encontramos casi lo mismo**. El gerente suelta la mirada del jefe de producción.',
        'Luego saca otro número, uno que casi se queda en la carpeta. De los 31 hallazgos del año pasado, 11 eran repetidos. Ya se habían cerrado alguna vez. Este año fueron 5 de 48. Los problemas viejos dejaron de volver tanto. «Eso», dice ella, «sí me parece una buena noticia».',
        'La norma colombiana le da un lugar a esta conversación. Las directivas de una planta deben evaluar el reporte y las acciones correctivas, y al propio programa se le hace seguimiento [2]. Lo que no dice es con qué números. **Ahí empieza tu trabajo**.',
        'Contar hallazgos es tentador porque es fácil. Pero el total sube si miras más, si miras mejor o si contrataste a alguien muy observador. Y baja si te cansas. Un programa que encuentra cero puede estar en una planta perfecta. También puede estar dormido.',
      ],
    },
    {
      titulo: 'Un laboratorio que perdió cuatro puntos',
      parrafos: [
        'En Mozambique, el laboratorio nacional de tuberculosis quería acreditarse. En 2011 lo evaluaron y sacó 57 puntos. En el renglón de auditorías internas tenían cero. Trabajaron un año con acompañamiento, y en 2012 llegaron a 201. **Más del triple**. En 2013 vino una evaluación externa y sacaron 197 [4].',
        'Si solo ves los dos últimos números, dirías que se relajaron. Los autores cuentan otra cosa. La lista de 2013 no era la misma del año anterior, y el total de puntos posibles tampoco. Además, los evaluadores pudieron ser más estrictos. Cuatro puntos caben en esa diferencia.',
        'Por eso, antes de comparar dos años, haz tres preguntas. **¿Miramos lo mismo? ¿Con la misma lista? ¿Con la misma vara?** Si alguna respuesta es no, todavía puedes comparar, pero avisa. Una nota al pie de la hoja evita un regaño injusto. También evita una celebración que no toca.',
        'La historia termina bien. Al año siguiente los visitó quien da la acreditación. Encontró 25 fallas menores, casi todas de manejo de documentos, y las resolvieron en seis meses [4].',
      ],
    },
    {
      titulo: 'Cinco preguntas mejores que «¿cuántos?»',
      parrafos: [
        'Doralba cambió su hoja. Ahora trae cinco preguntas, y cada una tiene un número al lado. No las copió de una norma, porque ninguna trae esa lista. Las armó con lo que la gerencia necesita decidir.',
        'La primera: **¿hicimos lo que dijimos?** Planearon 16 visitas e hicieron 16. La norma pide por lo menos una autoinspección al año, con una frecuencia escrita [2]. Es el piso. Cumplirlo no te hace bueno, pero incumplirlo sí te mete en problemas.',
        'La segunda duele más: **¿fuimos a donde hay riesgo?** ICH recomienda decidir la frecuencia y el alcance con factores como los resultados anteriores, los defectos encontrados, la complejidad y los cambios importantes [5]. Doralba puso las quejas del año al lado del calendario. De 9 quejas, 4 nacieron en el manejo de devoluciones. ¿Cuántas de las 16 visitas pasaron por allí? Ninguna, y tampoco el año anterior.',
        'La tercera: ¿los problemas vuelven? La cuarta: ¿comprobamos que las acciones sirvieron? Este año hubo segunda medición en 36 de 48. El pasado, en 8 de 31. Y la quinta no cabe en una división: **¿a la gente le ayudó?** Se la hizo a doce jefes de área, por escrito y sin nombre. Tres contestaron que se enteraron de sus hallazgos por el informe.',
        'Esa última respuesta le dio más trabajo que las otras cuatro juntas. Fue a buscar a los tres. Uno le contó que se había enterado por su propio jefe, en un pasillo, y que desde entonces contestaba con monosílabos. **Un programa puede cumplir todo y perder a la gente**. Eso tampoco sale en el total de hallazgos.',
      ],
    },
    {
      titulo: 'Nosotros también tenemos hallazgos',
      parrafos: [
        'Doralba tiene cinco auditores. Un viernes les pasó los mismos seis casos por escrito y les pidió clasificarlos. Coincidieron todos en dos. Uno de ellos veía críticos en todas partes. Otro no había puesto un mayor en su vida. **Parte de lo que parecía diferencia entre áreas era diferencia entre auditores**.',
        'Ya vimos que eso pasa en otros lugares, y que ayudan las categorías claras, el entrenamiento y conversar [6]. Lo repetirá cada seis meses. Dura una hora y se toma con café.',
        'Hay otra trampa. Quien coordina el programa no debería ser el único que lo evalúa. Doralba diseñó el calendario y ya no le ve los huecos. Lo admite. La norma permite que el equipo venga de adentro o de afuera, y dice que puede ser útil una auditoría hecha por especialistas externos o independientes [2]. El año entrante le pedirá a una colega de otra planta del grupo que revise el programa entero.',
        'También hay que seguir aprendiendo. La guía internacional de auditoría **estrenó edición en mayo de 2026**. Según su ficha pública, orienta sobre cómo manejar un programa y realizar auditorías [7]. Doralba pidió comprarla antes de cambiar su procedimiento. Hasta leerla, no dice qué trae. Es una buena costumbre con cualquier norma nueva.',
      ],
    },
    {
      titulo: 'Quitar también es mejorar',
      parrafos: [
        'La primera idea de todo el mundo es agregar visitas. Vale la pena frenar. En la revisión de 292 estudios sobre medir y devolver resultados, repetir más veces **no se asoció con un efecto mayor**. Se asoció con uno menor [8]. Eso no demuestra que repetir haga daño. Alcanza para dudar de que la cantidad arregle todo.',
        'Tampoco conviene prometer milagros. Un estudio en hospitales de Sudáfrica encontró que, con inspección externa, el cumplimiento de estándares subió de 48 a 78 por ciento. En los hospitales de comparación se quedó en 43. Suena enorme. Pero los indicadores de calidad de la atención se movieron mucho menos, y los revisores califican la certeza de todo esto como **muy baja** [9]. Cumplir la lista y cuidar mejor a la gente se parecen, y no son lo mismo.',
        'Con eso en mente, Doralba llevó tres propuestas. Bajar de cuatro visitas a dos en el almacén de empaques, y de tres a una en el archivo. Los dos llevan dos años sin un hallazgo mayor. Poner tres en devoluciones, y una de ellas de noche. Y contar cada hallazgo en el área antes de escribirlo. Eran dieciséis. Salen cuatro, entran tres y quedan quince. **Una menos, y mejor puestas**.',
        'El gerente firmó y luego hizo una pregunta que nadie esperaba. «¿Y yo qué debería mirar?». Ella le señaló dos renglones: los repetidos y las quejas. «Si esos bajan juntos, vamos bien. Si uno baja y el otro sube, me llama».',
        'Así se cierra el círculo de esta unidad. Alguien mira, alguien escribe con cuidado, alguien corrige y alguien comprueba. Después el programa entero se pregunta si valió la pena. No se trata de encontrar culpables. Al final de toda esa cadena hay una persona que abre una caja en su casa y **confía en que está bien**.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'La hoja nueva de Doralba',
      alt: 'Tabla con cinco preguntas sobre el programa, el dato del año pasado, el de este año y lo que significa.',
      columnas: ['Pregunta', 'Año pasado', 'Este año', 'Qué nos dice'],
      filas: [
        ['¿Hicimos lo planeado?', '10 de 12', '16 de 16', 'Cumplimos el calendario'],
        ['¿Fuimos a lo riesgoso?', '0 visitas a devoluciones', '0 visitas a devoluciones', 'Punto ciego. De allí salieron 4 de 9 quejas'],
        ['¿Los problemas vuelven?', '11 de 31, el 35 %', '5 de 48, el 10 %', 'Vuelven menos'],
        ['¿Comprobamos si sirvió?', '8 de 31, el 26 %', '36 de 48, el 75 %', 'Mejor. Faltan 12'],
        ['¿A la gente le ayudó?', 'No se preguntó', '3 de 12 se enteraron por el informe', 'Hay que hablar antes de escribir'],
      ],
      nota: 'Datos inventados. La norma pide seguimiento y evaluación de las directivas, pero no fija estos indicadores.',
    },
    {
      tipo: 'grafico', despuesDe: 5,
      titulo: 'Cumplimiento de estándares en hospitales de Sudáfrica',
      alt: 'Gráfico de barras: con inspección externa, de 48 a 78 por ciento. Sin ella, 43 por ciento antes y 43 por ciento después.',
      eje: 'Porcentaje de cumplimiento de los estándares',
      barras: [
        { etiqueta: 'Con inspección, antes', valor: 48, rotulo: '48 %', tono: 'normal' },
        { etiqueta: 'Con inspección, después', valor: 78, rotulo: '78 %', tono: 'bien' },
        { etiqueta: 'Sin inspección, antes', valor: 43, rotulo: '43 %', tono: 'normal' },
        { etiqueta: 'Sin inspección, después', valor: 43, rotulo: '43 %', tono: 'normal' },
      ],
      nota: 'Un solo estudio, con 20 hospitales. Los indicadores de calidad de la atención mejoraron apenas 2,4 puntos, como valor central.',
      fuente: 'Flodgren y colaboradores [9].',
    },
    {
      tipo: 'esquema', despuesDe: 5,
      titulo: 'Lo que cambia para el próximo año',
      alt: 'Esquema que parte de lo aprendido en el año y muestra cuatro decisiones: quitar visitas, agregar visitas, cambiar la forma de contar y pedir una mirada externa.',
      origen: 'Un año de auditorías, quejas y preguntas',
      nodos: [
        { icono: 'Archive', titulo: 'Empaques y archivo', efecto: 'De 7 visitas a 3', texto: 'Dos años sin hallazgos mayores y sin cambios importantes.', tono: 'bien' },
        { icono: 'Truck', titulo: 'Devoluciones', efecto: 'De 0 visitas a 3', texto: 'De allí nacieron 4 de las 9 quejas. Una visita será de noche.', tono: 'alto' },
        { icono: 'Users', titulo: 'La forma de contar', efecto: 'Primero en el área', texto: 'Nadie se entera de un hallazgo por el informe.', tono: 'alerta' },
        { icono: 'Eye', titulo: 'La mirada de afuera', efecto: 'Una colega revisa el programa', texto: 'Quien lo diseñó ya no ve sus propios huecos.', tono: 'normal' },
      ],
      resultado: 'De 16 visitas a 15. Mejor repartidas.',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'idea',
      titulo: 'Antes de comparar totales, divide',
      texto: 'Un total de hallazgos no dice nada sin el número de visitas, de áreas o de horas. Haz la división tú, antes de que otra persona saque la conclusión equivocada.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'El área A tuvo 12 hallazgos en 6 visitas. El área B tuvo 5 en 1 visita. ¿Cuál miras primero?',
      opciones: [
        { texto: 'La A, porque acumuló más del doble de hallazgos.', correcta: false, retro: 'También la visitaron seis veces. Son 2 por visita, contra 5 de la B.' },
        { texto: 'La B, porque en una sola visita aparecieron 5.', correcta: true, retro: 'Y una visita es muy poco para conocerla. Mira también qué tan graves son.' },
        { texto: 'Ninguna, porque los números no se pueden comparar.', correcta: false, retro: 'Se pueden comparar si divides y aclaras que en la B hubo una sola visita.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Este año cambiaron la lista de verificación y el puntaje de una bodega bajó de 90 a 84. ¿Qué le dices a la jefa?',
      opciones: [
        { texto: 'Que la bodega empeoró y necesita un plan.', correcta: false, retro: 'Puede ser, pero no lo sabes. La lista nueva pudo ser más exigente.' },
        { texto: 'Que la lista cambió y hay que ver qué puntos bajaron.', correcta: true, retro: 'Así comparas pregunta por pregunta, solo las que están en las dos listas.' },
        { texto: 'Que no se preocupe, porque seis puntos no significan nada.', correcta: false, retro: 'Tampoco lo sabes. En esos seis puntos podría esconderse uno importante.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Tienes presupuesto para las mismas visitas que este año y descubres un punto ciego. ¿Qué haces?',
      opciones: [
        { texto: 'Pido más presupuesto y mantengo todo lo demás igual.', correcta: false, retro: 'Puedes pedirlo. Pero si no llega, el punto ciego se queda otro año.' },
        { texto: 'Muevo visitas desde un área estable y escribo la razón.', correcta: true, retro: 'Eso es usar el riesgo para decidir. La razón escrita te servirá cuando alguien pregunte.' },
        { texto: 'Hago las mismas visitas, pero más cortas, para que alcance.', correcta: false, retro: 'Mirar de afán en todas partes crea varios puntos ciegos pequeños.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Indicadores que sí dicen algo', texto: 'Si vas a armar tu propia hoja, este artículo te ayuda a escoger pocos indicadores y a no perderte entre ellos.', boton: 'Escoger indicadores', ruta: '/articulos/indicadores-kpi-calidad' },
    { titulo: 'Cierra el curso con tu propia medición', texto: 'Presenta de nuevo el examen de calidad farmacéutica y compara con tu primer intento. Ya sabes qué preguntar: ¿fue con la misma vara?', boton: 'Presentar el examen final', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Leer dos años sin equivocarse',
    enunciado: 'Doralba compara los hallazgos mayores. El año pasado hubo 9 en 10 visitas. Este año hubo 8 en 16. Además, 6 de las 16 fueron a áreas que nunca se habían auditado. Los datos son inventados. ¿Mejoró la planta?',
    pasos: [
      { titulo: 'Dividir', accion: '9 ÷ 10 = 0,9 por visita. 8 ÷ 16 = 0,5 por visita.', porque: 'El total casi no cambió, de 9 a 8. Por visita, bajó bastante.' },
      { titulo: 'Separar lo nuevo de lo conocido', accion: 'De los 8, hubo 5 en las 6 áreas nuevas y 3 en las 10 visitas a las de siempre.', porque: 'Mezclarlos esconde dos historias distintas.' },
      { titulo: 'Comparar lo comparable', accion: 'Áreas de siempre: de 9 en 10 visitas a 3 en 10.', porque: 'Mismas áreas, mismo número de visitas y misma lista. Aquí sí se puede hablar de mejora.' },
      { titulo: 'Leer las áreas nuevas', accion: '5 en 6 visitas. Es el punto de partida.', porque: 'No empeoraron. Nadie las había mirado.' },
      { titulo: 'Decir lo que falta saber', accion: 'Cambió una de las auditoras. Puede haber influido.', porque: 'Reconocer una duda le da más peso a lo demás.' },
    ],
    conclusion: 'La frase para la gerencia queda así: «Las áreas de siempre bajaron de 9 mayores a 3. Las nuevas empiezan con 5, y ahí debemos poner la atención». Sin la división, solo se habría visto un 9 y un 8.',
  },
  practica: {
    titulo: 'Arma la hoja de tu programa', objetivo: [1, 2, 4],
    enunciado: 'Una planta de cremas planeó 12 autoinspecciones e hizo 9. Encontró 27 hallazgos y 9 eran repetidos. De las 27 acciones, 24 se cumplieron a tiempo y 6 tuvieron una segunda medición. Hubo 5 quejas, y 3 fueron por tubos que se abren solos. El área que sella los tubos se auditó una vez, en enero, antes de cambiar la máquina.',
    preguntas: [
      'Calcula tres indicadores y di qué significan.',
      '¿Cuál es el punto ciego?',
      'Propón dos cambios para el año que viene, sin aumentar el número de visitas planeadas.',
    ],
    pistas: [
      'Compara las acciones cumplidas con las comprobadas.',
      'Pon las quejas al lado del calendario y mira las fechas.',
      'Recuerda que un cambio de máquina es una razón para volver.',
    ],
    solucion: [
      'Visitas hechas: 9 de 12, el **75 %**. Repetidos: 9 de 27, uno de cada tres. Acciones comprobadas: 6 de 27, el **22 %**.',
      'Se cumple mucho, 24 de 27, y se comprueba poco. Eso puede explicar que uno de cada tres problemas vuelva.',
      'El punto ciego es el **sellado de tubos**. Se visitó en enero y la máquina cambió después. De ahí vienen 3 de las 5 quejas.',
      'Cambios posibles: poner dos visitas en sellado, tomadas de un área estable, y no cerrar ninguna acción sin su segunda medición. Antes, averigua por qué no se hicieron tres visitas.',
    ],
  },
  caso: {
    titulo: 'La meta de cero', objetivo: [2, 3],
    contexto: 'Un nuevo director llega a la planta de Mosquera con una idea para el bono anual: «Meta del próximo año: cero hallazgos en las autoinspecciones. Quien lo logre, gana». La propuesta gusta en la sala. Doralba levanta la mano. Sabe que tiene una sola oportunidad para decirlo bien.',
    pregunta: '¿Qué le propone?',
    opciones: [
      { texto: 'Aceptar la meta, porque así todos cuidarán más su trabajo.', correcta: false, retro: 'Lo más probable es que todos cuiden más lo que cuentan. Los hallazgos no desaparecen, se esconden.' },
      { texto: 'Cambiarla por bajar los repetidos y comprobar las acciones.', correcta: true, retro: 'Eso premia resolver. Y nadie gana callando un problema, que es justo lo que un programa necesita evitar.' },
      { texto: 'Rechazarla, porque la norma prohíbe poner metas en este tema.', correcta: false, retro: 'La norma no dice eso. Pide un programa pensado para detectar fallas [2], y una meta de cero empuja hacia el otro lado.' },
    ],
  },
  errores: [
    { error: 'Usar el número de hallazgos para comparar áreas o personas.', correccion: 'Divide por lo que se miró y revisa la gravedad. Y no lo uses para premiar ni castigar, porque la gente aprenderá a esconder.' },
    { error: 'Repetir el calendario del año pasado con otras fechas.', correccion: 'Pon al lado las quejas, los cambios y los resultados anteriores. La guía de inspección pregunta si los tuviste en cuenta [2].' },
    { error: 'Dejar que solo evalúe el programa quien lo coordina.', correccion: 'Pide otros ojos: una colega de otra planta, alguien externo o, al menos, los jefes auditados.' },
    { error: 'Citar lo que dice una norma nueva sin haberla leído.', correccion: 'De la ISO 19011 de 2026 circulan muchos resúmenes. Consigue el texto antes de cambiar tu procedimiento.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Los hallazgos subieron de 31 a 48. ¿Qué preguntas antes de alarmarte?', respuesta: 'Cuántas visitas hubo, si se miraron áreas nuevas, si cambió la lista y quién auditó.' },
    { objetivo: 1, pregunta: '¿Por qué el laboratorio de Mozambique pudo bajar de 201 a 197 sin empeorar?', respuesta: 'Porque la lista era distinta y los evaluadores pudieron ser más estrictos. No se midió con la misma vara.' },
    { objetivo: 2, pregunta: '¿Qué te dice un hallazgo repetido?', respuesta: 'Que se cerró sin resolver la causa o sin comprobarlo. Habla del seguimiento.' },
    { objetivo: 3, pregunta: '¿La norma colombiana dice qué indicadores usar?', respuesta: 'No. Exige una frecuencia mínima, seguimiento y que las directivas evalúen. Los indicadores los escoge la empresa.' },
    { objetivo: 4, pregunta: '¿Qué te haría visitar más un área el año que viene?', respuesta: 'Quejas que nacen allí, un cambio importante, malos resultados anteriores o que nadie la haya mirado.' },
  ],
  resumen: [
    'Más hallazgos **no siempre es peor**. Divide por lo que se miró.',
    'Solo se comparan dos años si se midió lo mismo, **con la misma lista y la misma vara**.',
    'Mira si se fue a lo riesgoso, si los problemas vuelven y **si las acciones se comprobaron**.',
    'La norma exige seguimiento y que las directivas evalúen [2]. **La lista de indicadores la pones tú**.',
    'Un buen programa se atreve a quitar visitas donde va bien, y a ponerlas donde duele.',
  ],
  referencias: [
    Q10('Numerales 4.1 y 4.3'),
    R1160('Anexo 1, numerales 8.1 a 8.4, 8.6 y 8.7; Anexo 3, pregunta 8.4'),
    JAMEEL,
    VIEGAS,
    Q9('Anexo II.1, auditoría e inspección'),
    BOYD,
    ISO19011('Ficha y vista previa públicas: edición, fecha y alcance'),
    IVERS,
    FLODGREN,
  ],
  keywords: [
    'programa de auditoría', 'evaluación del programa de auditoría', 'indicadores de auditoría interna', 'hallazgos repetidos',
    'revisión por la dirección', 'auditoría basada en riesgo', 'ISO 19011 2026 programa', 'autoinspección anual',
  ],
};
