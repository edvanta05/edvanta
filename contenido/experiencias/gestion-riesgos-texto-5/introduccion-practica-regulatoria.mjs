/**
 * Clase 29. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1), Decreto 335 de 2022 y Nurjadi 2021.
 * Solo resumen: Hibbert 2018. Leído en lo que se cita: Resolución 1160 de 2016.
 *
 * Límites que la clase dice: el estudio de las duchas es de un solo hospital, compara antes y
 * después, y la bandeja se instaló sin suspender el ácido acético. Las investigaciones
 * de Hibbert son de hospitales, no de plantas farmacéuticas.
 *
 * El caso de Tuluá, sus personas y sus cifras son inventados y así se avisa.
 */
import { NURJADI, HIBBERT, Q9, D335, R1160 } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: de la teoría a la práctica regulatoria',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida a la última unidad del Curso de Gestión de Riesgos en la Calidad Farmacéutica. Ya sabes hacer las preguntas, usar las herramientas y llevarlas a la limpieza, los cambios y los proveedores. Falta lo que más cuesta: que el análisis salga de la carpeta y mueva algo en la planta. Hoy vas a abrir un armario lleno de evaluaciones con una sola pregunta en la mano.' },
  objetivo: 'El objetivo de esta clase es que puedas distinguir una evaluación de riesgos que decide algo de una que solo ocupa espacio, y que sepas llevarla a una decisión, un responsable y una prueba.',
  gancho: {
    titulo: 'Sesenta y dos hojas y un papelito amarillo',
    texto: 'Hortensia acaba de recibir el cargo de coordinadora de calidad en una planta de Tuluá, Valle del Cauca. Con el cargo venía una llave, y la llave abre un armario. Adentro hay sesenta y dos evaluaciones de riesgo, todas firmadas y con su tabla de colores. El director le pide que las ordene por si llega una visita. Ella saca un papelito amarillo, escribe una pregunta y la pega en la primera carpeta: «¿Qué decisión cambió esta hoja?». La abre, busca la respuesta y no la encuentra. Le quedan sesenta y una.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/empleo-farmaceutico.webp', ancho: 1440, alto: 811,
      alt: 'Un hombre de chaqueta oscura, sentado frente a un computador portátil, lee con una sonrisa una hoja que tiene en las manos.',
      pie: 'Leer una evaluación vieja toma cinco minutos. Lo útil es preguntarle qué cambió después de que la firmaron.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/habitaciones-con-desagues-contaminados-en-el-tiempo.webp', ancho: 1400, alto: 463,
      alt: 'Gráfico de barras de tres colores, uno por pabellón. La primera barra llega a veinte habitaciones. Las siguientes bajan a menos de cinco y vuelven a subir a mediados de 2020.',
      pie: 'Cada barra cuenta las habitaciones con la bacteria en el desagüe. La primera línea punteada marca el inicio del ácido acético y la segunda, el cambio a otro desinfectante. El desagüe mejoró rápido. Los pacientes, no [2].',
      credito: { fuente: 'Nurjadi D, Scherrer M, Frank U, et al. Microbiol Spectr. 2021;9(3):e01380-21, figura 3', url: 'https://doi.org/10.1128/Spectrum.01380-21', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/ducha-de-hospital-antes-y-despues-del-cambio.webp', ancho: 810, alto: 356,
      alt: 'Tres fotos de duchas de hospital. A la izquierda, una ducha a ras de piso. En el centro, una bandeja blanca levantada que deja ver el desagüe viejo en el suelo. A la derecha, la bandeja puesta, con el desagüe corrido hacia una esquina.',
      pie: 'La ducha antes, la bandeja levantada y la bandeja en su sitio. El desagüe quedó lejos del chorro y la bandeja se puede sacar para esterilizarla. Es una decisión que se puede fotografiar [2].',
      credito: { fuente: 'Nurjadi D, Scherrer M, Frank U, et al. Microbiol Spectr. 2021;9(3):e01380-21, figura 6', url: 'https://doi.org/10.1128/Spectrum.01380-21', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Piensa en la última evaluación de riesgos que viste. ¿Qué se hizo distinto al día siguiente?',
      respuesta: 'Si puedes nombrar algo concreto, esa hoja trabajó. Si solo recuerdas la reunión o los colores, guarda la pregunta: la vas a usar en toda la clase.',
    },
    {
      pregunta: 'Después de una falla hay acciones que cambian el proceso y acciones que piden más cuidado. ¿Cuál de las dos sigue funcionando cuando la gente se cansa?',
      respuesta: 'La que cambia el proceso. Un tubo que ya no gotea sobre la máquina protege igual un lunes que un viernes por la noche.',
    },
  ],
  objetivos: [
    'Reconocer si una evaluación de riesgos produjo una decisión que se pueda comprobar.',
    'Elegir entre una regla ya escrita, un análisis sencillo y un análisis estructurado para decidir.',
    'Separar lo que obliga la norma, lo que recomiendan las guías y lo que decide la empresa.',
    'Explicar la misma evaluación a la autoridad, a la dirección y a quien opera el equipo.',
  ],
  conceptos: [
    { icono: 'CheckCircle2', termino: 'Decisión basada en el riesgo', definicion: 'Elegir qué hacer con lo que se sabe del peligro, su probabilidad y su daño. Incluye decidir si el riesgo que queda se acepta [1].' },
    { icono: 'Users', termino: 'Quien decide', definicion: 'La persona con competencia y autoridad para tomar a tiempo una decisión sobre el riesgo [1]. Si no tiene ambas, el análisis se queda esperando.' },
    { icono: 'ClipboardList', termino: 'Regla ya escrita', definicion: 'Un procedimiento o límite que dice qué hacer sin repetir la evaluación, porque el riesgo ya se estudió antes [1].' },
    { icono: 'FileCheck', termino: 'Prueba de la decisión', definicion: 'Lo que muestra que el cambio ocurrió y sirvió: una foto, un registro, una orden de trabajo cerrada, un dato medido después. El nombre es nuestro.' },
  ],
  mapa: {
    centro: 'Del análisis a la práctica',
    ramas: [
      { titulo: 'La pregunta', icono: 'Search', nodos: ['Qué decisión cambió', 'Quién la tomó', 'Con qué prueba'] },
      { titulo: 'Cómo decidir', icono: 'GitBranch', nodos: ['Con una regla', 'Con un análisis sencillo', 'Comparando opciones'] },
      { titulo: 'Quién la lee', icono: 'Users', nodos: ['La autoridad', 'La dirección', 'Quien opera'] },
      { titulo: 'Lo que viene', icono: 'Route', nodos: ['INVIMA', 'Abastecimiento', 'Producto nuevo', 'Programa e informe'] },
    ],
  },
  secciones: [
    {
      titulo: 'El desagüe quedó limpio y los enfermos seguían llegando',
      parrafos: [
        'Antes de seguir con Hortensia, vamos a un hospital de Heidelberg, en Alemania. En el servicio de hematología, donde se atienden personas con leucemia y trasplantes, empezó a aparecer una bacteria resistente. Los pacientes entraban sin ella. Semanas después la tenían [2].',
        'El equipo buscó en el ambiente y la encontró en un sitio poco vistoso: los desagües de las duchas. De treinta y ocho habitaciones, veinte estaban contaminadas. La respuesta fue razonable. Echaron **ácido acético** en los desagües tres veces por semana, y las habitaciones positivas bajaron de la mitad a menos de una de cada diez [2].',
        'Si la historia terminara ahí, habría una evaluación preciosa. Peligro identificado, control aplicado, indicador en verde. Pero los pacientes nuevos siguieron apareciendo. Luego cambiaron de desinfectante, y en uno de los pabellones el desagüe empeoró [2].',
        'Entonces dejaron de mirar solo el desagüe y miraron la ducha entera. El chorro caía justo encima del sifón y salpicaba. Mandaron hacer una **bandeja removible** que corría el desagüe lejos del chorro y se podía esterilizar. Con la bandeja puesta, y sin suspender el ácido, pasaron doce meses sin un solo caso nuevo [2].',
        'Es un solo hospital y una comparación de antes y después, así que no demuestra que la bandeja sirva en todas partes. Pero deja una idea que vale para una planta. La primera medida mejoró el **indicador**. La segunda cambió lo que le pasaba al **paciente**.',
      ],
    },
    {
      titulo: 'Lo que Hortensia encontró en el armario',
      parrafos: [
        'En Tuluá, el papelito amarillo fue pasando de carpeta en carpeta. Hortensia hizo tres montones. En el primero puso las hojas que habían cambiado algo: un equipo, un límite, un orden de trabajo. En el segundo, las que terminaban en «capacitar al personal» o «continuar con los controles actuales». En el tercero, las que no terminaban en nada.',
        'Al final de la tarde contó. Diecinueve en el primero, veintiocho en el segundo y quince en el tercero. Son números de una planta inventada, pero la forma de esa pila no es rara.',
        'En Australia, unos investigadores leyeron doscientas veintisiete investigaciones de incidentes graves de treinta y seis servicios de salud. Sumaban más de mil cien recomendaciones. Solo **ocho de cada cien eran fuertes**. Casi la mitad eran débiles, y entre las más repetidas estaban revisar un documento y dar una capacitación [3].',
        'Hay un dato que duele más. En siete de cada diez investigaciones no había **ni una** recomendación fuerte [3]. Eran hospitales, no fábricas. Aun así, cualquiera que haya cerrado una desviación un viernes por la tarde reconoce la escena.',
        'La gente que escribió esas hojas no era perezosa. Escribir «capacitar» se puede hacer sin salir de la oficina. Mover un desagüe obliga a llamar a alguien, pedir plata y parar un rato. Por eso conviene preguntar por la decisión cuando el equipo todavía está sentado a la mesa.',
      ],
    },
    {
      titulo: 'No todo merece una reunión',
      parrafos: [
        'Hortensia notó otra cosa. Había evaluaciones enteras para asuntos que el procedimiento ya resolvía. Una discutía durante cuatro páginas qué hacer con un material que llegó roto. La respuesta estaba escrita desde hacía años: se rechaza.',
        'La guía ICH Q9 describe tres maneras de decidir, y las pone en una escala. En una punta están las decisiones **con regla**: alguien estudió el riesgo antes, lo dejó en un procedimiento, y hoy basta con seguirlo. No hace falta otra evaluación [1].',
        'En la mitad están las decisiones **menos estructuradas**. Se apoyan en lo que ya se sabe y usan métodos sencillos. Pueden servir incluso para algo importante, siempre que haya poca incertidumbre. En la otra punta están las **muy estructuradas**: se ponen las opciones una al lado de la otra y se comparan a fondo antes de escoger [1].',
        'Piensa en una fiebre en la casa. Si el termómetro pasa de cierto número, haces lo que dijo la pediatra. Eso es una regla. Si el niño está decaído pero sin fiebre, miras, recuerdas la última vez y decides. Y si te proponen una cirugía, pides una segunda opinión y comparas. Nadie convoca una junta médica por un termómetro. Tampoco decide una operación en la fila del supermercado.',
        'La falta de gente o de tiempo no sirve como excusa para bajar el nivel. La guía lo dice con esas palabras: las limitaciones de recursos **no justifican menos formalidad** [1]. Lo que sí la define es cuánto no sabes, qué tan grave es y qué tan enredado está.',
      ],
    },
    {
      titulo: 'Tres personas leen la misma hoja',
      parrafos: [
        'El director quería las carpetas en orden «por si llega una visita». Hortensia le preguntó qué creía que iba a leer un inspector. Él contestó que la firma. Ella no estaba tan segura.',
        'Quien inspecciona busca si cumples. En Colombia, el **Decreto 335 de 2022** pide entregar con la solicitud la guía de inspección ya diligenciada por la propia empresa. Y entiende que, si la entregaste, estás listo para que te visiten [4]. Frente a esa persona, la evaluación explica **cómo** cumples. No reemplaza el cumplimiento. La guía internacional insiste en lo mismo: gestionar bien el riesgo no quita la obligación de cumplir [1].',
        'Quien dirige necesita otra cosa. Quiere saber qué se decide, cuánto cuesta y qué pasa si no se hace. Y quien opera la máquina necesita saber qué cambia desde mañana y por qué. La misma hoja, contada tres veces.',
        'Para no confundirlas, Hortensia recuperó tres columnas que ya conoces. La Resolución 1160 pide, por ejemplo, que los equipos compartidos se limpien con procedimientos **validados** entre un medicamento y otro [5]. Eso obliga. La forma de graduar la formalidad viene de una guía, así que se recomienda. Y que la hoja quepa en una página es una decisión de la casa.',
        'Si las mezclas, aparece el problema de siempre. Alguien defiende una costumbre como si fuera ley, o trata una ley como si fuera un consejo.',
      ],
    },
    {
      titulo: 'El techo que limpiaban todos los lunes',
      parrafos: [
        'Entre los veintiocho del segundo montón había una hoja sobre la tableteadora. Decía que del techo caían gotas de agua condensada, cerca de la tolva. Riesgo medio. Acción: limpiar el techo todos los lunes y capacitar al turno. Firmada hacía tres años.',
        'Hortensia pidió los registros de limpieza. Estaban completos. Ciento cincuenta y tantos lunes seguidos, una persona había subido a una escalera a secar el mismo punto. El indicador era perfecto. La gota también.',
        'Fue hasta el equipo con el técnico de mantenimiento y miraron hacia el techo. Por ahí pasaba un tubo de agua fría sin forro. En los días húmedos, sudaba. No tenían un problema de limpieza. Tenían un tubo desnudo encima de un equipo abierto. El desagüe de Heidelberg, otra vez [2].',
        'Esa semana escribieron una hoja nueva, con cuatro renglones. Qué decidimos: forrar el tubo y desviarlo de la tolva. Quién responde: mantenimiento, con fecha. Qué prueba dejamos: la foto, la orden cerrada y treinta días de revisión en húmedo sin una gota. Cuándo volvemos a mirar: en la próxima temporada de lluvias.',
        'El director leyó los cuatro renglones de pie, en el pasillo. Preguntó cuánto valía el forro y lo aprobó. Nunca había leído la hoja anterior. Hortensia pegó el papelito amarillo por dentro de la puerta del armario, y ahí se quedó.',
        'Con esa pregunta vamos a recorrer lo que falta. Primero, el INVIMA: qué puede hacer tu empresa con su manera de mirar el riesgo. Después, el riesgo de que un medicamento **no esté**. Luego un caso completo, con un producto nuevo que llega a una planta compartida. Y al final, el programa de la empresa y un informe que puedas usar.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Qué tan fuertes fueron las recomendaciones',
      alt: 'De cada cien recomendaciones en investigaciones de incidentes, ocho fueron fuertes, cuarenta y cuatro medianas y cuarenta y ocho débiles.',
      eje: 'De cada 100 recomendaciones',
      barras: [
        { etiqueta: 'Fuertes', valor: 8, rotulo: '8', tono: 'bien' },
        { etiqueta: 'Medianas', valor: 44, rotulo: '44', tono: 'normal' },
        { etiqueta: 'Débiles', valor: 48, rotulo: '48', tono: 'alerta' },
      ],
      nota: 'Son 1.137 recomendaciones de 36 servicios de salud de Victoria, Australia, entre 2010 y 2015. No son datos de plantas farmacéuticas.',
      fuente: 'Hibbert y colaboradores [3].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Tres maneras de decidir y cuándo usar cada una',
      alt: 'Con regla cuando el riesgo ya se estudió, sencilla cuando se sabe bastante, estructurada cuando es importante y hay mucha incertidumbre.',
      columnas: ['Pregunta', 'Con regla', 'Sencilla', 'Muy estructurada'],
      filas: [
        ['Cuándo', 'El riesgo ya se estudió y hay procedimiento', 'Se sabe bastante y hay poca duda', 'Es importante, compleja o con muchas dudas'],
        ['Qué se hace', 'Se sigue lo escrito', 'Se usa lo que ya se conoce', 'Se comparan opciones a fondo'],
        ['Qué queda escrito', 'El registro normal del proceso', 'Un párrafo en la desviación o en el cambio', 'Un informe propio'],
        ['Ejemplo de planta', 'Llega un bulto roto: se rechaza', 'Mover una mesa dentro del área', 'Traer un producto nuevo a un equipo compartido'],
      ],
      nota: 'Los ejemplos y la fila de lo que queda escrito son nuestros. Cada empresa define en su procedimiento qué cae en cada columna.',
      fuente: 'adaptado de ICH Q9, secciones 5.1 y 5.2 [1].',
    },
    {
      tipo: 'esquema', despuesDe: 5,
      titulo: 'Los cuatro renglones que faltaban',
      alt: 'Una evaluación llega a la práctica cuando dice qué se decide, quién responde, qué prueba queda y cuándo se vuelve a mirar.',
      origen: 'Una evaluación de riesgos terminada',
      nodos: [
        { icono: 'CheckCircle2', titulo: 'Qué decidimos', efecto: 'Un verbo y una cosa', texto: 'Forrar el tubo y desviarlo de la tolva.', tono: 'normal' },
        { icono: 'UserCheck', titulo: 'Quién responde', efecto: 'Un cargo y una fecha', texto: 'Mantenimiento, esta semana.', tono: 'normal' },
        { icono: 'FileCheck', titulo: 'Qué prueba queda', efecto: 'Algo que otro pueda ver', texto: 'La foto, la orden cerrada y treinta días sin gotas.', tono: 'bien' },
        { icono: 'CalendarClock', titulo: 'Cuándo se vuelve a mirar', efecto: 'Un momento con sentido', texto: 'La próxima temporada de lluvias.', tono: 'normal' },
      ],
      resultado: 'Si falta uno, la hoja describe un riesgo. Si están los cuatro, lo gestiona.',
      fuente: 'elaboración propia con el caso inventado de Tuluá. No es un formato exigido.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea',
      titulo: 'La pregunta del papelito',
      texto: '¿Qué decisión cambió esta hoja? Hazla antes de firmar, con el equipo todavía sentado. Después cuesta mucho más.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'En el hospital, los desagües contaminados bajaron a menos del diez por ciento y siguieron apareciendo pacientes con la bacteria. ¿Qué te dice eso?',
      opciones: [
        { texto: 'Que la medida no cortaba el camino hasta el paciente.', correcta: true, retro: 'Exacto. El desagüe mejoró, pero el chorro seguía salpicando desde ahí. Un indicador en verde no reemplaza la pregunta por el daño.' },
        { texto: 'Que el ácido acético no servía y había que suspenderlo.', correcta: false, retro: 'Sí servía para bajar la contaminación del desagüe, y por eso lo mantuvieron. Lo que no hacía era evitar los casos nuevos por sí solo.' },
        { texto: 'Que la bacteria no venía de las duchas.', correcta: false, retro: 'La comparación genética y una prueba de ducha apuntaban al desagüe. Faltaba separar a la persona de esa fuente.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Llega un tambor de excipiente con el sello roto. El procedimiento dice que se rechaza. ¿Qué haces?',
      opciones: [
        { texto: 'Armo un equipo y evalúo el riesgo antes de decidir.', correcta: false, retro: 'Ese riesgo ya se pensó y quedó en una regla. Repetir la evaluación le quita tiempo a algo que sí tiene dudas.' },
        { texto: 'Sigo el procedimiento, lo rechazo y dejo el registro.', correcta: true, retro: 'Así funciona una decisión con regla. Si el caso se repite con el mismo proveedor, ahí sí hay algo nuevo que evaluar.' },
        { texto: 'Lo acepto si el analista lo ve bien.', correcta: false, retro: 'Eso rompe la regla sin haberla cambiado. Si crees que la regla está mal, se revisa por el camino formal.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Lo que vale la pena documentar', texto: 'Si tu armario se parece al de Hortensia, este artículo te ayuda a separar los documentos que sirven de los que solo pesan.', boton: 'Leer el artículo', ruta: '/articulos/documentacion-sgc-que-si-y-que-no' },
    { titulo: 'Antes de entrar al tema del INVIMA', texto: 'Mide cómo estás en asuntos regulatorios. Te servirá para la próxima clase.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Una hoja del segundo montón, reescrita',
    enunciado: 'La hoja dice: «Riesgo: confusión entre dos lotes en la banda de empaque. Nivel: alto. Acción: reforzar la capacitación del personal». Hortensia tiene al jefe de empaque sentado enfrente y veinte minutos.',
    pasos: [
      { titulo: 'Preguntar qué cambió', accion: 'Compara cómo se trabajaba antes y después de la hoja. El jefe responde que igual, solo que con más firmas de asistencia.', porque: 'Si nadie puede nombrar una diferencia, la hoja describió el problema y lo dejó donde estaba.' },
      { titulo: 'Volver al camino del daño', accion: 'Van a la banda. Ven que las cajas del lote que termina y las del que empieza esperan en la misma mesa.', porque: 'La confusión nace en la mesa, no en la memoria de la gente. El control tiene que estar donde nace.' },
      { titulo: 'Decidir algo que se vea', accion: 'Acuerdan una sola entrada de cajas a la banda y un despeje de línea con doble verificación entre lotes.', porque: 'Se puede fotografiar y sigue funcionando con personal nuevo.' },
      { titulo: 'Poner nombre, prueba y fecha', accion: 'Responde el jefe de empaque desde el lunes. La prueba será el registro de despeje de los siguientes diez cambios de lote.', porque: 'Sin responsable ni prueba, dentro de tres años alguien volverá a pegar el papelito.' },
    ],
    conclusion: 'El nivel de riesgo no cambió en el papel. Cambió la mesa. La capacitación se mantuvo, pero ahora explica un trabajo distinto. El caso es inventado.',
  },
  practica: {
    titulo: 'La cuarta carpeta', objetivo: 1,
    enunciado: 'Una planta inventada tiene esta evaluación: «Peligro: la balanza del cuarto de pesaje se descalibra. Riesgo medio. Acción: calibrar cada seis meses en lugar de cada año y recordar al personal su importancia». La orden de cambio de frecuencia está cerrada. En los últimos doce meses la balanza se salió de rango tres veces, siempre en la misma semana en que encienden el extractor nuevo que quedó al lado.',
    preguntas: [
      '¿Esta hoja cambió una decisión? ¿Cuál?',
      '¿La decisión corta el camino del daño?',
      'Escribe los cuatro renglones: qué se decide, quién responde, qué prueba queda y cuándo se vuelve a mirar.',
    ],
    pistas: [
      'Compara lo que se hacía antes y después de la orden cerrada.',
      'Fíjate en lo que coincide con las tres fallas.',
      'Piensa en la bandeja de la ducha: no limpiaba mejor, cambiaba el sitio.',
    ],
    solucion: [
      '**Sí cambió algo:** la frecuencia de calibración. Hay una orden cerrada que lo prueba. Está mejor que muchas hojas del armario.',
      '**No corta el camino:** calibrar más seguido encuentra antes el problema, pero la balanza sigue al lado del extractor. Es el ácido acético de esta historia.',
      '**Qué se decide:** mover la balanza o cambiar la salida de aire del extractor. **Quién:** mantenimiento con metrología. **Prueba:** lecturas con pesa patrón, con el extractor encendido, durante un mes. **Cuándo se revisa:** en cualquier cambio de equipos dentro del cuarto.',
      'Queda una tarea que se olvida fácil: mirar qué se pesó en las tres semanas malas. Una decisión hacia adelante no responde por los lotes que ya salieron.',
    ],
  },
  caso: {
    titulo: 'La visita del jueves', objetivo: 4,
    contexto: 'El director de la planta de Tuluá anuncia que el jueves habrá una visita. Quedan cuarenta y tres carpetas en los montones dos y tres. Él propone que esa noche el equipo les agregue a todas la frase «riesgo controlado» y la fecha de hoy. «Así se ven completas», dice. Te pide tu opinión.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que sí, porque las evaluaciones ya estaban hechas y solo les faltaba el cierre formal para mostrarlas.', correcta: false, retro: 'Eso pone una fecha de hoy a una conclusión que nadie revisó. Es un problema de integridad de datos encima del problema que ya había.' },
      { texto: 'Que mejor se escondan las carpetas y se diga que el sistema de riesgos apenas está empezando.', correcta: false, retro: 'Ocultar documentos rompe la confianza con la autoridad y con el propio equipo. El armario seguiría igual el viernes.' },
      { texto: 'Que se repitan las cuarenta y tres evaluaciones con la herramienta más completa antes del jueves.', correcta: false, retro: 'Saldrían cuarenta y tres hojas hechas de afán. El esfuerzo va a la medida del riesgo, y no todas esas carpetas lo merecen.' },
      { texto: 'Que se muestren como están, con un plan que diga cuáles se revisan primero, por qué y quién responde.', correcta: true, retro: 'Es verdad, se puede comprobar y le sirve a los tres lectores. Una lista ordenada por riesgo, con responsables, muestra un sistema que se corrige.' },
    ],
  },
  errores: [
    { error: 'Dar por cerrado un riesgo porque el indicador mejoró.', correccion: 'Pregunta también por el daño que querías evitar. En el hospital el desagüe estaba mejor y los casos seguían [2].' },
    { error: 'Terminar con «capacitar al personal» como única acción.', correccion: 'Capacita, pero busca además un cambio en el equipo, el orden o el sitio. Pregunta qué protege si esa persona no está.' },
    { error: 'Hacer una evaluación completa para algo que ya tiene regla.', correccion: 'Sigue el procedimiento y registra. Guarda el análisis para lo que trae dudas nuevas [1].' },
    { error: 'Decir que hubo poco tiempo para explicar un análisis flojo sobre algo grave.', correccion: 'La falta de recursos no justifica menos formalidad [1]. Pide el tiempo, o reduce el alcance y dilo.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué cuatro cosas le pedirías a una evaluación para creer que llegó a la práctica?', respuesta: 'Qué se decidió, quién responde, qué prueba queda y cuándo se vuelve a mirar. Es una propuesta de esta clase, no un formato exigido.' },
    { objetivo: 2, pregunta: '¿Cuándo conviene una decisión muy estructurada?', respuesta: 'Cuando la decisión es importante y hay mucha incertidumbre o complejidad. Ahí se comparan las opciones antes de escoger.' },
    { objetivo: 3, pregunta: 'Alguien dice: «La norma exige que la evaluación quepa en una página». ¿Qué revisas?', respuesta: 'Si es norma, guía o costumbre. En este caso es una decisión de la empresa, y se puede cambiar.' },
    { objetivo: 4, pregunta: 'Tienes un minuto con quien opera la tableteadora. ¿Qué le cuentas de la hoja del tubo?', respuesta: 'Que el tubo del techo ya va forrado, que durante un mes se revisará si gotea y que avise si ve una sola gota, porque puede caer en el producto.' },
    { objetivo: 1, pregunta: 'Pega el papelito en una evaluación de tu trabajo. ¿Qué encuentras?', respuesta: 'Si hay una decisión, busca su prueba. Si no la hay, escribe a quién tendrías que preguntarle mañana. Eso ya es empezar.' },
  ],
  resumen: [
    'La pregunta de toda la unidad cabe en un papelito: **¿qué decisión cambió esta hoja?**',
    'Un indicador puede mejorar sin que mejore el **paciente**. Sigue el camino hasta el daño antes de cerrar [2].',
    'Hay decisiones **con regla**, **sencillas** y **muy estructuradas** [1]. Escoge según lo que no sabes y lo grave que sea.',
    'La misma hoja la leen la autoridad, la dirección y quien opera. Cada quien necesita una respuesta distinta.',
    'La norma obliga, la guía recomienda y la empresa decide. Tener las tres columnas separadas evita muchas discusiones.',
  ],
  referencias: [
    Q9('Secciones 5.1, 5.2, 6 y 7'),
    NURJADI,
    HIBBERT,
    D335('Artículo 3, numeral 3.4, y artículo 5'),
    R1160('Anexo 1, numeral 13.12'),
  ],
  keywords: [
    'gestión de riesgos en la práctica', 'decisiones basadas en el riesgo', 'ICH Q9 toma de decisiones', 'evaluación de riesgos farmacéutica ejemplo',
    'acciones correctivas fuertes y débiles', 'formalidad en gestión de riesgos', 'QRM práctica regulatoria', 'curso de gestión de riesgos farmacéutica',
  ],
};
