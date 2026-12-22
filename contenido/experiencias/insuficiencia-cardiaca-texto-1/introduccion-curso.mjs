/**
 * El caso de Saturnino es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, en PubMed Central:
 *   texto completo: segunda definición universal (Walsh 2026) y Harskamp 2026;
 *   leídas en sus partes clave: Craciun 2026 (introducción, definiciones,
 *     tabla 1, FEVIr y modelos de atención), HEATCO, RECOLFACA (Gómez-Mesa) y
 *     Rivera-Toquica 2024.
 * Solo resumen: Ciapponi 2016, Herrera-Escandón 2026 (Cali), Schumacher 2021,
 *   Van der Linden 2025, Echeverría 2023 (Chagas) y Soltani 2026.
 *
 * El texto de la guía ESC 2026 no está abierto: lo que se dice de ella viene de
 * Craciun, Harskamp y Soltani. No se encontró una guía colombiana de
 * insuficiencia cardíaca abierta. La prevalencia de 2,3 % (2018) la cita HEATCO
 * de otra fuente que no se abrió.
 *
 * Redondeo propio: 30,7 % sin FEVI anotada se dice «tres de cada diez».
 */
import { UDHF2, CRACIUN, RECOLFACA, HEATCO, CIAPPONI, RIVERA, CALI, SOLTANI, HARSKAMP, SCHUMACHER, VANDERLINDEN, CHAGAS_CO } from './fuentes.mjs';

export default {
  titulo: 'Introducción al curso: farmacoterapia de la insuficiencia cardíaca en Colombia y guías vigentes a 2026',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Vamos a pasar varias semanas con personas que se cansan al subir una escalera, que duermen casi sentadas y que cargan una bolsa llena de tabletas. En esta primera clase no hace falta que sepas nada de memoria. Vas a conocer el tamaño del problema en Colombia, las guías que mandan hoy y el lugar que te corresponde a ti.' },
  objetivo: 'El objetivo de esta clase es que puedas mirar la fórmula de una persona con insuficiencia cardíaca y preguntarte qué le falta, no solo qué trae.',
  gancho: {
    titulo: 'Un sobre con tres epicrisis',
    texto: 'Saturnino es carpintero en Yopal y tiene sesenta y seis años. Llega con un sobre de manila en el que guarda tres epicrisis, una por cada vez que lo hospitalizaron. En la última alguien escribió: «Fracción de eyección, treinta por ciento». Eso fue hace dos años. Desde entonces toma lo mismo: enalapril y furosemida. Se cansa al lijar una puerta y ya no carga madera. «Yo cumplo con todo», te dice. Y luego baja la voz: «¿Esto es todo lo que hay para mí?». Antes de contestarle, abramos el sobre.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una profesional de bata blanca señala un organizador de medicamentos mientras un hombre mayor de gafas la escucha con atención.',
      pie: 'Una revisión de la fórmula empieza con lo que la persona toma de verdad, no con lo que dice el papel.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/corazon-dilatado-por-chagas-en-ecocardiografia.webp', ancho: 657, alto: 364,
      alt: 'Dos ecocardiogramas de cuatro cavidades. En el primero, el ventrículo izquierdo se ve muy agrandado; en el segundo, una mancha de colores muestra sangre que se devuelve hacia la aurícula.',
      pie: 'El corazón de un hombre de cincuenta años, nacido en El Salvador, con enfermedad de Chagas. A la izquierda, el ventrículo izquierdo, marcado LV, está muy dilatado: su fracción de eyección era de veinte por ciento. A la derecha, los colores muestran sangre que se devuelve por la válvula mitral. Un corazón dilatado se ve parecido con otras causas, así que la imagen sola no dice que sea Chagas.',
      credito: { fuente: 'de Souza ACDAH, Elaskandrany M, Rendell S, et al. JACC Case Rep. 2025;30(37):105747, figura 3', url: 'https://doi.org/10.1016/j.jaccas.2025.105747', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 6, src: '/img/clases/cicatrices-del-corazon-por-chagas-en-resonancia.webp', ancho: 677, alto: 542,
      alt: 'Nueve cortes de resonancia del corazón. Flechas amarillas señalan franjas blancas en la pared del ventrículo izquierdo, que son cicatrices.',
      pie: 'El mismo paciente en resonancia, corte por corte. El músculo sano se ve negro. Las flechas señalan zonas blancas: son cicatrices en la pared del ventrículo izquierdo. Explican por qué buscar la causa cambia la conversación: ese músculo no estaba «débil por la edad». La imagen no permite saber cuánto va a mejorar con el tratamiento.',
      credito: { fuente: 'de Souza ACDAH, Elaskandrany M, Rendell S, et al. JACC Case Rep. 2025;30(37):105747, figura 4', url: 'https://doi.org/10.1016/j.jaccas.2025.105747', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Alguien cumple con todo lo formulado y sigue mal. ¿Qué puede estar pasando?',
      respuesta: 'Que la enfermedad avance, que algo la esté empeorando o que el tratamiento esté incompleto. Las dos últimas se pueden encontrar revisando la fórmula. En esta clase verás qué tan frecuente es la tercera.',
    },
    {
      pregunta: 'Si dos guías publicadas con pocos años de diferencia usan palabras distintas, ¿una de las dos está mal?',
      respuesta: 'No necesariamente. La evidencia cambia y también cambia la forma de ordenarla. Lo que conviene saber es cuál se está usando y de qué año es.',
    },
  ],
  objetivos: [
    'Describir la insuficiencia cardíaca en Colombia con datos que tengan fuente, año y población.',
    'Señalar qué tratamientos faltan con más frecuencia en las personas con fracción de eyección reducida.',
    'Distinguir los documentos vigentes a 2026 y decir para qué sirve cada uno.',
    'Explicar qué se ha demostrado, y qué no, sobre el trabajo del farmacéutico en esta enfermedad.',
    'Ubicar qué vas a encontrar en cada unidad del curso.',
  ],
  conceptos: [
    { icono: 'Activity', termino: 'Insuficiencia cardíaca', definicion: 'Un conjunto de síntomas y signos, como ahogo e hinchazón, causado por una falla en la estructura o en el funcionamiento del corazón [1].' },
    { icono: 'Gauge', termino: 'Fracción de eyección', definicion: 'La parte de la sangre que el ventrículo izquierdo expulsa en cada latido. Se abrevia FEVI. Por debajo de cincuenta por ciento difícilmente es normal [1].' },
    { icono: 'Layers', termino: 'Terapia médica fundamental', definicion: 'Los medicamentos que reducen muertes u hospitalizaciones y que la guía europea de 2026 recomienda con la mayor fuerza. En la FEVI reducida son cuatro familias [2].' },
    { icono: 'Database', termino: 'Registro clínico', definicion: 'Una base de datos de pacientes reales atendidos en varios centros. El de Colombia se llama RECOLFACA [3]. Describe lo que ocurre; no prueba qué tratamiento es mejor.' },
    { icono: 'BookOpen', termino: 'Guía y documento de consenso', definicion: 'La guía recomienda qué hacer. El consenso de definición pone de acuerdo sobre las palabras y no recomienda tratamientos [1].' },
  ],
  mapa: {
    centro: 'Insuficiencia cardíaca en Colombia',
    ramas: [
      { titulo: 'El problema', icono: 'Users', nodos: ['Edad promedio cercana a 68 años', 'Tres de cada diez sin FEVI anotada en un estudio', 'La causa más frecuente: enfermedad coronaria'] },
      { titulo: 'La brecha', icono: 'BarChart3', nodos: ['Cuatro familias para la FEVI reducida', 'Pocas personas con las cuatro', 'Menos de un tercio en la dosis objetivo'] },
      { titulo: 'Las guías', icono: 'BookOpen', nodos: ['Definición universal de 2026', 'Guía europea de 2026', 'Guía de Estados Unidos de 2022'] },
      { titulo: 'Tu lugar', icono: 'UserCheck', nodos: ['Detectar lo que falta y lo que sobra', 'Explicar y hacer seguimiento', 'Remitir con datos'] },
    ],
  },
  secciones: [
    {
      titulo: 'De qué tamaño es el problema aquí',
      parrafos: [
        'Empecemos por una pregunta que parece fácil: ¿cuántas personas viven en Colombia con insuficiencia cardíaca? La respuesta honesta es que no lo sabemos con exactitud. Un estudio colombiano menciona un cálculo de 2,3 por ciento para 2018, más de un millón de personas [4]. Una revisión de toda América Latina encontró cerca de uno por ciento [5]. Son métodos distintos, y ninguno contó a toda la población. Si vas a usar una cifra, di de dónde salió.',
        'Lo que sí conocemos mejor es a quién le pasa. Hay dos fotografías grandes. La primera es RECOLFACA, el registro colombiano, con sesenta instituciones y datos hasta 2020 [3]. La segunda es HEATCO, un estudio con 4.742 personas afiliadas a una aseguradora del régimen contributivo, entre 2019 y 2020 [4].',
        'En las dos, la edad promedio ronda los sesenta y ocho años. En las dos, la causa más anotada es la enfermedad de las arterias coronarias, seguida por la hipertensión [3,4]. Saturnino, con sus sesenta y seis, cabe en cualquiera de ellas.',
        'También cabe en un dato incómodo. En HEATCO, a **tres de cada diez personas no les aparecía la fracción de eyección** [4]. Tenían el diagnóstico, pero no el número que orienta el tratamiento. Saturnino lo tiene, aunque de hace dos años. Y eso ya es una pista.',
      ],
    },
    {
      titulo: 'Una mesa con dos patas',
      parrafos: [
        'Cuando la fracción de eyección está reducida, hay cuatro familias de medicamentos que cambian el futuro de la persona. La primera frena el sistema renina angiotensina: un inhibidor de la enzima convertidora o la combinación de sacubitrilo con valsartán. La segunda es un betabloqueador. La tercera, un antagonista de la aldosterona. La cuarta, un inhibidor de SGLT2 [2]. Por ahora basta con los nombres; la unidad 2 se dedica a ellas.',
        'Fíjate en que la furosemida no está en esa lista. Saca líquido y alivia, y eso importa mucho. Pero no reemplaza a ninguna de las cuatro [2].',
        'Ahora vuelve al sobre. De las cuatro familias, Saturnino recibe una. Él, que hace mesas, lo entiende mejor que nadie: con una pata no se sostiene nada, por buena que sea la madera.',
        '¿Es un caso raro? No. Entre las personas de RECOLFACA con fracción reducida, casi nueve de cada diez tenían betabloqueador, pero menos de siete de cada diez tenían antagonista de la aldosterona. Y **menos de un tercio llegaba a la dosis que recomiendan las guías** [6]. En HEATCO, las cuatro familias juntas aparecían en 4,6 por ciento de quienes tenían la fracción reducida [4].',
        'Hay que leer esos números con justicia. Son de 2016 a 2020. En parte de esos años, los inhibidores de SGLT2 todavía no tenían aprobación en Colombia para esta enfermedad [6]. Un programa especializado de Cali publicó en 2026 otra historia: 73,6 por ciento de sus pacientes recibía las cuatro [7]. Era un centro dedicado a esto, así que no representa al país. Pero muestra que se puede.',
      ],
    },
    {
      titulo: 'Los papeles que mandan en 2026',
      parrafos: [
        'En una reunión clínica vas a oír nombrar por lo menos tres documentos. Conviene saber cuál es cuál, porque no todos sirven para lo mismo.',
        'El primero es la segunda definición universal, de 2026. La firman sociedades de cardiología de Estados Unidos, de Europa y la federación mundial. Dice qué es la insuficiencia cardíaca, cómo se nombran sus etapas y cómo se describe a quien mejora. No recomienda ningún tratamiento, y lo aclara desde el principio [1].',
        'El segundo es la guía europea de 2026, que sí recomienda. Trae cambios que vas a usar en todo el curso. Eliminó la categoría intermedia de la fracción de eyección. Adoptó las etapas de la A a la D. Y dio la recomendación más fuerte a los inhibidores de SGLT2 y a los antagonistas de la aldosterona con cualquier fracción de eyección [2,8].',
        'El tercero es la guía de Estados Unidos, de 2022. Sigue citándose y conserva la categoría intermedia [2]. Por eso dos colegas pueden describir a la misma persona con palabras distintas, y los dos tener de dónde agarrarse.',
        'Te debemos una advertencia. El texto completo de la guía europea de 2026 no es de acceso libre. En este curso, lo que decimos de ella viene de artículos abiertos que la explican, como una lectura hecha para la atención primaria [9]. Cuando algo no lo pudimos confirmar, lo decimos.',
      ],
    },
    {
      titulo: 'Lo que tú puedes cambiar, y lo que no',
      parrafos: [
        'Aquí es fácil exagerar, así que vamos con cuidado. En 2021 se reunieron veinticuatro ensayos con más de ocho mil pacientes ambulatorios. La atención del farmacéutico mejoró la adherencia, el conocimiento y la calidad de vida. En muertes y hospitalizaciones la diferencia no fue concluyente [10].',
        'En 2025 otro grupo miró algo más específico: farmacéuticos integrados al equipo del hospital o de la clínica. Dejó por fuera las farmacias de barrio. Con once estudios, las hospitalizaciones por insuficiencia cardíaca fueron menos frecuentes [11].',
        '¿Qué hacemos con las dos respuestas? Leerlas juntas. El consejo suelto en el mostrador ayuda a tomar mejor el tratamiento. **El efecto sobre las hospitalizaciones se ve cuando el farmacéutico trabaja con el equipo** y sus hallazgos llegan a quien formula. No está probado que cualquier modelo funcione igual.',
        'De ahí sale la regla de este curso. Tú detectas, explicas, haces seguimiento y remites. No agregas ni retiras medicamentos por tu cuenta. Una revisión alineada con la guía de 2026 lo dice sin adornos: un equipo en el que nadie sabe quién titula, quién mira los laboratorios y quién llama después del alta no evita que la atención se rompa [2].',
      ],
    },
    {
      titulo: 'El camino que vamos a recorrer',
      parrafos: [
        'El curso tiene cinco unidades y un anexo. Cada una responde una pregunta que Saturnino podría hacerte.',
        'La primera, en la que estás, responde **qué tengo**: por qué falla el corazón, cómo se nombra, cómo se mide y cómo se diagnostica. La segunda responde **qué me deberían dar**, con las cuatro familias una por una. La tercera responde **cómo se sube sin hacer daño**: dosis, presión, potasio, riñón y diuréticos.',
        'La cuarta trata los momentos difíciles: la descompensación, los medicamentos adicionales y la fracción de eyección preservada. La quinta es la de tu trabajo diario: interacciones, reporte de eventos adversos, seguimiento y educación. Al final hay un anexo con cinco fichas: sacubitrilo con valsartán, dapagliflozina, espironolactona, furosemida y carvedilol.',
        'No necesitas llegar sabiendo cardiología. Sí conviene ir en orden, porque cada unidad usa las palabras de la anterior. La guía de 2026 pide ajustar las dosis cada una o dos semanas, y no una vez al año [2]. Con ese ritmo, quien no domina lo básico se queda atrás muy pronto.',
      ],
    },
    {
      titulo: 'La respuesta para Saturnino',
      parrafos: [
        'Quedaba un papel en el sobre. En ninguna de las tres epicrisis dice por qué falló su corazón. Le preguntas dónde creció. «En una vereda de Casanare, en casa de barro», responde. Nadie se lo había preguntado.',
        'Importa, porque la enfermedad de Chagas también puede dañar el corazón. En el registro colombiano era la causa en 3,5 por ciento de los casos. Son pocos, pero tenían peor fracción de eyección y un riesgo de morir cerca de dos veces mayor [12].',
        'Llamas a su médico con cuatro datos: fracción de eyección de treinta por ciento, sin control desde hace dos años; una sola familia de las cuatro; causa no anotada; cansancio con esfuerzos medianos. No le dices qué formular. Le preguntas si quiere verlo antes de la cita de marzo.',
        'Lo vio en nueve días. Pidió un ecocardiograma nuevo y una prueba para Chagas, y empezó a completar el tratamiento. Todavía no sabemos cómo le irá. Pero ya puedes contestarle: «No, don Saturnino. Esto no es todo lo que hay para usted».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Qué recibían las personas con fracción de eyección reducida en Colombia',
      alt: 'Gráfico de barras del registro RECOLFACA: betabloqueador 88,9 por ciento; inhibidor de la enzima convertidora o ARA-II, 72,3; antagonista de la aldosterona, 67,9; sacubitrilo con valsartán, 13,1.',
      eje: 'Porcentaje de 1.384 personas con FEVI reducida',
      barras: [
        { etiqueta: 'Betabloqueador', valor: 88.9, rotulo: '88,9 %', tono: 'bien' },
        { etiqueta: 'IECA o ARA-II', valor: 72.3, rotulo: '72,3 %', tono: 'normal' },
        { etiqueta: 'Antagonista de la aldosterona', valor: 67.9, rotulo: '67,9 %', tono: 'alerta' },
        { etiqueta: 'Sacubitrilo con valsartán', valor: 13.1, rotulo: '13,1 %', tono: 'alto' },
      ],
      nota: 'Datos de 2017 a 2019. Los inhibidores de SGLT2 no aparecen porque aún no estaban aprobados en el país para esta indicación [6].',
      fuente: 'Rivera-Toquica et al., 2024 (RECOLFACA).',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Tres documentos y para qué sirve cada uno',
      alt: 'Tabla que compara la definición universal de 2026, la guía europea de 2026 y la guía de Estados Unidos de 2022: solo las dos guías recomiendan tratamientos.',
      columnas: ['Documento', '¿Recomienda tratamientos?', 'Cómo agrupa la FEVI', 'Qué buscar ahí'],
      filas: [
        ['Segunda definición universal (2026) [1]', 'No', 'Reducida, preservada y mejorada, sin cortes rígidos', 'Las palabras correctas: etapas, mejoría, empeoramiento'],
        ['Guía europea ESC (2026) [2,8]', 'Sí', 'Reducida (<50 %) y preservada (≥50 %)', 'Las recomendaciones más recientes'],
        ['Guía de Estados Unidos (2022) [2]', 'Sí', 'Reducida (≤40 %), levemente reducida (41 a 49 %), preservada (≥50 %) y mejorada', 'La clasificación que aún aparece en muchas historias clínicas'],
      ],
      nota: 'Las dos guías se describen a partir de artículos abiertos que las comparan.',
      fuente: 'Walsh et al., 2026; Craciun et al., 2026; Soltani y Bauersachs, 2026.',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: 'Tres preguntas para la primera revisión de una fórmula',
      alt: 'Flujo de tres preguntas: si hay fracción de eyección anotada, si están las cuatro familias cuando es reducida y si se conoce la causa. Cada respuesta negativa se comunica a quien formula.',
      preguntas: [
        { pregunta: '¿Está anotada la FEVI, con fecha?', respuestas: [
          { cuando: 'No', hacer: 'Pedir el informe del ecocardiograma o avisar que falta.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Mirar si es reducida.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: 'Si es reducida, ¿recibe las cuatro familias?', respuestas: [
          { cuando: 'Falta alguna', hacer: 'Buscar si hay una razón escrita. Si no la hay, preguntar a quien formula.', tono: 'alerta' },
          { cuando: 'Están las cuatro', hacer: 'Revisar dosis y tolerancia.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Algún papel dice la causa?', respuestas: [
          { cuando: 'No', hacer: 'Incluirlo en la remisión, con los antecedentes que conozcas.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Seguir con adherencia, interacciones y seguimiento.', tono: 'bien' },
        ] },
      ],
      fuente: 'Elaboración propia para esta clase.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5, titulo: 'La ruta del curso',
      alt: 'Línea con cinco unidades y un anexo: entender y diagnosticar, tratar, ajustar sin hacer daño, momentos difíciles, trabajo diario del servicio farmacéutico y fichas de medicamentos.',
      hitos: [
        { cuando: 'Unidad 1', titulo: 'Qué tengo', texto: 'Fisiopatología, definición, clasificación y diagnóstico.', tono: 'bien' },
        { cuando: 'Unidad 2', titulo: 'Qué me deberían dar', texto: 'Las cuatro familias de la terapia fundamental.', tono: 'normal' },
        { cuando: 'Unidad 3', titulo: 'Cómo se sube sin hacer daño', texto: 'Titulación, diuréticos, potasio y riñón.', tono: 'normal' },
        { cuando: 'Unidad 4', titulo: 'Los momentos difíciles', texto: 'Descompensación, terapias adicionales y FEVI preservada.', tono: 'normal' },
        { cuando: 'Unidad 5', titulo: 'El trabajo de cada día', texto: 'Seguridad, seguimiento y educación.', tono: 'normal' },
        { cuando: 'Anexo', titulo: 'Fichas', texto: 'Cinco medicamentos para consultar.', tono: 'normal' },
      ],
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea', titulo: 'Mira también lo que no está',
      texto: 'Revisar una fórmula suele ser buscar errores en lo escrito. En la insuficiencia cardíaca con FEVI reducida, el problema muchas veces es el renglón vacío. Ten a mano la lista de las cuatro familias y táchalas una por una.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer con FEVI de 32 % toma carvedilol, losartán y furosemida. ¿Cuántas de las cuatro familias recibe?',
      opciones: [
        { texto: 'Tres, porque son tres medicamentos distintos', correcta: false, retro: 'La furosemida alivia la congestión, pero no es una de las cuatro familias.' },
        { texto: 'Dos, porque el diurético de asa no cuenta', correcta: true, retro: 'Así es. Están el betabloqueador y el freno del sistema renina angiotensina. Faltan el antagonista de la aldosterona y el inhibidor de SGLT2.' },
        { texto: 'Una, porque el losartán no sirve en este caso', correcta: false, retro: 'El losartán es un ARA-II y ocupa el lugar de esa familia cuando no se tolera un IECA o el sacubitrilo con valsartán.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Necesitas saber qué medicamento se recomienda. ¿Cuál de estos documentos NO te va a servir?',
      opciones: [
        { texto: 'La segunda definición universal de 2026', correcta: true, retro: 'Correcto. Pone de acuerdo sobre qué es la enfermedad y cómo se nombra. No recomienda tratamientos.' },
        { texto: 'La guía europea publicada en 2026', correcta: false, retro: 'Esa sí recomienda, y es la más reciente.' },
        { texto: 'La guía de Estados Unidos de 2022', correcta: false, retro: 'También recomienda tratamientos, aunque es anterior y usa otras categorías de FEVI.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Conoce el enalapril de Saturnino',
      texto: 'Es una de las cuatro familias y una de las tabletas más entregadas en el país. Revisa su dosis, sus precauciones y qué hay que vigilar.',
      boton: 'Ver enalapril', ruta: '/vademecum/enalapril',
    },
    {
      titulo: 'Mide desde dónde arrancas',
      texto: 'Haz el examen de insuficiencia cardíaca antes de seguir. Guarda el resultado y repítelo al terminar el curso.',
      boton: 'Empezar el examen', ruta: '/examenes/examen-de-insuficiencia-cardiaca',
    },
  ],
  ejemploResuelto: {
    titulo: 'Usar un dato colombiano sin forzarlo',
    enunciado: 'La coordinadora de un servicio farmacéutico en Tunja quiere justificar una consulta de insuficiencia cardíaca. Escribió: «En Colombia, 95 de cada 100 pacientes no reciben tratamiento completo». Te pide que revises la frase antes de enviarla.',
    pasos: [
      { titulo: 'Busca de dónde sale', accion: 'El dato más cercano está en HEATCO: 4,6 % de las personas con FEVI reducida tenía las cuatro familias.', porque: 'Una cifra sin origen no se puede defender. Restar 4,6 de 100 da 95,4; de ahí viene el 95.' },
      { titulo: 'Di de quién es', accion: 'Eran personas de una sola aseguradora del régimen contributivo, no de todo el país.', porque: 'Lo que ocurre en un grupo afiliado puede ser distinto en el régimen subsidiado o en zona rural.' },
      { titulo: 'Di de cuándo es', accion: 'Los datos son de junio de 2019 a mayo de 2020.', porque: 'Los inhibidores de SGLT2 apenas entraban en esta indicación. Hoy la cifra puede ser otra.' },
      { titulo: 'Cuida las palabras', accion: '«Completo» se cambia por «las cuatro familias», y se aclara que es en FEVI reducida.', porque: 'Alguien puede tener una razón válida para no recibir una de ellas. No todo renglón vacío es un error.' },
      { titulo: 'Escribe la frase nueva', accion: '«En una aseguradora colombiana, entre 2019 y 2020, 4,6 % de las personas con FEVI reducida recibía las cuatro familias recomendadas».', porque: 'Es menos llamativa y mucho más difícil de refutar.' },
    ],
    conclusion: 'La propuesta perdió un titular y ganó credibilidad. El paso siguiente es mejor todavía: contar cuántas personas de su propio servicio reciben las cuatro.',
  },
  practica: {
    titulo: 'La revisión de doña Obdulia', objetivo: [2, 4, 5],
    enunciado: 'Doña Obdulia tiene 70 años y vive en Duitama. Trae un ecocardiograma de hace cinco meses con FEVI de 34 %. Toma metoprolol succinato, espironolactona y furosemida. No sabe por qué le falló el corazón. Camina dos cuadras y descansa. Su próxima cita es en cuatro meses.',
    preguntas: [
      '¿Qué familias de la terapia fundamental están y cuáles faltan?',
      '¿Qué más falta en los datos que trae?',
      '¿Qué haces tú y qué le dejas a quien formula?',
    ],
    pistas: [
      'Escribe las cuatro familias en una lista y tacha las que veas.',
      'Compara con el sobre de Saturnino: además de medicamentos, faltaba otra respuesta.',
      'Que falte una familia no significa que alguien la olvidó. Puede haber una razón.',
    ],
    solucion: [
      'Están el betabloqueador y el antagonista de la aldosterona. Faltan un freno del sistema renina angiotensina y un inhibidor de SGLT2. La furosemida no cuenta entre las cuatro.',
      'Falta la causa. También conviene preguntar si antes tomó un IECA o un ARA-II y lo suspendieron por tos, presión baja, potasio o riñón.',
      'Tú preguntas, reúnes los datos y los envías con una pregunta concreta: «¿Hay alguna razón para no usar estas dos familias, o se puede adelantar la cita?». La decisión de formular no es tuya.',
      'Mientras responden, le explicas para qué sirve cada tableta y qué síntomas no deben esperar cuatro meses. Los detalles de cada familia los tienes en la unidad 2, y los signos de alarma, en la 5.',
    ],
  },
  caso: {
    titulo: 'La reunión del comité', objetivo: [1, 3, 4],
    contexto: 'En el comité de farmacia, un colega propone contratar farmacéuticos solo para dar charlas en la sala de espera. Dice que «está demostrado que así bajan las hospitalizaciones por insuficiencia cardíaca». Te piden tu opinión.',
    pregunta: '¿Qué respuesta se ajusta mejor a la evidencia?',
    opciones: [
      { texto: 'Apoyar la idea tal como está, porque la evidencia es clara', correcta: false, retro: 'La revisión con pacientes ambulatorios mostró mejor adherencia y calidad de vida, pero no una reducción concluyente de hospitalizaciones.' },
      { texto: 'Proponer que el farmacéutico trabaje dentro del equipo clínico', correcta: true, retro: 'Eso es. La reducción de hospitalizaciones se vio con farmacéuticos integrados al hospital o a la clínica. Las charlas pueden sumar, pero no son lo que se estudió ahí.' },
      { texto: 'Rechazarla, porque el farmacéutico no cambia nada en esta enfermedad', correcta: false, retro: 'Tampoco es cierto. Hay mejoras en adherencia, conocimiento y calidad de vida, y menos hospitalizaciones en los modelos integrados.' },
    ],
  },
  errores: [
    { error: 'Decir «en Colombia» cuando el dato es de una aseguradora o de un hospital.', correccion: 'Nombra la población y los años. RECOLFACA y HEATCO describen grupos distintos, y ninguno contó a todo el país.' },
    { error: 'Contar la furosemida como parte de la terapia fundamental.', correccion: 'Alivia la congestión, pero no reemplaza a ninguna de las cuatro familias [2].' },
    { error: 'Tratar la definición universal como si fuera una guía de tratamiento.', correccion: 'Sirve para nombrar y clasificar. Para decidir qué dar se usan las guías.' },
    { error: 'Dar por hecho que un medicamento ausente fue un olvido.', correccion: 'Primero se pregunta si hubo intolerancia o una contraindicación. Después se propone.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué hay que ser prudente con la cifra de prevalencia en Colombia?', respuesta: 'Porque se citan cálculos distintos, 2,3 % para el país y cerca de 1 % para la región, y ninguno contó a toda la población.' },
    { objetivo: 2, pregunta: '¿Cuáles son las cuatro familias en la FEVI reducida?', respuesta: 'Un freno del sistema renina angiotensina, un betabloqueador, un antagonista de la aldosterona y un inhibidor de SGLT2.' },
    { objetivo: 3, pregunta: '¿Qué hizo la guía europea de 2026 con la categoría intermedia de FEVI?', respuesta: 'La eliminó. Quedan la reducida, por debajo de 50 %, y la preservada, desde 50 %.' },
    { objetivo: 4, pregunta: '¿En qué modelo se vieron menos hospitalizaciones con la participación del farmacéutico?', respuesta: 'Cuando estaba integrado al equipo del hospital o de la clínica. Ese análisis no incluyó farmacias comunitarias.' },
    { objetivo: 5, pregunta: '¿En qué unidad buscarías qué hacer con un potasio alto?', respuesta: 'En la tercera, que trata titulación, diuréticos, potasio y función renal.' },
  ],
  resumen: [
    'En Colombia no hay un conteo exacto de personas con insuficiencia cardíaca; las cifras se citan con su fuente, su población y su año.',
    'Con FEVI reducida hay cuatro familias que cambian el pronóstico, y en los estudios colombianos pocas personas las recibían todas.',
    'La definición universal de 2026 nombra; la guía europea de 2026 recomienda y dejó dos grupos de FEVI.',
    'El trabajo del farmacéutico mejora la adherencia, y se asocia a menos hospitalizaciones cuando está integrado al equipo.',
    'Una revisión completa busca también lo que falta: la FEVI, la causa y las familias que no están.',
  ],
  referencias: [UDHF2, CRACIUN, RECOLFACA, HEATCO, CIAPPONI, RIVERA, CALI, SOLTANI, HARSKAMP, SCHUMACHER, VANDERLINDEN, CHAGAS_CO],
  keywords: ['insuficiencia cardíaca en Colombia', 'RECOLFACA', 'HEATCO', 'guía ESC 2026', 'definición universal de insuficiencia cardíaca', 'terapia médica fundamental', 'químico farmacéutico', 'enfermedad de Chagas'],
};
