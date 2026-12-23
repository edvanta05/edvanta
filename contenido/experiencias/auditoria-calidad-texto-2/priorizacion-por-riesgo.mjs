/**
 * Clase 9. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: Bastani 2023, Geyer 2018 y las partes citadas de la Resolución 1160,
 * ICH Q9(R1) y OMS TRS 981.
 * Solo resumen: Rentz 2008. Solo resumen y figura: Arman 2025.
 *
 * OMS TRS 981, numerales 5.2.1 a 5.2.3, está escrito para autoridades que inspeccionan. La
 * clase lo presenta como inspiración, no como regla para una empresa.
 *
 * En Gambia el CDC habla de asociación probable con los jarabes: así se dice.
 *
 * El laboratorio de Apartadó, sus proveedores, todos los puntajes, las escalas y las
 * frecuencias son un ejemplo nuestro. En el puntaje, gravedad por probabilidad:
 * 3 × 3 = 9, 3 × 2 = 6, 2 × 3 = 6, 3 × 1 = 3, 2 × 1 = 2 y 1 × 1 = 1.
 */
import { R1160, Q9, OMSRIESGO, RENTZ, BASTANI, ARMAN, GEYER, ISO19011 } from './fuentes.mjs';

export default {
  titulo: 'Auditoría basada en riesgos: priorización de áreas, procesos y proveedores',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. Ya sabes escribir un objetivo y contar las horas. Falta la decisión más incómoda del programa: a quién vas a visitar primero y a quién vas a dejar para después. Esa segunda parte es la que hay que poder explicar.' },
  objetivo: 'El objetivo de esta clase es que ordenes áreas, procesos y proveedores según el daño que podrían causar, con una escala que otra persona entienda, y que conviertas ese orden en un calendario.',
  gancho: {
    titulo: 'La lista ordenada por plata',
    texto: 'Glenis dirige las compras de un laboratorio de Apartadó que fabrica jarabes. Tiene cuarenta y un proveedores y presupuesto para visitar a cuatro. Hace lo que haría cualquiera con una hoja de cálculo: los ordena de mayor a menor gasto. En el primer puesto queda el fabricante del principio activo, carísimo y conocido desde hace seis años. En el puesto treinta y tres aparece la glicerina. Cuesta poco, la trae un intermediario y nadie en la empresa ha preguntado nunca dónde la fabrican. «Esa la dejamos», dice alguien. «Es glicerina».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/estudio-en-linea.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer escribe en un cuaderno, pensativa, junto a dos libros y un modelo de molécula.',
      pie: 'Ordenar es fácil. Lo difícil es escoger con qué regla se ordena.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/casos-lesion-renal-gambia.webp', ancho: 800, alto: 317,
      alt: 'Barras con el número de niños que enfermaron cada día entre junio y septiembre de 2022. Flechas marcan la importación de los jarabes hacia el 22 de junio, el aviso del hospital el 24 de julio y las recomendaciones de suspenderlos en septiembre.',
      pie: 'Cada barra son niños que empezaron con síntomas ese día. La primera flecha marca la llegada de los jarabes. Las dos últimas, cuando se pidió dejar de usarlos: más de dos meses después [3]. Lo que no se evalúa antes de comprar se descubre así.',
      credito: { fuente: 'Bastani P, Jammeh A, Lamar F, et al. MMWR Morb Mortal Wkly Rep. 2023;72(9):217–22, figura 1', url: 'https://doi.org/10.15585/mmwr.mm7209a1', licencia: 'CC0 1.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/tiras-para-detectar-glicoles.webp', ancho: 512, alto: 323,
      alt: 'Cuatro filas de cuadritos de papel que cambian de color. A la izquierda, con más tóxico, son azules. Hacia la derecha, con menos, quedan casi blancos.',
      pie: 'Dos jarabes a los que un equipo les agregó etilenglicol a propósito, en cantidades cada vez menores de izquierda a derecha. Las tiras son pruebas caseras de alcohol. El azul se alcanzó a ver hasta el uno o el dos por ciento. Con menos, el papel parece limpio [7]. Una prueba sencilla ayuda, pero no lo ve todo.',
      credito: { fuente: 'Arman BY, Legge I, Walsby-Tickle J, et al. Sci Rep. 2025;15:39737, figura 7', url: 'https://doi.org/10.1038/s41598-025-26670-1', licencia: 'CC BY 4.0', cambios: 'Recorte: se quitaron los nombres comerciales del borde izquierdo.' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Qué información falta en la lista de Glenis para poder escoger bien?',
      respuesta: 'Qué pasaría en el paciente si cada material llegara mal, y qué tan fácil es que eso ocurra. El precio no contesta ninguna de las dos.',
    },
    {
      pregunta: 'En tu trabajo, ¿qué cosa barata causaría un problema grave si viniera mal?',
      respuesta: 'Suele haber varias: una etiqueta, un filtro, el agua, un empaque. Ten la tuya a mano, porque en la práctica vas a poder puntuarla.',
    },
  ],
  objetivos: [
    'Explicar por qué el gasto, el tamaño o la costumbre son malas reglas para priorizar auditorías.',
    'Identificar los factores que suben o bajan la prioridad de un área, un proceso o un proveedor.',
    'Construir una escala sencilla de gravedad y probabilidad, con definiciones que otra persona pueda aplicar.',
    'Convertir los puntajes en un calendario y reconocer cuándo hay que revisarlo.',
  ],
  conceptos: [
    { icono: 'AlertTriangle', termino: 'Riesgo', definicion: 'La combinación de dos cosas: qué tan probable es un daño y qué tan grave sería [1].' },
    { icono: 'Pill', termino: 'Excipiente', definicion: 'Lo que acompaña al principio activo en un medicamento, como la glicerina de un jarabe. No trata la enfermedad, y aun así llega al paciente.' },
    { icono: 'Scale', termino: 'Escala definida', definicion: 'Una escala donde cada nivel tiene una descripción. Así dos personas ponen el mismo puntaje al mismo hecho.' },
    { icono: 'BarChart3', termino: 'Clasificación de riesgos', definicion: 'Comparar y ordenar riesgos para decidir a cuál atender primero. ICH Q9 la propone para escoger qué sitios auditar [1].' },
  ],
  mapa: {
    centro: 'A quién visito primero',
    ramas: [
      { titulo: 'Malas reglas', icono: 'AlertTriangle', nodos: ['El que más cuesta', 'El que queda cerca', 'El de siempre'] },
      { titulo: 'Qué sube la prioridad', icono: 'Search', nodos: ['Daño grave al paciente', 'Historial malo o desconocido', 'Cambios recientes'] },
      { titulo: 'Cómo se puntúa', icono: 'Calculator', nodos: ['Gravedad', 'Probabilidad', 'Niveles con descripción'] },
      { titulo: 'Qué se hace con el puntaje', icono: 'CalendarClock', nodos: ['Frecuencia', 'Tipo de revisión', 'Volver a puntuar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Panamá, 2006: el ingrediente en que nadie pensaba',
      parrafos: [
        'En septiembre de 2006, un médico de Panamá notó algo raro. Llegaban pacientes con los riñones apagados de golpe, y muchos tenían además daño neurológico. Los investigadores compararon a los enfermos con otras personas hospitalizadas. Apareció un jarabe para la tos. En la glicerina con que lo hicieron había **dietilenglicol**, un tóxico: representaba más de la quinta parte [2].',
        'Hubo que retirar unos sesenta mil frascos y tratar a más de cien personas [2]. El principio activo, que es lo que todos vigilan, no era el problema. Era la glicerina.',
        'No quedó en el pasado. En 2022, en Gambia, 78 niños tuvieron una falla renal sospechosa y 66 murieron. La investigación apuntó, como causa probable, a jarabes importados de un solo fabricante, contaminados con el mismo tóxico [3]. Aquí el riesgo no llegó en un tambor. Llegó en frascos terminados.',
        'Vuelve ahora a la lista de Glenis. La glicerina estaba en el puesto treinta y tres porque la regla era el gasto. **Una lista responde la pregunta con que se ordena.** La suya contestaba «¿en qué se nos va la plata?». Nadie le había preguntado «¿qué nos puede hacer daño?».',
      ],
    },
    {
      titulo: 'Qué mira quien prioriza bien',
      parrafos: [
        'La guía ICH Q9 define el riesgo con dos piezas: la probabilidad de que ocurra un daño y su gravedad [1]. Las dos importan. Un meteorito sobre la bodega sería gravísimo, pero no vas a programar una visita por eso. Una caja con el logo torcido pasa cada semana y no lastima a nadie.',
        'La misma guía da una lista de pistas para decidir frecuencia y alcance. Vale la pena oírla despacio. Lo que exige la ley. El historial de cumplimiento. Qué tan complejos son el sitio, el proceso y el producto. Los defectos y retiros que ha tenido. Los resultados de auditorías anteriores. Y los cambios importantes: un edificio, un equipo, un proceso, una persona clave [1].',
        'Sirve igual para lo de adentro y lo de afuera. Un área de tu planta también tiene historial, complejidad y cambios. Si a la línea de envasado le cambiaron la máquina en marzo y se fue la jefa en abril, su riesgo de mayo no es el de enero.',
        'En los proveedores, la norma colombiana pone un piso. Hay que evaluarlos **antes** de aprobarlos, mirando su historial y la naturaleza de lo que entregan. La aprobación la comparten calidad y otras áreas, no solo compras [4]. La guía de inspección marca esa evaluación previa como crítica, y pregunta además si hay un programa para evaluarlos y auditarlos [4].',
        'Falta una pista que casi siempre se escapa: lo que **no** sabes. A Glenis le dijeron que la glicerina nunca había dado problemas. ¿Alguien lo había comprobado? No. La falta de noticias y las buenas noticias se parecen mucho en una hoja de cálculo.',
      ],
    },
    {
      titulo: 'Una escala que otra persona pueda usar',
      parrafos: [
        'Glenis reunió a tres personas: la jefa de calidad, un operario con quince años en fabricación y el analista que recibe las materias primas. Puso dos columnas en el tablero. **Gravedad**: qué le pasaría a quien toma el jarabe. **Probabilidad**: qué tan fácil es que llegue mal, según lo que se sabe. Cada una, de uno a tres.',
        'La primera ronda fue un desastre. Para el agua, uno puso un uno, otro puso un dos y otro un tres. Discutieron un buen rato hasta notar que nadie dudaba del agua. Cada quien entendía otra cosa por «dos».',
        'Entonces escribieron una frase por nivel. ICH Q9 pide justamente eso: si vas a decir alto, medio o bajo, explica cada palabra con el mayor detalle posible. También advierte que los puntajes deben apoyarse en evidencia, y que las opiniones personales se controlan con datos y con escalas bien pensadas [1].',
        'En la segunda ronda, casi todos coincidieron. Y donde no, la discusión fue útil. El operario contó que en temporada de lluvias el agua de la planta llegaba distinta. Eso no estaba en ningún informe.',
        'Luego multiplicaron. La glicerina sacó tres en gravedad y tres en probabilidad, porque nadie conocía al fabricante. Nueve. El principio activo sacó tres y uno: tres puntos. Las cajas de cartón, uno. La lista se dio la vuelta.',
        'Un aviso sobre la multiplicación. El resultado parece una medida exacta, y no lo es. Un seis no es el doble de peligroso que un tres. Es una manera ordenada de comparar, y sirve para conversar mejor.',
      ],
    },
    {
      titulo: 'Del puntaje al calendario',
      parrafos: [
        'Un número en una celda no protege a nadie. Hay que convertirlo en fechas. La Organización Mundial de la Salud les propone a las **autoridades** que inspeccionan fijar la frecuencia según el riesgo. Da como ejemplo cada seis, doce, dieciocho o veinticuatro meses, sin pasar nunca de treinta y seis [5]. No es una regla para tu empresa. Es una buena idea para copiar.',
        'Con un proveedor de bajo riesgo puede bastar una revisión de documentos cada cierto tiempo. Con uno alto, vas. Con las áreas propias hay menos libertad, porque la autoinspección debe hacerse al menos una vez al año [4]. El riesgo te ayuda a decidir cuáles merecen más de una vez y dónde quedarte más tiempo.',
        '¿Y los desconocidos? La OMS sugiere ponerle nota de riesgo solo a los sitios que ya fueron inspeccionados [5]. Tiene lógica: sin haber ido, la nota es imaginación. Cuando la agencia de Brasil inspecciona plantas de otros países, veinte de cada cien salen mal calificadas en la primera visita. En las siguientes son ocho [6]. A los nuevos se les mira temprano.',
        'El calendario tiene fecha de vencimiento. Cámbialo cuando cambien los hechos: una queja, un rechazo, un dueño nuevo, un retiro en otro país. La guía Q9 recuerda que los riesgos se vuelven a revisar cuando hay eventos, planeados o no [1]. La OMS recomienda rehacer la evaluación después de cada inspección [5].',
        'Hay una trampa que conviene nombrar. Alguien mira la agenda llena y dice: «Pongámosle dos a la glicerina, y así no hay que ir». En ese momento el puntaje deja de describir el riesgo y empieza a describir la agenda. ICH Q9 es clara en que esta herramienta no se usa para justificar lo que no es aceptable [1]. Si no hay tiempo, se escribe que no hay tiempo. El nueve se queda en nueve.',
      ],
    },
    {
      titulo: 'Lo que encontró la visita del puesto treinta y tres',
      parrafos: [
        'Glenis llamó al intermediario y preguntó quién fabricaba la glicerina. Tardaron dos semanas en contestar. Dieron el nombre de una planta, y el certificado que mandaron era de otra. No había malicia: el intermediario compraba donde hubiera, y los tambores se veían iguales.',
        'El laboratorio dejó en espera los tambores que quedaban y pidió analizarlos. Salieron bien. Pudo no haber sido así, y nadie lo habría sabido. La glicerina se empezó a comprar a un fabricante identificado, visitado antes de aprobarlo.',
        'Fíjate en que la auditoría no trabajó sola. Hay algo que la visita no reemplaza: comprobar lo que llega. Un equipo probó tiras caseras de alcohol para detectar un tóxico pariente en jarabes, y sirvieron cuando la cantidad era alta [7]. Son una ayuda para lugares sin laboratorio, no un permiso para dejar de analizar. El proveedor evaluado y el material analizado son dos puertas distintas. Conviene tener ambas cerradas.',
        'La edición de 2026 de ISO 19011 pone el enfoque basado en riesgos entre sus principios [8]. Cuando la leas completa, llévale esta pregunta, que cabe en una tarjeta: **¿qué es lo peor que podría pasar aquí, y qué tan seguros estamos de que no está pasando?** Glenis la tiene pegada encima de la hoja de cálculo. La lista de este año ya no empieza por la plata.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'La escala que escribió el equipo de Glenis',
      alt: 'Escala de ejemplo de uno a tres para gravedad y para probabilidad, con una frase que describe cada nivel.',
      columnas: ['Puntaje', 'Gravedad: qué le pasaría al paciente', 'Probabilidad: qué tan fácil es que falle'],
      filas: [
        ['1', 'Nada, o una molestia con el empaque', 'Lo conocemos, sin rechazos en tres años y sin cambios'],
        ['2', 'El tratamiento podría funcionar peor', 'Un rechazo o una queja en el último año, o un cambio importante'],
        ['3', 'Podría intoxicarse, infectarse o recibir otro producto', 'Fallas repetidas, o no sabemos quién lo fabrica'],
      ],
      nota: 'Escala de ejemplo, hecha para esta clase. La tuya debe hablar de tus productos y quedar aprobada en tu procedimiento.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'La misma lista, ordenada por riesgo',
      alt: 'Puntajes de ejemplo: glicerina 9, agua de la planta 6, línea de envasado 6, principio activo 3, frascos 2 y cajas de cartón 1.',
      eje: 'Gravedad por probabilidad',
      barras: [
        { etiqueta: 'Glicerina, por intermediario', valor: 9, rotulo: '9', tono: 'alto' },
        { etiqueta: 'Agua de la planta', valor: 6, rotulo: '6', tono: 'alerta' },
        { etiqueta: 'Línea de envasado', valor: 6, rotulo: '6', tono: 'alerta' },
        { etiqueta: 'Principio activo', valor: 3, rotulo: '3', tono: 'normal' },
        { etiqueta: 'Frascos', valor: 2, rotulo: '2', tono: 'normal' },
        { etiqueta: 'Cajas de cartón', valor: 1, rotulo: '1', tono: 'bien' },
      ],
      nota: 'Puntajes inventados. Agua: gravedad 3 y probabilidad 2. Envasado: gravedad 2 y probabilidad 3. Si hay empate, este equipo atiende primero el de mayor gravedad.',
      fuente: 'elaboración propia.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: '¿Qué hago con este proveedor?',
      alt: 'Flujo de tres preguntas: si se ha evaluado antes, si lo que entrega puede causar un daño grave y si algo cambió desde la última revisión.',
      preguntas: [
        { pregunta: '¿Ya lo evaluamos y sabemos quién fabrica?', respuestas: [
          { cuando: 'No', hacer: 'Evalúalo antes de aprobarlo. Si ya le compras, ponlo de primero en la lista.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: 'Si lo que entrega viene mal, ¿puede hacerle daño grave a alguien?', respuestas: [
          { cuando: 'No', hacer: 'Revisa documentos y desempeño cada cierto tiempo. Deja escrito por qué no lo visitas.', tono: 'bien' },
          { cuando: 'Sí', hacer: 'Sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Hubo rechazos, quejas o cambios desde la última vez?', respuestas: [
          { cuando: 'Sí', hacer: 'Adelanta la visita y apúntala a lo que cambió.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Mantén la visita en su fecha. La gravedad no baja porque todo vaya bien.', tono: 'bien' },
        ] },
      ],
      nota: 'Ejemplo nuestro para ordenar la decisión. Las fechas y los responsables van en tu procedimiento.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea',
      titulo: 'Deja escrito a quién no visitas',
      texto: 'Cualquiera sabe explicar por qué fue. La pregunta difícil es por qué no. Anota la razón, el puntaje y la fecha en que lo volverás a mirar.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Cuál de estas noticias debería subir más la prioridad de auditar un área propia?',
      opciones: [
        { texto: 'Que pidió cambiar de día la reunión mensual de calidad.', correcta: false, retro: 'Es un asunto de agenda. No dice nada sobre el producto.' },
        { texto: 'Que es el área más grande y la que más gente tiene.', correcta: false, retro: 'El tamaño puede sumar complejidad, pero solo no alcanza. Falta saber qué daño podría salir de allí.' },
        { texto: 'Que cambió de equipo y de jefatura en los últimos dos meses.', correcta: true, retro: 'Los cambios importantes de equipos y de personas clave están entre las pistas que da ICH Q9. Dos a la vez piden mirar pronto.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Dos colegas puntúan el mismo proveedor. Una le pone uno y el otro le pone tres. ¿Qué hacen?',
      opciones: [
        { texto: 'Comparar qué entendió cada uno por ese nivel y qué evidencia tiene.', correcta: true, retro: 'Casi siempre el desacuerdo está en la definición o en un dato que uno conoce y el otro no. Cualquiera de los dos mejora la escala.' },
        { texto: 'Promediar y dejar un dos, para que ninguno de los dos quede mal.', correcta: false, retro: 'El promedio borra la información más valiosa: que alguien sabe algo que el otro no.' },
        { texto: 'Dejar el puntaje de quien tenga el cargo más alto en la empresa.', correcta: false, retro: 'El cargo no reemplaza la evidencia. En la clase, el dato del agua lo tenía el operario.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Un proveedor tiene gravedad tres y probabilidad uno. Lleva seis años sin un solo rechazo. ¿Qué haces con él?',
      opciones: [
        { texto: 'Sacarlo del programa, porque seis años ya demostraron que es confiable.', correcta: false, retro: 'La gravedad sigue intacta. Si algo cambia allá, quieres enterarte por ti y no por un paciente.' },
        { texto: 'Mantenerlo con menos frecuencia y volver a puntuarlo si algo cambia.', correcta: true, retro: 'El buen historial baja la probabilidad y te deja espaciar las visitas. No lo saca de la lista.' },
        { texto: 'Visitarlo cada seis meses, porque la gravedad máxima obliga a hacerlo.', correcta: false, retro: 'Ninguna norma fija ese plazo. Gastarías aquí las horas que necesita la glicerina.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: '¿Quieres afinar tu manera de medir riesgos?', texto: 'Este artículo explica la gestión de riesgos en calidad paso a paso. Úsalo para revisar la escala de tu empresa.', boton: 'Leer sobre gestión de riesgos', ruta: '/articulos/gestion-de-riesgos-en-calidad' },
    { titulo: 'Pon a prueba lo que sabes de calidad', texto: 'Resuelve el examen y marca las preguntas sobre proveedores y materias primas. Son las que más se conectan con esta clase.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Dos candidatos y una sola visita',
    enunciado: 'Queda cupo para una visita antes de diciembre. El laboratorio de Apartadó duda entre dos. El primero vende azúcar: es el mayor en volumen, se conoce al fabricante y no hay rechazos en tres años. El segundo es un laboratorio contratado que hace los análisis de microbios de los jarabes. Cuesta poco, entregó tarde dos veces y en agosto cambió de directora técnica.',
    pasos: [
      { titulo: 'Escribir qué puede salir mal', accion: 'Con el azúcar, un lote sucio o húmedo que se detecta al recibirlo. Con el laboratorio contratado, un resultado equivocado que diga «cumple».', porque: 'Antes de puntuar hay que saber de qué daño se habla. ICH Q9 empieza por esa pregunta [1].' },
      { titulo: 'Poner la gravedad', accion: 'Azúcar: dos. Análisis: tres.', porque: 'Un jarabe contaminado que se libera como bueno puede enfermar a un niño.' },
      { titulo: 'Poner la probabilidad', accion: 'Azúcar: uno, por su historial. Análisis: dos, por los retrasos y el cambio de una persona clave.', porque: 'Los retrasos no prueban un error, pero avisan de un equipo apretado.' },
      { titulo: 'Comparar y mirar lo que se detecta', accion: 'Azúcar: dos por uno, dos puntos. Análisis: tres por dos, seis puntos. Además, un resultado falso nadie lo vuelve a revisar.', porque: 'Cuando el error es de quien comprueba, no queda otra barrera detrás.' },
      { titulo: 'Decidir y dejar constancia', accion: 'Se visita al laboratorio contratado. Al del azúcar se le piden documentos, y queda escrito cuándo se vuelve a puntuar.', porque: 'La resolución dice que las auditorías se extienden también a los contratistas [4]. Y la razón de no ir debe quedar tan clara como la de ir.' },
    ],
    conclusion: 'Ganó el más pequeño de los dos. El volumen y el precio nunca entraron en la cuenta, y nadie los echó de menos.',
  },
  practica: {
    titulo: 'Puntúa cuatro y escoge dos', objetivo: [2, 3],
    enunciado: 'Una planta de tabletas solo puede auditar dos asuntos este semestre. Los candidatos son cuatro. Uno: la impresión de etiquetas, con dos quejas por texto cambiado en cuatro meses. Dos: el comedor, que se remodeló en enero. Tres: el pesaje de un medicamento muy potente, sin fallas, con balanzas nuevas desde hace un mes. Cuatro: el proveedor de estibas de madera, a quien nadie ha visitado. Usa la escala de esta clase.',
    preguntas: [
      'Ponle gravedad y probabilidad a cada uno, con una razón corta.',
      '¿Cuáles dos escoges y en qué orden?',
      'Escribe la frase con que explicarías por qué no vas a visitar al proveedor de estibas.',
    ],
    pistas: [
      'Piensa primero en el paciente. ¿Qué le llegaría en cada caso?',
      'Un equipo nuevo es un cambio, aunque funcione muy bien.',
      'Desconocido y peligroso no son lo mismo. Mira qué toca y qué no toca la estiba.',
    ],
    solucion: [
      '**Etiquetas:** gravedad 3, porque alguien puede tomar otro producto o la dosis equivocada. Probabilidad 3, por fallas repetidas. Nueve puntos.',
      '**Pesaje:** gravedad 3, porque un error pequeño cambia mucho la dosis. Probabilidad 2, por el equipo nuevo. Seis puntos.',
      '**Comedor:** gravedad 1 y probabilidad 2, por la remodelación. Dos puntos.',
      '**Estibas:** gravedad 1, porque no tocan el producto. Probabilidad 3, porque nadie lo conoce. Tres puntos.',
      '**Se escogen** etiquetas y pesaje, en ese orden.',
      '**La frase:** «No se visita este semestre porque la estiba no toca el producto. Se piden sus documentos y se vuelve a puntuar en seis meses». Si pusiste gravedad 2 a las estibas por astillas o humedad, también es defendible, siempre que lo escribas.',
    ],
  },
  caso: {
    titulo: 'El nueve que querían volver seis', objetivo: [1, 4],
    contexto: 'Antes de la reunión de programación, el director comercial le escribe a Glenis: «Si la glicerina queda en nueve, hay que parar compras hasta visitar. Bájala a seis. Nunca hemos tenido un problema con ella, y el proveedor nos da buen precio».',
    pregunta: '¿Cuál es la mejor respuesta?',
    opciones: [
      { texto: 'Bajarla a seis y anotar que la decisión la tomó el director comercial.', correcta: false, retro: 'La firma de otro no cambia el riesgo. El puntaje diría algo que nadie cree.' },
      { texto: 'Subir también otros proveedores a nueve, para que no parezca algo personal.', correcta: false, retro: 'Inflar los demás daña la lista completa. Después nadie sabrá cuál es urgente.' },
      { texto: 'Aceptar el seis si el proveedor manda pronto un certificado de análisis.', correcta: false, retro: 'Un certificado ayuda, pero la duda es quién fabrica. Sin eso, no se sabe a qué tambor corresponde el papel.' },
      { texto: 'Mantener el nueve y preguntar qué dato nuevo permitiría cambiarlo.', correcta: true, retro: 'El puntaje se mueve con evidencia. Si mañana se identifica al fabricante y se evalúa, bajará solo. Y la compra se decide con el riesgo a la vista.' },
    ],
  },
  errores: [
    { error: 'Priorizar por gasto, por tamaño o por cercanía.', correccion: 'Esas reglas ordenan otra cosa. Pregunta primero qué daño podría llegar al paciente y qué tan probable es.' },
    { error: 'Tomar «nunca ha pasado nada» como evidencia.', correccion: 'Pregunta cómo se sabe. Si nadie lo ha comprobado, el dato es que no se conoce.' },
    { error: 'Usar números sin definir los niveles.', correccion: 'Escribe una frase por nivel antes de puntuar. Sin eso, cada persona usa una escala distinta.' },
    { error: 'Ajustar el puntaje para que quepa en la agenda.', correccion: 'El riesgo se escribe como es. Si no hay capacidad, eso se informa a quien puede resolverlo.' },
    { error: 'Hacer la matriz en enero y no volver a abrirla.', correccion: 'Una queja, un retiro o un cambio importante obligan a puntuar otra vez.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué la glicerina quedó de primera si costaba tan poco?', respuesta: 'Porque llega al paciente, un tóxico en ella puede ser mortal y nadie sabía quién la fabricaba. El precio no mide nada de eso.' },
    { objetivo: 2, pregunta: 'Nombra tres pistas que suben la prioridad de una auditoría.', respuesta: 'Un daño grave posible, un historial malo o desconocido y un cambio importante. También cuentan los retiros y los hallazgos anteriores.' },
    { objetivo: 3, pregunta: '¿Qué hay que escribir antes de poner el primer puntaje?', respuesta: 'Qué significa cada nivel, con una frase que otra persona pueda aplicar igual.' },
    { objetivo: 4, pregunta: '¿Cuándo se vuelve a puntuar?', respuesta: 'Después de cada auditoría y cada vez que cambien los hechos: una queja, un rechazo, un retiro, un equipo o un dueño nuevo.' },
    { objetivo: 4, pregunta: '¿El bajo riesgo permite saltarse la autoinspección anual de un área propia?', respuesta: 'No. El mínimo anual de la autoinspección se mantiene. El riesgo decide dónde ir más veces y dónde quedarse más tiempo.' },
  ],
  resumen: [
    'Riesgo es **gravedad y probabilidad**. El gasto y el tamaño contestan otras preguntas [1].',
    'Un excipiente sin fama causó tragedias en más de un país. **Lo que llega al paciente se evalúa**, cueste lo que cueste [2,3].',
    'Una escala sirve cuando **cada nivel tiene una frase** y cada puntaje tiene evidencia.',
    'No saber también **sube el riesgo**. A los desconocidos se les mira temprano.',
    'El puntaje cambia con los hechos, **nunca con la agenda**.',
  ],
  referencias: [
    Q9('Introducción, secciones 3, 4.3, 4.6 y 5, Anexo I.8 y Anexo II.1, auditoría e inspección'),
    RENTZ,
    BASTANI,
    R1160('Anexo 1, numerales 8.4 y 8.7 a 8.9; guía de inspección, capítulo 8, preguntas 8.11 a 8.13'),
    OMSRIESGO('Numerales 5.2.1 a 5.2.3, escritos para autoridades'),
    GEYER,
    ARMAN,
    ISO19011('Índice de la vista previa pública. La norma completa es de pago'),
  ],
  keywords: [
    'auditoría basada en riesgos', 'priorización de proveedores', 'matriz de riesgo auditoría', 'ICH Q9 auditoría',
    'evaluación de proveedores farmacéuticos', 'dietilenglicol en glicerina', 'frecuencia de auditorías', 'riesgo de excipientes',
  ],
};
