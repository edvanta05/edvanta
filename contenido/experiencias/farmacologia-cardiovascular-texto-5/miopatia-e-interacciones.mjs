/**
 * Fuentes abiertas el 26-dic-2026.
 *
 * Texto en PubMed Central: Bytyçi 2022 (prevalencia de intolerancia y factores asociados),
 * Vinci 2021 (mecanismos y definiciones de la miopatía) y Aebi 2025 (meta-análisis de
 * reexposición en personas con síntomas musculares previos). Ficha técnica en CIMA:
 * Atorvastatina Cinfa 20 mg (secciones 4.4, 4.5 y 4.8).
 *
 * Discrepancia entre fuentes: la frecuencia de síntomas musculares va del 9 % en el
 * meta-análisis de estudios a cifras del 10 al 25 % citadas en la revisión de mecanismos.
 * La clase da el rango y explica de dónde sale la diferencia.
 *
 * NO se abrieron: el estudio SAMSON, el estudio StatinWISE ni crediblemeds.org.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Miopatía por estatinas e interacciones',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Cardiovascular. Esta clase trata del motivo número uno por el que la gente abandona la estatina: el dolor muscular. Vas a aprender a separar lo raro y grave de lo común y manejable, a reconocer las combinaciones que disparan el riesgo y a acompañar a alguien que ya se rindió con su tratamiento. Casi siempre hay una salida mejor que dejarlo todo.' },
  objetivo: 'El objetivo de esta clase es que evalúes un dolor muscular en alguien que toma estatinas y propongas qué hacer, sin suspender el tratamiento por reflejo.',
  gancho: {
    titulo: 'Un mes de dolor y una caja guardada',
    texto: 'Doña Agripina tiene 69 años y guarda su rosuvastatina en el cajón desde hace un mes. Le dolían los hombros y las piernas, leyó que las estatinas dañan los músculos y la dejó. Hoy viene por otra cosa y te lo cuenta sin darle importancia: «Ya estoy mejor, un poquito». Tuvo un ataque cerebral hace dos años. Y hay un detalle que ella no menciona, porque no le parece relevante: hace seis semanas le formularon un antimicótico para las uñas. ¿Por dónde empiezas?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/fibras-de-musculo-muertas-con-simvastatina.webp', ancho: 473, alto: 347,
      alt: 'Músculo visto al microscopio: fibras rosadas con varias muertas marcadas con asteriscos, y dos tinciones más del mismo tejido.',
      pie: 'Así se ve el daño real. Es el músculo de un hombre de setenta años con enfermedad del riñón, que tomaba simvastatina hacía seis años y recibió colchicina. Cada asterisco marca una fibra muerta. El riñón se le detuvo y se recuperó con tratamiento. Esto es lo raro y grave, no el dolor de piernas de todos los días.',
      credito: { fuente: 'Frydrychowicz C, Pasieka B, Pierer M, et al. J Med Case Rep. 2017;11:8, figura 1', url: 'https://doi.org/10.1186/s13256-016-1169-z', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/pulso-lento-con-carvedilol-y-verapamilo.webp', ancho: 750, alto: 398,
      alt: 'Electrocardiograma con pocos latidos muy separados entre sí y ondas altas y puntiagudas.',
      pie: 'Esta imagen no es de una miopatía, es de otra interacción: una mujer de 56 años a la que se le sumaron dos medicamentos que frenan el corazón. Se incluye para recordar la idea central de la clase: el problema casi nunca es un medicamento solo, sino la combinación que nadie revisó.',
      credito: { fuente: 'Patel K, Singh V, Bissonette A. Cureus. 2023;15(6):e40176, figura 1', url: 'https://doi.org/10.7759/cureus.40176', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/resonancia-de-muslos-con-dano-muscular.webp', ancho: 709, alto: 346,
      alt: 'Resonancia de los dos muslos cortados de lado a lado: varios músculos se ven brillantes a ambos lados.',
      pie: 'Los muslos de una mujer de 71 años, vistos como dos rodajas. Lo brillante es músculo inflamado, en los dos lados. Llevaba unos diez años con simvastatina sin molestias. El daño apareció al agregar otro medicamento que frena la misma enzima del hígado. Es exactamente la lección de esta clase.',
      credito: { fuente: 'Nersesjan V, Hansen K, Krag T, et al. BMC Neurol. 2019;19:247, figura 2', url: 'https://doi.org/10.1186/s12883-019-1490-4', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Si alguien tuvo dolor con una estatina, ¿significa que no puede tomar ninguna?', respuesta: 'Casi nunca. La mayoría vuelve a tolerar una estatina, con otra molécula, otra dosis u otro horario.' },
    { pregunta: '¿Por qué un antibiótico o un antimicótico pueden causar dolor muscular?', respuesta: 'Porque frenan la enzima que elimina la estatina. La concentración sube y con ella el riesgo para el músculo.' },
  ],
  objetivos: [
    'Diferenciar los grados del daño muscular, desde la molestia hasta la rabdomiólisis.',
    'Identificar los factores y las combinaciones que aumentan el riesgo.',
    'Aplicar un plan ordenado ante un dolor muscular en alguien que toma estatinas.',
    'Explicar por qué suspender para siempre casi nunca es la mejor salida.',
  ],
  conceptos: [
    { icono: 'Activity', termino: 'Mialgia', definicion: 'Dolor o molestia muscular sin elevación importante de la CK. Es lo más frecuente.' },
    { icono: 'AlertTriangle', termino: 'Miopatía', definicion: 'Síntomas musculares con la CK por encima de diez veces el valor normal [1].' },
    { icono: 'Siren', termino: 'Rabdomiólisis', definicion: 'Destrucción muscular grave, con mioglobina en la orina y riesgo de falla renal. Es rara [1].' },
    { icono: 'Shield', termino: 'Miopatía necrosante inmunomediada', definicion: 'Debilidad y CK alta que **persisten** aunque se suspenda la estatina. Es muy rara y necesita tratamiento propio [1].' },
    { icono: 'Brain', termino: 'Efecto nocebo', definicion: 'Síntomas que aparecen porque se esperan. En estudios ciegos explica buena parte de las molestias atribuidas a estatinas [2].' },
  ],
  mapa: {
    centro: 'Dolor muscular y estatinas',
    ramas: [
      { titulo: 'Qué tan grave', icono: 'Gauge', nodos: ['Mialgia', 'Miopatía con CK alta', 'Rabdomiólisis', 'Forma inmunomediada'] },
      { titulo: 'Quién tiene más riesgo', icono: 'Users', nodos: ['Edad', 'Mujer', 'Tiroides lenta', 'Riñón o hígado enfermos'] },
      { titulo: 'Qué lo dispara', icono: 'Pill', nodos: ['Claritromicina y azoles', 'Ciclosporina', 'Gemfibrozilo', 'Colchicina'] },
      { titulo: 'Qué hacer', icono: 'ShieldCheck', nodos: ['Medir CK', 'Buscar la causa', 'Pausar y reintentar', 'Cambiar de estatina'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cuatro cosas distintas con el mismo nombre',
      parrafos: [
        'Cuando alguien dice «la estatina me daña los músculos» puede estar hablando de cuatro situaciones muy diferentes. Separarlas es casi todo el trabajo.',
        'La primera es la **mialgia**: dolor, pesadez o calambres, casi siempre simétricos, en muslos, hombros o pantorrillas, sin que la CK suba de forma importante. Es, con mucho, la más frecuente.',
        'La segunda es la **miopatía**: hay síntomas y además la CK sube por encima de diez veces el valor normal [1]. Ya no es una molestia: obliga a actuar.',
        'La tercera es la **rabdomiólisis**: destrucción muscular con mioglobina en la sangre y en la orina, que puede llevar a falla renal y es potencialmente mortal [1]. Es rara. La imagen del microscopio de esta clase corresponde a ese extremo.',
        'La cuarta es la **miopatía necrosante inmunomediada**. Aquí el sistema de defensa ataca al músculo. Lo que la distingue es que la debilidad y la CK alta **siguen aunque se suspenda la estatina** [1]. Es muy rara y necesita tratamiento especializado.',
        'Esa escala no es académica. Decide qué se hace: la mialgia se investiga con calma, la miopatía obliga a suspender y medir, y la rabdomiólisis se atiende en urgencias.',
        'Hay una quinta posibilidad que no es daño muscular, y que verás mucho: el dolor que tenía otra causa y se le atribuyó a la estatina porque empezó el mismo mes.',
      ],
    },
    {
      titulo: 'Qué tan frecuente es de verdad',
      parrafos: [
        'Las cifras bailan según cómo se mida, y conviene conocerlas porque te las van a discutir.',
        'En un meta-análisis con más de cuatro millones de personas, la intolerancia a las estatinas fue del **9 por ciento** [2]. Pero el número cambia mucho con el tipo de estudio: 4,9 por ciento en los ensayos controlados y 17 por ciento en los estudios de la vida real [2].',
        'Otras revisiones hablan de que entre 10 y 25 de cada 100 personas reportan síntomas musculares [3]. Esa distancia no es un error: refleja que en los ensayos ciegos, donde nadie sabe qué toma, los síntomas aparecen casi igual con placebo.',
        'A eso se le llama **efecto nocebo**: la molestia es real, pero no la causa el medicamento. Saber esto no sirve para desestimar a nadie. Sirve para no condenar a una persona a quedarse sin tratamiento por un síntoma que quizá puede manejarse.',
        'Un matiz útil para la conversación: que buena parte de los síntomas no venga del medicamento no significa que la persona esté inventando. El dolor existe y merece que se busque su causa. Lo que cambia es la conclusión: en vez de «nunca más una estatina», se busca qué lo está provocando.',
        'Qué aumenta el riesgo real: la edad, ser mujer, la obesidad, la diabetes, la **tiroides lenta**, la enfermedad del hígado y la del riñón [2]. También el consumo de alcohol, las dosis altas y ciertos medicamentos.',
      ],
    },
    {
      titulo: 'Las combinaciones que lo disparan',
      parrafos: [
        'Aquí está tu mayor aporte, porque esto se ve desde el mostrador antes que en la consulta.',
        'La atorvastatina, la simvastatina y la lovastatina se eliminan por la enzima **CYP3A4**. Todo lo que la frene sube su concentración [1].',
        'La ficha de la atorvastatina pide **evitar en lo posible** los inhibidores potentes: ciclosporina, claritromicina, telitromicina, ketoconazol, itraconazol, voriconazol, posaconazol, algunos antivirales de la hepatitis C y los inhibidores de la proteasa del VIH, como el ritonavir [1]. Con claritromicina, la exposición a la atorvastatina se multiplicó por 4,5 [1].',
        'Los inhibidores moderados también cuentan: eritromicina, diltiazem, verapamilo y fluconazol [1]. Con la amiodarona no hay estudios de interacción, pero inhibe la misma enzima, así que se trata con la misma precaución [1].',
        'Hay tres más que no son del grupo y conviene memorizar. El **gemfibrozilo**, que sube el riesgo muscular al combinarse con estatinas. La **colchicina**, con casos descritos de miopatía [1]. Y el **ácido fusídico**: su ficha indica **suspender la atorvastatina** mientras dure ese antibiótico [1].',
        'La rosuvastatina y la pravastatina casi no usan esa vía. Por eso, muchas veces, la solución no es quitar la estatina: es cambiarla.',
      ],
    },
    {
      titulo: 'Un plan en cuatro pasos',
      parrafos: [
        'Llega alguien con dolor muscular. Esto es lo que se hace, en orden.',
        '**Primero, descartar lo grave.** ¿Hay debilidad marcada, dolor intenso u orina oscura? Entonces no hay conversación: valoración el mismo día y medición de CK [1].',
        '**Segundo, caracterizar.** ¿Desde cuándo? ¿Coincide con el inicio de la estatina o con un aumento de dosis? ¿Es en los dos lados? ¿Hizo ejercicio nuevo? ¿Empezó algún medicamento en las últimas semanas? Esta última pregunta resuelve más casos de los que parece.',
        '**Tercero, buscar causas que se arreglan.** La tiroides lenta, la vitamina D baja y la enfermedad renal aumentan el riesgo [2,3]. Una tiroides sin tratar puede ser la explicación completa.',
        '**Cuarto, pausar y volver a intentar.** Se suspende unas semanas, con acuerdo médico. Si el dolor desaparece y vuelve al reintroducir, la relación es probable. Si no cambia, el problema era otro.',
        'El reintento no es terco: está respaldado. Un meta-análisis reunió 23 estudios en personas con síntomas musculares previos. La frecuencia de molestias fue parecida entre quienes recibieron una estatina y los controles, con un intervalo de confianza amplio que no descarta ni el daño ni la ausencia de efecto [4]. Sí hubo más abandonos con estatina [4]. Los autores concluyen que **estas personas pueden ser reexpuestas** [4].',
      ],
    },
    {
      titulo: 'Volver con doña Agripina',
      parrafos: [
        'Antes de cerrar, una idea para repetir en voz alta: el objetivo nunca es «aguantar» un dolor. Es encontrar una forma de proteger la arteria que la persona pueda sostener durante años. A veces es otra estatina, a veces una dosis menor y a veces un medicamento distinto. Lo que casi nunca funciona es quedarse sin nada.',
        'Ahora su historia se lee distinta. Tiene un antecedente de ataque cerebral, dejó su estatina hace un mes y hace seis semanas le formularon un antimicótico para las uñas.',
        'Ese es el dato. Los antimicóticos azólicos frenan la misma enzima que elimina varias estatinas [1]. El dolor no apareció porque la estatina sea mala: apareció porque **se juntó con algo**.',
        'Le preguntas primero lo que no puede esperar: si tuvo debilidad real, si la orina se puso oscura, si orinó poco. Dice que no. Bien.',
        'Después le explicas tres cosas. Que su dolor probablemente tuvo una causa concreta y temporal. Que un mes sin su medicamento, después de un ataque cerebral, no es un detalle. Y que casi nadie tiene que renunciar para siempre a una estatina [4].',
        'Y haces la gestión: escribes a su médico con las fechas, el nombre del antimicótico y el tiempo que lleva sin tomar la estatina. Propones medir CK y revisar la tiroides, y preguntar si se puede reiniciar cuando termine el antimicótico, quizá con una estatina que no pase por esa enzima.',
        'A ella le dices una frase que vale más que toda la clase: «No fue culpa suya ni del medicamento. Fue una combinación que nadie revisó. Eso se puede arreglar».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'De la molestia a la urgencia',
      alt: 'La mialgia es frecuente y leve; la miopatía eleva la CK; la rabdomiólisis amenaza el riñón; la forma inmunomediada persiste tras suspender.',
      columnas: ['Cuadro', 'Qué se siente', 'Qué muestra el laboratorio', 'Qué tan frecuente'],
      filas: [
        ['Mialgia', 'Dolor o pesadez, casi siempre en los dos lados', 'CK normal o poco elevada', 'Lo más común'],
        ['Miopatía', 'Dolor con debilidad', '**CK más de 10 veces** el valor normal [1]', 'Rara'],
        ['Rabdomiólisis', 'Dolor intenso, debilidad, **orina oscura**', 'CK muy alta, mioglobina, falla renal', 'Muy rara'],
        ['Forma inmunomediada', 'Debilidad que no cede al suspender', 'CK alta persistente', 'Excepcional [1]'],
      ],
      fuente: 'ficha técnica de la atorvastatina [1] y revisión de mecanismos de 2021 [3].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'Las tres palabras que cambian todo',
      texto: 'Debilidad, orina oscura y poca orina. Con cualquiera de ellas en alguien que toma una estatina, se suspende y se busca atención el mismo día. Sin ellas, hay tiempo para investigar bien.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Qué sube el riesgo muscular',
      alt: 'Claritromicina, azoles, ciclosporina y ritonavir se evitan; eritromicina, diltiazem y verapamilo exigen vigilancia; con ácido fusídico se suspende la estatina.',
      columnas: ['Medicamento o producto', 'Qué hace', 'Qué se propone'],
      filas: [
        ['Claritromicina, itraconazol, ketoconazol, ritonavir', 'Inhiben con fuerza el CYP3A4', '**Evitar la combinación** si es posible [1]'],
        ['Eritromicina, diltiazem, verapamilo, fluconazol', 'Inhiben de forma moderada', 'Dosis baja de estatina y vigilancia [1]'],
        ['Amiodarona', 'Inhibe la misma enzima', 'Precaución y vigilancia [1]'],
        ['Gemfibrozilo y otros fibratos', 'Suben el riesgo muscular por su cuenta', 'Dosis más baja posible y seguimiento [1]'],
        ['Colchicina', 'Casos descritos de miopatía', 'Suma cautela [1]'],
        ['Ácido fusídico', 'Casos de rabdomiólisis, algunos mortales', '**Suspender la estatina** mientras dure [1]'],
        ['Jugo de toronja en gran cantidad', 'Inhibe el CYP3A4', 'No tomarlo con atorvastatina [1]'],
      ],
      nota: 'La rosuvastatina y la pravastatina casi no dependen del CYP3A4: cambiar de estatina suele ser mejor que suspenderla.',
      fuente: 'ficha técnica de la atorvastatina, secciones 4.4 y 4.5 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Dolor muscular en alguien que toma estatina',
      alt: 'Primero se descarta lo grave, luego se busca un medicamento nuevo, después causas corregibles y al final se plantea pausar y reintentar.',
      preguntas: [
        { pregunta: '¿Hay debilidad marcada, dolor intenso u orina oscura?', respuestas: [
          { cuando: 'Sí', hacer: 'Suspender y buscar atención hoy, con medición de CK.', tono: 'alto' },
          { cuando: 'No', hacer: 'Revisar qué medicamentos empezó en las últimas semanas.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Apareció un inhibidor del CYP3A4, un fibrato o colchicina?', respuestas: [
          { cuando: 'Sí', hacer: 'Avisar a quien formuló: cambiar el otro medicamento o la estatina.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Pensar en causas corregibles.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Hay tiroides sin controlar, enfermedad renal o ejercicio nuevo?', respuestas: [
          { cuando: 'Sí', hacer: 'Proponer corregir eso antes de culpar a la estatina.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Plantear al médico pausa y reintento, con otra estatina o menor dosis.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con la ficha técnica [1] y el meta-análisis de reexposición [4].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Alguien con atorvastatina empieza itraconazol para una onicomicosis. Dos semanas después le duelen los muslos. ¿Qué es lo más probable?',
      opciones: [
        { texto: 'Que la estatina por fin le mostró el efecto adverso que siempre pudo tener.', correcta: false, retro: 'Llevaba tiempo tolerándola. Lo que cambió fue el otro medicamento.' },
        { texto: 'Que el itraconazol frenó la eliminación de la atorvastatina.', correcta: true, retro: 'Es un inhibidor potente del CYP3A4, y su ficha pide evitar esa combinación cuando sea posible [1].' },
        { texto: 'Que es un dolor sin relación con los medicamentos.', correcta: false, retro: 'Puede ser, pero la coincidencia con un inhibidor potente obliga a revisarlo primero.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Una persona con infarto previo dejó su estatina hace tres meses por dolor y dice que no piensa volver a tomarla. ¿Qué le propones?',
      opciones: [
        { texto: 'Respetar su decisión y no volver a mencionarle el tema nunca más.', correcta: false, retro: 'Respetar su decisión no impide darle información que quizá nadie le dio.' },
        { texto: 'Explicarle que la mayoría tolera una estatina al reintentar.', correcta: true, retro: 'El meta-análisis de reexposición apoya intentarlo de nuevo [4], con otra molécula, otra dosis o tras corregir la causa.' },
        { texto: 'Recomendarle un suplemento natural para el colesterol mientras tanto.', correcta: false, retro: 'No reemplaza el tratamiento y puede traer sus propios efectos musculares.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Revisa las interacciones de la atorvastatina', texto: 'Qué combinaciones se evitan y cuáles solo exigen vigilancia.', boton: 'Consultar la ficha', ruta: '/vademecum/atorvastatina' },
    { titulo: 'Practica con un caso completo', texto: 'Un paciente con varios medicamentos y una decisión que tomar.', boton: 'Resolver el caso', ruta: '/casos-clinicos/enfermedad-renal-cronica' },
  ],
  ejemploResuelto: {
    titulo: 'El dolor de don Segismundo',
    enunciado: 'Don Segismundo, de 72 años, toma simvastatina de 40 miligramos hace años. Hace tres semanas le agregaron gemfibrozilo por triglicéridos altos. Ahora le duelen las piernas y se siente débil al subir escaleras. Su orina es normal. Tiene además hipotiroidismo con levotiroxina, y hace ocho meses que no se controla la tiroides.',
    pasos: [
      { titulo: 'Descarta lo urgente', accion: 'Preguntas por orina oscura y cantidad de orina. No las hay.', porque: 'Eso separa la urgencia de la investigación ordenada.' },
      { titulo: 'Encuentra la combinación', accion: 'Anotas la suma de simvastatina con gemfibrozilo.', porque: 'Los fibratos aumentan el riesgo muscular junto a las estatinas [1].' },
      { titulo: 'Suma el factor del paciente', accion: 'Señalas que lleva ocho meses sin control de tiroides.', porque: 'El hipotiroidismo se asocia con más intolerancia a las estatinas [2].' },
      { titulo: 'Pide lo que falta', accion: 'Propones CK, función renal y pruebas de tiroides.', porque: 'Son los exámenes que distinguen una mialgia de una miopatía y buscan la causa de fondo.' },
      { titulo: 'Llama antes de entregar nada más', accion: 'Planteas al médico revisar la combinación y la dosis de simvastatina.', porque: 'Puede cambiarse el fibrato, la estatina o ambos, y eso lo decide quien formula.' },
    ],
    conclusion: 'No hubo que elegir entre su colesterol y sus piernas. Había dos cosas corregibles encima de la mesa, y ninguna era «dejar la estatina».',
  },
  practica: {
    titulo: 'Un antibiótico de diez días', objetivo: [3,4],
    enunciado: 'A Jovita, de 58 años, con atorvastatina de 40 miligramos, le formulan ácido fusídico por una infección de piel. Ella pregunta si puede tomar las dos cosas y si debe esperar algo.',
    preguntas: ['¿Qué dice la ficha de la atorvastatina sobre esta combinación?', '¿Qué efecto se teme?', '¿Qué haces y qué le explicas?'],
    pistas: ['No es una advertencia general: es una instrucción concreta.', 'Hay casos publicados graves.', 'La respuesta incluye una fecha para retomar.'],
    solucion: [
      '**Pide suspender la atorvastatina** mientras dure el tratamiento con ácido fusídico [1].',
      '**Rabdomiólisis**, incluso con casos mortales, en personas que recibieron las dos [1]. El mecanismo no está del todo claro.',
      '**Confirmas con quien formuló** y le explicas a Jovita que su estatina se pausa unos días, no se abandona. Le anotas la fecha en que debe retomarla y le dices que avise de inmediato si tiene dolor muscular intenso, debilidad u orina oscura.',
    ],
  },
  caso: {
    titulo: 'La debilidad que no se fue', objetivo: [2,4],
    contexto: 'Hildebrando, de 66 años, suspendió su atorvastatina hace dos meses por debilidad en los muslos. La debilidad no mejoró: hoy le cuesta levantarse de una silla. Su médico le pidió CK y salió muy alta. Él pregunta si puede volver a tomar la estatina «ahora que ya pasó el tiempo».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le dices que sí: dos meses son suficientes para reintentar.', correcta: false, retro: 'Lo que define este caso no es el tiempo, es que los síntomas y la CK no mejoraron al suspender.' },
      { texto: 'Le explicas que la debilidad y la CK altas persistentes deben estudiarse primero.', correcta: true, retro: 'Así se comporta la miopatía necrosante inmunomediada, que persiste tras suspender y requiere tratamiento propio [1].' },
      { texto: 'Le sugieres reiniciar con la mitad de la dosis y observar.', correcta: false, retro: 'Reintroducir sin aclarar el cuadro puede empeorarlo, y la decisión no es del mostrador.' },
      { texto: 'Le dices que es efecto nocebo y que no se preocupe.', correcta: false, retro: 'El efecto nocebo no eleva la CK. Aquí hay un hallazgo objetivo que exige estudio.' },
    ],
  },
  errores: [
    { error: 'Suspender la estatina para siempre ante el primer dolor.', correccion: 'La mayoría tolera una estatina al reintentar [4]. Primero se busca la causa.' },
    { error: 'Medir CK a todo el mundo, todos los años.', correccion: 'Se mide antes de empezar en quienes tienen factores de riesgo y después solo con síntomas [1].' },
    { error: 'Pensar que todo dolor muscular es nocebo.', correccion: 'Existen la miopatía y la rabdomiólisis, y hay señales objetivas para reconocerlas [1].' },
    { error: 'Entregar claritromicina o un azol sin mirar la estatina.', correccion: 'Son inhibidores potentes del CYP3A4 y su combinación se evita cuando es posible [1].' },
    { error: 'Olvidar la tiroides y el riñón.', correccion: 'Son factores asociados con la intolerancia [2], y muchas veces son corregibles.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué separa una mialgia de una miopatía?', respuesta: 'La CK: en la miopatía supera diez veces el valor normal.' },
    { objetivo: 1, pregunta: '¿Qué distingue a la forma inmunomediada?', respuesta: 'Que la debilidad y la CK alta persisten aunque se suspenda la estatina.' },
    { objetivo: 2, pregunta: 'Menciona tres medicamentos que suban el riesgo muscular.', respuesta: 'Claritromicina, itraconazol y gemfibrozilo. También colchicina y ciclosporina.' },
    { objetivo: 2, pregunta: '¿Qué pasa con el ácido fusídico?', respuesta: 'La ficha pide suspender la atorvastatina mientras dure ese antibiótico.' },
    { objetivo: 3, pregunta: '¿Qué tres síntomas obligan a atención el mismo día?', respuesta: 'Debilidad marcada, dolor intenso y orina oscura.' },
    { objetivo: 4, pregunta: '¿Qué dice la evidencia sobre volver a intentar una estatina?', respuesta: 'Que las personas con síntomas previos pueden reexponerse: la frecuencia de molestias fue similar a la de los controles.' },
  ],
  resumen: [
    'Hay **cuatro cuadros distintos**: mialgia, miopatía, rabdomiólisis y la forma inmunomediada, que persiste al suspender.',
    'La intolerancia ronda el **9 %** en el conjunto de estudios, con mucha diferencia entre ensayos y vida real.',
    'El riesgo lo disparan las **combinaciones**: claritromicina, azoles, ciclosporina, fibratos, colchicina y ácido fusídico.',
    'El plan: descartar lo grave, buscar el medicamento nuevo, corregir tiroides y riñón, y luego pausar y reintentar.',
    'Casi nadie debe quedarse sin estatina para siempre. Cambiar de molécula suele bastar.',
  ],
  referencias: [
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Atorvastatina Cinfa 20 mg comprimidos recubiertos con película EFG [Internet]. Madrid: AEMPS [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/69536/FT_69536.html', url: 'https://cima.aemps.es/cima/dochtml/ft/69536/FT_69536.html' },
{ cita: 'Bytyçi I, Penson PE, Mikhailidis DP, Wong ND, Hernandez AV, Sahebkar A, et al. Prevalence of statin intolerance: a meta-analysis. Eur Heart J. 2022;43(34):3213-23.', url: 'https://doi.org/10.1093/eurheartj/ehac015' },
    { cita: 'Vinci P, Panizon E, Tosoni LM, Cerrato C, Pellicori F, Mearelli F, et al. Statin-Associated Myopathy: Emphasis on Mechanisms and Targeted Therapy. Int J Mol Sci. 2021;22(21):11687.', url: 'https://doi.org/10.3390/ijms222111687' },
    { cita: 'Aebi PS, Villoz F, Bührer J, Lyko C, Abolhassani N, Del Giovane C, et al. Safety outcomes of statin vs non-statin lipid-lowering interventions in patients with prior statin-associated muscle symptoms: A systematic review and meta-analysis. PLoS One. 2025;20(12):e0338575.', url: 'https://doi.org/10.1371/journal.pone.0338575' },
  ],
  keywords: ['miopatía por estatinas', 'dolor muscular y estatinas', 'rabdomiólisis', 'intolerancia a estatinas', 'interacciones de estatinas', 'CYP3A4', 'creatina quinasa', 'ácido fusídico y estatinas'],
};
