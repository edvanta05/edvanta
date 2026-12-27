/**
 * Unidad 1, clase 1. Introducción al curso: por qué la liraglutida exige un
 * visitador bien formado.
 *
 * Leídos en el texto completo de PMC: Nauck y otros, 2021; Zheng y otros,
 * 2024, con su figura 1; Tilinca y otros, 2021, con su figura 1 y sus tablas;
 * Popoviciu y otros, 2023. Leídos en el resumen de PubMed: Celletti y otros,
 * 2026; Mintzes y otros, 2026. Leídos completos en who.int: el comunicado de
 * la guía de GLP-1 (1-dic-2025) y la alerta de productos falsificados
 * (20-jun-2024). Leídos en la compilación jurídica del INVIMA: Decreto 334
 * de 2022 (artículos 11 y 16) y Resolución 1896 de 2023 (artículos 3, 7, 10
 * y 21).
 *
 * Daniela y la endocrinóloga son ficticias.
 */
import { ZHENG, NAUCK, OMS_FALSIFICADOS, DEC334, RES1896, TILINCA, OMS_GLP1, POPOVICIU, CELLETTI, MINTZES } from './fuentes.mjs';
import { INTRODUCCION } from './presentaciones.mjs';

export default {
  titulo: 'Introducción al curso: por qué la liraglutida exige un visitador bien formado',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la primera clase del Curso de liraglutida para visitadores médicos. Hoy vas a conocer la molécula que vas a presentar: qué es, de dónde viene y por qué tiene dos usos con dos esquemas de dosis. También vas a ver por qué su demanda crece en el mundo y qué te exige la norma colombiana cuando hablas de ella con un profesional de la salud. Solo necesitas atención y ganas de hacer bien tu trabajo.',
  },
  objetivo: 'Al terminar vas a poder explicar qué es la liraglutida, para qué se usa y qué responsabilidad tienes cuando la presentas a un profesional.',
  gancho: {
    titulo: 'Tres preguntas en cinco minutos',
    texto: 'Daniela lleva dos semanas como visitadora en Bogotá. Llega al consultorio de una endocrinóloga con un folleto de liraglutida. La médica la escucha un minuto y la interrumpe: «¿Es la de diabetes o la de bajar de peso? ¿Una paciente me dijo que la consigue más barata por internet, eso es seguro? Y si me va a hablar de eficacia, ¿me trae el estudio completo?». Daniela no tiene ninguna respuesta. Esta clase es para que a ti no te pase.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/publicaciones-e-hitos-de-los-agonistas-del-receptor-de-glp-1.webp', ancho: 790, alto: 401,
      credito: { fuente: 'Zheng Z, Zong Y, Ma Y, et al. Signal Transduct Target Ther. 2024;9:234, figura 1', url: 'https://doi.org/10.1038/s41392-024-01931-z', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de áreas apiladas con el número de artículos publicados por año entre 1978 y 2022 sobre GLP-1, sus agonistas y ensayos clínicos, con hitos señalados desde 1982 hasta 2022. Un recuadro compara la vida media de seis agonistas, de 2,4 horas en la exenatida a 144-168 horas en la semaglutida.',
      pie: 'Cuatro décadas de investigación sobre el GLP-1 y sus agonistas. En el recuadro, la vida media de la liraglutida aparece entre 11 y 13 horas [1].',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/efectos-biologicos-del-glp-1-por-organo.webp', ancho: 766, alto: 442,
      credito: { fuente: 'Tilinca MC, Tiuca RA, Burlacu A, et al. Medicina (Kaunas). 2021;57(7):669, figura 1', url: 'https://doi.org/10.3390/medicina57070669', licencia: 'CC BY 4.0' },
      alt: 'Diagrama de árbol. Del GLP-1 salen seis ramas: páncreas, hígado, sistema nervioso central, intestino, sistema cardiovascular y riñón, cada una con sus efectos, como más insulina, menos glucagón, menos apetito y vaciamiento gástrico más lento.',
      pie: 'El GLP-1 actúa en seis sistemas. Por eso una conversación sobre liraglutida no se queda en la glucosa [6].',
    },
  ],
  activacion: [
    { pregunta: 'Si un médico te pregunta si la liraglutida es «la de diabetes» o «la de bajar de peso», ¿qué le responderías?', respuesta: 'Que son dos usos con dos esquemas de dosis: hasta 1,8 mg al día en diabetes tipo 2 y 3,0 mg al día en manejo del peso [2].' },
    { pregunta: '¿Puede un visitador enviar por WhatsApp a sus médicos la publicidad de un medicamento de venta con fórmula?', respuesta: 'No. El Decreto 334 de 2022 lo prohíbe en aplicaciones de mensajería instantánea y redes sociales [4].' },
  ],
  objetivos: [
    'Describir qué es la liraglutida y en qué se diferencia del GLP-1 natural.',
    'Diferenciar sus dos usos y sus dos esquemas de dosis.',
    'Explicar por qué la demanda de los agonistas de GLP-1 trae riesgos como los productos falsificados.',
    'Aplicar las reglas colombianas para la información y la publicidad de un medicamento de venta con fórmula.',
  ],
  conceptos: [
    { icono: 'Atom', termino: 'Agonista del receptor de GLP-1', definicion: 'Medicamento que activa el mismo receptor que el GLP-1 natural y que resiste la degradación por la enzima DPP-4, por lo que actúa mucho más tiempo [1].' },
    { icono: 'Activity', termino: 'Incretina', definicion: 'Hormona del intestino que se libera al comer y que aumenta la secreción de insulina de forma dependiente de la glucosa, sobre todo cuando la glucosa está alta [2].' },
    { icono: 'Timer', termino: 'Vida media de eliminación', definicion: 'Tiempo que tarda en bajar a la mitad la concentración del medicamento en la sangre. En la liraglutida es de unas 13 horas, lo que permite una inyección al día [2].' },
    { icono: 'Gauge', termino: 'Titulación', definicion: 'Aumento gradual de la dosis para inducir tolerancia antes de llegar a la dosis de mantenimiento, sobre todo frente a las náuseas y el vómito [2].' },
    { icono: 'AlertTriangle', termino: 'Medicamento falsificado', definicion: 'Producto que imita a uno auténtico. Puede no tener el principio activo o contener otro no declarado, como insulina [3].' },
    { icono: 'Scale', termino: 'Publicidad de venta con fórmula', definicion: 'En Colombia solo puede dirigirse a profesionales facultados para prescribir y debe incluir indicaciones, contraindicaciones, efectos adversos y advertencias, con su bibliografía [4,5].' },
  ],
  mapa: {
    centro: 'Por qué formarse en liraglutida',
    ramas: [
      { titulo: 'La molécula', icono: 'Pill', nodos: ['Análoga del GLP-1', 'Unida a la albúmina', 'Una inyección al día'] },
      { titulo: 'Dos usos', icono: 'GitBranch', nodos: ['Diabetes tipo 2: hasta 1,8 mg', 'Manejo del peso: 3,0 mg', 'Titulación desde 0,6 mg'] },
      { titulo: 'El contexto', icono: 'Globe', nodos: ['Guía de la OMS de 2025', 'Acceso todavía limitado', 'Productos falsificados'] },
      { titulo: 'La norma', icono: 'Scale', nodos: ['Solo a quien prescribe', 'Información completa', 'Nada fuera del registro sanitario'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una molécula que imita a una hormona',
      parrafos: [
        'Para presentar la liraglutida hay que empezar por la hormona que imita. El GLP-1 es un péptido que se forma al cortar el proglucagón. Lo producen las células L del intestino, las células alfa del páncreas y algunas neuronas del tronco cerebral [1]. Su problema es que dura muy poco. En la circulación actúa apenas uno o dos minutos. Luego la enzima DPP-4 lo degrada y le quita su efecto [1].',
        'Los agonistas del receptor de GLP-1 nacieron para resolver ese problema. Son versiones modificadas del GLP-1 que conservan su acción y resisten a la DPP-4. Así duran mucho más [1]. La liraglutida se aprobó en 2009. Su secuencia de aminoácidos es casi igual a la del GLP-1 de los mamíferos. A esa secuencia se le unió una cadena de ácido graso. Esa cadena la hace unirse a la albúmina de la sangre y de los tejidos [2].',
        'Ese detalle químico explica casi todo su comportamiento. Solo entre el 1 y el 2 % de la liraglutida circula libre. Esa pequeña fracción es la que pasa a los tejidos y activa los receptores. El resto queda unido a la albúmina y funciona como un reservorio. Su vida media de eliminación es de unas 13 horas. Por eso basta una inyección al día [2]. Otra revisión la sitúa entre 12,6 y 14,3 horas [6].',
        '¿Qué hace en el cuerpo? Los ensayos con GLP-1 aclararon tres mecanismos que bajan la glucosa. Primero, estimula la insulina solo cuando la glucosa está alta. Segundo, frena el exceso de glucagón, salvo durante una hipoglucemia. Tercero, hace más lento el vaciamiento del estómago [2]. Además, su receptor no está solo en el páncreas. También aparece en el cerebro, el tubo digestivo, el corazón, los riñones, los vasos y los nervios periféricos [6]. Por eso un médico te puede preguntar por el apetito o el pulso, y no solo por la glucosa.',
      ],
    },
    {
      titulo: 'Dos usos, dos esquemas de dosis',
      parrafos: [
        'La primera pregunta de la endocrinóloga tiene una respuesta precisa. La liraglutida tiene dos usos y cada uno tiene su dosis. En diabetes tipo 2 se inyecta una vez al día. Se empieza con 0,6 mg. Después de una semana se sube a 1,2 mg. Si la glucosa no se controla, se puede llegar a 1,8 mg [6]. Esa es la dosis máxima en diabetes. En la glucosa, el efecto deja de crecer con dosis más bajas que en el peso. Por eso, para la obesidad se aprobaron dosis de hasta 3,0 mg al día [2].',
        'La dosis de 3,0 mg para el manejo del peso se aprobó en Estados Unidos en 2014 y en Europa en 2015 [6]. Su esquema también arranca en 0,6 mg al día. Luego sube 0,6 mg cada semana hasta llegar a 3 mg. Si la persona no tolera los 3 mg, se suspende el tratamiento [8].',
        '¿Por qué se sube poco a poco? Las náuseas y el vómito son efectos frecuentes. Aparecen sobre todo al empezar o al aumentar la dosis. La liraglutida llega a su concentración máxima en menos de 24 horas. Los agonistas que se comportan así son los que necesitan una escalada de dosis [2]. La titulación crea tolerancia antes de llegar a la dosis completa.',
        'Un estudio de búsqueda de dosis incluyó a 564 adultos con obesidad. Recibieron liraglutida de 1,2 a 3,0 mg, placebo u orlistat. Todos hicieron una dieta con 500 kilocalorías menos al día y más actividad física. Con 3,0 mg la pérdida media fue de 7,2 kg. Con placebo fue de 2,8 kg. Cerca del 76 % perdió más del 5 % de su peso con 3,0 mg. Con placebo lo logró el 30 % [8].',
        'Para el visitador, la lección es práctica. Confundir los dos esquemas es un error de medicación. Cada vez que hables de una dosis, di a qué uso corresponde. Y recuerda que lo que puedes afirmar depende del registro sanitario del producto. Eso lo verás en la unidad 2.',
      ],
    },
    {
      titulo: 'Una demanda que crece y trae riesgos',
      parrafos: [
        'En diciembre de 2025, la Organización Mundial de la Salud publicó su primera guía sobre las terapias de GLP-1 para la obesidad. La trata como una enfermedad crónica y recurrente. La obesidad afecta a más de mil millones de personas. En 2024 se asoció con 3,7 millones de muertes [7]. La guía se refiere a tres medicamentos para tratarla a largo plazo en adultos: liraglutida, semaglutida y tirzepatida [7].',
        'La guía hace dos recomendaciones condicionales. La primera dice que los adultos pueden usar estas terapias a largo plazo, excepto las mujeres embarazadas. Es condicional por varias razones. Hay pocos datos de eficacia y seguridad a largo plazo, y sobre cómo mantener o suspender el tratamiento. También pesan el costo, la preparación de los sistemas de salud y la equidad. La segunda recomendación propone sumar un programa intensivo de alimentación saludable y actividad física [7].',
        'El artículo que resume la guía insiste en un punto. El medicamento solo no resuelve la obesidad. Hace falta un cuidado integral, centrado en la persona y de por vida [9]. Además, el acceso es limitado. Aun con más producción, estas terapias llegarían a menos del 10 % de quienes podrían beneficiarse en 2030 [7].',
        'Cuando la demanda supera la oferta, aparecen las falsificaciones. En junio de 2024, la OMS alertó sobre tres lotes falsificados de semaglutida. Se detectaron en Brasil, el Reino Unido y Estados Unidos a finales de 2023. Desde 2022, su sistema de vigilancia recibía cada vez más reportes de este tipo en todas las regiones [3]. Una pluma falsificada puede no tener el principio activo. También puede contener otro no declarado, como insulina [3].',
        'Esa es la respuesta a la segunda pregunta de la endocrinóloga. La OMS aconseja comprar estos medicamentos solo con fórmula médica y en fuentes autorizadas. Pide evitar las fuentes desconocidas, como algunas páginas de internet. También pide revisar el empaque y la fecha de vencimiento, y guardar las plumas en la nevera [3].',
      ],
    },
    {
      titulo: 'Lo que exige la norma colombiana',
      parrafos: [
        'La liraglutida es un medicamento de venta con fórmula. En Colombia, su publicidad solo puede ir en publicaciones restringidas a profesionales en medicina y odontología. Debe explicar acciones, indicaciones, contraindicaciones, efectos adversos, riesgos y advertencias. Todo debe coincidir con lo autorizado en el registro sanitario. Además, debe citar su bibliografía y nombrar el principio activo por su nombre genérico [4].',
        'El mismo artículo prohíbe informar o hacer publicidad de estos medicamentos en ciertos medios. Están prohibidos los medios masivos, las plataformas digitales, la mensajería instantánea y las redes sociales [4]. El decreto también prohíbe tres cosas más. No se puede divulgar información que no esté aprobada en el registro sanitario. No se pueden usar frases que engañen o creen falsas expectativas. Y no se puede desprestigiar a otros productos [4].',
        'La Resolución 1896 de 2023 desarrolla esas reglas. La publicidad la hace el titular del registro o un tercero autorizado. Puede llegar de tres formas. La primera es digital e individual, como un correo o un mensaje de texto. La segunda, una plataforma con clave, contraseña y validación del acceso. La tercera, un impreso que se entrega solo a quienes pueden prescribir [5]. Además, prohíbe las promociones de los medicamentos de venta con fórmula [5]. Si dos normas parecen chocar sobre un canal digital, no decidas solo. Consulta al área regulatoria de tu empresa.',
        'La información que no es publicidad también tiene reglas. La que recibe el personal de salud debe incluir indicaciones, contraindicaciones, efectos adversos y advertencias. No puede omitir ninguna de las que aparecen en la literatura científica [5]. Una visita que solo habla de beneficios no cumple.',
        '¿Por qué tanto cuidado? Porque la información de la industria pesa en las decisiones. La revisión Cochrane de 2026 reunió 93 estudios. Encontró que la publicidad y la educación de la industria, casi siempre llevadas por visitadores, probablemente aumentan las prescripciones. Quizá también las vuelven menos adecuadas y más costosas [10]. Esa influencia obliga al visitador a ser exacto.',
      ],
    },
    {
      titulo: 'Cómo está organizado este curso',
      parrafos: [
        'Este curso tiene cuatro unidades. En esta primera vas a entender el problema que trata la liraglutida. Verás la carga de la diabetes tipo 2 y de la obesidad. Y verás la fisiología de las incretinas, que explica su mecanismo. En la segunda vas a estudiar la molécula, sus dos esquemas de dosis y el uso de la pluma. En la tercera vas a leer su evidencia y sus riesgos. En la cuarta vas a trabajar la comunicación responsable y a preparar un plan de visita.',
        'El orden importa. Un médico confía en quien entiende la enfermedad antes que el producto. La OMS recuerda que estas terapias funcionan dentro de un enfoque integral. Ese enfoque incluye alimentación saludable, actividad física y el apoyo de profesionales de la salud [7]. Si tú lo dices así, tu mensaje suena a medicina y no a venta.',
        'Vuelve a Daniela. Con lo que acabas de leer, ya podría responder las tres preguntas. Hay dos usos con dos esquemas. Hay una advertencia de la OMS sobre las compras en fuentes no autorizadas. Y hay una obligación de entregar información completa y con bibliografía [2,3,4]. En las próximas clases vas a construir la base científica para sostener cada respuesta.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1, titulo: 'De una hormona de minutos a una inyección al día',
      alt: 'Línea de tiempo con cinco hitos: 1987, identificación del GLP-1; 2005, primer agonista aprobado; 2009, aprobación de la liraglutida en Europa; 2014 y 2015, aprobación de la dosis de 3,0 mg; 2025, primera guía de la OMS.',
      hitos: [
        { cuando: '1987', titulo: 'GLP-1 identificado', texto: 'Se publica el GLP-1 (7-36 amida) como producto del proglucagón en las células L del intestino [2].' },
        { cuando: '2005', titulo: 'Primer agonista', texto: 'La exenatida es el primer agonista del receptor de GLP-1 aprobado por la FDA [1].' },
        { cuando: '2009 y 2010', titulo: 'Liraglutida en diabetes', texto: 'Aprobación en Europa en 2009 y en Estados Unidos en 2010 [6].', tono: 'bien' },
        { cuando: '2014 y 2015', titulo: 'Dosis de 3,0 mg', texto: 'Aprobación para el manejo del peso: FDA en 2014 y agencia europea en 2015 [6].', tono: 'bien' },
        { cuando: '2025', titulo: 'Guía de la OMS', texto: 'Primera guía mundial sobre terapias de GLP-1 para la obesidad [7].', tono: 'alerta' },
      ],
      nota: 'Las fechas de aprobación corresponden a Europa y Estados Unidos. En Colombia, lo que se puede afirmar depende del registro sanitario de cada producto.',
      fuente: 'Nauck y otros, 2021; Zheng y otros, 2024; Tilinca y otros, 2021; OMS, 2025.',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Los dos esquemas de la liraglutida',
      alt: 'Tabla de tres columnas que compara la dosis de inicio, el aumento, la dosis máxima y el año de aprobación en diabetes tipo 2 y en manejo del peso.',
      columnas: ['Aspecto', 'Diabetes tipo 2', 'Manejo del peso'],
      filas: [
        ['Dosis de inicio', '0,6 mg una vez al día [6]', '0,6 mg una vez al día [8]'],
        ['Cómo se aumenta', 'A 1,2 mg después de una semana [6]', '0,6 mg más cada semana [8]'],
        ['Dosis máxima', '1,8 mg al día [2]', '3,0 mg al día [2]'],
        ['Si no tolera la dosis final', 'Lo decide el médico con la ficha aprobada', 'Se suspende el tratamiento [8]'],
        ['Primera aprobación', 'Europa 2009 y Estados Unidos 2010 [6]', 'Estados Unidos 2014 y Europa 2015 [6]'],
      ],
      fuente: 'Tilinca y otros, 2021; Nauck y otros, 2021; Popoviciu y otros, 2023.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'Si el médico pregunta por compras en internet',
      texto: 'Responde con el consejo de la OMS: comprar con fórmula y en fuentes autorizadas, revisar empaque y vencimiento y mantener las plumas en la nevera. Una pluma falsificada puede contener insulina [3].',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: 'Antes de usar un material con un médico',
      alt: 'Flujo de tres preguntas: si el material va solo a quien prescribe, si trae la información completa con bibliografía y si todo está aprobado en el registro sanitario.',
      preguntas: [
        {
          pregunta: '¿El material va dirigido solo a profesionales que pueden prescribir?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien' },
            { cuando: 'No, es para redes o para el público', hacer: 'No lo uses: esa publicidad está prohibida en esos medios [4].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Trae indicaciones, contraindicaciones, efectos adversos y advertencias, con bibliografía?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien' },
            { cuando: 'Le falta algo', hacer: 'Pide la versión completa: la norma exige toda esa información [4,5].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Todo lo que dice está aprobado en el registro sanitario?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Puedes usarlo en la visita.', tono: 'bien' },
            { cuando: 'No o no lo sabes', hacer: 'No lo divulgues hasta confirmarlo con el área médica o regulatoria [4].', tono: 'alerta' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Cuál es la dosis máxima de liraglutida en diabetes tipo 2?',
      opciones: [
        { texto: '1,8 mg al día.', correcta: true, retro: 'Correcto. La dosis de 3,0 mg corresponde al manejo del peso [2].' },
        { texto: '3,0 mg al día.', correcta: false, retro: 'Esa es la dosis para el manejo del peso, no para diabetes [2].' },
        { texto: '0,6 mg al día.', correcta: false, retro: 'Es la dosis de inicio de ambos esquemas, no la máxima [6].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Según la OMS, ¿qué riesgo puede tener una pluma de semaglutida falsificada?',
      opciones: [
        { texto: 'Contener otro principio activo no declarado, como insulina.', correcta: true, retro: 'Exacto. Eso genera riesgos impredecibles para la salud [3].' },
        { texto: 'Durar más tiempo en el cuerpo que la pluma original.', correcta: false, retro: 'La alerta no habla de eso. El riesgo es la falta del principio activo o la presencia de otro.' },
        { texto: 'Ninguno, si el empaque se ve igual al original.', correcta: false, retro: 'Un empaque parecido no garantiza el contenido. Por eso se compra en fuentes autorizadas.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Según el Decreto 334 de 2022, ¿dónde está prohibida la publicidad de un medicamento de venta con fórmula?',
      opciones: [
        { texto: 'En redes sociales y aplicaciones de mensajería instantánea.', correcta: true, retro: 'Correcto. También en medios masivos y plataformas digitales [4].' },
        { texto: 'En publicaciones restringidas a médicos y odontólogos.', correcta: false, retro: 'Ese es justamente el único lugar donde se permite [4].' },
        { texto: 'En impresos entregados solo a quienes prescriben.', correcta: false, retro: 'La Resolución 1896 lo permite si se entrega solo a esos profesionales [5].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 1, titulo: 'Consulta la monografía', texto: 'Abre la ficha de la liraglutida en el vademécum y ubica su mecanismo, sus dosis y sus advertencias.', boton: 'Ver liraglutida', ruta: '/vademecum/liraglutida' },
    { titulo: 'Repasa la enfermedad', texto: 'Antes de la próxima clase, pon a prueba lo que sabes de diabetes tipo 2 con este examen.', boton: 'Ir al examen', ruta: '/examenes/examen-de-diabetes-tipo-2' },
  ],
  ejemploResuelto: {
    titulo: 'Daniela vuelve al consultorio',
    enunciado: 'Una semana después, Daniela regresa donde la endocrinóloga. Esta vez prepara una respuesta para cada pregunta.',
    pasos: [
      { titulo: 'Separar los dos usos', accion: 'Explica que hay un esquema para diabetes tipo 2, de hasta 1,8 mg, y otro para manejo del peso, de 3,0 mg.', porque: 'La dosis máxima es distinta en cada uso [2].' },
      { titulo: 'Explicar la titulación', accion: 'Cuenta que ambos esquemas empiezan en 0,6 mg y suben de forma gradual.', porque: 'La escalada de dosis reduce las náuseas y el vómito del inicio [2].' },
      { titulo: 'Responder sobre internet', accion: 'Repite el consejo de la OMS sobre fuentes autorizadas, empaque y nevera.', porque: 'Desde 2022 aumentan los reportes de semaglutida falsificada en todas las regiones [3].' },
      { titulo: 'Ofrecer información completa', accion: 'Entrega la información con indicaciones, contraindicaciones, efectos adversos y advertencias, y su bibliografía.', porque: 'La norma exige esa información a quien la entrega a un profesional [4].' },
    ],
    conclusion: 'La endocrinóloga recibe respuestas exactas, verificables y dentro de la norma. Daniela gana algo que vale más que una firma en la planilla: credibilidad.',
  },
  practica: {
    titulo: 'La idea del gerente regional',
    objetivo: [2, 4],
    enunciado: 'Un gerente propone enviar por WhatsApp a todos los médicos del territorio una imagen que dice: «Liraglutida: baja de peso sin esfuerzo. Pídala ya». Analiza la propuesta.',
    preguntas: [
      '¿Qué regla incumple el canal?',
      '¿Qué incumple el contenido?',
      '¿Qué alternativa cumpliría la norma?',
    ],
    pistas: [
      'Revisa el parágrafo del artículo 11 del Decreto 334.',
      'Piensa en lo que debe incluir la información y en lo que muestran los estudios de peso.',
      'Recuerda las tres formas que permite la Resolución 1896.',
    ],
    solucion: [
      'El Decreto 334 prohíbe la publicidad de venta con fórmula en aplicaciones de mensajería instantánea y redes sociales [4].',
      'Omite contraindicaciones, efectos adversos y advertencias, y crea falsas expectativas: en el estudio de dosis, la pérdida media con 3,0 mg fue de 7,2 kg y se logró con dieta y más actividad física [4,8].',
      'Un correo individual a profesionales que prescriben, una plataforma con clave y validación del acceso o un impreso entregado solo a ellos, con la información completa [5].',
    ],
  },
  caso: {
    titulo: 'La pluma comprada por internet',
    objetivo: [1, 3],
    contexto: 'Un médico general le cuenta a Daniela que una paciente compró una pluma «más barata» en una página de internet. Desde que la usa se siente temblorosa y sudorosa. El médico le pregunta qué opina.',
    pregunta: '¿Qué es lo más responsable que puede hacer Daniela?',
    opciones: [
      { texto: 'Mencionar la alerta de la OMS, sugerir valorar a la paciente y reportar el caso.', correcta: true, retro: 'Correcto. Una pluma de origen dudoso puede tener otro principio activo, y el caso es un posible evento adverso [3].' },
      { texto: 'Decir que son efectos esperados de la liraglutida y que siga igual.', correcta: false, retro: 'No puede saberlo. La OMS advierte que una pluma falsificada puede contener insulina.' },
      { texto: 'Ofrecerle muestras gratis para que deje de comprar por internet.', correcta: false, retro: 'Las muestras no atienden un posible evento adverso ni reemplazan la valoración médica.' },
    ],
  },
  errores: [
    { error: 'Decir que la liraglutida se usa igual en diabetes y en manejo del peso.', correccion: 'Son dos esquemas: hasta 1,8 mg en diabetes tipo 2 y 3,0 mg en manejo del peso [2].' },
    { error: 'Pensar que la liraglutida dura lo mismo que el GLP-1 natural.', correccion: 'El GLP-1 natural actúa uno o dos minutos; la liraglutida tiene una vida media de unas 13 horas [1,2].' },
    { error: 'Enviar publicidad del medicamento por redes sociales o mensajería.', correccion: 'Está prohibido para los medicamentos de venta con fórmula [4].' },
    { error: 'Omitir los efectos adversos para que la visita sea más corta.', correccion: 'La información debe incluir contraindicaciones, efectos adversos y advertencias [4,5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué la liraglutida actúa mucho más tiempo que el GLP-1 natural?', respuesta: 'Porque resiste la DPP-4 y su cadena de ácido graso la une a la albúmina, que forma un reservorio.' },
    { objetivo: 1, pregunta: '¿Qué proporción de la liraglutida circula libre en la sangre?', respuesta: 'Se estima entre el 1 y el 2 %.' },
    { objetivo: 2, pregunta: '¿Cómo se inicia y se aumenta la liraglutida en manejo del peso?', respuesta: 'Con 0,6 mg al día y aumentos de 0,6 mg cada semana hasta 3,0 mg.' },
    { objetivo: 2, pregunta: '¿Por qué la liraglutida necesita titulación?', respuesta: 'Porque alcanza su concentración máxima en menos de 24 horas y las náuseas aparecen al iniciar o subir la dosis.' },
    { objetivo: 3, pregunta: '¿A qué proporción de quienes podrían beneficiarse llegarán estas terapias en 2030, según la OMS?', respuesta: 'A menos del 10 %.' },
    { objetivo: 3, pregunta: '¿En qué países se detectaron los lotes falsificados de la alerta de 2024?', respuesta: 'En Brasil, el Reino Unido y Estados Unidos, en 2023.' },
    { objetivo: 4, pregunta: '¿Qué tres formas de publicidad de venta con fórmula señala la Resolución 1896?', respuesta: 'Digital individualizada, plataformas con clave y validación del acceso, e impresos entregados solo a quienes prescriben.' },
  ],
  resumen: [
    'La liraglutida es un agonista del receptor de GLP-1 unido a la albúmina, con una vida media de unas 13 horas [2].',
    'Tiene dos esquemas: hasta 1,8 mg en diabetes tipo 2 y 3,0 mg en manejo del peso, siempre con titulación [2,8].',
    'La demanda de estas terapias crece y con ella aparecen productos falsificados [3,7].',
    'En Colombia, su publicidad va solo a quien prescribe, completa y dentro del registro sanitario [4,5].',
  ],
  presentaciones: INTRODUCCION,
  referencias: [ZHENG, NAUCK, OMS_FALSIFICADOS, DEC334, RES1896, TILINCA, OMS_GLP1, POPOVICIU, CELLETTI, MINTZES],
  keywords: ['liraglutida', 'agonista del receptor de GLP-1', 'visitador médico', 'diabetes tipo 2', 'obesidad', 'titulación de dosis', 'medicamentos falsificados', 'guía de la OMS sobre GLP-1', 'Decreto 334 de 2022', 'Resolución 1896 de 2023'],
};
