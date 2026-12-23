/**
 * Unidad 2, clase 1. Gestión por categorías en la droguería.
 *
 * Fuentes leídas en esta tarea: Resolución 1403 de 2007, manual de
 * condiciones esenciales, numerales sobre droguería, adquisición y
 * almacenamiento; Resolución 1896 de 2023, artículos 6, 7 y 25, en la
 * compilación del INVIMA; Armstrong-Moore y otros, 2026, gestión por
 * categorías en supermercados; Barlage y Seifert, 2025, catálogos de
 * autocuidado frente a guías, con su figura 6; Liu y otros, 2026, decisiones
 * de autoselección en el estante, con su figura 4.
 *
 * Arango y su droguería son ficticios.
 */
import { BARLAGE, ARMSTRONG, RES1403, LIU, RES1896 } from './fuentes.mjs';

export default {
  titulo: 'Gestión por categorías en la droguería',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la unidad 2 del Curso de Marketing en Droguerías y Farmacias. En la unidad 1 viste cómo decide quien entra a la droguería. Ahora pasas a lo que encuentra en los estantes. En esta clase vas a aprender a organizar el surtido por categorías, con criterio comercial y con criterio de salud a la vez.',
  },
  objetivo: 'Al terminar vas a poder definir y organizar las categorías de una droguería según la necesidad del cliente, la evidencia y la norma, y reconocer los riesgos de delegar esa tarea en un proveedor.',
  gancho: {
    titulo: 'La góndola que alguien más quiere ordenar',
    texto: 'Arango administra una droguería de barrio en Medellín. Un laboratorio le ofrece reorganizar gratis toda la sección de gripa y tos: muebles nuevos, señalización y un estudio de ventas. A cambio, pide «ubicar sus productos donde mejor rindan». Arango no sabe si aceptar. ¿Quién decide qué ve el cliente cuando busca alivio para la tos?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/catalogo-de-autocuidado-frente-a-guias-por-categoria.webp', ancho: 751, alto: 827,
      credito: { fuente: 'Barlage L, Seifert R. Naunyn Schmiedebergs Arch Pharmacol. 2024;398(5):5195–211, figura 6', url: 'https://doi.org/10.1007/s00210-024-03571-0', licencia: 'CC BY 4.0' },
      alt: 'Barras horizontales en inglés con el porcentaje de productos de un catálogo de farmacia que cumplen, contradicen o no aparecen en las guías clínicas, en nueve categorías de autocuidado.',
      pie: 'Cada grupo de barras es una categoría del catálogo de una farmacia en línea alemana: infecciones gastrointestinales, colon irritable, rinosinusitis, dolor de garganta, tos, hemorroides, estreñimiento, reflujo y urticaria. Verde es compliance, conforme con la guía; rojo, rejected, rechazado por la guía; azul, sin recomendación explícita; gris, no mencionado. En tos, ningún producto tuvo una recomendación favorable [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/aciertos-al-elegir-un-medicamento-de-venta-libre.webp', ancho: 800, alto: 500,
      credito: { fuente: 'Liu L, Becker MW, Singh S, et al. PLoS One. 2026;21(2):e0329725, figura 4', url: 'https://doi.org/10.1371/journal.pone.0329725', licencia: 'CC BY 4.0' },
      alt: 'Barras en inglés con el porcentaje de aciertos al decidir si un medicamento de venta libre era adecuado, con etiqueta estándar o personalizada, en dos grupos.',
      pie: 'El eje vertical es el porcentaje de aciertos, o accuracy, y empieza en 84 %. Las barras claras son la etiqueta estándar, standard label, y las oscuras, una etiqueta personalizada que decía si el producto era adecuado para esa persona. El grupo que entendía cómo funcionaba la ayuda acertó más con ella: 97,7 % frente a 93,3 % [4].',
    },
  ],
  activacion: [
    { pregunta: 'Si organizaras la sección de gripa de una droguería, ¿lo harías por marca, por precio o por síntoma?', respuesta: 'Cada opción cambia lo que el cliente ve primero. En una droguería, el criterio también debe proteger la salud de quien compra.' },
  ],
  objetivos: [
    'Explicar qué es la gestión por categorías y el papel del capitán de categoría.',
    'Identificar los productos que puede vender una droguería y cómo debe separarlos según la norma.',
    'Organizar una categoría según la necesidad del cliente y la evidencia disponible.',
    'Reconocer los límites que la norma impone a la organización y la promoción en la droguería.',
  ],
  conceptos: [
    { icono: 'Boxes', termino: 'Categoría', definicion: 'Grupo de productos que el cliente asocia con una misma necesidad, como alergia, resfriado o problemas digestivos [1].' },
    { icono: 'Users', termino: 'Capitán de categoría', definicion: 'Representante de un proveedor que trabaja con el comercio para planear una categoría, incluida la ubicación de los productos de la competencia [2].' },
    { icono: 'Scale', termino: 'Estantería independiente', definicion: 'Los productos que no ponen en riesgo la salud y que puede vender la droguería deben ubicarse aparte de los medicamentos [3].' },
    { icono: 'Search', termino: 'Autoselección', definicion: 'Cuando el cliente elige por sí mismo un medicamento de venta libre en el estante, a menudo sin leer toda la información de la etiqueta [4].' },
  ],
  mapa: {
    centro: 'Gestión por categorías',
    ramas: [
      { titulo: 'Qué es', icono: 'Boxes', nodos: ['Grupo por necesidad', 'Unidad de negocio', 'Capitán de categoría'] },
      { titulo: 'Norma', icono: 'Scale', nodos: ['Productos permitidos', 'Estantería separada', 'Criterio técnico prevalece'] },
      { titulo: 'Cliente', icono: 'Search', nodos: ['Autoselección', 'Etiqueta poco leída', 'Ayuda para elegir'] },
      { titulo: 'Evidencia', icono: 'ClipboardCheck', nodos: ['Conformidad con guías', 'Tos sin respaldo', 'Riesgo para el consumidor'] },
      { titulo: 'Límites', icono: 'ShieldCheck', nodos: ['Sin incentivos al personal', 'Fórmula sin promoción', 'Sin pestañas por indicación'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué es gestionar por categorías',
      parrafos: [
        'Gestionar por categorías es tratar cada grupo de productos como una pequeña unidad de negocio. Se decide qué productos entran, cuántos, dónde van y cómo se presentan. En el comercio de alimentos, esa decisión depende en gran parte de la relación entre el comercio y sus proveedores [2].',
        'Un estudio entrevistó a 19 personas de supermercados y proveedores del Reino Unido para entender esa relación [2]. Encontró que los grandes proveedores dominan la gestión por categorías y los estantes [2]. Y que el comercio suele entregarles un papel de liderazgo, llamado capitanía de categoría [2].',
        'El capitán de categoría investiga y planea la categoría junto al comercio. Eso incluye ubicar no solo sus propios productos, sino también los de la competencia [2]. Con frecuencia el elegido es una de las marcas que más vende [2].',
        'En una droguería, las categorías suelen corresponder a necesidades de salud: alergia, resfriado, problemas digestivos. Así las organizan también los catálogos de autocuidado de las farmacias [1]. Por eso la pregunta de Arango no es solo comercial. Quien ordena la categoría influye en lo que el cliente elige para tratarse.',
      ],
    },
    {
      titulo: 'Lo que puede vender una droguería',
      parrafos: [
        'La norma colombiana define el punto de partida. La droguería es el establecimiento farmacéutico dedicado a la venta al detal de ciertos productos, sin preparar fórmulas magistrales [3]. Puede vender medicamentos alopáticos, homeopáticos y fitoterapéuticos, dispositivos médicos y suplementos dietarios [3].',
        'También puede vender cosméticos, productos de tocador e higiénicos. Y otros productos que no contaminen ni pongan en riesgo la salud de las personas [3]. Pero esos últimos deben ubicarse en una estantería independiente y separada [3].',
        'Esa separación es la primera regla de cualquier plan de categorías. Los medicamentos no se mezclan con los demás productos en el mismo estante. Las categorías comerciales se construyen dentro de ese marco, no por encima de él.',
        'La norma también protege el criterio técnico. Cuando el responsable de compras y el director del servicio farmacéutico no están de acuerdo, prevalece el criterio técnico del director [3]. Eso aplica a la calidad, el almacenamiento, el uso adecuado y la devolución por vencimiento próximo, entre otros aspectos [3].',
      ],
    },
    {
      titulo: 'Categorías que ayudan a elegir bien',
      parrafos: [
        'En la sección de venta libre, el cliente suele elegir por sí mismo. Los autores de un estudio señalan que, en esa situación, la información necesaria para un uso seguro con frecuencia se pasa por alto [4]. Esa información está en la etiqueta, pero no siempre se lee.',
        'El estudio probó una ayuda: una etiqueta personalizada que indicaba si el producto era adecuado para una persona concreta [4]. Participaron 72 personas, asignadas al azar a un grupo al que se le explicó la ayuda o a un grupo control [4].',
        'En el grupo que entendía la ayuda, las decisiones fueron más acertadas con la etiqueta personalizada: 97,7 % frente a 93,3 % con la estándar [4]. También fueron más rápidas, de 19 a menos de 10 segundos [4]. En el grupo control no hubo diferencia entre las dos etiquetas [4]. Es decir, la ayuda funcionó cuando las personas sabían cómo usarla.',
        'Una droguería no necesita una aplicación para aprender de esto. Una categoría bien organizada facilita la decisión correcta. Agrupar por síntoma, señalizar con claridad y dejar a la vista cuándo pedir consejo reduce los errores de elección.',
      ],
    },
    {
      titulo: 'La categoría también debe responder a la evidencia',
      parrafos: [
        'Una categoría puede estar bien ordenada y, aun así, llena de productos con poco respaldo. Un estudio alemán comparó los catálogos de autocuidado de dos farmacias en línea con las guías clínicas [1]. Analizó las categorías de alergia, resfriado y aparato digestivo de la temporada de primavera y verano de 2023 [1]. En Alemania había 150 farmacias en línea activas en 2022, y algunas usan estos catálogos para atraer clientes nuevos [1]. Una de las dos generaba más del 19 % de las ventas de las 15 principales farmacias en línea del país [1].',
        'La conformidad con las guías alemanas fue del 65 % en un catálogo y del 59 % en el otro [1]. Frente a guías internacionales, cayó al 44 % y al 17 % [1]. Los autores concluyen que esa falta de presentación basada en evidencia es un riesgo para la seguridad del consumidor [1].',
        'Algunas categorías fueron especialmente débiles. En tos, el 66,7 % de los productos de un catálogo no tenía recomendación explícita en la guía, y el resto era rechazado por ella [1]. En dolor de garganta, el 30 % eran antisépticos locales que la guía no recomendaba [1].',
        'La lección para la droguería es directa. Al definir qué ocupa el mejor lugar de una categoría, la pregunta no es solo qué se vende más. También es qué tiene mejor respaldo para el síntoma del cliente.',
      ],
    },
    {
      titulo: 'Cuando el proveedor ordena la góndola',
      parrafos: [
        'La propuesta del laboratorio a Arango se parece a lo que describe el estudio británico. Los gestores de categoría de los grandes proveedores generan una sensación de deuda en el comercio [2]. Lo hacen construyendo confianza e invirtiendo dinero y recursos en él [2].',
        'El comercio responde con contratos preferentes y con la capitanía de la categoría [2]. Así, el proveedor obtiene acceso preferente a los mejores espacios del estante y vende más [2]. Los autores lo llaman un círculo virtuoso para ambas partes, pero advierten que puede alejar la oferta de lo más saludable [2]. El mismo estudio describe contrapesos. Para el comercio es riesgoso escuchar a un solo proveedor, y algunos consultan a otros de la categoría para validar la primera recomendación [2]. Además, se espera que el proveedor asesore sobre la categoría completa y con imparcialidad [2].',
        'En Colombia hay un límite claro para la droguería. Las promociones de venta libre no pueden consistir en incentivos en dinero o en especie dirigidos al consumidor o al personal que vende el producto [5]. Un acuerdo que premie al empleado por recomendar una marca choca con esa regla.',
        'Arango puede aceptar ayuda, pero con condiciones: el criterio técnico decide la ubicación, los productos de la competencia se tratan con el mismo estándar y el acuerdo queda por escrito.',
      ],
    },
    {
      titulo: 'Los límites de la categoría en la norma',
      parrafos: [
        'La gestión por categorías choca con la norma en los medicamentos con fórmula. No están permitidas las promociones encaminadas a incentivar su compra [5]. La categoría de esos productos no se gestiona con ofertas ni con exhibiciones para atraer la compra.',
        'En el sitio web de una droguería, esos medicamentos solo aparecen cuando el paciente los busca de forma activa en el buscador del sitio [5]. No pueden incluirse en pestañas u otras formas de organizar la página que muestren indicaciones o beneficios [5].',
        'Para los de venta libre, las promociones son posibles, pero acotadas. Deben ser temporales, claras, con condiciones conocidas, y no deben inducir a engaño [5]. La próxima clase de esta unidad volverá sobre el precio y las promociones.',
        'Con estas reglas, una buena categoría en la droguería se reconoce fácil. Responde a una necesidad real, se apoya en evidencia, ayuda a elegir y deja la decisión técnica en manos de quien responde por ella.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Qué puede vender una droguería y cómo ubicarlo',
      alt: 'Tabla con los grupos de productos que puede vender una droguería según la Resolución 1403 de 2007 y la regla de ubicación de cada grupo.',
      columnas: ['Grupo de productos', 'Ejemplos', 'Ubicación'],
      filas: [
        ['Medicamentos', 'Alopáticos, homeopáticos y fitoterapéuticos', 'Área de medicamentos'],
        ['Dispositivos médicos', 'Termómetros, tensiómetros, gasas', 'Área de medicamentos y dispositivos'],
        ['Suplementos dietarios', 'Según la norma vigente', 'Separados según su clase'],
        ['Cosméticos e higiénicos', 'Productos de tocador y aseo personal', 'Separados de los medicamentos'],
        ['Otros productos no riesgosos', 'Que no contaminen ni pongan en riesgo la salud', 'Estantería independiente y separada'],
      ],
      fuente: 'Elaborada a partir de la Resolución 1403 de 2007, manual de condiciones esenciales, numeral de la droguería [3].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Bien ordenada no es lo mismo que bien respaldada',
      texto: 'En dos catálogos de autocuidado, solo entre el 59 % y el 65 % de los productos coincidía con las guías nacionales. En tos, ningún producto tuvo una recomendación favorable.',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: '¿Aceptar que un proveedor ordene la categoría?',
      alt: 'Flujo de tres preguntas para decidir si aceptar que un proveedor organice una categoría: quién decide la ubicación, cómo se trata a la competencia y si hay incentivos al personal.',
      preguntas: [
        {
          pregunta: '¿Quién decide la ubicación final de los productos?',
          respuestas: [
            { cuando: 'El director técnico de la droguería', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
            { cuando: 'El proveedor', hacer: 'Renegocia: el criterio técnico debe prevalecer [3].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Los productos de la competencia reciben el mismo trato?',
          respuestas: [
            { cuando: 'Sí, con criterios escritos', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Corrige: el capitán también ubica a la competencia y puede desplazarla [2].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿El acuerdo incluye premios al personal por vender una marca?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Recházalo: la norma prohíbe esos incentivos en venta libre [5].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Puedes aceptar con un acuerdo escrito y revisión periódica.', tono: 'bien' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué hace un capitán de categoría?',
      opciones: [
        { texto: 'Planea la categoría con el comercio, incluso la ubicación de la competencia.', correcta: true, retro: 'Correcto. Por eso su papel puede desplazar a otros proveedores [2].' },
        { texto: 'Audita cada mes la droguería en nombre de la autoridad sanitaria local.', correcta: false, retro: 'Es un representante de un proveedor, no de la autoridad.' },
        { texto: 'Atiende a los clientes en el mostrador y les recomienda productos.', correcta: false, retro: 'Trabaja con los gestores del comercio, no con el público.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Cómo deben ubicarse en la droguería los productos no riesgosos que no son medicamentos?',
      opciones: [
        { texto: 'Junto a los medicamentos del mismo síntoma.', correcta: false, retro: 'La norma pide separarlos de los medicamentos.' },
        { texto: 'En una estantería independiente y separada.', correcta: true, retro: 'Exacto. Así lo exige la Resolución 1403 de 2007 [3].' },
        { texto: 'Donde el proveedor indique en su acuerdo comercial.', correcta: false, retro: 'La ubicación sigue la norma, no el acuerdo comercial.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Qué mostró la comparación de catálogos de autocuidado con las guías clínicas?',
      opciones: [
        { texto: 'Que todos los productos coincidían con las guías.', correcta: false, retro: 'La conformidad fue parcial y en algunas categorías, muy baja.' },
        { texto: 'Que buena parte de los productos no coincidía con las guías.', correcta: true, retro: 'Correcto. Entre el 59 % y el 65 % coincidía con las guías nacionales [1].' },
        { texto: 'Que las guías recomendaban siempre el producto más vendido.', correcta: false, retro: 'Las guías no se basan en ventas, sino en evidencia.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Mira una categoría desde la evidencia', texto: 'Revisa la ficha de la loratadina y piensa dónde la ubicarías en una categoría de alergia organizada por síntomas.', boton: 'Ver la ficha', ruta: '/vademecum/loratadina' },
    { titulo: 'Practica con un caso de alergia', texto: 'El caso de rinitis alérgica te ayuda a pensar qué necesita saber el cliente antes de elegir un producto de esa categoría.', boton: 'Ver el caso', ruta: '/casos-clinicos/rinitis-alergica' },
  ],
  ejemploResuelto: {
    titulo: 'Arango rediseña la categoría de gripa y tos',
    enunciado: 'Arango decide organizar la categoría por su cuenta y aceptar solo el apoyo material del laboratorio.',
    pasos: [
      { titulo: 'Separar', accion: 'Verifica que los caramelos y bebidas queden en una estantería aparte de los medicamentos.', porque: 'La norma exige estantería independiente para esos productos [3].' },
      { titulo: 'Agrupar', accion: 'Ordena los medicamentos de venta libre por síntoma: fiebre y dolor, congestión, tos y garganta.', porque: 'Así se organizan las categorías de autocuidado y se facilita la elección [1].' },
      { titulo: 'Priorizar', accion: 'Pide al director técnico que defina qué productos ocupan los lugares más visibles según la evidencia.', porque: 'Varios productos de tos y garganta no tienen respaldo en las guías [1].' },
      { titulo: 'Señalizar', accion: 'Coloca avisos que invitan a pedir consejo antes de elegir.', porque: 'La información de la etiqueta suele pasarse por alto [4].' },
      { titulo: 'Acordar', accion: 'Firma un acuerdo con el laboratorio sin premios al personal y con trato igual para la competencia.', porque: 'La norma prohíbe incentivos al personal que vende el producto [5].' },
    ],
    conclusion: 'La categoría vende y además protege al cliente. El laboratorio aporta muebles, pero no decide lo que el cliente ve primero.',
  },
  practica: {
    titulo: 'La sección digestiva',
    objetivo: [2, 3, 4],
    enunciado: 'Una droguería tiene en un mismo estante antiácidos, probióticos, galletas integrales y un medicamento con fórmula para el reflujo con un letrero de «oferta». El proveedor de probióticos pide el mejor lugar a cambio de un bono para los vendedores.',
    preguntas: [
      '¿Qué cambiarías en la ubicación de los productos?',
      '¿Qué problema tiene el letrero de oferta?',
      '¿Aceptarías el bono para los vendedores?',
    ],
    pistas: [
      'Piensa en la estantería independiente.',
      'Revisa las promociones de medicamentos con fórmula.',
      'Recuerda los incentivos al personal.',
    ],
    solucion: [
      'Las galletas deben ir en una estantería independiente y separada de los medicamentos [3].',
      'No se permiten promociones que incentiven la compra de medicamentos con fórmula [5].',
      'No: la norma prohíbe incentivos en dinero o en especie al personal que vende el producto [5].',
    ],
  },
  caso: {
    titulo: 'El catálogo de temporada',
    objetivo: [3],
    contexto: 'Para la temporada de lluvias, el equipo propone llenar la mejor zona de la categoría de tos con los jarabes de mayor margen, sin revisar su respaldo.',
    pregunta: '¿Qué le recomiendas al equipo?',
    opciones: [
      { texto: 'Aceptar, porque el margen es lo que decide la categoría.', correcta: false, retro: 'El margen importa, pero no puede ser el único criterio.' },
      { texto: 'Revisar primero qué productos tienen respaldo en las guías.', correcta: true, retro: 'Correcto. En tos, el respaldo de muchos productos es débil [1].' },
      { texto: 'Quitar toda la categoría de tos de la droguería.', correcta: false, retro: 'La categoría responde a una necesidad real del cliente.' },
    ],
  },
  errores: [
    { error: 'Dejar que el proveedor decida la ubicación de toda la categoría.', correccion: 'El capitán también ubica a la competencia y puede favorecer a las marcas más grandes [2].' },
    { error: 'Mezclar medicamentos con otros productos en el mismo estante.', correccion: 'Los productos no riesgosos van en una estantería independiente y separada [3].' },
    { error: 'Ordenar la categoría solo por margen o por marca.', correccion: 'Buena parte de los productos de autocuidado no coincide con las guías clínicas [1].' },
    { error: 'Confiar en que el cliente leerá toda la etiqueta.', correccion: 'En la autoselección, la información necesaria para un uso seguro suele pasarse por alto [4].' },
    { error: 'Aceptar premios al personal por recomendar una marca.', correccion: 'La norma prohíbe esos incentivos en los medicamentos de venta libre [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué ventaja obtiene un proveedor con la capitanía de categoría?', respuesta: 'Acceso preferente a los mejores espacios del estante y más ventas.' },
    { objetivo: 2, pregunta: '¿Qué criterio prevalece si compras y el director técnico no están de acuerdo?', respuesta: 'El criterio técnico del director del servicio farmacéutico.' },
    { objetivo: 3, pregunta: '¿Qué conformidad con guías internacionales tuvo el catálogo con peor resultado?', respuesta: 'El 17 %.' },
    { objetivo: 4, pregunta: '¿Cómo pueden aparecer los medicamentos con fórmula en el sitio web de una droguería?', respuesta: 'Solo como resultado de la búsqueda activa del paciente, sin pestañas por indicación.' },
  ],
  resumen: [
    'La gestión por categorías decide qué ve el cliente, y los grandes proveedores suelen dominarla [2].',
    'La droguería solo vende ciertos productos y debe separar de los medicamentos los que no lo son [3].',
    'Una buena categoría ayuda a elegir y prioriza lo que tiene respaldo en la evidencia [1,4].',
    'La norma prohíbe incentivos al personal en venta libre y promociones de medicamentos con fórmula [5].',
  ],
  referencias: [BARLAGE, ARMSTRONG, RES1403, LIU, RES1896],
  keywords: ['gestión por categorías', 'droguería', 'capitán de categoría', 'surtido', 'Resolución 1403 de 2007', 'marketing farmacéutico'],
};
