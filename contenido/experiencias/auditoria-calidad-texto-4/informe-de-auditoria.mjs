/**
 * Clase 24. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Normas: Resolución 1160, Anexo 1: 8.5 (tres partes del reporte), 8.6 (seguimiento y directivas),
 *   7.3 (el contrato permite auditar) y 17.13 (resultados fuera de especificación);
 *   Resolución 3619, Anexo técnico 1: 2.4, 2.5, 4.3 y 4.4.
 * Leído en texto completo: Bizimana 2021 (24 muestras de un lote; 23 entre 95,6 y 105,5 %; la QOR04, 90,3 %).
 * Resúmenes leídos: Foster 2021, Landis-Lewis 2022 (con su figura) e Ivers 2026.
 *
 * Límites que la clase dice en voz alta:
 *   Ninguna de las dos resoluciones fija un número de días para entregar el reporte.
 *   La hoja inicial, la lista de distribución y el orden de las partes son práctica propia.
 *   De la guía del Auditing Practices Group solo se afirma lo que muestra el buscador.
 *
 * Inventado: Lucelly, el laboratorio de Cartago, el contrato y todos sus números.
 */
import { R1160, R3619, APGINFORME, IVERS, FOSTER, LANDIS, BIZIMANA, revista } from './fuentes.mjs';

export default {
  titulo: 'Elaboración y distribución del informe de auditoría',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Hola de nuevo, y bienvenida o bienvenido al Curso de Auditoría de Calidad Farmacéutica. Ya encontraste, ya clasificaste y ya hablaste con la gente. Queda sentarse a escribir. Hoy verás cómo un buen trabajo se puede perder en la página diecisiete, y qué hacer para que no te pase.' },
  objetivo: 'El objetivo de esta clase es que armes un informe que se entienda desde la primera hoja, que diga lo que exige la norma y que llegue solo a quien debe leerlo.',
  gancho: {
    titulo: 'La página diecisiete',
    texto: 'Lucelly auditó un laboratorio de control de calidad en Cartago. Su empresa le manda allí los análisis de tres cremas. Escribió veintitrés páginas, con tablas, fotos y numerales. Se sentía orgullosa. El gerente abrió el archivo en la fila de un aeropuerto, leyó la primera hoja y bajó un poco. Todo eran agradecimientos, objetivos y normas de referencia. «Se ve bien», pensó. Esa tarde renovó el contrato por dos años. En la página diecisiete decía que el laboratorio repetía análisis malos sin investigarlos.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/regulacion.webp', ancho: 860, alto: 815,
      alt: 'Una mujer lee un documento abierto sobre su escritorio, con un bolígrafo en la mano.',
      pie: 'Antes de enviarlo, léelo como si tuvieras prisa y no hubieras estado allí.',
    },
    revista('cromatogramas-de-oxitocina-del-mismo-lote', 3,
      'Tres gráficos de laboratorio, uno sobre otro. El primero es un patrón. Los otros dos son del lote 1606573: en uno la oxitocina mide 100,7 por ciento y en el otro, 90,3 por ciento.',
      'Dos muestras con el mismo número de lote y resultados distintos. La segunda tenía además muchísimo menos conservante [4]. Si el informe dijera solo «se analizó el lote 1606573», nadie sabría cuál de las dos fue.'),
    revista('informe-de-desempeno-con-cinco-medidas', 4,
      'Gráfico de barras que compara a un profesional con sus colegas en cinco medidas. En cuatro llega a 100 por ciento. En una aparece 0 por ciento, y entre paréntesis dice 0 de 1.',
      'Un informe para un anestesiólogo. Mira la cuarta medida: 0 %. Asusta, hasta que lees «0 / 1». Fue un solo caso [7]. Un porcentaje sin su número al lado puede arruinarle el día a alguien.',
      'Recorte: solo el gráfico.'),
  ],
  activacion: [
    {
      pregunta: 'Piensa en el último documento largo que recibiste en el trabajo. ¿Hasta qué página llegaste?',
      respuesta: 'Si fuiste más allá de la segunda, eres una excepción. Escribe para quien se detiene en la primera.',
    },
    {
      pregunta: '¿Quién va a usar tu informe dentro de un año?',
      respuesta: 'La persona que haga la próxima auditoría. Quizá tú no estés para explicarle nada.',
    },
  ],
  objetivos: [
    'Reconocer las partes que la norma colombiana exige en el reporte de una autoinspección.',
    'Escribir una primera hoja que permita decidir sin leer lo demás.',
    'Contar cantidades, muestras y límites sin exagerar ni esconder.',
    'Decidir quién recibe el informe y cómo se protege.',
  ],
  conceptos: [
    { icono: 'FileText', termino: 'Informe de auditoría', definicion: 'El documento que cuenta qué se miró, qué se encontró y qué se concluye. La norma lo llama reporte.' },
    { icono: 'Target', termino: 'Alcance', definicion: 'Lo que se revisó y lo que quedó por fuera: áreas, fechas, productos y número de registros.' },
    { icono: 'Scale', termino: 'Conclusión', definicion: 'La respuesta a la pregunta con la que empezó la auditoría. No es una lista ni un resumen.' },
    { icono: 'Users', termino: 'Lista de distribución', definicion: 'Quiénes reciben el informe, en qué versión y con qué fecha.' },
  ],
  mapa: {
    centro: 'Un informe que se usa',
    ramas: [
      { titulo: 'Primera hoja', icono: 'FileCheck', nodos: ['Conclusión', 'Lo más grave', 'Qué se decide y cuándo'] },
      { titulo: 'El cuerpo', icono: 'FileText', nodos: ['Alcance y límites', 'Resultados', 'Recomendaciones'] },
      { titulo: 'Los números', icono: 'BarChart3', nodos: ['Siempre con su total', 'De qué muestra salieron'] },
      { titulo: 'El camino', icono: 'Lock', nodos: ['Quién lo recibe', 'Dónde se guarda', 'Quién lo evalúa'] },
    ],
  },
  secciones: [
    {
      titulo: 'Todo estaba escrito',
      parrafos: [
        'Lucelly se enteró del contrato por un correo de felicitación. Llamó al gerente. «Pero yo se lo escribí», le dijo. «¿Dónde?», preguntó él. Ella buscó y le dio el número de la página. Hubo una pausa larga. «Mija, yo estaba abordando», contestó.',
        'Ninguno de los dos mintió. Ella hizo su trabajo y él leyó lo que pudo. Pero **un informe no termina cuando se escribe**. Termina cuando la persona que decide entendió lo que tenía que decidir.',
        'Es fácil culpar al que no lee. Lucelly estuvo molesta un día entero. Luego se acordó de cuántos informes ajenos había leído ella en diagonal, buscando su nombre. Entonces imprimió sus veintitrés páginas, tomó un resaltador y marcó lo que el gerente necesitaba saber. Eran cuatro frases. Estaban en las páginas 9, 17, 18 y 22.',
        'Una guía para auditores dice que el informe debe ayudar a ver **dónde hace falta seguimiento y dónde se puede mejorar** [1]. El de Lucelly tenía esa información completa. Lo que no tenía era una puerta de entrada. Es como una casa bien construida a la que solo se llega por el patio de atrás.',
      ],
    },
    {
      titulo: 'Lo que la norma pide, que es poco',
      parrafos: [
        'Muchos informes crecen por miedo a que falte algo. Conviene saber qué es obligatorio. Para quien fabrica, el reporte de la autoinspección lleva **tres cosas**: los resultados, la evaluación con sus conclusiones, y las recomendaciones con las acciones correctivas [2]. Eso es todo.',
        'Para un laboratorio de control de calidad rige otra norma. Sus auditorías deben quedar registradas, con el detalle de las acciones que se tomaron. Y la gerencia debe mirar esos informes por lo menos una vez al año [3].',
        'Ninguna de las dos dice cuántas páginas ni cuántos días. La de fabricación pide el reporte «al término» de la autoinspección [2]. Que sean cinco días o quince lo define tu procedimiento. Si lo escribes, cúmplelo. Sería triste que el área de auditorías tuviera un hallazgo por eso.',
        'La auditoría de Lucelly es a un contratista. La norma obliga a que el contrato le permita entrar a auditar [2]. No trae un molde para ese informe. Ella usa las tres partes de siempre, porque funcionan. La guía de los auditores reconoce que **la estructura cambia de una organización a otra** [1]. No busques el formato perfecto. Busca que el tuyo se entienda.',
      ],
    },
    {
      titulo: 'Decir de dónde salió cada cosa',
      parrafos: [
        'En Ruanda, unos investigadores reunieron muestras de oxitocina, un medicamento que detiene el sangrado después del parto. De un mismo lote analizaron 24 muestras. En 23, la cantidad estaba bien, entre 95,6 y 105,5 por ciento. La que faltaba venía de un distribuidor privado y daba cerca de 90. **La caja y el número de lote eran idénticos** [4].',
        'Imagina esa frase mal contada: «El lote cumple, con un promedio de 100 por ciento». Es casi cierta y es peligrosa. Borra la única muestra que merecía una pregunta. Los investigadores hicieron lo contrario. Dijeron cuál muestra, de dónde vino y cuántos frascos miraron.',
        'Lucelly revisó su texto con esa lupa. Había escrito: «Se repiten análisis sin investigación». ¿Cuántos? Volvió a sus notas. El laboratorio tuvo 12 resultados por fuera de lo permitido en el año. En 2 de ellos repitieron el análisis hasta que salió bien, sin averiguar qué pasó. Los fabricantes deben investigar esos resultados con un procedimiento [2].',
        'Dos de doce no es «se repiten análisis». Tampoco es «un caso aislado». **Es dos de doce**. Así de simple, y así debe decir. Al lado va lo que no miró. Ella revisó un año y tres cremas. De los otros clientes del laboratorio no sabe nada, y lo escribe.',
        'Revisó también las fotos. En una se alcanzaba a leer el nombre de una analista en la bata. En otra, sobre el mesón, había un informe de otro cliente. Las recortó. La evidencia seguía siendo la misma, y **nadie tenía por qué enterarse de lo demás**.',
      ],
    },
    {
      titulo: 'La primera hoja',
      parrafos: [
        'Lucelly volvió a empezar por el final. En la primera hoja puso la **conclusión**: «El laboratorio mide bien, pero no siempre investiga cuando algo sale mal. No recomiendo seguir sin un compromiso escrito sobre este punto». Debajo, los hallazgos en una tabla corta, del más grave al más leve. Y al final, lo que se necesita del gerente y para cuándo.',
        'Cabe en una hoja. Las otras páginas no sobran. Son la prueba, y alguien las va a necesitar. Solo que **van detrás**.',
        'Después pasó el lápiz por las frases. Tachó «se evidenció», «a nivel de» y «en términos generales». Donde decía «se procedió a verificar», puso «revisé». El texto bajó de veintitrés páginas a catorce sin perder un solo dato. Las palabras que sobraban no eran inocentes: **entre ellas se había escondido lo importante**.',
        'Hay un detalle que se descuida mucho. El dato y lo que significa deben ir juntos. Unos investigadores revisaron programas que les daban resultados a equipos de cuidados intensivos. De 13 que se pudieron evaluar en ese punto, **solo uno ponía el gráfico y el mensaje en el mismo lugar** [5]. En los demás, el lector tenía que saltar de un lado a otro.',
        'Y si puedes, no lo mandes solo. Los resultados cambian más cosas cuando van por escrito y también se conversan, y cuando traen un plan [6]. Diez minutos de llamada habrían salvado aquel contrato.',
      ],
    },
    {
      titulo: 'A quién le llega y dónde duerme',
      parrafos: [
        'Un informe de auditoría dice cosas delicadas. Trae debilidades, nombres de clientes, a veces fórmulas. Mandarlo a «todos» parece transparente y suele ser un descuido. En los laboratorios, los informes de auditoría son registros de calidad. **Se guardan seguros, con acceso restringido y sin que nadie los pueda cambiar** [3].',
        'Lucelly hizo su lista con una pregunta: ¿qué va a hacer esta persona con el informe? El gerente decide. El jefe de calidad hace el seguimiento. El laboratorio de Cartago corrige. Los tres lo reciben completo. A compras le basta con una nota de tres líneas: el contrato tiene una condición pendiente.',
        'También arregló algo que nadie había notado. El archivo viejo seguía dando vueltas en los correos, con el mismo nombre que el nuevo. Le puso número de versión y fecha a la portada, y les escribió a los tres cuál era la que valía. La vieja la guardó aparte, marcada como reemplazada, por si alguien preguntaba qué cambió.',
        'Hay un lector que no se puede saltar. En una planta, las directivas deben evaluar el reporte y también las acciones correctivas [2]. Que lo hayan recibido no alcanza. **Tiene que quedar una señal de que lo evaluaron**: un acta, una firma con comentario, una decisión.',
        'El contrato de Cartago ya estaba firmado, pero tenía una cláusula para condiciones de calidad. El laboratorio aceptó el compromiso en una semana. Y el gerente le pidió a Lucelly algo que ella pegó en la pared: «De ahora en adelante, dime en la primera línea si puedo firmar».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Las partes del informe y la pregunta que responde cada una',
      alt: 'Tabla con seis partes del informe, la pregunta que responde cada una y si la exige la norma de fabricación o es práctica recomendada.',
      columnas: ['Parte', 'Responde', '¿La pide la 1160?'],
      filas: [
        ['Primera hoja', '¿Qué concluyes y qué necesitas de mí?', 'No. Práctica recomendada'],
        ['Alcance y límites', '¿Qué miraste y qué no?', 'No lo menciona. Sin esto, las conclusiones cojean'],
        ['Resultados', '¿Qué encontraste, bueno y malo?', 'Sí [2]'],
        ['Evaluación y conclusiones', '¿Qué significa todo junto?', 'Sí [2]'],
        ['Recomendaciones y acciones correctivas', '¿Qué sigue?', 'Sí [2]'],
        ['Lista de distribución', '¿Quién lo tiene?', 'No. Práctica recomendada'],
      ],
      nota: 'La columna de la derecha habla del reporte de autoinspección de un fabricante de medicamentos.',
    },
    {
      tipo: 'esquema', despuesDe: 5,
      titulo: 'Un informe, cuatro lectores',
      alt: 'Esquema que parte del informe y muestra qué busca cada lector: la gerencia, el área auditada, quien hace seguimiento y quien audite el próximo año.',
      origen: 'El mismo informe',
      nodos: [
        { icono: 'Landmark', titulo: 'La gerencia', efecto: '¿Qué decido?', texto: 'Lee la primera hoja. Necesita la conclusión, el riesgo y la fecha.', tono: 'alerta' },
        { icono: 'Factory', titulo: 'El área auditada', efecto: '¿Qué corrijo?', texto: 'Va a sus hallazgos. Necesita encontrar la evidencia sin preguntarte.', tono: 'normal' },
        { icono: 'ClipboardCheck', titulo: 'Quien hace seguimiento', efecto: '¿Qué reviso después?', texto: 'Busca compromisos, responsables y fechas.', tono: 'normal' },
        { icono: 'CalendarClock', titulo: 'Quien audite el otro año', efecto: '¿Por dónde empiezo?', texto: 'Lee el alcance y los límites. Lo que no miraste es su primera parada.', tono: 'bien' },
      ],
      resultado: 'Si cada uno encuentra lo suyo en dos minutos, el informe está bien armado.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea',
      titulo: 'La prueba de la fila del aeropuerto',
      texto: 'Dale solo la primera hoja a alguien ocupado. Un minuto después, pregúntale qué haría. Si contesta lo que tú harías, envía el informe. Si contesta «se ve bien», reescribe.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un fabricante entrega un reporte con resultados y conclusiones muy claros. No trae recomendaciones ni acciones. ¿Cumple?',
      opciones: [
        { texto: 'Sí, porque las acciones se definen más tarde.', correcta: false, retro: 'El detalle puede venir después. Pero la norma pide que el reporte incluya recomendaciones y acciones correctivas [2].' },
        { texto: 'No, le falta una de las tres partes que pide la norma.', correcta: true, retro: 'Resultados, evaluación con conclusiones, y recomendaciones con acciones correctivas. Falta la tercera.' },
        { texto: 'Depende de cuántos hallazgos haya tenido.', correcta: false, retro: 'Las tres partes van siempre. Si no hubo hallazgos, eso también se dice.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Cuál de estas frases pondrías en tu informe?',
      opciones: [
        { texto: '«El 25 % de los registros está incompleto».', correcta: false, retro: 'Falta el total. Pudo ser 1 de 4 o 250 de 1.000, y no significan lo mismo.' },
        { texto: '«5 de 20 registros de octubre no tienen firma».', correcta: true, retro: 'Dice cuántos, de cuántos, de cuándo y qué les falta. Quien quiera el porcentaje lo saca solo.' },
        { texto: '«Varios registros recientes no están completos».', correcta: false, retro: '«Varios» puede ser tres o trescientos. El lector elegirá el que más le convenga.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Un compañero de ventas te pide el informe del laboratorio «por si el cliente pregunta». ¿Qué haces?',
      opciones: [
        { texto: 'Se lo mando, porque trabajamos en la misma empresa.', correcta: false, retro: 'Estar en la misma empresa no lo pone en la lista. Ese archivo puede terminar en un chat con el cliente.' },
        { texto: 'Le pregunto qué necesita y le paso solo ese dato.', correcta: true, retro: 'Casi siempre bastan dos líneas, y calidad puede darlas. El informe sigue donde debe.' },
        { texto: 'Le digo que esas auditorías no son asunto suyo.', correcta: false, retro: 'Proteges el documento y pierdes al compañero. Su pregunta era razonable.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Números que se entienden', texto: 'Un informe con buenos indicadores se lee solo. Aquí verás cómo elegirlos sin llenarte de cifras.', boton: 'Ver indicadores', ruta: '/articulos/indicadores-kpi-calidad' },
    { titulo: 'Pon a prueba lo que llevas', texto: 'Llevas cinco clases de esta unidad. El examen de calidad farmacéutica te dirá qué parte quedó firme y cuál conviene releer.', boton: 'Empezar el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'De veintitrés páginas a una',
    enunciado: 'Lucelly arma la primera hoja de su informe. Tiene cinco hallazgos: 1 mayor y 4 menores. Revisó 12 resultados fuera de especificación, 30 informes de análisis y 6 equipos. Los números son inventados. ¿Qué pone y en qué orden?',
    pasos: [
      { titulo: 'Contestar la pregunta del comienzo', accion: '«¿Podemos seguir confiando los análisis a este laboratorio?». Sí, con una condición.', porque: 'La conclusión responde una pregunta. Si el gerente no la ve en la primera línea, la buscará y se cansará.' },
      { titulo: 'Decir por qué, con el dato', accion: 'En 2 de 12 resultados malos se repitió el análisis sin investigar.', porque: 'Un solo dato fuerte convence más que cinco medianos.' },
      { titulo: 'Contar lo que está bien', accion: 'Los 6 equipos estaban calibrados y los 30 informes coincidían con sus registros.', porque: 'No es cortesía. Explica por qué recomienda seguir y no cambiar de laboratorio.' },
      { titulo: 'Pedir la decisión', accion: '«Necesito que el viernes me diga si le exigimos el compromiso escrito».', porque: 'Sin fecha, la hoja se vuelve una lectura interesante.' },
      { titulo: 'Decir el límite', accion: '«Se revisó un año y tres productos. No se vio el turno de la noche».', porque: 'Protege a quien decide, y también a Lucelly, si luego aparece algo allí.' },
    ],
    conclusion: 'Le quedaron once renglones. Los cuatro menores van en una tabla pequeña, y las pruebas empiezan en la página dos.',
  },
  practica: {
    titulo: 'Rescata este informe', objetivo: [1, 2, 3],
    enunciado: 'Un informe de autoinspección empieza así: «En cumplimiento del cronograma y con el apoyo de todos, se llevó a cabo la autoinspección del área de empaque con resultados satisfactorios en términos generales. Se evidenciaron algunas situaciones susceptibles de mejora». En la página 8 se lee que en 4 de 16 arranques nadie dejó registro del despeje de línea, y que se encontró una etiqueta de otro producto.',
    preguntas: [
      '¿Qué se entiende con solo leer el comienzo?',
      'Reescribe el inicio en no más de cinco frases.',
      '¿Qué debe tener el informe para cumplir con la 1160?',
    ],
    pistas: [
      'Haz de gerente con prisa. ¿Firmarías tranquilo?',
      'Empieza por la etiqueta. ¿A quién podría llegarle?',
      'Son tres partes. La tercera mira hacia adelante.',
    ],
    solucion: [
      'Se entiende que todo salió bien. **Es lo contrario de lo que pasó**.',
      'Una versión: «El área de empaque no está evitando del todo las mezclas de productos. En 4 de 16 arranques no hay registro de que se despejara la línea. En uno de ellos apareció una etiqueta de otro producto. Recomendamos no arrancar sin doble verificación desde hoy. La gerencia debe definir esta semana quién la hace».',
      'Fíjate en que 4 de 16 es **uno de cada cuatro**. Puedes decirlo así también, si ayuda.',
      'Resultados, evaluación con conclusiones, y recomendaciones con acciones correctivas.',
    ],
  },
  caso: {
    titulo: '«¿Le puedes bajar un poquito el tono?»', objetivo: [2, 4],
    contexto: 'Antes de enviar otro informe, un director le pide a Lucelly un cambio. Donde dice «no se investigaron 2 de 12 resultados», quiere que diga «existe una oportunidad de fortalecer la gestión de resultados». Dice que la junta es sensible y que así «se lee más amable». No discute los hechos.',
    pregunta: '¿Qué hace Lucelly?',
    opciones: [
      { texto: 'Acepta, porque los hechos siguen en los anexos.', correcta: false, retro: 'Así nació la página diecisiete. La junta leería la frase amable y decidiría con ella.' },
      { texto: 'Conserva el dato y le ofrece contar lo que ya se está haciendo.', correcta: true, retro: 'La junta recibe la verdad completa: qué falló y qué se hizo. Eso también tranquiliza, y con razones.' },
      { texto: 'Se niega y agrega en el informe que hubo presiones.', correcta: false, retro: 'El director hizo una petición y se le puede contestar que no. Si insiste o amenaza, el asunto cambia y va por otro camino.' },
    ],
  },
  errores: [
    { error: 'Empezar por los agradecimientos y las normas de referencia.', correccion: 'Empieza por la conclusión. Lo demás puede esperar en la página dos.' },
    { error: 'Escribir un porcentaje sin decir de cuántos.', correccion: 'Pon siempre los dos números. «1 de 4» y «250 de 1.000» son el mismo 25 % y no se parecen en nada.' },
    { error: 'Esconder lo que no alcanzaste a mirar.', correccion: 'Dilo sin pena. Un límite escrito es información. Uno callado es una trampa para quien confía en ti.' },
    { error: 'Dar por evaluado un informe porque lo abrieron.', correccion: 'La norma pide que las directivas lo evalúen [2]. Busca la decisión o el acta, no el visto azul.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las tres partes que exige el manual de la 1160?', respuesta: 'Resultados, evaluación con conclusiones, y recomendaciones con acciones correctivas.' },
    { objetivo: 1, pregunta: '¿En cuántos días hay que entregarlo?', respuesta: 'La norma no da un número. Lo fija el procedimiento de tu empresa, y hay que cumplirlo.' },
    { objetivo: 2, pregunta: '¿Qué va en la primera línea?', respuesta: 'La respuesta a la pregunta con la que empezó la auditoría.' },
    { objetivo: 3, pregunta: '¿Por qué no bastaba con decir «el lote cumple» en el caso de Ruanda?', respuesta: 'Porque una de las 24 muestras era distinta. El promedio la habría escondido.' },
    { objetivo: 4, pregunta: '¿Con qué pregunta armas la lista de distribución?', respuesta: 'Qué va a hacer cada persona con el informe. Quien no tenga una respuesta quizá solo necesita un dato.' },
  ],
  resumen: [
    'La norma exige poco y claro: **resultados, conclusiones y acciones** [2].',
    'La primera hoja dice qué concluyes, qué es lo más grave y **qué decisión necesitas**.',
    'Todo número va con su total y con el lugar de donde salió.',
    'Lo que no se miró **también se escribe**.',
    'El informe llega a quien va a usarlo, se guarda protegido y las directivas dejan constancia de haberlo evaluado.',
  ],
  referencias: [
    APGINFORME('Propósito y estructura del informe. La guía es anterior a la edición de 2026'),
    R1160('Anexo 1, numerales 7.3, 8.5, 8.6 y 17.13'),
    R3619('Anexo técnico 1, numerales 2.4, 2.5, 4.3 y 4.4'),
    BIZIMANA,
    FOSTER,
    IVERS,
    LANDIS,
  ],
  keywords: [
    'informe de auditoría de calidad', 'reporte de autoinspección', 'estructura del informe de auditoría', 'resumen para la gerencia',
    'lista de distribución', 'Resolución 3619 auditorías', 'auditoría a laboratorio contratado', 'conclusiones de auditoría',
  ],
};
