/**
 * Clase 10. Fuentes leídas en su texto oficial el 22-dic-2026: Resolución 1160 de 2016 (parte
 * resolutiva; Anexo 1, capítulos 1, 2, 5, 8, 9 y 14 a 17; Anexo 2, capítulos 2, 13; criterios de
 * calificación y numerales citados de los Anexos 3 y 4); Resolución 2190 de 2020 completa;
 * Decreto 335 de 2022 (artículos 3, 5, 6, 10, 11 y 17); OMS, Serie de Informes Técnicos 986,
 * Anexo 2 (introducción y capítulo 1). De Sanni 2024 y Regis 2021, texto completo.
 *
 * Qué adoptó Colombia: los considerandos dicen que los manuales se estructuraron con el Anexo 4
 * del Informe 37 (Serie 908) y el Anexo 6 del Informe 45 (Serie 961). La versión de la OMS de
 * 2014 (Informe 48, Serie 986) no aparece en la resolución.
 *
 * Plazos: la 2190 de 2020 dio nueva redacción a los artículos 5, 6 y 10 y derogó la 886 de
 * 2019. Los Anexos 1 a 4 se deben cumplir desde el 1 de septiembre de 2022. Quien tenía un
 * certificado vigente con las normas anteriores podía seguir hasta su vencimiento.
 *
 * La calificación «menor» casi no aparece en las guías: se contaron 6 numerales en el texto
 * extraído del PDF de Minsalud. La clase solo dice «muy pocos».
 * El caso de Danis es inventado.
 */
import { res1160, res2190, dec335, trs986, sanni, regis } from './fuentes.mjs';

export default {
  titulo: 'Resolución 1160 de 2016 y la adopción del Informe 37 OMS: alcance para el SGC',
  estiloCitas: 'vancouver',
  duracion: 21,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Si trabajas en un laboratorio, la norma de hoy es la que un inspector lleva bajo el brazo. Tiene más de cien páginas y nadie se la aprende. Lo que sí se puede aprender es cómo está armada y cómo decide qué es grave. Con eso, encuentras lo demás.' },
  objetivo: 'El objetivo de esta clase es que uses la Resolución 1160 como herramienta de trabajo: que sepas a quién obliga, qué le pide al sistema de calidad y cómo calificar un hallazgo sin exagerarlo ni esconderlo.',
  gancho: {
    titulo: 'Tres hallazgos antes del almuerzo',
    texto: 'En Villavicencio, Danis dirige la autoinspección de un laboratorio de inyectables. Lleva media mañana y ya tiene tres apuntes. En la sala de revisión, una persona mira viales contra la luz desde las seis, y no hay registro de sus descansos. En la carpeta de personal, el examen de la vista de otra venció hace un mes. Y en un perfil de cargo falta el nombre de quien hace los reemplazos. El gerente le pide el resumen en una frase: «¿Estamos bien o estamos mal?». Danis todavía no contesta. Los tres apuntes ocupan una línea cada uno, pero no pesan lo mismo. ¿Cómo los ordenarías?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Un hombre y una mujer conversan ante un computador portátil, con un cuaderno abierto sobre la mesa.',
      pie: 'La autoinspección empieza en una mesa, con la guía abierta y las preguntas repartidas.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/laminillas-de-vidrio-sobre-un-filtro.webp', ancho: 708, alto: 531,
      alt: 'Cuatro vistas al microscopio de un filtro. En las dos de la izquierda brillan escamas de vidrio de colores; en las de la derecha, casi no se distinguen.',
      pie: 'Laminillas de vidrio desprendidas de viales, atrapadas en un filtro. Cada fila muestra **el mismo punto con dos luces**. A la izquierda, con la luz de frente, las escamas brillan en colores. A la derecha, con la luz de lado, desaparecen. Las flechas señalan los fragmentos. Las provocaron en un laboratorio, con calor y una solución agresiva, para estudiar cómo encontrarlas [5]. Por eso la iluminación de quien revisa importa tanto.',
      credito: { fuente: 'Sanni AM, Opalade AA, Shamirian A, et al. Appl Microsc. 2024;54:9, figura 3', url: 'https://doi.org/10.1186/s42649-024-00101-3', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/viales-con-liofilizado-salpicado.webp', ancho: 780, alto: 447,
      alt: 'Cuatro grupos de viales de vidrio: líquido con burbujas, vidrio empañado por una película blanca, producto que trepa por la pared y producto con superficie irregular.',
      pie: 'Defectos que aparecen cuando un producto se congela y se seca dentro del vial. En A, el líquido burbujea. En B, una película blanca empaña los dos viales de la izquierda; compáralos con los dos de la derecha, más limpios. En C, el producto trepó por la pared. En D, quedó irregular porque hirvió. Los autores explican que dependen del vidrio y del vacío [6]. Un defecto de aspecto también se investiga, porque habla del proceso.',
      credito: { fuente: 'Regis F, Arsiccio A, Bourlès E, et al. Pharmaceutics. 2021;13(11):1766, figura 1', url: 'https://doi.org/10.3390/pharmaceutics13111766', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    { pregunta: '¿Un hallazgo es grave por el daño que causó o por el que puede causar?', respuesta: 'Por el que puede causar. La guía mira el impacto posible en el producto y en quien lo recibe, aunque ese día no haya pasado nada.' },
    { pregunta: '¿Una guía de la OMS es obligatoria en Colombia por ser de la OMS?', respuesta: 'No. Obliga cuando una norma colombiana la adopta o la usa como base. La versión importa, y en esta clase vas a ver cuál fue.' },
  ],
  objetivos: [
    'Decir a quién obliga la Resolución 1160 y qué hay en cada uno de sus cuatro anexos.',
    'Separar lo que Colombia adoptó de la OMS de las versiones que salieron después.',
    'Clasificar un hallazgo como crítico, mayor o menor con el criterio de la guía.',
    'Conducir una autoinspección que termine en acciones y no en un archivo.',
  ],
  conceptos: [
    { icono: 'BookOpen', termino: 'Buenas prácticas de manufactura', definicion: 'La parte del sistema de calidad que asegura que un medicamento se produce y se controla siempre igual, según su uso y su registro [1].' },
    { icono: 'FileSearch', termino: 'Guía de inspección', definicion: 'La lista de preguntas con que se verifica el manual. Cada una trae escrita su criticidad [1].' },
    { icono: 'AlertTriangle', termino: 'Hallazgo crítico', definicion: 'Incumplimiento con alto impacto en la calidad, que puede poner en peligro a quien usa el producto [1].' },
    { icono: 'Search', termino: 'Autoinspección', definicion: 'Revisión que la empresa se hace a sí misma para encontrar fallas en las buenas prácticas y corregirlas. Mínimo una vez al año [1].' },
    { icono: 'BadgeCheck', termino: 'Certificado de cumplimiento', definicion: 'Documento del INVIMA que confirma, después de una visita, que el establecimiento cumple con las buenas prácticas [2].' },
  ],
  mapa: {
    centro: 'Resolución 1160 de 2016',
    ramas: [
      { titulo: 'De dónde viene', icono: 'Globe', nodos: ['Informe 37, no estériles', 'Informe 45, estériles', 'No es la versión de 2014'] },
      { titulo: 'Qué trae', icono: 'Files', nodos: ['Dos manuales', 'Dos guías de inspección'] },
      { titulo: 'Qué le pide al sistema', icono: 'Settings', nodos: ['Liberar por lote', 'Investigar desviaciones', 'Aprobar cambios'] },
      { titulo: 'Cómo califica', icono: 'Scale', nodos: ['Crítico', 'Mayor', 'Menor'] },
      { titulo: 'Cómo te preparas', icono: 'ClipboardCheck', nodos: ['Autoinspección anual', 'Informe', 'Seguimiento'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una norma con cuatro cajones',
      parrafos: [
        'Una resolución de más de cien páginas asusta menos cuando sabes dónde queda cada cosa. La 1160 tiene unas pocas hojas de articulado y cuatro anexos grandes.',
        'El **primer anexo** es el manual general de buenas prácticas, para todo medicamento. El **segundo** es el manual para estériles, y se suma al primero; no lo reemplaza. El **tercero** y el **cuarto** son las guías de inspección de cada manual [1]. Es decir, dos libros que dicen qué hacer y dos listas que preguntan si lo hiciste.',
        'Al laboratorio de Danis, que hace inyectables, le aplican los cuatro. A uno que solo hace jarabes, el primero y el tercero.',
        '¿Y a quién obliga? A todo fabricante de medicamentos que se vendan en Colombia, **esté en el país o fuera de él** [1]. La fábrica de la India que exporta a Bogotá también responde por estas páginas. Además, la aplicación de las buenas prácticas debe estar a cargo de la dirección técnica de un químico farmacéutico [1].',
      ],
    },
    {
      titulo: 'Qué adoptó Colombia y qué no',
      parrafos: [
        'La OMS publica guías; no legisla. Cada país decide si las vuelve norma y con qué texto. En 2016, Colombia todavía usaba una guía de la OMS de 1992, así que la actualización hacía falta [1].',
        'Para escribir los manuales, el Ministerio tomó como base dos documentos. El anexo 4 del **Informe 37** de la OMS para el manual general, y el anexo 6 del **Informe 45** para el de estériles [1]. No fue un simple «cúmplase lo que diga la OMS». Los dos textos se revisaron y quedaron escritos dentro de la resolución. Lo obligatorio es ese texto, no el original en inglés.',
        'La OMS siguió publicando. En 2014 renovó la guía general, y el cambio se nota desde el título del primer capítulo: donde antes decía garantía de calidad, ahora dice **sistema de calidad farmacéutico** [3]. Esa versión pide más cosas, como la gestión de riesgos y la revisión por la dirección. Existía cuando salió la resolución colombiana, pero la resolución no la menciona.',
        '¿Entonces la ignoramos? No. Es una buena guía, y hay clientes y países que la exigen. Solo hay que nombrarla bien: para un laboratorio en Colombia es una **recomendación** o un compromiso con el cliente, no el texto con que el INVIMA certifica. La próxima clase la abrimos completa.',
      ],
    },
    {
      titulo: 'Lo que le exige a tu sistema',
      parrafos: [
        'El primer capítulo del manual enumera lo que debe asegurar el sistema de garantía de calidad. Leído de corrido parece una lista más. Funciona mejor si lo agrupas en tres preguntas.',
        '**¿Está todo escrito y repartido?** Las operaciones, los controles y las responsabilidades de cada cargo. **¿Sabes lo que pasó?** Las desviaciones se reportan, se investigan y se registran, y la calidad del producto se evalúa con regularidad. **¿Alguien decide antes de actuar?** Un cambio se aprueba antes de aplicarlo. Y ningún lote se vende antes de que una persona autorizada certifique que se hizo como dice el registro sanitario [1].',
        'Hay una frase que conviene leerle a un gerente. El objetivo de calidad es responsabilidad de la **alta dirección**, y necesita la participación de todos los niveles [1]. Es decir, la calidad no es el departamento que está al fondo del pasillo.',
        'La Resolución 1160 no te dice con qué programa llevar los documentos ni qué formato usar. Pide un resultado. Cómo llegar a él es diseño tuyo, y por eso dos laboratorios pueden cumplir de maneras distintas.',
      ],
    },
    {
      titulo: 'Crítico, mayor o menor: quién lo decide',
      parrafos: [
        'Volvamos a los tres apuntes de Danis. La tentación es ordenarlos por instinto. La guía ya hizo ese trabajo: cada pregunta trae una letra al lado, y la letra depende del **impacto** del incumplimiento.',
        '**Crítico** quiere decir impacto alto en la calidad y posible peligro para las personas. **Mayor**, impacto medio. **Menor**, impacto bajo, sin afectar la seguridad de quien lo usa [1]. No es una nota de disciplina. Un orden impecable en la carpeta no baja de categoría un riesgo real.',
        'Ahora busca los tres. Para los inyectables, la guía pregunta si está definida la duración y la frecuencia del descanso de quienes revisan viales, y si se registra. Es **crítico**. Pregunta también si se les mide la vista con regularidad. Es **mayor**. Y la suplencia en el perfil de cargo es **menor** [1].',
        '¿Por qué tanto por un descanso? Piensa en la tarea. Cada vial inyectable se revisa uno por uno, buscando partículas u otros defectos [1]. Es mirar vidrio durante horas. Hay fragmentos que solo brillan con cierta luz [5]. Unos ojos cansados dejan pasar lo que unos ojos frescos ven, y lo que pasa termina en una vena.',
        'Al recorrer las guías se nota otra cosa. Los numerales menores son muy pocos. Casi todo está marcado como crítico o como mayor. Si en tu autoinspección todo sale «menor», quizá no estás mirando el proceso. Estás mirando la carpeta.',
      ],
    },
    {
      titulo: 'Una autoinspección que sirva',
      parrafos: [
        'El manual pide autoinspección **al menos una vez al año**, y también en momentos especiales: después de un retiro, cuando hay rechazos repetidos o cuando la autoridad anuncia visita [1].',
        'Las reglas son pocas y tienen sentido. Hay un procedimiento escrito. El equipo conoce su campo y puede mirar con objetividad; pueden ser personas de la casa o de fuera. Al final hay un **informe** con resultados, conclusiones y acciones. Y la dirección revisa ese informe y su seguimiento [1].',
        'Falta lo que ninguna norma puede obligar: las ganas de encontrar. La mejor pregunta de una autoinspección no es «¿tienes el procedimiento?». Es «muéstrame cómo lo haces». Danis no encontró la falta de descansos en un papel. La encontró porque se quedó veinte minutos en la sala.',
        'Un buen informe también dice lo que no se alcanzó a revisar. Así, quien lo lee sabe que ese silencio no significa que todo estaba bien.',
      ],
    },
    {
      titulo: 'Qué está vigente y cómo cerró Danis el día',
      parrafos: [
        'La 1160 dio tiempo para adaptarse, y ese plazo se movió más de una vez. La versión que vale es la de la Resolución 2190 de 2020: los cuatro anexos se deben cumplir desde el **1 de septiembre de 2022** [4]. Si encuentras un manual que cita la Resolución 886 de 2019 para los plazos, corrígelo. La 2190 la derogó. También cambió la forma de validar los procesos para certificarse. Se hace por etapas, según el riesgo, con un protocolo general y un cronograma con fechas [4].',
        'El trámite del certificado también se movió. La 1160 remite a un decreto de 2001 que ya fue derogado. Ahora se lee en el **Decreto 335 de 2022**. Entre los requisitos está presentar una autoevaluación [2]. Si el INVIMA encuentra fallas que permiten seguir trabajando, da un concepto condicionado. La empresa tiene hasta tres meses para pedir que se verifiquen las correcciones. Si no lo pide, el concepto pasa a «no cumple» [2].',
        'Danis volvió donde el gerente con una frase, como le habían pedido: «Tenemos un hallazgo crítico y lo empezamos a cerrar hoy». Antes de salir, la sala ya tenía turnos con descansos y un registro sencillo. Después revisó qué lotes había mirado esa persona sin parar. Dos seguían en bodega. Se volvieron a inspeccionar.',
        'En uno apareció un vial con un brillo pequeño, casi en el fondo. El lote quedó retenido y se abrió una investigación. Nadie estaba feliz, pero nadie dijo que había sido tiempo perdido.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Los cuatro anexos y para qué los abres',
      alt: 'Los anexos 1 y 2 son los manuales general y de estériles; los anexos 3 y 4 son sus guías de inspección.',
      columnas: ['Anexo', 'Qué es', 'Base de la OMS', 'Cuándo lo buscas'],
      filas: [
        ['1', 'Manual general', 'Informe 37, anexo 4', 'Escribes un procedimiento o decides cómo hacer algo'],
        ['2', 'Manual de estériles', 'Informe 45, anexo 6', 'Fabricas inyectables, colirios u otro estéril'],
        ['3', 'Guía de inspección general', 'Informe 37, anexo 4', 'Preparas una autoinspección o una visita'],
        ['4', 'Guía de inspección de estériles', 'Informe 45, anexo 6', 'Lo mismo, para las áreas estériles'],
      ],
      fuente: 'Resolución 1160 de 2016, considerandos y artículos 3 a 6 [1].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'La OMS publica, Colombia decide',
      alt: 'Colombia adoptó en 1995 la guía de la OMS de 1992, y en 2016 pasó a los informes 37 y 45; la versión de 2014 no se incorporó.',
      hitos: [
        { cuando: '1992', titulo: 'Informe 32 de la OMS', texto: 'Guía de buenas prácticas de manufactura.', tono: 'normal' },
        { cuando: '1995', titulo: 'Colombia la adopta', texto: 'Con la Resolución 3183, hoy derogada [1].', tono: 'bien' },
        { cuando: '2014', titulo: 'Nueva guía general de la OMS', texto: 'Informe 48. Introduce el sistema de calidad farmacéutico [3].', tono: 'normal' },
        { cuando: '2016', titulo: 'Resolución 1160', texto: 'Se basa en los informes 37 y 45, anteriores a 2014 [1].', tono: 'bien' },
        { cuando: '2020', titulo: 'Resolución 2190', texto: 'Fija el 1 de septiembre de 2022 para cumplir los cuatro anexos [4].', tono: 'alerta' },
        { cuando: '2022', titulo: 'Decreto 335', texto: 'Nuevo trámite del certificado [2].', tono: 'bien' },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Los tres apuntes de Danis, con su letra',
      alt: 'La falta de registro de descansos es crítica, el examen de la vista vencido es mayor y la suplencia ausente en el perfil es menor.',
      columnas: ['Lo que vio', 'Lo que pregunta la guía', 'Letra', 'Qué hace y cuándo'],
      filas: [
        ['Revisión de viales sin descansos registrados', 'Anexo 4, numeral 17.8', '**Crítico**', 'Hoy: corrige el turno y revisa los lotes afectados'],
        ['Examen de la vista vencido', 'Anexo 4, numeral 17.6', '**Mayor**', 'Esta semana: examen, y otra persona revisa mientras tanto'],
        ['Perfil de cargo sin suplente', 'Anexo 3, numeral 9.3.2', '**Menor**', 'Este mes: se completa el perfil'],
      ],
      nota: 'Los plazos de la última columna son un ejemplo nuestro. La resolución pone la letra; el tiempo de respuesta lo fija tu procedimiento, según el riesgo.',
      fuente: 'Resolución 1160 de 2016, anexos 3 y 4 [1].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'clave',
      titulo: 'La letra es del numeral, no de tu estado de ánimo',
      texto: 'Antes de calificar, busca la pregunta en la guía y copia su criticidad. Si crees que en tu caso el riesgo es más alto, súbela y explica por qué. Bajarla porque «aquí nunca ha pasado nada» no es un argumento.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'De lo que viste a lo que se hace',
      alt: 'Un hallazgo se contiene si hay producto en riesgo, se califica con la guía y se cierra solo cuando se comprueba que la acción funcionó.',
      preguntas: [
        { pregunta: '¿Hay producto que pudo quedar afectado?', respuestas: [
          { cuando: 'Sí', hacer: 'Se retiene antes de seguir la visita. Se avisa a la persona que libera.', tono: 'alto', sigue: true },
          { cuando: 'No', hacer: 'Se anota la evidencia: qué, dónde, cuándo y quién lo mostró.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Qué letra tiene ese numeral?', respuestas: [
          { cuando: 'Crítico', hacer: 'La dirección lo sabe hoy. La acción empieza hoy.', tono: 'alto', sigue: true },
          { cuando: 'Mayor o menor', hacer: 'Entra al plan, con responsable y fecha.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: 'Llegó la fecha. ¿El problema dejó de ocurrir?', respuestas: [
          { cuando: 'No, o no se midió', hacer: 'No se cierra. Se busca otra causa.', tono: 'alto' },
          { cuando: 'Sí, y hay datos', hacer: 'Se cierra y se revisa de nuevo en la próxima autoinspección.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaboración nuestra, con el capítulo 8 del Anexo 1 [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un cliente de otro país te pide «cumplir la guía de la OMS de 2014». Tienes el certificado vigente del INVIMA. ¿Qué le contestas?',
      opciones: [
        { texto: 'Que el certificado del INVIMA ya demuestra que la cumples.', correcta: false, retro: 'El certificado prueba el cumplimiento de la 1160, que parte de textos anteriores. La versión de 2014 agrega exigencias.' },
        { texto: 'Que no puedes, porque en Colombia esa versión no está autorizada.', correcta: false, retro: 'Nadie te prohíbe hacer más de lo exigido. La norma pone el piso, no el techo.' },
        { texto: 'Que revisarás las diferencias y le dirás qué cumples y qué falta.', correcta: true, retro: 'Una comparación numeral por numeral es la respuesta honesta. Lo que falte puede volverse un plan acordado con el cliente.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 1,
      pregunta: 'Un lote está perfecto en todos los análisis. La persona autorizada está de viaje y el camión espera. ¿Puede salir?',
      opciones: [
        { texto: 'Sí, si el jefe de producción firma por ella ese día.', correcta: false, retro: 'Producción no puede certificar su propio trabajo. La función se puede delegar, pero en alguien calificado y según un procedimiento.' },
        { texto: 'No, hasta que certifique ella o su delegado calificado.', correcta: true, retro: 'Ningún lote se vende antes de esa certificación [1]. Por eso conviene tener al delegado nombrado antes del viaje.' },
        { texto: 'Sí, porque los análisis conformes equivalen a la liberación.', correcta: false, retro: 'Los análisis miran unas muestras. La liberación también mira el registro del lote, los cambios y las desviaciones.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'En una planta de jarabes, el personal que investiga desviaciones no deja nada por escrito. Dicen: «Las resolvemos en el momento». ¿Cómo lo calificas?',
      opciones: [
        { texto: 'Busco el numeral de desviaciones en la guía y uso su letra.', correcta: true, retro: 'Es el orden correcto. Para el sistema que reporta, investiga y registra desviaciones, la guía marca «mayor» [1]. Con esa base se discute lo demás.' },
        { texto: 'Menor, porque el problema se resuelve y solo falta el papel.', correcta: false, retro: 'Sin registro nadie puede ver si la misma falla se repite cada semana. No falta un papel: falta la memoria del proceso.' },
        { texto: 'Crítico, porque todo lo que no se escribe pone en peligro a alguien.', correcta: false, retro: 'Si todo es crítico, nada lo es. Calificar de más también daña el sistema, porque la gente deja de creerle.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Califica hallazgos de una planta', texto: 'Situaciones de fabricación, control y liberación. En cada una decides y luego lees la explicación.', boton: 'Abrir el examen de calidad', ruta: '/examenes/examen-de-calidad-farmaceutica' },
    { titulo: 'Mira lo que hay al otro lado del vial', texto: 'La ceftriaxona es un polvo para reconstituir e inyectar. Lee su monografía y piensa qué revisarías en cada frasco antes de liberarlo.', boton: 'Ver la ceftriaxona', ruta: '/vademecum/ceftriaxona' },
  ],
  ejemploResuelto: {
    titulo: 'El tapón que nadie anotó',
    enunciado: 'En la misma autoinspección, una operaria cuenta que ayer la línea de llenado se detuvo nueve minutos porque un tapón se atascó. Lo sacó con una pinza estéril y siguió. En el registro del lote no aparece nada. El lote sigue en cuarentena. ¿Qué hace el equipo de Danis?',
    pasos: [
      { titulo: 'Agradece y protege el dato', accion: 'Le dan las gracias a la operaria y lo escriben con sus palabras, con hora y sitio.', porque: 'Si contar algo trae castigo, mañana nadie cuenta nada. Este hallazgo existe porque alguien habló.' },
      { titulo: 'Mira el producto primero', accion: 'Confirman que el lote no ha salido y lo dejan retenido.', porque: 'Una intervención en el área de llenado estéril puede contaminar. Primero se cuida lo que todavía se puede cuidar.' },
      { titulo: 'Encuentra el incumplimiento real', accion: 'No es que el tapón se atascara. Es que hubo una **desviación sin registro ni aprobación** [1].', porque: 'Las máquinas se atascan. Lo que el manual exige es que esa salida del procedimiento se autorice por escrito.' },
      { titulo: 'Usa la guía para la letra', accion: 'En la guía general, las preguntas del capítulo 16 sobre desviaciones están marcadas como críticas [1].', porque: 'Con la letra en la mano, la conversación con producción deja de ser «tú exageras».' },
      { titulo: 'Pregunta por qué nadie lo anotó', accion: 'El formato no tenía espacio para paradas cortas, y la supervisora había dicho que «menos de diez minutos no cuenta».', porque: 'Ahí está la causa. Corregir solo a la operaria la dejaría intacta.' },
      { titulo: 'Decide el lote con datos', accion: 'Calidad revisa el monitoreo del aire de esos nueve minutos, la posición de los viales y los resultados. Con eso, la persona autorizada decide.', porque: 'El lote no se libera por compasión ni se rechaza por susto.' },
    ],
    conclusion: 'El formato se cambió esa semana y las paradas cortas empezaron a verse: once en un mes. El tapón no era un accidente. Era un ajuste de la máquina que llevaba meses avisando.',
  },
  practica: {
    titulo: 'Prepara la visita', objetivo: [1, 3, 4],
    enunciado: 'Un laboratorio de Bogotá fabrica tabletas y, desde hace poco, gotas oftálmicas estériles. Pide certificar el área nueva. Tú coordinas la preparación. Al revisar encuentras esto: la autoinspección del año pasado cubrió solo tabletas; el informe tiene doce acciones, y cinco siguen abiertas sin fecha; el jefe de control de calidad le reporta al jefe de producción.',
    preguntas: ['¿Qué anexos debes tener abiertos y por qué?', '¿Qué hallazgo es de estructura, y no se arregla con un formato?', '¿Qué haces con las cinco acciones abiertas antes de la visita?'],
    pistas: ['Las gotas oftálmicas son estériles. Recuerda que el segundo anexo se suma al primero.', 'Mira quién puede frenar a quién en ese organigrama.', 'La norma pide seguimiento y que la dirección lo revise. Poner una fecha inventada no es seguimiento.'],
    solucion: [
      '**Los cuatro.** El manual general y su guía para toda la planta, y los de estériles para el área de gotas. El anexo de estériles complementa al general; no lo sustituye [1].',
      '**El organigrama.** Los jefes de producción y de control de calidad deben ser independientes entre sí [1]. Si calidad le reporta a producción, el que tiene afán es el jefe de quien puede decir no. Eso lo cambia la gerencia, no un procedimiento.',
      '**Las cinco acciones** se revisan una por una con la dirección: cuál sigue siendo necesaria, qué riesgo tiene hoy, quién responde y cuándo. Las que toquen producto van primero. Si alguna no alcanza a cerrarse, se muestra tal cual, con lo que se hizo mientras tanto.',
      'Y falta la autoinspección del área de gotas. Sin ella, la autoevaluación que pide el trámite [2] hablaría de una planta que ya no existe. Prepara también el protocolo general de validación, el cronograma y al menos un producto validado por forma farmacéutica: la Resolución 2190 los pide para certificar estériles por primera vez o por ampliación [4].',
    ],
  },
  caso: {
    titulo: 'La noche anterior', objetivo: [3, 4],
    contexto: 'Mañana llega el INVIMA a un laboratorio de Barranquilla. A las siete de la noche descubres que faltan las firmas de verificación en tres registros de lote del mes pasado. Los análisis están completos y los lotes ya se vendieron. La supervisora recuerda bien esos días y ofrece firmar ahora, con la fecha de entonces. «Yo sí estuve ahí», dice. «Es solo ponerlo al día».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Aceptas las firmas, porque la verificación sí ocurrió y ella lo confirma.', correcta: false, retro: 'Una firma con fecha de otro día es un dato falso, aunque la persona diga la verdad. Convierte un hallazgo en una falta mucho más grave.' },
      { texto: 'Retiras los tres registros de la carpeta y los explicas solo si preguntan.', correcta: false, retro: 'Ocultar un registro rompe la confianza en todos los demás. Un inspector que lo descubre empieza la visita de nuevo.' },
      { texto: 'Dejas los espacios como están y esperas a ver si los encuentran.', correcta: false, retro: 'No mientes, pero tampoco gestionas. El problema sigue ahí, y ahora además sabes que existe.' },
      { texto: 'Abres la desviación con fecha de hoy y evalúas el riesgo de los lotes.', correcta: true, retro: 'La verdad con su fecha real. Muestras que el sistema encuentra sus fallas y las investiga, que es justo lo que pide la norma [1].' },
    ],
  },
  errores: [
    { error: 'Decir que en Colombia rige «la guía de la OMS».', correccion: 'Rige el texto de la Resolución 1160, que se basó en los informes 37 y 45. Las versiones posteriores son recomendaciones [1].' },
    { error: 'Usar solo el anexo de estériles en una planta de inyectables.', correccion: 'Ese anexo complementa al general. Una planta estéril responde por los dos manuales y las dos guías [1].' },
    { error: 'Calificar un hallazgo según la cara del jefe.', correccion: 'Busca el numeral y su letra. Después discute los tiempos, no la gravedad.' },
    { error: 'Cerrar una acción cuando se entrega el documento.', correccion: 'Se cierra cuando el problema dejó de ocurrir y puedes mostrarlo.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Un laboratorio extranjero vende tabletas en Colombia. ¿Le aplica la resolución?', respuesta: 'Sí. Obliga a los fabricantes de medicamentos que se comercialicen en el país, estén donde estén.' },
    { objetivo: 1, pregunta: '¿Qué diferencia hay entre un manual y una guía de inspección?', respuesta: 'El manual dice qué se debe hacer. La guía pregunta si se hizo y trae la criticidad de cada punto.' },
    { objetivo: 2, pregunta: '¿Qué idea trajo la guía de la OMS de 2014 que no está con ese nombre en la norma colombiana?', respuesta: 'El sistema de calidad farmacéutico. El texto colombiano habla de garantía de calidad.' },
    { objetivo: 3, pregunta: '¿Qué separa a un hallazgo crítico de uno menor?', respuesta: 'El impacto posible en la calidad y en la seguridad de las personas. No depende del trabajo que cueste corregirlo.' },
    { objetivo: 4, pregunta: '¿Cuándo se hace una autoinspección fuera del calendario?', respuesta: 'Después de un retiro, ante rechazos repetidos o cuando se anuncia una visita de la autoridad.' },
    { objetivo: 4, pregunta: '¿Quién debe revisar el informe y las acciones?', respuesta: 'La dirección de la compañía. Sin ella, las acciones que cuestan plata no avanzan.' },
  ],
  resumen: [
    'La 1160 son **dos manuales y dos guías** de inspección. Los estériles usan los cuatro.',
    'Colombia se basó en los informes **37 y 45** de la OMS. La versión de 2014 es una recomendación.',
    'La gravedad la da el **impacto**, y cada numeral de la guía ya trae su letra.',
    'La autoinspección se hace **al menos una vez al año** y termina en acciones comprobadas.',
    'Los cuatro anexos se exigen desde el **1 de septiembre de 2022**. El trámite del certificado está hoy en el **Decreto 335**.',
  ],
  referencias: [
    res1160('Artículos 1 a 8; Anexo 1, numerales 1.2, 1.3, 2.1, 8.1 a 8.6, 9.6, 9.11 a 9.13 y 16.3; Anexo 2, numeral 13.8; Anexo 3, numerales 1.2.10, 9.3.2 y 16.3; Anexo 4, numerales 17.4 a 17.8'),
    dec335('Artículos 3, 6 y 17'),
    trs986('Introducción y capítulo 1'),
    res2190('Artículos 1 a 4'),
    sanni,
    regis,
  ],
  keywords: ['Resolución 1160 de 2016', 'Informe 37 OMS', 'buenas prácticas de manufactura Colombia', 'hallazgo crítico mayor y menor', 'autoinspección farmacéutica', 'guía de inspección INVIMA BPM'],
};
