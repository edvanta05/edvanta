/**
 * El caso de Jovita es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 23-dic-2026 desde PubMed y PubMed Central.
 * Texto completo: Memi 2024 (progesterona micronizada), Arnautu 2025 (estrógenos y vías), Nguyen 2024
 *   (criterios de elegibilidad), Grant 2026 (uso no médico de andrógenos).
 * Solo resumen: Bhasin 2018 (guía de testosterona), Genazzani 2025 (posición sobre anticoncepción).
 *
 * Lo que la clase no afirma: no se pudo abrir el texto de la sexta edición de los criterios de la OMS,
 * publicada en noviembre de 2025. Por eso aquí no se citan categorías; eso llega en la clase 32 y sale de
 * la adaptación estadounidense de 2024, que sí se leyó entera.
 */
import { memi, arnautu, usmec, bhasin, grant, genazzani } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: estrógenos, progestágenos y andrógenos',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida a la quinta y última unidad del Curso de Farmacología Endocrina. Hoy vamos a una emisora comunitaria de Chiquinquirá. Allí, una locutora saca tres cajas de la cartera y te pregunta si son lo mismo.' },
  objetivo: 'El objetivo de esta clase es que puedas ordenar las tres familias de hormonas sexuales. De dónde salen, en qué se parecen y en qué no. Y que sepas por qué la vía de administración cambia el medicamento.',
  gancho: {
    titulo: 'Tres cajas en el mostrador',
    texto: 'Jovita tiene cincuenta y cuatro años y lee las noticias del mediodía en una emisora comunitaria. Llegó con tres cajas en la mano. Una es de su hija, que toma anticonceptivos. Otra es suya: un gel de estradiol que le formularon hace un mes. La tercera es de su cuñado, que se aplica testosterona. «Profe, yo las leí todas», te dice. «Las tres dicen hormona. ¿Entonces por qué no son la misma vaina?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una profesional de farmacia revisa información mientras atiende en un servicio farmacéutico.',
      pie: 'La pregunta de Jovita no llega a la consulta. Llega al mostrador, con las cajas encima.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/ruta-del-colesterol-a-las-hormonas.webp', ancho: 661, alto: 824,
      credito: { fuente: 'Memi E, Pavli P, Papagianni M, et al. Rev Endocr Metab Disord. 2024;25(4):751–72, figura 1', url: 'https://doi.org/10.1007/s11154-024-09882-0', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Esquema que parte del colesterol dentro de la mitocondria, pasa a pregnenolona y a progesterona, y de ahí se abre hacia mineralocorticoides, glucocorticoides y andrógenos de diecinueve carbonos.',
      pie: 'El colesterol entra a la mitocondria y sale convertido en pregnenolona. De ahí arranca todo: progesterona, mineralocorticoides, glucocorticoides y andrógenos. El dibujo se detiene en los andrógenos. Los estrógenos vienen después, de ellos.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/como-actua-el-estrogeno-en-la-celula.webp', ancho: 775, alto: 435,
      credito: { fuente: 'Sochocka M, Karska J, Pszczołowska M, et al. Int J Mol Sci. 2023;24(7):6566, figura 2', url: 'https://doi.org/10.3390/ijms24076566', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dibujo de una célula del hipocampo. A la izquierda, el estrógeno entra y se une a receptores alfa y beta que llegan al núcleo. A la derecha, actúa sobre receptores de la membrana.',
      pie: 'Dos caminos del estrógeno dentro de una célula nerviosa. Por el clásico entra y se une a receptores que van al núcleo y cambian la lectura de los genes. Por el otro actúa desde la membrana, sin entrar. La misma molécula hace cosas distintas según dónde la reciban.',
    },
  ],
  activacion: [
    {
      pregunta: 'Tres hermanos tienen la misma cara y oficios distintos. ¿Qué explica el parecido y qué explica la diferencia?',
      respuesta: 'El parecido viene de la familia. La diferencia, de lo que hace cada uno. Con estas hormonas pasa igual: comparten el origen y cambian en los detalles.',
    },
    {
      pregunta: 'De las unidades pasadas: ¿de qué material fabrica el cuerpo el cortisol?',
      respuesta: 'De colesterol. Y de ese mismo material salen las hormonas sexuales de esta unidad.',
    },
  ],
  objetivos: [
    'Explicar de dónde salen las tres familias y por qué se parecen tanto.',
    'Distinguir la progesterona natural de un progestágeno sintético.',
    'Explicar por qué la vía de administración cambia el efecto de un estrógeno.',
    'Nombrar los estrógenos del cuerpo y el que se usa en los anticonceptivos.',
    'Decir qué trae cada clase de la unidad y qué se pregunta antes de opinar.',
  ],
  conceptos: [
    { icono: 'GitBranch', termino: 'Esteroide', definicion: 'Molécula fabricada a partir del colesterol. Todas las hormonas de esta unidad lo son [1].' },
    { icono: 'Layers', termino: 'Progestágeno', definicion: 'Molécula sintética que imita a la progesterona. Nació en los años treinta y se usó para anticoncepción desde los cincuenta [1].' },
    { icono: 'Repeat', termino: 'Primer paso hepático', definicion: 'Lo que el hígado destruye de un medicamento antes de que llegue a la sangre. Marca la diferencia entre tragar y untar [1,2].' },
    { icono: 'Scale', termino: 'Elegibilidad', definicion: 'Decidir si un método es seguro para una persona concreta, según lo que esa persona tiene [3].' },
  ],
  mapa: {
    centro: 'Tres familias, un origen',
    ramas: [
      { titulo: 'Materia prima', icono: 'GitBranch', nodos: ['Colesterol', 'Pregnenolona'] },
      { titulo: 'Progestágenos', icono: 'Layers', nodos: ['Progesterona natural', 'Progestágenos sintéticos'] },
      { titulo: 'Estrógenos', icono: 'Sparkles', nodos: ['Estradiol, estrona, estriol', 'Etinilestradiol en los anticonceptivos'] },
      { titulo: 'Andrógenos', icono: 'Dumbbell', nodos: ['Testosterona', 'Derivados de uso no médico'] },
      { titulo: 'Lo que cambia todo', icono: 'Repeat', nodos: ['Tragar o untar', 'Cuánto pasa el hígado'] },
    ],
  },
  secciones: [
    {
      titulo: 'Tres apellidos, un mismo abuelo',
      parrafos: [
        'Jovita tiene razón en algo. Las tres cajas dicen hormona porque las tres lo son. Y el parecido no es casualidad.',
        'Todas empiezan igual. El colesterol entra a la mitocondria de la célula. Allí lo cortan y sale convertido en pregnenolona. Desde ahí el camino se abre [1].',
        'Una rama lleva a la progesterona. Otra lleva a los andrógenos, que tienen diecinueve carbonos. Y de los andrógenos, con una enzima llamada aromatasa, salen los estrógenos [2].',
        'Fíjate en el orden. **El estrógeno se fabrica a partir de un andrógeno.** No son opuestos. Son pasos del mismo camino. Por eso un mismo laboratorio midió las tres con pruebas parecidas durante décadas.',
        'Eso explica el parecido. Y también explica un problema práctico: una molécula pensada para un receptor suele tocar los de al lado. La progesterona, por ejemplo, bloquea el receptor de la aldosterona y hace que se pierda sodio [1]. No estaba en el plan, pero pasa.',
        'Hay más cruces. La progesterona unida a su receptor también frena la actividad de los receptores de estrógeno, de andrógeno y de cortisol [1]. Por eso cuando leas que un progestágeno «tiene efecto androgénico» no te sorprendas. Está tocando una puerta vecina.',
        'Esto no es un detalle de examen. Es la razón de fondo por la que dos productos con la misma indicación se sienten distintos en el cuerpo de una persona.',
      ],
    },
    {
      titulo: 'Progesterona no es lo mismo que progestágeno',
      parrafos: [
        'Esta confusión es la más común del mostrador. Vale la pena separarla despacio.',
        'La progesterona es la molécula del cuerpo. Se aisló en 1929 del cuerpo lúteo de una cerda. Cinco años después, Adolf Butenandt descubrió su estructura y ganó el Nobel [1].',
        'El problema fue tragarla. Se absorbía mal y el hígado la deshacía casi toda. En la sangre, la fracción libre dura unos cinco minutos [1].',
        'Esa fracción libre es pequeña. Más del ochenta por ciento de la progesterona viaja pegada a la albúmina. Otra parte menor va unida a una proteína transportadora de cortisol [1]. Solo lo que va suelto entra a la célula.',
        'Por eso aparecieron los progestágenos. Son moléculas de laboratorio que imitan a la progesterona y resisten el viaje. Llegaron a finales de los años treinta y se usaron para anticoncepción desde los cincuenta [1].',
        'En 1984 llegó otra solución: moler la progesterona en partículas finísimas. Eso se llama micronizar. Con el tamaño más pequeño se absorbe mejor y parte del medicamento viaja por la vía linfática, que esquiva al hígado [1].',
        'Aun así, el resultado no es idéntico. Cuando se traga progesterona micronizada, menos de la quinta parte circula como progesterona. El resto viaja como productos derivados, entre ellos la alopregnanolona [1].',
        'Y esos derivados hacen algo propio: actúan sobre el mismo receptor del cerebro que usan los calmantes y dan sueño. Los progestágenos sintéticos no se convierten en ellos, así que no dan ese sueño [1]. Esa es la diferencia que se nota en la casa.',
      ],
    },
    {
      titulo: 'La vía cambia el medicamento',
      parrafos: [
        'Jovita pregunta por qué a ella le mandaron un gel y no una pastilla. Buena pregunta.',
        'Con la progesterona ya vimos la mitad de la respuesta. Tragada, circula poco como progesterona. Puesta en la vagina, cerca de la mitad de la dosis circula como tal [1].',
        'Con los estrógenos el asunto pesa todavía más. Lo que se traga pasa primero por el hígado. Y el hígado, cuando recibe estrógeno por esa puerta, fabrica más proteínas de la coagulación [2].',
        'El parche y el gel se saltan ese paso. Por eso las revisiones los prefieren cuando alguien ya tiene riesgo de trombosis o la presión alta [2]. La molécula puede ser la misma. El camino no.',
        'Hay un detalle que se olvida y que te va a tocar en la farmacia. El estrógeno tragado también sube una proteína que transporta hormona tiroidea. Quien toma levotiroxina puede necesitar ajuste de dosis [2]. Si alguien empieza estrógeno oral y vuelve con cansancio, ese dato vale oro.',
        'Con la progesterona hay otro matiz de vía que te va a servir en la clase de menopausia. Cuando se busca proteger el endometrio, la ruta vaginal entrega más hormona al útero que la ruta oral [1]. Mismo principio, otro destino.',
        'La regla para llevarse es corta. Antes de comparar dos productos con la misma hormona, mira por dónde entra.',
      ],
    },
    {
      titulo: 'Cuatro estrógenos y uno de laboratorio',
      parrafos: [
        'El cuerpo humano fabrica cuatro estrógenos. Conviene saber cuál es cuál [2].',
        'El estradiol es el más potente y el que se usa en la terapia de la menopausia. La estrona predomina después de la menopausia y es más floja. El estriol trabaja sobre todo en la zona urogenital, en dosis bajas y locales [2].',
        'El cuarto es el estetrol. Solo se fabrica durante la vida fetal. Hoy se estudia como medicamento y ya se usa en una píldora combinada [2].',
        'Falta el que está en la caja de la hija de Jovita. El etinilestradiol no lo fabrica nadie: es de laboratorio. Es el estrógeno de los anticonceptivos y no se usa en la terapia de la menopausia [2].',
        'Por el otro lado está la testosterona. Ahí la lógica es distinta. No se trata de reponer un síntoma, sino de confirmar primero un diagnóstico. La guía de la Sociedad de Endocrinología pide síntomas y una testosterona baja, medida en ayunas, en la mañana y repetida [4].',
        'Y pide algo más. Cuando el valor queda cerca del límite bajo, o cuando la proteína transportadora de hormonas sexuales está alterada, se mide la testosterona libre con un método confiable [4]. Después se busca la causa. Primero el diagnóstico, después el frasco.',
        'Y existe un uso que no es médico. Una revisión de 2026 calcula que cerca del seis por ciento de los hombres del mundo ha usado andrógenos alguna vez sin que se los formularan [5]. Esa historia casi nunca se cuenta sola. Hay que preguntarla.',
      ],
    },
    {
      titulo: 'Lo que trae la unidad',
      parrafos: [
        'Ya tienes el mapa. Ahora, lo que viene.',
        'La clase que sigue arma el catálogo de la anticoncepción hormonal. Qué métodos hay, cuánto fallan de verdad y qué se hace cuando alguien olvida una dosis.',
        'La tercera clase entra en los criterios médicos de elegibilidad y en las interacciones. Ahí vas a ver por qué una misma pastilla es apropiada para una persona y no para otra [3]. Y qué medicamentos le quitan efecto.',
        'La cuarta clase es un caso completo: una mujer que fuma y tiene migraña con aura. La quinta es la terapia hormonal de la menopausia. La sexta cierra con testosterona, vigilancia y uso indebido.',
        'Una advertencia de oficio para toda la unidad. Nada de lo que vas a leer sirve para cambiar por tu cuenta el tratamiento de nadie. Sirve para reconocer una situación, explicarla bien y avisarle a quien formula.',
        'Volvamos a Jovita. Le explicas que las tres cajas son parientes y que cada una tiene su trabajo. Que la suya entra por la piel por una razón. Y que la de su cuñado no se comparte nunca. Ella se queda pensando. «Esto lo voy a contar al aire», dice. «Pero me lo escribe, que yo no me lo aprendo de una».',
        'Los documentos de posición sobre anticoncepción insisten en eso mismo: la información completa es parte del tratamiento, no un favor [6].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'Del colesterol a las tres familias',
      alt: 'Esquema con cuatro pasos: el colesterol se convierte en pregnenolona, de ahí sale la progesterona, luego los andrógenos y por último los estrógenos.',
      origen: 'Todo empieza con colesterol',
      nodos: [
        { icono: 'GitBranch', titulo: 'Pregnenolona', efecto: 'Primer paso', texto: 'Se forma dentro de la mitocondria.', tono: 'normal' },
        { icono: 'Layers', titulo: 'Progesterona', efecto: 'Rama uno', texto: 'Veintiún carbonos. También abre el camino a cortisol y aldosterona.', tono: 'normal' },
        { icono: 'Dumbbell', titulo: 'Andrógenos', efecto: 'Rama dos', texto: 'Diecinueve carbonos. Testosterona y parientes.', tono: 'normal' },
        { icono: 'Sparkles', titulo: 'Estrógenos', efecto: 'Último paso', texto: 'Salen de los andrógenos, por la aromatasa.', tono: 'bien' },
      ],
      resultado: 'Comparten el origen. Por eso se parecen, y por eso una molécula suele tocar más de un receptor.',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Quién es quién en esta unidad',
      alt: 'Tabla con las tres familias de hormonas sexuales, sus moléculas principales, para qué se usan y qué conviene vigilar.',
      columnas: ['Familia', 'Moléculas que verás', 'Para qué se usan', 'Qué cambia según la vía'],
      filas: [
        ['Progestágenos', 'Progesterona micronizada, levonorgestrel, etonogestrel', 'Anticoncepción y protección del endometrio', 'Tragada circula poco como progesterona; por vía vaginal, cerca de la mitad'],
        ['Estrógenos del cuerpo', 'Estradiol, estrona, estriol, estetrol', 'Terapia de la menopausia y síntomas locales', 'Lo oral pasa por el hígado; el parche y el gel no'],
        ['Estrógeno de laboratorio', 'Etinilestradiol', 'Anticoncepción combinada', 'No se usa en la terapia de la menopausia'],
        ['Andrógenos', 'Testosterona y derivados', 'Hipogonadismo confirmado', 'Hay un uso fuera de la medicina que se debe preguntar'],
      ],
      nota: 'Los nombres comerciales cambian por país. Los apellidos de la molécula no.',
      fuente: 'Elaborada con las referencias [1,2,4,5].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea', titulo: 'Una palabra, dos cosas',
      texto: 'Progesterona es la hormona del cuerpo. Progestágeno es la copia de laboratorio. Se parecen y no se comportan igual. Cuando alguien te diga «la progesterona», pregunta cuál de las dos.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Alguien afirma que el estrógeno y la testosterona son hormonas opuestas. ¿Qué le corriges?',
      opciones: [
        { texto: 'Que el estrógeno se fabrica a partir de un andrógeno', correcta: true, retro: 'Correcto. La aromatasa convierte andrógenos en estrógenos. Son pasos del mismo camino.' },
        { texto: 'Que salen de materias primas distintas del cuerpo', correcta: false, retro: 'Las dos salen del colesterol, por la misma ruta inicial.' },
        { texto: 'Que una es esteroide y la otra no lo es', correcta: false, retro: 'Las dos son esteroides. Esa no es la diferencia.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una señora cuenta que la progesterona que toma de noche le da mucho sueño, y que una amiga con otro producto no siente nada. ¿Qué explicación le das?',
      opciones: [
        { texto: 'Que la progesterona tragada deja derivados que actúan sobre el cerebro', correcta: true, retro: 'Así es. Al tragarla, la mayor parte circula como derivados que dan sueño. Los progestágenos no se convierten en ellos.' },
        { texto: 'Que su dosis seguramente está muy por encima de lo normal', correcta: false, retro: 'El sueño aparece también con dosis corrientes. Depende de la molécula, no solo de la cantidad.' },
        { texto: 'Que el sueño no tiene relación con el medicamento', correcta: false, retro: 'Sí la tiene, y está descrito. Conviene tomarla al acostarse y avisarle a quien formula.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 4,
      pregunta: '¿Cuál de estos estrógenos no lo fabrica el cuerpo humano?',
      opciones: [
        { texto: 'El etinilestradiol, que está en los anticonceptivos', correcta: true, retro: 'Correcto. Es de laboratorio y no se usa en la terapia de la menopausia.' },
        { texto: 'La estrona, que predomina después de la menopausia', correcta: false, retro: 'La estrona sí la fabrica el cuerpo. Es más floja que el estradiol.' },
        { texto: 'El estriol, que se usa en presentaciones locales', correcta: false, retro: 'El estriol también es del cuerpo y trabaja sobre todo en la zona urogenital.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 2, titulo: 'El cruce con la tiroides',
      texto: 'Abre la monografía de la levotiroxina y busca qué cosas obligan a revisar la dosis. Guarda ese dato: el estrógeno oral entra ahí.',
      boton: 'Ver la levotiroxina', ruta: '/vademecum/levotiroxina',
    },
    {
      titulo: 'Mide con qué llegas',
      texto: 'El examen de farmacología general toca receptores, vías y primer paso hepático. Hazlo hoy y repítelo cuando termines la unidad.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general',
    },
  ],
  ejemploResuelto: {
    titulo: 'Dos cajas que dicen lo mismo',
    enunciado: 'Una mujer de 51 años llega con dos fórmulas distintas de dos médicos. En una dice estradiol en gel para la piel. En la otra dice estradiol en tabletas. Pregunta cuál es mejor y si puede usar la que le sobró de una amiga.',
    pasos: [
      { titulo: 'Separa la molécula de la vía', accion: 'La hormona es la misma. El camino de entrada no.', porque: 'Casi toda la diferencia de seguridad entre las dos está en la vía, no en el nombre.' },
      { titulo: 'Nombra qué cambia', accion: 'Lo que se traga pasa por el hígado y le hace fabricar más proteínas de coagulación.', porque: 'Ese paso es el que las revisiones señalan al comparar rutas.' },
      { titulo: 'Busca el dato que decide', accion: 'Pregunta por trombosis previa, presión alta, migraña, tabaco y peso.', porque: 'La preferencia por la piel aparece justamente cuando hay riesgo de ese lado.' },
      { titulo: 'Revisa lo demás que toma', accion: 'Si usa levotiroxina, el estrógeno oral puede obligar a revisar la dosis.', porque: 'Es una interacción silenciosa y fácil de pasar por alto.' },
      { titulo: 'Responde lo del sobrante', accion: 'No se usa el medicamento de otra persona, ni se mezclan dos fórmulas.', porque: 'Son dos esquemas distintos y la duplicación no es inocente.' },
    ],
    conclusion: 'La respuesta no es cuál es mejor en general, sino cuál es mejor para ella. Y eso lo decide quien la trata, con los datos en la mano.',
  },
  practica: {
    titulo: 'Las tres cajas de Jovita', objetivo: [3, 5],
    enunciado: 'Jovita deja las tres cajas sobre el mostrador. La de la hija dice etinilestradiol con levonorgestrel. La de ella dice estradiol en gel. La del cuñado dice testosterona en gel. Pregunta tres cosas: si puede probar el gel del cuñado para la energía, si el gel de ella sirve como anticonceptivo, y por qué a la hija le dieron pastillas y a ella no.',
    preguntas: [
      '¿Qué le respondes sobre el gel de testosterona?',
      '¿El gel de estradiol de Jovita sirve para evitar un embarazo?',
      '¿Cómo le explicas la diferencia entre la pastilla de la hija y su gel?',
    ],
    pistas: [
      'La testosterona se formula cuando hay síntomas y un valor bajo confirmado, no por cansancio.',
      'Mira qué hormona trae cada caja y para qué se diseñó.',
      'La diferencia no está solo en la molécula: también está en por dónde entra.',
    ],
    solucion: [
      'Que no. Ese gel es de otra persona y se formula solo después de confirmar un diagnóstico, con síntomas y una medida baja repetida en la mañana. Si tiene cansancio, eso se estudia aparte.',
      'No. Su gel trae estradiol solo y se formuló para los síntomas de la menopausia. No está diseñado para anticoncepción.',
      'La caja de la hija trae un estrógeno de laboratorio, el etinilestradiol, junto a un progestágeno. Es un esquema anticonceptivo. El de Jovita trae estradiol por la piel, que se salta el hígado. Distinta hormona, distinta vía y distinto propósito.',
      'Y le recuerdas lo de siempre: cualquier cambio lo decide quien le formuló, no el mostrador ni la emisora.',
    ],
  },
  caso: {
    titulo: 'La consulta al aire', objetivo: [5, 1],
    contexto: 'Jovita te llama en vivo durante su programa. Un oyente escribió preguntando si las hormonas de la menopausia y las de la anticoncepción son intercambiables, porque «total, todas son estrógeno». Ella quiere una respuesta corta para leer al aire.',
    pregunta: '¿Qué le dictas?',
    opciones: [
      { texto: 'Que sí, porque el estrógeno es el mismo en todos los productos', correcta: false, retro: 'No es el mismo. Los anticonceptivos combinados usan etinilestradiol, que no se usa en la terapia de la menopausia.' },
      { texto: 'Que no, y que cada producto se formula para una situación distinta', correcta: true, retro: 'Correcto. Cambian la molécula, la dosis, la vía y el propósito. Y la decisión es de quien formula.' },
      { texto: 'Que depende de la edad de cada quien y nada más', correcta: false, retro: 'La edad pesa, pero no es lo único. También pesan la molécula, la vía y lo que la persona tenga.' },
    ],
  },
  errores: [
    { error: 'Usar «progesterona» y «progestágeno» como sinónimos.', correccion: 'Una es la hormona del cuerpo y la otra es sintética. No dejan los mismos derivados ni dan el mismo sueño [1].' },
    { error: 'Comparar dos productos solo por el nombre de la hormona.', correccion: 'La vía cambia el efecto. Lo oral pasa por el hígado; el parche y el gel, no [2].' },
    { error: 'Creer que estrógenos y andrógenos son mundos separados.', correccion: 'Los estrógenos se fabrican a partir de andrógenos, por la aromatasa [2].' },
    { error: 'Pensar que el etinilestradiol sirve para la menopausia.', correccion: 'Es el estrógeno de la anticoncepción combinada y no es el estándar en terapia de la menopausia [2].' },
    { error: 'Dar por hecho que nadie usa andrógenos por fuera de una fórmula.', correccion: 'Es frecuente y casi nunca se cuenta sin que se pregunte [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿De qué material salen las tres familias de esta unidad?', respuesta: 'Del colesterol. Se convierte en pregnenolona y de ahí sale la progesterona, luego los andrógenos y, de estos, los estrógenos.' },
    { objetivo: 2, pregunta: '¿Por qué la progesterona tragada da sueño y un progestágeno no?', respuesta: 'Porque al tragarla, la mayor parte circula como derivados que actúan sobre el cerebro. Los progestágenos no se convierten en esos derivados.' },
    { objetivo: 3, pregunta: '¿Qué hace el estrógeno oral que no hace el transdérmico?', respuesta: 'Pasa primero por el hígado y lo pone a fabricar más proteínas de coagulación. También sube la proteína que transporta hormona tiroidea.' },
    { objetivo: 4, pregunta: 'Nombra los estrógenos del cuerpo y el de laboratorio.', respuesta: 'Del cuerpo: estradiol, estrona, estriol y estetrol. De laboratorio: etinilestradiol, el de los anticonceptivos combinados.' },
    { objetivo: 5, pregunta: '¿Qué puedes y qué no puedes hacer con lo de esta unidad?', respuesta: 'Puedes reconocer la situación, explicarla y avisarle a quien formula. No puedes cambiar por tu cuenta el tratamiento de nadie.' },
  ],
  resumen: [
    'Las tres familias salen del colesterol. Los estrógenos se fabrican a partir de andrógenos.',
    'Progesterona y progestágeno no son lo mismo: la primera deja derivados que dan sueño.',
    'La vía manda. Lo oral pasa por el hígado y cambia coagulación y transporte de hormona tiroidea.',
    'El etinilestradiol es el estrógeno de la anticoncepción, no el de la menopausia.',
    'La unidad enseña a reconocer y a avisar. Formular y cambiar es de quien trata.',
  ],
  referencias: [memi, arnautu, usmec, bhasin, grant, genazzani],
  keywords: ['estrógenos', 'progestágenos', 'andrógenos', 'progesterona micronizada', 'etinilestradiol', 'primer paso hepático', 'aromatasa', 'hormonas sexuales'],
};
