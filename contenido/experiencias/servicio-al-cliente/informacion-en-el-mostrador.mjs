/**
 * Unidad 2, clase 2. Leído completo: Decreto 2200 de 2005 (artículos 3, 19 y
 * 20), numerales 5.1.3 y 5 de farmacovigilancia de la Resolución 1403 de 2007
 * y la nota descriptiva de dengue de la OMS del 21-ago-2025. Leído en resumen
 * y resultados: Miyazaki 2020, Amador-Fernández 2022, Hasan 2021, Reijnen 2023
 * y Arboleda Forero 2023. Hasan usó un paciente simulado con asma en Emiratos
 * Árabes: la lectura lo dice. Ferney y su esposa son ficticios.
 */
import { MIYAZAKI, DEC2200SF, RES1403, AMADOR, HASAN, REIJNEN, ARBOLEDA, OMSDENGUE } from './fuentes.mjs';

export default {
  titulo: 'Información de medicamentos en el mostrador: qué decir, qué no decir y cuándo remitir',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Bienvenido al Curso de Servicio al Cliente y Comunicación con el Paciente. Hoy practicas la conversación más delicada del mostrador: cuando alguien te pide un consejo. Vas a salir con cinco preguntas, una lista de alarmas y una frase para remitir sin perder al cliente.' },
  objetivo: 'Atender una petición de consejo con cinco preguntas, dar la información que te corresponde y remitir a tiempo cuando hay señales de alarma.',
  gancho: {
    titulo: 'Algo fuerte para la fiebre',
    texto: 'Ferney entra de prisa: «Deme algo fuerte para la fiebre, que sea ibuprofeno, es para mi esposa». Tiene el dinero en la mano. Es una venta de un minuto. Pero la fiebre lleva cuatro días, ella vomita y esta mañana le sangraron las encías. Eso Ferney no lo dice, porque nadie se lo preguntó. ¿Qué haces tú antes de tomar la caja?',
  },
  ilustraciones: [
    { tipo: 'revista', despuesDe: 0, src: '/img/clases/servicio-vitrina-medicamentos.webp', ancho: 700, alto: 411, credito: { fuente: 'Miyazaki A, Tung R, Taing B, et al. Trans R Soc Trop Med Hyg. 2020;114(6):401–7, figura 2', url: 'https://doi.org/10.1093/trstmh/traa020', licencia: 'CC BY 4.0' }, alt: 'Fotografía de una vitrina de medicamentos en una zona rural de Camboya, con cajas y frascos apilados en varios niveles.', pie: 'Vitrina de medicamentos en una zona rural de Camboya [1]. Todo está a la mano y nadie pregunta. Ese es el momento en que tu conversación hace la diferencia.' },
    { tipo: 'revista', despuesDe: 3, src: '/img/clases/servicio-pictogramas-advertencia.webp', ancho: 757, alto: 210, credito: { fuente: 'Reijnen E, Laasner Vogt L, Kühne SJ, et al. Behav Sci (Basel). 2023;13(8):696, figura 2', url: 'https://doi.org/10.3390/bs13080696', licencia: 'CC BY 4.0', cambios: 'Se añadió margen blanco' }, alt: 'Seis pictogramas de advertencia: tres círculos rojos que prohíben alcohol, conducir y usar en embarazo, y tres triángulos amarillos que avisan de vómito, sueño y mareo.', pie: 'Pictogramas de advertencia que se probaron en un estudio suizo [6]. Los rojos prohíben: alcohol, conducir, embarazo. Los amarillos avisan: vómito, sueño, mareo. Ayudan a decidir rápido, pero pueden hacer que la gente deje de leer el prospecto.' },
    { tipo: 'revista', despuesDe: 4, src: '/img/clases/servicio-pastillas-sin-empaque.webp', ancho: 600, alto: 555, credito: { fuente: 'Miyazaki A, Tung R, Taing B, et al. Trans R Soc Trop Med Hyg. 2020;114(6):401–7, figura 3', url: 'https://doi.org/10.1093/trstmh/traa020', licencia: 'CC BY 4.0' }, alt: 'Fotografía de tabletas sueltas en bolsitas plásticas marcadas a mano, junto a cajas de antibióticos pediátricos.', pie: 'Tabletas sueltas en bolsitas marcadas a mano, en Camboya [1]. Sin caja no hay nombre, lote, vencimiento ni instrucciones. Nadie puede explicar lo que no se sabe qué es.' },
  ],
  activacion: [
    { pregunta: 'Alguien te pide un medicamento por su nombre. ¿Es una petición o un síntoma disfrazado?', respuesta: 'Puede ser lo segundo. Quien pide «algo fuerte» casi siempre trae una molestia que no ha contado. Una sola pregunta, «¿para quién es?», abre la conversación.' },
  ],
  objetivos: [
    'Distinguir la información que puedes dar de la que debes remitir.',
    'Hacer las cinco preguntas antes de entregar un producto de venta libre.',
    'Reconocer señales de alarma y remitir con una frase clara.',
    'Recibir el relato de un evento adverso y avisar al profesional a cargo.',
  ],
  conceptos: [
    { icono: 'FileCheck', termino: 'Venta bajo fórmula médica', definicion: 'Leyenda de la etiqueta que obliga a exigir la prescripción antes de entregar [2].' },
    { icono: 'ShieldCheck', termino: 'Venta libre', definicion: 'Medicamentos que se entregan sin fórmula. El dispensador sí debe dar pautas sobre su uso adecuado [2].' },
    { icono: 'AlertTriangle', termino: 'Señal de alarma', definicion: 'Síntoma o condición que indica que la persona necesita valoración médica y no un producto del mostrador.' },
    { icono: 'Activity', termino: 'Evento adverso', definicion: 'Cualquier daño que aparece durante el uso de un medicamento. La sospecha se reporta, aunque no haya certeza [3].' },
  ],
  mapa: {
    centro: 'Consejo en el mostrador',
    ramas: [
      { titulo: 'Tu límite', icono: 'Scale', nodos: ['Informar sobre uso', 'No recomendar medicamentos', 'No cambiar la fórmula'] },
      { titulo: 'Cinco preguntas', icono: 'Search', nodos: ['¿Para quién?', '¿Qué siente y desde cuándo?', '¿Qué más tiene?', '¿Qué toma?', '¿Qué ha probado?'] },
      { titulo: 'Qué decir', icono: 'FileText', nodos: ['Cómo se usa', 'Qué cuidados tiene', 'Cuándo parar y consultar'] },
      { titulo: 'Cuándo remitir', icono: 'AlertTriangle', nodos: ['Alarma: urgencias', 'Duda clínica: profesional', 'Fórmula: médico'] },
      { titulo: 'Qué registrar', icono: 'ClipboardCheck', nodos: ['La remisión', 'El evento adverso'] },
    ],
  },
  secciones: [
    {
      titulo: 'Informar sí, recetar no',
      parrafos: [
        'Empecemos por lo que te protege. La norma colombiana separa dos cosas que en la calle se confunden. Informar sobre el uso adecuado es tu obligación. Recomendar un medicamento está prohibido [2]. O sea, puedes explicar cómo se toma lo que la persona lleva. No puedes decirle qué tomar.',
        'También está prohibido cambiar lo formulado: ni el principio activo, ni la concentración, ni la dosis, ni la cantidad. Y no puedes inducir a llevar otro producto en lugar del que pidió [2]. Si alguien llega con una fórmula de una marca agotada, la salida es consultar. Improvisar en el mostrador no es servicio.',
        '¿Y hasta dónde llega la información? Depende de tu formación. El químico farmacéutico y el tecnólogo en regencia pueden hablar de interacciones, contraindicaciones y efectos no deseados. Quien no tiene esos títulos explica cinco temas: almacenamiento, preparación de los líquidos, medición de la dosis, cuidados al administrar y adherencia [2,3]. Tener claro tu grupo te evita dos errores: callar lo que debes decir y decir lo que no te toca.',
        'Con la venta libre pasa algo interesante. Nadie formuló ese producto, así que nadie más va a orientar. La norma pide al dispensador dar pautas de uso adecuado [2]. Ahí tu conversación es la única barrera entre la caja y la persona.',
      ],
    },
    {
      titulo: 'Cinco preguntas antes de tomar la caja',
      parrafos: [
        'La mayoría de los errores del mostrador nace de no preguntar. Un equipo envió pacientes simulados con asma a 195 farmacias de Emiratos Árabes Unidos. Solo una de cada cuatro preguntó qué otros medicamentos tomaba la persona [4].',
        'Usa cinco preguntas, siempre en el mismo orden. La primera: «¿Para quién es?». Cambia todo si es un bebé, una embarazada o un adulto mayor. La segunda: «¿Qué siente y desde cuándo?». La tercera: «¿Tiene algo más, como fiebre, sangrado o dificultad para respirar?». La cuarta: «¿Toma algún medicamento o tiene alguna enfermedad?». La quinta: «¿Qué ha probado ya?».',
        'Pregunta como quien ayuda, no como quien interroga. Explica el motivo: «Le hago unas preguntas cortas para que esto no le caiga mal». Mira a la persona y espera cada respuesta. Si hay gente cerca, baja la voz o invítala a un lado.',
        '¿Sirve de algo? En España compararon farmacias con un protocolo de entrevista y farmacias con su atención habitual. Con protocolo, las personas tuvieron más del doble de posibilidades de ser remitidas al médico cuando lo necesitaban. Eso sí, los síntomas se resolvieron igual en los dos grupos [5]. Preguntar no cura más rápido. Lo que hace es encontrar a quien no debía irse solo con una caja.',
      ],
    },
    {
      titulo: 'Qué decir cuando la entrega procede',
      parrafos: [
        'Si las cinco respuestas no muestran alarma, entrega con tres mensajes. Cómo se usa: cuánto, cuándo y por cuántos días como máximo, según la etiqueta. Qué cuidado tiene: con comida, sin alcohol, sin manejar, lo que diga el envase. Y cuándo parar: «Si en dos días sigue igual o aparece algo nuevo, consulte».',
        'Ese tercer mensaje es el que casi todos olvidan. Una persona que no sabe cuándo detenerse sigue tomando. Dale un plazo y una señal concreta, tomados de la etiqueta o del profesional a cargo. «Si no mejora» es vago. «Si pasa del viernes» se entiende.',
        'Apóyate en los símbolos del empaque y explícalos. En un estudio suizo con 358 estudiantes, los pictogramas de advertencia ayudaron a decidir mejor en dos de tres situaciones, como conducir o estar en embarazo. Pero también hicieron que menos gente leyera el prospecto [6]. Así que señala el dibujo, di qué significa y recuerda que adentro hay más información.',
        'Termina comprobando, como practicaste en la clase anterior. «Quiero saber si lo expliqué bien, ¿cómo lo va a tomar?». Treinta segundos más y la entrega queda completa.',
        'Si dudas en cualquiera de los tres mensajes, no rellenes con lo que te parece. Busca la etiqueta, lee en voz alta y llama al profesional a cargo si la duda sigue. Decir «déjeme confirmarlo» da más confianza que una respuesta rápida y equivocada.',
      ],
    },
    {
      titulo: 'Lo que no se dice ni se entrega',
      parrafos: [
        'Hay frases que suenan a ayuda y hacen daño. «Eso no es nada». «A mi mamá le sirvió este». «Llévese el antibiótico por si acaso». «Tómese doble para que le haga efecto». Todas tienen algo en común: ponen una opinión donde debía ir una pregunta.',
        'Ojo también con el vecino experto. A veces otro cliente opina desde la fila: «Eso se quita con tal cosa». Agradece con una sonrisa y vuelve a la persona: «Cada caso es distinto. Déjeme terminar estas preguntas con usted». Proteges a quien consulta sin pelear con nadie.',
        'El antibiótico merece su propio párrafo. En Medellín encuestaron a 778 personas durante la pandemia, y casi la mitad había usado antibióticos sin fórmula. La amoxicilina y la azitromicina fueron los más frecuentes [7]. Esos medicamentos se venden bajo fórmula, y exigirla es tu obligación [2]. Cuando te presionen, no discutas. Di: «Con gusto se lo entrego con la fórmula. Mientras tanto, le digo dónde lo pueden atender hoy».',
        'Tampoco entregues lo que no puedes identificar. Una tableta suelta en una bolsita no tiene nombre, lote ni fecha. Si alguien llega con una y pregunta qué es, no adivines por el color. Pásala al profesional a cargo.',
        'Decir «no» bien dicho también es servicio. La fórmula es sencilla: reconoce, explica el motivo y ofrece una salida. «Entiendo que le duele. Este no se lo puedo entregar sin fórmula, porque puede hacerle daño. A dos cuadras hay atención hasta las ocho».',
      ],
    },
    {
      titulo: 'Remitir sin perder a la persona',
      parrafos: [
        'Hay señales que terminan la conversación sobre productos. Dificultad para respirar, dolor en el pecho, confusión, desmayo, sangrado, convulsión o hinchazón de cara y labios van a urgencias. También la fiebre en un bebé pequeño y cualquier síntoma que empeora rápido en embarazo. Esta es una guía general para el mostrador: acuérdala con el profesional a cargo y adáptala a tu zona.',
        'Mira el caso de Ferney. En muchas regiones de Colombia, fiebre de varios días más vómito y sangrado de encías hace pensar en dengue. La Organización Mundial de la Salud incluye esos dos síntomas entre los signos de alarma. Además pide evitar el ibuprofeno y la aspirina cuando se sospecha, porque aumentan el riesgo de sangrado [8]. El producto que Ferney pedía era justo el que no debía llevar.',
        'Para remitir, usa tres partes: qué te preocupa, a dónde ir y cuándo. «Me preocupa el sangrado. Llévela ahora a urgencias, no espere a mañana. Diga que lleva cuatro días con fiebre». Escríbelo en un papel. Una persona asustada olvida lo que oye.',
        'Y queda el evento adverso. Alguien vuelve y dice: «Con esto me brotó todo el cuerpo». Agradece que lo cuente, pregunta qué tomó, desde cuándo y qué pasó, y llama al profesional a cargo. Toda sospecha se reporta, sin esperar a estar seguros [3]. Tu nota de dos líneas puede evitarle el mismo susto a otra persona.',
      ],
    },
  ],
  proceso: {
    titulo: 'Paso a paso: la conversación de dos minutos',
    intro: 'Practica con una tarjeta de caso: una persona lee el papel de cliente y solo cuenta lo que le preguntan. Así se nota si las cinco preguntas se hicieron. Después cambien de papel.',
    pasos: [
      { titulo: 'Abre sin tomar la caja', icono: 'Hand', detalle: 'Saluda y di: «Claro, le hago unas preguntas cortas para ayudarle bien». Mantén el producto en su sitio hasta terminar.', evidencia: 'La caja sigue en la estantería.' },
      { titulo: 'Haz las cinco preguntas', icono: 'Search', detalle: '¿Para quién es? ¿Qué siente y desde cuándo? ¿Tiene algo más? ¿Qué toma o qué enfermedad tiene? ¿Qué ha probado? Una a la vez, esperando la respuesta.', evidencia: 'Cinco respuestas anotadas.' },
      { titulo: 'Busca señales de alarma', icono: 'AlertTriangle', detalle: 'Compara lo que oíste con la lista de alarmas de tu droguería. Si aparece una sola, salta al paso seis.', evidencia: 'Lista revisada y marcada.' },
      { titulo: 'Revisa si exige fórmula', icono: 'FileCheck', detalle: 'Lee la etiqueta. Si dice venta bajo fórmula médica y no la hay, no entregues [2]. Reconoce la molestia, da el motivo y ofrece una salida.', evidencia: 'Leyenda de la etiqueta leída.' },
      { titulo: 'Entrega con tres mensajes', icono: 'FileText', detalle: 'Cómo se usa, qué cuidado tiene y cuándo parar. Señala el pictograma del empaque. Pide que te lo cuente con sus palabras.', evidencia: 'La persona dice cuándo consultaría.' },
      { titulo: 'Remite con tres datos', icono: 'Route', detalle: 'Di qué te preocupa, a dónde ir y cuándo. Escríbelo en una nota. Si hay riesgo inmediato, llama a emergencias desde la droguería.', evidencia: 'Nota de remisión entregada.' },
      { titulo: 'Registra lo que importa', icono: 'ClipboardCheck', detalle: 'Anota la remisión o la sospecha de evento adverso, con fecha, producto y lo que pasó. Avisa al profesional a cargo para que haga el reporte [3].', evidencia: 'Registro y aviso el mismo día.' },
    ],
  },
  figuras: [
    { tipo: 'tabla', despuesDe: 1, titulo: 'Quién puede informar sobre qué', alt: 'Tabla que compara la información que da cualquier dispensador con la que da el químico farmacéutico o el tecnólogo en regencia, y lo que nadie puede hacer en el mostrador.', columnas: ['Tema', 'Todo dispensador', 'Químico farmacéutico o regente'], filas: [
      ['Almacenamiento y preparación', 'Sí', 'Sí'],
      ['Medir la dosis y cuidados al administrar', 'Sí', 'Sí'],
      ['Importancia de no abandonar', 'Sí', 'Sí'],
      ['Interacciones y contraindicaciones', 'Remite al profesional', 'Sí'],
      ['Efectos no deseados', 'Remite al profesional', 'Sí'],
      ['Recomendar o cambiar un medicamento', 'No', 'No'],
    ], fuente: 'Decreto 2200 de 2005 y Resolución 1403 de 2007 [2,3].', nota: 'Aplica a la entrega en droguerías y servicios farmacéuticos.' },
    { tipo: 'grafico', despuesDe: 2, titulo: 'Lo que hicieron 195 farmacias con un paciente simulado con asma', alt: 'Gráfico de barras: 26 por ciento preguntó por otros medicamentos, 65 por ciento remitió al médico y 67 por ciento entregó al menos un medicamento.', eje: 'Porcentaje de farmacias, Emiratos Árabes Unidos', barras: [
      { etiqueta: 'Preguntó por otros medicamentos', valor: 26, rotulo: '26 %', tono: 'alto' },
      { etiqueta: 'Remitió al médico', valor: 65, rotulo: '65 %', tono: 'bien' },
      { etiqueta: 'Entregó al menos uno', valor: 67, rotulo: '67 %', tono: 'alerta' },
    ], fuente: 'Hasan y colaboradores, 2021 [4].', nota: 'Una farmacia pudo entregar y también remitir.' },
    { tipo: 'flujo', despuesDe: 5, titulo: '¿Entregas, consultas o remites?', alt: 'Ruta de decisión del mostrador: con señal de alarma se remite a urgencias; sin fórmula cuando se exige, no se entrega; con duda clínica se llama al profesional; de lo contrario se entrega con tres mensajes.', preguntas: [
      { pregunta: '¿Hay al menos una señal de alarma?', respuestas: [{ cuando: 'Sí', hacer: 'Remite a urgencias con qué, dónde y cuándo.', tono: 'alto' }, { cuando: 'No', hacer: 'Mira la leyenda de la etiqueta.', tono: 'normal', sigue: true }] },
      { pregunta: '¿La etiqueta exige fórmula?', respuestas: [{ cuando: 'Sí, y no la tiene', hacer: 'No entregues. Explica y ofrece dónde consultar.', tono: 'alto' }, { cuando: 'No, o la tiene', hacer: 'Revisa si queda alguna duda clínica.', tono: 'normal', sigue: true }] },
      { pregunta: '¿Toma otros medicamentos, está en embarazo o es un niño pequeño?', respuestas: [{ cuando: 'Sí', hacer: 'Llama al químico farmacéutico o al regente antes de entregar.', tono: 'alerta' }, { cuando: 'No', hacer: 'Entrega con uso, cuidado y cuándo parar.', tono: 'bien' }] },
    ] },
    { tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Fiebre con sangrado: no es una venta', texto: 'Ante sospecha de dengue, la OMS pide evitar ibuprofeno y aspirina. Con señales de alarma, urgencias [8].' },
  ],
  pausas: [
    { despuesDe: 1, objetivo: 1, pregunta: 'Una señora pregunta si puede tomar su remedio de la tensión con otro para la artritis. Tú eres auxiliar. ¿Qué haces?', opciones: [
      { texto: 'Le dices que sí, porque mucha gente los toma juntos.', correcta: false, retro: 'Es una pregunta sobre interacciones y no está en tus cinco temas [2,3].' },
      { texto: 'Llamas a la regente o al químico farmacéutico.', correcta: true, retro: 'Correcto. Las interacciones las informa el profesional a cargo.' },
      { texto: 'Le dices que lea el prospecto con calma en la casa.', correcta: false, retro: 'La dejas sola con la duda. Remite a quien sí puede responder.' },
    ] },
    { despuesDe: 2, objetivo: 2, pregunta: 'Alguien pide un jarabe para la tos. ¿Cuál es tu primera pregunta?', opciones: [
      { texto: '«¿Para quién es?».', correcta: true, retro: 'Correcto. La edad y la condición de la persona cambian toda la conversación.' },
      { texto: '«¿De cuál marca lo quiere?».', correcta: false, retro: 'Resuelve la venta y se salta el problema.' },
      { texto: '«¿Lo lleva grande o pequeño?».', correcta: false, retro: 'Eso va al final, si la entrega procede.' },
    ] },
    { despuesDe: 5, objetivo: 3, pregunta: '¿Cuál frase remite mejor?', opciones: [
      { texto: '«Yo que usted iría al médico por si las moscas».', correcta: false, retro: 'No dice qué preocupa, ni dónde, ni cuándo.' },
      { texto: '«Aquí no le puedo ayudar, eso es con el médico».', correcta: false, retro: 'Cierra la puerta y no orienta.' },
      { texto: '«Me preocupa ese sangrado: vaya ahora a urgencias».', correcta: true, retro: 'Correcto. Dice el motivo, el lugar y el momento.' },
    ] },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Arma tus tres mensajes', texto: 'Abre la ficha de acetaminofén y escribe cómo se usa, qué cuidado tiene y cuándo parar. Deben caber en una nota pequeña.', boton: 'Ver acetaminofén', ruta: '/vademecum/acetaminofen' },
    { titulo: 'Manos a la obra: tu video de las cinco preguntas', texto: 'Graba tres minutos con una petición de venta libre: las cinco preguntas, la decisión y la frase final. Agrega en PDF tu lista de alarmas y tu nota de remisión. Las dos piezas completan la actividad de la unidad.', boton: 'Medirte en un examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'La conversación con Ferney',
    enunciado: 'Volvemos al minuto cero. Ferney tiene el dinero en la mano y pide ibuprofeno. El auxiliar deja la caja en su sitio.',
    pasos: [
      { titulo: 'Pregunta para quién', accion: '«Claro, le hago unas preguntas cortas. ¿Para quién es?». Es para la esposa, de 34 años.', porque: 'Ferney no es el paciente y no contaba los síntomas.' },
      { titulo: 'Pregunta desde cuándo y qué más', accion: 'Cuatro días de fiebre, vómito que no para y sangre en las encías esta mañana.', porque: 'Aparecen dos signos de alarma que la OMS señala para dengue [8].' },
      { titulo: 'No entrega el ibuprofeno', accion: '«Este no se lo entrego hoy. Con ese sangrado puede hacerle daño».', porque: 'Aumenta el riesgo de sangrado cuando se sospecha dengue [8].' },
      { titulo: 'Remite con tres datos', accion: 'Escribe: «Fiebre de cuatro días, vómito y sangrado de encías. Urgencias, ahora mismo». Le indica el hospital más cercano.', porque: 'El papel habla por Ferney cuando llegue asustado.' },
      { titulo: 'Avisa y registra', accion: 'Cuenta el caso a la regente y anota la remisión.', porque: 'El equipo aprende y puede hacer seguimiento.' },
    ],
    conclusion: 'Se perdió una venta de un minuto y una mujer llegó a tiempo a urgencias. Antes de tomar la caja iban tres preguntas.',
  },
  practica: {
    titulo: 'El antibiótico de siempre',
    objetivo: [1, 2, 3],
    enunciado: 'Una joven pide azitromicina: «Es la que siempre me tomo para la garganta». No tiene fórmula. Le duele desde ayer, no tiene fiebre y traga bien. Tiene clase en media hora.',
    preguntas: ['¿Puedes entregarla?', '¿Qué preguntas le haces?', 'Escribe tu respuesta en tres frases.'],
    pistas: ['Mira la leyenda de la etiqueta.', 'Repite las cinco preguntas y busca alarmas.', 'Reconoce, explica y ofrece una salida.'],
    solucion: ['No. Se vende bajo fórmula y exigirla es tu obligación [2].', 'Para quién es, qué siente y desde cuándo, si hay algo más como dificultad para respirar o tragar, qué toma y qué probó.', '«Sé que ese dolor es muy molesto. La azitromicina no se la puedo entregar sin fórmula, porque no todo dolor de garganta la necesita. Si aparece fiebre o le cuesta tragar, consulte hoy mismo; aquí le anoto dónde».'],
  },
  caso: {
    titulo: 'El brote de la señora del tercer piso',
    objetivo: [4],
    contexto: 'Una clienta llega con ronchas en los brazos. Empezó un medicamento nuevo hace dos días. Respira bien y está tranquila. Pregunta si le cambias la caja por otra marca.',
    pregunta: '¿Qué haces primero?',
    opciones: [
      { texto: 'Le cambias la marca, porque quizá fue el colorante.', correcta: false, retro: 'Es una suposición y no puedes cambiar lo formulado [2].' },
      { texto: 'Llamas al profesional a cargo y anotas lo ocurrido.', correcta: true, retro: 'Correcto. Es una sospecha de evento adverso: se orienta, se registra y se reporta [3].' },
      { texto: 'Le dices que termine la caja para estar seguros.', correcta: false, retro: 'Seguir sin valoración puede empeorar la reacción.' },
    ],
  },
  errores: [
    { error: 'Entregar el producto y preguntar después.', correccion: 'Con la caja en la mano la persona ya no escucha. Primero van las cinco preguntas.' },
    { error: 'Recomendar lo que le sirvió a un familiar.', correccion: 'Recomendar medicamentos está prohibido para el dispensador [2].' },
    { error: 'Remitir con un «vaya al médico» y nada más.', correccion: 'Di qué te preocupa, a dónde ir y cuándo. Escríbelo.' },
    { error: 'Esperar a tener certeza para reportar un evento adverso.', correccion: 'Se reporta la sospecha. La causa la analiza quien corresponde [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Puede un dispensador recomendar un medicamento?', respuesta: 'No. Informa sobre el uso adecuado, pero no recomienda ni cambia lo formulado.' },
    { objetivo: 2, pregunta: '¿Cuáles son las cinco preguntas?', respuesta: 'Para quién es, qué siente y desde cuándo, qué más tiene, qué toma o padece y qué ha probado.' },
    { objetivo: 3, pregunta: '¿Qué tres datos lleva una buena remisión?', respuesta: 'Qué preocupa, a dónde ir y cuándo.' },
    { objetivo: 3, pregunta: '¿Por qué no se entrega ibuprofeno ante una sospecha de dengue?', respuesta: 'Porque aumenta el riesgo de sangrado.' },
    { objetivo: 4, pregunta: '¿Qué anotas cuando alguien relata un evento adverso?', respuesta: 'Qué tomó, desde cuándo, qué pasó y la fecha. Aviso al profesional a cargo.' },
  ],
  resumen: [
    'Informar es tu obligación; recomendar o cambiar un medicamento está prohibido [2].',
    'Haz cinco preguntas antes de tomar la caja.',
    'Entrega con tres mensajes: cómo se usa, qué cuidado tiene y cuándo parar.',
    'Con una señal de alarma, di qué te preocupa, a dónde ir y cuándo.',
    'Toda sospecha de evento adverso se anota y se reporta [3].',
  ],
  referencias: [MIYAZAKI, DEC2200SF, RES1403, HASAN, AMADOR, REIJNEN, ARBOLEDA, OMSDENGUE],
  keywords: ['información de medicamentos', 'venta libre', 'señales de alarma', 'remisión al médico', 'consejo farmacéutico', 'farmacovigilancia en droguería'],
};
