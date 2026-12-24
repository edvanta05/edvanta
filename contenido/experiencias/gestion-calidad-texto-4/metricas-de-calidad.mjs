/**
 * Clase 26. Fuentes leídas: ICH Q10 completa; Resolución 1160 de 2016, Anexo 1,
 * numerales 1.2, 5.1 a 5.10, 15 y 16; Fellows 2022, Maguire 2023, Alfarsi 2021 y
 * Schnoor 2015 en texto completo; Agkavanaki 2026. Solo el resumen: Medina 2015 y
 * Barlas 2017.
 *
 * El programa de métricas de la FDA se cuenta a partir de artículos, porque sus páginas
 * no se pudieron abrir. Las fórmulas siguen las definiciones de Fellows 2022, un
 * estudio financiado por la FDA, y no se presentan como las fórmulas oficiales.
 *
 * El laboratorio de Armenia y sus cifras son inventados. Cálculos rehechos aparte:
 *   Quejas: 42/3 = 14,0 y 57/4,75 = 12,0 por millón; 57 - 42 = 15 (35,7 %).
 *   Producto A: 3/0,5 = 6,0 y 11/0,55 = 20,0. El resto: 39/2,5 = 15,6 y 46/4,2 = 10,95.
 *   Lotes: 3/120 = 2,5 %.
 *   Práctica: 16/64 = 25 %; 18/88 = 20,5 %; CAPA 18/20 = 90 % y 12/20 = 60 %.
 */
import { Q10, R1160, FELLOWS, MAGUIRE, AGKAVANAKI, MEDINA, BARLAS, SCHNOOR, ALFARSI, revista } from './fuentes.mjs';

export default {
  titulo: 'Métricas de calidad farmacéutica: lotes rechazados, quejas, desviaciones y CAPA',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. En la clase pasada hiciste la ficha de un indicador. Ahora vamos a leer los más usados en un laboratorio: lotes rechazados, quejas, desviaciones y acciones correctivas y preventivas, que todos llaman CAPA. Se calculan en un minuto. Interpretarlos toma más, porque casi todos pueden subir por una buena razón y bajar por una mala.' },
  objetivo: 'Al terminar vas a poder calcular estas cuatro métricas, decir qué preguntas les faltan y explicarle a una gerencia por qué un número que sube no siempre es una mala noticia.',
  gancho: {
    titulo: 'Quince quejas más que el año pasado',
    texto: 'Un laboratorio de Armenia cierra el año. Danilo, el gerente, tiene el informe en la mano y la cara larga. «Pasamos de 42 quejas a 57. ¿Qué está pasando?». Hilda, que coordina las quejas, trae una respuesta preparada: este año vendieron mucho más. Hace la división en el tablero y el número baja. Danilo respira. Todos recogen sus cosas. Pero Hilda no se levanta. Hay una línea de la tabla, la de una tableta masticable para niños, que no la dejó dormir. «Falta mirar una cosa», dice.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/empleo-farmaceutico.webp', ancho: 1440, alto: 811,
      alt: 'Una persona con gafas lee una hoja frente a un computador portátil, en una oficina luminosa.',
      pie: 'El total cabe en una hoja. Lo que preocupa suele estar en una sola de sus líneas.',
    },
    revista('tabletas-con-distintos-danos', 3,
      'Ocho tabletas claras sobre fondo negro, cada una con un rótulo en inglés: una normal y siete con daños como fragmento, esquina rota, desgaste, manchas y rayas.',
      'Una tableta normal y siete con daño, fotografiadas para enseñarle a un programa a reconocer defectos. Arriba, de izquierda a derecha: normal, partida, con una esquina rota y gastada. Abajo: con mancha de color, con impurezas, con una raya corta y con una larga. Así puede empezar una queja. La foto muestra el daño y no dice cuándo ocurrió: al comprimir, al empacar o en el camión.'),
    revista('cajas-iguales-con-distinto-volumen', 4,
      'Dos cajas de ampollas casi idénticas, blancas con franjas de color. Una dice 1 ml y la otra 2 ml.',
      'Dos cajas de un mismo analgésico fuerte. Una trae ampollas de 1 mililitro y la otra de 2, con el doble de medicamento. En un hospital alemán, el cambio de una por otra llevó a dar dosis menores que las formuladas. El producto cumplía. Lo que confundía era la caja. Una queja también puede hablar de eso.'),
    revista('capsula-autentica-y-falsificada', 4,
      'Dos cápsulas vino y amarillo casi idénticas, una rotulada auténtica y otra falsa, dentro de un gráfico con una curva negra que baja y vuelve a subir y una roja plana.',
      'Dos cápsulas del mismo antibiótico: «Genuine» quiere decir auténtica y «Fake», falsa. A simple vista son iguales. El gráfico registra el sonido del agua mientras el contenido se disuelve. La curva negra, la auténtica, cae y se recupera. La roja, la falsa, casi no se mueve. Por eso, ante una queja, hay que preguntarse si el producto es tuyo. Es un caso concreto y no dice qué tan frecuente es la falsificación.'),
  ],
  activacion: [
    { pregunta: 'Si las desviaciones reportadas suben de un año a otro, ¿es una mala noticia?', respuesta: 'No lo sabes todavía. Puede haber más problemas o puede haber más confianza para contarlos. Hay que mirar cuáles se repiten.' },
    { pregunta: 'Un laboratorio cierra todas sus CAPA a tiempo. ¿Qué más preguntarías?', respuesta: 'Si funcionaron. Cerrar un expediente y resolver un problema son cosas distintas.' },
  ],
  objetivos: [
    'Calcular la tasa de lotes rechazados y la de quejas con el denominador correcto.',
    'Buscar el producto que se esconde dentro de un buen promedio.',
    'Leer las desviaciones por lo que se repite y no solo por cuántas son.',
    'Distinguir una CAPA cerrada de una CAPA eficaz.',
    'Explicar por qué no se comparan plantas distintas con un solo número.',
  ],
  conceptos: [
    { icono: 'XCircle', termino: 'Tasa de lotes rechazados', definicion: 'Lotes rechazados sobre lotes producidos en el mismo período [1].' },
    { icono: 'Package', termino: 'Tasa de quejas', definicion: 'Quejas recibidas en relación con las unidades distribuidas. Suele darse por cada millón.' },
    { icono: 'AlertTriangle', termino: 'Desviación recurrente', definicion: 'La que vuelve a ocurrir por la misma causa. Dice que el arreglo anterior no alcanzó.' },
    { icono: 'Wrench', termino: 'CAPA', definicion: 'Acción correctiva y preventiva: lo que se hace para quitar la causa de un problema o evitar que aparezca.' },
    { icono: 'CheckCircle2', termino: 'Eficacia', definicion: 'Comprobar, después de un tiempo, que el problema no volvió.' },
  ],
  mapa: {
    centro: 'Leer una métrica de calidad',
    ramas: [
      { titulo: 'Lotes rechazados', icono: 'XCircle', nodos: ['Sobre lotes producidos', 'Por producto y causa'] },
      { titulo: 'Quejas', icono: 'Users', nodos: ['Por millón de unidades', 'Defecto, envase o falsificación'] },
      { titulo: 'Desviaciones', icono: 'AlertTriangle', nodos: ['Cuántas se repiten', 'Cuánto tardan en cerrarse'] },
      { titulo: 'CAPA', icono: 'Wrench', nodos: ['A tiempo', 'Eficaz'] },
      { titulo: 'Cuidado con', icono: 'Eye', nodos: ['El total', 'Comparar plantas', 'Premiar el silencio'] },
    ],
  },
  secciones: [
    {
      titulo: 'De dónde salen estas métricas',
      parrafos: [
        'No son una moda. La Resolución 1160 pide que las desviaciones importantes se registren y se investiguen, para llegar a la causa y aplicar acciones correctivas y preventivas [2]. ICH Q10 nombra las quejas, las desviaciones, las CAPA y los cambios entre los indicadores con los que se mide si el sistema funciona [3]. Ninguno de los dos fija un valor «bueno». **No busques ahí el número mágico: no está.**',
        'En Estados Unidos la conversación llegó más lejos. La autoridad sanitaria, la FDA, quiso reunir métricas de todas las plantas para anticipar problemas y desabastecimientos. La industria tuvo dudas desde el comienzo. Le preocupaba **que los números se interpretaran mal o se usaran en su contra** [4]. Cuando se propuso un programa voluntario, el rechazo fue casi unánime [5].',
        'De ahí salió algo útil. La FDA financió un estudio con más de doscientas plantas, y sus autores definieron estas métricas con cuidado [1]. En esas definiciones nos apoyamos hoy. Y aparte del programa de métricas, la misma autoridad ha ensayado otra pregunta: no cuánto falla una planta, sino **qué tan madura es su manera de gestionar la calidad** [6].',
      ],
    },
    {
      titulo: 'Lotes rechazados: tres en ciento veinte',
      parrafos: [
        'Empecemos por la más sencilla. En Armenia produjeron 120 lotes y rechazaron 3. Divides y obtienes 2,5 %. ¿Es mucho? Todavía no se puede saber, y conviene resistir la tentación de contestar.',
        'Haz primero tres preguntas. **¿Qué se cuenta?** Un lote rechazado del todo no es lo mismo que uno rechazado en parte. **¿Cuándo?** Un lote de diciembre que se rechaza en enero, ¿a qué año pertenece? Escoge una regla y no la cambies. **¿Dónde están?** Tres rechazos en tres productos distintos pueden ser mala suerte. Tres del mismo producto son un mensaje.',
        'Hay una pregunta más, y es la que menos se hace. ¿Qué pasaría si el año entrante fuera cero? Podría ser que el proceso mejoró. Podría ser que alguien empezó a liberar lotes dudosos. **Rechazar un lote malo es el sistema funcionando.** Duele en el bolsillo y protege a un paciente. Por eso nunca se premia a nadie por rechazar menos.',
        'Con pocos lotes, además, los porcentajes saltan. Si haces veinte lotes al año, uno solo rechazado ya es el 5 %. Mejor cuéntalos y estudia cada uno, sin fórmula. Un indicador es una señal para mirar de cerca, no una sentencia [7].',
      ],
    },
    {
      titulo: 'Quejas: el promedio que tranquiliza',
      parrafos: [
        'Volvamos al tablero de Hilda. El año pasado hubo 42 quejas por 3 millones de unidades. Son 14 por cada millón. Este año, 57 por 4 millones 750 mil. Son 12 por cada millón. Danilo tenía razón en que hay más quejas. Hilda tenía razón en que **hay menos por cada unidad vendida**.',
        'Ahí se levantó todo el mundo. Y ahí estaba el error. Un promedio mezcla productos muy distintos, y los que van bien tapan al que va mal. Hilda separó la tableta masticable. El año pasado, 3 quejas en medio millón de unidades: 6 por millón. Este año, 11 en 550 mil. Son **20 por millón. Más del triple.**',
        'Leyó las once. Nueve decían casi lo mismo: la tableta llegó partida. Un niño que recibe un pedazo recibe menos dosis, y nadie en su casa sabe cuánto menos.',
        'La Resolución 1160 pide exactamente ese ejercicio. Los registros de quejas **deben revisarse periódicamente** para encontrar problemas específicos o que se repiten. Y si se sospecha un defecto en un lote, hay que considerar la revisión de otros [2]. Dividir por el total de unidades no cumple con eso.',
      ],
    },
    {
      titulo: 'Qué está contando cada queja',
      parrafos: [
        'Antes de contarla, hay que entenderla. En la bandeja de Hilda caen por lo menos tres clases de queja, y cada una apunta a un sitio distinto.',
        'La primera habla del **producto**: una tableta rota, un color raro. La segunda habla de **cómo se presenta**. En un hospital alemán cambiaron unas ampollas de analgésico por otras de caja casi idéntica y la mitad del contenido. Varios pacientes recibieron menos de lo formulado, sin daño grave [8]. El medicamento estaba perfecto. La confusión era real.',
        'La tercera pregunta incomoda: **¿es tuyo?** Las copias falsas pueden parecerse muchísimo. En un estudio, unas cápsulas falsificadas de amoxicilina casi no se distinguían a la vista de las auténticas, y pesaban bastante menos [9]. La norma colombiana pide atención especial para establecer si una queja se debe a una falsificación [2].',
        'De modo que una queja no es solo un caso por cerrar. Es alguien que se tomó el trabajo de avisarte.',
      ],
    },
    {
      titulo: 'Desviaciones y CAPA: que no vuelva',
      parrafos: [
        'Con las desviaciones, el conteo engaña más que ayuda. Un año con más reportes puede ser un año peor. También puede ser el año en que la gente dejó de tener miedo. **La cantidad sola no lo aclara.**',
        'Mira mejor cuántas se repiten. Divides las desviaciones recurrentes entre el total [1]. Si la misma falla vuelve por la misma causa, el arreglo de la vez pasada no era un arreglo. Mira también cuánto demoran en cerrarse, sin convertirlo en una carrera. Quien corre para cumplir un plazo escribe «error humano» y sigue con la próxima.',
        'Con las CAPA hay dos preguntas y casi siempre se hace una. ¿Se cerró a tiempo? Esa la contesta un sistema. **¿Funcionó?** Esa hay que ir a mirarla, meses después. ICH Q10 pide evaluar la eficacia de lo que se hizo, y que el esfuerzo vaya según el riesgo [3].',
        'En Armenia siguieron el rastro de las tabletas partidas. A mitad de año habían cambiado el blíster por uno más delgado, y ese cambio se cerró sin quejas pendientes. Todo a tiempo. Nadie volvió a preguntar si las tabletas llegaban enteras. **El papel estaba cerrado. El problema, abierto.**',
      ],
    },
    {
      titulo: 'Lo que estos números no pueden hacer',
      parrafos: [
        'Danilo tuvo una idea. En una reunión del gremio, otro gerente le contó que su planta tenía el 1 % de lotes rechazados. «¿Por qué nosotros 2,5?». Es la pregunta natural, y es una trampa.',
        'Una planta que fabrica un inyectable difícil no se compara con una que hace jarabes. Los autores del estudio con más de doscientas plantas lo advierten: las cifras crudas solo tienen sentido **entre plantas parecidas**. Encontraron que las de prácticas de calidad más maduras entregaban mejor sus pedidos. Es una relación, no una prueba de que lo uno cause lo otro [1].',
        'Compárate con quien más te conviene: contigo, hace un año, producto por producto. Y cuida lo que premias. Si pagas por tener pocas desviaciones, tendrás **pocas desviaciones escritas**. La gente que mide aprende rápido qué número quiere ver el jefe [7].',
        'Esa tarde, el laboratorio volvió al blíster anterior mientras investigaba y revisó los otros lotes. También cambió su informe. Ahora tiene una columna que dice «producto que más se movió». El año cerró con 12 quejas por millón, un número muy bonito. Y con una tableta que, por fin, llega entera.',
        'En la próxima clase esa hoja se sienta a la mesa con la gerencia. Veremos qué pasa cuando alguien con presupuesto la lee, y qué tiene que quedar escrito.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'El total baja y un producto se dispara',
      alt: 'La tasa total bajó de 14 a 12 quejas por millón, mientras la de la tableta masticable subió de 6 a 20.',
      eje: 'Quejas por cada millón de unidades distribuidas',
      barras: [
        { etiqueta: 'Todo el portafolio, año pasado', valor: 14, rotulo: '14 (42 en 3 millones)', tono: 'normal' },
        { etiqueta: 'Todo el portafolio, este año', valor: 12, rotulo: '12 (57 en 4,75 millones)', tono: 'bien' },
        { etiqueta: 'Tableta masticable, año pasado', valor: 6, rotulo: '6 (3 en 0,5 millones)', tono: 'normal' },
        { etiqueta: 'Tableta masticable, este año', valor: 20, rotulo: '20 (11 en 0,55 millones)', tono: 'alto' },
      ],
      nota: 'Quien mira solo las dos primeras barras celebra. El problema está en la cuarta.',
      fuente: 'caso construido para la clase. Las cifras son inventadas.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Las métricas, su cuenta y su trampa',
      alt: 'Cada métrica tiene una fórmula, una pregunta que la completa y una manera de mejorar sin que nada mejore.',
      columnas: ['Métrica', 'Cómo se calcula', 'Pregunta que falta', 'Puede «mejorar» si…'],
      filas: [
        ['Lotes rechazados', 'Rechazados ÷ producidos', '¿De qué producto y por qué?', 'se liberan lotes dudosos'],
        ['Quejas', 'Quejas ÷ unidades × 1.000.000', '¿Cuál producto se movió?', 'nadie contesta el teléfono'],
        ['Desviaciones recurrentes', 'Recurrentes ÷ total', '¿Qué causa vuelve?', 'se cambia el nombre de la causa'],
        ['Resultados fuera de especificación invalidados', 'Invalidados ÷ total de fuera de especificación', '¿Hubo una causa de laboratorio demostrada?', 'dejan de registrarse'],
        ['CAPA a tiempo', 'Cerradas en plazo ÷ cerradas', '¿Funcionaron?', 'se amplían los plazos'],
        ['CAPA eficaces', 'Sin repetición ÷ verificadas', '¿Se esperó lo suficiente?', 'se verifica muy pronto'],
      ],
      nota: 'La última columna no acusa a nadie. Sirve para decidir qué indicador poner al lado.',
      fuente: 'elaboración nuestra. Las fórmulas de rechazos, recurrencia e invalidados siguen las definiciones de la referencia 1.',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: 'Una métrica subió. ¿Qué haces?',
      alt: 'Cuando una métrica sube se revisa si cambió el volumen, si cambió la forma de reportar y si se concentra en un producto.',
      preguntas: [
        { pregunta: '¿También cambió el volumen de trabajo?', respuestas: [
          { cuando: 'Sí', hacer: 'Calcula la tasa con el denominador nuevo.', tono: 'normal', sigue: true },
          { cuando: 'No', hacer: 'El aumento es real en la cuenta.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Cambió la forma de reportar?', respuestas: [
          { cuando: 'Sí, ahora se avisa más', hacer: 'Puede ser buena señal. Mira cuántas se repiten.', tono: 'bien', sigue: true },
          { cuando: 'No', hacer: 'Sigue buscando la causa.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Se concentra en un producto, una línea o un turno?', respuestas: [
          { cuando: 'Sí', hacer: 'Investiga ese grupo ya, aunque el total haya bajado.', tono: 'alto' },
          { cuando: 'No', hacer: 'Busca una causa común: un material, un equipo, un cambio reciente.', tono: 'alerta' },
        ] },
      ],
      fuente: 'elaboración nuestra.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea',
      titulo: 'Rechazar un lote malo es un acierto',
      texto: 'El costo se ve en el informe. El daño que evitó no sale en ninguna parte. Alguien tiene que decirlo en voz alta cuando se lea el número.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'La tasa total de quejas bajó. ¿Qué miras antes de cerrar el informe?',
      opciones: [
        { texto: 'La tasa de cada producto, comparada con la suya del año pasado.', correcta: true, retro: 'El total puede bajar mientras un producto empeora. Separar es la única forma de verlo.' },
        { texto: 'El número total de quejas, para confirmar que también bajó.', correcta: false, retro: 'El conteo depende de cuánto vendiste. En Armenia subió, y no era lo más grave que había en la tabla.' },
        { texto: 'La tasa de otros laboratorios, para saber si la tuya es normal.', correcta: false, retro: 'Otros productos y otras formas de contar. No te dirá dónde está tu problema.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'De 20 CAPA cerradas, 19 se cerraron a tiempo. ¿Qué puedes afirmar?',
      opciones: [
        { texto: 'Que los problemas de origen quedaron resueltos casi todos.', correcta: false, retro: 'El plazo habla del expediente. Para saber si el problema se fue, hay que verificarlo más tarde.' },
        { texto: 'Que el laboratorio investiga bien las causas de sus problemas.', correcta: false, retro: 'Puede ser, pero este número no lo muestra. Se puede cerrar muy rápido una investigación pobre.' },
        { texto: 'Que se cumplen los plazos, y falta saber si funcionaron.', correcta: true, retro: 'Es justo lo que el dato permite decir. La eficacia es otra medición, y se hace después.' },
      ],
    },
    {
      despuesDe: 6, objetivo: 5,
      pregunta: 'Un cliente pide tu tasa de lotes rechazados para compararla con la de otro proveedor. ¿Qué contestas?',
      opciones: [
        { texto: 'Que es información reservada y ningún laboratorio la entrega.', correcta: false, retro: 'Puede haber razones de confidencialidad, pero así pierdes la ocasión de explicar cómo cuidas la calidad.' },
        { texto: 'La entregas con su definición, su tendencia y el tipo de producto.', correcta: true, retro: 'Un número solo invita a comparar mal. Con la definición y la tendencia, el cliente puede entenderlo.' },
        { texto: 'La entregas sola, porque un porcentaje se entiende sin explicación.', correcta: false, retro: 'Cada quien cuenta distinto, y un inyectable no se compara con un jarabe. El número solo confunde.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Antes de medir desviaciones', texto: 'Para que la métrica diga algo, primero hay que registrarlas y clasificarlas bien. Este artículo explica cómo.', boton: 'Leer sobre desviaciones', ruta: '/articulos/gestionar-no-conformidad' },
    { titulo: 'Lleva esto a tus casos', texto: 'Rechazos, quejas y CAPA aparecen en el examen de calidad farmacéutica. Resuélvelo mientras lo tienes fresco.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La tabla de Hilda, paso a paso',
    enunciado: 'Año pasado: 42 quejas y 3.000.000 de unidades. Este año: 57 quejas y 4.750.000 unidades. De esas, la tableta masticable tuvo 3 quejas en 500.000 unidades el año pasado y 11 en 550.000 este año. ¿Qué le dices a la gerencia?',
    pasos: [
      { titulo: 'Pon las quejas sobre las unidades', accion: '42 ÷ 3.000.000 × 1.000.000 = 14 por millón. 57 ÷ 4.750.000 × 1.000.000 = 12 por millón.', porque: 'El laboratorio creció. Sin el denominador, crecer parecería empeorar.' },
      { titulo: 'Separa el producto que te inquieta', accion: '3 ÷ 500.000 × 1.000.000 = 6. 11 ÷ 550.000 × 1.000.000 = 20 por millón.', porque: 'Un total bueno puede tapar un producto malo. Este se multiplicó por más de tres.' },
      { titulo: 'Mira el resto', accion: 'Sin la tableta: 39 en 2,5 millones, 15,6 por millón. Este año: 46 en 4,2 millones, 11 por millón.', porque: 'Los demás mejoraron más de lo que parecía. El total mezclaba una buena noticia con una mala.' },
      { titulo: 'Lee las quejas, no solo las cuentes', accion: '9 de las 11 describen tabletas partidas. Todas son posteriores al cambio de blíster.', porque: 'El número dijo dónde mirar. El texto de cada queja dice qué buscar.' },
      { titulo: 'Reconoce la duda', accion: 'Con 3 y 11 quejas, los números son pequeños. Informas el conteo junto con la tasa.', porque: 'La tasa sola suena más segura de lo que es. Lo que convence aquí es que casi todas digan lo mismo.' },
    ],
    conclusion: '«En general vamos mejor, y tenemos un problema serio en un producto para niños». Una gerencia puede actuar con esa frase. Con «bajamos a 12 por millón», no.',
  },
  practica: {
    titulo: 'Más desviaciones que antes', objetivo: [3, 4],
    enunciado: 'El mismo laboratorio tuvo 64 desviaciones el año pasado; 16 eran repetidas. Este año tuvo 88; 18 repetidas. En enero habían capacitado al personal y simplificado el formato de reporte. Además, cerraron 20 CAPA: 18 a tiempo. Seis meses después, en 12 de las 20 el problema no había vuelto.',
    preguntas: [
      '¿Qué parte de las desviaciones fue repetida cada año?',
      '¿Puedes afirmar que el laboratorio empeoró? ¿Y que mejoró?',
      'Calcula las CAPA a tiempo y las eficaces. ¿Cuál llevarías primero a la gerencia?',
    ],
    pistas: [
      'Divide las repetidas entre el total de cada año.',
      'Fíjate en lo que hicieron en enero. ¿Qué efecto esperarías sobre los reportes?',
      'Las dos se calculan sobre 20. Pregúntate cuál de las dos protege al paciente.',
    ],
    solucion: [
      '**Repetidas.** Año pasado: 16 ÷ 64 = 25 %. Este año: 18 ÷ 88 = 20,5 %.',
      '**¿Empeoró?** No se puede afirmar. Un formato más sencillo y gente capacitada reportan más. **¿Mejoró?** Tampoco del todo. La proporción bajó, pero las repetidas pasaron de 16 a 18. Lo que falta es ver cuáles se repiten y qué tan graves son.',
      '**CAPA.** A tiempo: 18 ÷ 20 = 90 %. Eficaces: 12 ÷ 20 = 60 %.',
      'Lleva primero la eficacia. Ocho problemas volvieron después de darse por resueltos. Con el 90 % en primera plana, nadie habría preguntado por ellos.',
    ],
  },
  caso: {
    titulo: 'El concurso entre turnos', objetivo: [3, 5],
    contexto: 'Danilo quiere mejorar el ambiente y propone un concurso. Cada mes, el turno con menos desviaciones gana un almuerzo. La idea gusta. Hilda recuerda que el turno de la noche casi nunca reporta nada. En ese turno trabajan solo dos personas y nadie de calidad.',
    pregunta: '¿Qué le propones a Danilo?',
    opciones: [
      { texto: 'Hacer el concurso, pero ajustando el conteo por la cantidad de lotes de cada turno.', correcta: false, retro: 'Mejora la cuenta y deja intacto el problema: se sigue ganando por no reportar.' },
      { texto: 'Hacerlo y sancionar al turno que esconda una desviación que después aparezca.', correcta: false, retro: 'Premio por callar y castigo por haber callado. La gente aprende a esconder mejor.' },
      { texto: 'Cambiar el premio: que gane la propuesta que evitó que una falla se repitiera.', correcta: true, retro: 'Ahora conviene reportar, porque sin reporte no hay qué mejorar. Y aparte hay que averiguar por qué la noche no reporta.' },
      { texto: 'Descartar el concurso y dejar de publicar desviaciones por turno.', correcta: false, retro: 'Evita el daño del premio, pero esconde una señal útil: el silencio del turno de la noche.' },
    ],
  },
  errores: [
    { error: 'Informar cuántas quejas hubo sin decir cuántas unidades se vendieron.', correccion: 'Da la tasa por millón y, al lado, el conteo.' },
    { error: 'Quedarse con el promedio de todos los productos.', correccion: 'Agrega siempre el producto que más se movió, para arriba o para abajo.' },
    { error: 'Leer menos desviaciones como más calidad.', correccion: 'Pregunta cuántas se repiten y si la gente se siente segura al reportar.' },
    { error: 'Dar por buena una CAPA porque se cerró a tiempo.', correccion: 'Verifica meses después si el problema volvió. Es otra métrica, y es la que importa.' },
    { error: 'Compararse con otra planta usando un solo porcentaje.', correccion: 'Compárate contigo. Si hace falta otra planta, que haga productos parecidos y cuente igual.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '30 quejas en 2 millones de unidades. ¿Cuál es la tasa?', respuesta: '15 por cada millón de unidades.' },
    { objetivo: 1, pregunta: '¿Por qué no conviene premiar a quien rechace menos lotes?', respuesta: 'Porque empuja a liberar lotes dudosos. Rechazar un lote malo protege al paciente.' },
    { objetivo: 2, pregunta: '¿Cómo puede bajar la tasa total mientras un producto empeora?', respuesta: 'Porque los demás venden mucho y tienen pocas quejas. El promedio los mezcla y tapa al que va mal.' },
    { objetivo: 3, pregunta: 'Suben las desviaciones y baja la parte que se repite. ¿Qué es posible?', respuesta: 'Que se reporte más y se arregle mejor. Hay que confirmarlo mirando gravedad y causas.' },
    { objetivo: 4, pregunta: '¿Qué diferencia hay entre una CAPA cerrada y una eficaz?', respuesta: 'La cerrada terminó sus tareas. La eficaz demostró, tiempo después, que el problema no volvió.' },
    { objetivo: 5, pregunta: '¿Con quién te comparas primero?', respuesta: 'Con tu propia planta, producto por producto, a lo largo del tiempo.' },
  ],
  resumen: [
    'Toda métrica necesita su **denominador**: lotes producidos, unidades vendidas, desviaciones totales.',
    'El **promedio** puede tranquilizar mientras un producto se daña. Separa siempre.',
    'En las desviaciones importa **lo que se repite**. Más reportes puede ser buena señal.',
    'Una CAPA **a tiempo** no es una CAPA **eficaz**. Mide las dos.',
    'No hay un valor mágico ni un ranking entre plantas. **Compárate contigo** y no premies el silencio.',
  ],
  referencias: [
    FELLOWS,
    R1160('Anexo 1, numerales 1.2 y 5.1 a 5.10'),
    Q10('Numerales 3.2.2, 3.2.4 y 4.1'),
    MEDINA,
    BARLAS,
    MAGUIRE,
    AGKAVANAKI,
    SCHNOOR,
    ALFARSI,
  ],
  keywords: ['métricas de calidad farmacéutica', 'tasa de lotes rechazados', 'tasa de quejas por millón', 'desviaciones recurrentes', 'eficacia de las CAPA', 'indicadores de calidad en laboratorio', 'FDA quality metrics'],
};
