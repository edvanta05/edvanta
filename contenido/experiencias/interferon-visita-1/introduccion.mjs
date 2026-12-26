/**
 * Unidad 1, clase 1. Introducción al curso: la neoplasia escamosa de la
 * superficie ocular.
 *
 * Leídos en PMC: Yeoh y otros, 2022, hasta la sección 5; Tananuvat y otros,
 * 2022, resumen, métodos y resultados, con su figura 1; Corgiolu y otros, 2025,
 * introducción y sección 3, con su figura 1. Del Decreto 2330 de 2006 se
 * verificó la modificación a la definición de preparación magistral en el
 * gestor normativo de Función Pública; no se abrió el Decreto 2200 completo.
 *
 * El interferón en colirio es una preparación magistral. Su uso en esta
 * enfermedad se presenta como «según la literatura»: no es una indicación de
 * registro. No se encontraron cifras de incidencia para Colombia en las
 * fuentes leídas, y la clase lo dice.
 *
 * Rodrigo y la oftalmóloga son ficticios.
 */
import { TANANUVAT, YEOH, CORGIOLU, DEC2330 } from './fuentes.mjs';

export default {
  titulo: 'Introducción al curso: la neoplasia escamosa de la superficie ocular',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de interferón alfa-2b en colirio para visitadores médicos. En doce clases vas a conocer la enfermedad, el medicamento, la evidencia y las reglas. Empezamos por el principio. Hoy vas a entender qué es esta neoplasia, a quién afecta y por qué un cáncer del ojo puede tratarse con gotas.',
  },
  objetivo: 'Al terminar vas a poder explicar qué es la neoplasia escamosa de la superficie ocular, quién tiene más riesgo y por qué se trata con medicamentos tópicos.',
  gancho: {
    titulo: 'Parecía una carnosidad',
    texto: 'Rodrigo visita a una oftalmóloga en Montería. Ella le muestra la foto de un pescador de 61 años. Tiene una mancha blanquecina en el borde de la córnea, con vasos gruesos que llegan a ella. El paciente la llamó carnosidad durante un año. La biopsia dijo otra cosa. La médica le pregunta a Rodrigo si sabe de qué enfermedad hablan. Él se da cuenta de que solo conoce el nombre del medicamento.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/ossn-seis-formas-clinicas.webp', ancho: 777, alto: 391,
      credito: { fuente: 'Tananuvat N, Niparugs M, Wiwatwongwana D, et al. BMC Ophthalmol. 2022;22:121, figura 1', url: 'https://doi.org/10.1186/s12886-022-02340-y', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Seis fotografías de ojos con neoplasia escamosa. A: masa rosada con puntos rojos junto a la córnea. B: placa blanca elevada. C: masa translúcida sobre la córnea. D: lesión combinada en el centro de la córnea. E: lesión difusa que cubre la córnea. F: masa con pigmento marrón.',
      pie: 'Una misma enfermedad con seis aspectos: papiliforme en A, leucoplásico en B, gelatinoso en C, combinado en D, difuso en E y pigmentado en F [1].',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/ossn-espectro-clinico.webp', ancho: 700, alto: 540,
      credito: { fuente: 'Corgiolu L, Giannaccare G, Cuccu A. Oncol Res. 2025;33(10):2725–40, figura 1', url: 'https://doi.org/10.32604/or.2025.067221', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Cuatro fotografías de ojos. En a, un engrosamiento leve de la conjuntiva con pocos vasos. En b, un nódulo opaco con vasos gruesos que lo alimentan. En c, una lesión con vasos en la conjuntiva bulbar. En d, una placa blanca en el limbo que avanza sobre la córnea.',
      pie: 'El espectro en cuatro ojos. En a, una lesión temprana. En b, un nódulo con vasos nutricios compatible con un carcinoma invasor [4].',
    },
  ],
  activacion: [
    { pregunta: '¿Qué partes del ojo están expuestas al sol cuando miras de frente?', respuesta: 'La córnea y la conjuntiva que la rodea, entre los párpados. Allí aparecen la mayoría de estas lesiones.' },
    { pregunta: '¿Por qué un tumor muy superficial podría tratarse con gotas?', respuesta: 'Porque el medicamento llega directo a las células, sin tener que pasar por la sangre.' },
  ],
  objetivos: [
    'Definir la neoplasia escamosa de la superficie ocular y ordenar su espectro, de la displasia al carcinoma invasor.',
    'Reconocer los factores de riesgo y las cifras que ayudan a dimensionarla.',
    'Explicar por qué los medicamentos tópicos tienen sentido en esta enfermedad.',
    'Decir con precisión qué es y qué no es el interferón en colirio en Colombia.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Limbo', definicion: 'El borde donde la córnea transparente se une con la conjuntiva. Allí viven las células madre que renuevan la superficie de la córnea.' },
    { icono: 'GitBranch', termino: 'Displasia', definicion: 'Células con forma y orden anormales que todavía no han invadido el tejido profundo.' },
    { icono: 'ShieldCheck', termino: 'Membrana basal', definicion: 'La capa que separa el epitelio del tejido que tiene debajo. Mientras está intacta, la lesión no es invasora.' },
    { icono: 'ClipboardCheck', termino: 'Preparación magistral', definicion: 'Producto que una farmacia o central de mezclas elabora para la prescripción de un paciente. En Colombia debe ser de dispensación inmediata [2].' },
  ],
  mapa: {
    centro: 'Neoplasia escamosa ocular',
    ramas: [
      { titulo: 'Qué es', icono: 'Target', nodos: ['Epitelio de córnea y conjuntiva', 'Displasia', 'Carcinoma in situ', 'Carcinoma invasor'] },
      { titulo: 'Por qué aparece', icono: 'AlertTriangle', nodos: ['Radiación ultravioleta B', 'VIH y VPH', 'Inmunosupresión', 'Tabaco'] },
      { titulo: 'Cómo se ve', icono: 'Activity', nodos: ['Un solo ojo', 'En el limbo', 'Vasos nutricios'] },
      { titulo: 'Por qué gotas', icono: 'Droplets', nodos: ['Lesión superficial', 'Toda la superficie', 'Enfermedad no visible'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un nombre para varias lesiones',
      parrafos: [
        'La neoplasia escamosa de la superficie ocular no es una sola lesión. Es un espectro que nace en el epitelio de la córnea, la conjuntiva y el limbo [3]. En los artículos la verás con la sigla OSSN, por su nombre en inglés.',
        'El espectro va de la displasia leve al carcinoma escamocelular [3]. La diferencia la marca la membrana basal. Mientras las células anormales se quedan en el epitelio, la enfermedad es preinvasora. Cuando atraviesan esa capa, el carcinoma es invasor [1].',
        'Ese límite importa para todo lo que sigue. Orienta el tratamiento y el pronóstico. La clasificación por etapas, que se abrevia TNM, parte de ahí: reserva una categoría para la lesión que sigue dentro del epitelio y sube de número según el tamaño y las estructuras que invade [4]. En una serie de Tailandia, el riesgo de recurrencia fue más de cinco veces mayor en el carcinoma invasor que en las formas preinvasoras [1].',
        'Suele comportarse como un tumor de bajo grado [1]. Eso no la hace inofensiva. En la misma serie, el 9,4 % ya tenía invasión dentro del ojo o de la órbita al consultar, y el 3,5 % tenía metástasis [1]. Era un hospital de referencia, que recibe los casos más avanzados.',
        'Por eso el tiempo importa. Una lesión atendida cuando todavía está en el epitelio tiene más opciones de tratamiento. También tiene menos riesgo de volver. En esa serie, las formas preinvasoras pasaron en promedio 81 meses sin recurrencia, y el carcinoma invasor, 33 [1].',
      ],
    },
    {
      titulo: 'Cómo se presenta en el consultorio',
      parrafos: [
        'El paciente típico consulta por un bulto. En la serie tailandesa, el 58,3 % llegó por una masa, y el 20,8 % por irritación o dolor [1]. En promedio llevaba siete meses con síntomas [1].',
        'Casi siempre es un solo ojo. Solo 3 de 168 pacientes tenían los dos afectados [1]. El sitio más frecuente fue el limbo, con el 60,3 % de los ojos [1].',
        'El aspecto cambia mucho. Puede ser papiliforme, como una frambuesa. Puede ser una placa blanca, llamada leucoplasia. O puede verse gelatinosa y casi transparente [1]. Los vasos gruesos que alimentan la lesión son una pista útil [4].',
        'El problema es que imita a otras enfermedades. Una de ellas es el pterigión, que en Colombia se conoce como carnosidad. En esa serie, el 23,8 % de los tumores estaba junto a un pterigión [1]. Por eso una carnosidad que cambia merece una valoración por oftalmología.',
        'Otras veces la confusión es más sutil. Se publicó el caso de una neoplasia que parecía una inflamación persistente de la córnea y se atribuyó a un medicamento [4]. La lección es la misma. Cuando una lesión de la superficie no responde como se espera, el especialista vuelve a preguntarse qué es.',
      ],
    },
    {
      titulo: 'A quién le ocurre y por qué',
      parrafos: [
        'Es una enfermedad rara. La tasa mundial es de 0,26 casos por cada 100 000 personas al año. En países africanos llega a entre 3 y 3,4 [3]. Aun así, es el tumor no pigmentado más frecuente de la superficie del ojo [3].',
        'No encontramos una cifra para Colombia en las fuentes de esta clase. Es mejor decirlo que inventarla. Sí se sabe que el riesgo aumenta en las regiones cercanas al ecuador [4].',
        'La razón principal es la radiación ultravioleta B, el factor de riesgo más importante [3]. Piensa en quienes trabajan al sol: pescadores, agricultores, vendedores de calle. La edad avanzada y el sexo masculino también pesan [3].',
        'Hay otros factores: el tabaco, la inflamación crónica, la falta de vitamina A y la inmunosupresión [3]. Los virus también cuentan. El del papiloma humano se considera un cofactor. El de la inmunodeficiencia humana, el VIH, tiene una asociación fuerte [3].',
        'El peso de cada factor cambia con el lugar. En África, donde el VIH es más frecuente, la enfermedad afecta por igual a hombres y mujeres. En la mayor parte del resto del mundo predomina en hombres [3]. Un estudio de otro continente orienta, pero no describe a tus pacientes.',
        'De ahí sale una recomendación práctica. Esta neoplasia puede ser la primera manifestación del VIH. En pacientes jóvenes o con lesiones atípicas se aconseja ofrecer la prueba [3]. En la serie tailandesa, quienes vivían con el virus tenían en promedio 40,5 años, frente a 58,8 del grupo completo [1].',
      ],
    },
    {
      titulo: 'Por qué un tumor se trata con gotas',
      parrafos: [
        'Durante décadas la respuesta fue la cirugía. Se retira la lesión con un margen y se congelan los bordes. Sigue siendo el tratamiento de referencia [3]. Pero tiene un punto débil: el cirujano solo retira lo que ve y un margen alrededor.',
        'Las células anormales pueden estar más allá de ese margen. Un colirio, en cambio, baña toda la superficie. Llega a la enfermedad visible y también a la microscópica [3]. Esa es la primera razón.',
        'La segunda es la profundidad. En las formas preinvasoras las células están en el epitelio, justo donde cae la gota. La tercera es lo que se evita. La cirugía extensa puede dejar cicatrices o dañar las células madre del limbo [3].',
        'Tres medicamentos se usan en gotas según la literatura: el 5-fluorouracilo, la mitomicina C y el interferón alfa-2b [4]. Los dos primeros son quimioterapia. El interferón es distinto: es una citocina, una proteína que modula la respuesta inmune [4].',
        'Las gotas también tienen límites. Toman semanas o meses, exigen constancia y no resuelven bien la enfermedad localmente avanzada, donde un solo medicamento suele ser insuficiente [4]. No hay una guía que diga a todos qué hacer [3]. Cada caso lo decide el especialista.',
        'Hay un tercer camino que no obliga a escoger. Las gotas pueden usarse antes de operar, para reducir una lesión grande. También después, cuando el borde de la pieza tenía células tumorales [4]. Vas a estudiar estas combinaciones en la tercera clase.',
      ],
    },
    {
      titulo: 'Qué vas a comunicar en este curso',
      parrafos: [
        'El interferón alfa-2b en colirio que estudiarás es una preparación magistral. La elabora una central de mezclas para un paciente que tiene una prescripción. La norma colombiana exige que su dispensación sea inmediata [2]. No es un producto de estantería.',
        'Eso cambia tu trabajo. Una preparación magistral no se promociona como un medicamento con registro. Tu visita es de información científica: la enfermedad, la evidencia, la elaboración y la conservación.',
        'También cambia tu vocabulario. El uso del interferón en esta neoplasia se describe en la literatura científica. No es una indicación aprobada en un registro sanitario. La frase correcta es «según la literatura», y vas a usarla en todas las clases.',
        'El curso tiene cuatro unidades. Primero la enfermedad. Después el medicamento y su elaboración. Luego la evidencia y la seguridad. Al final, la norma y tu plan de visita.',
        'En cada clase encontrarás un caso, preguntas para comprobar lo que entiendes y las referencias completas. Si una cifra te sorprende, abre la fuente y léela. Un visitador que conoce el artículo conversa distinto de uno que memorizó una frase.',
        'Vuelve ahora a la foto de la oftalmóloga. Ya puedes decirle de qué enfermedad hablan.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'El espectro, en cuatro pasos',
      alt: 'Esquema con cuatro etapas de la neoplasia escamosa: displasia leve o moderada, displasia grave, carcinoma in situ y carcinoma invasor, según lo que ocurre con el epitelio y la membrana basal.',
      nodos: [
        { icono: 'Activity', titulo: 'Displasia leve o moderada', efecto: 'Parte del epitelio', texto: 'Las células anormales ocupan una parte del espesor.', tono: 'normal' },
        { icono: 'Activity', titulo: 'Displasia grave', efecto: 'Casi todo el epitelio', texto: 'Quedan pocas capas de células normales.', tono: 'alerta' },
        { icono: 'ShieldCheck', titulo: 'Carcinoma in situ', efecto: 'Todo el espesor', texto: 'La membrana basal sigue intacta.', tono: 'alerta' },
        { icono: 'AlertTriangle', titulo: 'Carcinoma invasor', efecto: 'Cruza la membrana basal', texto: 'Llega al tejido profundo y puede extenderse.', tono: 'alto' },
      ],
      resultado: 'La membrana basal separa la enfermedad preinvasora de la invasora.',
      fuente: 'Elaboración de Edvanta con Tananuvat y otros, 2022 [1], y Yeoh y otros, 2022 [3].',
    },
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Cómo se veían 171 ojos',
      alt: 'Barras con el aspecto de la lesión en 171 ojos: papiliforme 46,2 %, leucoplásico 21,6 %, gelatinoso 18,1 %, combinado 11,1 % y difuso o ulcerado 2,9 %.',
      eje: 'Porcentaje de los ojos de la serie',
      barras: [
        { etiqueta: 'Papiliforme', valor: 46.2, rotulo: '46,2 %', tono: 'normal' },
        { etiqueta: 'Leucoplásico', valor: 21.6, rotulo: '21,6 %', tono: 'normal' },
        { etiqueta: 'Gelatinoso', valor: 18.1, rotulo: '18,1 %', tono: 'normal' },
        { etiqueta: 'Combinado', valor: 11.1, rotulo: '11,1 %', tono: 'normal' },
        { etiqueta: 'Difuso o ulcerado', valor: 2.9, rotulo: '2,9 %', tono: 'alerta' },
      ],
      nota: 'Es un solo hospital de referencia del norte de Tailandia. Las proporciones pueden ser otras en Colombia.',
      fuente: 'Tananuvat y otros, 2022 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Factores de riesgo y qué significan en la consulta',
      alt: 'Tabla con cinco factores de riesgo de la neoplasia escamosa ocular y la pregunta que orientan.',
      columnas: ['Factor', 'Por qué importa', 'Qué pregunta el oftalmólogo'],
      filas: [
        ['Radiación ultravioleta B', 'Es el factor principal', 'Cuántos años ha trabajado al sol'],
        ['VIH', 'La lesión puede ser su primera manifestación', 'Si conoce su estado serológico'],
        ['Inmunosupresión', 'Baja la vigilancia sobre las células anormales', 'Si tuvo un trasplante o toma inmunosupresores'],
        ['Tabaco', 'Factor modificable', 'Si fuma o fumó'],
        ['Inflamación crónica', 'Irrita el epitelio durante años', 'Si ha tenido enfermedades de la superficie ocular'],
      ],
      fuente: 'Factores: Yeoh y otros, 2022 [3]. Las preguntas son una orientación de Edvanta.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Las tres palabras del curso',
      texto: 'Según la literatura. El interferón en colirio es una preparación magistral, y su uso en esta neoplasia no es una indicación de registro.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué separa un carcinoma in situ de un carcinoma invasor?',
      opciones: [
        { texto: 'El color de la lesión al examinarla con lámpara.', correcta: false, retro: 'El color cambia en todas las etapas y no define la invasión.' },
        { texto: 'Que las células atraviesen la membrana basal.', correcta: true, retro: 'Correcto. Al cruzarla llegan al tejido profundo [1].' },
        { texto: 'El tiempo que el paciente lleva con síntomas.', correcta: false, retro: 'La duración orienta, pero no define la etapa.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una mujer de 34 años tiene una lesión atípica en el limbo. ¿Qué se aconseja además del estudio del ojo?',
      opciones: [
        { texto: 'Medir la presión arterial en las dos piernas.', correcta: false, retro: 'No tiene relación con esta neoplasia.' },
        { texto: 'Ofrecer la prueba de VIH, por su edad.', correcta: true, retro: 'Correcto. La lesión puede ser la primera manifestación del virus [3].' },
        { texto: 'Esperar un año para ver si la lesión cambia.', correcta: false, retro: 'Esperar retrasa el diagnóstico de una lesión que puede invadir.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Qué ventaja tienen las gotas frente a la cirugía?',
      opciones: [
        { texto: 'Tratan toda la superficie, incluso lo que no se ve.', correcta: true, retro: 'Correcto. Llegan a la enfermedad microscópica [3].' },
        { texto: 'Resuelven el tumor en un solo día de tratamiento.', correcta: false, retro: 'Toman semanas o meses.' },
        { texto: 'Evitan la necesidad de confirmar el diagnóstico.', correcta: false, retro: 'El diagnóstico se confirma igual. Lo verás en la próxima clase.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa una base útil', texto: 'Resuelve el examen de farmacología general. Las ideas de vía de administración y efecto local te van a servir en la unidad 2.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacologia-general' },
    { titulo: 'Mira qué más cuida a un paciente con cáncer', texto: 'El examen de soporte en oncología te muestra cómo se manejan los efectos de los tratamientos. Úsalo para medir de dónde partes.', boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-oncologia-de-soporte' },
  ],
  ejemploResuelto: {
    titulo: 'Rodrigo responde con la foto en la mano',
    enunciado: 'La oftalmóloga le pide a Rodrigo que describa el caso del pescador con sus palabras.',
    pasos: [
      { titulo: 'Nombrar la enfermedad', accion: 'Dice que es una neoplasia escamosa de la superficie ocular.', porque: 'Es el nombre del espectro completo, de la displasia al carcinoma [3].' },
      { titulo: 'Señalar las pistas', accion: 'Menciona el limbo, la placa blanquecina y los vasos nutricios.', porque: 'El limbo es el sitio más frecuente y esos vasos orientan la sospecha [1,4].' },
      { titulo: 'Ubicar el riesgo', accion: 'Relaciona los años de trabajo al sol con la radiación ultravioleta.', porque: 'Es el factor de riesgo principal [3].' },
      { titulo: 'No adelantar la etapa', accion: 'Aclara que la foto no dice si hay invasión.', porque: 'Eso depende de la membrana basal, y se ve en la histología [1].' },
    ],
    conclusion: 'Rodrigo no mencionó el interferón. Primero mostró que entendía la enfermedad, y eso abrió la conversación.',
  },
  practica: {
    titulo: 'El correo del equipo comercial',
    objetivo: [2, 3, 4],
    enunciado: 'Un compañero escribe un correo para oftalmólogos: «Nuevo colirio de interferón, indicado para el cáncer de ojo más común en Colombia. Reemplaza la cirugía».',
    preguntas: [
      '¿Qué error hay en la palabra «indicado»?',
      '¿Se puede afirmar que es el más común en Colombia?',
      '¿Es cierto que reemplaza la cirugía?',
    ],
    pistas: [
      'Piensa si la preparación tiene una indicación de registro.',
      'Revisa qué dijimos sobre las cifras del país.',
      'Recuerda cuál es el tratamiento de referencia.',
    ],
    solucion: [
      'Es una preparación magistral. Su uso se describe según la literatura, no en una indicación de registro.',
      'No tenemos una cifra para Colombia. Lo que se sabe es que es el tumor no pigmentado más frecuente de la superficie ocular en el mundo [3].',
      'No. La cirugía sigue siendo la referencia, y las gotas son una alternativa en casos seleccionados [3,4].',
    ],
  },
  caso: {
    titulo: 'La carnosidad que creció',
    objetivo: [1, 2],
    contexto: 'Un médico general de un municipio costero te cuenta que un agricultor de 58 años tiene una carnosidad desde hace años. En tres meses creció, se puso blanca y le salieron vasos gruesos.',
    pregunta: '¿Qué información científica le sirve más?',
    opciones: [
      { texto: 'Que un pterigión nunca se relaciona con un tumor de la superficie.', correcta: false, retro: 'En una serie, el 23,8 % de los tumores estaba junto a un pterigión.' },
      { texto: 'Que esos cambios ameritan remisión a oftalmología para estudio.', correcta: true, retro: 'Correcto. La neoplasia escamosa puede imitar un pterigión o acompañarlo [1].' },
      { texto: 'Que puede empezar gotas de interferón mientras llega la cita.', correcta: false, retro: 'Primero se confirma el diagnóstico. El tratamiento lo define el especialista.' },
    ],
  },
  errores: [
    { error: 'Llamar cáncer a toda la enfermedad.', correccion: 'Es un espectro. Las formas preinvasoras no han cruzado la membrana basal [1].' },
    { error: 'Dar una cifra de casos en Colombia sin fuente.', correccion: 'Usa la tasa mundial de 0,26 por 100 000 y aclara que no es del país [3].' },
    { error: 'Decir que el interferón es quimioterapia.', correccion: 'Es una citocina que modula la respuesta inmune [4].' },
    { error: 'Usar la palabra «indicado» para el colirio magistral.', correccion: 'Di que su uso está descrito en la literatura.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué abarca la neoplasia escamosa de la superficie ocular?', respuesta: 'Desde la displasia leve hasta el carcinoma escamocelular invasor, en córnea, conjuntiva y limbo.' },
    { objetivo: 2, pregunta: '¿Cuál es el factor de riesgo principal?', respuesta: 'La radiación ultravioleta B.' },
    { objetivo: 2, pregunta: '¿En qué parte del ojo aparece con más frecuencia?', respuesta: 'En el limbo, el borde entre la córnea y la conjuntiva.' },
    { objetivo: 3, pregunta: '¿Por qué tienen sentido las gotas?', respuesta: 'Porque la lesión es superficial y el colirio trata toda la superficie, incluida la enfermedad que no se ve.' },
    { objetivo: 4, pregunta: '¿Qué tipo de producto es el interferón en colirio en Colombia?', respuesta: 'Una preparación magistral, elaborada para la prescripción de un paciente.' },
  ],
  resumen: [
    'La neoplasia escamosa de la superficie ocular es un espectro, y la membrana basal separa lo preinvasor de lo invasor [1].',
    'Es rara, aparece sobre todo en el limbo de un solo ojo y se relaciona con la radiación ultravioleta B [1,3].',
    'Las gotas tratan toda la superficie, pero toman tiempo y no bastan en la enfermedad avanzada [3,4].',
    'El interferón en colirio es una preparación magistral, y su uso aquí es según la literatura [2].',
  ],
  referencias: [TANANUVAT, DEC2330, YEOH, CORGIOLU],
  keywords: ['neoplasia escamosa de la superficie ocular', 'OSSN', 'interferón alfa-2b', 'limbo', 'pterigión', 'preparación magistral'],
};
