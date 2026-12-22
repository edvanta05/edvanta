/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed Central:
 *   texto completo: Hirsch 2020 (tiempos de acción, mezclas y concentraciones),
 *     Mehta 2021, consensos ADA/EASD de tipo 1 (2021) y de tipo 2 (2026),
 *     Geller 2021 (confusión entre insulinas), Asai 2022 y Jacquemier 2023.
 *
 * No se pudieron abrir las fichas técnicas de cada marca. Los tiempos son los
 * de las tablas 1 y 2 de Hirsch 2020; la nota de Mehta coincide en la duración
 * de las basales. La disponibilidad en Colombia no se verificó y no se afirma.
 *
 * Cálculos propios: 40 unidades ocupan 0,40 mL en U-100, 0,20 mL en U-200 y
 * 0,133 mL en U-300; 24 unidades de una 70/30 son 16,8 de NPH y 7,2 de regular.
 */
import { HIRSCH, T1D, MEHTA, T2D26, MIXUP } from './fuentes.mjs';

export default {
  titulo: 'Tipos de insulina y perfiles de acción: rápidas, regular, NPH, basales y premezcladas',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. Hoy vamos a abrir la nevera de las insulinas. Hay transparentes y turbias, de unas pocas horas y de casi dos días, de cien unidades por mililitro y de trescientas. Por fuera se parecen mucho. Por dentro, lo que cambia es el reloj.' },
  objetivo: 'El objetivo de esta clase es que mires el nombre de una insulina y sepas decir cuándo empieza, cuándo tiene su pico, cuánto dura y qué tan cerca de la comida se aplica.',
  gancho: {
    titulo: 'La sopa que no alcanzó a servirse',
    texto: 'Seis y cuarto de la tarde. Doña Teresa, de setenta y un años, se inyecta y pone a calentar la sopa. Lleva veinte años con insulina regular y tiene su rutina medida: se aplica, espera cuarenta minutos y se sienta a comer. Hoy hizo exactamente lo mismo. Pero faltando cinco para las siete su hija la encontró sudando, pálida y con una glucosa de 54 mg/dL. La sopa seguía en la estufa. En la bolsa de la farmacia hay una pluma nueva: insulina lispro. Las unidades son las mismas de siempre. ¿Qué fue lo que cambió?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Cuatro personas del servicio farmacéutico verifican cajas de medicamentos con un lector y una tableta, frente a los estantes.',
      pie: 'Dos insulinas distintas pueden llegar en cajas muy parecidas. El nombre se lee completo.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/cristal-de-insulina-en-su-granulo.webp', ancho: 793, alto: 383,
      alt: 'Dos imágenes de microscopía electrónica en gris: a la izquierda, un núcleo de líneas paralelas; a la derecha, un gránulo redondo con centro oscuro.',
      pie: 'Así guarda la insulina una célula beta. A la izquierda, el centro del gránulo: las líneas paralelas son insulina ordenada en forma de cristal. A la derecha, el gránulo entero con su membrana. Las barras negras miden cien nanómetros. Son células de ratón cultivadas en laboratorio, no de una persona. Sirve para ver que la insulina tiende a agruparse, igual que en el frasco.',
      credito: { fuente: 'Asai S, Moravcová J, Žáková L, et al. Open Biol. 2022;12(12):220322, figura 4', url: 'https://doi.org/10.1098/rsob.220322', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/insulina-en-la-grasa-tres-horas.webp', ancho: 705, alto: 422,
      alt: 'Cortes de piel humana en tomografía de alta resolución, antes y después de infundir insulina; el líquido aparece en verde entre lóbulos de grasa.',
      pie: 'Un trozo de piel del abdomen, donado después de una cirugía, visto por dentro. Primera columna: antes de la insulina. Segunda: después de tres horas de infusión con una bomba. Tercera: la misma imagen, con el líquido pintado de verde. La insulina aspart no queda en una bolita: se riega por los tabiques de la grasa. Es tejido fuera del cuerpo, sin sangre que la recoja.',
      credito: { fuente: 'Jacquemier P, Retory Y, Virbel-Fleischman C, et al. Sci Rep. 2023;13:20052, figura 3', url: 'https://doi.org/10.1038/s41598-023-46993-1', licencia: 'CC BY 4.0', cambios: 'Recorte: dos primeras filas.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Una insulina se ve turbia y otra transparente. ¿La turbia está dañada?',
      respuesta: 'Depende de cuál sea. La NPH y varias premezcladas son turbias por naturaleza y hay que mezclarlas antes de usar. Una glargina o una rápida turbia, en cambio, no se usa.',
    },
    {
      pregunta: '¿Veinte unidades de una insulina concentrada bajan más la glucosa que veinte de una U-100?',
      respuesta: 'La unidad es la misma: la concentrada solo ocupa menos volumen. Pero no todas se intercambian una a una. Lo verás en la sección 6.',
    },
  ],
  objetivos: [
    'Explicar por qué unas insulinas actúan en minutos y otras en horas.',
    'Decir con cuánta anticipación a la comida se aplica una insulina regular y una rápida.',
    'Reconocer lo que tienen de particular la NPH y las premezcladas.',
    'Comparar la duración de las insulinas basales.',
    'Interpretar U-100, U-200 y U-300 sin confundir unidades con mililitros.',
  ],
  conceptos: [
    { icono: 'Boxes', termino: 'Hexámero', definicion: 'Seis moléculas de insulina agarradas entre sí. Así viene en muchos frascos. Para pasar a la sangre se tiene que separar.' },
    { icono: 'LineChart', termino: 'Perfil de acción', definicion: 'El reloj de una insulina: cuándo empieza a bajar la glucosa, cuándo tiene el mayor efecto y cuándo se acaba.' },
    { icono: 'Shuffle', termino: 'Análogo de insulina', definicion: 'Una insulina a la que se le cambió algún aminoácido o se le pegó una cola de grasa para volverla más rápida o más lenta. Baja la glucosa igual que la humana.' },
    { icono: 'Waves', termino: 'Suspensión', definicion: 'Un líquido con partículas que se asientan. La NPH lo es: hay que moverla con suavidad antes de cada dosis para que quede pareja.' },
    { icono: 'Beaker', termino: 'Concentración', definicion: 'Cuántas unidades caben en un mililitro. U-100 significa cien unidades por mililitro; U-300, trescientas.' },
  ],
  mapa: {
    centro: 'El reloj de cada insulina',
    ramas: [
      { titulo: 'Para la comida', icono: 'Wheat', nodos: ['Regular: de 30 a 60 minutos antes', 'Rápidas: unos 15 minutos antes', 'Ultrarrápida: al empezar a comer'] },
      { titulo: 'Intermedia', icono: 'Waves', nodos: ['NPH: turbia, se mezcla antes de usar', 'Tiene pico entre 2 y 8 horas'] },
      { titulo: 'Basales largas', icono: 'Clock', nodos: ['Glargina U-100: 24 horas', 'Glargina U-300: más de 30', 'Degludec: unas 42'] },
      { titulo: 'Premezcladas', icono: 'Layers', nodos: ['Traen basal y comida en una sola pluma', 'Piden horarios y comidas parejas'] },
      { titulo: 'Concentración', icono: 'Beaker', nodos: ['La dosis va en unidades, nunca en mililitros', 'U-300 no equivale uno a uno a U-100'] },
    ],
  },
  secciones: [
    {
      titulo: 'Por qué una inyección no actúa de inmediato',
      parrafos: [
        'Piensa en un terrón de azúcar y en una cucharadita de azúcar suelta. Es el mismo azúcar, pero el terrón se demora más en disolverse. Con la insulina pasa algo parecido.',
        'En el frasco, las moléculas de insulina humana se agarran de seis en seis. A ese grupo se le llama **hexámero**. Debajo de la piel tiene que separarse, porque a la sangre solo pasan moléculas sueltas o, quizá, en parejas. Mientras más fuerte sea el agarre, más demora el efecto y más dura [1].',
        'Ahí está el secreto de toda esta clase. Quienes diseñan insulinas no cambiaron lo que hace la hormona. **Cambiaron la velocidad con la que se suelta.** Si se debilita el agarre, sale una insulina rápida. Si se refuerza, o si se hace que el líquido se asiente bajo la piel, sale una lenta.',
        'El reloj, además, no es idéntico en todo el mundo ni todos los días. Lo mueven el ejercicio, el calor, el sitio de la inyección y los bultos que deja inyectarse siempre en el mismo punto [1]. Por eso los tiempos que vas a oír son rangos y no una hora exacta.',
      ],
    },
    {
      titulo: 'Las de la comida: la regular y las rápidas',
      parrafos: [
        'La insulina **regular** es la humana, sin modificar. Empieza entre media hora y una hora después de aplicarla, tiene su pico entre las dos y las cuatro horas, y dura de cinco a ocho. Como arranca despacio, se aplica entre treinta y sesenta minutos antes de comer [1].',
        'Las **rápidas** son lispro, aspart y glulisina. Se les cambió un aminoácido o dos y con eso se separan antes. Empiezan alrededor de los quince minutos y suelen acabarse hacia las cinco horas [1]. En general se recomienda aplicarlas unos quince minutos antes de comer [2].',
        'Existe también una aspart de acción más rápida, que se puede poner al empezar la comida o hasta veinte minutos después [1]. Baja mejor la glucosa que sigue al plato, aunque no ha demostrado reducir más la HbA1c ni las hipoglucemias que las otras rápidas [2].',
        'Ya se ve venir lo de doña Teresa. Su rutina era perfecta para la insulina regular. Con la lispro, los cuarenta minutos de espera la dejaron con la insulina trabajando y el estómago vacío. **La dosis era correcta y el horario no.** Nadie le contó que con la pluma nueva la sopa tenía que estar servida.',
      ],
    },
    {
      titulo: 'La NPH, que se ve como leche aguada',
      parrafos: [
        'La NPH lleva en las farmacias desde 1950. Es insulina humana unida a una proteína, la protamina, que forma cristales diminutos y la vuelve lenta. Empieza entre una y dos horas, tiene el pico entre las dos y las ocho, y dura de catorce a veinticuatro [1].',
        'Ese pico es su virtud y su problema. Si alguien se la aplica a las nueve de la noche, el mayor efecto puede caer a la madrugada, justo cuando duerme y no come. De ahí que las basales modernas causen menos hipoglucemias, sobre todo nocturnas, y que hoy se prefieran para empezar en la diabetes tipo 2 [3]. La NPH sigue siendo una opción válida, y mucha gente la usa bien.',
        'Como los cristales se van al fondo, hay que volver a mezclarla antes de cada dosis. Se rueda con suavidad entre las manos, de doce a quince veces, hasta que quede pareja [1]. No se agita como un jugo. Si la persona se salta este paso, un día se inyecta más insulina y otro día menos, con las mismas unidades marcadas.',
        'Pregúntalo así: «¿Me muestra cómo la prepara?». Con esa pregunta sale en treinta segundos lo que en una charla de diez minutos no aparece.',
      ],
    },
    {
      titulo: 'Las basales: un día, un día y medio, casi dos',
      parrafos: [
        'Las basales modernas quieren parecerse a un hilo de agua constante: sin pico marcado y con efecto largo. Cada una lo logra a su manera.',
        'La **glargina** viene en un líquido ácido y transparente. Al entrar bajo la piel, que es neutra, se asienta en partículas muy finas que se van soltando durante unas veinticuatro horas. La versión de trescientas unidades por mililitro forma un depósito más compacto y pasa de las treinta [1,4].',
        'La **detemir** y la **degludec** llevan una cola de grasa que se pega a la albúmina, la proteína más abundante de la sangre. La detemir dura menos, y hay quien la necesita dos veces al día. La degludec forma cadenas largas bajo la piel y su efecto llega a unas cuarenta y dos horas [1].',
        'Durar tanto tiene un lado bueno: la hora de la degludec se puede mover, siempre que pasen al menos ocho horas entre dosis [4]. Y tiene uno que se olvida. Si la persona va a una cirugía en ayunas o cambia de basal, la insulina de ayer sigue trabajando hoy [1].',
        'Ya existe una basal semanal, la icodec, aprobada en Estados Unidos y en Europa [3]. Es una sola inyección cada siete días. Quien la dispense tendrá que repetir esa frase varias veces: una vez por semana, no una vez al día.',
      ],
    },
    {
      titulo: 'Dos insulinas en una sola pluma',
      parrafos: [
        'Las premezcladas traen una parte lenta y una rápida en el mismo cartucho. La más conocida es la humana setenta treinta: siete partes de NPH por tres de regular. Como lleva regular, se aplica de treinta a cuarenta y cinco minutos antes de comer [1]. Las que se hacen con análogos se pueden poner más cerca del plato.',
        'Ahorran inyecciones y evitan errores al mezclar en casa. Lo que se pierde es libertad. Si subes la dosis para corregir el ayuno, también sube la insulina de la comida, porque **las dos partes van amarradas**. Por eso funcionan mejor en quien come más o menos lo mismo y a la misma hora todos los días [1].',
        'Piensa en quien vende empanadas y a veces almuerza a las doce y a veces a las tres. Una premezclada en la mañana le puede jugar una mala pasada. No es que la fórmula esté mal escrita. Es que nadie le preguntó por su horario, y tú sí puedes hacerlo.',
        'Hay un detalle más: casi todas las premezcladas tienen parte turbia. Se ruedan igual que la NPH. La excepción es la que combina degludec con aspart, que no lleva protamina [1].',
      ],
    },
    {
      titulo: 'U-100, U-200, U-300: la misma unidad en menos líquido',
      parrafos: [
        'La U con un número dice cuántas unidades hay en un mililitro. Cuarenta unidades ocupan 0,4 mililitros en una insulina de cien, y la mitad en una de doscientas. Inyectar menos líquido molesta menos cuando la dosis es alta. **La persona siempre marca unidades; la pluma se encarga del volumen.**',
        'Ahora viene la parte delicada. La lispro y la degludec de doscientas se comportan igual que sus versiones de cien, y se cambian unidad por unidad. La glargina de trescientas, no. En los estudios, las personas con diabetes tipo 2 necesitaron cerca de un doce por ciento más de unidades que con la de cien. Al hacer el camino contrario se recomienda bajar hasta un veinte por ciento, para no provocar hipoglucemias [1].',
        'De aquí sale una regla de seguridad que no tiene excepciones en el mostrador: no se saca insulina de una pluma concentrada con una jeringa. La jeringa de insulina está marcada para cien unidades por mililitro. Llenada hasta la raya de veinte con una de trescientas, llevaría sesenta.',
        'Y volvemos a la sopa. A doña Teresa le cambiaron una insulina transparente por otra transparente, con las mismas unidades y casi la misma pluma. Muchas confusiones entre insulinas ocurren así, porque distinguirlas por el aspecto es difícil [5]. Lo que le faltó fue una frase al entregar: «Esta es más rápida; aplíquesela cuando la comida ya esté lista». Son once palabras. Dilas siempre que cambie el nombre de la insulina.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'El reloj de las insulinas de comida',
      alt: 'Tabla con el inicio, el pico, la duración y el momento de aplicación de la insulina regular y de las rápidas.',
      columnas: ['Insulina', 'Empieza', 'Pico', 'Dura', '¿Cuándo se aplica?'],
      filas: [
        ['Regular', '30 a 60 min', '2 a 4 h', '5 a 8 h', '30 a 60 min antes de comer'],
        ['Lispro', '15 a 30 min', '0,5 a 2,5 h', 'Hasta 5 h', 'Unos 15 min antes'],
        ['Aspart', '15 min', '1 a 3 h', '3 a 5 h', 'Unos 15 min antes'],
        ['Glulisina', '12 a 30 min', '1,5 h', 'Unas 5,3 h', 'Unos 15 min antes'],
        ['Aspart de acción más rápida', '16 a 20 min', '1,5 a 2,2 h', '5 a 7 h', 'Al empezar a comer o hasta 20 min después'],
      ],
      nota: 'Los tiempos vienen de estudios controlados y varían entre personas. La aspart de acción más rápida empieza antes que la aspart común cuando se comparan en el mismo estudio, aunque las cifras de fuentes distintas parezcan iguales.',
      fuente: 'Hirsch et al., 2020; consenso ADA/EASD de diabetes tipo 1, 2021.',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Cuánto puede durar cada insulina',
      alt: 'Gráfico de barras con la duración en horas: rápidas 5, regular 8, NPH 24, glargina U-100 24, glargina U-300 más de 30 y degludec 42.',
      eje: 'Horas de efecto: extremo mayor de cada rango',
      barras: [
        { etiqueta: 'Aspart', valor: 5, rotulo: '3 a 5 h', tono: 'normal' },
        { etiqueta: 'Regular', valor: 8, rotulo: '5 a 8 h', tono: 'normal' },
        { etiqueta: 'NPH', valor: 24, rotulo: '14 a 24 h', tono: 'alerta' },
        { etiqueta: 'Glargina U-100', valor: 24, rotulo: '24 h', tono: 'bien' },
        { etiqueta: 'Glargina U-300', valor: 30, rotulo: 'más de 30 h', tono: 'bien' },
        { etiqueta: 'Degludec', valor: 42, rotulo: '42 h', tono: 'bien' },
      ],
      nota: 'La NPH y la glargina U-100 pueden llegar a las mismas 24 horas, pero la NPH tiene un pico y la glargina no.',
      fuente: 'Hirsch et al., 2020; Mehta et al., 2021.',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Qué decir al entregar una insulina',
      alt: 'Flujo de dos preguntas: si es turbia o transparente y si es de comida, basal o premezclada.',
      preguntas: [
        { pregunta: '¿Es una insulina turbia de fábrica, como la NPH o la 70/30?', respuestas: [
          { cuando: 'Sí', hacer: 'Enseña a rodarla con suavidad hasta que quede pareja, antes de cada dosis.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Debe verse transparente. Si está turbia o con grumos, no se usa.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Para qué trabajo es?', respuestas: [
          { cuando: 'Comida, regular o 70/30 humana', hacer: 'Se aplica con anticipación: al menos media hora antes de comer.', tono: 'alerta' },
          { cuando: 'Comida, rápida', hacer: 'Unos 15 minutos antes, con la comida ya lista.', tono: 'normal' },
          { cuando: 'Basal', hacer: 'A la misma hora cada día. No se aplica de más para corregir una glucosa alta.', tono: 'bien' },
        ] },
      ],
      fuente: 'Elaborado con Hirsch et al., 2020, y el consenso ADA/EASD de diabetes tipo 1, 2021.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta', titulo: 'La jeringa no entiende de plumas concentradas',
      texto: 'Veinte rayas de una jeringa U-100 llenas con insulina de 300 unidades por mililitro son 60 unidades. Si la pluma falla, se cambia la pluma: no se vacía con una jeringa.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Le cambian la insulina regular por lispro, con las mismas unidades. ¿Qué debe cambiar la persona?',
      opciones: [
        { texto: 'El sitio: ahora debe inyectarse en el músculo', correcta: false, retro: 'Las dos van bajo la piel. En el músculo la absorción se acelera y sube el riesgo de hipoglucemia.' },
        { texto: 'La espera: unos quince minutos y no cuarenta', correcta: true, retro: 'Eso es. La rápida empieza pronto. Si espera como antes, la insulina actúa sin comida.' },
        { texto: 'Nada, porque las unidades son las mismas', correcta: false, retro: 'Las unidades no cambian, pero el reloj sí. Fue lo que le pasó a doña Teresa.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿A quién le queda mejor una insulina premezclada?',
      opciones: [
        { texto: 'A quien come parecido y a la misma hora cada día', correcta: true, retro: 'Correcto. Las dos partes van amarradas, así que la rutina tiene que ser estable.' },
        { texto: 'A quien trabaja por turnos y almuerza cuando puede', correcta: false, retro: 'Es el caso más difícil: la parte de comida actúa aunque el almuerzo no llegue.' },
        { texto: 'A quien necesita ajustar solo la insulina de la noche', correcta: false, retro: 'No se puede ajustar una sola parte. Si sube la dosis, suben las dos.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: 'Practica lo que harías ante una glucosa de 54',
      texto: 'Un caso de hipoglucemia paso a paso, para ensayar las preguntas y la respuesta antes de que te pase en la farmacia.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/hipoglucemia',
    },
    {
      titulo: 'Prueba tu ojo clínico',
      texto: 'Preguntas de nivel avanzado sobre el tratamiento de la diabetes, con la explicación de cada respuesta.',
      boton: 'Empezar el examen', ruta: '/examenes/examen-avanzado-de-diabetes',
    },
  ],
  ejemploResuelto: {
    titulo: 'Cuánta insulina de cada clase lleva una 70/30',
    enunciado: 'Una señora usa 24 unidades de insulina humana 70/30 antes del desayuno. Le dijeron que «le van a subir un poquito la rápida» y te pregunta cuántas unidades de rápida se está poniendo hoy.',
    pasos: [
      { titulo: 'Traduce los números', accion: 'En la 70/30 humana, 70 % es NPH y 30 % es regular.', porque: 'El primer número es la parte lenta. Si lo inviertes, la cuenta queda al revés.' },
      { titulo: 'Calcula la parte lenta', accion: '24 × 0,70 = 16,8 unidades de NPH.', porque: 'Es la que cubre las horas entre comidas.' },
      { titulo: 'Calcula la parte de comida', accion: '24 × 0,30 = 7,2 unidades de regular.', porque: 'Es la que cubre el desayuno. La suma vuelve a dar 24.' },
      { titulo: 'Mira qué pasa si sube la dosis', accion: 'Con 30 unidades serían 21 de NPH y 9 de regular.', porque: 'No se puede subir solo la rápida: también subieron 4,2 unidades de lenta.' },
      { titulo: 'Explica y verifica', accion: 'Le dices que hoy lleva cerca de 7 unidades de regular y confirmas con quien formula si quería cambiar la premezcla o agregar otra insulina.', porque: 'El plan que le contaron no se puede cumplir con esa pluma sin mover también la parte lenta.' },
    ],
    conclusion: 'Una premezclada se sube o se baja completa. Si solo hay que ajustar una parte, hace falta otra estrategia, y esa decisión es de quien formula.',
  },
  practica: {
    titulo: 'Cuatro plumas sobre el mostrador', objetivo: [3, 4, 5],
    enunciado: 'Una familia trae las insulinas del abuelo para que les ayudes a ordenarlas. Hay una NPH con un anillo blanco en el fondo, una glargina U-100 con hilitos flotando, una degludec U-200 y una glargina U-300. El nieto pregunta si puede pasar la U-300 a una jeringa, porque al abuelo se le dificulta la pluma.',
    preguntas: [
      '¿Cuál de las dos primeras se puede usar y qué hay que hacer con ella?',
      'El abuelo usaba 40 unidades de degludec U-100. ¿Cuántas debe marcar en la U-200?',
      '¿Qué le respondes al nieto sobre la jeringa?',
    ],
    pistas: [
      'Una es turbia de fábrica. La otra no debería serlo nunca.',
      'La pluma marca unidades, no mililitros.',
      'Haz la cuenta: ¿cuántas unidades caben en 0,2 mililitros de una insulina de 300?',
    ],
    solucion: [
      'La NPH se puede usar si está vigente: el anillo blanco es la insulina asentada, y se rueda con suavidad hasta que quede pareja. La glargina con hilitos se descarta, porque debe verse transparente.',
      'Las mismas 40 unidades. La degludec U-200 equivale unidad por unidad a la U-100; solo inyecta la mitad del volumen, 0,2 mililitros en lugar de 0,4.',
      'Que no lo haga. En 0,2 mililitros, la raya de 20 de una jeringa, irían 60 unidades. Si la pluma le cuesta, se busca otra presentación con quien formula, o alguien que lo ayude a aplicarla.',
    ],
  },
  caso: {
    titulo: 'De U-300 a U-100', objetivo: [5],
    contexto: 'Hernando tiene 58 años y diabetes tipo 2. Usa 50 unidades de glargina U-300 cada noche, y su glucosa en ayunas está entre 95 y 110 mg/dL. En su farmacia no hay existencia y el médico le cambió la fórmula: «glargina U-100, 50 unidades cada noche». Ha tenido dos hipoglucemias leves este mes.',
    pregunta: '¿Qué haces antes de entregar?',
    opciones: [
      { texto: 'La entregas igual: una unidad siempre es una unidad', correcta: false, retro: 'La unidad es la misma, pero estas dos glarginas no son equivalentes. La U-100 suele bajar más la glucosa con las mismas unidades.' },
      { texto: 'Le explicas que debe marcar 150, porque es tres veces menos concentrada', correcta: false, retro: 'Sería un error gravísimo. La pluma ya cuenta en unidades: la concentración no se multiplica.' },
      { texto: 'Llamas al médico y le propones revisar una reducción cercana al 20 %', correcta: true, retro: 'Correcto. Al pasar de U-300 a U-100 se recomienda bajar hasta un 20 %, es decir, hasta 40 unidades. Con dos hipoglucemias este mes, la llamada es indispensable.' },
      { texto: 'Le pides que espere sin insulina hasta que llegue la U-300', correcta: false, retro: 'Quedarse sin basal le sube la glucosa. El cambio se puede hacer bien con una llamada.' },
    ],
  },
  errores: [
    { error: 'Esperar cuarenta minutos para comer después de una insulina rápida.', correccion: 'Esa espera era de la regular. Con lispro, aspart o glulisina, la comida debe estar lista: son unos quince minutos.' },
    { error: 'Agitar la NPH con fuerza, o no moverla.', correccion: 'Se rueda con suavidad entre las manos hasta que se vea pareja. Sin ese paso, la dosis cambia de un día a otro.' },
    { error: 'Creer que la U-300 es «tres veces más fuerte».', correccion: 'Trae las mismas unidades en menos líquido. Lo que cambia es que dura más y que no se intercambia uno a uno con la U-100.' },
    { error: 'Descartar una NPH por turbia o usar una glargina turbia.', correccion: 'La NPH es turbia de fábrica. La glargina debe verse siempre transparente.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué la lispro actúa antes que la insulina regular?', respuesta: 'Porque se le cambiaron aminoácidos para que las moléculas se agarren menos entre sí. Se separan antes y pasan antes a la sangre.' },
    { objetivo: 2, pregunta: '¿Con cuánta anticipación se aplica la insulina regular?', respuesta: 'Entre treinta y sesenta minutos antes de comer.' },
    { objetivo: 3, pregunta: '¿Por qué una NPH aplicada en la noche puede causar hipoglucemia en la madrugada?', respuesta: 'Porque tiene un pico entre las dos y las ocho horas, y coincide con las horas en que la persona duerme y no come.' },
    { objetivo: 4, pregunta: '¿Qué hay que tener en cuenta con la degludec antes de una cirugía en ayunas?', respuesta: 'Que su efecto puede durar unas cuarenta y dos horas: la dosis del día anterior sigue actuando.' },
    { objetivo: 5, pregunta: '¿Cuántas unidades de degludec U-200 reemplazan 30 unidades de U-100?', respuesta: 'Treinta. Son equivalentes unidad por unidad; cambia el volumen, no la dosis.' },
  ],
  resumen: [
    'Todas las insulinas hacen lo mismo; lo que cambia es la velocidad con la que pasan a la sangre.',
    'La regular se aplica de 30 a 60 minutos antes de comer; las rápidas, unos 15 minutos antes.',
    'La NPH es turbia, tiene pico y se rueda con suavidad antes de cada dosis.',
    'Glargina, detemir y degludec no tienen pico marcado; la degludec llega a unas 42 horas.',
    'La dosis va siempre en unidades, y la glargina U-300 no se cambia uno a uno por la U-100.',
  ],
  referencias: [HIRSCH, T1D, T2D26, MEHTA, MIXUP],
  keywords: ['tipos de insulina', 'insulina NPH', 'insulina glargina', 'insulina lispro', 'insulina degludec', 'insulina premezclada 70/30', 'U-100 y U-300', 'perfil de acción de la insulina'],
};
