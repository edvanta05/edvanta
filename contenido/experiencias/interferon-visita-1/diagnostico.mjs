/**
 * Unidad 1, clase 2. Diagnóstico: clínica, citología y tomografía de
 * coherencia óptica.
 *
 * Leídos en PMC: Höllhumer y otros, 2024, resumen, métodos y resultados con sus
 * tablas 1 a 3; Başkan y Kılıcarslan, 2023, completo con sus figuras 1 y 2;
 * Marcos y otros, 2024, resumen, métodos y resultados; Alvarez y otros, 2021,
 * las partes de tomografía y de seguimiento; Yeoh y otros, 2022, hasta la
 * sección 5; Kozma y otros, 2022, los límites de la tomografía.
 *
 * De Höllhumer, los 13 carcinomas invasores y las 16 de 107 lesiones
 * preinvasoras salen de su tabla 1. La especificidad de 33,3 % con leucoplasia
 * tiene un intervalo de 4,3 a 77,7: la clase advierte que es poco firme.
 *
 * El ejemplo de los 100 pacientes es un cálculo de Edvanta con la
 * sensibilidad, la especificidad y la frecuencia de enfermedad (74 %) de
 * Höllhumer. Se redondea a personas enteras.
 *
 * Marcela y el corneólogo son ficticios.
 */
import { BASKAN, YEOH, HOLLHUMER, KOZMA, MARCOS, ALVAREZ } from './fuentes.mjs';

export default {
  titulo: 'Diagnóstico: clínica, citología y tomografía de coherencia óptica',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase del Curso de interferón alfa-2b en colirio para visitadores médicos. Ya sabes qué es la enfermedad. Hoy vas a ver cómo la confirma el oftalmólogo y cómo sabe si el tratamiento está funcionando. Vas a leer imágenes reales y a entender qué puede y qué no puede decir cada prueba.',
  },
  objetivo: 'Al terminar vas a poder describir cómo confirma el oftalmólogo el diagnóstico de la neoplasia escamosa y cómo sigue la respuesta al tratamiento.',
  gancho: {
    titulo: 'La imagen que lo cambió todo',
    texto: 'Marcela visita a un corneólogo en Medellín. En la pantalla hay dos fotos casi iguales: dos ojos con una carnosidad. El médico abre las tomografías. En una, el epitelio es una línea delgada. En la otra es una franja gruesa y brillante que empieza de golpe. Le pregunta a Marcela cuál de los dos necesita biopsia. Ella mira otra vez las fotos y no puede decidir.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/ossn-foto-tomografia-histologia.webp', ancho: 750, alto: 224,
      credito: { fuente: 'Başkan C, Kılıcarslan A. Cureus. 2023;15(3):e36320, figura 1', url: 'https://doi.org/10.7759/cureus.36320', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Tres paneles de un ojo con neoplasia escamosa. 1A: fotografía con la línea del corte. 1B: tomografía con el epitelio grueso y brillante en la flecha a, el paso brusco al epitelio normal en la flecha b y el plano de separación en la flecha c. 1C: corte teñido de rosa y morado con un epitelio grueso y muchas células de núcleo oscuro.',
      pie: 'El mismo ojo visto de tres maneras: foto, tomografía e histología. La flecha a señala el epitelio engrosado. La b, el cambio brusco entre lo anormal y lo normal. La c, el plano que separa la lesión del tejido [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/pterigion-foto-tomografia-histologia.webp', ancho: 750, alto: 223,
      credito: { fuente: 'Başkan C, Kılıcarslan A. Cureus. 2023;15(3):e36320, figura 2', url: 'https://doi.org/10.7759/cureus.36320', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Tres paneles de un ojo con pterigión. 2A: fotografía con la línea del corte. 2B: tomografía con un epitelio delgado en la flecha b y, debajo, un tejido grueso y brillante en la flecha a. 2C: corte teñido con un epitelio delgado sobre un tejido laxo.',
      pie: 'Un pterigión con las mismas tres pruebas. Aquí el epitelio de la flecha b es delgado. Lo grueso está debajo, en la flecha a. Compáralo con la imagen de apertura [1].',
    },
  ],
  activacion: [
    { pregunta: '¿Qué es más útil para descartar una enfermedad: una prueba que casi nunca la pasa por alto o una que casi nunca se equivoca al decir que sí?', respuesta: 'La que casi nunca la pasa por alto. A esa capacidad se le llama sensibilidad.' },
    { pregunta: 'Si una lesión ya no se ve a simple vista, ¿el tratamiento terminó?', respuesta: 'No siempre. Puede quedar enfermedad que solo se ve con una prueba de imagen.' },
  ],
  objetivos: [
    'Reconocer los signos clínicos que despiertan la sospecha y las lesiones con las que se confunde.',
    'Explicar qué ve la tomografía de coherencia óptica y sus tres signos clásicos.',
    'Comparar la tomografía, la citología de impresión y el azul de metileno con la histología.',
    'Describir cómo se sigue la respuesta al tratamiento.',
  ],
  conceptos: [
    { icono: 'Ruler', termino: 'Tomografía de coherencia óptica', definicion: 'Imagen de cortes muy finos del ojo hecha con luz, sin contacto. Se abrevia OCT.' },
    { icono: 'Droplets', termino: 'Citología de impresión', definicion: 'Un filtro de papel se apoya sobre la lesión y levanta las células superficiales para verlas al microscopio.' },
    { icono: 'Target', termino: 'Sensibilidad', definicion: 'De quienes tienen la enfermedad, el porcentaje en que la prueba sale positiva.' },
    { icono: 'ShieldCheck', termino: 'Especificidad', definicion: 'De quienes no tienen la enfermedad, el porcentaje en que la prueba sale negativa.' },
  ],
  mapa: {
    centro: 'Confirmar y seguir',
    ramas: [
      { titulo: 'Sospechar', icono: 'Activity', nodos: ['Lámpara de hendidura', 'Vasos nutricios', 'Placa o gelatina'] },
      { titulo: 'Mirar sin cortar', icono: 'Ruler', nodos: ['Tomografía', 'Citología de impresión', 'Azul de metileno'] },
      { titulo: 'Confirmar', icono: 'ClipboardCheck', nodos: ['Biopsia', 'Histología', 'Membrana basal'] },
      { titulo: 'Seguir', icono: 'Clock', nodos: ['Fotos en serie', 'Tomografía en controles', 'Vigilar recurrencia'] },
    ],
  },
  secciones: [
    {
      titulo: 'La sospecha empieza en la lámpara',
      parrafos: [
        'El oftalmólogo examina la lesión con la lámpara de hendidura, un microscopio con luz para el ojo. Busca una lesión elevada, gelatinosa, papiliforme o blanquecina, con vasos que la alimentan [1]. También mide cuánto limbo ocupa y toma una foto para comparar en los controles.',
        'Esa medida se da en horas de reloj. El limbo se imagina como la esfera de un reloj, y una lesión que va de las tres a las cinco ocupa dos horas. El dato vuelve en la próxima clase, porque ayuda a elegir el tratamiento.',
        'El examen clínico no basta. La lista de lesiones parecidas incluye el pterigión, el papiloma, la disqueratosis, las cicatrices, el pannus y el melanoma sin pigmento [1]. Algunas son benignas. Otras son más graves que la neoplasia escamosa.',
        'Por eso existe un estándar de referencia: la histología [2]. Se toma una muestra o se retira la lesión completa, y el patólogo la estudia. Solo así se ve si las células cruzaron la membrana basal.',
        'La biopsia puede ser de dos tipos. La incisional toma un fragmento, y se usa cuando la lesión es grande. La escisional retira toda la lesión y sirve a la vez de diagnóstico y de tratamiento. En el estudio que verás más adelante, las lesiones de hasta cuatro horas de reloj se retiraron completas. De las mayores se tomó un fragmento, y luego recibieron gotas [3].',
      ],
    },
    {
      titulo: 'La tomografía: un corte sin bisturí',
      parrafos: [
        'La tomografía de coherencia óptica usa luz para dibujar un corte del ojo. No toca la superficie y no duele. Por eso se la describe como una biopsia óptica [3].',
        'En la neoplasia escamosa se buscan tres signos. El primero es un epitelio grueso y muy brillante. El segundo es un paso brusco entre el epitelio normal y el anormal. El tercero es un plano que separa el epitelio del tejido que lo sostiene [3]. Ubícalos en la imagen de apertura.',
        'El grosor ayuda mucho. En un estudio con 40 pacientes, el epitelio midió en promedio 295 micras en la neoplasia y 81 en el pterigión [1]. Con un corte de 97 micras, los autores separaron los dos grupos casi sin errores [1].',
        'Ese resultado viene de un estudio pequeño, retrospectivo y con solo dos diagnósticos posibles. En la consulta real hay más. Por eso conviene mirar también un estudio con pacientes menos seleccionados.',
        'Hay otro detalle que un buen lector nota. El punto de corte cambió entre estudios: 97 micras en uno y 140 en el otro [1,3]. Depende del equipo, de la población y de con qué se compara. Un número de micras no se traslada de un consultorio a otro como si fuera una ley.',
      ],
    },
    {
      titulo: 'Tres pruebas frente a la biopsia',
      parrafos: [
        'Un hospital de Johannesburgo comparó tres pruebas en 182 masas de la conjuntiva. Todas tuvieron biopsia. En 135 se confirmó la neoplasia y 47 fueron benignas [3].',
        'La tomografía, con un corte de 140 micras, tuvo una sensibilidad del 87,2 % y una especificidad del 75,6 % [3]. La citología de impresión quedó por debajo, con 72,4 % y 74,3 % [3]. Además, el 27 % de sus muestras no tenía células suficientes para analizarse [3].',
        'El azul de metileno es un colorante que tiñe las células tumorales. Su sensibilidad fue la más alta, 91,9 %. Su especificidad fue la más baja, 55,3 % [3]. Sirve para tamizar, no para confirmar: muchas lesiones benignas también se tiñen.',
        'Ninguna prueba reemplazó a la biopsia. La tomografía tuvo sombras en casi la mitad de los casos, por la placa blanca o por el grosor de la masa [3]. Con sombra no se ve la profundidad. Y aunque se vea, la tomografía no puede asegurar que no haya invasión [4].',
        'La etapa de la enfermedad también cambia el resultado. La tomografía detectó los 13 carcinomas invasores del estudio, pero dejó pasar 16 de 107 lesiones preinvasoras [3]. Es decir, falla más donde el daño es más sutil. Un resultado normal no debe frenar el estudio de una lesión que preocupa.',
        'Si te preguntan cuál es la mejor prueba, la respuesta es otra pregunta. ¿Mejor para qué? Para tamizar, la que pasa menos casos por alto. Para confirmar, la histología.',
      ],
    },
    {
      titulo: 'Cuándo ayuda la citología',
      parrafos: [
        'La citología de impresión es sencilla. Se pone anestesia en gotas, se apoya un filtro sobre la lesión unos segundos y se retira con las células pegadas [5]. Se puede repetir sin dejar cicatriz. La lectura necesita un citólogo con experiencia en el ojo.',
        'Es valiosa cuando hay que vigilar durante años. Un estudio de Brasil la usó en personas con xeroderma pigmentoso, una enfermedad hereditaria con riesgo muy alto de tumores en la piel y los ojos [5]. Un resultado negativo acertó en el 93 % de los casos. Uno positivo, en el 67 % [5].',
        'Fíjate en la referencia de ese estudio. No compararon con la biopsia, sino con el diagnóstico clínico [5]. Sus cifras no se pueden poner en la misma tabla que las de Johannesburgo.',
        'La citología tiene otro límite. Solo muestra las capas superficiales [1]. No puede decir si hay invasión. Un resultado negativo con una lesión sospechosa no cierra el caso.',
        'La placa blanca le pone otra dificultad, porque la queratina cubre las células que interesan. En las lesiones con leucoplasia la especificidad cayó al 33,3 %. Sin leucoplasia fue del 82,8 % [3]. El primer dato viene de muy pocas lesiones benignas, así que tómalo como una señal y no como una cifra firme.',
      ],
    },
    {
      titulo: 'Seguir la respuesta',
      parrafos: [
        'Cuando el tratamiento son gotas, no hay una pieza quirúrgica que estudiar. La pregunta en cada control es si queda enfermedad. Las fotos en serie ayudan, pero no alcanzan.',
        'Un trabajo citado por el grupo de Miami encontró enfermedad en la tomografía en el 17 % de los casos que parecían resueltos a simple vista [6]. Por eso ese grupo considera la imagen muy útil para seguir el tratamiento con gotas [6]. La prueba se puede repetir en cada control, sin contacto y sin molestias.',
        'La consecuencia es práctica. Suspender cuando la lesión deja de verse puede ser demasiado pronto. El especialista combina el examen, las fotos y la tomografía antes de decidir [6]. Después sigue vigilando, porque la lesión puede volver.',
        'La citología también puede confundir en el seguimiento. En el estudio de Brasil, una paciente tratada con gotas de interferón ya no tenía lesión visible. La citología aún mostraba células atípicas, y los autores la contaron como falso positivo [5].',
        'Para tu visita, esto tiene una traducción. Antes de hablar de porcentajes de respuesta, pregunta cómo se midió la respuesta. Un estudio que usó tomografía y otro que usó solo el examen clínico no miden lo mismo.',
        'Tres preguntas te sirven en cualquier conversación. ¿Cómo se confirmó el diagnóstico? ¿Cómo se definió la resolución? ¿Cuánto tiempo se siguió a los pacientes? Las vas a usar en toda la unidad 3, cuando leamos los estudios del interferón.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Sensibilidad y especificidad frente a la biopsia',
      alt: 'Barras con la sensibilidad y la especificidad de tres pruebas. Azul de metileno: 91,9 % y 55,3 %. Tomografía: 87,2 % y 75,6 %. Citología de impresión: 72,4 % y 74,3 %.',
      eje: 'Porcentaje frente a la histología',
      barras: [
        { etiqueta: 'Azul de metileno, sensibilidad', valor: 91.9, rotulo: '91,9 %', tono: 'bien' },
        { etiqueta: 'Azul de metileno, especificidad', valor: 55.3, rotulo: '55,3 %', tono: 'alerta' },
        { etiqueta: 'Tomografía, sensibilidad', valor: 87.2, rotulo: '87,2 %', tono: 'bien' },
        { etiqueta: 'Tomografía, especificidad', valor: 75.6, rotulo: '75,6 %', tono: 'normal' },
        { etiqueta: 'Citología, sensibilidad', valor: 72.4, rotulo: '72,4 %', tono: 'normal' },
        { etiqueta: 'Citología, especificidad', valor: 74.3, rotulo: '74,3 %', tono: 'normal' },
      ],
      nota: 'La citología se calculó solo con las muestras que tenían células suficientes. El 27 % quedó por fuera.',
      fuente: 'Höllhumer y otros, 2024 [3].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Qué responde cada prueba',
      alt: 'Tabla con cuatro pruebas, lo que muestra cada una, su ventaja y su límite.',
      columnas: ['Prueba', 'Qué muestra', 'Ventaja', 'Límite'],
      filas: [
        ['Tomografía', 'Un corte del epitelio y del tejido profundo', 'Sin contacto y repetible', 'Sombras; no asegura ausencia de invasión'],
        ['Citología de impresión', 'Células de las capas superficiales', 'Repetible y poco invasiva', 'Muestras insuficientes; no ve la profundidad'],
        ['Azul de metileno', 'Zonas que captan el colorante', 'Pasa pocos casos por alto', 'También tiñe lesiones benignas'],
        ['Biopsia con histología', 'Todo el espesor del tejido', 'Es la referencia', 'Exige un procedimiento'],
      ],
      fuente: 'Höllhumer y otros [3], Kozma y otros [4], y Başkan y Kılıcarslan [1].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'dato',
      titulo: 'Lo que el ojo ya no ve',
      texto: 'En un estudio, la tomografía encontró enfermedad en el 17 % de los casos que parecían resueltos en el examen.',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'El recorrido del diagnóstico',
      alt: 'Flujo de tres preguntas: si la lesión es sospechosa, si la tomografía muestra los signos clásicos y si ya hay confirmación por histología.',
      preguntas: [
        {
          pregunta: '¿La lesión tiene signos de sospecha en la lámpara?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Se documenta con fotos y se estudia con las pruebas disponibles.', tono: 'alerta', sigue: true },
            { cuando: 'No, pero cambia o no mejora', hacer: 'También se estudia: puede imitar otras lesiones [1].', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿La tomografía muestra epitelio grueso, brillante y con cambio brusco?',
          respuestas: [
            { cuando: 'Sí', hacer: 'La sospecha aumenta. Se planea la confirmación.', tono: 'alerta', sigue: true },
            { cuando: 'No, o hay sombra', hacer: 'La duda sigue abierta. La prueba no reemplaza la histología [3].', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Hay confirmación por histología?',
          respuestas: [
            { cuando: 'Sí', hacer: 'El especialista define el tratamiento y el seguimiento.', tono: 'bien' },
            { cuando: 'No', hacer: 'El especialista decide si hace biopsia; es el estándar de referencia [2].', tono: 'normal' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Cuál de estos es un signo clásico de la neoplasia en la tomografía?',
      opciones: [
        { texto: 'Un epitelio delgado sobre un tejido grueso.', correcta: false, retro: 'Ese patrón es el del pterigión.' },
        { texto: 'Un paso brusco del epitelio normal al anormal.', correcta: true, retro: 'Correcto. Se acompaña de un epitelio grueso y brillante [3].' },
        { texto: 'Una córnea transparente sin ningún relieve.', correcta: false, retro: 'Eso corresponde a una córnea sin lesión.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'El azul de metileno tuvo 91,9 % de sensibilidad y 55,3 % de especificidad. ¿Para qué sirve?',
      opciones: [
        { texto: 'Para tamizar, porque pasa pocos casos por alto.', correcta: true, retro: 'Correcto. Un resultado positivo todavía necesita confirmarse [3].' },
        { texto: 'Para confirmar, porque casi nunca se equivoca.', correcta: false, retro: 'Su especificidad es baja: tiñe muchas lesiones benignas.' },
        { texto: 'Para medir qué tan profunda es la invasión.', correcta: false, retro: 'Es un colorante de superficie y no mide profundidad.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'La lesión ya no se ve en el examen. ¿Qué aporta la tomografía?',
      opciones: [
        { texto: 'Puede mostrar enfermedad que no se ve a simple vista.', correcta: true, retro: 'Correcto. Ocurrió en el 17 % de los casos de un estudio [6].' },
        { texto: 'Nada, porque el examen clínico es suficiente.', correcta: false, retro: 'El examen puede pasar por alto enfermedad residual.' },
        { texto: 'Confirma que la persona no volverá a enfermarse.', correcta: false, retro: 'Ninguna prueba garantiza que no habrá recurrencia.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Practica la lectura de pruebas', texto: 'Resuelve el examen de atención farmacéutica y fíjate en las preguntas que piden interpretar un dato antes de actuar.', boton: 'Ir al examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
    { titulo: 'Explica un corte', texto: 'Vuelve a las dos imágenes de esta clase. Tapa los pies de foto y explica en voz alta cuál es la neoplasia y cuál el pterigión. Después, mide tus bases con un examen.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'Cien pacientes con una masa sospechosa',
    enunciado: 'El corneólogo le propone a Marcela un ejercicio. De 100 masas como las de Johannesburgo, 74 serían neoplasia y 26 benignas. ¿Qué pasa si se usa solo la tomografía?',
    pasos: [
      { titulo: 'Contar los aciertos', accion: 'Aplica la sensibilidad de 87,2 % a las 74 con neoplasia: detecta unas 65.', porque: 'La sensibilidad se calcula solo entre quienes tienen la enfermedad [3].' },
      { titulo: 'Contar los que se escapan', accion: 'Resta 65 de 74: unas 9 pasarían por alto.', porque: 'Son los falsos negativos, los más preocupantes en un tumor.' },
      { titulo: 'Mirar las benignas', accion: 'Aplica la especificidad de 75,6 % a las 26 benignas: descarta bien unas 20.', porque: 'La especificidad se calcula entre quienes no tienen la enfermedad [3].' },
      { titulo: 'Contar las falsas alarmas', accion: 'Resta 20 de 26: unas 6 parecerían neoplasia sin serlo.', porque: 'Son los falsos positivos, que llevarían a tratar de más.' },
      { titulo: 'Sacar la conclusión', accion: 'Explica que la tomografía orienta bien, pero no cierra el diagnóstico.', porque: 'Por eso la histología sigue siendo la referencia [2].' },
    ],
    conclusion: 'Marcela ya puede responder. El ojo con la franja gruesa y brillante es el más sospechoso, y la biopsia es la que confirma.',
  },
  practica: {
    titulo: 'El resumen del congreso',
    objetivo: [2, 3, 4],
    enunciado: 'Un colega resume un congreso así: «La tomografía ya reemplazó a la biopsia. Tiene 100 % de sensibilidad. Y cuando la lesión no se ve, se suspende el tratamiento».',
    preguntas: [
      '¿De dónde sale el 100 % y qué límite tiene?',
      '¿Es cierto que reemplazó a la biopsia?',
      '¿Qué le falta a la última frase?',
    ],
    pistas: [
      'Recuerda el estudio que comparó solo dos diagnósticos.',
      'Piensa en las sombras y en la invasión.',
      'Busca el dato del 17 %.',
    ],
    solucion: [
      'De un estudio con 40 pacientes que separó neoplasia de pterigión [1]. Con 182 masas variadas, la sensibilidad fue del 87,2 % [3].',
      'No. Hay sombras, y la tomografía no asegura que no haya invasión [3,4].',
      'Falta confirmar con imagen. En el 17 % de los casos que parecían resueltos quedaba enfermedad [6].',
    ],
  },
  caso: {
    titulo: 'La citología negativa',
    objetivo: [1, 3],
    contexto: 'Una oftalmóloga te cuenta que un paciente tiene una placa blanca con vasos gruesos en el limbo. La citología de impresión salió negativa. Se pregunta si puede tranquilizarlo.',
    pregunta: '¿Qué evidencia le resulta útil?',
    opciones: [
      { texto: 'Que un resultado negativo descarta la neoplasia por completo.', correcta: false, retro: 'La sensibilidad fue del 72,4 %, así que se escapan casos.' },
      { texto: 'Que la citología solo ve la superficie y pasa casos por alto.', correcta: true, retro: 'Correcto. Con una lesión sospechosa, la histología es la referencia [1,2].' },
      { texto: 'Que la placa blanca siempre corresponde a una lesión benigna.', correcta: false, retro: 'La leucoplasia es una de las formas de la neoplasia.' },
    ],
  },
  errores: [
    { error: 'Decir que la tomografía confirma el diagnóstico.', correccion: 'Orienta con buena precisión. La referencia es la histología [2].' },
    { error: 'Usar el 100 % de un estudio pequeño como cifra general.', correccion: 'En pacientes menos seleccionados la sensibilidad fue del 87,2 % [3].' },
    { error: 'Comparar cifras de estudios con referencias distintas.', correccion: 'Uno usó la biopsia [3] y otro el diagnóstico clínico [5].' },
    { error: 'Dar por terminado el tratamiento cuando la lesión no se ve.', correccion: 'La imagen puede mostrar enfermedad que el examen no detecta [6].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué lesión benigna muy conocida entra en el diagnóstico diferencial?', respuesta: 'El pterigión, conocido como carnosidad.' },
    { objetivo: 2, pregunta: '¿Cuáles son los tres signos clásicos en la tomografía?', respuesta: 'Epitelio grueso y brillante, paso brusco entre lo normal y lo anormal, y un plano de separación con el tejido profundo.' },
    { objetivo: 3, pregunta: '¿Cuál es el estándar de referencia?', respuesta: 'La biopsia con estudio histológico.' },
    { objetivo: 3, pregunta: '¿Por qué el azul de metileno no sirve para confirmar?', respuesta: 'Porque su especificidad fue del 55,3 %: también tiñe muchas lesiones benignas.' },
    { objetivo: 4, pregunta: '¿Por qué se usa la tomografía en el seguimiento?', respuesta: 'Porque puede mostrar enfermedad que ya no se ve en el examen.' },
  ],
  resumen: [
    'La sospecha nace en la lámpara de hendidura y la histología confirma [1,2].',
    'En la tomografía se buscan un epitelio grueso y brillante, un cambio brusco y un plano de separación [3].',
    'Ninguna prueba sin biopsia asegura que no haya invasión [4].',
    'En el seguimiento, la tomografía puede mostrar enfermedad que el examen ya no ve [6].',
  ],
  referencias: [BASKAN, YEOH, HOLLHUMER, KOZMA, MARCOS, ALVAREZ],
  keywords: ['neoplasia escamosa de la superficie ocular', 'tomografía de coherencia óptica', 'citología de impresión', 'azul de metileno', 'biopsia', 'pterigión'],
};
