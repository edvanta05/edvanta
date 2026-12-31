/**
 * Unidad 1, clase 3. Opciones de tratamiento: cirugía y quimioterapia tópica.
 *
 * Leídos en el texto completo de PMC: Yeoh y otros, 2022, con su figura 1 y
 * sus tablas 1 a 3; Kozma y otros, 2022, con su figura 2 y sus tablas 1 a 4;
 * Patel y otros, 2021. Leídos en el resumen de PubMed: Höllhumer y otros,
 * 2021; Monroy y otros, 2023; Meide y otros, 2025. Leído en la compilación
 * jurídica del INVIMA: Decreto 334 de 2022, artículo 11, que la clase 1 de
 * liraglutida ya cita.
 *
 * El oftalmólogo y su paciente son ficticios.
 */
import { YEOH, KOZMA, HOLLHUMER_2021, MONROY, PATEL, MEIDE, DEC334 } from './fuentes.mjs';

export default {
  titulo: 'Opciones de tratamiento: cirugía y quimioterapia tópica',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la tercera clase del Curso de interferón alfa-2b en colirio para visitadores médicos. Hoy vas a comparar las opciones que tiene el oftalmólogo frente a una neoplasia escamosa de la superficie ocular: la cirugía y tres medicamentos tópicos. Vas a ver cómo se usan, qué tan bien funcionan, qué efectos adversos tienen y cuánto cuestan. Con eso cierras la primera unidad y quedas listo para estudiar el interferón a fondo.',
  },
  objetivo: 'Al terminar vas a poder comparar la cirugía con la quimioterapia y la inmunoterapia tópicas, sin exagerar ninguna.',
  gancho: {
    titulo: 'La lesión que volvió dos veces',
    texto: 'Un oftalmólogo de Bucaramanga le cuenta a Andrés de un paciente de 72 años. Tiene una lesión grande en el limbo que ya operaron dos veces y que volvió. «¿La opero otra vez? ¿Le pongo mitomicina, fluorouracilo o interferón? ¿Y cuál es el más barato?». Andrés siente la tentación de decir «use el interferón». Esta clase te muestra por qué esa no es la respuesta y cuál sí lo es.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/algoritmo-para-elegir-manejo-medico-o-quirurgico-de-la-neoplasia-escamosa.webp', ancho: 745, alto: 900,
      credito: { fuente: 'Yeoh CHY, Lee JJR, Lim BXH, et al. Int J Mol Sci. 2022;24(1):713, figura 1', url: 'https://doi.org/10.3390/ijms24010713', licencia: 'CC BY 4.0' },
      alt: 'Diagrama de flujo en inglés. Parte del diagnóstico y hace cinco preguntas: si el diagnóstico es seguro, si la lesión es grande o múltiple, si volvió tras varias cirugías, cómo están las enfermedades del paciente y qué factores pesan, como el costo. Termina en manejo médico o manejo quirúrgico.',
      pie: 'Una propuesta para elegir entre gotas y cirugía. En inglés: «Is the diagnosis certain?» es «¿el diagnóstico es seguro?»; «Lesion is large or multifocal?», «¿la lesión es grande o múltiple?»; «Medical management» es manejo médico y «Surgical management», manejo quirúrgico [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/exito-clinico-del-tratamiento-topico-frente-a-la-cirugia.webp', ancho: 669, alto: 355,
      credito: { fuente: 'Kozma K, Dömötör ZR, Csutak A, et al. Sci Rep. 2022;12:14221, figura 2', url: 'https://doi.org/10.1038/s41598-022-18545-6', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de bosque con cuatro estudios que comparan el tratamiento tópico con la cirugía. Todas las líneas cruzan el valor de 1 y el rombo del total también: no hay diferencia en el éxito clínico.',
      pie: 'Cuatro estudios, una conclusión: 77 de 79 pacientes con gotas y 79 de 80 con cirugía lograron el éxito clínico, aunque el estudio más grande solo incluyó casos tratados con éxito. «Favours topical pharmacotherapy» significa a favor del tratamiento tópico y «favours surgical excision», a favor de la cirugía [2].',
    },
  ],
  activacion: [
    { pregunta: '¿Crees que el medicamento con menos efectos adversos es siempre el mejor para cualquier paciente?', respuesta: 'No. El interferón es el mejor tolerado, pero es el más costoso, tarda más y necesita un sistema inmune que funcione [1,3].' },
    { pregunta: 'Si la cirugía deja células tumorales en los bordes, ¿qué crees que se hace?', respuesta: 'Se agregan gotas después de la cirugía. Con interferón, la recurrencia en bordes positivos bajó de 13 a 4 de cada 100 en un estudio [1].' },
  ],
  objetivos: [
    'Describir la cirugía de la neoplasia escamosa y sus complicaciones.',
    'Comparar el fluorouracilo, la mitomicina C y el interferón alfa-2b en esquema, resultados, efectos adversos y costo.',
    'Interpretar lo que muestra el metaanálisis que compara las gotas con la cirugía.',
    'Explicar qué factores del tumor y del paciente orientan la elección.',
    'Responder una pregunta comparativa sin exagerar ni desprestigiar otras opciones.',
  ],
  conceptos: [
    { icono: 'Scissors', termino: 'Técnica sin contacto', definicion: 'Forma de resecar el tumor sin tocarlo, con márgenes sanos de al menos 4 milímetros, seguida de crioterapia en los bordes [1].' },
    { icono: 'Snowflake', termino: 'Crioterapia de doble congelación', definicion: 'Congelación lenta y repetida de los bordes de la herida que rompe las células tumorales y cierra los vasos que las alimentan [1].' },
    { icono: 'Shield', termino: 'Inmunomodulador', definicion: 'Medicamento que actúa a través del sistema inmune. El interferón alfa-2b es uno, por eso necesita un sistema inmune que funcione [1].' },
    { icono: 'TrendingDown', termino: 'Quimiorreducción', definicion: 'Uso de gotas antes de la cirugía para achicar un tumor grande y operar menos tejido [1].' },
    { icono: 'RotateCcw', termino: 'Recurrencia', definicion: 'Reaparición de la lesión en el mismo sitio o en otro de la superficie después de haber desaparecido [2].' },
  ],
  mapa: {
    centro: 'Cómo se trata la neoplasia escamosa',
    ramas: [
      { titulo: 'Cirugía', icono: 'Scissors', nodos: ['Márgenes de 4 milímetros', 'Crioterapia', 'Riesgo en el limbo'] },
      { titulo: 'Fluorouracilo', icono: 'Droplet', nodos: ['Ciclos de una semana', 'Bien tolerado', 'El más barato'] },
      { titulo: 'Mitomicina C', icono: 'Zap', nodos: ['La más rápida', 'La más tóxica', 'Segunda línea para algunos'] },
      { titulo: 'Interferón alfa-2b', icono: 'Shield', nodos: ['El mejor tolerado', 'Varios meses', 'El más costoso'] },
      { titulo: 'La elección', icono: 'GitBranch', nodos: ['Tamaño y número', 'Costo y adherencia', 'Decide el oftalmólogo'] },
    ],
  },
  secciones: [
    {
      titulo: 'La cirugía: el tratamiento clásico',
      parrafos: [
        'Empecemos por la cirugía, que fue durante años el tratamiento estándar. La técnica más usada es la llamada sin contacto. El cirujano reseca el tumor sin tocarlo, con márgenes sanos de al menos 4 milímetros [1]. Luego congela los bordes con crioterapia de doble congelación y descongelación lenta. Eso rompe las células tumorales que queden y cierra los vasos que las alimentan [1].',
        'Si la lesión toca la córnea, se aplica alcohol absoluto durante un minuto y se retira el epitelio con márgenes de 2 milímetros. Si invade la esclera, se reseca una capa de ella. Y si invade el interior del ojo o la órbita, puede ser necesario retirar el ojo o el contenido de la órbita [1]. Las heridas pequeñas se cierran directamente. Las grandes se cubren con membrana amniótica [1].',
        'La cirugía tiene dos ventajas claras. Termina el tratamiento en menos tiempo que las gotas y entrega tejido para el estudio histológico [1,2]. Pero tiene costos. Puede agotar las células madre del limbo, dejar cicatrices y pegar la conjuntiva del párpado a la del ojo [1]. Y, de forma rara, puede causar necrosis de la esclera, sobre todo cuando se combina con otros tratamientos [1].',
        'El otro problema es la recurrencia. Depende sobre todo de si los bordes de la pieza quedan con tumor o no. Estudios antiguos describieron recurrencias de hasta 56 de cada 100 con bordes positivos, frente a 33 con bordes libres [1]. Hoy se reportan cifras de 0 a 21 de cada 100. Esa mejora se atribuye a la crioterapia y a las gotas después de la cirugía [1].',
      ],
    },
    {
      titulo: 'Fluorouracilo y mitomicina C',
      parrafos: [
        'Vamos con los medicamentos tópicos. Su gran ventaja es que bañan toda la superficie y tratan también la enfermedad que no se ve [1]. Se usan de tres maneras. Como tratamiento principal, antes de la cirugía para achicar el tumor y después de la cirugía para evitar que vuelva [1].',
        'El primero es el fluorouracilo. Es un análogo de las pirimidinas que bloquea la síntesis de ADN, sobre todo en las células que se están dividiendo [1]. El esquema más usado es al 1 %, cuatro veces al día durante una semana y luego tres semanas de descanso. Ese ciclo se repite cuatro veces [1]. Como tratamiento principal logra la resolución en 82 a 100 de cada 100 pacientes, con recurrencias de 6 a 14 de cada 100 [1].',
        'Suele tolerarse bien. Sus molestias más comunes son dolor, enrojecimiento, párpados hinchados, lagrimeo y daño leve de la córnea [1]. Muchas se controlan con lágrimas artificiales sin conservantes. También es el más barato de los tres, aunque también se prepara en una farmacia magistral [1,3].',
        'La segunda es la mitomicina C. Bloquea la síntesis de ADN y actúa tanto en células que se dividen como en las que no [1]. Se usa al 0,04 %, cuatro veces al día durante una semana, con dos a tres semanas de descanso, en tres ciclos [1]. Logra la resolución en 92 a 100 de cada 100 pacientes. Y es la más rápida: en un estudio tardó un mes y medio, frente a tres meses y medio del interferón [1].',
        'Su problema es la toxicidad. Causa más efectos adversos y más graves que los otros dos: dolor, alergia, daño de la córnea, cierre de los puntos lagrimales y daño de las células madre del limbo [1]. Por eso se suspende si aparece daño del epitelio [1]. Un grupo de expertos de Estados Unidos la usa como segunda línea, cuando fallan las otras opciones [4].',
      ],
    },
    {
      titulo: 'El interferón alfa-2b, según la literatura',
      parrafos: [
        'Ahora el tercero, por el que te pueden preguntar. El interferón alfa-2b es una proteína del sistema inmune. Frena la división de las células tumorales, frena la formación de vasos y ayuda al sistema inmune a reconocer el tumor [1]. Por eso necesita un sistema inmune que funcione. En pacientes inmunosuprimidos se pueden preferir los otros dos medicamentos [1].',
        'El esquema más descrito en gotas es de un millón de unidades internacionales por mililitro, cuatro veces al día. Se sigue hasta que la lesión desaparece y luego uno a tres meses más. En promedio, la lesión tarda unos cuatro meses en resolverse [1]. Un estudio encontró que un millón por mililitro funciona igual que tres millones, con menos efectos adversos [1].',
        '¿Qué tan bien funciona según la literatura? Como tratamiento principal en gotas, logra la resolución en 81 a 100 de cada 100 pacientes. Las recurrencias van de 0 a 5 de cada 100 [1]. Es el mejor tolerado de los tres. Sus molestias suelen ser irritación leve, ojo rojo y conjuntivitis folicular, y la mayoría desaparecen al suspenderlo [1]. También se usa en inyección debajo de la conjuntiva. Esa vía resuelve más rápido, pero puede dar fiebre, escalofríos y malestar pasajeros [1].',
        'También tiene límites, y debes decirlos. Necesita farmacia magistral y nevera. Es el más costoso de los tres y no está disponible en todas partes [1,3]. En Estados Unidos, un mes de tratamiento costaba unos 800 dólares [5]. Y como se aplica cuatro veces al día durante meses, la adherencia del paciente es un reto real [1].',
      ],
    },
    {
      titulo: 'Cara a cara: lo que muestran las comparaciones',
      parrafos: [
        'Veamos ahora las comparaciones. Un metaanálisis de 2022 comparó las gotas con la cirugía. No encontró diferencias en el éxito clínico ni en la recurrencia [2]. En los cuatro estudios que sumó, 77 de 79 pacientes con gotas y 79 de 80 operados lograron la resolución [2]. Esas cifras se leen con cuidado, porque el estudio más grande solo incluyó pacientes tratados con éxito [2]. La recurrencia fue parecida: 4 de 79 con gotas y 6 de 78 con cirugía [2].',
        '¿Y entre los medicamentos? Los tres logran tasas parecidas de resolución y recurrencia. Cambian en costo y en efectos adversos [3]. En un estudio con unos cien pacientes, el interferón resolvió 81 de cada 100 lesiones y el fluorouracilo 96. Pero las recurrencias fueron de 5 frente a 11 de cada 100 [2]. En otro, interferón y mitomicina resolvieron 23 de 26 y 23 de 25 lesiones [2]. Con la mitomicina, los efectos adversos fueron mucho más frecuentes: 88 de cada 100, frente a 12 con interferón [1].',
        'En los efectos adversos, la cirugía tampoco sale gratis. Tras la cirugía hubo ojo seco en 59 de cada 100 pacientes, en un solo estudio; con interferón, en 34 de cada 100 [2]. El ojo rojo predominó con la mitomicina, en 44 de cada 100 [2]. En dos estudios con interferón, cerca de 13 de cada 100 pacientes tuvieron síntomas generales, sobre todo parecidos a una gripa [2].',
        'Una advertencia sobre estos números. Casi todos vienen de estudios retrospectivos, con pocos pacientes y seguimientos distintos [2]. No hay ensayos grandes que comparen directamente los tres medicamentos [1]. Por eso la conclusión honesta es esta: ninguna opción ha demostrado ser superior, y algunos pacientes necesitan combinarlas [3].',
      ],
    },
    {
      titulo: 'Cómo elige el oftalmólogo',
      parrafos: [
        'Si no hay un ganador, ¿cómo se decide? Una propuesta publicada sugiere preferir la cirugía en lesiones pequeñas y únicas, cuando el diagnóstico es incierto y cuando es la primera vez [1]. Y preferir las gotas en lesiones grandes, múltiples o que vuelven [1].',
        'El paciente también pesa. Importan el costo, la preferencia de la persona y sus otras enfermedades [1]. Importa la adherencia: casi todos los esquemas piden gotas cuatro veces al día durante meses, y la mayoría de los pacientes son mayores [1]. Y cada experto tiene su orden. Una revisión de 2023 señala que el interferón y el fluorouracilo suelen considerarse de primera línea, por su buena resolución y sus pocos efectos adversos [4].',
        'Las opciones también se combinan. Las gotas antes de la cirugía pueden achicar un tumor grande para operar menos tejido [1]. Y las gotas después de la cirugía reducen la recurrencia. Con interferón durante dos meses, en pacientes con bordes positivos, la recurrencia bajó de 13 a 4 de cada 100 [1]. En un ensayo con placebo, un mes de fluorouracilo después de la cirugía la bajó de 36 a 11 de cada 100 al año [1].',
        '¿Qué hacen los oftalmólogos en la vida real? En un gran registro de Estados Unidos, 44 de cada 100 ojos se operaron. Y de los pacientes tratados primero con gotas, 62 de cada 100 recibieron interferón alfa-2b [6].',
      ],
    },
    {
      titulo: 'Tu respuesta en la visita',
      parrafos: [
        'Vuelve al oftalmólogo de Bucaramanga. Su paciente tiene una lesión grande que volvió tras dos cirugías. Según la propuesta que viste, ese perfil orienta hacia las gotas [1]. Pero ¿cuál? Eso lo decide él. Tu papel es darle la evidencia completa de las tres opciones, no elegir por él.',
        'Una buena respuesta tiene cuatro partes. Primero, la eficacia: las tres logran resoluciones y recurrencias parecidas [3]. Segundo, la tolerancia: el interferón es el mejor tolerado y la mitomicina la más tóxica [1]. Tercero, el tiempo y el costo: la mitomicina es la más rápida, el fluorouracilo el más barato y el interferón el más costoso [1,3]. Cuarto, el paciente: el interferón necesita un sistema inmune que funcione y buena adherencia [1].',
        'Fíjate en lo que no dijiste. No dijiste que el interferón sea el mejor. No hablaste mal de las otras opciones. La norma colombiana sobre publicidad de medicamentos prohíbe desprestigiar a otros productos y usar frases que creen falsas expectativas [7]. Es un buen estándar para cualquier visita.',
        'Así cierras la primera unidad. Ya conoces la enfermedad, cómo se confirma y cómo se trata. En la siguiente unidad vas a estudiar el interferón alfa-2b a fondo: cómo actúa, cómo se elabora el colirio y qué esquemas describe la literatura.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Los tres medicamentos tópicos, según la literatura',
      alt: 'Tabla que compara el fluorouracilo, la mitomicina C y el interferón alfa-2b en su esquema más usado, la resolución, la recurrencia, la tolerancia y el costo.',
      columnas: ['Aspecto', 'Fluorouracilo', 'Mitomicina C', 'Interferón alfa-2b'],
      filas: [
        ['Esquema más usado', '1 %, cuatro veces al día una semana y tres de descanso, cuatro ciclos [1]', '0,04 %, cuatro veces al día una semana y dos o tres de descanso, tres ciclos [1]', '1 millón de unidades por mililitro, cuatro veces al día hasta resolver y uno a tres meses más [1]'],
        ['Resolución', '82 a 100 de cada 100 [1]', '92 a 100 de cada 100 [1]', '81 a 100 de cada 100 [1]'],
        ['Recurrencia', '6 a 14 de cada 100 [1]', 'Baja [1]', '0 a 5 de cada 100 [1]'],
        ['Tolerancia', 'Buena, con molestias leves [1]', 'La más tóxica [1,3]', 'La mejor de los tres [1,3]'],
        ['Costo', 'El más bajo [3]', 'Intermedio [3]', 'El más alto [3]'],
      ],
      nota: 'Los rangos vienen de estudios distintos, en su mayoría retrospectivos. No permiten decir que uno sea superior.',
      fuente: 'Yeoh y otros, 2022; Höllhumer y otros, 2021.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'Antes de hablar del interferón',
      texto: 'Necesita un sistema inmune que funcione, nevera y aplicación cuatro veces al día durante meses. Dilo siempre junto con su buena tolerancia [1].',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: 'Si el oftalmólogo pregunta cuál de los tres es mejor',
      alt: 'Flujo de tres preguntas: si pregunta por eficacia, por tolerancia o por costo, con la respuesta que da la literatura en cada caso.',
      preguntas: [
        {
          pregunta: '¿Pregunta por eficacia?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Resolución y recurrencia parecidas entre los tres; ninguno ha demostrado ser superior [3].', tono: 'normal' },
            { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'normal' },
          ],
        },
        {
          pregunta: '¿Pregunta por tolerancia?',
          respuestas: [
            { cuando: 'Sí', hacer: 'El interferón es el mejor tolerado; la mitomicina, la más tóxica [1].', tono: 'bien' },
            { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'normal' },
          ],
        },
        {
          pregunta: '¿Pregunta por costo o rapidez?',
          respuestas: [
            { cuando: 'Costo', hacer: 'El fluorouracilo es el más barato y el interferón el más costoso [3].', tono: 'alerta' },
            { cuando: 'Rapidez', hacer: 'La mitomicina resuelve más rápido que el interferón [1].', tono: 'alerta' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Cuál de los tres medicamentos tópicos resuelve la lesión más rápido, según un estudio?',
      opciones: [
        { texto: 'La mitomicina C.', correcta: true, retro: 'Correcto. Tardó un mes y medio, frente a tres meses y medio del interferón, pero es la más tóxica [1].' },
        { texto: 'El interferón alfa-2b en gotas.', correcta: false, retro: 'El interferón tarda más, unos cuatro meses en promedio, aunque es el mejor tolerado [1].' },
        { texto: 'Los tres tardan exactamente lo mismo.', correcta: false, retro: 'No. La mitomicina fue más rápida que el interferón en ese estudio [1].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Qué encontró el metaanálisis de 2022 al comparar las gotas con la cirugía?',
      opciones: [
        { texto: 'Ninguna diferencia en éxito ni en recurrencia.', correcta: true, retro: 'Exacto. Con estudios pequeños y retrospectivos, ninguna opción fue superior [2].' },
        { texto: 'Que la cirugía tenía muchas más recurrencias que las gotas.', correcta: false, retro: 'La recurrencia fue parecida: 4 de 79 pacientes con gotas y 6 de 78 con cirugía [2].' },
        { texto: 'Que las gotas fracasaban en la mitad de los pacientes tratados.', correcta: false, retro: 'No. En los estudios sumados, 77 de 79 pacientes con gotas lograron la resolución [2].' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿En qué paciente se podría preferir otro medicamento antes que el interferón, según la literatura?',
      opciones: [
        { texto: 'En un paciente inmunosuprimido.', correcta: true, retro: 'Correcto. El interferón necesita un sistema inmune que funcione [1].' },
        { texto: 'En un paciente que prefiere un tratamiento bien tolerado.', correcta: false, retro: 'Ese perfil favorece al interferón, que es el mejor tolerado [1].' },
        { texto: 'En un paciente con una lesión grande o con varias lesiones.', correcta: false, retro: 'Las lesiones grandes o múltiples orientan hacia las gotas, no en contra del interferón [1].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Revisa el fluorouracilo', texto: 'Abre su monografía y compara su mecanismo y su toxicidad con lo que acabas de leer.', boton: 'Ver fluorouracilo', ruta: '/vademecum/fluorouracilo' },
    { titulo: 'Practica antes de la unidad 2', texto: 'La próxima unidad empieza con la farmacología del interferón. Pon a prueba lo que sabes de farmacología oncológica.', boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-farmacologia-oncologica' },
  ],
  ejemploResuelto: {
    titulo: 'Andrés responde al oftalmólogo de Bucaramanga',
    enunciado: 'Andrés vuelve con una respuesta preparada para el caso del paciente de 72 años con una lesión grande que volvió tras dos cirugías.',
    pasos: [
      { titulo: 'Ubicar el perfil', accion: 'Recuerda que una lesión grande y recurrente es el perfil en que una propuesta publicada sugiere las gotas.', porque: 'Así lo plantea el algoritmo de Yeoh y otros [1].' },
      { titulo: 'Dar la eficacia', accion: 'Explica que los tres medicamentos logran resoluciones y recurrencias parecidas.', porque: 'Ninguno ha demostrado ser superior [3].' },
      { titulo: 'Dar las diferencias', accion: 'Cuenta que el interferón es el mejor tolerado y el más costoso, la mitomicina la más rápida y tóxica, y el fluorouracilo el más barato.', porque: 'Son las diferencias que describe la literatura [1,3].' },
      { titulo: 'Recordar al paciente', accion: 'Pregunta si el paciente tiene alguna inmunosupresión y si podrá aplicar gotas cuatro veces al día durante meses.', porque: 'El interferón necesita un sistema inmune que funcione y buena adherencia [1].' },
    ],
    conclusion: 'El oftalmólogo recibe un panorama completo y honesto. La decisión sigue siendo suya, y ahora la toma con mejor información.',
  },
  practica: {
    titulo: 'Los bordes con tumor',
    objetivo: [1, 4],
    enunciado: 'Una oftalmóloga le cuenta a Andrés que operó una lesión y que el informe de patología dice que los bordes quedaron con tumor. Le pregunta qué describe la literatura.',
    preguntas: [
      '¿Por qué importa que los bordes tengan tumor?',
      '¿Qué se describe para reducir la recurrencia en ese caso?',
      '¿Qué dato puede citar Andrés sobre el interferón?',
    ],
    pistas: [
      'Recuerda de qué depende sobre todo la recurrencia tras la cirugía.',
      'Piensa en las gotas después de la cirugía.',
      'Busca el estudio con dos meses de interferón.',
    ],
    solucion: [
      'Porque la recurrencia depende sobre todo de los bordes: con bordes positivos es mucho mayor [1].',
      'Agregar gotas después de la cirugía: interferón, fluorouracilo o mitomicina [1].',
      'Con dos meses de interferón, la recurrencia en bordes positivos bajó de 13 a 4 de cada 100, en el mismo nivel de los bordes libres [1].',
    ],
  },
  caso: {
    titulo: 'La comparación en la sala de espera',
    objetivo: [5],
    contexto: 'Un visitador de otra empresa le dice a Andrés frente a un médico: «La mitomicina quema la superficie del ojo, nadie la debería usar». El médico mira a Andrés y espera su opinión.',
    pregunta: '¿Qué es lo más profesional que puede responder Andrés?',
    opciones: [
      { texto: 'Que la mitomicina es eficaz y rápida, pero más tóxica, y que se elige caso por caso.', correcta: true, retro: 'Correcto. Es exacto y no desprestigia otra opción [1,7].' },
      { texto: 'Que está de acuerdo y que por eso es mejor usar siempre el interferón.', correcta: false, retro: 'Exagera y desprestigia otra opción. La evidencia no muestra un medicamento superior [3,7].' },
      { texto: 'Que no sabe nada de mitomicina porque no es su producto.', correcta: false, retro: 'Un visitador científico conoce todas las opciones de tratamiento [1].' },
    ],
  },
  errores: [
    { error: 'Decir que el interferón es más eficaz que la mitomicina o el fluorouracilo.', correccion: 'Los tres logran resoluciones y recurrencias parecidas; cambian en costo y efectos adversos [3].' },
    { error: 'Omitir el costo y la nevera cuando se habla del interferón.', correccion: 'Es el más costoso, necesita farmacia magistral y refrigeración [1,3].' },
    { error: 'Presentar la cirugía como una opción del pasado.', correccion: 'Sigue siendo preferida en lesiones pequeñas, únicas o con diagnóstico incierto, y no fue inferior en el metaanálisis [1,2].' },
    { error: 'Ignorar el sistema inmune del paciente.', correccion: 'El interferón necesita un sistema inmune que funcione; en inmunosuprimidos se pueden preferir los otros [1].' },
    { error: 'Hablar mal de otros medicamentos para destacar uno.', correccion: 'La norma prohíbe desprestigiar a otros productos [7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué margen de tejido sano pide la técnica sin contacto?', respuesta: 'Al menos 4 milímetros, seguidos de crioterapia en los bordes.' },
    { objetivo: 1, pregunta: '¿De qué depende sobre todo la recurrencia tras la cirugía?', respuesta: 'De si los bordes de la pieza quedan con tumor o libres.' },
    { objetivo: 2, pregunta: '¿Cuál es el esquema más descrito del interferón alfa-2b en gotas?', respuesta: 'Un millón de unidades por mililitro, cuatro veces al día hasta resolver y uno a tres meses más.' },
    { objetivo: 2, pregunta: '¿Cuál de los tres medicamentos es el más barato?', respuesta: 'El fluorouracilo.' },
    { objetivo: 3, pregunta: '¿Por qué los números de las comparaciones deben leerse con cautela?', respuesta: 'Porque vienen sobre todo de estudios retrospectivos, con pocos pacientes y seguimientos distintos.' },
    { objetivo: 4, pregunta: '¿Qué lesiones orientan hacia las gotas según la propuesta de Yeoh?', respuesta: 'Las grandes, las múltiples y las que vuelven.' },
    { objetivo: 5, pregunta: '¿Qué prohíbe la norma colombiana de publicidad de medicamentos sobre otros productos?', respuesta: 'Desprestigiarlos.' },
  ],
  resumen: [
    'La cirugía con márgenes de 4 milímetros y crioterapia es rápida y da tejido, pero puede dañar el limbo y su recurrencia depende de los bordes [1].',
    'El fluorouracilo, la mitomicina C y el interferón alfa-2b logran resultados parecidos y cambian en costo y efectos adversos [3].',
    'Según la literatura, el interferón es el mejor tolerado, pero es el más costoso, tarda más y necesita un sistema inmune que funcione [1,3].',
    'Un metaanálisis no encontró diferencias entre las gotas y la cirugía; la elección depende del tumor y del paciente [1,2].',
  ],
  referencias: [YEOH, KOZMA, HOLLHUMER_2021, MONROY, PATEL, MEIDE, DEC334],
  keywords: ['tratamiento de la neoplasia escamosa de la superficie ocular', 'cirugía sin contacto', 'crioterapia', 'interferón alfa-2b en colirio', 'mitomicina C tópica', 'fluorouracilo tópico', 'quimioterapia tópica', 'recurrencia', 'visitador médico'],
};
