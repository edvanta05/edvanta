/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed Central:
 *   texto completo: consenso ADA/EASD de tipo 1 (2021), consenso ADA/EASD de
 *     tipo 2 (2026), Hirsch 2020, consenso de crisis hiperglucémicas (2024),
 *     Geller 2014, Apaolaza 2023 y Roger 2022;
 *   resumen: Cohen 2012.
 *
 * Los Standards of Care de la ADA no se pudieron abrir y no se citan.
 * Cálculo propio: 97.648 visitas al año, el 29,3 % hospitalizadas: 28.611.
 */
import { T1D, T2D26, HIRSCH, CRISIS, GELLER, COHEN } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: la insulina en la diabetes tipo 1 y tipo 2',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. Llegamos a la unidad de la insulina, el medicamento más antiguo de todos los que hemos visto y el que más respeto produce. En ocho clases vas a conocer sus tipos, sus dosis, la forma de inyectarla y la manera de evitar una hipoglucemia. Empezamos por una pregunta sencilla: ¿para qué la necesita cada persona?' },
  objetivo: 'El objetivo de esta clase es que, al recibir una fórmula de insulina, sepas qué está reemplazando y qué tan grave sería que la persona se quedara sin ella.',
  gancho: {
    titulo: 'La misma pluma para dos vecinos',
    texto: 'Mariana tiene diecinueve años y estudia diseño. Don Gustavo tiene sesenta y tres y arregla electrodomésticos. Viven en la misma cuadra y hoy coinciden frente al mostrador, cada uno con una fórmula de insulina glargina. A Mariana le diagnosticaron diabetes tipo 1 hace tres semanas. Don Gustavo lleva catorce años con diabetes tipo 2 y nunca se había inyectado. Los dos se van a un paseo de fin de semana, y los dos te hacen la misma pregunta: «¿Pasa algo si la dejo en la casa hasta el lunes?». La pluma es idéntica. La respuesta no.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una química farmacéutica de bata blanca le muestra un medicamento a un hombre mayor, sentados a una mesa.',
      pie: 'Una fórmula de insulina siempre merece unos minutos de conversación.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/islotes-camino-a-diabetes-tipo-1.webp', ancho: 666, alto: 202,
      alt: 'Tres islotes humanos al microscopio de fluorescencia, con células de glucagón en magenta, núcleos en azul y puntos verdes y rojos de linfocitos.',
      pie: 'Tres islotes de donantes de páncreas: primero uno sin diabetes, después uno con autoanticuerpos y al final uno con diabetes tipo 1 reciente. En magenta, las células que fabrican glucagón. Los puntos verdes y rojos son linfocitos T. En el estudio, los islotes con seis o más linfocitos fueron el 0,4 % sin diabetes, el 4,5 % con autoanticuerpos y el 8,2 % en tipo 1. Es una foto fija: no muestra el daño en marcha.',
      credito: { fuente: 'Apaolaza PS, Balcacean D, Zapardiel-Gonzalo J, et al. Diabetologia. 2023;66(6):1129–41, figura 1', url: 'https://doi.org/10.1007/s00125-023-05888-6', licencia: 'CC BY 4.0', cambios: 'Recorte: panel a.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/pancreas-tipo-1-en-resonancia.webp', ancho: 472, alto: 442,
      alt: 'Cuatro cortes de abdomen por resonancia magnética en dos filas, con el páncreas pintado de rojo; el de la primera fila es más delgado.',
      pie: 'Dos páncreas vistos por resonancia y pintados de rojo. La primera fila es de un joven de trece años con dos meses de diabetes tipo 1; la segunda, de uno de quince sin enfermedad del páncreas. El primero es más pequeño y delgado. Las dos columnas comparan el trazado hecho a mano con el de un programa. Es un ejemplo: con esta imagen no se diagnostica el tipo de diabetes.',
      credito: { fuente: 'Roger R, Hilmes MA, Williams JM, et al. BMC Med Imaging. 2022;22:5, figura 1', url: 'https://doi.org/10.1186/s12880-021-00729-7', licencia: 'CC BY 4.0', cambios: 'Recorte de los cortes de resonancia.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si a una persona con diabetes tipo 2 le formulan insulina, ¿su diabetes se convirtió en tipo 1?',
      respuesta: 'No. El tipo depende de la causa, no del tratamiento. En la tipo 2, muchas personas necesitan insulina con los años porque sus células beta producen cada vez menos.',
    },
    {
      pregunta: 'Una persona con diabetes tipo 1 no va a comer porque tiene vómito. ¿Puede suspender toda la insulina?',
      respuesta: 'No. Aunque no coma, necesita insulina basal: sin ella el hígado sigue soltando glucosa y aparecen cetonas. Lo verás en las secciones 1 y 4.',
    },
  ],
  objetivos: [
    'Explicar por qué la insulina es vital en la diabetes tipo 1 y complementaria en buena parte de la tipo 2.',
    'Reconocer los datos que hacen dudar del tipo de diabetes en un adulto.',
    'Distinguir los tres trabajos de la insulina: basal, de comida y de corrección.',
    'Nombrar los errores que hacen de la insulina un medicamento de alto riesgo y cómo detenerlos en la farmacia.',
  ],
  conceptos: [
    { icono: 'Activity', termino: 'Célula beta', definicion: 'La célula del islote pancreático que fabrica insulina. En la diabetes tipo 1 la destruyen las propias defensas; en la tipo 2 se va deteriorando con los años.' },
    { icono: 'Clock', termino: 'Insulina basal', definicion: 'La que se necesita a toda hora, aun sin comer. Frena la glucosa que fabrica el hígado y evita que aparezcan cetonas.' },
    { icono: 'Wheat', termino: 'Insulina de comida', definicion: 'La que cubre los carbohidratos de cada comida. También se llama prandial o bolo.' },
    { icono: 'Flame', termino: 'Cetoacidosis diabética', definicion: 'Una urgencia: sin insulina suficiente el cuerpo quema grasa, se acumulan cetonas y la sangre se vuelve ácida. Puede instalarse en horas o pocos días.' },
    { icono: 'TestTube', termino: 'Péptido C', definicion: 'Un fragmento que el páncreas libera junto con su propia insulina. Medirlo dice cuánta produce todavía la persona, aunque ya se esté inyectando.' },
  ],
  mapa: {
    centro: 'Insulina: ¿para qué la necesita esta persona?',
    ramas: [
      { titulo: 'Diabetes tipo 1', icono: 'ShieldCheck', nodos: ['Las defensas dañan las células beta', 'La insulina reemplaza lo que falta y no se suspende', 'Lleva basal, comida y corrección'] },
      { titulo: 'Diabetes tipo 2', icono: 'LineChart', nodos: ['Las células beta se deterioran con los años', 'Cuando hace falta, se empieza por la basal', 'Se conserva la mayoría de los otros medicamentos'] },
      { titulo: 'Diagnóstico en duda', icono: 'Search', nodos: ['Menos de 35 años, delgadez o pérdida de peso', 'Glucosa muy alta o cetoacidosis', 'Se aclara con anticuerpos y péptido C'] },
      { titulo: 'Alto riesgo', icono: 'AlertTriangle', nodos: ['Comer menos después de inyectarse', 'Tomar la pluma equivocada', 'Marcar una dosis que no era'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cuando el cuerpo se queda sin insulina',
      parrafos: [
        'Empecemos por Mariana. En la diabetes tipo 1, las defensas del propio cuerpo dañan las células beta, que son las que fabrican insulina. El resultado suele ser una falta grave de esta hormona [1]. No es que la insulina de Mariana trabaje mal. Es que casi no hay.',
        'Para entender lo que eso significa, piensa en lo que hace la insulina cuando nadie la nota. Mientras duermes, el hígado suelta glucosa para alimentar al cerebro. La insulina le pone un límite. Además impide que la grasa se convierta en cetonas sin control. **Si la insulina desaparece, se sueltan los dos frenos a la vez.** Sube la glucosa y suben las cetonas.',
        'Eso es la cetoacidosis diabética. Los síntomas pueden aparecer en cuestión de horas o en unos pocos días, y dejar de ponerse la insulina es una de sus causas más frecuentes [2]. Un fin de semana alcanza y sobra.',
        'Antes de 1922, una persona con este diagnóstico vivía apenas unos meses. Ese año empezaron a usarse los primeros extractos de páncreas de animales, y la enfermedad dejó de ser una sentencia [1]. Por eso, para Mariana la insulina no es un tratamiento más. Reemplaza algo sin lo cual no se vive.',
      ],
    },
    {
      titulo: 'Catorce años después, en la diabetes tipo 2',
      parrafos: [
        'Lo de don Gustavo es distinto. Su páncreas todavía fabrica insulina. El problema es que el cuerpo le responde poco, y las células beta se han ido deteriorando con los años. Ni la dieta, ni el ejercicio, ni los medicamentos que tenemos logran detener del todo ese deterioro. Por eso muchas personas necesitan combinar fármacos, y algunas terminan necesitando insulina [3].',
        'Conviene contárselo así, porque don Gustavo cree que lo están castigando. Piensa que llegó a la aguja por comerse los buñuelos de diciembre. **Necesitar insulina no es haber fallado: es una etapa posible de la enfermedad.** Esa frase, dicha con calma, cambia la disposición de quien se va a inyectar por primera vez.',
        'En la diabetes tipo 2 se prefiere empezar con insulina basal, porque es fácil de manejar y frena la glucosa que fabrica el hígado durante la noche. Hoy, además, casi siempre llega después de haber usado un medicamento de la familia del GLP-1 [3]. La mayoría de los otros fármacos se conserva. La sulfonilurea, en cambio, se suspende, porque sumada a la insulina produce más hipoglucemias [3].',
        '¿Y si don Gustavo deja la pluma en la casa hasta el lunes? La glucosa le va a subir y eso no conviene. Pero su propia insulina, aunque poca, suele alcanzar para contener las cetonas. No es un permiso: es la diferencia entre un descuido y una urgencia. Con una infección o una enfermedad fuerte, también en la tipo 2 puede haber cetoacidosis [2].',
      ],
    },
    {
      titulo: 'Las etiquetas también se equivocan',
      parrafos: [
        'Detrás de ellos llega Patricia. Tiene treinta y ocho años, es delgada y lleva seis meses con el diagnóstico de diabetes tipo 2. Toma metformina y un segundo medicamento, y los toma bien. Aun así ha bajado siete kilos sin proponérselo y se levanta cuatro veces por la noche a orinar. Algo no encaja.',
        'Este desajuste es más común de lo que se cree. De las personas que desarrollan diabetes tipo 1 después de los treinta años, más del cuarenta por ciento recibe al principio tratamiento como si fuera tipo 2 [1]. La razón es simple: nos enseñaron que la tipo 1 es cosa de niños, y puede empezar a cualquier edad.',
        'Ningún dato aislado lo confirma, pero varios juntos pesan. Los que más orientan son tener menos de treinta y cinco años al diagnóstico, un índice de masa corporal menor de veinticinco y haber perdido peso sin buscarlo. También una cetoacidosis o una glucosa mayor de 360 mg/dL al comienzo [1]. Que haya diabetes en la familia, en cambio, ayuda poco a distinguir.',
        'La duda se aclara con exámenes. Se buscan anticuerpos contra el islote y, en algunos casos, se mide el **péptido C**, que revela cuánta insulina propia queda [1]. Eso lo pide el médico. Lo tuyo es darte cuenta y no dejar que Patricia se vaya con otra caja y seis meses más de espera. La remites hoy, con los datos por escrito. Y le adviertes que consulte de urgencia si aparecen vómito, dolor abdominal o una respiración muy profunda.',
      ],
    },
    {
      titulo: 'Tres trabajos para una sola hormona',
      parrafos: [
        'El páncreas sano hace dos cosas. Suelta un hilo de insulina todo el día y, cuando comes, agrega un chorro. El tratamiento intenta copiarlo con inyecciones, y de ahí salen tres trabajos.',
        'El primero es el **basal**: contener la glucosa del hígado y las cetonas entre comidas y durante la noche. El segundo es el de **comida**: cubrir los carbohidratos del almuerzo o la cena. El tercero es el de **corrección**: bajar una glucosa que ya está alta [1]. Una sola insulina no los hace todos bien, y por eso hay insulinas lentas y rápidas [4].',
        'Quien vive con diabetes tipo 1 necesita los tres. Lo recomendado para la mayoría son varias inyecciones al día, o una bomba, que se acercan a lo que haría el páncreas [1]. Mariana, entonces, no debería salir con una sola pluma. Si su fórmula trae glargina y nada más, falta la mitad de la historia, y eso amerita una llamada antes de que se vaya.',
        'A don Gustavo, por ahora, le basta la basal. Su páncreas todavía ayuda con las comidas. Si un día deja de alcanzar, se podrá agregar algo más. Fíjate en lo que acabas de hacer: con la misma caja en la mano, una fórmula estaba completa y la otra no.',
      ],
    },
    {
      titulo: 'Por qué se dispensa con otro cuidado',
      parrafos: [
        'La insulina salva vidas y también puede quitarlas si la dosis no era. En Estados Unidos se estudiaron las consultas a urgencias por hipoglucemia o por errores con insulina entre 2007 y 2011. Fueron cerca de noventa y ocho mil al año, y casi tres de cada diez terminaron en hospitalización [5].',
        'Lo más útil del estudio es saber qué había pasado, cuando quedó anotado. Lo primero fue la comida: la persona se inyectó y luego comió menos o no comió. Lo segundo fue ponerse la insulina que no era. Lo tercero, una dosis equivocada. **La confusión típica es inyectarse la rápida creyendo que era la lenta** [5]. Cincuenta unidades de una basal son una dosis posible. Cincuenta de una rápida, sin comida, son una emergencia.',
        'Son errores que se pueden atajar en el mostrador. Un análisis hecho con farmacias comunitarias estimó cuánto baja el riesgo de que un medicamento peligroso llegue equivocado a la casa. Conversar con la persona lo reduce entre 27 y 68 %. Abrir la bolsa delante de ella, un 56 % [6]. No cuesta nada.',
        'Haz la prueba con don Gustavo. Saca la pluma, pídele que te lea el nombre y que te diga cuántas unidades va a marcar y a qué hora. Si duda en alguna de las tres respuestas, encontraste el error antes de que ocurriera.',
      ],
    },
    {
      titulo: 'Lo que viene en la unidad',
      parrafos: [
        'Con este mapa, las otras siete clases tienen dónde apoyarse. Primero verás los tipos de insulina: cuándo empieza cada una, cuándo pega más fuerte y cuándo se acaba. Ese tiempo explica casi todo lo demás [4].',
        'Luego nos quedamos con personas como don Gustavo, para aprender a empezar y a subir una basal. Después volvemos con quienes viven como Mariana, y ahí entran los carbohidratos, las bombas y los sistemas automatizados. Seguiremos con la técnica de inyección, los sensores de glucosa y la hipoglucemia. Cerramos con un caso completo.',
        'Ya puedes responder en el mostrador. A Mariana le dices que la insulina viaja con ella, siempre, junto con algo dulce y su glucómetro. No hay fin de semana sin insulina en la diabetes tipo 1. A don Gustavo le explicas que también se la lleve, porque saltársela le sube la glucosa. Y le muestras cómo guardarla para que no se le dañe en el camino. En ninguno de los dos casos cambiaste una dosis. Cambiaste lo que cada uno entendió [1,3].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'Qué pasa cuando falta la insulina',
      alt: 'Esquema: la falta de insulina afecta el hígado, la grasa y el músculo, y termina en glucosa alta y cetonas.',
      origen: 'Falta de insulina',
      nodos: [
        { dibujo: 'higado', titulo: 'Hígado', efecto: 'Suelta glucosa sin freno', texto: 'La produce aunque la persona no haya comido. Por eso la glucosa sube en ayunas.', tono: 'alerta' },
        { dibujo: 'grasa', titulo: 'Grasa', efecto: 'Se descompone y da cetonas', texto: 'El hígado las fabrica a partir de esa grasa. En exceso, vuelven ácida la sangre.', tono: 'alto' },
        { dibujo: 'musculo', titulo: 'Músculo', efecto: 'Deja de recibir glucosa', texto: 'Hay azúcar de sobra en la sangre, pero no entra. La persona adelgaza y se cansa.', tono: 'alerta' },
      ],
      resultado: 'Glucosa alta, cetonas y pérdida de peso',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'La insulina en la diabetes tipo 1 y en la tipo 2',
      alt: 'Tabla que compara el papel de la insulina en la diabetes tipo 1 y tipo 2.',
      columnas: ['Pregunta', 'Diabetes tipo 1', 'Diabetes tipo 2'],
      filas: [
        ['¿Qué falta?', 'Casi toda la insulina: las defensas dañaron las células beta', 'Falta una parte, y el cuerpo responde poco a la que hay'],
        ['¿Cuándo se usa?', 'Desde el diagnóstico y de por vida', 'Cuando los otros medicamentos no alcanzan o la situación es grave'],
        ['¿Con qué se empieza?', 'Basal más insulina de comida, o una bomba', 'Basal sola'],
        ['¿Qué pasa con los otros fármacos?', 'No reemplazan la insulina', 'Se conserva la mayoría; se suspende la sulfonilurea'],
        ['¿Y si se suspende de golpe?', 'Riesgo de cetoacidosis en horas o pocos días', 'Sube la glucosa; hay cetoacidosis con menos frecuencia, sobre todo si hay otra enfermedad'],
      ],
      fuente: 'Consensos ADA/EASD de diabetes tipo 1 de 2021 y de tipo 2 de 2026; consenso de crisis hiperglucémicas de 2024.',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Qué había pasado antes de la urgencia',
      alt: 'Gráfico de barras: problema con la comida 45,9 %, insulina equivocada 22,1 % y dosis equivocada 12,2 %.',
      eje: 'Porcentaje de las visitas en las que se anotó la causa',
      barras: [
        { etiqueta: 'Problema con la comida', valor: 45.9, rotulo: '45,9 %', tono: 'alto' },
        { etiqueta: 'Se puso la insulina que no era', valor: 22.1, rotulo: '22,1 %', tono: 'alerta' },
        { etiqueta: 'Dosis o unidades equivocadas', valor: 12.2, rotulo: '12,2 %', tono: 'alerta' },
      ],
      nota: 'La causa solo quedó escrita en cerca de una de cada cinco visitas, así que sirve para saber qué preguntar, no para calcular riesgos. Son datos de Estados Unidos, de 2007 a 2011.',
      fuente: 'Geller et al., 2014.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'En la diabetes tipo 1, la basal no se suspende',
      texto: 'Ni por ayuno, ni por vómito, ni por un paseo. Si la persona está enferma o no puede comer, hay que ajustar con su equipo y vigilar glucosa y cetonas, pero no quedarse sin insulina.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Por qué olvidar la insulina dos días suele ser más grave en Mariana que en don Gustavo?',
      opciones: [
        { texto: 'Porque ella es más joven y consume más glucosa', correcta: false, retro: 'La edad no es lo que decide. Decide cuánta insulina propia queda para contener las cetonas.' },
        { texto: 'Porque ella casi no produce insulina propia', correcta: true, retro: 'Así es. Sin insulina propia no hay freno para las cetonas, y la cetoacidosis puede llegar en horas o pocos días.' },
        { texto: 'Porque la glargina dura menos en la diabetes tipo 1', correcta: false, retro: 'La insulina es la misma. Lo que cambia es que él todavía tiene una reserva propia y ella no.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Qué conjunto de datos te haría dudar de una diabetes tipo 2?',
      opciones: [
        { texto: 'Adulto delgado, con pérdida de peso y glucosa muy alta', correcta: true, retro: 'Correcto. Peso bajo, pérdida de peso sin buscarla y glucosa mayor de 360 mg/dL orientan hacia tipo 1.' },
        { texto: 'Adulto con obesidad, hipertensión y glucosa de 150 mg/dL', correcta: false, retro: 'Ese cuadro es el habitual de la tipo 2: hay sobrepeso, no hay pérdida de peso y la glucosa no es tan alta.' },
        { texto: 'Adulto que tiene un hermano y una tía con diabetes', correcta: false, retro: 'La historia familiar ayuda poco a distinguir un tipo del otro.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Mira cómo empieza una diabetes tipo 1',
      texto: 'Un caso del sitio para practicar el reconocimiento: síntomas, datos que orientan y qué hacer desde la farmacia.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/diabetes-tipo-1',
    },
    {
      titulo: 'Mide cuánto sabes antes de seguir',
      texto: 'Haz el examen de diabetes tipo 2 y vuelve a él cuando termines la unidad: vas a notar la diferencia.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-de-diabetes-tipo-2',
    },
  ],
  ejemploResuelto: {
    titulo: 'Leer una fórmula de insulina por primera vez',
    enunciado: 'Álvaro tiene 27 años. Trae su primera fórmula: insulina glargina de 100 unidades por mililitro, 12 unidades cada noche. Te cuenta que estuvo hospitalizado la semana pasada por cetoacidosis. La fórmula no trae nada más.',
    pasos: [
      { titulo: 'Pregunta el diagnóstico', accion: 'Le pides que te cuente qué le dijeron. Responde: «diabetes tipo 1».', porque: 'El tipo de diabetes decide si una sola insulina alcanza. La fórmula no siempre lo dice.' },
      { titulo: 'Compara con los tres trabajos', accion: 'Revisas: hay basal, pero no hay insulina de comida ni forma de corregir.', porque: 'En la diabetes tipo 1 se necesitan los tres. Que falte uno puede ser un olvido al transcribir la fórmula.' },
      { titulo: 'Busca lo que lo pone en riesgo', accion: 'Preguntas si tiene glucómetro, tiras y algo dulce a la mano, y si sabe reconocer una hipoglucemia.', porque: 'Va a la casa con un medicamento de alto riesgo y muy poca experiencia.' },
      { titulo: 'Llama y deja por escrito', accion: 'Llamas al servicio que lo dio de alta: «Tipo 1 reciente, con cetoacidosis; trae solo basal. ¿Falta la insulina de las comidas?».', porque: 'Es un dato concreto y una pregunta cerrada. Quien formula puede resolverla en un minuto.' },
      { titulo: 'No lo dejes sin basal', accion: 'Mientras responden, le entregas la glargina formulada y le explicas que no la suspenda por ninguna razón.', porque: 'La omisión de insulina es una causa conocida de cetoacidosis, y él ya tuvo una.' },
    ],
    conclusion: 'La dosis de la glargina podía estar bien. Lo que faltaba era otra insulina, y solo se nota si preguntas para qué sirve cada una.',
  },
  practica: {
    titulo: 'Tres personas, una nevera de insulinas', objetivo: [1, 3, 4],
    enunciado: 'Atiendes a tres personas seguidas. Yolanda, de 66 años, tiene diabetes tipo 2 y le agregaron insulina basal; sigue tomando glibenclamida y metformina. Mateo, de 22, tiene diabetes tipo 1, amaneció con vómito y te dice que hoy no se va a inyectar porque no piensa comer. Rubiela usa una pluma lenta y una rápida, y las guarda juntas en la misma bolsa.',
    preguntas: [
      '¿Qué medicamento de Yolanda hay que revisar y por qué?',
      '¿Qué le dices a Mateo antes de que se vaya?',
      '¿Qué error puede cometer Rubiela y cómo lo previenes?',
    ],
    pistas: [
      'En la diabetes tipo 2, al empezar insulina se conservan casi todos los medicamentos. Hay uno que no.',
      'Piensa en lo que hace la insulina basal cuando la persona no come.',
      'Recuerda cuál es la confusión más frecuente entre dos plumas.',
    ],
    solucion: [
      'Yolanda: la glibenclamida. Una sulfonilurea sumada a la insulina aumenta el riesgo de hipoglucemia, y el consenso recomienda suspenderla al empezar la insulina. La metformina se conserva. Tú lo avisas; el cambio lo hace quien formula.',
      'Mateo: que no suspenda la basal, aunque no coma. Con vómito debe medir glucosa y cetonas y hablar hoy mismo con su equipo. Si no logra tolerar líquidos, le duele el abdomen o respira muy profundo, va a urgencias.',
      'Rubiela: ponerse la rápida creyendo que es la lenta. Le propones guardarlas en lugares distintos, marcar una con una cinta y leer el nombre en voz alta antes de cada inyección.',
    ],
  },
  caso: {
    titulo: 'El adulto que no responde', objetivo: [2],
    contexto: 'Iván tiene 33 años y mide 1,75 m; pesa 64 kg. Le diagnosticaron diabetes tipo 2 hace cuatro meses, con una glucosa de 390 mg/dL. Toma metformina y sitagliptina sin olvidar dosis. Ha perdido seis kilos y su glucosa en ayunas sigue en 280 mg/dL. Hoy no tiene vómito ni dolor abdominal. Quiere saber si puede tomarse una metformina más.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le sugieres subir la metformina y volver en un mes', correcta: false, retro: 'Perdió peso con el tratamiento bien tomado y su glucosa sigue muy alta. Un mes de espera puede terminar en cetoacidosis.' },
      { texto: 'Le explicas que la metformina tarda y que debe tener paciencia', correcta: false, retro: 'Cuatro meses es tiempo de sobra para ver efecto. El problema no es la paciencia.' },
      { texto: 'Lo remites hoy, por posible diabetes tipo 1 mal clasificada', correcta: true, retro: 'Correcto. Es joven, delgado, perdió peso y debutó con glucosa mayor de 360 mg/dL. Necesita que revisen el diagnóstico y, probablemente, insulina.' },
      { texto: 'Le vendes una insulina basal para que empiece esta noche', correcta: false, retro: 'Puede necesitarla, pero no sin valoración ni fórmula. Lo tuyo es que lo vean hoy.' },
    ],
  },
  errores: [
    { error: '«Me pusieron insulina porque me porté mal».', correccion: 'La diabetes tipo 2 avanza aunque la persona se cuide. La insulina es una etapa posible del tratamiento, no un castigo.' },
    { error: 'Creer que la diabetes tipo 1 solo empieza en la infancia.', correccion: 'Puede empezar a cualquier edad. En adultos, muchas veces se trata primero como tipo 2.' },
    { error: 'Suspender toda la insulina el día que no se come.', correccion: 'En la diabetes tipo 1, la basal se necesita aunque no haya comida. Sin ella aparecen cetonas.' },
    { error: 'Entregar la bolsa cerrada porque «ya la conoce».', correccion: 'Abrirla y leer juntos el nombre de la insulina atrapa el error antes de que llegue a la casa.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos frenos se pierden cuando falta la insulina?', respuesta: 'El que limita la glucosa que suelta el hígado y el que impide que la grasa se convierta en cetonas sin control.' },
    { objetivo: 1, pregunta: '¿Por qué una persona con diabetes tipo 2 puede terminar necesitando insulina?', respuesta: 'Porque sus células beta se deterioran con los años y los demás medicamentos no logran detener del todo ese proceso.' },
    { objetivo: 2, pregunta: '¿Qué examen muestra cuánta insulina propia le queda a alguien que ya se inyecta?', respuesta: 'El péptido C, porque el páncreas lo libera junto con su propia insulina y no viene en la inyectada.' },
    { objetivo: 3, pregunta: '¿Cuáles son los tres trabajos de la insulina?', respuesta: 'El basal, a toda hora; el de comida, para los carbohidratos; y el de corrección, para bajar una glucosa que ya está alta.' },
    { objetivo: 4, pregunta: '¿Cuál es la confusión de plumas más frecuente y por qué es tan peligrosa?', respuesta: 'Inyectarse la rápida creyendo que es la lenta. La dosis de una basal, puesta como rápida y sin comer, puede causar una hipoglucemia grave.' },
  ],
  resumen: [
    'En la diabetes tipo 1 la insulina reemplaza lo que el cuerpo ya no fabrica: sin ella hay riesgo de cetoacidosis en horas o pocos días.',
    'En la tipo 2 puede hacer falta con los años; se empieza por la basal y no es un castigo.',
    'Un adulto joven, delgado, que pierde peso y no responde a las tabletas puede tener diabetes tipo 1.',
    'La insulina hace tres trabajos: basal, de comida y de corrección.',
    'Abrir la bolsa, leer el nombre y repetir la dosis detiene los errores más comunes.',
  ],
  referencias: [T1D, CRISIS, T2D26, HIRSCH, GELLER, COHEN],
  keywords: ['insulina en diabetes tipo 1', 'insulina en diabetes tipo 2', 'insulina basal', 'péptido C', 'diabetes tipo 1 en adultos', 'medicamentos de alto riesgo', 'químico farmacéutico'],
};
