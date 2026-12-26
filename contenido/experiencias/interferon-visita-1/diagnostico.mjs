/**
 * Unidad 1, clase 2. Diagnóstico: clínica, citología y tomografía de
 * coherencia óptica.
 *
 * Leídos en el texto completo de PMC: Venkateswaran y otros, 2021; Chong y
 * otros, 2024, con su figura 4; Başkan y Kılıcarslan, 2023, con sus figuras 1
 * y 2; Füst y otros, 2021; Yeoh y otros, 2022, con su figura 1; Höllhumer y
 * otros, 2023; Patel y otros, 2021. Leídos en el resumen de PubMed: Phiri y
 * otros, 2025; Greenfield y otros, 2025.
 *
 * La oftalmóloga y Andrés son ficticios; las imágenes de la pantalla son las
 * figuras publicadas.
 */
import { CHONG, BASKAN, HOLLHUMER_2023, PATEL, YEOH, PHIRI, VENKATESWARAN, FUST, GREENFIELD } from './fuentes.mjs';

export default {
  titulo: 'Diagnóstico: clínica, citología y tomografía de coherencia óptica',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase del Curso de interferón alfa-2b en colirio para visitadores médicos. Hoy vas a ver cómo confirma el oftalmólogo que una lesión de la superficie ocular es una neoplasia escamosa. Vas a conocer la biopsia, la citología, la microscopía confocal y la tomografía de coherencia óptica. También vas a ver cómo esa misma tomografía sirve para seguir la respuesta a las gotas. No vas a interpretar imágenes: vas a entender el lenguaje de quien las interpreta.',
  },
  objetivo: 'Al terminar vas a poder describir cómo confirma el oftalmólogo el diagnóstico y cómo sigue la respuesta al tratamiento.',
  gancho: {
    titulo: 'Dos imágenes en la pantalla',
    texto: 'La oftalmóloga que recibió a Andrés en la clase anterior le muestra dos cortes de tomografía en su pantalla, sin datos de los pacientes. «Una es un pterigión y la otra una neoplasia escamosa. ¿Cuál es cuál? Y otra pregunta: ¿por qué a veces trato sin biopsia?». Andrés ve dos manchas grises. Al terminar esta clase vas a saber qué buscar y por qué ella confía en esa imagen.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/neoplasia-intraepitelial-en-lampara-de-hendidura-y-tomografia.webp', ancho: 783, alto: 347,
      credito: { fuente: 'Chong YJ, Azzopardi M, Hussain G, et al. Diagnostics (Basel). 2024;14(2):122, figura 4', url: 'https://doi.org/10.3390/diagnostics14020122', licencia: 'CC BY 4.0' },
      alt: 'A la izquierda, foto de lámpara de hendidura de un ojo con una lesión blanca y gelatinosa en el borde de la córnea, señalada con una flecha roja. A la derecha, el corte de tomografía de la misma zona, con flechas amarillas sobre el epitelio engrosado.',
      pie: 'Una neoplasia intraepitelial vista de dos maneras. La lámpara muestra la lesión; la tomografía de segmento anterior muestra el epitelio engrosado en la conjuntiva, el limbo y la córnea [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/tres-signos-de-la-neoplasia-escamosa-en-la-tomografia.webp', ancho: 750, alto: 224,
      credito: { fuente: 'Başkan C, Kılıcarslan A. Cureus. 2023;15(3):e36320, figura 1', url: 'https://doi.org/10.7759/cureus.36320', licencia: 'CC BY 3.0' },
      alt: 'Tres paneles de una neoplasia escamosa. A la izquierda, la foto del ojo con la línea del corte. En el centro, el corte de tomografía con tres flechas. A la derecha, la histología con células displásicas.',
      pie: 'Los tres signos en la tomografía: epitelio grueso y brillante, flecha a; cambio brusco entre el epitelio normal y el anormal, flecha b; y un plano de separación con el tejido que la rodea, flecha c. La histología confirma la displasia [3].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/pterigion-en-la-tomografia-de-segmento-anterior.webp', ancho: 750, alto: 223,
      credito: { fuente: 'Başkan C, Kılıcarslan A. Cureus. 2023;15(3):e36320, figura 2', url: 'https://doi.org/10.7759/cureus.36320', licencia: 'CC BY 3.0' },
      alt: 'Tres paneles de un pterigión. A la izquierda, la foto del ojo. En el centro, el corte de tomografía con un epitelio delgado sobre un tejido brillante y grueso. A la derecha, la histología con epitelio delgado.',
      pie: 'En el pterigión, lo grueso y brillante está debajo del epitelio, flecha a, y el epitelio es delgado, flecha b. Es el patrón contrario al de la neoplasia [3].',
    },
  ],
  activacion: [
    { pregunta: '¿Qué crees que es más seguro para confirmar un tumor: una foto, una imagen o un pedazo de tejido?', respuesta: 'El tejido. La biopsia con estudio histológico es la prueba de referencia; los demás métodos ayudan a sospechar y a seguir la lesión [2].' },
    { pregunta: '¿Has oído hablar de una «biopsia óptica»?', respuesta: 'Así se le dice a la tomografía de coherencia óptica de alta resolución, porque sus imágenes se parecen a lo que muestra el microscopio [4].' },
  ],
  objetivos: [
    'Reconocer los signos clínicos que hacen sospechar la enfermedad y sus principales imitadores.',
    'Explicar por qué la biopsia con estudio histológico es la prueba de referencia.',
    'Comparar la citología de impresión, la microscopía confocal y la tomografía de coherencia óptica.',
    'Describir los tres signos de la enfermedad en la tomografía y sus límites.',
    'Explicar cómo se sigue la respuesta al tratamiento tópico.',
  ],
  conceptos: [
    { icono: 'Microscope', termino: 'Estudio histológico', definicion: 'Análisis al microscopio del tejido que se retira en una biopsia. Es la prueba de referencia para confirmar la enfermedad [2].' },
    { icono: 'StickyNote', termino: 'Citología de impresión', definicion: 'Prueba poco invasiva que recoge las células de la superficie de la lesión. Solo evalúa las capas más superficiales [2,3].' },
    { icono: 'ScanEye', termino: 'Tomografía de coherencia óptica', definicion: 'Imagen hecha con luz que muestra un corte transversal del ojo, sin tocarlo, con una resolución de pocas micras [4].' },
    { icono: 'Focus', termino: 'Microscopía confocal in vivo', definicion: 'Técnica que muestra las células del ojo vivo en un plano frontal, con mucho aumento y un campo de visión pequeño [4].' },
    { icono: 'EyeOff', termino: 'Enfermedad subclínica', definicion: 'Lesión que ya no se ve en el examen, pero que la tomografía todavía detecta [4].' },
  ],
  mapa: {
    centro: 'Cómo se confirma la neoplasia escamosa',
    ramas: [
      { titulo: 'Sospecha', icono: 'Search', nodos: ['Masa que crece', 'Vasos nutricios', 'Imita a un pterigión'] },
      { titulo: 'Tejido', icono: 'Microscope', nodos: ['Biopsia', 'Prueba de referencia', 'Define el grado'] },
      { titulo: 'Células', icono: 'StickyNote', nodos: ['Citología de impresión', 'Solo la superficie', 'Útil con pocos recursos'] },
      { titulo: 'Imagen', icono: 'ScanEye', nodos: ['Epitelio grueso', 'Epitelio brillante', 'Cambio brusco'] },
      { titulo: 'Seguimiento', icono: 'Repeat', nodos: ['Grosor que baja', 'Enfermedad que no se ve', 'Más semanas de gotas'] },
    ],
  },
  secciones: [
    {
      titulo: 'La sospecha empieza en la lámpara de hendidura',
      parrafos: [
        'Todo empieza con lo que el oftalmólogo ve. En la clase anterior viste las señales: una masa elevada, que crece y tiene vasos nutricios. Su aspecto puede ser gelatinoso, blanco como una placa o con papilas [5]. Algunas tinciones ayudan. La lesión suele teñirse con rosa de bengala, un colorante que se aplica sobre la superficie del ojo [3]. Y el azul de metileno sirve para ver mejor los bordes [5].',
        'En los pacientes con VIH, las lesiones suelen ser más grandes. Llegan con más frecuencia al fondo del saco conjuntival, tienen más placa blanca y vasos nutricios más marcados [6].',
        '¿Por qué no basta con mirar? Porque muchas lesiones se parecen. La lista de imitadores incluye el pterigión, la disqueratosis, el melanoma sin pigmento, el papiloma, las cicatrices y el pannus, que es una invasión de vasos sobre la córnea [3]. Varias son benignas. Otras pueden ser graves. Y el pterigión y la pinguécula comparten con la neoplasia un mismo factor de riesgo, el sol [2].',
        'Aquí está la primera lección para tu visita. Una sospecha clínica no es un diagnóstico. Por eso el oftalmólogo necesita pruebas que confirmen lo que ve. Vamos con ellas, de la más invasiva a la menos invasiva.',
      ],
    },
    {
      titulo: 'La biopsia: la prueba de referencia',
      parrafos: [
        'La primera es la biopsia. Se retira una parte de la lesión, que se llama biopsia incisional, o la lesión completa, que se llama excisional. Luego el patólogo la estudia al microscopio. Ese estudio histológico es la prueba de referencia para confirmar la enfermedad [2]. Además, define el grado: si es una neoplasia intraepitelial, un carcinoma in situ o un carcinoma invasor [5].',
        'Cuando se sospecha un cáncer, lo recomendable es retirar la lesión completa [3]. Pero la biopsia tiene límites. Es un procedimiento invasivo. Y puede no detectar toda la enfermedad, porque solo estudia la pieza que se retiró [3].',
        'Aquí aparece la segunda pregunta de la oftalmóloga. Si el plan es tratar con gotas, retirar la lesión completa cambia el plan. Por eso, en el manejo médico, el diagnóstico a menudo se apoya en la clínica y en la imagen, sin biopsia [7]. Esa decisión es del especialista. Tu tarea es entender por qué la toma, no opinar sobre ella.',
      ],
    },
    {
      titulo: 'Citología y microscopía confocal',
      parrafos: [
        'Vamos con dos métodos menos invasivos. El primero es la citología de impresión. Recoge células de la superficie de la lesión sin cortar tejido. Su límite es claro: solo evalúa las capas más superficiales del epitelio [2,3].',
        '¿Qué tan bien funciona? Un estudio en dos hospitales de Kenia la comparó con la histología en 40 pacientes. Detectó a todos los que tenían la enfermedad. Pero de cada 100 resultados positivos, unos 71 fueron verdaderos y el resto falsas alarmas [8]. Los autores advierten que muchos pacientes llegaron con lesiones avanzadas, más fáciles de detectar. Concluyen que es útil donde no hay acceso fácil a la histología [8].',
        'El segundo es la microscopía confocal in vivo. Muestra las células del ojo vivo con mucho aumento. En la enfermedad se ven células con el citoplasma brillante y un núcleo grande para su tamaño. También un borde claro entre el epitelio normal y el anormal, y la pérdida de los nervios bajo el epitelio [4].',
        'Pero tiene límites prácticos. Exige un operador con mucha experiencia y un paciente que colabore, porque el equipo se acerca mucho al ojo. Solo muestra un plano frontal y un campo pequeño. Y en un estudio con población afroamericana no logró separar bien la enfermedad de las lesiones benignas [4].',
      ],
    },
    {
      titulo: 'La tomografía de coherencia óptica',
      parrafos: [
        'Llegamos a la prueba que más ha cambiado la práctica. La tomografía de coherencia óptica de alta resolución usa luz para hacer un corte transversal del ojo. Es rápida, no toca el ojo y permite varios cortes de la lesión. Además, sus imágenes son fáciles de leer incluso para clínicos con poca experiencia [4].',
        'En la neoplasia escamosa muestra tres signos. Primero, un epitelio engrosado. Segundo, un epitelio hiperreflectivo, es decir, que se ve más brillante. Tercero, un cambio brusco entre el epitelio normal y el anormal [4]. Esos signos se parecen a lo que muestra el microscopio. Por eso se habla de una «biopsia óptica» [4].',
        'Ahora resolvamos la pantalla de la oftalmóloga. En el pterigión, el epitelio es delgado y lo grueso y brillante está debajo de él [3]. En la neoplasia pasa lo contrario: el engrosado es el propio epitelio. En un estudio con 21 neoplasias y 19 pterigiones, el epitelio midió en promedio unas 295 micras en la neoplasia, frente a unas 81 en el pterigión. Un límite de 97 micras detectó todas las neoplasias y solo confundió cerca de 1 de cada 20 pterigiones [3]. Otro estudio, con un equipo comercial, encontró que un límite de 120 micras separaba ambos sin errores [4].',
        'La tomografía también tiene límites. En lesiones muy gruesas, la luz no llega al fondo y se pierde el borde inferior [4]. Para esos casos, la ecografía de alta frecuencia mide mejor el grosor y ayuda a buscar invasión dentro del ojo [4]. Y hay lesiones benignas que la imitan. En una serie de 13 pacientes con una tomografía típica de la enfermedad, 6 tenían otra cosa, como un papiloma [7]. Por eso sus autores se preguntan si se puede omitir la histología antes de tratar con gotas [7].',
        'La investigación sigue. Un modelo de inteligencia artificial analizó cortes de tomografía para separar la neoplasia del pterigión y la pinguécula. Acertó en unos 90 de cada 100 cortes, y detectó más neoplasias que los expertos [9]. Todavía es un estudio de un solo centro, no una herramienta de uso diario.',
      ],
    },
    {
      titulo: 'Seguir la respuesta a las gotas',
      parrafos: [
        'La tomografía no solo diagnostica. También sigue el tratamiento. Con las gotas, el epitelio se vuelve más delgado y menos brillante, hasta recuperar su forma normal [4]. La microscopía confocal también muestra cambios. Tras dos meses de interferón alfa-2b tópico, las células se vieron menos brillantes y el borde entre lo normal y lo anormal se desdibujó. Más adelante reaparecieron los nervios [4].',
        'Aquí está un dato que te conviene recordar. En un estudio, 17 de cada 100 pacientes que parecían curados en el examen todavía tenían enfermedad en la tomografía. Necesitaron uno o dos meses más de gotas. Y a los dos años no hubo recurrencias [4]. Esa es la enfermedad subclínica: la que ya no se ve, pero sigue ahí.',
        '¿Qué significa para ti? Que la duración del tratamiento la decide el oftalmólogo con lo que ve en la tomografía, no con el calendario. Si un médico te dice que siguió las gotas después de que la lesión desapareció, tiene una razón. Y si el diagnóstico es incierto, una propuesta publicada sugiere hacer tomografía y citología de impresión antes de operar [2].',
        'Vuelve a Andrés. Ya sabe cuál imagen es cuál: el epitelio grueso y brillante, con cambio brusco, es la neoplasia. Y ya sabe por qué la oftalmóloga a veces trata sin biopsia: porque la tomografía se parece al microscopio, aunque no lo reemplaza del todo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Cuatro formas de confirmar o seguir la lesión',
      alt: 'Tabla que compara la histología, la citología de impresión, la microscopía confocal y la tomografía de coherencia óptica según qué muestran, su ventaja y su límite.',
      columnas: ['Método', 'Qué muestra', 'Ventaja', 'Límite'],
      filas: [
        ['Biopsia con histología', 'El tejido al microscopio [2]', 'Prueba de referencia y define el grado [2,5]', 'Invasiva; solo informa sobre lo que se retiró [3]'],
        ['Citología de impresión', 'Las células de la superficie [2]', 'Poco invasiva [8]', 'Solo las capas superficiales [3]'],
        ['Microscopía confocal', 'Las células en un plano frontal [4]', 'Mucho aumento [4]', 'Campo pequeño y operador experto [4]'],
        ['Tomografía de coherencia óptica', 'Un corte transversal del epitelio [4]', 'Rápida, sin contacto y repetible [4]', 'No ve el fondo de lesiones muy gruesas [4]'],
      ],
      fuente: 'Yeoh y otros, 2022; Başkan y Kılıcarslan, 2023; Phiri y otros, 2025; Venkateswaran y otros, 2021.',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Neoplasia o pterigión en la tomografía',
      alt: 'Tabla que compara la neoplasia escamosa y el pterigión en la tomografía: grosor del epitelio, brillo y dónde está lo grueso.',
      columnas: ['Rasgo', 'Neoplasia escamosa', 'Pterigión'],
      filas: [
        ['Epitelio', 'Grueso: unas 295 micras en promedio [3]', 'Delgado: unas 81 micras en promedio [3]'],
        ['Brillo del epitelio', 'Alto [4]', 'Moderado [3]'],
        ['Transición', 'Brusca entre lo normal y lo anormal [4]', 'Sin cambio brusco del epitelio [3]'],
        ['Dónde está lo grueso', 'En el propio epitelio [3]', 'Debajo del epitelio [3]'],
      ],
      fuente: 'Başkan y Kılıcarslan, 2023; Venkateswaran y otros, 2021.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea', titulo: 'Los tres signos',
      texto: 'Epitelio grueso, epitelio brillante y cambio brusco entre lo normal y lo anormal. Con esas tres palabras vas a entender cualquier conversación sobre la tomografía [4].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Del hallazgo al plan, según una propuesta publicada',
      alt: 'Flujo de dos preguntas tomado de una propuesta de manejo: si el diagnóstico es seguro y si la lesión es grande o múltiple, con sus caminos hacia la cirugía o el manejo médico.',
      preguntas: [
        {
          pregunta: '¿El diagnóstico es seguro?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Se valora el tamaño y el número de lesiones.', tono: 'normal' },
            { cuando: 'No', hacer: 'Se sugiere tomografía y citología de impresión antes de la cirugía [2].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿La lesión es grande o hay varias?',
          respuestas: [
            { cuando: 'Sí', hacer: 'El manejo médico con gotas es una opción, según el paciente [2].', tono: 'normal' },
            { cuando: 'No', hacer: 'La cirugía suele preferirse en lesiones pequeñas y únicas [2].', tono: 'normal' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Cuál es la prueba de referencia para confirmar la enfermedad?',
      opciones: [
        { texto: 'La biopsia con estudio histológico.', correcta: true, retro: 'Correcto. Además define el grado de la lesión [2,5].' },
        { texto: 'La foto tomada con la lámpara de hendidura.', correcta: false, retro: 'La lámpara da la sospecha, no la confirmación [2].' },
        { texto: 'La tinción de la superficie con azul de metileno.', correcta: false, retro: 'Ayuda a ver los bordes, pero no confirma el diagnóstico [5].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿Qué signos de la tomografía sugieren una neoplasia escamosa?',
      opciones: [
        { texto: 'Epitelio grueso, brillante y con cambio brusco.', correcta: true, retro: 'Exacto. Son los tres signos clásicos [4].' },
        { texto: 'Un epitelio delgado sobre un tejido muy brillante.', correcta: false, retro: 'Ese es el patrón del pterigión [3].' },
        { texto: 'Un epitelio normal con una sombra oscura debajo.', correcta: false, retro: 'No corresponde a los signos descritos de la neoplasia [4].' },
      ],
    },
    {
      despuesDe: 5, objetivo: 5,
      pregunta: '¿Qué es la enfermedad subclínica?',
      opciones: [
        { texto: 'La que ya no se ve, pero la tomografía detecta.', correcta: true, retro: 'Correcto. En un estudio la tenían 17 de cada 100 pacientes aparentemente curados [4].' },
        { texto: 'Una lesión benigna que imita a la neoplasia escamosa.', correcta: false, retro: 'Eso es un imitador, como el papiloma [7].' },
        { texto: 'La que solo aparece en pacientes que tienen VIH.', correcta: false, retro: 'La enfermedad subclínica puede quedar en cualquier paciente tratado [4].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Conoce uno de los colirios', texto: 'La tomografía sigue la respuesta a las gotas. Revisa la monografía del fluorouracilo, uno de los tres medicamentos tópicos.', boton: 'Ver fluorouracilo', ruta: '/vademecum/fluorouracilo' },
    { titulo: 'Prepárate para la clase 3', texto: 'La próxima clase compara la cirugía con los medicamentos tópicos. Pon a prueba lo que sabes de farmacología oncológica.', boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-farmacologia-oncologica' },
  ],
  ejemploResuelto: {
    titulo: 'Andrés explica la tomografía a un colega',
    enunciado: 'Un visitador nuevo le pregunta a Andrés por qué los oftalmólogos hablan tanto de la tomografía. Andrés le responde en cuatro pasos.',
    pasos: [
      { titulo: 'Qué es', accion: 'Explica que es una imagen con luz que corta el ojo sin tocarlo.', porque: 'Es rápida, sin contacto y permite varios cortes [4].' },
      { titulo: 'Qué busca', accion: 'Nombra los tres signos: epitelio grueso, brillante y con cambio brusco.', porque: 'Son los signos clásicos de la enfermedad [4].' },
      { titulo: 'Para qué sirve después', accion: 'Cuenta que también sigue la respuesta a las gotas y detecta la enfermedad que ya no se ve.', porque: 'En un estudio, 17 de cada 100 pacientes aparentemente curados la tenían [4].' },
      { titulo: 'Qué no hace', accion: 'Aclara que no reemplaza del todo a la histología.', porque: 'Algunas lesiones benignas la imitan [7].' },
    ],
    conclusion: 'El colega entiende que la tomografía es la herramienta que une el diagnóstico con el seguimiento. Y entiende que hablar de ella con precisión es parte de una visita seria.',
  },
  practica: {
    titulo: 'La pregunta sobre la citología',
    objetivo: [3],
    enunciado: 'Un oftalmólogo de una ciudad pequeña le cuenta a Andrés que no tiene tomografía y que el patólogo más cercano está lejos. Le pregunta qué dice la literatura sobre la citología de impresión.',
    preguntas: [
      '¿Qué evalúa la citología de impresión?',
      '¿Qué encontró el estudio de Kenia?',
      '¿Qué advertencia debe hacer Andrés?',
    ],
    pistas: [
      'Piensa en qué capas del epitelio alcanza.',
      'Recuerda cuántos enfermos detectó y cuántas falsas alarmas dio.',
      'Piensa en el tipo de pacientes del estudio y en quién decide.',
    ],
    solucion: [
      'Las células de las capas más superficiales del epitelio [2,3].',
      'Detectó a todos los enfermos, pero cerca de 29 de cada 100 positivos fueron falsas alarmas [8].',
      'Que muchos pacientes tenían lesiones avanzadas y que la decisión diagnóstica es del oftalmólogo [8].',
    ],
  },
  caso: {
    titulo: 'La lesión que desapareció',
    objetivo: [5],
    contexto: 'Un oftalmólogo le cuenta a Andrés que la lesión de un paciente ya no se ve en el examen, pero que la tomografía todavía muestra un epitelio engrosado. Le pregunta qué dice la literatura.',
    pregunta: '¿Qué puede responder Andrés con base en la evidencia?',
    opciones: [
      { texto: 'Que eso se describe como enfermedad subclínica.', correcta: true, retro: 'Correcto. En un estudio, esos pacientes necesitaron uno o dos meses más de gotas y no recurrieron a los dos años [4].' },
      { texto: 'Que si ya no se ve en el examen, la tomografía se equivoca.', correcta: false, retro: 'Al contrario: la tomografía detecta enfermedad que el examen no ve [4].' },
      { texto: 'Que debe suspender las gotas cuanto antes para evitar efectos adversos.', correcta: false, retro: 'Andrés no decide el tratamiento. Y la evidencia describe seguir las gotas en la enfermedad subclínica [4].' },
    ],
  },
  errores: [
    { error: 'Pensar que la lámpara de hendidura basta para el diagnóstico.', correccion: 'Da la sospecha. La confirmación es histológica o se apoya en pruebas como la tomografía [2].' },
    { error: 'Decir que la tomografía reemplaza por completo a la biopsia.', correccion: 'Se parece mucho a la histología, pero algunas lesiones benignas la imitan [4,7].' },
    { error: 'Creer que la citología de impresión ve toda la lesión.', correccion: 'Solo evalúa las capas más superficiales del epitelio [2,3].' },
    { error: 'Asumir que si la lesión ya no se ve, el tratamiento terminó.', correccion: 'Puede quedar enfermedad subclínica que solo detecta la tomografía [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué lesiones pueden imitar a la neoplasia escamosa?', respuesta: 'El pterigión, la pinguécula, la disqueratosis, el melanoma sin pigmento, el papiloma, las cicatrices y el pannus.' },
    { objetivo: 2, pregunta: '¿Qué dos límites tiene la biopsia?', respuesta: 'Es invasiva y solo informa sobre el tejido que se retiró.' },
    { objetivo: 3, pregunta: '¿Por qué la microscopía confocal es difícil de usar?', respuesta: 'Exige un operador experto y un paciente que colabore, y muestra un campo pequeño.' },
    { objetivo: 4, pregunta: '¿Cuáles son los tres signos de la enfermedad en la tomografía?', respuesta: 'Epitelio engrosado, epitelio brillante y cambio brusco entre lo normal y lo anormal.' },
    { objetivo: 4, pregunta: '¿Dónde está lo grueso en el pterigión?', respuesta: 'Debajo del epitelio, que es delgado.' },
    { objetivo: 5, pregunta: '¿Cuántos pacientes aparentemente curados tenían enfermedad subclínica en el estudio citado?', respuesta: '17 de cada 100.' },
  ],
  resumen: [
    'La sospecha nace en la lámpara de hendidura, pero muchas lesiones imitan a la neoplasia escamosa [3].',
    'La biopsia con estudio histológico es la prueba de referencia y define el grado [2,5].',
    'La tomografía muestra un epitelio grueso, brillante y con cambio brusco, y por eso se habla de una biopsia óptica [4].',
    'La tomografía también sigue la respuesta a las gotas y detecta la enfermedad que ya no se ve [4].',
  ],
  referencias: [CHONG, YEOH, BASKAN, VENKATESWARAN, HOLLHUMER_2023, PATEL, FUST, PHIRI, GREENFIELD],
  keywords: ['diagnóstico de la neoplasia escamosa de la superficie ocular', 'tomografía de coherencia óptica de segmento anterior', 'biopsia óptica', 'citología de impresión', 'microscopía confocal in vivo', 'pterigión', 'enfermedad subclínica', 'visitador médico', 'interferón alfa-2b en colirio'],
};
